import { createCorsair } from 'corsair/core';
import { heyzine } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.HEYZINE_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Heyzine live API tests. Set CORSAIR_PLUGIN_LIVE=1 and HEYZINE_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Heyzine live API', () => {
	it('lists flipbooks', async () => {
		const client = createCorsair({ plugins: [heyzine({ key })] });
		expect(await client.heyzine.api.flipbooks.list({})).toEqual(
			expect.any(Array),
		);
	});
});
