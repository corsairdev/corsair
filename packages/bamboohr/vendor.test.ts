import { createHmac } from 'node:crypto';
import { createBambooHROperation } from './endpoints';
import type { BambooHRContext } from './index';
import { bamboohrWebhooksNested, matchBambooHRWebhook } from './webhooks';

const secret = 'mock-webhook-secret';
const ctx = { key: secret } as BambooHRContext;
const timestamp = '2026-01-31T18:42:00+0000';

it('uses BambooHR bracket parameters for employee filters and cursor pagination', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: [] }));
	try {
		await createBambooHROperation('employees.listEmployees')(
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
		expect(url.pathname).toBe('/api/v1/employees');
		expect(url.searchParams.getAll('filter[ids][]')).toEqual(['123', '124']);
		expect(url.searchParams.get('filter[firstName]')).toBe('Taylor');
		expect(url.searchParams.get('page[after]')).toBe('opaque');
		expect(url.searchParams.get('page[limit]')).toBe('3');
	} finally {
		fetch.mockRestore();
	}
});

function delivery(payload: unknown) {
	const rawBody = JSON.stringify(payload);
	return {
		headers: {
			'X-BambooHR-Timestamp': '1769884920',
			'X-BambooHR-Signature': createHmac('sha256', secret)
				.update(`${rawBody}1769884920`)
				.digest('hex'),
		},
		rawBody,
		payload,
	};
}

describe('BambooHR signed webhooks', () => {
	it.each(['created', 'updated', 'deleted'] as const)(
		'verifies employee.%s and drops identifying fields',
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
				data: { type, timestamp },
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

	it('keeps mixed field-based changes together and drops post fields', async () => {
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
			data: {
				changes: [
					{ action: 'Updated', timestamp },
					{ action: 'Deleted', timestamp },
				],
			},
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
