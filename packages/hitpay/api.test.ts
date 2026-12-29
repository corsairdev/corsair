import { createCorsair } from 'corsair/core';
import { hitpay } from './index';

const key = process.env.HITPAY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping HitPay live tests. Set HITPAY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('HitPay live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [hitpay({ key, environment: 'sandbox' })],
		});
		const result = await corsair.hitpay.api.account.getStatus({});
		expect('verification' in result && result.verification).toBeDefined();
	});
});
