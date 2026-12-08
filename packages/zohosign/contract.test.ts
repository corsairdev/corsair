import { zohosignEndpointsNested as endpoints } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoSignContext } from './index';
import { zohosign } from './index';

const ctx = {
	key: 'mock-access-token',
	$getAccountId: async () => 'mock-account',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoSignContext;

afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/sign/api/document-managment/get-document-list.html
it('follows page_context to the next document page', async () => {
	const first = {
		code: 0,
		requests: [{ request_id: '2000000492177' }],
		message: 'Document list retrieved successfully',
		page_context: {
			sort_column: 'created_time',
			has_more_rows: true,
			start_index: 1,
			total_count: 1,
			sort_order: 'DESC',
			row_count: 10,
		},
		status: 'success',
	};
	const last = {
		...first,
		requests: [],
		page_context: {
			...first.page_context,
			has_more_rows: false,
			start_index: 11,
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = {
		row_count: 10,
		start_index: 1,
		search_columns: {},
		sort_column: 'created_time',
		sort_order: 'DESC',
	} as const;
	const result = await endpoints.documents.list(ctx, {
		data: { page_context: page },
	});
	expect(result).toEqual(first);
	const { start_index, row_count, has_more_rows } = (result as typeof first)
		.page_context;
	expect(has_more_rows).toBe(true);
	await expect(
		endpoints.documents.list(ctx, {
			data: { page_context: { ...page, start_index: start_index + row_count } },
		}),
	).resolves.toEqual(last);
	for (const [index, start] of [1, 11].entries()) {
		const [location, request] = fetch.mock.calls[index] ?? [];
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe(
			'https://sign.zoho.com/api/v1/requests',
		);
		expect([...url.searchParams.keys()]).toEqual(['data']);
		expect(JSON.parse(url.searchParams.get('data') ?? '')).toEqual({
			page_context: {
				row_count: 10,
				start_index: start,
				search_columns: {},
				sort_column: 'created_time',
				sort_order: 'DESC',
			},
		});
		expect(request?.method).toBe('GET');
		expect(request?.body).toBeUndefined();
	}
});

// https://www.zoho.com/sign/api/getting-started.html
it('preserves Sign reason and matches the documented missing-document response', async () => {
	const body = { code: 1002, message: 'Document does not exist.' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 404 }));
	const error = await endpoints.documents
		.get(ctx, { request_id: '2000000492177' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 404,
		body,
		message: expect.stringContaining('Document does not exist.'),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledWith(
		'https://sign.zoho.com/api/v1/requests/2000000492177',
		expect.objectContaining({ method: 'GET' }),
	);
});

// https://www.zoho.com/sign/api/signergroups/create.html
it('writes a signer group with a JSON data form field', async () => {
	const data = {
		signing_group_name: 'SecureSign24x7 - Finance',
		recipients: [
			{
				recipient_name: 'John Zylker',
				recipient_email: 'john.zylker@securesign24x7.com',
			},
			{
				recipient_name: 'Barbara Zylker',
				recipient_email: 'barbara.zylker@securesign24x7.com',
			},
		],
	};
	const body = {
		code: 0,
		signing_groups: {
			signing_group_name: data.signing_group_name,
			signing_group_count: 2,
			signing_group_id: '5000000005025',
		},
		message: 'Signer group created',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(endpoints.signerGroups.create(ctx, { data })).resolves.toEqual(
		body,
	);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://sign.zoho.com/api/v1/signgroups');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({ data: JSON.stringify(data) });
});

// https://www.zoho.com/sign/api/document-managment/delete-document.html
it('sends the multipart recall fields on a Sign delete', async () => {
	const body = {
		code: 0,
		message: 'Document deleted successfully',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.documents.delete(ctx, {
			request_id: '2000000492177',
			recall_inprogress: true,
			reason: 'recall reason',
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://sign.zoho.com/api/v1/requests/2000000492177/delete',
	);
	expect(request?.method).toBe('PUT');
	expect(request?.body).toBeInstanceOf(FormData);
	expect(Object.fromEntries(request?.body as FormData)).toEqual({
		recall_inprogress: 'true',
		reason: 'recall reason',
	});
});

it('refreshes a Canadian account and sends the token with the Sign authorization scheme', async () => {
	const keys = {
		get_api_domain: async () => 'https://api.zohocloud.ca',
		get_integration_credentials: async () => ({
			client_id: 'mock-client',
			client_secret: 'mock-secret',
		}),
		get_access_token: async () => 'mock-expired',
		get_refresh_token: async () => 'mock-refresh',
		get_expires_at: async () => '1',
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
	};
	const body = {
		code: 0,
		folders: [
			{ folder_name: 'Quote Folder', folder_id: '2000000495005' },
			{ folder_name: 'NDA', folder_id: '2000000489161' },
		],
		message: 'Folder(s) retrieved successfully',
		status: 'success',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-new-token',
				expires_in: 3600,
				api_domain: 'https://api.zohocloud.ca',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json(body));
	const buildKey = zohosign({}).keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-ca',
			options: {},
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		endpoints.folders.list(
			{ ...ctx, key, keys: keys as unknown as ZohoSignContext['keys'] },
			{},
		),
	).resolves.toEqual(body);
	const [refreshUrl, refreshRequest] = fetch.mock.calls[0] ?? [];
	expect(refreshUrl).toBe('https://accounts.zohocloud.ca/oauth/v2/token');
	expect(refreshRequest?.method).toBe('POST');
	expect(
		Object.fromEntries(new URLSearchParams(String(refreshRequest?.body))),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'mock-client',
		client_secret: 'mock-secret',
		refresh_token: 'mock-refresh',
	});
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://sign.zohocloud.ca/api/v1/folders',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

it('retains the reason in a provider error sent with HTTP 200', async () => {
	const body = {
		code: 12008,
		message: 'This document has already been submitted.',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.documents.get(ctx, { request_id: '2000000492177' }),
	).rejects.toMatchObject({
		name: 'ApiError',
		status: 200,
		body,
		message: expect.stringContaining(body.message),
	});
});

it('parses the document details object and a fractional signing percentage', async () => {
	const body = {
		code: 0,
		status: 'success',
		requests: { request_id: '2000000492177', sign_percentage: 33.34 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body))
		.mockResolvedValueOnce(
			Response.json({
				...body,
				requests: { ...body.requests, sign_percentage: 100 },
			}),
		);
	await expect(
		endpoints.documents.get(ctx, { request_id: '2000000492177' }),
	).resolves.toEqual(body);
	await expect(
		endpoints.documents.get(ctx, { request_id: '2000000492177' }),
	).resolves.toMatchObject({ requests: { sign_percentage: 100 } });
	expect(fetch).toHaveBeenCalledWith(
		'https://sign.zoho.com/api/v1/requests/2000000492177',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('accepts the document-type update collection', async () => {
	const body = {
		code: 0,
		message: 'Document type updated successfully',
		request_types: [
			{ request_type_id: '2000000000135', request_type_name: 'NDA' },
		],
		status: 'success',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.documentTypes.update(ctx, {
			request_type_id: '2000000000135',
			data: { request_types: { request_type_name: 'NDA' } },
		}),
	).resolves.toEqual(body);
});

it('sends the iframe host as an optional query value', async () => {
	const body = {
		code: 0,
		status: 'success',
		sign_url: 'https://sign.zoho.com/mock/embed',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		endpoints.documents.createSigningLink(ctx, {
			request_id: '2000000492177',
			action_id: '2000000492180',
			host: 'https://example.test',
		}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://sign.zoho.com/api/v1/requests/2000000492177/actions/2000000492180/embedtoken?host=https%3A%2F%2Fexample.test',
		expect.objectContaining({ method: 'POST', body: undefined }),
	);
});

it('accepts grouped fields in a submit action and omits absent fields', async () => {
	const one = {
		recipient_name: 'First signer',
		recipient_email: 'first@example.test',
		action_type: 'SIGN',
		fields: {
			check_boxes: [{ field_type_name: 'Checkbox', field_name: 'Agreed' }],
		},
	};
	const two = {
		recipient_name: 'Second signer',
		recipient_email: 'second@example.test',
		action_type: 'SIGN',
	};
	const data = { requests: { actions: [one, two] } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 0, status: 'success' }));
	await expect(
		endpoints.documents.send(ctx, { request_id: '2000000492177', data }),
	).resolves.toMatchObject({ code: 0 });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://sign.zoho.com/api/v1/requests/2000000492177/submit',
	);
	expect(
		JSON.parse(new URLSearchParams(String(request?.body)).get('data') ?? ''),
	).toEqual(data);
});

it.each([true, false])(
	'sends is_quicksend=%s alongside the template data',
	async (is_quicksend) => {
		const data = {
			templates: {
				actions: [
					{
						recipient_name: 'First signer',
						recipient_email: 'first@example.test',
						action_type: 'SIGN',
					},
				],
			},
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ code: 0, status: 'success' }));
		await expect(
			endpoints.templates.send(ctx, {
				template_id: '2000000492177',
				data,
				is_quicksend,
			}),
		).resolves.toMatchObject({ code: 0 });
		const [url, request] = fetch.mock.calls[0] ?? [];
		expect(url).toBe(
			'https://sign.zoho.com/api/v1/templates/2000000492177/createdocument',
		);
		const form =
			request?.body instanceof FormData
				? request.body
				: new URLSearchParams(String(request?.body));
		expect(form.get('is_quicksend')).toBe(String(is_quicksend));
		expect(JSON.parse(String(form.get('data')))).toEqual(data);
	},
);

it('redacts an echoed document password before returning the error', async () => {
	const password = 'mock-document-password';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ code: 1002, message: `Invalid password ${password}` }),
		);
	await expect(
		endpoints.documents.download(ctx, {
			request_id: '2000000492177',
			password,
		}),
	).rejects.toMatchObject({ body: { message: 'Invalid password [REDACTED]' } });
});

it('redacts the recipient email inside a form request', async () => {
	const recipient_email = 'private-recipient@example.test';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 1002,
			message: `Recipient ${recipient_email} was rejected`,
		}),
	);
	const data = {
		signing_group_name: 'Finance',
		recipients: [{ recipient_name: 'Signer', recipient_email }],
	};
	await expect(
		endpoints.signerGroups.create(ctx, { data }),
	).rejects.toMatchObject({
		body: { message: 'Recipient [REDACTED] was rejected' },
	});
});

