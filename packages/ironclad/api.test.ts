import { createCorsair } from 'corsair/core';
import { ironclad } from './index';

const key = process.env.IRONCLAD_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Ironclad live tests. Set IRONCLAD_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Ironclad CLM live API', () => {
	it('reads one page of workflows', async () => {
		const client = createCorsair({
			plugins: [ironclad({ key, apiOrigin: process.env.IRONCLAD_API_ORIGIN })],
		});
		const result = await client.ironclad.api.workflows.list({
			asUserEmail: process.env.IRONCLAD_AS_USER_EMAIL,
		});
		expect(result.list).toEqual(expect.any(Array));
	});
});
