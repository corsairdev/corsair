import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { AwsServiceKey } from './endpoints/services';
import { AWS_SERVICES } from './endpoints/services';
import { AWS_REGION } from './endpoints/values';

/**
 * The credentials every call signs with, always the connection's own.
 *
 * The SDK's default credential chain (environment variables, ~/.aws, an
 * instance or Lambda role) is never used: a client is only ever built with
 * the static credentials below. Where this plugin runs inside AWS (Corsair
 * Hub's runtime is a Lambda function), the default chain would find the
 * host's own role, and a call without stored keys would act as the host.
 */
export type AwsCredentials = {
	accessKeyId: string;
	secretAccessKey: string;
	sessionToken?: string;
	/** The default region for calls that don't name one. */
	region?: string;
};

/** Access key ids: AKIA… (long-term), ASIA… (temporary), 16 to 128 characters. */
const ACCESS_KEY_ID = /^[A-Z0-9]{16,128}$/;
/** Secret access keys are 40 characters; any printable run without spaces is accepted. */
const SECRET_ACCESS_KEY = /^[\x21-\x7e]{16,128}$/;

export const AWS_DEFAULT_REGION = 'us-east-1';

/** The credentials as one string: the plugin's resolved key (`ctx.key`). */
export function serializeAwsCredentials(credentials: AwsCredentials): string {
	return JSON.stringify(credentials);
}

/**
 * The credentials from `ctx.key`. Checks their form only (never echoing a
 * value): AWS itself decides whether they are valid.
 */
export function parseAwsCredentials(key: string | undefined): AwsCredentials {
	let parsed: Partial<AwsCredentials> | undefined;
	try {
		parsed = key ? (JSON.parse(key) as Partial<AwsCredentials>) : undefined;
	} catch {
		parsed = undefined;
	}
	const accessKeyId = parsed?.accessKeyId?.trim();
	const secretAccessKey = parsed?.secretAccessKey?.trim();
	if (!accessKeyId || !secretAccessKey) {
		throw new AuthMissingError('aws', 'api_key');
	}
	if (!ACCESS_KEY_ID.test(accessKeyId)) {
		throw new Error(
			'[aws] the access key id is not one (it looks like AKIA followed by 16 letters and digits)',
		);
	}
	if (!SECRET_ACCESS_KEY.test(secretAccessKey)) {
		throw new Error(
			'[aws] the secret access key is not one (40 characters, shown once when the key was created)',
		);
	}
	const region = parsed?.region?.trim() || undefined;
	if (region && !AWS_REGION.test(region)) {
		throw new Error(
			'[aws] the default region is not a region name such as us-east-1',
		);
	}
	const sessionToken = parsed?.sessionToken?.trim() || undefined;
	return {
		accessKeyId,
		secretAccessKey,
		...(sessionToken ? { sessionToken } : {}),
		...(region ? { region } : {}),
	};
}

// ---------------------------------------------------------------------------
// SDK clients

/** What a client module exports that this plugin uses. */
type SdkClient = {
	send: (command: unknown) => Promise<Record<string, unknown>>;
	destroy: () => void;
};
type SdkModule = Record<string, unknown>;

/**
 * Each service's SDK package, imported the first time the service is used.
 * The specifiers are written out so bundlers see them.
 */
const LOADERS: Record<AwsServiceKey, () => Promise<SdkModule>> = {
	s3: () => import('@aws-sdk/client-s3'),
	ec2: () => import('@aws-sdk/client-ec2'),
	lambda: () => import('@aws-sdk/client-lambda'),
	cloudwatch: () => import('@aws-sdk/client-cloudwatch'),
	logs: () => import('@aws-sdk/client-cloudwatch-logs'),
	iam: () => import('@aws-sdk/client-iam'),
	sts: () => import('@aws-sdk/client-sts'),
	dynamodb: () => import('@aws-sdk/client-dynamodb'),
	sqs: () => import('@aws-sdk/client-sqs'),
	sns: () => import('@aws-sdk/client-sns'),
	sesv2: () => import('@aws-sdk/client-sesv2'),
	cloudformation: () => import('@aws-sdk/client-cloudformation'),
	ecs: () => import('@aws-sdk/client-ecs'),
	ecr: () => import('@aws-sdk/client-ecr'),
	route53: () => import('@aws-sdk/client-route-53'),
	costExplorer: () => import('@aws-sdk/client-cost-explorer'),
	secretsManager: () => import('@aws-sdk/client-secrets-manager'),
	ssm: () => import('@aws-sdk/client-ssm'),
	rds: () => import('@aws-sdk/client-rds'),
	cloudfront: () => import('@aws-sdk/client-cloudfront'),
	kms: () => import('@aws-sdk/client-kms'),
};

