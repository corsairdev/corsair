import { createCorsair } from 'corsair/core';
import { artic } from './index';

const { artworks, exhibitions, images, galleries } = createCorsair({
	plugins: [
		artic({
			key: 'fixture-project (team@museum-fixture.org)',
			permissions: { mode: 'open' },
		}),
	],
}).artic.api;
const page = (...data: object[]) => ({ data, info: {}, config: {} });
function answer(body: object) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body));
}
const query = () =>
	new URL(String(jest.mocked(fetch).mock.lastCall?.[0])).searchParams;
const filters = () => JSON.parse(query().get('params') ?? '').query.bool.filter;
afterEach(() => jest.restoreAllMocks());

it('finds works that were being made in a year, also those that took longer', async () => {
	answer(page());
	await artworks.search({ from_year: 1890, to_year: 1890 });
	expect(filters()).toEqual([
		{ range: { date_end: { gte: 1890 } } },
		{ range: { date_start: { lte: 1890 } } },
	]);
});
it('leaves years in the future out when the newest come first', async () => {
	answer(page());
	await artworks.search({ sort: 'newest' });
	const last = new Date().getUTCFullYear();
	expect(filters()).toEqual([{ range: { date_start: { lte: last } } }]);
	await artworks.search({ sort: 'newest', to_year: 1900 });
	expect(filters()).toEqual([{ range: { date_start: { lte: 1900 } } }]);
});
it('finds the exhibitions that are open on a day', async () => {
	answer(page());
	await exhibitions.search({ open_on: '2026-12-25' });
	expect(filters()).toEqual([
		{ range: { aic_start_at: { lte: '2026-12-25' } } },
		{ range: { aic_end_at: { gte: '2026-12-25' } } },
	]);
});

it('refuses a span that ends before it starts', async () => {
	const sent = answer(page());
	await expect(
		artworks.search({ from_year: 1886, to_year: 1884 }),
	).rejects.toThrow('earlier year');
	await expect(
		exhibitions.search({ from: '2020-02-01', to: '2020-01-01' }),
	).rejects.toThrow('earlier date');
	expect(sent).not.toHaveBeenCalled();
});

describe('lists by ID', () => {
	it('know an ID in capitals', async () => {
		const id = 'fa7b2c10-60e7-11fc-7f54-14295ec9510b';
		answer(page({ id }));
		await expect(
			images.list({ ids: [id.toUpperCase()] }),
		).resolves.toMatchObject({ missing: [] });
	});
	it('name the IDs that the museum left out', async () => {
		answer(page({ id: 27992 }));
		await expect(artworks.list({ ids: [27992, 1] })).resolves.toMatchObject({
			missing: [1],
		});
		await expect(galleries.list({})).resolves.not.toHaveProperty('missing');
	});
	it('ask for the ID also when other fields are wanted', async () => {
		answer(page({ id: 27992, title: 'x' }));
		await artworks.list({ ids: [27992], fields: ['title'] });
		expect(query().get('fields')).toBe('id,title');
	});
	it('take no page, which the museum ignores there', async () => {
		const sent = answer(page());
		await expect(artworks.list({ ids: [1], page: 2 })).rejects.toThrow(
			'all at once',
		);
		expect(sent).not.toHaveBeenCalled();
	});
});

it('says why a search may be empty', async () => {
	answer(page());
	const [works, pictures, rooms] = await Promise.all([
		artworks.search({ department: 'Asian Art' }),
		images.search({ text: 'x' }),
		galleries.search({ text: 'x' }),
	]);
	expect(works.note).toContain('Arts of Asia');
	expect(pictures.note).toContain('image_id');
	expect(rooms.note).toContain('these words');
	const pagination = {
		total: 1,
		limit: 10,
		offset: 10,
		total_pages: 1,
		current_page: 2,
	};
	answer({ ...page(), pagination });
	await expect(artworks.search({ page: 2 })).resolves.toMatchObject({
		note: expect.stringContaining('This page is empty'),
	});
	answer(page({ id: 1 }));
	await expect(artworks.search({})).resolves.not.toHaveProperty('note');
});
