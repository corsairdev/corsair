import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { meshy } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them. Meshy's secret header is one of them; the user ID and
// payload version headers are kept.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'meshy-webhook-version': 'v2',
	'user-agent': 'MeshyAPIWebhook/1.0.0',
	'x-meshy-api-webhook-secret-key': 'meshy-webhook-secret-for-tests-0001',
	'x-meshy-api-webhook-user-id': '7f3c2a10-5b4e-4d8a-9c61-2e0f8b9d4a37',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

// https://docs.meshy.ai/api/v2/webhooks#deliveries: the v2 body, with each delivered status.
const task = {
	id: '018a210d-8ba4-705c-b111-1f1776f7f578',
	type: 'image-to-3d',
	progress: 100,
	created_at: 1791846275575,
	started_at: 1791846275578,
	finished_at: 1791846334536,
	expires_at: 1792105534536,
	preceding_tasks: 0,
	consumed_credits: 30,
	task_error: null,
	input: {
		image_url: 'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
		texture_model: 'meshy-7',
	},
	output: null,
};

it('drops the secret header and keeps the routing headers', () => {
	expect(Object.keys(retryHeaders)).toEqual([
		'content-type',
		'meshy-webhook-version',
		'user-agent',
		'x-meshy-api-webhook-user-id',
	]);
});

it.each([
	['tasks.inProgress', 'IN_PROGRESS'],
	['tasks.succeeded', 'SUCCEEDED'],
	['tasks.failed', 'FAILED'],
	['tasks.canceled', 'CANCELED'],
])(
	'routes a Hub retry of %s that carries no secret header',
	async (action, status) => {
		const result = await processWebhook(
			createCorsair({ plugins: [meshy()] }),
			retryHeaders,
			JSON.stringify({ ...task, status }),
			undefined,
			{ plugin: 'meshy', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'meshy',
			action,
			response: { success: true },
		});
	},
);
