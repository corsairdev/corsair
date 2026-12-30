import { createCorsair } from 'corsair/core';
import { luma } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.LUMA_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Luma live API tests. Set CORSAIR_PLUGIN_LIVE=1 and LUMA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Luma live API', () => {
	it('checks API key metadata', async () => {
		const client = createCorsair({ plugins: [luma({ key })] });
		expect(await client.luma.api.apiKeys.getSelf({})).toEqual(
			expect.objectContaining({ id: expect.any(String) }),
		);
	});
});
