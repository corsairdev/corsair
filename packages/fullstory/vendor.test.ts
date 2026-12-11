import { createHmac } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { createFullstoryOperation } from './endpoints';
import type { FullstoryContext } from './index';
import { fullstoryWebhooks, matchFullstoryTenant } from './webhooks';

const ctx = {
	key: 'mock-fullstory-key',
	options: {},
	$getAccountId: async () => 'test-account',
} as FullstoryContext;
const send = jest.spyOn(globalThis, 'fetch');
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
afterEach(() => send.mockReset());
afterAll(() => send.mockRestore());

it('follows the documented next_page_token', async () => {
	const first = {
		results: [
			{
				id: '987654321',
				uid: 'xyz123',
				properties: { pricing_plan: 'paid', popup_help: true },
				schema: null,
				type_conflicts: null,
			},
		],
		total_records: '1200',
		next_page_token: 'asd543=',
	};
	const next = { results: [], total_records: '1200' };
	send.mockResolvedValueOnce(json(first)).mockResolvedValueOnce(json(next));
	const list = createFullstoryOperation('users.list');
	const response = await list(ctx, { uid: 'xyz123' });
	expect(response).toEqual(first);
	expect(
		await list(ctx, {
			uid: 'xyz123',
			page_token: response.next_page_token ?? undefined,
		}),
	).toEqual(next);
	expect(send).toHaveBeenNthCalledWith(
		1,
		'https://api.fullstory.com/v2/users?uid=xyz123',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(send).toHaveBeenNthCalledWith(
		2,
		'https://api.fullstory.com/v2/users?uid=xyz123&page_token=asd543%3D',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(send.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Basic mock-fullstory-key');
});

it('retains resource_not_found and the vendor detail for a missing user', async () => {
	send.mockResolvedValueOnce(
		json(
			{
				code: 'resource_not_found',
				message: 'Requested resource does not exist',
			},
			404,
		),
	);
	const result = await createFullstoryOperation('users.get')(ctx, {
		id: '987654321',
	}).catch((error: unknown) => error);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 404,
		message:
			'Fullstory 404: resource_not_found Requested resource does not exist',
	});
});

it('upserts a user with the documented JSON body', async () => {
	send.mockResolvedValueOnce(json({ id: '987654321' }));
	const input = {
		uid: 'xyz123',
		display_name: 'Daniel Falko',
		properties: { pricing_plan: 'paid' },
	};
	expect(
		await createFullstoryOperation('users.upsert')(ctx, input),
	).toMatchObject({ id: '987654321' });
	expect(send).toHaveBeenCalledWith(
		'https://api.fullstory.com/v2/users',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('uses the vendor DELETE user route and accepts its documented empty object', async () => {
	send.mockResolvedValueOnce(json({}));
	expect(
		await createFullstoryOperation('users.delete')(ctx, { id: '987654321' }),
	).toEqual({});
	expect(send).toHaveBeenCalledWith(
		'https://api.fullstory.com/v2/users/987654321',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('verifies the documented notification body and accepts a trusted Hub delivery without a key', async () => {
	const notification = {
		eventName: 'note.created',
		version: 1,
		data: {
			id: 'abcdefg',
			author: 'ada@northwind.test',
			text: 'This is interesting',
		},
	};
	const rawBody = JSON.stringify(notification);
	const timestamp = Math.floor(Date.now() / 1000);
	const key = 'mock-fullstory-signing-key';
	const signature = createHmac('sha256', key)
		.update(`${rawBody}:TN1:${timestamp}`)
		.digest('base64');
	const headers = {
		'Fullstory-Signature': `o:TN1,t:${timestamp},v:${signature}`,
	};
	const { handler } = fullstoryWebhooks.events.delivery;
	expect(matchFullstoryTenant({ headers, body: rawBody })).toEqual({
		linkType: 'organization_id',
		externalId: 'TN1',
	});
	await expect(
		handler({ ...ctx, key }, { headers, rawBody, payload: notification }),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		data: notification,
	});
	await expect(
		handler(
			{ ...ctx, key },
			{ headers, rawBody: rawBody + ' ', payload: notification },
		),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(
			{ ...ctx, key: '' },
			{ headers, payload: notification, hubVerified: true },
		),
	).resolves.toMatchObject({
		success: true,
		statusCode: 200,
		data: notification,
	});
});
