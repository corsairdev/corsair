import { createCorsair } from 'corsair/core';
import { tsheets } from './index';

const { TSHEETS_LIVE, TSHEETS_ACCESS_TOKEN } = process.env;
const enabled = TSHEETS_LIVE === '1' && TSHEETS_ACCESS_TOKEN;
if (!enabled)
	process.stderr.write(
		'Skipping QuickBooks Time live tests. Set TSHEETS_LIVE and TSHEETS_ACCESS_TOKEN to enable them.\n',
	);

(enabled ? describe : describe.skip)('QuickBooks Time live API', () => {
	it('reads the authorised user', async () => {
		const corsair = createCorsair({
			plugins: [tsheets({ key: TSHEETS_ACCESS_TOKEN })],
		});
		await expect(
			corsair.tsheets.api.currentUser.get({}),
		).resolves.toBeDefined();
	});
});
