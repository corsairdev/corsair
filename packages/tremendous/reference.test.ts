import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tremendousEndpointsNested as endpoints } from './endpoints/catalog';
import {
	getTremendousInputSchema,
	getTremendousOutputSchema,
} from './endpoints/openapi-schema';
import type { TremendousContext } from './index';
import { tremendous } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const rewardOrder = {
	external_id: 'reward-2026-001',
	payment: { funding_source_id: 'BALANCE' },
	reward: {
		products: ['OKMHM2X2OHYV'],
		value: { denomination: 10, currency_code: 'USD' as const },
		recipient: { name: 'Alex Smith', email: 'alex@example.com' },
		delivery: { method: 'EMAIL' as const },
	},
};
const reward = {
	id: '2V3PCCL7QXDA',
	value: { denomination: 10, currency_code: 'USD' as const },
	delivery: { method: 'EMAIL', status: 'SCHEDULED' },
};
const order = {
	orders: [
		{ id: 'QOSQ1F54C6B0', external_id: 'reward-2026-001', rewards: [reward] },
	],
};
const invoice = {
	invoice: {
		id: 'PPS-26873',
		amount: 50.35,
		status: 'DELETED',
		created_at: '2021-04-06T20:05:01Z',
		paid_at: null,
	},
};

function result(body: unknown, status = 200) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
function context(): TremendousContext {
	return {
		key: 'mock-reward-token',
		options: {},
		endpoints: {},
		db: {},
		$getAccountId: async () => 'test-account',
	} as unknown as TremendousContext;
}

it('uses the documented order offset and selects Testflight from an API key prefix', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(result(order))
		.mockResolvedValueOnce(result({ orders: [] }));
	const c = createCorsair({ plugins: [tremendous({ key: 'TEST_mock-only' })] });
	await expect(
		c.tremendous.api.orders.list({ offset: 0, limit: 1 }),
	).resolves.toEqual(order);
	await c.tremendous.api.orders.list({ offset: 1, limit: 1 });
	expect(
		fetcher.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			new Headers(init?.headers).get('Authorization'),
		]),
	).toEqual([
		[
			'https://testflight.tremendous.com/api/v2/orders?offset=0&limit=1',
			'GET',
			'Bearer TEST_mock-only',
		],
		[
			'https://testflight.tremendous.com/api/v2/orders?offset=1&limit=1',
			'GET',
			'Bearer TEST_mock-only',
		],
	]);
});

it('prefers stored API key and environment and falls back field by field for the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tremendous');
		const c = createCorsair({
			plugins: [tremendous({ key: 'mock-default', environment: 'sandbox' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.tremendous;
		await keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(result({ products: [] }))
			.mockResolvedValueOnce(result({ products: [] }))
			.mockResolvedValueOnce(result({ products: [] }));
		expect(await keys.get_api_key()).toBeNull();
		await c.tremendous.api.products.list({});
		await keys.set_api_key('mock-stored');
		await keys.set_environment('production');
		await c.tremendous.api.products.list({});
		await keys.set_environment(null);
		await c.tremendous.api.products.list({});
		expect(
			fetcher.mock.calls.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('Authorization'),
			]),
		).toEqual([
			[
				'https://testflight.tremendous.com/api/v2/products',
				'Bearer mock-default',
			],
			['https://api.tremendous.com/api/v2/products', 'Bearer mock-stored'],
			[
				'https://testflight.tremendous.com/api/v2/products',
				'Bearer mock-stored',
			],
		]);
	} finally {
		db.cleanup();
	}
});

it('sends the single-reward body, keeping the external id on the wire', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(result({ order: order.orders[0] }, 201));
	await expect(
		endpoints.orders.create(context(), rewardOrder),
	).resolves.toMatchObject({ order: { external_id: 'reward-2026-001' } });
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.tremendous.com/api/v2/orders');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(rewardOrder);
});

it('deletes the invoice via the documented invoice path', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(result(invoice));
	await expect(
		endpoints.invoices.delete(context(), { id: 'PPS-26873' }),
	).resolves.toEqual(invoice);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.tremendous.com/api/v2/invoices/PPS-26873',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it('rejects an unknown field nested in a reward before any request', async () => {
	await expect(
		endpoints.orders.create(context(), {
			...rewardOrder,
			reward: {
				...rewardOrder.reward,
				recipient: {
					...rewardOrder.reward.recipient,
					emali: 'alex@example.com',
				},
			},
		} as never),
	).rejects.toThrow(/recipient: 1 unknown field/);
});

it.each(['', ' ', '-'])(
	'keeps the provider reason intact when name and phone are %j',
	async (value) => {
		const vendor = {
			error: {
				message: 'The recipient has an invalid name or phone number.',
				payload: {},
			},
		};
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(result(vendor, 400));
		await expect(
			endpoints.orders.create(context(), {
				...rewardOrder,
				reward: {
					...rewardOrder.reward,
					recipient: {
						...rewardOrder.reward.recipient,
						name: value,
						phone: value,
					},
				},
			}),
		).rejects.toThrow(
			'Tremendous 400: The recipient has an invalid name or phone number.',
		);
	},
);

it('returns a completed status and scrubs issuance links on an unexpected order response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		result(
			[
				{
					private_key: 'mock-secret',
					delivery: { link: 'https://reward.tremendous.com/mock-reward' },
				},
			],
			201,
		),
	);
	await expect(
		endpoints.orders.create(context(), rewardOrder),
	).resolves.toEqual({ success: true, status: 201, body: [{ delivery: {} }] });
});

it('downloads a completed report through the core downloader', async () => {
	const url = 'https://example.com/report.csv?X-Amz-Signature=mock';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			result({ report: { id: '2V3PCCL7QXDA', status: 'COMPLETED', url } }),
		);
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url,
		bytes: new Uint8Array([65, 44, 66, 10]),
		contentType: 'text/csv',
	});
	const report = await endpoints.reports.get(context(), { id: '2V3PCCL7QXDA' });
	expect(report).toMatchObject({
		report: { id: '2V3PCCL7QXDA' },
		file: { byteLength: 4, contentType: 'text/csv' },
	});
	expect(report).not.toHaveProperty('report.url');
	expect(downloadPublicFile).toHaveBeenCalledWith(url);
});

const examples = require('./reference-examples.json') as Record<
	string,
	unknown[]
>;
it.each(Object.entries(examples))(
	'%s accepts its published success examples',
	(id, bodies) => {
		for (const body of bodies)
			expect(getTremendousOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

it('accepts the same external order ID for the approval and rejection routes', () => {
	for (const id of ['orders.approve', 'orders.reject']) {
		expect(
			getTremendousInputSchema(id).safeParse({ id: 'reward-2026-001' }).success,
		).toBe(true);
	}
});
