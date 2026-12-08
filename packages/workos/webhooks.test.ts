import { createHmac } from 'node:crypto';
import type { WorkOSContext } from './index';
import { matchWorkOSWebhook, workosWebhooks } from './webhooks';
import { workosEventTypes } from './webhooks/events';

const ctx = { key: 'fixture-workos-secret' } as WorkOSContext;

function sign(body: string, timestamp = Date.now(), secret = ctx.key) {
	const digest = createHmac('sha256', secret)
		.update(`${timestamp}.${body}`)
		.digest('hex');
	return { 'workos-signature': `t=${timestamp}, v1=${digest}` };
}

const fixture = {
	object: 'event',
	id: 'event_fixture',
	created_at: '2026-01-01T00:00:00.000Z',
	data: { id: 'fixture' },
};

const cases = Object.entries(workosEventTypes).flatMap(([name, types]) =>
	Object.entries(types).map(([action, event]) => ({
		event,
		hook: workosWebhooks[name as keyof typeof workosWebhooks][action]!,
	})),
);

it.each(cases)('verifies and parses $event', async ({ event, hook }) => {
	const payload = { ...fixture, event };
	const rawBody = JSON.stringify(payload, null, 2);
	const headers = sign(rawBody);
	expect(matchWorkOSWebhook({ headers, body: rawBody })).toBe(true);
	expect(hook.match({ headers, body: payload })).toBe(true);
	await expect(
		hook.handler(ctx, { payload, headers, rawBody }),
	).resolves.toEqual({ success: true, data: payload });
	const verified = await hook.handler({} as WorkOSContext, {
		headers: {},
		payload: payload,
		hubVerified: true,
	});
	expect(verified).toMatchObject({ success: true, data: payload });
	expect(verified.statusCode ?? 200).toBe(200);
	await expect(
		hook.handler(ctx, { payload, headers, rawBody: JSON.stringify(payload) }),
	).resolves.toMatchObject({ statusCode: 401 });
});

it('rejects old, future, and unsigned deliveries, and rejects a malformed signed payload', async () => {
	const hook = workosWebhooks.user.created!;
	const payload = { ...fixture, event: 'user.created' };
	const rawBody = JSON.stringify(payload);
	for (const headers of [
		sign(rawBody, Date.now() - 181_000),
		sign(rawBody, Date.now() + 181_000),
		{},
	]) {
		await expect(
			hook.handler(ctx, { payload, headers, rawBody }),
		).resolves.toMatchObject({ statusCode: 401 });
	}
	const malformed = JSON.stringify({ event: 'user.created' });
	await expect(
		hook.handler(ctx, {
			payload: {},
			headers: sign(malformed),
			rawBody: malformed,
		}),
	).resolves.toMatchObject({ statusCode: 400 });
});

// Payload fixture from the public WorkOS Node SDK webhook verification suite.
it('verifies the signed WorkOS directory user sample without dropping payload fields', async () => {
	const clock = jest.spyOn(Date, 'now').mockReturnValue(1624648053155);
	try {
		const rawBody = `{"id":"wh_123","data":{"id":"directory_user_01FAEAJCR3ZBZ30D8BD1924TVG","state":"active","idp_id":"00u1e8mutl6wlH3lL4x7","object":"directory_user","last_name":"Lunchford","first_name":"Blair","name":"Blair Lunchford","directory_id":"directory_01F9M7F68PZP8QXP8G7X5QRHS7","created_at":"2021-06-25T19:07:33.155Z","updated_at":"2021-06-25T19:07:33.155Z","raw_attributes":{"name":{"givenName":"Blair","familyName":"Lunchford","middleName":"Elizabeth","honorificPrefix":"Ms."},"title":"Software Engineer","active":true,"groups":[],"locale":"en-US","schemas":["urn:ietf:params:scim:schemas:core:2.0:User","urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"],"addresses":[{"region":"CA","primary":true,"locality":"San Francisco","postalCode":"94016"}],"externalId":"00u1e8mutl6wlH3lL4x7","displayName":"Blair Lunchford","urn:ietf:params:scim:schemas:extension:enterprise:2.0:User":{"manager":{"value":"2","displayName":"Kate Chapman"},"division":"Engineering","department":"Customer Success"}}},"event":"dsync.user.created","created_at":"2021-06-25T19:07:33.155Z"}`;
		const payload: unknown = JSON.parse(rawBody);
		const headers = {
			'workos-signature':
				't=1624648053155, v1=bfd65248cc165f5d977c8dd094c793b61ad12e44ce5698875334d9186b7dcece ',
		};
		await expect(
			workosWebhooks.dsync.userCreated!.handler(ctx, {
				payload,
				headers,
				rawBody,
			}),
		).resolves.toEqual({ success: true, data: payload });
	} finally {
		clock.mockRestore();
	}
});
