import { createCorsair } from 'corsair/core';
import { coresignal } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.CORESIGNAL_API_KEY
		: undefined;

if (!key)
	process.stderr.write(
		'Skipping Coresignal live tests: CORESIGNAL_API_KEY is not set\n',
	);

(key ? describe : describe.skip)('Coresignal live API', () => {
	it('searches company records with an API key', async () => {
		const { api } = createCorsair({
			plugins: [coresignal({ key })],
		}).coresignal;
		const result = await api.companies.search({
			query: { match_phrase: { company_name: 'Thermo Fisher Scientific' } },
			items_per_page: 1,
		});
		expect(Array.isArray(result.items)).toBe(true);
	});
});
