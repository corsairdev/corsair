import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import {
	amazonsellingpartnerDefinitions,
	amazonsellingpartnerOperations,
} from './endpoints/manifest';
import type { AmazonSellingPartnerKeyBuilderContext } from './index';

/**
 * Amazon's Selling Partner API (https://developer-docs.amazon.com/sp-api/docs/welcome).
 * Every route takes a Login with Amazon (LWA) access token in the
 * `x-amz-access-token` header; a restricted operation takes a Restricted Data
 * Token there instead. Each region has its own host, and a sandbox host.
 */
export const AMAZONSELLINGPARTNER_API_BASE =
	'https://sellingpartnerapi-na.amazon.com';

/** Login with Amazon's token endpoint: seller token refreshes and grantless app tokens. */
export const AMAZON_LWA_TOKEN_URL = 'https://api.amazon.com/auth/o2/token';

/** North America (`na`), Europe with India and the Middle East (`eu`), Far East (`fe`). */
export type AmazonSellingPartnerRegion = 'na' | 'eu' | 'fe';

/** `sandbox`: Amazon's static sandbox, canned answers that change nothing. */
export type AmazonSellingPartnerEnvironment = 'production' | 'sandbox';

/** The SP-API host for a region and environment. */
export function amazonSellingPartnerHost(
	region: AmazonSellingPartnerRegion,
	environment: AmazonSellingPartnerEnvironment,
): string {
	const sandbox = environment === 'sandbox' ? 'sandbox.' : '';
	return `https://${sandbox}sellingpartnerapi-${region}.amazon.com`;
}

/** `na`, `eu` or `fe` from a stored or configured value; undefined when unset. */
export function parseAmazonSellingPartnerRegion(
	value: string | null | undefined,
): AmazonSellingPartnerRegion | undefined {
	const text = value?.trim().toLowerCase();
	if (!text) return undefined;
	if (text === 'na' || text === 'eu' || text === 'fe') return text;
	throw new Error('Amazon SP-API region must be "na", "eu" or "fe"');
}

/** `production` or `sandbox` from a stored or configured value; undefined when unset. */
export function parseAmazonSellingPartnerEnvironment(
	value: string | null | undefined,
): AmazonSellingPartnerEnvironment | undefined {
	const text = value?.trim().toLowerCase();
	if (!text) return undefined;
	if (text === 'production' || text === 'sandbox') return text;
	throw new Error(
		'Amazon SP-API environment must be "production" or "sandbox"',
	);
}

/**
 * Restricted operations (Amazon's Tokens API list): their answers carry buyer
 * personal data, so each call takes a Restricted Data Token minted for its
 * method and path.
 */
export const AMAZON_SP_RESTRICTED_ROUTES: ReadonlySet<string> = new Set([
	'DELETE /mfn/v0/shipments/{shipmentId}',
	'GET /fba/outbound/brazil/v0/shipments/{shipmentId}',
	'GET /mfn/v0/shipments/{shipmentId}',
	'GET /orders/v0/orders/{orderId}/regulatedInfo',
	'GET /shipping/v1/shipments/{shipmentId}',
	'GET /vendor/directFulfillment/orders/2021-12-28/purchaseOrders',
	'GET /vendor/directFulfillment/orders/2021-12-28/purchaseOrders/{purchaseOrderNumber}',
	'GET /vendor/directFulfillment/shipping/2021-12-28/customerInvoices',
	'GET /vendor/directFulfillment/shipping/2021-12-28/customerInvoices/{purchaseOrderNumber}',
	'GET /vendor/directFulfillment/shipping/2021-12-28/packingSlips',
	'GET /vendor/directFulfillment/shipping/2021-12-28/packingSlips/{purchaseOrderNumber}',
	'GET /vendor/directFulfillment/shipping/2021-12-28/shippingLabels/{purchaseOrderNumber}',
	'POST /easyShip/2022-03-23/packages/bulk',
	'POST /mfn/v0/shipments',
]);

/** Operations Amazon serves only on the sandbox hosts (test data and simulations). */
export const AMAZON_SP_SANDBOX_ROUTES: ReadonlySet<string> = new Set([
	'DELETE /fba/inventory/v1/items/{sellerSku}',
	'GET /vendor/directFulfillment/sandbox/2021-10-28/transactions/{transactionId}',
	'PATCH /externalFulfillment/2024-09-11/shipments/{shipmentId}',
	'POST /externalFulfillment/2024-09-11/shipments',
	'POST /externalFulfillment/2026-07-30/location',
	'POST /fba/inventory/v1/items',
	'POST /fba/inventory/v1/items/inventory',
	'POST /vendor/directFulfillment/sandbox/2021-10-28/orders',
	'PUT /fba/outbound/2020-07-01/fulfillmentOrders/{sellerFulfillmentOrderId}/status',
	'PUT /fulfillment/outbound/2026-07-04/orders/{orderId}/packages/{packageId}',
	'PUT /fulfillment/outbound/2026-07-04/orders/{orderId}/status',
]);

/**
 * Grantless operations and the LWA scope of their app token: Amazon scopes
 * them to the SP-API app, not to one seller.
 */
export const AMAZON_SP_GRANTLESS_SCOPES: Readonly<Record<string, string>> = {
	'notifications.createDestination': 'sellingpartnerapi::notifications',
	'notifications.deleteDestination': 'sellingpartnerapi::notifications',
	'notifications.deleteSubscriptionById': 'sellingpartnerapi::notifications',
	'notifications.getDestination': 'sellingpartnerapi::notifications',
	'notifications.getDestinations': 'sellingpartnerapi::notifications',
	'notifications.getSubscriptionById': 'sellingpartnerapi::notifications',
	'notifications.sendTestNotification': 'sellingpartnerapi::notifications',
	'tracking.getShipmentTracking': 'sellingpartnerapi::shipments:track',
};

/**
 * Seconds per call for the routes Amazon allows less than one call a second
 * (each operation's documented usage plan): the least wait before retrying a 429.
 */
export const AMAZON_SP_SECONDS_PER_CALL: Readonly<Record<string, number>> = {
	'DELETE /dataKiosk/2023-11-15/queries/{queryId}': 45,
	'DELETE /reports/2021-06-30/reports/{reportId}': 45,
	'DELETE /reports/2021-06-30/schedules/{reportScheduleId}': 45,
	'GET /dataKiosk/2023-11-15/documents/{documentId}': 59.9,
	'GET /dataKiosk/2023-11-15/documents/{documentId}#file': 59.9,
	'GET /dataKiosk/2023-11-15/queries': 45,
	'GET /feeds/2021-06-30/documents/{feedDocumentId}': 45,
	'GET /feeds/2021-06-30/documents/{feedDocumentId}#file': 45,
	'GET /feeds/2021-06-30/feeds': 45,
	'GET /finances/2024-06-19/balances': 2,
	'GET /finances/2024-06-19/summary': 2,
	'GET /finances/2024-06-19/transactions': 2,
	'GET /finances/transfers/2024-06-01/paymentMethods': 2,
	'GET /finances/transfers/2024-06-01/payouts': 2,
	'GET /finances/transfers/2024-06-01/payouts/expected': 2,
	'GET /finances/v0/financialEventGroups': 2,
	'GET /orders/2026-01-01/orders': 178.6,
	'GET /orders/2026-01-01/orders/{orderId}': 2,
	'GET /orders/v0/orders/{orderId}/regulatedInfo': 2,
	'GET /products/pricing/v0/competitivePrice': 2,
	'GET /products/pricing/v0/items/{Asin}/offers': 2,
	'GET /products/pricing/v0/price': 2,
	'GET /promotions/2025-12-01/promotions': 10,
	'GET /promotions/2025-12-01/promotions/{promotionId}': 10,
	'GET /promotions/2025-12-01/promotions/{promotionId}/selections/{selectionId}': 10,
	'GET /reports/2021-06-30/documents/{reportDocumentId}': 59.9,
	'GET /reports/2021-06-30/documents/{reportDocumentId}#file': 59.9,
	'GET /reports/2021-06-30/reports': 45,
	'GET /reports/2021-06-30/schedules': 45,
	'GET /reports/2021-06-30/schedules/{reportScheduleId}': 45,
	'GET /sales/v1/orderMetrics': 2,
	'GET /sellers/v1/account': 62.5,
	'GET /sellers/v1/marketplaceParticipations': 62.5,
	'GET /support/2025-02-01/cases/{caseId}': 10,
	'GET /support/2025-02-01/cases/{caseId}/contacts': 10,
	'GET /support/2025-02-01/cases/{caseId}/contacts#attachment': 10,
	'PATCH /orders/v0/orders/{orderId}/regulatedInfo': 2,
	'POST /batches/products/pricing/2022-05-01/items/competitiveSummary': 30.3,
	'POST /batches/products/pricing/2022-05-01/offer/featuredOfferExpectedPrice': 30.3,
	'POST /batches/products/pricing/v0/itemOffers': 10,
	'POST /batches/products/pricing/v0/listingOffers': 2,
	'POST /dataKiosk/2023-11-15/queries': 59.9,
	'POST /feeds/2021-06-30/documents': 2,
	'POST /feeds/2021-06-30/feeds': 120.5,
	'POST /finances/transfers/2024-06-01/payouts': 58.8,
	'POST /products/fees/v0/feesEstimate': 2,
	'POST /reports/2021-06-30/reports': 59.9,
	'POST /reports/2021-06-30/schedules': 45,
	'POST /support/2025-02-01/cases': 10,
};

