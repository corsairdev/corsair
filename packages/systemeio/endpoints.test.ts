import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { systemeio, systemeioEndpointSchemas } from './index';

// Fixtures and replies are read at runtime, so nothing stricter is known about them.
type Json = unknown;
const wire: {
	id: string;
	args: object;
	method: string;
	path: string;
	query: string[][];
	body: Json;
	response: Json;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
const examples: Json = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = { key: 'fixture', ...{} };
const plugin = systemeio({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Calls are looked up by name, past the typed tree.
const api = app.systemeio.api as unknown as Record<
	string,
	Record<string, (args: Json) => Promise<Json>>
>;
function call(id: string, args: Json) {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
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
	expect(url.origin + url.pathname).toBe('https://api.systeme.io' + c.path);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({ 'X-API-Key': 'fixture' }))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof systemeioEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof systemeioEndpointSchemas;
		input?: Json;
		output?: Json;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const parsed = systemeioEndpointSchemas[v.id][io].safeParse(v[io]);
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
	const c = wire.find((v) => v.id === 'tags.list')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});

it('preserves throttle metadata and warns about ambiguous mutations', async () => {
	const c = wire.find((v) => v.id === 'tags.list')!;
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify({ code: 'Limited', message: 'private' }), {
			status: 429,
			headers: { 'Retry-After': '75' },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({
		status: 429,
		retryAfter: 75000,
		message: expect.stringContaining('Limited'),
	});
	const w = wire.find((v) => v.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(w.id, w.args)).rejects.toThrow('Check the outcome');
	expect(mock).toHaveBeenCalledTimes(2);
});
it('round trips template text and clears a contact field with null', async () => {
	const bodyHtml =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock
		.mockResolvedValueOnce(Response.json({ id: 23, content: { bodyHtml } }))
		.mockResolvedValueOnce(Response.json({ id: 23 }))
		.mockResolvedValueOnce(Response.json({ id: 41 }));
	const draft = await app.systemeio.api.newsletters.get({ id: 23 });
	await app.systemeio.api.newsletters.update({
		id: draft.id,
		body: { content: { bodyHtml: draft.content?.bodyHtml } },
	});
	expect(
		JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).content.bodyHtml,
	).toBe(bodyHtml);
	await app.systemeio.api.contacts.update({
		id: 41,
		body: { fields: [{ slug: 'phone_number', value: null }] },
	});
	expect(
		JSON.parse(String(mock.mock.calls[2]?.[1]?.body)).fields[0].value,
	).toBeNull();
});
it('hides receiver credentials without filtering customer fields', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			items: [
				{
					id: '12',
					secret: 'private',
					url: 'https://user:private@example.org/hook',
				},
			],
		}),
	);
	const result = await app.systemeio.api.webhooks.list({});
	expect(JSON.stringify(result)).not.toContain('private');
	expect(
		systemeioEndpointSchemas['contacts.list'].output.safeParse({}).success,
	).toBe(false);
});

it('takes a blank reply or any JSON as done, and says when it can not be read', async () => {
	const silent = wire.filter((c) => routes[c.id as keyof typeof routes].empty);
	expect(silent.length).toBeGreaterThan(20);
	for (const c of silent) {
		for (const body of ['', '{}', 'true', '{"note":"x"}', '{"items":5}']) {
			mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
			await call(c.id, c.args);
		}
		for (const body of ['<html>ok</html>', '{"note":']) {
			mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
			await expect(call(c.id, c.args)).rejects.toThrow(
				/accepted the change.*Check the outcome before retrying/,
			);
		}
		// Not a success, whatever the status says.
		for (const body of [
			'{"error":{"code":"x"}}',
			'{"violations":[{"code":"x"}]}',
		]) {
			mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
			await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 422 });
		}
	}
});
