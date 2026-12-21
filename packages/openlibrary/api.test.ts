import { createCorsair } from 'corsair/core';
import { openlibrary } from './index';

const enabled = process.env.OPENLIBRARY_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public OpenLibrary reads. Set OPENLIBRARY_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'OpenLibrary live public reads through Corsair',
	() => {
		const {
			openlibrary: { api },
		} = createCorsair({
			plugins: [openlibrary({ permissions: { mode: 'readonly' } })],
		});
		it('works.get reads public metadata', async () => {
			const result = await api.works.get({ workId: 'OL45804W' });
			expect(result.key).toBe('/works/OL45804W');
		});
		it('works.trending reads public metadata', async () => {
			const data = await api.works.trending({ period: 'daily', limit: 1 });
			expect(Array.isArray(data.works)).toBe(true);
		});
		it('subjects.search reads public metadata', async () => {
			const data = await api.subjects.search({ query: 'love', limit: 1 });
			expect(Array.isArray(data.docs)).toBe(true);
		});
		it('editions.search reads public metadata', async () => {
			const data = await api.editions.search({ query: 'fox', limit: 1 });
			expect(Array.isArray(data.docs)).toBe(true);
		});
		it('lists.search reads public metadata', async () => {
			const data = await api.lists.search({ query: 'book', limit: 1 });
			expect(Array.isArray(data.docs)).toBe(true);
		});
		it('lists.byUser reads public metadata', async () => {
			const data = await api.lists.byUser({ username: 'george08', limit: 1 });
			expect(Array.isArray(data.entries)).toBe(true);
		});
		it('lists.containing reads public metadata', async () => {
			const data = await api.lists.containing({
				seed: '/works/OL45804W',
				limit: 1,
			});
			expect(Array.isArray(data.entries)).toBe(true);
		});
		it('lists.get reads public metadata', async () => {
			const data = await api.lists.get({
				username: 'george08',
				listId: 'OL97L',
			});
			expect(Boolean(data.links.self)).toBe(true);
		});
		it('lists.seeds reads public metadata', async () => {
			const data = await api.lists.seeds({
				username: 'george08',
				listId: 'OL97L',
			});
			expect(Array.isArray(data.entries)).toBe(true);
		});
		it('lists.editions reads public metadata', async () => {
			const data = await api.lists.editions({
				username: 'george08',
				listId: 'OL97L',
				limit: 1,
			});
			expect(Array.isArray(data.entries)).toBe(true);
		});
		it('lists.subjects reads public metadata', async () => {
			const data = await api.lists.subjects({
				username: 'george08',
				listId: 'OL97L',
				limit: 1,
			});
			expect(Array.isArray(data.subjects)).toBe(true);
		});
		it('readingLog.get reads public metadata', async () => {
			const data = await api.readingLog.get({
				username: 'mekBot',
				shelf: 'want-to-read',
				limit: 1,
			});
			expect(Array.isArray(data.reading_log_entries)).toBe(true);
		});
		it('changes.recent reads public metadata', async () => {
			const data = await api.changes.recent({ limit: 1 });
			expect(Array.isArray(data)).toBe(true);
		});
		it('works.search reads public metadata', async () => {
			const result = await api.works.search({
				title: 'Fantastic Mr Fox',
				fields: ['author_name', 'first_publish_year'],
				limit: 1,
			});
			expect(result.docs[0]?.title).toBeTruthy();
		});
		it('works.editions reads public metadata', async () => {
			const result = await api.works.editions({
				workId: 'OL45804W',
				limit: 1,
				offset: 0,
			});
			expect(result.entries[0]?.key).toMatch(/^\/books\//);
		});
		it('works.ratings reads public metadata', async () => {
			const result = await api.works.ratings({ workId: 'OL18020194W' });
			expect(Number(result.summary.count)).toBeGreaterThanOrEqual(0);
		});
		it('works.bookshelves reads public metadata', async () => {
			const result = await api.works.bookshelves({ workId: 'OL18020194W' });
			expect(Number(result.counts.want_to_read)).toBeGreaterThanOrEqual(0);
		});
		it('editions.get reads public metadata', async () => {
			const result = await api.editions.get({ editionId: 'OL7353617M' });
			expect(result.key).toBe('/books/OL7353617M');
		});
		it('editions.byIsbn reads public metadata', async () => {
			const result = await api.editions.byIsbn({ isbn: '978-0-14-032872-1' });
			expect(result.key).toMatch(/^\/books\/OL\d+M$/);
		});
		it('authors.search reads public metadata', async () => {
			const result = await api.authors.search({
				query: 'j k rowling',
				limit: 1,
			});
			expect(result.docs[0]?.name).toBeTruthy();
		});
		it('authors.get reads public metadata', async () => {
			const result = await api.authors.get({ authorId: 'OL23919A' });
			expect(result.key).toBe('/authors/OL23919A');
		});
		it('authors.works reads public metadata', async () => {
			const result = await api.authors.works({
				authorId: 'OL23919A',
				limit: 1,
			});
			expect(result.entries[0]?.key).toMatch(/^\/works\//);
		});
		it('subjects.get reads public metadata', async () => {
			const result = await api.subjects.get({ subject: 'love', limit: 1 });
			expect(result.works[0]?.title).toBeTruthy();
		});
	},
);
