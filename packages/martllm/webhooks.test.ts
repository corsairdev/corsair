import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { martllm, martllmWebhookSchemas } from './index';
import { TOLERANCE_SECONDS, verify, webhookContract } from './webhooks';

const secret = 'whsec_unit';
const jobId = '0b9c7d4e-3f1a-4c2b-9e8d-7a6f5e4d3c2b';
const succeeded = {
	id: jobId,
	object: 'media.job',
	kind: 'video',
	model: 'vidu/viduq3-turbo-text-to-video',
	status: 'succeeded',
	created: 1798000000,
	results: [
		{
			artifact_index: 0,
			url: `https://api.martllm.com/v1/media/artifacts/${jobId}/0`,
			content_type: 'video/mp4',
			duration_seconds: 5,
		},
	],
	usage: { cost_usd: 0.2, cost_usdc: '200000' },
	callback: { status: 'pending', attempts: 0 },
};
const failed = {
	...succeeded,
	status: 'failed',
	results: [],
	usage: { cost_usd: 0 },
	error: { type: 'provider_error', message: 'Every offer failed.' },
};

// What MartLLM's webhook package sends (api/internal/webhook: Sign, post).
function signed(body: string, status: string, at = Date.now(), key = secret) {
	const t = String(Math.floor(at / 1000));
	const v1 = createHmac('sha256', key).update(`${t}.${body}`).digest('hex');
	return {
		'martllm-signature': `t=${t},v1=${v1}`,
		'uberllm-signature': `t=${t},v1=${v1}`,
		'martllm-event': `job.${status}`,
		'martllm-event-id': `${jobId}:${status}`,
		'content-type': 'application/json',
	};
}
const raw = JSON.stringify(succeeded);
const request = (headers: Record<string, string>, rawBody = raw) => ({
	headers,
	rawBody,
	query: {},
	url: '',
});

it('accepts a real delivery and names its event', () => {
	const headers = signed(raw, 'succeeded');
	expect(webhookContract.verify(request(headers), secret)).toBe(true);
	expect(webhookContract.eventName(request(headers))).toBe('jobs.succeeded');
	const body = JSON.stringify(failed);
	expect(webhookContract.eventName(request(signed(body, 'failed'), body))).toBe(
		'jobs.failed',
	);
	expect(
		martllmWebhookSchemas['jobs.succeeded'].payload.parse(succeeded),
	).toMatchObject({
		usage: { cost_usd: 0.2 },
	});
});

it('names no event without the event header', () => {
	const { 'martllm-event': _event, ...without } = signed(raw, 'succeeded');
	expect(webhookContract.eventName(request(without))).toBeNull();
});

it('refuses forged, changed, old and malformed deliveries', () => {
	const headers = signed(raw, 'succeeded');
	expect(verify(headers, raw, 'another-secret')).toBe(false);
	expect(verify(headers, raw.replace('0.2', '0.0'), secret)).toBe(false);
	expect(verify(headers, raw, '')).toBe(false);
	const old = Date.now() - (TOLERANCE_SECONDS + 5) * 1000;
	expect(verify(signed(raw, 'succeeded', old), raw, secret)).toBe(false);
	expect(verify({ 'martllm-signature': 'v1=abc' }, raw, secret)).toBe(false);
	expect(
		verify(
			{ 'martllm-signature': `t=${Math.floor(Date.now() / 1000)}` },
			raw,
			secret,
		),
	).toBe(false);
	// Two signature headers that differ only in case are ambiguous: refused.
	expect(
		verify(
			{ ...headers, 'MartLLM-Signature': headers['martllm-signature'] },
			raw,
			secret,
		),
	).toBe(false);
});

it('takes any of several v1 values (a rotated secret)', () => {
	const headers = signed(raw, 'succeeded');
	const both = `${headers['martllm-signature']},v1=${'0'.repeat(64)}`;
	expect(verify({ 'martllm-signature': both }, raw, secret)).toBe(true);
});

it('refuses an event header that disagrees with the job', () => {
	const headers = {
		...signed(raw, 'succeeded'),
		'martllm-event': 'job.failed',
	};
	expect(webhookContract.eventName(request(headers))).toBeNull();
	const running = JSON.stringify({ ...succeeded, status: 'running' });
	expect(
		webhookContract.eventName(request(signed(running, 'running'), running)),
	).toBeNull();
});

it('dispatches a signed delivery to the stored account and refuses a wrong secret', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'martllm');
		const after = jest.fn();
		const client = createCorsair({
			plugins: [martllm({ webhookHooks: { jobs: { succeeded: { after } } } })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.martllm;
		await account.keys.issue_new_dek();
		const deliver = () =>
			processWebhook(client, signed(raw, 'succeeded'), raw, {});
		expect((await deliver()).response?.success).toBe(false);
		await account.keys.set_webhook_secret('another-secret');
		expect((await deliver()).response?.success).toBe(false);
		expect(after).not.toHaveBeenCalled();
		await account.keys.set_webhook_secret(secret);
		expect(await deliver()).toMatchObject({
			plugin: 'martllm',
			action: 'jobs.succeeded',
			response: { success: true },
		});
		expect(after.mock.calls[0]?.[1].data).toMatchObject({
			id: jobId,
			status: 'succeeded',
			usage: { cost_usd: 0.2 },
		});
		// A body changed after signing is refused.
		const changed = raw.replace('"cost_usd":0.2', '"cost_usd":0');
		expect(
			(await processWebhook(client, signed(raw, 'succeeded'), changed, {}))
				.response?.success,
		).toBe(false);
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

it.each(['succeeded', 'failed', 'canceled', 'expired'])(
	'accepts a Hub-verified %s delivery',
	async (status) => {
		const app = createCorsair({ plugins: [martllm()] });
		const body = JSON.stringify({ ...failed, status });
		await expect(
			processWebhook(app, signed(body, status), body, undefined, {
				plugin: 'martllm',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: `jobs.${status}`,
			response: { success: true },
		});
	},
);
