import { createCorsair } from 'corsair/core';
import { apiflash } from './index';

const key = process.env.APIFLASH_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping ApiFlash live tests. Set APIFLASH_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('ApiFlash live API', () => {
	it('reads current quota without creating a screenshot', async () => {
		const {
			apiflash: { api },
		} = createCorsair({ plugins: [apiflash({ key })] });
		expect(await api.quota.get({})).toHaveProperty('reset');
	});
});
