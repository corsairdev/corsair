import { createHmac } from 'node:crypto';
import {
	AWEBER_WEBHOOK_EVENTS,
	aweberVerificationKeys,
	aweberWebhookKeyOf,
	aweberWebhooksNested,
	bindAWeberWebhookKey,
	matchAWeberTenantWebhook,
	matchAWeberWebhook,
	verifyAWeberSignature,
} from './webhooks';

// AWeber's webhook guide (api.aweber.com, "Webhooks"), word for word: the
// headers and bodies of its four examples (the subscriber email's domain
// changed to example.com), and the Verification Key of its signature
// walkthrough. Read with require: a JSON import is outside the
// package's tsconfig file list (TS6307).
type Example = { headers: Record<string, string>; body: string };
const examples = require('./webhook-examples.json') as Record<
	| 'empty'
	| 'subscriber.added'
	| 'subscriber.subscribed'
	| 'subscriber.unsubscribed',
	Example
>;

/** The guide's example Verification Key (base64 of "my-verification-key"). */
const GUIDE_KEY = 'bXktdmVyaWZpY2F0aW9uLWtleQ==';
const OTHER_KEY = Buffer.from('another-apps-key').toString('base64');

/** AWeber's signature: HMAC-SHA256 of rstrip('date:' + Date + '\n' + body). */
function sign(key: string, date: string, body: string): string {
	const message = `date:${date}\n${body}`.replace(/[ \t\n\r\v\f]+$/, '');
	return `sha256=${createHmac('sha256', Buffer.from(key, 'base64')).update(message).digest('hex')}`;
}

/** An example's headers, lower-cased as processWebhook passes them on. */
function headersOf(source: Record<string, string>): Record<string, string> {
	return Object.fromEntries(
		Object.entries(source).map(([name, value]) => [name.toLowerCase(), value]),
	);
}

const hook = aweberWebhooksNested.subscribers.events;

async function deliver(
	headers: Record<string, string>,
	rawBody: string,
	key: string,
	extra: { hubVerified?: boolean } = {},
) {
	return hook.handler(
		{ key } as never,
		{
			headers,
			rawBody,
			payload: JSON.parse(rawBody),
			...extra,
		} as never,
	);
}

describe('signature', () => {
	it("verifies the guide's signed example with the guide's Verification Key", () => {
		const { headers, body } = examples.empty;
		expect(
			verifyAWeberSignature(
				{ headers: headersOf(headers), rawBody: body },
				GUIDE_KEY,
			),
		).toBe(true);
	});

	it('refuses the example under another key, a changed body or a changed Date', () => {
		const { headers, body } = examples.empty;
		const lower = headersOf(headers);
		expect(
			verifyAWeberSignature({ headers: lower, rawBody: body }, OTHER_KEY),
		).toBe(false);
		expect(
			verifyAWeberSignature(
				{ headers: lower, rawBody: body.replace('"data": []', '"data": [ ]') },
				GUIDE_KEY,
			),
		).toBe(false);
		expect(
			verifyAWeberSignature(
				{
					headers: { ...lower, date: 'Mon, 21 Oct 2019 19:05:21 GMT' },
					rawBody: body,
				},
				GUIDE_KEY,
			),
		).toBe(false);
		const { date: _date, ...noDate } = lower;
		expect(
			verifyAWeberSignature({ headers: noDate, rawBody: body }, GUIDE_KEY),
		).toBe(false);
	});

	it('accepts either key while one Verification Key replaces another', () => {
		const { headers, body } = examples.empty;
		for (const stored of [
			`${OTHER_KEY},${GUIDE_KEY}`,
			`${OTHER_KEY}\n${GUIDE_KEY}`,
		]) {
			expect(
				verifyAWeberSignature(
					{ headers: headersOf(headers), rawBody: body },
					stored,
				),
			).toBe(true);
		}
		expect(aweberVerificationKeys(`${OTHER_KEY}, ${GUIDE_KEY}`)).toHaveLength(
			2,
		);
	});

	it('compares a stored key whole: a space never splits it (Y90)', () => {
		const { headers, body } = examples.empty;
		expect(aweberVerificationKeys(`${OTHER_KEY} ${GUIDE_KEY}`)).toHaveLength(0);
		expect(
			verifyAWeberSignature(
				{ headers: headersOf(headers), rawBody: body },
				`${OTHER_KEY} ${GUIDE_KEY}`,
			),
		).toBe(false);
		expect(aweberVerificationKeys(' , \n')).toHaveLength(0);
	});

	it('refuses a signature that is not sha256=<64 hex>', () => {
		const { headers, body } = examples.empty;
		const lower = headersOf(headers);
		for (const signature of [
			'sha1=74856469e8a97c0939a8d398460e1ffc83e4e40a',
			'74856469e8a97c0939a8d398460e1ffc83e4e40a46e657c61e9d3723035df10a',
			'sha256=xyz',
		]) {
			expect(
				verifyAWeberSignature(
					{
						headers: { ...lower, 'aweber-signature': signature },
						rawBody: body,
					},
					GUIDE_KEY,
				),
			).toBe(false);
		}
	});
});

