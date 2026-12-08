import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { IncidentIOContext } from './index';
import { createIncidentIOOperation } from './index';

const ctx = {
	key: 'incident-test-key',
	options: {},
	$getAccountId: async () => 'test-account',
} as IncidentIOContext;
const incident = {
	id: '01FCNDV6P870EA6S7TK1DSYDG0',
	name: 'Our database is sad',
	created_at: '2021-08-17T13:28:57.801578Z',
};

afterEach(() => jest.restoreAllMocks());

it('follows the pagination_meta.after cursor from the incident list response', async () => {
	const first = {
		incidents: [incident],
		pagination_meta: {
			after: '01FCNDV6P870EA6S7TK1DSYDG0',
			page_size: 25,
			total_record_count: 238,
		},
	};
	const last = {
		incidents: [],
		pagination_meta: { page_size: 25, total_record_count: 238 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createIncidentIOOperation('incidents.list');
	const page = await list(ctx, { page_size: 25 });
	expect(page).toEqual(first);
	await expect(
		list(ctx, {
			page_size: 25,
			after: page?.pagination_meta?.after ?? undefined,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.incident.io/v2/incidents?page_size=25',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.incident.io/v2/incidents?page_size=25&after=01FCNDV6P870EA6S7TK1DSYDG0',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps the documented validation reason and maps a 422', async () => {
	const body = {
		type: 'validation_error',
		status: 422,
		request_id: '631766c4-4afd-4803-997c-cd700928fa4b',
		errors: [
			{
				code: 'is_required',
				message: 'A severity is required to open an incident',
				source: { field: 'severity_id' },
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 422 }));
	const outcome = await createIncidentIOOperation('incidents.create')(ctx, {
		idempotency_key: 'alert-uuid',
		visibility: 'public',
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.incident.io/v2/incidents',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 422,
		message: expect.stringContaining(
			'A severity is required to open an incident',
		),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(outcome as Error)).toBe(true);
});

it('creates an incident with the documented idempotency key and visibility', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ incident }));
	await expect(
		createIncidentIOOperation('incidents.create')(ctx, {
			idempotency_key: 'alert-uuid',
			mode: 'test',
			name: 'Our database is sad',
			severity_id: '01FH5TZRWMNAFB0DZ23FD1TV96',
			visibility: 'public',
		}),
	).resolves.toEqual({ incident });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.incident.io/v2/incidents',
		expect.objectContaining({
			method: 'POST',
			body: '{"idempotency_key":"alert-uuid","mode":"test","name":"Our database is sad","severity_id":"01FH5TZRWMNAFB0DZ23FD1TV96","visibility":"public"}',
		}),
	);
});

it('deletes a catalog entry and accepts the bodyless 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createIncidentIOOperation('catalogEntries.delete')(ctx, {
			id: '01FCNDV6P870EA6S7TK1DSYDG0',
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.incident.io/v3/catalog_entries/01FCNDV6P870EA6S7TK1DSYDG0',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('authenticates the documented identity check using the bound bearer key', async () => {
	const body = {
		identity: {
			name: 'Alertmanager token',
			roles: ['viewer'],
			dashboard_url: 'https://app.incident.io/my-org',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body));
	await expect(
		createIncidentIOOperation('auth.getIdentity')(ctx, {}),
	).resolves.toEqual(body);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.incident.io/v1/identity',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer incident-test-key');
});

it('scrubs an email address supplied by the service without hiding the error reason', async () => {
	const body = {
		errors: [
			{
				code: 'invalid_user',
				message: 'User escalation@example.com is not a member.',
			},
		],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 422 }));
	const outcome = await createIncidentIOOperation('incidents.list')(
		ctx,
		{},
	).catch((error: unknown) => error);
	expect(outcome).toMatchObject({
		status: 422,
		message: 'incident.io 422: User [REDACTED] is not a member.',
	});
	expect(JSON.stringify(outcome)).not.toContain('escalation@example.com');
});

it('rejects an incident page larger than the documented limit', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createIncidentIOOperation('incidents.list')(ctx, { page_size: 251 }),
	).rejects.toThrow(/page_size/);
	expect(fetch).not.toHaveBeenCalled();
});

it('does not retry heartbeat signals sent with GET', async () => {
	const error = new ApiError(
		{ method: 'GET', url: '/v2/heartbeat/{alert_source_config_id}/ping' },
		{
			url: 'https://api.incident.io/v2/heartbeat/01FCNDV6P870EA6S7TK1DSYDG0/ping',
			ok: false,
			status: 503,
			statusText: 'Service Unavailable',
			body: { message: 'Service Unavailable' },
		},
		'Incident.io 503: Service Unavailable',
	);
	await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
		maxRetries: 0,
	});
});