/** The client class each package exports. */
export const AWS_CLIENT_NAMES: Record<AwsServiceKey, string> = {
	s3: 'S3Client',
	ec2: 'EC2Client',
	lambda: 'LambdaClient',
	cloudwatch: 'CloudWatchClient',
	logs: 'CloudWatchLogsClient',
	iam: 'IAMClient',
	sts: 'STSClient',
	dynamodb: 'DynamoDBClient',
	sqs: 'SQSClient',
	sns: 'SNSClient',
	sesv2: 'SESv2Client',
	cloudformation: 'CloudFormationClient',
	ecs: 'ECSClient',
	ecr: 'ECRClient',
	route53: 'Route53Client',
	costExplorer: 'CostExplorerClient',
	secretsManager: 'SecretsManagerClient',
	ssm: 'SSMClient',
	rds: 'RDSClient',
	cloudfront: 'CloudFrontClient',
	kms: 'KMSClient',
};

const modules = new Map<AwsServiceKey, Promise<SdkModule>>();

export function loadSdkModule(key: AwsServiceKey): Promise<SdkModule> {
	let pending = modules.get(key);
	if (!pending) {
		pending = LOADERS[key]();
		// A failed import (a missing package) is tried again on the next call.
		pending.catch(() => modules.delete(key));
		modules.set(key, pending);
	}
	return pending;
}

/** Clients are kept per service, region and credentials; the oldest is closed past this many. */
const MAX_CLIENTS = 32;
const clients = new Map<string, SdkClient>();

/** Test hook: extra client config (a request handler that records requests). */
let clientConfigForTests: Record<string, unknown> | undefined;
export function setAwsClientConfigForTests(
	config: Record<string, unknown> | undefined,
) {
	clientConfigForTests = config;
	for (const client of clients.values()) client.destroy();
	clients.clear();
}

async function clientFor(
	key: AwsServiceKey,
	credentials: AwsCredentials,
	region: string,
): Promise<{ client: SdkClient; module: SdkModule }> {
	const module = await loadSdkModule(key);
	// The secret is part of the key (in memory only), so a rotated secret for
	// the same key id gets a new client.
	const cacheKey = JSON.stringify([
		key,
		region,
		credentials.accessKeyId,
		credentials.secretAccessKey,
		credentials.sessionToken ?? '',
	]);
	const cached = clients.get(cacheKey);
	if (cached) {
		clients.delete(cacheKey);
		clients.set(cacheKey, cached);
		return { client: cached, module };
	}
	const Client = module[AWS_CLIENT_NAMES[key]] as
		| (new (
				config: Record<string, unknown>,
		  ) => SdkClient)
		| undefined;
	if (typeof Client !== 'function') {
		throw new Error(
			`[aws] ${AWS_SERVICES[key].package} has no ${AWS_CLIENT_NAMES[key]}`,
		);
	}
	const client = new Client({
		region,
		// Static credentials only: never the default provider chain (see AwsCredentials).
		credentials: {
			accessKeyId: credentials.accessKeyId,
			secretAccessKey: credentials.secretAccessKey,
			...(credentials.sessionToken
				? { sessionToken: credentials.sessionToken }
				: {}),
		},
		// Endpoints come from AWS's rules only, never AWS_ENDPOINT_URL* or ~/.aws/config.
		ignoreConfiguredEndpointUrls: true,
		// Retries are this plugin's (sendWithRetries): writes are not retried after a 5xx.
		maxAttempts: 1,
		// S3: a bucket in another region is followed there instead of failing.
		...(key === 's3' ? { followRegionRedirects: true } : {}),
		// SQS: the endpoint comes from the region, never from a QueueUrl's host.
		// Otherwise a QueueUrl naming another host would get the signed request.
		...(key === 'sqs' ? { useQueueUrlAsEndpoint: false } : {}),
		// throwOnRequestTimeout: without it the SDK only warns at the deadline.
		requestHandler: {
			requestTimeout: 120_000,
			connectionTimeout: 10_000,
			throwOnRequestTimeout: true,
		},
		...clientConfigForTests,
	});
	clients.set(cacheKey, client);
	while (clients.size > MAX_CLIENTS) {
		const oldest = clients.keys().next().value as string;
		const evicted = clients.get(oldest);
		clients.delete(oldest);
		// Closed once any request it is serving has had its full deadline.
		if (evicted) setTimeout(() => evicted.destroy(), 150_000).unref?.();
	}
	return { client, module };
}

