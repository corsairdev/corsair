import type { CorsairEndpoint } from 'corsair/core';
import { json } from '../client';
import type { OpenMeteoContext } from '../index';
import type {
	OpenMeteoEndpointInputs,
	OpenMeteoEndpointOutputs,
	OpenMeteoOperation,
} from './types';
import {
	OpenMeteoEndpointInputSchemas,
	OpenMeteoEndpointOutputSchemas,
} from './types';

type Endpoint<K extends OpenMeteoOperation> = CorsairEndpoint<
	OpenMeteoContext,
	OpenMeteoEndpointInputs[K],
	OpenMeteoEndpointOutputs[K]
>;
function operation<K extends OpenMeteoOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: OpenMeteoEndpointInputs[K], key: string) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = OpenMeteoEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for OpenMeteo ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as OpenMeteoEndpointInputs[K], ctx.key);
		const output = OpenMeteoEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for OpenMeteo ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as OpenMeteoEndpointOutputs[K];
	};
}

const endpoints = {
	'weather.forecast': 'https://customer-api.open-meteo.com/v1/forecast',
	'weather.historical':
		'https://customer-archive-api.open-meteo.com/v1/archive',
	'airQuality.forecast':
		'https://customer-air-quality-api.open-meteo.com/v1/air-quality',
	'marine.forecast': 'https://customer-marine-api.open-meteo.com/v1/marine',
	'floods.discharge': 'https://customer-flood-api.open-meteo.com/v1/flood',
	'weather.ensemble':
		'https://customer-ensemble-api.open-meteo.com/v1/ensemble',
	'climate.projections':
		'https://customer-climate-api.open-meteo.com/v1/climate',
	'places.search': 'https://customer-geocoding-api.open-meteo.com/v1/search',
	'places.get': 'https://customer-geocoding-api.open-meteo.com/v1/get',
	'elevation.get': 'https://customer-api.open-meteo.com/v1/elevation',
} as const satisfies Record<OpenMeteoOperation, string>;
type Fields = Record<
	string,
	string | number | boolean | string[] | number[] | undefined
>;
async function get(operation: OpenMeteoOperation, fields: Fields, key: string) {
	const url = new URL(endpoints[operation]);
	for (const [name, value] of Object.entries(fields)) {
		if (value !== undefined)
			url.searchParams.set(
				name,
				Array.isArray(value) ? value.join(',') : String(value),
			);
	}
	url.searchParams.set('apikey', key);
	const data = await json(url);
	if (!data || typeof data !== 'object' || 'error' in data)
		throw new Error('Unexpected Open-Meteo response');
	for (const interval of [
		'current',
		'hourly',
		'daily',
		'minutely_15',
	] as const) {
		if (fields[interval] && !(interval in data))
			throw new Error('Missing Open-Meteo interval');
	}
	if (
		operation === 'elevation.get' &&
		Array.isArray(fields.latitude) &&
		'elevation' in data &&
		Array.isArray(data.elevation) &&
		data.elevation.length !== fields.latitude.length
	)
		throw new Error('Unexpected Open-Meteo elevation count');
	return data;
}

export const openmeteoEndpoints = {
	weather: {
		forecast: operation('weather.forecast', (a, key) =>
			get('weather.forecast', a, key),
		),
		historical: operation('weather.historical', (a, key) =>
			get('weather.historical', a, key),
		),
		ensemble: operation('weather.ensemble', (a, key) =>
			get('weather.ensemble', a, key),
		),
	},
	airQuality: {
		forecast: operation('airQuality.forecast', (a, key) =>
			get('airQuality.forecast', a, key),
		),
	},
	marine: {
		forecast: operation('marine.forecast', (a, key) =>
			get('marine.forecast', a, key),
		),
	},
	floods: {
		discharge: operation('floods.discharge', (a, key) =>
			get('floods.discharge', a, key),
		),
	},
	climate: {
		projections: operation('climate.projections', (a, key) =>
			get('climate.projections', a, key),
		),
	},
	places: {
		search: operation('places.search', (a, key) =>
			get('places.search', a, key),
		),
		get: operation('places.get', (a, key) => get('places.get', a, key)),
	},
	elevation: {
		get: operation('elevation.get', (a, key) => get('elevation.get', a, key)),
	},
} as const;
