// Type-only: erased at build time, so importing the plugin never loads the SDK.
import type * as BoxdSdk from '@boxd-sh/sdk';
import { ApiError } from 'corsair/http';

export type BoxdSdkModule = typeof BoxdSdk;
export type BoxdSdkClient = BoxdSdk.Boxd;

/** The production API. Every call goes here unless the plugin gets `baseUrl`. */
export const BOXD_DEFAULT_BASE_URL = 'https://boxd.sh:9443';

/** What one call needs: the account's API key and where to send it. */
export type BoxdCredentials = {
	apiKey: string;
	/** API endpoint; the production API when empty. */
	baseUrl?: string;
	/** Region for machines and snapshots (`fra`, `nyc`, ...). */
	region?: string;
	/** Org name or id; the API key's own org when empty. */
	org?: string;
};

/** How one call may be repeated. */
export type BoxdCallOptions = {
	/**
	 * True for operations that only read. Only those let the SDK retry a
	 * connection failure, or core retry a rate limit: a write may already
	 * have landed, and a multi-step operation would run its first step again.
	 */
	readOnly?: boolean;
};

/** What every operation receives: the loaded SDK and a client for one account. */
export type BoxdRuntime = {
	sdk: BoxdSdkModule;
	client: BoxdSdkClient;
	/** The org to create and list in, or undefined for the API key's org. */
	org: string | undefined;
	/** The region this call works in, or undefined for the API's home region. */
	region: string | undefined;
};

let sdkPromise: Promise<BoxdSdkModule> | undefined;
let sdkLoader: () => Promise<BoxdSdkModule> = () => import('@boxd-sh/sdk');

/**
 * Load the boxd SDK the first time an operation runs. It pulls in gRPC and
 * protobuf, so the plugin keeps it off the import path.
 */
export function loadBoxdSdk(): Promise<BoxdSdkModule> {
	sdkPromise ??= sdkLoader().catch((error: unknown) => {
		sdkPromise = undefined;
		throw error;
	});
	return sdkPromise;
}

/** Tests swap the SDK for a fake; pass undefined to restore the real one. */
export function setBoxdSdkLoader(
	loader: (() => Promise<BoxdSdkModule>) | undefined,
): void {
	sdkLoader = loader ?? (() => import('@boxd-sh/sdk'));
	sdkPromise = undefined;
}

/** True once the SDK module has been requested (used by the import-cost test). */
export function boxdSdkLoaded(): boolean {
	return sdkPromise !== undefined;
}

/**
 * Build a client from one account's credentials. The key, the endpoint and
 * the region are always passed explicitly: the SDK would otherwise read
 * BOXD_API_KEY, BOXD_TOKEN, BOXD_BASE_URL and BOXD_REGION of the host process,
 * which belong to the server, not to the tenant.
 */
export function createBoxdClient(
	sdk: BoxdSdkModule,
	credentials: BoxdCredentials,
	options: BoxdCallOptions = {},
): BoxdSdkClient {
	return new sdk.Boxd({
		apiKey: credentials.apiKey,
		baseURL: credentials.baseUrl || BOXD_DEFAULT_BASE_URL,
		// An empty string is "no region" to the SDK and, unlike undefined,
		// keeps it from falling back to BOXD_REGION.
		region: credentials.region || '',
		// The SDK retries connection failures twice by default; a write is
		// sent once.
		maxRetries: options.readOnly ? 2 : 0,
	});
}

/**
 * Run one operation with a client made for it and closed after it, so gRPC
 * channels never outlive the call or leak between accounts.
 */
export async function withBoxd<T>(
	credentials: BoxdCredentials,
	operation: string,
	fn: (runtime: BoxdRuntime) => Promise<T>,
	options: BoxdCallOptions = {},
): Promise<T> {
	const sdk = await loadBoxdSdk();
	let client: BoxdSdkClient | undefined;
	try {
		client = createBoxdClient(sdk, credentials, options);
		return await fn({
			sdk,
			client,
			org: credentials.org || undefined,
			region: credentials.region || undefined,
		});
	} catch (error) {
		throw toBoxdApiError(error, operation, sdk, options);
	} finally {
		await client?.close();
	}
}

// gRPC status codes (https://grpc.github.io/grpc/core/md_doc_statuscodes.html)
const GRPC_TO_HTTP: Record<number, number> = {
	1: 499, // CANCELLED
	2: 500, // UNKNOWN
	3: 400, // INVALID_ARGUMENT
	4: 504, // DEADLINE_EXCEEDED
	5: 404, // NOT_FOUND
	6: 409, // ALREADY_EXISTS
	7: 403, // PERMISSION_DENIED
	8: 429, // RESOURCE_EXHAUSTED
	9: 409, // FAILED_PRECONDITION
	10: 409, // ABORTED
	11: 400, // OUT_OF_RANGE
	12: 501, // UNIMPLEMENTED
	13: 500, // INTERNAL
	14: 503, // UNAVAILABLE
	15: 500, // DATA_LOSS
	16: 401, // UNAUTHENTICATED
};