it('uses the UAE OAuth endpoints and Sign host', async () => {
	const plugin = zohosign({ region: 'ae' });
	expect(plugin.oauthConfig?.authUrl).toBe(
		'https://accounts.zoho.ae/oauth/v2/auth',
	);
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.ae/oauth/v2/token',
	);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 0, requests: [] }));
	await endpoints.documents.list(
		{
			...ctx,
			keys: {
				get_api_domain: async () => 'https://www.zohoapis.ae',
			} as unknown as ZohoSignContext['keys'],
		},
		{},
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://sign.zoho.ae/api/v1/requests',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('round trips template prefill values and returns the draft request ID', async () => {
	const data = {
		templates: {
			actions: [
				{
					recipient_name: 'First signer',
					recipient_email: 'first@example.test',
					action_type: 'SIGN',
				},
			],
			field_data: {
				field_text_data: { Reference: 'A-220' },
				field_boolean_data: { Agreed: true },
				field_date_data: { Start: '14 January 2027' },
			},
		},
	};
	const body = {
		code: 0,
		status: 'success',
		requests: { request_id: '2000000492177', request_status: 'draft' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	const output = await endpoints.templates.send(ctx, {
		template_id: '2000000492177',
		data,
		is_quicksend: false,
	});
	expect(output.requests?.request_id).toBe('2000000492177');
	const request = fetch.mock.calls[0]?.[1];
	const form =
		request?.body instanceof FormData
			? request.body
			: new URLSearchParams(String(request?.body));
	expect(JSON.parse(String(form.get('data')))).toEqual(data);
});

it('redacts short passwords inside a longer string without renaming error fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 1002,
			message: 'Password prefixpinSuffix is invalid.',
		}),
	);
	await expect(
		endpoints.documents.download(ctx, {
			request_id: '2000000492177',
			password: 'pin',
		}),
	).rejects.toMatchObject({
		body: { message: 'Password prefix[REDACTED]Suffix is invalid.' },
	});
});

