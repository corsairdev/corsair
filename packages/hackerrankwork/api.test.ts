import { createCorsair } from 'corsair/core';
import { hackerrankwork } from './index';

const { HACKERRANKWORK_LIVE, HACKERRANKWORK_API_KEY } = process.env;
const live = HACKERRANKWORK_LIVE === '1' && HACKERRANKWORK_API_KEY;
if (!live) {
	process.stderr.write(
		'HackerRank Work live test skipped. Set HACKERRANKWORK_LIVE=1 and HACKERRANKWORK_API_KEY to run it.\n',
	);
}

(live ? describe : describe.skip)('HackerRank Work live API', () => {
	it('lists users visible to the personal API token', async () => {
		const corsair = createCorsair({
			plugins: [hackerrankwork({ key: HACKERRANKWORK_API_KEY })],
		});
		expect(
			await corsair.hackerrankwork.api.users.list({ limit: 1 }),
		).toMatchObject({ data: expect.any(Array) });
	});
});
