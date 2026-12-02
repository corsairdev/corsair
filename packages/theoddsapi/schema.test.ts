import { TheOddsApiSchema } from './schema';
import { OddsEventEntity, OddsSportEntity } from './schema/database';

describe('TheOddsApiSchema', () => {
	it('keeps sports and events, never prices', () => {
		expect(TheOddsApiSchema.version).toBe('1.0.0');
		expect(Object.keys(TheOddsApiSchema.entities).sort()).toEqual([
			'events',
			'sports',
		]);
		const event = OddsEventEntity.parse({
			id: 'e1',
			home_team: 'A',
			away_team: 'B',
			commence_time: 1765130400,
			bookmakers: [{ key: 'draftkings' }],
		});
		expect(event).not.toHaveProperty('bookmakers');
		expect(OddsSportEntity.safeParse({ title: 'NFL' }).success).toBe(false);
	});
});
