import { randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { MailmanApiEndpointInputs } from './index';
import { mailmanapi } from './index';

// The real API. A test key is free and needs no account:
//   curl -X POST https://mailmanapi.com/v1/test-keys
// Nothing is printed, mailed or charged with it.
const key = process.env.MAILMANAPI_API_KEY ?? '';
const enabled = key.startsWith('mm_test_');
if (!enabled)
	console.warn(
		'Skipping the live MailmanAPI calls. Set MAILMANAPI_API_KEY to a test key (mm_test_) to run them.',
	);
const docs: {
	apiExamples: {
		'mail.create': { args: MailmanApiEndpointInputs['mailCreate'] };
	};
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live calls with a test key', () => {
	const { api } = createCorsair({
		plugins: [mailmanapi({ key, permissions: { mode: 'open' } })],
	}).mailmanapi;
	const letter = {
		...docs.apiExamples['mail.create'].args,
		idempotency_key: randomUUID(),
	};

	it('prices, drafts and reads a letter, and a repeat makes no second one', async () => {
		const quote = await api.quotes.create({
			product: 'letter',
			service: 'certified_err',
			pages: 1,
		});
		expect(quote.total_cents).toBeGreaterThan(0);

		const draft = await api.mail.create(letter);
		expect(draft).toMatchObject({ mode: 'test', state: 'draft' });
		expect(draft.approval_url).toMatch(
			/^https:\/\/mailmanapi\.com\/l\/mp_\w+\/approve\?t=/,
		);
		const again = await api.mail.create(letter);
		expect(again.id).toBe(draft.id);

		const piece = await api.mail.get({ id: draft.id });
		expect(piece.approval_url).toBe(draft.approval_url);
	}, 60_000);
});
