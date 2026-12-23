import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendBlitzApi } from '../client';
import type { BlitzApiContext } from '../index';
import {
	refuseOnManagedPricing,
	withoutAccountUsage,
} from '../managed-pricing';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	blitzapiInputFields,
	blitzapiOperationFor,
	getBlitzApiInputSchema,
	getBlitzApiOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BlitzApiOperationId,
	BlitzApiOperationInputs,
	BlitzApiOperationOutputs,
} from './operation-types';

type InputIssue = {
	code: string;
	path: readonly PropertyKey[];
	message: string;
	keys?: readonly string[];
	errors?: readonly (readonly InputIssue[])[];
};

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const ranked = issue.errors.map(mostSpecificIssues).sort((a, b) => {
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(
					(child) =>
						child.code === 'invalid_value' &&
						child.path.length === 1 &&
						['type', 'kind', 'mode', 'identifier', 'inputType'].includes(
							String(child.path[0]),
						),
				).length;
			const tagDifference = mismatches(a) - mismatches(b);
			const missing = (branch: readonly InputIssue[]) =>
				branch.filter((child) => child.message.includes('received undefined'))
					.length;
			return tagDifference || a.length - b.length || missing(a) - missing(b);
		});
		return (ranked[0] ?? [issue]).map((child) => ({
			...child,
			path: [...issue.path, ...child.path],
		}));
	});
}

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	const schema = blitzapiOperationFor(id).input;
	return mostSpecificIssues(issues)
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			if (issue.code === 'unrecognized_keys') {
				const accepted = inputFieldsAt(schema, issue.path);
				const fields = accepted.length
					? '; ' +
						(issue.path.length ? `${where} takes ` : 'this operation takes ') +
						accepted.join(', ')
					: '';
				return `${where}: ${unknown} unknown field${unknown === 1 ? '' : 's'}${fields}`;
			}
			const message =
				issue.message.length > 400
					? `${issue.message.slice(0, 400)}… (see the input schema for details)`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

export function createBlitzApiOperation<Id extends BlitzApiOperationId>(
	id: Id,
): CorsairEndpoint<
	BlitzApiContext,
	BlitzApiOperationInputs[Id],
	BlitzApiOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const managed = ctx.options.authType === 'managed_pricing';
		refuseOnManagedPricing(id, managed);
		const operation = blitzapiOperationFor(id);
		const parsed = getBlitzApiInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid BlitzApi input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
			);
		}
		const values = parsed.data;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of blitzapiInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		// feedback.send is BlitzAPI's only write; every other POST is a search or
		// an enrichment read, which still refuses an unusable answer.
		const write = id === 'feedback.send';
		const answer = await sendBlitzApi(
			ctx.key,
			operation.method,
			operation.path,
			query,
			operation.request === 'json' ? body : undefined,
			errorEchoInput(args, operation.input),
			operation.retryOnServerError ?? false,
			write,
			managed,
		);
		// Feedback BlitzAPI answered with a 2xx has landed: an answer of another
		// shape comes back as `{ status, raw }` (credentials already dropped)
		// instead of an error that invites a second send (Y90/Y110).
		// Cast through `unknown`: the landed shape is outside the documented outputs.
		const asLanded = () =>
			({
				status: answer.status,
				raw: answer.data,
			}) as unknown as BlitzApiOperationOutputs[Id];
		if (answer.landed) return asLanded();
		const output = answer.data;
		if (write) {
			const acknowledgement =
				typeof output === 'object' && output !== null && 'success' in output
					? output.success
					: undefined;
			// `success: false` is BlitzAPI refusing the feedback, not a landed write.
			if (acknowledgement === false)
				throw new Error('BlitzAPI declined the feedback');
			if (acknowledgement !== true) return asLanded();
		}
		const result = getBlitzApiOutputSchema(id).safeParse(output);
		if (!result.success) {
			if (write) return asLanded();
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid BlitzApi response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'blitzapi.operation',
				{ operationId: id },
				'completed',
			);
		// Under managed pricing the call ran on Corsair's account, whose record
		// balance isn't the caller's to see.
		return (
			managed ? withoutAccountUsage(result.data) : result.data
		) as BlitzApiOperationOutputs[Id];
	};
}