it('rejects an iframe host without a URL authority', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch'));
	await expect(
		endpoints.documents.createSigningLink(ctx, {
			request_id: '2000000492177',
			action_id: '2000000492180',
			host: 'https:///example.test',
		}),
	).rejects.toThrow(/host/);
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps redaction markers intact when the password is one letter', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 1002,
			message: 'Document 2000000492177 rejected.',
		}),
	);
	await expect(
		endpoints.documents.download(ctx, {
			request_id: '2000000492177',
			password: 'T',
		}),
	).rejects.toMatchObject({
		body: { message: 'Document [REDACTED] rejected.' },
	});
});

it('masks a password used as a provider error-map key', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 1002,
			message: 'Document rejected.',
			details: { errorMessage: 'invalid', unrelated: 'retained' },
		}),
	);
	const result = await endpoints.documents
		.download(ctx, {
			request_id: '2000000492177',
			password: 'errorMessage',
		})
		.catch((error: unknown) => error);
	expect(JSON.stringify(result)).not.toContain('errorMessage');
	expect(result).toMatchObject({
		body: { details: { unrelated: 'retained' } },
	});
});

it('does not discard account lookups whose tenant name mentions a missing DEK', async () => {
	const { resolveZohoSignRegion } = await import('./auth');
	await expect(
		resolveZohoSignRegion({
			options: { region: 'eu' },
			keys: {
				get_api_domain: async () => {
					throw new Error('Account not found for tenant "no dek found"');
				},
			},
		}),
	).rejects.toThrow('Account not found');
});
