import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { SageAccountingRequest } from '../client';
import { makeSageAccountingRequest } from '../client';
import type { SageAccountingContext } from '../index';
import {
	collectSageAccountingInput,
	protectSageAccountingOutput,
} from '../privacy';
import {
	getSageAccountingInputSchema,
	getSageAccountingOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	sageaccountingInputFields,
	sageaccountingOperationFor,
} from './openapi-schema';
import type {
	SageAccountingOperationId,
	SageAccountingOperationInputs,
	SageAccountingOperationOutputs,
} from './operation-types';

export type SageAccountingOperationEndpoint<
	Id extends SageAccountingOperationId,
> = CorsairEndpoint<
	SageAccountingContext,
	SageAccountingOperationInputs[Id],
	SageAccountingOperationOutputs[Id]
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
										sageaccountingInputFields(id)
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
export function createSageAccountingOperation<
	Id extends SageAccountingOperationId,
>(id: Id): SageAccountingOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = sageaccountingOperationFor(id);
		const parsedInput = getSageAccountingInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for sageaccounting ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = sageaccountingInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		const sent = new Set<string>();
		const secrets = new Set<string>();
		for (const field of fields) {
			if (field.in === 'body') {
				if (!isEnumValue(operation.input, field.name))
					collectSageAccountingInput(
						field.wire,
						valid[field.name],
						sent,
						secrets,
					);
				continue;
			}
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			if (!isEnumValue(operation.input, field.name))
				collectSageAccountingInput(field.wire, value, sent, secrets);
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

		const request: SageAccountingRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
		};
		const body = Object.fromEntries(
			Object.entries(valid)
				.filter(([, value]) => value !== undefined)
				.map(([key, value]) => [wire(key), value]),
		);
		if (operation.request === 'json') request.body = body;
		for (const [name, field] of Object.entries(
			operation.input.properties ?? {},
		)) {
			const copy = (field as { 'x-corsair-body-copy'?: string })[
				'x-corsair-body-copy'
			];
			if (copy && parsedInput.data[name] !== undefined)
				body[copy] = parsedInput.data[name];
		}
		request.download = operation.response === 'file';
		const result = await makeSageAccountingRequest(ctx, request, sent, secrets);
		if (operation.response === 'file') {
			const data = result.body as { bytes: Uint8Array; contentType: string };
			return (await toFileOutput(data.bytes, data.contentType, {
				filename: 'sage-attachment',
			})) as SageAccountingOperationOutputs[Id];
		}
		if (
			(operation.response === 'empty' || operation.emptyOk) &&
			result.body === undefined
		) {
			return { success: true } as unknown as SageAccountingOperationOutputs[Id];
		}

		const safe = protectSageAccountingOutput(result.body, result.secrets);
		if (operation.method === 'GET' && typeof safe === 'string') {
			throw new Error(`Sage Accounting ${id} answered without a JSON record.`);
		}
		const output = getSageAccountingOutputSchema(id).safeParse(safe);
		if (safe === undefined || (!output.success && operation.method !== 'GET')) {
			return {
				ok: true,
				status: result.status,
				...(safe !== undefined && typeof safe !== 'string'
					? { response: safe }
					: {}),
			} as unknown as SageAccountingOperationOutputs[Id];
		}
		if (!output.success) {
			throw new Error(
				`SageAccounting ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'sageaccounting.operation',
				{ operationId: id },
				'completed',
			);
		return output.data as SageAccountingOperationOutputs[Id];
	};
}

function isEnumValue(schema: { properties?: unknown }, field: string): boolean {
	const fields = schema.properties as
		| Record<string, { enum?: unknown[] }>
		| undefined;
	return Array.isArray(fields?.[field]?.enum);
}
