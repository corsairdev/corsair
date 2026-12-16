import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { smartrecruiters } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

function retryHeaders(eventName: string) {
	const original = {
		'content-type': 'application/json',
		'event-id': '9b1f7c2e-1d2a-4c3b-8e4f-5a6b7c8d9e0f',
		'event-name': eventName,
		'event-version': 'v201910',
		link: '<https://api.smartrecruiters.com/candidates/cid/jobs/jid>; rel=self',
		'smartrecruiters-signature': `v1=${'a'.repeat(64)}`,
		'smartrecruiters-timestamp': '1796660000',
	};
	return Object.fromEntries(
		Object.entries(original).filter(
			([name]) => !HUB_UNSTORED_HEADER.test(name),
		),
	);
}

it('drops the signature but keeps the event headers the plugin routes on', () => {
	const headers = retryHeaders('application.created');
	expect(headers).not.toHaveProperty('smartrecruiters-signature');
	expect(headers).toMatchObject({
		'event-name': 'application.created',
		'smartrecruiters-timestamp': '1796660000',
	});
});

it.each([
	[
		'applications.created',
		'application.created',
		{ job_id: 'jid', candidate_id: 'cid', application_id: 'aid' },
	],
	['jobs.statusUpdated', 'job.status.updated', { id: 'jid' }],
	[
		'offerApprovals.approved',
		'offer.approval.approved',
		{ approval_id: 'ap', job_id: 'jid', candidate_id: 'cid', offer_id: 'of' },
	],
	[
		'onboarding.processStarted',
		'onboarding.process.started',
		{ onboarding_process_id: 'op', new_hire_id: 'nh' },
	],
])(
	'routes a Hub retry of %s that carries no signature headers',
	async (action, eventName, body) => {
		for (const plugin of ['smartrecruiters', undefined]) {
			const result = await processWebhook(
				createCorsair({ plugins: [smartrecruiters()] }),
				retryHeaders(eventName),
				JSON.stringify(body),
				undefined,
				{ ...(plugin ? { plugin } : {}), hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'smartrecruiters',
				action,
				response: { success: true },
			});
		}
	},
);
