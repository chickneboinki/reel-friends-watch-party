<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Import architecture
- Keep the uploaded native player lifecycle in components/player/useStreamController and bridge watch identity, progress, and secured relay in fx/CustomPlayer; preserve provider controls in StreamPlayer for inaccessible embeds and expose only reported tracks, so native and embed capabilities remain distinct.
- Own uploaded-player HTML5/HLS attachment and cleanup in useStreamController; render NativePlayerVideo with externally managed attachment for uploaded controls and retain its default lifecycle for legacy consumers; keep historical provider aliases separate from executable source adapters and label missing resolvers explicitly, because a researched name or responding embed does not prove direct playback availability.
- Resolve VidRock through its fixed public endpoints and browser-published URL envelope format in a server function; bound response sizes and stop on denied/rate-limited requests, because the independent VidRock adapter must not become an arbitrary URL proxy.
- Keep Dub selected on provider failures and stop automatic retries on access-denied or rate-limit errors; only the viewer may switch audio, preventing disguised Sub playback and retry floods.
- Keep the target TanStack runtime and generated Cloud integrations; source dependencies must not replace pinned framework versions.
- Use Cloud Auth and RLS for accounts, progress, and parties; an anonymous playback row keyed by auth ID preserves progress without personal profiles.
- Resolve movie aliases through verified TMDB IDs and use explicit TMDB provider URLs for ambiguous films, preventing provider-ID confusion.
- Store the admin passkey only in Secrets and grant roles through authenticated server validation, never browser storage.
- Keep licensed movie availability separate from embedded-player sources; validate TMDB identity and selected country before showing official viewing links, because an embed loading does not prove licensing or film identity.
- Drive shared account controls from the root auth subscription; signed-out visitors get a sign-in link and signed-in visitors get settings and cache-clearing sign-out, avoiding stale account menus.
- Centralize username credential normalization in account-identity; use the original deterministic synthetic address for username accounts and allow real emails at sign-in to preserve existing accounts.

- Resolve the eight executable FrameXTV adapters on demand through the fixed allowlisted endpoint, normalize bounded HTTPS HLS and caption responses, and switch once to direct embed fallback without retrying denied/rate-limited sources; this preserves uploaded controls without provider retry floods.

- Keep playback personalizations in the shared profile/device preferences and automation store; native players select only reported audio tracks and captions, while inaccessible embeds receive supported preferences without promising cross-origin control. This preserves choices across titles without generating translated media.
- Custom Player 2 resolves CNO streams through the fixed-host /api/cno relay (beta.cno.to and its segment CDNs only), rewriting playlists to stay on the relay; the gate code is auto-minted in the browser via CNO pass.js (manual paste fallback) and cached in browser storage because CNO issues it per browser.
