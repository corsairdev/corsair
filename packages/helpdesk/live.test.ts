import { createCorsair } from 'corsair/core';
import { helpdesk } from './index';

const key = process.env.HELPDESK_API_KEY;

describe('helpdesk live', () => {
	const run = key ? it : it.skip;

	run('lists licenses', async () => {
		const secret = process.env.HELPDESK_API_KEY;
		if (!secret) return;
		const result = await createCorsair({
			plugins: [helpdesk({ key: secret })],
		}).helpdesk.api.licenses.list({});
		expect(Array.isArray(result.licenses)).toBe(true);
	});
});

if (!key) console.warn('HELPDESK_API_KEY is unset; live call skipped');
