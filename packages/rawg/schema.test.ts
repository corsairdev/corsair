import { RawgSchema } from './schema';
import { RawgCatalogEntity, RawgGameEntity } from './schema/database';

describe('RawgSchema', () => {
	it('keeps each catalog type in its own table', () => {
		expect(RawgSchema.version).toBe('1.0.0');
		expect(Object.keys(RawgSchema.entities).sort()).toEqual([
			'creators',
			'developers',
			'games',
			'genres',
			'platforms',
			'publishers',
			'stores',
			'tags',
		]);
	});

	it('stores the summary fields of a game', () => {
		const parsed = RawgGameEntity.parse({
			id: '3498',
			name: 'Grand Theft Auto V',
			released: '2013-09-17',
			metacritic: 92,
			rating: 4.47,
			description: 'not kept',
		});
		expect(parsed).toEqual({
			id: '3498',
			name: 'Grand Theft Auto V',
			released: '2013-09-17',
			metacritic: 92,
			rating: 4.47,
		});
		expect(RawgGameEntity.safeParse({ name: 'x' }).success).toBe(false);
	});

	it('accepts the nulls RAWG sends', () => {
		expect(
			RawgCatalogEntity.safeParse({
				id: '1',
				name: 'Steam',
				slug: 'steam',
				games_count: null,
				image_background: null,
			}).success,
		).toBe(true);
	});
});
