import { createCorsair } from 'corsair/core';
import { crossref } from './index';

const enabled = process.env.CROSSREF_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public Crossref reads. Set CROSSREF_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'Crossref live public reads through Corsair',
	() => {
		const {
			crossref: { api },
		} = createCorsair({
			plugins: [crossref({ permissions: { mode: 'readonly' } })],
		});
		it('works.get reads public metadata', async () => {
			const result = await api.works.get({ doi: '10.1038/nature12373' });
			expect(result.message.DOI.toLowerCase()).toBe('10.1038/nature12373');
		});
		it('works.agency reads public metadata', async () => {
			const result = await api.works.agency({ doi: '10.1038/nature12373' });
			expect(result.message.agency.id).toBe('crossref');
		});
		it('works.search reads public metadata', async () => {
			const result = await api.works.search({
				rows: 1,
				cursor: '*',
				filter: 'type:journal-article',
				title: 'thermometry',
			});
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('journals.get reads public metadata', async () => {
			const result = await api.journals.get({ issn: '0028-0836' });
			expect(result.message.ISSN).toContain('0028-0836');
		});
		it('journals.works reads public metadata', async () => {
			const result = await api.journals.works({ issn: '0028-0836', rows: 1 });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('journals.search reads public metadata', async () => {
			const result = await api.journals.search({ rows: 1, query: 'Nature' });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('members.get reads public metadata', async () => {
			const result = await api.members.get({ memberId: 120 });
			expect(Number(result.message.id)).toBe(120);
		});
		it('members.works reads public metadata', async () => {
			const result = await api.members.works({ memberId: 120, rows: 1 });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('members.search reads public metadata', async () => {
			const result = await api.members.search({ rows: 1, query: 'Oxford' });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('funders.get reads public metadata', async () => {
			const result = await api.funders.get({ funderId: '100000001' });
			expect(String(result.message.id)).toBe('100000001');
		});
		it('funders.works reads public metadata', async () => {
			const result = await api.funders.works({
				funderId: '100000001',
				rows: 1,
			});
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('funders.search reads public metadata', async () => {
			const result = await api.funders.search({
				rows: 1,
				query: 'National Science Foundation',
			});
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('prefixes.get reads public metadata', async () => {
			const result = await api.prefixes.get({ prefix: '10.1038' });
			expect(result.message.prefix).toContain('10.1038');
		});
		it('prefixes.works reads public metadata', async () => {
			const result = await api.prefixes.works({ prefix: '10.1038', rows: 1 });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('types.get reads public metadata', async () => {
			const result = await api.types.get({ typeId: 'journal-article' });
			expect(result.message.id).toBe('journal-article');
		});
		it('types.works reads public metadata', async () => {
			const result = await api.types.works({
				typeId: 'journal-article',
				rows: 1,
			});
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('types.list reads public metadata', async () => {
			const result = await api.types.list({ rows: 1 });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
		it('licenses.list reads public metadata', async () => {
			const result = await api.licenses.list({ rows: 1 });
			expect(result.message.items.length).toBeGreaterThan(0);
		});
	},
);
