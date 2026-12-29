import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import {
	MAX_RESPONSE_BYTES,
	responseBytes,
	scrubOutput,
	send,
	storedValue,
} from '../client';
import type { AnthropicContext } from '../index';
import * as schema from './schemas';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
const item = z.strictObject({ id: schema.id });
const upload = z.strictObject({
	file: FileInputSchema,
	expires_in_seconds: z.int().min(3600).max(7_776_000).optional(),
});

type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';
type Result = 'json' | 'jsonl' | 'file';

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

async function decode(response: Response, mode: Result): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	if (mode === 'file')
		return toFileOutput(bytes, response.headers.get('Content-Type'), {
			maxBytes: MAX_RESPONSE_BYTES,
		});
	const text = Buffer.from(bytes).toString('utf8');
	if (!text.trim()) return undefined;
	if (mode === 'jsonl')
		return {
			results: text
				.split(/\r?\n/)
				.filter((line) => line.trim())
				.map((line) => JSON.parse(line)),
		};
	return JSON.parse(text);
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request | Promise<Request>,
	mode: Result = 'json',
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		AnthropicContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Claude input for ${id}. ${issueSummary(valid.error)}`,
			);
		const savedWorkspace = await storedValue(() =>
			ctx.keys?.get_workspace_id?.(),
		);
		const workspaceId =
			savedWorkspace ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.workspaceId
				: undefined);
		const request = await wire(valid.data);
		const response = await send({ key: ctx.key, workspaceId }, request);
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response, mode);
			data = mode === 'file' ? decoded : scrubOutput(decoded, ctx.key);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Claude response exceeds the 25 MiB limit'
						? error.message
						: 'The Claude response could not be decoded';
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
					: { response: scrubOutput(data, ctx.key, true) }),
			};
		} else {
			throw new Error(
				`Claude ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const messagesPath = '/v1/messages';
const batchPath = `${messagesPath}/batches`;
const filesPath = '/v1/files';
const modelsPath = '/v1/models';

