import { createCorsair } from 'corsair/core';
import { heymarket } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.HEYMARKET_API_KEY : undefined;
const secretId = enabled ? process.env.HEYMARKET_SECRET_ID : undefined;

if (!key) {
	process.stderr.write(
		'Skipping Heymarket live tests. Set CORSAIR_PLUGIN_LIVE=1 and HEYMARKET_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('Heymarket live API', () => {
	it('lists inboxes', async () => {
		const app = createCorsair({ plugins: [heymarket({ key, secretId })] });
		await expect(app.heymarket.api.inboxes.list({})).resolves.toEqual(
			expect.any(Array),
		);
	});
});
