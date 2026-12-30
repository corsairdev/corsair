import { createHmac } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import type { RizamoContext } from './index';
import { rizamo } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

// Made up for these tests, in Rizamo's format: whsec_ and the key in base64.
const KEY = Buffer.from('rizamo-test-signing-key-01234567');
const SECRET = `whsec_${KEY.toString('base64')}`;
const NOW = Date.parse('2026-11-02T09:00:05.000Z');
const SENT = String(NOW / 1000);

// The delivery in https://docs.rizamo.com/webhooks#what-arrives.
const published = {
	id: 'ev_01jbx3k9q8f7t2r5m4n6p8s0vw',
	type: 'post.published',
	at: '2026-11-02T09:00:04.512Z',
	actor: null,
	summary: '"Autumn menu" published on Instagram and Facebook',
	resource: { type: 'post', id: 'post_01jbx3k9q8f7t2r5m4n6p8s0vx' },
	data: {
		status: 'published',
		published: [
			{
				accountId: 'acc_01m423bp00fz39kp5pc7m42tsw',
				network: 'instagram',
				format: 'feed',
				url: 'https://www.instagram.com/p/DAbc123/',
			},
		],
		failed: [],
	},
};

const failed = {
	...published,
	id: 'ev_01jbx3k9q8f7t2r5m4n6p8s0vz',
	type: 'post.failed',
	actor: { type: 'api_key', keyId: 'key_01m4', name: 'CRM sync' },
	summary: '"Autumn menu" failed on LinkedIn',
	data: {
		status: 'failed',
		published: [],
		failed: [
			{
				accountId: 'acc_01m9d4q7x2c8rbn3w5t6kpz1vh',
				network: 'linkedin',
				format: 'feed',
				status: 'unknown',
				error: 'LinkedIn did not answer.',
			},
		],
	},
};

const test = {
	id: 'whd_01m4v9ws80fmy4v5gn3x6j4q2a',
	type: 'webhook.test',
	at: '2026-11-04T10:30:00.000Z',
	actor: { type: 'api_key', keyId: 'key_01m4', name: 'CRM sync' },
	summary: 'A test from Rizamo: nothing changed',
	resource: { type: 'webhook_endpoint', id: 'wh_01m4' },
	data: {},
};

type Body = { id: string };

const sign = (id: string, body: string, key = KEY, at = SENT) =>
	`v1,${createHmac('sha256', key).update(`${id}.${at}.${body}`).digest('base64')}`;

/** A delivery signed the way Rizamo signs it. */
function delivery(event: Body, headers: Record<string, string> = {}) {
	const rawBody = JSON.stringify(event);
	return {
		payload: event,
		rawBody,
		body: rawBody,
		query: {},
		url: 'https://example.com/webhooks',
		headers: {
			'content-type': 'application/json',
			'webhook-id': event.id,
			'webhook-timestamp': SENT,
			'webhook-signature': sign(event.id, rawBody),
			...headers,
		},
	};
}

const plugin = rizamo();
const contract = plugin.webhookContract!;
const webhooks = plugin.webhooks!;

// unknown: the handlers read only the key: here, the signing secret.
const context = (key = SECRET) =>
	({ key, options: {}, db: {} }) as unknown as RizamoContext;

beforeEach(() => {
	jest.useFakeTimers({ now: NOW });
	jest.mocked(logEventFromContext).mockClear();
});
afterEach(() => jest.useRealTimers());

describe('webhookContract.verify', () => {
	it('accepts a delivery signed as Rizamo signs it', () => {
		expect(contract.verify(delivery(published), SECRET)).toBe(true);
	});

	it('refuses a changed body', () => {
		const changed = delivery(published);
		changed.rawBody = changed.rawBody.replace('Autumn', 'Winter');
		expect(contract.verify(changed, SECRET)).toBe(false);
	});

	it('refuses another secret, and an empty one', () => {
		const other = `whsec_${Buffer.from('another key').toString('base64')}`;
		expect(contract.verify(delivery(published), other)).toBe(false);
		expect(contract.verify(delivery(published), '')).toBe(false);
	});

	it('accepts either signature in the day after the secret is rotated', () => {
		const signed = delivery(published);
		const old = sign(published.id, signed.rawBody, Buffer.from('old key'));
		const both = `${old} ${signed.headers['webhook-signature']}`;
		expect(
			contract.verify(
				delivery(published, { 'webhook-signature': both }),
				SECRET,
			),
		).toBe(true);
		expect(
			contract.verify(
				delivery(published, { 'webhook-signature': old }),
				SECRET,
			),
		).toBe(false);
	});

	it.each([
		['six minutes old', -360],
		['six minutes ahead', 360],
	])('refuses a delivery %s, so it cannot be sent again later', (_when, by) => {
		const at = String(Number(SENT) + by);
		const rawBody = JSON.stringify(published);
		const signed = delivery(published, {
			'webhook-timestamp': at,
			'webhook-signature': sign(published.id, rawBody, KEY, at),
		});
		expect(contract.verify(signed, SECRET)).toBe(false);
	});

	it.each(['webhook-id', 'webhook-timestamp', 'webhook-signature'])(
		'refuses a delivery without %s',
		(name) => {
			const signed = delivery(published, { [name]: '' });
			expect(contract.verify(signed, SECRET)).toBe(false);
		},
	);
});

