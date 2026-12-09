import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { AxiomRequest } from '../client';
import { makeAxiomRequest } from '../client';
import type { AxiomContext } from '../index';
import {
	axiomInputFields,
	axiomOperationFor,
	customerMapKeys,
	getAxiomInputSchema,
	getAxiomOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AxiomOperationId,
	AxiomOperationInputs,
	AxiomOperationOutputs,
} from './operation-types';

export type AxiomOperationEndpoint<Id extends AxiomOperationId> =
	CorsairEndpoint<
		AxiomContext,
		AxiomOperationInputs[Id],
		AxiomOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${unknown === 1 ? ` (${MASKED_KEY})` : ''}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										axiomInputFields(id)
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
 * Routes where Axiom answers JSON under its own media type (for example
 * `application/vnd.metrics.v2+json`), which core returns as text.
 */
const VENDOR_JSON_ROUTES = new Set<string>(['query.runMpl']);

/** Routes that spend the query budget, whose 429 names its reset in X-QueryLimit-* headers. */
const QUERY_BUDGET_ROUTES = new Set<string>(['query.runApl', 'query.runMpl']);

// `unknown` because the parsed value is checked by the output schema next.
function parseVendorJson(id: string, text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Axiom ${id} answered with a body that is not JSON`);
	}
}

/**
 * Dashboard routes. Axiom's save version is a 64-bit integer (live:
 * 1796744224031645674), past what a JavaScript number holds, and an update
 * with a rounded version is refused as a conflict. These answers are read as
 * bytes and parsed with `keepExactVersions`; a version going out as digits is
 * sent as a JSON number with the same digits.
 */
const DASHBOARD_ROUTES = new Set<string>([
	'dashboards.list',
	'dashboards.get',
	'dashboards.create',
	'dashboards.update',
	'dashboards.charts.update',
]);

/**
 * JSON.parse reviver: a `version` integer past 2^53 comes back as its exact
 * digits (a string) instead of a rounded number. Uses the reviver's source
 * text (Node 22+); an older runtime keeps the rounded number.
 */
function keepExactVersions(
	key: string,
	// `unknown` because a reviver sees every JSON value.
	value: unknown,
	context?: { source?: string },
): unknown {
	if (
		key === 'version' &&
		typeof value === 'number' &&
		!Number.isSafeInteger(value) &&
		typeof context?.source === 'string' &&
		/^\d+$/.test(context.source)
	) {
		return context.source;
	}
	return value;
}

/** A dashboard answer read as bytes, parsed with exact versions. */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeDashboard(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	try {
		return JSON.parse(new TextDecoder().decode(value.bytes), keepExactVersions);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Axiom ${id} answered with a body that is not JSON`);
	}
}

/**
 * A version as it goes out: a safe integer as a number, longer digits as a
 * raw JSON number (JSON.rawJSON, Node 22+) so no digit is lost.
 */
// `unknown` because the value is a validated integer, a digit string or absent.
export function exactVersion(value: unknown): unknown {
	if (typeof value !== 'string' || !/^\d+$/.test(value)) return value;
	const number = Number(value);
	if (Number.isSafeInteger(number)) return number;
	const rawJSON: unknown = Reflect.get(JSON, 'rawJSON');
	if (typeof rawJSON !== 'function') {
		throw new Error(
			'Sending a dashboard version above 2^53 needs JSON.rawJSON (Node 22 or later); pass overwrite: true instead',
		);
	}
	return rawJSON(value);
}

/**
 * A dashboard write with its version sent exactly. Only the top-level field:
 * the dashboard document itself refuses `version` (a read-only field).
 */
// `unknown` because each body field keeps its validated type.
function withExactVersion(
	body: Record<string, unknown>,
): Record<string, unknown> {
	return 'version' in body
		? { ...body, version: exactVersion(body.version) }
		: body;
}

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Axiom ${id} answered with a body that is not JSON`);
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
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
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
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createAxiomOperation<Id extends AxiomOperationId>(
	id: Id,
): AxiomOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = axiomOperationFor(id);
		const parsedInput = getAxiomInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for axiom ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = axiomInputFields(id);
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
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: AxiomRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query: { ...query, ...operation.fixedQuery },
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty' || DASHBOARD_ROUTES.has(id)
				? { responseType: 'binary' as const }
				: {}),
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			...(QUERY_BUDGET_ROUTES.has(id) ? { queryBudget: true } : {}),
			...(operation.host ? { host: operation.host } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField
				? rawBody
				: DASHBOARD_ROUTES.has(id)
					? withExactVersion(body)
					: body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than Axiom (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeAxiomRequest(ctx, request));
			response = { success: true };
		} else if (DASHBOARD_ROUTES.has(id)) {
			response = decodeDashboard(id, await makeAxiomRequest(ctx, request));
		} else {
			let result = await makeAxiomRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never an Axiom answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Axiom ${id} answered with an HTML page, not JSON`);
			}
			if (typeof result === 'string' && VENDOR_JSON_ROUTES.has(id)) {
				result = parseVendorJson(id, result);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getAxiomOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Axiom ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold event data and organization configuration: log only which operation ran.
		await logEventFromContext(
			ctx,
			'axiom.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as AxiomOperationOutputs[Id];
	};
}
