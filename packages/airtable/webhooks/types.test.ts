import { verifyAirtableWebhookSignature } from './types';

describe('verifyAirtableWebhookSignature', () => {
	it('trusts a Hub-verified request without a secret', () => {
		const result = verifyAirtableWebhookSignature(
			{ payload: {}, headers: {}, hubVerified: true },
			'',
		);
		expect(result).toEqual({ valid: true });
	});
});