export const AMAZONSELLINGPARTNER_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** The integration's stored values: the LWA app's client id and secret and the app's environment. */
export type AmazonSellingPartnerIntegrationValues = {
	client_id?: string | null;
	client_secret?: string | null;
	environment?: string | null;
	[key: string]: string | null | undefined;
};

/** The stored-value readers a call uses. */
export type AmazonSellingPartnerKeys = {
	get_region?: () => Promise<string | null | undefined>;
	get_integration_credentials?: () => Promise<AmazonSellingPartnerIntegrationValues>;
};

/** What a call needs from the endpoint context. */
export type AmazonSellingPartnerCallContext = {
	key: string;
	tenantId?: string;
	options: { environment?: string; region?: string };
	keys?: AmazonSellingPartnerKeys;
	/** Set by the keyBuilder: a new token (core's refresh, or a new grantless app token). */
	_refreshAuth?: () => Promise<string>;
};

/** The integration's stored values, or none when it has no DEK yet. */
async function integrationValues(
	keys: AmazonSellingPartnerKeys | undefined,
): Promise<AmazonSellingPartnerIntegrationValues> {
	const read = keys?.get_integration_credentials?.bind(keys);
	if (!read) return {};
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return {};
		}
		throw error;
	}
}

/**
 * The app's environment: the plugin option, else the integration's stored
 * `environment`, else production. Both are app-level, so when both are set
 * they must agree.
 */
export async function environmentOf(
	ctx: Pick<AmazonSellingPartnerCallContext, 'options' | 'keys'>,
): Promise<AmazonSellingPartnerEnvironment> {
	const option = parseAmazonSellingPartnerEnvironment(ctx.options.environment);
	const stored = parseAmazonSellingPartnerEnvironment(
		(await integrationValues(ctx.keys)).environment,
	);
	if (option && stored && option !== stored) {
		throw new Error(
			`Amazon SP-API environment option "${option}" and the integration's stored environment "${stored}" disagree`,
		);
	}
	return option ?? stored ?? 'production';
}

/**
 * The account's region: its stored `region`, else (default tenant only) the
 * `region` option. A seller authorizes an app per region, so there is no
 * fallback: a token sent to another region's host would fail or read
 * another marketplace.
 */
export async function regionOf(
	ctx: Pick<AmazonSellingPartnerCallContext, 'options' | 'keys' | 'tenantId'>,
): Promise<AmazonSellingPartnerRegion> {
	const read = ctx.keys?.get_region?.bind(ctx.keys);
	const stored = parseAmazonSellingPartnerRegion(
		read ? await tryGetStoredKey(read) : undefined,
	);
	const local =
		(ctx.tenantId ?? 'default') === 'default'
			? parseAmazonSellingPartnerRegion(ctx.options.region)
			: undefined;
	const region = stored ?? local;
	if (!region) {
		throw new Error(
			"Amazon SP-API region is not set: store the account's region (na, eu or fe)",
		);
	}
	return region;
}

// Hash the entire grant so changing any credential invalidates the cached token.
const lwaTokens = new Map<string, { token: string; renewAt: number }>();

type LwaGrant = { client_id: string; client_secret: string } & (
	| { grant_type: 'client_credentials'; scope: string }
	| { grant_type: 'refresh_token'; refresh_token: string }
);

type AccountContext = Extract<
	AmazonSellingPartnerKeyBuilderContext,
	{ authType: 'api_key' }
>;

/** A seller-owned SP-API app. All four values belong to this account. */
export async function getAmazonAccountToken(
	ctx: AccountContext,
	scope?: string,
	fresh = false,
): Promise<string> {
	const { keys } = ctx;
	const [id, secret, token, storedRegion] = await Promise.all([
		tryGetStoredKey(() => keys.get_client_id()),
		tryGetStoredKey(() => keys.get_client_secret()),
		tryGetStoredKey(() => keys.get_api_key()),
		tryGetStoredKey(() => keys.get_region()),
	]);
	const region = parseAmazonSellingPartnerRegion(storedRegion);
	if (!id?.trim() || !secret?.trim() || !token?.trim() || !region) {
		throw new AuthMissingError('amazonsellingpartner', 'api_key');
	}
	const app = { client_id: id.trim(), client_secret: secret.trim() };
	const grant: LwaGrant = scope
		? { ...app, grant_type: 'client_credentials', scope }
		: { ...app, grant_type: 'refresh_token', refresh_token: token.trim() };
	const cacheKey = createHash('sha256')
		.update(JSON.stringify([ctx.tenantId, region, token, grant]))
		.digest('hex');
	const exchange = () => exchangeLwaGrant(grant, cacheKey, fresh, true);
	return keys.single_flight?.('amazon-lwa-' + cacheKey, exchange) ?? exchange();
}

/**
 * Asks Login with Amazon for an app token (client credentials) with the
 * grantless scope given, using the integration's LWA client id and secret.
 * The token is kept until a minute before it expires; `fresh` asks for a new
 * one (Amazon refused the kept one).
 */
export async function getAmazonGrantlessToken(
	ctx: { keys?: AmazonSellingPartnerKeys },
	scope: string,
	fresh = false,
): Promise<string> {
	const credentials = await integrationValues(ctx.keys);
	if (!credentials.client_id || !credentials.client_secret) {
		throw new Error(
			"Amazon SP-API grantless operations need the app's LWA client id and secret on the integration",
		);
	}
	const grant: LwaGrant = {
		grant_type: 'client_credentials',
		scope,
		client_id: credentials.client_id,
		client_secret: credentials.client_secret,
	};
	const cacheKey = createHash('sha256')
		.update(JSON.stringify(grant))
		.digest('hex');
	return exchangeLwaGrant(grant, cacheKey, fresh, false);
}

