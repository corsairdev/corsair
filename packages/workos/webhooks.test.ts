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
