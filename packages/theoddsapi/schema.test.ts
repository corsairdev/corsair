import { TheOddsApiSchema } from './schema';
import { OddsEventEntity } from './schema/database';

describe('TheOddsApiSchema', () => {
	it('stores the event id and the two team names', () => {
		expect(Object.keys(TheOddsApiSchema.entities)).toEqual(['events']);
		expect(
			OddsEventEntity.safeParse({
				id: 'ev1',
				sportKey: 'basketball_nba',
				homeTeam: 'A',
				awayTeam: 'B',
			}).success,
		).toBe(true);
		expect(
			OddsEventEntity.safeParse({ sportKey: 'basketball_nba' }).success,
		).toBe(false);
	});
});
