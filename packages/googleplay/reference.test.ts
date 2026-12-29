import { execute } from './endpoints/execute';
import { googleplay } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('passes the review continuation as token', async () => {
	const first = {
		reviews: [{ reviewId: 'review-1' }],
		tokenPagination: { nextPageToken: 'page-two' },
	};
	const second = { reviews: [{ reviewId: 'review-2' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const output = await execute('reviews.list', ctx, {
		packageName: 'com.demo.app',
		maxResults: 1,
	});
	expect(output).toEqual(first);
	expect(
		await execute('reviews.list', ctx, {
			packageName: 'com.demo.app',
			maxResults: 1,
			token: output?.tokenPagination?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/reviews?maxResults=1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/reviews?maxResults=1&token=page-two',
	);
});

it('keeps the Play API permission denial reason', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 403,
					message: 'Permission to view reviews is required.',
					errors: [{ domain: 'androidpublisher', reason: 'permissionDenied' }],
				},
			},
			{ status: 403 },
		),
	);
	await expect(
		execute('reviews.list', ctx, { packageName: 'com.demo.app' }),
	).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
		body: undefined,
		request: { method: 'GET', url: '/' },
		message:
			'Google API request failed with HTTP 403: permissionDenied: Permission to view reviews is required.',
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/reviews',
	);
});

it('creates an app edit with an empty AppEdit request', async () => {
	const edit = { id: 'edit-1', expiryTimeSeconds: '1122334455' };
	const http = mockHttp().mockResolvedValueOnce(Response.json(edit));
	expect(
		await execute('edits.create', ctx, { packageName: 'com.demo.app' }),
	).toEqual(edit);
	expectRequest(
		http,
		0,
		'POST',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/edits',
		{},
	);
});

it('deletes an edit without sending a request body', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		new Response(null, { status: 204 }),
	);
	expect(
		await execute('edits.delete', ctx, {
			packageName: 'com.demo.app',
			editId: 'edit-1',
		}),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/edits/edit-1',
	);
});

it('uses the Android Publisher scope and a refreshed OAuth bearer token', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ reviews: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute(
			'reviews.list',
			{ ...ctx, _refreshAuth: refresh },
			{ packageName: 'com.demo.app' },
		),
	).toEqual({ reviews: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/reviews',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.demo.app/reviews',
		undefined,
		'renewed-token',
	);
	expect(googleplay().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/androidpublisher',
	]);
});

it('returns empty success for subscription revocation and rejects ambiguous refund modes', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		new Response(null, { status: 204 }),
	);
	const args = { packageName: 'com.example.app', token: 'purchase-fixture' };
	await expect(
		execute('purchases.subscriptionPurchases.revoke', ctx, {
			...args,
			body: { revocationContext: { fullRefund: {}, proratedRefund: {} } },
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		execute('purchases.subscriptionPurchases.revoke', ctx, {
			...args,
			body: { revocationContext: { fullRefund: {} } },
		}),
	).resolves.toEqual({});
	expectRequest(
		http,
		0,
		'POST',
		'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.example.app/purchases/subscriptionsv2/tokens/purchase-fixture:revoke',
		{
			revocationContext: { fullRefund: {} },
		},
	);
});

it('rejects malformed base64 and sends a Blob when a MIME parameter includes /json', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ versionCode: 1 }),
	);
	const args = { packageName: 'com.example.app', editId: 'edit-1' };
	await expect(
		execute('edits.bundles.upload', ctx, { ...args, file: { base64: 'A' } }),
	).rejects.toThrow('not valid base64');
	await execute('edits.bundles.upload', ctx, {
		...args,
		file: {
			base64: 'dGVzdA==',
			contentType: 'application/octet-stream; name="build/json.aab"',
		},
	});
	expect(http).toHaveBeenCalledTimes(1);
	const [url, request] = http.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/com.example.app/edits/edit-1/bundles?uploadType=media',
	);
	expect(request?.method).toBe('POST');
	expect(await (request?.body as Blob).text()).toBe('test');
});
