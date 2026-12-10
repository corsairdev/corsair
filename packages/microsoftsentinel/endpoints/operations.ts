import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { MicrosoftSentinelRequest } from '../client';
import {
	makeMicrosoftSentinelRequest,
	redactMicrosoftSentinelOutput,
} from '../client';
import type { MicrosoftSentinelContext } from '../index';
import type { MicrosoftSentinelOperationDefinition } from './manifest';
import { microsoftsentinelDefinitions } from './manifest';
import {
	getMicrosoftSentinelInputSchema,
	getMicrosoftSentinelOutputSchema,
	maskedIssuePath,
	microsoftsentinelInputFields,
	microsoftsentinelOperationFor,
	withoutReadOnly,
} from './openapi-schema';
import type {
	MicrosoftSentinelOperationId,
	MicrosoftSentinelOperationInputs,
	MicrosoftSentinelOperationOutputs,
} from './operation-types';

export type MicrosoftSentinelOperationEndpoint<
	Id extends MicrosoftSentinelOperationId,
> = CorsairEndpoint<
	MicrosoftSentinelContext,
	MicrosoftSentinelOperationInputs[Id],
	MicrosoftSentinelOperationOutputs[Id]
>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	/** zod 4 puts the reason a map key was refused here (`invalid_key`). */
	issues?: readonly { message?: string }[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent (zod 4 never quotes the received value). Map keys (metadata keys) are masked, and so is every unknown key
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
										microsoftsentinelInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.code === 'invalid_key' && issue.issues?.[0]?.message
						? `key ${issue.issues[0].message}`
						: issue.message ||
							(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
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

const documentedValueCache = new Map<string, ReadonlySet<string>>();

/**
 * The values an operation's input only takes from a documented list (its
 * enums and constants: `Admin`, `Lakehouse`, `Succeeded`). They are not user
 * data, so an error that quotes one back keeps it (Sentinel's reason names
 * the value it refused); everything else the call sent is scrubbed.
 */
export function microsoftsentinelDocumentedValues(
	id: string,
): ReadonlySet<string> {
	const cached = documentedValueCache.get(id);
	if (cached) return cached;
	const found = new Set<string>();
	const seen = new Set<string>();
	// `unknown` because the manifest's JSON Schema nodes are free-form.
	const visit = (node: unknown, depth: number) => {
		if (depth > 64 || !node || typeof node !== 'object') return;
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		const record = node as Record<string, unknown>;
		if (typeof record.$ref === 'string') {
			if (seen.has(record.$ref)) return;
			seen.add(record.$ref);
			visit(microsoftsentinelDefinitions[record.$ref], depth + 1);
		}
		if (Array.isArray(record.enum)) {
			for (const value of record.enum) {
				if (typeof value === 'string') found.add(value);
			}
		}
		if (typeof record.const === 'string') found.add(record.const);
		for (const [key, value] of Object.entries(record)) {
			if (key !== 'enum' && key !== 'example' && key !== 'default') {
				visit(value, depth + 1);
			}
		}
	};
	visit(microsoftsentinelOperationFor(id).input, 0);
	documentedValueCache.set(id, found);
	return found;
}

/** True when a binary answer came back with no body (a 202 or 204). */
// `unknown` because the value came from core's binary transport.
function isEmptyAnswer(value: unknown): boolean {
	if (value === undefined || value === null || value === '') return true;
	if (!isBinaryResponse(value)) return false;
	return new TextDecoder().decode(value.bytes).trim().length === 0;
}

/** JSON text read as bytes; a body that isn't JSON is an error, never a made-up success. */
function jsonOf(id: string, bytes: Uint8Array): unknown {
	try {
		return JSON.parse(new TextDecoder().decode(bytes));
	} catch {
		throw new Error(`Sentinel ${id} answered with a body that is not JSON`);
	}
}

/** `subscription_id` -> `subscriptionId`: the plugin option for an account field. */
function optionName(field: string): string {
	return field.replace(/_([a-z])/g, (_, letter: string) =>
		letter.toUpperCase(),
	);
}

/**
 * The account's own value for a field the caller left out (a subscription, a
 * resource group): the plugin option for the default tenant, else the
 * account's stored value. Every other tenant uses its own stored value.
 */
async function accountValue(
	// `unknown` because the context carries each plugin's own options and keys.
	ctx: { tenantId?: string; options?: unknown; keys?: unknown },
	field: string,
): Promise<string | undefined> {
	if ((ctx.tenantId ?? 'default') === 'default') {
		const option = (ctx.options as Record<string, unknown> | undefined)?.[
			optionName(field)
		];
		if (typeof option === 'string' && option.length > 0) return option;
	}
	const getter = (ctx.keys as Record<string, unknown> | undefined)?.[
		`get_${field}`
	];
	if (typeof getter !== 'function') return undefined;
	try {
		const value: unknown = await (getter as () => Promise<unknown>)();
		return typeof value === 'string' && value.length > 0 ? value : undefined;
	} catch {
		// An account with no stored values yet (no DEK).
		return undefined;
	}
}

/** What a hand-written step (endpoints/hand.ts) can see of a call it runs. */
export type MicrosoftSentinelRunHooks = {
	/** The JSON answer before redaction: a step that needs a signed link reads it here. */
	onJson?: (value: unknown) => void;
};

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string, a header or the body as
 * the spec says.
 */
export function createMicrosoftSentinelOperation<
	Id extends MicrosoftSentinelOperationId,
>(id: Id): MicrosoftSentinelOperationEndpoint<Id> {
	if (microsoftsentinelOperationFor(id).hand) {
		// Its own endpoint does more than this call (an upload, a download).
		throw new Error(
			`microsoftsentinel ${id} runs a hand-written step: use the plugin's endpoint for it`,
		);
	}
	return (ctx, input) => runMicrosoftSentinelOperation(id, ctx, input);
}

/**
 * The input checked against the operation's schema, or the error a call with
 * it raises. Paths and messages only: zod's messages name what was expected,
 * not the value sent.
 */
// `unknown` is necessary because the fields differ per operation; each is validated here.
export function parseMicrosoftSentinelInput(
	id: MicrosoftSentinelOperationId,
	input: unknown,
): Record<string, unknown> {
	const parsedInput = getMicrosoftSentinelInputSchema(id).safeParse(
		input ?? {},
	);
	if (!parsedInput.success) {
		throw new Error(
			`Invalid input for microsoftsentinel ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
		);
	}
	return { ...parsedInput.data };
}

/** Runs one manifest operation: checks the input, sends it, parses the answer. */
export async function runMicrosoftSentinelOperation<
	Id extends MicrosoftSentinelOperationId,
>(
	id: Id,
	ctx: Parameters<MicrosoftSentinelOperationEndpoint<Id>>[0],
	input: Parameters<MicrosoftSentinelOperationEndpoint<Id>>[1],
	hooks: MicrosoftSentinelRunHooks = {},
): Promise<MicrosoftSentinelOperationOutputs[Id]> {
	const operation = microsoftsentinelOperationFor(id);
	// Send what was validated, not the caller's object.
	const valid = parseMicrosoftSentinelInput(id, input);
	const pathParameters: Record<string, string> = {};
	// `unknown` because query values are validated scalars or lists.
	const query: Record<string, unknown> = { ...(operation.fixedQuery ?? {}) };
	// `unknown` because each body field keeps its validated type.
	let body: unknown;
	let nextLink: string | undefined;
	// `unknown` because each body field keeps its validated type.
	const jsonBody: Record<string, unknown> = {};
	for (const field of microsoftsentinelInputFields(id)) {
		let value = valid[field.name];
		if ((value === undefined || value === null) && field.account) {
			value = await accountValue(ctx, field.account);
			if (value === undefined) {
				throw new Error(
					`Invalid input for microsoftsentinel ${id}: ${field.name}: pass it, or store ${field.account} on the account`,
				);
			}
		}
		if (value === undefined || value === null) continue;
		// `unknown` because the manifest's JSON Schema nodes are free-form.
		const property: unknown = (
			operation.input.properties as Record<string, unknown> | undefined
		)?.[field.name];
		// A server-set field carried back from a read is not sent.
		if (isRecordValue(property) && property.readOnly === true) continue;
		if (field.in === 'body' || field.in === 'wholeBody') {
			value = withoutReadOnly(value, property);
		}
		const wire = field.wire ?? field.name;
		switch (field.in) {
			case 'path':
				pathParameters[wire] = String(value);
				break;
			case 'query':
				query[wire] = value;
				break;
			case 'wholeBody':
				body = value;
				break;
			case 'local':
				// Used by the op's hand-written step (endpoints/hand.ts), not sent.
				break;
			case 'nextLink':
				// The client checks it is this route on Sentinel's own host before sending.
				nextLink = String(value);
				break;
			default:
				jsonBody[wire] = value;
		}
	}
	if (operation.request === 'json' && body === undefined) body = jsonBody;

	const request: MicrosoftSentinelRequest = {
		method: operation.method,
		path: operation.path,
		pathParameters,
		query,
		...(body === undefined ? {} : { body }),
		...(nextLink ? { nextLink } : {}),
		documented: microsoftsentinelDocumentedValues(id),
		// Every answer is read as bytes: a 202 or 204 has no body, a download
		// has no JSON, and the `accepted` header is read alongside.
		responseType: 'binary',
		...(operation.accepted ? { acceptedHeader: 'location' } : {}),
	};

	const answer = await makeMicrosoftSentinelRequest(ctx, request);

	// `unknown` because the response is untrusted until the output schema parses it.
	let response: unknown;
	if (operation.accepted && answer.accepted) {
		response = { status: 'Running', location: answer.accepted };
	} else {
		const binary = answer.body;
		const type = (binary?.contentType ?? '').toLowerCase();
		if (operation.response === 'empty') {
			if (!isEmptyAnswer(binary)) {
				throw new Error(
					`Sentinel ${id} answered with a body; the route is documented without one`,
				);
			}
			response = { success: true };
		} else {
			if (!binary || isEmptyAnswer(binary)) {
				throw new Error(`Sentinel ${id} answered without a JSON body`);
			}
			if (type.includes('html')) {
				throw new Error(`Sentinel ${id} answered with an HTML page, not JSON`);
			}
			// Credentials and signed links never reach the caller (Y27, Y20).
			const json = jsonOf(id, binary.bytes);
			hooks.onJson?.(json);
			response = redactMicrosoftSentinelOutput(json);
		}
	}

	// The output schema is built from the documented response; a body that
	// doesn't match it is an error, never replaced with a default.
	const parsedOutput = getMicrosoftSentinelOutputSchema(id).safeParse(response);
	if (!parsedOutput.success) {
		throw new Error(
			`Sentinel ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
		);
	}

	// Inputs and results can hold the account's data: log only which operation ran.
	await logEventFromContext(
		ctx,
		'microsoftsentinel.operation',
		{ operationId: id },
		'completed',
	);
	return parsedOutput.data as MicrosoftSentinelOperationOutputs[Id];
}

// `unknown` because the manifest's JSON Schema nodes are free-form.
function isRecordValue(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
