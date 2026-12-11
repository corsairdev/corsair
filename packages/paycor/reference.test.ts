import type { CorsairEndpoint } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createPaycorOperation } from './endpoints';
import { PaycorManifestSchema, paycorManifest } from './endpoints/manifest';
import type { PaycorOperationId } from './endpoints/operation-types';
import type { PaycorContext } from './index';
import { paycor } from './index';
import wire from './wire-fixtures.json';

const HOST = 'https://apis.paycor.com';
const EMPLOYEE = 'b706c508-b0a6-0000-0000-000050ea0300';
const TOKEN = 'mock-paycor-access-token';
const SUBSCRIPTION = 'mock-paycor-subscription-key';
const client = () =>
	createCorsair({
		plugins: [paycor({ key: TOKEN, subscriptionKey: SUBSCRIPTION })],
	});

describe('published Paycor routes', () => {
	it('validates the manifest and covers every route with an independent wire fixture', () => {
		expect(
			PaycorManifestSchema.parse(paycorManifest)
				.operations.map(({ id }) => id)
				.sort(),
		).toEqual(wire.map(({ id }) => id).sort());
	});

	it.each(wire)(
		'sends $method $url',
		async ({ id, input, method, url, body }) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(new Response(null, { status: 204 }));
			const invoke = createPaycorOperation(
				id as PaycorOperationId,
			) as CorsairEndpoint<PaycorContext, unknown, unknown>;
			const context = {
				key: JSON.stringify(['production', TOKEN, SUBSCRIPTION]),
			} as PaycorContext;
			await expect(invoke(context, input)).resolves.toEqual({
				ok: true,
				status: 204,
			});
			expect(fetch).toHaveBeenCalledTimes(1);
			const [address, request] = fetch.mock.calls[0] ?? [];
			expect(address).toBe(`${HOST}${url}`);
			expect(request?.method).toBe(method);
			expect(new Headers(request?.headers).get('Authorization')).toBe(
				`Bearer ${TOKEN}`,
			);
			expect(
				new Headers(request?.headers).get('Ocp-Apim-Subscription-Key'),
			).toBe(SUBSCRIPTION);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(body);
		},
	);
});

