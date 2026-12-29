import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BrilliantdirectoriesRequest } from '../client';
import { makeBrilliantdirectoriesRequest } from '../client';
import type { BrilliantdirectoriesContext } from '../index';
import { brilliantdirectoriesEndpointMeta } from './catalog';
import {
	brilliantdirectoriesInputFields,
	brilliantdirectoriesOperationFor,
	getBrilliantdirectoriesInputSchema,
	getBrilliantdirectoriesOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BrilliantdirectoriesOperationId,
	BrilliantdirectoriesOperationInputs,
	BrilliantdirectoriesOperationOutputs,
} from './operation-types';

export type BrilliantdirectoriesOperationEndpoint<
	Id extends BrilliantdirectoriesOperationId,
> = CorsairEndpoint<
	BrilliantdirectoriesContext,
	BrilliantdirectoriesOperationInputs[Id],
	BrilliantdirectoriesOperationOutputs[Id]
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
										brilliantdirectoriesInputFields(id)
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

export function createBrilliantdirectoriesOperation<
	Id extends BrilliantdirectoriesOperationId,
>(id: Id): BrilliantdirectoriesOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = brilliantdirectoriesOperationFor(id);
		const parsedInput = getBrilliantdirectoriesInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for brilliantdirectories ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const inputData = parsedInput.data;
		for (const field of [
			'property',
			'property[]',
			'order_column',
			'group_by',
			'__clear_fields',
		]) {
			const value = inputData[field];
			const terms = Array.isArray(value)
				? value
				: typeof value === 'string'
					? value.split(',')
					: [];
			if (
				terms.some(
					(term) =>
						typeof term !== 'string' ||
						!/^\w+$/.test(term.trim()) ||
						/password|api.?key|secret|token|session|credit.?card|cvv|tax.?id|ssn|routing.?number|bank.?account/i.test(
							term,
						),
				)
			) {
				throw new Error(`Invalid Brilliant Directories column in ${field}`);
			}
		}
		if (
			(id === 'users.listTransactions' || id === 'users.listSubscriptions') &&
			!(inputData.user_id || inputData.client_id)
		) {
			throw new Error('Supply user_id or client_id to identify the member');
		}
		const request: BrilliantdirectoriesRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: {},
			headers: {},
			body: operation.request === 'form' ? {} : undefined,
		};
		for (const field of brilliantdirectoriesInputFields(id)) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'header':
					request.headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					if (value !== null)
						request.query[field.wire] =
							field.join && Array.isArray(value)
								? value.join(field.join)
								: value;
					break;
				case 'body':
					if (request.body) request.body[field.wire] = value;
					break;
			}
		}
		if (id === 'users.sendTemplate' && request.body) {
			const { variables, ...formFields } = request.body;
			request.body = formFields;
			if (variables && typeof variables === 'object') {
				for (const [name, value] of Object.entries(variables)) {
					if (
						!/^\w+$/.test(name) ||
						Object.hasOwn(request.body, name) ||
						[
							'user_id',
							'email_template_id',
							'template_name',
							'__proto__',
							'prototype',
							'constructor',
						].includes(name)
					) {
						throw new Error(
							'Invalid Brilliant Directories template variable name',
						);
					}
					request.body[name] = value;
				}
			}
		}
		const result = await makeBrilliantdirectoriesRequest(ctx.key, id, request);
		const ack = {
			ok: true as const,
			status: result.status,
		};
		const acceptedWrite =
			brilliantdirectoriesEndpointMeta[id].riskLevel !== 'read';
		if (!acceptedWrite && result.output == null)
			throw new Error(
				`Brilliant Directories ${id} returned no documented JSON response`,
			);
		const candidate = result.output ?? ack;
		const parsedOutput =
			getBrilliantdirectoriesOutputSchema(id).safeParse(candidate);
		if (!parsedOutput.success && !acceptedWrite) {
			throw new Error(
				`Brilliantdirectories ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold signal, contact and alert data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'brilliantdirectories.operation',
				{ operationId: id },
				'completed',
			);
		}
		// A successful write can land before the server finishes serializing its body.
		const output: unknown = parsedOutput.success
			? parsedOutput.data
			: { ...ack, response: result.output };
		return output as BrilliantdirectoriesOperationOutputs[Id];
	};
}
