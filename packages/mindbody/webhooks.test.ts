import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { mindbody } from './index';
import type { MindbodyEventId } from './webhooks';
import {
	MINDBODY_EVENTS,
	matchMindbodyTenantWebhook,
	matchMindbodyWebhook,
	mindbodyEventIdOf,
	mindbodyWebhookKeys,
	mindbodyWebhooksNested,
	verifyMindbodySignature,
} from './webhooks';

// developers.mindbodyonline.com/ui/documentation/webhooks-api: a JSON POST signed in
// X-Mindbody-Signature as `sha256=` + the base64 HMAC-SHA256 of the UTF-8 body, keyed with the
// subscription's messageSignatureKey; the envelope names the event and eventData.siteId names the
// business.
const KEY = 'Xk3tR9vLp2QwZ8nB5cF1hJ7mD4sG6yA0';
const OTHER_KEY = 'Qm7Wc2Lr9Tz4Kx1Nb8Vh5Jd3Fs6Gp0Ya';

function envelopeOf(
	eventId: MindbodyEventId,
	eventData: unknown = MINDBODY_EVENTS[eventId].example,
) {
	return {
		messageId: 'ASwFMoA2Q5UKw69g3RDbvU',
		eventId,
		eventSchemaVersion: 1,
		eventInstanceOriginationDateTime: '2026-12-08T17:12:00Z',
		eventData,
	};
}

function sign(body: string, key = KEY): string {
	return `sha256=${createHmac('sha256', key).update(body, 'utf8').digest('base64')}`;
}

function headers(body: string, key = KEY): Record<string, string> {
	return {
		'content-type': 'application/json',
		'x-mindbody-signature': sign(body, key),
	};
}

const CREATED = JSON.stringify(envelopeOf('client.created'));
// The documented examples are for site 123; the handling tenant holds it.
const ctx = { key: KEY, options: { siteId: '123' } } as never;

/** The nested webhook for an event id (`client.created` -> `client.created`). */
function webhookOf(eventId: MindbodyEventId) {
	const [group, action] = eventId.split('.') as [string, string];
	// `unknown` because the nested tree is indexed by strings from the event id.
	const tree = mindbodyWebhooksNested as unknown as Record<
		string,
		Record<string, (typeof mindbodyWebhooksNested)['client']['created']>
	>;
	const webhook = tree[group]?.[action];
	if (!webhook) throw new Error(`no webhook for ${eventId}`);
	return webhook;
}

describe('Mindbody webhook signature', () => {
	it('accepts the documented HMAC of the raw body', () => {
		expect(
			verifyMindbodySignature(
				{ headers: headers(CREATED), rawBody: CREATED },
				KEY,
			),
		).toBe(true);
	});

	it('signs the exact text: unicode and spacing as received', () => {
		const spaced = JSON.stringify(
			envelopeOf('client.created', {
				...MINDBODY_EVENTS['client.created'].example,
				firstName: 'Zoë',
			}),
			null,
			2,
		);
		expect(
			verifyMindbodySignature(
				{ headers: headers(spaced), rawBody: spaced },
				KEY,
			),
		).toBe(true);
		expect(
			verifyMindbodySignature(
				{
					headers: headers(spaced),
					payload: JSON.parse(spaced),
					rawBody: JSON.stringify(JSON.parse(spaced)),
				},
				KEY,
			),
		).toBe(false);
	});

	it('tries every subscription key it is given', () => {
		const request = { headers: headers(CREATED, OTHER_KEY), rawBody: CREATED };
		expect(verifyMindbodySignature(request, KEY)).toBe(false);
		expect(verifyMindbodySignature(request, `${KEY} ${OTHER_KEY}`)).toBe(true);
		expect(verifyMindbodySignature(request, `${KEY}\n${OTHER_KEY}`)).toBe(true);
		expect(mindbodyWebhookKeys(` ${KEY}\n\n${OTHER_KEY} `)).toEqual([
			KEY,
			OTHER_KEY,
		]);
	});

	it('refuses a changed body, a wrong key, a missing or malformed signature, and an empty secret', () => {
		const signed = headers(CREATED);
		const changed = CREATED.replace('"siteId":123', '"siteId":124');
		expect(changed).not.toBe(CREATED);
		expect(
			verifyMindbodySignature({ headers: signed, rawBody: changed }, KEY),
		).toBe(false);
		expect(
			verifyMindbodySignature({ headers: signed, rawBody: CREATED }, OTHER_KEY),
		).toBe(false);
		expect(
			verifyMindbodySignature({ headers: {}, rawBody: CREATED }, KEY),
		).toBe(false);
		const bare = sign(CREATED).slice('sha256='.length);
		for (const value of [
			bare,
			'sha256=',
			'sha1=abc',
			`sha256=${bare}x`,
			'sha256=not base64!',
		]) {
			expect(
				verifyMindbodySignature(
					{ headers: { 'x-mindbody-signature': value }, rawBody: CREATED },
					KEY,
				),
			).toBe(false);
		}
		expect(
			verifyMindbodySignature({ headers: signed, rawBody: CREATED }, ''),
		).toBe(false);
		expect(
			verifyMindbodySignature({ headers: signed, rawBody: CREATED }, '  '),
		).toBe(false);
	});
});

