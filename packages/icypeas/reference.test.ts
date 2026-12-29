import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { IcypeasContext } from './index';
import { icypeas } from './index';
import { icypeasWebhookSchemas } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const plugin = icypeas({ key: 'fixture-icypeas-key' });
const api = createCorsair({ plugins: [plugin] }).icypeas.api;
const base = 'https://app.icypeas.com/api';
afterEach(() => jest.restoreAllMocks());

function wire(path: string, body: unknown, response: Response) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			expect(String(input)).toBe(base + path);
			expect(init?.method).toBe('POST');
			const headers = new Headers(init?.headers);
			expect(headers.get('authorization')).toBe('fixture-icypeas-key');
			expect(headers.get('content-type')).toBe('application/json');
			expect(JSON.parse(String(init?.body))).toEqual(body);
			return response;
		});
}

it('uses the bare API key and checks credits for the supplied account email', async () => {
	const body = { email: 'fixture@example.test' };
	const response = {
		userId: 'fixture-user',
		customerId: '',
		currency: 'eur',
		checkoutSession: '',
		lastInvoiceUrl: '',
		priceId: '',
		plan: 'Basic Plan',
		status: 'paid',
		credits: 24,
		quotas: { daily: 1000 },
	};
	wire('/a/actions/subscription-information', body, Response.json(response));
	await expect(api.account.getSubscription(body)).resolves.toEqual(response);
});

it('returns and resends exact continuation pairs for result pagination', async () => {
	const body = { mode: 'bulk', limit: 2 };
	const response = {
		success: true,
		items: [],
		total: 3,
		sorts: [
			[1709218821000, 'first'],
			[1709218700000, 'last'],
		],
	};
	const fetch = wire(
		'/bulk-single-searchs/read',
		body,
		Response.json(response),
	);
	wire(
		'/bulk-single-searchs/read',
		{ ...body, next: true, sorts: response.sorts },
		Response.json({ ...response, sorts: [] }),
	);
	const first = await api.results.list(body);
	expect(first).toEqual(response);
	if (!first || !('sorts' in first) || !first.sorts)
		throw new Error('Missing sorts cursor');
	await expect(
		api.results.list({ ...body, next: true, sorts: first.sorts }),
	).resolves.toMatchObject({ sorts: [] });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('maps an HTTP 200 validation error to a safe 400 error', async () => {
	const body = { email: 'fixture@example.test' };
	wire(
		'/email-verification',
		body,
		Response.json({
			success: false,
			validationErrors: [{ field: 'email', type: 'email', actual: body.email }],
		}),
	);
	const error = await api.emails.verify(body).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: 'Icypeas HTTP 400: Request validation failed',
	});
	expect(JSON.stringify(error)).not.toContain(body.email);
});

it('preserves the documented invalid key reason and status', async () => {
	const body = { email: 'fixture@example.test' };
	wire(
		'/email-verification',
		body,
		Response.json({ code: 'unauthorized_access_error' }, { status: 401 }),
	);
	await expect(api.emails.verify(body)).rejects.toMatchObject({
		status: 401,
		message: 'Icypeas HTTP 401: Unauthorized access',
	});
});

it('starts a paid bulk job using the documented rows behind destructive permission', async () => {
	const body = {
		name: 'Verification job',
		task: 'email-verification',
		data: [['fixture@example.test']],
	};
	const response = {
		success: true,
		status: 'in_progress',
		file: 'fixture-file',
	};
	wire('/bulk-search', body, Response.json(response));
	await expect(api.bulkJobs.start(body)).resolves.toEqual(response);
	expect(plugin.endpointMeta?.['bulkJobs.start']?.riskLevel).toBe(
		'destructive',
	);
	expect(plugin.endpointMeta?.['emails.verify']?.riskLevel).toBe('read');
});

