# Birchos Movie Mingle

Please clone and import this project from GitHub:

https://github.com/chickneboinki/birchos-tv-c19fa852.git

IMPORTANT INSTRUCTIONS:

1. Low credit usage: Work quickly and minimally. Do NOT perform unnecessary tests, long browser runs, or extra verifications to keep credit consumption minimal.

2. Cloud & Database setup: Enable Lovable Cloud and set up all required database tables, schema, triggers, and RLS policies from the repository (profiles, watch progress, watch parties, etc.). 

3. Do NOT migrate any old user data. Enable email auto-confirm for signups.

4. Set the admin code / passkey to: 0307

5. Movie & Search Fix:

   - In search, ensure queries for "nazha" or "nezha" resolve correctly to the actual animated films ("New Gods: Nezha Reborn" TMDB ID: 663558 and "Ne Zha" TMDB ID: 615453).

   - Verify the movie player loads the right TMDB title and streams correctly so it does not play an unrelated movie.

@ @connector:github:"GitHub API"

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://birchos-movie-mingle.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a171dfa4-7b25-4bec-a122-9d6422361b7b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
