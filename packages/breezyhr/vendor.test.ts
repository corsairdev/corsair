import { createHmac } from 'node:crypto';
import { createBreezyHROperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { BreezyHRContext } from './index';
import {
	breezyhrEvents,
	breezyhrWebhooksNested,
	matchBreezyHRTenant,
	matchBreezyHRWebhook,
} from './webhooks';

const ctx = {
	key: 'breezy_pat_fixture_token',
	options: {},
	$getAccountId: async () => '',
} as BreezyHRContext;
const secret = 'fixture-webhook-secret';
afterEach(() => jest.restoreAllMocks());

it('sends the PAT as the complete authorization header', async () => {
	const companies = [{ _id: 'abc123def456', name: 'Your Company Name' }];
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(companies));
	expect(await createBreezyHROperation('companies.list')(ctx, {})).toEqual(
		companies,
	);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.breezy.hr/v3/companies',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('breezy_pat_fixture_token');
});

it('reads separate pages of candidates in a position', async () => {
	const candidate = { _id: 'candidate-42', name: 'Fixture Candidate' };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([candidate]))
		.mockResolvedValueOnce(Response.json([]));
	const list = createBreezyHROperation('candidates.list');
	const position = {
		companyId: 'example-company',
		positionId: 'position-42',
		page_size: 1,
	};
	expect(await list(ctx, { ...position, page: 1 })).toEqual([candidate]);
	expect(await list(ctx, { ...position, page: 2 })).toEqual([]);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://api.breezy.hr/v3/company/example-company/position/position-42/candidates?page_size=1&page=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://api.breezy.hr/v3/company/example-company/position/position-42/candidates?page_size=1&page=2',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('updates a position through the documented PUT route', async () => {
	const update = { name: 'Support Engineer' };
	const response = { _id: 'position-42', ...update };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	expect(
		await createBreezyHROperation('positions.update')(ctx, {
			companyId: 'example-company',
			positionId: 'position-42',
			...update,
		}),
	).toEqual(response);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.breezy.hr/v3/company/example-company/position/position-42',
		expect.objectContaining({ method: 'PUT' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(update);
});

it('deletes a webhook endpoint and returns the documented confirmation', async () => {
	const response = {
		success: true,
		message: 'Endpoint deleted successfully',
		endpoint_id: 'endpoint-42',
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	expect(
		await createBreezyHROperation('webhooks.delete')(ctx, {
			companyId: 'example-company',
			endpointId: 'endpoint-42',
		}),
	).toEqual(response);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.breezy.hr/v3/company/example-company/webhook_endpoint/endpoint-42',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('reports the documented unauthorized task-list error type', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ error: { type: 'getTasksUnauthorized' } },
				{ status: 401 },
			),
		);
	const failure = await createBreezyHROperation('tasks.list')(ctx, {
		companyId: 'example-company',
	}).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.breezy.hr/v3/company/example-company/tasks',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(failure).toMatchObject({
		status: 401,
		message: 'getTasksUnauthorized (BreezyHR HTTP 401)',
		body: {},
	});
	expect(errorHandlers.AUTH_ERROR.match(failure as Error)).toBe(true);
});

it.each(Object.entries(breezyhrEvents))(
	'verifies raw bytes and returns full %s payload',
	async (name, type) => {
		const data = {
			_id: 'delivery-42',
			type,
			object: {
				company: { _id: 'company-42', name: 'Example', friendly_id: 'example' },
			},
			creation_date: '2026-12-08T01:02:03Z',
		};
		const rawBody = JSON.stringify(data);
		const headers = {
			'X-Hook-Signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('hex'),
		};
		const raw = { headers, body: rawBody };
		const hook =
			breezyhrWebhooksNested.events[name as keyof typeof breezyhrEvents];
		expect(matchBreezyHRWebhook(raw)).toBe(true);
		expect(matchBreezyHRTenant(raw)).toEqual({
			linkType: 'company_id',
			externalId: 'company-42',
		});
		expect(hook.match(raw)).toBe(true);
		expect(
			await hook.handler(
				{ ...ctx, key: secret },
				{ headers, rawBody, payload: data },
			),
		).toEqual({ success: true, data });
		expect(
			await hook.handler(
				{ ...ctx, key: secret },
				{ headers, rawBody: rawBody + ' ', payload: data },
			),
		).toMatchObject({ success: false, statusCode: 401 });
	},
);
