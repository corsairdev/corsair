import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sixtyfour } from './index';
import samples from './webhook-fixtures.json';
import {
	matchSixtyfourTenantWebhook,
	verifySixtyfourSignature,
} from './webhooks';

const secret = 'mock-sixtyfour-signing-secret';
const secondary = 'mock-sixtyfour-second-secret';
const sampleJob = samples.find((sample) => 'job_id' in sample)!;
const sampleWorkflow = samples.find((sample) => 'event_id' in sample)!;
const sampleField = samples.find(
	(sample) => sample.type === 'monitor.field.changed',
)!;
const sampleRun = samples.find(
	(sample) => sample.type === 'monitor.run.completed',
)!;
const cases = [
	['jobs.succeeded', sampleJob],
	[
		'jobs.failed',
		{
			job_id: 'job_failed',
			status: 'failed',
			error: { code: 'provider_error', detail: 'Search failed' },
			result: null,
		},
	],
	[
		'jobs.canceled',
		{ job_id: 'job_canceled', status: 'canceled', result: null },
	],
	['workflows.completed', sampleWorkflow],
	['monitors.fieldChanged', sampleField],
	[
		'monitors.executionCompleted',
		{
			monitor_id: 'monitor_example',
			row_id: 'row_example',
			event_group_id: 'group_example',
			type: 'monitor.execution.completed',
		},
	],
	[
		'monitors.executionFailed',
		{
			type: 'monitor.execution.failed',
			monitor_id: 'monitor_example',
			row_id: 'row_example',
			event_group_id: 'group_example',
		},
	],
	['monitors.runCompleted', sampleRun],
] as const;

function headers(
	raw: string,
	key = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const mac = createHmac('sha256', key)
		.update(`${timestamp}.${raw}`)
		.digest('hex');
	return { 'sixtyfour-signature': `t=${timestamp},v1=${mac}` };
}

it.each(cases)(
	'dispatches %s including a verified retry without the signature header',
	async (action, payload) => {
		const corsair = createCorsair({
			plugins: [sixtyfour({ webhookSecret: secret })],
		});
		const raw = JSON.stringify(payload, null, 2);
		await expect(
			processWebhook(corsair, headers(raw), raw),
		).resolves.toMatchObject({
			action,
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, {}, raw, undefined, {
				plugin: 'sixtyfour',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ action, response: { success: true } });
	},
);

it('accepts either signature during rotation and respects the five-minute tolerance', () => {
	const raw = JSON.stringify(sampleJob, null, 2);
	const time = Math.floor(Date.now() / 1000);
	const original = headers(raw, secret, time);
	const other = headers(raw, secondary, time)['sixtyfour-signature'].split(
		',',
	)[1];
	const rotated = {
		'sixtyfour-signature': `${original['sixtyfour-signature']},${other}`,
	};
	expect(
		verifySixtyfourSignature(
			{ headers: rotated, rawBody: raw, payload: sampleJob },
			secondary,
			time * 1000,
		),
	).toBe(true);
	expect(
		verifySixtyfourSignature(
			{ headers: original, rawBody: raw, payload: sampleJob },
			secret,
			(time + 301) * 1000,
		),
	).toBe(false);
	expect(
		verifySixtyfourSignature(
			{
				headers: original,
				rawBody: JSON.stringify(sampleJob),
				payload: sampleJob,
			},
			secret,
		),
	).toBe(false);
});

it('routes an organization delivery and rejects a valid signature from the wrong tenant', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'sixtyfour', 'eu');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'sixtyfour-account-us',
				created_at: now,
				updated_at: now,
				tenant_id: 'us',
				integration_id: 'sixtyfour-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [sixtyfour()],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const [tenant, org, key] of [
			['eu', 'org_eu', secret],
			['us', 'org_us', secondary],
		] as const) {
			const { keys } = corsair.withTenant(tenant).sixtyfour;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(key);
			await keys.set_webhook_routing_id(org);
		}
		const body = { ...sampleWorkflow, organization_id: 'org_eu' };
		const raw = JSON.stringify(body);
		const otherRaw = JSON.stringify({
			...sampleWorkflow,
			organization_id: 'org_us',
		});
		expect(matchSixtyfourTenantWebhook({ headers: {}, body })).toEqual({
			linkType: 'webhook_routing_id',
			externalId: 'org_eu',
		});
		await expect(
			processWebhook(corsair, headers(raw), raw),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, headers(otherRaw), otherRaw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, headers(otherRaw, secondary), otherRaw),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		testDb.cleanup();
	}
});

it('does not call before or after hooks until the signature is verified', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			sixtyfour({
				webhookSecret: secret,
				webhookHooks: { jobs: { succeeded: { before, after } } },
			}),
		],
	});
	const raw = JSON.stringify(sampleJob);
	await expect(
		processWebhook(corsair, headers(raw, secondary), raw),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, headers(raw), raw),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
