import type { CorsairEndpoint } from 'corsair/core';
import type { WealthboxRequest } from '../client';
import { makeWealthboxRequest } from '../client';
import type { WealthboxContext } from '../index';
import { maskWealthboxOutput } from '../privacy';
import {
	getWealthboxInputSchema,
	getWealthboxOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	wealthboxInputFields,
	wealthboxOperationFor,
} from './openapi-schema';
import type {
	WealthboxOperationId,
	WealthboxOperationInputs,
	WealthboxOperationOutputs,
} from './operation-types';

export type WealthboxOperationEndpoint<Id extends WealthboxOperationId> =
	CorsairEndpoint<
		WealthboxContext,
		WealthboxOperationInputs[Id],
		WealthboxOperationOutputs[Id]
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
										wealthboxInputFields(id)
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

export function createWealthboxOperation<Id extends WealthboxOperationId>(
	id: Id,
): WealthboxOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = wealthboxOperationFor(id);
		const parsedInput = getWealthboxInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for wealthbox ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = wealthboxInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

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
					query[Array.isArray(value) ? field.wire + '[]' : field.wire] = value;
					break;
				default:
					throw new Error('Unsupported Wealthbox input location');
			}
		}

		const request: WealthboxRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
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
			request.body = body;
		}

		const result = maskWealthboxOutput(
			await makeWealthboxRequest(ctx, request),
		);
		if (result === undefined)
			return { ok: true } as unknown as WealthboxOperationOutputs[Id];
		const parsedOutput = getWealthboxOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET')
				return {
					ok: true,
					raw: result,
				} as unknown as WealthboxOperationOutputs[Id];
			throw new Error(
				'Wealthbox ' +
					id +
					' response did not match the schema: ' +
					describeIssues(id, parsedOutput.error.issues, 'output', 3),
			);
		}

		return parsedOutput.data as WealthboxOperationOutputs[Id];
	};
}