async function exchangeLwaGrant(
	grant: LwaGrant,
	cacheKey: string,
	fresh: boolean,
	accountOwned: boolean,
): Promise<string> {
	const kept = lwaTokens.get(cacheKey);
	if (kept && !fresh && kept.renewAt > Date.now()) return kept.token;
	lwaTokens.delete(cacheKey);
	const response = await fetch(AMAZON_LWA_TOKEN_URL, {
		method: 'POST',
		redirect: 'error',
		signal: AbortSignal.timeout(10_000),
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: new URLSearchParams(grant),
	});
	// `unknown` because the LWA answer is untrusted JSON, narrowed below.
	const answer: unknown = await response.json().catch(() => undefined);
	const fields =
		typeof answer === 'object' && answer !== null
			? // `unknown` because each field is narrowed on its own.
				(answer as Record<string, unknown>)
			: {};
	if (
		response.ok &&
		typeof fields.access_token === 'string' &&
		fields.access_token.length > 0
	) {
		const lifetime =
			typeof fields.expires_in === 'number' && fields.expires_in > 0
				? fields.expires_in
				: 3600;
		if (lwaTokens.size >= 100) lwaTokens.clear();
		lwaTokens.set(cacheKey, {
			token: fields.access_token,
			renewAt: Date.now() + Math.max(0, lifetime - 60) * 1000,
		});
		return fields.access_token;
	}
	// A provider's description can echo the submitted credentials.
	if (accountOwned) {
		throw new Error(
			`Amazon LWA ${response.status}: check the LWA client ID, client secret and seller refresh token`,
		);
	}
	const code =
		typeof fields.error === 'string' && /^[a-z_]{3,64}$/.test(fields.error)
			? fields.error
			: undefined;
	const reason =
		typeof fields.error_description === 'string'
			? fields.error_description.trim().slice(0, 200)
			: undefined;
	throw new Error(
		`Amazon LWA ${response.status}: grantless token refused${reason ? `: ${reason}` : ''}${code ? ` (${code})` : ''}`,
	);
}

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeAmazonSellingPartnerPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Amazon SP-API path value');
	}
	return encodeURIComponent(value);
}

/**
 * Routes whose path value is itself an API path, sent with its slashes: the
 * uploads route's `{resource}` names what the upload is for
 * (`aplus/2020-11-01/contentDocuments`), and Amazon documents the whole path
 * as `/uploads/2020-11-01/uploadDestinations/aplus/2020-11-01/contentDocuments`.
 * Amazon's SDK does the same: selling-partner-api-sdk
 * java/.../uploads/v2020_11_01/UploadsApi.java (createUploadDestinationForResource)
 * inserts `resource` unescaped, while every other value goes through
 * escapeString (Y119).
 */
const LITERAL_SLASH_VALUES: Readonly<Record<string, string>> = {
	'/uploads/2020-11-01/uploadDestinations/{resource}': 'resource',
};

/**
 * A path value sent with its slashes: one leading `/` dropped (Amazon's
 * Messaging example starts with one), each segment encoded, and an empty, `.`
 * or `..` segment refused, so the value can't climb out of the route.
 */
