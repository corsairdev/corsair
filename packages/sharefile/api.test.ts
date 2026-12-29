import { createCorsair } from 'corsair/core';
import { sharefile } from './index';

const key = process.env.SHAREFILE_ACCESS_TOKEN;
const apiOrigin = process.env.SHAREFILE_API_ORIGIN;
if (!key || !apiOrigin)
	process.stderr.write(
		'Skipping ShareFile live tests. Set SHAREFILE_ACCESS_TOKEN and SHAREFILE_API_ORIGIN to enable them.\n',
	);

(key && apiOrigin ? describe : describe.skip)('ShareFile V3 live API', () => {
	it('returns the current user identity', async () => {
		const client = createCorsair({ plugins: [sharefile({ key, apiOrigin })] });
		const account = await client.sharefile.api.users.getCurrent({});
		expect(account.Id).toEqual(expect.any(String));
	});
});
