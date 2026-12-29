import { createHmac } from 'node:crypto';
import type { IncidentIOContext } from './index';
import { incidentioWebhooks, matchIncidentIOWebhook } from './webhooks';
import { eventGroups } from './webhooks/events';

const key = Buffer.from('incident-test-webhook-key');
const ctx = { key: `whsec_${key.toString('base64')}` } as IncidentIOContext;

// Svix signs the exact raw bytes, including whitespace.
function headersFor(body: string, timestamp = Math.floor(Date.now() / 1000)) {
	const id = 'msg_incident_test';
	const signature = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${body}`)
		.digest('base64');
	return {
		'webhook-id': id,
		'webhook-timestamp': String(timestamp),
		'webhook-signature': `v1,${signature}`,
	};
}

const cases = Object.entries(eventGroups).flatMap(([group, events]) =>
	Object.entries(events).flatMap(([action, versions]) =>
		versions.map((eventType: string) => ({
			eventType,
			hook: incidentioWebhooks[group as keyof typeof incidentioWebhooks][
				action
			]!,
		})),
	),
);

it.each(cases)(
	'authenticates $eventType and retains the entire payload',
	async ({ eventType, hook }) => {
		const payload = {
			event_type: eventType,
			[eventType]: { id: '01FCNDV6P870EA6S7TK1DSYDG0' },
		};
		const rawBody = JSON.stringify(payload, null, 2);
		const headers = headersFor(rawBody);
		expect(matchIncidentIOWebhook({ headers, body: rawBody })).toBe(true);
		await expect(
			hook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			hook.handler(ctx, { headers, payload, rawBody: JSON.stringify(payload) }),
		).resolves.toMatchObject({ statusCode: 401 });
		const verified = await hook.handler({} as IncidentIOContext, {
			headers: {},
			payload,
			hubVerified: true,
		});
		expect(verified).toMatchObject({ success: true, data: payload });
		expect(verified.statusCode ?? 200).toBe(200);
	},
);
