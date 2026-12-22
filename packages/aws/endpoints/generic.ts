import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { XMLParser } from 'fast-xml-parser';
import { z } from 'zod';
import type { AwsCredentials } from '../client';
import {
	AWS_DEFAULT_REGION,
	parseAwsCredentials,
	sendWithRetries,
	toApiError,
} from '../client';
import type { AwsContext } from '../index';
import type { AwsServiceRow } from './all-services';
import { AWS_ALL_SERVICES } from './all-services';
import type {
	AwsCallInput,
	AwsCallOutput,
	AwsRequestInput,
	AwsRequestOutput,
} from './generic-types';
import { isServiceKey, operationIdFor } from './model';
import { runAwsOperation } from './operations';

export { CALL_DESCRIPTION, REQUEST_DESCRIPTION } from './descriptions';

import type { AwsServiceKey } from './services';
import { AWS_SERVICES } from './services';
import type { SignedResponse } from './signing';
import { defaultHost, signedFetch } from './signing';
import { AwsRegionSchema } from './values';

// ---------------------------------------------------------------------------
// Service lookup

function norm(value: string): string {
	return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/** Names agents use for the typed services: CLI names, SDK ids, package names. */
const TYPED_ALIASES: Record<string, AwsServiceKey> = {
	s3api: 's3',
	cloudwatchlogs: 'logs',
	ce: 'costExplorer',
	costexplorer: 'costExplorer',
	secretsmanager: 'secretsManager',
	systemsmanager: 'ssm',
	route53: 'route53',
	monitoring: 'cloudwatch',
};

function typedServiceFor(name: string): AwsServiceKey | undefined {
	if (isServiceKey(name)) return name;
	const n = norm(name);
	if (TYPED_ALIASES[n]) return TYPED_ALIASES[n];
	for (const [key, service] of Object.entries(AWS_SERVICES)) {
		if (
			norm(key) === n ||
			norm(service.sdkId) === n ||
			norm(service.package.replace('@aws-sdk/client-', '')) === n ||
			norm(service.endpointPrefix) === n
		) {
			return key as AwsServiceKey;
		}
	}
	return undefined;
}

/** AWS CLI names that differ from every name the models give a service. */
const CLI_ALIASES: Record<string, string> = {
	stepfunctions: 'sfn',
	elbv2: 'elastic-load-balancing-v2',
	elb: 'elastic-load-balancing',
	logsinsights: 'cloudwatch-logs',
	dynamodbstreams: 'dynamodb-streams',
	configservice: 'config-service',
	ds: 'directory-service',
	cur: 'cost-and-usage-report-service',
	pricing: 'pricing',
};

/**
 * Services with one global endpoint (outside the China regions), by model id:
 * the host and the region requests are signed for.
 */
const GLOBAL_ENDPOINTS: Record<string, { host: string; region: string }> = {
	organizations: {
		host: 'organizations.us-east-1.amazonaws.com',
		region: 'us-east-1',
	},
	budgets: { host: 'budgets.amazonaws.com', region: 'us-east-1' },
	'route-53-domains': {
		host: 'route53domains.us-east-1.amazonaws.com',
		region: 'us-east-1',
	},
	support: { host: 'support.us-east-1.amazonaws.com', region: 'us-east-1' },
	shield: { host: 'shield.us-east-1.amazonaws.com', region: 'us-east-1' },
	'global-accelerator': {
		host: 'globalaccelerator.us-west-2.amazonaws.com',
		region: 'us-west-2',
	},
	health: { host: 'health.us-east-1.amazonaws.com', region: 'us-east-1' },
	waf: { host: 'waf.amazonaws.com', region: 'us-east-1' },
	pricing: { host: 'api.pricing.us-east-1.amazonaws.com', region: 'us-east-1' },
};

let rowIndex: Map<string, AwsServiceRow> | undefined;

function rowFor(name: string): AwsServiceRow | undefined {
	if (!rowIndex) {
		rowIndex = new Map();
		// Model id first, then SDK id, endpoint prefix and signing name: the first claim wins.
		for (const field of [0, 1, 3, 4] as const) {
			for (const row of AWS_ALL_SERVICES) {
				const key = norm(row[field]);
				if (key && !rowIndex.has(key)) rowIndex.set(key, row);
			}
		}
	}
	const alias = CLI_ALIASES[norm(name)];
	return rowIndex.get(norm(alias ?? name));
}

// ---------------------------------------------------------------------------
// Errors from signed requests

const xml = new XMLParser({
	ignoreAttributes: true,
	parseTagValue: false,
	trimValues: true,
	// Query APIs wrap list items in <member> (EC2: <item>): always arrays, even with one item.
	isArray: (name) => name === 'member' || name === 'item',
});

/** `{ member: [...] }` (or `item`) as the list itself, all the way down. */
function unwrapLists(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(unwrapLists);
	if (!value || typeof value !== 'object') return value;
	const record = value as Record<string, unknown>;
	const keys = Object.keys(record);
	if (keys.length === 1 && (keys[0] === 'member' || keys[0] === 'item')) {
		return unwrapLists(record[keys[0]]);
	}
	const out: Record<string, unknown> = {};
	for (const key of keys) out[key] = unwrapLists(record[key]);
	return out;
}

function decodeText(bytes: Uint8Array): string {
	return new TextDecoder().decode(bytes);
}

/** AWS's error code and message from a JSON or XML error body. */
function errorOf(response: SignedResponse): { code: string; message: string } {
	const text = decodeText(response.bytes);
	let code = response.headers['x-amzn-errortype']?.split(':')[0] ?? '';
	let message = '';
	try {
		if (/json/i.test(response.contentType) || text.trim().startsWith('{')) {
			const body = JSON.parse(text) as Record<string, unknown>;
			const type = String(body.__type ?? body.code ?? body.Code ?? '');
			code = code || type.split('#').pop()?.split(':')[0] || '';
			message = String(body.message ?? body.Message ?? '');
		} else if (text.trim().startsWith('<')) {
			const doc = xml.parse(text) as Record<string, unknown>;
			const root = (doc.ErrorResponse ?? doc.Response ?? doc) as Record<
				string,
				unknown
			>;
			const errors =
				(root.Errors as Record<string, unknown> | undefined)?.Error ??
				root.Error;
			const error = (Array.isArray(errors) ? errors[0] : errors) as
				| Record<string, unknown>
				| undefined;
			code = code || String(error?.Code ?? '');
			message = String(error?.Message ?? '');
		}
	} catch {
		// Not JSON or XML: the status alone is the answer.
	}
	return { code: code || response.statusText || 'Error', message };
}

function throwIfFailed(
	response: SignedResponse,
	where: { service: string; operation: string; region: string },
): void {
	if (response.status < 400) return;
	const { code, message } = errorOf(response);
	const error = Object.assign(new Error(message), {
		name: code,
		$metadata: {
			httpStatusCode: response.status,
			requestId:
				response.headers['x-amzn-requestid'] ??
				response.headers['x-amz-request-id'],
		},
		$fault: response.status >= 500 ? 'server' : 'client',
		// Read by retryAfterOf, so a Retry-After from AWS paces retries and reaches the caller.
		$response: { headers: { 'retry-after': response.headers['retry-after'] } },
	});
	throw error;
}

// ---------------------------------------------------------------------------
// call

export const AwsCallInputSchema = z
	.strictObject({
		service: z
			.string()
			.min(1)
			.max(64)
			.describe(
				'The service: its CLI or SDK name (s3, ec2, stepfunctions, events, cognito-idp, autoscaling, elbv2; ses is SES v1, sesv2 the typed SES v2).',
			),
		operation: z
			.string()
			.regex(
				/^[A-Za-z][A-Za-z0-9]{0,127}$/,
				'an operation name such as ListBuckets',
			)
			.describe(
				'The operation as AWS names it (ListStateMachines, DescribeAutoScalingGroups).',
			),
		input: z
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				"The operation's input, with AWS's member names. For Query APIs, lists go as Name.member.N; flat keys (Filters.member.1.Name) are sent as given.",
			),
		region: AwsRegionSchema.optional(),
	})
	.describe('An AWS API call by service and operation name.');

