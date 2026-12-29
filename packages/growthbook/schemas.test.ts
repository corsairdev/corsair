import type { z } from 'zod';
import {
	growthbookEndpointInputSchemas,
	growthbookEndpointOutputSchemas,
	growthbookEndpointSchemas,
} from './index';

it('retains operation-specific schema types for features.get', () => {
	type Input = z.input<(typeof growthbookEndpointInputSchemas)['features.get']>;
	const input: Input = { id: 'checkout.cart' };
	const data = {
		feature: {
			id: 'checkout.cart',
			project: 'prj_example',
			valueType: 'boolean',
			tags: ['cart'],
			archived: false,
			environments: { production: { enabled: true } },
			revision: { version: 1, date: '2026-01-01T00:00:00Z' },
			dateCreated: '2026-01-01T00:00:00Z',
			dateUpdated: '2026-01-01T00:00:00Z',
		},
	};
	expect(growthbookEndpointSchemas['features.get'].input.parse(input)).toEqual(
		input,
	);
	expect(growthbookEndpointInputSchemas['features.get'].parse(input)).toEqual(
		input,
	);
	expect(
		growthbookEndpointSchemas['features.get'].output.parse(data).feature
			.revision.version,
	).toBe(1);
	expect(
		growthbookEndpointOutputSchemas['features.get'].parse(data).feature.revision
			.version,
	).toBe(1);
});
