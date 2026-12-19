import type { CorsairEndpoint } from 'corsair/core';
import { directory, json, version } from '../client';
import type { USGSEarthquakesContext } from '../index';
import type {
	USGSEarthquakesEndpointInputs,
	USGSEarthquakesEndpointOutputs,
	USGSEarthquakesOperation,
} from './types';
import {
	USGSEarthquakesEndpointInputSchemas,
	USGSEarthquakesEndpointOutputSchemas,
} from './types';

type Endpoint<K extends USGSEarthquakesOperation> = CorsairEndpoint<
	USGSEarthquakesContext,
	USGSEarthquakesEndpointInputs[K],
	USGSEarthquakesEndpointOutputs[K]
>;
function operation<K extends USGSEarthquakesOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: USGSEarthquakesEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = USGSEarthquakesEndpointInputSchemas[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid input for USGSEarthquakes ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as USGSEarthquakesEndpointInputs[K]);
		const output = USGSEarthquakesEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for USGSEarthquakes ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as USGSEarthquakesEndpointOutputs[K];
	};
}

function query(
	method: 'query' | 'count',
	fields: Record<string, string | number | boolean | undefined>,
) {
	const params = new URLSearchParams({ format: 'geojson' });
	for (const [key, value] of Object.entries(fields))
		if (value !== undefined) params.set(key, String(value));
	return json('/fdsnws/event/1/' + method + '?' + params);
}
export const usgsearthquakesEndpoints = {
	events: {
		search: operation('events.search', (a) =>
			query('query', { ...a, limit: a.limit ?? 100 }),
		),
		count: operation('events.count', (a) => query('count', a)),
		get: operation('events.get', (a) => query('query', a)),
	},
	feeds: {
		summary: operation('feeds.summary', (a) =>
			json(
				'/earthquakes/feed/v1.0/summary/' +
					a.threshold +
					'_' +
					a.period +
					'.geojson',
			),
		),
	},
	catalogs: {
		list: operation('catalogs.list', async () => ({
			catalogs: await directory('Catalog'),
		})),
	},
	contributors: {
		list: operation('contributors.list', async () => ({
			contributors: await directory('Contributor'),
		})),
	},
	service: {
		version: operation('service.version', version),
	},
} as const;
