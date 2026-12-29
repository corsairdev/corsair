import { createCorsair } from 'corsair/core';
import { ror } from './index';

const enabled = process.env.ROR_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public ROR reads. Set ROR_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'ROR live public reads through Corsair',
	() => {
		const {
			ror: { api },
		} = createCorsair({
			plugins: [ror({ permissions: { mode: 'readonly' } })],
		});
		it('organizations.get reads public metadata', async () => {
			const result = await api.organizations.get({
				rorId: 'https://ror.org/00b30xv10',
			});
			expect(result.id).toBe('https://ror.org/00b30xv10');
		});
		it('organizations.list reads public metadata', async () => {
			const result = await api.organizations.list({ page: 1 });
			expect(result.items.length).toBeGreaterThan(0);
		});
		it('organizations.search reads public metadata', async () => {
			const result = await api.organizations.search({
				query: 'University of Pennsylvania',
				countryCode: 'US',
				type: 'education',
			});
			expect(result.items.some((o) => o.id.endsWith('00b30xv10'))).toBe(true);
		});
		it('organizations.advanced reads public metadata', async () => {
			const result = await api.organizations.advanced({
				expression: 'domains:upenn.edu',
			});
			expect(result.items.length).toBeGreaterThan(0);
		});
		it('organizations.related reads public metadata', async () => {
			const result = await api.organizations.related({
				rorId: '02en5vm52',
				status: 'inactive',
			});
			expect(result.items.length).toBeGreaterThan(0);
		});
		it('organizations.changes reads public metadata', async () => {
			const result = await api.organizations.changes({
				from: '2024-12-01',
				until: '2024-12-31',
				allStatus: true,
			});
			expect(result.items.length).toBeGreaterThan(0);
		});
		it('affiliations.match reads public metadata', async () => {
			const result = await api.affiliations.match({
				affiliation: 'University of Pennsylvania, Philadelphia, USA',
			});
			expect(
				result.items.some((i) => i.organization.id.endsWith('00b30xv10')),
			).toBe(true);
		});
	},
);
