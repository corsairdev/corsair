import { createCorsair } from 'corsair/core';
import { jiminny } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.JIMINNY_API_KEY
		: undefined;
const region = process.env.JIMINNY_REGION === 'eu' ? 'eu' : 'us';
if (!key)
	process.stderr.write(
		'Skipping Jiminny live tests. Set CORSAIR_PLUGIN_LIVE=1 and JIMINNY_API_KEY to enable.\n',
	);
(key ? describe : describe.skip)('Jiminny live API', () => {
	it('reads the key organization', async () => {
		const app = createCorsair({ plugins: [jiminny({ key, region })] });
		await expect(app.jiminny.api.organizations.get({})).resolves.toEqual(
			expect.any(Object),
		);
	});
});
