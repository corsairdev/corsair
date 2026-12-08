import { createCorsair } from 'corsair/core';
import { tableau } from './index';

const instanceUrl = process.env.TABLEAU_INSTANCE_URL;
const tokenName = process.env.TABLEAU_PAT_NAME;
const key = process.env.TABLEAU_PAT_SECRET;
const ready = Boolean(instanceUrl && tokenName && key);

if (!ready) {
	process.stderr.write(
		'Skipping Tableau live tests. Set TABLEAU_INSTANCE_URL, TABLEAU_PAT_NAME, and TABLEAU_PAT_SECRET to enable them.\n',
	);
}

(ready ? describe : describe.skip)('Tableau live API', () => {
	it('lists projects on the signed-in site', async () => {
		const corsair = createCorsair({
			plugins: [
				tableau({
					instanceUrl,
					tokenName,
					key,
					siteContentUrl: process.env.TABLEAU_SITE_CONTENT_URL,
					apiVersion: process.env.TABLEAU_API_VERSION,
				}),
			],
		});
		const result = await corsair.tableau.api.projects.list({
			pageSize: 1,
			pageNumber: 1,
		});
		expect(result.pagination).toBeDefined();
	});
});
