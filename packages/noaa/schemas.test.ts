import type { z } from 'zod';
import {
	noaaEndpointInputSchemas,
	noaaEndpointOutputSchemas,
	noaaEndpointSchemas,
} from './index';

it('retains operation-specific schema types for observations.list', () => {
	type Input = z.input<(typeof noaaEndpointInputSchemas)['observations.list']>;
	const input: Input = {
		datasetid: 'GHCND',
		stationid: 'GHCND:USC00010008',
		datatypeid: 'TMAX',
		startdate: '2010-05-01',
		enddate: '2010-05-31',
		units: 'metric',
		limit: 25,
		offset: 1,
	};
	const data = {
		results: [
			{
				date: '2010-05-01T00:00:00',
				datatype: 'TMAX',
				station: 'GHCND:USC00010008',
				value: 24.5,
				attributes: ',,0,',
			},
		],
		metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
	};
	expect(noaaEndpointSchemas['observations.list'].input.parse(input)).toEqual(
		input,
	);
	expect(noaaEndpointInputSchemas['observations.list'].parse(input)).toEqual(
		input,
	);
	expect(
		noaaEndpointSchemas['observations.list'].output.parse(data).results[0]!
			.value,
	).toBe(24.5);
	expect(
		noaaEndpointOutputSchemas['observations.list'].parse(data).results[0]!
			.value,
	).toBe(24.5);
});
