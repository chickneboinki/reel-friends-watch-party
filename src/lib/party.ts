import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { getActiveProfile } from "./profiles";
import { needsExplicitTmdbMovie } from "./movie-identity";
import { customPlayerUrl } from "./custom-player-sources";

export type Party = Database["public"]["Tables"]["watch_parties"]["Row"];
export type PartyMessage = Database["public"]["Tables"]["party_messages"]["Row"];

/** Where the shared clock is right now. */
export const partyTime = (p: Pick<Party, "playing" | "position" | "state_at">, now = Date.now()) =>
  p.playing ? p.position + Math.max(0, (now - new Date(p.state_at).getTime()) / 1000) : p.position;

export const partySrc = (p: Pick<Party, "media_type" | "media_id" | "season" | "episode" | "audio" | "anilist_id">, at: number, dubUrl?: string | null) => {
  // Stored AniList IDs are legacy hints, not season-aware playback addresses.
  // Never load SUB or a guessed episode while the MAL resolver is pending.
  if (p.audio === "dub") return dubUrl ?? null;
  if (p.media_type === "movie" && needsExplicitTmdbMovie(p.media_id)) return `${customPlayerUrl("vidlink", "movie", p.media_id)}&t=${Math.max(0, Math.floor(at))}`;
  const season = p.season ?? 1;
  const episode = p.episode ?? 1;
  const base = p.media_type === "tv" ? `https://framextv.cc/embed/tv/${p.media_id}/${season}/${episode}` : `https://framextv.cc/embed/${p.media_id}`;
  const t = Math.floor(at);
  // Always pass an explicit start (t=0 included) so the player never resumes a
  // viewer's own old progress instead of the party time.
  return p.media_type === "tv" ? `${base}?season=${season}&episode=${episode}&autoplay=1&t=${Math.max(0, t)}` : `${base}?autoplay=1&t=${Math.max(0, t)}`;
};

export async function createParty(input: { media_type: "movie" | "tv"; media_id: string; title: string; poster?: string | null; season?: number; episode?: number; is_private: boolean; name?: string; audio?: "sub" | "dub"; anilist_id?: number | null; position?: number }) {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Sign in to host a party");
  const prof = getActiveProfile();
  const { data, error } = await supabase.from("watch_parties").insert({
    host_id: u.user.id, host_name: prof?.name ?? "Host", name: input.name || `${prof?.name ?? "My"}'s party`,
    media_type: input.media_type, media_id: input.media_id, title: input.title, poster: input.poster ?? null,
    season: input.season ?? null, episode: input.episode ?? null, is_private: input.is_private, audio: input.audio ?? "sub", anilist_id: input.anilist_id ?? null, position: input.position ?? 0,
  }).select().single();
  if (error) throw error;
  window.__lovableEvents?.track?.("project.party_created", { visibility: input.is_private ? "private" : "public", media_type: input.media_type, resumed: (input.position ?? 0) > 0 });
  return data;
}

export async function joinByCode(code: string) {
  const { data, error } = await supabase.rpc("join_party_by_code", { _code: code });
  if (error) throw error;
  if (data) window.__lovableEvents?.track?.("project.invite_code_joined", {});
  return data as string | null;
}

export type SavedParty = Database["public"]["Tables"]["saved_parties"]["Row"];

export async function saveParty(p: Party) {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Sign in to save");
  const { error } = await supabase.from("saved_parties").insert({ user_id: u.user.id, name: p.name, media_type: p.media_type, media_id: p.media_id, title: p.title, poster: p.poster, season: p.season, episode: p.episode, audio: p.audio, anilist_id: p.anilist_id, is_private: p.is_private, position: partyTime(p) });
  if (error) throw error;
}
