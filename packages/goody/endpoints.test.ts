import { createHmac, randomBytes } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	GOODY_API_BASE,
	GOODY_SANDBOX_API_BASE,
	GoodyAPIError,
	makeGoodyRequest,
} from './client';
import { GoodyValidationError } from './endpoints/helpers';
import { errorHandlers } from './error-handlers';
import type { GoodyContext } from './index';
import {
	goody,
	goodyEndpointMeta,
	goodyEndpointSchemas,
	goodyWebhookSchemas,
	verifyGoodyWebhookSignature,
} from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.Mock;
const mockLogEvent = logEventFromContext as jest.Mock;

const mockCtx = {
	key: 'goody-test-api-key',
	options: { authType: 'api_key' },
	$getAccountId: async () => 'test-account-id',
	database: undefined,
	endpoints: {},
} as GoodyContext;

const sampleImage = {
	url: 'https://assets.ongoody.com/cards/222.png?format=png',
	width: 800,
	height: 1130,
};

const sampleBrand = {
	id: '7141fe00-a619-41c5-ac6a-b54342412f6d',
	name: 'Cookie Company',
	logo_image: null,
	shipping_price: 1000,
	free_shipping_minimum: null,
	commerce_revshare_excluded: false,
	brand_values: ['Female Founded'],
	brand_sets: null,
};

const sampleProduct = {
	id: 'e2b9f659-e01e-430b-aa16-14a22158cd36',
	name: 'Craft Coffee Kit',
	brand: sampleBrand,
	subtitle: 'Single-origin pour over kit',
	subtitle_short: 'Pour over kit',
	recipient_description: null,
	variants_label: 'Roast',
	variants_num_selectable: 1,
	variants: [
		{
			id: '11111111-1111-4111-8111-111111111111',
			name: 'Medium',
			image_large: null,
			subtitle: null,
		},
	],
	variant_groups: [],
	images: [
		{
			id: '22222222-2222-4222-8222-222222222222',
			image_large: sampleImage,
		},
	],
	price: 4500,
	price_is_variable: false,
	price_min: null,
	price_max: null,
	categories: [
		{
			id: '33333333-3333-4333-8333-333333333333',
			name: 'Food & Drink',
			sets: ['categories'],
			subcategories: [
				{
					id: '44444444-4444-4444-8444-444444444444',
					name: 'Coffee & Tea',
				},
			],
		},
	],
	restricted_states: [],
	attributes: [{ label: 'Origin', content: 'Colombia' }],
	status: 'active' as const,
	updated_at: '2026-06-03T12:24:04Z',
};

const sampleCart = {
	id: '1d2b284b-9a88-4ea1-8b0b-1ca983d214c9',
	items: [
		{
			id: '9acd31ae-a9bd-43e4-9b7d-dd6ace754184',
			quantity: 1,
			product: {
				id: sampleProduct.id,
				name: sampleProduct.name,
				brand: {
					id: sampleBrand.id,
					name: sampleBrand.name,
				},
			},
		},
	],
};

const sampleSender = {
	first_name: 'Test',
	last_name: 'User',
	email: 'sender@ongoody.com',
};

const sampleOrder = {
	id: 'e3d4235a-9367-4bff-a0dd-a9339784cac2',
	recipient_first_name: 'Alena',
	recipient_last_name: 'Kenter',
	recipient_email: 'alena@ongoody.com',
	status: 'created' as const,
	individual_gift_link: 'https://gifts.ongoody.com/gift/MAWESE8CCGYUEHZB',
	cart: sampleCart,
	cart_selections: null,
	shipments: [
		{
			id: '55555555-5555-4555-8555-555555555555',
			status: 'pending' as const,
			brand_name: 'Cookie Company',
			tracking_carrier: null,
			tracking_number: null,
			tracking_url: null,
			shipped_at: null,
			delivered_at: null,
			delivery_eta: null,
		},
	],
	workspace_id: '7fb09027-7350-46bc-954a-ee9c2b4f5126',
	workspace_name: 'Test Team',
	expires_at: null,
	card_id: 'ffdb7f07-1d78-4e0c-ac3d-580394c9eea6',
	payment_method_id: null,
	message: 'Thank you!',
	thank_you_note: null,
	view_count_recipient: 0,
	is_swapped: false,
	order_batch_id: '93b36a7e-2de8-495c-8192-fc45be4c970e',
	amounts: {
		amount_product: 4500,
		amount_shipping: 1000,
		amount_processing_fee: 100,
		amount_credit_applied: null,
		amount_pre_tax_total: 5600,
		amount_tax: null,
		amount_total: null,
		amount_global_relay_cost: null,
	},
	event_times: {
		created_at: '2026-06-03T12:24:10Z',
		notified_at: null,
		opened_at: null,
		accepted_at: null,
		pending_payment_at: null,
		paid_at: null,
		shipped_at: null,
		delivered_at: null,
	},
	original_cart: null,
	original_amounts: null,
	sender: sampleSender,
	payment_link: null,
	reference_id: 'DRKRUKB5XGWRB7VRKNZBWN',
	funding_source: 'workspace_balance',
};

const sampleRecipient = {
	first_name: 'Alena',
	last_name: 'Kenter',
	email: 'alena@ongoody.com',
};

