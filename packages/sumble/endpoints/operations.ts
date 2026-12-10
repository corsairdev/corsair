import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendSumble } from '../client';
import type { SumbleContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	getSumbleInputSchema,
	getSumbleOutputSchema,
	maskedIssuePath,
	sumbleInputFields,
	sumbleOperationFor,
} from './openapi-schema';
import type {
	SumbleOperationId,
	SumbleOperationInputs,
	SumbleOperationOutputs,
} from './operation-types';

const queryModes: Partial<Record<SumbleOperationId, readonly string[]>> = {
	'organizations.query': ['organizations', 'filter'],
	'people.enrich': ['people', 'filter', 'request_id'],
	'jobs.query': ['jobs', 'filter'],
	'teams.query': ['teams', 'filter'],
};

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
	const schema = sumbleOperationFor(id).input;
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

export function createSumbleOperation<Id extends SumbleOperationId>(
	id: Id,
): CorsairEndpoint<
	SumbleContext,
	SumbleOperationInputs[Id],
	SumbleOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = sumbleOperationFor(id);
		const parsed = getSumbleInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid Sumble input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
			);
		}
		const values = parsed.data;
		if (id === 'signals.search' || id === 'events.get') values.limit ??= 50;
		const modes = queryModes[id];
		if (modes && modes.filter((field) => values[field] != null).length !== 1) {
			throw new Error(`Sumble requires exactly one of ${modes.join(', ')}`);
		}
		const polling = id === 'people.enrich' && values.request_id != null;
		if (
			polling &&
			Object.entries(args ?? {}).some(
				([name, value]) => name !== 'request_id' && value !== undefined,
			)
		) {
			throw new Error('Poll Sumble with request_id by itself');
		}
		if (
			id === 'organizationLists.addOrganizations' &&
			[values.organization_ids, values.organization_slugs].reduce<number>(
				(count, entries) =>
					count + (Array.isArray(entries) ? entries.length : 0),
				0,
			) > 100
		) {
			throw new Error('Add at most 100 organization identifiers per request');
		}

		let path = operation.path;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of sumbleInputFields(id)) {
			if (polling && field.name !== 'request_id') continue;
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path')
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		const { data, status, landed } = await sendSumble(
			ctx.key,
			operation.method,
			operation.path,
			path,
			query,
			operation.request === 'json' ? body : undefined,
			errorEchoInput(args, operation.input),
			operation.retryOnServerError ?? false,
		);
		// A write Sumble answered with a 2xx has landed (people.enrich has
		// already spent credits): an answer of another shape comes back as
		// `{ status, raw }`, already masked, instead of an error that invites a
		// second send (Y90/Y110).
		// Cast through `unknown`: the landed shape is outside the documented outputs.
		const asLanded = () =>
			({ status, raw: data }) as unknown as SumbleOperationOutputs[Id];
		if (landed) return asLanded();
		const result = getSumbleOutputSchema(id, status).safeParse(data);
		if (!result.success) {
			if (operation.method !== 'GET') return asLanded();
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid Sumble response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		await logEventFromContext(
			ctx,
			'sumble.operation',
			{ operationId: id },
			'completed',
		);
		return result.data as SumbleOperationOutputs[Id];
	};
}
