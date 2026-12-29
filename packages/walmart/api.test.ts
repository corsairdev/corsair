import { createCorsair } from 'corsair/core';
import { walmart } from './index';

const clientId = process.env.WALMART_CLIENT_ID;
const clientSecret = process.env.WALMART_CLIENT_SECRET;

if (!clientId || !clientSecret) {
	process.stderr.write(
		'Skipping Walmart live tests. Set WALMART_CLIENT_ID and WALMART_CLIENT_SECRET to enable them.\n',
	);
}

(clientId && clientSecret ? describe : describe.skip)(
	'Walmart Marketplace sandbox',
	() => {
		it('returns the sandbox item response', async () => {
			const corsair = createCorsair({
				plugins: [walmart({ clientId, clientSecret, sandbox: true })],
			});
			const result = await corsair.walmart.api.items.list({ limit: '1' });
			expect(result).toBeDefined();
		});
	},
);
