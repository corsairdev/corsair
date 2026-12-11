import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { TeamleaderRequest } from '../client';
import { makeTeamleaderRequest } from '../client';
import type { TeamleaderContext } from '../index';
import {
	customerMapKeys,
	getTeamleaderInputSchema,
	getTeamleaderOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	teamleaderInputFieldNames,
	teamleaderOperationFor,
} from './openapi-schema';
import type {
	TeamleaderOperationId,
	TeamleaderOperationInputs,
	TeamleaderOperationOutputs,
} from './operation-types';

export type TeamleaderOperationEndpoint<Id extends TeamleaderOperationId> =
	CorsairEndpoint<
		TeamleaderContext,
		TeamleaderOperationInputs[Id],
		TeamleaderOperationOutputs[Id]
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
										teamleaderInputFieldNames(id).join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

/**
 * One endpoint per manifest operation. The caller passes one flat object, the
 * method's JSON body; every call is a POST to `/<resource>.<action>`.
 */
export function createTeamleaderOperation<Id extends TeamleaderOperationId>(
	id: Id,
): TeamleaderOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = teamleaderOperationFor(id);
		const parsedInput = getTeamleaderInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for teamleader ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object. Every Teamleader
		// method takes a JSON object, `{}` when it has no fields.
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(parsedInput.data)) {
			if (value !== undefined) body[name] = value;
		}
		const request: TeamleaderRequest = {
			path: operation.path,
			body,
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};

		const result = await makeTeamleaderRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Teamleader answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Teamleader ${id} answered with an HTML page, not JSON`);
		}
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown = result;
		if (operation.response === 'empty' || operation.emptyOk) {
			// Updates and actions answer 204 No Content (General Principles):
			// the status is the answer.
			if (result === undefined || result === '') response = { success: true };
		}
		if (response === undefined) {
			throw new Error(`Teamleader ${id} answered without a valid JSON body`);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getTeamleaderOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`Teamleader ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold contact details, deal values, invoice lines and time entries: log only which operation ran.
		await logEventFromContext(
			ctx,
			'teamleader.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as TeamleaderOperationOutputs[Id];
	};
}
