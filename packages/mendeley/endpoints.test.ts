// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mendeley, mendeleyEndpointSchemas } from './index';

type Example = {
	method: string;
	path: string;
	args: object;
	risk: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	// Captured bodies can be JSON, multipart entries, raw bytes or an empty request.
	body: unknown;
	raw: boolean;
	// The mock also serves file bytes and responses with no body.
	reply: unknown;
	code: number;
	responseHeaders?: Record<string, string>;
	// Each operation validates its own result before comparison with this fixture.
	expected?: unknown;
};
// The table combines responses from every resource. Their schemas are checked below.
const cases = require('./wire.json') as Record<string, Example>;
const plugin = mendeley();
const { db, cleanup } = createTestDatabase();
const sdk = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 4).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'mendeley', 'default');
	await sdk.keys.mendeley.issue_new_dek();
	await sdk.keys.mendeley.set_client_id('example');
	await sdk.keys.mendeley.set_client_secret('sample');
	await sdk.mendeley.keys.issue_new_dek();
	await sdk.mendeley.keys.set_access_token('example');
});
afterAll(cleanup);
const api = sdk.mendeley.api;
const invoke = (name: string, args: object) => {
	const [g, m] = name.split('.');
	// Fixture names are resolved at runtime. The endpoint's schema checks the arguments.
	const group = Reflect.get(api, g!);
	const action = Reflect.get(group, m!);
	if (typeof action !== 'function')
		throw new Error('Missing fixture operation');
	// The operation is chosen from the fixture, so its result type varies by row.
	return action(args) as Promise<unknown>;
};
afterEach(() => jest.restoreAllMocks());
it('covers every registered operation', () =>
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(mendeleyEndpointSchemas).sort(),
	));
