import { createCorsair } from 'corsair/core';
import { reloadly } from './index';

const key = process.env.RELOADLY_CLIENT_SECRET;
const clientId = process.env.RELOADLY_CLIENT_ID;

if (!key || !clientId)
	process.stderr.write(
		'Skipping Reloadly live tests. Set RELOADLY_CLIENT_ID and RELOADLY_CLIENT_SECRET to enable them.\n',
	);

(key && clientId ? describe : describe.skip)('Reloadly live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [reloadly({ key, clientId, environment: 'sandbox' })],
		});
		const result = await corsair.reloadly.api.airtime.getBalance({});
		expect('balance' in result && result.balance).toBeDefined();
	});
});
