import { createCorsair } from 'corsair/core';
import { shipday } from './index';

describe('Shipday full reference endpoints', () => {
	const corsair = createCorsair({ plugins: [shipday({ key: 'test-only' })] });
	const { orders, carriers, onDemand, partners } = corsair.shipday.api;
	const row = {
		orderId: 42,
		placementTime: '2026-12-05T05:00:00Z',
		delivery: null,
	};
	const assignment = {
		orderId: 42,
		thirdPartyName: 'Test Service',
		driverName: null,
	};
	const caseData = [
		{
			invoke: () => orders.get({ orderNumber: 'TEST #1' }),
			route: '/orders/TEST%20%231',
			method: 'GET',
			response: [{ orderId: 42 }],
		},
		{
			invoke: () => orders.query({ startCursor: 26, endCursor: 50 }),
			route: '/orders/query',
			method: 'POST',
			body: { startCursor: 26, endCursor: 50 },
			response: [row],
		},
		{
			invoke: () => orders.assign({ orderId: 42, carrierId: 12 }),
			route: '/orders/assign/42/12',
			method: 'PUT',
			body: {},
			response: undefined,
			expected: { success: true },
		},
		{
			invoke: () => orders.delete({ orderId: 42 }),
			route: '/orders/42',
			method: 'DELETE',
			response: undefined,
			expected: { success: true },
		},
		{
			invoke: () => orders.setStatus({ orderId: 42, status: 'STARTED' }),
			route: '/orders/42/status',
			method: 'PUT',
			body: { status: 'STARTED' },
			response: { success: true, orderId: 42 },
		},
		{
			invoke: () =>
				orders.setReadyToPickup({ orderId: 42, readyToPickup: false }),
			route: '/orders/42/meta',
			method: 'PUT',
			body: { readyToPickup: false },
			response: undefined,
			status: 202,
			expected: {},
		},
		{
			invoke: () => carriers.delete({ carrierId: 12 }),
			route: '/carriers/12',
			method: 'DELETE',
			response: { success: true },
		},
		{
			invoke: () => onDemand.listServices({}),
			route: '/on-demand/services',
			method: 'GET',
			response: [{ name: 'Test Service', prod: false, status: true }],
		},
		{
			invoke: () => onDemand.estimate({ orderId: 42 }),
			route: '/on-demand/estimate/42',
			method: 'GET',
			response: [
				{ id: 'estimate-42', name: 'DoorDash', fee: 5.25, error: false },
				{
					id: null,
					name: 'Uber',
					fee: null,
					error: true,
					failureCode: 'TPD_OUTSIDE_SERVICE_AREA',
					errorMessage: 'Delivery address not within service area',
				},
			],
		},
		{
			invoke: () => onDemand.getDetails({ orderId: 42 }),
			route: '/on-demand/details/42',
			method: 'GET',
			response: assignment,
		},
		{
			invoke: () => onDemand.getDetails({ orderId: 43 }),
			route: '/on-demand/details/43',
			method: 'GET',
			status: 200,
			response: undefined,
			expected: null,
		},
		{
			invoke: () => onDemand.cancel({ orderId: 42 }),
			route: '/on-demand/cancel/42',
			method: 'POST',
			body: {},
			response: { success: true },
		},
		{
			invoke: () =>
				partners.queryOrders({
					companyId: '1, 2',
					carrierId: 3,
					startCursor: 1,
					endCursor: 2,
				}),
			route: '/partner/orders',
			method: 'POST',
			body: { companyId: '1, 2', carrierId: '3', startCursor: 1, endCursor: 2 },
			response: [row],
		},
		{
			invoke: () => partners.listMembers({}),
			route: '/partner/members',
			method: 'GET',
			response: [
				{ dispatcherId: 42, companyId: 1, companyName: 'Test Company' },
			],
		},
		{
			invoke: () => partners.listMemberOrders({ companyId: 1 }),
			route: '/partner/members/1/completedOrders',
			method: 'GET',
			response: [row],
		},
	];

	it.each(caseData)(
		'$method $route follows the documented contract',
		async (testCase) => {
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () => {
					throw new Error('unexpected request');
				});
			fetchMock.mockResolvedValueOnce(
				new Response(
					testCase.response === undefined
						? null
						: JSON.stringify(testCase.response),
					{
						status:
							testCase.status ?? (testCase.response === undefined ? 204 : 200),
						headers:
							testCase.response === undefined
								? undefined
								: { 'Content-Type': 'application/json' },
					},
				),
			);
			try {
				await expect(testCase.invoke()).resolves.toEqual(
					'expected' in testCase ? testCase.expected : testCase.response,
				);
				expect(fetchMock).toHaveBeenCalledTimes(1);
				const [url, options] = fetchMock.mock.calls[0] ?? [];
				expect(url).toBe(`https://api.shipday.com${testCase.route}`);
				expect(options?.method).toBe(testCase.method);
				const body = options?.body;
				if (typeof body === 'string') {
					expect(JSON.parse(body)).toEqual(testCase.body);
				} else {
					expect(body).toBeUndefined();
					expect(testCase.body).toBeUndefined();
				}
				const headers = new Headers(options?.headers);
				if (testCase.route.startsWith('/partner/')) {
					expect(headers.get('partner-api-key')).toBe('test-only');
					expect(headers.has('authorization')).toBe(false);
				} else {
					expect(headers.get('authorization')).toBe('Basic test-only');
					expect(headers.has('partner-api-key')).toBe(false);
				}
			} finally {
				fetchMock.mockRestore();
			}
		},
	);
});