describe('subscribers.events', () => {
	// The guide's three event examples are signed with a key it doesn't print,
	// so each is re-signed here with the guide's key; headers and bodies are AWeber's.
	const SUBSCRIBER_IDS: Record<(typeof AWEBER_WEBHOOK_EVENTS)[number], string> =
		{
			'subscriber.added': '7941c272-6189-4318-b07f-c108368df796',
			'subscriber.subscribed': 'e5423b61-8bff-4555-b791-927645e3bc4e',
			'subscriber.unsubscribed': 'cf8eb994-dce4-4c1c-8bad-2c6284692d18',
		};

	it.each(AWEBER_WEBHOOK_EVENTS.map((event) => [event]))(
		'matches and hands on the documented %s delivery',
		async (event) => {
			const { headers, body } = examples[event] as {
				headers: Record<string, string>;
				body: string;
			};
			const lower = headersOf(headers);
			lower['aweber-signature'] = sign(GUIDE_KEY, lower.date as string, body);
			const parsed = JSON.parse(body);
			expect(matchAWeberWebhook({ headers: lower, body: parsed })).toBe(true);
			expect(hook.match({ headers: lower, body: parsed } as never)).toBe(true);
			const result = await deliver(
				lower,
				body,
				bindAWeberWebhookKey({
					secret: GUIDE_KEY,
					clientId: 'EmfELYyHkpYQMioIs7WidJf73csfev3b',
				}),
			);
			expect(result).toMatchObject({
				success: true,
				data: {
					deliveryId: headers['AWeber-Delivery-ID'],
					account: 'c6501188-693a-472d-b426-296833f7e0ac',
					callback: 'dd16587a-f7d1-4fdf-9f53-98f0353089a7',
					events: [
						{
							event,
							payload: {
								id: SUBSCRIBER_IDS[event],
								list: '6011a920-d7d1-4829-a62a-b1c9309e2465',
								custom_fields: { apple: 'fuji', pear: null },
							},
						},
					],
				},
			});
			// The app's client id is checked, never handed on.
			expect(JSON.stringify(result)).not.toContain(
				'EmfELYyHkpYQMioIs7WidJf73csfev3b',
			);
		},
	);

	it("takes the guide's signed empty delivery (account null, no events)", async () => {
		const { headers, body } = examples.empty;
		await expect(
			deliver(
				headersOf(headers),
				body,
				bindAWeberWebhookKey({
					secret: GUIDE_KEY,
					clientId: 'fKcKvImyD2pQmRDWYSFx92rReytdL4Jh',
				}),
			),
		).resolves.toMatchObject({
			success: true,
			data: {
				deliveryId: '238D534C-2101-4440-98D7-7404938C3675',
				account: null,
				events: [],
			},
		});
	});

	it('refuses a bad signature with 401, and a delivery for another app', async () => {
		const { headers, body } = examples.empty;
		const lower = headersOf(headers);
		await expect(deliver(lower, body, OTHER_KEY)).resolves.toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid AWeber signature',
		});
		await expect(deliver(lower, body, '')).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		// Signed with the right key, but AWeber's client_id is not this app's.
		await expect(
			deliver(
				lower,
				body,
				bindAWeberWebhookKey({
					secret: GUIDE_KEY,
					clientId: 'our-own-client-id',
				}),
			),
		).resolves.toEqual({
			success: false,
			statusCode: 401,
			error: 'AWeber delivery for another app',
		});
	});

	it('skips the signature for a Hub-verified delivery but still parses the body', async () => {
		const { body } = examples['subscriber.added'] as { body: string };
		await expect(
			deliver({}, body, '', { hubVerified: true }),
		).resolves.toMatchObject({
			success: true,
			data: { account: 'c6501188-693a-472d-b426-296833f7e0ac' },
		});
		const notADelivery = JSON.stringify({
			client_id: 'x',
			callback: 'y',
			data: 'z',
		});
		await expect(
			deliver({}, notADelivery, '', { hubVerified: true }),
		).resolves.toEqual({
			success: false,
			statusCode: 400,
			error: 'Invalid AWeber webhook delivery',
		});
	});

	it('hands on the known events of a batch and lists the rest under `unhandled`, still with a 2xx (Y93)', async () => {
		const added = JSON.parse(
			(examples['subscriber.added'] as { body: string }).body,
		);
		const mixed = {
			...added,
			data: [
				added.data[0],
				{ ...added.data[0], event: 'subscriber.deleted' },
				{
					event: 'subscriber.subscribed',
					payload: { email: 'user@example.com' },
				},
			],
		};
		expect(matchAWeberWebhook({ headers: {}, body: mixed })).toBe(true);
		const result = await deliver({}, JSON.stringify(mixed), '', {
			hubVerified: true,
		});
		expect(result).toMatchObject({
			success: true,
			data: {
				events: [
					{
						event: 'subscriber.added',
						payload: { id: added.data[0].payload.id },
					},
				],
				unhandled: [
					{ event: 'subscriber.deleted', reason: 'unknown event type' },
					{
						event: 'subscriber.subscribed',
						reason: 'payload not as documented',
					},
				],
			},
		});
		const onlyUnknown = {
			...added,
			data: [{ ...added.data[0], event: 'subscriber.deleted' }],
		};
		await expect(
			deliver({}, JSON.stringify(onlyUnknown), '', { hubVerified: true }),
		).resolves.toMatchObject({
			success: true,
			data: { events: [], unhandled: [{ event: 'subscriber.deleted' }] },
		});
	});

	it('takes `metro_code` as the tables type it (a number) and as the examples send it ("504")', async () => {
		const added = JSON.parse(
			(examples['subscriber.added'] as { body: string }).body,
		);
		const numeric = structuredClone(added);
		numeric.data[0].payload.signup_location.metro_code = 504;
		for (const body of [added, numeric]) {
			await expect(
				deliver({}, JSON.stringify(body), '', { hubVerified: true }),
			).resolves.toMatchObject({
				success: true,
				data: { events: [{ event: 'subscriber.added' }], unhandled: [] },
			});
		}
	});

	it("hands on a delivery for the tenant's account whatever the case of the stored UUID", async () => {
		const added = examples['subscriber.added'] as { body: string };
		const key = bindAWeberWebhookKey({
			secret: '',
			accountUuid: 'C6501188-693A-472D-B426-296833F7E0AC',
		});
		await expect(
			deliver({}, added.body, key, { hubVerified: true }),
		).resolves.toMatchObject({ success: true });
	});

	it('parks a delivery for another account than the tenant stored: 200, so AWeber keeps sending (Y104)', async () => {
		const added = examples['subscriber.added'] as { body: string };
		const key = bindAWeberWebhookKey({
			secret: '',
			accountUuid: '0b7f2c4e-5a1d-4e8b-9c3f-2d6a8e1f4b70',
		});
		await expect(
			deliver({}, added.body, key, { hubVerified: true }),
		).resolves.toMatchObject({
			success: false,
			statusCode: 200,
			error: expect.stringContaining('Unrouted AWeber delivery'),
		});
	});

	it('claims only bodies shaped like an AWeber delivery', () => {
		const added = JSON.parse(
			(examples['subscriber.added'] as { body: string }).body,
		);
		for (const body of [
			{ ...added, data: [{ payload: {} }] },
			{ type: 'contact_added', contact: {} },
			{ data: [], callback: 'x' },
			[],
		]) {
			expect(matchAWeberWebhook({ headers: {}, body })).toBe(false);
		}
	});
});