const operations = {
	'messages.create': operation(
		'messages.create',
		'destructive',
		'Generate one Claude response from a conversation. Supports text, images, documents, and caller-defined tool declarations and results. Anthropic bills input and output tokens and model-dependent options.',
		schema.createMessage,
		schema.message,
		({ user_profile_id, ...body }) => ({
			method: 'POST',
			path: messagesPath,
			body,
			userProfileId: user_profile_id,
			timeoutMs: 600_000,
		}),
	),
	'messages.countTokens': operation(
		'messages.countTokens',
		'read',
		'Estimate input tokens for a message, system prompt, attachments, and tool declarations without generating a response.',
		schema.countTokens,
		schema.tokenCount,
		({ user_profile_id, ...body }) => ({
			method: 'POST',
			path: `${messagesPath}/count_tokens`,
			body,
			userProfileId: user_profile_id,
			retrySafe: true,
		}),
	),
	'models.list': operation(
		'models.list',
		'read',
		'List models accessible to the current API key. Continue with after_id set to the previous page’s last_id.',
		schema.page,
		schema.pages(schema.model),
		(query) => ({ method: 'GET', path: modelsPath, query, retrySafe: true }),
	),
	'models.get': operation(
		'models.get',
		'read',
		'Get information about an available Claude model. An alias resolves to its underlying model ID.',
		item,
		schema.model,
		({ id }) => ({
			method: 'GET',
			path: `${modelsPath}/${id}`,
			retrySafe: true,
		}),
	),
	'batches.create': operation(
		'batches.create',
		'destructive',
		'Submit up to 100,000 Messages requests in one paid batch. Each request supplies a custom_id to correlate results, and Anthropic bills each successful result at batch token rates.',
		schema.createBatch,
		schema.batch,
		({ user_profile_id, ...body }) => ({
			method: 'POST',
			path: batchPath,
			body,
			userProfileId: user_profile_id,
		}),
	),
	'batches.list': operation(
		'batches.list',
		'read',
		'List Message Batches in the workspace. Continue with after_id set to the previous page’s last_id.',
		schema.page,
		schema.pages(schema.batch),
		(query) => ({ method: 'GET', path: batchPath, query, retrySafe: true }),
	),
	'batches.get': operation(
		'batches.get',
		'read',
		'Retrieve a Message Batch and check its processing status and request counts.',
		item,
		schema.batch,
		({ id }) => ({
			method: 'GET',
			path: `${batchPath}/${id}`,
			retrySafe: true,
		}),
	),
	'batches.getResults': operation(
		'batches.getResults',
		'read',
		'Read a completed Message Batch’s JSONL results as records. Match each result to its request by custom_id. Responses are capped at 25 MiB.',
		item,
		schema.resultLines,
		({ id }) => ({
			method: 'GET',
			path: `${batchPath}/${id}/results`,
			accept: 'application/binary',
			retrySafe: true,
			timeoutMs: 600_000,
		}),
		'jsonl',
	),
	'batches.cancel': operation(
		'batches.cancel',
		'destructive',
		'Request cancellation of an in-progress Message Batch. Requests that already completed can still be billed.',
		item,
		schema.batch,
		({ id }) => ({
			method: 'POST',
			path: `${batchPath}/${id}/cancel`,
		}),
	),
	'batches.delete': operation(
		'batches.delete',
		'destructive',
		'Permanently delete an ended Message Batch and its results.',
		item,
		schema.deletedBatch,
		({ id }) => ({
			method: 'DELETE',
			path: `${batchPath}/${id}`,
		}),
	),
	'files.upload': operation(
		'files.upload',
		'destructive',
		'Upload a file to the Claude workspace for reference in later Messages calls. Supply a file directly or by public URL. The optional expiration permanently removes access to its bytes.',
		upload,
		schema.file,
		async ({ file, expires_in_seconds }) => {
			const resolved = await resolveFileInput(file);
			const body = new FormData();
			// Anthropic's TypeScript SDK files.ts sends file and expires_in_seconds as multipart form fields.
			body.set('file', resolved.file);
			if (expires_in_seconds !== undefined)
				body.set('expires_in_seconds', String(expires_in_seconds));
			return {
				method: 'POST',
				path: filesPath,
				body,
				filename: resolved.filename,
			};
		},
	),
	'files.list': operation(
		'files.list',
		'read',
		'List uploaded and generated files. Continue with the returned next_page cursor, or request a specific set of up to 100 file IDs.',
		schema.filePage,
		schema.files,
		(query) => ({ method: 'GET', path: filesPath, query, retrySafe: true }),
	),
	'files.get': operation(
		'files.get',
		'read',
		'Get a file’s metadata, including MIME type, size, and whether Anthropic allows it to be downloaded.',
		item,
		schema.file,
		({ id }) => ({
			method: 'GET',
			path: `${filesPath}/${id}`,
			retrySafe: true,
		}),
	),
	'files.download': operation(
		'files.download',
		'read',
		'Download a generated file with downloadable set to true. The integration caps the download at 25 MiB.',
		item,
		FileOutputSchema,
		({ id }) => ({
			method: 'GET',
			path: `${filesPath}/${id}/content`,
			accept: 'application/binary',
			retrySafe: true,
		}),
		'file',
	),
	'files.delete': operation(
		'files.delete',
		'destructive',
		'Permanently delete a file and revoke access through its file ID.',
		item,
		schema.deletedFile,
		({ id }) => ({ method: 'DELETE', path: `${filesPath}/${id}` }),
	),
} as const;

export const anthropicEndpoints = {
	messages: {
		create: operations['messages.create'].endpoint,
		countTokens: operations['messages.countTokens'].endpoint,
	},
	models: {
		list: operations['models.list'].endpoint,
		get: operations['models.get'].endpoint,
	},
	batches: {
		create: operations['batches.create'].endpoint,
		list: operations['batches.list'].endpoint,
		get: operations['batches.get'].endpoint,
		getResults: operations['batches.getResults'].endpoint,
		cancel: operations['batches.cancel'].endpoint,
		delete: operations['batches.delete'].endpoint,
	},
	files: {
		upload: operations['files.upload'].endpoint,
		list: operations['files.list'].endpoint,
		get: operations['files.get'].endpoint,
		download: operations['files.download'].endpoint,
		delete: operations['files.delete'].endpoint,
	},
};

type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const anthropicEndpointSchemas = selectOperations(
	({ input, output }) => ({ input, output }),
);
export const anthropicEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const anthropicEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const anthropicEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