export function encodeAmazonSellingPartnerResourcePath(value: string): string {
	return value
		.replace(/^\//, '')
		.split('/')
		.map(encodeAmazonSellingPartnerPathValue)
		.join('/');
}

/** The route with its slash-keeping value (if any) filled in. */
function withLiteralSlashes(
	path: string,
	parameters: Record<string, string> = {},
): string {
	const name = LITERAL_SLASH_VALUES[path];
	const value = name === undefined ? undefined : parameters[name];
	if (name === undefined || value === undefined) return path;
	return path.replace(
		`{${name}}`,
		encodeAmazonSellingPartnerResourcePath(value),
	);
}

export type AmazonSellingPartnerHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type AmazonSellingPartnerRequest = {
	method: AmazonSellingPartnerHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/** A JSON route: a 2xx body that isn't JSON throws instead of counting as the answer. */
	requireJsonResponse?: boolean;
	/** Send a Restricted Data Token (a restricted report type's document). */
	restricted?: boolean;
};

/** The API base for a call: the account's region and the app's environment. */
export async function baseUrlOf(
	ctx: Pick<AmazonSellingPartnerCallContext, 'options' | 'keys' | 'tenantId'>,
): Promise<string> {
	const [region, environment] = await Promise.all([
		regionOf(ctx),
		environmentOf(ctx),
	]);
	return amazonSellingPartnerHost(region, environment);
}

/** A route with its `{name}` placeholders filled as the call sends them. */
export function concretePath(
	path: string,
	parameters: Record<string, string> = {},
): string {
	return withLiteralSlashes(path, parameters).replace(
		/\{([^}]+)\}/g,
		(_, name: string) =>
			encodeAmazonSellingPartnerPathValue(parameters[name] ?? ''),
	);
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeAmazonSellingPartnerPathValue,
		TIMEOUT: AMAZONSELLINGPARTNER_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			'x-amz-access-token': `${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Amazon answers 429 when a route's usage plan (a rate per second and a
 * burst) is used up and recommends retrying with backoff. Its
 * `x-amzn-RateLimit-Limit` header carries the rate as a decimal (0.0167),
 * which core's integer parsing can't read, so the documented rate of each
 * route (AMAZON_SP_SECONDS_PER_CALL) sets the least wait. Core sleeps any
 * `Retry-After` in full, however long, so it sends each request once (`maxRetries: 0`) and
 * `makeAmazonSellingPartnerRequest` retries a 429 itself: up to three times,
 * after `Retry-After` (seconds) or 1, 2 and 4 seconds (at least the route's
 * interval), and never when one wait, or all the waits of the call together,
 * would pass a minute. That 429 reaches the caller at once with its
 * `retryAfter` and how long to wait in the message.
 */
export const AMAZONSELLINGPARTNER_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const AMAZONSELLINGPARTNER_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const AMAZONSELLINGPARTNER_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The most one call waits in all its retries (Y64): a retry that would pass
 * it is not made, and the 429 says how long to wait.
 */
export const AMAZONSELLINGPARTNER_MAX_TOTAL_WAIT_MS = 60_000;

/**
 * Amazon's answer to a revoked, malformed or expired access token: 403 with
 * code `Unauthorized` and details naming the access token. Core refreshes on
 * 401 only (Y63). A 403 for a role the app lacks has no such details.
 */
export function isAmazonTokenRefused(error: ApiError): boolean {
	if (error.status !== 403) return false;
	// `unknown` because the error body is untrusted JSON or text, narrowed below.
	let body: unknown = error.body;
	if (typeof body === 'string') {
		try {
			body = JSON.parse(body);
		} catch {
			return false;
		}
	}
	const errors =
		typeof body === 'object' && body !== null
			? // `unknown` because the body's fields are narrowed one by one.
				(body as Record<string, unknown>).errors
			: undefined;
	return (
		Array.isArray(errors) &&
		errors.some((entry) => {
			if (typeof entry !== 'object' || entry === null) return false;
			// `unknown` because each entry's fields are narrowed one by one.
			const { code, details } = entry as Record<string, unknown>;
			return (
				code === 'Unauthorized' &&
				typeof details === 'string' &&
				/access token/i.test(details)
			);
		})
	);
}

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function amazonSellingPartnerRetryWaitMs(
	error: ApiError,
	attempt: number,
	secondsPerCall = 0,
): number | undefined {
	if (error.status !== 429 || attempt > AMAZONSELLINGPARTNER_MAX_RETRIES)
		return undefined;
	const wait =
		error.retryAfter ??
		Math.max(1000 * 2 ** (attempt - 1), Math.ceil(secondsPerCall * 1000));
	return wait > AMAZONSELLINGPARTNER_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(
	options: AmazonSellingPartnerRequest,
): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Amazon SP-API call through core's transport; retries a 429
 * as `amazonSellingPartnerRetryWaitMs` allows and raises `ApiError` with the
 * status.
 */
export async function makeAmazonSellingPartnerRequest(
	ctx: AmazonSellingPartnerCallContext,
	options: AmazonSellingPartnerRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('amazonsellingpartner', 'oauth_2');
	}
	const base = await baseUrlOf(ctx);
	const route = `${options.method} ${options.path}`;
	if (
		AMAZON_SP_SANDBOX_ROUTES.has(route) &&
		!base.startsWith('https://sandbox.')
	) {
		throw new Error(
			'Amazon SP-API answers this operation only in the sandbox: set environment to sandbox',
		);
	}
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		// The uploads route's `{resource}` is filled here with its slashes; the
		// value stays in `path` so an error that quotes it is still scrubbed (Y119).
		url: withLiteralSlashes(options.path, options.pathParameters),
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
		...(options.requireJsonResponse ? { requireJsonResponse: true } : {}),
	};
	// The LWA (or grantless app) token; a restricted call sends the Restricted
	// Data Token minted for it instead.
	let key = ctx.key;
	let token: string | undefined;
	let refreshed = false;
	let waited = 0;
	const restricted =
		AMAZON_SP_RESTRICTED_ROUTES.has(route) || options.restricted === true;
	for (let attempt = 1; ; attempt++) {
		try {
			if (token === undefined) {
				token = restricted
					? await restrictedDataToken(
							base,
							key,
							options.method,
							concretePath(options.path, options.pathParameters),
						)
					: key;
			}
			// operations.ts cleans the decoded answer (withoutLinkSecrets).
			return await request<unknown>(configFor(base, token), requestOptions, {
				rateLimitConfig: AMAZONSELLINGPARTNER_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			// Amazon answers a revoked or invalid token with 403, not the 401 core
			// refreshes on: refresh once and send the call again (a refused call
			// changed nothing).
			if (
				error instanceof ApiError &&
				!refreshed &&
				ctx._refreshAuth &&
				isAmazonTokenRefused(error)
			) {
				refreshed = true;
				key = await ctx._refreshAuth();
				token = undefined;
				continue;
			}
			const wait =
				error instanceof ApiError
					? amazonSellingPartnerRetryWaitMs(
							error,
							attempt,
							AMAZON_SP_SECONDS_PER_CALL[route],
						)
					: undefined;
			if (
				wait !== undefined &&
				waited + wait <= AMAZONSELLINGPARTNER_MAX_TOTAL_WAIT_MS
			) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				const after =
					error.status === 429
						? (error.retryAfter ??
							Math.max(
								1000,
								Math.ceil((AMAZON_SP_SECONDS_PER_CALL[route] ?? 1) * 1000),
							))
						: undefined;
				throw withoutRequestData(
					error,
					token ?? key,
					base,
					after === undefined
						? undefined
						: `retry after ${Math.ceil(after / 1000)} s`,
				);
			}
			throw error;
		}
	}
}

/**
 * Fields left out of an answer (Y20), by route: links a download operation
 * fetches instead (a support attachment's 15-minute link, a delivery image's
 * one-hour link, the 2026-07-04 delivery photo) and a return's one-time
 * password.
 */
const AMAZON_SP_DROPPED_FIELDS: Readonly<Record<string, readonly string[]>> = {
	'GET /externalFulfillment/2024-09-11/returns': ['otp'],
	'GET /externalFulfillment/2024-09-11/returns/{returnId}': ['otp'],
	'GET /fba/outbound/2020-07-01/fulfillmentOrders/{sellerFulfillmentOrderId}': [
		'url',
	],
	'GET /fulfillment/outbound/2026-07-04/orders': ['deliveryPhotoUrl'],
	'GET /fulfillment/outbound/2026-07-04/orders/{orderId}': ['deliveryPhotoUrl'],
	'GET /support/2025-02-01/cases/{caseId}/contacts': ['downloadUrl'],
	'POST /fulfillment/outbound/2026-07-04/orders': ['deliveryPhotoUrl'],
};

/**
 * Routes of operations that need approval and answer a link (report, feed and
 * Data Kiosk documents, labels, invoices, upload destinations): the link is
 * what the call is for, so it stays signed (Y32).
 */
export const AMAZON_SP_LINK_ROUTES: ReadonlySet<string> = new Set([
	'GET /awd/2024-05-09/inboundShipments/{shipmentId}/labels',
	'GET /dataKiosk/2023-11-15/documents/{documentId}',
	'GET /fba/inbound/v0/shipments/{shipmentId}/billOfLading',
	'GET /fba/inbound/v0/shipments/{shipmentId}/labels',
	'GET /feeds/2021-06-30/documents/{feedDocumentId}',
	'GET /inbound/fba/2024-03-20/inboundPlans/{inboundPlanId}/shipments/{shipmentId}/deliveryChallanDocument',
	'GET /reports/2021-06-30/documents/{reportDocumentId}',
	'GET /tax/invoices/2024-06-19/documents/{invoicesDocumentId}',
	'GET /tax/invoices/2024-06-19/governmentInvoiceRequests/{shipmentId}',
	'POST /aplus/2020-11-01/media',
	'POST /easyShip/2022-03-23/packages/bulk',
	'POST /feeds/2021-06-30/documents',
	'POST /fulfillment/outbound/2026-07-04/orders',
	'POST /inbound/fba/2024-03-20/items/labels',
	'POST /messaging/2026-04-20/automationConfigurations',
	'POST /service/v1/documents',
	'POST /uploads/2020-11-01/uploadDestinations/{resource}',
	'PUT /externalFulfillment/2024-09-11/shipments/{shipmentId}/shipLabels',
	'PUT /fba/outbound/2020-07-01/fulfillmentOrders/{sellerFulfillmentOrderId}/return',
	'PUT /messaging/2026-04-20/automationConfigurations/{automationId}',
]);

/**
 * An answer as the caller gets it: the dropped link fields out (Y20) and,
 * outside the approval operations that answer a link (Y32), every link's
 * signing parameters removed (Y50). `route` is the method and route template.
 */
// `unknown` because the answer is untrusted provider JSON walked as it is.
export function withoutLinkSecrets(route: string, answer: unknown): unknown {
	const dropped = AMAZON_SP_DROPPED_FIELDS[route];
	const lastFour = AMAZON_SP_LAST_FOUR[route];
	let kept = dropped ? withoutFields(answer, dropped) : answer;
	if (lastFour) kept = withLastFour(kept, lastFour);
	return AMAZON_SP_LINK_ROUTES.has(route) ? kept : withoutSignedLinks(kept);
}

/**
 * Personal identifiers an answer names only so the seller can recognise them
 * (Y100): a sole proprietor's company tax id can be their national id number,
 * so `sellers.getAccount` returns its last four characters. Buyer VAT numbers
 * on orders and invoices stay whole: invoicing needs them.
 */
const AMAZON_SP_LAST_FOUR: Readonly<Record<string, readonly string[]>> = {
	'GET /sellers/v1/account': ['companyTaxIdentificationNumber'],
};

/** The value as `****` and its last four characters (all stars when it is that short). */
// `unknown` because the answer is untrusted provider JSON walked as it is.
function withLastFour(value: unknown, names: readonly string[]): unknown {
	if (Array.isArray(value))
		return value.map((item) => withLastFour(item, names));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).map(([key, inner]) => [
			key,
			names.includes(key) && typeof inner === 'string'
				? `****${inner.length > 4 ? inner.slice(-4) : ''}`
				: withLastFour(inner, names),
		]),
	);
}

/** Query parameters that sign or key a link: S3 and CloudFront signatures, access keys and tokens. */
const SIGNING_PARAMETER =
	/^(x-amz-.+|signature|awsaccesskeyid|expires|key-pair-id|policy|access_?key|access_token|token|sig)$/i;

/**
 * The answer with every link's signing parameters and user info removed
 * (Y50): a presigned or keyed link works for whoever holds it. The rest of
 * the link stays, so it still names the file.
 */
// `unknown` because the answer is untrusted provider JSON walked as it is.
function withoutSignedLinks(value: unknown, depth = 0): unknown {
	if (depth > 64) return value;
	if (typeof value === 'string') return unsignedLink(value);
	if (Array.isArray(value)) {
		return value.map((item) => withoutSignedLinks(item, depth + 1));
	}
	// Plain JSON objects only (from any realm): bytes and class instances stay as they are.
	if (
		typeof value !== 'object' ||
		value === null ||
		ArrayBuffer.isView(value) ||
		Object.prototype.toString.call(value) !== '[object Object]'
	) {
		return value;
	}
	return Object.fromEntries(
		Object.entries(value).map(([key, inner]) => [
			key,
			withoutSignedLinks(inner, depth + 1),
		]),
	);
}

/** A link without its signing parameters and user info; any other text as it is. */
function unsignedLink(text: string): string {
	if (!/^https?:\/\//i.test(text)) return text;
	let url: URL;
	try {
		url = new URL(text);
	} catch {
		return text;
	}
	const signing = [...url.searchParams.keys()].filter((name) =>
		SIGNING_PARAMETER.test(name),
	);
	if (signing.length === 0 && !url.username && !url.password) return text;
	for (const name of new Set(signing)) url.searchParams.delete(name);
	url.username = '';
	url.password = '';
	return url.toString();
}

/**
 * The largest file a download operation reads, after decompression: 25 MiB,
 * core's public download limit (`DOWNLOAD_MAX_BYTES` in corsair/http). Base64
 * adds a third to a binary file.
 */
export const AMAZON_SP_DOWNLOAD_LIMIT_BYTES = 25 * 1024 * 1024;

/** How long one file download may take. */
export const AMAZON_SP_DOWNLOAD_TIMEOUT_MS = 60_000;

/** A link a download operation found in its source answer. */
type AmazonSellingPartnerFoundLink = {
	url: string;
	fileName?: string;
	/** The file itself is GZIP-compressed (a document's `compressionAlgorithm`). */
	gzip?: boolean;
	/** Amazon's checksum of the file, when it gives one. */
	checksum?: string;
};

type AmazonSellingPartnerDownload = {
	/** What the operation returns: a file's bytes, a document's text, or a parsed JSON Schema. */
	kind: 'file' | 'document' | 'schema';
	/** Query values the source route always gets. */
	query?: Record<string, string | number>;
	/** The link (and file name) the selector names in the source answer. */
	find: (
		// `unknown` because the source answer is provider JSON walked as it is.
		answer: unknown,
		// `unknown` because each selector keeps its validated type.
		select: Record<string, unknown>,
	) => AmazonSellingPartnerFoundLink | undefined;
	/** Why nothing matched. */
	missing: string;
	/** What to do instead when the file is over the limit. */
	tooLarge: string;
};

/** A field of a JSON object, or undefined. */
// `unknown` because the walk covers provider JSON of any shape.
function fieldOf(value: unknown, name: string): unknown {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)[name]
		: undefined;
}

/** A report or feed document's link and compression. */
// `unknown` because the source answer is provider JSON walked as it is.
function documentLink(
	answer: unknown,
): AmazonSellingPartnerFoundLink | undefined {
	const url = fieldOf(answer, 'url');
	if (typeof url !== 'string') return undefined;
	return { url, gzip: fieldOf(answer, 'compressionAlgorithm') === 'GZIP' };
}

/**
 * Server-side downloads for links that expire in minutes or are left out of
 * reads (Y54): each reads its source route with the link kept, fetches the
 * file and returns its content; the link itself is never returned.
 */
export const AMAZON_SP_DOWNLOADS: Readonly<
	Record<string, AmazonSellingPartnerDownload>
> = {
	'dataKiosk.downloadDocument': {
		kind: 'document',
		find: (answer) => {
			const url = fieldOf(answer, 'documentUrl');
			return typeof url === 'string' ? { url } : undefined;
		},
		missing: 'Amazon answered the document without its link',
		tooLarge: 'narrow the query',
	},
	'feeds.downloadFeedDocument': {
		kind: 'document',
		find: documentLink,
		missing: 'Amazon answered the feed document without its link',
		tooLarge: 'read it in Seller Central',
	},
	'fulfillmentOutbound.downloadDeliveryImage': {
		kind: 'file',
		find: (answer, select) => {
			for (const item of objectsIn(answer)) {
				if (item.packageNumber !== select.packageNumber) continue;
				for (const document of objectsIn(item)) {
					if (
						document.documentType === 'DELIVERY_IMAGE' &&
						typeof document.url === 'string'
					) {
						return { url: document.url };
					}
				}
			}
			return undefined;
		},
		missing:
			'no delivery image for that package: Amazon has one only after delivery, and only for some carriers and marketplaces',
		tooLarge: 'open it in Seller Central',
	},
	'fulfillmentOutbound.downloadOrderDeliveryPhoto': {
		kind: 'file',
		query: { shipments: 'INCLUDE' },
		find: (answer, select) => {
			for (const item of objectsIn(answer)) {
				if (item.packageId !== select.packageId) continue;
				for (const inner of objectsIn(item)) {
					if (typeof inner.deliveryPhotoUrl === 'string') {
						return { url: inner.deliveryPhotoUrl };
					}
				}
			}
			return undefined;
		},
		missing:
			'no delivery photo for that package: Amazon has one only after delivery, and only for some carriers',
		tooLarge: 'open it in Seller Central',
	},
	'invoices.downloadGovernmentInvoiceDocument': {
		kind: 'file',
		find: (answer) => {
			const url = fieldOf(
				fieldOf(answer, 'invoiceDocument'),
				'invoiceDocumentUrl',
			);
			return typeof url === 'string' ? { url } : undefined;
		},
		missing:
			'Amazon answered the government invoice without its link: check invoices.getGovernmentInvoiceStatus first',
		tooLarge: 'download it in Seller Central',
	},
	'invoices.downloadInvoicesDocument': {
		kind: 'file',
		find: (answer) => {
			const url = fieldOf(
				fieldOf(answer, 'invoicesDocument'),
				'invoicesDocumentUrl',
			);
			return typeof url === 'string' ? { url } : undefined;
		},
		missing: 'Amazon answered the invoices document without its link',
		tooLarge: 'export a shorter date range',
	},
	'productTypeDefinitions.getSchema': {
		kind: 'schema',
		find: (answer) => {
			const schema = fieldOf(answer, 'schema');
			const url = fieldOf(fieldOf(schema, 'link'), 'resource');
			const checksum = fieldOf(schema, 'checksum');
			if (typeof url !== 'string') return undefined;
			return typeof checksum === 'string' ? { url, checksum } : { url };
		},
		missing:
			'Amazon answered the product type definition without a schema link',
		tooLarge:
			'pass parentageLevel (NONE, CHILD or PARENT) or requirements LISTING_OFFER_ONLY for a smaller schema',
	},
	'reports.downloadReportDocument': {
		kind: 'document',
		find: documentLink,
		missing: 'Amazon answered the report document without its link',
		tooLarge: 'request the report for a shorter date range',
	},
	'support.downloadAttachment': {
		kind: 'file',
		query: { maxResults: 50 },
		find: (answer, select) => {
			// Amazon names attachments only by file name, so two contacts can hold
			// an `invoice.pdf` each: the contactId picks one, and none is guessed.
			const found: AmazonSellingPartnerFoundLink[] = [];
			const contacts = fieldOf(answer, 'contacts');
			for (const contact of Array.isArray(contacts) ? contacts : []) {
				if (
					select.contactId !== undefined &&
					fieldOf(contact, 'contactId') !== select.contactId
				) {
					continue;
				}
				for (const item of objectsIn(contact)) {
					if (
						item.name === select.attachmentName &&
						typeof item.downloadUrl === 'string'
					) {
						found.push({ url: item.downloadUrl, fileName: String(item.name) });
					}
				}
			}
			if (found.length > 1) {
				throw new Error(
					select.contactId === undefined
						? `Amazon SP-API support.downloadAttachment: ${found.length} attachments on this page are named that; pass the contactId from support.listContacts`
						: `Amazon SP-API support.downloadAttachment: that contact holds ${found.length} attachments with that name, and Amazon gives them no other id; open them in Seller Central`,
				);
			}
			return found[0];
		},
		missing:
			'no attachment with that name (in that contact, when contactId is given) on this page of the case contacts; pass the nextToken from support.listContacts to look on the next page',
		tooLarge: 'open it in Seller Central',
	},
};

/** Every object inside a JSON value, the value itself first. */
// `unknown` because the walk covers provider JSON of any shape.
function* objectsIn(
	value: unknown,
	depth = 0,
): Generator<Record<string, unknown>> {
	if (depth > 64 || typeof value !== 'object' || value === null) return;
	if (Array.isArray(value)) {
		for (const item of value) yield* objectsIn(item, depth + 1);
		return;
	}
	const record = value as Record<string, unknown>;
	yield record;
	for (const inner of Object.values(record)) yield* objectsIn(inner, depth + 1);
}

/** What a download operation returns. */
export type AmazonSellingPartnerDownloaded =
	| {
			fileName?: string;
			contentType: string;
			size: number;
			contentBase64: string;
	  }
	| {
			contentType: string;
			size: number;
			compressed: boolean;
			content?: string;
			contentBase64?: string;
	  }
	| {
			checksum?: string;
			size: number;
			// `unknown` because the schema is Amazon's JSON Schema document, any shape.
			schema: Record<string, unknown>;
	  };

/** A download failure in words (Y55): a timeout, an unknown host or the network error's code. */
// `unknown` because fetch rejects with any value.
function downloadFailure(error: unknown): string {
	const name = error instanceof Error ? error.name : '';
	if (name === 'TimeoutError' || name === 'AbortError') {
		return `the file download timed out after ${AMAZON_SP_DOWNLOAD_TIMEOUT_MS / 1000} s`;
	}
	const cause =
		error instanceof Error ? fieldOf(error.cause, 'code') : undefined;
	const code = typeof cause === 'string' ? cause : undefined;
	if (code === 'ENOTFOUND' || code === 'EAI_AGAIN') {
		return "the file's host could not be found (DNS)";
	}
	return `the file download failed (${code ?? (name || 'network error')})`;
}

/** The body, failing once it passes the download limit. */
async function readCapped(
	response: Response,
	tooLarge: () => Error,
): Promise<Uint8Array> {
	const chunks: Uint8Array[] = [];
	let size = 0;
	if (response.body) {
		const reader = response.body.getReader();
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > AMAZON_SP_DOWNLOAD_LIMIT_BYTES) {
				await reader.cancel();
				throw tooLarge();
			}
			chunks.push(value);
		}
	}
	return Buffer.concat(chunks);
}

/** The bytes as text in the charset the download names (UTF-8 by default), or undefined when they are not text. */
function asText(bytes: Uint8Array, contentType: string): string | undefined {
	const charset =
		/charset="?([^";]+)"?/i.exec(contentType)?.[1]?.trim() || 'utf-8';
	const decoder = (() => {
		try {
			return new TextDecoder(charset, { fatal: true });
		} catch {
			// A charset label the runtime doesn't know: read it as UTF-8.
			return new TextDecoder('utf-8', { fatal: true });
		}
	})();
	try {
		const text = decoder.decode(bytes);
		return text.includes('\u0000') ? undefined : text;
	} catch {
		return undefined;
	}
}

/**
 * Fetches the file a download operation found through its presigned link: no
 * Amazon token goes with it, one attempt, at most
 * AMAZON_SP_DOWNLOAD_LIMIT_BYTES (after decompression) within
 * AMAZON_SP_DOWNLOAD_TIMEOUT_MS, and the link is never part of the answer or
 * an error. Each failure keeps its reason (Y55): an expired or refused link, a
 * missing file, the size limit, a timeout, an unknown host, a bad GZIP file.
 */
export async function amazonSellingPartnerDownload(
	id: string,
	// `unknown` because the source answer is provider JSON walked as it is.
	answer: unknown,
	// `unknown` because each selector keeps its validated type.
	select: Record<string, unknown>,
): Promise<AmazonSellingPartnerDownloaded> {
	const download = AMAZON_SP_DOWNLOADS[id];
	if (!download) throw new Error(`Amazon SP-API ${id} is not a download`);
	const found = download.find(answer, select);
	if (!found) throw new Error(`Amazon SP-API ${id}: ${download.missing}`);
	const fail = (reason: string) => new Error(`Amazon SP-API ${id}: ${reason}`);
	if (!/^https:\/\//i.test(found.url)) {
		throw fail('the file link is not https');
	}
	const tooLarge = () =>
		fail(
			`the file is over ${AMAZON_SP_DOWNLOAD_LIMIT_BYTES / 1024 / 1024} MB, core's download limit; ${download.tooLarge}`,
		);
	let response: Response;
	let raw: Uint8Array;
	try {
		response = await fetch(found.url, {
			signal: AbortSignal.timeout(AMAZON_SP_DOWNLOAD_TIMEOUT_MS),
		});
		if (!response.ok) {
			await response.body?.cancel().catch(() => undefined);
			throw fail(
				response.status === 403
					? 'the file link was refused (403): it expired or no longer holds; call the operation again for a new link'
					: response.status === 404
						? 'the file is no longer at its link (404)'
						: `the file download answered ${response.status} ${statusDescription(response.status)}`,
			);
		}
		if (
			Number(response.headers.get('content-length') ?? 0) >
			AMAZON_SP_DOWNLOAD_LIMIT_BYTES
		) {
			await response.body?.cancel().catch(() => undefined);
			throw tooLarge();
		}
		raw = await readCapped(response, tooLarge);
	} catch (error) {
		if (
			error instanceof Error &&
			error.message.startsWith(`Amazon SP-API ${id}:`)
		) {
			throw error;
		}
		throw fail(downloadFailure(error));
	}
	let bytes = raw;
	if (found.gzip) {
		try {
			bytes = gunzipSync(raw, {
				maxOutputLength: AMAZON_SP_DOWNLOAD_LIMIT_BYTES,
			});
		} catch (error) {
			throw fieldOf(error, 'code') === 'ERR_BUFFER_TOO_LARGE'
				? tooLarge()
				: fail('the file is not valid GZIP');
		}
	}
	const header = response.headers.get('content-type') ?? '';
	const contentType =
		header.split(';')[0]?.trim() || 'application/octet-stream';
	if (download.kind === 'schema') {
		const text = asText(bytes, header);
		// `unknown` because the schema is parsed JSON, narrowed below.
		let schema: unknown;
		try {
			schema = text === undefined ? undefined : JSON.parse(text);
		} catch {
			schema = undefined;
		}
		if (
			typeof schema !== 'object' ||
			schema === null ||
			Array.isArray(schema)
		) {
			throw fail('the schema document is not a JSON object');
		}
		return {
			...(found.checksum ? { checksum: found.checksum } : {}),
			size: bytes.byteLength,
			schema: schema as Record<string, unknown>,
		};
	}
	if (download.kind === 'document') {
		const text = asText(bytes, header);
		return {
			contentType,
			size: bytes.byteLength,
			compressed: found.gzip === true,
			...(text === undefined
				? { contentBase64: Buffer.from(bytes).toString('base64') }
				: { content: text }),
		};
	}
	return {
		...(found.fileName ? { fileName: found.fileName } : {}),
		contentType,
		size: bytes.byteLength,
		contentBase64: Buffer.from(bytes).toString('base64'),
	};
}

