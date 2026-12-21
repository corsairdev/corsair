// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { ROROperation } from './index';
import { ror, rorEndpointSchemas } from './index';

const plugin = ror();
const {
	ror: { api },
} = createCorsair({ plugins: [plugin] });

jest.mock('./pace', () => ({
	scheduled: (run: () => Promise<unknown>) => run(),
	defer: jest.fn(),
}));

// Abbreviated records from ROR's single, filtering and affiliation examples.
const sorbonne = {
	id: 'https://ror.org/001z21q04',
	status: 'inactive',
	names: [
		{
			value: 'Université Sorbonne Paris Cité',
			types: ['ror_display'],
			lang: 'fr',
		},
	],
	types: ['education'],
	domains: [],
	established: 2010,
	external_ids: [{ type: 'wikidata', all: ['Q3491149'], preferred: null }],
	relationships: [
		{
			id: 'https://ror.org/02en5vm52',
			type: 'successor',
			label: 'Sorbonne Université',
		},
	],
};
const upenn = {
	id: 'https://ror.org/00b30xv10',
	names: [
		{
			value: 'University of Pennsylvania',
			types: ['ror_display', 'label'],
			lang: 'en',
		},
	],
	types: ['education'],
	status: 'active',
	domains: ['upenn.edu'],
	established: 1740,
	locations: [
		{
			geonames_id: 4560349,
			geonames_details: { country_code: 'US', name: 'Philadelphia' },
		},
	],
};
const directory = {
	number_of_results: 1,
	items: [upenn],
	time_taken: 5,
	meta: { types: [{ id: 'education', title: 'Education', count: 1 }] },
};
const matches = {
	number_of_results: 1,
	items: [
		{
			chosen: true,
			matching_type: 'SINGLE SEARCH',
			organization: upenn,
			score: 1,
			substring: 'University of Pennsylvania',
		},
	],
};

const cases: {
	id: ROROperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: object;
}[] = [
	{
		id: 'organizations.get',
		args: { rorId: 'https://ror.org/00b30xv10' },
		path: '/organizations/00b30xv10',
		reply: upenn,
		result: upenn,
	},
	{
		id: 'organizations.list',
		args: { page: 1 },
		path: '/organizations?page=1',
		reply: directory,
		result: directory,
	},
	{
		id: 'organizations.search',
		args: {
			query: 'University of Pennsylvania',
			countryCode: 'US',
			type: 'education',
		},
		path: '/organizations?query=University+of+Pennsylvania&filter=types%3Aeducation%2Clocations.geonames_details.country_code%3AUS',
		reply: directory,
		result: directory,
	},
	{
		id: 'organizations.advanced',
		args: { expression: 'domains:upenn.edu' },
		path: '/organizations?query.advanced=domains%3Aupenn.edu',
		reply: directory,
		result: directory,
	},
	{
		id: 'organizations.related',
		args: { rorId: '02en5vm52', status: 'inactive' },
		path: '/organizations?query.advanced=relationships.id%3Ahttps%5C%3A%5C%2F%5C%2Fror.org%5C%2F02en5vm52&filter=status%3Ainactive',
		reply: { number_of_results: 1, items: [sorbonne] },
		result: { number_of_results: 1, items: [sorbonne] },
	},
	{
		id: 'organizations.changes',
		args: { from: '2024-12-01', until: '2024-12-31', allStatus: true },
		path: '/organizations?query.advanced=admin.last_modified.date%3A%5B2024-12-01+TO+2024-12-31%5D&all_status=',
		reply: { number_of_results: 1, items: [sorbonne] },
		result: { number_of_results: 1, items: [sorbonne] },
	},
	{
		id: 'affiliations.match',
		args: { affiliation: 'University of Pennsylvania, Philadelphia, USA' },
		path: '/organizations?affiliation=University+of+Pennsylvania%2C+Philadelphia%2C+USA',
		reply: matches,
		result: matches,
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: ROROperation, input: object): Promise<unknown> {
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
	const names = Object.keys(rorEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<ROROperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as ROROperation[])
		expect(
			rorEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args).success,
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
		expect(url).toBe('https://api.ror.org/v2' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(init?.body).toBeUndefined();
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-ROR');

		expect(headers.get('User-Agent')).toContain('mailto:team@corsair.dev');
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id rejects a malformed success envelope', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['private data'] }));
	await expect(request(c.id, c.args)).rejects.toThrow(/Unexpected|Invalid/);
});
it.each([
	['organizations.get', { rorId: 'https://example.org/00b30xv10' }],
	['organizations.related', { rorId: '../' }],
	['organizations.list', { page: 501 }],
	['organizations.changes', { from: '2025-02-01', until: '2025-01-01' }],
	['organizations.search', { query: 'Portland', countryCode: 'USA' }],
	['affiliations.match', { affiliation: 'ROR', page: 2 }],
	['organizations.advanced', { expression: '  ' }],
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
			/secret|https:\/\/ror\.org\/00b30xv10/,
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

it('escapes operators in literal searches while leaving query syntax to the advanced endpoint', async () => {
	const f = mock()
		.mockResolvedValueOnce(Response.json(directory))
		.mockResolvedValueOnce(Response.json(directory));
	await api.organizations.search({
		query: 'AND A+B: (Lab) OR NOT CANDY & Co.',
	});
	await api.organizations.advanced({
		expression: 'names.lang:es AND _exists_:domains',
	});
	expect(new URL(String(f.mock.calls[0]?.[0])).searchParams.get('query')).toBe(
		'\\AND A\\+B\\: \\(Lab\\) \\OR \\NOT CANDY & Co.',
	);
	expect(
		new URL(String(f.mock.calls[1]?.[0])).searchParams.get('query.advanced'),
	).toBe('names.lang:es AND _exists_:domains');
});
it('preserves unmatched affiliations and never infers a choice from a score', async () => {
	const reply = {
		number_of_results: 1,
		items: [{ ...matches.items[0], chosen: false, score: 0.97 }],
	};
	mock().mockResolvedValueOnce(Response.json(reply));
	await expect(
		api.affiliations.match({ affiliation: 'University' }),
	).resolves.toEqual(reply);
});
it('rejects a ROR error carried in an HTTP 200 response', async () => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['query error'] }));
	await expect(api.organizations.advanced({ expression: '(' })).rejects.toThrow(
		'Unexpected response',
	);
});
