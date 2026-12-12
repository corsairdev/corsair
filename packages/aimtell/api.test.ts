import { createCorsair } from 'corsair/core';
import { aimtell } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.AIMTELL_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Aimtell live API tests. Set CORSAIR_PLUGIN_LIVE=1 and AIMTELL_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Aimtell live API', () => {
	it('lists active websites', async () => {
		const client = createCorsair({ plugins: [aimtell({ key })] });
		expect(await client.aimtell.api.websites.list({})).toEqual(
			expect.any(Array),
		);
	});
});
