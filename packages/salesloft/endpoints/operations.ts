import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { SalesloftRequest } from '../client';
import {
	makeSalesloftRequest,
	SALESLOFT_ROUTE_ALIASES,
	salesloftAnswer,
	tryGetStoredKey,
} from '../client';
import type { SalesloftContext } from '../index';
import {
	getSalesloftInputSchema,
	getSalesloftOutputSchema,
	maskedIssuePath,
	salesloftInputFields,
	salesloftOperationFor,
	salesloftPlainValues,
} from './openapi-schema';
import type {
	SalesloftOperationId,
	SalesloftOperationInputs,
	SalesloftOperationOutputs,
} from './operation-types';

export type SalesloftOperationEndpoint<Id extends SalesloftOperationId> =
	CorsairEndpoint<
		SalesloftContext,
		SalesloftOperationInputs[Id],
		SalesloftOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										salesloftInputFields(id)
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

/**
 * A delivery names no team or subscription, so the webhook route takes the tenant from the URL's
 * `tenantId` (review 5 #6). A tenant other than the default gets its own added; a URL naming
 * another tenant is refused, since its deliveries would be checked against that tenant's secret
 * and fail.
 */
function callbackUrlFor(ctx: SalesloftContext, value: unknown): unknown {
	const tenantId = ctx.tenantId ?? 'default';
	if (typeof value !== 'string' || !URL.canParse(value)) return value;
	const url = new URL(value);
	const named = url.searchParams.get('tenantId');
	if (named !== null && named !== tenantId) {
		throw new Error(
			`Salesloft webhookSubscriptions.create: callback_url names tenant "${named}", but this call runs for tenant "${tenantId}"; leave tenantId out and the plugin adds it.`,
		);
	}
	if (tenantId === 'default' || named !== null) return value;
	url.searchParams.set('tenantId', tenantId);
	return url.toString();
}

/**
 * The `callback_token` a webhook subscription gets: the tenant's stored `webhook_signature`, or
 * the `webhookSecret` option for the default tenant. Salesloft signs every delivery with it
 * (`x-salesloft-signature`); the plugin fills it in (BATCH-X X65), so the secret never passes
 * through the agent, and refuses to subscribe when Corsair could never verify a delivery.
 */
async function webhookSecretFor(ctx: SalesloftContext): Promise<string> {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	const stored = await tryGetStoredKey(
		() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
	);
	const secret =
		stored ?? (isDefaultTenant ? ctx.options.webhookSecret : undefined);
	if (!secret) {
		throw new Error(
			'No Salesloft webhook secret is set: store one as the webhook_signature key (or the webhookSecret option) before creating a webhook subscription.',
		);
	}
	return secret;
}
/**
 * `cadenceMemberships.bulkCreate` adds every person its `people_filter` matches to the cadence and
 * starts the cadence's emails for them (review 5 #2, BATCH-Y Y92). Salesloft ignores a filter it
 * can't read, so the input takes only people.list's filters, and this refuses a filter that
 * narrows nothing: no filter at all, or one whose every value is an empty list or map.
 */
// `unknown` because the filter was validated against people.list's filters, whose values differ.
function refuseOpenPeopleFilter(filter: unknown): void {
	const values =
		typeof filter === 'object' && filter !== null ? Object.values(filter) : [];
	const narrows = (value: unknown) =>
		value !== null &&
		value !== undefined &&
		!(Array.isArray(value) && value.length === 0) &&
		!(
			typeof value === 'object' &&
			!Array.isArray(value) &&
			Object.keys(value).length === 0
		);
	if (values.length === 0 || values.some((value) => !narrows(value))) {
		throw new Error(
			'Salesloft cadenceMemberships.bulkCreate: people_filter must name at least one people.list filter, each with a value (an empty filter would add every person on the team to the cadence).',
		);
	}
}

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Salesloft ${id} answered with a body that is not JSON`);
	}
}

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

/**
 * Query values go through as validated; the client writes Rails brackets (`salesloftQuery`:
 * `ids[]=1`, `updated_at[gt]=...`).
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says,
 * and everything else is the JSON body.
 */
export function createSalesloftOperation<Id extends SalesloftOperationId>(
	id: Id,
): SalesloftOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = salesloftOperationFor(id);
		const parsedInput = getSalesloftInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for salesloft ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (id === 'cadenceMemberships.bulkCreate') {
			refuseOpenPeopleFilter(valid.people_filter);
		}
		const fields = salesloftInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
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
				case 'query':
					query[field.wire] = queryValue(value);
					break;
			}
		}

		const request: SalesloftRequest = {
			method: operation.method,
			plain: salesloftPlainValues(id),
			// An alias (Y54) calls the Salesloft route it stands for.
			path: SALESLOFT_ROUTE_ALIASES[operation.path] ?? operation.path,
			pathParameters,
			query,
			// A route documented without a body is read as bytes: any body there is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (id === 'webhookSubscriptions.create') {
			body.callback_token = await webhookSecretFor(ctx);
			body.callback_url = callbackUrlFor(ctx, body.callback_url);
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = decodeMaybeEmpty(
				id,
				await makeSalesloftRequest(ctx, request),
			);
			if (answer !== EMPTY) {
				throw new Error(
					`Salesloft ${id} answered with a body; the route is documented without one`,
				);
			}
			response = { success: true };
		} else {
			const result = await makeSalesloftRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Salesloft answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Salesloft ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined || result === null) {
				throw new Error(`Salesloft ${id} answered without a valid JSON body`);
			}
			response = salesloftAnswer(operation.path, result);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getSalesloftOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Salesloft ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold people, emails, calls, notes and deal data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'salesloft.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as SalesloftOperationOutputs[Id];
	};
}
