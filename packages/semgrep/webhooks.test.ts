import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { semgrep } from './index';
import { match, webhookContract, webhooks } from './webhooks';

const secret = randomBytes(24).toString('hex');
const sign = (text: string, key = secret) => ({
	'X-Semgrep-Signature-256': createHmac('sha256', key)
		.update(text)
		.digest('hex'),
});
const scan = {
	semgrep_scan: {
		id: 27714135,
		hashed_id: 'Y4QdEwR2qPgK',
		deployment_id: 1,
		repository_id: 158684,
		meta: { commit_title: 'café 🚀' },
	},
};

it('routes a signed scan through processWebhook and passes only IDs to the result hook', async () => {
	const raw = JSON.stringify(scan, null, 2);
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			semgrep({
				webhookSecret: secret,
				webhookHooks: { events: { received: { before, after } } },
			}),
		],
	});
	const headers = sign(raw);
	expect(match({ headers, body: scan })).toBe(true);
	const result = await processWebhook(client, headers, raw);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: {
			deliveryId: createHash('sha256')
				.update(JSON.stringify(scan))
				.digest('hex'),
			events: [
				{
					eventType: 'semgrep_scan',
					resourceId: '27714135',
					hashedId: 'Y4QdEwR2qPgK',
					repositoryId: '158684',
					deploymentId: '1',
				},
			],
		},
	});
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toContain('café');
	await processWebhook(client, headers, raw.replace('café', 'tea'));
	await processWebhook(client, {}, raw);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});

it('accepts Python compact ASCII escaping for a batch of findings and incidents', async () => {
	const rawBody = JSON.stringify(
		[
			{
				semgrep_finding: {
					id: 'hash',
					numeric_id: 9,
					check_id: 'rule',
					first_seen_scan_id: 'scan',
					message: 'café 🚀',
				},
			},
			{
				semgrep_supply_chain_incident: {
					incident_id: 67,
					deployment_id: 1,
					matching_projects: {
						items: [{ repository_id: 1234 }, { repository_id: 5678 }],
					},
				},
			},
		],
		null,
		2,
	);
	const compact =
		'[{"semgrep_finding":{"id":"hash","numeric_id":9,"check_id":"rule","first_seen_scan_id":"scan","message":"caf\\u00e9 \\ud83d\\ude80"}},{"semgrep_supply_chain_incident":{"incident_id":67,"deployment_id":1,"matching_projects":{"items":[{"repository_id":1234},{"repository_id":5678}]}}}]';
	const req = {
		headers: sign(compact),
		query: {},
		url: 'https://example.org',
		rawBody,
		payload: JSON.parse(rawBody),
	};
	expect(await webhookContract.verify(req, secret)).toBe(true);
	expect(await webhookContract.eventName(req)).toBe('events.received');
	const result = await webhooks.events.received.handler(
		{ key: secret } as never,
		req,
	);
	expect(result).toMatchObject({
		success: true,
		data: {
			events: [
				{
					eventType: 'semgrep_finding',
					resourceId: '9',
					hashedId: 'hash',
					checkId: 'rule',
					firstSeenScanId: 'scan',
				},
				{
					eventType: 'semgrep_supply_chain_incident',
					resourceId: '67',
					repositoryIds: ['1234', '5678'],
				},
			],
		},
	});
	expect(JSON.stringify(result)).not.toContain('café');
});

it('refuses unsigned, duplicate, malformed and short-secret signatures', async () => {
	const rawBody = JSON.stringify(scan);
	const headers = sign(rawBody);
	const req = {
		headers,
		query: {},
		url: 'https://example.org',
		rawBody,
		payload: scan,
	};
	for (const invalid of [
		{},
		{ ...headers, 'x-semgrep-signature-256': 'another' },
		sign('different'),
		{ 'x-semgrep-signature-256': 'not-hex' },
	]) {
		expect(
			await webhookContract.verify({ ...req, headers: invalid }, secret),
		).toBe(false);
		expect(
			await webhooks.events.received.handler({ key: secret } as never, {
				...req,
				headers: invalid,
			}),
		).toMatchObject({ success: false, statusCode: 401 });
	}
	expect(
		await webhookContract.verify(
			{ ...req, headers: sign(rawBody, 'short') },
			'short',
		),
	).toBe(false);
	expect(match({ headers, body: { unrelated: true } })).toBe(false);
	expect(match({ headers, body: [] })).toBe(false);
});
