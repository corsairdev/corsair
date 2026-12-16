import { createCorsair } from 'corsair/core';
import { favro } from './index';

const key = process.env.FAVRO_API_KEY;
const email = process.env.FAVRO_API_EMAIL;
if (!key || !email)
	process.stderr.write(
		'Skipping Favro live tests. Set FAVRO_API_KEY and FAVRO_API_EMAIL to enable them.\n',
	);

(key && email ? describe : describe.skip)('Favro live API', () => {
	it('lists organizations the token is authorized to see', async () => {
		const api = createCorsair({ plugins: [favro({ key, email })] }).favro.api;
		await expect(api.organizations.list({ limit: 1 })).resolves.toMatchObject({
			entities: expect.any(Array),
		});
	}, 35_000);
});
