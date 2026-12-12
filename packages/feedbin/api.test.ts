import { createCorsair } from 'corsair/core';
import { feedbin } from './index';

const key = process.env.FEEDBIN_PASSWORD;
const email = process.env.FEEDBIN_EMAIL;
if (!key || !email)
	process.stderr.write(
		'Skipping Feedbin live tests. Set FEEDBIN_EMAIL and FEEDBIN_PASSWORD to enable them.\n',
	);

(key && email ? describe : describe.skip)('Feedbin live API', () => {
	it('verifies the configured Feedbin account', async () => {
		const api = createCorsair({ plugins: [feedbin({ key, email })] }).feedbin
			.api;
		await expect(api.account.verify({})).resolves.toEqual({
			ok: true,
			status: 200,
		});
	}, 35_000);
});
