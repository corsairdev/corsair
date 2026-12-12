import { createCorsair } from 'corsair/core';
import { orshot } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ORSHOT_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping Orshot live tests. Set CORSAIR_PLUGIN_LIVE=1 and ORSHOT_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('Orshot live API', () => {
	it('lists studio templates', async () => {
		const app = createCorsair({ plugins: [orshot({ key })] });
		const page = await app.orshot.api.templates.list({ limit: 1 });
		expect(page).toEqual(
			expect.objectContaining({
				data: expect.any(Array),
			}),
		);
	});
});
