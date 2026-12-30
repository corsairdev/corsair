import { createCorsair } from 'corsair/core';
import { bingwebmaster } from './index';

const token = process.env.BINGWEBMASTER_ACCESS_TOKEN?.trim();
if (!token)
	process.stderr.write(
		'Skipping Bing Webmaster live tests. Set BINGWEBMASTER_ACCESS_TOKEN to enable them.\n',
	);

(token ? describe : describe.skip)('Bing Webmaster live API', () => {
	it('lists the sites registered to the connection', async () => {
		const client = createCorsair({ plugins: [bingwebmaster({ key: token })] });
		const result = await client.bingwebmaster.api.sites.list({});
		expect(Array.isArray(result.d)).toBe(true);
	});
});