// ---------------------------------------------------------------------------
// Errors and retries

type SdkError = Error & {
	$metadata?: { httpStatusCode?: number; requestId?: string };
	$retryable?: { throttling?: boolean };
	$fault?: 'client' | 'server';
	Code?: string;
	code?: string;
};

const THROTTLING = new Set([
	'Throttling',
	'ThrottlingException',
	'ThrottledException',
	'RequestThrottledException',
	'TooManyRequestsException',
	'ProvisionedThroughputExceededException',
	'TransactionInProgressException',
	'RequestLimitExceeded',
	'BandwidthLimitExceeded',
	'RequestThrottled',
	'SlowDown',
	'PriorRequestNotComplete',
	'EC2ThrottledException',
]);

/** Errors that mean the credentials themselves are wrong, not a missing permission. */
const BAD_CREDENTIALS = new Set([
	'InvalidClientTokenId',
	'InvalidAccessKeyId',
	'SignatureDoesNotMatch',
	'UnrecognizedClientException',
	'IncompleteSignature',
	'InvalidSignatureException',
	'MissingAuthenticationToken',
	'MissingAuthenticationTokenException',
	'AuthFailure',
	'ExpiredToken',
	'ExpiredTokenException',
	'TokenRefreshRequired',
	'InvalidToken',
]);

const TRANSIENT_NAMES = new Set([
	'TimeoutError',
	'RequestTimeout',
	'RequestTimeoutException',
	'InternalError',
	'InternalFailure',
	'InternalServerError',
	'ServiceUnavailable',
	'ServiceUnavailableException',
]);

const NETWORK_CODES = new Set([
	'ECONNRESET',
	'EPIPE',
	'ETIMEDOUT',
	'EAI_AGAIN',
	'ECONNABORTED',
]);

function errorCode(error: SdkError): string {
	return error.name && error.name !== 'Error'
		? error.name
		: (error.Code ?? error.code ?? 'Error');
}

/** A throttle that means a spent daily or monthly quota (SES): retrying won't help (R8). */
export function isQuotaExhausted(error: unknown): boolean {
	const message = error instanceof Error ? error.message : '';
	return /\b(daily|monthly|24[- ]hour)\b.*\bquota\b|\bquota\b.*\b(exhausted|exceeded)\b/i.test(
		message,
	);
}

/** Seconds AWS asked to wait (Lambda's retryAfterSeconds, a Retry-After header), when given. */
export function retryAfterOf(error: unknown): number | undefined {
	const e = error as SdkError & {
		retryAfterSeconds?: unknown;
		$response?: { headers?: Record<string, string | undefined> };
	};
	const raw = e?.retryAfterSeconds ?? e?.$response?.headers?.['retry-after'];
	const seconds = Number(raw);
	return Number.isFinite(seconds) && seconds > 0
		? Math.min(seconds, 3600)
		: undefined;
}

export function isThrottling(error: unknown): boolean {
	const e = error as SdkError;
	return (
		e?.$retryable?.throttling === true ||
		THROTTLING.has(errorCode(e)) ||
		e?.$metadata?.httpStatusCode === 429
	);
}

export function isTransient(error: unknown): boolean {
	const e = error as SdkError;
	const status = e?.$metadata?.httpStatusCode;
	if (status !== undefined) return status >= 500;
	return (
		TRANSIENT_NAMES.has(errorCode(e)) ||
		NETWORK_CODES.has(String(e?.code ?? ''))
	);
}

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	409: 'Conflict',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	416: 'Range Not Satisfiable',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	501: 'Not Implemented',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const OPAQUE = /[A-Za-z0-9+/=_]{32,}/g;
const KEY_ID = /\b(?:AKIA|ASIA|AROA|AIDA)[A-Z0-9]{12,}\b/g;

/**
 * AWS's message, one line, email addresses and key ids masked. The rest
 * (an ARN naming the missing permission, a bucket name) stays: it is what
 * tells the user what to fix.
 */
export function maskAwsMessage(message: string | undefined): string {
	if (!message) return '';
	const line = message.replace(/\s+/g, ' ').trim();
	const masked = line
		.replace(EMAIL, '<email>')
		.replace(KEY_ID, '<access key id>')
		// A long opaque run (a token, a signature, an encoded blob) an API echoed back.
		.replace(OPAQUE, '<redacted>');
	return masked.length > 400 ? `${masked.slice(0, 399)}…` : masked;
}

