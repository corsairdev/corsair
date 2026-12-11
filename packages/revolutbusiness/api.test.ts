import { createCorsair } from 'corsair/core';
import { revolutbusiness } from './index';

const key = process.env.REVOLUTBUSINESS_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Revolut Business live tests. Set REVOLUTBUSINESS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Revolut Business live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [
				revolutbusiness({
					key,
					sandbox: true,
					signingPrivateKey: process.env.REVOLUTBUSINESS_SIGNING_PRIVATE_KEY,
				}),
			],
		});
		const result = await corsair.revolutbusiness.api.accounts.list({});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
