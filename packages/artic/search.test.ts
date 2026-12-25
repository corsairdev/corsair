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
	const last = new Date().getUTCFullYear() + 1;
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

describe('lists by ID', () => {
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
	answer(page({ id: 1 }));
	await expect(artworks.search({})).resolves.not.toHaveProperty('note');
});
