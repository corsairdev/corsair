import { createCorsair } from 'corsair/core';
import { youcanbookme } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.YOUCANBOOKME_API_KEY : undefined;
const accountId = enabled ? process.env.YOUCANBOOKME_ACCOUNT_ID : undefined;
if (!key || !accountId)
	process.stderr.write(
		'Skipping YouCanBookMe live API tests. Set CORSAIR_PLUGIN_LIVE=1, YOUCANBOOKME_API_KEY and YOUCANBOOKME_ACCOUNT_ID to enable them.\n',
	);

(key && accountId ? describe : describe.skip)('YouCanBookMe live API', () => {
	it('lists booking pages', async () => {
		const client = createCorsair({
			plugins: [youcanbookme({ key, accountId })],
		});
		expect(await client.youcanbookme.api.profiles.list({})).toEqual(
			expect.any(Array),
		);
	});
});
