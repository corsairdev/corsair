import type { CorsairEndpoint } from 'corsair/core';
import { json } from '../client';
import type { WorldBankContext } from '../index';
import type {
	WorldBankEndpointInputs,
	WorldBankEndpointOutputs,
	WorldBankOperation,
} from './types';
import {
	WorldBankEndpointInputSchemas,
	WorldBankEndpointOutputSchemas,
} from './types';

type Endpoint<K extends WorldBankOperation> = CorsairEndpoint<
	WorldBankContext,
	WorldBankEndpointInputs[K],
	WorldBankEndpointOutputs[K]
>;
function operation<K extends WorldBankOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: WorldBankEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = WorldBankEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for WorldBank ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as WorldBankEndpointInputs[K]);
		const output = WorldBankEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for WorldBank ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as WorldBankEndpointOutputs[K];
	};
}

type Query = { language?: string; [key: string]: string | number | undefined };
const flag = (enabled?: boolean) =>
	enabled === undefined ? undefined : enabled ? 'Y' : 'N';
function fetchData(path: string, { language, ...fields }: Query) {
	const params = new URLSearchParams({ format: 'json' });
	for (const [name, value] of Object.entries(fields))
		if (value !== undefined) params.set(name, String(value));
	const endpoint =
		'/v2/' + (language ? language + '/' : '') + path + '?' + params;
	if (
		endpoint.length > 3950 ||
		path.split('/').some((part) => part.length > 1500)
	)
		throw new Error('World Bank query too long. Request fewer codes.');
	return json(endpoint);
}
async function readPage(path: string, query: Query) {
	const data = await fetchData(path, query);
	// Provider errors can arrive as a single-element message array with HTTP 200.
	if (!Array.isArray(data) || data.length !== 2)
		throw new Error('Unexpected World Bank page');
	// The API may return null or an error envelope instead of rows. Check each part independently.
	const [pagination, rows]: unknown[] = data;
	const empty =
		rows === null &&
		typeof pagination === 'object' &&
		pagination !== null &&
		'total' in pagination &&
		(pagination.total === 0 || pagination.total === '0');
	return { pagination, items: empty ? [] : rows };
}
function readSource(source: number | string, path: string, query: Query) {
	return fetchData('sources/' + source + '/' + path, query);
}

export const worldbankEndpoints = {
	observations: {
		list: operation(
			'observations.list',
			({ countries, indicators, footnote, gapfill, ...query }) =>
				readPage(
					'country/' +
						(countries?.join(';') ?? 'all') +
						'/indicator/' +
						indicators.map(encodeURIComponent).join(';'),
					{ ...query, footnote: flag(footnote), gapfill: flag(gapfill) },
				),
		),
	},
	countries: {
		list: operation('countries.list', (a) => readPage('country', a)),
		get: operation('countries.get', ({ code, ...a }) =>
			readPage('country/' + code, a),
		),
	},
	regions: {
		list: operation('regions.list', (a) => readPage('region', a)),
	},
	incomeLevels: {
		list: operation('incomeLevels.list', (a) => readPage('incomelevel', a)),
	},
	lendingTypes: {
		list: operation('lendingTypes.list', (a) => readPage('lendingtype', a)),
	},
	topics: {
		list: operation('topics.list', (a) => readPage('topic', a)),
	},
	indicators: {
		list: operation('indicators.list', (a) => readPage('indicator', a)),
		get: operation('indicators.get', ({ indicator, ...a }) =>
			readPage('indicator/' + encodeURIComponent(indicator), a),
		),
	},
	sources: {
		list: operation('sources.list', (a) => readPage('source', a)),
		get: operation('sources.get', ({ source, ...a }) =>
			readPage('source/' + source, a),
		),
		concepts: operation('sources.concepts', ({ source, ...a }) =>
			readSource(source, 'concepts', a),
		),
	},
	metadata: {
		types: operation('metadata.types', ({ source, concept, ...a }) =>
			readSource(
				source,
				concept ? 'concepts/' + concept + '/metatypes' : 'metatypes',
				a,
			),
		),
		get: operation(
			'metadata.get',
			({ source, concept, variables, metatype, ...a }) =>
				readSource(
					source,
					concept +
						'/' +
						variables.map(encodeURIComponent).join(';') +
						(metatype ? '/metatypes/' + metatype : '') +
						'/metadata',
					a,
				),
		),
		search: operation('metadata.search', ({ source, concept, query, ...a }) =>
			readSource(
				source,
				(concept ? 'concepts/' + concept + '/' : '') +
					'search/' +
					encodeURIComponent(query),
				a,
			),
		),
	},
} as const;
