import { verifyNotionWebhookSignature } from './types';

describe('verifyNotionWebhookSignature', () => {
	it('trusts a Hub-verified request without a secret', () => {
		const result = verifyNotionWebhookSignature(
			{ payload: {}, headers: {}, hubVerified: true },
			'',
		);
		expect(result).toEqual({ valid: true });
	});
});
