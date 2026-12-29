import type { CorsairEndpoint } from 'corsair/core';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import {
	MAX_RESPONSE_BYTES,
	responseBytes,
	scrubOutput,
	send,
} from '../client';
import type { CaptureKitContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_]{1,32}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response, request: Request): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const contentType = response.headers.get('Content-Type');
	if (
		request.responseMode === 'capture' &&
		/^(?:image\/(?:png|jpeg|webp)|application\/(?:pdf|octet-stream))(?:;|$)/i.test(
			contentType ?? '',
		)
	) {
		return toFileOutput(bytes, contentType, {
			maxBytes: MAX_RESPONSE_BYTES,
			text: false,
		});
	}
	const text = Buffer.from(bytes).toString('utf8');
	if (!text.trim()) return undefined;
	if (request.responseMode === 'text' && !/json/i.test(contentType ?? ''))
		return text;
	return JSON.parse(text);
}

const quota = z.union([z.number(), z.literal('unlimited')]).nullish();
const usageKeyInfo = z.object({
	alias: z.string().optional(),
	active: z.boolean().optional(),
	category: z.string().nullish(),
	expires: z.string().nullish(),
	quotas: z
		.object({ total: quota, daily: quota, weekly: quota, monthly: quota })
		.nullish(),
});

// Usage metadata comes from untrusted JSON. Only its documented non-secret fields
// are preserved, even if the provider adds credential fields to api_key.
function retainUsageKeyInfo(
	response: unknown,
	sanitized: unknown,
	key: string,
) {
	if (!response || typeof response !== 'object' || !('api_key' in response))
		return sanitized;
	if (!sanitized || typeof sanitized !== 'object') return sanitized;
	const info = usageKeyInfo.safeParse(response.api_key);
	return info.success
		? { ...sanitized, api_key: scrubOutput(info.data, [key]) }
		: sanitized;
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		CaptureKitContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid CaptureKit input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const response = await send({ key: ctx.key }, request);
		const secrets = [ctx.key];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response, request);
			const nativeFile =
				request.responseMode === 'capture' &&
				FileOutputSchema.safeParse(decoded).success;
			let contentRoot: 'data' | 'result' | 'text' | undefined;
			if (request.responseMode === 'text' && typeof decoded === 'string')
				contentRoot = 'text';
			if (id === 'pages.analyze' || id === 'pages.getContent')
				contentRoot = 'data';
			if (
				id === 'jobs.get' &&
				decoded &&
				typeof decoded === 'object' &&
				'status' in decoded &&
				decoded.status === 'CompletedJob' &&
				!('success' in decoded && decoded.success === false)
			)
				contentRoot = 'result';
			data = nativeFile
				? decoded
				: scrubOutput(decoded, secrets, false, contentRoot);
			if (id === 'account.getUsage')
				data = retainUsageKeyInfo(decoded, data, ctx.key);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'CaptureKit response exceeds the 25 MiB limit'
						? error.message
						: 'The CaptureKit response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable) {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else {
			throw new Error(
				`CaptureKit ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const url = z.url({ protocol: /^https?$/ }).refine((value) => {
	const parsed = new URL(value);
	return !parsed.username && !parsed.password;
}, 'Use a page URL without embedded credentials');
const cache = {
	cache: z.boolean().optional(),
	cache_ttl: z.int().min(3600).max(2592000).optional(),
};
const render = {
	url,
	is_async: z.boolean().optional(),
	delay: z.number().min(0).max(10).optional(),
	wait_for_selector: z.string().min(1).optional(),
};
const jobId = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const acceptedJob = z.looseObject({ job_id: jobId });
const arbitraryFields = z.looseObject({});
const jsonOutput = z.looseObject({
	success: z.literal(true).optional(),
	data: arbitraryFields,
});
const job = z.looseObject({
	id: jobId,
	status: z.enum([
		'Queued',
		'Running',
		'CompletedJob',
		'Error',
		'NotFound',
		'BadRequest',
	]),
	progress: z.number().min(0).max(100).nullish(),
	success: z.boolean().nullish(),
	result: z.json().nullish(),
});
const captureOptions = z.strictObject({
	...render,
	...cache,
	format: z.enum(['png', 'jpeg', 'jpg', 'webp', 'pdf']).optional(),
	full_page: z.boolean().optional(),
	full_page_scroll: z.boolean().optional(),
	full_page_scroll_duration: z.number().nonnegative().optional(),
	viewport_width: z.int().min(1).optional(),
	viewport_height: z.int().min(1).optional(),
	scale_factor: z.number().positive().optional(),
	image_quality: z
		.string()
		.regex(/^(?:100|[1-9]?[0-9])$/)
		.optional(),
	selector: z.string().optional(),
	remove_selectors: z.string().optional(),
	remove_ads: z.boolean().optional(),
});
const usage = z.looseObject({
	remaining: z.union([z.number(), z.literal('unlimited')]),
	total_used: z.number(),
	api_key: usageKeyInfo.nullish(),
});
const stats = z.looseObject({
	engine: z.string(),
	path: z.string().nullable(),
	health: z.enum(['operational', 'degraded', 'down']),
	success_rate: z.number(),
	avg_response_time_ms: z.number(),
	window: z.string(),
});
const realtimeTimeoutMs = 75_000;

const operations = {
	'account.getUsage': operation(
		'account.getUsage',
		'read',
		'Read the remaining credit balance and monthly usage without consuming credits.',
		z.strictObject({}),
		usage,
		() => ({ method: 'GET', path: '/v1/usage' }),
	),
	'account.getStats': operation(
		'account.getStats',
		'read',
		'Read the last-hour operational metrics for an endpoint or engine on a workspace with stats enabled.',
		z
			.strictObject({
				engine: z.string().min(1).optional(),
				path: z
					.string()
					.regex(/^\/v[0-9]+\//)
					.optional(),
			})
			.refine(
				(input) => !!input.engine || !!input.path,
				'Provide an engine or path',
			),
		stats,
		(input) => ({ method: 'GET', path: '/v1/stats', query: input }),
	),
	'pages.capture': operation(
		'pages.capture',
		'read',
		'Capture an image or PDF of a webpage or start an asynchronous screenshot job. This call can consume one credit.',
		captureOptions,
		z.union([FileOutputSchema, acceptedJob]),
		(input) => ({
			method: 'GET',
			path: '/v1/capture',
			query: input,
			responseMode: 'capture',
			accept:
				'image/png, image/jpeg, image/webp, application/pdf, application/json',
			timeoutMs: realtimeTimeoutMs,
		}),
	),
	'pages.getContent': operation(
		'pages.getContent',
		'read',
		'Extract links, metadata, and optional HTML, Markdown or sitemap. This call can consume one credit.',
		z.strictObject({
			...render,
			include_html: z.boolean().optional(),
			include_markdown: z.boolean().optional(),
			include_sitemap: z.boolean().optional(),
			use_defuddle: z.boolean().optional(),
		}),
		z.union([jsonOutput, acceptedJob]),
		(input) => ({
			method: 'GET',
			path: '/v1/content',
			query: input,
			timeoutMs: realtimeTimeoutMs,
		}),
	),
	'pages.analyze': operation(
		'pages.analyze',
		'destructive',
		'Ask CaptureKit to summarize a public page and return structured insights. This call can consume one credit.',
		z.strictObject({
			url,
			is_async: z.boolean().optional(),
			...cache,
			custom_prompt: z.string().min(1).optional(),
			custom_response: z.record(z.string(), z.string()).optional(),
		}),
		z.union([jsonOutput, acceptedJob]),
		(input) => ({
			method: 'GET',
			path: '/v1/analyze',
			query: {
				...input,
				custom_response:
					input.custom_response && JSON.stringify(input.custom_response),
			},
			timeoutMs: realtimeTimeoutMs,
		}),
	),
	'pages.fetch': operation(
		'pages.fetch',
		'read',
		'Retrieve page source or the non-rendered crawler response. This call can consume one credit.',
		z.strictObject({
			query: url,
			allow_redirects: z.boolean().optional(),
			return_page_source: z.boolean().optional(),
			is_async: z.boolean().optional(),
		}),
		z.union([acceptedJob, z.string(), arbitraryFields]),
		(input) => ({
			method: 'GET',
			path: '/v1/website/crawler',
			query: input,
			responseMode: 'text',
			accept: 'text/html, application/json, text/plain',
			timeoutMs: realtimeTimeoutMs,
		}),
	),
	'jobs.get': operation(
		'jobs.get',
		'read',
		'Poll an asynchronous request for its current status, progress and result without consuming credits.',
		z.strictObject({ id: jobId }),
		job,
		(input) => ({
			method: 'GET',
			path: `/v1/jobs/${input.id}`,
			errorPath: '/v1/jobs/:id',
		}),
	),
} as const;
export const capturekitEndpoints = {
	account: {
		getUsage: operations['account.getUsage'].endpoint,
		getStats: operations['account.getStats'].endpoint,
	},
	pages: {
		capture: operations['pages.capture'].endpoint,
		getContent: operations['pages.getContent'].endpoint,
		analyze: operations['pages.analyze'].endpoint,
		fetch: operations['pages.fetch'].endpoint,
	},
	jobs: { get: operations['jobs.get'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const capturekitEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const capturekitEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const capturekitEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const capturekitEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
