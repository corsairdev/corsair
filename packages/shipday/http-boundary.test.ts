import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { makeShipdayRequest, ShipdayAPIError } from './client';
import type { ShipdayPluginOptions } from './index';
import { shipday } from './index';

describe('shipday against the shared HTTP and webhook boundaries', () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');

	async function setup(
		options?: Pick<
			ShipdayPluginOptions,
			'key' | 'webhookSecret' | 'webhookHooks'
		>,
	) {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'shipday', 'default');
		const corsair = createCorsair({
			plugins: [shipday(options ?? {})],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		return { corsair, testDb };
	}

	afterEach(() => {
		fetchMock.mockReset();
	});

	it('sends Authorization: Basic <API_KEY> (never Bearer) on GET and POST requests', async () => {
		const { corsair, testDb } = await setup({
			key: 'shipday-test-api-key',
		});
		try {
			fetchMock.mockResolvedValueOnce(
				new Response(JSON.stringify([]), {
					status: 200,
					headers: { 'Content-Type': 'application/json' },
				}),
			);

			const orders = await corsair.shipday.api.orders.list({});
			expect(orders).toEqual([]);
			const [listUrl, listInit] = fetchMock.mock.calls[0] ?? [];
			expect(String(listUrl)).toBe('https://api.shipday.com/orders');
			expect(new Headers(listInit?.headers).get('authorization')).toBe(
				'Basic shipday-test-api-key',
			);

			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						success: true,
						response: 'Order inserted with id 32841107',
						orderId: 32841107,
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const created = await corsair.shipday.api.orders.create({
				orderNumber: '99qT5A',
				customerName: 'Mr. Jhon Mason',
				customerAddress: '556 Crestlake Dr, San Francisco, CA 94132, USA',
				customerPhoneNumber: '+14152392212',
				restaurantName: 'Popeyes Louisiana Kitchen',
				restaurantAddress:
					'890 Geneva Ave, San Francisco, CA 94112, United States',
			});
			expect(created.orderId).toBe(32841107);
			const [createUrl, createInit] = fetchMock.mock.calls[1] ?? [];
			expect(String(createUrl)).toBe('https://api.shipday.com/orders');
			expect(createInit?.method).toBe('POST');
			expect(new Headers(createInit?.headers).get('authorization')).toBe(
				'Basic shipday-test-api-key',
			);
		} finally {
			await testDb.cleanup();
		}
	});

	it('handles HTTP 204 No Content on pickupOrders.delete and query params on orders.progress', async () => {
		const { corsair, testDb } = await setup({ key: 'shipday-live-key' });
		try {
			fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

			const deleted = await corsair.shipday.api.pickupOrders.delete({
				orderId: 643528,
			});
			expect(deleted).toEqual({ success: true });
			const [delUrl, delInit] = fetchMock.mock.calls[0] ?? [];
			expect(String(delUrl)).toBe(
				'https://api.shipday.com/pickup-orders/643528',
			);
			expect(delInit?.method).toBe('DELETE');

			fetchMock.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						fixedData: null,
						dynamicData: {
							orderStatus: {
								startTime: null,
								pickedTime: null,
								arrivedTime: null,
								deliveryTime: null,
								failedDeliveryTime: null,
								status: 'ASSIGNED',
							},
							estimatedTimeInMinutes: '15',
						},
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				),
			);

			const progress = await corsair.shipday.api.orders.progress({
				trackingId: 'trk-123',
				isStaticDataRequired: false,
			});
			expect(progress.fixedData).toBeNull();
			expect(String(fetchMock.mock.calls[1]?.[0])).toBe(
				'https://api.shipday.com/order/progress/trk-123?isStaticDataRequired=false',
			);
		} finally {
			await testDb.cleanup();
		}
	});

	it.each([
		{ success: false, response: 'Rejected customer@example.com' },
		{
			errorCode: 'INVALID_STATUS',
			errorMessage: 'Rejected customer@example.com',
		},
	])('handles a provider failure reported inside HTTP 200', async (body) => {
		fetchMock.mockResolvedValueOnce(
			new Response(JSON.stringify(body), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		const caught = await makeShipdayRequest('/orders', 'test-only', {
			method: 'POST',
			body: { customerEmail: 'customer@example.com' },
		}).catch((error: unknown) => error);
		expect(caught).toBeInstanceOf(ApiError);
		expect(caught).toMatchObject({ status: 200, body: undefined });
		expect(JSON.stringify(caught)).not.toContain('customer@example.com');
	});

	it('rejects a key containing whitespace or control characters without echoing it', async () => {
		const error = await makeShipdayRequest('/orders', 'abc\nsecret-part').catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(ShipdayAPIError);
		if (!(error instanceof ShipdayAPIError)) throw error;
		expect(error.message).toBe(
			'Shipday API key contains whitespace or control characters',
		);
		const seen = `${error.message} ${error.stack}`;
		expect(seen).not.toContain('secret-part');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('fails closed with AuthMissingError when no key is configured', async () => {
		const { corsair, testDb } = await setup();
		try {
			await expect(corsair.shipday.api.orders.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			await testDb.cleanup();
		}
	});

	it('throws AuthMissingError when neither key nor database key store exists', async () => {
		const corsair = createCorsair({ plugins: [shipday()] });
		await expect(corsair.shipday.api.orders.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('processes inbound Shipday webhooks through processWebhook with optional token header verification', async () => {
		const { corsair, testDb } = await setup({
			key: 'shipday-key',
			webhookSecret: 'tok_verify_123',
		});
		try {
			const orderBody = {
				timestamp: 1684644196349,
				event: 'ORDER_COMPLETED',
				order_status: 'ALREADY_DELIVERED',
				order: {
					id: 123456,
					order_number: '808713698',
				},
				company: {
					id: 14849,
					name: 'Puzzles Dist Inc.',
				},
			};

			const rejected = await processWebhook(
				corsair,
				{ token: 'wrong-token' },
				orderBody,
			);
			expect(rejected.plugin).toBe('shipday');
			expect(rejected.action).toBe('orders.statusUpdated');
			expect(rejected.response).toMatchObject({
				success: false,
				statusCode: 401,
			});

			const accepted = await processWebhook(
				corsair,
				{ token: 'tok_verify_123' },
				orderBody,
			);
			expect(accepted.plugin).toBe('shipday');
			expect(accepted.action).toBe('orders.statusUpdated');
			expect(accepted.response).toEqual({ success: true });

			const locationBody = {
				event: 'LOCATION_UPDATE',
				orderId: 12345,
				companyId: 67890,
				latitude: 37.7749,
				longitude: -122.4194,
				currentTimeStamp: 1631234567890,
			};
			const locResult = await processWebhook(
				corsair,
				{ Token: 'tok_verify_123' },
				locationBody,
			);
			expect(locResult.plugin).toBe('shipday');
			expect(locResult.action).toBe('carriers.locationUpdated');
			expect(locResult.response).toEqual({ success: true });

			expect(
				corsair.shipday.pluginTenantWebhookMatcher?.({
					headers: {},
					body: orderBody,
				}),
			).toEqual({ linkType: 'company_id', externalId: '14849' });
			expect(
				corsair.shipday.pluginTenantWebhookMatcher?.({
					headers: {},
					body: locationBody,
				}),
			).toEqual({ linkType: 'company_id', externalId: '67890' });
		} finally {
			await testDb.cleanup();
		}
	});

	it('uses stored webhook_signature when webhookSecret is blank', async () => {
		const { corsair, testDb } = await setup({
			key: 'shipday-key',
			webhookSecret: '   ',
		});
		try {
			await corsair.shipday.keys.issue_new_dek();
			await corsair.shipday.keys.set_webhook_signature('stored-tok-99');

			const body = {
				event: 'LOCATION_UPDATE',
				orderId: 12345,
				companyId: 67890,
				latitude: 37.7749,
				longitude: -122.4194,
				currentTimeStamp: 1631234567890,
			};

			const missingHeader = await processWebhook(corsair, {}, body);
			expect(missingHeader.response).toMatchObject({
				success: false,
				statusCode: 401,
			});

			const validHeader = await processWebhook(
				corsair,
				{ token: 'stored-tok-99' },
				body,
			);
			expect(validHeader.response).toEqual({ success: true });
		} finally {
			await testDb.cleanup();
		}
	});

	it('verifies webhook tokens using the context key returned by hooks', async () => {
		const configuredToken = 'configured-token-99';
		const hookToken = 'hook-replaced-token-99';
		const { corsair, testDb } = await setup({
			key: 'shipday-key',
			webhookSecret: configuredToken,
			webhookHooks: {
				orders: {
					statusUpdated: {
						before: async (ctx, request) => ({
							ctx: { ...ctx, key: hookToken },
							args: request,
						}),
					},
				},
			},
		});
		try {
			const body = {
				timestamp: 1684644196349,
				event: 'ORDER_COMPLETED',
				order_status: 'ALREADY_DELIVERED',
				order: { id: 123456, order_number: '808713698' },
				company: { id: 14849, name: 'Example Company' },
			};

			const configuredTokenResult = await processWebhook(
				corsair,
				{ token: configuredToken },
				body,
			);
			expect(configuredTokenResult.response).toMatchObject({
				success: false,
				statusCode: 401,
			});

			const hookTokenResult = await processWebhook(
				corsair,
				{ token: hookToken },
				body,
			);
			expect(hookTokenResult.response).toEqual({ success: true });
		} finally {
			await testDb.cleanup();
		}
	});

	it('accepts unsigned webhooks when no webhook secret is configured', async () => {
		const corsair = createCorsair({ plugins: [shipday()] });
		const result = await processWebhook(
			corsair,
			{},
			{
				event: 'LOCATION_UPDATE',
				orderId: 12345,
				companyId: 67890,
				latitude: 37.7749,
				longitude: -122.4194,
				currentTimeStamp: 1631234567890,
			},
		);
		expect(result.plugin).toBe('shipday');
		expect(result.action).toBe('carriers.locationUpdated');
		expect(result.response).toEqual({ success: true });
	});
});
