import { createCorsair } from 'corsair/core';
import { sendspark } from './index';

const key = process.env.SENDSPARK_API_KEY;
const apiSecret = process.env.SENDSPARK_API_SECRET;
if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Sendspark live tests. Set SENDSPARK_API_KEY and SENDSPARK_API_SECRET to enable them.\n',
	);

(key && apiSecret ? describe : describe.skip)('Sendspark live API', () => {
	it('reads the credential workspace identifier', async () => {
		const corsair = createCorsair({ plugins: [sendspark({ key, apiSecret })] });
		await expect(
			corsair.sendspark.api.workspaces.getIdentifier({}),
		).resolves.toMatchObject({ workspaceId: expect.any(String) });
	});
});
