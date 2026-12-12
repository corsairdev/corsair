import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { SurecontactRequest } from '../client';
import { makeSurecontactRequest } from '../client';
import type { SurecontactContext } from '../index';
import { surecontactEndpointMeta } from './catalog';
import {
	getSurecontactInputSchema,
	getSurecontactOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	surecontactInputFields,
	surecontactOperationFor,
} from './openapi-schema';
import type {
	SurecontactOperationId,
	SurecontactOperationInputs,
	SurecontactOperationOutputs,
} from './operation-types';

export type SurecontactOperationEndpoint<Id extends SurecontactOperationId> =
	CorsairEndpoint<
		SurecontactContext,
		SurecontactOperationInputs[Id],
		SurecontactOperationOutputs[Id]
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
										surecontactInputFields(id)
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

export function createSurecontactOperation<Id extends SurecontactOperationId>(
	id: Id,
): SurecontactOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = surecontactOperationFor(id);
		const parsedInput = getSurecontactInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for surecontact ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const inputData = parsedInput.data;
		if (
			id === 'events.track' &&
			!(inputData.events || (inputData.email && inputData.event))
		) {
			throw new Error(
				'Supply a batch of events or the email and event fields for one event',
			);
		}
		if (
			(id === 'contacts.findOrCreate' || id === 'contacts.upsert') &&
			(typeof inputData.primary_fields !== 'object' ||
				!inputData.primary_fields ||
				!('email' in inputData.primary_fields) ||
				!inputData.primary_fields.email)
		) {
			throw new Error('primary_fields.email is required');
		}
		const request: SurecontactRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: {},
			headers: {},
			file: operation.response === 'file',
			body: operation.request === 'json' ? {} : undefined,
		};
		for (const field of surecontactInputFields(id)) {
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
		const result = await makeSurecontactRequest(ctx.key, id, request);
		const ack = {
			ok: true as const,
			status: result.status,
		};
		const acceptedWrite = surecontactEndpointMeta[id].riskLevel !== 'read';
		if (
			!acceptedWrite &&
			operation.response === 'json' &&
			result.output == null
		)
			throw new Error(`SureContact ${id} returned no documented JSON response`);
		const candidate = result.output ?? ack;
		const parsedOutput = getSurecontactOutputSchema(id).safeParse(candidate);
		if (!parsedOutput.success && !acceptedWrite) {
			throw new Error(
				`Surecontact ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold signal, contact and alert data: log only which operation ran.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'surecontact.operation',
				{ operationId: id },
				'completed',
			);
		}
		// A successful write can land before the server finishes serializing its body.
		const output: unknown = parsedOutput.success
			? parsedOutput.data
			: { ...ack, response: result.output };
		return output as SurecontactOperationOutputs[Id];
	};
}
