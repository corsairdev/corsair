import { createCorsair } from 'corsair/core';
import { savvycal } from './index';

const key = process.env.SAVVYCAL_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping SavvyCal live tests. Set SAVVYCAL_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('SavvyCal Meetings live API', () => {
	it('returns the authenticated user', async () => {
		const client = createCorsair({ plugins: [savvycal({ key })] });
		const result = await client.savvycal.api.users.me({});
		expect(result.id).toEqual(expect.any(String));
	});
});
