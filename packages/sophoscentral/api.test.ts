import { createCorsair } from 'corsair/core';
import { sophoscentral } from './index';

const clientId = process.env.SOPHOSCENTRAL_CLIENT_ID;
const clientSecret = process.env.SOPHOSCENTRAL_CLIENT_SECRET;
const configured = Boolean(clientId && clientSecret);

if (!configured) {
	process.stderr.write(
		'Skipping Sophos Central live tests. Set SOPHOSCENTRAL_CLIENT_ID and SOPHOSCENTRAL_CLIENT_SECRET to enable them.\n',
	);
}

(configured ? describe : describe.skip)('Sophos Central live API', () => {
	it('lists endpoints in the discovered tenant', async () => {
		const corsair = createCorsair({
			plugins: [sophoscentral({ clientId, clientSecret })],
		});
		expect(
			await corsair.sophoscentral.api.endpoints.list({ pageSize: 10 }),
		).toEqual(expect.objectContaining({ items: expect.any(Array) }));
	});
});
