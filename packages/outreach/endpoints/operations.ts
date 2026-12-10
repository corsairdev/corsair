import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { OutreachRequest } from '../client';
import {
	makeOutreachRequest,
	OUTREACH_LINK_READS,
	outreachDocument,
	tryGetStoredKey,
	withoutCredentials,
} from '../client';
import type { OutreachContext } from '../index';
import {
	getOutreachInputSchema,
	getOutreachOutputSchema,
	getOutreachResponseBodySchema,
	maskedIssuePath,
	outreachInputFields,
	outreachOperationFor,
	outreachPlainValues,
} from './openapi-schema';
import type {
	OutreachOperationId,
	OutreachOperationInputs,
	OutreachOperationOutputs,
} from './operation-types';

export type OutreachOperationEndpoint<Id extends OutreachOperationId> =
	CorsairEndpoint<
		OutreachContext,
		OutreachOperationInputs[Id],
		OutreachOperationOutputs[Id]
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
										outreachInputFields(id)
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

/** The operations that set a webhook's signing secret. */
const WEBHOOK_WRITES = new Set<string>(['webhooks.create', 'webhooks.update']);

/**
 * The signing secret a webhook gets: the tenant's stored `webhook_signature`, or the
 * `webhookSecret` option for the default tenant. The plugin fills it in on create and update
 * (BATCH-X X65), so the secret never passes through the agent, and refuses to send a webhook
 * that Corsair could never verify.
 */
async function webhookSecretFor(ctx: OutreachContext): Promise<string> {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	const stored = await tryGetStoredKey(
		() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
	);
	const secret =
		stored ?? (isDefaultTenant ? ctx.options.webhookSecret : undefined);
	if (!secret) {
		throw new Error(
			'No Outreach webhook secret is set: store one as the webhook_signature key (or the webhookSecret option) before creating or updating a webhook.',
		);
	}
	return secret;
}

/** A filter value that writes out at least one condition (a scalar, a non-empty list). */
// `unknown` because filter values are validated scalars, lists or maps.
function hasCondition(value: unknown): boolean {
	if (value === undefined || value === null) return false;
	if (Array.isArray(value)) return value.length > 0;
	if (typeof value === 'object') return Object.values(value).some(hasCondition);
	return true;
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
		throw new Error(`Outreach ${id} answered with a body that is not JSON`);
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

/** Query values: lists repeat the key, maps go out as `name[key]=value`. */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says,
 * and everything else is a member of the JSON:API request document.
 */
export function createOutreachOperation<Id extends OutreachOperationId>(
	id: Id,
): OutreachOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = outreachOperationFor(id);
		const parsedInput = getOutreachInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for outreach ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = outreachInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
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

		// A bulk action's filter that writes out no condition (`{}`, `{owner: {}}`)
		// would run the action on ALL records it applies to (api/bulk-api).
		const actionFilter = (
			query.actionParams as Record<string, unknown> | undefined
		)?.filter;
		if (actionFilter !== undefined && !hasCondition(actionFilter)) {
			throw new Error(
				`outreach ${id}: actionParams.filter has no condition, so the action would run on all records. Give at least one condition, or leave the filter out to act on all of them.`,
			);
		}
		const linkRead = OUTREACH_LINK_READS[operation.path];
		if (linkRead) query[`fields[${linkRead.type}]`] = linkRead.fields.join(',');
		const request: OutreachRequest = {
			method: operation.method,
			plain: outreachPlainValues(id),
			// A link read (Y54) calls the Outreach route it stands for.
			path: linkRead?.path ?? operation.path,
			pathParameters,
			query,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (WEBHOOK_WRITES.has(id)) {
			// `unknown` because the attributes keep their validated types.
			const attributes = (body.attributes ?? {}) as Record<string, unknown>;
			// Turning a webhook off needs no signing secret, so deliveries can be
			// stopped before one is stored. Any other change re-sends it.
			const disableOnly =
				id === 'webhooks.update' &&
				attributes.active === false &&
				Object.keys(attributes).every((name) => name === 'active');
			if (!disableOnly) {
				body.attributes = {
					...attributes,
					secret: await webhookSecretFor(ctx),
				};
			}
		}
		if (operation.request === 'json') {
			request.body = outreachDocument(
				operation.method,
				operation.path,
				pathParameters,
				body,
			);
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		let result = await makeOutreachRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never an Outreach answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Outreach ${id} answered with an HTML page, not JSON`);
		}
		if (operation.emptyOk) {
			result = decodeMaybeEmpty(id, result);
		}
		if (result === undefined) {
			throw new Error(`Outreach ${id} answered without a valid JSON body`);
		}
		bodyOnly = operation.emptyOk === true && result !== EMPTY;
		// A link read answers only the links it asked for, so nothing is dropped there.
		response =
			result === EMPTY
				? { success: true }
				: linkRead
					? result
					: withoutCredentials(result);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = (
			bodyOnly ? getOutreachResponseBodySchema(id) : getOutreachOutputSchema(id)
		).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Outreach ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold prospect details, emails, calls, notes and deal data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'outreach.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as OutreachOperationOutputs[Id];
	};
}
