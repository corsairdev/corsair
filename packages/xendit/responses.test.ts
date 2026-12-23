import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { xenditEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://docs.xendit.co/llms.txt
// Credential values are replaced. Keep multiple examples for the same operation.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(56));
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

it('preserves the provider checkout link on session creation and lookup', () => {
	for (const op of [
		'session.createSession',
		'session.getSessionById',
	] as const) {
		const body = examples.find((e) => e.op === op)!.body;
		expect(outputs[op].parse(body).payment_link_url).toBe(
			'https://xen.to/kGxPCi60',
		);
	}
});
it('accepts the capture amount failure code with and without the spec padding', () => {
	for (const op of [
		'paymentRequest.getPaymentRequest',
		'paymentToken.getPaymentToken',
	] as const) {
		for (const failure_code of [
			'CAPTURE_AMOUNT_EXCEEDED',
			'CAPTURE_AMOUNT_EXCEEDED ',
		]) {
			expect(outputs[op].parse({ failure_code }).failure_code).toBe(
				failure_code,
			);
		}
	}
});
