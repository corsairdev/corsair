import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { memberInputs } from './endpoints/types';
import { datacite } from './index';

jest.mock('./pace', () => ({
	scheduled: (run: () => Promise<unknown>) => run(),
	defer: jest.fn(),
}));
const fetcher = jest.spyOn(globalThis, 'fetch');
beforeEach(() =>
	fetcher.mockReset().mockRejectedValue(new Error('Unexpected request')),
);
afterAll(() => fetcher.mockRestore());

const key = randomBytes(24).toString('hex');
const password = randomBytes(20).toString('hex') + ':extra';
const repositoryId = 'EXAMPLE.REPO';
const plugin = datacite({ key });
const {
	datacite: { api },
} = createCorsair({ plugins: [plugin] });
const basic = (value: string) => Buffer.from(value, 'utf8').toString('base64');
const origin = 'https://api.datacite.org';
const doi = '10.5438/0012';
const prefix = '10.5438';
const path = '/dois/' + doi;

// Reduced JSON:API examples from https://support.datacite.org/docs/api-create-dois,
// including empty properties on a fresh draft and a generated suffix on publication.
const draft = {
	id: doi,
	type: 'dois',
	attributes: {
		doi,
		prefix,
		suffix: '0012',
		creators: [],
		titles: [],
		publisher: null,
		publicationYear: null,
		types: {},
		language: null,
		xml: null,
		url: null,
		registered: null,
		state: 'draft',
		metadataVersion: 1,
		source: null,
		contentUrl: null,
		relatedIdentifiers: [],
	},
	relationships: {
		client: { data: { id: 'datacite.datacite', type: 'clients' } },
		media: { data: [] },
	},
};
const metadata = {
	creators: [{ name: 'DataCite Metadata Working Group' }],
	titles: [{ title: 'Metadata Schema Documentation' }],
	publicationYear: 2016,
	publisher: 'DataCite e.V.',
	types: { resourceTypeGeneral: 'Text' as const },
	url: 'https://example.org',
};
const findable = {
	id: doi,
	type: 'dois',
	attributes: { doi, ...metadata, state: 'findable' },
};
const generated = {
	id: '10.5438/q5e8-9585',
	type: 'dois',
	attributes: {
		...findable.attributes,
		doi: '10.5438/q5e8-9585',
		prefix,
		suffix: 'q5e8-9585',
		metadataVersion: 0,
		isActive: true,
		source: 'api',
		published: '2016',
		registered: '2023-08-21T19:02:56.000Z',
	},
};
const registered = {
	...findable,
	attributes: { ...findable.attributes, state: 'registered' },
};
const page = {
	data: [draft],
	meta: { total: 1, page: 1, totalPages: 1 },
	links: { next: null },
};
const changes = { publicationYear: '2023', fundingReferences: [] };
type Case = {
	id: keyof typeof memberInputs;
	run: () => Promise<unknown>;
	path: string;
	method: 'POST' | 'DELETE' | 'GET' | 'PUT';
	attributes?: object;
	reply: object;
	risk: 'write' | 'read' | 'destructive';
};
const cases: Case[] = [
	{
		id: 'account.check',
		run: () => api.account.check({}),
		path: '/doi',
		method: 'GET',
		reply: { status: 200 },
		risk: 'read',
	},
	{
		id: 'dois.getMember',
		run: () => api.dois.getMember({ doi, publisher: true }),
		path: path + '?publisher=true',
		method: 'GET',
		reply: { data: draft },
		risk: 'read',
	},
	{
		id: 'dois.searchMember',
		run: () =>
			api.dois.searchMember({
				size: 3,
				cursor: '1',
				clientId: 'datacite.datacite',
				state: 'draft',
			}),
		path: '/dois?page%5Bsize%5D=3&page%5Bcursor%5D=1&client-id=datacite.datacite&state=draft',
		method: 'GET',
		reply: page,
		risk: 'read',
	},
	{
		id: 'dois.createDraft',
		run: () => api.dois.createDraft({ doi }),
		path: '/dois',
		method: 'POST',
		attributes: { doi },
		reply: { data: draft },
		risk: 'write',
	},
	{
		id: 'dois.create',
		run: () => api.dois.create({ prefix, event: 'publish', metadata }),
		path: '/dois',
		method: 'POST',
		attributes: { prefix, event: 'publish', ...metadata },
		reply: { data: generated },
		risk: 'destructive',
	},
	{
		id: 'dois.update',
		run: () => api.dois.update({ doi, metadata: changes }),
		path,
		method: 'PUT',
		attributes: changes,
		reply: {
			data: { ...draft, attributes: { ...draft.attributes, ...changes } },
		},
		risk: 'write',
	},
	{
		id: 'dois.register',
		run: () => api.dois.register({ doi, metadata }),
		path,
		method: 'PUT',
		attributes: { event: 'register', ...metadata },
		reply: { data: registered },
		risk: 'destructive',
	},
	{
		id: 'dois.publish',
		run: () => api.dois.publish({ doi }),
		path,
		method: 'PUT',
		attributes: { event: 'publish' },
		reply: { data: findable },
		risk: 'destructive',
	},
	{
		id: 'dois.hide',
		run: () => api.dois.hide({ doi }),
		path,
		method: 'PUT',
		attributes: { event: 'hide' },
		reply: { data: registered },
		risk: 'write',
	},
	{
		id: 'dois.deleteDraft',
		run: () => api.dois.deleteDraft({ doi }),
		path,
		method: 'DELETE',
		reply: { status: 204 },
		risk: 'destructive',
	},
];
it('covers every repository operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(memberInputs).sort(),
	);
});
it.each(cases)(
	'$id uses authenticated transport and validates the result',
	async (c) => {
		const check = c.id === 'account.check';
		const response = check
			? new Response(doi)
			: c.method === 'DELETE'
				? new Response(null, { status: 204 })
				: Response.json(c.reply, { status: c.method === 'POST' ? 201 : 200 });
		fetcher.mockResolvedValueOnce(response);
		await expect(c.run()).resolves.toEqual(c.reply);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe((check ? 'https://mds.datacite.org' : origin) + c.path);
		expect(init).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Basic ' + basic(key + ':'));
		expect(headers.get('Accept')).toBe(
			check ? 'text/plain' : 'application/vnd.api+json',
		);
		if (c.attributes) {
			expect(headers.get('Content-Type')).toBe('application/vnd.api+json');
			expect(JSON.parse(String(init?.body))).toEqual({
				data: { type: 'dois', attributes: c.attributes },
			});
		} else expect(init?.body).toBeUndefined();
		if (check) expect(response.bodyUsed).toBe(true);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	},
);
it.each(cases)(
	'$id rejects malformed success replies without replay',
	async (c) => {
		fetcher.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ title: key }] },
				{ status: c.method === 'POST' ? 201 : 200 },
			),
		);
		await expect(c.run()).rejects.toThrow(/Unexpected/);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

