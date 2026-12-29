import type { z } from 'zod';
import {
	layerreEndpointInputSchemas,
	layerreEndpointOutputSchemas,
	layerreEndpointSchemas,
} from './index';

it('retains operation-specific schema types for templates.get', () => {
	type Input = z.input<(typeof layerreEndpointInputSchemas)['templates.get']>;
	const input: Input = { template_id: '51029694-bf30-45ae-8654-896007029561' };
	const data = {
		id: '51029694-bf30-45ae-8654-896007029561',
		name: 'Banner',
		width: 900,
		height: 500,
		background_color: '#ffffff',
		layers: [
			{
				id: '34ef8170-9647-4c16-94e7-d4654a62435d',
				template_id: '51029694-bf30-45ae-8654-896007029561',
				name: 'Title',
				layer_type: 'text',
				properties: { text: 'Summer' },
			},
		],
		created_at: '2026-07-01T00:00:00Z',
		updated_at: '2026-07-01T00:00:00Z',
	};
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: // A schema accepting arbitrary output would make this type check vacuous.
			unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof layerreEndpointOutputSchemas)['templates.get']>
	> = true;
	expect(typed).toBe(true);
	expect(layerreEndpointSchemas['templates.get'].input.parse(input)).toEqual(
		input,
	);
	expect(layerreEndpointInputSchemas['templates.get'].parse(input)).toEqual(
		input,
	);
	expect(
		layerreEndpointSchemas['templates.get'].output.parse(data).layers?.[0]
			?.name,
	).toBe('Title');
	expect(
		layerreEndpointOutputSchemas['templates.get'].parse(data).layers?.[0]?.name,
	).toBe('Title');
});
