import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { snyk } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them: X-Hub-Signature is dropped, X-Snyk-Event stays.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const ORG = 'a04d9cbd-ae6e-44af-b573-0556b0ad4bd2';

function retryHeaders(event: string, body: string) {
	const original = {
		'content-type': 'application/json',
		'user-agent': 'Snyk-Webhooks/044aadd',
		'x-snyk-event': event,
		'x-snyk-transport-id': '998fe884-18a0-45db-8ae0-e379eea3bc0a',
		'x-snyk-timestamp': '2020-09-25T15:27:53Z',
		'x-hub-signature': `sha256=${createHmac('sha256', 'hub-checked-secret').update(body).digest('hex')}`,
	};
	return Object.fromEntries(
		Object.entries(original).filter(
			([name]) => !HUB_UNSTORED_HEADER.test(name),
		),
	);
}

it.each([
	[
		'webhooks.pinged',
		'ping/v0',
		{ webhookId: 'd3cf26b3-2d77-497b-bce2-23b33cc15362' },
	],
	[
		'projects.snapshotCreated',
		'project_snapshot/v0',
		{
			project: {
				id: 'af137b96-6966-46c1-826b-2e79ac49bbd9',
				name: 'snyk/goof',
			},
			org: { id: ORG, name: 'My Org' },
			group: { id: 'a060a49f-636e-480f-9e14-38e773b2a97f', name: 'ACME Inc.' },
			newIssues: [],
			removedIssues: [],
		},
	],
])(
	'routes a Hub retry of %s that carries no signature header',
	async (action, event, payload) => {
		const body = JSON.stringify(payload);
		const headers = retryHeaders(event, body);
		expect(Object.keys(headers)).not.toContain('x-hub-signature');
		const result = await processWebhook(
			createCorsair({ plugins: [snyk()] }),
			headers,
			body,
			undefined,
			{ plugin: 'snyk', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'snyk',
			action,
			response: { success: true },
		});
	},
);
