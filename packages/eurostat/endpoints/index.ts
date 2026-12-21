import type { CorsairEndpoint } from 'corsair/core';
import { json } from '../client';
import type { EurostatContext } from '../index';
import type {
	EurostatEndpointInputs,
	EurostatEndpointOutputs,
	EurostatOperation,
} from './types';
import {
	EurostatEndpointInputSchemas,
	EurostatEndpointOutputSchemas,
} from './types';

type Endpoint<K extends EurostatOperation> = CorsairEndpoint<
	EurostatContext,
	EurostatEndpointInputs[K],
	EurostatEndpointOutputs[K]
>;
function operation<K extends EurostatOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: EurostatEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = EurostatEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for Eurostat ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as EurostatEndpointInputs[K]);
		const output = EurostatEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for Eurostat ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as EurostatEndpointOutputs[K];
	};
}

import { catalogue, page, structure } from './catalogue';
import { cube } from './types';

const root = '/eurostat/api/dissemination/statistics/1.0/data/';
function statistics({
	dataset,
	lang,
	filters,
	...args
}: EurostatEndpointInputs['data.get']) {
	const params = new URLSearchParams({ lang: lang ?? 'EN' });
	for (const [id, values] of Object.entries(filters ?? {})) {
		for (const value of Array.isArray(values) ? values : [values])
			params.append(id, value);
	}
	for (const [key, value] of Object.entries(args))
		if (value !== undefined) params.set(key, String(value));
	if (params.toString().length > 7500)
		throw new Error('Too many Eurostat filters');
	return json(root + dataset.toUpperCase() + '?' + params);
}

function cell<T>(values: T[] | Record<string, T>, index: number) {
	return Array.isArray(values) ? values[index] : values[String(index)];
}

// JSON-stat uses row-major offsets, with the last dimension varying fastest.
// Enumerate only stored cells so a sparse cube cannot expand into a dense one.
async function observations({
	offset,
	limit,
	...input
}: EurostatEndpointInputs['observations.list']) {
	const result = cube.safeParse(await statistics(input));
	if (!result.success) throw new Error('Unexpected Eurostat dataset');
	const { id, size, dimension, value, status, label, updated } = result.data;
	const axes = id.map((key) => {
		const index = dimension[key]!.category.index;
		if (Array.isArray(index)) return index;
		const codes: string[] = [];
		for (const [code, position] of Object.entries(index))
			codes[position] = code;
		return codes;
	});
	const cells = Object.keys(value).filter(
		(i) => cell(value, Number(i)) !== null,
	);
	const { items, ...rest } = page(cells, { offset, limit });
	const rows = items.map((index) => {
		const position = Number(index);
		let remaining = position;
		const coordinates: [string, string][] = [];
		for (let i = id.length - 1; i >= 0; i--) {
			const radix = size[i]!;
			coordinates.push([id[i]!, axes[i]![remaining % radix]!]);
			remaining = Math.floor(remaining / radix);
		}
		const flag =
			typeof status === 'string'
				? status
				: status
					? cell(status, position)
					: undefined;
		return {
			coordinates: Object.fromEntries(coordinates.reverse()),
			value: cell(value, position),
			status: flag ?? null,
		};
	});
	return { ...rest, label, updated, items: rows };
}

export const eurostatEndpoints = {
	data: {
		get: operation('data.get', statistics),
	},
	observations: {
		list: operation('observations.list', observations),
	},
	datasets: {
		search: operation('datasets.search', catalogue),
		get: operation('datasets.get', (a) => structure('Dataflow', a)),
	},
	structures: {
		get: operation('structures.get', (a) => structure('DataStructure', a)),
	},
	codelists: {
		get: operation('codelists.get', (a) => structure('Codelist', a)),
	},
} as const;
