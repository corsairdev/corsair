import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { outreach } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route on the body alone: Outreach's signature and cleanup token headers are
// both dropped. The test also replays with no Outreach header at all.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'outreach-webhook-signature': 'a'.repeat(64),
	'outreach-webhook-cleanup-token': 'eyJhbGciOiJSUzI1NiJ9.e30.c2lnbmF0dXJl',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('drops both Outreach headers on a Hub retry', () => {
	expect(retryHeaders).toEqual({ 'content-type': 'application/json' });
});

it.each([
	[
		'task.completed',
		{
			data: {
				type: 'task',
				id: 1,
				attributes: { completed: true, state: 'completed' },
			},
			meta: {
				deliveredAt: '2017-01-01T00:00:01',
				eventName: 'task.completed',
			},
		},
	],
	[
		'mailing.replied',
		{
			data: { type: 'mailing', id: 31, attributes: { state: 'replied' } },
			meta: {
				deliveredAt: '2026-11-30T10:00:01',
				eventName: 'mailing.replied',
			},
		},
	],
	[
		'sequenceState.finished',
		{
			data: {
				type: 'sequenceState',
				id: 12,
				attributes: { state: 'finished' },
			},
			meta: {
				deliveredAt: '2026-11-30T10:00:01',
				eventName: 'sequenceState.finished',
			},
		},
	],
	[
		'prospect.updated',
		{
			data: { type: 'prospect', id: 42, attributes: { title: 'CTO' } },
			beforeUpdate: {
				type: 'prospect',
				id: 42,
				attributes: { title: 'VP Engineering' },
			},
			meta: {
				deliveredAt: '2026-11-30T10:00:01',
				eventName: 'prospect.updated',
			},
		},
	],
])(
	'routes a Hub retry of %s that carries no signature headers',
	async (action, body) => {
		const result = await processWebhook(
			createCorsair({ plugins: [outreach()] }),
			retryHeaders,
			JSON.stringify(body),
			undefined,
			{ plugin: 'outreach', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'outreach',
			action,
			response: { success: true },
		});
	},
);
