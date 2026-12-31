import { z } from 'zod';
import { otiLabsEndpointSchemas } from './index';
import { OtiLabsSchema } from './schema';

it('stores nothing locally', () => {
	expect(OtiLabsSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	expect(OtiLabsSchema.entities).toEqual({});
});

it('every input can be described to an agent as JSON Schema', () => {
	for (const { input } of Object.values(otiLabsEndpointSchemas))
		expect(z.toJSONSchema(input)).toMatchObject({ type: 'object' });
	// Some model providers refuse a pattern with a lookahead in it.
	expect(
		JSON.stringify(
			z.toJSONSchema(otiLabsEndpointSchemas['domain.lookup'].input),
		),
	).not.toContain('(?!');
});
