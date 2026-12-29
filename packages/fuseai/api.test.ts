import { createCorsair } from 'corsair/core';
import { fuseai } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.FUSEAI_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Fuse AI live tests. Set CORSAIR_PLUGIN_LIVE=1 and FUSEAI_API_KEY to enable.\n',
	);

(key ? describe : describe.skip)('Fuse AI live API', () => {
	it('checks authentication without starting an enrichment job', async () => {
		const app = createCorsair({ plugins: [fuseai({ key })] });
		await expect(app.fuseai.api.account.getMe({})).resolves.toMatchObject({
			user: expect.any(Object),
		});
	});
});
