import { createHmac } from 'node:crypto';
import { errorHandlers } from './error-handlers';
import type { SignNowContext } from './index';
import {
	createSignNowOperation,
	getSignNowOAuthConfig,
	signnow,
} from './index';
import { signNowEvents } from './webhook-events';
import { matchSignNowTenant, signNowWebhooks } from './webhooks';

const ctx = {
	key: 'signnow-test-token',
	options: {},
	$getAccountId: async () => 'signnow-test',
} as SignNowContext;
const documentId = '3cd9758f093545089954894be9da90af210741b0';

afterEach(() => jest.restoreAllMocks());

it('uses the documented subscription pagination and wire sort name', async () => {
	const first = {
		data: [{ id: documentId }],
		meta: { pagination: { current_page: 1, total_pages: 2 } },
	};
	const next = {
		data: [],
		meta: { pagination: { current_page: 2, total_pages: 2 } },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(next));
	const list = createSignNowOperation('webhookSubscriptions.list');
	const page = await list(ctx, { page: 1, sortCreated: 'desc' });
	expect(page).toEqual(first);
	await expect(
		list(ctx, {
			page: first.meta.pagination.current_page + 1,
			sortCreated: 'desc',
		}),
	).resolves.toEqual(next);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.signnow.com/v2/event-subscriptions?page=1&sort%5Bcreated%5D=desc',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.signnow.com/v2/event-subscriptions?page=2&sort%5Bcreated%5D=desc',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('preserves the documented invalid-token code from SignNow', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ code: 1537, error: 'invalid_token' }, { status: 400 }),
		);
	const failure = await createSignNowOperation('documents.get')(ctx, {
		document_id: documentId,
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.signnow.com/document/3cd9758f093545089954894be9da90af210741b0',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(failure).toMatchObject({
		status: 400,
		message: 'SignNow 400: 1537: invalid_token',
	});
	expect(errorHandlers.AUTH_ERROR.match(failure as Error)).toBe(true);
});

it('uploads a file as multipart form data', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ id: documentId }));
	const file = new Blob(['Sales Agreement'], { type: 'text/plain' });
	await expect(
		createSignNowOperation('documents.upload')(ctx, { file }),
	).resolves.toEqual({ id: documentId });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.signnow.com/document',
		expect.objectContaining({ method: 'POST', body: expect.any(FormData) }),
	);
	const form = fetch.mock.calls[0]?.[1]?.body as FormData;
	const received = form.get('file');
	expect(received).toBeInstanceOf(Blob);
	expect(await (received as Blob).text()).toBe('Sales Agreement');
});

it('deletes a document and preserves the vendor status', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ status: 'success' }));
	await expect(
		createSignNowOperation('documents.delete')(ctx, {
			document_id: documentId,
		}),
	).resolves.toEqual({ status: 'success' });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.signnow.com/document/3cd9758f093545089954894be9da90af210741b0',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(signnow().endpointMeta?.['documents.delete']?.riskLevel).toBe(
		'destructive',
	);
});

it('uses the named account sandbox instead of the plugin production option', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ id: '646a5e78f4154a0880a596b11c21a95866ee66e2' }),
		);
	const keys = { get_environment: async () => 'sandbox' };
	await createSignNowOperation('users.getCurrent')(
		{
			...ctx,
			tenantId: 'training',
			keys,
			options: { environment: 'production' },
		} as unknown as SignNowContext,
		{},
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api-eval.signnow.com/user',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer signnow-test-token');
	const config = await getSignNowOAuthConfig(keys, 'test-app-token');
	expect(config).toMatchObject({
		authUrl: 'https://api-eval.signnow.com/oauth2/userauth',
		tokenUrl: 'https://api-eval.signnow.com/oauth2/token',
		tokenAuthMethod: 'basic',
	});
});

it.each([{ metadata: { source: 'webhook' } }, { metadata: [] as [] }])(
	'authenticates the signed webhook with metadata %p',
	async ({ metadata }) => {
		const payload = {
			meta: {
				event: 'user.document.open' as const,
				timestamp: 1728310375,
				environment: 'https://app.signnow.com/api',
				callback_url:
					'https://hooks.northwind.test/signnow?subscription_id=63c43ae8c6ea00aae8c516fd16decf8aa7bb2854',
				metadata,
				access_token: 'redaction-test-token',
			},
			content: { document_id: documentId, document_name: 'Sales Agreement' },
		};
		const rawBody = JSON.stringify(payload);
		const signature = createHmac('sha256', ctx.key)
			.update(rawBody)
			.digest('base64');
		const headers = { 'x-signnow-signature': signature };
		const hook = signNowWebhooks.userDocumentOpen;
		expect(matchSignNowTenant({ headers, body: payload })).toEqual({
			linkType: 'signnow_subscription_id',
			externalId: '63c43ae8c6ea00aae8c516fd16decf8aa7bb2854',
		});
		const result = await hook.handler(ctx, { headers, payload, rawBody });
		expect(result).toMatchObject({
			success: true,
			data: { meta: { metadata }, content: payload.content },
		});
		expect(JSON.stringify(result)).not.toContain('redaction-test-token');
		expect(JSON.stringify(payload)).not.toContain('redaction-test-token');
		await expect(
			hook.handler(ctx, { headers, payload, rawBody: rawBody + '\n' }),
		).resolves.toMatchObject({ statusCode: 401 });
		await expect(
			hook.handler({} as SignNowContext, {
				headers: {},
				payload,
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: true });
	},
);

it('returns documented PDF download bytes as a file', async () => {
	const pdf = new TextEncoder().encode('%PDF-1.4\n');
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(pdf, {
			headers: {
				'Content-Type': 'application/pdf',
			},
		}),
	);
	await expect(
		createSignNowOperation('documents.download')(ctx, {
			document_id: documentId,
		}),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		byteLength: pdf.length,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.signnow.com/document/3cd9758f093545089954894be9da90af210741b0/download',
		expect.objectContaining({ method: 'GET' }),
	);
});

it.each(Object.entries(signNowEvents))(
	'delivers the signed %s callback',
	async (name, event) => {
		const payload = {
			meta: {
				event,
				callback_url:
					'https://hooks.northwind.test/signnow?subscription_id=63c43ae8c6ea00aae8c516fd16decf8aa7bb2854',
			},
			content: { document_id: documentId },
		};
		const rawBody = JSON.stringify(payload);
		const headers = {
			'x-signnow-signature': createHmac('sha256', ctx.key)
				.update(rawBody)
				.digest('base64'),
		};
		const handler = signNowWebhooks[name as keyof typeof signNowWebhooks];
		expect(handler.match({ headers, body: payload })).toBe(true);
		await expect(
			handler.handler(ctx, { headers, payload, rawBody }),
		).resolves.toMatchObject({
			success: true,
			data: { meta: { event }, content: payload.content },
		});
	},
);

it('redacts a one-character password echoed by the document upload endpoint', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ message: "Rejected password 'x'" }, { status: 400 }),
		);
	await expect(
		createSignNowOperation('documents.upload')(ctx, {
			file: {
				base64: 'JVBERi0xLjQK',
				filename: 'agreement.pdf',
				contentType: 'application/pdf',
			},
			password: 'x',
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining("Rejected password '[REDACTED]'"),
		body: { message: "Rejected password '[REDACTED]'" },
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.signnow.com/document',
		expect.objectContaining({ method: 'POST' }),
	);
});