export const AwsCallOutputSchema = z.looseObject({
	service: z.string().describe('The service that answered.'),
	operation: z.string(),
	region: z.string(),
	result: z
		.unknown()
		.describe(
			"AWS's answer: JSON for JSON APIs, the parsed result element for Query APIs.",
		),
});

/** Query protocol parameters: nested objects joined with dots, lists as member.N (EC2: N), maps as entry.N.key/value. */
export function flattenQuery(
	value: unknown,
	prefix: string,
	ec2: boolean,
	out: Record<string, string>,
): Record<string, string> {
	if (value === undefined || value === null) return out;
	if (Array.isArray(value)) {
		value.forEach((item, index) => {
			flattenQuery(
				item,
				ec2 ? `${prefix}.${index + 1}` : `${prefix}.member.${index + 1}`,
				ec2,
				out,
			);
		});
		if (value.length === 0 && !ec2) out[prefix] = '';
		return out;
	}
	if (value instanceof Date) {
		out[prefix] = value.toISOString();
		return out;
	}
	if (typeof value === 'object') {
		for (const [key, item] of Object.entries(
			value as Record<string, unknown>,
		)) {
			const name = ec2 ? key.charAt(0).toUpperCase() + key.slice(1) : key;
			flattenQuery(item, prefix ? `${prefix}.${name}` : name, ec2, out);
		}
		return out;
	}
	out[prefix] = String(value);
	return out;
}

