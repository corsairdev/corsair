import { createCorsair } from 'corsair/core';
import { ZeroBounceEndpointOutputSchemas as Outputs } from './endpoints/types';
import { zerobounce } from './index';

// Live smoke tests. They run only with a real key and spend no credits: the
// validations use ZeroBounce's sandbox addresses, and the other calls are free
// (credits, usage, filters, inbox test reads, the S3 listing and Warmup
// refusals). Every answer goes through the
// operation's output schema before an assertion reads it. The one write adds a
// block rule and deletes it again.
const apiKey = process.env.ZEROBOUNCE_API_KEY;
const describeIfKey = apiKey ? describe : describe.skip;

if (!apiKey) {
	// A skipped run must not read as a pass.
	console.warn('ZEROBOUNCE_API_KEY is not set: live tests skipped');
}

describeIfKey('ZeroBounce live API', () => {
	const corsair = createCorsair({ plugins: [zerobounce({ key: apiKey })] });
	const api = corsair.zerobounce.api;

	it('reads the credit balance', async () => {
		const parsed = Outputs.getCredits.parse(await api.account.getCredits({}));
		expect(Number(parsed.Credits)).toBeGreaterThanOrEqual(0);
	}, 30_000);

	it('reads usage for a date range', async () => {
		const parsed = Outputs.getUsage.parse(
			await api.account.getUsage({
				start_date: '2026-12-01',
				end_date: '2026-12-09',
			}),
		);
		expect(typeof parsed.total).toBe('number');
	}, 30_000);

	it('validates sandbox addresses one at a time', async () => {
		const valid = Outputs.validate.parse(
			await api.validation.validate({
				email: 'valid@example.com',
				ip_address: '99.110.204.1',
			}),
		);
		expect(valid.status).toBe('valid');

		const disposable = Outputs.validate.parse(
			await api.validation.validate({ email: 'disposable@example.com' }),
		);
		expect(disposable).toMatchObject({
			status: 'do_not_mail',
			sub_status: 'disposable',
		});
	}, 120_000);

	it('validates a sandbox batch', async () => {
		const parsed = Outputs.validateBatch.parse(
			await api.validation.validateBatch({
				email_batch: [
					{ email_address: 'valid@example.com', ip_address: '1.1.1.1' },
					{ email_address: 'invalid@example.com' },
				],
				timeout: 30,
			}),
		);
		expect(parsed.email_batch.map((r) => r.status).sort()).toEqual([
			'invalid',
			'valid',
		]);
	}, 120_000);

	it('adds and deletes a block rule', async () => {
		// A per-run domain, so the test never touches a rule it did not make.
		const rule = {
			rule: 'block',
			target: 'domain',
			value: `run-${Date.now().toString(36)}.corsairplugintest.com`,
		} as const;
		// The add sits inside the try: if ZeroBounce saves the rule but the
		// response is lost, the delete still runs.
		try {
			const added = Outputs.addFilter.parse(await api.filters.add(rule));
			expect(added.success).toBe(true);
			Outputs.listFilters.parse(await api.filters.list({}));
		} finally {
			const deleted = Outputs.deleteFilter.parse(
				await api.filters.delete(rule),
			);
			expect(deleted.message).toMatch(/successfully deleted|does not exist/i);
		}
	}, 60_000);

	it('reads inbox test types, providers and tests', async () => {
		const types = Outputs.listInboxTestTypes.parse(
			await api.inboxTests.listTypes({}),
		);
		expect(types.testTypes.length).toBeGreaterThan(0);
		Outputs.listInboxProviders.parse(await api.inboxTests.listProviders({}));
		Outputs.listInboxTests.parse(await api.inboxTests.list({ page_size: 5 }));
	}, 60_000);

	it('reads the inbox test webhook URL', async () => {
		Outputs.getInboxWebhook.parse(await api.inboxTests.getWebhook({}));
	}, 30_000);

	// The test account has no S3 credentials saved, so ZeroBounce refuses the
	// listing with its documented 404; this checks the route and the message.
	it('reports missing S3 credentials with ZeroBounce’s message', async () => {
		await expect(api.s3Files.list({})).rejects.toThrow(/credentials|S3|AWS/i);
	}, 30_000);

	// No ZeroBounce ONE subscription here: a Warmup call without the Warmup
	// key fails before any request, and a wrong Warmup key gets the Warmup
	// API's own 401.
	it('fails Warmup calls cleanly without, then with a wrong, Warmup key', async () => {
		await expect(api.warmupSeeds.count({})).rejects.toThrow(/Warmup API key/);
		const wrong = createCorsair({
			plugins: [
				zerobounce({ key: apiKey, warmupKey: 'not-a-real-warmup-key' }),
			],
		});
		await expect(wrong.zerobounce.api.warmupSeeds.count({})).rejects.toThrow(
			/401/,
		);
	}, 30_000);
});
