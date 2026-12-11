import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { MotherDuckRequest } from '../client';
import { makeMotherDuckRequest, scrubContacts } from '../client';
import type { MotherDuckContext } from '../index';
import { filterMotherDuckOutput } from '../privacy';
import {
	getMotherDuckDocumentedOutputSchema,
	getMotherDuckInputSchema,
	MASKED_KEY,
	maskedIssuePath,
	motherduckInputFields,
	motherduckOperationFor,
} from './openapi-schema';
import type {
	MotherDuckOperationId,
	MotherDuckOperationInputs,
	MotherDuckOperationOutputs,
} from './operation-types';

export type MotherDuckOperationEndpoint<Id extends MotherDuckOperationId> =
	CorsairEndpoint<
		MotherDuckContext,
		MotherDuckOperationInputs[Id],
		MotherDuckOperationOutputs[Id]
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
										motherduckInputFields(id)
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
function validateContext(value: unknown): void {
	if (typeof value !== 'object' || value === null) return;
	const entries = Object.entries(value);
	if (entries.length > 64)
		throw new Error('MotherDuck context allows up to 64 keys');
	let bytes = 0;
	const normalizedKeys = new Set<string>();
	for (const [key, value] of entries) {
		if (!/^[A-Za-z0-9_.]+$/.test(key) || typeof value !== 'string') {
			throw new Error(
				'MotherDuck context keys use letters, digits, underscores or dots, and values must be strings',
			);
		}
		const normalized = key.toLowerCase();
		if (normalizedKeys.has(normalized))
			throw new Error(
				'MotherDuck context keys must be unique after lowercasing',
			);
		normalizedKeys.add(normalized);
		bytes += Buffer.byteLength(key) + Buffer.byteLength(value);
		if (
			normalized === 'name' &&
			!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/.test(value)
		) {
			throw new Error(
				'MotherDuck context name must be 1 to 64 characters and start with a letter or digit',
			);
		}
	}
	if (bytes > 4096) throw new Error('MotherDuck context exceeds 4096 bytes');
}

function containsIssuedCredential(id: string, value: unknown): boolean {
	const field =
		id === 'dives.createEmbedSession'
			? 'session'
			: id === 'tokens.create' || id === 'tokens.createShortLived'
				? 'token'
				: undefined;
	if (!field) return true;
	if (!value || typeof value !== 'object') return false;
	const credential: unknown = Reflect.get(value, field);
	return typeof credential === 'string' && credential.trim().length > 0;
}

export function createMotherDuckOperation<Id extends MotherDuckOperationId>(
	id: Id,
): MotherDuckOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = motherduckOperationFor(id);
		const parsedInput = getMotherDuckInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for motherduck ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = motherduckInputFields(id);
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

		const request: MotherDuckRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (body.context !== undefined) validateContext(body.context);
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const result = await makeMotherDuckRequest(ctx, request);
		const response = filterMotherDuckOutput(result.data, id);
		const missingCredential =
			response !== undefined && !containsIssuedCredential(id, response);
		const parsedOutput =
			getMotherDuckDocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			((missingCredential || !parsedOutput.success) &&
				operation.method !== 'GET');
		if (!parsedOutput.success && !acknowledge) {
			throw new Error(
				`MotherDuck ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		const output = acknowledge
			? {
					ok: true,
					status: result.status,
					...(response === undefined
						? {}
						: {
								response: scrubContacts(
									filterMotherDuckOutput(response, 'users.list'),
								),
							}),
				}
			: parsedOutput.data;

		// Inputs and results hold organization user, Duckling and token metadata: log only which operation ran.
		await logEventFromContext(
			ctx,
			'motherduck.operation',
			{ operationId: id },
			'completed',
		);
		return output as MotherDuckOperationOutputs[Id];
	};
}
