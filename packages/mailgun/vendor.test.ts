import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook, runReadonly } from 'corsair';
import { ApiError } from 'corsair/http';
import { createMailgunOperation } from './endpoints';
import { mailgunEndpointMeta } from './endpoints/catalog';
import type { MailgunContext } from './index';
import {
	MailgunWebhookBodyTooLargeError,
	mailgun,
	parseMailgunWebhookBody,
} from './index';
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
	const timestamp = String(Math.floor(Date.now() / 1000));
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
	const old = String(Number(timestamp) - 9 * 60 * 60);
	const expired = {
		...payload,
		signature: {
			timestamp: old,
			token,
			signature: createHmac('sha256', key)
				.update(old + token)
				.digest('hex'),
		},
	};
	await expect(
		handler({ ...context, key }, { headers: {}, payload: expired }),
	).resolves.toMatchObject({ statusCode: 401 });
});

it('parses both provider form formats before webhook matching', async () => {
	const key = 'local-signing-fixture';
	const timestamp = String(Math.floor(Date.now() / 1000));
	const token = 'route-fixture';
	const entries = {
		timestamp,
		token,
		signature: createHmac('sha256', key)
			.update(timestamp + token)
			.digest('hex'),
		sender: 'ada@northwind.test',
	};
	const corsair = createCorsair({ plugins: [mailgun({ webhookSecret: key })] });
	const multipart = new FormData();
	for (const [field, value] of Object.entries(entries))
		multipart.append(field, value);
	multipart.append(
		'attachment-1',
		new File(['invoice'], 'invoice.txt', { type: 'text/plain' }),
	);
	for (const body of [new URLSearchParams(entries), multipart]) {
		body.append('tag', 'invoices');
		body.append('tag', 'receipts');
		const http = new Request('https://northwind.test/webhook', {
			method: 'POST',
			body,
		});
		const result = await processWebhook(
			corsair,
			Object.fromEntries(http.headers),
			await parseMailgunWebhookBody(http),
		);
		expect(result).toMatchObject({
			action: 'routes.forward',
			body: { tag: ['invoices', 'receipts'] },
			response: { success: true },
		});
		if (body === multipart) {
			const attachment = (result.body as Record<string, unknown>)[
				'attachment-1'
			];
			expect(attachment).toBeInstanceOf(File);
			await expect((attachment as File).text()).resolves.toBe('invoice');
		}
	}
});

it('rejects oversized webhook bodies even when Content-Length understates the size', async () => {
	const chunk = new Uint8Array(1024 * 1024);
	let remaining = 41;
	const body = new ReadableStream<Uint8Array>({
		pull(controller) {
			if (remaining-- > 0) controller.enqueue(chunk);
			else controller.close();
		},
	});
	const request = new Request('https://northwind.test/webhook', {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			'content-length': '1',
		},
		body,
		duplex: 'half',
	} as RequestInit & { duplex: 'half' });
	await expect(parseMailgunWebhookBody(request)).rejects.toBeInstanceOf(
		MailgunWebhookBodyTooLargeError,
	);
});

it('sends repeated route fields and redacts echoed form values', async () => {
	const expression = 'match_recipient("ada@northwind.test")';
	const action = ['forward("ada@northwind.test")', 'stop()'];
	mockFetch.mockResolvedValueOnce(
		json(
			{ message: `Invalid route ${expression} for ada@northwind.test` },
			400,
		),
	);
	await expect(
		createMailgunOperation('routes.create')(context, { expression, action }),
	).rejects.toMatchObject({
		status: 400,
		message: 'Mailgun 400: Invalid route [REDACTED] for [REDACTED]',
	});
	const sent = new URLSearchParams(String(mockFetch.mock.calls[0]?.[1]?.body));
	expect(sent.getAll('action')).toEqual(action);
});

it('permits analytics POSTs in readonly mode and requires approval for domain credential changes', async () => {
	expect(mailgunEndpointMeta['domains.update'].riskLevel).toBe('destructive');
	const corsair = createCorsair({
		plugins: [mailgun({ key: context.key, region: 'us' })],
	});
	mockFetch.mockResolvedValueOnce(json({}));
	await expect(
		runReadonly(() => corsair.mailgun.api.metrics.create({})),
	).resolves.toEqual({});
	await expect(
		runReadonly(() =>
			corsair.mailgun.api.domains.update({
				name: domain,
				smtp_password: 'fixture-password',
			}),
		),
	).rejects.toThrow();
	expect(mockFetch).toHaveBeenCalledTimes(1);
});

