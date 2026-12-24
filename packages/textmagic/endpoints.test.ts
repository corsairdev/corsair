import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import type { textmagicEndpointSchemas } from './index';
import { textmagic } from './index';

type Id = keyof typeof textmagicEndpointSchemas;
// Requests and replies copied from the vendor's API reference, independent of routes.ts.
// Arguments, bodies and replies differ per operation, so they stay unknown here.
const wire: {
	id: Id;
	args: Record<string, unknown>;
	method: string;
	host?: string;
	path: string;
	query: string[][];
	body: unknown;
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));

const options = { username: 'user-fixture', key: 'key-fixture' };
const plugin = textmagic({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Operations are called by name, so their argument and reply types are open here.
const api = app.textmagic.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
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
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		(c.host ?? 'https://rest.textmagic.com') + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		'X-TM-Username': 'user-fixture',
		'X-TM-Key': 'key-fixture',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(
		new Set([
			...wire.map((c) => c.id),
			'account.setAvatar',
			'messages.uploadAttachment',
			'messages.uploadMms',
			'contacts.setAvatar',
			'contacts.import',
			'lists.setAvatar',
		]),
	).toEqual(new Set(Object.keys(endpointMeta)));
});

const build = async (ctx: object) =>
	plugin.keyBuilder!(
		// Only the fields the key builder reads are given.
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);

it('prefers stored credentials and keeps options to the default connection', async () => {
	const getters = Object.entries({ username: 'stored', api_key: 'stored' }).map(
		([name, value]) => ['get_' + name, async () => value] as const,
	);
	const saved = await build({
		hasExplicitAccount: false,
		keys: Object.fromEntries(getters),
	});
	expect(JSON.parse(saved)).toEqual({ username: 'stored', key: 'stored' });
	// Half of a stored sign-in is never completed from the options.
	for (const getter of getters)
		await expect(
			build({ hasExplicitAccount: false, keys: Object.fromEntries([getter]) }),
		).rejects.toThrow();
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
const changing = wire.find((c) => c.id === 'contacts.create')!;

it('says what went wrong with the status and short code, without vendor text', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 403,
				message: 'private',
				errors: { common: ['private'], fields: { phones: ['private'] } },
			},
			{ status: 403 },
		),
	);
	const refused = call(reading.id, reading.args);
	await expect(refused).rejects.toMatchObject({ status: 403 });
	await expect(refused).rejects.toThrow(
		'not allowed to do that (403, check phones)',
	);
	await expect(refused).rejects.not.toThrow('private');
});

it('reports a refused key as a 401 and an empty answer as a failure', async () => {
	const check = () => call('account.ping', {});
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 401,
				message: 'Invalid credentials or this token has been revoked.',
			},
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
					code: 403,
					message: 'private',
					errors: { common: ['private'], fields: { phones: ['private'] } },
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
		Response.json({ outUrl: address, inUrl: address }),
	);
	const reply = JSON.stringify(
		await call(
			'callbacks.get',
			wire.find((c) => c.id === 'callbacks.get')!.args,
		),
	);
	expect(reply).toContain('https://***@example.com/hook?token=***&***#part');
	expect(reply).not.toMatch(/private|pass|other/);
	mock.mockReset();
	const kept = {
		outUrl: 'https://example.com/a?token=***',
		inUrl: 'https://example.com/b',
		format: 'j',
	};
	await expect(call('callbacks.update', kept)).rejects.toThrow('whole address');
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a day that does not exist', async () => {
	const { args } = wire.find((c) => c.id === 'messages.send')!;
	await expect(
		call('messages.send', { ...args, sendingDateTime: '2027-02-30' }),
	).rejects.toThrow('sendingDateTime');
	expect(mock).not.toHaveBeenCalled();
});

it('takes any readable answer without an error as success where nothing useful comes back', async () => {
	const { id, args } = wire.find((c) => c.id === 'account.removeAvatar')!;
	const answers = ['', '{}', 'true', '{"id":1,"errors":[]}'];
	for (const body of answers) {
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		expect(await call(id, args)).toBeNull();
	}
	for (const body of ['{"success":false}', '{"errors":{"name":"private"}}']) {
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		const refused = call(id, args);
		await expect(refused).rejects.toMatchObject({ status: 400 });
		await expect(refused).rejects.not.toThrow('private');
	}
	for (const body of ['<html>', '{"id":']) {
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		await expect(call(id, args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
	}
});

it('refuses an empty object where the vendor always sends a result', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(
		call('contacts.list', wire.find((c) => c.id === 'contacts.list')!.args),
	).rejects.toThrow('unexpected form');
});

it('names the field of a bad input, never its value', async () => {
	const bad = call(reading.id, { ...reading.args, extra_field: 'private' });
	await expect(bad).rejects.toThrow('extra_field');
	await expect(bad).rejects.not.toThrow('private');
	expect(mock).not.toHaveBeenCalled();
});
