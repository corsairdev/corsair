import type { z } from 'zod';
import {
	fredEndpointInputSchemas,
	fredEndpointOutputSchemas,
	fredEndpointSchemas,
} from './index';

it('retains operation-specific schema types for series.get', () => {
	type Input = z.input<(typeof fredEndpointInputSchemas)['series.get']>;
	const input: Input = { series_id: 'GNPCA' };
	const data = {
		seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
	};
	expect(fredEndpointSchemas['series.get'].input.parse(input)).toEqual(input);
	expect(fredEndpointInputSchemas['series.get'].parse(input)).toEqual(input);
	expect(
		fredEndpointSchemas['series.get'].output.parse(data).seriess[0]!.id,
	).toBe('GNPCA');
	expect(
		fredEndpointOutputSchemas['series.get'].parse(data).seriess[0]!.id,
	).toBe('GNPCA');
});
