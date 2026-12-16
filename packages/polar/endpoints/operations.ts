import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { PolarRequest } from '../client';
import { makePolarRequest, withoutBearerFields } from '../client';
import type { PolarContext } from '../index';
import type { PolarOperationDefinition } from './manifest';
import {
	getPolarInputSchema,
	getPolarOutputSchema,
	getPolarResponseBodySchema,
	maskedIssuePath,
	polarFieldsAt,
	polarInputFields,
	polarOperationFor,
} from './openapi-schema';
import type {
	PolarOperationId,
	PolarOperationInputs,
	PolarOperationOutputs,
} from './operation-types';

export type PolarOperationEndpoint<Id extends PolarOperationId> =
	CorsairEndpoint<
		PolarContext,
		PolarOperationInputs[Id],
		PolarOperationOutputs[Id]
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
								? `this operation takes ${fields(polarInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(polarFieldsAt(id, issue.path, mode))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** File extensions for the content types downloads come back as. */
const EXTENSIONS: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/json': 'json',
	'text/csv': 'csv',
	'text/plain': 'txt',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'video/mp4': 'mp4',
};

/**
 * What to call a downloaded file, from the operation and the content type:
 * `polar-orders-export.zip`.
 */
export function fileNameFor(id: string, contentType?: string | null): string {
	const what = id
		.replace(/\./g, '-')
		.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	const extension = EXTENSIONS[type];
	return `polar-${what}${extension ? `.${extension}` : ''}`;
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
		throw new Error(`Polar ${id} answered without a valid JSON body`);
	}
}

/**
 * A download's body is usable when it isn't empty or an HTML page (a login
 * page, a proxy error), unless the route documents HTML.
 */
export function isUsableFile(
	operation: PolarOperationDefinition,
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? '';
	if ((operation.fileTypes ?? []).some((t) => t.includes('html'))) return true;
	if (type.includes('html')) return false;
	// An empty file is a file when it comes back with a type the route
	// documents; an empty body without one is a proxy or a dropped answer.
	if (bytes.byteLength === 0) {
		return (operation.fileTypes ?? []).some(
			(t) => t.toLowerCase() === type && type !== '',
		);
	}
	const head = new TextDecoder()
		.decode(bytes.subarray(0, 1024))
		.replace(/^[\s﻿]+/, '');
	return !/^<(!doctype html|html)/i.test(head);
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
 * Query values: lists repeat the key, maps go out as `name[key]=value`.
 */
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
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
export function createPolarOperation<Id extends PolarOperationId>(
	id: Id,
): PolarOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = polarOperationFor(id);
		const parsedInput = getPolarInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for polar ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = polarInputFields(id);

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

		const request: PolarRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			// Every JSON or bodiless route is read as bytes and decoded below: an
			// empty body is a success there, JSON is parsed and masked, and
			// anything else is refused on a read (Y105, Y110).
			...(operation.response === 'json' || operation.response === 'empty'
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

		// A write answered with a 2xx has landed: an answer of an unexpected shape is
		// returned as it came instead of thrown, so the agent doesn't send it again (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		// A write that landed answered something other than documented (a body that is
		// not JSON, or one on a route documented without a body): handed back as it came.
		let unexpected = false;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makePolarRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Polar returned no file');
			if (!isUsableFile(operation, binary.bytes, binary.contentType)) {
				throw new Error(`Polar ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: fileNameFor(id, binary.contentType),
			});
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so a read throws instead of
			// counting as a success, and a write that landed hands it back.
			const raw = await makePolarRequest(ctx, request);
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
					`Polar ${id} answered with a body; the route is documented without one`,
				);
			}
			unexpected = answer !== EMPTY;
			response =
				answer === EMPTY
					? { success: true }
					: {
							success: true,
							body: withoutBearerFields(answer, operation.path),
						};
		} else {
			// Read as bytes: an empty 2xx is a success on reads and writes alike (Y105),
			// and the masks run on the decoded body before it is parsed or handed
			// back (Y110). A read's body that isn't JSON (a proxy's text or HTML
			// page) is refused; a write that landed hands its text back (Y90).
			const raw = await makePolarRequest(ctx, request);
			// `unknown` because the body is untrusted until the output schema parses it.
			let result: unknown;
			try {
				result = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				unexpected = true;
				result = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes).slice(0, 2000)
					: raw;
			}
			if (result === EMPTY) {
				await logEventFromContext(
					ctx,
					'polar.operation',
					{ operationId: id, emptyAnswer: true },
					'completed',
				);
				response = { success: true };
				return response as PolarOperationOutputs[Id];
			}
			bodyOnly = operation.emptyOk === true;
			response = withoutBearerFields(result, operation.path);
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = (
			bodyOnly ? getPolarResponseBodySchema(id) : getPolarOutputSchema(id)
		).safeParse(response);
		if (unexpected || !parsedOutput.success) {
			if (landed) {
				await logEventFromContext(
					ctx,
					'polar.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				// The write landed: hand back the answer as it came (Y90).
				return response as PolarOperationOutputs[Id];
			}
			throw new Error(
				`Polar ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error?.issues ?? [], 'output', 3)}`,
			);
		}

		// Inputs and results hold customer names, emails, billing addresses, tax ids, orders and payments: log only which operation ran.
		await logEventFromContext(
			ctx,
			'polar.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as PolarOperationOutputs[Id];
	};
}
