import { mkdir, rmdir, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { pubmed, pubmedEndpointSchemas } from './index';

const plugin = pubmed();
const api = createCorsair({ plugins: [plugin] }).pubmed.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof pubmedEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	body?: object;
	risk: string;

	code?: number;
	accept?: string;
	content?: string;
	expect?: unknown;
	raw?: string;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Keep the wire fixtures independent of the plugin route builder.
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(name: Operation, args: object): Promise<unknown> {
	const [group, action] = name.split('.');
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
	return method(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(pubmedEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});

for (const [
	name,
	{
		args,
		fixture,
		raw,
		method,
		path,
		query,
		body,
		code = 200,
		accept = 'application/json',
		content,
		risk,
		expect: expected,
	},
] of Object.entries(cases)) {
	it(name + ' matches the vendor request and approval level', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(code === 204 ? null : (raw ?? JSON.stringify(fixture)), {
				status: code,
				headers: { 'Content-Type': accept },
			}),
		);
		expect(docs.apiExamples[name]?.args).toEqual(args);
		const result = await invoke(name as Operation, args);
		expect(result).toEqual(expected !== undefined ? expected : fixture);
		expect(plugin.endpointMeta?.[name as Operation]?.riskLevel).toBe(risk);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		const address = new URL(String(url));
		expect(address.origin + address.pathname).toBe(
			'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/' + path,
		);
		expect(Array.from(address.searchParams.entries())).toEqual(
			Object.entries(query),
		);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		expect(headers.get('Accept')).toBe(accept);
		expect(headers.get('Content-Type')).toBe(
			content ?? (body === undefined ? null : 'application/json'),
		);
		expect(headers.has('authorization')).toBe(false);
		expect(headers.get('User-Agent')).toContain('team@corsair.dev');
		expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual(
			body,
		);
	});
}
it('shares request slots across concurrent clients and repeats link identifiers', async () => {
	const starts: number[] = [];
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => {
			starts.push(Date.now());
			return Response.json({ linksets: [] });
		});
	await Promise.all(
		Array.from({ length: 4 }, () =>
			createCorsair({ plugins: [pubmed()] }).pubmed.api.articles.links({
				ids: [1, 2],
			}),
		),
	);
	expect(starts[3]! - starts[0]!).toBeGreaterThanOrEqual(990);
	expect(
		new URLSearchParams(String(fetcher.mock.calls[0]?.[1]?.body)).getAll('id'),
	).toEqual(['1', '2']);
}, 15000);
it('rejects 429 without leaking a term or retrying', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('sensitive', {
			status: 429,
			headers: { 'retry-after': '61' },
		}),
	);
	await expect(api.articles.search({ term: 'sensitive' })).rejects.toThrow(
		'PubMed request failed (429)',
	);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('recognizes application errors and warns on uncertain history changes', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ esearchresult: { ERROR: 'sensitive' } }),
		)
		.mockResolvedValueOnce(
			new Response('<ePostResult><ERROR>Invalid</ERROR></ePostResult>'),
		);
	await expect(api.articles.search({ term: 'sensitive' })).rejects.toThrow(
		'No valid response',
	);
	await expect(api.history.post({ ids: [1] })).rejects.toThrow(
		'Check the outcome',
	);
});
it('rejects ambiguous record sets before sending', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.articles.fetch({ ids: [1], query_key: 1, WebEnv: 'example' }),
	).rejects.toThrow('Invalid PubMed input');
	expect(fetcher).not.toHaveBeenCalled();
});

it('retries a short throttle and preserves NCBI neighbor_score entries', async () => {
	const sample = {
		header: { type: 'elink', version: '0.3' },
		linksets: [
			{
				dbfrom: 'pubmed',
				ids: ['31452104'],
				linksetdbs: [
					{
						dbto: 'pubmed',
						linkname: 'pubmed_pubmed',
						links: [
							{ id: '31452105', score: 47735120 },
							{ id: '31452098', score: 43620563 },
						],
					},
				],
			},
		],
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(sample));
	expect(
		await api.articles.links({ ids: [31452104], cmd: 'neighbor_score' }),
	).toEqual(sample);
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('decodes spelling text once, without expanding arbitrary entities', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'<eSpellResult><Query>asthmaa &amp; cancer</Query><CorrectedQuery>&quot;asthma&quot; &lt;&gt; &apos; &amp;lt;</CorrectedQuery></eSpellResult>',
			),
		);
	expect(await api.articles.spell({ term: 'asthmaa & cancer' })).toEqual({
		Query: 'asthmaa & cancer',
		CorrectedQuery: '"asthma" <> \' &lt;',
	});
});
it('removes expired empty slots from a prior worker', async () => {
	const path = join(
		tmpdir(),
		'corsair-pubmed-' +
			(process.getuid?.() ?? 'user') +
			'-' +
			(Math.floor(Date.now() / 500) - 10000 - process.pid),
	);
	await mkdir(path);
	try {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ linksets: [] }));
		await api.articles.links({ ids: [1] });
		await expect(stat(path)).rejects.toMatchObject({ code: 'ENOENT' });
	} finally {
		await rmdir(path).catch(() => {});
	}
});
it('returns typed PMID entries and keeps per-record errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['articles.summarize'].fixture));
	const { result } = await api.articles.summarize({ ids: [31452104] });
	const record = result[String(result.uids[0])];
	const title: string | null | undefined = record?.title;
	const author: string | undefined = record?.authors?.[0]?.name;
	expect(title).toBe('Molegro Virtual Docker for Docking.');
	expect(author).toBe('Bitencourt-Ferreira G');
	const schema = pubmedEndpointSchemas['articles.summarize'].output;
	const failure = schema.parse({
		result: { uids: ['1'], '1': { error: 'Unavailable' } },
	});
	expect(failure.result['1']?.error).toBe('Unavailable');
	expect(schema.safeParse({ result: { uids: ['1'] } }).success).toBe(false);
	expect(
		schema.safeParse({ result: { uids: ['1'], '1': { title: 'Missing UID' } } })
			.success,
	).toBe(false);
});
it('requires atomic slot creation even when directory listing is denied', async () => {
	const fs =
		jest.requireActual<typeof import('node:fs/promises')>('node:fs/promises');
	const denied = Object.assign(new Error('permission denied'), {
		code: 'EACCES',
	});
	jest.spyOn(fs, 'readdir').mockRejectedValue(denied);
	const create = jest.spyOn(fs, 'mkdir');
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ linksets: [] }));
	await expect(api.articles.links({ ids: [1] })).resolves.toEqual({
		linksets: [],
	});
	expect(create).toHaveBeenCalled();
	create.mockRejectedValueOnce(denied);
	await expect(api.articles.links({ ids: [1] })).rejects.toThrow();
	expect(fetcher).toHaveBeenCalledTimes(1);
});
