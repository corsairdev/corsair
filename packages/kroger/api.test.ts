import { createCorsair } from 'corsair/core';
import { kroger } from './index';

const clientId = process.env.KROGER_CLIENT_ID;
const clientSecret = process.env.KROGER_CLIENT_SECRET;
const ready = Boolean(clientId && clientSecret);
if (!ready)
	process.stderr.write(
		'Skipping Kroger live tests. Set KROGER_CLIENT_ID and KROGER_CLIENT_SECRET to enable them.\n',
	);

(ready ? describe : describe.skip)('Kroger public live API', () => {
	it('reads documented product search with the application token', async () => {
		const corsair = createCorsair({
			plugins: [kroger({ authType: 'api_key', clientId, clientSecret })],
		});
		const result = await corsair.kroger.api.products.list({
			term: 'milk',
			limit: 1,
		});
		expect(result.data).toEqual(expect.any(Array));
	});
});
