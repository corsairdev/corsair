import type { z } from 'zod';
import {
	mittiEndpointInputSchemas,
	mittiEndpointOutputSchemas,
	mittiEndpointSchemas,
} from './index';

it('retains operation-specific schema types for assets.get', () => {
	type Input = z.input<(typeof mittiEndpointInputSchemas)['assets.get']>;
	const input: Input = { id: 'asset_123' };
	const data = {
		asset: {
			id: 'asset_123',
			code: 'DEMO-123',
			state: 'ASSET_STATE_ACTIVE',
			site: null,
			type: { type_id: 'type_123', name: 'Pump' },
		},
		sourced_from_external_system: false,
	};
	expect(mittiEndpointSchemas['assets.get'].input.parse(input)).toEqual(input);
	expect(mittiEndpointInputSchemas['assets.get'].parse(input)).toEqual(input);
	expect(mittiEndpointSchemas['assets.get'].output.parse(data).asset.id).toBe(
		'asset_123',
	);
	expect(mittiEndpointOutputSchemas['assets.get'].parse(data).asset.id).toBe(
		'asset_123',
	);
});
