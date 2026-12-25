import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { youtrack, youtrackEndpointSchemas } from './index';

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
	...{ baseUrl: 'https://issues.example.org/youtrack/issues?q=mine#list' },
};
const plugin = youtrack({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.youtrack.api as unknown as Record<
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
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe(
		'https://issues.example.org/youtrack' + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({ Authorization: 'Bearer fixture' }))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	if (c.contentType === 'multipart/form-data') {
		expect(init?.body).toBeInstanceOf(FormData);
		expect((init?.body as FormData).has('upload1')).toBe(true);
		return;
	}
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof youtrackEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
// https://www.jetbrains.com/help/youtrack/devportal/api-howto-create-issue.html
// https://www.jetbrains.com/help/youtrack/devportal/resource-api-issues.html
it('parses vendor examples', () => {
	expect(examples).not.toHaveLength(0);
	for (const v of examples as {
		id: keyof typeof youtrackEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const parsed = youtrackEndpointSchemas[v.id][io].safeParse(v[io]);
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
	const c = wire.find((v) => v.id === 'users.me')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('round trips issue custom fields through a self-hosted project', async () => {
	const customFields = [
		{ name: 'secret', value: null },
		{ name: 'token', value: 'unchanged' },
	];
	mock.mockResolvedValueOnce(Response.json({ id: '2-1', customFields }));
	const issue = await app.youtrack.api.issues.get({
		id: 'PROJ-1',
		fields: 'id,customFields(name,value)',
	});
	mock.mockResolvedValueOnce(Response.json({ id: '2-1' }));
	await call('issues.update', {
		id: 'PROJ-1',
		body: { customFields: issue.customFields },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		customFields,
	});
});

// https://www.jetbrains.com/help/youtrack/devportal/api-howto-create-issue.html
it('accepts the short response from the JetBrains create issue example', async () => {
	const receipt = { id: '2-38', $type: 'Issue' };
	mock.mockResolvedValueOnce(Response.json(receipt));
	expect(
		await call('issues.create', {
			body: {
				project: { id: '0-0' },
				summary: 'REST API lets you create issues!',
			},
		}),
	).toEqual(receipt);
});
it('omits embedded license material, keeping the mail settings certificate reference', async () => {
	const notificationSettings = {
		emailSettings: { sslKey: { id: '2-3', name: 'mail' } },
	};
	mock.mockResolvedValueOnce(
		Response.json({
			license: { id: '1', license: 'private' },
			notificationSettings,
		}),
	);
	expect(
		await call('globalSettings.get', {
			fields:
				'license(id,license),notificationSettings(emailSettings(sslKey(id,name)))',
		}),
	).toEqual({ license: { id: '1' }, notificationSettings });
});

it('retains the vendor code without the response message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'invalid_query', message: 'private' },
			{ status: 422 },
		),
	);
	const result = call('users.me', {});
	await expect(result).rejects.toThrow('invalid_query');
	await expect(result).rejects.not.toThrow('private');
});

it('accepts an empty command receipt, default projections and cloud Hub URLs', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		await call('commands.apply', {
			fields: '',
			body: { query: 'State Fixed', issues: [{ id: '2-1' }] },
		}),
	).toBeNull();
	mock.mockResolvedValueOnce(Response.json({ id: '2-1' }));
	await call('issues.get', { id: 'YT-1' });
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('fields'),
	).toContain('summary');
	const cloud = youtrack({
		authType: 'oauth_2',
		baseUrl: 'https://acme.myjetbrains.com/youtrack/issues',
	});
	expect(cloud.oauthConfig?.authUrl).toBe(
		'https://acme.myjetbrains.com/hub/api/rest/oauth2/auth',
	);
	expect(cloud.oauthConfig?.scopes).toEqual(['YouTrack']);
	expect(
		youtrack({ authType: 'oauth_2', baseUrl: 'https://example.org/projects' })
			.oauthConfig?.tokenUrl,
	).toContain('/projects/hub/');
	expect(
		youtrackEndpointSchemas['activities.list'].input.safeParse({}).success,
	).toBe(false);
});
it('gives each upload a distinct field name', async () => {
	mock.mockResolvedValueOnce(Response.json([]));
	const file = { base64: 'SGVsbG8=', filename: 'a.txt' };
	await call('issues.uploadAttachments', { id: 'YT-1', body: [file, file] });
	expect([...(mock.mock.calls[0]![1]?.body as FormData).keys()]).toEqual([
		'upload1',
		'upload2',
	]);
});

it('keeps installation roots and removes only recognizable browser page suffixes', async () => {
	const { server } = await import('./server');
	const root = 'https://example.org/issues';
	for (const address of [
		root,
		root + '/',
		root + '/?x=1#tab',
		root + '/issue/PROJ-12?x=1#tab',
	])
		expect(server(address)).toBe(root);
	expect(server(root + '/issue/PROJ-12/')).toBe(root + '/issue/PROJ-12');
});

it('types user, issue and activity projections', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ login: 'sam' }))
		.mockResolvedValueOnce(
			Response.json({
				customFields: [{ name: 'Priority', value: { name: 'High' } }],
			}),
		)
		.mockResolvedValueOnce(Response.json({ afterCursor: 'next' }));
	const login: string | null | undefined = (await app.youtrack.api.users.me({}))
		.login;
	const field: string | null | undefined = (
		await app.youtrack.api.issues.get({ id: 'YT-1' })
	).customFields?.[0]?.name;
	const cursor: string | null | undefined = (
		await app.youtrack.api.activitiesPage.get({
			categories: 'CommentsCategory',
		})
	).afterCursor;
	expect([login, field, cursor]).toEqual(['sam', 'Priority', 'next']);
});
