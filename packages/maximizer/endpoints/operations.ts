import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { MaximizerRequest } from '../client';
import { baseUrlOf, makeMaximizerRequest, withoutRequestData } from '../client';
import type { MaximizerContext } from '../index';
import { assertPublicMaximizerInput, maskMaximizerOutput } from '../privacy';
import { readWebhookSettings, SIGNING_HEADER } from '../webhooks';
import {
	getMaximizerInputSchema,
	getMaximizerOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	maximizerInputFields,
	maximizerOperationFor,
} from './openapi-schema';
import type {
	MaximizerOperationId,
	MaximizerOperationInputs,
	MaximizerOperationOutputs,
} from './operation-types';

export type MaximizerOperationEndpoint<Id extends MaximizerOperationId> =
	CorsairEndpoint<
		MaximizerContext,
		MaximizerOperationInputs[Id],
		MaximizerOperationOutputs[Id]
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
										maximizerInputFields(id)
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

function decodeEmptyResult(result: unknown, allowText: boolean): unknown {
	if (
		!result ||
		typeof result !== 'object' ||
		!('bytes' in result) ||
		!(result.bytes instanceof Uint8Array)
	)
		return result ?? { success: true };
	const text = new TextDecoder().decode(result.bytes);
	if (!text.trim()) return { success: true };
	try {
		return JSON.parse(text);
	} catch {
		if (allowText) return text;
		throw new Error('Maximizer returned a non-JSON verification response');
	}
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
export function createMaximizerOperation<Id extends MaximizerOperationId>(
	id: Id,
): MaximizerOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = maximizerOperationFor(id);
		const parsedInput = getMaximizerInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for maximizer ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = maximizerInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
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

		const request: MaximizerRequest = {
			method: operation.method,
			path: operation.path,
			singleAttempt: operation.singleAttempt,
			requireJsonResponse:
				operation.response === 'json' && !operation.singleAttempt,
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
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
			assertPublicMaximizerInput(body);
			request.body = body;
			if (id.startsWith('objects.')) {
				const { entity, query, data, key, ...options } = body;
				// The registered input schema limits entity to the published object types.
				if (typeof entity !== 'string')
					throw new Error('Missing Maximizer object type');
				const selection =
					id === 'objects.read'
						? query
						: { Data: id === 'objects.delete' ? { Key: key } : data };
				request.body = { [entity]: selection, ...options };
			} else if (id === 'workflows.start') {
				request.body = { Workflow: { Data: body } };
			} else if (
				id === 'webhookTargets.create' ||
				id === 'webhookTargets.update'
			) {
				const settings = await readWebhookSettings(ctx, ctx.options);
				if (!settings.secret || !settings.workspace)
					throw new Error(
						'Configure the Maximizer workspace ID and webhook secret first',
					);
				request.protectedCredential = settings.secret;
				request.body = {
					...body,
					Endpoint: {
						...(body.Endpoint as Record<string, unknown>),
						Headers: [{ Key: SIGNING_HEADER, Value: settings.secret }],
					},
				};
			}
		}
		const isWrite = !!operation.singleAttempt;
		let result = await makeMaximizerRequest(ctx, request);
		if (operation.response === 'empty') {
			result = decodeEmptyResult(result, isWrite);
			if (!isWrite) result = { success: true };
		}
		if (
			operation.path.startsWith('/octopus/') &&
			result &&
			typeof result === 'object' &&
			'Code' in result &&
			typeof result.Code === 'number' &&
			result.Code < 0
		) {
			const error = new ApiError(
				{
					method: operation.method,
					url: operation.path,
					body: request.body,
				},
				{
					url: operation.path,
					ok: false,
					status: 422,
					statusText: 'Octopus rejected the request',
					body: result,
				},
				'Octopus rejected the request',
			);
			throw withoutRequestData(error, ctx.key, baseUrlOf(ctx));
		}
		const masked = maskMaximizerOutput(result);
		const output = getMaximizerOutputSchema(id).safeParse(masked);
		if (!output.success && !isWrite) {
			throw new Error(
				`Maximizer ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		return (
			output.success ? output.data : (masked ?? { success: true })
		) as MaximizerOperationOutputs[Id];
	};
}
