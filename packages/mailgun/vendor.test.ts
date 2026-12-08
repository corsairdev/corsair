import { createHmac } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { createMailgunOperation } from './endpoints';
import type { MailgunContext } from './index';
import { mailgunWebhooks, matchMailgunTenant } from './webhooks';

const context = {
	$getAccountId: async () => 'test-account',
	key: 'mock-mailgun-key',
	options: { region: 'us' },
} as MailgunContext;
const mockFetch = jest.spyOn(globalThis, 'fetch');
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
const domain = 'mg.northwind.test';
afterEach(() => mockFetch.mockReset());
afterAll(() => mockFetch.mockRestore());

it('uses the documented skip and limit query on consecutive domain pages', async () => {
	const first = {
		total_count: 1,
		items: [
			{
				id: '1',
				name: domain,
				state: 'unverified',
				type: 'custom',
				web_prefix: 'email',
			},
		],
	};
	const next = { total_count: 1, items: [] };
	mockFetch
		.mockResolvedValueOnce(json(first))
		.mockResolvedValueOnce(json(next));
	const list = createMailgunOperation('domains.list');
	expect(await list(context, { limit: 1, skip: 0 })).toEqual(first);
	expect(await list(context, { limit: 1, skip: 1 })).toEqual(next);
	expect(mockFetch).toHaveBeenNthCalledWith(
		1,
		'https://api.mailgun.net/v4/domains?limit=1&skip=0',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(mockFetch).toHaveBeenNthCalledWith(
		2,
		'https://api.mailgun.net/v4/domains?limit=1&skip=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('uses Basic auth on the region stored with a named tenant', async () => {
	mockFetch.mockResolvedValueOnce(json({ total_count: 0, items: [] }));
	const tenantContext = {
		...context,
		tenantId: 'europe',
		keys: { get_region: async () => 'eu' } as MailgunContext['keys'],
	};
	await createMailgunOperation('domains.list')(tenantContext, {});
	expect(mockFetch).toHaveBeenCalledWith(
		'https://api.eu.mailgun.net/v4/domains',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(mockFetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Basic ' + Buffer.from('api:mock-mailgun-key').toString('base64'));
});

it('keeps a Mailgun error message and status', async () => {
	mockFetch.mockResolvedValueOnce(json({ message: 'Domain not found' }, 404));
	const error = await createMailgunOperation('domains.get')(context, {
		name: domain,
	}).catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'Mailgun 404: Domain not found',
	});
});

it('sends the documented multipart message fields', async () => {
	const output = { id: 'message-id', message: 'Queued. Thank you.' };
	mockFetch.mockResolvedValueOnce(json(output));
	expect(
		await createMailgunOperation('messages.send')(context, {
			domain_name: domain,
			from: 'Northwind Support <support@mg.northwind.test>',
			to: ['ada@northwind.test', 'ops@northwind.test'],
			subject: 'Order 78214',
			text: 'Your order has shipped.',
		}),
	).toEqual(output);
	expect(mockFetch).toHaveBeenCalledWith(
		'https://api.mailgun.net/v3/mg.northwind.test/messages',
		expect.objectContaining({ method: 'POST' }),
	);
	const body = mockFetch.mock.calls[0]?.[1]?.body;
	expect(body).toBeInstanceOf(FormData);
	expect(Array.from((body as FormData).entries())).toEqual([
		['from', 'Northwind Support <support@mg.northwind.test>'],
		['to', 'ada@northwind.test'],
		['to', 'ops@northwind.test'],
		['subject', 'Order 78214'],
		['text', 'Your order has shipped.'],
	]);
});

it('deletes a domain using the documented v3 route and acknowledgement', async () => {
	const output = { message: 'Domain will be deleted in the background' };
	mockFetch.mockResolvedValueOnce(json(output));
	expect(
		await createMailgunOperation('domains.delete')(context, { name: domain }),
	).toEqual(output);
	expect(mockFetch).toHaveBeenCalledWith(
		'https://api.mailgun.net/v3/domains/mg.northwind.test',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('routes and verifies a signed payload and accepts the same Hub-verified event without a local key', async () => {
	const timestamp = '1770920772';
	const token = 'e0b5477167110d68991efc6b9f89f0a11066af27834600e123';
	const key = 'local-signing-fixture';
	const signature = createHmac('sha256', key)
		.update(timestamp + token)
		.digest('hex');
	const payload = {
		signature: { timestamp, token, signature },
		'event-data': {
			event: 'delivered',
			id: '7D4dz_q2Q3WOkz4T',
			recipient: 'ada@northwind.test',
		},
	};
	const id = '0fr783930fhhriu673gda3hzr1gq5RlpC';
	expect(
		matchMailgunTenant({
			headers: {},
			body: payload,
			query: { mailgunAccount: id },
		}),
	).toEqual({
		linkType: 'mailgun_callback_id',
		externalId: id,
	});
	const { handler } = mailgunWebhooks.events.delivery;
	await expect(
		handler({ ...context, key }, { headers: {}, payload }),
	).resolves.toEqual({ success: true, statusCode: 200, data: payload });
	await expect(
		handler(
			{ ...context, key: 'wrong-signing-fixture' },
			{ headers: {}, payload },
		),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(
			{ ...context, key: '' },
			{ headers: {}, payload, hubVerified: true },
		),
	).resolves.toEqual({ success: true, statusCode: 200, data: payload });
});
