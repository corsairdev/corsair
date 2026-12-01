import { Buffer } from 'node:buffer';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	MX_RATE_LIMIT_CONFIG,
	MX_TECHNOLOGIES_API_VERSION,
	makeMXTechnologiesRequest,
} from './client';
import { MXTechnologiesOperationDefinitions } from './endpoints/runtime';

const credentials = JSON.stringify({
	clientId: 'mx-client-test',
	apiKey: 'mx-api-key-test',
});

describe('MX Platform API client', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	test('uses Basic credentials, the configured environment, and the required version headers', async () => {
		const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ user: { guid: 'USR-test' } }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await makeMXTechnologiesRequest('/users/{user_identifier}', credentials, {
			method: 'GET',
			environment: 'production',
			path: { user_identifier: 'USR/a?b' },
		});

		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe('https://api.mx.com/users/USR%2Fa%3Fb');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(
			`Basic ${Buffer.from('mx-client-test:mx-api-key-test', 'utf8').toString('base64')}`,
		);
		expect(headers.get('Accept')).toBe('application/json');
		expect(headers.get('Accept-Version')).toBe(MX_TECHNOLOGIES_API_VERSION);
		expect(headers.get('Content-Type')).toBeNull();
	});

	test('sends JSON bodies and documented custom headers without logging the body', async () => {
		const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ user: { guid: 'USR-test' } }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		const privateBody = { user: { email: 'mx-user@mx.test' } };

		await makeMXTechnologiesRequest('/users', credentials, {
			method: 'POST',
			body: privateBody,
			headers: { 'MX-Skip-Webhook': 'true' },
		});

		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe('https://int-api.mx.com/users');
		expect(new Headers(init?.headers).get('Accept-Version')).toBe('v20260929');
		expect(new Headers(init?.headers).get('Content-Type')).toBe(
			'application/json',
		);
		expect(new Headers(init?.headers).get('MX-Skip-Webhook')).toBe('true');
		expect(init?.body).toBe(JSON.stringify(privateBody));
	});

	test('serializes institution and transaction includes[] opt-ins at the fetch boundary', async () => {
		const fetchMock = jest.spyOn(global, 'fetch').mockImplementation(
			async () =>
				new Response('{}', {
					headers: { 'Content-Type': 'application/json' },
				}),
		);
		const cases: { expectedUrl: string; run: () => Promise<unknown> }[] = [
			{
				expectedUrl:
					'https://int-api.mx.com/institutions?includes%5B%5D=logos&includes%5B%5D=urls',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.institutionsListInstitutions;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							query: { includes: ['logos', 'urls'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/institutions/mxbank?includes%5B%5D=logos&includes%5B%5D=urls',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.institutionsReadInstitution;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: { institution_identifier: 'mxbank' },
							query: { includes: ['logos', 'urls'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/transactions?includes%5B%5D=merchant&includes%5B%5D=counterparties',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsListTransactions;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: { user_identifier: 'USR-test' },
							query: { includes: ['merchant', 'counterparties'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/accounts/ACT-test/transactions?includes%5B%5D=category&includes%5B%5D=feed',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccount;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: { user_identifier: 'USR-test', account_guid: 'ACT-test' },
							query: { includes: ['category', 'feed'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/members/MBR-test/accounts/ACT-test/transactions?includes%5B%5D=merchant&includes%5B%5D=set_by',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccountPerMember;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: {
								user_identifier: 'USR-test',
								member_identifier: 'MBR-test',
								account_identifier: 'ACT-test',
							},
							query: { includes: ['merchant', 'set_by'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/members/MBR-test/transactions?includes%5B%5D=counterparties&includes%5B%5D=merchant',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsListTransactionsByMember;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: {
								user_identifier: 'USR-test',
								member_identifier: 'MBR-test',
							},
							query: { includes: ['counterparties', 'merchant'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/tags/TAG-test/transactions?includes%5B%5D=feed&includes%5B%5D=set_by',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsListTransactionsByTag;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: { user_identifier: 'USR-test', tag_guid: 'TAG-test' },
							query: { includes: ['feed', 'set_by'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/transactions/TRN-test?includes%5B%5D=category&includes%5B%5D=merchant',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsReadTransaction;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: { user_guid: 'USR-test', transaction_guid: 'TRN-test' },
							query: { includes: ['category', 'merchant'] },
						}),
					});
				},
			},
			{
				expectedUrl:
					'https://int-api.mx.com/users/USR-test/members/MBR-test/accounts/ACT-test/transactions/TRN-test?includes%5B%5D=counterparties&includes%5B%5D=feed',
				run: () => {
					const definition =
						MXTechnologiesOperationDefinitions.transactionsReadTransactionByAccount;
					return makeMXTechnologiesRequest(definition.route, credentials, {
						method: definition.method,
						environment: 'integration',
						...definition.requestOptions({
							path: {
								user_identifier: 'USR-test',
								member_identifier: 'MBR-test',
								account_identifier: 'ACT-test',
								transaction_identifier: 'TRN-test',
							},
							query: { includes: ['counterparties', 'feed'] },
						}),
					});
				},
			},
		];

		for (const testCase of cases) {
			fetchMock.mockClear();
			await testCase.run();
			const [url] = fetchMock.mock.calls[0] ?? [];
			expect(String(url)).toBe(testCase.expectedUrl);
		}
	});

	test('leaves queries without include opt-ins unchanged', async () => {
		const fetchMock = jest.spyOn(global, 'fetch').mockImplementation(
			async () =>
				new Response('{}', {
					headers: { 'Content-Type': 'application/json' },
				}),
		);
		const institutions =
			MXTechnologiesOperationDefinitions.institutionsListInstitutions;
		await makeMXTechnologiesRequest(institutions.route, credentials, {
			method: institutions.method,
			environment: 'integration',
			...institutions.requestOptions({ query: { page: 2 } }),
		});
		const [institutionUrl] = fetchMock.mock.calls[0] ?? [];
		expect(String(institutionUrl)).toBe(
			'https://int-api.mx.com/institutions?page=2',
		);

		fetchMock.mockClear();
		const transactions =
			MXTechnologiesOperationDefinitions.transactionsListTransactions;
		await makeMXTechnologiesRequest(transactions.route, credentials, {
			method: transactions.method,
			environment: 'integration',
			...transactions.requestOptions({
				path: { user_identifier: 'USR-test' },
				query: { page: 3, records_per_page: 10 },
			}),
		});
		const [transactionUrl] = fetchMock.mock.calls[0] ?? [];
		expect(String(transactionUrl)).toBe(
			'https://int-api.mx.com/users/USR-test/transactions?page=3&records_per_page=10',
		);
	});

	test('fails before network access when either credential is missing or malformed', async () => {
		const fetchMock = jest.spyOn(global, 'fetch');

		await expect(
			makeMXTechnologiesRequest('/users', '', { method: 'GET' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			makeMXTechnologiesRequest('/users', JSON.stringify({ apiKey: 'key' }), {
				method: 'GET',
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	test('sanitizes MX error messages, bodies, and request payloads while retaining status', async () => {
		const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					error: {
						message: 'Invalid email mx-user@mx.test for account 12345678',
						status: 'unprocessable_entity',
						type: 'unprocessable_entity_error',
					},
				}),
				{
					status: 422,
					headers: { 'Content-Type': 'application/json' },
				},
			),
		);

		// `unknown` is needed because a rejected transport value has no static error type.
		const caught: unknown = await makeMXTechnologiesRequest(
			'/users',
			credentials,
			{
				method: 'POST',
				body: {
					user: { email: 'mx-user@mx.test', account_number: '12345678' },
				},
			},
		).catch((error: unknown) => error);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError))
			throw new Error('Expected sanitized MX ApiError');
		expect(caught.status).toBe(422);
		expect(caught.message).toBe('MX Platform API request failed with HTTP 422');
		expect(JSON.stringify(caught.request)).not.toContain('mx-user@mx.test');
		expect(JSON.stringify(caught.request)).not.toContain('12345678');
		expect(JSON.stringify(caught.body)).not.toContain('mx-user@mx.test');
		expect(JSON.stringify(caught.body)).not.toContain('12345678');
		expect(JSON.stringify(caught.request)).not.toContain('mx-api-key-test');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	test('returns bounded statement PDFs as a validated base64 binary result', async () => {
		const bytes = Uint8Array.from([0x25, 0x50, 0x44, 0x46]);
		const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(
			new Response(bytes, {
				status: 200,
				headers: { 'Content-Type': 'application/pdf' },
			}),
		);

		const result = await makeMXTechnologiesRequest(
			'/users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}.pdf',
			credentials,
			{
				method: 'GET',
				path: {
					user_identifier: 'USR-test',
					member_identifier: 'MBR-test',
					statement_guid: 'STM-test',
				},
				responseType: 'binary',
			},
		);

		expect(result).toEqual({
			kind: 'binary',
			contentType: 'application/pdf',
			base64: Buffer.from(bytes).toString('base64'),
			byteLength: bytes.byteLength,
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	test('extracts Retry-After for the 429 handler without transport retries', async () => {
		const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					error: { message: 'Too many requests', status: 'too_many_requests' },
				}),
				{
					status: 429,
					headers: {
						'Content-Type': 'application/json',
						'Retry-After': '4',
					},
				},
			),
		);
		expect(MX_RATE_LIMIT_CONFIG).toMatchObject({
			enabled: true,
			maxRetries: 0,
		});

		// `unknown` is needed because a rejected transport value has no static error type.
		const caught: unknown = await makeMXTechnologiesRequest(
			'/institutions',
			credentials,
			{
				method: 'GET',
			},
		).catch((error: unknown) => error);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError))
			throw new Error('Expected sanitized MX rate-limit error');
		expect(caught.status).toBe(429);
		expect(caught.retryAfter).toBe(4000);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
