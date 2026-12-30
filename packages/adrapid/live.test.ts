import { createCorsair } from 'corsair/core';
import { adrapid } from './index';

const key = process.env.ADRAPID_API_KEY;

describe('adrapid live', () => {
	const run = key ? it : it.skip;

	run('reads the API version', async () => {
		const secret = process.env.ADRAPID_API_KEY;
		if (!secret) return;
		const result = await createCorsair({
			plugins: [adrapid({ key: secret })],
		}).adrapid.api.system.info({});
		expect(result.version.length).toBeGreaterThan(0);
	});
});

if (!key) console.warn('ADRAPID_API_KEY is unset; live call skipped');
