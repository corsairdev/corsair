import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { spendeskEndpointsNested as endpoints } from './endpoints/catalog';
import type { SpendeskContext } from './index';
import { spendesk } from './index';

const credential = 'mock-client-id:mock-client-secret';
const companyId = 'olal1n9o5bsbyb';
const production = 'https://public-api.spendesk.com';
const demo = 'https://public-api.demo.spendesk.com';

const wallet = {
	id: companyId,
	name: 'Advanced Consulting',
	status: 'active',
	currency: 'EUR',
	totalAmount: 1000000,
	totalAvailableAmount: 578567,
	totalAllocatedAmount: 421433,
	allocatedOnCards: {
		subscriptionAmount: 300200,
		physicalAmount: 0,
		singlePurchaseAmount: 121233,
		totalAllocatedAmount: 421433,
	},
	scheduledTransfersAmount: {
		scheduledExpenseClaimsAmount: 0,
		scheduledInvoicesAmount: 0,
		totalScheduledTransferAmount: 0,
	},
};
const basic = (value: string) =>
	`Basic ${Buffer.from(value).toString('base64')}`;

function response(
	data: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(data === undefined ? null : JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}
function token(value: string) {
	return response({
		access_token: value,
		expires_in: 3600,
		token_type: 'Bearer',
	});
}
function context(): SpendeskContext {
	return {
		key: 'mock-access',
		options: {},
		endpoints: {},
		db: {},
		$getAccountId: async () => 'test-account',
	} as unknown as SpendeskContext;
}

it('mints a Basic-authenticated demo token and reuses it for Bearer calls', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token('mock-access'))
		.mockResolvedValueOnce(response(wallet))
		.mockResolvedValueOnce(response(wallet));
	const c = createCorsair({
		plugins: [spendesk({ key: credential, environment: 'demo', companyId })],
	});
	await expect(c.spendesk.api.wallet.getSummary({})).resolves.toEqual(wallet);
	await expect(c.spendesk.api.wallet.getSummary({})).resolves.toEqual(wallet);
	expect(
		fetcher.mock.calls.map(([target, init]) => [
			String(target),
			init?.method,
			new Headers(init?.headers).get('Authorization'),
			new Headers(init?.headers).get('X-Company-Id'),
		]),
	).toEqual([
		[`${demo}/v1/auth/token`, 'POST', basic(credential), null],
		[`${demo}/v1/wallet-summary`, 'GET', 'Bearer mock-access', companyId],
		[`${demo}/v1/wallet-summary`, 'GET', 'Bearer mock-access', companyId],
	]);
});

it('prefers stored credential, environment and company with per-field fallback for the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'spendesk');
		const c = createCorsair({
			plugins: [spendesk({ key: credential, environment: 'demo', companyId })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.spendesk;
		await keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('mock-option-token'))
			.mockResolvedValueOnce(response(wallet))
			.mockResolvedValueOnce(token('mock-stored-token'))
			.mockResolvedValueOnce(response(wallet))
			.mockResolvedValueOnce(token('mock-demo-stored-token'))
			.mockResolvedValueOnce(response(wallet));
		expect(await keys.get_api_key()).toBeNull();
		await c.spendesk.api.wallet.getSummary({});
		await keys.set_api_key('mock-stored-id:mock-stored-secret');
		await keys.set_environment('production');
		await keys.set_company_id('7j6mvn11rqf7j5');
		await c.spendesk.api.wallet.getSummary({});
		await keys.set_environment(null);
		await keys.set_company_id(null);
		await c.spendesk.api.wallet.getSummary({});
		expect(
			fetcher.mock.calls.map(([target, init]) => [
				String(target),
				new Headers(init?.headers).get('Authorization'),
				new Headers(init?.headers).get('X-Company-Id'),
			]),
		).toEqual([
			[`${demo}/v1/auth/token`, basic(credential), null],
			[`${demo}/v1/wallet-summary`, 'Bearer mock-option-token', companyId],
			[
				`${production}/v1/auth/token`,
				basic('mock-stored-id:mock-stored-secret'),
				null,
			],
			[
				`${production}/v1/wallet-summary`,
				'Bearer mock-stored-token',
				'7j6mvn11rqf7j5',
			],
			[
				`${demo}/v1/auth/token`,
				basic('mock-stored-id:mock-stored-secret'),
				null,
			],
			[`${demo}/v1/wallet-summary`, 'Bearer mock-demo-stored-token', companyId],
		]);
	} finally {
		db.cleanup();
	}
});

