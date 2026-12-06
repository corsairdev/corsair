import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { SentryApiRequest } from '../client';
import { SentryAPIError, sendSentryApiRequest } from '../client';
import type { SentryContext } from '../index';
import type {
	SentryOperationId,
	SentryOperationInputs,
	SentryOperationOutputs,
} from './generated/operation-types';
import type { SentryOperation } from './manifest';
import { sentryOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type SentryOperationEndpoint<Id extends SentryOperationId> =
	CorsairEndpoint<
		SentryContext,
		SentryOperationInputs[Id],
		SentryOperationOutputs[Id]
	>;

/** Release files and debug-file chunks; one call holds far less in memory. */
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

/**
 * Each path value is encoded whole (a release version like `web@1.2/3` keeps
 * its slash inside one segment), so a value can't reach another route than
 * the one whose scope was checked.
 */
export function encodeSentryPathValue(name: string, raw: unknown): string {
	const value = String(raw);
	if (value === '') throw new Error(`Empty Sentry path value: ${name}`);
	if (value === '.' || value === '..')
		throw new Error(`Invalid Sentry path value: ${name}`);
	return encodeURIComponent(value);
}

async function buildRequest(
	operation: SentryOperation,
	input: Record<string, unknown>,
): Promise<SentryApiRequest> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	let form: FormData | undefined;
	let path = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				path = path.replace(`{${wire}}`, encodeSentryPathValue(wire, value));
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'form': {
				form ??= new FormData();
				const isFile = operation.input.properties?.[field]?.format === 'binary';
				const isFileList =
					operation.input.properties?.[field]?.items?.format === 'binary';
				const items = Array.isArray(value) ? value : [value];
				for (const item of items) {
					if (isFile || isFileList) {
						const file = await resolveFileInput(item as FileInput, {
							maxBytes: MAX_UPLOAD_BYTES,
						});
						form.append(wire, file.file, file.filename);
					} else {
						form.append(
							wire,
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					}
				}
				break;
			}
		}
	}
	const download = query.download;
	return {
		method: operation.method,
		path,
		query,
		auth: operation.auth !== 'none',
		file:
			operation.response === 'jsonOrFile' &&
			download !== undefined &&
			download !== false,
		...(operation.request === 'json' ? { json: body } : {}),
		...(operation.request === 'multipart'
			? { form: form ?? new FormData() }
			: {}),
	};
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	errors?: readonly (readonly Issue[])[];
};

/** For a value that fits no variant, the issues of the variant it came closest to. */
function closestIssues(issue: Issue): Issue[] {
	const [closest] = [...(issue.errors ?? [])].sort(
		(a, b) => a.length - b.length,
	);
	if (issue.code !== 'invalid_union' || !closest?.length) return [issue];
	return closest
		.flatMap(closestIssues)
		.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }));
}

/** A field name or list index; anything else is a caller's own key. */
const NAMED_SEGMENT = /^(?:\d+|[A-Za-z][A-Za-z0-9_]*)$/;

/** Maps whose keys are the caller's own (tags, query conditions, config). */
const MAPS = new Set(['tags', 'data', 'config', 'options', 'metadata']);

/**
 * Where an issue is, without the caller's own keys: a path stops at a map or
 * at the first key that isn't a field name, since those keys can hold
 * personal details.
 */
export function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const segment of path) {
		const text = String(segment);
		if (!NAMED_SEGMENT.test(text)) break;
		kept.push(text);
		if (MAPS.has(text)) break;
	}
	return kept.join('.') || 'input';
}

/**
 * The fields that failed and what the operation takes instead. Zod's messages
 * name what was expected rather than the value sent, so no input is quoted.
 */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code !== 'unrecognized_keys')
				return `${where}: ${issue.message}`;
			const count = issue.keys?.length ?? 1;
			if (issue.path.length)
				return `${where}: ${count} unknown field${count === 1 ? '' : 's'}`;
			const accepted = sentryOperation(id).fields.map(([field]) => field);
			return `${count} unknown field${count === 1 ? '' : 's'}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

function shape(
	operation: SentryOperation,
	data: unknown,
	nextCursor: string | null,
): unknown {
	if (!operation.paginated || data === undefined) return data;
	const page = { nextCursor, hasMore: nextCursor !== null };
	if (Array.isArray(data)) return { items: data, ...page };
	const record = asRecord(data);
	return record ? { ...record, ...page } : data;
}

/** Path values that grant access themselves; kept out of event logs. */
const ACCESS_PATH_FIELDS = new Set(['share_id']);

/**
 * Sends the call. When the connection drops before Sentry answers, a write
 * that is not safe to repeat (a POST that creates something) may already have
 * landed, so its error no longer reads as a network error: the plugin's
 * NETWORK_ERROR handler would otherwise send it again.
 */
async function send(
	key: string,
	operation: SentryOperation,
	request: SentryApiRequest,
) {
	try {
		return await sendSentryApiRequest(key, request);
	} catch (error) {
		if (error instanceof SentryAPIError || operation.replayable) throw error;
		const name = error instanceof Error ? error.name : 'error';
		throw new SentryAPIError(
			`Sentry gave no answer to ${operation.method} ${operation.id} (${name}); it may have been applied, so it was not sent again`,
			'no_answer',
		);
	}
}

export function createSentryOperation<Id extends SentryOperationId>(
	id: Id,
): SentryOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Sentry request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const operation = sentryOperation(id);
		const request = await buildRequest(operation, fields);
		const response = await send(ctx.key, operation, request);
		const result = response.file
			? toFileOutput(response.file.bytes, response.file.contentType, {
					filename: response.file.filename,
				})
			: shape(operation, response.data, response.nextCursor);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// Sentry's schema and its responses drift, and a write has already
			// landed: return what Sentry sent and say what differed.
			console.warn(
				`Unexpected Sentry response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		// Bodies can hold tokens and file contents: log the route's ids only.
		const ids = Object.fromEntries(
			operation.fields
				.filter(
					([field, location]) =>
						location === 'path' && !ACCESS_PATH_FIELDS.has(field),
				)
				.map(([field]) => [field, fields[field]]),
		);
		await logEventFromContext(
			ctx,
			`sentry.${id}`,
			{ operationId: id, ...ids },
			'completed',
		);
		return (
			parsed.success ? parsed.data : result
		) as SentryOperationOutputs[Id];
	};
}