describe('webhookContract.eventName', () => {
	it('names an event by its path in the plugin', () => {
		expect(contract.eventName(delivery(published))).toBe('post.published');
		expect(contract.eventName(delivery(failed))).toBe('post.failed');
		expect(contract.eventName(delivery(test))).toBe('webhook.test');
	});

	it('names nothing the plugin does not handle', () => {
		const other = { ...published, type: 'post.created' };
		expect(contract.eventName(delivery(other))).toBeNull();
		expect(
			contract.eventName({ ...delivery(published), rawBody: 'not json' }),
		).toBeNull();
	});
});

describe('which deliveries it claims', () => {
	const claims = (event: Body, headers = {}) =>
		plugin.pluginWebhookMatcher?.(delivery(event, headers));

	it('claims its own', () => {
		expect(claims(published)).toBe(true);
		expect(claims(failed)).toBe(true);
		expect(claims(test)).toBe(true);
	});

	it('leaves the ones of others that sign the same way', () => {
		expect(
			claims({ id: 'evt_1', type: 'contact.created', data: {} } as Body),
		).toBe(false);
		expect(
			claims({ id: 'evt_2', type: 'post.published', post: {} } as Body),
		).toBe(false);
	});

	it('gives each event to its own handler', () => {
		const taken = (event: Body) =>
			[webhooks.post.published, webhooks.post.failed, webhooks.webhook.test]
				.map(({ match }) => match(delivery(event)))
				.join();
		expect(taken(published)).toBe('true,false,false');
		expect(taken(failed)).toBe('false,true,false');
		expect(taken(test)).toBe('false,false,true');
	});
});

describe('handlers', () => {
	it('gives the event of a post that went out', async () => {
		const result = await webhooks.post.published.handler(
			context(),
			delivery(published) as never,
		);
		expect(result).toEqual({ success: true, data: published });
	});

	it('gives why each account failed', async () => {
		const result = await webhooks.post.failed.handler(
			context(),
			delivery(failed) as never,
		);
		expect(result.success).toBe(true);
		expect(result.data?.data.failed[0]).toMatchObject({
			status: 'unknown',
			error: 'LinkedIn did not answer.',
		});
	});

	it('answers 401 to a bad signature and logs nothing', async () => {
		const result = await webhooks.post.published.handler(
			context(),
			delivery(published, { 'webhook-signature': 'v1,no' }) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 401 });
		expect(logEventFromContext).not.toHaveBeenCalled();
	});

	it('says so when no signing secret is set', async () => {
		const result = await webhooks.post.published.handler(
			context(''),
			delivery(published) as never,
		);
		expect(result).toMatchObject({
			success: false,
			statusCode: 401,
			error: expect.stringContaining('webhookSecret'),
		});
	});

	it('answers 400 to a signed event of another shape', async () => {
		const odd = { ...published, data: { status: 'published' } };
		const result = await webhooks.post.published.handler(
			context(),
			delivery(odd) as never,
		);
		expect(result).toMatchObject({ success: false, statusCode: 400 });
	});

	it('takes a delivery Hub has already checked', async () => {
		const { payload } = delivery(published);
		const result = await webhooks.post.published.handler(context(''), {
			payload,
			headers: {},
			hubVerified: true,
		} as never);
		expect(result).toEqual({ success: true, data: published });
	});

	it('logs ids, never the text of the post', async () => {
		await webhooks.post.published.handler(
			context(),
			delivery(published) as never,
		);
		const [, event, details] = jest.mocked(logEventFromContext).mock.calls[0]!;
		expect(event).toBe('rizamo.webhook.post.published');
		expect(details).toEqual({
			id: published.id,
			resourceId: published.resource.id,
		});
	});
});
