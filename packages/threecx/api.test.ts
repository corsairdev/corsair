import { createCorsair } from 'corsair/core';
import { threecx } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.THREECX_API_KEY : undefined;
const clientId = enabled ? process.env.THREECX_CLIENT_ID : undefined;
const baseUrl = enabled ? process.env.THREECX_BASE_URL : undefined;
if (!key || !clientId || !baseUrl) {
	process.stderr.write(
		'Skipping 3CX live tests. Set CORSAIR_PLUGIN_LIVE=1 with THREECX_API_KEY, THREECX_CLIENT_ID, and THREECX_BASE_URL to enable.\n',
	);
}
(key && clientId && baseUrl ? describe : describe.skip)('3CX live API', () => {
	it('reads the PBX version', async () => {
		const app = createCorsair({
			plugins: [threecx({ key, clientId, baseUrl })],
		});
		await expect(app.threecx.api.system.getVersion({})).resolves.toMatchObject({
			version: expect.any(String),
		});
	});
});
