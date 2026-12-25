import { readFileSync } from 'node:fs';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { mightynetworks } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// One delivery for each event, filled in from the vendor's own schemas.
type Body = { event_type: string; payload: Record<string, object> };
const cases: [string, Body][] = JSON.parse(
	readFileSync(__dirname + '/webhooks.json', 'utf8'),
);
// The example delivery in Mighty's webhook guide.
const rawBody =
	'{"event_id":"abc123-uuid","event_timestamp":"2024-01-15T10:30:00Z","event_type":"PostCreatedHook","payload":{"id":12345,"title":"Example post title","author":{"id":67890,"email":"user@example.com","first_name":"John"},"space_id":111,"created_at":"2024-01-15T10:30:00Z"}}';
const secret = 'YOUR_CONFIGURED_API_KEY';
const headers = {
	'content-type': 'application/json',
	accept: 'application/json',
	authorization: 'Bearer YOUR_CONFIGURED_API_KEY',
};
const request = (changes: object = {}) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody,
	headers,
	...changes,
});

it('accepts the delivery in the guide', () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.eventName(request())).toBe('posts.created');
});
it('refuses another key, no key and an unset secret', () => {
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	expect(webhookContract.verify(request({ headers: {} }), secret)).toBe(false);
	expect(
		webhookContract.verify(
			request({ headers: { authorization: secret } }),
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			request({ headers: { ...headers, Authorization: 'Bearer x' } }),
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.eventName(
			request({
				rawBody: '{"event_id":"1","event_type":"NewHook","payload":{}}',
			}),
		),
	).toBeNull();
});
it('has a delivery for every event', () => {
	expect(cases.map(([name]) => name).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
});
it.each(cases)('routes %s and returns IDs only', async (name, body) => {
	const [group, action] = name.split('.') as [string, string];
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mightynetworks({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { before, after } } },
			}),
		],
	});
	const raw = JSON.stringify(body);
	expect(webhookContract.eventName(request({ rawBody: raw }))).toBe(name);
	const { response } = await processWebhook(app, headers, raw);
	expect(response).toMatchObject({ success: true });
	const { data } = after.mock.calls[0][1];
	expect(data).toMatchObject({ type: body.event_type });
	// A field that Mighty no longer fills is undefined, and doesn't count.
	const ids = Object.keys(data).filter(
		(key) => /[a-z]Id$/.test(key) && data[key] !== undefined,
	);
	const sent = new Set(JSON.stringify(body).match(/\d+/g));
	for (const key of ids)
		if (key !== 'eventId') expect(sent).toContain(String(data[key]));
	expect(ids.length).toBeGreaterThan(1);
	expect(JSON.stringify(data)).not.toMatch(/@|https?:/);
	// A before hook gets Mighty's delivery, as the published schema describes it.
	const { payload } = before.mock.calls[0]![1];
	expect(payload).toEqual(body);
	expect(
		webhookSchemas[name as keyof typeof webhookSchemas].payload.parse(payload),
	).toEqual(body);
	await processWebhook(app, { ...headers, authorization: 'Bearer x' }, raw);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
it('keeps what a member wrote in a report out of the event', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mightynetworks({
				webhookSecret: secret,
				webhookHooks: { members: { left: { after } } },
			}),
		],
	});
	for (const reason of ['banned', 'private words']) {
		const raw = JSON.stringify({
			event_id: 'e1',
			event_type: 'MemberLeftHook',
			payload: { member: { id: 1 }, space_id: 2, network_id: 3, reason },
		});
		await processWebhook(app, headers, raw);
	}
	expect(after.mock.calls.map((c) => c[1].data.reason)).toEqual([
		'banned',
		undefined,
	]);
});
it('says which date of a repeating event was canceled', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mightynetworks({
				webhookSecret: secret,
				webhookHooks: { events: { instanceCanceled: { after } } },
			}),
		],
	});
	const raw = JSON.stringify({
		event_id: 'e1',
		event_type: 'EventInstanceCanceledHook',
		payload: {
			post_id: 12,
			instance_index: 3,
			starts_at: '2027-01-15T17:00:00Z',
			ends_at: '2027-01-15T19:00:00Z',
		},
	});
	await processWebhook(app, headers, raw);
	expect(after.mock.calls[0][1].data).toMatchObject({
		resourceId: 12,
		instanceIndex: '3',
		instanceStartsAt: '2027-01-15T17:00:00Z',
	});
});
