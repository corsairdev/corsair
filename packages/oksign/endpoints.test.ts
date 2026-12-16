import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { oksign } from './index';

const key = '100693;463204-5BC1F362-85AD-34A3-9DB5-DC891D20979E;marketing';
const doc = '670816-483B7F54-8591-DDF9-FA77-9042AED3E8FD';

function calls() {
	const built = oksign({ key });
	if (!built.endpoints) throw new Error('plugin is incomplete');
	return built.endpoints;
}

function ctx() {
	return { key, options: { key } } as never;
}

function json(body: unknown): Response {
	return new Response(JSON.stringify(body), {
		status: 200,
		headers: { 'content-type': 'application/json' },
	});
}

describe('oksign endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('rejects a key that is not account;token;org', async () => {
		await expect(
			calls().credits.retrieve({
				key: 'not-a-key',
				options: {},
			} as never),
		).rejects.toThrow('OKSign key is invalid');
	});

	it('sends the authorization header and leaves bearer unset', async () => {
		global.fetch = jest.fn(async () => json({ quantity: 4 })) as never;
		await calls().credits.retrieve(ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		const headers = new Headers(init.headers);
		expect(url).toBe('https://www.oksign.be/services/rest/v1/credits/retrieve');
		expect(headers.get('x-oksign-authorization')).toBe(key);
		expect(headers.get('authorization')).toBeNull();
	});

	it('drops contact emails', async () => {
		global.fetch = jest.fn(async () =>
			json({
				status: 'OK',
				reason: [
					{
						name: 'Ada',
						email: 'ada@example.com',
						mobile: '+1',
						group: 'legal',
					},
				],
			}),
		) as never;
		await expect(calls().contacts.retrieve(ctx())).resolves.toEqual({
			contacts: [{ name: 'Ada', group: 'legal' }],
		});
	});

	it('hides a failed vendor reason', async () => {
		global.fetch = jest.fn(async () =>
			json({ status: 'FAILED', reason: 'secret vendor detail' }),
		) as never;
		await expect(
			calls().documents.exists(ctx(), { document_id: doc }),
		).resolves.toEqual({
			exists: false,
		});
	});

	const signer = 'bt_00000000-0000-0000-0000-000000000001';
	const pdf = Buffer.from('%PDF-1.4\n%\xb5\xb5\n', 'latin1');
	it.each([
		[
			'documents.exists',
			{ document_id: doc },
			{ status: 'OK', reason: { filename: 'a.pdf' } },
			'GET',
			'/document/exists',
			{ exists: true, filename: 'a.pdf' },
		],
		[
			'documents.active',
			{},
			{
				status: 'OK',
				reason: [
					{
						docid: doc,
						filename: 'a.pdf',
						status: 1,
						nbrOfSigaturesRequired: 2,
						nbrOfSigaturesValid: 1,
					},
				],
			},
			'GET',
			'/documents/active',
			{
				documents: [
					{
						id: doc,
						filename: 'a.pdf',
						status: 1,
						signatures_required: 2,
						signatures_valid: 1,
					},
				],
			},
		],
		[
			'documents.remove',
			{ document_id: doc },
			{ status: 'OK', reason: '' },
			'DELETE',
			'/document/remove',
			{ ok: true },
		],
		[
			'documents.upload',
			{ filename: 'a.pdf', pdf_base64: pdf.toString('base64') },
			{ status: 'OK', reason: doc },
			'POST',
			'/document/upload',
			{ id: doc },
		],
		[
			'documents.linked',
			{ document_id: doc },
			{ status: 'OK', reason: { source_docid: doc } },
			'GET',
			'/linkedlist/retrieve',
			{ source_id: doc },
		],
		[
			'forms.upload',
			{ document_id: doc, field_name: 'FIELD_1' },
			{ status: 'OK', reason: '' },
			'POST',
			'/formdesc/upload',
			{ ok: true },
		],
		[
			'notifications.upload',
			{
				document_id: doc,
				signer_id: signer,
				subject: 'Sign',
				body: 'Please sign.',
			},
			{ status: 'OK', reason: '' },
			'POST',
			'/notifications/upload',
			{ ok: true },
		],
		[
			'sessions.create',
			{ document_id: doc },
			{
				status: 'OK',
				reason: { token: doc, url: 'https://www.oksign.be/edit/100292/abc' },
			},
			'POST',
			'/editorexpress/create',
			{ token: doc, url: 'https://www.oksign.be/edit/100292/abc' },
		],
		[
			'briefcases.retrieve',
			{ document_id: doc },
			{ status: 'OK', reason: { packagename: 'Pack', list: [doc] } },
			'GET',
			'/briefcase/retrieve',
			{ name: 'Pack', document_ids: [doc] },
		],
		[
			'briefcases.remove',
			{ document_id: doc },
			{ status: 'OK', reason: '' },
			'DELETE',
			'/briefcase/remove',
			{ ok: true },
		],
		[
			'signexpress.remove',
			{ token: doc },
			{ status: 'OK', reason: '' },
			'DELETE',
			'/signexpress/remove',
			{ ok: true },
		],
		[
			'credits.retrieve',
			{},
			{
				quantity: 25,
				subscription: 'PRE',
				paid: true,
				validuntil: '2026-12-31',
			},
			'GET',
			'/credits/retrieve',
			{
				quantity: 25,
				subscription: 'PRE',
				paid: true,
				valid_until: '2026-12-31',
			},
		],
		[
			'contacts.retrieve',
			{},
			{
				status: 'OK',
				reason: Array.from({ length: 25 }, (_, index) => ({
					name: `Person ${index}`,
				})),
			},
			'GET',
			'/contacts/retrieve',
			undefined,
		],
		[
			'contacts.upload',
			{ name: 'Ada Lovelace', email: 'ada@example.com' },
			{ status: 'OK', reason: 1 },
			'POST',
			'/contacts/upload',
			{ count: 1 },
		],
		[
			'contacts.remove',
			{ name: 'Ada Lovelace', email: 'ada@example.com' },
			{ status: 'OK', reason: 1 },
			'POST',
			'/contacts/remove',
			{ count: 1 },
		],
		[
			'users.retrieve',
			{},
			{
				status: 'OK',
				reason: [{ name: 'Ada', role: 'ADMIN', status: 'ACTIVE' }],
			},
			'GET',
			'/users/retrieve',
			{ users: [{ name: 'Ada', role: 'ADMIN', status: 'ACTIVE' }] },
		],
		[
			'tokens.update',
			{
				callback_url: 'https://example.com/cb',
				return_url: '',
				webhook_url: '',
			},
			{ status: 'OK', reason: '' },
			'POST',
			'/orgtokeninfo/update',
			{ ok: true },
		],
	])(
		'%s runs through the bound client',
		async (id, input, response, method, path, output) => {
			const fetch = jest.fn(async () => json(response));
			global.fetch = fetch as never;
			const api = createCorsair({ plugins: [oksign({ key })] }).oksign
				.api as unknown as Record<
				string,
				Record<string, (input: unknown) => Promise<unknown>>
			>;
			const [group, name] = id.split('.') as [string, string];
			const call = api[group]?.[name];
			if (!call) throw new Error(`missing ${id}`);
			const result = await call(input);
			if (output) expect(result).toEqual(output);
			const [url, init] = fetch.mock.calls[0] as unknown as [
				string,
				RequestInit,
			];
			expect(url).toBe(`https://www.oksign.be/services/rest/v1${path}`);
			expect(init.method).toBe(method);
			expect(new Headers(init.headers).get('x-oksign-authorization')).toBe(key);
		},
	);

	it('returns every contact', async () => {
		global.fetch = jest.fn(async () =>
			json({
				status: 'OK',
				reason: Array.from({ length: 25 }, (_, index) => ({
					name: `Person ${index}`,
				})),
			}),
		) as never;
		const result = await calls().contacts.retrieve(ctx());
		expect(result.contacts).toHaveLength(25);
	});

	it('uploads the decoded pdf bytes unchanged', async () => {
		const fetch = jest.fn(async () => json({ status: 'OK', reason: doc }));
		global.fetch = fetch as never;
		await calls().documents.upload(ctx(), {
			filename: 'a.pdf',
			pdf_base64: pdf.toString('base64'),
		});
		const [, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
		const sentBytes = Buffer.from(await (init.body as Blob).arrayBuffer());
		expect(sentBytes.equals(pdf)).toBe(true);
		expect(new Headers(init.headers).get('content-type')).toBe(
			'application/pdf',
		);
	});

	it('rejects content that is not a pdf', async () => {
		await expect(
			calls().documents.upload(ctx(), {
				filename: 'a.pdf',
				pdf_base64: Buffer.from('hello world').toString('base64'),
			}),
		).rejects.toThrow('pdf is invalid');
	});

	it('rejects an object reply without status OK', async () => {
		global.fetch = jest.fn(async () => json({})) as never;
		await expect(
			calls().documents.remove(ctx(), { document_id: doc }),
		).rejects.toThrow('OKSign response is invalid');
		await expect(calls().credits.retrieve(ctx())).rejects.toThrow(
			'OKSign response is invalid',
		);
	});

	it('rejects input that fails the declared schema', async () => {
		const api = createCorsair({ plugins: [oksign({ key })] }).oksign.api;
		global.fetch = jest.fn(async () => json({ status: 'OK' })) as never;
		await expect(
			api.forms.upload({ document_id: doc, field_name: 'bad name!' }),
		).rejects.toThrow();
		expect(global.fetch).not.toHaveBeenCalled();
	});

	it('rejects a malformed response', async () => {
		global.fetch = jest.fn(
			async () =>
				new Response('not json', {
					status: 200,
					headers: { 'content-type': 'text/plain' },
				}),
		) as never;
		await expect(
			calls().documents.remove(ctx(), { document_id: doc }),
		).rejects.toThrow('OKSign response is invalid');
	});

	it('keeps retry-after on a rate limit error', async () => {
		global.fetch = jest.fn(
			async () =>
				new Response('slow down', {
					status: 429,
					headers: { 'retry-after': '7' },
				}),
		) as never;
		const error = await calls()
			.credits.retrieve(ctx())
			.then(
				() => undefined,
				(caught: unknown) => caught as ApiError,
			);
		expect(error?.status).toBe(429);
		expect(error?.retryAfter).toBeDefined();
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().credits.retrieve(ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('OKSign HTTP 401');
			expect(JSON.stringify(api.request)).not.toContain(key);
			expect(api.url).not.toContain(key);
		}
	});
});