// The SDK's error classes, most specific first, for errors without a gRPC code.
const SDK_ERROR_STATUS: [string, number][] = [
	['MachineFileNotFoundError', 404],
	['MachinePermissionError', 403],
	['MachineFileExistsError', 409],
	['MachineIsADirectoryError', 400],
	['MachineNotADirectoryError', 400],
	['FilesystemError', 400],
	['AuthenticationError', 401],
	['RegionNotEnabledError', 403],
	['PermissionDeniedError', 403],
	['NotFoundError', 404],
	['ConflictError', 409],
	['RateLimitError', 429],
	['APIConnectionError', 503],
	['APIStatusError', 502],
];

function sdkErrorName(error: Error, sdk: BoxdSdkModule | undefined): string {
	if (sdk) {
		const classes = sdk as unknown as Record<string, unknown>;
		for (const [name] of SDK_ERROR_STATUS) {
			const ctor = classes[name];
			if (typeof ctor === 'function' && error instanceof ctor) return name;
		}
	}
	return error.constructor?.name || error.name;
}

function isSdkError(error: Error, sdk: BoxdSdkModule | undefined): boolean {
	return sdk ? error instanceof sdk.BoxdError : error.name === 'BoxdError';
}

/**
 * Turn an SDK failure into core's ApiError, so the plugin's error handlers
 * and core see an HTTP-like status (404, 409, 429, 401, ...). The request
 * carries only the operation name: never the API key or the input.
 */
// A plain request rate limit, as opposed to a quota, a machine limit or an
// operation boxd can't take right now ("try again in a few minutes").
const PLAIN_RATE_LIMIT = /rate.?limit|too many requests/i;
const NOT_RETRYABLE = /quota|limit of|machine limit|minutes|billing|credit/i;

export function toBoxdApiError(
	error: unknown,
	operation: string,
	sdk?: BoxdSdkModule,
	options: BoxdCallOptions = {},
): unknown {
	if (error instanceof ApiError) return error;
	if (!(error instanceof Error) || !isSdkError(error, sdk)) return error;
	const name = sdkErrorName(error, sdk);
	const grpcCode = (error as { grpcCode?: unknown }).grpcCode;
	const httpStatus = (error as { httpStatus?: unknown }).httpStatus;
	const byClass = SDK_ERROR_STATUS.find(([n]) => n === name)?.[1];
	const filesystem = name.startsWith('Machine') || name === 'FilesystemError';
	let status =
		typeof grpcCode === 'number' ? GRPC_TO_HTTP[grpcCode] : undefined;
	// A filesystem error's class says more than its gRPC code.
	if (filesystem) status = byClass;
	// The API-key exchange answers over HTTP and has no gRPC code.
	if (
		typeof httpStatus === 'number' &&
		httpStatus >= 400 &&
		httpStatus <= 599
	) {
		status ??= httpStatus;
	}
	status ??= byClass;
	// The SDK's own deadlines (exec, waitUntilReady) have no gRPC code.
	status ??= /timed out|within \d+ ?ms/i.test(error.message) ? 504 : 500;
	// boxd answers a missing checkpoint with INVALID_ARGUMENT ("checkpoint not
	// found"); report it as missing, like every other missing thing.
	if (
		operation.startsWith('checkpoints.') &&
		grpcCode === 3 &&
		name === 'APIStatusError' &&
		/\bnot found$/i.test(error.message)
	) {
		status = 404;
	}
	const retryable =
		status === 429 &&
		options.readOnly === true &&
		PLAIN_RATE_LIMIT.test(error.message) &&
		!NOT_RETRYABLE.test(error.message);
	// The SDK's messages for file calls quote the path, which is the
	// caller's data: those errors keep only the operation and the class.
	const detail =
		filesystem || operation.startsWith('files.') ? '' : `: ${error.message}`;
	return boxdApiError(
		operation,
		status,
		name,
		`boxd ${operation} failed (${name})${detail}`,
		{
			...(typeof grpcCode === 'number' ? { grpcCode } : {}),
			retryable,
		},
	);
}

/** Core's ApiError for a boxd call; the request carries only the operation name. */
export function boxdApiError(
	operation: string,
	status: number,
	name: string,
	message: string,
	extra: Record<string, unknown> = {},
): ApiError {
	const url = `${BOXD_DEFAULT_BASE_URL}/${operation}`;
	return new ApiError(
		{ method: 'POST', url },
		{
			url,
			ok: false,
			status,
			statusText: name,
			body: { error: name, ...extra },
		},
		message,
	);
}
