import { createCorsair } from 'corsair/core';
import { arxiv } from './index';

const enabled = process.env.ARXIV_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public Arxiv reads. Set ARXIV_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'Arxiv live public reads through Corsair',
	() => {
		const {
			arxiv: { api },
		} = createCorsair({
			plugins: [arxiv({ permissions: { mode: 'readonly' } })],
		});
		it('papers.get reads public metadata', async () => {
			const result = await api.papers.get({ id: 'hep-ex/0307015v1' });
			expect(result.id).toContain('hep-ex/0307015v1');
		});
		it('papers.batch reads public metadata', async () => {
			const result = await api.papers.batch({
				ids: ['1706.03762', '0704.0001'],
			});
			expect(result.entries.some((p) => p.id.includes('1706.03762'))).toBe(
				true,
			);
		});
		it('papers.search reads public metadata', async () => {
			const result = await api.papers.search({
				query: 'all:electron',
				start: 0,
				limit: 1,
			});
			expect(result.entries[0]?.title).toBeTruthy();
		});
		it('papers.find reads public metadata', async () => {
			const result = await api.papers.find({
				category: 'cs.LG',
				title: 'learning',
				limit: 1,
				sortBy: 'submittedDate',
				sortOrder: 'descending',
			});
			expect(result.entries.length).toBe(1);
		});
		it('feeds.announcements reads public metadata', async () => {
			const result = await api.feeds.announcements({ categories: ['math.QA'] });
			expect(result.title).toBeTruthy();
		});
	},
);