describe('tenant matcher', () => {
	it("routes by the delivery's account UUID, the account's `uuid`", () => {
		const added = JSON.parse(
			(examples['subscriber.added'] as { body: string }).body,
		);
		expect(matchAWeberTenantWebhook({ headers: {}, body: added })).toEqual({
			linkType: 'account_uuid',
			externalId: 'c6501188-693a-472d-b426-296833f7e0ac',
		});
		const empty = JSON.parse(examples.empty.body);
		expect(matchAWeberTenantWebhook({ headers: {}, body: empty })).toBeNull();
		// No UUID at the top: the first event's payload.account names the same account.
		expect(
			matchAWeberTenantWebhook({
				headers: {},
				body: { ...added, account: null },
			}),
		).toEqual({
			linkType: 'account_uuid',
			externalId: 'c6501188-693a-472d-b426-296833f7e0ac',
		});
		expect(
			matchAWeberTenantWebhook({
				headers: {},
				body: {
					...added,
					account: '000000',
					data: [{ event: 'subscriber.added', payload: {} }],
				},
			}),
		).toBeNull();
	});
});

describe('webhook key', () => {
	it('reads the bound key, or a bare string as the Verification Key alone', () => {
		expect(
			aweberWebhookKeyOf(
				bindAWeberWebhookKey({ secret: GUIDE_KEY, clientId: 'cid' }),
			),
		).toEqual({ secret: GUIDE_KEY, clientId: 'cid' });
		expect(aweberWebhookKeyOf(GUIDE_KEY)).toEqual({ secret: GUIDE_KEY });
		expect(aweberWebhookKeyOf('{not json')).toEqual({ secret: '' });
	});
});
