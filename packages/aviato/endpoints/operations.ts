import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { sendAviato } from '../client';
import type { AviatoContext } from '../index';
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
	'exports.getChunkLink',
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
			const issue = parsed.error.issues[0];
			const field = maskedIssuePath(id, issue?.path ?? [], 'input');
			const dslMessage =
				issue?.path[0] === 'dsl' && issue.code === 'custom'
					? `: ${issue.message}`
					: '';
			throw new Error(
				`Invalid Aviato input for ${id}${field ? ` at ${field}` : ''}${dslMessage}`,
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
			if (field.in === 'query') {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') body[field.wire] = value;
		}
		const output = await sendAviato(
			ctx.key,
			operation.method,
			operation.path,
			path,
			query,
			operation.request === 'json' ? body : undefined,
			searchIds.has(id),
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
