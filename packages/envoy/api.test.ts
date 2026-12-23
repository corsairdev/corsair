import { createCorsair } from 'corsair/core';
import { envoy } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ENVOY_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Envoy live tests. Set CORSAIR_PLUGIN_LIVE=1 and ENVOY_API_KEY to enable.\n',
	);

(key ? describe : describe.skip)('Envoy live API', () => {
	it('lists the key organization', async () => {
		const app = createCorsair({ plugins: [envoy({ key })] });
		await expect(app.envoy.api.companies.list({})).resolves.toMatchObject({
			data: expect.any(Array),
		});
	});
});