/** The answer without the named fields, at any depth. */
// `unknown` because the answer is untrusted provider JSON walked as it is.
function withoutFields(value: unknown, names: readonly string[]): unknown {
	if (Array.isArray(value))
		return value.map((item) => withoutFields(item, names));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !names.includes(key))
			.map(([key, inner]) => [key, withoutFields(inner, names)]),
	);
}

/**
 * A Restricted Data Token for one call (Tokens API
 * createRestrictedDataToken): the call's method and path, filled as sent.
 * It is a bearer credential for buyer data, used for this call only and
 * never returned.
 */
async function restrictedDataToken(
	base: string,
	key: string,
	method: string,
	path: string,
): Promise<string> {
	const answer = await request<unknown>(
		configFor(base, key),
		{
			method: 'POST',
			url: '/tokens/2021-03-01/restrictedDataToken',
			body: { restrictedResources: [{ method, path }] },
			mediaType: 'application/json',
		},
		{ rateLimitConfig: AMAZONSELLINGPARTNER_RATE_LIMIT_CONFIG },
	);
	const token =
		typeof answer === 'object' && answer !== null
			? // `unknown` because the answer is untrusted JSON, narrowed here.
				(answer as Record<string, unknown>).restrictedDataToken
			: undefined;
	if (typeof token !== 'string' || token.length === 0) {
		throw new Error(
			'Amazon SP-API answered the Restricted Data Token request without a token',
		);
	}
	return token;
}