it('reserves a prefix and omits unrelated repository contact information', async () => {
	fetcher.mockResolvedValueOnce(
		Response.json(
			{
				data: draft,
				included: [{ type: 'clients', attributes: { contactName: 'contact' } }],
			},
			{ status: 201 },
		),
	);
	await expect(api.dois.createDraft({ prefix })).resolves.toEqual({
		data: draft,
	});
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		data: { type: 'dois', attributes: { prefix } },
	});
});
it('registers a supplied DOI without a public listing', async () => {
	fetcher.mockResolvedValueOnce(
		Response.json({ data: registered }, { status: 201 }),
	);
	await expect(
		api.dois.create({ doi, event: 'register', metadata }),
	).resolves.toEqual({ data: registered });
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		data: { type: 'dois', attributes: { doi, event: 'register', ...metadata } },
	});
});
it('keeps nested suffixes and URL delimiters in the path, never in the query', async () => {
	const nested = doi + '/abc?#';
	fetcher.mockResolvedValueOnce(
		Response.json({
			data: {
				...draft,
				id: nested,
				attributes: { ...draft.attributes, doi: nested },
			},
		}),
	);
	await api.dois.update({
		doi: nested,
		metadata: { url: 'https://example.org/path?q=1' },
	});
	expect(fetcher.mock.calls[0]?.[0]).toBe(origin + path + '/abc%3F%23');
});
it.each([
	['dois.createDraft', {}],
	['dois.createDraft', { prefix, doi }],
	['dois.createDraft', { prefix, metadata: { event: 'publish' } }],
	[
		'dois.create',
		{ prefix, event: 'publish', metadata: { ...metadata, creators: [] } },
	],
	[
		'dois.create',
		{ prefix, event: 'publish', metadata: { ...metadata, url: undefined } },
	],
	[
		'dois.create',
		{
			prefix,
			event: 'register',
			metadata: { ...metadata, types: { resourceTypeGeneral: 'MadeUp' } },
		},
	],
	['dois.getMember', { doi: '10.1000/../abc' }],
	['dois.searchMember', { state: 'private' }],
	['dois.searchMember', { state: 'draft', page: 1, cursor: '1' }],
	['dois.update', { doi, metadata: {} }],
	[
		'dois.update',
		{ doi, metadata: { event: 'publish', url: 'https://example.org' } },
	],
	[
		'dois.update',
		{ doi, metadata: { url: 'https://person:pass@example.org' } },
	],
	['dois.update', { doi, metadata: { url: 'javascript:example' } }],
	['dois.update', { doi, metadata: { titles: [{ title: '   ' }] } }],
	['dois.register', { doi, metadata: { publicationYear: 7 } }],
	[
		'dois.publish',
		{
			doi,
			metadata: {
				geoLocations: [
					{ geoLocationPoint: { pointLatitude: 130, pointLongitude: 0 } },
				],
			},
		},
	],
	['dois.hide', { doi, event: 'publish' }],
	['dois.deleteDraft', { doi: '10.5438/%2e%2e/other' }],
	['dois.deleteDraft', { doi: '10.5438//other' }],
] as const)('rejects invalid %s input before sending', async (id, args) => {
	const op = id.split('.')[1]!;
	const run = api.dois as unknown as Record<
		string,
		(input: object) => Promise<unknown>
	>;
	await expect(run[op]!(args)).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it('checks state, identifier and assigned prefix after mutation', async () => {
	fetcher
		.mockResolvedValueOnce(Response.json({ data: registered }))
		.mockResolvedValueOnce(Response.json({ data: generated }))
		.mockResolvedValueOnce(Response.json({ data: generated }, { status: 201 }))
		.mockResolvedValueOnce(Response.json({ data: generated }, { status: 201 }));
	await expect(api.dois.publish({ doi })).rejects.toThrow('Unexpected');
	await expect(api.dois.update({ doi, metadata })).rejects.toThrow(
		'Unexpected',
	);
	await expect(
		api.dois.create({ prefix: '10.9876', event: 'publish', metadata }),
	).rejects.toThrow('Unexpected');
	await expect(
		api.dois.create({ prefix, event: 'register', metadata }),
	).rejects.toThrow('Unexpected');
	expect(fetcher).toHaveBeenCalledTimes(4);
});
it.each([307, 403, 409, 422, 429, 503])(
	'preserves status %i and redacts all request data without replay',
	async (status) => {
		fetcher.mockResolvedValueOnce(
			new Response(key, {
				status,
				statusText: key,
				headers: { 'retry-after': '2', location: 'https://example.org' },
			}),
		);
		const error = await api.dois.createDraft({ doi }).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 2000 });
		const message = String(error) + JSON.stringify(error);
		for (const secret of [doi, key, basic(key + ':')])
			expect(message).not.toContain(secret);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('never retries an ambiguous write or a refused check', async () => {
	fetcher
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(key, { status: 401 }));
	await expect(api.dois.createDraft({ prefix })).rejects.toThrow(
		'Could not reach DataCite',
	);
	await expect(api.account.check({})).rejects.toMatchObject({ status: 401 });
	expect(fetcher).toHaveBeenCalledTimes(2);
});

it('keeps public calls anonymous and refuses member operations without a login', async () => {
	fetcher.mockResolvedValueOnce(Response.json({ data: findable }));
	await api.dois.get({ doi });
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	const anonymous = createCorsair({ plugins: [datacite()] });
	await expect(
		anonymous.datacite.api.dois.createDraft({ doi }),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('uses the stored repository ID and option password only on the unscoped default account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'datacite');
		const { datacite: account } = createCorsair({
			plugins: [datacite({ repositoryId: 'OTHER.REPO', password })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_repository_id(repositoryId);
		fetcher.mockResolvedValueOnce(new Response(doi));
		await account.api.account.check({});
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Basic ' + basic(repositoryId + ':' + password));
	} finally {
		cleanup();
	}
});
it('isolates tenant and account secrets and honors stored values per field', async () => {
	const build = datacite({ key, repositoryId, password }).keyBuilder!;
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (ctx: object, keys: object = {}) =>
		build(
			{ ...ctx, keys, meteredOperationId: 'dois.create' } as Parameters<
				typeof build
			>[0],
			'endpoint',
		);
	const saved = randomBytes(20).toString('hex');
	for (const ctx of [
		{},
		{ tenantId: 'default' },
		{ ...scope, hasExplicitAccount: true },
		{ ...scope, tenantId: 'other' },
	]) {
		await expect(resolve(ctx)).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			resolve(ctx, { get_repository_id: async () => repositoryId }),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			resolve(ctx, { get_api_key: async () => saved }),
		).resolves.toBe(basic(saved + ':'));
	}
	await expect(
		resolve(scope, { get_password: async () => saved }),
	).resolves.toBe(basic(repositoryId + ':' + saved));
	await expect(
		resolve(scope, {
			get_api_key: async () => {
				throw new Error(key);
			},
		}),
	).rejects.toThrow('Could not read DataCite credentials');
});
