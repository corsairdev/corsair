import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { salesloft } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER): Salesloft's signature header goes,
// and `x-salesloft-event` stays, so a retry still routes to its event.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-salesloft-event': 'person_updated',
	'x-salesloft-signature': 'a'.repeat(40),
};
const kept = (headers: Record<string, string>) =>
	Object.fromEntries(
		Object.entries(headers).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
	);

it('drops the signature and keeps the event header on a Hub retry', () => {
	expect(kept(original)).toEqual({
		'content-type': 'application/json',
		'x-salesloft-event': 'person_updated',
	});
});

it.each([
	['person_updated', 'person.updated', { id: 1, title: 'VP of Sales' }],
	['task_completed', 'task.completed', { id: 1, current_state: 'completed' }],
	[
		'cadence_membership_created',
		'cadenceMembership.created',
		{ id: 1, currently_on_cadence: true },
	],
	[
		'meeting_booked',
		'meeting.booked',
		{ id: 1, title: 'Intro call', status: 'booked' },
	],
	[
		'bulk_job_completed',
		'bulkJob.completed',
		{ id: 211, state: 'done', processed: 2 },
	],
])(
	'routes a Hub retry of %s that carries no signature header',
	async (event, action, body) => {
		// success means the handler parsed the record; processWebhook answers with the status only.
		const result = await processWebhook(
			createCorsair({ plugins: [salesloft()] }),
			kept({ ...original, 'x-salesloft-event': event }),
			JSON.stringify(body),
			undefined,
			{ plugin: 'salesloft', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'salesloft',
			action,
			response: { success: true },
		});
	},
);