const REDACTED = '[REDACTED]';

/** Amazon's error entries: each message with its code and details. */
// `unknown` because the list is untrusted provider JSON, narrowed entry by entry.
function amazonErrorsText(value: unknown): string | undefined {
	if (!Array.isArray(value)) return undefined;
	const parts = value
		.map((item) => {
			if (typeof item !== 'object' || item === null) return undefined;
			// `unknown` because an entry's fields are narrowed one by one.
			const entry = item as Record<string, unknown>;
			const message = textOf(entry.message);
			const code =
				typeof entry.code === 'string' &&
				/^[A-Za-z][\w.-]{1,63}$/.test(entry.code)
					? entry.code
					: undefined;
			const details = textOf(entry.details);
			// Many entries repeat the message as the details.
			const tail = [code, details === message ? undefined : details]
				.filter(Boolean)
				.join(': ');
			if (!message) return tail || undefined;
			return tail ? `${message} (${tail})` : message;
		})
		.filter((part): part is string => typeof part === 'string')
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Amazon SP-API requests and responses carry seller and buyer data (orders, addresses, invoices, payouts and listings) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Amazon SP-API quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Amazon SP-API's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = AMAZONSELLINGPARTNER_API_BASE,
	/** Added to the message, e.g. how long to wait after a 429. */
	note?: string,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const reason = amazonsellingpartnerErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	const message = note ? `${reason}; ${note}` : reason;
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status: error.status,
			statusText: statusDescription(error.status),
			body,
		},
		message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** A fixed description of the status: the provider's status line can carry request data. */
