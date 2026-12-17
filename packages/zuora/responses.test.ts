import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { zuoraEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://developer.zuora.com/_bundle/v1-api-reference/api.yaml?download
// Credential values are replaced. Keep multiple examples for the same operation.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(688));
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

it('keeps payment method IDs without exposing holder, bank or device details', () => {
	const output = outputs['accounts.getAccountPaymentMethods'].parse({
		success: true,
		ach: [
			{
				id: 'bank',
				bankABACode: 'private',
				bankAccountName: 'private',
				accountHolderInfo: { addressLine1: 'private', phone: 'private' },
			},
		],
		creditcard: [
			{
				id: 'card',
				identityNumber: 'private',
				bankIdentificationNumber: 'private',
				expirationMonth: 1,
				expirationYear: 2030,
				accountHolderInfo: { accountHolderName: 'private', zipCode: 'private' },
				ipAddress: 'private',
				deviceSessionId: 'private',
			},
		],
	});
	expect(output).toEqual({
		success: true,
		ach: [{ id: 'bank' }],
		creditcard: [{ id: 'card' }],
	});
});