it.each([
	{
		kind: 'item',
		data: { _id: 'fixture-search', status: 'FOUND', user: 'fixture-user' },
	},
	{ kind: 'bulk', data: { file: 'fixture-file', total: 12, done: 12 } },
])(
	'verifies the documented callback path and timestamp for $kind events',
	async ({ kind, data }) => {
		const path = '/Callbacks/Icypeas';
		const secret = 'fixture-icypeas-signing-secret';
		const timestamp = '2026-03-01T04:40:20Z';
		const signature = createHmac('sha1', secret)
			.update('/callbacks/icypeas2026-03-01t04:40:20z')
			.digest('hex');
		const body = { data, timestamp, signature };
		const payload =
			kind === 'item'
				? icypeasWebhookSchemas['search.processed'].payload.parse(body)
				: icypeasWebhookSchemas['bulkJob.completed'].payload.parse(body);
		const query = { icypeas_user_id: 'fixture-user' };
		const raw = { body: payload, headers: {}, query };
		const ctx = { key: JSON.stringify({ path, secret }) } as IcypeasContext;
		const webhook =
			kind === 'item'
				? plugin.webhooks?.search.processed
				: plugin.webhooks?.bulkJob.completed;
		expect(plugin.pluginTenantWebhookMatcher?.(raw)).toEqual({
			linkType: 'icypeas_user_id',
			externalId: 'fixture-user',
		});
		await expect(
			webhook?.handler({} as IcypeasContext, {
				payload,
				headers: {},
				query,
				hubVerified: true,
			}),
		).resolves.toEqual({ success: true, data: payload });
		expect(webhook?.match(raw)).toBe(true);
		await expect(
			webhook?.handler(ctx, { payload, headers: {}, query }),
		).resolves.toEqual({ success: true, data: payload });
		const otherPath = {
			key: JSON.stringify({ path: '/Other', secret }),
		} as IcypeasContext;
		await expect(
			webhook?.handler(otherPath, { payload, headers: {}, query }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('returns the documented phone search unavailability result', async () => {
	const body = { type: 'phone-search' as const, data: ['taylor@acme.test'] };
	wire('/sync/bulk-search', body, Response.json({ success: false, data: [] }));
	await expect(api.phones.searchMany(body)).resolves.toEqual({
		success: false,
		data: [],
	});
});

it('rejects undersized reverse lookups and name-only profile lookups before fetching', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const name = { firstname: 'Taylor', lastname: 'Jordan' };
	await expect(
		api.emails.reverseLookupMany({ data: ['taylor@acme.test'] }),
	).rejects.toThrow('Invalid input');
	await expect(api.profileUrls.find(name)).rejects.toThrow('Invalid input');
	await expect(
		api.urls.findMany({ type: 'profile', data: [{ ...name, jobTitle: ' ' }] }),
	).rejects.toThrow('Invalid input');
	expect(fetch).not.toHaveBeenCalled();
});

it('accepts a schemeless profile URL for a bulk phone search', async () => {
	const body = {
		type: 'phone-search' as const,
		data: ['www.linkedin.com/in/taylor-jordan', 'taylor@acme.test'],
	};
	const response = {
		success: true,
		data: [
			{ status: 'NOT_FOUND', phones: [], searchId: 'result-1' },
			{ status: 'NOT_FOUND', phones: [], searchId: 'result-2' },
		],
	};
	wire('/sync/bulk-search', body, Response.json(response));
	await expect(api.phones.searchMany(body)).resolves.toEqual(response);
	await expect(
		api.phones.searchMany({ ...body, data: ['www.linkedin.com/company/acme'] }),
	).rejects.toThrow('Invalid input');
});

it.each([true, false])(
	'rejects an invalid bulk phone result when success is %s',
	async (success) => {
		const body = { type: 'phone-search' as const, data: ['taylor@acme.test'] };
		wire('/sync/bulk-search', body, Response.json({ success, data: [42] }));
		await expect(api.phones.searchMany(body)).rejects.toThrow(
			'documented schema',
		);
	},
);

it('validates bulk scraper results against the request mode', async () => {
	const body = {
		type: 'profile' as const,
		data: ['https://www.linkedin.com/in/taylor-jordan'],
	};
	const found = {
		searchId: 'result-1',
		status: 'FOUND',
		result: { id: 'profile-1', firstname: 'Taylor' },
	};
	const response = {
		success: true,
		data: [found, { searchId: 'result-2', status: 'NOT_FOUND', result: null }],
	};
	wire('/scrape', body, Response.json(response));
	await expect(api.scrapes.lookupMany(body)).resolves.toEqual(response);
	wire(
		'/scrape',
		body,
		Response.json({
			success: true,
			data: [{ ...found, result: { id: 'profile-1', firstname: 42 } }],
		}),
	);
	await expect(api.scrapes.lookupMany(body)).rejects.toThrow(
		'documented schema',
	);
});
