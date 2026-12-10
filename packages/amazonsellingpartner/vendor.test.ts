// Literal requests and answers for Amazon's Selling Partner API: routes, bodies and documented
// examples from Amazon's models (github.com/amzn/selling-partner-api-models@d2f82d9), the Login
// with Amazon token rules (developer-docs.amazon.com/sp-api/docs/connecting-to-the-selling-partner-api),
// the Tokens API guide and the grantless operations guide. Build-only: nothing here was checked
// against a live account.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	AMAZON_LWA_TOKEN_URL,
	AMAZON_SP_SECONDS_PER_CALL,
	amazonSellingPartnerRetryWaitMs,
} from './client';
import { createAmazonSellingPartnerOperation } from './endpoints';
import { amazonsellingpartnerEndpointMeta } from './endpoints/catalog';
import {
	amazonsellingpartnerDefinitions,
	amazonsellingpartnerOperations,
} from './endpoints/manifest';
import {
	getAmazonSellingPartnerInputSchema,
	getAmazonSellingPartnerResponseBodySchema,
} from './endpoints/openapi-schema';
import type { AmazonSellingPartnerContext } from './index';
import { amazonsellingpartner } from './index';

// Each operation's documented 2xx example (the response `examples`, else its first static
// sandbox answer), written by the generator from Amazon's models: 284 of 353 operations. Lists
// keep their first item, base64 label or document text its first 64 characters, and Amazon's
// `<**-redacted-**>` markers are left out. Not here: the operations that answer with no body (the
// client returns `{ success: true }`), those Amazon documents no example for, and
// vendorShipments.submitShipmentConfirmations, whose model example is a schema fragment.
// `unknown` because each example is the provider's JSON for its own operation.
const examples = require('./responses.examples.json') as Record<
	string,
	unknown
>;
const EXAMPLE_COUNT = 284;

