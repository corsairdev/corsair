import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import deliveries from './deliveries.json';
import { events } from './events';
import { gotomeeting } from './index';
import { webhookContract as contract } from './webhooks';

const target = 'https://example.org/callback';
const request = { target, secret: 'hub-generated', resource: '' };
const ctx = {
	key: 'bound',
	keys: { get_webhook_signature: async () => 'fixture' },
};
afterEach(() => jest.restoreAllMocks());
// GoTo's signing guide uses OpenSSL HMAC-SHA256 over milliseconds, colon,
// and the unmodified body. These fixtures were signed offline with OpenSSL.
it.each(deliveries)(
	'verifies $event independently of JSON parsing',
	({ raw, sig, event }) => {
		jest.spyOn(Date, 'now').mockReturnValue(1554356824634);
		const headers = {
			'X-Webhook-SecretKey-Id': '1',
			'X-Webhook-Signature': sig,
			'X-Webhook-Signature-Timestamp': '1554356824634',
			'X-Webhook-Signature-Version': '0',
		};
		const delivery = { rawBody: raw, headers, url: target, query: {} };
		expect(contract.verify(delivery, 'fixture')).toBe(true);
		expect(contract.verify(delivery, 'wrong')).toBe(false);
		expect(
			contract.verify({ ...delivery, rawBody: raw + ' ' }, 'fixture'),
		).toBe(false);
		expect(
			contract.verify(
				{ ...delivery, headers: { ...headers, 'x-webhook-signature': sig } },
				'fixture',
			),
		).toBe(false);
		expect(contract.eventName(delivery)).toEqual(
			'events.' + Object.entries(events).find(([, v]) => v === event)?.[0],
		);
		expect(contract.handshake(delivery, 'fixture')).toBeNull();
		jest.spyOn(Date, 'now').mockReturnValue(1554357124635);
		expect(contract.verify(delivery, 'fixture')).toBe(false);
	},
);
it('only delivers verified identifiers and preserves the exact long webinar key', async () => {
	const { raw, sig } = deliveries[1]!;
	const headers = {
		'X-Webhook-Signature': sig,
		'X-Webhook-Signature-Timestamp': '1554356824634',
	};
	jest.spyOn(Date, 'now').mockReturnValue(1554356824634);
	const seen = jest.fn(),
		after = jest.fn();
	const client = createCorsair({
		plugins: [
			gotomeeting({
				webhookSecret: 'fixture',
				webhookHooks: {
					events: {
						registrantJoined: {
							after,
							before: (ctx, args) => {
								seen(args.payload);
								return { ctx, args, continue: true };
							},
						},
					},
				},
			}),
		],
	});
	await processWebhook(client, headers, raw + ' ');
	expect(seen).not.toHaveBeenCalled();
	const result = await processWebhook(client, headers, raw);
	expect(result).toMatchObject({
		action: 'events.registrantJoined',
		response: { success: true },
	});
	expect(seen.mock.calls[0][0]).not.toHaveProperty('email');
	expect(after.mock.calls[0][1].data).toMatchObject({
		webinarKey: '5620084814059709442',
		registrantKey: '8325357307900339981',
	});
	expect(after.mock.calls[0][1].data).not.toHaveProperty('webinarTitle');
	expect(
		contract.handshake(
			{ rawBody: '', headers: {}, url: target, query: {} },
			'fixture',
		),
	).toEqual({ status: 200 });
});
type Hook = {
	webhookKey: string;
	eventName: string;
	eventVersion: string;
	callbackUrl: string;
	product: string;
	state: string;
};
type Sub = Hook & {
	userSubscriptionKey: string;
	userSubscriptionState: string;
	activationState: string;
};
function vendor() {
	const hooks: Hook[] = [
		{
			webhookKey: 'foreign',
			callbackUrl: target,
			eventName: 'registrant.added',
			eventVersion: '1.0.0',
			product: 'g2w',
			state: 'ACTIVE',
		},
	];
	const users: Sub[] = [];
	let count = 0;
	const log: string[] = [];
	const options = { rejectAt: 0 };
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		const kind = url.pathname.split('/').pop()!;
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer bound',
		);
		expect(url.origin + url.pathname).toBe(
			'https://api.getgo.com/G2W/rest/v2/' + kind,
		);
		log.push(init?.method + ' ' + kind);
		const rows = kind === 'webhooks' ? hooks : users;
		if (init?.method === 'GET') {
			expect(url.search).toBe('?product=g2w');
			return Response.json({ _embedded: { [kind]: rows } });
		}
		expect(new Headers(init?.headers).get('content-type')).toBe(
			'application/json',
		);
		const body = JSON.parse(String(init?.body));
		const [item] = body;
		if (init?.method === 'DELETE') {
			for (const id of body) {
				expect(id).not.toBe('foreign');
				const index = rows.findIndex(
					(x) =>
						('userSubscriptionKey' in x
							? x.userSubscriptionKey
							: x.webhookKey) === id,
				);
				if (index >= 0) rows.splice(index, 1);
			}
			return new Response(null, { status: 202 });
		}
		if (init?.method === 'PUT') {
			const row = rows.find((x) => x.webhookKey === item.webhookKey);
			expect(row).toBeDefined();
			Object.assign(row!, item);
			return new Response(null, { status: 204 });
		}
		if (kind === 'webhooks') {
			const row = { ...item, webhookKey: 'hook-' + ++count, state: 'INACTIVE' };
			hooks.push(row);
			return Response.json({ _embedded: { webhooks: [row] } });
		}
		if (options.rejectAt === users.length + 1)
			return Response.json({}, { status: 403 });
		const hook = hooks.find((x) => x.webhookKey === item.webhookKey);
		expect(hook?.state).toBe('ACTIVE');
		const sub = {
			...hook,
			...item,
			userSubscriptionKey: 'sub-' + ++count,
			activationState: 'ACTIVE',
		};
		users.push(sub);
		return Response.json({ _embedded: { userSubscriptions: [sub] } });
	});
	return { hooks, users, log, options };
}
it('creates and activates five callbacks, repairs a subscription and reuses the set', async () => {
	const { hooks, users, log } = vendor();
	const current = await contract.subscribe(ctx, request);
	expect(current.secret).toBe('fixture');
	expect(users.map((x) => x.eventName)).toEqual(Object.values(events));
	expect(hooks).toHaveLength(6);
	log.length = 0;
	expect(await contract.subscribe(ctx, { ...request, current })).toEqual(
		current,
	);
	expect(log).toEqual(['GET webhooks', 'GET userSubscriptions']);
	users[0]!.userSubscriptionState = 'INACTIVE';
	await contract.subscribe(ctx, { ...request, current });
	expect(users[0]!.userSubscriptionState).toBe('ACTIVE');
	const replacement = await contract.subscribe(ctx, {
		...request,
		current,
		target: target + '/next',
	});
	expect(log.lastIndexOf('POST userSubscriptions')).toBeLessThan(
		log.indexOf('DELETE userSubscriptions'),
	);
	expect(users).toHaveLength(5);
	hooks[1]!.callbackUrl = 'https://another.example.org/';
	await contract.unsubscribe(ctx, { ...replacement, resource: '' });
	expect(hooks).toHaveLength(2);
	expect(users).toHaveLength(0);
});
it('rolls back a failed setup and identifies a missing product grant', async () => {
	const { hooks, users, options } = vendor();
	options.rejectAt = 2;
	await expect(contract.subscribe(ctx, request)).rejects.toMatchObject({
		code: 'missing_scope',
		scope: 'collab:',
	});
	expect(hooks.map((x) => x.webhookKey)).toEqual(['foreign']);
	expect(users).toHaveLength(0);
});
it('shares app definitions but uses per-organizer callbacks', async () => {
	const { hooks, users, log } = vendor();
	const keys = Object.fromEntries(
		Object.values(events).map((eventName) => {
			hooks.push({ ...hooks[0]!, eventName, webhookKey: eventName });
			return [eventName, eventName];
		}),
	);
	const managed = {
		...ctx,
		authType: 'managed',
		keys: ctx.keys,
	};
	const saved = await contract.subscribe(managed, {
		...request,
		resource: JSON.stringify(keys),
	});
	expect(users).toHaveLength(5);
	await contract.unsubscribe(managed, { ...saved, resource: '' });
	expect(log.every((line) => line.endsWith('userSubscriptions'))).toBe(true);
	expect(users).toHaveLength(0);
	expect(hooks).toHaveLength(6);
});
it('never rotates an app signing key during organizer setup', async () => {
	const { log } = vendor();
	// A REST-only user must not need webhook setup to finish connecting.
	expect(gotomeeting().authConfig).toEqual({ managed: {}, oauth_2: {} });
	await expect(
		contract.subscribe(
			{
				key: 'bound',
				authType: 'managed',
				options: { webhookSecret: 'ignored' },
			},
			request,
		),
	).rejects.toMatchObject({ code: 'not_supported' });
	expect(log).toEqual([]);
});

