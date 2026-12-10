import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { voiceflow } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'svix-id': 'msg_2ZxQ9',
	'svix-timestamp': '1779807753',
	'svix-signature': 'v1,UmV0cmllZCBkZWxpdmVyeSBzaWduYXR1cmU=',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it.each([
	[
		'sessions.ended',
		{
			type: 'runtime.session.end',
			data: {
				projectID: '69f9fa36eeb8f50e7cfd2d5f',
				sessionID: '6a15b6093f95e60007ec4e04',
				userID: 'g4dq75wr6asov6z571860xg0',
				endReason: 'Session ended due to inactivity timeout',
			},
			resource: 'project-69f9fa36eeb8f50e7cfd2d5f',
			time: 1779808653433,
		},
	],
	[
		'environments.published',
		{
			type: 'organization.project.environment.published',
			data: {
				organizationID: 'LVkmPy8AE2',
				projectID: '6a16f4549e4196323d8a49b9',
			},
			resource: 'organization-LVkmPy8AE2',
			time: 1779889237608,
		},
	],
])(
	'routes a Hub retry of %s that carries no signature header',
	async (action, body) => {
		expect(retryHeaders).not.toHaveProperty('svix-signature');
		const result = await processWebhook(
			createCorsair({ plugins: [voiceflow()] }),
			retryHeaders,
			JSON.stringify(body),
			undefined,
			{ plugin: 'voiceflow', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'voiceflow',
			action,
			response: { success: true },
		});
	},
);
