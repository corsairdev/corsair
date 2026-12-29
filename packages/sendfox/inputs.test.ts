import {
	TransactionalSendBatchInput,
	TransactionalSendInput,
} from './endpoints/inputs';

const base = {
	from: 'onboarding@sendfoxmail.com',
	subject: 'Hi',
	text: 'Hello',
};
const addresses = (n: number) =>
	Array.from({ length: n }, (_, i) => `person${i}@example.com`);

describe('transactional send inputs', () => {
	it('accepts up to 10 addresses across to, cc and bcc', () => {
		expect(
			TransactionalSendInput.safeParse({
				...base,
				to: addresses(6),
				cc: addresses(2),
				bcc: addresses(2),
			}).success,
		).toBe(true);
	});

	it('rejects more than 10 addresses across to, cc and bcc', () => {
		expect(
			TransactionalSendInput.safeParse({
				...base,
				to: addresses(10),
				cc: addresses(1),
			}).success,
		).toBe(false);
		expect(
			TransactionalSendBatchInput.safeParse({
				emails: [{ ...base, to: addresses(9), bcc: addresses(2) }],
			}).success,
		).toBe(false);
	});

	it('keeps idempotency keys between 1 and 256 characters', () => {
		const send = { ...base, to: addresses(1) };
		expect(TransactionalSendInput.safeParse(send).success).toBe(true);
		expect(
			TransactionalSendInput.safeParse({
				...send,
				idempotencyKey: 'x'.repeat(256),
			}).success,
		).toBe(true);
		expect(
			TransactionalSendInput.safeParse({
				...send,
				idempotencyKey: 'x'.repeat(257),
			}).success,
		).toBe(false);
		expect(
			TransactionalSendInput.safeParse({ ...send, idempotencyKey: '' }).success,
		).toBe(false);
		expect(
			TransactionalSendBatchInput.safeParse({
				idempotencyKey: 'x'.repeat(257),
				emails: [send],
			}).success,
		).toBe(false);
		expect(
			TransactionalSendBatchInput.safeParse({
				emails: [{ ...send, idempotency_key: 'x'.repeat(257) }],
			}).success,
		).toBe(false);
	});

	it('requires html or text in every email', () => {
		const noBody = {
			from: base.from,
			subject: base.subject,
			to: addresses(1),
		};
		expect(TransactionalSendInput.safeParse(noBody).success).toBe(false);
		expect(
			TransactionalSendBatchInput.safeParse({ emails: [noBody] }).success,
		).toBe(false);
		expect(
			TransactionalSendInput.safeParse({ ...noBody, html: '<p>Hi</p>' })
				.success,
		).toBe(true);
	});
});
