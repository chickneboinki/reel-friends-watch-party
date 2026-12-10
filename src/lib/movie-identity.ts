/** Exact TMDB identities; title aliases never become provider-specific numeric IDs. */
export const NE_ZHA_MOVIE_IDS = [663558, 615453] as const;
export function isNeZhaQuery(query: string): boolean {
  return /^(?:nazha|nezha|nezha reborn|new gods nezha reborn)$/.test(query.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim().replace(/^ne zha/, 'nezha').replace(/^na zha/, 'nazha'));
}
export function needsExplicitTmdbMovie(id: string): boolean {
  return NE_ZHA_MOVIE_IDS.some(movieId => String(movieId) === id);
}
