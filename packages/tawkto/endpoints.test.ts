import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { ZodType } from 'zod';
import type { Unchecked } from './client';
import { endpointMeta } from './endpoints';
import { tawkto, tawktoEndpointSchemas } from './index';

type Id = keyof typeof tawktoEndpointSchemas;
// Requests and replies copied from the vendor's API reference, independent of routes.ts.
// Arguments, bodies and replies differ per operation, so only the schemas can type them.
const wire: {
	id: Id;
	args: Record<string, Unchecked>;
	method: string;
	host?: string;
	path: string;
	query: string[][];
	body: Unchecked;
	response: Unchecked;
	/** What the caller gets, where that differs from the reply. */
	reply?: Unchecked;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));

const options = { key: 'fixture' };
const plugin = tawkto({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Operations are called by name, so their argument and reply types are open here.
const api = app.tawkto.api as Unchecked as Record<
	string,
	Record<string, (args: object) => Promise<Unchecked>>
>;
const call = (id: string, args: object) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

it.each(wire)('$id $method $path', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(c.response === null ? null : JSON.stringify(c.response), {
			status: c.status,
			headers: { 'Content-Type': c.accept },
		}),
	);
	const reply = await call(c.id, c.args);
	expect(reply).toEqual('reply' in c ? c.reply : c.response);
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		(c.host ?? 'https://api.tawk.to') + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Basic Zml4dHVyZTo=',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(new Set([...wire.map((c) => c.id), 'contacts.uploadImage'])).toEqual(
		new Set(Object.keys(endpointMeta)),
	);
});

it('accepts the other request and reply examples in the vendor reference', () => {
	const examples: { id: Id; input?: Unchecked; output?: Unchecked }[] =
		JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
	// With this many operations the union of all schemas is too large for TypeScript.
	const schemas: Record<
		string,
		Record<'input' | 'output', ZodType>
	> = tawktoEndpointSchemas;
	for (const example of examples) {
		const side = 'input' in example ? 'input' : 'output';
		const parsed = schemas[example.id]![side].safeParse(example[side]);
		expect([example.id, side, parsed.error?.issues]).toEqual([
			example.id,
			side,
			undefined,
		]);
	}
});

const build = async (ctx: object) =>
	plugin.keyBuilder!(
		// Only the fields the key builder reads are given.
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);

it('prefers stored credentials and keeps options to the default connection', async () => {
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
	const broken = build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'bad\nkey' },
	});
	await expect(broken).rejects.toThrow();
	await expect(broken).rejects.not.toThrow('bad');
	expect(mock).not.toHaveBeenCalled();
});

const reading = wire.find((c) => c.risk === 'read')!;
const changing = wire.find((c) => c.id === 'notes.createForPerson')!;

it('says what went wrong with the status and short code, without vendor text', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				ok: false,
				error: 'forbidden',
				message: 'insufficient_scope',
				detail: 'private',
			},
			{ status: 403 },
		),
	);
	const refused = call(reading.id, reading.args);
	await expect(refused).rejects.toMatchObject({ status: 403 });
	await expect(refused).rejects.toThrow(
		'not allowed to do that (403, forbidden, insufficient_scope)',
	);
	await expect(refused).rejects.not.toThrow('private');
});

it('reports a refused key as a 401 and an empty answer as a failure', async () => {
	const check = () => call('agents.me', {});
	mock.mockResolvedValueOnce(
		Response.json(
			{ ok: false, error: 'auth_error', message: 'invalid_auth' },
			{ status: 401 },
		),
	);
	const refused = check();
	await expect(refused).rejects.toMatchObject({ status: 401 });
	await expect(refused).rejects.toThrow('the sign-in was refused (401');
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(check()).rejects.toThrow('not valid JSON');
});

it('asks to check the outcome only when a change may have gone through', async () => {
	mock.mockRejectedValueOnce(new Error('private socket text'));
	await expect(call(changing.id, changing.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	mock.mockResolvedValueOnce(new Response('private', { status: 502 }));
	await expect(call(changing.id, changing.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	mock.mockResolvedValueOnce(new Response(null, { status: 422 }));
	await expect(call(changing.id, changing.args)).rejects.not.toThrow(
		'Check the outcome',
	);
	mock.mockRejectedValueOnce(new Error('private socket text'));
	await expect(call(reading.id, reading.args)).rejects.not.toThrow(
		'Check the outcome',
	);
});

it('says a change was accepted when only its reply is unreadable', async () => {
	for (const body of ['<html>private</html>', '{"id":']) {
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		const lost = call(changing.id, changing.args);
		await expect(lost).rejects.toThrow(
			'reply could not be read. Check the outcome',
		);
		await expect(lost).rejects.not.toThrow('private');
	}
});

it('takes a refusal that comes with HTTP 200 as a refusal', async () => {
	for (const { id, args } of [reading, changing]) {
		mock.mockResolvedValueOnce(
			Response.json({
				...{
					ok: false,
					error: 'forbidden',
					message: 'insufficient_scope',
					detail: 'private',
				},
				success: false,
			}),
		);
		const refused = call(id, args);
		await expect(refused).rejects.toThrow(
			/was not accepted|not allowed|refused/,
		);
		await expect(refused).rejects.not.toThrow('private');
	}
});

it('hides keys in saved addresses and never saves a hidden one', async () => {
	const address = 'https://user:pass@example.com/hook?token=private&other#part';
	mock.mockResolvedValueOnce(
		Response.json({
			ok: true,
			data: { hooks: [{ hookId: 'h1', url: address }] },
		}),
	);
	const reply = JSON.stringify(
		await call(
			'webhooks.list',
			wire.find((c) => c.id === 'webhooks.list')!.args,
		),
	);
	expect(reply).toContain('https://***@example.com/hook?token=***&***#part');
	expect(reply).not.toMatch(/private|pass|other/);
	mock.mockReset();
	const kept = JSON.stringify({
		...wire.find((c) => c.id === 'webhooks.create')!.args,
		url: 'https://example.com/a?token=***',
	});
	// Also when a client wrote the stars in their encoded form.
	for (const hidden of ['***', '%2A%2A%2A', '%2a**'])
		await expect(
			call('webhooks.create', JSON.parse(kept.replaceAll('***', hidden))),
		).rejects.toThrow('whole address');
	expect(mock).not.toHaveBeenCalled();
});

it('takes dates only in the form the field documents, and only days that exist', async () => {
	// One field for each form of date.
	const fields: [Id, string, string[]][] = [
		[
			'chats.list',
			'startDate',
			[
				'tomorrow',
				'2027-02-30T10:00:00Z',
				'2027-01-05T25:00:00Z',
				'2027-01-05T10:00:00',
				'2027-01-05',
			],
		],
	];
	for (const [id, field, values] of fields)
		for (const value of values) {
			const { args } = wire.find((c) => c.id === id)!;
			await expect(call(id, { ...args, [field]: value })).rejects.toThrow(
				field,
			);
		}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses an empty object where the vendor always sends a result', async () => {
	mock.mockResolvedValueOnce(Response.json({ ok: true }));
	await expect(
		call('properties.list', wire.find((c) => c.id === 'properties.list')!.args),
	).rejects.toThrow('unexpected form');
});

it('names the field of a bad input, never its value', async () => {
	const bad = call(reading.id, { ...reading.args, extra_field: 'private' });
	await expect(bad).rejects.toThrow('extra_field');
	await expect(bad).rejects.not.toThrow('private');
	expect(mock).not.toHaveBeenCalled();
});
