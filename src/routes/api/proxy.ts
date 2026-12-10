import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { isPublicTarget, publicDns } from "@/lib/relay-security";
import { upstreamHeaders, relayResponseHeaders } from "@/lib/relay/headers";

const schema = z.object({ url: z.string().url().max(8192), method: z.enum(["GET", "HEAD", "POST", "OPTIONS"]), headers: z.array(z.tuple([z.string().max(256), z.string().max(16384)])).max(100) });
export const Route = createFileRoute("/api/proxy")({ server: { handlers: { POST: async ({ request }) => {
  if (request.headers.get("origin") && request.headers.get("origin") !== new URL(request.url).origin) return new Response("Forbidden", { status: 403 });
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token || token.split(".").length !== 3) return new Response("Sign in to use Birch Relay.", { status: 401 });
  const endpoint = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!endpoint || !key) return new Response("Relay unavailable", { status: 503 });
  const client = createClient(endpoint, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
    const headers = new Headers(init?.headers);
    if (key.startsWith("sb_") && headers.get("authorization") === `Bearer ${key}`) headers.delete("authorization");
    headers.set("apikey", key); return fetch(input, { ...init, headers });
  } } });
  const { data, error } = await client.auth.getClaims(token);
  if (error || !data?.claims?.sub) return new Response("Sign in to use Birch Relay.", { status: 401 });
  let stage = "request validation";
  try {
    if (request.headers.get("x-astra-framed") !== "1" || Number(request.headers.get("content-length")) > 2_097_152) return new Response("Invalid relay request", { status: 400 });
    // Bound the body while reading, not only after it has consumed memory.
    const reader = request.body?.getReader();
    if (!reader) return new Response("Missing body", { status: 400 });
    const chunks: Uint8Array[] = []; let total = 0;
    while (true) { const part = await reader.read(); if (part.done) break; total += part.value.length; if (total > 2_097_152) { await reader.cancel(); return new Response("Request too large", { status: 413 }); } chunks.push(part.value); }
    const buf = new Uint8Array(total); let offset = 0; for (const chunk of chunks) { buf.set(chunk, offset); offset += chunk.length; }
    if (buf.length < 4) return new Response("Invalid frame", { status: 400 });
    const len = new DataView(buf.buffer).getUint32(0);
    if (len > 131072 || len > buf.length - 4) return new Response("Invalid frame", { status: 400 });
    const parsed = schema.safeParse(JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + len))));
    if (!parsed.success) return new Response("Invalid metadata", { status: 400 });
    const meta = parsed.data; const url = new URL(meta.url);
    if (!isPublicTarget(meta.url) || url.origin === new URL(request.url).origin || !(await publicDns(url.hostname))) return new Response("Blocked destination", { status: 403 });
    const headers = upstreamHeaders(meta.headers, token, key, url);
    const body = ["GET", "HEAD"].includes(meta.method) || buf.length === 4 + len ? null : buf.slice(4 + len).buffer;
    stage = "upstream fetch";
    const upstream = await fetch(url.href, { method: meta.method, headers, body, redirect: "manual", signal: AbortSignal.timeout(60000) });
    const location = upstream.headers.get("location");
    if (location && !isPublicTarget(new URL(location, url).href)) return new Response("Blocked redirect", { status: 403 });
    stage = "response headers";
    const out = relayResponseHeaders(upstream.headers);
    const metadata = new TextEncoder().encode(JSON.stringify({ status: upstream.status, statusText: upstream.statusText, headers: out }));
    const prefix = new Uint8Array(4 + metadata.length); new DataView(prefix.buffer).setUint32(0, metadata.length); prefix.set(metadata, 4);
    // Scramjet owns HTML rewriting. Regex stripping here also changed strings
    // inside player scripts and source data, breaking provider initialization.
    const responseBody = meta.method === "HEAD" || [204, 205, 304].includes(upstream.status) ? null : upstream.body;
    const source = responseBody?.getReader();
    const stream = new ReadableStream<Uint8Array>({ start(controller) { controller.enqueue(prefix); }, async pull(controller) {
      if (!source) { controller.close(); return; }
      const chunk = await source.read(); if (chunk.done) controller.close(); else controller.enqueue(chunk.value);
    }, cancel() { return source?.cancel(); } });
    return new Response(stream, { headers: { "x-astra-status": "framed", "content-type": "application/octet-stream", "cache-control": "no-store" } });
  } catch (error) {
    // Do not log headers, request bodies, signed stream URLs or account tokens.
    console.error("Birch Relay request failed", stage, error instanceof Error ? error.name : "UnknownError");
    return new Response("Birch Relay could not load this source.", { status: 502 });
  }
} } } });
