import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { ontraport } from './index';

// Any JSON the vendor documents. The table is read at runtime, so nothing stricter is known.
type Json = unknown;
// Requests and replies taken from the vendor's reference, kept apart from the route table.
const wire: {
	id: OperationId;
	args: object;
	method: string;
	path: string;
	query: string[][];
	body: Json;
	response: Json;
	status: number;
	risk: string;
	contentType?: string;
	accept?: string;
	/** What the reads before the change answer, for calls that look first. */
	before?: Json[];
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
const options = { key: 'fixture', appId: '2_123_app' };
const plugin = ontraport({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name, past the typed tree.
const api = app.ontraport.api as unknown as Record<
	string,
	Record<string, (args: Json) => Promise<Json>>
>;
function call(id: string, args: Json) {
	const [group = '', verb = ''] = id.split('.');
	return api[group]![verb]!(args);
}
// Every reply arrives inside this envelope.
const vendorReply = (data: Json, status = 200) =>
	Response.json(
		{ code: 0, ...(data === null ? {} : { data }), account_id: '12345' },
		{ status },
	);
const sentBody = (type: string | undefined, body: RequestInit['body']) => {
	if (body === undefined) return null;
	return type === 'application/json'
		? JSON.parse(String(body))
		: [...new URLSearchParams(String(body))].sort();
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const reads = (c: (typeof wire)[number]) => {
	for (const reply of c.before ?? [])
		mock.mockResolvedValueOnce(vendorReply(reply));
};
const row = (id: OperationId) => wire.find((c) => c.id === id)!;
const read = row('tags.list');
const change = wire.find((c) => c.risk === 'destructive')!;

describe('requests and replies', () => {
	it.each(wire)('$id sends $method $path', async (c) => {
		reads(c);
		mock.mockResolvedValueOnce(vendorReply(c.response, c.status));
		expect(await call(c.id, c.args)).toEqual(c.response);
		expect(mock).toHaveBeenCalledTimes((c.before?.length ?? 0) + 1);
		const [target, init] = mock.mock.calls.at(-1)!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.ontraport.com/1' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({
			'Api-Key': 'fixture',
			'Api-Appid': '2_123_app',
		}))
			expect(headers.get(name)).toBe(value);
		expect(headers.get('Accept')).toBe(c.accept ?? 'application/json');
		expect(headers.get('Content-Type')).toBe(
			c.body === null ? null : (c.contentType ?? 'application/json'),
		);
		expect(sentBody(c.contentType, init?.body)).toEqual(c.body);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	});

	it('covers every operation', () => {
		expect(wire.map((c) => c.id).sort()).toEqual(
			Object.keys(endpointSchemas).sort(),
		);
	});
});

describe('credentials', () => {
	const build = async (ctx: object) =>
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		);

	it('prefers the saved key and keeps option values with the default account', async () => {
		expect(
			await build({
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'saved' },
			}),
		).toContain('saved');
		for (const scope of [
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'another' },
		])
			await expect(build(scope)).rejects.toThrow();
	});

	it('refuses a key that could not be sent as a header, without repeating it', async () => {
		const failure = await build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'pasted\nkey' },
		}).catch((error: Error) => error);
		expect(failure).toBeInstanceOf(Error);
		expect(String(failure)).not.toContain('pasted');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('errors', () => {
	it('keeps the status, the wait and the short code, never the vendor text', async () => {
		mock.mockResolvedValueOnce(
			Response.json(
				{ code: 7, message: 'alex@example.org' },
				{
					status: 429,
					headers: { 'Retry-After': '75' },
				},
			),
		);
		const failure = await call(read.id, read.args).catch((e: Error) => e);
		expect(failure).toMatchObject({ status: 429, retryAfter: 75_000 });
		expect(String(failure)).toContain('rate limit');
		expect(String(failure)).toContain('429 7');
		expect(String(failure)).not.toContain('alex@example.org');
	});

	it('keeps the status when the text of an error breaks off', async () => {
		const broken = new ReadableStream({
			start: (stream) => stream.error(new Error('cut off')),
		});
		mock.mockResolvedValueOnce(
			new Response(broken, { status: 429, headers: { 'Retry-After': '75' } }),
		);
		await expect(call(read.id, read.args)).rejects.toMatchObject({
			status: 429,
			retryAfter: 75_000,
		});
	});

	it('retries a throttled read, not a change', async () => {
		mock
			.mockResolvedValueOnce(
				new Response('', { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(vendorReply(read.response));
		expect(await call(read.id, read.args)).toEqual(read.response);
		mock
			.mockReset()
			.mockImplementation(async () => new Response('', { status: 429 }));
		await expect(call(change.id, change.args)).rejects.toMatchObject({
			status: 429,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('takes a blank reply or any JSON as done, and says when it can not be read', async () => {
		for (const c of wire) {
			const route: Route = routes[c.id];
			if (!route.empty) continue;
			expect(c.risk).not.toBe('read');
			for (const body of ['', '{}', 'true', '{"note":"x"}']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await call(c.id, c.args);
			}
			for (const body of ['<html>ok</html>', '{"note":']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await expect(call(c.id, c.args)).rejects.toThrow('accepted the change');
			}
		}
	});

	it('never reports an accepted change as a plain failure', async () => {
		for (const c of wire.filter((row) => row.risk !== 'read')) {
			reads(c);
			mock.mockResolvedValueOnce(new Response('{"cut', { status: 200 }));
			await expect(call(c.id, c.args)).rejects.toThrow(
				/accepted the change.*Check the outcome before retrying/,
			);
		}
	});

	it('says to check the outcome when a change may have gone through', async () => {
		mock.mockRejectedValueOnce(new Error('socket hang up'));
		await expect(call(change.id, change.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
		mock.mockResolvedValueOnce(new Response('', { status: 502 }));
		await expect(call(change.id, change.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
		mock.mockResolvedValueOnce(new Response('', { status: 404 }));
		await expect(call(change.id, change.args)).rejects.not.toThrow(
			'Check the outcome',
		);
	});

	it('names a wrong input field without its value', async () => {
		await expect(
			call(read.id, { ...read.args, unexpected: 'private' }),
		).rejects.toThrow('Invalid Ontraport tags.list input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('Ontraport behaviour', () => {
	const refuses = (id: OperationId, input: object) =>
		expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);
	const accepts = (id: OperationId, input: object) =>
		expect(endpointSchemas[id].input.safeParse(input).success).toBe(true);

	it('gives a bulk change exactly one target', () => {
		const bulk = wire.filter((c) => {
			const { shape } = endpointSchemas[c.id].input as { shape: object };
			return 'performAll' in shape && c.risk !== 'read';
		});
		expect(bulk.length).toBeGreaterThan(10);
		for (const { id, args } of bulk) {
			const {
				ids: _ids,
				performAll: _all,
				group_id: _group,
				...rest
			} = args as Record<string, Json>;
			const condition = [{ field: { field: 'email' }, op: '=', value: 'a' }];
			accepts(id, { ...rest, ids: [5] });
			accepts(id, { ...rest, performAll: 1, group_id: 5 });
			accepts(id, { ...rest, performAll: 1, group_id: 5, condition });
			for (const wrong of [
				{},
				{ performAll: 1 },
				{ group_id: 5 },
				{ performAll: 1, group_id: 0 },
				{ performAll: 1, group_id: '0' },
				{ performAll: 1, group_id: 'Customers' },
				{ performAll: 1, condition },
				{ performAll: 1, search: 'test' },
				{ ids: '5', performAll: 1, group_id: 0 },
				{ ids: [5], performAll: 1, group_id: 5 },
				{ ids: [5], performAll: 1 },
				{ ids: [5], group_id: 5 },
				{ ids: [5], condition },
				{ ids: [5], search: 'test' },
			])
				refuses(id, { ...rest, ...wrong });
		}
		for (const id of [
			'inboxes.deleteMany',
			'channels.deleteMany',
			'conversations.deleteMany',
		] as const)
			refuses(id, { performAll: 1, group_id: 5 });
	});

	it('sends an SMS text of your own, with its number and recipient field', () => {
		const sms = { type: 'sms', number: 3, plaintext: 'Hi' };
		const to = { objectID: 0, criteria: { ids: [1] } };
		accepts('messages.send', {
			...to,
			message: { ...sms, send_to: 'sms_number' },
		});
		refuses('messages.send', { ...to, message: sms });
		refuses('messages.send', {
			...to,
			message: { type: 'sms', plaintext: 'Hi', send_to: 'sms_number' },
		});
		for (const group_id of [0, '0', 'Everyone'])
			refuses('messages.send', {
				objectID: 0,
				criteria: { group_id, performAll: 1 },
				message: { id: 1 },
			});
		refuses('messages.send', {
			objectID: 0,
			criteria: { ids: [0] },
			message: { id: 1 },
		});
	});

	it('refuses the ID 0 for one record too, and a consent call that does nothing', () => {
		for (const id of [
			'contacts.delete',
			'tags.delete',
			'transactions.markPaid',
		] as const)
			refuses(id, { ...row(id).args, id: 0 });
		refuses('objects.delete', { objectID: 0, id: 0 });
		refuses('contacts.setConsent', { id: 1 });
		refuses('rules.create', { ...row('rules.create').args, id: 5 });
	});

	it('hides webhook headers in the generic calls too', async () => {
		const headers = { 'api-key': 'private' };
		mock.mockResolvedValueOnce(
			vendorReply([{ id: '1', data: JSON.stringify({ headers }) }]),
		);
		const hooks = await call('objects.list', { objectID: 145 });
		mock.mockResolvedValueOnce(
			vendorReply({ id: '1', request: JSON.stringify({ headers }) }),
		);
		const log = await call('objects.get', { objectID: 187, id: 1 });
		expect(JSON.stringify([hooks, log])).not.toContain('private');
		expect(JSON.stringify(log)).toContain('api-key');
	});

	it('keeps consent and card numbers out of ordinary fields', () => {
		refuses('contacts.update', { id: 1, bulk_mail: 1 });
		refuses('contacts.update', { id: 1, custom_fields: { bulk_mail: 1 } });
		refuses('customObjects.create', { objectID: 0, fields: { a: 'b' } });
		refuses('customObjects.create', {
			objectID: 10000,
			fields: { objectID: 0 },
		});
		refuses('contacts.create', {
			custom_fields: { updateSequence: '*/*1*/*' },
		});
		refuses('transactions.payInvoice', {
			invoice_id: 1,
			payer: { ccnumber: '4111111111111111' },
		});
	});

	it('keeps consent and the owner out of the fields a finished task writes', () => {
		const done = (data: object) => ({ object_type_id: 0, ids: [3], data });
		accepts(
			'tasks.complete',
			done({ outcome: ':=signed', task_form_title: 'CEO', task_form_f1500: 2 }),
		);
		for (const name of [
			'task_form_bulk_mail',
			'task_form_bulk_sms',
			'task_form_BULK_SMS',
			'task_form_updateSequence',
			'task_form_updateCampaign',
			'task_form_owner',
			'task_form_id',
			'task_form_owner//email',
			'task_form_',
			'bulk_mail',
			'owner',
			'performAll',
		])
			refuses('tasks.complete', done({ [name]: 0 }));
		refuses('tasks.complete', done({ task_form_title: { bulk_mail: 0 } }));
	});

	it('changes the owner of a record only where that asks for approval', () => {
		for (const id of [
			'contacts.update',
			'contacts.saveOrUpdate',
			'products.update',
		] as const)
			refuses(id, { ...row(id).args, custom_fields: { owner: 2 } });
		for (const id of [
			'customObjects.create',
			'customObjects.update',
			'customObjects.saveOrUpdate',
		] as const) {
			refuses(id, { ...row(id).args, fields: { Owner: 2 } });
			refuses(id, { ...row(id).args, fields: { Bulk_Mail: 0 } });
			refuses(id, { ...row(id).args, fields: { 'owner//email': 'a' } });
		}
		accepts('contacts.create', { firstname: 'Angie', owner: 2 });
		expect(endpointMeta['objects.update'].riskLevel).toBe('destructive');
		accepts('objects.update', { objectID: 0, id: 7, fields: { owner: 2 } });
		refuses('objects.update', { objectID: 0, id: 7, fields: { bulk_mail: 0 } });
	});

	it('marks a message as transactional only with approval, since that reaches unsubscribed people', () => {
		const flag = { transactional_email: 1 };
		refuses('messages.create', { type: 'e-mail', ...flag });
		accepts('messages.update', { id: 4, ...flag });
		expect(endpointMeta['messages.update'].riskLevel).toBe('destructive');
	});

	it('fails a read whose reply has the wrong shape or no data', async () => {
		for (const id of ['forms.getHtml', 'landingPages.getHostedUrl'] as const) {
			mock.mockResolvedValueOnce(vendorReply({}));
			await expect(call(id, { id: 4 })).rejects.toThrow('does not recognise');
			mock.mockResolvedValueOnce(vendorReply(null));
			await expect(call(id, { id: 4 })).rejects.toThrow('unreadable');
			mock.mockResolvedValueOnce(new Response(''));
			await expect(call(id, { id: 4 })).rejects.toThrow('unreadable');
		}
	});

	it('only takes consent away, and refuses the ID that means every record', () => {
		accepts('contacts.setConsent', { id: 1, bulk_mail: 0, bulk_sms: -3 });
		refuses('contacts.setConsent', { id: 1, bulk_mail: 1 });
		refuses('contacts.setConsent', { id: 1, bulk_sms: 2 });
		// Ontraport reads the ID 0 as every record, so no list of IDs takes it.
		const lists = wire.filter((c) => 'ids' in c.args);
		expect(lists.length).toBeGreaterThan(25);
		for (const { id, args } of lists) {
			accepts(id, args);
			for (const ids of ['0', [0], ['0'], '1,0', ',', ' ', [1, 0], '00', 0, []])
				refuses(id, { ...args, ids });
		}
		accepts('contacts.deleteMany', { ids: '1, 2' });
	});

	it('writes custom fields next to the known ones', async () => {
		mock.mockResolvedValueOnce(vendorReply({ id: '1' }));
		await app.ontraport.api.contacts.create({
			firstname: 'Angie',
			custom_fields: { f1500: '*/*1*/*' },
		});
		const form = new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body));
		expect(Object.fromEntries(form)).toEqual({
			firstname: 'Angie',
			f1500: '*/*1*/*',
		});
	});

	it('hides header values of webhooks and their log', async () => {
		mock.mockResolvedValueOnce(
			vendorReply([
				{
					id: '1',
					data: '{"format":"custom","headers":{"api-key":"private"}}',
				},
			]),
		);
		const hooks = await app.ontraport.api.webhooks.list({});
		expect(JSON.stringify(hooks)).not.toContain('private');
		expect(JSON.stringify(hooks)).toContain('api-key');
		mock.mockResolvedValueOnce(
			vendorReply({
				id: '1',
				request: '{"url":"https://x.test","headers":["api-key: private"]}',
			}),
		);
		const log = await app.ontraport.api.webhookLogs.get({ id: 1 });
		expect(JSON.stringify(log)).not.toContain('private');
	});

	it('returns customer text unchanged, whatever it looks like', async () => {
		const text =
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
		mock.mockResolvedValueOnce(
			vendorReply({ id: '4', message_body: text, token: 'kept' }),
		);
		expect(await app.ontraport.api.messages.get({ id: 4 })).toMatchObject({
			message_body: text,
			token: 'kept',
		});
	});

	it('treats a code other than 0 as a failure and an empty list as a list', async () => {
		mock.mockResolvedValueOnce(Response.json({ code: 9, data: [] }));
		await expect(app.ontraport.api.contacts.list({})).rejects.toMatchObject({
			status: 422,
		});
		mock.mockResolvedValueOnce(vendorReply([]));
		expect(await app.ontraport.api.contacts.list({})).toEqual([]);
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(app.ontraport.api.contacts.list({})).rejects.toThrow();
	});

	it('names both credentials it needs', async () => {
		const bare = ontraport({ key: 'fixture' });
		await expect(
			(async () =>
				bare.keyBuilder!(
					{
						tenantId: 'default',
						authType: 'api_key',
						hasExplicitAccount: false,
					} as never,
					'endpoint',
				))(),
		).rejects.toThrow('app_id');
	});
});