const sampleOrderBatch = {
	id: '93b36a7e-2de8-495c-8192-fc45be4c970e',
	send_status: 'complete' as const,
	from_name: 'John',
	message: 'Thank you!',
	orders_count: 1,
	orders_preview: [sampleOrder],
	recipients_count: 1,
	recipients_preview: [sampleRecipient],
	cart: sampleCart,
	is_scheduled_send: false,
	scheduled_send_on: null,
	expires_at: null,
	send_method: 'link_multiple_custom_list' as const,
	batch_name: 'Alena Kenter',
	card_id: 'ffdb7f07-1d78-4e0c-ac3d-580394c9eea6',
	payment_method_id: null,
	sender: sampleSender,
	workspace_id: '7fb09027-7350-46bc-954a-ee9c2b4f5126',
	workspace_name: 'Test Team',
	reference_id: '61Q2FSAHYYISJRZDHQXGYTBU',
	customer_reference_id: 'crm-deal-42',
	funding_source: 'workspace_balance',
};

const sampleOrderBatchPrice = {
	cart_price: {
		price_product: 4500,
		price_shipping: 1000,
		price_processing_fee: 100,
		price_pre_tax: 5600,
		price_est_tax_low: 0,
		price_est_tax_high: 560,
		price_est_total_low: 5600,
		price_est_total_high: 6160,
	},
	total_price: {
		recipients: 2,
		est_group_total_low: 11200,
		est_group_total_high: 12320,
	},
};

const sampleCard = {
	id: '9f6a0a5e-bbd5-4bb6-bd6d-c6eaab586522',
	image: sampleImage,
	image_thumb: {
		url: 'https://assets.ongoody.com/cards/222.png?width=200&format=png',
		width: 200,
		height: 283,
	},
	occasions: ['Congratulations', 'Onboarding'],
};

const sampleCollection = {
	id: '7f50f2ba-e070-4e33-a107-3ddfe4c771dc',
	workspace_id: '633e3b64-1ab4-4439-b44a-8c3a069cfd76',
	title: 'Office Favorites',
	is_published: true,
	published_price: null,
	product: null,
	published_version: {
		id: '3b6af2d7-74e3-4201-8dfc-88cfacbdde91',
		title: 'Office Favorites',
		subtitle: 'Curated treats',
		multiple_select_mode: 'disabled' as const,
		multiple_select_count: null,
		multiple_select_price: null,
		international_shipping_tier: 'standard',
		international_gift_cards_enabled: false,
		header_image: null,
		collection_categories: [
			{
				id: 'ed3c56cd-d90c-4815-8caf-fd4c79b7fd46',
				name: 'Treats & Sips',
				is_featured: true,
				position: 1,
				collection_products: [
					{
						id: 'a7fe8bd9-3023-4037-8cc4-60e141f00e62',
						product: sampleProduct,
					},
				],
			},
		],
	},
};

const samplePaymentMethod = {
	id: 'pm-1',
	name: 'Visa ending in 4242',
	cardholder_name: 'Jane Doe',
	balance: null,
};

const sampleCommercePaymentMethod = {
	id: '7e77b629-5ea9-4bd5-8191-a67a402ccd26',
	card_brand: 'mastercard',
	card_last_4: '4444',
	card_exp_month: 12,
	card_exp_year: 2034,
	cardholder_name: 'John Doe',
	created_at: '2026-06-03T12:24:05Z',
};

const sampleWorkspace = {
	id: '541e9673-649e-4977-8e8b-3cee52fd7b68',
	name: 'Workspace 1',
};

const sampleOrderActivity = {
	id: '2f7fda94-5e06-42a4-b856-010a83afe76d',
	order_status: 'opened' as const,
	created_at: '2026-06-03T12:24:10Z',
	order: sampleOrder,
};

describe('Goody plugin metadata and shape', () => {
	it('exposes all 21 documented REST endpoints and all 10 Svix webhooks', () => {
		const plugin = goody();
		const metaEntries = Object.entries(goodyEndpointMeta);
		expect(metaEntries).toHaveLength(21);
		expect(Object.keys(goodyEndpointSchemas).sort()).toEqual(
			metaEntries.map(([path]) => path).sort(),
		);

		const destructivePaths = new Set(['orderBatches.create', 'orders.cancel']);
		const writePaths = new Set([
			'orders.updateExpiration',
			'commerceUserPaymentMethods.create',
		]);

		for (const [path, info] of metaEntries) {
			if (destructivePaths.has(path)) {
				expect(info.riskLevel).toBe('destructive');
				expect('irreversible' in info && info.irreversible).toBe(true);
			} else if (writePaths.has(path)) {
				expect(info.riskLevel).toBe('write');
			} else {
				expect(info.riskLevel).toBe('read');
			}
		}

		expect(Object.keys(goodyWebhookSchemas)).toHaveLength(10);
		expect(Object.keys(goodyWebhookSchemas).sort()).toEqual([
			'orderBatches.completed',
			'orderBatches.created',
			'orders.canceled',
			'orders.created',
			'orders.delivered',
			'orders.giftAccepted',
			'orders.giftOpened',
			'orders.refunded',
			'orders.shipped',
			'orders.thankYouNoteAdded',
		]);
		expect(plugin.pluginWebhookMatcher).toBeDefined();
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});
});

