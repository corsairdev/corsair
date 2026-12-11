import { createCorsair } from 'corsair/core';
import { nationbuilder } from './index';

const key = process.env.NATIONBUILDER_API_KEY;
const nationSlug = process.env.NATIONBUILDER_NATION_SLUG;

if (!key || !nationSlug)
	process.stderr.write(
		'Skipping NationBuilder live tests. Set NATIONBUILDER_API_KEY and NATIONBUILDER_NATION_SLUG to enable them.\n',
	);

(key && nationSlug ? describe : describe.skip)('NationBuilder live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [nationbuilder({ key, nationSlug })],
		});
		const result = await corsair.nationbuilder.api.sites.list({});
		expect(result.data).toBeDefined();
	});
});
