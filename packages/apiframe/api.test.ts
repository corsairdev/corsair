import { createCorsair } from 'corsair/core';
import { apiframe } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.APIFRAME_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping Apiframe live tests. Set CORSAIR_PLUGIN_LIVE=1 and APIFRAME_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('Apiframe live API', () => {
	it('reads team information', async () => {
		const app = createCorsair({ plugins: [apiframe({ key })] });
		const page = await app.apiframe.api.account.get({});
		expect(page).toEqual(
			expect.objectContaining({
				team: expect.any(Object),
			}),
		);
	});
});
