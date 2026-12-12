import { createCorsair } from 'corsair/core';
import { alttextlab } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ALTTEXTLAB_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping AltTextLab live tests. Set CORSAIR_PLUGIN_LIVE=1 and ALTTEXTLAB_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('AltTextLab live API', () => {
	it('reads account information', async () => {
		const app = createCorsair({ plugins: [alttextlab({ key })] });
		const page = await app.alttextlab.api.account.get({});
		expect(page).toHaveProperty('credits');
		if ('credits' in page) {
			expect(
				typeof page.credits === 'number' || typeof page.credits === 'string',
			).toBe(true);
			expect(Number(page.credits)).toBeGreaterThanOrEqual(0);
		}
	});
});
