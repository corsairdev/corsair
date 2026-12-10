// Literal requests and answers for Amazon's Selling Partner API: routes, bodies and documented
// examples from Amazon's models (github.com/amzn/selling-partner-api-models@d2f82d9), the Login
// with Amazon token rules (developer-docs.amazon.com/sp-api/docs/connecting-to-the-selling-partner-api),
// the Tokens API guide and the grantless operations guide. Build-only: nothing here was checked
// against a live account.

import { gzipSync } from 'node:zlib';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	AMAZON_LWA_TOKEN_URL,
	AMAZON_SP_DOWNLOAD_LIMIT_BYTES,
	AMAZON_SP_GRANTLESS_SCOPES,
	AMAZON_SP_RESTRICTED_ROUTES,
	AMAZON_SP_SANDBOX_ROUTES,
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
// sandbox answer), written by the generator from Amazon's models: 284 of the 351 routes. Lists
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
			/secret|password|passwd|private.?key|api.?key|access.?token|refresh.?token|credential|otp|passcode|pin$|signature|key$|token$/i;
		// Matched names that are not secrets, each checked against Amazon's
		// description: page cursors, record keys and names, a getRates answer's
		// id (purchaseShipment takes it), the delivery signature option, Subscribe
		// & Save revenue from one-time purchases ("OTP"), and a return's
		// otpDetails, whose password is left out (only validTill stays).
		const notSecret = new Set([
			'nextToken',
			'NextToken',
			'paginationToken',
			'nextPageToken',
			'pageToken',
			'previousToken',
			'previousPageToken',
			'token',
			'contentReferenceKey',
			'key',
			'specKey',
			'descriptionLocalizationKey',
			'requestToken',
			'signatureConfirmation',
			'otpDetails',
			'nonSubscriberLifeTimeValueFromOTP',
			'lostSubscriberLifeTimeValueFromOTP',
			'growingSubscriberLifeTimeValueFromOTP',
			'establishedSubscriberLifeTimeValueFromOTP',
		]);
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
						if (credential.test(name) && !notSecret.has(name)) found.add(name);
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

	it('keeps a package count: only whole secret words in a field name mark it secret (Y78, Y79)', async () => {
		// NumberOfPackages (4) and NumberOfPallets (1) were matched as secret by
		// `number` inside the name; Amazon's sentence repeats both and stays whole.
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message:
							'NumberOfPackages 4 is more than the 1 pallet in this shipment can hold',
					},
				],
			},
		]);
		const error = await call('fulfillmentInbound.getLabels', {
			shipmentId: 'FBA15DJ8SQMKY',
			PageType: 'PackageLabel_Letter_2',
			LabelType: 'UNIQUE',
			NumberOfPackages: 4,
			NumberOfPallets: 1,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: NumberOfPackages 4 is more than the 1 pallet in this shipment can hold (InvalidInput)',
		);
	});

	it('returns when a sent value is empty, under a secret-named field and a normal one (Y91)', async () => {
		// An empty phone (under destinationAddress, a contact detail) was kept as
		// a sent value: it matched between any two non-letters, so the message
		// gained a [REDACTED] after its full stop, and a loop over indexOf('')
		// never ends.
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message: 'Priority is not available for this address.',
					},
				],
			},
		]);
		const error = await call('fulfillmentOutbound.createFulfillmentOrder', {
			marketplaceId: 'ATVPDKIKX0DER',
			sellerFulfillmentOrderId: 'NW-MCF-20261208-003',
			displayableOrderId: 'NW-1044',
			displayableOrderDate: '2026-12-08T15:04:05Z',
			displayableOrderComment: '',
			shippingSpeedCategory: 'Priority',
			destinationAddress: {
				name: 'Dana Reyes',
				addressLine1: '410 Terry Ave N',
				postalCode: '98109',
				countryCode: 'US',
				phone: '',
			},
			items: [],
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: Priority is not available for this address. (InvalidInput)',
		);
	});

	it('keeps an amount the call sent; numbers are scrubbed only as ids (Y98)', async () => {
		// 10.2 was sent as a net cost: Amazon's reason needs it, and an amount is
		// never an identifier.
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message: 'netCost 10.2 does not match the order cost 9.8',
					},
				],
			},
		]);
		const error = await call('vendorOrders.submitAcknowledgement', {
			acknowledgements: [
				{
					purchaseOrderNumber: 'TestOrder202',
					sellingParty: { partyId: 'API01' },
					acknowledgementDate: '2021-03-12T17:35:26.308Z',
					items: [
						{
							vendorProductIdentifier: '028877454078',
							orderedQuantity: { amount: 10 },
							netCost: { amount: '10.2' },
							itemAcknowledgements: [
								{
									acknowledgementCode: 'Accepted',
									acknowledgedQuantity: { amount: 10 },
								},
							],
						},
					],
				},
			],
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: netCost 10.2 does not match the order cost 9.8 (InvalidInput)',
		);
	});

	it('scrubs a tax registration number by what the spec says it is (Y100)', async () => {
		// taxRegistrationNumber isn't named like a secret, but the spec describes it
		// as the party's tax registration number (a VAT id): all digits, it still goes.
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message:
							'Tax registration number 12345678901 is not valid for party NWVEN',
					},
				],
			},
		]);
		const error = await call('vendorDfShipping.createContainerLabel', {
			sellingParty: {
				partyId: 'NWVEN',
				taxRegistrationDetails: [
					{ taxRegistrationType: 'VAT', taxRegistrationNumber: '12345678901' },
				],
			},
			shipFromParty: { partyId: 'NWVEN' },
			carrierId: 'SWA',
			vendorContainerId: 'NW-PALLET-0042',
			packages: [{ packageTrackingNumber: '1Z999AA10123456784' }],
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: Tax registration number [REDACTED] is not valid for party [REDACTED] (InvalidInput)',
		);
	});

	it("keeps Amazon's documentation host when the call sent a word inside it (Y97)", async () => {
		// `amazon` was sent as a package reference: it goes where it stands alone,
		// never out of developer-docs.amazon.com.
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message:
							'Package amazon has no rates; see https://developer-docs.amazon.com/sp-api/docs/rates',
					},
				],
			},
		]);
		const error = await call('shipping.getRates', {
			channelDetails: { channelType: 'AMAZON' },
			packages: [
				{
					dimensions: { height: 1, length: 1, unit: 'INCH', width: 1 },
					insuredValue: { unit: 'USD', value: 2.5 },
					items: [{ quantity: 1 }],
					packageClientReferenceId: 'amazon',
					weight: { unit: 'GRAM', value: 2.5 },
				},
			],
			shipFrom: {
				addressLine1: '2201 Westlake Ave',
				city: 'Seattle',
				countryCode: 'US',
				name: 'Northwind Outdoor',
				postalCode: '98109',
				stateOrRegion: 'WA',
			},
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: Package [REDACTED] has no rates; see https://developer-docs.amazon.com/sp-api/docs/rates (InvalidInput)',
		);
	});

	it('refuses a 2xx that is not JSON on a JSON route', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('Service unavailable', {
				status: 200,
				headers: { 'content-type': 'text/plain' },
			}),
		);
		await expect(
			call('sellers.getMarketplaceParticipations', {}),
		).rejects.toThrow(
			'Amazon SP-API sellers.getMarketplaceParticipations answered without a valid JSON body',
		);
	});

	it('keeps short words the call sent outside id, SKU, code and name fields (Y49)', async () => {
		respond([
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message:
							'Quantity 2 is more than is available for SKU A7. Comment: ok',
					},
				],
			},
		]);
		const error = await call('fulfillmentOutbound.createFulfillmentOrder', {
			marketplaceId: 'ATVPDKIKX0DER',
			sellerFulfillmentOrderId: 'NW-MCF-20261208-003',
			displayableOrderId: 'NW-1044',
			displayableOrderDate: '2026-12-08T15:04:05Z',
			displayableOrderComment: 'ok',
			shippingSpeedCategory: 'Standard',
			destinationAddress: {
				name: 'Dana Reyes',
				addressLine1: '410 Terry Ave N',
				postalCode: '98109',
				countryCode: 'US',
			},
			items: [
				{
					sellerSku: 'A7',
					sellerFulfillmentOrderItemId: 'NW-ITEM-1',
					quantity: 2,
				},
			],
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		// The quantity (2) and the comment (ok) are too short to scrub; the SKU is an id.
		expect((error as ApiError).message).toBe(
			'Amazon SP-API 400: Quantity 2 is more than is available for SKU [REDACTED]. Comment: ok (InvalidInput)',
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

	it('picks a support attachment by contactId when two contacts hold files of the same name, and never guesses', async () => {
		const first =
			'https://cu-attachments.s3.amazonaws.com/a/invoice.pdf?X-Amz-Signature=1a';
		const second =
			'https://cu-attachments.s3.amazonaws.com/b/invoice.pdf?X-Amz-Signature=2b';
		const answer = {
			contacts: [
				{
					contactId: 'C-20261201-0041',
					attachments: [{ name: 'invoice.pdf', downloadUrl: first }],
				},
				{
					contactId: 'C-20261201-0042',
					attachments: [{ name: 'invoice.pdf', downloadUrl: second }],
				},
			],
		};
		files(answer, {
			[first]: ['application/pdf', new Uint8Array([0x25, 0x50, 0x44, 0x46])],
			[second]: ['application/pdf', new Uint8Array([0x25, 0x50])],
		});
		await expect(
			call('support.downloadAttachment', {
				caseId: '17594736221',
				attachmentName: 'invoice.pdf',
			}),
		).rejects.toThrow(
			'Amazon SP-API support.downloadAttachment: 2 attachments on this page are named that; pass the contactId from support.listContacts',
		);
		// Nothing was fetched through either link.
		expect(sent.map((s) => s.url)).toEqual([
			`${NA}/support/2025-02-01/cases/17594736221/contacts?maxResults=50`,
		]);
		sent = [];
		const result = await call('support.downloadAttachment', {
			caseId: '17594736221',
			attachmentName: 'invoice.pdf',
			contactId: 'C-20261201-0042',
		});
		expect(result).toEqual({
			fileName: 'invoice.pdf',
			contentType: 'application/pdf',
			size: 2,
			contentBase64: 'JVA=',
		});
		// The contactId is read, never sent.
		expect(sent.map((s) => s.url)).toEqual([
			`${NA}/support/2025-02-01/cases/17594736221/contacts?maxResults=50`,
			second,
		]);
	});

	it('names the next page when the attachment is not on this one, and refuses a file over the 25 MB limit', async () => {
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
			'Amazon SP-API support.downloadAttachment: no attachment with that name (in that contact, when contactId is given) on this page of the case contacts; pass the nextToken from support.listContacts to look on the next page',
		);
		const link =
			'https://cu-attachments.s3.amazonaws.com/big.mov?X-Amz-Signature=1';
		sent = [];
		files(
			{ contacts: [{ attachments: [{ name: 'big.mov', downloadUrl: link }] }] },
			{
				[link]: [
					'video/quicktime',
					new Uint8Array(AMAZON_SP_DOWNLOAD_LIMIT_BYTES + 1),
				],
			},
		);
		const error = await call('support.downloadAttachment', {
			caseId: '17594736221',
			attachmentName: 'big.mov',
		}).catch((caught: unknown) => caught);
		expect(String(error)).toContain(
			"the file is over 25 MB, core's download limit; open it in Seller Central",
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

	it('waits the Retry-After seconds Amazon sends with a 429, next to its decimal x-amzn-RateLimit-Limit (Y72)', async () => {
		jest.useFakeTimers();
		try {
			respond(
				[
					429,
					QUOTA_EXCEEDED,
					{
						'retry-after': '2',
						'x-amzn-RateLimit-Limit': '0.0167',
						'x-amzn-RequestId': '7f3c2a1e-5b4d-4e6f-9a8b-0c1d2e3f4a5b',
					},
				],
				[200, examples['sellers.getMarketplaceParticipations']],
			);
			const pending = call('sellers.getMarketplaceParticipations', {});
			await jest.advanceTimersByTimeAsync(1999);
			expect(sent).toHaveLength(1);
			await jest.advanceTimersByTimeAsync(1);
			await expect(pending).resolves.toBeDefined();
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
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
			'reports.createReportSchedule',
			'supplySources.updateSupplySourceStatus',
			'supplySources.updateSupplySource',
			'services.assignAppointmentResources',
			'awd.createReplenishmentOrder',
			'notifications.sendTestNotification',
			'easyShip.createScheduledPackageBulk',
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
			'fulfillmentOutbound.downloadOrderDeliveryPhoto',
			'productTypeDefinitions.getSchema',
			'reports.downloadReportDocument',
			'feeds.downloadFeedDocument',
			'dataKiosk.downloadDocument',
			'externalFulfillmentReturns.getReturn',
			'notifications.getDestinations',
			'tracking.getShipmentTracking',
		]) {
			expect([id, levelOf(id)]).toEqual([id, 'read']);
		}
	});
});

/** Amazon's answer to a revoked token, as probed (review 4): 403, not 401. */
const TOKEN_REFUSED = {
	errors: [
		{
			code: 'Unauthorized',
			message: 'Access to requested resource is denied.',
			details:
				'The access token you provided is revoked, malformed or invalid.',
		},
	],
};

/** The source routes answer JSON; the RDT route mints RDT; each link answers its own reply. */
function documents(
	// `unknown` because the source answer is the route's own JSON.
	answer: unknown,
	links: Record<string, () => Response | Promise<Response>>,
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const link = links[String(input)];
		if (link) return link();
		const body = String(input).endsWith(
			'/tokens/2021-03-01/restrictedDataToken',
		)
			? { restrictedDataToken: RDT, expiresIn: 3600 }
			: answer;
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
}

describe('review 4', () => {
	it('refreshes the token once when Amazon answers 403 Unauthorized for it (Y63)', async () => {
		respond([403, TOKEN_REFUSED], [200, examples['orders.searchOrders']]);
		const refresh = jest.fn(async () => 'Atza|IwEBIFresh');
		await createAmazonSellingPartnerOperation('orders.searchOrders')(
			{
				...context(),
				_refreshAuth: refresh,
			} as unknown as AmazonSellingPartnerContext,
			{ marketplaceIds: ['ATVPDKIKX0DER'] } as never,
		);
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent.map((s) => s.headers.get('x-amz-access-token'))).toEqual([
			KEY,
			'Atza|IwEBIFresh',
		]);
	});

	it('refreshes at most once, and never for a 403 that is about a missing role', async () => {
		respond([403, TOKEN_REFUSED]);
		const refresh = jest.fn(async () => 'Atza|IwEBIFresh');
		const run = () =>
			createAmazonSellingPartnerOperation('orders.searchOrders')(
				{
					...context(),
					_refreshAuth: refresh,
				} as unknown as AmazonSellingPartnerContext,
				{ marketplaceIds: ['ATVPDKIKX0DER'] } as never,
			);
		await expect(run()).rejects.toThrow(
			'Amazon SP-API 403: Access to requested resource is denied. (Unauthorized: The access token you provided is revoked, malformed or invalid.)',
		);
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);

		jest.restoreAllMocks();
		sent = [];
		refresh.mockClear();
		respond([
			403,
			{
				errors: [
					{
						code: 'Unauthorized',
						message: 'Access to requested resource is denied.',
						details: '',
					},
				],
			},
		]);
		await expect(run()).rejects.toThrow('Amazon SP-API 403');
		expect(refresh).not.toHaveBeenCalled();
		expect(sent).toHaveLength(1);
	});

	it('keeps the waits of one call under a minute in all and says how long to wait (Y64)', async () => {
		jest.useFakeTimers();
		try {
			// createReport allows 0.0167 calls a second: one 59.9 s wait fits, a second does not.
			respond(
				[429, QUOTA_EXCEEDED],
				[429, QUOTA_EXCEEDED],
				[202, { reportId: '1' }],
			);
			const pending = call('reports.createReport', {
				reportType: 'GET_MERCHANT_LISTINGS_ALL_DATA',
				marketplaceIds: ['ATVPDKIKX0DER'],
			}).catch((caught: unknown) => caught);
			await jest.runAllTimersAsync();
			const error = await pending;
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(429);
			expect((error as ApiError).message).toBe(
				'Amazon SP-API 429: You exceeded your quota for the requested resource. (QuotaExceeded); retry after 60 s',
			);
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it('keeps the signed Easy Ship label link: it is what the booking returns (Y32, Y62)', async () => {
		const signed =
			'https://easyship-labels.s3.amazonaws.com/labels.zip?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=300&X-Amz-Signature=5f1c';
		respond(
			[200, { restrictedDataToken: RDT, expiresIn: 3600 }],
			[
				200,
				{
					...(examples['easyShip.createScheduledPackageBulk'] as object),
					printableDocumentsUrl: signed,
				},
			],
		);
		const result = await call('easyShip.createScheduledPackageBulk', {
			marketplaceId: 'ATVPDKIKX0DER',
			orderScheduleDetailsList: [{ amazonOrderId: '902-3159896-1390916' }],
			labelFormat: 'PDF',
		});
		expect(
			(result as { printableDocumentsUrl: string }).printableDocumentsUrl,
		).toBe(signed);
	});

	it("leaves a return's one-time password out of every read of the return (X68, Y44)", async () => {
		respond([200, examples['externalFulfillmentReturns.getReturn']]);
		const one = JSON.stringify(
			await call('externalFulfillmentReturns.getReturn', {
				returnId: 'ee39cdd9-9caa-47b6-a5b1-7b6a1c6d43d1',
			}),
		);
		expect(one).toContain('"validTill":1612933142');
		expect(one).not.toContain('703669');
		jest.restoreAllMocks();
		respond([200, examples['externalFulfillmentReturns.listReturns']]);
		const list = JSON.stringify(
			await call('externalFulfillmentReturns.listReturns', {}),
		);
		expect(list).toContain('"otpDetails":{"validTill"');
		expect(list).not.toContain('703669');
	});

	it('strips the product type schema link in the read and returns the schema itself from getSchema (Y54, Y62)', async () => {
		const signed =
			'https://selling-partner-definitions-prod-iad.s3.amazonaws.com/schema/amzn1/LUGGAGE.json?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=604800&X-Amz-Signature=8c2d';
		const definition = {
			...(examples[
				'productTypeDefinitions.getDefinitionsProductType'
			] as object),
			schema: {
				checksum: 'c7af9479ca7261645cea9db56c5f720d',
				link: { resource: signed, verb: 'GET' },
			},
		};
		respond([200, definition]);
		const read = await call(
			'productTypeDefinitions.getDefinitionsProductType',
			{
				productType: 'LUGGAGE',
				marketplaceIds: ['ATVPDKIKX0DER'],
			},
		);
		expect(JSON.stringify(read)).toContain(
			'"resource":"https://selling-partner-definitions-prod-iad.s3.amazonaws.com/schema/amzn1/LUGGAGE.json"',
		);

		jest.restoreAllMocks();
		sent = [];
		const schema = {
			$schema:
				'https://schemas.amazon.com/selling-partners/definitions/product-types/meta-schema/v1',
			properties: { item_name: { type: 'array', minItems: 1 } },
		};
		const bytes = new TextEncoder().encode(JSON.stringify(schema));
		files(definition, { [signed]: ['application/json', bytes] });
		const got = await call('productTypeDefinitions.getSchema', {
			productType: 'LUGGAGE',
			marketplaceIds: ['ATVPDKIKX0DER'],
			parentageLevel: 'NONE',
		});
		expect(got).toEqual({
			checksum: 'c7af9479ca7261645cea9db56c5f720d',
			size: bytes.byteLength,
			schema,
		});
		expect(sent[0]?.url).toContain('parentageLevel=NONE');
		// The signed link itself is fetched, without Amazon's token.
		expect(sent[1]?.url).toBe(signed);
		expect(sent[1]?.headers.get('x-amz-access-token')).toBeNull();
	});

	it('downloads a restricted, GZIP report document with an RDT and returns its text (Y21, Y54)', async () => {
		const signed =
			'https://tortuga-prod-na.s3.amazonaws.com/Report_9.txt?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Signature=31ab';
		const text = 'order-id\tpurchase-date\n902-3159896-1390916\t2026-12-08\n';
		documents(
			{
				reportDocumentId: 'amzn1.spdoc.1.9',
				url: signed,
				compressionAlgorithm: 'GZIP',
			},
			{
				[signed]: () =>
					new Response(gzipSync(text), {
						status: 200,
						headers: { 'content-type': 'text/plain; charset=UTF-8' },
					}),
			},
		);
		const got = await call('reports.downloadReportDocument', {
			reportDocumentId: 'amzn1.spdoc.1.9',
			restricted: true,
		});
		expect(got).toEqual({
			contentType: 'text/plain',
			size: Buffer.byteLength(text),
			compressed: true,
			content: text,
		});
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			restrictedResources: [
				{
					method: 'GET',
					path: '/reports/2021-06-30/documents/amzn1.spdoc.1.9',
				},
			],
		});
		expect(sent[1]?.url).toBe(
			`${NA}/reports/2021-06-30/documents/amzn1.spdoc.1.9`,
		);
		expect(sent[1]?.headers.get('x-amz-access-token')).toBe(RDT);
		expect(sent[2]?.headers.get('x-amz-access-token')).toBeNull();
		expect(JSON.stringify(got)).not.toContain('X-Amz');
	});

	it('keeps each download failure reason apart (Y55)', async () => {
		const link =
			'https://d34o8swod1owfl.cloudfront.net/QUERY_DATA_OUTPUT_DOC.txt?Signature=a1&Key-Pair-Id=K2';
		const kiosk = { documentId: 'DocumentId1', documentUrl: link };
		const failing = async (reply: () => Response | Promise<Response>) => {
			jest.restoreAllMocks();
			documents(kiosk, { [link]: reply });
			const error = await call('dataKiosk.downloadDocument', {
				documentId: 'DocumentId1',
			}).catch((caught: unknown) => caught);
			expect(String(error)).not.toContain('Signature');
			return String(error);
		};
		expect(
			await failing(
				() => new Response('<Error>AccessDenied</Error>', { status: 403 }),
			),
		).toContain(
			'the file link was refused (403): it expired or no longer holds; call the operation again for a new link',
		);
		expect(await failing(() => new Response('', { status: 404 }))).toContain(
			'the file is no longer at its link (404)',
		);
		expect(
			await failing(() => {
				throw Object.assign(
					new Error('The operation was aborted due to timeout'),
					{
						name: 'TimeoutError',
					},
				);
			}),
		).toContain('the file download timed out after 60 s');
		expect(
			await failing(() => {
				throw new TypeError('fetch failed', { cause: { code: 'ENOTFOUND' } });
			}),
		).toContain("the file's host could not be found (DNS)");

		jest.restoreAllMocks();
		documents(
			{
				reportDocumentId: 'amzn1.spdoc.1.9',
				url: link,
				compressionAlgorithm: 'GZIP',
			},
			{ [link]: () => new Response('not gzip', { status: 200 }) },
		);
		await expect(
			call('reports.downloadReportDocument', {
				reportDocumentId: 'amzn1.spdoc.1.9',
			}),
		).rejects.toThrow('the file is not valid GZIP');
	});

	it('leaves the 2026-07-04 delivery photo link out and downloads the photo instead (Y44, Y54)', async () => {
		const link =
			'https://pod-photos.s3.amazonaws.com/PKG-abc123def456.jpg?X-Amz-Expires=3600&X-Amz-Signature=77ef';
		const order = JSON.parse(
			JSON.stringify(examples['fulfillmentOutbound.getOrder']),
		) as {
			order: {
				orderId: string;
				shipments: Array<{
					packages: Array<{ tracking: Record<string, unknown> }>;
				}>;
			};
		};
		const tracking = order.order.shipments[0]?.packages[0]?.tracking;
		if (!tracking) throw new Error('the documented order has no package');
		tracking.proofOfDelivery = {
			deliveryPhotoUrl: link,
			receivedBy: 'Front desk',
		};
		respond([200, order]);
		const read = JSON.stringify(
			await call('fulfillmentOutbound.getOrder', {
				orderId: order.order.orderId,
			}),
		);
		expect(read).toContain('"receivedBy":"Front desk"');
		expect(read).not.toContain('pod-photos');

		jest.restoreAllMocks();
		sent = [];
		files(order, { [link]: ['image/jpeg', new Uint8Array([1, 2, 3])] });
		const photo = await call('fulfillmentOutbound.downloadOrderDeliveryPhoto', {
			orderId: order.order.orderId,
			packageId: 'PKG-abc123def456',
		});
		expect(photo).toEqual({
			contentType: 'image/jpeg',
			size: 3,
			contentBase64: 'AQID',
		});
		expect(sent[0]?.url).toContain('shipments=INCLUDE');
		expect(sent[1]?.url).toBe(link);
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
		const app = { ...APP, client_secret: 'amzn1.oa2-cs.v1.notifications' };
		await expect(
			keyBuilder()(
				{
					authType: 'oauth_2',
					meteredOperationId: 'notifications.getDestinations',
					keys: {
						get_integration_credentials: async () => app,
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
			client_id: app.client_id,
			client_secret: app.client_secret,
		});
		expect(sellerToken).not.toHaveBeenCalled();
	});

	it("asks LWA for a grantless app token for shipment tracking, with Amazon's tracking scope", async () => {
		respond([
			200,
			{
				access_token: 'Atc|MQEBITrack',
				token_type: 'bearer',
				expires_in: 3600,
			},
		]);
		const sellerToken = jest.fn(async () => 'Atzr|IwEBIRefresh');
		const app = { ...APP, client_secret: 'amzn1.oa2-cs.v1.tracking' };
		await expect(
			keyBuilder()(
				{
					authType: 'oauth_2',
					meteredOperationId: 'tracking.getShipmentTracking',
					keys: {
						get_integration_credentials: async () => app,
						get_refresh_token: sellerToken,
						get_access_token: sellerToken,
					},
				},
				'endpoint',
			),
		).resolves.toBe('Atc|MQEBITrack');
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(Object.fromEntries(form)).toEqual({
			grant_type: 'client_credentials',
			scope: 'sellingpartnerapi::shipments:track',
			client_id: app.client_id,
			client_secret: app.client_secret,
		});
		expect(sellerToken).not.toHaveBeenCalled();
	});

	it('keeps a grantless app token per integration and scope until it expires, and gets a new one when Amazon refuses it', async () => {
		respond(
			[200, { access_token: 'Atc|MQEBIOne', expires_in: 3600 }],
			[200, { access_token: 'Atc|MQEBITwo', expires_in: 3600 }],
			[200, { access_token: 'Atc|MQEBIThree', expires_in: 3600 }],
		);
		const app = { ...APP, client_secret: 'amzn1.oa2-cs.v1.cache' };
		const ctx = (credentials: typeof app): Record<string, unknown> => ({
			authType: 'oauth_2',
			meteredOperationId: 'notifications.getDestinations',
			keys: { get_integration_credentials: async () => credentials },
		});
		const first = ctx(app);
		await expect(keyBuilder()(first, 'endpoint')).resolves.toBe('Atc|MQEBIOne');
		await expect(keyBuilder()(ctx(app), 'endpoint')).resolves.toBe(
			'Atc|MQEBIOne',
		);
		expect(sent).toHaveLength(1);
		// Another integration (another secret) never gets that token.
		await expect(
			keyBuilder()(
				ctx({ ...app, client_secret: 'amzn1.oa2-cs.v1.other' }),
				'endpoint',
			),
		).resolves.toBe('Atc|MQEBITwo');
		// The refresh hook asks LWA again.
		const refresh = first._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('Atc|MQEBIThree');
		expect(sent).toHaveLength(3);
	});

	it("sends every operation with its own credential: Amazon's app token, an RDT or the seller's token (Y65)", async () => {
		// Amazon's grantless list (developer-docs.amazon.com/sp-api/docs/grantless-operations,
		// updated 2026-09-09) plus sendTestNotification, grantless by its own description.
		// getAuthorizationCode and rotateApplicationClientSecret are left out of the plugin.
		const grantless: Record<string, string> = {
			'notifications.createDestination': 'sellingpartnerapi::notifications',
			'notifications.deleteDestination': 'sellingpartnerapi::notifications',
			'notifications.deleteSubscriptionById':
				'sellingpartnerapi::notifications',
			'notifications.getDestination': 'sellingpartnerapi::notifications',
			'notifications.getDestinations': 'sellingpartnerapi::notifications',
			'notifications.getSubscriptionById': 'sellingpartnerapi::notifications',
			'notifications.sendTestNotification': 'sellingpartnerapi::notifications',
			'tracking.getShipmentTracking': 'sellingpartnerapi::shipments:track',
		};
		expect(AMAZON_SP_GRANTLESS_SCOPES).toEqual(grantless);
		const docs = require('./plugin-docs.yaml') as {
			// `unknown` because example args are free-form YAML values.
			apiExamples: Record<string, { args: Record<string, unknown> }>;
		};
		const seller = 'Atza|IwEBISeller';
		const rdtUrl = '/tokens/2021-03-01/restrictedDataToken';
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = String(input);
			sent.push({
				url,
				method: String(init?.method ?? 'GET'),
				headers: new Headers(init?.headers),
				body: init?.body,
			});
			const json = (body: unknown) =>
				new Response(JSON.stringify(body), {
					status: 200,
					headers: { 'content-type': 'application/json' },
				});
			if (url === AMAZON_LWA_TOKEN_URL) {
				const scope = new URLSearchParams(String(init?.body)).get('scope');
				return json({ access_token: `Atc|${scope}`, expires_in: 3600 });
			}
			if (url.endsWith(rdtUrl)) {
				return json({ restrictedDataToken: RDT, expiresIn: 3600 });
			}
			return json({});
		});
		// Every credential kind is stored: the app's client id and secret, the
		// seller's unexpired access token and refresh token.
		const app = { ...APP, client_secret: 'amzn1.oa2-cs.v1.per-operation' };
		const keys = {
			get_integration_credentials: async () => app,
			get_access_token: async () => seller,
			get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
			get_refresh_token: async () => 'Atzr|IwEBIRefresh',
		};
		const wrong: string[] = [];
		for (const operation of amazonsellingpartnerOperations) {
			sent = [];
			const key = await keyBuilder()(
				{ authType: 'oauth_2', meteredOperationId: operation.id, keys },
				'endpoint',
			);
			const route = `${operation.method} ${operation.path.split('#')[0]}`;
			const sandbox = AMAZON_SP_SANDBOX_ROUTES.has(route);
			await createAmazonSellingPartnerOperation(
				operation.id as Parameters<
					typeof createAmazonSellingPartnerOperation
				>[0],
			)(
				{
					key,
					options: {
						region: 'na',
						...(sandbox ? { environment: 'sandbox' } : {}),
					},
					keys: {},
					db: {},
					$getAccountId: async () => '',
					// `unknown` because a test context fills only the fields the endpoints read.
				} as unknown as AmazonSellingPartnerContext,
				docs.apiExamples[operation.id]?.args as never,
			).catch(() => undefined);
			const toAmazon = sent.filter((item) => item.url !== AMAZON_LWA_TOKEN_URL);
			const restricted = AMAZON_SP_RESTRICTED_ROUTES.has(route);
			const expected = grantless[operation.id]
				? `Atc|${grantless[operation.id]}`
				: restricted
					? RDT
					: seller;
			const first = toAmazon[0];
			const call = toAmazon.find((item) => !item.url.endsWith(rdtUrl));
			const tokens = sent.filter((item) => item.url === AMAZON_LWA_TOKEN_URL);
			if (
				call?.headers.get('x-amz-access-token') !== expected ||
				// The RDT is minted with the seller's token, before the call.
				(restricted &&
					(!first?.url.endsWith(rdtUrl) ||
						first.headers.get('x-amz-access-token') !== seller)) ||
				// Only a grantless operation asks LWA for an app token.
				tokens.length > (grantless[operation.id] ? 1 : 0)
			) {
				wrong.push(operation.id);
			}
		}
		expect(wrong).toEqual([]);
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
					keys: {
						get_integration_credentials: async () => ({
							...APP,
							client_secret: 'amzn1.oa2-cs.v1.refused',
						}),
					},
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

describe('review 6', () => {
	const UPLOAD = {
		marketplaceIds: ['ATVPDKIKX0DER'],
		contentMD5: '1B2M2Y8AsgTpgAmY7PhCfg==',
	};
	const PREVIEW = {
		marketplaceId: 'ATVPDKIKX0DER',
		address: {
			name: 'Northwind Outdoor',
			addressLine1: '2201 Westlake Ave',
			city: 'Seattle',
			stateOrRegion: 'WA',
			postalCode: '98109',
			countryCode: 'US',
		},
		items: [
			{
				sellerSku: 'NW-TENT-2P-GRN',
				quantity: 1,
				sellerFulfillmentOrderItemId: 'NW-MCF-ITEM-1',
			},
		],
	};
	// `unknown` because the call fails with core's ApiError or a plain Error.
	const failure = async (id: string, input: unknown): Promise<string> => {
		const error = await call(id, input).catch((caught: unknown) => caught);
		if (!(error instanceof Error)) throw new Error(`${id} did not fail`);
		return error.message;
	};
	const reason = (message: string) =>
		respond([400, { errors: [{ code: 'InvalidInput', message }] }]);

	it("sends an upload destination's resource with its slashes, as Amazon documents it and its SDK sends it (Y119)", async () => {
		respond([
			201,
			{
				payload: {
					uploadDestinationId: 'sc/aplus-upload-7c1e',
					url: 'https://aplus-media.s3.amazonaws.com/',
					headers: {},
				},
			},
		]);
		await call('uploads.createUploadDestinationForResource', {
			...UPLOAD,
			resource: 'aplus/2020-11-01/contentDocuments',
		});
		expect(sent[0]?.url).toBe(
			`${NA}/uploads/2020-11-01/uploadDestinations/aplus/2020-11-01/contentDocuments?marketplaceIds=ATVPDKIKX0DER&contentMD5=1B2M2Y8AsgTpgAmY7PhCfg%3D%3D`,
		);
		// Amazon's Messaging example starts with a slash: one is dropped.
		await call('uploads.createUploadDestinationForResource', {
			...UPLOAD,
			resource: '/messaging/v1/orders/902-3159896-1390916/messages/invoice',
		});
		expect(new URL(sent[1]?.url ?? '').pathname).toBe(
			'/uploads/2020-11-01/uploadDestinations/messaging/v1/orders/902-3159896-1390916/messages/invoice',
		);
		// No segment can climb out of the route, and nothing is sent.
		for (const resource of [
			'../orders',
			'aplus//contentDocuments',
			'aplus/./x',
		]) {
			expect(
				await failure('uploads.createUploadDestinationForResource', {
					...UPLOAD,
					resource,
				}),
			).toBe('Invalid Amazon SP-API path value');
		}
		expect(sent).toHaveLength(2);
	});

	it("keeps the enum items of a joined list in Amazon's reason (Y81)", async () => {
		reason('includedData BUYER,RECIPIENT is not allowed for this app');
		expect(
			await failure('orders.searchOrders', {
				marketplaceIds: ['ATVPDKIKX0DER'],
				createdAfter: '2026-12-01T00:00:00Z',
				includedData: ['BUYER', 'RECIPIENT'],
			}),
		).toBe(
			'Amazon SP-API 400: includedData BUYER,RECIPIENT is not allowed for this app (InvalidInput)',
		);
	});

	it("keeps an address's country and state codes in Amazon's reason and scrubs the rest (Y49)", async () => {
		reason(
			'Amazon cannot ship to US from this location. Seattle, WA is outside the delivery area of 2201 Westlake Ave.',
		);
		expect(
			await failure('fulfillmentOutbound.getFulfillmentPreview', PREVIEW),
		).toBe(
			'Amazon SP-API 400: Amazon cannot ship to US from this location. [REDACTED], WA is outside the delivery area of [REDACTED]. (InvalidInput)',
		);
	});

	it("returns the seller's company tax id as its last four characters (Y100)", async () => {
		respond([200, examples['sellers.getAccount']]);
		const account = await call('sellers.getAccount', {});
		expect(account).toMatchObject({
			payload: {
				business: {
					name: 'BestSeller Inc.',
					companyTaxIdentificationNumber: '****4321',
				},
			},
		});
		expect(JSON.stringify(account)).not.toContain('987654321');
	});

	it('downloads an invoices export and a government invoice on the server; their 30-second links never come back (Y54, Y56)', async () => {
		const zipLink =
			'https://tax-invoices-na.s3.amazonaws.com/export-18c598f5.zip?X-Amz-Expires=30&X-Amz-Signature=5d1f';
		files(
			{
				invoicesDocument: {
					invoicesDocumentId: '18c598f5-75db-4c1a-bd3e-4c64b36781c5',
					invoicesDocumentUrl: zipLink,
				},
			},
			{ [zipLink]: ['application/zip', new Uint8Array([0x50, 0x4b, 3, 4])] },
		);
		const zip = await call('invoices.downloadInvoicesDocument', {
			invoicesDocumentId: '18c598f5-75db-4c1a-bd3e-4c64b36781c5',
		});
		expect(zip).toEqual({
			contentType: 'application/zip',
			size: 4,
			contentBase64: 'UEsDBA==',
		});
		expect(sent[0]?.url).toBe(
			`${NA}/tax/invoices/2024-06-19/documents/18c598f5-75db-4c1a-bd3e-4c64b36781c5`,
		);
		expect(sent[1]?.url).toBe(zipLink);

		jest.restoreAllMocks();
		sent = [];
		const pdfLink =
			'https://gov-invoices-na.s3.amazonaws.com/nw-inv-0042.pdf?X-Amz-Expires=30&X-Amz-Signature=9a7c';
		files(
			{ invoiceDocument: { invoiceDocumentUrl: pdfLink } },
			{
				[pdfLink]: [
					'application/pdf',
					new Uint8Array([0x25, 0x50, 0x44, 0x46]),
				],
			},
		);
		const pdf = await call('invoices.downloadGovernmentInvoiceDocument', {
			marketplaceId: 'ATVPDKIKX0DER',
			transactionType: 'INBOUND_SHIPMENT',
			shipmentId: 'nw-inv-0042',
			invoiceType: 'REMITTANCE',
		});
		expect(pdf).toEqual({
			contentType: 'application/pdf',
			size: 4,
			contentBase64: 'JVBERg==',
		});
		expect(sent[1]?.url).toBe(pdfLink);
	});

	it('refuses a GZIP document that inflates past the limit, a link that is not https and a schema that is not an object (Y86)', async () => {
		const link =
			'https://tortuga-prod-na.s3-external-1.amazonaws.com/report.gz?X-Amz-Signature=1';
		documents(
			{
				reportDocumentId: 'amzn1.spdoc.1.7',
				url: link,
				compressionAlgorithm: 'GZIP',
			},
			{
				[link]: () =>
					new Response(
						gzipSync(new Uint8Array(AMAZON_SP_DOWNLOAD_LIMIT_BYTES + 1)),
						{
							status: 200,
						},
					),
			},
		);
		expect(
			await failure('reports.downloadReportDocument', {
				reportDocumentId: 'amzn1.spdoc.1.7',
			}),
		).toBe(
			`Amazon SP-API reports.downloadReportDocument: the file is over ${AMAZON_SP_DOWNLOAD_LIMIT_BYTES / 1024 / 1024} MB, core's download limit; request the report for a shorter date range`,
		);

		jest.restoreAllMocks();
		documents(
			{
				reportDocumentId: 'amzn1.spdoc.1.8',
				url: 'http://tortuga-prod-na.s3.amazonaws.com/report.txt',
			},
			{},
		);
		expect(
			await failure('reports.downloadReportDocument', {
				reportDocumentId: 'amzn1.spdoc.1.8',
			}),
		).toBe(
			'Amazon SP-API reports.downloadReportDocument: the file link is not https',
		);

		jest.restoreAllMocks();
		const schemaLink = 'https://schema.amazon.com/TENT.json?X-Amz-Signature=2';
		documents(
			{
				schema: { link: { resource: schemaLink, verb: 'GET' }, checksum: 'c1' },
			},
			{
				[schemaLink]: () =>
					new Response('[1, 2]', {
						status: 200,
						headers: { 'content-type': 'application/json' },
					}),
			},
		);
		expect(
			await failure('productTypeDefinitions.getSchema', {
				productType: 'TENT',
				marketplaceIds: ['ATVPDKIKX0DER'],
			}),
		).toBe(
			'Amazon SP-API productTypeDefinitions.getSchema: the schema document is not a JSON object',
		);
	});

	it("refuses inputs that break the spec's format before sending (Y103)", async () => {
		respond([200, {}]);
		expect(
			await failure('orders.searchOrders', {
				marketplaceIds: ['ATVPDKIKX0DER'],
				createdAfter: 'yesterday',
			}),
		).toBe(
			'Invalid input for amazonsellingpartner orders.searchOrders: createdAfter: Invalid date-time: expected ISO 8601, like 2026-12-10T09:30:00Z',
		);
		expect(sent).toEqual([]);
	});

	it('returns { success: true } for an empty 2xx on a read and a write (Y105)', async () => {
		respond([200, undefined], [202, undefined]);
		await expect(call('sellers.getAccount', {})).resolves.toEqual({
			success: true,
		});
		await expect(
			call('feeds.createFeed', {
				feedType: 'POST_PRODUCT_DATA',
				marketplaceIds: ['ATVPDKIKX0DER'],
				inputFeedDocumentId: '3d4e42b5-1d6e-44e8-a89c-2abfca0625bb',
			}),
		).resolves.toEqual({ success: true });
	});

	it('masks a landed write whose answer has an unexpected shape like any answer (Y110)', async () => {
		respond([
			200,
			{
				sku: 'NW-TENT-2P-GRN',
				status: 'ACCEPTED',
				submissionId: 7,
				issues: [],
				preview:
					'https://m.media-amazon.com/images/I/tent.jpg?X-Amz-Credential=AKIAIOSFODNN7&X-Amz-Signature=abc123',
			},
		]);
		const answer = await call('listingsItems.patchListingsItem', {
			sellerId: 'A2EUQ1WTGCTBG2',
			sku: 'NW-TENT-2P-GRN',
			marketplaceIds: ['ATVPDKIKX0DER'],
			productType: 'TENT',
			patches: [{ op: 'add', path: '/attributes/purchasable_offer' }],
		});
		// `submissionId` is text in Amazon's schema: the answer doesn't parse, and
		// the write landed, so it comes back as it came, its link unsigned.
		expect(answer).toEqual({
			sku: 'NW-TENT-2P-GRN',
			status: 'ACCEPTED',
			submissionId: 7,
			issues: [],
			preview: 'https://m.media-amazon.com/images/I/tent.jpg',
		});
	});

	it('keeps the message whole when a sent identifier or name is only a space (Y106)', async () => {
		reason(
			"Invalid sellerFulfillmentOrderItemId ' ' - send the item's own id.",
		);
		expect(
			await failure('fulfillmentOutbound.getFulfillmentPreview', {
				...PREVIEW,
				items: [{ ...PREVIEW.items[0], sellerFulfillmentOrderItemId: ' ' }],
			}),
		).toBe(
			"Amazon SP-API 400: Invalid sellerFulfillmentOrderItemId ' ' - send the item's own id. (InvalidInput)",
		);
		reason("Address name ' ' is blank - send the recipient's name.");
		expect(
			await failure('fulfillmentOutbound.getFulfillmentPreview', {
				...PREVIEW,
				address: { ...PREVIEW.address, name: ' ' },
			}),
		).toBe(
			"Amazon SP-API 400: Address name ' ' is blank - send the recipient's name. (InvalidInput)",
		);
	});

	it("scrubs a link's token query value on its own, reordered or encoded (Y115)", async () => {
		const token = 'q9Xv2L/mT7+rWc4=';
		const encoded = encodeURIComponent(token);
		reason(
			`displayableOrderComment holds a link: https://track.northwind.co/p?order=NW-1043&token=${token} (sent token=${encoded})`,
		);
		const message = await failure(
			'fulfillmentOutbound.createFulfillmentOrder',
			{
				marketplaceId: 'ATVPDKIKX0DER',
				sellerFulfillmentOrderId: 'NW-MCF-20261208-003',
				displayableOrderId: 'NW-1043',
				displayableOrderDate: '2026-12-08T15:04:05Z',
				displayableOrderComment: `Track it at https://track.northwind.co/p?token=${encoded}&order=NW-1043`,
				shippingSpeedCategory: 'Standard',
				destinationAddress: PREVIEW.address,
				items: [],
			},
		);
		expect(message).not.toContain('q9Xv2L');
		expect(message).toBe(
			'Amazon SP-API 400: displayableOrderComment holds a link: https://track.northwind.co/p?order=[REDACTED]&token=[REDACTED] (sent token=[REDACTED]) (InvalidInput)',
		);
	});

	it('rates an op destructive when one of its request values cancels or deletes (Y118)', () => {
		const levelOf = (id: string) =>
			amazonsellingpartnerEndpointMeta[
				id as keyof typeof amazonsellingpartnerEndpointMeta
			].riskLevel;
		for (const id of [
			'externalFulfillmentShipments.updatePackage', // status: CANCELLED
			'listingsItems.patchListingsItem', // patches[].op: delete
			'messaging.updateAutomationConfiguration', // automationStatus: DEACTIVATED
			'orders.updateVerificationStatus', // status: Cancelled
			'supplySources.updateSupplySourceStatus', // status: Inactive
			'vendorShipments.submitShipments', // transactionType: Cancel
		]) {
			expect([id, levelOf(id)]).toEqual([id, 'destructive']);
		}
		// `requests[].method` names the batched GET; these batches only read prices.
		expect(levelOf('productPricing.getItemOffersBatch')).toBe('read');
	});

	it('keeps the error when a sent field name ends in a word Object inherits, like constructor', async () => {
		// `custom_constructor` once reached Object's inherited `constructor` in the
		// secret-name table, and a TypeError replaced Amazon's 400.
		reason('reportOptions custom_constructor northwind is not supported');
		expect(
			await failure('reports.createReport', {
				reportType: 'GET_MERCHANT_LISTINGS_ALL_DATA',
				marketplaceIds: ['ATVPDKIKX0DER'],
				reportOptions: { custom_constructor: 'northwind' },
			}),
		).toBe(
			'Amazon SP-API 400: reportOptions custom_constructor [REDACTED] is not supported (InvalidInput)',
		);
	});

	it("keeps only Amazon's own host out of a sent value that holds one (Y117)", async () => {
		reason(
			'Comment Ask sellercentral.amazon.com support is not allowed; sellercentral.amazon.com.evil.net is not a host; see sellercentral.amazon.com',
		);
		expect(
			await failure('fulfillmentOutbound.createFulfillmentOrder', {
				marketplaceId: 'ATVPDKIKX0DER',
				sellerFulfillmentOrderId: 'NW-MCF-20261208-004',
				displayableOrderId: 'NW-1044',
				displayableOrderDate: '2026-12-08T15:04:05Z',
				displayableOrderComment: 'Ask sellercentral.amazon.com support',
				shippingSpeedCategory: 'Standard',
				destinationAddress: {
					...PREVIEW.address,
					addressLine2: 'sellercentral.amazon.com.evil.net',
				},
				items: [],
			}),
		).toBe(
			'Amazon SP-API 400: Comment [REDACTED]sellercentral.amazon.com[REDACTED] is not allowed; [REDACTED] is not a host; see sellercentral.amazon.com (InvalidInput)',
		);
	});
});
