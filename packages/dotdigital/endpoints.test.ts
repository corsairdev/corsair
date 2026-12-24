import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import type { OperationId } from './endpoints';
import { endpointMeta, endpointSchemas } from './endpoints';
import { dotdigital } from './index';

// Requests and replies taken from the vendor's reference, kept apart from the route table.
const wire: {
	id: OperationId;
	args: object;
	method: string;
	path: string;
	query: string[][];
	// Any JSON the vendor documents.
	body: unknown;
	response: unknown;
	status: number;
	risk: string;
	contentType?: string;
	accept?: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
const options = {
	key: 'fixture',
	username: 'apiuser-1a2b3c@apiconnector.com',
	region: 'https://r2-api.dotdigital.com/',
};
const plugin = dotdigital({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The table covers every operation, so calls are looked up by name.
const api = app.dotdigital.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
function call(id: string, args: unknown) {
	const [group = '', verb = ''] = id.split('.');
	return api[group]![verb]!(args);
}
// Any JSON the vendor documents. A file goes out as its bytes, and no reply as an empty body.
const vendorReply = (data: unknown, status = 200) => {
	const file = (data ?? {}) as {
		byteLength?: number;
		contentType?: string;
		contentBase64?: string;
		text?: string;
	};
	if (file.byteLength)
		return new Response(
			Buffer.from(
				file.contentBase64 ?? file.text ?? '',
				file.contentBase64 ? 'base64' : 'utf8',
			),
			{ status, headers: { 'Content-Type': file.contentType ?? '' } },
		);
	return data === null
		? new Response(null, { status })
		: Response.json(data, { status });
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const row = (id: OperationId) => wire.find((c) => c.id === id)!;
const read = row('account.get');
const change = wire.find((c) => c.risk === 'destructive')!;

describe('requests and replies', () => {
	it.each(wire)('$id sends $method $path', async (c) => {
		mock.mockResolvedValueOnce(vendorReply(c.response, c.status));
		expect(await call(c.id, c.args)).toEqual(c.response);
		expect(mock).toHaveBeenCalledTimes(1);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://r2-api.dotdigital.com' + c.path,
		);
		expect([...url.searchParams].sort()).toEqual([...c.query].sort());
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		for (const [name, value] of Object.entries({
			Authorization:
				'Basic YXBpdXNlci0xYTJiM2NAYXBpY29ubmVjdG9yLmNvbTpmaXh0dXJl',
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
					errorCode: 'accounts:rateLimited',
					description: 'alex@example.org',
					details: [
						{ item: 'alex@example.org', description: 'alex@example.org' },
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
		expect(String(failure)).toContain('accounts:rateLimited');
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
		).rejects.toThrow('Invalid Dotdigital account.get input at request');
		expect(mock).not.toHaveBeenCalled();
	});
});

describe('Dotdigital behaviour', () => {
	const body = () => JSON.parse(String(mock.mock.calls[0]?.[1]?.body));
	const refuses = (id: OperationId, input: object) =>
		expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);

	it('takes a region or a pasted endpoint, and nothing that could name another host', async () => {
		const build = async (region: string) =>
			plugin.keyBuilder!(
				{
					tenantId: 'default',
					authType: 'api_key',
					hasExplicitAccount: true,
					keys: {
						get_api_key: async () => 'pass word:é',
						get_username: async () => 'apiuser-1@apiconnector.com ',
						get_region: async () => region,
					},
				} as never,
				'endpoint',
			);
		for (const [region, saved] of [
			['r1', 'r1'],
			['R3', 'r3'],
			['https://r2-api.dotdigital.com/v2', 'r2'],
			['r1-app.dotdigital.com', 'r1'],
			['https://r1-api.dotmailer.com', 'r1'],
		] as const)
			expect(JSON.parse(await build(region))).toEqual({
				username: 'apiuser-1@apiconnector.com',
				password: 'pass word:é',
				region: saved,
			});
		for (const region of [
			'',
			'europe',
			'https://example.org/r1',
			'https://r1-api.dotdigital.com.example.org',
			'r1-api.dotdigital.com@example.org',
		])
			await expect(build(region)).rejects.toThrow();
	});

	it('keeps consent, preferences and channel status out of the plain contact calls', () => {
		const identifiers = { email: 'alex@example.org' };
		const path = { identifier: 'email', value: 'alex@example.org' };
		for (const extra of [
			{ channelProperties: { email: { status: 'subscribed' } } },
			{ preferences: [{ id: 1, isOptedIn: true }] },
		]) {
			refuses('contacts.create', { identifiers, ...extra });
			refuses('contacts.update', { ...path, identifiers });
			refuses('contacts.update', { ...path, ...extra });
			expect(
				endpointSchemas['contacts.updateSubscriptions'].input.safeParse({
					...path,
					...extra,
				}).success,
			).toBe(true);
		}
		refuses('profiles.update', { id: 'a', profile: {}, deletes: ['name'] });
		refuses('chats.close', { chatId: '1', bypassMessage: false });
	});

	it('never sends a campaign or enrolment without saying who gets it', () => {
		refuses('campaigns.send', { campaignID: 1 });
		refuses('campaigns.send', { campaignID: 1, addressBookIDs: [] });
		refuses('campaigns.sendTimeOptimised', { campaignID: 1 });
		refuses('programs.enrol', { programId: 1 });
		refuses('programs.enrol', {
			programId: 1,
			contacts: [1],
			addressBooks: [2],
		});
		refuses('lists.removeContacts', { listId: 1, contactIds: [] });
		refuses('contacts.deleteMany', { contacts: [] });
	});

	it('writes filters and lists the way each API reads them', async () => {
		mock.mockResolvedValueOnce(vendorReply(row('contacts.list').response));
		await app.dotdigital.api.contacts.list({
			dataFields: ['FIRSTNAME', 'LASTNAME'],
			include: ['lists', 'preferences'],
			modifiedSince: '2026-01-31T00:00:00Z',
			listId: 5,
		});
		let url = new URL(String(mock.mock.calls[0]?.[0]));
		expect(Object.fromEntries(url.searchParams)).toEqual({
			'data-fields': 'FIRSTNAME|LASTNAME',
			include: 'lists|preferences',
			'~modified': 'gte::2026-01-31T00:00:00Z',
			'~listId': '5',
		});
		mock.mockReset().mockResolvedValueOnce(vendorReply([]));
		await app.dotdigital.api.campaigns.list({
			type: 'Standard',
			tags: ['a', 'b'],
			sentSince: '2026-01-31',
		});
		url = new URL(String(mock.mock.calls[0]?.[0]));
		expect([...url.searchParams]).toEqual([
			['~type', 'Standard'],
			['~tags', 'a'],
			['~tags', 'b'],
			['~sentDate', '2026-01-31'],
		]);
	});

	it('sends attachments and uploads as base64, and a number list as a form', async () => {
		const data = Buffer.from('a,b\n').toString('base64');
		const file = { base64: data, filename: 'a.csv', contentType: 'text/csv' };
		mock.mockResolvedValueOnce(vendorReply(null, 200));
		await app.dotdigital.api.transactionalEmail.send({
			toAddresses: ['alex@example.org'],
			subject: 'Report',
			plainTextContent: 'Attached.',
			attachments: [file],
		});
		expect(body().attachments).toEqual([
			{ fileName: 'a.csv', mimeType: 'text/csv', content: data },
		]);
		mock.mockReset().mockResolvedValueOnce(vendorReply(7));
		await call('phoneValidation.start', {
			...row('phoneValidation.start').args,
			file,
		});
		const form = mock.mock.calls[0]?.[1]?.body as FormData;
		expect(form.get('isHeader')).toBe('true');
		expect(await (form.get('csv') as File).text()).toBe('a,b\n');
	});

	it('leaves out webhook secrets and storage logins', async () => {
		mock.mockResolvedValueOnce(
			vendorReply([{ id: 'w', name: 'CRM', secret: 'private' }]),
		);
		expect(await app.dotdigital.api.webhooks.list({})).toEqual([
			{ id: 'w', name: 'CRM' },
		]);
		mock.mockResolvedValueOnce(
			vendorReply({
				id: 'f',
				target: {
					platform: 'sftp',
					authentication: { password: 'private' },
					configuration: { folderPath: 'a' },
				},
			}),
		);
		expect(await app.dotdigital.api.dataFirehose.get({ id: 'f' })).toEqual({
			id: 'f',
			target: { platform: 'sftp', configuration: { folderPath: 'a' } },
		});
	});

	it('returns message text and email HTML unchanged', async () => {
		const sent = { ...(row('campaigns.get').response as object) };
		const htmlContent =
			'<p onclick="x()">secret: token=abc & "é"</p>\r\n<!-- x -->';
		mock.mockResolvedValueOnce(vendorReply({ ...sent, htmlContent }));
		expect(await call('campaigns.get', { id: 1 })).toMatchObject({
			htmlContent,
		});
	});

	it('takes chats as IDs alone, and confirms events only when asked', async () => {
		mock.mockResolvedValueOnce(vendorReply(['c1', 'c2']));
		expect(await app.dotdigital.api.chats.list({ idsOnly: true })).toEqual([
			'c1',
			'c2',
		]);
		refuses('events.export', { subscriptionId: 1, checkPoint: 'a' });
		refuses('events.exportNext', { subscriptionId: 1 });
	});

	it('refuses a reply without its list or record', async () => {
		mock.mockResolvedValueOnce(vendorReply({}));
		await expect(app.dotdigital.api.contacts.list({})).rejects.toThrow();
		mock.mockResolvedValueOnce(vendorReply({}));
		await expect(app.dotdigital.api.lists.list({})).rejects.toThrow();
	});

	it('names the vendor code and wrong inputs, and waits until the limit resets', async () => {
		mock.mockResolvedValueOnce(
			Response.json(
				{
					errorCode: 'contacts:invalidContacts',
					details: [{ item: 'dataFields' }, { item: 'alex' }],
				},
				{ status: 400 },
			),
		);
		const failure = String(
			await call('contacts.create', {
				identifiers: { email: 'alex@example.org' },
				dataFields: { FIRSTNAME: 'Alex' },
			}).catch((e: Error) => e),
		);
		expect(failure).toContain('contacts:invalidContacts, check dataFields)');
		mock.mockResolvedValueOnce(
			Response.json(
				{ message: 'alex@example.org Error: ERROR_CONTACT_NOT_FOUND' },
				{ status: 404 },
			),
		);
		const old = String(
			await call('lists.delete', { id: 1 }).catch((e: Error) => e),
		);
		expect(old).toContain('ERROR_CONTACT_NOT_FOUND');
		expect(old).not.toContain('alex');
		mock.mockResolvedValueOnce(
			new Response('', {
				status: 429,
				headers: { 'X-RateLimit-Reset': String(Date.now() / 1000 + 90) },
			}),
		);
		const limited = await call('lists.list', {}).catch((e: Error) => e);
		expect((limited as { retryAfter?: number }).retryAfter).toBeGreaterThan(
			80_000,
		);
	});
});
