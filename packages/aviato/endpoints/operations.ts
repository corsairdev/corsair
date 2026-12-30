import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendAviato } from '../client';
import type { AviatoContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	aviatoInputFields,
	aviatoOperationFor,
	getAviatoInputSchema,
	getAviatoOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AviatoOperationId,
	AviatoOperationInputs,
	AviatoOperationOutputs,
} from './operation-types';

const searchIds = new Set<string>([
	'companies.search',
	'people.search',
	'people.searchSimple',
]);
const lookupOptions = new Set([
	'preview',
	'full',
	'require',
	'type',
	'platforms',
	'page',
	'perPage',
]);
const nonLookupIds = new Set<string>([
	...searchIds,
	'billing.getBalance',
	'exports.list',
	'exports.listChunks',
	'exports.downloadChunk',
	'exports.getLinks',
	'geocoder.search',
]);

function hasLookup(values: Record<string, unknown>): boolean {
	return Object.entries(values).some(
		([name, value]) =>
			!lookupOptions.has(name) &&
			typeof value === 'string' &&
			value.trim().length > 0,
	);
}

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
	const schema = aviatoOperationFor(id).input;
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

export function createAviatoOperation<Id extends AviatoOperationId>(
	id: Id,
): CorsairEndpoint<
	AviatoContext,
	AviatoOperationInputs[Id],
	AviatoOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = aviatoOperationFor(id);
		const parsed = getAviatoInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid Aviato input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
			);
		}
		const values = parsed.data;
		if (Array.isArray(values.lookups)) {
			if (!values.lookups.every(hasLookup))
				throw new Error('Each Aviato lookup requires an identifier');
		} else if (!nonLookupIds.has(id) && !hasLookup(values)) {
			throw new Error(
				'Aviato requires an identifier for the record to look up',
			);
		}
		if (
			values.dsl &&
			typeof values.dsl === 'object' &&
			'offset' in values.dsl &&
			'limit' in values.dsl &&
			Number(values.dsl.offset) + Number(values.dsl.limit) > 10_000
		) {
			throw new Error('Aviato search offset plus limit must be 10,000 or less');
		}

		let path = operation.path;
		const query = new URLSearchParams();
		const body: Record<string, unknown> = {};
		for (const field of aviatoInputFields(id)) {
			const value = values[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path')
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			if (field.name === 'platforms' && Array.isArray(value)) {
				query.append(field.wire, value.join(','));
				continue;
			}
			if (field.in === 'query') {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		if (id === 'people.getAdEmailHashes' && !query.has('platforms'))
			query.append('platforms', 'all');
		const output = await sendAviato(
			ctx.key,
			operation.method,
			operation.path,
			path,
			query,
			operation.request === 'json' ? body : undefined,
			searchIds.has(id),
			errorEchoInput(args, operation.input),
			operation.response === 'file',
		);
		const result = getAviatoOutputSchema(id).safeParse(output);
		if (!result.success) {
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid Aviato response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		await logEventFromContext(
			ctx,
			'aviato.operation',
			{ operationId: id },
			'completed',
		);
		return result.data as AviatoOperationOutputs[Id];
	};
}
