import type { z } from 'zod';
import {
	docupotionEndpointInputSchemas,
	docupotionEndpointOutputSchemas,
	docupotionEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.get', () => {
	type Input = z.input<(typeof docupotionEndpointInputSchemas)['account.get']>;
	const input: Input = {};
	const data = { success: true, documents_used: 108, documents_limit: 1500 };
	expect(docupotionEndpointSchemas['account.get'].input.parse(input)).toEqual(
		input,
	);
	expect(docupotionEndpointInputSchemas['account.get'].parse(input)).toEqual(
		input,
	);
	expect(
		docupotionEndpointSchemas['account.get'].output.parse(data).documents_used,
	).toBe(108);
	expect(
		docupotionEndpointOutputSchemas['account.get'].parse(data).documents_used,
	).toBe(108);
});
