// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { PyPIOperation } from './index';
import { pypi, pypiEndpointSchemas } from './index';

const plugin = pypi();
const {
	pypi: { api },
} = createCorsair({ plugins: [plugin] });
const project = { project: 'Demo_..Pkg' };
const release = { ...project, version: '1!2.0+build.3' };
const filename = 'demo_pkg-2.0-py3-none-any.whl';
const metadata = {
	info: {
		name: 'Demo-Pkg',
		version: '2.0',
		summary: null,
		requires_python: '>=3.9',
		requires_dist: ['six'],
		license_files: null,
		project_urls: { Homepage: 'https://example.org' },
	},
	last_serial: 234,
	urls: [
		{
			filename,
			packagetype: 'bdist_wheel',
			url: 'https://files.pythonhosted.org/' + filename,
			digests: { sha256: 'digest' },
			size: 42,
			yanked: false,
			yanked_reason: null,
		},
	],
};
const file = {
	filename,
	hashes: { sha256: 'digest' },
	url: 'https://files.pythonhosted.org/' + filename,
	size: 42,
	'requires-python': null,
	yanked: false,
	'core-metadata': { sha256: 'metadata-digest' },
};
const source = { ...file, filename: 'demo-2.0.tar.gz', yanked: 'withdrawn' };
const header = {
	name: 'demo-pkg',
	meta: { 'api-version': '1.4', '_last-serial': 1234 },
	'project-status': { status: 'active' },
};
const index = { ...header, files: [source, file], versions: ['1.0', '2.0'] };
const provenance = {
	version: 1,
	attestation_bundles: [
		{
			publisher: {
				kind: 'GitHub',
				repository: 'demo/repo',
				workflow: 'build.yml',
			},
			attestations: [
				{
					version: 1,
					envelope: { signature: 'fixture', statement: 'statement' },
					verification_material: {
						certificate: 'fixture',
						transparency_entries: [{ logIndex: '123' }],
					},
				},
			],
		},
	],
};
const stats = {
	total_packages_size: 1024,
	top_packages: { sampleproject: { size: 512 } },
};
const rss =
	'<?xml version="1.0"?><rss version="2.0"><channel><title>News</title><item><title>Demo &amp; package</title><link>https://pypi.org/project/demo/</link><description><![CDATA[release <b>notes</b>]]></description><pubDate>Mon, 04 Mar 2024 12:30:00 GMT</pubDate><author>private</author></item></channel></rss>';
const parsedFeed = {
	items: [
		{
			title: 'Demo & package',
			link: 'https://pypi.org/project/demo/',
			description: 'release <b>notes</b>',
			pubDate: 'Mon, 04 Mar 2024 12:30:00 GMT',
		},
	],
};
const simple = '/simple/demo-pkg/';
const cases: {
	id: PyPIOperation;
	invoke: () => Promise<object>;
	path: string;
	reply: object | string | null;
	result: object;
}[] = [
	{
		id: 'projects.get',
		invoke: () => api.projects.get(project),
		path: '/pypi/demo-pkg/json',
		reply: {
			...metadata,
			info: { ...metadata.info, author_email: 'private' },
			releases: {},
		},
		result: metadata,
	},
	{
		id: 'releases.get',
		invoke: () => api.releases.get(release),
		path: '/pypi/demo-pkg/1!2.0%2Bbuild.3/json',
		reply: metadata,
		result: metadata,
	},
	{
		id: 'releases.list',
		invoke: () => api.releases.list({ ...project, limit: 1 }),
		path: simple,
		reply: index,
		result: { ...header, versions: ['1.0'], nextOffset: 1, total: 2 },
	},
	{
		id: 'files.list',
		invoke: () => api.files.list({ ...project, kind: 'wheel', limit: 1 }),
		path: simple,
		reply: index,
		result: { ...header, files: [file], nextOffset: null, total: 1 },
	},
	{
		id: 'files.get',
		invoke: () => api.files.get({ ...project, filename }),
		path: simple,
		reply: index,
		result: file,
	},
	{
		id: 'index.check',
		invoke: () => api.index.check(project),
		path: simple,
		reply: null,
		result: { modified: true, serial: 102, etag: '"tag"' },
	},
	{
		id: 'integrity.getProvenance',
		invoke: () => api.integrity.getProvenance({ ...release, filename }),
		path: '/integrity/demo-pkg/1!2.0%2Bbuild.3/' + filename + '/provenance',
		reply: provenance,
		result: provenance,
	},
	{
		id: 'stats.get',
		invoke: () => api.stats.get({}),
		path: '/stats/',
		reply: stats,
		result: stats,
	},
	{
		id: 'feeds.newProjects',
		invoke: () => api.feeds.newProjects({}),
		path: '/rss/packages.xml',
		reply: rss,
		result: parsedFeed,
	},
	{
		id: 'feeds.latestReleases',
		invoke: () => api.feeds.latestReleases({}),
		path: '/rss/updates.xml',
		reply: rss,
		result: parsedFeed,
	},
	{
		id: 'feeds.projectReleases',
		invoke: () => api.feeds.projectReleases(project),
		path: '/rss/project/demo-pkg/releases.xml',
		reply: rss,
		result: parsedFeed,
	},
];

function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('exercises every operation, accepts every documented example and exposes no provider credentials', () => {
	const names = Object.keys(pypiEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<PyPIOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as PyPIOperation[])
		expect(
			pypiEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
		).toBe(true);
});

