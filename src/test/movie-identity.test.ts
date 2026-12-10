import { describe, expect, it } from 'vitest';
import { isNeZhaQuery, NE_ZHA_MOVIE_IDS, needsExplicitTmdbMovie } from '@/lib/movie-identity';
import { customPlayerUrl } from '@/lib/custom-player-sources';
describe('Ne Zha identity', () => {
  it.each(['nazha', 'nezha'])('resolves %s to the two requested films', query => {
    expect(isNeZhaQuery(query)).toBe(true);
    expect(NE_ZHA_MOVIE_IDS).toEqual([663558, 615453]);
  });
  it('does not hijack unrelated titles', () => expect(isNeZhaQuery('Avatar')).toBe(false));
  it.each(['663558', '615453'])('uses explicit TMDB movie identity for %s', id => {
    expect(needsExplicitTmdbMovie(id)).toBe(true);
    expect(customPlayerUrl('autoembed', 'movie', id)).toBe(`https://autoembed.co/movie/tmdb/${id}?autoplay=1&auto_play=1`);
  });
});
