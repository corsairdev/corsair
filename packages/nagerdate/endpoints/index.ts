import type { CorsairEndpoint } from 'corsair/core';
import { json, today } from '../client';
import type { NagerDateContext } from '../index';
import type {
	NagerDateEndpointInputs,
	NagerDateEndpointOutputs,
	NagerDateOperation,
} from './types';
import {
	NagerDateEndpointInputSchemas,
	NagerDateEndpointOutputSchemas,
} from './types';

type Endpoint<K extends NagerDateOperation> = CorsairEndpoint<
	NagerDateContext,
	NagerDateEndpointInputs[K],
	NagerDateEndpointOutputs[K]
>;
function operation<K extends NagerDateOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: NagerDateEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = NagerDateEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for NagerDate ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as NagerDateEndpointInputs[K]);
		const output = NagerDateEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for NagerDate ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as NagerDateEndpointOutputs[K];
	};
}

export const nagerdateEndpoints = {
	holidays: {
		list: operation('holidays.list', (a) =>
			json('/api/v4/Holidays/' + a.countryCode.toUpperCase() + '/' + a.year),
		),
		next: operation('holidays.next', (a) =>
			json('/api/v4/Holidays/' + a.countryCode.toUpperCase() + '/Next', true),
		),
		isToday: operation('holidays.isToday', (a) =>
			today(
				'/api/v4/IotHolidays/' +
					a.isoCode.toUpperCase() +
					'/IsToday/' +
					(a.offset ?? 0),
			),
		),
	},
	countries: {
		list: operation('countries.list', () =>
			json('/api/v4/Countries/Available'),
		),
		get: operation('countries.get', (a) =>
			json('/api/v4/Countries/' + a.countryCode.toUpperCase()),
		),
	},
	service: {
		version: operation('service.version', () => json('/api/v4/Versions')),
	},
} as const;
