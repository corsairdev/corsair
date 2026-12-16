import { createCorsair } from 'corsair/core';
import { pushinator } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.PUSHINATOR_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping Pushinator live tests. Set CORSAIR_PLUGIN_LIVE=1 and PUSHINATOR_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('Pushinator live API', () => {
	it('lists channels', async () => {
		const app = createCorsair({ plugins: [pushinator({ key })] });
		const page = await app.pushinator.api.channels.list({});
		expect(page).toEqual(expect.objectContaining({ data: expect.any(Array) }));
	});
});
