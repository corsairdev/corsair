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
	body: unknown;
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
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
const api = app.youtrack.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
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
		expect((init?.body as FormData).has('upload')).toBe(true);
		return;
	}
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof youtrackEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof youtrackEndpointSchemas;
		input?: unknown;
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
