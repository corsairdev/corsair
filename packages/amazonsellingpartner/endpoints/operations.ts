import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { AmazonSellingPartnerRequest } from '../client';
import {
	AMAZON_SP_DOWNLOADS,
	amazonSellingPartnerDownload,
	makeAmazonSellingPartnerRequest,
	withoutLinkSecrets,
} from '../client';
import type { AmazonSellingPartnerContext } from '../index';
import {
	amazonsellingpartnerFieldsAt,
	amazonsellingpartnerInputFields,
	amazonsellingpartnerOperationFor,
	getAmazonSellingPartnerInputSchema,
	getAmazonSellingPartnerOutputSchema,
	getAmazonSellingPartnerResponseBodySchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AmazonSellingPartnerOperationId,
	AmazonSellingPartnerOperationInputs,
	AmazonSellingPartnerOperationOutputs,
} from './operation-types';

export type AmazonSellingPartnerOperationEndpoint<
	Id extends AmazonSellingPartnerOperationId,
> = CorsairEndpoint<
	AmazonSellingPartnerContext,
	AmazonSellingPartnerOperationInputs[Id],
	AmazonSellingPartnerOperationOutputs[Id]
>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	// zod's invalid_union: each branch's issues, with paths inside the union.
	errors?: readonly (readonly Issue[])[];
};

/**
 * A union's reason is the reason of the branch the value came closest to
 * (Y102): a string that isn't an email says so, instead of "Invalid input"
 * because it isn't null either. Type mismatches at a branch's root are the
 * branches the value was never meant for.
 */
function closestIssues(issue: Issue): readonly Issue[] {
	if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
	const near = issue.errors.filter(
		(branch) =>
			branch.length > 0 &&
			!branch.every(
				(inner) => inner.code === 'invalid_type' && inner.path.length === 0,
			),
	);
	const best = near.reduce<readonly Issue[] | undefined>(
		(closest, branch) =>
			!closest || branch.length < closest.length ? branch : closest,
		undefined,
	);
	if (!best) return [issue];
	return best.flatMap((inner) =>
		closestIssues({ ...inner, path: [...issue.path, ...inner.path] }),
	);
}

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
		.flatMap(closestIssues)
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
								? `this operation takes ${fields(amazonsellingpartnerInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(amazonsellingpartnerFieldsAt(id, issue.path, mode))}`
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
		throw new Error(`Amazon SP-API ${id} answered without a valid JSON body`);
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
export function createAmazonSellingPartnerOperation<
	Id extends AmazonSellingPartnerOperationId,
>(id: Id): AmazonSellingPartnerOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = amazonsellingpartnerOperationFor(id);
		const parsedInput = getAmazonSellingPartnerInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for amazonsellingpartner ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = amazonsellingpartnerInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// What a download operation looks for in its source answer; never sent.
		// `unknown` because each selector keeps its validated type.
		const select: Record<string, unknown> = {};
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
				case 'select':
					select[field.name] = value;
					break;
			}
		}

		const request: AmazonSellingPartnerRequest = {
			method: operation.method,
			// A download operation's route is its source route plus `#<file>`.
			path: operation.path.replace(/#.*$/, ''),
			pathParameters,
			query,
			headers,
			// A restricted report type's document takes a Restricted Data Token.
			...(select.restricted === true ? { restricted: true } : {}),
			// Every JSON or bodiless route is read as bytes and decoded below: an
			// empty body is a success there, JSON is parsed and masked, and
			// anything else is refused on a read (Y105, Y110).
			...(operation.response === 'json' || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		const download = AMAZON_SP_DOWNLOADS[id];
		if (download) Object.assign(query, download.query);
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		// A write answered with a 2xx has landed: an answer of an unexpected shape is
		// returned as it came instead of thrown, so the agent doesn't send it again (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so a read throws instead of
			// counting as a success, and a write that landed hands it back.
			const raw = await makeAmazonSellingPartnerRequest(ctx, request);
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
					`Amazon SP-API ${id} answered with a body; the route is documented without one`,
				);
			}
			response =
				answer === EMPTY
					? { success: true }
					: {
							success: true,
							body: withoutLinkSecrets(
								`${request.method} ${request.path}`,
								answer,
							),
						};
		} else {
			// Read as bytes: an empty 2xx is a success on reads and writes alike (Y105),
			// and the masks run on the decoded body before it is parsed or handed
			// back (Y110). A read's body that isn't JSON (a proxy's text or HTML
			// page) is refused; a write that landed hands its text back (Y90).
			const raw = await makeAmazonSellingPartnerRequest(ctx, request);
			// `unknown` because the body is untrusted until the output schema parses it.
			let result: unknown;
			try {
				result = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				result = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes).slice(0, 2000)
					: raw;
			}
			if (result === EMPTY) {
				await logEventFromContext(
					ctx,
					'amazonsellingpartner.operation',
					{ operationId: id, emptyAnswer: true },
					'completed',
				);
				response = { success: true };
				return response as AmazonSellingPartnerOperationOutputs[Id];
			}
			bodyOnly = operation.emptyOk === true;
			response = result;
			// A download fetches the file its link names; any other answer loses its link secrets.
			response = download
				? await amazonSellingPartnerDownload(id, response, select)
				: withoutLinkSecrets(`${request.method} ${request.path}`, response);
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = (
			bodyOnly
				? getAmazonSellingPartnerResponseBodySchema(id)
				: getAmazonSellingPartnerOutputSchema(id)
		).safeParse(response);
		if (!parsedOutput.success) {
			if (landed) {
				await logEventFromContext(
					ctx,
					'amazonsellingpartner.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				// The write landed: hand back the answer as it came (Y90).
				return response as AmazonSellingPartnerOperationOutputs[Id];
			}
			throw new Error(
				`Amazon SP-API ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold orders, buyer addresses, invoices, payouts and listings: log only which operation ran.
		await logEventFromContext(
			ctx,
			'amazonsellingpartner.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as AmazonSellingPartnerOperationOutputs[Id];
	};
}