export function statusDescription(status: number): string {
	return (
		STATUS_TEXT[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
	);
}

/** A part of a validation entry's location: a field name or a list index. */
// `unknown` because the location list is untrusted provider JSON.
function isPathPart(part: unknown): part is string | number {
	return typeof part === 'string' || typeof part === 'number';
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = value as Record<string, unknown>;
		return textOf(inner.message) ?? textOf(inner.msg) ?? textOf(inner.detail);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text = textOf(entry.msg) ?? textOf(entry.message);
				const where = Array.isArray(entry.loc)
					? entry.loc
							.filter(isPathPart)
							.filter((part) => part !== 'body')
							.join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.filter(isPathPart).join('.')
							: undefined;
				return text && where ? `${where}: ${text}` : text;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * The reason in an Amazon SP-API error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function amazonsellingpartnerErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// Amazon's errors are `{ errors: [{ code, message, details }] }`; the
	// Services API answers some with the bare list.
	let reason =
		amazonErrorsText(Array.isArray(body) ? body : fields.errors) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Amazon SP-API ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** A field name as lower-case words: `max_tokens` -> max, tokens; `otpCode` -> otp, code. */
function nameWords(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((word) => word.length > 0);
}

/** Words that make a field a secret or contact detail wherever they sit in its name (Y78). */
const SECRET_WORDS: ReadonlySet<string> = new Set([
	'password',
	'passwd',
	'passphrase',
	'passcode',
	'secret',
	'credential',
	'credentials',
	'otp',
	'totp',
	'pin',
	'cvc',
	'cvv',
	'ssn',
	'phone',
	'email',
	'address',
]);

/**
 * Last words that name a secret only after a word that gives them that
 * meaning (`access_token`, `api_key`, `otp_code`, `card_number`); `token` and
 * `key` also alone. Never `max_tokens`, `page_number` or `country_code` (Y78).
 */
const SECRET_AFTER: Readonly<Record<string, ReadonlySet<string>>> = {
	token: new Set([
		'access',
		'refresh',
		'id',
		'bearer',
		'session',
		'auth',
		'api',
		'client',
		'oauth',
		'csrf',
		'reset',
		'verification',
		'invite',
		'magic',
		'security',
		'device',
		'push',
		'webhook',
		'bot',
		'user',
		'app',
		'personal',
	]),
	key: new Set([
		'api',
		'secret',
		'private',
		'access',
		'license',
		'signing',
		'encryption',
		'client',
		'webhook',
		'provided',
		'master',
		'auth',
	]),
	code: new Set([
		'otp',
		'auth',
		'authorization',
		'verification',
		'security',
		'recovery',
		'backup',
		'mfa',
		'reset',
		'confirmation',
		'access',
		'pairing',
	]),
	number: new Set([
		'card',
		'account',
		'phone',
		'mobile',
		'fax',
		'iban',
		'routing',
		'passport',
		'tax',
		'social',
		'bank',
	]),
};

/** Whole names that hold an email address. */
const ADDRESS_NAMES: ReadonlySet<string> = new Set([
	'to',
	'from',
	'cc',
	'bcc',
	'reply to',
]);

/**
 * Fields the spec describes as personal identifiers (tax and VAT ids, passport
 * and national id numbers, bank accounts, fiscal codes), whatever their name (Y100).
 */
const PERSONAL_FIELDS: ReadonlySet<string> = new Set([
	'companyTaxIdentificationNumber',
	'federalTaxId',
	'number',
	'regionTaxId',
	'taxRegistrationNumber',
]);

/** Numbers and short values under a field named like this are scrubbed at any size. */
function isSecretKey(key: string): boolean {
	if (PERSONAL_FIELDS.has(key)) return true;
	const words = nameWords(key);
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	if (ADDRESS_NAMES.has(words.join(' '))) return true;
	const last = words[words.length - 1] ?? '';
	// Own keys only: `custom_constructor` must not reach Object's inherited `constructor`.
	const after = Object.hasOwn(SECRET_AFTER, last)
		? SECRET_AFTER[last]
		: undefined;
	if (!after) return false;
	if (words.length === 1) return last === 'token' || last === 'key';
	return after.has(words[words.length - 2] ?? '');
}

/**
 * A sent value shorter than this (`in`, `US`, a quantity of 2) is too common
 * to scrub, unless it was sent in an identifier or secret field (Y49).
 */
const SHORT_BELOW = 3;
/** Last words of fields whose values are scrubbed at any length: ids, SKUs, codes and names. */
const IDENTIFIER_WORDS: ReadonlySet<string> = new Set([
	'id',
	'ids',
	'sku',
	'skus',
	'asin',
	'asins',
	'code',
	'codes',
	'name',
	'names',
]);

/**
 * A list sent in the query goes out joined (`includedData=BUYER,RECIPIENT`):
 * its items are sent values of their own, so an enum item stays in Amazon's
 * reason (Y81). A joined value with anything else in it also goes whole, so a
 * free-text value with a comma is still scrubbed as one.
 */
// `unknown` because query values are validated scalars, lists or maps.
function joinedItems(query: unknown): unknown {
	if (typeof query !== 'object' || query === null) return query;
	return Object.fromEntries(
		Object.entries(query).map(([key, value]) => {
			if (typeof value !== 'string' || !value.includes(',')) {
				return [key, value];
			}
			const items = value.split(',').map((item) => item.trim());
			return [
				key,
				items.every((item) => vocabulary().has(item))
					? items
					: [value, ...items],
			];
		}),
	);
}

/**
 * Place codes inside an address: ordinary values, not secrets, so the short
 * ones (`US`, `WA`) stay in Amazon's reason ("cannot ship to US") under the
 * three-character floor (Y49). Names, address lines, phones, emails and postal
 * codes stay secret.
 */
const PLACE_CODE_FIELDS: ReadonlySet<string> = new Set([
	'city',
	'country',
	'countryCode',
	'county',
	'district',
	'stateOrProvinceCode',
	'stateOrRegion',
]);

/** An id, SKU, code or name field, by its last word (`external_id`, `sellerSku`; not `paid`). */
function isIdentifierKey(key: string): boolean {
	const words = nameWords(key);
	return IDENTIFIER_WORDS.has(words[words.length - 1] ?? '');
}

type SentString = { text: string; wholeWord: boolean };

let vocabularyCache: ReadonlySet<string> | undefined;

/**
 * Every enum and const string in the manifest: values the vendor defines
 * (`percentage`, `month`, `usd`), not customer data, so an error that names
 * one the call sent keeps it. Read once, on the first error.
 */
function vocabulary(): ReadonlySet<string> {
	if (vocabularyCache) return vocabularyCache;
	const words = new Set<string>();
	// `unknown` because manifest schemas are JSON values walked key by key.
	const visit = (value: unknown, depth: number) => {
		if (depth > 64 || typeof value !== 'object' || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1);
			return;
		}
		for (const [key, inner] of Object.entries(value)) {
			if (key === 'enum' && Array.isArray(inner)) {
				for (const item of inner) if (typeof item === 'string') words.add(item);
			} else if (key === 'const' && typeof inner === 'string') {
				words.add(inner);
			} else {
				visit(inner, depth + 1);
			}
		}
	};
	visit(amazonsellingpartnerDefinitions, 0);
	for (const operation of amazonsellingpartnerOperations)
		visit(operation.input, 0);
	vocabularyCache = words;
	return words;
}

/** Query parameter names that carry a credential in a URL (Y101, Y115). */
const QUERY_CREDENTIALS: ReadonlySet<string> = new Set([
	'secret',
	'token',
	'key',
	'sig',
	'signature',
	'code',
	'password',
	'access_token',
	'api_key',
	'apikey',
	'auth',
]);

/**
 * The values of a URL's credential query parameters, raw and percent-encoded
 * (Y115): a webhook URL ending `?secret=abc` gives `abc`.
 */
function queryCredentials(value: string): string[] {
	const at = value.indexOf('?');
	if (at === -1 || !value.includes('=')) return [];
	let params: URLSearchParams;
	try {
		params = new URLSearchParams(value.slice(at + 1).split('#')[0]);
	} catch {
		return [];
	}
	const out: string[] = [];
	for (const [name, inner] of params) {
		const lower = name.toLowerCase();
		if (!QUERY_CREDENTIALS.has(lower) && !isSecretKey(name)) continue;
		if (inner.length < 3 || !/[\p{L}\p{N}]/u.test(inner)) continue;
		out.push(inner);
		const encoded = encodeURIComponent(inner);
		if (encoded !== inner) out.push(encoded);
	}
	return out;
}

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Values under three characters count only from id, code, name and secret
 * fields (Y49); short ones are matched as whole words, so they can't take out
 * letters or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (
				// A value with no letter or digit (' ', '-', '""') matches all over a message (Y106).
				/[\p{L}\p{N}]/u.test(value) &&
				// A number written as text counts like a number (Y98).
				(secret || !/^[-+]?\d+(?:[.,]\d+)?$/.test(value)) &&
				(value.length >= SHORT_BELOW || secret) &&
				!found.has(value) &&
				!vocabulary().has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			// A credential in a URL's query (`?secret=`, `&token=`) is a sent value of
			// its own, so an echo that reorders or re-encodes the URL loses it (Y115).
			for (const credential of queryCredentials(value)) {
				if (!found.has(credential)) found.set(credential, false);
			}
			return;
		}
		// A number is scrubbed only when it was sent as an identifier or secret (an
		// id, a code, a phone or card number), never an amount, a quantity or a
		// lat/lng, which the vendor's reason needs (Y98).
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					PLACE_CODE_FIELDS.has(key)
						? false
						: secret || isSecretKey(key) || isIdentifierKey(key),
				);
			}
		}
	};
	visit(request.body, 0, false);
	visit(joinedItems(request.query), 0, false);
	visit(request.path, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: a provider's error text can name a person the call never
 * sent. The lookbehind starts a match only at the start of a local part, so a
 * long run of letters with no `@` is scanned once, not from every position.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. A
 * provider's error text can quote a number the call never sent (a matched
 * contact's phone). Each step takes one digit, so a long run of digits is
 * scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays (a URL's host and path).
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * The vendor's own addresses: its support email and any address or host at its
 * domains. They stay in every message, even when the email pattern or a sent
 * value matches inside one (Y97).
 */
const VENDOR_ADDRESS: RegExp | undefined =
	/(?<![A-Za-z0-9._%+-])(?:[A-Za-z0-9._%+-]+@)?(?:[A-Za-z0-9-]+\.)*(?:developer\-docs\.amazon\.com|sellercentral\.amazon\.com)(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	for (const item of sent) {
		// indexOf('') finds the same place forever (Y91), and a value with no letter or
		// digit (' ', '-') matches all over the message (Y106): neither is scrubbed.
		if (!/[\p{L}\p{N}]/u.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			marks.push({ start: at, end: at + item.text.length, label: REDACTED });
		}
	}
	// The vendor's own addresses are protected first: no mark may touch one (Y97).
	const vendorAddresses = VENDOR_ADDRESS
		? [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
				start: match.index ?? 0,
				end: (match.index ?? 0) + match[0].length,
			}))
		: [];
	// A vendor address protects only its own span (Y117): a mark that overlaps
	// one is cut around it, and the rest of the sent value is still redacted.
	const cut = marks.flatMap((mark) => {
		let pieces = [mark];
		for (const p of vendorAddresses) {
			pieces = pieces.flatMap((piece) =>
				piece.start < p.end && p.start < piece.end
					? [
							{ ...piece, end: p.start },
							{ ...piece, start: p.end },
						].filter((part) =>
							/[\p{L}\p{N}]/u.test(text.slice(part.start, part.end)),
						)
					: [piece],
			);
		}
		return pieces;
	});
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = cut.sort(
		(a, b) => a.start - b.start || b.end - a.end,
	);
	if (!first) return text;
	let result = '';
	let kept = 0;
	let run = { ...first };
	for (const mark of rest) {
		if (mark.start < run.end) {
			run.end = Math.max(run.end, mark.end);
			continue;
		}
		result += text.slice(kept, run.start) + run.label;
		kept = run.end;
		run = { ...mark };
	}
	return result + text.slice(kept, run.start) + run.label + text.slice(run.end);
}

