import { createHmac } from 'node:crypto';
import { createBambooHROperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { BambooHRContext } from './index';
import { bamboohrWebhooksNested, matchBambooHRWebhook } from './webhooks';

const secret = 'mock-webhook-secret';
const ctx = { key: secret } as BambooHRContext;
const timestamp = '2026-01-31T18:42:00+0000';
const apiContext = {
	key: 'fixture-key',
	options: { companyDomain: 'example-company' },
} as BambooHRContext;

afterEach(() => jest.restoreAllMocks());

it('uses BambooHR bracket parameters for employee filters and cursor pagination', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: [] }));
	try {
		await createBambooHROperation('employees.list')(
			{
				key: 'fixture-key',
				options: { companyDomain: 'example-company' },
			} as BambooHRContext,
			{
				filter: { ids: [123, 124], firstName: 'Taylor' },
				page: { after: 'opaque', limit: 3 },
			},
		);
		const url = new URL(String(fetch.mock.calls[0]?.[0]));
		expect(url.origin).toBe('https://example-company.bamboohr.com');
		expect(url.pathname).toBe('/api/v1/employees');
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Basic Zml4dHVyZS1rZXk6eA==');
		expect(url.searchParams.getAll('filter[ids][]')).toEqual(['123', '124']);
		expect(url.searchParams.get('filter[firstName]')).toBe('Taylor');
		expect(url.searchParams.get('page[after]')).toBe('opaque');
		expect(url.searchParams.get('page[limit]')).toBe('3');
	} finally {
		fetch.mockRestore();
	}
});

it('follows the documented nextCursor using the page[after] query field', async () => {
	const cursor = 'eyJuZXh0RW1wbG95ZWUiOjEyNX0=';
	const first = {
		data: [
			{
				employeeId: '123',
				firstName: 'Ava',
				lastName: 'Nguyen',
				preferredName: 'Ava',
				photoUrl: 'https://cdn.example.com/p/123.jpg',
				jobTitleName: 'Engineering Manager',
				status: 'Active',
				_restrictedFields: [],
			},
		],
		meta: {
			total: 2456,
			page: { limit: 100, nextCursor: cursor, prevCursor: null },
		},
	};
	const last = {
		data: [],
		meta: {
			total: 2456,
			page: { limit: 100, nextCursor: null, prevCursor: null },
		},
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createBambooHROperation('employees.list');
	const result = await list(apiContext, { page: { limit: 100 } });
	expect(result).toEqual(first);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://example-company.bamboohr.com/api/v1/employees?page%5Blimit%5D=100',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		await list(apiContext, {
			page: { after: result.meta?.page?.nextCursor ?? undefined },
		}),
	).toEqual(last);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://example-company.bamboohr.com/api/v1/employees?page%5Bafter%5D=eyJuZXh0RW1wbG95ZWUiOjEyNX0%3D',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('posts the employee creation fields in JSON', async () => {
	const payload = { firstName: 'Ava', lastName: 'Nguyen' };
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(payload, {
			status: 201,
			headers: { Location: '/employees/123' },
		}),
	);
	expect(
		await createBambooHROperation('employees.create')(apiContext, payload),
	).toMatchObject(payload);
	expect(fetcher).toHaveBeenCalledWith(
		'https://example-company.bamboohr.com/api/v1/employees',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(payload);
});

it('deletes a training category and handles the empty success body', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await createBambooHROperation('training.deleteTrainingCategory')(apiContext, {
		trainingCategoryId: 42,
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://example-company.bamboohr.com/api/v1/training/category/42',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('reports the documented BadPage reason for an invalid cursor', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ error: { code: 'BadPage', message: 'Invalid page cursor.' } },
				{ status: 400 },
			),
		);
	const failure = await createBambooHROperation('employees.list')(apiContext, {
		page: { after: 'invalid' },
	}).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		'https://example-company.bamboohr.com/api/v1/employees?page%5Bafter%5D=invalid',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(failure).toMatchObject({
		body: {},
		status: 400,
		message: 'BadPage (BambooHR HTTP 400)',
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(failure as Error)).toBe(true);
});

function delivery(
	payload: unknown,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const rawBody = JSON.stringify(payload);
	return {
		headers: {
			'X-BambooHR-Timestamp': timestamp,
			'X-BambooHR-Signature': createHmac('sha256', secret)
				.update(`${rawBody}${timestamp}`)
				.digest('hex'),
		},
		rawBody,
		payload,
	};
}

describe('BambooHR signed webhooks', () => {
	it.each(['created', 'updated', 'deleted'] as const)(
		'verifies employee.%s and returns the entire event',
		async (action) => {
			const type = `employee.${action}`;
			const request = delivery({
				type,
				timestamp,
				data: { companyId: 'fixture-company', employeeId: 'fixture-employee' },
			});
			const webhook = bamboohrWebhooksNested.employees[action];
			expect(
				matchBambooHRWebhook({
					headers: request.headers,
					body: request.rawBody,
				}),
			).toBe(true);
			expect(await webhook.handler(ctx, request)).toEqual({
				success: true,
				data: request.payload,
			});
			expect(
				await webhook.handler(ctx, {
					...request,
					rawBody: request.rawBody + ' ',
				}),
			).toMatchObject({ success: false, statusCode: 401 });
			expect(
				await webhook.handler(ctx, delivery({ type, timestamp: 123 })),
			).toMatchObject({ success: false, statusCode: 400 });
		},
	);

	it('returns mixed field-based changes in the original employees array', async () => {
		const request = delivery({
			employees: [
				{
					action: 'Updated',
					timestamp,
					id: 'fixture-employee',
					changedFields: ['First Name'],
					fields: { 'First Name': 'Fixture' },
				},
				{ action: 'Deleted', timestamp, id: 'fixture-employee-2' },
			],
		});
		const webhook = bamboohrWebhooksNested.employees.fieldsChanged;
		expect(
			webhook.match({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		expect(await webhook.handler(ctx, request)).toEqual({
			success: true,
			data: request.payload,
		});
		expect(
			await webhook.handler(ctx, { ...request, headers: {} }),
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			await webhook.handler(
				ctx,
				delivery({ employees: [{ action: 'Unknown', timestamp }] }),
			),
		).toMatchObject({ success: false, statusCode: 400 });
	});
});

it('preserves both successful and failed results in a bulk hour write', async () => {
	const result = [
		{ success: true, response: { id: 'entry-1' } },
		{ success: false, response: { message: 'Unknown employee' } },
	];
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result, { status: 201 }));
	const body = [
		{
			timeTrackingId: 'fixture-hour',
			employeeId: 123,
			dateHoursWorked: '2026-12-08',
			rateType: 'REG',
			hoursWorked: 4,
		},
	];
	await expect(
		createBambooHROperation('hours.createOrUpdateTimeTrackingHourRecords')(
			apiContext,
			{ body },
		),
	).resolves.toEqual(result);
	expect(fetcher).toHaveBeenCalledWith(
		'https://example-company.bamboohr.com/api/v1/timetracking/record',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it('rejects a signed webhook outside the retry window', async () => {
	const old = String(Math.floor(Date.now() / 1000) - 4 * 60 * 60);
	const request = delivery({ employees: [{ action: 'Updated' }] }, old);
	const webhook = bamboohrWebhooksNested.employees.fieldsChanged;
	await expect(
		webhook.handler({ key: secret } as BambooHRContext, request),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});
