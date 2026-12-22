import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { WufooRequest } from '../client';
import { makeWufooRequest, tryGetStoredKey } from '../client';
import type { WufooContext } from '../index';
import { secretsOf } from '../webhooks';
import {
	customerMapKeys,
	getWufooInputSchema,
	getWufooOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	wufooInputFields,
	wufooOperationFor,
} from './openapi-schema';
import type {
	WufooOperationId,
	WufooOperationInputs,
	WufooOperationOutputs,
} from './operation-types';

export type WufooOperationEndpoint<Id extends WufooOperationId> =
	CorsairEndpoint<
		WufooContext,
		WufooOperationInputs[Id],
		WufooOperationOutputs[Id]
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
										wufooInputFields(id)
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
 * `filters` as Wufoo's Entry Manager query: `Filter1=Field2 Is_greater_than 1`,
 * `Filter2=...`, numbered from 1, with `match` beside them.
 */
export function filterQuery(
	// `unknown` because the filters were validated against the input schema.
	filters: unknown,
): Record<string, string> {
	if (!Array.isArray(filters)) return {};
	const query: Record<string, string> = {};
	filters.forEach((filter, index) => {
		// Validated as `{ field, operator, value? }` by the input schema.
		const { field, operator, value } = filter as {
			field: string;
			operator: string;
			value?: string | number;
		};
		if (operator === 'Is_not_NULL') {
			query[`Filter${index + 1}`] = `${field} ${operator}`;
			return;
		}
		// Every other operator compares with a value (0 is one); without it
		// Wufoo would get an incomplete filter such as `Field1 Is_equal_to`.
		if (value === undefined || value === null || value === '') {
			throw new Error(
				`Invalid input for wufoo: filters[${index}] needs a value for ${operator} (only Is_not_NULL takes none)`,
			);
		}
		query[`Filter${index + 1}`] = `${field} ${operator} ${value}`;
	});
	return query;
}

/** An API field id, the only key entries.submit sends (`Field1`, `Field105`). */
const FIELD_ID = /^Field[0-9]{1,6}$/;

/**
 * entries.submit's `fields` as the form body Wufoo reads: one pair per API
 * field id. A key that isn't an API field id, or no field at all, is refused
 * before anything is sent.
 */
export function entryForm(
	id: string,
	// `unknown` because the map was validated as string, number or boolean values.
	fields: unknown,
): URLSearchParams {
	const form = new URLSearchParams();
	if (typeof fields !== 'object' || fields === null || Array.isArray(fields)) {
		throw new Error(`Invalid input for wufoo ${id}: fields must be an object`);
	}
	for (const [key, value] of Object.entries(fields)) {
		if (!FIELD_ID.test(key)) {
			// The key is caller data: the message names the rule, not the key.
			throw new Error(
				`Invalid input for wufoo ${id}: fields keys must be API field ids such as Field1 (see forms.listFields)`,
			);
		}
		if (value === undefined || value === null) continue;
		form.append(key, String(value));
	}
	if ([...form.keys()].length === 0) {
		throw new Error(
			`Invalid input for wufoo ${id}: fields needs at least one value`,
		);
	}
	return form;
}

/**
 * A refused submission answers 200 with `Success: 0`, `ErrorText` and one
 * `{ ID, ErrorText }` per field; it is raised as an error that names each
 * field and its reason (never the value sent).
 */
// `unknown` because the response is untrusted until the output schema parses it.
export function refusedSubmission(response: unknown): string | undefined {
	if (typeof response !== 'object' || response === null) return undefined;
	// `unknown` because the answer's fields are narrowed one by one.
	const body = response as Record<string, unknown>;
	if (String(body.Success) !== '0') return undefined;
	// Tags are dropped until none is left, then any `<` or `>` left over (a tag
	// split by another one, such as `<scr<b>ipt>`), so no markup survives into
	// the message. After one pass no `<` has a `>` after it, so the loop stops
	// on its second pass.
	const plain = (text: unknown) => {
		if (typeof text !== 'string') return '';
		let out = text;
		let previous: string;
		do {
			previous = out;
			out = out.replace(/<[^>]*>/g, '');
		} while (out !== previous);
		return out.replace(/[<>]/g, '').trim();
	};
	const fieldErrors = Array.isArray(body.FieldErrors)
		? body.FieldErrors.map((entry) => {
				if (typeof entry !== 'object' || entry === null) return '';
				// `unknown` because each field error's parts are narrowed one by one.
				const { ID, ErrorText } = entry as Record<string, unknown>;
				const reason = plain(ErrorText);
				return typeof ID === 'string' && FIELD_ID.test(ID)
					? `${ID}: ${reason}`
					: reason;
			})
				.filter((text) => text.length > 0)
				.slice(0, 10)
		: [];
	const summary = plain(body.ErrorText) || 'the entry was refused';
	return fieldErrors.length > 0
		? `${summary} (${fieldErrors.join('; ')})`
		: summary;
}

