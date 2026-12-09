import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { MailerSendRequest } from '../client';
import { makeMailerSendRequest, makeMailerSendSendRequest } from '../client';
import type { MailerSendContext } from '../index';
import {
	customerMapKeys,
	getMailerSendInputSchema,
	getMailerSendOutputSchema,
	MASKED_KEY,
	mailersendInputFields,
	mailersendOperationFor,
	maskedIssuePath,
} from './openapi-schema';
import type {
	MailerSendOperationId,
	MailerSendOperationInputs,
	MailerSendOperationOutputs,
} from './operation-types';

/**
 * Answers that carry a credential MailerSend minted, and where: the signing
 * secret of a webhook (`data.secret`), an inbound route's webhook forwards
 * (`data.forwards[].secret`), an SMS inbound route or SMS webhook
 * (`data.secret`, undocumented for SMS webhooks), and an SMTP user's password
 * on a read (undocumented there; `smtpUsers.create`, which makes the user and
 * is destructive, returns it once). None of these is returned.
 */
const MINTED_CREDENTIALS: Partial<
	Record<MailerSendOperationId, { at: 'item' | 'forwards'; key: string }>
> = {
	'webhooks.create': { at: 'item', key: 'secret' },
	'webhooks.get': { at: 'item', key: 'secret' },
	'webhooks.list': { at: 'item', key: 'secret' },
	'webhooks.update': { at: 'item', key: 'secret' },
	'inboundRoutes.create': { at: 'forwards', key: 'secret' },
	'inboundRoutes.get': { at: 'forwards', key: 'secret' },
	'inboundRoutes.list': { at: 'forwards', key: 'secret' },
	'inboundRoutes.update': { at: 'forwards', key: 'secret' },
	'smsInboundRoutes.create': { at: 'item', key: 'secret' },
	'smsInboundRoutes.get': { at: 'item', key: 'secret' },
	'smsInboundRoutes.list': { at: 'item', key: 'secret' },
	'smsInboundRoutes.update': { at: 'item', key: 'secret' },
	'smsWebhooks.create': { at: 'item', key: 'secret' },
	'smsWebhooks.get': { at: 'item', key: 'secret' },
	'smsWebhooks.list': { at: 'item', key: 'secret' },
	'smsWebhooks.update': { at: 'item', key: 'secret' },
	'smtpUsers.get': { at: 'item', key: 'password' },
	'smtpUsers.list': { at: 'item', key: 'password' },
};

/**
 * Made or changed here, so the secret is stored on this tenant, where the
 * webhook check reads it (`signing_secret_stored` says whether it was).
 */
const STORES_SIGNING_SECRET: ReadonlySet<string> = new Set([
	'webhooks.create',
	'webhooks.update',
	'inboundRoutes.create',
	'inboundRoutes.update',
	'smsWebhooks.create',
	'smsWebhooks.update',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Removes the credentials MailerSend minted from an answer (in place) and
 * returns them.
 */
export function takeMintedCredentials(id: string, response: unknown): string[] {
	const where = MINTED_CREDENTIALS[id as MailerSendOperationId];
	if (!where || !isRecord(response)) return [];
	const found: string[] = [];
	const take = (holder: unknown) => {
		if (!isRecord(holder) || !(where.key in holder)) return;
		const value = holder[where.key];
		if (typeof value === 'string' && value.trim()) found.push(value.trim());
		delete holder[where.key];
	};
	const items = Array.isArray(response.data) ? response.data : [response.data];
	for (const item of items) {
		if (where.at === 'item') take(item);
		else if (isRecord(item) && Array.isArray(item.forwards)) {
			for (const forward of item.forwards) take(forward);
		}
	}
	return found;
}

/**
 * Adds signing secrets to the ones stored on this tenant (separated by
 * spaces, as the webhook check reads them). False when there was none to
 * store or the store failed.
 */
async function storeSigningSecrets(
	ctx: MailerSendContext,
	secrets: string[],
): Promise<boolean> {
	if (secrets.length === 0) return false;
	try {
		const stored = ((await ctx.keys.get_webhook_signature()) ?? '')
			.split(/\s+/)
			.filter(Boolean);
		const added = secrets.filter((secret) => !stored.includes(secret));
		if (added.length > 0) {
			await ctx.keys.set_webhook_signature([...stored, ...added].join(' '));
		}
		return true;
	} catch {
		return false;
	}
}

export type MailerSendOperationEndpoint<Id extends MailerSendOperationId> =
	CorsairEndpoint<
		MailerSendContext,
		MailerSendOperationInputs[Id],
		MailerSendOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										mailersendInputFields(id)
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
		throw new Error(`MailerSend ${id} answered with a body that is not JSON`);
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
export function createMailerSendOperation<Id extends MailerSendOperationId>(
	id: Id,
): MailerSendOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = mailersendOperationFor(id);
		const parsedInput = getMailerSendInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for mailersend ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = mailersendInputFields(id);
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
			if (
				field.in === 'path' &&
				typeof value !== 'string' &&
				typeof value !== 'number'
			) {
				throw new Error(
					`Invalid input for mailersend ${id}: ${field.name} must be a string or number`,
				);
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

		// Every placeholder in the route needs its value: an untyped path field can
		// be left out without the schema noticing.
		for (const [, placeholder] of operation.path.matchAll(/\{([^}]+)\}/g)) {
			if (placeholder && !(placeholder in pathParameters)) {
				throw new Error(
					`Invalid input for mailersend ${id}: ${placeholder} is required`,
				);
			}
		}

		const request: MailerSendRequest = {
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
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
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
			request.body = operation.bodyField ? rawBody : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (id === 'emails.send' || id === 'sms.send') {
			// 202 with the new message's id in a header; for email, a body only
			// when some recipients were suppressed (`warnings`).
			const sent = await makeMailerSendSendRequest(ctx, request);
			const idKey = id === 'sms.send' ? 'sms_message_id' : 'message_id';
			response = {
				...(typeof sent.body === 'object' &&
				sent.body !== null &&
				!Array.isArray(sent.body)
					? (sent.body as Record<string, unknown>)
					: {}),
				success: true,
				...(sent.messageId ? { [idKey]: sent.messageId } : {}),
				...(sent.sendPaused ? { send_paused: true } : {}),
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than MailerSend (a proxy page) and throw instead of
			// counting as a success.
			decodeMaybeEmpty(id, await makeMailerSendRequest(ctx, request));
			response = { success: true };
		} else {
			const result = await makeMailerSendRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a MailerSend answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`MailerSend ${id} answered with an HTML page, not JSON`,
				);
			}
			if (result === undefined) {
				throw new Error(`MailerSend ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// Signing secrets and passwords MailerSend minted never reach the caller;
		// a webhook or inbound route made or changed here keeps its secret on
		// this tenant instead.
		const minted = takeMintedCredentials(id, response);
		if (STORES_SIGNING_SECRET.has(id) && isRecord(response)) {
			response = {
				...response,
				signing_secret_stored: await storeSigningSecrets(ctx, minted),
			};
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getMailerSendOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`MailerSend ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold customer data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'mailersend.operation',
				{ operationId: id },
				'completed',
			);
		}
		return parsedOutput.data as MailerSendOperationOutputs[Id];
	};
}
