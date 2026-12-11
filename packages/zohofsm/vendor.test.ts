import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import type { ZohoFSMContext } from './index';
import { zohofsm } from './index';
import { matchWebhookTenant, workflowEvent } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohofsm({ key: 'fixture-access-token' })] }).zohofsm
		.api;
afterEach(() => jest.restoreAllMocks());

test('follows info.more_records to the next Requests page', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: '1011000000222285', Summary: 'Sample Request' }],
				info: { page: 1, per_page: 1, count: 1, more_records: true },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [],
				info: { page: 2, per_page: 1, count: 0, more_records: false },
			}),
		);
	const first = await api().requests.list({ page: 1, per_page: 1 });
	expect(first.info?.more_records).toBe(true);
	await expect(
		api().requests.list({ page: (first.info?.page ?? 0) + 1, per_page: 1 }),
	).resolves.toMatchObject({ info: { more_records: false } });
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		['https://fsm.zoho.com/fsm/v1/Requests?page=1&per_page=1', 'GET'],
		['https://fsm.zoho.com/fsm/v1/Requests?page=2&per_page=1', 'GET'],
	]);
});

test('retains the provider invalid-data reason for an invalid record', async () => {
	const payload = {
		code: 'INVALID_DATA',
		details: {},
		message: 'Invalid Id',
		status: 'error',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(payload));
	const error = await api()
		.requests.get({ record_id: '1011000000222285' })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 400,
		body: payload,
		message: expect.stringContaining('Invalid Id'),
	});
	expect(
		error instanceof Error && errorHandlers.BAD_REQUEST_ERROR.match(error),
	).toBe(true);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://fsm.zoho.com/fsm/v1/Requests/1011000000222285',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('creates a request with the documented JSON data envelope', async () => {
	const data = [
		{
			Summary: 'Sample Request',
			Contact: '1011000000208173',
			Company: '1011000000139165',
			Service_Address: { id: '1011000000208180' },
			Billing_Address: { id: '1011000000208179' },
		},
	];
	const result = {
		code: 'SUCCESS',
		status: 'success',
		result: 'success',
		data: { Requests: [{ id: '1011000000222285', TabName: 'Requests' }] },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api().requests.create({ data })).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe('https://fsm.zoho.com/fsm/v1/Requests');
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({ data });
});

test('deletes a work order by record ID and retains linked deletion results', async () => {
	const result = {
		data: [
			{
				code: 'SUCCESS',
				details: { id: '1003000003219306' },
				message: 'record deleted',
				status: 'success',
			},
		],
		link_deletion: [
			{
				module: 'AppointmentServicesRel',
				ids: [1003000003219340],
				status: 'success',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().workOrders.delete({ record_id: '1003000001207012' }),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://fsm.zoho.com/fsm/v1/Work_Orders/1003000001207012',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(fetch.mock.calls[0]?.[1]?.body).toBeUndefined();
});

test('selects the EU OAuth and FSM API servers', async () => {
	const plugin = zohofsm({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ data: [], info: { page: 1, more_records: false } }),
		);
	await createCorsair({ plugins: [plugin] }).zohofsm.api.requests.list({});
	expect(fetch.mock.calls[0]?.[0]).toBe('https://fsm.zoho.eu/fsm/v1/Requests');
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('returns all selected workflow fields under the authentic organization', async () => {
	const payload = {
		Summary: 'Sample Request',
		Status: 'New',
		id: '1011000000222285',
	};
	const key = 'fixture-credential';
	const ctx = { key } as ZohoFSMContext;
	const headers = {
		'x-corsair-zoho-fsm-credential': key,
		'x-corsair-zoho-fsm-org': '10001',
	};
	expect(matchWebhookTenant({ headers, body: payload })).toEqual({
		linkType: 'organization_id',
		externalId: '10001',
	});
	await expect(
		workflowEvent.handler(ctx, { headers, payload }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler({} as typeof ctx, {
			payload,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler(ctx, {
			headers: { ...headers, 'x-corsair-zoho-fsm-credential': 'unrelated' },
			payload,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

test('deletes an asset at the caller-selected ID', async () => {
	const result = {
		data: [
			{
				code: 'SUCCESS',
				details: { id: '1003000000387016' },
				message: 'record deleted',
				status: 'success',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api().assets.delete({ record_id: '1003000000387016' }),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://fsm.zoho.com/fsm/v1/Assets/1003000000387016',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

test('uses the appointment blueprint path and sends the dispatch transition', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ code: 'SUCCESS', status: 'success' }));
	const blueprint = [{ transition_id: '2287000000169057', data: {} }];
	await api().appointments.dispatchAppointment({
		record_id: '2287000000440090',
		blueprint,
	});
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://fsm.zoho.com/fsm/v1/Service_Appointments/2287000000440090/actions/blueprint',
	);
	expect(request?.method).toBe('PUT');
	expect(JSON.parse(String(request?.body))).toEqual({ blueprint });
});

test('edits appointments by including the record ID in the collection body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ data: [{ code: 'SUCCESS', status: 'success' }] }),
		);
	const data = [{ id: '1439000001168470', Summary: 'AC installation' }];
	await api().appointments.update({ data });
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://fsm.zoho.com/fsm/v1/Service_Appointments');
	expect(request?.method).toBe('PUT');
	expect(JSON.parse(String(request?.body))).toEqual({ data });
});