/** `Success: 1` (or `"1"`): Wufoo saved the entry. */
export function savedSubmission(response: unknown): boolean {
	return (
		typeof response === 'object' &&
		response !== null &&
		String((response as { Success?: unknown }).Success) === '1'
	);
}

/**
 * users.list answers each user's API key (`ApiKey`) in the clear. The plugin
 * never returns it: it is removed from every user before the answer is parsed.
 */
// `unknown` because the response is untrusted until the output schema parses it.
export function withoutApiKeys(response: unknown): unknown {
	if (typeof response !== 'object' || response === null) return response;
	// `unknown` because the answer's fields are narrowed one by one.
	const body = response as Record<string, unknown>;
	if (!Array.isArray(body.Users)) return response;
	return {
		...body,
		Users: body.Users.map((user) => {
			if (typeof user !== 'object' || user === null) return user;
			const { ApiKey: _key, ...rest } = user as Record<string, unknown>;
			return rest;
		}),
	};
}

/**
 * webhooks.add's `handshakeKey`: the first handshake key the tenant stored, so
 * the secret never passes through the agent and every webhook the plugin adds
 * carries a key its deliveries can be checked against. The default tenant's
 * `webhookSecret` option comes first, as in the key builder; every other
 * tenant uses its account's `webhook_signature`. With none stored the call is
 * refused before anything is sent: a webhook without a key would deliver
 * entries the plugin refuses.
 */
export async function storedHandshakeKey(
	ctx: Pick<WufooContext, 'options' | 'tenantId'> & {
		keys?: {
			get_webhook_signature?: () => Promise<string | null | undefined>;
		};
	},
): Promise<string> {
	const option =
		!ctx.tenantId || ctx.tenantId === 'default'
			? ctx.options.webhookSecret
			: undefined;
	const stored =
		option !== undefined
			? typeof option === 'string'
				? option
				: option.join(',')
			: await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature
						? ctx.keys.get_webhook_signature()
						: Promise.resolve(undefined),
				);
	const [first] = secretsOf(stored);
	if (!first) {
		throw new Error(
			"wufoo webhooks.add needs a handshake key stored first: save one as the account's webhook secret (webhook_signature), or the webhookSecret option for the default tenant. The plugin sends it as the webhook's handshakeKey and refuses deliveries without it.",
		);
	}
	return first;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the manifest says,
 * and the rest is the form body (entries.submit's `fields`, webhooks.add's
 * `url` and `metadata`, plus the stored `handshakeKey`).
 */
export function createWufooOperation<Id extends WufooOperationId>(
	id: Id,
): WufooOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = wufooOperationFor(id);
		const parsedInput = getWufooInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for wufoo ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = wufooInputFields(id);

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars.
		const query: Record<string, unknown> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') {
				pathParameters[field.wire] = String(value);
			} else if (field.in === 'query' && field.wire === 'filters') {
				Object.assign(query, filterQuery(value));
			} else if (field.in === 'query') {
				query[field.wire] = value;
			}
		}

		const request: WufooRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		if (operation.request === 'form') {
			// entries.submit sends each field as its own pair; webhooks.add its
			// own parameters, as Wufoo names them, with the stored handshake key
			// after `url` (the docs' order).
			const form =
				id === 'entries.submit'
					? entryForm(id, valid.fields)
					: new URLSearchParams();
			if (id !== 'entries.submit') {
				const handshakeKey =
					id === 'webhooks.add' ? await storedHandshakeKey(ctx) : undefined;
				for (const [name, value] of Object.entries(valid)) {
					if (value !== undefined && value !== null) {
						form.append(name, String(value));
					}
					if (name === 'url' && handshakeKey) {
						form.append('handshakeKey', handshakeKey);
					}
				}
				if (handshakeKey) {
					if (!form.has('handshakeKey'))
						form.append('handshakeKey', handshakeKey);
					request.sensitive = [...(request.sensitive ?? []), handshakeKey];
				}
			}
			request.body = form.toString();
		}

		let response = await makeWufooRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Wufoo answer.
		if (
			typeof response === 'string' &&
			/^\s*<(!doctype|html)/i.test(response)
		) {
			throw new Error(`Wufoo ${id} answered with an HTML page, not JSON`);
		}
		if (response === undefined) {
			throw new Error(`Wufoo ${id} answered without a valid JSON body`);
		}
		if (id === 'entries.submit') {
			const refused = refusedSubmission(response);
			if (refused) throw new Error(`Wufoo ${id} refused the entry: ${refused}`);
			// A saved entry answers `Success: 1`. Anything else is unconfirmed:
			// not retried, since the entry may have been saved.
			if (!savedSubmission(response)) {
				throw new Error(
					`Wufoo ${id} answered without confirming the entry was saved (no Success: 1); check the form's entries before submitting again`,
				);
			}
		}
		response = withoutApiKeys(response);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getWufooOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Wufoo ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold form entries, names, emails and addresses: log only which operation ran.
		await logEventFromContext(
			ctx,
			'wufoo.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as WufooOperationOutputs[Id];
	};
}
