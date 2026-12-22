import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { CrispContext } from './index';
import { createCrispOperation, crisp } from './index';

const ctx = {
	key: 'fixture-id:fixture-key',
	options: {},
	$getAccountId: async () => 'fixture-account',
} as CrispContext;
const website = '8c842203-7ed8-4e29-a608-7cf78a7d2fcc';
const session = 'session_aaea8e1d-d6e3-4238-9252-d8c2e5579f5c';

afterEach(() => jest.restoreAllMocks());

it('fetches page 2 after the documented partial list response', async () => {
	const first = {
		error: false,
		reason: 'listed',
		data: [
			{
				session_id: 'session_aaea8e1d-d6e3-4238-9252-d8c2e5579f5c',
				website_id: '8c842203-7ed8-4e29-a608-7cf78a7d2fcc',
				state: 'unresolved',
			},
		],
	};
	const last = { error: false, reason: 'listed', data: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first, { status: 206 }))
		.mockResolvedValueOnce(Response.json(last));
	const list = createCrispOperation('conversations.list');
	await expect(
		list(ctx, { website_id: website, page_number: 1, per_page: 20 }),
	).resolves.toEqual(first);
	await expect(
		list(ctx, { website_id: website, page_number: 2, per_page: 20 }),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.crisp.chat/v1/website/8c842203-7ed8-4e29-a608-7cf78a7d2fcc/conversations/1?per_page=20',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.crisp.chat/v1/website/8c842203-7ed8-4e29-a608-7cf78a7d2fcc/conversations/2?per_page=20',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('maps the documented subscription error and preserves the provider reason', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error: true,
				reason: 'not_subscribed',
				data: {},
			},
			{ status: 404 },
		),
	);
	const error = await createCrispOperation('website.get')(ctx, {
		website_id: website,
	}).catch((value: unknown) => value);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.crisp.chat/v1/website/8c842203-7ed8-4e29-a608-7cf78a7d2fcc',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: expect.stringContaining('not_subscribed'),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
});

it('sends the documented text message payload with the exact fields', async () => {
	const response = {
		error: false,
		reason: 'dispatched',
		data: { fingerprint: 150912675256156 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response, { status: 202 }));
	await expect(
		createCrispOperation('conversations.messages.send')(ctx, {
			website_id: website,
			session_id: session,
			type: 'text',
			from: 'operator',
			origin: 'chat',
			content: 'Hey there! Need help?',
		}),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.crisp.chat/v1/website/8c842203-7ed8-4e29-a608-7cf78a7d2fcc/conversation/session_aaea8e1d-d6e3-4238-9252-d8c2e5579f5c/message',
		expect.objectContaining({
			method: 'POST',
			body: '{"type":"text","from":"operator","origin":"chat","content":"Hey there! Need help?"}',
		}),
	);
});

it('deletes a conversation and returns the documented acknowledgement', async () => {
	const response = { error: false, reason: 'deleted', data: {} };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	await expect(
		createCrispOperation('conversations.delete')(ctx, {
			website_id: website,
			session_id: session,
		}),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.crisp.chat/v1/website/8c842203-7ed8-4e29-a608-7cf78a7d2fcc/conversation/session_aaea8e1d-d6e3-4238-9252-d8c2e5579f5c',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('uses Basic authentication and distinguishes the website and plugin tiers', async () => {
	const response = {
		error: false,
		reason: 'resolved',
		data: {
			website_id: '8c842203-7ed8-4e29-a608-7cf78a7d2fcc',
			name: 'Crisp',
			domain: 'crisp.chat',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(response));
	const get = createCrispOperation('website.get');
	await expect(get(ctx, { website_id: website })).resolves.toEqual(response);
	await expect(
		get({ ...ctx, options: { tier: 'plugin' } }, { website_id: website }),
	).resolves.toEqual(response);
	for (const [url, params] of fetch.mock.calls) {
		expect(url).toBe(
			'https://api.crisp.chat/v1/website/8c842203-7ed8-4e29-a608-7cf78a7d2fcc',
		);
		expect(params?.method).toBe('GET');
		expect(new Headers(params?.headers).get('authorization')).toBe(
			'Basic Zml4dHVyZS1pZDpmaXh0dXJlLWtleQ==',
		);
	}
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-crisp-tier'),
	).toBe('website');
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('x-crisp-tier'),
	).toBe('plugin');
});

it('does not expose unsolicited provider emails or coordinates through an error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error: true,
				reason: 'not_subscribed',
				message: 'Contact private@example.test uses 12.34, 56.78',
				data: { contact: { email: 'private@example.test', latitude: 12.34 } },
			},
			{ status: 404 },
		),
	);
	const error = await createCrispOperation('website.get')(ctx, {
		website_id: website,
	}).catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 404,
		message: 'Crisp 404: not_subscribed',
		body: { error: true, reason: 'not_subscribed' },
	});
	expect(JSON.stringify(error)).not.toContain('private@example.test');
});

it('requires destructive-operation approval to roll the verification key', () => {
	expect(crisp().endpointMeta?.['verify.key.create']?.riskLevel).toBe(
		'destructive',
	);
});

it('uses the named tenant tier when the default tier is different', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			error: false,
			reason: 'resolved',
			data: { website_id: website },
		}),
	);
	await createCrispOperation('website.get')(
		{
			...ctx,
			tenantId: 'support',
			options: { tier: 'website' },
			keys: { get_tier: async () => 'plugin' },
		} as unknown as CrispContext,
		{ website_id: website },
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-crisp-tier'),
	).toBe('plugin');
});
