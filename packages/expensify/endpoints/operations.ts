import type { CorsairEndpoint } from 'corsair/core';
import type { ExpensifyRequest } from '../client';
import { makeExpensifyRequest } from '../client';
import type { ExpensifyContext } from '../index';
import { isExpensifyRead } from '../jobs';
import {
	expensifyInputFields,
	getExpensifyInputSchema,
	getExpensifyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ExpensifyOperationId,
	ExpensifyOperationInputs,
	ExpensifyOperationOutputs,
} from './operation-types';

export type ExpensifyOperationEndpoint<Id extends ExpensifyOperationId> =
	CorsairEndpoint<
		ExpensifyContext,
		ExpensifyOperationInputs[Id],
		ExpensifyOperationOutputs[Id]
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
										expensifyInputFields(id)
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
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createExpensifyOperation<Id extends ExpensifyOperationId>(
	id: Id,
): ExpensifyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const parsedInput = getExpensifyInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for expensify ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid = parsedInput.data;
		if (id === 'policies.update') {
			const target = valid.inputSettings as
				| { policyID?: string; policyIDList?: string[] }
				| undefined;
			if (
				!target ||
				Boolean(target.policyID) === Boolean(target.policyIDList?.length)
			)
				throw new Error('Specify exactly one of policyID or policyIDList.');
			if (!valid.categories && !valid.tags && !valid.reportFields)
				throw new Error('Specify categories, tags or reportFields to update.');
		}

		if (id === 'employees.update') {
			const employees = valid.data as Array<{
				approvalLimit?: number;
				overLimitApprover?: string;
				limitApprover?: string;
			}>;
			if (
				employees.some(
					(entry) =>
						entry.approvalLimit !== undefined &&
						!entry.overLimitApprover &&
						!entry.limitApprover,
				)
			)
				throw new Error(
					'Provide an over-limit approver for each employee with an approval limit.',
				);
		}
		const request: ExpensifyRequest = {
			method: 'POST',
			path: '/Integration-Server/ExpensifyIntegrations',
			body: valid,
		};
		const answer = await makeExpensifyRequest(ctx, id, request);
		// A read or a report export with no body has no result to give back: a
		// bare receipt would look like an empty policy list or a lost file name.
		if (answer.body === undefined || answer.body === null) {
			if (isExpensifyRead(id))
				throw new Error(
					`Expensify ${id} returned an empty response, so there is no result to return.`,
				);
			if (id === 'exports.createReport')
				throw new Error(
					'Expensify exports.createReport returned no file name. The export may already have run: check Expensify before running it again.',
				);
		}
		const schema = getExpensifyOutputSchema(id);
		const receipt = { ok: true as const, status: answer.status };
		let parsedOutput = schema.safeParse(answer.body ?? receipt);
		if (!parsedOutput.success && !isExpensifyRead(id))
			parsedOutput = schema.safeParse({ ...receipt, response: answer.body });
		if (!parsedOutput.success) {
			throw new Error(
				`Expensify ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as ExpensifyOperationOutputs[Id];
	};
}