const KEY = 'Atza|IwEBIK7c3d9f1a0b2e4';
const RDT = 'Atz.sprdt|IQEBLjAsAhQ7rdt';
const NA = 'https://sellingpartnerapi-na.amazon.com';
const EU = 'https://sellingpartnerapi-eu.amazon.com';
const SHIPMENT = '6f77095e-9f75-47eb-aaab-a42d5428fa1a';
const APP = {
	client_id: 'amzn1.application-oa2-client.4f2c9d1e',
	client_secret: 'amzn1.oa2-cs.v1.9c1e7b3a',
};

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(region = 'na'): AmazonSellingPartnerContext {
	return {
		key: KEY,
		options: { region },
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AmazonSellingPartnerContext;
}

function respond(
	// `unknown` because each reply is its own JSON body.
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body, headers] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		if (body === undefined) return new Response(null, { status, headers });
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

// `unknown` because each operation takes and answers its own shape.
function call(id: string, input: unknown, region?: string): Promise<unknown> {
	return createAmazonSellingPartnerOperation(
		id as Parameters<typeof createAmazonSellingPartnerOperation>[0],
	)(context(region), input as never);
}

/** The source route answers `answer`; each presigned link answers its file. */
function files(
	// `unknown` because the source answer is the route's own JSON.
	answer: unknown,
	links: Record<string, [string, Uint8Array]>,
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const file = links[String(input)];
		if (file) {
			return new Response(file[1], {
				status: 200,
				headers: { 'content-type': file[0] },
			});
		}
		return new Response(JSON.stringify(answer), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
}

/** A Multi-Channel Fulfillment order (2020-07-01) with one shipment of these packages. */
function mcfOrder(packages: Record<string, unknown>[]) {
	return {
		payload: {
			fulfillmentOrder: {
				sellerFulfillmentOrderId: 'NW-MCF-20261208-001',
				marketplaceId: 'ATVPDKIKX0DER',
				displayableOrderId: 'NW-1042',
				displayableOrderDate: '2026-12-08T15:04:05Z',
				displayableOrderComment: 'Thank you for your order.',
				shippingSpeedCategory: 'Standard',
				destinationAddress: {
					name: 'Dana Reyes',
					addressLine1: '410 Terry Ave N',
					postalCode: '98109',
					countryCode: 'US',
				},
				fulfillmentOrderStatus: 'Complete',
				receivedDate: '2026-12-08T15:05:00Z',
				statusUpdatedDate: '2026-12-10T18:00:00Z',
			},
			fulfillmentOrderItems: [],
			fulfillmentShipments: [
				{
					amazonShipmentId: 'DBA-8F3K2L9Q',
					fulfillmentCenterId: 'SEA8',
					fulfillmentShipmentStatus: 'SHIPPED',
					fulfillmentShipmentItem: [],
					fulfillmentShipmentPackage: packages,
				},
			],
			returnItems: [],
			returnAuthorizations: [],
		},
	};
}

type KeyBuilder = (
	// `unknown` because a test passes only the fields the key builder reads.
	ctx: Record<string, unknown>,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilder(): KeyBuilder {
	return amazonsellingpartner().keyBuilder as unknown as KeyBuilder;
}

const QUOTA_EXCEEDED = {
	errors: [
		{
			code: 'QuotaExceeded',
			message: 'You exceeded your quota for the requested resource.',
			details: '',
		},
	],
};

function quota(retryAfter?: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/orders/2026-01-01/orders' },
		{
			url: `${NA}/orders/2026-01-01/orders`,
			ok: false,
			status: 429,
			statusText: 'Too Many Requests',
			body: QUOTA_EXCEEDED,
		},
		'Amazon SP-API 429',
		{ retryAfter },
	);
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe("Amazon's documented answers", () => {
	it("parses every documented 2xx example with its operation's output schema (Y13)", () => {
		const entries = Object.entries(examples);
		expect(entries).toHaveLength(EXAMPLE_COUNT);
		const failures = entries.flatMap(([id, body]) => {
			const parsed =
				getAmazonSellingPartnerResponseBodySchema(id).safeParse(body);
			if (parsed.success) return [];
			const issue = parsed.error.issues[0];
			return [`${id}: ${issue?.path.join('.')} ${issue?.message}`];
		});
		expect(failures).toEqual([]);
	});

	it('carries no credential field in any answer, at any depth or union member (Y27)', () => {
		const credential =
			/secret|password|passwd|private.?key|api.?key|access.?token|refresh.?token|credential/i;
		const found = new Set<string>();
		const seen = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (key === '$ref' && typeof inner === 'string' && !seen.has(inner)) {
					seen.add(inner);
					visit(amazonsellingpartnerDefinitions[inner]);
				} else if (key === 'properties' && typeof inner === 'object' && inner) {
					for (const [name, schema] of Object.entries(inner)) {
						if (credential.test(name)) found.add(name);
						visit(schema);
					}
				} else {
					visit(inner);
				}
			}
		};
		for (const operation of amazonsellingpartnerOperations) {
			visit(operation.output);
		}
		expect([...found]).toEqual([]);
	});
});

describe('Amazon SP-API calls', () => {
	it("searches orders on the account's regional host, lists joined with commas, no RDT", async () => {
		respond([200, examples['orders.searchOrders']]);
		await call(
			'orders.searchOrders',
			{
				marketplaceIds: ['A1PA6795UKMFR9', 'A1RKKUPIHCS9HS'],
				createdAfter: '2026-12-01T00:00:00Z',
				includedData: ['BUYER', 'RECIPIENT'],
			},
			'eu',
		);
		// Orders v2026-01-01 serves buyer and recipient data by the app's roles: no Restricted Data Token.
		expect(sent).toHaveLength(1);
		const url = new URL(sent[0]?.url ?? '');
		expect(`${url.origin}${url.pathname}`).toBe(
			`${EU}/orders/2026-01-01/orders`,
		);
		expect(url.searchParams.get('marketplaceIds')).toBe(
			'A1PA6795UKMFR9,A1RKKUPIHCS9HS',
		);
		expect(url.searchParams.get('includedData')).toBe('BUYER,RECIPIENT');
		expect(url.searchParams.get('createdAfter')).toBe('2026-12-01T00:00:00Z');
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.headers.get('x-amz-access-token')).toBe(KEY);
	});

	it('creates an FBA fulfillment order with the exact body', async () => {
		const order = {
			marketplaceId: 'ATVPDKIKX0DER',
			sellerFulfillmentOrderId: 'NW-MCF-20261208-001',
			displayableOrderId: 'NW-1042',
			displayableOrderDate: '2026-12-08T15:04:05Z',
			displayableOrderComment:
				'Thank you for your order from Northwind Outdoor.',
			shippingSpeedCategory: 'Standard',
			destinationAddress: {
				name: 'Dana Reyes',
				addressLine1: '410 Terry Ave N',
				city: 'Seattle',
				stateOrRegion: 'WA',
				postalCode: '98109',
				countryCode: 'US',
			},
			items: [
				{
					sellerSku: 'NW-TENT-2P-GRN',
					sellerFulfillmentOrderItemId: 'NW-1042-1',
					quantity: 1,
				},
			],
		};
		respond([200, {}]);
		await call('fulfillmentOutbound.createFulfillmentOrder', order);
		expect(sent[0]?.url).toBe(
			`${NA}/fba/outbound/2020-07-01/fulfillmentOrders`,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(JSON.parse(String(sent[0]?.body))).toEqual(order);
	});

	it('refuses an unknown key inside a request object before sending (Y36)', async () => {
		const input = {
			marketplaceId: 'ATVPDKIKX0DER',
			sellerFulfillmentOrderId: 'NW-MCF-20261208-001',
			displayableOrderId: 'NW-1042',
			displayableOrderDate: '2026-12-08T15:04:05Z',
			displayableOrderComment: 'Thank you for your order.',
			shippingSpeedCategory: 'Standard',
			destinationAddress: {
				name: 'Dana Reyes',
				addressLine1: '410 Terry Ave N',
				zipCode: '98109',
				countryCode: 'US',
			},
			items: [],
		};
		const parsed = getAmazonSellingPartnerInputSchema(
			'fulfillmentOutbound.createFulfillmentOrder',
		).safeParse(input);
		expect(parsed.success).toBe(false);
		respond([200, {}]);
		const error = await call(
			'fulfillmentOutbound.createFulfillmentOrder',
			input,
		).catch((caught: unknown) => caught);
		// Y47: the object's own fields are named, never the key that was sent.
		expect(String(error)).toContain(
			'destinationAddress: 1 unknown field; this object takes name, addressLine1, addressLine2',
		);
		expect(String(error)).not.toContain('zipCode');
		expect(sent).toHaveLength(0);
	});

	it("keeps zod's reason for a wrong input type, without the value (Y47)", async () => {
		respond([200, {}]);
		const error = await call('orders.searchOrders', {
			marketplaceIds: 'ATVPDKIKX0DER',
		}).catch((caught: unknown) => caught);
		expect(String(error)).toContain(
			'Invalid input for amazonsellingpartner orders.searchOrders: marketplaceIds: Invalid input: expected array, received string',
		);
		expect(String(error)).not.toContain('ATVPDKIKX0DER');
		expect(sent).toHaveLength(0);
	});

	it("keeps Amazon's reason when it names an enum value the call sent, scrubbing the free text (Y49)", async () => {
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message:
							'Priority is not available for this address. Comment: Gift for Dana',
					},
				],
			},
		]);
		const error = await call('fulfillmentOutbound.createFulfillmentOrder', {
			marketplaceId: 'ATVPDKIKX0DER',
			sellerFulfillmentOrderId: 'NW-MCF-20261208-002',
			displayableOrderId: 'NW-1043',
			displayableOrderDate: '2026-12-08T15:04:05Z',
			displayableOrderComment: 'Gift for Dana',
			shippingSpeedCategory: 'Priority',
			destinationAddress: {
				name: 'Dana Reyes',
				addressLine1: '410 Terry Ave N',
				postalCode: '98109',
				countryCode: 'US',
			},
			items: [],
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: Priority is not available for this address. Comment: [REDACTED] (InvalidInput)',
		);
	});

	it("mints a Restricted Data Token for the call's own path and keeps it through a 429 retry", async () => {
		jest.useFakeTimers();
		try {
			const shipment = examples['merchantFulfillment.getShipment'];
			respond(
				[200, { restrictedDataToken: RDT, expiresIn: 3600 }],
				[429, QUOTA_EXCEEDED],
				[200, shipment],
			);
			const pending = call('merchantFulfillment.getShipment', {
				shipmentId: SHIPMENT,
			});
			await jest.runAllTimersAsync();
			const result = await pending;
			expect(sent.map((s) => `${s.method} ${s.url}`)).toEqual([
				`POST ${NA}/tokens/2021-03-01/restrictedDataToken`,
				`GET ${NA}/mfn/v0/shipments/${SHIPMENT}`,
				`GET ${NA}/mfn/v0/shipments/${SHIPMENT}`,
			]);
			expect(JSON.parse(String(sent[0]?.body))).toEqual({
				restrictedResources: [
					{ method: 'GET', path: `/mfn/v0/shipments/${SHIPMENT}` },
				],
			});
			// The seller's token asks for the RDT; the call itself sends only the RDT.
			expect(sent[0]?.headers.get('x-amz-access-token')).toBe(KEY);
			expect(sent[1]?.headers.get('x-amz-access-token')).toBe(RDT);
			expect(sent[2]?.headers.get('x-amz-access-token')).toBe(RDT);
			expect(JSON.stringify(result)).not.toContain(RDT);
		} finally {
			jest.useRealTimers();
		}
	});

	it("leaves a support attachment's 15-minute download link out (Y20)", async () => {
		respond([
			200,
			{
				contacts: [
					{
						contactId: 'C-20261201-0042',
						attachments: [
							{
								name: 'tent-damage.jpg',
								downloadUrl:
									'https://sellercentral.amazon.com/cu/attachments/tent-damage.jpg?X-Amz-Signature=5d2c',
							},
						],
					},
				],
			},
		]);
		const result = await call('support.listContacts', {
			caseId: '17594736221',
		});
		expect(JSON.stringify(result)).toContain('tent-damage.jpg');
		expect(JSON.stringify(result)).not.toContain('downloadUrl');
		expect(JSON.stringify(result)).not.toContain('X-Amz-Signature');
	});

	it('downloads a support attachment on the server and never returns its link (Y54)', async () => {
		const link =
			'https://cu-attachments.s3.amazonaws.com/tent-damage.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Signature=5d2c';
		files(
			{
				contacts: [
					{
						contactId: 'C-20261201-0042',
						attachments: [
							{
								name: 'packing-slip.pdf',
								downloadUrl: 'https://cu-attachments.s3.amazonaws.com/slip.pdf',
							},
							{ name: 'tent-damage.jpg', downloadUrl: link },
						],
					},
				],
			},
			{ [link]: ['image/jpeg', new Uint8Array([0xff, 0xd8, 0xff, 0xe0])] },
		);
		const result = await call('support.downloadAttachment', {
			caseId: '17594736221',
			attachmentName: 'tent-damage.jpg',
		});
		expect(result).toEqual({
			fileName: 'tent-damage.jpg',
			contentType: 'image/jpeg',
			size: 4,
			contentBase64: '/9j/4A==',
		});
		// One page of 50 contacts, the selector never sent; the file without Amazon's token.
		expect(sent.map((s) => s.url)).toEqual([
			`${NA}/support/2025-02-01/cases/17594736221/contacts?maxResults=50`,
			link,
		]);
		expect(sent[0]?.headers.get('x-amz-access-token')).toBe(KEY);
		expect(sent[1]?.headers.get('x-amz-access-token')).toBeNull();
		expect(JSON.stringify(result)).not.toContain('X-Amz');
	});

	it('names the next page when the attachment is not on this one, and refuses a file over 5 MB', async () => {
		files(
			{ contacts: [{ contactId: 'C-1', attachments: [] }], nextToken: 'p2' },
			{},
		);
		await expect(
			call('support.downloadAttachment', {
				caseId: '17594736221',
				attachmentName: 'tent-damage.jpg',
			}),
		).rejects.toThrow(
			'Amazon SP-API support.downloadAttachment: no attachment with that name on this page of the case contacts; pass the nextToken from support.listContacts to look on the next page',
		);
		const link =
			'https://cu-attachments.s3.amazonaws.com/big.mov?X-Amz-Signature=1';
		sent = [];
		files(
			{ contacts: [{ attachments: [{ name: 'big.mov', downloadUrl: link }] }] },
			{ [link]: ['video/quicktime', new Uint8Array(5 * 1024 * 1024 + 1)] },
		);
		const error = await call('support.downloadAttachment', {
			caseId: '17594736221',
			attachmentName: 'big.mov',
		}).catch((caught: unknown) => caught);
		expect(String(error)).toContain(
			'the file is over 5 MB; open it in Seller Central',
		);
		expect(String(error)).not.toContain('X-Amz');
	});

	it("leaves an MCF package's one-hour delivery image link out and downloads the image instead (Y20, Y54)", async () => {
		const link =
			'https://mcf-delivery.s3.amazonaws.com/pkg-2.jpg?X-Amz-Expires=3600&X-Amz-Signature=9e1f';
		const order = mcfOrder([
			{ packageNumber: 1, carrierCode: 'UPS' },
			{
				packageNumber: 2,
				carrierCode: 'UPS',
				deliveryInformation: {
					deliveryDocumentList: [{ documentType: 'DELIVERY_IMAGE', url: link }],
				},
			},
		]);
		respond([200, order]);
		const read = await call('fulfillmentOutbound.getFulfillmentOrder', {
			sellerFulfillmentOrderId: 'NW-MCF-20261208-001',
		});
		expect(JSON.stringify(read)).toContain('DELIVERY_IMAGE');
		expect(JSON.stringify(read)).not.toContain('mcf-delivery');

		jest.restoreAllMocks();
		sent = [];
		files(order, { [link]: ['image/jpeg', new Uint8Array([1, 2, 3])] });
		const image = await call('fulfillmentOutbound.downloadDeliveryImage', {
			sellerFulfillmentOrderId: 'NW-MCF-20261208-001',
			packageNumber: 2,
		});
		expect(image).toEqual({
			contentType: 'image/jpeg',
			size: 3,
			contentBase64: 'AQID',
		});
		expect(sent.map((s) => s.url)).toEqual([
			`${NA}/fba/outbound/2020-07-01/fulfillmentOrders/NW-MCF-20261208-001`,
			link,
		]);
		await expect(
			call('fulfillmentOutbound.downloadDeliveryImage', {
				sellerFulfillmentOrderId: 'NW-MCF-20261208-001',
				packageNumber: 1,
			}),
		).rejects.toThrow('no delivery image for that package');
	});

	it('strips signing parameters from links in reads, and keeps them where the link is what an approved call is for (Y50)', async () => {
		respond([
			200,
			{
				payload: {
					packageNumber: 1,
					trackingNumber: '1Z999AA10123456784',
					customerTrackingLink:
						'https://www.swiship.com/track?id=TBA123&X-Amz-Signature=abc&token=t0k',
				},
			},
		]);
		const tracking = await call(
			'fulfillmentOutbound.getPackageTrackingDetails',
			{
				packageNumber: 1,
			},
		);
		expect(JSON.stringify(tracking)).toContain(
			'"customerTrackingLink":"https://www.swiship.com/track?id=TBA123"',
		);
		jest.restoreAllMocks();
		const signed =
			'https://tortuga-prod-na.s3.amazonaws.com/Report_47700.txt?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Signature=77aa';
		respond([200, { reportDocumentId: 'amzn1.spdoc.1.4', url: signed }]);
		const document = await call('reports.getReportDocument', {
			reportDocumentId: 'amzn1.spdoc.1.4',
		});
		expect(document).toEqual({
			reportDocumentId: 'amzn1.spdoc.1.4',
			url: signed,
		});
	});

	it("waits each route's documented rate before retrying a 429, and fails at once past a minute (Y14)", async () => {
		// The default backoff, then the least wait a slow route's usage plan allows.
		expect(amazonSellingPartnerRetryWaitMs(quota(), 1)).toBe(1000);
		expect(amazonSellingPartnerRetryWaitMs(quota(), 3)).toBe(4000);
		expect(amazonSellingPartnerRetryWaitMs(quota(), 4)).toBeUndefined();
		// createReport: 0.0167 calls a second.
		const createReport =
			AMAZON_SP_SECONDS_PER_CALL['POST /reports/2021-06-30/reports'];
		expect(createReport).toBe(59.9);
		expect(amazonSellingPartnerRetryWaitMs(quota(), 1, createReport)).toBe(
			59_900,
		);
		// searchOrders: 0.0056 calls a second, one call per ~3 minutes: no retry.
		const searchOrders =
			AMAZON_SP_SECONDS_PER_CALL['GET /orders/2026-01-01/orders'];
		expect(
			amazonSellingPartnerRetryWaitMs(quota(), 1, searchOrders),
		).toBeUndefined();
		// A Retry-After past a minute: no retry.
		expect(amazonSellingPartnerRetryWaitMs(quota(120_000), 1)).toBeUndefined();

		respond([429, QUOTA_EXCEEDED]);
		const error = await call('orders.searchOrders', {
			marketplaceIds: ['ATVPDKIKX0DER'],
			createdAfter: '2026-12-01T00:00:00Z',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(sent).toHaveLength(1);
	});

	it('rates the ops that spend, ship, publish, delete or hand out a link destructive', () => {
		const levelOf = (id: string) =>
			amazonsellingpartnerEndpointMeta[
				id as keyof typeof amazonsellingpartnerEndpointMeta
			].riskLevel;
		for (const id of [
			'fulfillmentOutbound.createFulfillmentOrder',
			'fulfillmentOutbound.cancelFulfillmentOrder',
			'merchantFulfillment.createShipment',
			'shipping.purchaseShipment',
			'listingsItems.putListingsItem',
			'listingsItems.deleteListingsItem',
			'feeds.createFeed',
			'feeds.createFeedDocument',
			'reports.getReportDocument',
			'notifications.createDestination',
			'notifications.deleteDestination',
			'messaging.confirmCustomizationDetails',
			'solicitations.createProductReviewAndSellerFeedbackSolicitation',
		]) {
			expect([id, levelOf(id)]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'orders.searchOrders',
			'orders.getOrder',
			'merchantFulfillment.getShipment',
			'productPricing.getPricing',
			'support.listContacts',
			'support.downloadAttachment',
			'fulfillmentOutbound.downloadDeliveryImage',
			'notifications.getDestinations',
		]) {
			expect([id, levelOf(id)]).toEqual([id, 'read']);
		}
	});
});

