import { ApiError } from 'corsair/http';
import { execute } from './endpoints/execute';
import { googleforms } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('follows the Forms responses continuation', async () => {
	const first = {
		responses: [{ responseId: 'r1', formId: 'sample-form' }],
		nextPageToken: 'page-two',
	};
	const second = { responses: [{ responseId: 'r2', formId: 'sample-form' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const response = await execute('responses.list', ctx, {
		formId: 'sample-form',
		pageSize: 1,
	});
	expect(response).toEqual(first);
	expect(
		await execute('responses.list', ctx, {
			formId: 'sample-form',
			pageSize: 1,
			pageToken: response?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://forms.googleapis.com/v1/forms/sample-form/responses?pageSize=1',
	);
	const [url, init] = http.mock.calls[1] ?? [];
	expect(new URL(String(url)).origin + new URL(String(url)).pathname).toBe(
		'https://forms.googleapis.com/v1/forms/sample-form/responses',
	);
	expect(Object.fromEntries(new URL(String(url)).searchParams)).toEqual({
		pageSize: '1',
		pageToken: 'page-two',
	});
	expect(init?.method).toBe('GET');
	expect(init?.body).toBeUndefined();
});

it('keeps the Google error code without request data', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	);
	const result = execute('forms.get', ctx, { formId: 'private-form' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
		request: { url: '/' },
	});
	await expect(result).rejects.toMatchObject({
		message: expect.not.stringContaining('private'),
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://forms.googleapis.com/v1/forms/private-form',
	);
});

it('creates an unpublished form using the documented Form.info shape', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ formId: 'new-form', info: { title: 'Test Form' } }),
	);
	expect(
		await execute('forms.create', ctx, {
			unpublished: true,
			body: { info: { title: 'Test Form' } },
		}),
	).toEqual({ formId: 'new-form', info: { title: 'Test Form' } });
	expectRequest(
		http,
		0,
		'POST',
		'https://forms.googleapis.com/v1/forms?unpublished=true',
		{ info: { title: 'Test Form' } },
	);
});

it('deletes a watch with an empty request body', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({}));
	expect(
		await execute('watches.delete', ctx, {
			formId: 'sample-form',
			watchId: 'sample-watch',
		}),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://forms.googleapis.com/v1/forms/sample-form/watches/sample-watch',
	);
});

it('refreshes a rejected token once and requests Forms scopes for offline access', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ formId: 'sample-form' }));
	const refresh = jest.fn().mockResolvedValue('refreshed-fixture-token');
	expect(
		await execute(
			'forms.get',
			{ ...ctx, _refreshAuth: refresh },
			{ formId: 'sample-form' },
		),
	).toEqual({ formId: 'sample-form' });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://forms.googleapis.com/v1/forms/sample-form',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://forms.googleapis.com/v1/forms/sample-form',
		undefined,
		'refreshed-fixture-token',
	);
	expect(googleforms().oauthConfig).toMatchObject({
		tokenUrl: 'https://oauth2.googleapis.com/token',
		authParams: { access_type: 'offline' },
		scopes: [
			'https://www.googleapis.com/auth/forms.body',
			'https://www.googleapis.com/auth/forms.responses.readonly',
		],
	});
});

it('reports a schema field and preserves Retry-After on a rejected request', async () => {
	const limited = Response.json(
		{
			error: {
				status: 'RESOURCE_EXHAUSTED',
				errors: [{ reason: 'dailyLimitExceeded' }],
			},
		},
		{
			status: 429,
			headers: { 'Retry-After': '12' },
		},
	);
	const http = mockHttp().mockResolvedValueOnce(limited);
	await expect(
		execute('forms.create', ctx, { body: { info: { title: '' } } }),
	).rejects.toThrow('body.info.title');
	expect(http).not.toHaveBeenCalled();
	await expect(
		execute('forms.get', ctx, { formId: 'sample-form' }),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 12000,
		message: expect.stringContaining('dailyLimitExceeded'),
	});
});

it('accepts a description-only batch and rejects conflicting request kinds or revision IDs', async () => {
	const request = {
		updateFormInfo: {
			info: { description: 'New description' },
			updateMask: 'description',
		},
	};
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ replies: [{}] }),
	);
	await expect(
		execute('forms.batchUpdate', ctx, {
			formId: 'form-123',
			body: { requests: [request] },
		}),
	).resolves.toEqual({ replies: [{}] });
	expectRequest(
		http,
		0,
		'POST',
		'https://forms.googleapis.com/v1/forms/form-123:batchUpdate',
		{ requests: [request] },
	);
	await expect(
		execute('forms.batchUpdate', ctx, {
			formId: 'form-123',
			body: {
				requests: [request],
				writeControl: { requiredRevisionId: 'rev1', targetRevisionId: 'rev2' },
			},
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		execute('forms.batchUpdate', ctx, {
			formId: 'form-123',
			body: {
				requests: [{ ...request, deleteItem: { location: { index: 1 } } }],
			},
		}),
	).rejects.toThrow('Invalid input');
	expect(http).toHaveBeenCalledTimes(1);
});

it('rejects malformed JSON on a watch delete instead of reporting an empty success', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			new Response('{', {
				headers: { 'Content-Type': 'application/json' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const args = { formId: 'form-123', watchId: 'watch-1' };
	await expect(execute('watches.delete', ctx, args)).rejects.toThrow(
		'malformed JSON',
	);
	await expect(execute('watches.delete', ctx, args)).resolves.toEqual({});
	expectRequest(
		http,
		1,
		'DELETE',
		'https://forms.googleapis.com/v1/forms/form-123/watches/watch-1',
	);
});

it('omits the read-only image URL when writing back a fetched item', async () => {
	const item = {
		itemId: 'image-1',
		title: 'Renamed',
		imageItem: { image: { altText: 'Example' } },
	};
	const update = { item, location: { index: 0 }, updateMask: 'title' };
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ replies: [{}] }),
	);
	await execute('forms.batchUpdate', ctx, {
		formId: 'form-123',
		body: {
			requests: [
				{
					updateItem: {
						...update,
						item: {
							...item,
							imageItem: {
								image: {
									altText: 'Example',
									contentUri: 'https://example.test/image',
								},
							},
						},
					},
				},
			],
		},
	});
	expectRequest(
		http,
		0,
		'POST',
		'https://forms.googleapis.com/v1/forms/form-123:batchUpdate',
		{ requests: [{ updateItem: update }] },
	);
});