it.each(cases)(
	'$id sends the expected public request and validates the reply',
	async (c) => {
		const response =
			c.reply === null
				? new Response(null, {
						headers: { etag: '"tag"', 'x-pypi-last-serial': '102' },
					})
				: typeof c.reply === 'string'
					? new Response(c.reply)
					: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(c.invoke()).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://pypi.org' + c.path);
		expect(init).toMatchObject({
			method: c.id === 'index.check' ? 'HEAD' : 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(init?.body).toBeUndefined();
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-PyPI');
		expect(headers.get('Accept')).toBe(
			c.path.startsWith('/simple/')
				? 'application/vnd.pypi.simple.v1+json'
				: c.path.startsWith('/rss/')
					? 'application/rss+xml'
					: 'application/json',
		);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);

it('only requests headers for the global index and never follows a body or redirect', async () => {
	const fetcher = mock().mockResolvedValueOnce(
		new Response(null, { status: 304 }),
	);
	await expect(api.index.check({ etag: '"previous"' })).resolves.toEqual({
		modified: false,
		etag: '"previous"',
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://pypi.org/simple/',
		expect.objectContaining({
			method: 'HEAD',
			headers: expect.objectContaining({ 'If-None-Match': '"previous"' }),
		}),
	);
});

it('filters yanked files before paging, including empty-string reasons', async () => {
	const files = [
		source,
		{ ...source, yanked: '' },
		{ ...source, yanked: true },
		file,
		{ ...file, filename: 'second.whl' },
	];
	mock()
		.mockResolvedValueOnce(Response.json({ ...index, files }))
		.mockResolvedValueOnce(Response.json(index));
	await expect(
		api.files.list({ ...project, includeYanked: false, offset: 1 }),
	).resolves.toMatchObject({
		files: [{ filename: 'second.whl' }],
		total: 2,
		nextOffset: null,
	});
	await expect(
		api.files.list({ ...project, kind: 'source' }),
	).resolves.toMatchObject({ files: [source], total: 1 });
});

it('reads a project index without following the distribution or the publisher URL', async () => {
	const fetcher = mock().mockResolvedValueOnce(
		Response.json({
			...index,
			files: [{ ...file, url: 'https://example.org/external' }],
		}),
	);
	await expect(
		api.files.get({ ...project, filename: 'absent.whl' }),
	).rejects.toThrow('File not found');
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it.each([
	['projects.get', () => api.projects.get({ project: '..' })],
	['projects.get', () => api.projects.get({ project: '-' })],
	['files.list', () => api.files.list({ project: '', offset: -1 })],
	['files.list', () => api.files.list({ ...project, limit: 501 })],
	['releases.get', () => api.releases.get({ ...project, version: '../' })],
	[
		'integrity.getProvenance',
		() => api.integrity.getProvenance({ ...release, filename: '..%2fprivate' }),
	],
	['files.get', () => api.files.get({ ...project, filename: '../a.whl' })],
	['index.check', () => api.index.check({ etag: '"a"\r\nx:y' })],
	['index.check', () => api.index.check({ project: '../simple' })],
	[
		'feeds.newProjects',
		() => {
			// @ts-expect-error Check runtime validation when a JS caller supplies a stray key.
			return api.feeds.newProjects({ project: 'unexpected' });
		},
	],
] as const)(
	'rejects invalid %s input before transport',
	async (_id, invoke) => {
		const fetcher = mock();
		await expect(invoke()).rejects.toThrow();
		expect(fetcher).not.toHaveBeenCalled();
	},
);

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
		const error = await api.projects.get(project).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/secret|demo-pkg/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

it('rejects malformed and empty service responses', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ info: {} }))
		.mockResolvedValueOnce(new Response('private'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json({ files: [] }));
	await expect(api.projects.get(project)).rejects.toThrow(
		'Unexpected response',
	);
	await expect(api.stats.get({})).rejects.toThrow('Invalid JSON');
	await expect(api.releases.get(release)).rejects.toThrow(
		'Missing PyPI response',
	);
	await expect(api.files.list(project)).rejects.toThrow(
		'Unexpected PyPI file index',
	);
});

it.each([
	'<rss><channel><item>',
	'<html></html>',
	'<!DOCTYPE rss><rss><channel/></rss>',
	'<rss><channel><item><title>private</title></item></channel></rss>',
])('rejects broken or unsafe RSS', async (text) => {
	mock().mockResolvedValueOnce(new Response(text));
	await expect(api.feeds.latestReleases({})).rejects.toThrow(
		/Invalid RSS|Unexpected response/,
	);
});
it('enforces decoded response caps even if the Content-Length header is smaller', async () => {
	const cancel = jest.fn();
	const stream = new ReadableStream<Uint8Array>({
		pull(controller) {
			controller.enqueue(new Uint8Array(1024 * 1024));
		},
		cancel,
	});
	mock()
		.mockResolvedValueOnce(
			new Response(stream, { headers: { 'Content-Length': '200' } }),
		)
		.mockResolvedValueOnce(new Response('x'.repeat(1024 * 1024 + 1)));
	await expect(api.projects.get(project)).rejects.toThrow('size limit');
	expect(cancel).toHaveBeenCalledTimes(1);
	await expect(api.feeds.newProjects({})).rejects.toThrow('size limit');
});
