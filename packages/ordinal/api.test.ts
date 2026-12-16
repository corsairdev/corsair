import { createCorsair } from 'corsair/core';
import { ordinal } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ORDINAL_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Ordinal live API tests. Set CORSAIR_PLUGIN_LIVE=1 and ORDINAL_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Ordinal live API', () => {
	it('reads the connected workspace', async () => {
		const client = createCorsair({ plugins: [ordinal({ key })] });
		expect(await client.ordinal.api.workspace.get({})).toMatchObject({
			id: expect.any(String),
		});
	});
});
