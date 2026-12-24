import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { plane, planeEndpointSchemas } from './index';

const wire: {
	id: string;
	args: object;
	method: string;
	path: string;
	query: string[][];
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	body: unknown;
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const examples: unknown = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = {
	key: 'fixture',
	...{
		baseUrl:
			'https://plane.example.org/tools/engineering/projects/active?last=1#top',
	},
};
const plugin = plane({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.plane.api as unknown as Record<
	string,
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The fixture harness exercises heterogeneous operation types and malformed payloads.
function call(id: string, args: unknown) {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
}
const mock = jest.spyOn(globalThis, 'fetch');
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method $path', async (c) => {
	const upload = c.id.endsWith('Attachments.upload');
	if (upload) {
		mock
			.mockResolvedValueOnce(
				Response.json({
					asset_id: 'asset-1',
					upload_data: {
						url: 'https://plane-uploads.s3.amazonaws.com/',
						fields: { key: 'note.txt' },
					},
				}),
			)
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
	}
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: c.accept === 'text/csv'
					? 'column\nvalue'
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(upload ? 3 : 1);
	if (upload) {
		const [, storage, confirmation] = mock.mock.calls;
		expect(storage![1]?.method).toBe('POST');
		expect(storage![1]?.headers).toBeUndefined();
		expect((storage![1]?.body as FormData).get('file')).toBeTruthy();
		expect(confirmation![1]?.method).toBe('PATCH');
		expect(String(confirmation![0])).toContain('/attachments/asset-1/');
		expect(JSON.parse(String(confirmation![1]?.body))).toEqual({
			is_uploaded: true,
		});
	}
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe(
		'https://plane.example.org/tools' + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({ 'X-Api-Key': 'fixture' }))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof planeEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof planeEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const selected = planeEndpointSchemas[v.id] as {
			input: import('zod').ZodType;
			output: import('zod').ZodType;
		};
		const parsed = selected[io].safeParse(v[io]);
		if (!parsed.success)
			throw new Error(
				v.id + ' ' + io + ' ' + parsed.error.issues[0]?.path.join('.'),
			);
		expect(parsed.success).toBe(true);
	}
});
const build = async (ctx: object) =>
	plugin.keyBuilder!(
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);
it('resolves stored fields independently and isolates accounts', async () => {
	const saved = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(saved)).toMatchObject({ ...options, key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	await expect(
		build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'bad\nkey' },
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps HTTP status without provider text', async () => {
	const c = wire.find((v) => v.id === 'users.getCurrent')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('accepts the hosted browser URL and preserves the pagination cursor', async () => {
	const cloud = createCorsair({
		plugins: [
			plane({
				key: 'fixture',
				baseUrl: 'https://app.plane.so/settings/profile',
			}),
		],
	});
	mock.mockResolvedValueOnce(Response.json({ id: 'self' }));
	await cloud.plane.api.users.getCurrent({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.plane.so/api/v2/users/me/',
	);
	mock.mockResolvedValueOnce(Response.json({ data: [], next: 'a+b' }));
	await call('workItems.list', {
		slug: 'engineering',
		project_id: 12,
		paginate: 'cursor',
		cursor: 'a+b',
	});
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('cursor'),
	).toBe('a+b');
});

it('rejects a missing result for workItemDependencies.list', () => {
	expect(
		planeEndpointSchemas['workItemDependencies.list'].output.safeParse({})
			.success,
	).toBe(false);
});

it('retains the vendor code without the response message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 'invalid_request',
				errors: [{ field: 'name', code: 'required', message: 'private' }],
			},
			{ status: 422 },
		),
	);
	await expect(call('users.getCurrent', {})).rejects.toThrow('name:required');
});

it('encodes membership filters and null checks, and guards access changes', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await call('workItems.list', {
		slug: 'engineering',
		project_id: 12,
		state_id__in: ['a', 'b'],
		cycle_id__isnull: true,
	});
	const q = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(q.getAll('state_id__in')).toEqual(['a,b']);
	expect(q.get('cycle_id__isnull')).toBe('true');
	expect(endpointMeta['projects.update'].riskLevel).toBe('destructive');
	const { server } = await import('./server');
	for (const tail of [
		'my-team/browse/ENG-1',
		'my-team/analytics',
		'my-team/drafts',
	])
		expect(server('https://example.org/' + tail)).toBe('https://example.org');
});

it.each(['', '/'])(
	'keeps the installation prefix for Plane links ending in "%s"',
	async (suffix) => {
		const { server } = await import('./server');
		const origin = 'https://tracker.example.org';
		const root = origin + '/tools';
		const issues = '/acme/projects/4af68566-94a4-4eb3-94aa-50dc9427067b/issues';
		expect(server(root + suffix)).toBe(root);
		expect(server(root + suffix + '?x=1#tab')).toBe(root);
		expect(server(root + '/acme/browse/WEB-12' + suffix)).toBe(root);
		expect(
			server(root + '/engineering/projects/active' + suffix + '?x=1#tab'),
		).toBe(root);
		expect(server(root + issues + suffix)).toBe(root);
		expect(server(root + '/api/v2/workspaces/acme/projects' + suffix)).toBe(
			root,
		);
		expect(server(origin + issues + suffix)).toBe(origin);
	},
);

it.each([
	['storage', 403],
	['confirmation', 429],
] as const)(
	'retains the status and cooldown for %s failures',
	async (stage, status) => {
		const args = wire.find((v) => v.id === 'workItemAttachments.upload')!.args;
		mock.mockResolvedValueOnce(
			Response.json({
				asset_id: 'abc',
				upload_data: {
					url: 'https://plane-uploads.s3.amazonaws.com/?signature=private',
					fields: { key: 'private' },
				},
			}),
		);
		if (stage === 'confirmation')
			mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		mock.mockResolvedValueOnce(
			new Response('private', { status, headers: { 'Retry-After': '12' } }),
		);
		const promise = call('workItemAttachments.upload', args);
		await expect(promise).rejects.toMatchObject({
			status,
			retryAfter: 12000,
			request: { url: 'workItemAttachments.upload' },
		});
		await expect(promise).rejects.not.toThrow('private');
		expect(mock).toHaveBeenCalledTimes(stage === 'confirmation' ? 3 : 2);
	},
);