describe('Paycor HCM contract', () => {
	it('carries the documented continuation token and include values on subsequent pages', async () => {
		const continuationToken = '00000004-0000-0000-6400-000000000000';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					hasMoreResults: true,
					continuationToken,
					records: [{ id: EMPLOYEE }],
				}),
			)
			.mockResolvedValueOnce(
				Response.json({ hasMoreResults: false, records: [] }),
			);
		const corsair = client();
		await expect(
			corsair.paycor.api.employees.list({
				legalEntityId: 501123,
				include: ['All'],
			}),
		).resolves.toMatchObject({
			hasMoreResults: true,
			continuationToken,
			records: [{ id: EMPLOYEE }],
		});
		await expect(
			corsair.paycor.api.employees.list({
				legalEntityId: 501123,
				include: ['All'],
				continuationToken,
			}),
		).resolves.toMatchObject({ hasMoreResults: false });
		const [first, next] = fetch.mock.calls.map(
			([url]) => new URL(url.toString()),
		);
		expect(first?.pathname).toBe('/v2/legalentities/501123/employees');
		expect(first?.searchParams.getAll('include')).toEqual(['All']);
		expect(next?.searchParams.get('continuationToken')).toBe(continuationToken);
	});

	it('sends a bare array to employee custom fields', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		const body = [
			{
				customFieldId: '7b64160b-0a3a-0000-0000-000014e00100',
				value: 'Division',
			},
		];
		await expect(
			client().paycor.api.employeeCustomFields.update({
				employeeId: EMPLOYEE,
				body,
			}),
		).resolves.toEqual({ ok: true, status: 200 });
		const [url, request] = fetch.mock.calls[0] ?? [];
		expect(url).toBe(`${HOST}/v1/employees/${EMPLOYEE}/customfields`);
		expect(request?.method).toBe('PUT');
		expect(JSON.parse(String(request?.body))).toEqual(body);
	});

	it('rejects a typo inside the array write before fetch', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const body = [
			{
				customFieldId: '7b64160b-0a3a-0000-0000-000014e00100',
				value: 'Division',
				valiu: 'West',
			},
		];
		await expect(
			client().paycor.api.employeeCustomFields.update({
				employeeId: EMPLOYEE,
				body,
			}),
		).rejects.toThrow(
			/body\.0: unrecognized input fields. Accepted fields: .*value/,
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('deletes the identified pay rate without a body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		const payrateId = '89610735-e570-0000-0000-000066000000';
		await expect(
			client().paycor.api.employeePayRates.delete({
				employeeId: EMPLOYEE,
				payrateId,
			}),
		).resolves.toEqual({ ok: true, status: 204 });
		expect(fetch).toHaveBeenCalledWith(
			`${HOST}/v1/employees/${EMPLOYEE}/payrates/${payrateId}`,
			expect.objectContaining({ method: 'DELETE', body: undefined }),
		);
	});

	it.each(['', ' '])(
		'retains Paycor validation diagnostics for blank personal fields (%j)',
		async (blank) => {
			jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						status: 400,
						code: 'VALIDATION',
						message: 'The supplied personal data is invalid.',
						errors: [
							{ field: 'socialSecurityNumber', message: 'Value is required.' },
						],
					},
					{ status: 400 },
				),
			);
			await expect(
				client().paycor.api.employees.updatePersonalData({
					employeeId: EMPLOYEE,
					firstName: blank,
					socialSecurityNumber: blank,
				}),
			).rejects.toThrow(
				'Paycor HTTP 400: VALIDATION: The supplied personal data is invalid. | socialSecurityNumber: Value is required.',
			);
		},
	);

	it('retains Retry-After without waiting out a long limit window', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Rate limit is exceeded. Try again later.' },
					{ status: 429, headers: { 'retry-after': '60' } },
				),
			);
		await expect(
			client().paycor.api.employees.get({ employeeId: EMPLOYEE }),
		).rejects.toMatchObject({ status: 429, retryAfter: 60_000 });
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('refreshes a named sandbox activation and saves the replacement refresh token', async () => {
		const testDb = createTestDatabase();
		try {
			await createIntegrationAndAccount(testDb.db, 'paycor', 'harbor');
			const corsair = createCorsair({
				plugins: [paycor({ environment: 'sandbox' })],
				database: testDb.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.paycor.issue_new_dek();
			const tenant = corsair.withTenant('harbor').paycor;
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_client_id('mock-client-id');
			await tenant.keys.set_client_secret('mock-client-secret');
			await tenant.keys.set_refresh_token('mock-original-refresh');
			await tenant.keys.set_subscription_key(SUBSCRIPTION);
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({
						access_token: TOKEN,
						refresh_token: 'mock-rotated-refresh',
						expires_in: 600,
						token_type: 'Bearer',
					}),
				)
				.mockResolvedValueOnce(
					Response.json({
						id: EMPLOYEE,
						socialSecurityNumber: '999-01-2345',
						birthDate: '1992-01-27',
						directDeposit: {
							accountNumber: '0000001234567',
							routingNumber: '011000015',
						},
					}),
				);
			await expect(
				tenant.api.employees.get({ employeeId: EMPLOYEE }),
			).resolves.toEqual({
				id: EMPLOYEE,
				birthDate: '1992-01-27',
				directDeposit: {},
			});
			expect(fetch.mock.calls[0]?.[0]).toBe(
				'https://apis-sandbox.paycor.com/v1/authenticationsupport/retrieveAccessTokenWithRefreshToken',
			);
			expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
				client_id: 'mock-client-id',
				client_secret: 'mock-client-secret',
				refresh_token: 'mock-original-refresh',
			});
			expect(fetch.mock.calls[1]?.[0]).toBe(
				`https://apis-sandbox.paycor.com/v2/employees/${EMPLOYEE}`,
			);
			await expect(tenant.keys.get_refresh_token()).resolves.toBe(
				'mock-rotated-refresh',
			);
		} finally {
			testDb.cleanup();
		}
	});
});