describe('credentials', () => {
	it('refreshes an expired LWA token with every documented parameter (Y41)', async () => {
		respond([
			200,
			{
				access_token: 'Atza|IwEBINew',
				refresh_token: 'Atzr|IwEBIRefresh',
				token_type: 'bearer',
				expires_in: 3600,
			},
		]);
		const stored = {
			set_access_token: jest.fn(async () => undefined),
			set_refresh_token: jest.fn(async () => undefined),
			set_expires_at: jest.fn(async () => undefined),
		};
		await expect(
			keyBuilder()(
				{
					authType: 'oauth_2',
					tenantId: 'seller-2',
					meteredOperationId: 'orders.searchOrders',
					keys: {
						get_integration_credentials: async () => APP,
						get_access_token: async () => 'Atza|IwEBIOld',
						get_expires_at: async () => '1700000000',
						get_refresh_token: async () => 'Atzr|IwEBIRefresh',
						...stored,
					},
				},
				'endpoint',
			),
		).resolves.toBe('Atza|IwEBINew');
		expect(sent[0]?.url).toBe(AMAZON_LWA_TOKEN_URL);
		expect(sent[0]?.method).toBe('POST');
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe('Atzr|IwEBIRefresh');
		expect(form.get('client_id')).toBe(APP.client_id);
		expect(form.get('client_secret')).toBe(APP.client_secret);
		expect(stored.set_access_token).toHaveBeenCalledWith('Atza|IwEBINew');
	});

	it("asks LWA for a grantless app token for the notification destinations, not the seller's", async () => {
		respond([
			200,
			{ access_token: 'Atc|MQEBIApp', token_type: 'bearer', expires_in: 3600 },
		]);
		const sellerToken = jest.fn(async () => 'Atzr|IwEBIRefresh');
		await expect(
			keyBuilder()(
				{
					authType: 'oauth_2',
					meteredOperationId: 'notifications.getDestinations',
					keys: {
						get_integration_credentials: async () => APP,
						get_refresh_token: sellerToken,
					},
				},
				'endpoint',
			),
		).resolves.toBe('Atc|MQEBIApp');
		expect(sent[0]?.url).toBe(AMAZON_LWA_TOKEN_URL);
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(Object.fromEntries(form)).toEqual({
			grant_type: 'client_credentials',
			scope: 'sellingpartnerapi::notifications',
			client_id: APP.client_id,
			client_secret: APP.client_secret,
		});
		expect(sellerToken).not.toHaveBeenCalled();
	});

	it("keeps LWA's reason when it refuses a grantless token", async () => {
		respond([
			401,
			{
				error: 'invalid_client',
				error_description: 'Client authentication failed',
			},
		]);
		await expect(
			keyBuilder()(
				{
					authType: 'oauth_2',
					meteredOperationId: 'notifications.createDestination',
					keys: { get_integration_credentials: async () => APP },
				},
				'endpoint',
			),
		).rejects.toThrow(
			'Amazon LWA 401: grantless token refused: Client authentication failed (invalid_client)',
		);
	});

	it("needs the app's LWA client id and secret for a grantless operation", async () => {
		respond([200, {}]);
		await expect(
			keyBuilder()(
				{
					authType: 'oauth_2',
					meteredOperationId: 'notifications.deleteDestination',
					keys: {
						get_integration_credentials: async () => ({
							client_id: APP.client_id,
							client_secret: null,
						}),
					},
				},
				'endpoint',
			),
		).rejects.toThrow("need the app's LWA client id and secret");
		expect(sent).toHaveLength(0);
	});

	it('asks for a connection before any call when the account has no token', async () => {
		respond([200, {}]);
		const error = await createAmazonSellingPartnerOperation(
			'orders.searchOrders',
		)(
			{ ...context(), key: '' } as AmazonSellingPartnerContext,
			{ marketplaceIds: ['ATVPDKIKX0DER'] } as never,
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(sent).toHaveLength(0);
	});
});