/**
 * An SDK error as core's ApiError, so error handlers, core and Hub read its
 * status: throttling becomes 429 (AWS answers 400 or 503 for most), wrong
 * credentials 401 (AWS answers 400 or 403), everything else AWS's own status.
 * The body carries AWS's error code and message.
 */
export function toApiError(
	error: unknown,
	where: { service: AwsServiceKey | string; operation: string; region: string },
): Error {
	if (error instanceof ApiError || error instanceof AuthMissingError)
		return error;
	const e = error as SdkError;
	// This plugin's own refusal (a host outside AWS, a REST API sent to call): already worded.
	if (
		e instanceof Error &&
		!e.$metadata &&
		!('$fault' in e) &&
		e.message.startsWith('[aws] ')
	) {
		return e;
	}
	const awsStatus = e?.$metadata?.httpStatusCode;
	const code = errorCode(e);
	if (awsStatus === undefined && !(e instanceof Error && '$fault' in e)) {
		// No answer from AWS: a network failure or a local check in the SDK.
		const reason = NETWORK_CODES.has(String(e?.code ?? ''))
			? `could not reach AWS (${String(e.code)})`
			: maskAwsMessage(e instanceof Error ? e.message : String(error));
		return new Error(
			`[aws] ${where.service}.${where.operation} failed: ${reason}`,
		);
	}
	const status = isThrottling(e)
		? 429
		: BAD_CREDENTIALS.has(code)
			? 401
			: (awsStatus ?? 500);
	const message = maskAwsMessage(e.message);
	const statusText = STATUS_TEXT[status] ?? 'Error';
	return new ApiError(
		{
			method: 'POST',
			url: `aws://${where.service}/${where.operation}`,
		},
		{
			url: `aws://${where.service}/${where.operation}`,
			ok: false,
			status,
			statusText,
			body: {
				code,
				message,
				...(e.$metadata?.requestId ? { requestId: e.$metadata.requestId } : {}),
			},
		},
		`AWS ${where.service}.${where.operation} (${where.region}) answered ${status} ${statusText}: ${code}${message ? `: ${message}` : ''}`,
		status === 429 ? { retryAfter: retryAfterOf(e) ?? 1 } : undefined,
	);
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Delays between attempts; tests set them to zero. */
let retryDelays = [400, 1200];
export function setAwsRetryDelaysForTests(delays: number[]) {
	retryDelays = delays;
}

/**
 * Runs `attempt`, retrying throttling for every operation (AWS refused the
 * request before running it) and 5xx or network failures only for reads,
 * because a write may already have landed (R8). Three attempts at most.
 */
export async function sendWithRetries<T>(
	attempt: () => Promise<T>,
	options: { read: boolean },
): Promise<T> {
	for (let index = 0; ; index++) {
		try {
			return await attempt();
		} catch (error) {
			const asked = retryAfterOf(error);
			const retry =
				index < retryDelays.length &&
				// A longer wait than this plugin's own goes back to the caller with retryAfter.
				(asked === undefined || asked <= 5) &&
				((isThrottling(error) && !isQuotaExhausted(error)) ||
					(options.read && isTransient(error)));
			if (!retry) throw error;
			const base =
				asked !== undefined ? asked * 1000 : (retryDelays[index] ?? 0);
			await sleep(base + Math.floor(Math.random() * (base / 2)));
		}
	}
}

/** Sends one SDK command with the connection's credentials. */
export async function sendAwsCommand(args: {
	key: AwsServiceKey;
	operation: string;
	input: Record<string, unknown>;
	credentials: AwsCredentials;
	region: string;
	read: boolean;
}): Promise<Record<string, unknown>> {
	const { client, module } = await clientFor(
		args.key,
		args.credentials,
		args.region,
	);
	const Command = module[`${args.operation}Command`] as
		| (new (
				input: Record<string, unknown>,
		  ) => unknown)
		| undefined;
	if (typeof Command !== 'function') {
		throw new Error(
			`[aws] ${AWS_SERVICES[args.key].package} has no ${args.operation}Command; update the package`,
		);
	}
	try {
		return await sendWithRetries(() => client.send(new Command(args.input)), {
			read: args.read,
		});
	} catch (error) {
		throw toApiError(error, {
			service: args.key,
			operation: args.operation,
			region: args.region,
		});
	}
}