it.each(Object.entries(cases))('%s', async (name, c) => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(
				c.reply === null
					? null
					: c.raw
						? String(c.reply)
						: JSON.stringify(c.reply),
				{
					status: c.code,
					headers: c.responseHeaders ?? {
						'content-type': c.raw
							? 'application/octet-stream'
							: 'application/json',
					},
				},
			),
	);
	if (name.endsWith('.downloadFile'))
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			url: 'https://downloads.mendeley.com/file',
			contentType: 'application/pdf',
			bytes: Buffer.from('Hi'),
		});
	const value = await invoke(name, c.args);
	if (name.endsWith('.downloadFile'))
		expect(jest.mocked(downloadPublicFile)).toHaveBeenLastCalledWith(
			expect.stringMatching(/^https:\/\/downloads\.mendeley\.com\//),
			{ maxBytes: 256 * 1024 * 1024, httpsOnly: true, timeoutMs: 120000 },
		);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe('https://api.mendeley.com' + c.path);
	expect([...url.searchParams.entries()].sort()).toEqual(
		Object.entries(c.query)
			.flatMap(([k, v]) => (Array.isArray(v) ? v.map((x) => [k, x]) : [[k, v]]))
			.sort(),
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(Object.fromEntries(headers)).toEqual(c.headers);
	// Normalization below replaces the fetch body with its decoded representation.
	let body: unknown = init?.body ?? null;
	if (body instanceof FormData) {
		const parts: Record<
			string,
			string | { filename: string; content: string }
		> = {};
		for (const [k, v] of body)
			parts[k] =
				typeof v === 'string'
					? v
					: { filename: v.name, content: await v.text() };
		body = parts;
	} else if (body instanceof URLSearchParams) body = Object.fromEntries(body);
	else if (body instanceof Blob) body = await body.text();
	else if (body instanceof Uint8Array) body = Buffer.from(body).toString();
	else if (
		typeof body === 'string' &&
		headers.get('content-type')?.includes('json')
	)
		body = JSON.parse(body);
	expect(body).toEqual(c.body);
	expect(
		// The set equality test ensures this fixture name exists on the plugin.
		plugin.endpointMeta?.[name as keyof typeof mendeleyEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'profiles.me';
it('preserves rate limits without exposing the response', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('private content', {
				status: 429,
				headers: { 'retry-after': '61' },
			}),
	);
	const err = await invoke(check, cases[check]!.args).catch((e: Error) => e);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({ status: 429, retryAfter: 61000 });
	expect(JSON.stringify(err)).not.toContain('private content');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('warns about an uncertain change without repeating it', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('private content'));
	const [name, c] = Object.entries(cases).find(
		([, item]) => item.risk === 'destructive',
	)!;
	await expect(invoke(name, c.args)).rejects.toThrow(/check the outcome/i);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('rejects malformed replies', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	await expect(invoke(check, cases[check]!.args)).rejects.toThrow();
});

import { downloadPublicFile } from 'corsair/http';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

it('uses the signed storage URL without bearer credentials', async () => {
	const location = 'https://downloads.mendeley.com/storage?temporary=signature';
	const storage = jest.mocked(downloadPublicFile);
	storage.mockResolvedValueOnce({
		url: location,
		contentType: 'application/pdf',
		filename: 'review.pdf',
		bytes: Buffer.from('Hi'),
	});
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 303, headers: { location } }),
		);
	await expect(api.files.download({ id: 'document' })).resolves.toEqual({
		filename: 'review.pdf',
		byteLength: 2,
		contentBase64: 'SGk=',
		contentType: 'application/pdf',
	});
	expect(storage).toHaveBeenCalledWith(location, {
		maxBytes: 256 * 1024 * 1024,
		httpsOnly: true,
		timeoutMs: 120000,
	});
	expect(spy).toHaveBeenCalledTimes(1);
});
it('never discloses temporary links in storage failures', async () => {
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(new Error('private signature'));
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 303,
			headers: { location: 'https://example.org/private' },
		}),
	);
	await expect(api.files.download({ id: 'f' })).rejects.toThrow(
		/^Mendeley file download failed$/,
	);
});
it('follows the next relation on the same resource and strips bearer query parameters', async () => {
	const url =
		'https://api.mendeley.com/folders?limit=3&reverse=false&order=asc&marker=cbefa272-3734-4ea4-8b12-9effc6d948fc';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(cases['folders.list']!.reply, {
				headers: {
					'Mendeley-Count': '16',
					link:
						'<' +
						url +
						'&access_token=private>; rel="next", <https://api.mendeley.com/folders?reverse=true>; rel="last"',
				},
			}),
		)
		.mockResolvedValueOnce(Response.json([]));
	const first = await api.folders.list({ limit: 3 });
	expect(first.total).toBe(16);
	expect(first.next_url).toBe(url);
	expect(await api.folders.list({ next_url: first.next_url! })).toEqual({
		items: [],
		total: null,
		next_url: null,
	});
	expect(String(spy.mock.calls[1]![0])).toBe(url);
	for (const next_url of [
		'https://example.org/folders',
		'https://api.mendeley.com/profiles/me',
	])
		await expect(api.folders.list({ next_url })).rejects.toThrow(/next_url/);
	expect(spy).toHaveBeenCalledTimes(2);
});
it('retains arbitrary citation metadata when a document is read and updated', async () => {
	const identifiers = {
		secret: 'paper',
		token: 'token',
		doi: '10.1038/35095137',
	};
	const paper = {
		id: 'd',
		identifiers,
		abstract: 'Verification code 123456 https://example.org/?key=value',
		tags: [],
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(paper));
	const result = await api.documents.get({ id: 'd' });
	expect(result).toEqual(paper);
	await api.documents.update({
		id: result.id,
		data: { identifiers: result.identifiers, tags: result.tags },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({
		identifiers,
		tags: [],
	});
});
it('masks temporary dataset capabilities without changing contributor fields', async () => {
	const details = { id: 'file', download_url: 'private', view_url: 'private' };
	const contributor = {
		first_name: 'Researcher',
		metadata: { access_code: 'public' },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				id: 'd',
				access_code: 'private',
				view_token: 'private',
				files: [{ content_details: details }],
				contributors: [contributor],
			},
		]),
	);
	expect((await api.drafts.list({})).items).toEqual([
		{
			id: 'd',
			files: [{ content_details: { id: 'file' } }],
			contributors: [contributor],
		},
	]);
});
it('rejects changes to shared data through personal operations', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke('documents.create', {
			data: { type: 'journal', title: 'Papers', group_id: 'g' },
		}),
	).rejects.toThrow();
	await expect(
		invoke('folders.create', { name: 'Papers', group_id: 'g' }),
	).rejects.toThrow();
	await expect(
		invoke('annotations.create', {
			document_id: 'd',
			filehash: 'f',
			privacy_level: 'group',
		}),
	).rejects.toThrow();
	await expect(
		api.documents.importFile({
			file: {
				base64: 'SGk=',
				filename: 'file.pdf',
				contentType: 'application/vnd.mendeley-document.1+json',
			},
		}),
	).rejects.toThrow();
	await expect(
		api.files.upload({
			document_id: 'd',
			file: { base64: 'SGk=', filename: 'unsafe"\nname.pdf' },
		}),
	).rejects.toThrow();
	await expect(api.documents.get({ id: '..' })).rejects.toThrow();
	await expect(
		api.catalog.advancedSearch({ open_access: true }),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
});
it('preserves the complete file receipt when Mendeley returns JSON', async () => {
	const file = { id: 'attachment', document_id: 'd', file_name: 'study.pdf' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(file, { status: 201 }))
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	const args = {
		document_id: 'd',
		file_content_ticket: 'ticket',
		filename: 'study.pdf',
	};
	expect(await api.files.link(args)).toEqual(file);
	expect(await api.files.link(args)).toEqual({ id: null });
});
it('distinguishes throttling, insufficient scope and ambiguous writes', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(cases[check]!.reply))
		.mockResolvedValueOnce(new Response('Insufficient scope', { status: 403 }))
		.mockResolvedValueOnce(new Response(null, { status: 429 }))
		.mockResolvedValueOnce(
			Response.json(
				{ code: 'temporarily_unavailable', message: 'personal' },
				{ status: 503 },
			),
		);
	await api.profiles.me({});
	await expect(api.profiles.me({})).rejects.toMatchObject({ status: 403 });
	await expect(api.folders.create({ name: 'Lab' })).rejects.toMatchObject({
		status: 429,
	});
	await expect(api.documents.trash({ id: 'd' })).rejects.toThrow(
		/temporarily_unavailable.*Check the outcome/,
	);
	expect(spy).toHaveBeenCalledTimes(5);
});
it('validates missing or malformed lists and accepts an empty library', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json([{}]))
		.mockResolvedValueOnce(Response.json([]));
	await expect(api.documents.list({})).rejects.toThrow();
	await expect(api.documents.list({})).rejects.toThrow();
	expect((await api.documents.list({})).items).toEqual([]);
});
it('rejects malformed credentials before constructing headers', async () => {
	const { request } = await import('./client');
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		request('bad\ntoken', {
			id: 'profiles.me',
			method: 'GET',
			path: '/profiles/me',
			args: {},
			mode: '',
			write: false,
		}),
	).rejects.toThrow(/access token/);
	expect(spy).not.toHaveBeenCalled();
});
it('accepts both documented catalog representations and the SDK lookup list', async () => {
	const row = cases['catalog.lookup']!.reply;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([row]))
		.mockResolvedValueOnce(Response.json([]));
	expect(await api.catalog.lookup({ doi: '10.1038/35095137' })).toEqual([row]);
	expect(await api.catalog.lookup({ doi: '10.1038/35095137' })).toEqual([]);
});
it('keeps new personal documents hidden from the public catalog', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(cases['documents.create']!.reply, { status: 201 }),
		);
	const data = { type: 'journal', title: 'Private research' };
	await api.documents.create({ data });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		...data,
		hidden: true,
	});
	await expect(
		invoke('documents.create', { data: { ...data, hidden: false } }),
	).rejects.toThrow();
	expect(spy).toHaveBeenCalledTimes(1);
});
it('requests useful dataset fields by default and prefixes nested projections', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(cases['datasets.list']!.reply),
		);
	await api.datasets.list({});
	await api.datasets.list({
		fields: ['name', 'results.contributors.first_name'],
	});
	expect(
		new URL(String(spy.mock.calls[0]![0])).searchParams.get('fields'),
	).toBe('results.id,results.name,results.description,results.version');
	expect(
		new URL(String(spy.mock.calls[1]![0])).searchParams.get('fields'),
	).toBe('results.id,results.name,results.contributors.first_name');
});
it('parses the documented datasets.list example 1', async () => {
	const body = {
		results: [
			{
				id: 'r4xggzrjxm',
				version: 1,
				name: 'Test dataset',
				description: 'Test description',
			},
			{
				id: 'xrnfvfkzkg',
				version: 1,
				name: 'Another dataset',
				description: 'Test description',
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	expect((await api.datasets.list({})).items).toEqual(body.results);
});
it('parses the documented datasets.list example 2', async () => {
	const body = {
		results: [
			{
				id: 'r4xggzrjxm',
				version: 1,
				name: 'Example dataset',
				description: 'Test description',
				contributors: [{ first_name: 'Dorian', last_name: 'Weimann' }],
			},
			{
				id: 'xrnfvfkzkg',
				version: 1,
				name: 'Another dataset',
				description: 'Test description',
				contributors: [{ first_name: 'Barry', last_name: 'Tester' }],
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	expect((await api.datasets.list({})).items).toEqual(body.results);
});
it('parses the documented institutions.list example 3', async () => {
	const body = [
		{
			id: '914b908c-e917-58fe-8a66-4361f1abf95f',
			name: 'Mendel University Brno',
			city: 'Brno',
			state: '',
			country: 'CZ',
			urls: ['www.mendelu.cz'],
			alt_names: [
				{ name: 'Mendel University of Agriculture and Forestry' },
				{ name: 'Mendelova Univerzita v Brn?' },
				{ name: 'Mendelova Zemedelska a Lesnicka Univerzita v Brne' },
				{ name: 'Mendelova univerzita v Brne' },
				{ name: 'Mendel University in Brno' },
			],
		},
		{
			id: 'af7cf891-ad7b-5ce9-8913-0515da40b8a7',
			name: 'Rossiiskii khimiko-tekhnologicheskii universitet imeni DI Mendeleeva',
			city: 'Moscow',
			state: '',
			country: 'RU',
			urls: ['www.muctr.ru'],
			alt_names: [
				{ name: 'MUCTR' },
				{ name: 'Mendeleev University of Chemical Technology of Russia' },
			],
		},
		{
			id: '38fbed71-139f-5dbc-95f6-b41714220efd',
			name: 'Yeshiva University',
			city: 'New York',
			state: 'NY',
			country: 'US',
			urls: ['www.yu.edu'],
			alt_names: [
				{ name: 'Pollack Library' },
				{ name: 'Mendel Gottesman Library' },
			],
		},
	];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	expect((await api.institutions.list({})).items).toEqual(body);
});
it('parses the documented institutions.list example 4', async () => {
	const body = [
		{
			id: '9bb25e66-bd83-544e-b1b5-d0df25a29993',
			name: 'University of Cambridge',
			city: 'Cambridge',
			state: 'Cambridgeshire',
			country: 'GB',
			urls: ['www.cam.ac.uk'],
			alt_names: [
				{ name: 'Cambridge University' },
				{ name: 'University of Cambridge Betty and Gordon Moore Library' },
				{ name: 'University of Cambridge Central Science Library' },
			],
		},
		{
			id: '162d9c14-ff65-5d59-89ab-77dffb2d0e04',
			name: 'University of Cambridge Department of Land Economy',
			city: 'Cambridge',
			state: 'Cambridgeshire',
			country: 'GB',
			parent_id: 'afd94196-b4a8-5453-a28f-79525ed43efc',
			urls: ['www.landecon.cam.ac.uk'],
			alt_names: [{ name: 'Mill Lane Library' }],
		},
		{
			id: 'dae880dd-777a-5746-a9ea-7ad1eeefa48d',
			name: 'University of Cambridge Institute of Manufacturing',
			city: 'Cambridge',
			state: 'Cambridgeshire',
			country: 'GB',
			parent_id: '9dcf803c-32b9-501f-844c-ccfbcf36bad8',
			urls: ['www.ifm.eng.cam.ac.uk'],
		},
	];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	expect((await api.institutions.list({})).items).toEqual(body);
});

it.each([
	// last_modified from a document read. HTTP dates have no milliseconds.
	['2014-07-03T11:26:07.311Z', 'Thu, 03 Jul 2014 11:26:08 GMT'],
	['2014-07-03T11:26:07.000Z', 'Thu, 03 Jul 2014 11:26:07 GMT'],
	['2014-07-03T13:26:07+02:00', 'Thu, 03 Jul 2014 11:26:07 GMT'],
	['Wed, 21 Oct 2015 07:28:00 GMT', 'Wed, 21 Oct 2015 07:28:00 GMT'],
])('sends the overwrite guard %s as an HTTP date', async (value, header) => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(cases['documents.update']!.reply),
		);
	for (const name of ['documents.update', 'documents.edit']) {
		await invoke(name, {
			id: 'd',
			if_unmodified_since: value,
			data: { tags: ['Reviewed'] },
		});
		expect(
			new Headers(spy.mock.lastCall![1]!.headers).get('if-unmodified-since'),
		).toBe(header);
	}
});
it('refuses an overwrite guard Mendeley would ignore', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const value of ['yesterday', '2014-07-03', '2014-07-03T11:26:07', '1'])
		await expect(
			api.documents.update({
				id: 'd',
				if_unmodified_since: value,
				data: { tags: [] },
			}),
		).rejects.toThrow(/if_unmodified_since/);
	expect(spy).not.toHaveBeenCalled();
});
it('uploads a JSON research file but not a Mendeley command body', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 201 }));
	const upload = (contentType: string) =>
		api.files.upload({
			document_id: 'd',
			file: { base64: 'e30=', filename: 'data.json', contentType },
		});
	await upload('application/json');
	expect(new Headers(spy.mock.calls[0]![1]!.headers).get('content-type')).toBe(
		'application/json',
	);
	for (const type of [
		'application/vnd.mendeley-document.1+json',
		' application/vnd.mendeley-file-link.1+json',
	])
		await expect(upload(type)).rejects.toThrow(/file type/);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('passes on the errorId Mendeley returns, without its message', async () => {
	// Body of GET /documents without a token.
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(
				{ message: 'private detail', errorId: 'oauth/NOT_AUTHORIZED' },
				{ status: 403 },
			),
		);
	const error = await api.documents.get({ id: 'd' }).catch((e: Error) => e);
	expect(String(error)).toContain('403 oauth/NOT_AUTHORIZED');
	expect(String(error)).not.toContain('private');
});
it('separates undoable edits from approvals and names group members', async () => {
	const meta = (name: keyof typeof mendeleyEndpointSchemas) =>
		plugin.endpointMeta![name]!;
	for (const name of [
		'documents.edit',
		'trash.restore',
		'folders.createSubfolder',
		'folders.update',
		'folders.addDocument',
		'folders.removeDocument',
	] as const)
		expect(meta(name).riskLevel).toBe('write');
	for (const name of [
		'documents.trash',
		'documents.delete',
		'trash.delete',
		'files.delete',
	] as const)
		expect(meta(name)).toMatchObject({
			riskLevel: 'destructive',
			description: expect.stringMatching(/for every member/),
		});
	const spy = jest.spyOn(globalThis, 'fetch');
	// Catalog publication needs the approved operation.
	await expect(
		invoke('documents.edit', { id: 'd', data: { hidden: false } }),
	).rejects.toThrow(/input/);
	expect(spy).not.toHaveBeenCalled();
});
it('keeps institution and location pages within the documented 100 rows', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
	await api.locations.suggest({ prefix: 'LON', limit: 100 });
	await api.institutions.list({ hint: 'LON', limit: 100 });
	expect(spy).toHaveBeenCalledTimes(2);
	await expect(
		api.locations.suggest({ prefix: 'LON', limit: 101 }),
	).rejects.toThrow(/limit/);
	await expect(
		api.institutions.list({ hint: 'LON', limit: 101 }),
	).rejects.toThrow(/limit/);
	expect(spy).toHaveBeenCalledTimes(2);
});
