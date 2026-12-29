// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { ArxivOperation } from './index';
import { arxiv, arxivEndpointSchemas } from './index';

const plugin = arxiv();
const {
	arxiv: { api },
} = createCorsair({ plugins: [plugin] });

jest.mock('./pace', () => ({
	scheduled: (run: () => Promise<unknown>) => run(),
	defer: jest.fn(),
}));

// The API manual's legacy hep-ex example with a shortened summary and
// alternate namespace prefixes. Preserve the DOI, author and link structures.
const entryXml =
	'<entry><id>http://arxiv.org/abs/hep-ex/0307015v1</id><title>  Measurements &amp; results </title><updated>2003-07-07T13:46:39Z</updated><published>2003-07-07T13:46:39Z</published><summary><![CDATA[H1 <experiment>]]></summary><author><name>H1 Collaboration</name><x:affiliation>DESY</x:affiliation></author><category term="hep-ex"/><x:primary_category term="hep-ex"/><x:journal_ref>Phys.Lett.B</x:journal_ref><x:doi>10.1016/example</x:doi><link rel="alternate" type="text/html" href="http://arxiv.org/abs/hep-ex/0307015v1"/></entry>';
const open =
	'<feed xmlns="http://www.w3.org/2005/Atom" xmlns:x="http://arxiv.org/schemas/atom" xmlns:os="http://a9.com/-/spec/opensearch/1.1/"><id>http://arxiv.org/api/query</id><title>ArXiv Query</title><updated>2007-10-12T00:00:00-04:00</updated>';
const counters =
	'<os:totalResults>1</os:totalResults><os:startIndex>0</os:startIndex><os:itemsPerPage>1</os:itemsPerPage>';
const xml = open + counters + entryXml + '</feed>';
const paper = {
	id: 'http://arxiv.org/abs/hep-ex/0307015v1',
	title: 'Measurements & results',
	updated: '2003-07-07T13:46:39Z',
	published: '2003-07-07T13:46:39Z',
	summary: 'H1 <experiment>',
	authors: [{ name: 'H1 Collaboration', affiliations: ['DESY'] }],
	categories: ['hep-ex'],
	primaryCategory: 'hep-ex',
	journalRef: 'Phys.Lett.B',
	doi: '10.1016/example',
	links: [
		{
			rel: 'alternate',
			type: 'text/html',
			href: 'http://arxiv.org/abs/hep-ex/0307015v1',
		},
	],
};
const feed = {
	id: 'http://arxiv.org/api/query',
	title: 'ArXiv Query',
	updated: '2007-10-12T00:00:00-04:00',
	entries: [paper],
};
const result = { ...feed, totalResults: 1, startIndex: 0, itemsPerPage: 1 };

