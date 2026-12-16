import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { smartrecruiters } from './index';
import {
	matchSmartRecruitersWebhook,
	verifySmartRecruitersSignature,
} from './webhooks';

// The worked example on SmartRecruiters' "Generate secret key for a webhook
// subscription" reference page (developers.smartrecruiters.com/reference/subscriptionsgeneratesecretkey-1).
const DOCS = {
	secret: 'HeBVky2bccvvkcXPimH8c',
	body: '{"job_id":"jid","candidate_id":"cid"}',
	headers: {
		'content-type': 'application/json',
		'smartrecruiters-signature':
			'v1=2e9291f10d44ca10204a4cd81b05d73b6a316b2b605d4e2e0e0b37b40198ce1f',
		'smartrecruiters-timestamp': '1574080897',
		'event-id': '123',
		link: '<http://smartrecruiters.com/endpoint>; rel=self',
		'event-name': 'application.created',
		'event-version': 'v201910',
	},
};

const NOW = 1_796_660_000;

function signed(
	body: string,
	keys: string[],
	headers: Record<string, string> = {},
	timestamp = String(NOW),
): Record<string, string> {
	const base = {
		'content-type': 'application/json',
		'event-id': 'e-1',
		'event-name': 'application.created',
		'event-version': 'v201910',
		link: '<https://api.smartrecruiters.com/candidates/cid/jobs/jid>; rel=self',
		...headers,
	};
	const tail = [
		base['event-id'],
		base['event-name'],
		base['event-version'],
		base.link,
	].join('.');
	const signature = keys
		.map(
			(key) =>
				`v1=${createHmac('sha256', key).update(`${timestamp}.${body}.${tail}`).digest('hex')}`,
		)
		.join(';');
	return {
		...base,
		'smartrecruiters-timestamp': timestamp,
		'smartrecruiters-signature': signature,
	};
}

const BODY = '{"job_id":"jid","candidate_id":"cid","application_id":"aid"}';

beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(NOW * 1000);
});
afterEach(() => jest.restoreAllMocks());

describe('SmartRecruiters webhook signature', () => {
	it("verifies the docs' worked example (v1 HMAC-SHA256 of timestamp.body.event-id.event-name.event-version.link)", () => {
		jest.spyOn(Date, 'now').mockReturnValue(1574080897 * 1000);
		expect(
			verifySmartRecruitersSignature(
				{ headers: DOCS.headers, rawBody: DOCS.body },
				DOCS.secret,
			),
		).toBe(true);
		expect(
			verifySmartRecruitersSignature(
				{ headers: DOCS.headers, rawBody: DOCS.body.replace('jid', 'other') },
				DOCS.secret,
			),
		).toBe(false);
		expect(
			verifySmartRecruitersSignature(
				{
					headers: { ...DOCS.headers, 'event-name': 'candidate.created' },
					rawBody: DOCS.body,
				},
				DOCS.secret,
			),
		).toBe(false);
	});

	it('refuses a timestamp more than five minutes away', () => {
		const stale = signed(BODY, ['key-a'], {}, String(NOW - 301));
		expect(
			verifySmartRecruitersSignature(
				{ headers: stale, rawBody: BODY },
				'key-a',
			),
		).toBe(false);
		const fresh = signed(BODY, ['key-a'], {}, String(NOW - 299));
		expect(
			verifySmartRecruitersSignature(
				{ headers: fresh, rawBody: BODY },
				'key-a',
			),
		).toBe(true);
	});

	it('accepts any v1 segment of a multi-signature header (key rotation)', () => {
		const headers = signed(BODY, ['old-key', 'new-key']);
		expect(
			verifySmartRecruitersSignature({ headers, rawBody: BODY }, 'new-key'),
		).toBe(true);
		expect(
			verifySmartRecruitersSignature({ headers, rawBody: BODY }, 'old-key'),
		).toBe(true);
		expect(
			verifySmartRecruitersSignature({ headers, rawBody: BODY }, 'other-key'),
		).toBe(false);
	});
});

