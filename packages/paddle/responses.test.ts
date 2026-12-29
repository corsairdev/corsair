import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { paddleEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://github.com/PaddleHQ/paddle-openapi/blob/main/v1/openapi.yaml
// Credential values are replaced. Keep multiple examples for the same operation.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(119));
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

it('scrubs nested event data without dropping resource identifiers', () => {
	const page = outputs['events.list'].parse(
		examples.find((e) => e.op === 'events.list')!.body,
	);
	const data = {
		id: 'customer',
		email: 'private',
		payments: [{ card: { last4: '1234' }, id: 'payment' }],
	};
	const result = outputs['events.list'].parse({
		...page,
		data: [{ ...page.data[0], data }],
	});
	expect(result.data[0]?.data).toEqual({
		id: 'customer',
		payments: [{ id: 'payment' }],
	});
});

it('accepts imported transactions and payment changes without adjustment access', () => {
	const transactions = outputs['transactions.list'];
	const page = transactions.parse(
		examples.find((e) => e.op === 'transactions.list')!.body,
	);
	expect(
		transactions.parse({
			...page,
			data: [{ ...page.data[0], origin: 'subscription_import' }],
		}).data[0]?.origin,
	).toBe('subscription_import');
	const op = 'subscriptions.getSubscriptionUpdatePaymentMethodTransaction';
	const update = outputs[op].parse(examples.find((e) => e.op === op)!.body);
	update.data.adjustments = undefined;
	expect(outputs[op].parse(update).data.id).toBe(update.data.id);
});

it('preserves only the card availability flags in checkout settings', () => {
	for (const op of [
		'settings.getCheckoutPaymentMethod',
		'settings.updateCheckoutPaymentMethod',
	] as const) {
		const { data } = outputs[op].parse(examples.find((e) => e.op === op)!.body);
		expect(data.payment_methods.card).toEqual({
			enabled: expect.any(Boolean),
			available: expect.any(Boolean),
		});
	}
});