it('accepts a standalone webinar, whose recurrenceKey is null', () => {
	const body = JSON.stringify({
		product: 'g2w',
		eventName: 'webinar.created',
		eventVersion: '1.0.0',
		eventKey: 'e',
		webinarKey: '1',
		recurrenceKey: null,
	});
	const delivery = { rawBody: body, headers: {}, url: target, query: {} };
	expect(contract.eventName(delivery)).toBe('events.webinarCreated');
});
it('does not report success while the shared app webhook is still off', async () => {
	const { hooks, users } = vendor();
	const keys = Object.fromEntries(
		Object.values(events).map((eventName) => {
			hooks.push({ ...hooks[0]!, eventName, webhookKey: eventName });
			return [eventName, eventName];
		}),
	);
	const shared = { ...request, resource: JSON.stringify(keys) };
	await contract.subscribe(ctx, shared);
	users[0]!.userSubscriptionState = 'INACTIVE';
	users[0]!.activationState = 'INACTIVE';
	await expect(contract.subscribe(ctx, shared)).rejects.toMatchObject({
		code: 'needs_admin',
	});
	// Repairing the organizer's own subscription is enough once the app is on.
	users[0]!.userSubscriptionState = 'INACTIVE';
	users[0]!.activationState = 'ACTIVE';
	await contract.subscribe(ctx, shared);
	expect(users[0]!.userSubscriptionState).toBe('ACTIVE');
});
it('renews a rejected token once for a whole setup', async () => {
	vendor();
	const api = jest.mocked(globalThis.fetch).getMockImplementation()!;
	let rejected = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		if (new Headers(init?.headers).get('authorization') === 'Bearer dead') {
			rejected++;
			return Response.json({ int_err_code: 'InvalidToken' }, { status: 403 });
		}
		return api(input, init);
	});
	const refresh = jest.fn(async () => 'bound');
	await contract.subscribe(
		{ ...ctx, key: 'dead', _refreshAuth: refresh },
		request,
	);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(rejected).toBe(1);
});
