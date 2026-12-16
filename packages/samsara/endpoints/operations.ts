import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { SamsaraRegion } from '../auth';
import { parseSamsaraRegion } from '../auth';
import type { SamsaraRequest } from '../client';
import { makeSamsaraRequest, tryGetStoredKey } from '../client';
import type { SamsaraContext } from '../index';
import {
	getSamsaraInputSchema,
	getSamsaraOutputSchema,
	getSamsaraResponseBodySchema,
	maskedIssuePath,
	plainSentValues,
	samsaraEmptyAsNull,
	samsaraFieldsAt,
	samsaraInputFields,
	samsaraOperationFor,
} from './openapi-schema';
import type {
	SamsaraOperationId,
	SamsaraOperationInputs,
	SamsaraOperationOutputs,
} from './operation-types';

export type SamsaraOperationEndpoint<Id extends SamsaraOperationId> =
	CorsairEndpoint<
		SamsaraContext,
		SamsaraOperationInputs[Id],
		SamsaraOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Invalid input: expected string, received number"). Map keys
 * (metadata keys) are masked, and so is every unknown key the caller sent; the
 * message lists the fields that object takes instead (Y47).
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
			const fields = (names: readonly string[]) =>
				names.length > 40
					? `${names.slice(0, 40).join(', ')} and ${names.length - 40} more`
					: names.join(', ') || 'no fields';
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}; ${
							issue.path.length === 0 && mode === 'input'
								? `this operation takes ${fields(samsaraInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(samsaraFieldsAt(id, issue.path))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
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
		throw new Error(`Samsara ${id} answered with a body that is not JSON`);
	}
}

/** No body at all: `undefined`, `null`, blank text or zero bytes. */
// `unknown` because the answer is untrusted until it is decoded.
function isEmptyAnswer(value: unknown): boolean {
	return (
		value === undefined ||
		value === null ||
		(typeof value === 'string' && value.trim() === '') ||
		(isBinaryResponse(value) && value.bytes.byteLength === 0)
	);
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
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
/**
 * A webhook's `secretKey` signs its deliveries and its `customHeaders` and
 * `url` can carry credentials (an incoming-webhook URL): every webhooks
 * operation drops the key, masks the header values and returns the URL as its
 * origin, so none of them passes through the agent (X6, X71, Y27, Y44).
 */
// `unknown` because the answer is untrusted provider JSON, walked before the output schema parses it.
export function withoutWebhookSecrets(value: unknown, depth = 0): unknown {
	if (depth > 6 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutWebhookSecrets(item, depth + 1));
	}
	const out: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (key === 'secretKey') continue;
		if (key === 'customHeaders' && Array.isArray(inner)) {
			out[key] = inner.map((entry) =>
				typeof entry === 'object' && entry !== null
					? { ...entry, value: '[REDACTED]' }
					: entry,
			);
		} else if (key === 'url' && typeof inner === 'string') {
			try {
				const url = new URL(inner);
				out[key] =
					url.pathname === '/' && !url.search
						? url.origin
						: `${url.origin}/[REDACTED]`;
			} catch {
				out[key] = '[REDACTED]';
			}
		} else {
			out[key] = withoutWebhookSecrets(inner, depth + 1);
		}
	}
	return out;
}

/**
 * The org's region: an API-token account's stored `region` (the option covers
 * the default tenant); an OAuth tenant uses the app's region, the option.
 */
async function regionOf(ctx: SamsaraContext): Promise<SamsaraRegion> {
	const option = ctx.options?.region;
	// A Samsara OAuth app belongs to one region's developer portal (Y37).
	if (ctx.options?.authType === 'oauth_2')
		return parseSamsaraRegion(option) ?? 'us';
	const keys = ctx.keys as
		| { get_region?: () => Promise<string | null> }
		| undefined;
	const stored = await tryGetStoredKey(async () =>
		keys?.get_region ? keys.get_region() : null,
	);
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	return (
		parseSamsaraRegion(stored) ??
		(isDefaultTenant ? parseSamsaraRegion(option) : undefined) ??
		'us'
	);
}

export function createSamsaraOperation<Id extends SamsaraOperationId>(
	id: Id,
): SamsaraOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = samsaraOperationFor(id);
		const parsedInput = getSamsaraInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for samsara ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = samsaraInputFields(id);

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
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: SamsaraRequest = {
			region: await regionOf(ctx),
			method: operation.method,
			plain: plainSentValues(operation.input, parsedInput.data),
			path: operation.path,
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
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		// A write Samsara answered with a 2xx has landed: an unexpected answer is
		// returned as it came instead of thrown, so the agent doesn't repeat it (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const raw = await makeSamsaraRequest(ctx, request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				answer = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes).slice(0, 2000)
					: raw;
			}
			if (answer !== EMPTY && !landed) {
				throw new Error(
					`Samsara ${id} answered with a body; the route is documented without one`,
				);
			}
			response =
				answer === EMPTY ? { success: true } : { success: true, body: answer };
		} else {
			let result = await makeSamsaraRequest(ctx, request);
			if (isEmptyAnswer(result)) {
				// An empty 2xx is success on every route, reads included (Y105).
				return { success: true } as unknown as SamsaraOperationOutputs[Id];
			}
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Samsara answer.
			if (
				typeof result === 'string' &&
				/^\s*<(!doctype|html)/i.test(result) &&
				!landed
			) {
				throw new Error(`Samsara ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				try {
					result = decodeMaybeEmpty(id, result);
				} catch (error) {
					if (!landed) throw error;
				}
			}
			if (result === undefined) {
				if (!landed) {
					throw new Error(`Samsara ${id} answered without a valid JSON body`);
				}
				result = EMPTY;
			}
			bodyOnly = operation.emptyOk === true && result !== EMPTY;
			response = result === EMPTY ? { success: true } : result;
		}

		if (id.startsWith('webhooks.')) response = withoutWebhookSecrets(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = bodyOnly
			? getSamsaraResponseBodySchema(id)
			: getSamsaraOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(
			samsaraEmptyAsNull(outputSchema, response),
		);
		if (!parsedOutput.success) {
			if (landed) {
				// The write landed: hand back Samsara's answer as it came (Y90).
				return response as SamsaraOperationOutputs[Id];
			}
			throw new Error(
				`Samsara ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold vehicle, driver, location and safety details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'samsara.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as SamsaraOperationOutputs[Id];
	};
}