/** The Query protocol's `<OperationResponse><OperationResult>` element as JSON. */
function queryResult(text: string, operation: string): unknown {
	const doc = xml.parse(text) as Record<string, unknown>;
	const response = (doc[`${operation}Response`] ?? Object.values(doc)[0]) as
		| Record<string, unknown>
		| undefined;
	if (!response || typeof response !== 'object') return response ?? null;
	// An empty element (<AutoScalingGroups/>) parses as "": it is an empty list or nothing.
	return unwrapLists(response[`${operation}Result`] ?? response);
}

async function callBySignedRequest(
	credentials: AwsCredentials,
	row: AwsServiceRow,
	operation: string,
	input: Record<string, unknown>,
	region: string,
): Promise<unknown> {
	const [id, sdkId, protocol, endpointPrefix, signingName, target] = row;
	// Global services answer at one endpoint and sign for its region, whatever the default region is.
	// The table is the commercial partition's; GovCloud, China and the sovereign
	// cloud use the service's regional endpoint for their own partition.
	const global = /^(cn|us-gov|us-iso[a-z]*|eusc)-/.test(region)
		? undefined
		: GLOBAL_ENDPOINTS[id];
	const host = global?.host ?? defaultHost(endpointPrefix, region);
	const signingRegion = global?.region ?? region;
	const where = { service: id, operation, region: signingRegion };
	let response: SignedResponse;
	try {
		response = await sendWithRetries(
			async () => {
				let answer: SignedResponse;
				if (protocol === 'json1_0' || protocol === 'json1_1') {
					answer = await signedFetch(credentials, {
						method: 'POST',
						host,
						path: '/',
						headers: {
							'content-type': `application/x-amz-json-${protocol === 'json1_0' ? '1.0' : '1.1'}`,
							'x-amz-target': `${target}.${operation}`,
						},
						body: JSON.stringify(input),
						signingName,
						region: signingRegion,
					});
				} else if (protocol === 'query' || protocol === 'ec2') {
					const form = flattenQuery(input, '', protocol === 'ec2', {});
					// Action and Version come from the call, not from the input.
					if ('Action' in form || 'Version' in form) {
						throw new Error(
							'[aws] input must not set Action or Version: they come from operation and the service',
						);
					}
					const body = new URLSearchParams({
						Action: operation,
						Version: target,
						...form,
					}).toString();
					answer = await signedFetch(credentials, {
						method: 'POST',
						host,
						path: '/',
						headers: {
							'content-type':
								'application/x-www-form-urlencoded; charset=utf-8',
						},
						body,
						signingName,
						region: signingRegion,
					});
				} else {
					throw new Error(
						`[aws] ${sdkId} is a ${protocol === 'cbor' ? 'CBOR' : 'REST'} API: call it with request (method and path from its API reference)`,
					);
				}
				throwIfFailed(answer, where);
				return answer;
			},
			{ read: false },
		);
	} catch (error) {
		throw toApiError(error, where);
	}
	const text = decodeText(response.bytes);
	if (protocol === 'query' || protocol === 'ec2')
		return queryResult(text, operation);
	return text.trim() ? (JSON.parse(text) as unknown) : {};
}

export const callOperation: CorsairEndpoint<
	AwsContext,
	AwsCallInput,
	AwsCallOutput
