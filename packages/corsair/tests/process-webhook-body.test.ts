import type { RawWebhookRequest, WebhookRequest } from '../core/webhooks';
import { processWebhook } from '../webhooks/index';

const FORM = 'application/x-www-form-urlencoded';

type Instance = Parameters<typeof processWebhook>[0];

/** An instance made of the given plugins. */
// `unknown` on the way: processWebhook's instance type is built from the
// registered plugins, and these stand-ins carry only what the webhook path reads.
const instanceOf = (plugins: object) => plugins as unknown as Instance;

/** One plugin that takes every delivery and keeps what its handler was given. */
function takesAll(received: WebhookRequest[]) {
	return {
		webhooks: {
			event: {
				match: () => true,
				handler: async (request: WebhookRequest) => {
					received.push(request);
					return { success: true };
				},
			},
		},
	};
}

async function deliver(body: string, contentType?: string) {
	const received: WebhookRequest[] = [];
	const result = await processWebhook(
		instanceOf({ twilio: takesAll(received) }),
		contentType ? { 'Content-Type': contentType } : {},
		body,
	);
	expect(result.plugin).toBe('twilio');
	expect(received).toHaveLength(1);
	return received[0]!;
}

describe('processWebhook reads a text body', () => {
	it('gives a form to the plugin as its fields, and keeps the text for signatures', async () => {
		const body = 'MessageSid=SM1&From=%2B15550001&Body=hi+there%21&Empty=';
		const request = await deliver(body, FORM);
		expect(request.payload).toEqual({
			MessageSid: 'SM1',
			From: '+15550001',
			Body: 'hi there!',
			Empty: '',
		});
		expect(request.rawBody).toBe(body);
	});

	it('takes a content type with a charset, in any case', async () => {
		const request = await deliver(
			'a=1',
			'Application/X-WWW-Form-Urlencoded; charset=UTF-8',
		);
		expect(request.payload).toEqual({ a: '1' });
	});

	it('nests bracketed names and lists repeated ones', async () => {
		const request = await deliver(
			'type=subscribe&data%5Bemail%5D=a%40b.c&data[merges][FNAME]=Ana&tag=x&tag=y&ids[]=1&only[]=z&ids[]=2',
			FORM,
		);
		expect(request.payload).toEqual({
			type: 'subscribe',
			data: { email: 'a@b.c', merges: { FNAME: 'Ana' } },
			tag: ['x', 'y'],
			ids: ['1', '2'],
			only: ['z'],
		});
	});

	it('keeps a name with unbalanced brackets as one field', async () => {
		const request = await deliver('a[b=1&[c]=2&d[]x=3', FORM);
		expect(request.payload).toEqual({ 'a[b': '1', '[c]': '2', 'd[]x': '3' });
	});

	it('keeps the first use of a name sent both as a value and as a group', async () => {
		const request = await deliver('a=1&a[b]=2&c[d]=3&c=4', FORM);
		expect(request.payload).toEqual({ a: '1', c: { d: '3' } });
	});

	it('never writes to a prototype', async () => {
		const request = await deliver(
			'__proto__[bad]=1&a[__proto__][bad]=1&constructor[prototype][bad]=1&toString=x',
			FORM,
		);
		expect({}).not.toHaveProperty('bad');
		expect(Object).not.toHaveProperty('bad');
		expect(Object.getPrototypeOf(request.payload)).toBe(Object.prototype);
		expect(Object.hasOwn(request.payload as object, 'toString')).toBe(true);
	});

	it('opens JSON sent in a single payload field, as GitHub and Slack do', async () => {
		const json = JSON.stringify({ ref: 'refs/heads/main', commits: [] });
		const body = `payload=${encodeURIComponent(json)}`;
		const request = await deliver(body, FORM);
		expect(request.payload).toEqual({ ref: 'refs/heads/main', commits: [] });
		expect(request.rawBody).toBe(body);
	});

	it('leaves a payload field alone when it is not JSON or not the only field', async () => {
		expect((await deliver('payload=hello', FORM)).payload).toEqual({
			payload: 'hello',
		});
		// Lightspeed sends its account id next to the payload.
		expect(
			(await deliver('payload=%7B%7D&retailer_id=r1', FORM)).payload,
		).toEqual({ payload: '{}', retailer_id: 'r1' });
	});

	it('reads JSON whatever the content type says', async () => {
		expect((await deliver('{"a":1}', FORM)).payload).toEqual({ a: 1 });
		expect((await deliver('{"a":1}')).payload).toEqual({ a: 1 });
	});

	it.each([
		['broken JSON', '{oops', 'application/json'],
		['XML', '<event id="1"/>', 'text/xml'],
		['form text sent as something else', 'a=1', undefined],
	])('passes %s on as text', async (_name, body, contentType) => {
		const request = await deliver(body, contentType);
		expect(request.payload).toBe(body);
		expect(request.rawBody).toBe(body);
	});
});

describe('processWebhook with a matcher that throws', () => {
	const parses = (request: RawWebhookRequest) => {
		const body =
			typeof request.body === 'string'
				? JSON.parse(request.body)
				: request.body;
		return body.kind.startsWith('x');
	};
	let errors: jest.SpyInstance;
	beforeEach(() => {
		errors = jest.spyOn(console, 'error').mockImplementation(() => {});
	});
	afterEach(() => errors.mockRestore());

	it('answers "no plugin" for text nobody can read, without logging it', async () => {
		const handler = jest.fn();
		const result = await processWebhook(
			instanceOf({
				slack: { webhooks: { a: { match: parses, handler } } },
				airtable: {
					pluginWebhookMatcher: parses,
					webhooks: { a: { match: () => true, handler } },
				},
			}),
			{ 'content-type': 'application/json' },
			'{oops',
		);
		expect(result).toEqual({ plugin: null, action: null, body: null });
		expect(handler).not.toHaveBeenCalled();
		expect(errors).not.toHaveBeenCalled();
	});

	it('still finds the plugin the delivery is for, and logs the faulty matcher', async () => {
		const received: WebhookRequest[] = [];
		const result = await processWebhook(
			instanceOf({
				slack: { webhooks: { a: { match: parses, handler: jest.fn() } } },
				twilio: takesAll(received),
			}),
			{},
			'{"a":1}',
		);
		expect(result.plugin).toBe('twilio');
		expect(received).toHaveLength(1);
		expect(errors).toHaveBeenCalledWith(
			'Webhook matcher for a threw:',
			expect.any(TypeError),
		);
	});
});
