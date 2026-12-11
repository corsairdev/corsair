import { createCorsair } from 'corsair/core';
import { myob } from './index';

const key = process.env.MYOB_ACCESS_TOKEN;

const clientId = process.env.MYOB_CLIENT_ID;

if (!key || !clientId)
	process.stderr.write(
		'Skipping MYOB live tests. Set MYOB_ACCESS_TOKEN and MYOB_CLIENT_ID to enable them.\n',
	);

(key && clientId ? describe : describe.skip)('MYOB live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [myob({ key, clientId })] });
		const result = await corsair.myob.api.companyFiles.list({});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
