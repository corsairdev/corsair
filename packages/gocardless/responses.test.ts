import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gocardlessEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://developer.gocardless.com/docs/api-reference/ (204 represented by its status receipt)
// Credential values are replaced. Keep multiple examples for the same operation.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(133));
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

it('preserves string FX amounts after payment creation', () => {
	const schema = outputs['payment.create'];
	const response = schema.parse(
		examples.find((e) => e.op === 'payment.create')!.body,
	);
	response.payments.fx.fx_amount = '19.75';
	expect(schema.parse(response).payments.fx.fx_amount).toBe('19.75');
});
