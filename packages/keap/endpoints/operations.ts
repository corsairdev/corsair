import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { KeapRequest } from '../client';
import {
	KEAP_UPLOAD_MAX_BYTES,
	keapHookUrl,
	makeKeapRequest,
	tryGetStoredKey,
	withoutHookSecrets,
	withoutSsns,
} from '../client';
import type { KeapContext } from '../index';
import type { KeapOperationDefinition } from './manifest';
import {
	getKeapInputSchema,
	getKeapOutputSchema,
	keapInputFields,
	keapOperationFor,
	keapPlainValues,
	maskedIssuePath,
} from './openapi-schema';
import type {
	KeapOperationId,
	KeapOperationInputs,
	KeapOperationOutputs,
} from './operation-types';

export type KeapOperationEndpoint<Id extends KeapOperationId> = CorsairEndpoint<
	KeapContext,
	KeapOperationInputs[Id],
	KeapOperationOutputs[Id]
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
										keapInputFields(id)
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
export function fileFields(operation: KeapOperationDefinition): Set<string> {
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
		maxBytes: KEAP_UPLOAD_MAX_BYTES,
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
	operation: KeapOperationDefinition,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
	wire: (name: string) => string,
): Promise<FormData> {
	const files = fileFields(operation);
	const form = new FormData();
	for (const [name, value] of Object.entries(body)) {
		if (value === undefined || value === null) continue;
		const key = wire(name);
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

/**
 * The secret a REST hook URL carries: the tenant's stored `webhook_signature`, or the
 * `webhookSecret` option for the default tenant. The plugin fills it in (BATCH-X X65), so it never
 * passes through the agent, and refuses to subscribe when Corsair could never check a delivery.
 */
async function webhookSecretFor(ctx: KeapContext): Promise<string> {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	const stored = await tryGetStoredKey(
		() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
	);
	const secret =
		stored ?? (isDefaultTenant ? ctx.options.webhookSecret : undefined);
	if (!secret) {
		throw new Error(
			'No Keap webhook secret is set: store one as the webhook_signature key (or the webhookSecret option) before creating or changing a REST hook.',
		);
	}
	return secret;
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
	if (/^\s*<(!doctype|html)/i.test(text)) {
		throw new Error(`Keap ${id} answered with an HTML page, not JSON`);
	}
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Keap ${id} answered with a body that is not JSON`);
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
export function createKeapOperation<Id extends KeapOperationId>(
	id: Id,
): KeapOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = keapOperationFor(id);
		const parsedInput = getKeapInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for keap ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = keapInputFields(id);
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

		const request: KeapRequest = {
			method: operation.method,
			plain: keapPlainValues(id),
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: any body there is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		// With `exclude_deal_ids_specified` the update covers every deal the filters match except the
		// listed ids, so no filter means the whole pipeline (Y92). Without it, the listed ids are the
		// selection and must not be empty.
		if (id === 'pipelines.bulkUpdateDeals') {
			const filters = Array.isArray(body.filters) ? body.filters : [];
			const dealIds = Array.isArray(body.deal_ids) ? body.deal_ids : [];
			if (body.exclude_deal_ids_specified === true && filters.length === 0) {
				throw new Error(
					'Keap pipelines.bulkUpdateDeals refused: with exclude_deal_ids_specified, an empty filters list would change every deal in the pipeline. Add at least one filter.',
				);
			}
			if (body.exclude_deal_ids_specified !== true && dealIds.length === 0) {
				throw new Error(
					'Keap pipelines.bulkUpdateDeals refused: name the deals in deal_ids, or set exclude_deal_ids_specified with filters.',
				);
			}
		}
		// A REST hook's URL carries the tenant's webhook secret (X60, X65): the agent never sees
		// or chooses it, and Corsair's webhook route checks every delivery against it.
		if (id === 'hooks.create' || id === 'hooks.update') {
			const secret = await webhookSecretFor(ctx);
			body.hookUrl = keapHookUrl(
				String(body.hookUrl),
				secret,
				ctx.tenantId ?? 'default',
				ctx.options.webhookUrl,
			);
			request.secrets = [secret];
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'multipart') {
			request.body = await buildForm(operation, valid, wire);
		}

		// A write Keap answered with a 2xx has landed: an answer of an unexpected shape is
		// returned as it came instead of thrown, so the agent doesn't send it again (Y90).
		const landed = operation.method !== 'GET';
		/** A write that landed, handed back as it came with a note that says so (Y90). */
		// `unknown` because the answer is Keap's, unparsed.
		const asLanded = async (answer: unknown) => {
			await logEventFromContext(
				ctx,
				'keap.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// Safe: a landed write's answer is documented on the op as this wrapper.
			return {
				landed: true,
				note: `Keap accepted ${id} with a 2xx, but its answer is not in the documented shape. It is returned as it came under \`answer\`; do not send the write again.`,
				answer,
			} as unknown as KeapOperationOutputs[Id];
		};
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'text') {
			request.responseType = 'binary';
			// webforms.getHtml answers the form's markup as text/html (its documented type); on
			// any other text route an HTML page is a proxy or login page.
			const html = id === 'webforms.getHtml';
			request.headers = {
				Accept: html ? 'text/html, */*' : 'text/plain, text/markdown, */*',
				...headers,
			};
			const binary = await makeKeapRequest(ctx, request);
			if (!isBinaryResponse(binary)) throw new Error('Keap returned no body');
			const type = (binary.contentType ?? '').toLowerCase();
			if (
				!type.startsWith('text/') ||
				(type.startsWith('text/html') && !html)
			) {
				throw new Error(
					`Keap ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const raw = await makeKeapRequest(ctx, request);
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
					`Keap ${id} answered with a body; the route is documented without one`,
				);
			}
			response =
				answer === EMPTY ? { success: true } : { success: true, body: answer };
		} else {
			// Every JSON route is read as bytes, so an empty 2xx (a 204, or a 200 with no body) is
			// told apart from a body that isn't JSON: it is a success on every route (Y105).
			request.responseType = 'binary';
			const raw = await makeKeapRequest(ctx, request);
			// `unknown` because the body is untrusted until it is decoded and parsed.
			let result: unknown;
			try {
				result = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				// The write landed; its answer isn't JSON (an HTML page, text). Keep a bounded copy.
				return asLanded({
					body: isBinaryResponse(raw)
						? new TextDecoder().decode(raw.bytes).slice(0, 2000)
						: raw,
				});
			}
			// A bare JSON `null` holds no record: a read failed, a write landed all the same.
			if (result === null && !landed) {
				throw new Error(`Keap ${id} answered without a valid JSON body`);
			}
			if (result === EMPTY || result === null) {
				await logEventFromContext(
					ctx,
					'keap.operation',
					{ operationId: id },
					'completed',
				);
				return { success: true } as unknown as KeapOperationOutputs[Id];
			}
			// Masks run first, so an answer handed back as it came (below) carries them too (Y110).
			response = withoutSsns(
				id.startsWith('hooks.') ? withoutHookSecrets(result) : result,
			);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getKeapOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			// The write landed: hand back Keap's (masked) answer as it came (Y90).
			if (landed) return asLanded(response);
			throw new Error(
				`Keap ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold contact, email, order and payment data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'keap.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as KeapOperationOutputs[Id];
	};
}