type GoodyEndpointsTree = NonNullable<ReturnType<typeof goody>['endpoints']>;
type EndpointSeamCase = {
	name: string;
	operation: string;
	method: 'GET' | 'POST';
	path: string;
	call: (e: GoodyEndpointsTree) => Promise<unknown>;
	expectedQuery: Record<string, string | number | boolean> | undefined;
	expectedBody: Record<string, unknown> | undefined;
	response: unknown;
};

const CREATE_ORDER_BATCH_INPUT = {
	from_name: 'John',
	message: 'Thank you!',
	send_method: 'link_multiple_custom_list' as const,
	payment_method_id: null,
	workspace_id: null,
	card_id: 'ffdb7f07-1d78-4e0c-ac3d-580394c9eea6',
	recipients: [
		{ first_name: 'Alena', last_name: 'Kenter', email: 'alena@ongoody.com' },
	],
	cart: { items: [{ product_id: sampleProduct.id, quantity: 1 }] },
	customer_reference_id: 'crm-deal-42',
};

const CALC_PRICE_INPUT = {
	send_method: 'direct_send' as const,
	recipients: [
		{
			first_name: 'Alena',
			last_name: 'Kenter',
			email: 'alena@example.com',
			mailing_address: {
				first_name: 'Alena',
				last_name: 'Kenter',
				address_1: '140 E 55th St',
				address_2: '',
				city: 'New York',
				state: 'NY',
				postal_code: '10022',
				country: 'US',
			},
		},
	],
	cart: { items: [{ product_id: sampleProduct.id, quantity: 1 }] },
};

const COMMERCE_PM_INPUT = {
	cardholder_name: 'John Doe',
	commerce_end_user_id: 'user_123',
	payment_method_type: 'card' as const,
	interim_card_key: 'interim_abc',
	billing_address: {
		address_1: '123 Main St',
		address_2: 'Apt 4B',
		city: 'New York',
		state: 'NY',
		postal_code: '10001',
		country: 'US',
	},
	purchase_terms_acceptance: {
		accepted_at: '2026-11-23T18:04:00Z',
		notification_email: 'purchaser@example.com',
		ip_address: '203.0.113.7',
	},
};