> = async (ctx, input) => {
	const parsed = AwsCallInputSchema.safeParse(input ?? {});
	if (!parsed.success) {
		throw new Error(
			`Invalid input for aws call: ${parsed.error.issues
				.slice(0, 3)
				.map((issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`)
				.join('; ')}`,
		);
	}
	const {
		service,
		operation,
		input: members = {},
		region: callRegion,
	} = parsed.data;
	const credentials = parseAwsCredentials(ctx.key);
	const region = callRegion ?? credentials.region ?? AWS_DEFAULT_REGION;
	const awsName = operation.charAt(0).toUpperCase() + operation.slice(1);

	const typed = typedServiceFor(service);
	if (typed) {
		const id = operationIdFor(typed, awsName);
		if (!id) {
			throw new Error(
				`[aws] ${AWS_SERVICES[typed].sdkId} has no operation ${awsName.slice(0, 128)}`,
			);
		}
		const { output } = await runAwsOperation(ctx, id, { ...members, region });
		await logEventFromContext(
			ctx,
			'aws.call',
			{ service: typed, operation: awsName, region },
			'completed',
		);
		return { service: typed, operation: awsName, region, result: output };
	}

	const row = rowFor(service);
	if (!row) {
		throw new Error(
			'[aws] unknown service: use its CLI or SDK name (stepfunctions, events, cognito-idp, autoscaling)',
		);
	}
	const result = await callBySignedRequest(
		credentials,
		row,
		awsName,
		members,
		region,
	);
	await logEventFromContext(
		ctx,
		'aws.call',
		{ service: row[0], operation: awsName, region },
		'completed',
	);
	return { service: row[0], operation: awsName, region, result };
};

// ---------------------------------------------------------------------------
// request

export const AwsRequestInputSchema = z
	.strictObject({
		service: z
			.string()
			.regex(
				/^[a-z0-9-]{2,64}$/,
				'a signing name such as bedrock or execute-api',
			)
			.describe(
				'The name requests are signed for (bedrock, execute-api, es, apigateway).',
			),
		method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']),
		path: z
			.string()
			.min(1)
			.max(2048)
			.describe(
				'The path, starting with /, with each value URL-encoded (/model/anthropic.claude-v2/invoke).',
			),
		query: z
			.record(z.string(), z.union([z.string(), z.array(z.string())]))
			.optional()
			.describe('Query parameters.'),
		headers: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Extra headers (content-type, x-amz-target). Signing headers are set by the plugin.',
			),
		body: z
			.union([
				z.string(),
				z.record(z.string(), z.unknown()),
				z.array(z.unknown()),
			])
			.optional()
			.describe(
				'The body: a string as is, or JSON (sent with content-type application/json unless headers set one).',
			),
		host: z
			.string()
			.max(253)
			.optional()
			.describe(
				'The host, when it is not <service>.<region>.amazonaws.com (.amazonaws.com.cn in China, .amazonaws.eu in the European Sovereign Cloud), e.g. bedrock-runtime.us-east-1.amazonaws.com.',
			),
		region: AwsRegionSchema.optional(),
	})
	.describe('A signed request to an AWS API.');

export const AwsRequestOutputSchema = z.looseObject({
	status: z.number(),
	headers: z.record(z.string(), z.string()),
	json: z.unknown().optional().describe('The body, when it is JSON.'),
	text: z.string().optional().describe('The body, when it is text or XML.'),
	file: FileOutputSchema.optional().describe('The body, when it is binary.'),
});

export const requestOperation: CorsairEndpoint<
	AwsContext,
	AwsRequestInput,
	AwsRequestOutput
> = async (ctx, input) => {
	const parsed = AwsRequestInputSchema.safeParse(input ?? {});
	if (!parsed.success) {
		throw new Error(
			`Invalid input for aws request: ${parsed.error.issues
				.slice(0, 3)
				.map((issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`)
				.join('; ')}`,
		);
	}
	const request = parsed.data;
	const credentials = parseAwsCredentials(ctx.key);
	const region = request.region ?? credentials.region ?? AWS_DEFAULT_REGION;
	const host = (
		request.host ?? defaultHost(request.service, region)
	).toLowerCase();
	const headers = { ...(request.headers ?? {}) };
	let body: string | undefined;
	if (typeof request.body === 'string') {
		body = request.body;
	} else if (request.body !== undefined) {
		body = JSON.stringify(request.body);
		if (
			!Object.keys(headers).some(
				(name) => name.toLowerCase() === 'content-type',
			)
		) {
			headers['content-type'] = 'application/json';
		}
	}
	// The method only: a path can hold the caller's own identifiers.
	const where = { service: request.service, operation: request.method, region };
	let response: SignedResponse;
	try {
		response = await sendWithRetries(
			async () => {
				const answer = await signedFetch(credentials, {
					method: request.method,
					host,
					path: request.path,
					...(request.query ? { query: request.query } : {}),
					headers,
					...(body !== undefined ? { body } : {}),
					signingName: request.service,
					region,
				});
				throwIfFailed(answer, where);
				return answer;
			},
			{ read: request.method === 'GET' || request.method === 'HEAD' },
		);
	} catch (error) {
		throw toApiError(error, where);
	}
	const type = response.contentType.split(';')[0]?.trim().toLowerCase() ?? '';
	const out: AwsRequestOutput = {
		status: response.status,
		headers: response.headers,
	};
	if (response.bytes.byteLength > 0) {
		if (type.includes('json')) {
			const text = decodeText(response.bytes);
			try {
				out.json = JSON.parse(text) as unknown;
			} catch {
				out.text = text;
			}
		} else if (
			type.startsWith('text/') ||
			type.includes('xml') ||
			type === ''
		) {
			out.text = decodeText(response.bytes);
		} else {
			out.file = toFileOutput(response.bytes, response.contentType);
		}
	}
	await logEventFromContext(
		ctx,
		'aws.request',
		{ service: request.service, method: request.method, region },
		'completed',
	);
	return out;
};
