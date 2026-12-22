import { createHash } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { LivestormContext } from './index';
import { livestorm } from './index';
import samples from './webhook-fixtures.json';
import {
	livestormWebhooks,
	matchLivestormTenant,
	matchLivestormWebhook,
} from './webhooks';

const secret = 'synthetic-livestorm-signing-key';
const now = 1_800_000_000;
const body = samples[0];
const org = body?.data.meta.webhook.organization_id;
const signing = (rawBody: string, timestamp = now, signingKey = secret) =>
	`${timestamp},${createHash('sha256').update(`${timestamp}${signingKey}${rawBody}`).digest('hex')}`;
const context = (organizationId = org, webhookSecret = secret) =>
	({
		key: JSON.stringify({ secret: webhookSecret, organizationId }),
	}) as LivestormContext;

beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(now * 1000);
});

it('passes only signed event references to the configured after hook', async () => {
	const example = samples.find(
		(sample) => sample.data.meta.webhook.event === 'people.registered',
	);
	if (!example) throw new Error('Missing example Livestorm registration');
	const rawBody = JSON.stringify(example);
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			livestorm({
				webhookOrganizationId: example.data.meta.webhook.organization_id,
				webhookSecret: secret,
				webhookHooks: { events: { personRegistered: { after } } },
			}),
		],
	});
	expect(
		await client.livestorm.webhooks.events.personRegistered.handler({
			headers: { 'x-livestorm-signature': signing(rawBody) },
			payload: { data: { ...example.data, id: 'untrusted-input-id' } },
			rawBody,
		}),
	).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1].data).toEqual({
		data: {
			id: example.data.id,
			type: example.data.type,
			meta: example.data.meta,
		},
	});
});

it.each(samples)(
	'verifies a vendor sample and routes by the signed organization',
	async (payload) => {
		const rawBody = JSON.stringify(payload, null, 2);
		const headers = { 'X-Livestorm-Signature': signing(rawBody) };
		const request = { headers, body: rawBody };
		expect(matchLivestormWebhook(request)).toBe(true);
		const organizationId = payload.data.meta.webhook.organization_id;
		expect(matchLivestormTenant(request)).toEqual({
			linkType: 'webhook_organization_id',
			externalId: organizationId,
		});
		const hooks = Object.values(livestormWebhooks.events).filter((entry) =>
			entry.match(request),
		);
		expect(hooks).toHaveLength(1);
		const result = await hooks[0]?.handler(context(organizationId), {
			headers,
			rawBody,
			payload,
		});
		expect(result).toMatchObject({
			success: true,
			data: { data: { id: payload.data.id } },
		});
		expect(JSON.stringify(result)).not.toMatch(
			/test-pin|connection_link|password_key/,
		);
	},
);

it('rejects stale, future, missing, mismatched and changed signatures', async () => {
	if (!body) throw new Error('Missing example webhook');
	const rawBody = JSON.stringify(body);
	const handler = livestormWebhooks.events.eventCreated.handler;
	for (const signature of [
		undefined,
		signing(rawBody, now - 6),
		signing(rawBody, now + 6),
		signing(rawBody, now, 'wrong-secret'),
		signing(rawBody + ' '),
		'bad-signature',
	]) {
		await expect(
			handler(context(), {
				headers: { 'x-livestorm-signature': signature },
				rawBody,
				payload: body,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	}
	const headers = { 'x-livestorm-signature': signing(rawBody) };
	await expect(
		handler(context('wrong-org'), { headers, rawBody, payload: body }),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(context(), { headers, payload: body }),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler(context(), { headers: {}, payload: body, hubVerified: true }),
	).resolves.toMatchObject({ statusCode: 200 });
});