it('registers the callback field and keeps RFC 822 timestamps and TLS status strings', async () => {
	expect(mailgun().authConfig?.api_key?.account).toContain(
		'mailgun_callback_id',
	);
	const created_at = 'Tue, 09 Aug 2011 20:50:27 -0000';
	const address = 'ada@northwind.test';
	mockFetch
		.mockResolvedValueOnce(
			json({ items: [{ address, created_at }], paging: {} }),
		)
		.mockResolvedValueOnce(json({ status: 'processing', error: null }));
	await expect(
		createMailgunOperation('bounces.list')(context, {
			domain_name: domain,
			limit: 20,
			page: 'first',
			term: address,
		}),
	).resolves.toMatchObject({ items: [{ address, created_at }] });
	await expect(
		createMailgunOperation('domainTracking.status.list')(context, { domain }),
	).resolves.toMatchObject({ status: 'processing' });
});

it('sends repeated webhook events and the bulk member array as a single query value', async () => {
	mockFetch.mockResolvedValueOnce(json({})).mockResolvedValueOnce(json({}));
	await createMailgunOperation('domainWebhooks.updateMany')(context, {
		domain,
		url: 'https://northwind.test/webhooks',
		event_types: ['accepted', 'delivered'],
	});
	expect(
		new URLSearchParams(String(mockFetch.mock.calls[0]?.[1]?.body)).getAll(
			'event_types',
		),
	).toEqual(['accepted', 'delivered']);
	const members = [
		{ address: 'ada@northwind.test' },
		{ address: 'ops@northwind.test' },
	];
	await createMailgunOperation('mailingLists.membersJson.create')(context, {
		list_address: 'subscribers@northwind.test',
		members,
	});
	expect(
		new URL(String(mockFetch.mock.calls[1]?.[0])).searchParams.getAll(
			'members',
		),
	).toEqual([JSON.stringify(members)]);
});

it('uploads CSV and inline images as file parts', async () => {
	mockFetch.mockResolvedValueOnce(json({})).mockResolvedValueOnce(json({}));
	const csv = 'address\nada@northwind.test\n';
	await createMailgunOperation('bounces.import.create')(context, {
		domain_name: domain,
		file: {
			base64: Buffer.from(csv).toString('base64'),
			filename: 'bounces.csv',
			contentType: 'text/csv',
		},
	});
	const file = (mockFetch.mock.calls[0]?.[1]?.body as FormData).get('file');
	expect(file).toBeInstanceOf(File);
	await expect((file as File).text()).resolves.toBe(csv);
	const image = {
		base64: 'iVBORw0KGgo=',
		filename: 'logo.png',
		contentType: 'image/png',
	};
	await createMailgunOperation('messages.send')(context, {
		domain_name: domain,
		from: 'ops@northwind.test',
		to: ['ada@northwind.test'],
		subject: 'Invoice',
		html: '<p>Invoice</p>',
		inline: [image, { ...image, filename: 'banner.png' }],
	});
	expect(
		(mockFetch.mock.calls[1]?.[1]?.body as FormData).getAll('inline'),
	).toEqual([
		expect.objectContaining({ name: 'logo.png' }),
		expect.objectContaining({ name: 'banner.png' }),
	]);
});

it('lists domain keys without a GET body and accepts documented IP pool replies', async () => {
	mockFetch
		.mockResolvedValueOnce(json({ items: [] }))
		.mockResolvedValueOnce(
			json({ message: 'success', pool_id: '658041ae44842b99ee2eaa1b' }),
		);
	await createMailgunOperation('domainKeys.list')(context, {
		limit: 20,
		signing_domain: domain,
	});
	const [url, init] = mockFetch.mock.calls[0] ?? [];
	expect(new Request(String(url), init).url).toBe(
		`https://api.mailgun.net/v1/dkim/keys?limit=20&signing_domain=${domain}`,
	);
	await expect(
		createMailgunOperation('ipPools.add')(context, {
			name: 'transactional',
			description: 'Transactional',
		}),
	).resolves.toEqual({
		message: 'success',
		pool_id: '658041ae44842b99ee2eaa1b',
	});
});

it('requires one replacement destination and sends the documented subaccount header', async () => {
	const remove = createMailgunOperation('dynamicIpPools.dynamicPools.delete');
	await expect(remove(context, { name: domain })).rejects.toThrow(
		/exactly one/,
	);
	await expect(
		remove(context, {
			name: domain,
			replacement_ip: 'shared',
			replacement_pool_id: 'northwind',
		}),
	).rejects.toThrow(/exactly one/);
	mockFetch
		.mockResolvedValueOnce(json({ message: 'success' }))
		.mockResolvedValueOnce(json({}));
	await remove(context, { name: domain, replacement_ip: 'shared' });
	expect(
		new URL(String(mockFetch.mock.calls[0]?.[0])).searchParams.get(
			'replacement_ip',
		),
	).toBe('shared');
	await createMailgunOperation('limits.get')(context, {
		metric: 'email_preview_success_count',
		on_behalf_of: '67890',
	});
	expect(
		new Headers(mockFetch.mock.calls[1]?.[1]?.headers).get(
			'x-mailgun-on-behalf-of',
		),
	).toBe('67890');
});
