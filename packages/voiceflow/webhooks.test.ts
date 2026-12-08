import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { VoiceflowContext } from './index';
import { voiceflow } from './index';
import {
	matchVoiceflowTenantWebhook,
	matchVoiceflowWebhook,
	verifyVoiceflowSignature,
	voiceflowWebhooksNested,
} from './webhooks';

// Payloads copied from https://www.voiceflow.com/docs/api-reference/webhooks/session-lifecycle
// and .../org-events (Example ... payload sections).
const sessionStart = {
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
};
const projectCreated = {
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
};

const key = Buffer.from('voiceflow-svix-test-signing-key');
const secret = `whsec_${key.toString('base64')}`;
const ctx = { key: secret } as VoiceflowContext;

function signed(payload: object, now = Math.floor(Date.now() / 1000)) {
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

it.each(cases)(
	'verifies, matches and returns the full %s payload',
	async (type, event) => {
		const base = type.startsWith('organization.')
			? projectCreated
			: sessionStart;
		const payload = { ...base, type, data: { ...base.data, newField: true } };
		const request = signed(payload) as Parameters<typeof event.handler>[1];
		expect(
			event.match({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		await expect(event.handler(ctx, request)).resolves.toEqual({
			success: true,
			data: payload,
		});
		await expect(
			event.handler(ctx, { ...request, rawBody: `${request.rawBody} ` }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			event.handler({ key: 'whsec_b3RoZXIta2V5' } as VoiceflowContext, request),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('does not match an event of another type', () => {
	const request = signed(sessionStart);
	expect(
		voiceflowWebhooksNested.sessions.ended.match({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toBe(false);
});

it('rejects a delivery older than five minutes', () => {
	const now = Math.floor(Date.now() / 1000);
	const request = signed(sessionStart, now - 400) as never;
	expect(verifyVoiceflowSignature(request, secret)).toBe(false);
	expect(
		verifyVoiceflowSignature(signed(sessionStart, now) as never, secret),
	).toBe(true);
});

it('routes project events by project and organization events by organization', () => {
	expect(
		matchVoiceflowWebhook({ headers: {}, body: JSON.stringify(sessionStart) }),
	).toBe(true);
	expect(
		matchVoiceflowTenantWebhook({ headers: {}, body: sessionStart }),
	).toEqual({
		linkType: 'project_id',
		externalId: '69f9fa36eeb8f50e7cfd2d5f',
	});
	expect(
		matchVoiceflowTenantWebhook({ headers: {}, body: projectCreated }),
	).toEqual({
		linkType: 'organization_id',
		externalId: 'LVkmPy8AE2',
	});
	expect(
		matchVoiceflowTenantWebhook({
			headers: {},
			body: { ...sessionStart, type: 'runtime.unknown' },
		}),
	).toBeNull();
	expect(
		matchVoiceflowWebhook({
			headers: {},
			body: { type: 'runtime.session.start' },
		}),
	).toBe(false);
});

it.each(cases)(
	'accepts a Hub-verified %s without a signing secret',
	async (type, event) => {
		const payload = { ...sessionStart, type };
		const request = {
			rawBody: JSON.stringify(payload),
			payload,
			headers: {},
			hubVerified: true,
		} as Parameters<typeof event.handler>[1];
		await expect(
			event.handler({} as VoiceflowContext, request),
		).resolves.toEqual({
			success: true,
			data: payload,
		});
	},
);

it('answers a signed delivery through processWebhook with the default tenant secret', async () => {
	const corsair = createCorsair({
		plugins: [voiceflow({ webhookSecret: secret })],
	});
	const request = signed(sessionStart);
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