const GOODY_ENDPOINT_CASES: readonly EndpointSeamCase[] = [
	{
		name: 'orderBatches.list',
		operation: 'goody.orderBatches.list',
		method: 'GET',
		path: '/v1/order_batches',
		call: (e) =>
			e.orderBatches.list(mockCtx, {
				page: 2,
				per_page: 25,
				customer_reference_id: 'crm-deal-42',
			}),
		expectedQuery: {
			page: 2,
			per_page: 25,
			customer_reference_id: 'crm-deal-42',
		},
		expectedBody: undefined,
		response: { data: [sampleOrderBatch], list_meta: { total_count: 1 } },
	},
	{
		name: 'orderBatches.get',
		operation: 'goody.orderBatches.get',
		method: 'GET',
		path: `/v1/order_batches/${sampleOrderBatch.id}`,
		call: (e) => e.orderBatches.get(mockCtx, { id: sampleOrderBatch.id }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleOrderBatch,
	},
	{
		name: 'orderBatches.create',
		operation: 'goody.orderBatches.create',
		method: 'POST',
		path: '/v1/order_batches',
		call: (e) => e.orderBatches.create(mockCtx, CREATE_ORDER_BATCH_INPUT),
		expectedQuery: undefined,
		expectedBody: CREATE_ORDER_BATCH_INPUT,
		response: sampleOrderBatch,
	},
	{
		name: 'orderBatches.calculatePrice',
		operation: 'goody.orderBatches.calculatePrice',
		method: 'POST',
		path: '/v1/order_batches/price',
		call: (e) => e.orderBatches.calculatePrice(mockCtx, CALC_PRICE_INPUT),
		expectedQuery: undefined,
		expectedBody: CALC_PRICE_INPUT,
		response: sampleOrderBatchPrice,
	},
	{
		name: 'orderBatches.getOrders',
		operation: 'goody.orderBatches.getOrders',
		method: 'GET',
		path: `/v1/order_batches/${sampleOrderBatch.id}/orders`,
		call: (e) =>
			e.orderBatches.getOrders(mockCtx, {
				id: sampleOrderBatch.id,
				page: 3,
				per_page: 50,
			}),
		expectedQuery: { page: 3, per_page: 50 },
		expectedBody: undefined,
		response: { data: [sampleOrder], list_meta: { total_count: 101 } },
	},
	{
		name: 'orderBatches.getRecipients',
		operation: 'goody.orderBatches.getRecipients',
		method: 'GET',
		path: `/v1/order_batches/${sampleOrderBatch.id}/recipients`,
		call: (e) =>
			e.orderBatches.getRecipients(mockCtx, {
				id: sampleOrderBatch.id,
				page: 2,
				per_page: 10,
			}),
		expectedQuery: { page: 2, per_page: 10 },
		expectedBody: undefined,
		response: { data: [sampleRecipient], list_meta: { total_count: 11 } },
	},
	{
		name: 'orders.list',
		operation: 'goody.orders.list',
		method: 'GET',
		path: '/v1/orders',
		call: (e) =>
			e.orders.list(mockCtx, {
				page: 2,
				per_page: 20,
				'created_at[after]': '2026-01-01T00:00:00Z',
				'created_at[before]': '2026-12-31T23:59:59Z',
			}),
		expectedQuery: {
			page: 2,
			per_page: 20,
			'created_at[after]': '2026-01-01T00:00:00Z',
			'created_at[before]': '2026-12-31T23:59:59Z',
		},
		expectedBody: undefined,
		response: { data: [sampleOrder], list_meta: { total_count: 25 } },
	},
	{
		name: 'orders.get',
		operation: 'goody.orders.get',
		method: 'GET',
		path: `/v1/orders/${sampleOrder.id}`,
		call: (e) => e.orders.get(mockCtx, { id: sampleOrder.id }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleOrder,
	},
	{
		name: 'orders.cancel',
		operation: 'goody.orders.cancel',
		method: 'POST',
		path: `/v1/orders/${sampleOrder.id}/cancel`,
		call: (e) => e.orders.cancel(mockCtx, { id: sampleOrder.id }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { ...sampleOrder, status: 'failed' },
	},
	{
		name: 'orders.updateExpiration',
		operation: 'goody.orders.updateExpiration',
		method: 'POST',
		path: `/v1/orders/${sampleOrder.id}/update_expiration`,
		call: (e) =>
			e.orders.updateExpiration(mockCtx, {
				id: sampleOrder.id,
				expiration: '2026-08-01T00:00:00Z',
			}),
		expectedQuery: undefined,
		expectedBody: { expiration: '2026-08-01T00:00:00Z' },
		response: { ...sampleOrder, expires_at: '2026-08-01T00:00:00Z' },
	},
	{
		name: 'brands.list',
		operation: 'goody.brands.list',
		method: 'GET',
		path: '/v1/brands',
		call: (e) =>
			e.brands.list(mockCtx, { page: 2, per_page: 50, country_code: 'CA' }),
		expectedQuery: { page: 2, per_page: 50, country_code: 'CA' },
		expectedBody: undefined,
		response: { data: [sampleBrand], list_meta: { total_count: 51 } },
	},
	{
		name: 'products.list',
		operation: 'goody.products.list',
		method: 'GET',
		path: '/v1/products',
		call: (e) =>
			e.products.list(mockCtx, {
				page: 2,
				per_page: 40,
				use_custom_catalog: true,
				country_code: 'US',
				custom_catalog_show_inactive: false,
			}),
		expectedQuery: {
			page: 2,
			per_page: 40,
			use_custom_catalog: true,
			country_code: 'US',
			custom_catalog_show_inactive: false,
		},
		expectedBody: undefined,
		response: { data: [sampleProduct], list_meta: { total_count: 41 } },
	},
	{
		name: 'products.get',
		operation: 'goody.products.get',
		method: 'GET',
		path: `/v1/products/${sampleProduct.id}`,
		call: (e) =>
			e.products.get(mockCtx, {
				id: sampleProduct.id,
				use_custom_catalog: true,
			}),
		expectedQuery: { use_custom_catalog: true },
		expectedBody: undefined,
		response: sampleProduct,
	},
	{
		name: 'paymentMethods.list',
		operation: 'goody.paymentMethods.list',
		method: 'GET',
		path: '/v1/payment_methods',
		call: (e) => e.paymentMethods.list(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { data: [samplePaymentMethod], list_meta: { total_count: 1 } },
	},
	{
		name: 'commerceUserPaymentMethods.create',
		operation: 'goody.commerceUserPaymentMethods.create',
		method: 'POST',
		path: '/v1/commerce_user_payment_methods',
		call: (e) =>
			e.commerceUserPaymentMethods.create(mockCtx, COMMERCE_PM_INPUT),
		expectedQuery: undefined,
		expectedBody: COMMERCE_PM_INPUT,
		response: sampleCommercePaymentMethod,
	},
	{
		name: 'workspaces.list',
		operation: 'goody.workspaces.list',
		method: 'GET',
		path: '/v1/workspaces',
		call: (e) => e.workspaces.list(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { data: [sampleWorkspace], list_meta: { total_count: 1 } },
	},
	{
		name: 'cards.list',
		operation: 'goody.cards.list',
		method: 'GET',
		path: '/v1/cards',
		call: (e) => e.cards.list(mockCtx, { page: 2, per_page: 20 }),
		expectedQuery: { page: 2, per_page: 20 },
		expectedBody: undefined,
		response: { data: [sampleCard], list_meta: { total_count: 21 } },
	},
	{
		name: 'collections.list',
		operation: 'goody.collections.list',
		method: 'GET',
		path: '/v1/collections',
		call: (e) =>
			e.collections.list(mockCtx, { page: 2, per_page: 10, published: true }),
		expectedQuery: { page: 2, per_page: 10, published: true },
		expectedBody: undefined,
		response: { data: [sampleCollection], list_meta: { total_count: 11 } },
	},
	{
		name: 'collections.get',
		operation: 'goody.collections.get',
		method: 'GET',
		path: `/v1/collections/${sampleCollection.id}`,
		call: (e) => e.collections.get(mockCtx, { id: sampleCollection.id }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleCollection,
	},
	{
		name: 'orderActivities.list',
		operation: 'goody.orderActivities.list',
		method: 'GET',
		path: '/v1/order_activities',
		call: (e) =>
			e.orderActivities.list(mockCtx, {
				page: 2,
				per_page: 30,
				after: '2026-01-01T00:00:00Z',
				before: '2026-06-30T00:00:00Z',
				statuses: 'created,opened,shipped',
			}),
		expectedQuery: {
			page: 2,
			per_page: 30,
			after: '2026-01-01T00:00:00Z',
			before: '2026-06-30T00:00:00Z',
			statuses: 'created,opened,shipped',
		},
		expectedBody: undefined,
		response: { data: [sampleOrderActivity], list_meta: { total_count: 31 } },
	},
	{
		name: 'currentUser.get',
		operation: 'goody.currentUser.get',
		method: 'GET',
		path: '/v1/me',
		call: (e) => e.currentUser.get(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { email: 'example@ongoody.com', public_app_id: null },
	},
];

describe('Goody public endpoints at the HTTP request seam', () => {
	const plugin = goody();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
		mockLogEvent.mockReset();
	});

	it('covers all 21 documented REST endpoints in the test table', () => {
		expect(GOODY_ENDPOINT_CASES).toHaveLength(21);
		expect(new Set(GOODY_ENDPOINT_CASES.map((c) => c.name)).size).toBe(21);
	});

	it.each(GOODY_ENDPOINT_CASES)(
		'$name sends $method $path with Bearer auth, expected query/body, retry config, and logs event',
		async (tc) => {
			mockRequest.mockResolvedValueOnce(tc.response);

			const result = await tc.call(endpoints);

			expect(result).toEqual(tc.response);
			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [cfg, reqOpts, extra] = mockRequest.mock.calls[0];
			expect(cfg.BASE).toBe(GOODY_API_BASE);
			expect(cfg.TOKEN).toBeUndefined();
			expect(cfg.HEADERS).toEqual({
				Accept: 'application/json',
				Authorization: 'Bearer goody-test-api-key',
			});
			expect(reqOpts).toEqual({
				method: tc.method,
				url: tc.path,
				body: tc.expectedBody,
				query: tc.expectedQuery,
				mediaType:
					tc.expectedBody !== undefined
						? 'application/json; charset=utf-8'
						: undefined,
			});
			expect(extra.rateLimitConfig.maxRetries).toBe(
				tc.method === 'GET' ? 3 : 0,
			);
			expect(mockLogEvent).toHaveBeenCalledWith(
				mockCtx,
				tc.operation,
				{},
				'completed',
			);
		},
	);

	it('routes requests to GOODY_SANDBOX_API_BASE when sandbox: true is configured', async () => {
		const sandboxCtx = {
			...mockCtx,
			options: { authType: 'api_key', sandbox: true },
		} as GoodyContext;
		mockRequest.mockResolvedValueOnce({ email: 'sandbox@ongoody.com' });

		await endpoints.currentUser.get(sandboxCtx, {});

		const [cfg] = mockRequest.mock.calls[0];
		expect(cfg.BASE).toBe(GOODY_SANDBOX_API_BASE);
	});
});

type GoodyWebhooksTree = NonNullable<ReturnType<typeof goody>['webhooks']>;
type WebhookSeamCase = {
	name: string;
	operation: string;
	eventType: string;
	match: (
		w: GoodyWebhooksTree,
		req: { headers: Record<string, string>; body: unknown },
	) => boolean;
	handle: (
		w: GoodyWebhooksTree,
		ctx: GoodyContext,
		req: {
			payload: unknown;
			headers: Record<string, string>;
			rawBody?: string;
			hubVerified?: boolean;
		},
	) => Promise<{
		success: boolean;
		statusCode?: number;
		data?: unknown;
		error?: string;
	}>;
	payload: Record<string, unknown>;
};

const WEBHOOK_CASES: readonly WebhookSeamCase[] = [
	{
		name: 'orderBatches.created',
		operation: 'goody.webhook.orderBatches.created',
		eventType: 'order_batch.created',
		match: (w, req) => w.orderBatches.created.match(req),
		handle: (w, ctx, req) => w.orderBatches.created.handler(ctx, req as never),
		payload: {
			event_type: 'order_batch.created',
			id: 'evt_ob_created',
			data: sampleOrderBatch,
		},
	},
	{
		name: 'orderBatches.completed',
		operation: 'goody.webhook.orderBatches.completed',
		eventType: 'order_batch.completed',
		match: (w, req) => w.orderBatches.completed.match(req),
		handle: (w, ctx, req) =>
			w.orderBatches.completed.handler(ctx, req as never),
		payload: {
			event_type: 'order_batch.completed',
			id: 'evt_ob_completed',
			data: sampleOrderBatch,
		},
	},
	{
		name: 'orders.created',
		operation: 'goody.webhook.orders.created',
		eventType: 'order.created',
		match: (w, req) => w.orders.created.match(req),
		handle: (w, ctx, req) => w.orders.created.handler(ctx, req as never),
		payload: {
			event_type: 'order.created',
			id: 'evt_ord_created',
			data: sampleOrder,
		},
	},
	{
		name: 'orders.giftOpened',
		operation: 'goody.webhook.orders.giftOpened',
		eventType: 'order.gift_opened',
		match: (w, req) => w.orders.giftOpened.match(req),
		handle: (w, ctx, req) => w.orders.giftOpened.handler(ctx, req as never),
		payload: {
			event_type: 'order.gift_opened',
			id: 'evt_ord_opened',
			data: { ...sampleOrder, status: 'opened' },
		},
	},
	{
		name: 'orders.giftAccepted',
		operation: 'goody.webhook.orders.giftAccepted',
		eventType: 'order.gift_accepted',
		match: (w, req) => w.orders.giftAccepted.match(req),
		handle: (w, ctx, req) => w.orders.giftAccepted.handler(ctx, req as never),
		payload: {
			event_type: 'order.gift_accepted',
			id: 'evt_ord_accepted',
			data: { ...sampleOrder, status: 'accepted' },
		},
	},
	{
		name: 'orders.thankYouNoteAdded',
		operation: 'goody.webhook.orders.thankYouNoteAdded',
		eventType: 'order.thank_you_note_added',
		match: (w, req) => w.orders.thankYouNoteAdded.match(req),
		handle: (w, ctx, req) =>
			w.orders.thankYouNoteAdded.handler(ctx, req as never),
		payload: {
			event_type: 'order.thank_you_note_added',
			id: 'evt_ord_ty',
			data: { ...sampleOrder, status: 'accepted', thank_you_note: 'Thanks!' },
		},
	},
	{
		name: 'orders.shipped',
		operation: 'goody.webhook.orders.shipped',
		eventType: 'order.shipped',
		match: (w, req) => w.orders.shipped.match(req),
		handle: (w, ctx, req) => w.orders.shipped.handler(ctx, req as never),
		payload: {
			event_type: 'order.shipped',
			id: 'evt_ord_shipped',
			data: { ...sampleOrder, status: 'shipped' },
		},
	},
	{
		name: 'orders.delivered',
		operation: 'goody.webhook.orders.delivered',
		eventType: 'order.delivered',
		match: (w, req) => w.orders.delivered.match(req),
		handle: (w, ctx, req) => w.orders.delivered.handler(ctx, req as never),
		payload: {
			event_type: 'order.delivered',
			id: 'evt_ord_delivered',
			data: { ...sampleOrder, status: 'delivered' },
		},
	},
	{
		name: 'orders.canceled',
		operation: 'goody.webhook.orders.canceled',
		eventType: 'order.canceled',
		match: (w, req) => w.orders.canceled.match(req),
		handle: (w, ctx, req) => w.orders.canceled.handler(ctx, req as never),
		payload: {
			event_type: 'order.canceled',
			id: 'evt_ord_canceled',
			data: { ...sampleOrder, status: 'canceled' },
		},
	},
	{
		name: 'orders.refunded',
		operation: 'goody.webhook.orders.refunded',
		eventType: 'order.refunded',
		match: (w, req) => w.orders.refunded.match(req),
		handle: (w, ctx, req) => w.orders.refunded.handler(ctx, req as never),
		payload: {
			event_type: 'order.refunded',
			id: 'evt_ord_refunded',
			data: { ...sampleOrder, status: 'failed' },
		},
	},
];

function signTestSvix(
	secret: string,
	id: string,
	ts: string,
	rawBody: string,
): string {
	const raw = secret.startsWith('whsec_')
		? secret.slice('whsec_'.length)
		: secret;
	const hmac = createHmac('sha256', Buffer.from(raw, 'base64'))
		.update(`${id}.${ts}.${rawBody}`)
		.digest('base64');
	return `v1,${hmac}`;
}

describe('Goody Svix webhook matchers, signature verification, and handlers', () => {
	const plugin = goody();
	const webhooks = plugin.webhooks;
	if (!webhooks) throw new Error('expected webhooks');
	const webhookSecret = `whsec_${randomBytes(32).toString('base64')}`;
	const webhookCtx = { ...mockCtx, key: webhookSecret } as GoodyContext;

	beforeEach(() => {
		mockLogEvent.mockReset();
	});

	it('covers all 10 documented webhook events in the test table', () => {
		expect(WEBHOOK_CASES).toHaveLength(10);
		expect(new Set(WEBHOOK_CASES.map((c) => c.name)).size).toBe(10);
	});

	it.each(WEBHOOK_CASES)(
		'$name matches $eventType, verifies Svix signature, parses payload, and logs event',
		async (tc) => {
			const rawBody = JSON.stringify(tc.payload);
			const ts = String(Math.floor(Date.now() / 1000));
			const sig = signTestSvix(webhookSecret, 'msg_test', ts, rawBody);

			expect(tc.match(webhooks, { headers: {}, body: tc.payload })).toBe(true);
			expect(tc.match(webhooks, { headers: {}, body: rawBody })).toBe(true);
			expect(
				tc.match(webhooks, {
					headers: {},
					body: { event_type: 'other.event' },
				}),
			).toBe(false);

			const res = await tc.handle(webhooks, webhookCtx, {
				payload: tc.payload,
				rawBody,
				headers: {
					'svix-id': 'msg_test',
					'svix-timestamp': ts,
					'svix-signature': sig,
				},
			});
			expect(res).toEqual({
				success: true,
				data: tc.payload,
			});
			expect(mockLogEvent).toHaveBeenCalledWith(
				webhookCtx,
				tc.operation,
				{ event_type: tc.eventType, id: tc.payload.id },
				'completed',
			);
		},
	);

	it('supports documented legacy gift_batch.* webhook payloads and hubVerified bypass', async () => {
		const legacyCreated = {
			event_type: 'gift_batch.created',
			id: 'evt_legacy_1',
			data: {
				id: 'batch_legacy_1',
				send_status: 'complete',
				from_name: 'John',
				message: 'Hi!',
				gifts_count: 1,
				gifts_preview: [
					{
						...sampleOrder,
						individual_gift_link: undefined,
						individual_gift_link_shared: 'https://gifts.ongoody.com/gift/XYZ',
						order_batch_id: undefined,
						gift_batch_id: 'batch_legacy_1',
					},
				],
				recipients_count: 1,
				recipients_preview: [sampleRecipient],
				cart: sampleCart,
				sender: sampleSender,
				reference_id: 'REF_LEGACY',
			},
		};
		expect(
			webhooks.orderBatches.created.match({
				headers: {},
				body: legacyCreated,
			}),
		).toBe(true);

		const res = await webhooks.orderBatches.created.handler(mockCtx, {
			payload: legacyCreated as never,
			headers: {},
			hubVerified: true,
		});
		expect(res.success).toBe(true);
	});

	it('rejects invalid signatures (401) and malformed webhook payloads (400)', async () => {
		const rawBody = JSON.stringify({
			event_type: 'order.created',
			id: 'evt_1',
		});
		const badSigRes = await webhooks.orders.created.handler(webhookCtx, {
			payload: { event_type: 'order.created', id: 'evt_1' } as never,
			rawBody,
			headers: {
				'svix-id': 'msg_1',
				'svix-timestamp': String(Math.floor(Date.now() / 1000)),
				'svix-signature': 'v1,invalid',
			},
		});
		expect(badSigRes.success).toBe(false);
		expect(badSigRes.statusCode).toBe(401);

		const badPayloadRes = await webhooks.orders.created.handler(webhookCtx, {
			payload: { event_type: 'order.created', id: 'evt_1', data: {} } as never,
			headers: {},
			hubVerified: true,
		});
		expect(badPayloadRes.success).toBe(false);
		expect(badPayloadRes.statusCode).toBe(400);

		expect(
			verifyGoodyWebhookSignature(
				{
					payload: {},
					headers: {},
					rawBody: '{}',
				},
				'not-valid-base64!@#',
			),
		).toEqual({
			valid: false,
			error: 'Missing svix-id, svix-timestamp, or svix-signature header',
		});
	});
});

describe('Goody schema boundary, nullables, and validation regressions', () => {
	const plugin = goody();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
		mockLogEvent.mockReset();
	});

	it.each([
		'',
		'   ',
		'.',
		'..',
		'id/with/slash',
		'id\\backslash',
		'id"quote',
		"id'quote",
		'id%2Fencoded',
		'id%5Cencoded',
	])(
		'rejects unsafe path ID %p across all path-param endpoints before HTTP call',
		async (badId) => {
			await expect(
				endpoints.orderBatches.get(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.orderBatches.getOrders(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.orderBatches.getRecipients(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.orders.get(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.orders.cancel(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.orders.updateExpiration(mockCtx, {
					id: badId,
					expiration: '2026-08-01T00:00:00Z',
				}),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.products.get(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			await expect(
				endpoints.collections.get(mockCtx, { id: badId }),
			).rejects.toBeInstanceOf(GoodyValidationError);
			expect(mockRequest).not.toHaveBeenCalled();
		},
	);

	it('rejects out-of-range pagination, empty cart item references, and missing expiration', async () => {
		await expect(
			endpoints.products.list(mockCtx, { page: 0 }),
		).rejects.toBeInstanceOf(GoodyValidationError);
		await expect(
			endpoints.products.list(mockCtx, { per_page: 101 }),
		).rejects.toBeInstanceOf(GoodyValidationError);
		await expect(
			endpoints.orderBatches.calculatePrice(mockCtx, {
				send_method: 'link_multiple_custom_list',
				recipients: [{ first_name: 'Alena' }],
				cart: { items: [{ quantity: 1 }] },
			}),
		).rejects.toBeInstanceOf(GoodyValidationError);
		await expect(
			endpoints.orders.updateExpiration(mockCtx, {
				id: sampleOrder.id,
				expiration: '   ',
			}),
		).rejects.toBeInstanceOf(GoodyValidationError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('accepts documented empty lists, nullables, product_url cart items, and extra provider fields', async () => {
		const emptyList = { data: [], list_meta: { total_count: 0 } };
		mockRequest.mockResolvedValueOnce(emptyList);
		await expect(endpoints.orders.list(mockCtx, {})).resolves.toEqual(
			emptyList,
		);

		const commerceMe = { email: null, public_app_id: 'app_12345' };
		mockRequest.mockResolvedValueOnce(commerceMe);
		await expect(endpoints.currentUser.get(mockCtx, {})).resolves.toEqual(
			commerceMe,
		);

		const unpublishedCollection = {
			id: '9afab2f9-6411-4e7f-9f7d-ecf27e00491a',
			workspace_id: '633e3b64-1ab4-4439-b44a-8c3a069cfd76',
			title: null,
			is_published: false,
			published_price: null,
			product: null,
			published_version: null,
		};
		mockRequest.mockResolvedValueOnce({
			data: [unpublishedCollection],
			list_meta: { total_count: 1 },
		});
		await expect(
			endpoints.collections.list(mockCtx, { published: false }),
		).resolves.toMatchObject({ data: [unpublishedCollection] });

		mockRequest.mockResolvedValueOnce({
			...sampleOrder,
			extra_provider_field: 'preserved',
		});
		const fetched = await endpoints.orders.get(mockCtx, { id: sampleOrder.id });
		expect(fetched).toMatchObject({ extra_provider_field: 'preserved' });

		// Supports cart item with product_url instead of product_id
		mockRequest.mockResolvedValueOnce(sampleOrderBatchPrice);
		await expect(
			endpoints.orderBatches.calculatePrice(mockCtx, {
				send_method: 'link_multiple_custom_list',
				recipients: [{ first_name: 'Alena' }],
				cart: {
					items: [
						{
							product_url:
								'https://www.ongoody.com/browse/brands/cookie-company/cookies',
							quantity: 1,
						},
					],
				},
			}),
		).resolves.toEqual(sampleOrderBatchPrice);
	});

	it('rejects malformed responses with GoodyValidationError kind=output', async () => {
		mockRequest.mockResolvedValueOnce({ invalid: true });
		const caught = await endpoints.orders
			.get(mockCtx, { id: sampleOrder.id })
			.catch((e: unknown) => e);

		expect(caught).toBeInstanceOf(GoodyValidationError);
		if (!(caught instanceof GoodyValidationError)) throw caught;
		expect(caught.kind).toBe('output');
		expect(caught.operation).toBe('goody.orders.get');

		// Missing both cart_price and total_price
		mockRequest.mockResolvedValueOnce({});
		const priceCaught = await endpoints.orderBatches
			.calculatePrice(mockCtx, CALC_PRICE_INPUT)
			.catch((e: unknown) => e);
		expect(priceCaught).toBeInstanceOf(GoodyValidationError);
		if (!(priceCaught instanceof GoodyValidationError)) throw priceCaught;
		expect(priceCaught.kind).toBe('output');
	});

	it('preserves literal option inference on goody() overloads', () => {
		const defaultPlugin = goody();
		expect(defaultPlugin.options?.key).toBeUndefined();

		const literalKey = 'literal-goody-key';
		const configuredPlugin = goody({ key: literalKey, sandbox: true });
		expect(configuredPlugin.options?.key).toBe(literalKey);
		expect(configuredPlugin.options?.sandbox).toBe(true);
	});
});

describe('Goody error handlers and ApiError sanitization', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('routes 429 ApiError through RATE_LIMIT_ERROR with Retry-After and maxRetries 0', async () => {
		const apiErr = new ApiError(
			{ method: 'GET', url: '/v1/products' },
			{
				url: `${GOODY_API_BASE}/v1/products`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { error: 'Rate limit exceeded' },
			},
			'Too Many Requests',
			{ retryAfter: 3000 },
		);

		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiErr)).toBe(true);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(apiErr),
		).resolves.toEqual({
			maxRetries: 0,
			headersRetryAfterMs: 3000,
		});
	});

	it('routes 401 and 403 ApiError through AUTH_ERROR and falls back to DEFAULT with maxRetries 0', async () => {
		for (const status of [401, 403]) {
			const apiErr = new ApiError(
				{ method: 'GET', url: '/v1/me' },
				{
					url: `${GOODY_API_BASE}/v1/me`,
					ok: false,
					status,
					statusText: status === 401 ? 'Unauthorized' : 'Forbidden',
					body: { error: 'Failed to authorize' },
				},
				'Failed to authorize',
			);
			expect(errorHandlers.AUTH_ERROR.match(apiErr)).toBe(true);
			await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		}

		const genericErr = new Error('Something went wrong');
		expect(errorHandlers.DEFAULT.match(genericErr)).toBe(true);
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('strips query parameters and request body from rethrown ApiError while preserving status, body, message, and retryAfter', async () => {
		const providerBody = { error: 'Invalid recipient address' };
		mockRequest.mockRejectedValueOnce(
			new ApiError(
				{
					method: 'POST',
					url: '/v1/order_batches?secret_param=sensitive',
					body: {
						from_name: 'Secret Sender',
						recipients: [
							{ first_name: 'Private', email: 'private@example.com' },
						],
					},
					query: { secret_param: 'sensitive' },
				},
				{
					url: `${GOODY_API_BASE}/v1/order_batches?secret_param=sensitive`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: providerBody,
				},
				'Bad Request',
				{ retryAfter: 1500 },
			),
		);

		const caught = await makeGoodyRequest('/v1/order_batches', 'test-key', {
			method: 'POST',
			body: {
				from_name: 'Secret Sender',
				recipients: [{ first_name: 'Private', email: 'private@example.com' }],
			},
		}).catch((e: unknown) => e);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw caught;
		expect(caught.status).toBe(400);
		expect(caught.body).toEqual(providerBody);
		expect(caught.message).toBe('Bad Request');
		expect(caught.retryAfter).toBe(1500);
		expect(caught.url).toBe(`${GOODY_API_BASE}/v1/order_batches`);
		expect(caught.request.url).toBe('/v1/order_batches');
		expect(caught.request.body).toBeUndefined();
		expect(caught.request.query).toBeUndefined();
		expect(caught.request.formData).toBeUndefined();
	});

	it('wraps non-ApiError Error instances in GoodyAPIError', async () => {
		mockRequest.mockRejectedValueOnce(new Error('network reset'));
		const caught = await makeGoodyRequest('/v1/me', 'test-key').catch(
			(e: unknown) => e,
		);
		expect(caught).toBeInstanceOf(GoodyAPIError);
		if (!(caught instanceof GoodyAPIError)) throw caught;
		expect(caught.message).toBe('network reset');
		expect(caught.method).toBe('GET');
	});
});
