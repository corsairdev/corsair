import { createCorsair } from 'corsair/core';
import { kittai } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.KITTAI_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Kitt AI live tests. Set CORSAIR_PLUGIN_LIVE=1 and KITTAI_API_KEY to enable.\n',
	);

(key ? describe : describe.skip)('Kitt AI live API', () => {
	it('checks authentication without submitting an email job', async () => {
		const app = createCorsair({ plugins: [kittai({ key })] });
		await expect(app.kittai.api.credentials.test({})).resolves.toEqual({
			ok: true,
			status: 200,
		});
	});
});
