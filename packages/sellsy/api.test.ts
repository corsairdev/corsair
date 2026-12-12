import { createCorsair } from 'corsair/core';
import { sellsy } from './index';

const clientId = process.env.SELLSY_CLIENT_ID;
const clientSecret = process.env.SELLSY_CLIENT_SECRET;
if (!clientId || !clientSecret)
	process.stderr.write(
		'Skipping Sellsy live tests. Set SELLSY_CLIENT_ID and SELLSY_CLIENT_SECRET to enable them.\n',
	);

(clientId && clientSecret ? describe : describe.skip)('Sellsy live API', () => {
	it('returns the token quota', async () => {
		const corsair = createCorsair({
			plugins: [sellsy({ clientId, clientSecret })],
		});
		await expect(corsair.sellsy.api.quotas.get({})).resolves.toEqual(
			expect.any(Object),
		);
	});
});