/**
 * Replaces every sent string inside an error body with [REDACTED], and every
 * email address and phone number with [email] / [phone], sent or not.
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email). A
			// changed key becomes `[REDACTED]#n`, counted per object; a key that
			// already looks like one is renamed too, so none overwrites another.
			const name = scrubSent(key, sent, depth + 1) as string;
			const kept = name === key && !key.startsWith(`${REDACTED}#`);
			result[kept ? key : `${REDACTED}#${renamed++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
		}
		return result;
	}
	// A number the call sent (a phone number, an account id) can come back as a number.
	if (typeof value === 'number') {
		return sent.some((item) => item.text === String(value)) ? REDACTED : value;
	}
	return value;
}

function redactedValues(
	// `unknown` because path and query values are validated scalars or lists.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	if (values === undefined) return undefined;
	return Object.fromEntries(Object.keys(values).map((key) => [key, REDACTED]));
}

/**
 * The route the call took, without the caller's values:
 * `<base>/actionItems/2026-06-01/items/4821?page_size=5` → `<base>/actionItems/2026-06-01/items/{actionItemId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = AMAZONSELLINGPARTNER_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/actionItems/2026-06-01/items?page_size=5` → `https://…/actionItems/2026-06-01/items?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/**
 * Fields an error body may use to echo back what was sent (a FastAPI validation
 * entry's `input` and `ctx`); `loc`, `msg` and `type` stay.
 */
const ECHO_KEYS = new Set([
	'value',
	'values',
	'input',
	'ctx',
	'received',
	'params',
]);

/** Drops fields a validation error may use to echo back what was sent. */
// `unknown` because the error body is untrusted provider JSON.
function withoutEchoedValues(body: unknown, depth = 0): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) => withoutEchoedValues(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (ECHO_KEYS.has(key)) continue;
		result[key] = withoutEchoedValues(value, depth + 1);
	}
	return result;
}
