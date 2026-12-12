import { createCorsair } from 'corsair/core';
import { demodesk } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.DEMODESK_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Demodesk live tests. Set CORSAIR_PLUGIN_LIVE=1 and DEMODESK_API_KEY to enable.\n',
	);
(key ? describe : describe.skip)('Demodesk live API', () => {
	it('reads the API key owner', async () => {
		const app = createCorsair({ plugins: [demodesk({ key })] });
		await expect(app.demodesk.api.users.me({})).resolves.toMatchObject({
			data: expect.anything(),
		});
	});
});
