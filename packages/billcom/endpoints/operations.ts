import { randomUUID } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { BinaryResponse, FileInput, FileOutput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { BillcomEventsProduct } from '../auth';
import {
	billcomCredentialOf,
	billcomEventsProduct,
	billcomRouteAuth,
	resolveBillcomCredential,
} from '../auth';
import type { BillcomRequest } from '../client';
import {
	BILLCOM_UPLOAD_MAX_BYTES,
	makeBillcomRequest,
	tryGetStoredKey,
} from '../client';
import type { BillcomDownloadId } from '../download';
import {
	BILLCOM_DOWNLOADS,
	billcomDownloadLink,
	fetchBillcomLink,
	isBillcomDownload,
} from '../download';
import type { BillcomContext } from '../index';
import { BILLCOM_KEEP_LINKS, withoutAnyLinkCredentials } from '../links';
import { maskBillcomAnswer } from '../mask';
import {
	parseBillcomSigningKeys,
	withBillcomSigningKey,
	withoutBillcomSigningKey,
} from '../webhooks/keys';
import {
	billcomFieldsAt,
	billcomInputFields,
	billcomOperationFor,
	getBillcomInputSchema,
	getBillcomOutputSchema,
	maskedIssuePath,
	plainSentValues,
} from './openapi-schema';
import type {
	BillcomOperationId,
	BillcomOperationInputs,
	BillcomOperationOutputs,
} from './operation-types';

export type BillcomOperationEndpoint<Id extends BillcomOperationId> =
	CorsairEndpoint<
		BillcomContext,
		BillcomOperationInputs[Id],
		BillcomOperationOutputs[Id]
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
								? `this operation takes ${fields(billcomInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(billcomFieldsAt(id, issue.path, mode))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(value: unknown) {
	return resolveFileInput(value as FileInput, {
		maxBytes: BILLCOM_UPLOAD_MAX_BYTES,
		fallbackName: 'file',
	});
}

/**
 * BILL returns a subscription's `securityKey` once (create, and rotate). It
 * signs that subscription's notifications, so it is a secret: the plugin
 * stores it on the account (`webhook_signature`, by subscription id,
 * webhooks/keys.ts) for the webhook check and answers
 * `securityKeyStored` instead (X71).
 */
async function takeSecurityKey(
	ctx: BillcomContext,
	id: string,
	subscriptionId: unknown,
	// `unknown` because the answer is untrusted until the output schema parses it.
	response: unknown,
): Promise<unknown> {
	if (
		id !== 'webhookSubscriptions.create' &&
		id !== 'webhookSubscriptions.rotateSecurityKey'
	) {
		return response;
	}
	if (typeof response !== 'object' || response === null) return response;
	// `unknown` because each field keeps its own type.
	const { securityKey, ...rest } = response as Record<string, unknown>;
	const owner = id === 'webhookSubscriptions.create' ? rest.id : subscriptionId;
	let stored = false;
	if (
		typeof securityKey === 'string' &&
		securityKey.length > 0 &&
		typeof owner === 'string' &&
		owner.length > 0
	) {
		try {
			const current = await tryGetStoredKey(() =>
				ctx.keys.get_webhook_signature(),
			);
			await ctx.keys.set_webhook_signature(
				withBillcomSigningKey(current, owner, securityKey),
			);
			stored = true;
		} catch {
			stored = false;
		}
	}
	return { ...rest, securityKeyStored: stored };
}

/** A deleted subscription's key leaves the account too. */
async function forgetSecurityKey(
	ctx: BillcomContext,
	subscriptionId: unknown,
): Promise<void> {
	if (typeof subscriptionId !== 'string' || subscriptionId.length === 0) return;
	try {
		const current = await tryGetStoredKey(() =>
			ctx.keys.get_webhook_signature(),
		);
		if (
			parseBillcomSigningKeys(current).bySubscription.has(
				subscriptionId.toLowerCase(),
			)
		) {
			await ctx.keys.set_webhook_signature(
				withoutBillcomSigningKey(current, subscriptionId),
			);
		}
	} catch {
		// The subscription is gone; a key left behind only matches nothing.
	}
}

const readStored = (getter?: () => Promise<string | null | undefined>) =>
	tryGetStoredKey(async () => getter?.());

/**
 * The credential a call takes once its input is known (auth.ts): the key
 * builder sees only the operation, and a webhooks API call's credential
 * depends on its events.
 */
async function credentialFor(
	ctx: BillcomContext,
	auth: 'events' | 'session',
	product?: BillcomEventsProduct,
): Promise<string> {
	const tenant = ctx.tenantId ?? 'default';
	return JSON.stringify(
		await resolveBillcomCredential(
			tenant,
			// Options configure the default tenant only (rule 13).
			tenant === 'default' ? ctx.options : undefined,
			ctx.keys,
			{ auth, product },
			readStored,
		),
	);
}

/**
 * attachments.download / documents.download (download.ts): the record is read
 * with the call's OAuth token, then its downloadLink is fetched with the same
 * token, or with the sign-in session when BILL refuses the token and a sign-in
 * is stored (BILL's guide opens these links with `sessionId`).
 */
async function downloadFile(
	ctx: BillcomContext,
	id: BillcomDownloadId,
	input: Record<string, unknown>,
): Promise<FileOutput> {
	const route = BILLCOM_DOWNLOADS[id];
	const record = await makeBillcomRequest(ctx, {
		method: 'GET',
		path: route.path,
		pathParameters: { [route.param]: String(input[route.param]) },
	});
	const link = billcomDownloadLink(id, record);
	return fetchBillcomLink(
		id,
		link,
		billcomCredentialOf(ctx.key),
		async () => {
			try {
				return billcomCredentialOf(await credentialFor(ctx, 'session'));
			} catch (error) {
				if (error instanceof AuthMissingError) return undefined;
				throw error;
			}
		},
		// `unknown` because the record's fields are read one by one.
		record as Record<string, unknown>,
	);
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
		throw new Error(`BILL ${id} answered with a body that is not JSON`);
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
 * Y90: a write BILL answered with a 2xx has landed. When its answer is not
 * the documented shape (no body, a body where none is documented, an HTML
 * page, other fields), it comes back as it came, masked, with a note: never as
 * an error, which would invite the agent to send the write again. Core hands
 * back a success without its exact code, so the status is `2xx`.
 */
function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever BILL sent.
	answer: unknown,
): unknown {
	return {
		landed: true,
		status: '2xx',
		note: `BILL (or a proxy in front of it) answered ${id} with a 2xx, so the write most likely went through, but the answer was ${why}. Don't send it again: read the record to check it.`,
		answer: typeof answer === 'string' ? answer.slice(0, 2000) : answer,
	};
}

