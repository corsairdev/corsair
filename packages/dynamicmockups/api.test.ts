import { createCorsair } from 'corsair/core';
import { dynamicmockups } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.DYNAMICMOCKUPS_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping Dynamic Mockups live tests. Set CORSAIR_PLUGIN_LIVE=1 and DYNAMICMOCKUPS_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('Dynamic Mockups live API', () => {
	it('lists catalogs', async () => {
		const app = createCorsair({ plugins: [dynamicmockups({ key })] });
		const page = await app.dynamicmockups.api.catalogs.list({});
		expect(page).toEqual(
			expect.objectContaining({
				data: expect.any(Array),
			}),
		);
	});
});
