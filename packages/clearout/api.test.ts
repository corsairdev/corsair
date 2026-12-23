import { createCorsair } from 'corsair/core';
import { clearout } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.CLEAROUT_API_KEY
		: undefined;

if (!key)
	process.stderr.write(
		'Skipping Clearout live tests: set CORSAIR_PLUGIN_LIVE=1 and CLEAROUT_API_KEY\n',
	);

(key ? describe : describe.skip)('Clearout live API', () => {
	it('returns remaining credits', async () => {
		const { api } = createCorsair({
			plugins: [clearout({ key, baseUrl: process.env.CLEAROUT_API_BASE })],
		}).clearout;
		const result = await api.account.getCredits({});
		expect(result.data?.total_remaining_credits).toEqual(expect.any(Number));
	});
});
