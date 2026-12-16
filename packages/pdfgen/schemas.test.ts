import type { z } from 'zod';
import {
	pdfgenEndpointInputSchemas,
	pdfgenEndpointOutputSchemas,
	pdfgenEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.get', () => {
	type Input = z.input<(typeof pdfgenEndpointInputSchemas)['account.get']>;
	const input: Input = {};
	const data = {
		data: { id: 'clx123', plan: 'starter', usage: { used: 42, limit: 1000 } },
	};
	expect(pdfgenEndpointSchemas['account.get'].input.parse(input)).toEqual(
		input,
	);
	expect(pdfgenEndpointInputSchemas['account.get'].parse(input)).toEqual(input);
	expect(
		pdfgenEndpointSchemas['account.get'].output.parse(data).data.usage.used,
	).toBe(42);
	expect(
		pdfgenEndpointOutputSchemas['account.get'].parse(data).data.usage.used,
	).toBe(42);
});
