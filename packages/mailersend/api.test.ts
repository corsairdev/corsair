import { createCorsair } from 'corsair/core';
import { mailersend } from './index';

const key = process.env.MAILERSEND_API_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping MailerSend live tests. Set MAILERSEND_API_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('MailerSend live', () => {
	it('reads the API quota of the account', async () => {
		const api = createCorsair({ plugins: [mailersend({ key })] }).mailersend
			.api;
		const result = await api.apiQuota.get({});
		expect(result).toBeDefined();
		// The request's own timeout is 60 s, past Jest's 30 s default.
	}, 90_000);
});
