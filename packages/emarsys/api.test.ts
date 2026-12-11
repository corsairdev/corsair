import { createCorsair } from 'corsair/core';
import { emarsys } from './index';

const clientId = process.env.EMARSYS_CLIENT_ID;
const clientSecret = process.env.EMARSYS_CLIENT_SECRET;
const tokenEndpoint = process.env.EMARSYS_TOKEN_ENDPOINT;

if (!clientId || !clientSecret) {
	process.stderr.write(
		'Skipping SAP Emarsys live tests. Set EMARSYS_CLIENT_ID and EMARSYS_CLIENT_SECRET to enable them.\n',
	);
}

(clientId && clientSecret ? describe : describe.skip)(
	'SAP Emarsys live API',
	() => {
		it('reads customer settings', async () => {
			const corsair = createCorsair({
				plugins: [emarsys({ clientId, clientSecret, tokenEndpoint })],
			});
			expect(
				(await corsair.emarsys.api.accounts.getSettings({})).replyCode,
			).toBe(0);
		});
	},
);
