import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { VoiceflowContext } from './index';
import { voiceflow } from './index';
import {
	matchVoiceflowTenantWebhook,
	matchVoiceflowWebhook,
	verifyVoiceflowSignature,
	voiceflowWebhookSecret,
	voiceflowWebhooksNested,
} from './webhooks';

// One documented example payload per event type, copied from Voiceflow's
// webhook docs ("Example ... payload" sections).
const documented = {
	// https://www.voiceflow.com/docs/api-reference/webhooks/session-lifecycle
	'runtime.session.start': {
		type: 'runtime.session.start',
		data: {
			environmentID: '6a15b5f6a85b1b570a8773cf',
			projectID: '69f9fa36eeb8f50e7cfd2d5f',
			sessionID: '6a15b6093f95e60007ec4e04',
			startTime: 1779807753396,
			userID: 'g4dq75wr6asov6z571860xg0',
			versionID: '6a15b5f6a85b1b570a8773cf',
			transcriptID: '6a15b6093f95e60007ec4e04',
			versionVariant: 'published',
			projectEnvironmentID: '6a15b5f6a85b1b570a8773d4',
			projectEnvironmentAlias: 'production',
		},
		resource: 'project-69f9fa36eeb8f50e7cfd2d5f',
		time: 1779807753433,
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/session-lifecycle
	'runtime.session.end': {
		type: 'runtime.session.end',
		data: {
			endTime: 1779807762998,
			environmentID: '6a15b5f6a85b1b570a8773cf',
			projectID: '69f9fa36eeb8f50e7cfd2d5f',
			sessionID: '6a15b6093f95e60007ec4e04',
			startTime: 1779807753396,
			userID: 'g4dq75wr6asov6z571860xg0',
			endReason: 'Session ended due to inactivity timeout',
			versionID: '6a15b5f6a85b1b570a8773cf',
			transcriptID: '6a15b6093f95e60007ec4e04',
			versionVariant: 'published',
			projectEnvironmentID: '6a15b5f6a85b1b570a8773d4',
			projectEnvironmentAlias: 'production',
		},
		resource: 'project-69f9fa36eeb8f50e7cfd2d5f',
		time: 1779807763081,
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/session-lifecycle
	'runtime.call.start': {
		type: 'runtime.call.start',
		data: {
			userID: '+19876543210',
			environmentID: '69f3df348d8088f34a622739',
			projectID: '6772da2e485189279fa5b9da',
			startTime: 1743563467788,
			platform: 'twilio',
			metadata: {
				callSid: 'CA01ed76f14fee29c50f5de59400474006',
				callType: 'inbound',
				userNumber: '+19876543210',
				agentNumber: '+17782006110',
			},
			sessionID: '69f3df3a3f95e60007ec4e04',
			versionID: '69f3df348d8088f34a622739',
			transcriptID: '69f3df3a3f95e60007ec4e04',
			versionVariant: 'published',
			projectEnvironmentID: '69f3df348d8088f34a62273f',
			projectEnvironmentAlias: 'production',
		},
		time: 1743563467874,
		resource: 'project-6772da2e485189279fa5b9da',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/session-lifecycle
	'runtime.call.end': {
		type: 'runtime.call.end',
		data: {
			userID: '+19876543210',
			environmentID: '69f3df348d8088f34a622739',
			projectID: '6772da2e485189279fa5b9da',
			startTime: 1743563467788,
			endTime: 1743563467834,
			endReason: 'hangup',
			platform: 'twilio',
			metadata: {
				callSid: 'CA01ed76f14fee29c50f5de59400474006',
				callType: 'inbound',
				userNumber: '+19876543210',
				agentNumber: '+17782006110',
			},
			sessionID: '69f3df3a3f95e60007ec4e04',
			versionID: '69f3df348d8088f34a622739',
			transcriptID: '69f3df3a3f95e60007ec4e04',
			versionVariant: 'published',
			projectEnvironmentID: '69f3df348d8088f34a62273f',
			projectEnvironmentAlias: 'production',
		},
		time: 1743563467874,
		resource: 'project-6772da2e485189279fa5b9da',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/evaluation-events
	'transcript.evaluated': {
		type: 'transcript.evaluated',
		data: {
			transcriptID: '66a000000000000000000004',
			sessionID: '66a000000000000000000004',
			projectID: '66a000000000000000000001',
			environmentID: '66a000000000000000000002',
			projectEnvironmentID: '66a000000000000000000003',
			trigger: 'session',
			endedAt: 1796313600000,
			evaluatedAt: 1796313660000,
			evaluations: [
				{
					evaluationID: '66a000000000000000000005',
					name: 'Customer satisfied',
					type: 'boolean',
					status: 'succeeded',
					value: true,
					reason: 'The customer confirmed the answer helped.',
				},
				{
					evaluationID: '66a000000000000000000006',
					name: 'Conversation summary',
					type: 'string',
					status: 'retrying',
				},
				{
					evaluationID: '66a000000000000000000007',
					name: 'Resolution',
					type: 'option',
					status: 'failed',
					error: 'exceeds_context_window',
				},
			],
		},
		time: 1796313660010,
		resource: 'project-66a000000000000000000001',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/evaluation-events
	'transcript.evaluation.completed': {
		type: 'transcript.evaluation.completed',
		data: {
			transcriptID: '66a000000000000000000004',
			sessionID: '66a000000000000000000004',
			projectID: '66a000000000000000000001',
			environmentID: '66a000000000000000000002',
			projectEnvironmentID: '66a000000000000000000003',
			trigger: 'retry',
			attempt: 2,
			batchID: null,
			evaluatedAt: 1796313720000,
			evaluation: {
				evaluationID: '66a000000000000000000006',
				name: 'Conversation summary',
				type: 'string',
				status: 'succeeded',
				value: 'The customer received an answer to their support question.',
				reason: 'The transcript contains a resolved support exchange.',
			},
		},
		time: 1796313720010,
		resource: 'project-66a000000000000000000001',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/evaluation-events
	'transcript.evaluation.batch.completed': {
		type: 'transcript.evaluation.batch.completed',
		data: {
			batchID: '8b7da2c2-66a4-4bc7-86aa-6f44a75a11f1',
			projectID: '66a000000000000000000001',
			trigger: 'api',
			status: 'partial',
			evaluationIDs: [
				'66a000000000000000000005',
				'66a000000000000000000006',
				'66a000000000000000000007',
			],
			startedAt: 1796313800000,
			completedAt: 1796313860000,
			counts: {
				transcripts: 2,
				succeeded: 4,
				retrying: 1,
				failed: 1,
				skipped: 0,
			},
		},
		time: 1796313860010,
		resource: 'project-66a000000000000000000001',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/monitoring-traces
	'monitoring.traces': {
		type: 'monitoring.traces',
		data: {
			resourceSpans: [
				{
					resource: {
						attributes: [
							{ key: 'service.name', value: { stringValue: 'voiceflow' } },
							{
								key: 'voiceflow.project.id',
								value: { stringValue: 'project-example' },
							},
							{
								key: 'voiceflow.project.name',
								value: { stringValue: 'Order support' },
							},
							{
								key: 'voiceflow.environment.id',
								value: { stringValue: 'environment-example' },
							},
							{
								key: 'voiceflow.environment.name',
								value: { stringValue: 'Main' },
							},
							{
								key: 'deployment.environment.name',
								value: { stringValue: 'main' },
							},
							{ key: 'service.version', value: { stringValue: 'V2.00' } },
						],
					},
					scopeSpans: [
						{
							scope: { name: 'voiceflow' },
							spans: [
								{
									traceId: '4c9d7918e21a9d73ed23a441bf065cbe',
									spanId: '1ca490a8bcc2d5fd',
									name: 'voiceflow.turn',
									kind: 2,
									startTimeUnixNano: '1796320800000000000',
									endTimeUnixNano: '1796320801500000000',
									attributes: [
										{
											key: 'voiceflow.request.type',
											value: { stringValue: 'text' },
										},
										{
											key: 'voiceflow.turn.degraded',
											value: { boolValue: false },
										},
										{
											key: 'voiceflow.turn.time_to_first_response_ms',
											value: { intValue: '400' },
										},
										{
											key: 'gen_ai.conversation.id',
											value: { stringValue: 'transcript-example' },
										},
										{
											key: 'voiceflow.turn.id',
											value: { stringValue: 'turn-example' },
										},
									],
									events: [],
									status: { code: 0 },
								},
							],
							schemaUrl: 'https://opentelemetry.io/schemas/1.43.0',
						},
					],
					schemaUrl: 'https://opentelemetry.io/schemas/1.43.0',
				},
			],
		},
		time: 1796320801600,
		resource: 'project-project-example',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/org-events
	'organization.project.created': {
		data: {
			createdBy: { type: 'user', userEmail: 'user@voiceflow.com' },
			organizationID: 'LVkmPy8AE2',
			projectID: '6a16f4549e4196323d8a49b9',
			projectMetadata: { name: 'My new project' },
			workspaceID: '95kwAZ63nO',
		},
		resource: 'organization-LVkmPy8AE2',
		time: 1779889237608,
		type: 'organization.project.created',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/org-events
	'organization.project.deleted': {
		data: {
			deletedBy: { type: 'user', userEmail: 'user@voiceflow.com' },
			organizationID: 'LVkmPy8AE2',
			projectID: '6a16f4789e4196323d8a49c3',
			projectMetadata: { name: 'Legacy support agent' },
			workspaceID: '95kwAZ63nO',
		},
		resource: 'organization-LVkmPy8AE2',
		time: 1779889287387,
		type: 'organization.project.deleted',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/org-events
	'organization.project.environment.created': {
		data: {
			createdBy: { type: 'user', userEmail: 'user@voiceflow.com' },
			createdProjectEnvironmentID: '6a16f4dc9e4196323d8a49e5',
			createdProjectEnvironmentMetadata: {
				alias: 'optimizeglobalprompt',
				isLive: false,
				name: 'Optimize global prompt',
				trafficPercentage: 0,
			},
			organizationID: 'LVkmPy8AE2',
			projectID: '69e8b60a99c9a35e1a5e8872',
			projectMetadata: { name: 'My support agent' },
			source: {
				environmentID: '69e8b60a99c9a35e1a5e8875',
				environmentMetadata: {
					alias: 'main',
					isLive: true,
					name: 'Main',
					trafficPercentage: 70,
				},
				type: 'environment',
			},
			workspaceID: '95kwAZ63nO',
		},
		resource: 'organization-LVkmPy8AE2',
		time: 1779889372749,
		type: 'organization.project.environment.created',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/org-events
	'organization.project.environment.published': {
		data: {
			organizationID: 'LVkmPy8AE2',
			projectID: '69e8b60a99c9a35e1a5e8872',
			projectMetadata: { name: 'My support agent' },
			publishedBy: { type: 'user', userEmail: 'user@voiceflow.com' },
			publishedProjectEnvironmentID: '69e8b60a99c9a35e1a5e8875',
			publishedProjectEnvironmentMetadata: {
				alias: 'main',
				isLive: true,
				name: 'Main',
				trafficPercentage: 70,
			},
			publishedVersionIDAfter: '6a16f4b29e4196323d8a49db',
			publishedVersionIDBefore: '69e8e543ce546b913fc2c965',
			workspaceID: '95kwAZ63nO',
		},
		resource: 'organization-LVkmPy8AE2',
		time: 1779889330124,
		type: 'organization.project.environment.published',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/org-events
	'organization.project.environment.merged': {
		data: {
			mergedBy: { type: 'user', userEmail: 'user@voiceflow.com' },
			organizationID: 'LVkmPy8AE2',
			projectID: '69e8b60a99c9a35e1a5e8872',
			projectMetadata: { name: 'My support agent' },
			sourceProjectEnvironmentID: '6a16f4dc9e4196323d8a49e5',
			sourceProjectEnvironmentMetadata: {
				alias: 'optimizeglobalprompt',
				isLive: false,
				name: 'Optimize global prompt',
				trafficPercentage: 0,
			},
			sourceProjectEnvironmentRemoved: true,
			targetProjectEnvironmentID: '69e8b60a99c9a35e1a5e8875',
			targetProjectEnvironmentMetadata: {
				alias: 'main',
				isLive: true,
				name: 'Main',
				trafficPercentage: 70,
			},
			workspaceID: '95kwAZ63nO',
		},
		resource: 'organization-LVkmPy8AE2',
		time: 1779889488361,
		type: 'organization.project.environment.merged',
	},
	// https://www.voiceflow.com/docs/api-reference/webhooks/org-events
	'organization.project.environment.deleted': {
		data: {
			deletedBy: { type: 'user', userEmail: 'user@voiceflow.com' },
			deletedProjectEnvironmentID: '69e8b64d99c9a35e1a5e888b',
			deletedProjectEnvironmentMetadata: {
				alias: 'feature-upselling',
				isLive: false,
				name: 'Old unused environment',
				trafficPercentage: 0,
			},
			organizationID: 'LVkmPy8AE2',
			projectID: '69e8b60a99c9a35e1a5e8872',
			projectMetadata: { name: 'My support agent' },
			workspaceID: '95kwAZ63nO',
		},
		resource: 'organization-LVkmPy8AE2',
		time: 1779889527687,
		type: 'organization.project.environment.deleted',
	},
} as const;

// Project webhook (Monitoring) and organization webhook secrets differ.
const projectKey = Buffer.from('voiceflow-project-webhook-test-key');
const orgKey = Buffer.from('voiceflow-organization-webhook-key');
const projectSecret = `whsec_${projectKey.toString('base64')}`;
const orgSecret = `whsec_${orgKey.toString('base64')}`;

/** A named tenant's context: the project secret from keyBuilder, the organization secret stored. */
function tenantCtx(storedOrg: string | null = orgSecret): VoiceflowContext {
	return {
		key: projectSecret,
		tenantId: 'acme-support',
		options: {},
		keys: { get_organization_webhook_secret: async () => storedOrg },
	} as unknown as VoiceflowContext;
}

function signed(
	payload: object,
	key: Buffer,
	now = Math.floor(Date.now() / 1000),
) {
	const rawBody = JSON.stringify(payload);
	const signature = createHmac('sha256', key)
		.update(`msg_2ZxQ9.${now}.${rawBody}`)
		.digest('base64');
	return {
		rawBody,
		payload,
		headers: {
			'svix-id': 'msg_2ZxQ9',
			'svix-timestamp': String(now),
			'svix-signature': `v1,AAAA v1,${signature}`,
		},
	};
}

const cases = [
	['runtime.session.start', voiceflowWebhooksNested.sessions.started],
	['runtime.session.end', voiceflowWebhooksNested.sessions.ended],
	['runtime.call.start', voiceflowWebhooksNested.calls.started],
	['runtime.call.end', voiceflowWebhooksNested.calls.ended],
	[
		'transcript.evaluated',
		voiceflowWebhooksNested.evaluations.transcriptEvaluated,
	],
	[
		'transcript.evaluation.completed',
		voiceflowWebhooksNested.evaluations.completed,
	],
	[
		'transcript.evaluation.batch.completed',
		voiceflowWebhooksNested.evaluations.batchCompleted,
	],
	['monitoring.traces', voiceflowWebhooksNested.monitoring.traces],
	['organization.project.created', voiceflowWebhooksNested.projects.created],
	['organization.project.deleted', voiceflowWebhooksNested.projects.deleted],
	[
		'organization.project.environment.created',
		voiceflowWebhooksNested.environments.created,
	],
	[
		'organization.project.environment.published',
		voiceflowWebhooksNested.environments.published,
	],
	[
		'organization.project.environment.merged',
		voiceflowWebhooksNested.environments.merged,
	],
	[
		'organization.project.environment.deleted',
		voiceflowWebhooksNested.environments.deleted,
	],
] as const;

// Svix's published test vector (docs.svix.com, "Verifying payloads manually").
it('verifies Svix\u2019s published test vector', () => {
	const request = {
		rawBody: '{"test": 2432232314}',
		payload: { test: 2432232314 },
		headers: {
			'svix-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
			'svix-timestamp': '1614265330',
			'svix-signature': 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
		},
	} as never;
	const secret = 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw';
	expect(verifyVoiceflowSignature(request, secret, 1614265330_000)).toBe(true);
	expect(
		verifyVoiceflowSignature(request, secret, 1614265330_000 + 301_000),
	).toBe(false);
	expect(
		verifyVoiceflowSignature(request, 'whsec_b3RoZXIta2V5', 1614265330_000),
	).toBe(false);
});

it.each(cases)(
	'verifies, matches and returns the documented %s payload',
	async (type, event) => {
		const payload = documented[type];
		expect(payload.type).toBe(type);
		const scopeKey = payload.resource.startsWith('organization-')
			? orgKey
			: projectKey;
		const otherKey = scopeKey === orgKey ? projectKey : orgKey;
		const request = signed(payload, scopeKey) as Parameters<
			typeof event.handler
		>[1];
		expect(
			event.match({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		await expect(event.handler(tenantCtx(), request)).resolves.toEqual({
			success: true,
			data: payload,
		});
		// Tampered body, and the other scope's secret, are both refused.
		await expect(
			event.handler(tenantCtx(), {
				...request,
				rawBody: `${request.rawBody} `,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			event.handler(
				tenantCtx(),
				signed(payload, otherKey) as Parameters<typeof event.handler>[1],
			),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('refuses an organization event when the account stores no organization secret', async () => {
	const payload = documented['organization.project.created'];
	await expect(
		voiceflowWebhooksNested.projects.created.handler(
			tenantCtx(null),
			signed(payload, orgKey) as never,
		),
	).resolves.toEqual({
		success: false,
		statusCode: 401,
		error: 'No Voiceflow webhook secret stored for this organization',
	});
});

it('does not match an event of another type', () => {
	const request = signed(documented['runtime.session.start'], projectKey);
	expect(
		voiceflowWebhooksNested.sessions.ended.match({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toBe(false);
});

it('rejects a delivery older than five minutes', () => {
	const now = Math.floor(Date.now() / 1000);
	const payload = documented['runtime.session.start'];
	expect(
		verifyVoiceflowSignature(
			signed(payload, projectKey, now - 400) as never,
			projectSecret,
		),
	).toBe(false);
	expect(
		verifyVoiceflowSignature(
			signed(payload, projectKey, now) as never,
			projectSecret,
		),
	).toBe(true);
});

it('routes project events by project and organization events by organization', () => {
	expect(
		matchVoiceflowWebhook({
			headers: {},
			body: JSON.stringify(documented['runtime.session.start']),
		}),
	).toBe(true);
	expect(
		matchVoiceflowTenantWebhook({
			headers: {},
			body: documented['runtime.session.start'],
		}),
	).toEqual({ linkType: 'project_id', externalId: '69f9fa36eeb8f50e7cfd2d5f' });
	expect(
		matchVoiceflowTenantWebhook({
			headers: {},
			body: documented['organization.project.created'],
		}),
	).toEqual({ linkType: 'organization_id', externalId: 'LVkmPy8AE2' });
	expect(
		matchVoiceflowTenantWebhook({
			headers: {},
			body: { ...documented['runtime.session.start'], type: 'runtime.unknown' },
		}),
	).toBeNull();
	expect(
		matchVoiceflowWebhook({
			headers: {},
			body: { type: 'runtime.session.start' },
		}),
	).toBe(false);
});

it('declares every account field the tenant matcher returns', () => {
	const fields: readonly string[] =
		voiceflow().authConfig?.api_key?.account ?? [];
	expect(fields).toEqual(
		expect.arrayContaining(['project_id', 'organization_id']),
	);
});

// Rule 13 / X19: a named tenant's stored secrets beat the factory options.
it('uses a named tenant\u2019s stored secrets over the factory options', async () => {
	const plugin = voiceflow({
		webhookSecret: 'whsec_ZmFjdG9yeS1wcm9qZWN0LXNlY3JldA==',
		organizationWebhookSecret: 'whsec_ZmFjdG9yeS1vcmctc2VjcmV0',
	});
	const keyBuilder = plugin.keyBuilder as unknown as (
		ctx: object,
		source: string,
	) => Promise<string>;
	await expect(
		keyBuilder(
			{
				tenantId: 'acme-support',
				keys: { get_webhook_signature: async () => projectSecret },
			},
			'webhook',
		),
	).resolves.toBe(projectSecret);
	await expect(
		keyBuilder(
			{
				tenantId: 'default',
				keys: { get_webhook_signature: async () => null },
			},
			'webhook',
		),
	).resolves.toBe('whsec_ZmFjdG9yeS1wcm9qZWN0LXNlY3JldA==');
	const event = documented['organization.project.created'];
	await expect(
		voiceflowWebhookSecret(
			{ ...tenantCtx(), options: plugin.options } as VoiceflowContext,
			event,
		),
	).resolves.toBe(orgSecret);
	await expect(
		voiceflowWebhookSecret(
			{
				...tenantCtx(null),
				tenantId: 'default',
				options: plugin.options,
			} as VoiceflowContext,
			event,
		),
	).resolves.toBe('whsec_ZmFjdG9yeS1vcmctc2VjcmV0');
});

it.each(cases)(
	'accepts a Hub-verified %s without a signing secret',
	async (type, event) => {
		const payload = documented[type];
		const request = {
			rawBody: JSON.stringify(payload),
			payload,
			headers: {},
			hubVerified: true,
		} as Parameters<typeof event.handler>[1];
		await expect(
			event.handler({ options: {} } as VoiceflowContext, request),
		).resolves.toEqual({ success: true, data: payload });
	},
);

it('answers a signed delivery through processWebhook with the default tenant secret', async () => {
	const corsair = createCorsair({
		plugins: [voiceflow({ webhookSecret: projectSecret })],
	});
	const request = signed(documented['runtime.session.start'], projectKey);
	const result = await processWebhook(
		corsair,
		request.headers,
		request.rawBody,
	);
	expect(result).toMatchObject({
		plugin: 'voiceflow',
		action: 'sessions.started',
		response: { success: true },
	});
});
