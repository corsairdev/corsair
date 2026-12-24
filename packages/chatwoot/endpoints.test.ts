import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { chatwoot, chatwootEndpointSchemas } from './index';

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
		baseUrl: 'support.example.org/help/app/accounts/12/dashboard?tab=1#inbox',
	},
};
const plugin = chatwoot({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.chatwoot.api as unknown as Record<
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
		'https://support.example.org/help' + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({ Authorization: 'Bearer fixture' }))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof chatwootEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof chatwootEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const parsed = chatwootEndpointSchemas[v.id][io].safeParse(v[io]);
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
	const c = wire.find((v) => v.id === 'profile.get')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('keeps customer attributes through a read and edit while removing authentication fields', async () => {
	const custom_attributes = {
		token: 'unchanged',
		secret: 'unchanged',
		authorization: null,
		webhook_url: 'https://example.org/reset?token=abc',
	};
	mock.mockResolvedValueOnce(
		Response.json({ id: 8, access_token: 'private', custom_attributes }),
	);
	const profile = await app.chatwoot.api.profile.get({});
	expect(profile).toEqual({ id: 8, custom_attributes });
	mock.mockResolvedValueOnce(Response.json({ id: 8 }));
	await call('contacts.update', {
		account_id: 2,
		id: 8,
		body: { custom_attributes: profile.custom_attributes },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		custom_attributes,
	});
	mock.mockResolvedValueOnce(
		Response.json({ payload: { webhooks: [{ id: 1, secret: 'private' }] } }),
	);
	expect(await call('webhooks.list', { account_id: 2 })).toEqual({
		payload: { webhooks: [{ id: 1 }] },
	});
});
it('rejects hostile URLs, path traversal, missing list data and ambiguous sends', async () => {
	for (const baseUrl of [
		'http://example.org',
		'https://name@example.org',
		'https://example.org\\user',
	]) {
		const c = createCorsair({
			plugins: [chatwoot({ key: 'fixture', baseUrl })],
		});
		await expect(c.chatwoot.api.profile.get({})).rejects.toThrow();
	}
	await expect(call('contacts.list', { account_id: '..' })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call('contacts.list', { account_id: 1 })).rejects.toThrow();
	mock.mockRejectedValueOnce(new Error('private message'));
	await expect(
		call('messages.send', {
			account_id: 1,
			conversation_id: 7,
			body: { content: 'Hello' },
		}),
	).rejects.toThrow('Check the outcome');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('rejects a missing result for auditLogs.list', () => {
	expect(
		chatwootEndpointSchemas['auditLogs.list'].output.safeParse({}).success,
	).toBe(false);
});

it('rejects a missing result for reports.listInboxLabelMatrix', () => {
	expect(
		chatwootEndpointSchemas['reports.listInboxLabelMatrix'].output.safeParse({})
			.success,
	).toBe(false);
});

it('uses Rails arrays and keeps private notes off customer sends', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: { payload: [] } }));
	await call('conversations.list', { account_id: 7, labels: ['red', 'green'] });
	expect(new URL(String(mock.mock.calls[0]![0])).search).toBe(
		'?labels%5B%5D=red&labels%5B%5D=green',
	);
	expect(
		chatwootEndpointSchemas['messages.send'].input.safeParse({
			account_id: 1,
			conversation_id: 2,
			body: { content: 'x', private: true },
		}).success,
	).toBe(false);
	await expect(
		call('messages.send', {
			account_id: 1,
			conversation_id: 2,
			body: {
				content: 'x',
				template_params: {
					name: 't',
					language: 'en',
					category: 'utility',
					processed_params: {},
				},
			},
			attachments: [{ base64: 'YQ==' }],
		}),
	).rejects.toThrow('template_params');
	mock.mockResolvedValueOnce(
		Response.json({
			id: 1,
			provider_config: { webhook_verify_token: 'private' },
		}),
	);
	expect(await call('inboxes.get', { account_id: 1, id: 1 })).toEqual({
		id: 1,
		provider_config: {},
	});
});

it.each(['messages.send', 'messages.addPrivateNote'])(
	'uploads real file bytes with %s',
	async (id) => {
		mock.mockResolvedValueOnce(Response.json({ id: 3, content: 'Report' }));
		await call(id, {
			account_id: 1,
			conversation_id: 2,
			body: { content: 'Report' },
			attachments: [
				{ base64: 'SGVsbG8=', filename: 'note.txt', contentType: 'text/plain' },
			],
		});
		const init = mock.mock.calls[0]![1]!;
		expect(new Headers(init.headers).has('content-type')).toBe(false);
		const form = init.body as FormData;
		expect(form.get('content')).toBe('Report');
		expect(form.get('private')).toBe(id === 'messages.send' ? null : 'true');
		const file = form.get('attachments[]') as File;
		expect(file.name).toBe('note.txt');
		expect(file.type).toBe('text/plain');
		expect(await file.text()).toBe('Hello');
	},
);
