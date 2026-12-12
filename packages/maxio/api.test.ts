import { createCorsair } from 'corsair/core';
import { maxio } from './index';

const key = process.env.MAXIO_API_KEY;

const site = process.env.MAXIO_SITE;
const region = process.env.MAXIO_REGION === 'eu' ? 'eu' : 'us';
if (!key || !site)
	process.stderr.write(
		'Skipping Maxio live tests. Set MAXIO_API_KEY and MAXIO_SITE to enable them.\n',
	);

(key && site ? describe : describe.skip)('Maxio live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [maxio({ key, site, region })] });
		const result = await corsair.maxio.api.customers.list({
			page: 1,
			per_page: 10,
		});
		expect(Array.isArray(result)).toBe(true);
	});
});
