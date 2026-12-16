import { createCorsair } from 'corsair/core';
import { contentdrips } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.CONTENTDRIPS_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping ContentDrips live tests. Set CORSAIR_PLUGIN_LIVE=1 and CONTENTDRIPS_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('ContentDrips live API', () => {
	it('reads queue statistics', async () => {
		const app = createCorsair({ plugins: [contentdrips({ key })] });
		const page = await app.contentdrips.api.queue.getStats({});
		expect(page).toEqual(
			expect.objectContaining({
				queue_stats: expect.objectContaining({ waiting: expect.any(Number) }),
			}),
		);
	});
});
