import { makeDungeonFighterOnlineRequest } from './client';
import { DungeonFighterOnlineResponseSchema } from './endpoints/types';

const LIVE_KEY = process.env.DUNGEONFIGHTERONLINE_API_KEY ?? '';
if (LIVE_KEY.length === 0) {
	console.warn(
		'Skipping Dungeon Fighter Online live API tests; set DUNGEONFIGHTERONLINE_API_KEY to run them.',
	);
}
const describeLive = LIVE_KEY.length > 0 ? describe : describe.skip;

describeLive('Dungeon Fighter Online live API (read-only)', () => {
	it('GET /df/servers returns a JSON object', async () => {
		const response = await makeDungeonFighterOnlineRequest(
			'/df/servers',
			LIVE_KEY,
		);
		expect(DungeonFighterOnlineResponseSchema.parse(response)).toBeDefined();
	});

	it('GET /df/jobs returns a JSON object', async () => {
		const response = await makeDungeonFighterOnlineRequest(
			'/df/jobs',
			LIVE_KEY,
		);
		expect(DungeonFighterOnlineResponseSchema.parse(response)).toBeDefined();
	});
});
