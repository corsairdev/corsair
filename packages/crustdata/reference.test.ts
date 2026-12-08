import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { CrustdataContext } from './index';
import { crustdata } from './index';
import { crustdataWebhooksNested, matchCrustdataTenant } from './webhooks';

const key = 'mock-crustdata-api-key';
function connect() {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	return {
		fetchMock,
		api: createCorsair({ plugins: [crustdata({ key })] }).crustdata.api,
	};
}
afterEach(() => jest.restoreAllMocks());

it('sends the Crustdata bearer token and dated API version', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ account: {} }));
	await expect(api.account.getCredits({})).resolves.toEqual({ account: {} });
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.crustdata.com/account/credits');
	expect(request?.method).toBe('GET');
	const headers = new Headers(request?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-crustdata-api-key');
	expect(headers.get('x-api-version')).toBe('2025-11-01');
});

it('writes the documented company identification body', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json([
			{ matched_on: 'serverobotics.com', match_type: 'domain', matches: [] },
		]),
	);
	await api.companies.identify({ domains: ['serverobotics.com'] });
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.crustdata.com/company/identify');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({
		domains: ['serverobotics.com'],
	});
});

it('deletes an existing Crustdata watch by ID', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ id: 50960, status: 'cancelled' }),
	);
	await api.watches.delete({ watch_id: 50960 });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.crustdata.com/watch/50960',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it('keeps the Crustdata token rejection reason', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ detail: 'Invalid or missing API key' }, { status: 401 }),
	);
	await expect(api.account.getCredits({})).rejects.toMatchObject({
		status: 401,
		message: 'Crustdata 401: Invalid or missing API key',
	});
});

it('authenticates the documented watch envelope and routes on its watch ID', async () => {
	const event = {
		metadata: {
			watch_id: 50960,
			run_id: 64200,
			kind: 'discovery' as const,
			dataset: 'person',
			notification_id: 'ntf_64200',
		},
		results: { added: [{ crustdata_person_id: 6324687 }] },
	};
	const rawBody = JSON.stringify(event);
	const timestamp = Math.floor(Date.now() / 1000);
	const signature = createHmac('sha256', key)
		.update(`${timestamp}.${rawBody}`)
		.digest('hex');
	const headers = { 'x-crustdata-signature': `t=${timestamp},v1=${signature}` };
	const handler = crustdataWebhooksNested.watches.discoveryUpdated.handler;
	await expect(
		handler({ key } as CrustdataContext, { payload: event, headers, rawBody }),
	).resolves.toMatchObject({ statusCode: 200, data: event });
	await expect(
		handler({ key } as CrustdataContext, {
			payload: event,
			headers,
			rawBody: rawBody + ' ',
		}),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler({} as CrustdataContext, {
			payload: event,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({ statusCode: 200, data: event });
	expect(matchCrustdataTenant({ headers, body: event })).toEqual({
		linkType: 'crustdata_watch_id',
		externalId: '50960',
	});
});

it('uses the next_cursor returned by the batch job collection', async () => {
	const { api, fetchMock } = connect();
	const cursor = 'afb80886-2f90-45f9-a2c7-db407e227ca8';
	fetchMock.mockResolvedValueOnce(
		Response.json({ jobs: [], next_cursor: cursor }),
	);
	fetchMock.mockResolvedValueOnce(
		Response.json({ jobs: [], next_cursor: null }),
	);
	const page = await api.batches.list({ limit: 2 });
	await expect(
		api.batches.list({ limit: 2, cursor: page.next_cursor ?? '' }),
	).resolves.toMatchObject({ next_cursor: null });
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://api.crustdata.com/batch/?limit=2',
		'https://api.crustdata.com/batch/?limit=2&cursor=afb80886-2f90-45f9-a2c7-db407e227ca8',
	]);
});

it('accepts and routes inline entity watch changes', async () => {
	const event = {
		metadata: {
			watch_id: 50981,
			run_id: 64210,
			kind: 'entity' as const,
			dataset: 'company',
		},
		results: [
			{
				changes: [
					{ field: 'headcount.total', type: 'changed', from: 8200, to: 8460 },
				],
				record: { crustdata_company_id: 631480 },
			},
		],
	};
	const receiver = crustdataWebhooksNested.watches.entityUpdated;
	expect(receiver.match?.({ body: event, headers: {} })).toBe(true);
	expect(matchCrustdataTenant({ body: event, headers: {} })).toEqual({
		linkType: 'crustdata_watch_id',
		externalId: '50981',
	});
	await expect(
		receiver.handler({} as CrustdataContext, {
			payload: event,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({ statusCode: 200, data: event });
});

it('redacts an echoed idempotency key from a conflict', async () => {
	const { api, fetchMock } = connect();
	const idempotencyKey = 'private-launch-request';
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				detail: `Conflicting request ${idempotencyKey}`,
			},
			{ status: 409 },
		),
	);
	await expect(
		api.agentSearches.run({ query: 'data infrastructure', idempotencyKey }),
	).rejects.toMatchObject({
		status: 409,
		message: 'Crustdata 409: Conflicting request [REDACTED]',
		body: { detail: 'Conflicting request [REDACTED]' },
	});
});

it('lets Crustdata clamp integer pagination parameters', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ jobs: [], next_cursor: null }),
	);
	fetchMock.mockResolvedValueOnce(Response.json([]));
	await api.batches.list({ limit: 101 });
	await api.watches.list({ limit: 501, offset: -1 });
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://api.crustdata.com/batch/?limit=101',
		'https://api.crustdata.com/watch/?limit=501&offset=-1',
	]);
});