/** An error raised before the call went out: its input was refused, or no account is connected. */
function sentNothing(error: Error): boolean {
	return (
		error instanceof AuthMissingError ||
		error.message.startsWith('Invalid input for billcom ')
	);
}

/**
 * Y70: BILL requires a UUID4 `X-Idempotent-Key` on subscription and security key creation. One
 * is made when the caller sends none; it comes back in the answer and in every error from a call
 * that went out, so a retry after a timeout or an unreadable answer reuses it instead of creating
 * a second subscription or key.
 */
function withIdempotencyKey<Id extends BillcomOperationId>(
	id: Id,
	run: BillcomOperationEndpoint<Id>,
): BillcomOperationEndpoint<Id> {
	const keyed = billcomInputFields(id).some(
		(field) => field.name === 'idempotencyKey' && field.in === 'header',
	);
	if (!keyed) return run;
	return async (ctx, input) => {
		// `unknown` because the fields differ per operation; run() validates them.
		const given = (input as Record<string, unknown> | undefined)
			?.idempotencyKey;
		const key =
			typeof given === 'string' && given !== '' ? given : randomUUID();
		try {
			const output = await run(ctx, {
				...input,
				idempotencyKey: key,
			});
			return Object.assign({}, output, { idempotencyKey: key });
		} catch (error) {
			// Only once the call went out: a refused input or a missing
			// connection sent nothing, so there is nothing to retry.
			if (error instanceof Error && !sentNothing(error)) {
				error.message = `${error.message} (idempotencyKey ${key}: if BILL got the call, retry with this idempotencyKey so it is not done twice)`;
			}
			throw error;
		}
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createBillcomOperation<Id extends BillcomOperationId>(
	id: Id,
): BillcomOperationEndpoint<Id> {
	const run: BillcomOperationEndpoint<Id> = async (ctx, input) => {
		const operation = billcomOperationFor(id);
		const parsedInput = getBillcomInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for billcom ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		if (isBillcomDownload(id)) {
			const file = getBillcomOutputSchema(id).safeParse(
				await downloadFile(
					ctx,
					id,
					// `unknown` because the fields differ per operation; each was just validated.
					parsedInput.data as Record<string, unknown>,
				),
			);
			if (!file.success) {
				throw new Error(
					`BILL ${id} file did not match its schema: ${describeIssues(id, file.error.issues, 'output', 3)}`,
				);
			}
			await logEventFromContext(
				ctx,
				'billcom.operation',
				{ operationId: id },
				'completed',
			);
			return file.data as BillcomOperationOutputs[Id];
		}

		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = billcomInputFields(id);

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
					pathParameters[field.name] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.name] = String(value);
					break;
				case 'query':
					query[field.name] = queryValue(value);
					break;
			}
		}

		// BILL requires a UUID4 X-Idempotent-Key on subscription and security
		// key creation; one is made when the caller sends none.
		const idempotency = fields.find((field) => field.name === 'idempotencyKey');
		if (idempotency?.in === 'header') {
			const name = idempotency.header ?? idempotency.name;
			headers[name] ??= randomUUID();
		}

		// Y65: a webhooks API call's credential depends on its events (AP/AR or
		// Spend & Expense); `product` picks it and never reaches BILL.
		let callCtx = ctx;
		if (billcomRouteAuth(operation.method, operation.path) === 'events') {
			// Core leaves undefined query values out of the URL.
			query.product = undefined;
			callCtx = {
				...ctx,
				key: await credentialFor(
					ctx,
					'events',
					billcomEventsProduct(
						// `unknown` because the fields differ per operation; each was just validated.
						parsedInput.data as Record<string, unknown>,
					),
				),
			};
		}

		const request: BillcomRequest = {
			plain: plainSentValues(operation.input, parsedInput.data),
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
			if (operation.bodyMediaType) request.mediaType = operation.bodyMediaType;
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody);
			request.body = resolved.file;
			request.mediaType = operation.bodyMediaType;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// Y90: a write answered with a 2xx has landed (landedWrite).
		const write = operation.method !== 'GET';
		let unexpected: string | undefined;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const raw = await makeBillcomRequest(callCtx, request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!write) throw error;
				unexpected = 'a body that is not JSON';
				answer = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes)
					: raw;
			}
			if (answer === EMPTY) {
				response = { success: true };
			} else if (write) {
				unexpected ??= 'a body, where the route is documented without one';
				response = answer;
			} else {
				throw new Error(
					`BILL ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			const result = await makeBillcomRequest(callCtx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a BILL answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				if (!write) {
					throw new Error(`BILL ${id} answered with an HTML page, not JSON`);
				}
				unexpected = 'an HTML page, not JSON';
			} else if (result === undefined) {
				if (!write) {
					throw new Error(`BILL ${id} answered without a valid JSON body`);
				}
				unexpected = 'no JSON body';
			}
			response = result === undefined ? null : result;
		}

		// Bank, routing and tax numbers are masked (mask.ts); a security key is
		// stored, never returned.
		// `unknown` because only the subscription routes take this field.
		const subscriptionId = (parsedInput.data as Record<string, unknown>)
			.subscriptionId;
		// The new key is stored and taken out first; the mask then drops a
		// `securityKey` left at any depth (CodeRabbit operations.ts:553).
		response = maskBillcomAnswer(
			id,
			await takeSecurityKey(ctx, id, subscriptionId, response),
		);
		if (id === 'webhookSubscriptions.delete') {
			await forgetSecurityKey(ctx, subscriptionId);
		}

		// Y50: links lose user info and signing parameters (links.ts).
		if (!BILLCOM_KEEP_LINKS.has(id))
			response = withoutAnyLinkCredentials(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getBillcomOutputSchema(id).safeParse(response);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'billcom.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// The write landed: its answer comes back as it came (Y90).
			return landedWrite(
				id,
				unexpected ??
					(parsedOutput.success
						? 'not the documented shape'
						: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
				response,
			) as BillcomOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`BILL ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold vendor, customer, bill, invoice and payment data: log only which operation ran.
		await logEventFromContext(
			ctx,
			'billcom.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as BillcomOperationOutputs[Id];
	};
	return withIdempotencyKey(id, run);
}
