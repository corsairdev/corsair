import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { mautic } from './index';

// Sign-in has its own tests in auth.test.ts.
jest.mock('./auth', () => ({
	accessToken: async () => 'token-1',
	forget: async () => undefined,
}));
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
const options = {
	key: 'fixture',
	clientId: '1_3f8kq0examplepublickey0000000000000',
	server: 'https://mautic.example.com',
};
const plugin = mautic({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name, past the typed tree.
const api = app.mautic.api as unknown as Record<
	string,
	Record<string, (args: Json) => Promise<Json>>
>;
function call(id: string, args: Json) {
	const [group = '', verb = ''] = id.split('.');
	return api[group]![verb]!(args);
}
// Any JSON the vendor documents. A file goes out as its bytes.
const vendorReply = (data: unknown, status = 200) => {
	const { contentBase64 } = (data ?? {}) as { contentBase64?: string };
	return contentBase64
		? new Response(Buffer.from(contentBase64, 'base64'), {
				status,
				headers: { 'Content-Type': 'application/zip' },
			})
		: Response.json(data, { status });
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
			'https://mautic.example.com/api' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({
			Authorization: 'Bearer token-1',
		}))
			expect(headers.get(name)).toBe(value);
		expect(headers.get('Accept')).toBe(c.accept ?? 'application/json');
		expect(headers.get('Content-Type')).toBe(
			c.body === null ? null : (c.contentType ?? 'application/json'),
		);
		expect(
			init?.body instanceof FormData
				? null
				: init?.body
					? JSON.parse(String(init.body))
					: null,
		).toEqual(c.body);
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
				{
					errors: [
						{
							code: 429,
							message: 'alex@example.org',
							details: { role: ['alex@example.org'] },
						},
					],
				},
				{
					status: 429,
					headers: { 'Retry-After': '75' },
				},
			),
		);
		const failure = await call(read.id, read.args).catch((e: Error) => e);
		expect(failure).toMatchObject({ status: 429, retryAfter: 75_000 });
		expect(String(failure)).toContain('rate limit');
		expect(String(failure)).toContain('check role');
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
			for (const body of ['', '{}', 'true', '{"note":"x"}']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await call(c.id, c.args);
			}
			for (const body of ['<html>ok</html>', '{"note":']) {
				reads(c);
				mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					c.risk === 'read' ? 'unreadable' : 'accepted the change',
				);
			}
		}
	});

	it('never reports an accepted change as a plain failure', async () => {
		for (const c of wire.filter((row) => row.risk !== 'read').slice(0, 12)) {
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
		).rejects.toThrow('Invalid Mautic tags.list input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('Mautic behaviour', () => {
	const refuses = (id: OperationId, input: object) =>
		expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);

	it('creates messages and campaigns unpublished, whatever is asked', async () => {
		for (const id of [
			'emails.create',
			'campaigns.create',
			'forms.create',
			'textMessages.create',
		] as const) {
			refuses(id, { ...row(id).args, isPublished: true });
			mock.mockResolvedValueOnce(vendorReply(row(id).response, 201));
			await call(id, row(id).args);
			const sent = JSON.parse(String(mock.mock.calls.at(-1)?.[1]?.body));
			expect(sent.isPublished).toBe(false);
		}
	});

	it('refuses a field that identifies contacts, and saves any other', async () => {
		const field = (alias: string, isUniqueIdentifier: unknown) => ({
			alias,
			isUniqueIdentifier,
		});
		const list = { total: 2, fields: [field('city', 0), field('member', 1)] };
		mock.mockResolvedValueOnce(vendorReply(list));
		await expect(
			app.mautic.api.contacts.update({ id: 47, fields: { member: 'M1' } }),
		).rejects.toThrow('Use contacts.updateAndMerge');
		expect(mock).toHaveBeenCalledTimes(1);
		mock.mockResolvedValueOnce(new Response('', { status: 403 }));
		await expect(
			app.mautic.api.contacts.updateMany({
				contacts: [{ id: 47, fields: { member: 'M1' } }],
			}),
		).rejects.toMatchObject({ status: 403 });
		mock
			.mockReset()
			.mockResolvedValueOnce(vendorReply(list))
			.mockResolvedValueOnce(vendorReply(row('contacts.update').response));
		await app.mautic.api.contacts.update({
			id: 47,
			fields: { city: 'Boston' },
		});
		expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
			city: 'Boston',
		});
	});

	it('asks for what Mautic needs to save a campaign or user', () => {
		const { lists: _, ...noSource } = row('campaigns.create').args as {
			lists: object[];
		};
		refuses('campaigns.create', noSource);
		refuses('campaigns.create', { name: 'Welcome', lists: [{ id: 1 }] });
		refuses('campaigns.update', { id: 1, events: [{ id: 1 }] });
		refuses('users.update', { id: 1, username: 'sam' });
	});

	it('writes filters the way PHP reads them', async () => {
		mock.mockResolvedValueOnce(vendorReply({ total: 0, contacts: [] }));
		await app.mautic.api.contacts.list({
			published: false,
			where: [{ col: 'dateAdded', expr: 'gt', val: '2026-01-01' }],
		});
		const query = new URL(String(mock.mock.calls[0]?.[0])).searchParams;
		expect(query.get('where[0][col]')).toBe('dateAdded');
		expect(query.get('published')).toBe('0');
	});

	it('accepts an empty list and refuses a reply without one', async () => {
		mock.mockResolvedValueOnce(vendorReply({ total: '0', contacts: [] }));
		expect((await app.mautic.api.contacts.list({})).contacts).toEqual([]);
		mock.mockResolvedValueOnce(vendorReply({}));
		await expect(app.mautic.api.contacts.list({})).rejects.toThrow(
			'does not recognise',
		);
	});

	it('keeps consent and targets out of the field values', () => {
		refuses('contacts.update', { id: 1, fields: { doNotContact: [] } });
		refuses('contacts.update', { id: 1, fields: { id: 2 } });
		// Mautic merges two contacts that end up with the same address.
		refuses('contacts.update', {
			id: 1,
			fields: { email: 'alex@example.org' },
		});
		refuses('contacts.updateMany', {
			contacts: [{ id: 1, fields: { email: 'alex@example.org' } }],
		});
		refuses('emails.create', { name: 'a', subject: 'b', sendToDnc: true });
		refuses('contacts.createMany', { contacts: [] });
		refuses('contacts.get', { id: '../users' });
	});

	it('uploads the bytes it was given', async () => {
		const upload = row('files.upload');
		mock.mockResolvedValueOnce(vendorReply(upload.response));
		await call(upload.id, upload.args);
		const body = mock.mock.calls[0]?.[1]?.body as FormData;
		const file = body.get('file') as File;
		expect(file.name).toBe('logo.png');
		expect(Buffer.from(await file.arrayBuffer()).toString()).toBe('hello');
	});

	it('leaves the secret out of webhooks and keeps customer text as it is', async () => {
		mock.mockResolvedValueOnce(
			vendorReply({
				total: 1,
				hooks: { 2: { id: 2, name: 'CRM', secret: 'private' } },
			}),
		);
		expect(
			JSON.stringify(await app.mautic.api.webhooks.list({})),
		).not.toContain('private');
		const customHtml =
			'<a href="https://example.com/reset-password/{token}?token=abc">verification code 123456</a>';
		mock.mockResolvedValueOnce(
			vendorReply({ email: { id: 7, customHtml, secret: 'kept' } }),
		);
		const { email } = await app.mautic.api.emails.get({ id: 7 });
		expect(email).toMatchObject({ customHtml, secret: 'kept' });
		mock.mockResolvedValueOnce(vendorReply({ email: { id: 7 } }));
		await app.mautic.api.emails.update({
			id: 7,
			customHtml: String(email.customHtml),
		});
		expect(
			JSON.parse(String(mock.mock.calls.at(-1)?.[1]?.body)).customHtml,
		).toBe(customHtml);
	});

	it('returns a send that Mautic says failed', async () => {
		mock.mockResolvedValueOnce(
			vendorReply({ success: false, status: 'Not subscribed', errors: [{}] }),
		);
		expect(
			await app.mautic.api.textMessages.send({ id: 2, contactId: 47 }),
		).toMatchObject({ success: false });
		mock.mockResolvedValueOnce(
			vendorReply({ error: { message: 'private', code: 417 } }),
		);
		const failure = await app.mautic.api.textMessages
			.send({ id: 2, contactId: 47 })
			.catch((error: Error) => error);
		expect(failure).toMatchObject({ status: 422 });
		expect(String(failure)).not.toContain('private');
	});

	it('reads field groups, form fields and custom fields that are filled in', async () => {
		const { contact } = row('contacts.get').response as {
			contact: { fields: object };
		};
		const fields = {
			...contact.fields,
			personal: { hobby: { id: 90, alias: 'hobby', value: 'Chess' } },
			professional: { role: { id: 91, alias: 'role', value: 'Buyer' } },
		};
		const reply = { contact: { ...contact, fields } };
		mock.mockResolvedValueOnce(vendorReply(reply));
		expect(await call('contacts.get', { id: 47 })).toEqual(reply);
		const { field } = row('customFields.get').response as { field: object };
		for (const properties of [[], {}, { list: [{ label: 'A', value: 'a' }] }]) {
			mock.mockResolvedValueOnce(
				vendorReply({ field: { ...field, properties } }),
			);
			expect(
				await call('customFields.get', { object: 'contact', id: 1 }),
			).toMatchObject({ field: { properties } });
		}
	});

	it('sends back what Mautic would reset or blank', async () => {
		mock
			.mockResolvedValueOnce(vendorReply({ form: { postAction: 'message' } }))
			.mockResolvedValueOnce(vendorReply(row('forms.update').response));
		await app.mautic.api.forms.update({ id: 2, isPublished: true });
		expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
			isPublished: true,
			postAction: 'message',
		});
		mock.mockReset().mockResolvedValueOnce(vendorReply({ form: {} }));
		await expect(
			app.mautic.api.forms.update({ id: 2, isPublished: true }),
		).rejects.toThrow('nothing was changed');
		expect(mock).toHaveBeenCalledTimes(1);

		const tag = { id: 7, tag: 'VIP', description: 'Best customers' };
		mock
			.mockReset()
			.mockResolvedValueOnce(vendorReply({ total: 1, tags: [tag] }));
		expect(await app.mautic.api.tags.create({ tag: 'vip' })).toEqual({ tag });
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('asks before a call that erases or shares', () => {
		for (const id of [
			'companies.create',
			'pointInsights.create',
			'pointInsights.update',
		] as const)
			expect(endpointMeta[id].riskLevel).toBe('destructive');
		expect(endpointMeta['companies.create'].description).toContain(
			'erases every field you leave out',
		);
		expect(Object.keys(endpointSchemas)).not.toContain('campaigns.copy');
		refuses('segments.create', { name: 'A', isPreferenceCenter: true });
		refuses('segments.create', { name: 'A', isGlobal: true });
		refuses('contacts.changeGroupPoints', {
			id: 1,
			groupId: 1,
			operator: 'divide',
			points: 0,
		});
	});

	it('reads the answer for switched-off texts, which arrives encoded twice', async () => {
		// SmsApiController::sendAction passes finished JSON to JsonResponse.
		const body = JSON.stringify(
			JSON.stringify({
				error: { message: 'SMS transport is disabled.', code: 417 },
			}),
		);
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		await expect(
			call('textMessages.send', row('textMessages.send').args),
		).rejects.toMatchObject({ status: 422 });
	});

	it('says an update stopped when the fields can not be checked', async () => {
		mock.mockResolvedValueOnce(new Response('', { status: 403 }));
		await expect(
			app.mautic.api.contacts.update({ id: 1, fields: { city: 'Boston' } }),
		).rejects.toThrow('nothing was changed');
	});
});
