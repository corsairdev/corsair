import { PaystackSchema } from './schema';

describe('PaystackSchema', () => {
	it('stores no Paystack payloads', () => {
		expect(PaystackSchema.entities).toEqual({});
		expect(PaystackSchema.version).toBe('1.0.0');
	});
});
