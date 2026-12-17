import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cashfreeEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://www.cashfree.com/docs/openapi/payments/v2026-01-01.yaml and Cashfree Payouts v2
// Credential values are replaced. Keep multiple examples for the same operation.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(140));
it.each(examples)('parses $op response %#', ({ op, body }) => {
	const result = outputs[op].safeParse(body);
	if (!result.success)
		throw new Error(
			result.error.issues
				.map((issue) => issue.path.join('.') + ' ' + issue.code)
				.join(', '),
		);
	expect(result.success).toBe(true);
});
