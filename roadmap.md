# Player personalizations
- [x] Remove pictured toolbar, uploads, relay button, and direct URL form.
- [x] Save auto-start, intro/outro skipping, episode navigation, and subtitle preferences in Settings.
- [x] Apply preferences to native playback and supported embeds, and expose real spoken audio languages.
- [x] Verify focused preferences and the settings/player flow.

Verification: 37 focused tests passed; settings persisted after reload on desktop/mobile, pictured controls were absent, native auto-start and language/source menus rendered, and embed fallback received auto-start. Real source playback and alternate-language availability were not verified; sources may ignore unsupported settings.