// Announcement feeds carry OAI identifiers and Dublin Core creator lists.
const announcements = `<feed xmlns="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:arxiv="http://arxiv.org/schemas/atom">
	<id>http://rss.arxiv.org/atom/math.QA</id>
	<title>math.QA updates on arXiv.org</title>
	<updated>2024-02-23T16:08:30Z</updated>
	<entry>
		<id>oai:arXiv.org:2203.01250v3</id><title>Quantum groups</title>
		<updated>2024-02-23T16:08:30Z</updated>
		<category term="math.AP"/><category term="math.QA"/>
		<arxiv:announce_type>replace-cross</arxiv:announce_type>
		<dc:creator>A. Smith, B. Jones</dc:creator>
		<arxiv:DOI>10.1016/example</arxiv:DOI>
		<arxiv:journal_reference>Journal of Algebra</arxiv:journal_reference>
	</entry>
</feed>`;
const cases: {
	id: ArxivOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: object;
}[] = [
	{
		id: 'papers.get',
		args: { id: 'hep-ex/0307015v1' },
		path: '/api/query?id_list=hep-ex%2F0307015v1',
		reply: xml,
		result: paper,
	},
	{
		id: 'papers.batch',
		args: { ids: ['1706.03762', '0704.0001'] },
		path: '/api/query?id_list=1706.03762%2C0704.0001&max_results=2',
		reply: xml,
		result: result,
	},
	{
		id: 'papers.search',
		args: { query: 'all:electron', start: 0, limit: 1 },
		path: '/api/query?search_query=all%3Aelectron&start=0&max_results=1',
		reply: xml,
		result: result,
	},
	{
		id: 'papers.find',
		args: {
			category: 'cs.LG',
			title: 'learning',
			limit: 1,
			sortBy: 'submittedDate',
			sortOrder: 'descending',
		},
		path: '/api/query?search_query=ti%3A%22learning%22+AND+cat%3Acs.LG&max_results=1&sortBy=submittedDate&sortOrder=descending',
		reply: xml,
		result: result,
	},
	{
		id: 'feeds.announcements',
		args: { categories: ['math.QA'] },
		path: '/atom/math.QA',
		reply: announcements,
		result: {
			id: 'http://rss.arxiv.org/atom/math.QA',
			title: 'math.QA updates on arXiv.org',
			updated: '2024-02-23T16:08:30Z',
			entries: [
				{
					id: 'oai:arXiv.org:2203.01250v3',
					title: 'Quantum groups',
					updated: '2024-02-23T16:08:30Z',
					categories: ['math.AP', 'math.QA'],
					links: [],
					announceType: 'replace-cross',
					authors: [
						{ name: 'A. Smith', affiliations: [] },
						{ name: 'B. Jones', affiliations: [] },
					],
					doi: '10.1016/example',
					journalRef: 'Journal of Algebra',
				},
			],
		},
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: ArxivOperation, input: object): Promise<unknown> {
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
	const names = Object.keys(arxivEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<ArxivOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as ArxivOperation[])
		expect(
			arxivEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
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
		expect(url).toBe(
			(c.id === 'feeds.announcements'
				? 'https://rss.arxiv.org'
				: 'https://export.arxiv.org') + c.path,
		);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(init?.body).toBeUndefined();
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-Arxiv');

		expect(headers.get('User-Agent')).toContain('mailto:team@corsair.dev');
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id rejects a malformed success envelope', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['private data'] }));
	await expect(request(c.id, c.args)).rejects.toThrow(/Unexpected|Invalid/);
});
it.each([
	['papers.get', { id: '../1706.03762' }],
	['papers.get', { id: '0713.1234' }],
	['papers.batch', { ids: [] }],
	['papers.find', {}],
	['papers.find', { author: 'a" OR title' }],
	['papers.find', { submittedFrom: '2024-12-01' }],
	['papers.search', { query: 'x', start: 29999, limit: 2 }],
	['feeds.announcements', { categories: ['../x'] }],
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
			/secret|hep\-ex\/0307015v1/,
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

it.each([
	'<!DOCTYPE feed [<!ENTITY local "bad">]>' + xml,
	open +
		counters +
		'<entry><id>http://arxiv.org/api/errors#incorrect_id_format_for_1234.12345</id><title>Error</title><summary>private</summary></entry></feed>',
	xml.replace('http://www.w3.org/2005/Atom', 'urn:unexpected'),
	open + '<x>'.repeat(24) + '</x>'.repeat(24) + '</feed>',
	xml.replace('>1</os:totalResults>', '>2x</os:totalResults>'),
])(
	'rejects unsafe, erroneous or malformed XML without exposing its contents',
	async (payload) => {
		mock().mockResolvedValueOnce(new Response(payload));
		await expect(api.papers.search({ query: 'all:electron' })).rejects.toThrow(
			/^Invalid Atom response from arXiv$/,
		);
	},
);
it('handles empty pages without inventing a paper', async () => {
	const empty = open + counters.replace('>1<', '>0<') + '</feed>';
	mock()
		.mockResolvedValueOnce(new Response(empty))
		.mockResolvedValueOnce(new Response(empty));
	await expect(
		api.papers.search({ query: 'all:electron' }),
	).resolves.toMatchObject({ entries: [], totalResults: 0 });
	await expect(api.papers.get({ id: '0704.0001' })).rejects.toThrow(
		'Paper not found',
	);
});
it('refuses a mismatched paper version', async () => {
	mock().mockResolvedValueOnce(new Response(xml));
	await expect(api.papers.get({ id: 'hep-ex/0307015v2' })).rejects.toThrow(
		'Unexpected arXiv paper ID',
	);
});
it('builds an inclusive UTC range without interpreting input as URL parameters', async () => {
	const f = mock().mockResolvedValueOnce(new Response(xml));
	await api.papers.find({
		author: 'A & B',
		submittedFrom: '2024-02-29',
		submittedUntil: '2024-03-01',
	});
	const url = new URL(String(f.mock.calls[0]?.[0]));
	expect(url.searchParams.get('search_query')).toBe(
		'au:"A & B" AND submittedDate:[202402290000 TO 202403012359]',
	);
});
it('combines categories with a literal plus sign on the dedicated feed host', async () => {
	const f = mock().mockResolvedValueOnce(new Response(open + '</feed>'));
	await api.feeds.announcements({ categories: ['cs.AI', 'q-bio.NC'] });
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://rss.arxiv.org/atom/cs.AI+q-bio.NC',
	);
});
