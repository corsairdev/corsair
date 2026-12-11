import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { BtcpayRequest } from '../client';
import {
	BTCPAY_UPLOAD_MAX_BYTES,
	makeBtcpayRequest,
	withoutBtcpaySecrets,
} from '../client';
import type { BtcpayContext } from '../index';
import type { BtcpayOperationDefinition } from './manifest';
import {
	btcpayFieldsAt,
	btcpayInputFields,
	btcpayOperationFor,
	getBtcpayInputSchema,
	getBtcpayOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BtcpayOperationId,
	BtcpayOperationInputs,
	BtcpayOperationOutputs,
} from './operation-types';

export type BtcpayOperationEndpoint<Id extends BtcpayOperationId> =
	CorsairEndpoint<
		BtcpayContext,
		BtcpayOperationInputs[Id],
		BtcpayOperationOutputs[Id]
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
								? `this operation takes ${fields(btcpayInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(btcpayFieldsAt(id, issue.path, mode))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because a form value is a validated scalar, file, list or object.
function isFileValue(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	if (typeof value === 'string') return false;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value)
	);
}

/** Top-level input fields that hold a file. */
export function fileFields(operation: BtcpayOperationDefinition): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (typeof schema !== 'object' || schema === null) continue;
		// `unknown` because a property schema is raw provider JSON Schema.
		const record = schema as Record<string, unknown>;
		const items = record.items as Record<string, unknown> | undefined;
		if (record.format === 'binary' || items?.format === 'binary') {
			names.add(name);
		}
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown) {
	return resolveFileInput(value as FileInput, {
		maxBytes: BTCPAY_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
}

/**
 * The multipart form for an upload route. Each file field is turned into bytes
 * with core's `resolveFileInput` (a public URL is downloaded, base64 is
 * decoded) before the form is built; a bare string in a file field is a URL.
 * Other values go as text (objects and lists as JSON).
 */
async function buildForm(
	operation: BtcpayOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = name;
		if (files.has(name)) {
			const list = Array.isArray(value) ? value : [value];
			for (const item of list) {
				if (isFileValue(item) || typeof item === 'string') {
					const resolved = await bytesOf(item);
					form.append(key, resolved.file, resolved.filename);
				}
			}
		} else if (Array.isArray(value)) {
			for (const item of value) {
				form.append(
					key,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
			}
		} else {
			form.append(
				key,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			);
		}
	}
	return form;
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
		throw new Error(`BTCPay Server ${id} answered without a valid JSON body`);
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
export function createBtcpayOperation<Id extends BtcpayOperationId>(
	id: Id,
): BtcpayOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = btcpayOperationFor(id);
		const parsedInput = getBtcpayInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for btcpay ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = btcpayInputFields(id);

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

		const request: BtcpayRequest = {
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
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid);
		}

		// A write answered with a 2xx has landed: an answer of an unexpected shape is
		// returned as it came instead of thrown, so the agent doesn't send it again (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A write that landed answered something other than documented (a body that is
		// not JSON, or one on a route documented without a body): handed back as it came.
		let unexpected = false;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so a read throws instead of
			// counting as a success, and a write that landed hands it back.
			const raw = await makeBtcpayRequest(ctx, request);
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
					`BTCPay Server ${id} answered with a body; the route is documented without one`,
				);
			}
			unexpected = answer !== EMPTY;
			response =
				answer === EMPTY
					? { success: true }
					: {
							success: true,
							body: withoutBtcpaySecrets(
								answer,
								operation.method,
								operation.path,
							),
						};
		} else {
			// Read as bytes: an empty 2xx is a success on reads and writes alike (Y105),
			// and the masks run on the decoded body before it is parsed or handed
			// back (Y110). A read's body that isn't JSON (a proxy's text or HTML
			// page) is refused; a write that landed hands its text back (Y90).
			const raw = await makeBtcpayRequest(ctx, request);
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
					'btcpay.operation',
					{ operationId: id, emptyAnswer: true },
					'completed',
				);
				response = { success: true };
				return response as BtcpayOperationOutputs[Id];
			}
			response = withoutBtcpaySecrets(result, operation.method, operation.path);
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = getBtcpayOutputSchema(id).safeParse(response);
		if (unexpected || !parsedOutput.success) {
			if (landed) {
				await logEventFromContext(
					ctx,
					'btcpay.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				// The write landed: hand back the answer as it came (Y90).
				return response as BtcpayOperationOutputs[Id];
			}
			throw new Error(
				`BTCPay Server ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error?.issues ?? [], 'output', 3)}`,
			);
		}

		// Inputs and results hold invoices, buyer emails and addresses, payouts, wallet transactions and addresses: log only which operation ran.
		await logEventFromContext(
			ctx,
			'btcpay.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as BtcpayOperationOutputs[Id];
	};
}
