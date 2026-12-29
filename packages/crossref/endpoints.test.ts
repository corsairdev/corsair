// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { CrossrefOperation } from './index';
import { crossref, crossrefEndpointSchemas } from './index';

const plugin = crossref();
const {
	crossref: { api },
} = createCorsair({ plugins: [plugin] });

jest.mock('./pace', () => ({
	scheduled: (run: () => Promise<unknown>) => run(),
	defer: jest.fn(),
}));

// Abbreviated Crossref REST responses, retaining the message envelope.
const work = {
	DOI: '10.1038/nature12373',
	type: 'journal-article',
	title: ['Nanometre-scale thermometry in a living cell'],
	publisher: 'Springer Science and Business Media LLC',
	issued: { 'date-parts': [[2013, 7, 31]] },
	'is-referenced-by-count': 120,
};
const agency = { DOI: work.DOI, agency: { id: 'crossref', label: 'Crossref' } };
const journal = {
	title: 'Nature',
	ISSN: ['0028-0836', '1476-4687'],
	publisher: 'Springer Science and Business Media LLC',
};
const member = {
	id: 120,
	'primary-name': 'Oxford University Press (OUP)',
	prefixes: ['10.1093'],
	prefix: [{ name: 'Oxford University Press (OUP)', value: '10.1093' }],
};
const funder = {
	id: '100000001',
	name: 'National Science Foundation',
	location: 'United States',
};
const prefix = {
	name: 'Springer Science and Business Media LLC',
	prefix: 'https://id.crossref.org/prefix/10.1038',
	member: 'https://id.crossref.org/member/297',
};
const type = { id: 'journal-article', label: 'Journal Article' };
const license = {
	URL: 'https://creativecommons.org/licenses/by/4.0/',
	'work-count': 880,
};
const single = (kind: string, message: object) => ({
	status: 'ok',
	'message-type': kind,
	'message-version': '1.0.0',
	message,
});
const page = (kind: string, item: object) =>
	single(kind + '-list', {
		'total-results': 4,
		'items-per-page': 1,
		'next-cursor': 'abc+/=',
		items: [item],
	});

