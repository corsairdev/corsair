import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { AdafruitIORequest } from '../client';
import { makeAdafruitIORequest, scrubContacts } from '../client';
import type { AdafruitIOContext } from '../index';
import {
	adafruitioInputFields,
	adafruitioOperationFor,
	getAdafruitIODocumentedOutputSchema,
	getAdafruitIOInputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AdafruitIOOperationId,
	AdafruitIOOperationInputs,
	AdafruitIOOperationOutputs,
} from './operation-types';

export type AdafruitIOOperationEndpoint<Id extends AdafruitIOOperationId> =
	CorsairEndpoint<
		AdafruitIOContext,
		AdafruitIOOperationInputs[Id],
		AdafruitIOOperationOutputs[Id]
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
										adafruitioInputFields(id)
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
export function createAdafruitIOOperation<Id extends AdafruitIOOperationId>(
	id: Id,
): AdafruitIOOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = adafruitioOperationFor(id);
		const parsedInput = getAdafruitIOInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for adafruitio ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = adafruitioInputFields(id);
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

		const request: AdafruitIORequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			form: id === 'groups.addFeed' || id === 'groups.removeFeed',
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			const coordinates = Array.isArray(body.data) ? body.data : [body];
			for (const datum of coordinates) {
				if (typeof datum !== 'object' || datum === null) continue;
				for (const [name, max] of [
					['lat', 90],
					['lon', 180],
				] as const) {
					const value: unknown = Reflect.get(datum, name);
					if (
						typeof value === 'string' &&
						(Math.abs(Number(value)) > max || !Number.isFinite(Number(value)))
					) {
						throw new Error(
							`Adafruit IO ${name} is outside its documented range`,
						);
					}
				}
			}
			request.body = operation.bodyField ? rawBody : body;
		}

		const result = await makeAdafruitIORequest(ctx, request);
		const masked = result.data;
		const response =
			id === 'data.list' || id === 'groups.listFeedData'
				? Array.isArray(masked)
					? {
							records: masked,
							nextEndTime: result.nextEndTime,
							nextBefore: result.nextBefore,
						}
					: masked === undefined
						? undefined
						: null
				: masked;
		const parsedOutput =
			getAdafruitIODocumentedOutputSchema(id).safeParse(response);
		const acknowledge =
			response === undefined ||
			(!parsedOutput.success && operation.method !== 'GET');
		if (
			operation.response !== 'empty' &&
			!parsedOutput.success &&
			!acknowledge
		) {
			throw new Error(
				`AdafruitIO ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		const output =
			operation.response === 'empty'
				? { success: true }
				: acknowledge
					? {
							ok: true,
							status: result.status,
							...(masked === undefined
								? {}
								: { response: scrubContacts(masked) }),
						}
					: parsedOutput.data;

		// Inputs and results hold feed readings and dashboard metadata: log only which operation ran.
		await logEventFromContext(
			ctx,
			'adafruitio.operation',
			{ operationId: id },
			'completed',
		);
		return output as AdafruitIOOperationOutputs[Id];
	};
}
