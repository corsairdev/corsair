import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { noMatch } from './errors';
import { openfda } from './index';

const reply = { meta: {}, results: [] };
const search = { search: 'status:"Current"' };
function sdk(key?: string) {
	return createCorsair({
		plugins: [openfda({ key, permissions: { mode: 'open' } })],
	}).openfda.api;
}
function answer(body: object, init?: ResponseInit) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body, init));
}
const authorization = (sent: jest.SpyInstance) =>
	new Headers(sent.mock.calls[0]?.[1]?.headers).get('authorization');
afterEach(() => jest.restoreAllMocks());

it('works without a key and sends none', async () => {
	const sent = answer(reply);
	await sdk().drugShortages.search(search);
	expect(authorization(sent)).toBeNull();
});
it('sends the key in the header, never in the address', async () => {
	const sent = answer(reply);
	await sdk('fixture-key').drugShortages.search(search);
	expect(authorization(sent)).toBe('Basic Zml4dHVyZS1rZXk6');
	expect(String(sent.mock.calls[0]?.[0])).not.toContain('fixture-key');
});
it('refuses a key that cannot be sent, without repeating it', async () => {
	const sent = answer(reply);
	const error = await sdk('bad key\n')
		.drugShortages.search(search)
		.catch((e: Error) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain('bad key');
	expect(sent).not.toHaveBeenCalled();
});
it('reports a wrong key as a sign-in problem', async () => {
	// openFDA's own answer to a wrong key, recorded on 2026-12-25.
	const error = {
		code: 'API_KEY_INVALID',
		message:
			'An invalid api_key was supplied. Get one at https://api.fda.gov:443',
	};
	answer({ error }, { status: 403 });
	await expect(
		sdk('fixture-key').drugShortages.search(search),
	).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('API key is not valid'),
	});
});
it('says in an empty reply that the search itself may be wrong', async () => {
	const error = { code: 'NOT_FOUND', message: 'No matches found!' };
	answer({ error }, { status: 404 });
	await expect(sdk().drugShortages.search(search)).resolves.toEqual({
		results: [],
		search_after: null,
		note: noMatch,
	});
	await expect(
		sdk().drugShortages.count({ count: 'status', ...search }),
	).resolves.toMatchObject({ results: [], note: noMatch });
	for (const reason of ['field name', 'capitals', 'skip'])
		expect(noMatch).toContain(reason);
});
it.each([
	[404, { code: 'NOT_FOUND', message: 'Nothing to count' }, 'nothing to count'],
	[
		400,
		{
			code: 'BAD_REQUEST',
			message: 'Sorting allowed by non-analyzed fields only: brand_name',
		},
		'Add .exact',
	],
	[
		500,
		{
			code: 'SERVER_ERROR',
			message: 'Check your request and try again',
			details: '[parse_exception] parse_exception: Encountered "<EOF>"',
		},
		'could not be read',
	],
])('explains a %s of openFDA', async (status, error, hint) => {
	answer({ error }, { status });
	await expect(sdk().drugShortages.search(search)).rejects.toThrow(hint);
});
it.each([
	[
		'serious:1+AND+receivedate:[20240101+TO+20241231]',
		'serious:1 AND receivedate:[20240101 TO 20241231]',
	],
	['a.b:"x"+AND+NOT+serious:1', 'a.b:"x" AND NOT serious:1'],
	['a:1+b:2', 'a:1 b:2'],
	['(a:1+OR+b:2)+AND+c:"d+e \\"f+g"', '(a:1 OR b:2) AND c:"d+e \\"f+g"'],
	// A plus that starts a term means that it has to match.
	['+a:1 +(b:2 c:3)', '+a:1 +(b:2 c:3)'],
	['name:"salt and field:x"', 'name:"salt and field:x"'],
	['a:1+AND++b:2', 'a:1 AND +b:2'],
])(
	'sends %s with spaces for the pluses of the openFDA docs',
	async (text, sentText) => {
		const sent = answer(reply);
		await sdk().drugEvents.search({ search: text });
		expect(
			new URL(String(sent.mock.calls[0]?.[0])).searchParams.get('search'),
		).toBe(sentText);
	},
);
it.each([
	'a:1 and b:2',
	'a:1 and (b:2 OR b:3)',
	'a:1 or ("x y" OR z)',
	'(a:1) and ( b:2)',
	'a:1 and -b:2',
	'a:1+or+b:2',
	'not a:1',
	'(a:"x" and b.c:2)',
])(
	'refuses the small operator in %s, which openFDA reads as a word',
	async (text) => {
		const sent = answer(reply);
		await expect(sdk().drugEvents.search({ search: text })).rejects.toThrow(
			'in capitals',
		);
		expect(sent).not.toHaveBeenCalled();
	},
);
it('counts up to 999 values, as 1,000 need a key', async () => {
	const sent = answer(reply);
	await expect(
		sdk().drugShortages.count({ count: 'status', limit: 1000 }),
	).rejects.toThrow('limit');
	expect(sent).not.toHaveBeenCalled();
	answer({ error: { code: 'API_KEY_MISSING' } }, { status: 403 });
	await expect(sdk().drugShortages.search(search)).rejects.toThrow(
		'wants a key',
	);
});
it('takes skip or search_after, not both', async () => {
	const sent = answer(reply);
	await expect(
		sdk().drugEvents.search({ skip: 5, search_after: '0=1' }),
	).rejects.toThrow('not both');
	expect(sent).not.toHaveBeenCalled();
});
it('reads the next page with search_after and the same search', async () => {
	const next = '0=20240131;1=abc 1';
	const link = `<https://api.fda.gov/drug/event.json?search=serious%3A1&sort=receivedate%3Adesc&limit=1&skip=0&search_after=${encodeURIComponent(next)}>; rel="next"`;
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(reply, { headers: { link } }))
		.mockResolvedValueOnce(Response.json(reply));
	const page = { search: 'serious:1', sort: 'receivedate:desc', limit: 1 };
	const { search_after } = await sdk().drugEvents.search(page);
	expect(search_after).toBe(next);
	const last = await sdk().drugEvents.search({ ...page, search_after: next });
	expect(last.search_after).toBeNull();
	const [first, second] = sent.mock.calls.map(([url]) =>
		Object.fromEntries(new URL(String(url)).searchParams),
	);
	expect(first).toEqual({
		search: 'serious:1',
		sort: 'receivedate:desc',
		limit: '1',
	});
	expect(second).toEqual({ ...first, search_after: next });
});
it('leaves phrases in quotes as they are', async () => {
	const sent = answer(reply);
	await sdk().drugEnforcement.search({
		search: 'product_description:"A+AND+B"+AND+status:"Ongoing"',
	});
	expect(
		new URL(String(sent.mock.calls[0]?.[0])).searchParams.get('search'),
	).toBe('product_description:"A+AND+B" AND status:"Ongoing"');
});
it('does not repeat a 429 that gives no waiting time, as the day may be used up', async () => {
	answer({ error: { code: 'OVER_RATE_LIMIT' } }, { status: 429 });
	const error = await sdk()
		.drugShortages.search(search)
		.catch((e: Error) => e);
	const { handler } = errorHandlers.RATE_LIMIT_ERROR;
	expect(await handler(error as Error)).toEqual({ maxRetries: 0 });
});
