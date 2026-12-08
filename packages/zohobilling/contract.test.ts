import { zohobillingEndpointsNested as api } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { ZohoBillingContext } from './index';
import { zohobilling } from './index';

const ctx = {
	key: 'mock-token',
	$getAccountId: async () => 'mock',
	options: {},
	keys: {},
	db: {},
} as unknown as ZohoBillingContext;
afterEach(() => jest.restoreAllMocks());

// https://www.zoho.com/billing/api/v1/customers/
it('advances the page when the results fill the requested page', async () => {
	const first = {
		code: 0,
		message: 'success',
		customers: [
			{ customer_id: '903000000000099', display_name: 'Bowman Furniture' },
		],
	};
	const last = { ...first, customers: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const page = await api.customers.list(ctx, {
		organization_id: '10234695',
		page: 1,
		per_page: 1,
	});
	expect(page).toEqual(first);
	expect(page.customers).toHaveLength(1);
	await expect(
		api.customers.list(ctx, {
			organization_id: '10234695',
			page: 2,
			per_page: 1,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://www.zohoapis.com/billing/v1/customers?page=1&per_page=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://www.zohoapis.com/billing/v1/customers?page=2&per_page=1',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get(
			'x-com-zoho-subscriptions-organizationid',
		),
	).toBe('10234695');
});

it('retains the Billing application reason for a rejected request', async () => {
	const body = { code: 1002, message: 'Customer does not exist.' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 404 }));
	const error = await api.customers
		.get(ctx, { organization_id: '10234695', customer_id: '903000000000099' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 404,
		body,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
});

it('posts the customer JSON and sends the organization header separately', async () => {
	const data = {
		display_name: 'Bowman Furniture',
		company_name: 'Bowman Furniture',
		email: 'billing@example.test',
	};
	const body = {
		code: 0,
		message: 'The customer has been created',
		customer: { customer_id: '903000000000099', ...data },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 201 }));
	await expect(
		api.customers.create(ctx, { organization_id: '10234695', ...data }),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://www.zohoapis.com/billing/v1/customers');
	expect(request?.method).toBe('POST');
	expect(
		new Headers(request?.headers).get(
			'x-com-zoho-subscriptions-organizationid',
		),
	).toBe('10234695');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(request?.body))).toEqual(data);
});

it('deletes a customer with its organization ID header and no body', async () => {
	const body = { code: 0, message: 'The customer has been deleted' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	await expect(
		api.customers.delete(ctx, {
			organization_id: '10234695',
			customer_id: '903000000000099',
		}),
	).resolves.toEqual(body);
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://www.zohoapis.com/billing/v1/customers/903000000000099',
	);
	expect(request?.method).toBe('DELETE');
	expect(request?.body).toBeUndefined();
	expect(
		new Headers(request?.headers).get(
			'x-com-zoho-subscriptions-organizationid',
		),
	).toBe('10234695');
});

it('refreshes on the EU Accounts host and uses the Billing OAuth authorization header', async () => {
	const keys = {
		get_api_domain: async () => 'https://www.zohoapis.eu',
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
		message: 'success',
		organizations: [
			{ organization_id: '10234695', name: 'Zillum', currency_code: 'USD' },
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'mock-new-token',
				expires_in: 3600,
				api_domain: 'https://www.zohoapis.eu',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json(body));
	const buildKey = zohobilling().keyBuilder;
	if (!buildKey) throw new Error('Missing OAuth key builder');
	const key = await buildKey(
		{
			authType: 'oauth_2',
			keys,
			tenantId: 'test-eu',
			options: {},
		} as unknown as Parameters<typeof buildKey>[0],
		'endpoint',
	);
	await expect(
		api.organizations.list(
			{ ...ctx, key, keys: keys as unknown as ZohoBillingContext['keys'] },
			{},
		),
	).resolves.toEqual(body);
	const [refreshUrl, refreshRequest] = fetch.mock.calls[0] ?? [];
	expect(refreshUrl).toBe('https://accounts.zoho.eu/oauth/v2/token');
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
		'https://www.zohoapis.eu/billing/v1/organizations',
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken mock-new-token');
	expect(keys.set_access_token).toHaveBeenCalledWith('mock-new-token');
});

// https://www.zoho.com/billing/api/v1/invoices/#add-an-attachment-to-an-invoice
it('sends invoice attachment bytes and preserves JSON for requests without a file', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			code: 0,
			message: 'Invoice information has been updated.',
		}),
	);
	const input = {
		invoice_id: '903000000079426',
		organization_id: '10234695',
		can_send_in_mail: true,
	};
	const pdf = new File(['%PDF-1.7'], 'invoice.pdf', {
		type: 'application/pdf',
	});
	await api.invoices.addAttachmentTo(ctx, { ...input, attachment: pdf });
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://www.zohoapis.com/billing/v1/invoices/903000000079426/attachment',
		expect.objectContaining({ method: 'POST', body: expect.any(FormData) }),
	);
	const request = fetch.mock.calls[0]?.[1];
	expect(
		new Headers(request?.headers).get(
			'X-com-zoho-subscriptions-organizationid',
		),
	).toBe('10234695');
	const form = request?.body as FormData;
	expect(form.get('can_send_in_mail')).toBe('true');
	const file = form.get('attachment');
	expect(file).toBeInstanceOf(File);
	expect((file as File).name).toBe('invoice.pdf');
	expect(await (file as File).text()).toBe('%PDF-1.7');
	await api.invoices.addAttachmentTo(ctx, input);
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({
		can_send_in_mail: true,
	});
});
