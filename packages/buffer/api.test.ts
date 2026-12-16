import { createCorsair } from 'corsair/core';
import { buffer } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.BUFFER_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Buffer live tests. Set CORSAIR_PLUGIN_LIVE=1 and BUFFER_API_KEY.\n',
	);
(key ? describe : describe.skip)('Buffer live API', () => {
	it('reads the account without making a change', async () => {
		const { api } = createCorsair({ plugins: [buffer({ key })] }).buffer;
		await expect(api.account.get({})).resolves.toHaveProperty('organizations');
	});
});
