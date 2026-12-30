import { createCorsair } from 'corsair/core';
import { zettle } from './index';

const key = process.env.ZETTLE_API_KEY;
const clientId = process.env.ZETTLE_CLIENT_ID;

if (!key || !clientId) {
	process.stderr.write(
		'Skipping Zettle live tests. Set ZETTLE_API_KEY and ZETTLE_CLIENT_ID to enable them.\n',
	);
}

(key && clientId ? describe : describe.skip)('Zettle live API', () => {
	it('identifies the authorized organization', async () => {
		const corsair = createCorsair({ plugins: [zettle({ key, clientId })] });
		const result = await corsair.zettle.api.account.get({});
		expect(result).toHaveProperty('organizationUuid');
	});
});
