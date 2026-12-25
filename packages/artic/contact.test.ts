import { createCorsair } from 'corsair/core';
import { artic } from './index';

const contact = 'fixture-project (team@museum-fixture.org)';
const page = {
	pagination: {
		total: 0,
		limit: 10,
		offset: 0,
		total_pages: 0,
		current_page: 1,
	},
	data: [],
	info: {},
	config: {},
};
function sdk(key: string | undefined = contact) {
	return createCorsair({
		plugins: [artic({ key, permissions: { mode: 'open' } })],
	}).artic.api;
}
function answer(body: object | string, status = 200) {
	const text = typeof body === 'string' ? body : JSON.stringify(body);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(text, { status }));
}
const params = (sent: jest.SpyInstance) =>
	JSON.parse(
		new URL(String(sent.mock.lastCall?.[0])).searchParams.get('params') ?? '',
	);
afterEach(() => jest.restoreAllMocks());

describe('the contact', () => {
	it('goes into its own header and nowhere else', async () => {
		const sent = answer(page);
		await sdk(` ${contact} `).artworks.list({});
		const [url, init] = sent.mock.calls[0] ?? [];
		expect(new Headers(init?.headers).get('aic-user-agent')).toBe(contact);
		expect(String(url)).not.toContain('fixture');
	});
	it.each([
		'',
		'Example Research',
		'team@museum-fixture.org',
		'(team@museum-fixture.org)',
		'Example Research (admin@example.org)',
		'a@b.org\nX-Other: 1',
		'Müller team@museum-fixture.org',
	])('makes no call with %j and says what to add', async (key) => {
		const sent = answer(page);
		const error = await sdk(key)
			.artworks.list({})
			.catch((e: Error) => e);
		expect(String(error)).toContain('project name and a contact email address');
		expect(String(error)).not.toContain('X-Other');
		expect(sent).not.toHaveBeenCalled();
	});
});

describe('artworks.search', () => {
	it('turns every filter into a query', async () => {
		const sent = answer(page);
		await sdk().artworks.search({
			artist: 'Claude Monet',
			artist_id: 35809,
			type: 'Painting',
			from_year: -100,
			to_year: 1900,
			public_domain: false,
			on_view: true,
			has_image: true,
			sort: 'newest',
			fields: ['id'],
			page: 2,
		});
		expect(params(sent)).toEqual({
			query: {
				bool: {
					filter: [
						{ match_phrase: { artist_titles: 'Claude Monet' } },
						{ match_phrase: { artwork_type_title: 'Painting' } },
						{ term: { artist_ids: 35809 } },
						{ range: { date_end: { gte: -100 } } },
						{ range: { date_start: { lte: 1900 } } },
						{ term: { is_public_domain: false } },
						{ term: { is_on_view: true } },
						{ exists: { field: 'image_id' } },
					],
				},
			},
			sort: [{ date_start: 'desc' }],
			fields: ['id'],
			page: 2,
		});
	});
	it('works with words alone', async () => {
		const sent = answer(page);
		await sdk().artworks.search({ text: 'cats & dogs', fields: ['id'] });
		expect(params(sent)).toEqual({ q: 'cats & dogs', fields: ['id'] });
	});
	it('stops at the first 1000 results, as the museum does', async () => {
		const sent = answer(page);
		const search = sdk().artworks.search;
		await expect(search({ limit: 100, page: 11 })).rejects.toThrow(
			'first 1000 results',
		);
		expect(sent).not.toHaveBeenCalled();
		await search({ limit: 100, page: 10 });
		expect(sent).toHaveBeenCalledTimes(1);
	});
});

it('finds exhibitions by their opening', async () => {
	const sent = answer(page);
	await sdk().exhibitions.search({ to: '1999-12-31' });
	expect(params(sent)).toEqual({
		query: {
			bool: { filter: [{ range: { aic_start_at: { lte: '1999-12-31' } } }] },
		},
	});
});

it('returns as many records as it was asked for by ID', async () => {
	const sent = answer(page);
	const ids = Array.from({ length: 30 }, (_, i) => i + 1);
	await sdk().artworks.list({ ids });
	const { searchParams } = new URL(String(sent.mock.lastCall?.[0]));
	expect(searchParams.get('limit')).toBe('30');
	expect(searchParams.get('ids')).toBe(ids.join());
});

it('does not call a page that is too large an access problem', async () => {
	// Recorded on 2026-12-25. The museum answers with 403.
	const body = {
		status: 403,
		error: 'Invalid number of results',
		detail:
			'You have requested too many results. Please refine your parameters.',
	};
	answer(body, 403);
	await expect(sdk().artworks.list({ page: 9999 })).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('first 1000 only'),
	});
	answer('<!DOCTYPE html><title>Just a moment...</title>', 403);
	await expect(sdk().artworks.list({})).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('project name and contact address'),
	});
});

it('keeps the status of an error that has no text', async () => {
	answer('null', 503);
	await expect(sdk().artworks.list({})).rejects.toMatchObject({ status: 503 });
});