const cases: {
	id: CrossrefOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: object;
}[] = [
	{
		id: 'works.get',
		args: { doi: '10.1038/nature12373' },
		path: '/works/10.1038/nature12373',
		reply: single('work', work),
		result: single('work', work),
	},
	{
		id: 'works.agency',
		args: { doi: '10.1038/nature12373' },
		path: '/works/10.1038/nature12373/agency',
		reply: single('work-agency', agency),
		result: single('work-agency', agency),
	},
	{
		id: 'works.search',
		args: {
			rows: 1,
			cursor: '*',
			filter: 'type:journal-article',
			title: 'thermometry',
		},
		path: '/works?rows=1&cursor=*&filter=type%3Ajournal-article&query.title=thermometry',
		reply: page('work', work),
		result: page('work', work),
	},
	{
		id: 'journals.get',
		args: { issn: '0028-0836' },
		path: '/journals/0028-0836',
		reply: single('journal', journal),
		result: single('journal', journal),
	},
	{
		id: 'journals.works',
		args: { issn: '0028-0836', rows: 1 },
		path: '/journals/0028-0836/works?rows=1',
		reply: page('work', work),
		result: page('work', work),
	},
	{
		id: 'journals.search',
		args: { rows: 1, query: 'Nature' },
		path: '/journals?rows=1&query=Nature',
		reply: page('journal', journal),
		result: page('journal', journal),
	},
	{
		id: 'members.get',
		args: { memberId: 120 },
		path: '/members/120',
		reply: single('member', member),
		result: single('member', member),
	},
	{
		id: 'members.works',
		args: { memberId: 120, rows: 1 },
		path: '/members/120/works?rows=1',
		reply: page('work', work),
		result: page('work', work),
	},
	{
		id: 'members.search',
		args: { rows: 1, query: 'Oxford' },
		path: '/members?rows=1&query=Oxford',
		reply: page('member', member),
		result: page('member', member),
	},
	{
		id: 'funders.get',
		args: { funderId: '100000001' },
		path: '/funders/100000001',
		reply: single('funder', funder),
		result: single('funder', funder),
	},
	{
		id: 'funders.works',
		args: { funderId: '100000001', rows: 1 },
		path: '/funders/100000001/works?rows=1',
		reply: page('work', work),
		result: page('work', work),
	},
	{
		id: 'funders.search',
		args: { rows: 1, query: 'National Science Foundation' },
		path: '/funders?rows=1&query=National+Science+Foundation',
		reply: page('funder', funder),
		result: page('funder', funder),
	},
	{
		id: 'prefixes.get',
		args: { prefix: '10.1038' },
		path: '/prefixes/10.1038',
		reply: single('prefix', prefix),
		result: single('prefix', prefix),
	},
	{
		id: 'prefixes.works',
		args: { prefix: '10.1038', rows: 1 },
		path: '/prefixes/10.1038/works?rows=1',
		reply: page('work', work),
		result: page('work', work),
	},
	{
		id: 'types.get',
		args: { typeId: 'journal-article' },
		path: '/types/journal-article',
		reply: single('type', type),
		result: single('type', type),
	},
	{
		id: 'types.works',
		args: { typeId: 'journal-article', rows: 1 },
		path: '/types/journal-article/works?rows=1',
		reply: page('work', work),
		result: page('work', work),
	},
	{
		id: 'types.list',
		args: { rows: 1 },
		path: '/types?rows=1',
		reply: page('type', type),
		result: page('type', type),
	},
	{
		id: 'licenses.list',
		args: { rows: 1 },
		path: '/licenses?rows=1',
		reply: page('license', license),
		result: page('license', license),
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: CrossrefOperation, input: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(input);
}
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('exercises every operation, accepts every documented example and exposes no provider credentials', () => {
	const names = Object.keys(crossrefEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<CrossrefOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as CrossrefOperation[])
		expect(
			crossrefEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
		).toBe(true);
});

it.each(cases)(
	'$id sends the expected public request and validates the reply',
	async (c) => {
		const response =
			typeof c.reply === 'string'
				? new Response(c.reply)
				: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(request(c.id, c.args)).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://api.crossref.org/v1' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(init?.body).toBeUndefined();
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-Crossref');

		expect(headers.get('User-Agent')).toContain('mailto:team@corsair.dev');
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id rejects a malformed success envelope', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['private data'] }));
	await expect(request(c.id, c.args)).rejects.toThrow(/Unexpected|Invalid/);
});
it.each([
	['works.get', { doi: '10.1038/../1' }],
	['works.get', { doi: 'https://doi.org/x' }],
	['works.get', { doi: '10.1038/' }],
	['works.search', { cursor: '*', offset: 2 }],
	['works.search', { rows: 1001 }],
	['members.get', { memberId: -1 }],
	['journals.get', { issn: '../' }],
	['types.get', { typeId: '../' }],
] as const)('rejects invalid %s input before transport', async (id, args) => {
	const fetcher = mock();
	await expect(request(id, args)).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it.each([302, 404, 429, 503])(
	'preserves %i and retry information and hides raw response text',
	async (status) => {
		const fetcher = mock().mockResolvedValueOnce(
			new Response('secret response', {
				status,
				statusText: 'secret',
				headers: { 'Retry-After': '4', location: 'https://example.org' },
			}),
		);
		const error = await request(cases[0]!.id, cases[0]!.args).catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/secret|10\.1038\/nature12373/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

it('hides contents of network errors and invalid responses', async () => {
	const first = () => request(cases[0]!.id, cases[0]!.args);
	mock()
		.mockRejectedValueOnce(new Error('private input'))
		.mockResolvedValueOnce(new Response('private body'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(first()).rejects.toThrow('Could not reach');
	await expect(first()).rejects.toThrow('Invalid');
	await expect(first()).rejects.toThrow('Missing');
});

it('escapes DOI suffixes without moving fragments or queries into the request', async () => {
	const fetcher = mock().mockResolvedValueOnce(
		Response.json(single('work', work)),
	);
	await api.works.get({ doi: '10.5555/a/b?#%2F' });
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://api.crossref.org/v1/works/10.5555/a/b%3F%23%252F',
	);
});
it('preserves opaque cursor bytes, zero counts, and empty result sets', async () => {
	const fetcher = mock().mockResolvedValueOnce(
		Response.json(single('work-list', { 'total-results': 0, items: [] })),
	);
	const reply = await api.works.search({ cursor: 'abc+/=', rows: 1 });
	expect(reply.message.items).toEqual([]);
	expect(fetcher.mock.calls[0]?.[0]).toContain('cursor=abc%2B%2F%3D');
});