it('creates and deletes a cost centre with the exact documented body and URL', async () => {
	const costCenterId = 'bc9cef35-401d-4ea4-b384-ed725e6685cf';
	const data = { name: 'Marketing', owner: '7j6mvn11rqf7j5', coOwnerIds: [] };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ id: costCenterId, ...data }, 201))
		.mockResolvedValueOnce(response(undefined, 204));
	await expect(
		endpoints.costCenters.create(context(), data),
	).resolves.toMatchObject({ id: costCenterId });
	await expect(
		endpoints.costCenters.delete(context(), { costCenterId }),
	).resolves.toEqual({ success: true, status: 204 });
	const [target, init] = fetcher.mock.calls[0] ?? [];
	expect(String(target)).toBe(
		'https://public-api.spendesk.com/v1/cost-centers',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(data);
	const [deleteTarget, deleteInit] = fetcher.mock.calls[1] ?? [];
	expect(String(deleteTarget)).toBe(
		'https://public-api.spendesk.com/v1/cost-centers/bc9cef35-401d-4ea4-b384-ed725e6685cf',
	);
	expect(deleteInit?.method).toBe('DELETE');
});

it('uses the next page number from a wallet-load response', async () => {
	const first = {
		data: [
			{
				id: 'wl_36',
				createdAt: '2024-11-22T08:49:04.509Z',
				currency: 'EUR',
				amount: 12300,
				type: 'wireTransfer',
			},
		],
		meta: { pagination: { page: 1, pageSize: 1, totalPages: 2 } },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(first))
		.mockResolvedValueOnce(
			response({
				data: [],
				meta: { pagination: { page: 2, pageSize: 1, totalPages: 2 } },
			}),
		);
	await expect(
		endpoints.wallet.listLoads(context(), { page: 1, pageSize: 1 }),
	).resolves.toEqual(first);
	await endpoints.wallet.listLoads(context(), {
		page: first.meta.pagination.page + 1,
		pageSize: 1,
	});
	expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
		'https://public-api.spendesk.com/v1/wallet-loads?page=1&pageSize=1',
		'https://public-api.spendesk.com/v1/wallet-loads?page=2&pageSize=1',
	]);
});

it.each(['', ' ', '-'])(
	'preserves the vendor error when supplier fields contain only %j',
	async (value) => {
		const source = {
			errors: [
				{
					code: 'BAD_REQUEST_INCORRECT_OR_MISSING_FIELD',
					detail: 'The name is empty or invalid.',
					source: 'name',
				},
			],
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(source, 400));
		await expect(
			endpoints.suppliers.update(context(), {
				id: '7j6mvn11rqf7j5',
				name: value,
				bankInfo: { accountNumber: value },
			}),
		).rejects.toMatchObject({
			status: 400,
			message:
				'Spendesk 400: The name is empty or invalid. (BAD_REQUEST_INCORRECT_OR_MISSING_FIELD)',
		} satisfies Partial<ApiError>);
	},
);

it('returns the provider status and a scrubbed body if a supplier write landed with an unexpected response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				[
					{
						bankInfo: { iban: 'DE123456789' },
						callbackUrl: 'https://example.com/webhook?token=mock',
					},
				],
				207,
			),
		);
	await expect(
		endpoints.suppliers.update(context(), {
			id: '7j6mvn11rqf7j5',
			name: 'Advanced Consulting',
		}),
	).resolves.toEqual({ success: true, status: 207, body: [{}] });
});

it('reads the documented rate limit reset seconds and retries only within the wait budget', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				{
					errors: [
						{
							code: 'TOO_MANY_REQUESTS',
							detail: 'Too many requests',
							source: 'wallet-summary',
						},
					],
				},
				429,
				{ 'x-ratelimit-reset': '0' },
			),
		)
		.mockResolvedValueOnce(response(wallet))
		.mockResolvedValueOnce(response({}, 429, { 'x-ratelimit-reset': '80' }));
	await expect(endpoints.wallet.getSummary(context(), {})).resolves.toEqual(
		wallet,
	);
	await expect(
		endpoints.wallet.getSummary(context(), {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 80_000 });
	expect(fetcher).toHaveBeenCalledTimes(3);
});