describe('SmartRecruiters notifications', () => {
	it('accepts a signed application.created and answers 202 with the event headers', async () => {
		const { webhooks } = createCorsair({
			plugins: [smartrecruiters({ webhookSecret: 'key-a' })],
		}).smartrecruiters;
		const headers = signed(BODY, ['key-a']);
		await expect(
			webhooks.applications.created.handler({
				headers,
				rawBody: BODY,
				payload: JSON.parse(BODY),
			}),
		).resolves.toEqual({
			success: true,
			statusCode: 202,
			data: {
				job_id: 'jid',
				candidate_id: 'cid',
				application_id: 'aid',
				event: {
					name: 'application.created',
					version: 'v201910',
					id: 'e-1',
					link: '<https://api.smartrecruiters.com/candidates/cid/jobs/jid>; rel=self',
				},
			},
		});
	});

	it('takes the keys of two subscriptions, each signing with its own secret (X13)', async () => {
		const corsair = createCorsair({
			plugins: [
				smartrecruiters({ webhookSecret: 'jobs-sub-key\ncandidates-sub-key' }),
			],
		});
		const fromJobs = await processWebhook(
			corsair,
			signed('{"id":"job-1"}', ['jobs-sub-key'], {
				'event-name': 'job.created',
			}),
			'{"id":"job-1"}',
		);
		expect(fromJobs).toMatchObject({
			plugin: 'smartrecruiters',
			action: 'jobs.created',
			response: { success: true },
		});
		const fromCandidates = await processWebhook(
			corsair,
			signed('{"id":"cand-1"}', ['candidates-sub-key'], {
				'event-name': 'candidate.updated',
			}),
			'{"id":"cand-1"}',
		);
		expect(fromCandidates).toMatchObject({
			action: 'candidates.updated',
			response: { success: true },
		});
		const unknownKey = await processWebhook(
			corsair,
			signed('{"id":"cand-1"}', ['someone-elses-key'], {
				'event-name': 'candidate.updated',
			}),
			'{"id":"cand-1"}',
		);
		expect(unknownKey).toMatchObject({
			action: 'candidates.updated',
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses an unsigned notification unless Hub verified it', async () => {
		const { webhooks } = createCorsair({
			plugins: [smartrecruiters()],
		}).smartrecruiters;
		const headers = {
			'event-name': 'candidate.deleted',
			'smartrecruiters-timestamp': String(NOW),
		};
		await expect(
			webhooks.candidates.deleted.handler({
				headers,
				rawBody: '{"id":"c"}',
				payload: { id: 'c' },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhooks.candidates.deleted.handler({
				headers,
				rawBody: '{"id":"c"}',
				payload: { id: 'c' },
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			success: true,
			data: { id: 'c', event: { name: 'candidate.deleted' } },
		});
	});

	it('reads the body leniently: extra fields stay, a missing id is not an error', async () => {
		const { webhooks } = createCorsair({
			plugins: [smartrecruiters()],
		}).smartrecruiters;
		await expect(
			webhooks.offers.created.handler({
				headers: { 'event-name': 'offer.created' },
				rawBody: '{"job_id":"j","addedLater":{"x":1}}',
				payload: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			success: true,
			data: {
				job_id: 'j',
				addedLater: { x: 1 },
				event: { name: 'offer.created' },
			},
		});
	});

	it('claims only known event names that carry the SmartRecruiters timestamp', () => {
		expect(
			matchSmartRecruitersWebhook({ headers: signed(BODY, ['k']), body: {} }),
		).toBe(true);
		expect(
			matchSmartRecruitersWebhook({
				headers: {
					'event-name': 'application.exploded',
					'smartrecruiters-timestamp': '1',
				},
				body: {},
			}),
		).toBe(false);
		expect(
			matchSmartRecruitersWebhook({
				headers: { 'event-name': 'job.created' },
				body: {},
			}),
		).toBe(false);
	});
});

describe('SmartRecruiters subscription activation', () => {
	it('echoes X-Hook-Secret in a 200 response header on the plugin route', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [smartrecruiters()] }),
			{ 'x-hook-secret': 'f3c1e0d2-activation' },
			'',
			undefined,
			{ plugin: 'smartrecruiters' },
		);
		expect(result).toMatchObject({
			plugin: 'smartrecruiters',
			action: 'subscriptions.activation',
			response: { success: true },
			responseHeaders: { 'X-Hook-Secret': 'f3c1e0d2-activation' },
		});
	});

	it('leaves a bare X-Hook-Secret to a route that names the plugin (Asana uses it too)', () => {
		expect(
			matchSmartRecruitersWebhook({
				headers: { 'x-hook-secret': 'abc' },
				body: {},
			}),
		).toBe(false);
	});

	it('refuses an X-Hook-Secret that would split the response header', async () => {
		const { webhooks } = createCorsair({
			plugins: [smartrecruiters()],
		}).smartrecruiters;
		await expect(
			webhooks.subscriptions.activation.handler({
				headers: { 'x-hook-secret': 'abc\r\nSet-Cookie: x=1' },
				payload: {},
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});
});