describe('Mindbody webhook events', () => {
	const ids = Object.keys(MINDBODY_EVENTS) as MindbodyEventId[];

	it('covers every documented event', () => {
		expect(ids).toHaveLength(40);
	});

	it.each(ids)(
		'%s: a signed delivery of the documented example',
		async (eventId) => {
			const body = JSON.stringify(envelopeOf(eventId));
			const result = await webhookOf(eventId).handler(ctx, {
				headers: headers(body),
				payload: JSON.parse(body),
				rawBody: body,
			});
			expect(result).toMatchObject({
				success: true,
				data: { eventId, eventData: { siteId: expect.any(Number) } },
			});
		},
	);

	it('matches each event on the body alone (a Hub retry has no signature header)', () => {
		const bare = { headers: {}, body: JSON.parse(CREATED) };
		expect(mindbodyWebhooksNested.client.created.match(bare)).toBe(true);
		expect(mindbodyWebhooksNested.client.updated.match(bare)).toBe(false);
		expect(
			mindbodyEventIdOf({ body: { eventId: 'toString' } }),
		).toBeUndefined();
		expect(
			mindbodyEventIdOf({ body: { eventId: 'client.exploded' } }),
		).toBeUndefined();
		expect(mindbodyEventIdOf({ body: 'x'.repeat(600_000) })).toBeUndefined();
	});

	it('refuses an unsigned delivery unless Hub verified it', async () => {
		const unsigned = {
			headers: {},
			payload: JSON.parse(CREATED),
			rawBody: CREATED,
		};
		await expect(
			mindbodyWebhooksNested.client.created.handler(ctx, unsigned),
		).resolves.toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid Mindbody signature',
		});
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{ key: '', options: { siteId: '123' } } as never,
				{
					...unsigned,
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({ success: true });
	});

	it("answers 202 without processing a delivery for another business's site (X74)", async () => {
		const other = JSON.stringify(
			envelopeOf('client.created', {
				...MINDBODY_EVENTS['client.created'].example,
				siteId: 5734,
			}),
		);
		const request = {
			headers: headers(other),
			payload: JSON.parse(other),
			rawBody: other,
		};
		await expect(
			mindbodyWebhooksNested.client.created.handler(ctx, request),
		).resolves.toEqual({
			success: false,
			statusCode: 202,
			error:
				'Mindbody delivery acknowledged, not processed: no tenant holds site 5734',
		});
		// A tenant with no site (the default tenant of a multi-tenant instance) takes none.
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{ key: KEY, options: {} } as never,
				{
					headers: headers(CREATED),
					payload: JSON.parse(CREATED),
					rawBody: CREATED,
				},
			),
		).resolves.toMatchObject({ success: false, statusCode: 202 });
		// A stored site wins; a tenant other than the default ignores the siteId option.
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{
					key: KEY,
					tenantId: 'northside',
					options: { siteId: '123' },
					keys: { get_site_id: async () => '5734' },
				} as never,
				request,
			),
		).resolves.toMatchObject({ success: true });
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{
					key: KEY,
					tenantId: 'northside',
					options: { siteId: '123' },
				} as never,
				{
					headers: headers(CREATED),
					payload: JSON.parse(CREATED),
					rawBody: CREATED,
				},
			),
		).resolves.toMatchObject({ success: false, statusCode: 202 });
	});

	it('answers 202 without processing a signed delivery no key of the tenant verifies (X74)', async () => {
		const signed = {
			headers: headers(CREATED, OTHER_KEY),
			payload: JSON.parse(CREATED),
			rawBody: CREATED,
		};
		await expect(
			mindbodyWebhooksNested.client.created.handler(ctx, signed),
		).resolves.toMatchObject({
			success: false,
			statusCode: 202,
			error: expect.stringContaining('matches no key this tenant has'),
		});
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{ key: '', options: { siteId: '123' } } as never,
				signed,
			),
		).resolves.toMatchObject({
			success: false,
			statusCode: 202,
			error: expect.stringContaining('no signing key for this tenant'),
		});
	});

	it('answers 401 to a missing or malformed signature, whichever site the body names', async () => {
		const other = JSON.stringify(
			envelopeOf('client.created', {
				...MINDBODY_EVENTS['client.created'].example,
				siteId: 5734,
			}),
		);
		for (const signature of [undefined, 'md5=abc']) {
			await expect(
				mindbodyWebhooksNested.client.created.handler(ctx, {
					headers: signature ? { 'x-mindbody-signature': signature } : {},
					payload: JSON.parse(other),
					rawBody: other,
				}),
			).resolves.toEqual({
				success: false,
				statusCode: 401,
				error: 'Invalid Mindbody signature',
			});
		}
	});

	it("compares site ids as numbers: '0123' holds site 123", async () => {
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{ key: KEY, options: { siteId: '0123' } } as never,
				{
					headers: headers(CREATED),
					payload: JSON.parse(CREATED),
					rawBody: CREATED,
				},
			),
		).resolves.toMatchObject({ success: true });
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{
					key: KEY,
					tenantId: 'northside',
					keys: { get_site_id: async () => ' 00123 ' },
				} as never,
				{
					headers: headers(CREATED),
					payload: JSON.parse(CREATED),
					rawBody: CREATED,
				},
			),
		).resolves.toMatchObject({ success: true });
	});

	it('throws (core answers 500, Mindbody retries) when the stored site cannot be read; a missing account is no site', async () => {
		const delivery = {
			headers: headers(CREATED),
			payload: JSON.parse(CREATED),
			rawBody: CREATED,
		};
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{
					key: KEY,
					tenantId: 'northside',
					keys: {
						get_site_id: async () => {
							throw new Error('connection terminated');
						},
					},
				} as never,
				delivery,
			),
		).rejects.toThrow('connection terminated');
		await expect(
			mindbodyWebhooksNested.client.created.handler(
				{
					key: KEY,
					tenantId: 'default',
					options: {},
					keys: {
						get_site_id: async () => {
							throw new Error(
								'Account not found for tenant "default" and integration "mindbody". Make sure to create the account first.',
							);
						},
					},
				} as never,
				delivery,
			),
		).resolves.toMatchObject({ success: false, statusCode: 202 });
	});

	it('answers 400 for a signed delivery in the wrong shape', async () => {
		const body = JSON.stringify({
			...envelopeOf('client.created'),
			messageId: 7,
		});
		await expect(
			mindbodyWebhooksNested.client.created.handler(ctx, {
				headers: headers(body),
				payload: JSON.parse(body),
				rawBody: body,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('claims only signed deliveries naming a known event', () => {
		expect(
			matchMindbodyWebhook({
				headers: headers(CREATED),
				body: JSON.parse(CREATED),
			}),
		).toBe(true);
		expect(
			matchMindbodyWebhook({ headers: {}, body: JSON.parse(CREATED) }),
		).toBe(false);
		expect(
			matchMindbodyWebhook({
				headers: headers(CREATED),
				body: { eventId: 'charge.succeeded' },
			}),
		).toBe(false);
	});

	it('names the business by eventData.siteId (a number, or digits)', () => {
		const tenantOf = (eventData: unknown) =>
			matchMindbodyTenantWebhook({
				headers: {},
				body: { ...envelopeOf('client.created'), eventData },
			});
		expect(tenantOf({ siteId: -99 })).toEqual({
			linkType: 'site_id',
			externalId: '-99',
		});
		expect(tenantOf({ siteId: ' 5734 ' })).toEqual({
			linkType: 'site_id',
			externalId: '5734',
		});
		expect(tenantOf({ siteId: '0123' })).toEqual({
			linkType: 'site_id',
			externalId: '123',
		});
		expect(tenantOf({ siteId: 1.5 })).toBeNull();
		expect(tenantOf({ siteId: '5734; drop' })).toBeNull();
		expect(tenantOf(undefined)).toBeNull();
	});
});

describe('Mindbody webhooks through processWebhook', () => {
	it('verifies with the webhookSecret option and reports the event; a wrong key is not processed', async () => {
		const corsair = createCorsair({
			plugins: [
				mindbody({
					key: 'k',
					siteId: '123',
					webhookSecret: `${OTHER_KEY} ${KEY}`,
				}),
			],
		});
		await expect(
			processWebhook(corsair, headers(CREATED), CREATED),
		).resolves.toMatchObject({
			plugin: 'mindbody',
			action: 'client.created',
			response: { success: true },
		});
		const forged = JSON.stringify(envelopeOf('client.deactivated'));
		await expect(
			processWebhook(
				corsair,
				headers(forged, 'Wrong0123456789Wrong0123456789ab'),
				forged,
			),
		).resolves.toMatchObject({
			plugin: 'mindbody',
			action: 'client.deactivated',
			response: { success: false, statusCode: 202 },
		});
	});
});
