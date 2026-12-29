import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	FileInput,
} from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { GithubAPIError, makeGithubApiRequest } from '../client';
import type { GithubContext } from '../index';
import { convertKeysToCamelCase } from '../utils';
import type {
	GithubOperationId,
	GithubOperationInputs,
	GithubOperationOutputs,
} from './generated/operation-types';
import type { GithubOperation } from './manifest';
import { githubOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type GithubOperationEndpoint<Id extends GithubOperationId> =
	CorsairEndpoint<
		GithubContext,
		GithubOperationInputs[Id],
		GithubOperationOutputs[Id]
	>;

/** GitHub's largest release asset is 2 GiB; one call holds far less in memory. */
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

/** Path values that are paths themselves: a file path, `heads/main`, `a...b`. */
const SLASH_VALUES = new Set([
	'path',
	'ref',
	'branch',
	'basehead',
	'file_path',
]);

/**
 * Each path value is encoded, so `../user` can't reach a route other than the
 * one whose permission was checked. Values that are paths keep their slashes,
 * but not `.` or `..` segments.
 */
export function encodeGithubPathValue(name: string, raw: unknown): string {
	const value = String(raw);
	if (value === '') throw new Error(`Empty GitHub path value: ${name}`);
	const segments = SLASH_VALUES.has(name) ? value.split('/') : [value];
	if (segments.some((segment) => segment === '.' || segment === '..')) {
		throw new Error(`Invalid GitHub path value: ${name}`);
	}
	return segments.map(encodeURIComponent).join('/');
}

async function requestOptions(
	operation: GithubOperation,
	input: Record<string, unknown>,
): Promise<ApiRequestOptions> {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	let rawBody: unknown;
	let url = operation.path;
	for (const [field, location, wire] of operation.fields) {
		const value = input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				url = url.replace(`{${wire}}`, encodeGithubPathValue(wire, value));
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'body':
				body[wire] = value;
				break;
			case 'raw':
				rawBody = value;
				break;
		}
	}
	const base: ApiRequestOptions = {
		method: operation.method,
		url,
		query,
		...(operation.response === 'file' ? { responseType: 'binary' } : {}),
	};
	switch (operation.request) {
		case 'json':
			return {
				...base,
				body: rawBody === undefined ? body : rawBody,
				mediaType: 'application/json',
			};
		case 'text':
			return { ...base, body: String(rawBody), mediaType: 'text/plain' };
		case 'binary': {
			const file = await resolveFileInput(rawBody as FileInput, {
				maxBytes: MAX_UPLOAD_BYTES,
			});
			const type = file.contentType || 'application/octet-stream';
			return {
				...base,
				body: new Blob([Uint8Array.from(file.bytes)], { type }),
				mediaType: type,
			};
		}
		default:
			return base;
	}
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
const NAMED_SEGMENT = /^(?:\d+|[a-z][a-z0-9_]*)$/;

/** Maps whose keys are the caller's own (workflow inputs, properties). */
const MAPS = new Set(['inputs', 'metadata', 'properties', 'secrets']);

/**
 * Where an issue is, without the caller's own keys: a path stops at a map
 * or at the first key that isn't a field name, since those keys can hold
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
 * name what was expected rather than the value sent, and issueLocation leaves
 * out the caller's own keys, so no input is quoted.
 */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.flatMap(closestIssues)
		.slice(0, 5)
		.map((issue) => {
			const where = issueLocation(issue.path);
			if (issue.code === 'unrecognized_keys' && issue.path.length) {
				// Zod's message names the keys, which are the caller's own.
				const count = issue.keys?.length ?? 1;
				return `${where}: ${count} unknown field${count === 1 ? '' : 's'}`;
			}
			if (issue.code !== 'unrecognized_keys') {
				return `${where}: ${issue.message}`;
			}
			const accepted = githubOperation(id).fields.map(([field]) => field);
			const count = issue.keys?.length ?? 1;
			return `${count} unknown field${count === 1 ? '' : 's'}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
		})
		.join('; ');
}

/**
 * What the hand-written operations keep in the plugin's tables, for the
 * generated calls that return the same objects.
 */
const PERSISTED: Record<
	string,
	'pullRequests' | 'repositories' | 'releases' | 'issues'
> = {
	'pullRequests.create': 'pullRequests',
	'pullRequests.update': 'pullRequests',
	'repositories.createForAuthenticatedUser': 'repositories',
	'repositories.createInOrg': 'repositories',
	'repositories.createUsingTemplate': 'repositories',
	'repositories.update': 'repositories',
	'repositories.listForOrg': 'repositories',
	'repositories.getLatestRelease': 'releases',
	'repositories.getReleaseByTag': 'releases',
	'issues.listForOrg': 'issues',
};

async function persist(ctx: GithubContext, id: string, response: unknown) {
	const entity = PERSISTED[id];
	const table = entity && ctx.db[entity];
	if (!table) return;
	const items = Array.isArray(response) ? response : [response];
	// One row that fails to save doesn't stop the rest of the page.
	for (const item of items) {
		const record = asRecord(item);
		if (!record || record.id === undefined) continue;
		try {
			// The tables hold the camelCase shape the hand-written calls store.
			await table.upsertByEntityId(
				String(record.id),
				convertKeysToCamelCase(record) as never,
			);
		} catch (error) {
			console.warn(`Failed to save a result of github.${id}:`, error);
		}
	}
}

async function send(
	ctx: GithubContext,
	operation: GithubOperation,
	options: ApiRequestOptions,
): Promise<unknown> {
	const host = operation.host;
	if (operation.response === 'boolean') {
		try {
			await makeGithubApiRequest<unknown>(ctx, options, host);
			return { result: true };
		} catch (error) {
			if (error instanceof GithubAPIError && error.status === 404) {
				return { result: false };
			}
			throw error;
		}
	}
	const result = await makeGithubApiRequest<unknown>(ctx, options, host);
	if (operation.response === 'file') {
		const binary = result as BinaryResponse;
		return toFileOutput(binary.bytes, binary.contentType);
	}
	if (operation.response === 'text') {
		return { text: typeof result === 'string' ? result : String(result ?? '') };
	}
	if (operation.response === 'empty') return undefined;
	return result === '' ? undefined : result;
}

export function createGithubOperation<Id extends GithubOperationId>(
	id: Id,
): GithubOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid GitHub request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const fields = asRecord(validated.data) ?? {};
		const operation = githubOperation(id);
		const options = await requestOptions(operation, fields);
		const result = await send(ctx, operation, options);
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// GitHub's description and its responses drift, and a write has
			// already landed: return what GitHub sent and say what differed.
			console.warn(
				`Unexpected GitHub response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		const response = parsed.success ? parsed.data : result;
		// Only a response that matched its schema goes into the tables.
		if (parsed.success) await persist(ctx, id, response);
		// Bodies can hold secrets and file contents: log the route's ids only.
		if (ctx.database) {
			const ids = Object.fromEntries(
				operation.fields
					.filter(([, location]) => location === 'path')
					.map(([field]) => [field, fields[field]]),
			);
			await logEventFromContext(
				ctx,
				`github.${id}`,
				{ operationId: id, ...ids },
				'completed',
			);
		}
		return response as GithubOperationOutputs[Id];
	};
}
