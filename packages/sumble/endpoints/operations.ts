import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendSumble } from '../client';
import type { SumbleContext } from '../index';
import { sumbleEndpointMeta } from './catalog';
import { errorEchoInput } from './error-echo-input';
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
};

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	return issues
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0
								? `; this operation takes ${
										sumbleInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message.length > 400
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
		if (
			id === 'people.enrich' &&
			values.request_id != null &&
			Object.values(values).filter((value) => value !== undefined).length !== 1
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
		const { data, status } = await sendSumble(
			ctx.key,
			operation.method,
			operation.path,
			path,
			query,
			operation.request === 'json' ? body : undefined,
			errorEchoInput(values, operation.input),
			sumbleEndpointMeta[id].riskLevel === 'read' ||
				id === 'conversations.downloadFile',
			id === 'conversations.downloadFile' ? String(values.file_id) : undefined,
		);
		const result = getSumbleOutputSchema(id, status).safeParse(data);
		if (!result.success) {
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
