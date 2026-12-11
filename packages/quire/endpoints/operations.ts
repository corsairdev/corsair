import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { QuireRequest } from '../client';
import { makeQuireRequest, QUIRE_UPLOAD_MAX_BYTES } from '../client';
import type { QuireContext } from '../index';
import { maskQuireOutput } from '../privacy';
import { quireDefinitions, quireOperations } from './manifest';
import {
	getQuireInputSchema,
	getQuireOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	quireInputFields,
	quireOperationFor,
} from './openapi-schema';
import type {
	QuireOperationId,
	QuireOperationInputs,
	QuireOperationOutputs,
} from './operation-types';

export type QuireOperationEndpoint<Id extends QuireOperationId> =
	CorsairEndpoint<
		QuireContext,
		QuireOperationInputs[Id],
		QuireOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										quireInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown, maxBytes = QUIRE_UPLOAD_MAX_BYTES) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
}

function countTasks(value: unknown): number {
	if (Array.isArray(value))
		return value.reduce<number>((total, item) => total + countTasks(item), 0);
	if (!value || typeof value !== 'object') return 0;
	return 1 + ('tasks' in value ? countTasks(value.tasks) : 0);
}

function hasTaskBody(id: string): boolean {
	return (
		/^tasks\.(?:create|update)/.test(id) &&
		!id.startsWith('tasks.updateTimelog')
	);
}

const taskPropertyNames = new Set([
	'__proto__',
	'constructor',
	'prototype',
	...Object.keys(quireDefinitions.CreateTaskBody?.properties ?? {}),
	...Object.keys(quireDefinitions.BulkUpdateTaskItem?.properties ?? {}),
	...quireOperations
		.filter(({ id }) => hasTaskBody(id))
		.flatMap(({ id }) => quireInputFields(id))
		.filter((field) => field.in === 'body')
		.map((field) => field.wire),
]);

/** Flatten validated custom values into each task record using Quire's field names. */
function taskBodyWithCustomFields(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(taskBodyWithCustomFields);
	if (!value || typeof value !== 'object') return value;
	const { customFields, ...task } = value as Record<string, unknown>;
	if (Array.isArray(task.tasks))
		task.tasks = task.tasks.map(taskBodyWithCustomFields);
	if (!customFields || typeof customFields !== 'object') return task;
	for (const name of Object.keys(customFields)) {
		if (!name.trim() || taskPropertyNames.has(name)) {
			throw new Error(
				'Quire custom field names cannot replace task properties',
			);
		}
	}
	return { ...task, ...customFields };
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createQuireOperation<Id extends QuireOperationId>(
	id: Id,
): QuireOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = quireOperationFor(id);
		const parsedInput = getQuireInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for quire ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = quireInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				default:
					throw new Error(`Unsupported Quire input location for ${field.name}`);
			}
		}

		const request: QuireRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			file: operation.response === 'file',
			timeoutMs: operation.timeoutMs,
			encodedFilename: id === 'attachments.download',
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
			if (hasTaskBody(id)) {
				request.body = taskBodyWithCustomFields(request.body);
			}
			if (
				id === 'storage.update' &&
				Buffer.byteLength(JSON.stringify(rawBody) ?? '') > 4096
			) {
				throw new Error('Quire storage values must be at most 4 KiB as JSON');
			}
			if (/^tasks\.create/.test(id) && countTasks(request.body) > 300) {
				throw new Error(
					'A Quire call can create at most 300 tasks including nested tasks',
				);
			}
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody, operation.maxUploadBytes);
			request.body = resolved.file;
		}

		const result = await makeQuireRequest(ctx.key, request);
		const output = getQuireOutputSchema(id);
		let response: unknown;
		if (operation.response === 'file' && result.body instanceof Uint8Array) {
			const filename =
				id === 'attachments.download'
					? decodeURIComponent(pathParameters.name ?? 'attachment')
					: 'quire-project.csv';
			const file = await toFileOutput(
				result.body,
				result.headers.get('content-type'),
				{ filename },
			);
			response =
				id === 'attachments.download'
					? {
							file,
							status: result.status,
							etag: result.headers.get('etag'),
							lastModified: result.headers.get('last-modified'),
							contentRange: result.headers.get('content-range'),
						}
					: file;
		} else {
			const safe = maskQuireOutput(result.body, ctx.key);
			const unrecognizedWrite =
				operation.method !== 'GET' &&
				safe !== undefined &&
				operation.response !== 'empty' &&
				!output.safeParse(safe).success;
			response =
				result.status === 304 ||
				safe === undefined ||
				operation.response === 'empty' ||
				unrecognizedWrite
					? {
							success: true,
							status: result.status,
							...(safe === undefined ? {} : { body: safe }),
							...(unrecognizedWrite ? { responseUnrecognized: true } : {}),
						}
					: safe;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = output.safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Quire ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold task and project records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'quire.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as QuireOperationOutputs[Id];
	};
}
