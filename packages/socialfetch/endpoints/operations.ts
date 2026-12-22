import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { makeSocialfetchRequest } from '../client';
import type { SocialfetchContext } from '../index';
import type {
	SocialfetchEndpointInputs,
	SocialfetchEndpointOutputs,
	SocialfetchOperationId,
} from './generated/operation-types';
import type { ListEncoding, SocialfetchOperation } from './manifest';
import { operation, socialfetchOperationIds } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type SocialfetchEndpoint<Id extends SocialfetchOperationId> =
	CorsairEndpoint<
		SocialfetchContext,
		SocialfetchEndpointInputs[Id],
		SocialfetchEndpointOutputs[Id]
	>;

// `unknown` below: one function serves every operation, so a field's type is only known
// to the operation's schema, which has already accepted the value by the time it gets here.

/** Encoded, so a value can't reach another route than the one that was approved. */
function pathValue(name: string, value: unknown): string {
	const text = String(value);
	if (text === '' || text === '.' || text === '..')
		throw new Error(`Invalid Social Fetch path value: ${name}`);
	return encodeURIComponent(text);
}

function queryValue(value: unknown, list: ListEncoding | undefined): unknown {
	// Core repeats the name for each item of a list. A plain string goes as it is.
	if (!Array.isArray(value) || list === 'repeat') return value;
	return value.length === 0
		? undefined
		: value.join(list === 'pipe' ? '|' : ',');
}

/** Fields that name another operation, by Social Fetch's id. */
const OPERATION_NAMES: Partial<Record<SocialfetchOperationId, string>> = {
	'jobs.create': 'endpoint',
	'monitors.create': 'operationId',
};

/** Takes `tiktok.getProfile`, the name callers know here, for `tiktok.profile.get`. */
function vendorName(value: unknown): unknown {
	return typeof value === 'string' && socialfetchOperationIds.includes(value)
		? operation(value).vendorId
		: value;
}

export function requestFor(
	id: SocialfetchOperationId,
	target: SocialfetchOperation,
	input: Record<string, unknown>,
): Pick<ApiRequestOptions, 'method' | 'url' | 'query' | 'body' | 'headers'> & {
	route: string;
} {
	const query: Record<string, unknown> = {};
	const body: Record<string, unknown> = {};
	const headers: Record<string, string> = {};
	let url = target.path;
	for (const [field, location, wire, list] of target.fields) {
		const value =
			OPERATION_NAMES[id] === field ? vendorName(input[field]) : input[field];
		if (value === undefined) continue;
		switch (location) {
			case 'path':
				url = url.replace(`{${wire}}`, () => pathValue(field, value));
				break;
			case 'query':
				query[wire] = queryValue(value, list);
				break;
			case 'header':
				headers[wire] = String(value);
				break;
			case 'body':
				body[wire] = value;
				break;
		}
	}
	const hasBody = target.fields.some(([, location]) => location === 'body');
	return {
		method: target.method,
		route: target.path,
		url,
		query,
		headers,
		...(hasBody ? { body } : {}),
	};
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	errors?: readonly (readonly Issue[])[];
};

/** For a value that fits no variant, what the closest variant said. */
function closest(issue: Issue): Issue[] {
	const [best] = [...(issue.errors ?? [])].sort((a, b) => a.length - b.length);
	if (issue.code !== 'invalid_union' || !best?.length) return [issue];
	return best
		.flatMap(closest)
		.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }));
}

/** Field paths and what was expected. Zod's messages don't quote the value sent. */
function describe(issues: readonly Issue[]): string {
	return issues
		.flatMap(closest)
		.slice(0, 5)
		.map(
			(issue) =>
				`${issue.path.map(String).join('.') || 'input'}: ${issue.message}`,
		)
		.join('; ');
}

export function createOperation<Id extends SocialfetchOperationId>(
	id: Id,
): SocialfetchEndpoint<Id> {
	return async (ctx, input) => {
		const target = operation(id);
		const checked = inputSchema(id).safeParse(input ?? {});
		if (!checked.success) {
			const takes = target.fields.map(([field]) => field).join(', ');
			throw new Error(
				`Invalid input for ${id}: ${describe(checked.error.issues)}. It takes: ${takes || 'nothing'}`,
			);
		}
		const answer = await makeSocialfetchRequest(
			ctx.key,
			requestFor(id, target, asRecord(checked.data) ?? {}),
		);
		const parsed = outputSchema(id).safeParse(answer);
		if (!parsed.success) {
			const envelope = asRecord(answer);
			if (envelope?.data === undefined || envelope.data === null)
				throw new Error(
					`Social Fetch answered ${id} without its data.${target.method === 'GET' ? '' : ' Check the outcome before retrying.'}`,
				);
			// The call was charged and its data is here: return it as sent.
			console.warn(
				`Unexpected Social Fetch response for ${id}: ${describe(parsed.error.issues)}`,
			);
		}
		// Handles and search terms can be personal, so only the operation is logged.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				`socialfetch.${id}`,
				{ operationId: id },
				'completed',
			);
		return (
			parsed.success ? parsed.data : answer
		) as SocialfetchEndpointOutputs[Id];
	};
}
