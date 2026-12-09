import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { meshy } from './index';
import {
	matchMeshyTenantWebhook,
	matchMeshyWebhook,
	meshyWebhookSchemas,
	meshyWebhooksNested,
	verifyMeshyWebhookSecret,
} from './webhooks';

const SECRET = 'meshy-webhook-secret-for-tests-0001';
const USER_ID = '7f3c2a10-5b4e-4d8a-9c61-2e0f8b9d4a37';

// https://docs.meshy.ai/api/v2/webhooks#deliveries: "A v2 delivery".
const succeeded = {
	id: '018a210d-8ba4-705c-b111-1f1776f7f578',
	type: 'image-to-3d',
	status: 'SUCCEEDED',
	progress: 100,
	created_at: 1791846275575,
	started_at: 1791846275578,
	finished_at: 1791846334536,
	expires_at: 1792105534536,
	preceding_tasks: 0,
	consumed_credits: 30,
	task_error: null,
	input: {
		image_url: 'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
		texture_model: 'meshy-7',
	},
	output: {
		model_urls: {
			glb: 'https://assets.meshy.ai/***/tasks/018a210d-8ba4-705c-b111-1f1776f7f578/output/model.glb?Expires=***',
		},
		thumbnail_url:
			'https://assets.meshy.ai/***/tasks/018a210d-8ba4-705c-b111-1f1776f7f578/output/preview.png?Expires=***',
		thumbnail_urls: null,
		texture_urls: [
			{
				base_color:
					'https://assets.meshy.ai/***/tasks/018a210d-8ba4-705c-b111-1f1776f7f578/output/texture_0.png?Expires=***',
				metallic: null,
				roughness: null,
				normal: null,
				metallic_roughness: null,
				emission: null,
			},
		],
	},
};

// https://docs.meshy.ai/api/v2/tasks#the-task-object: "A task in progress", with the
// `progress` of 50 that a delivery sends (webhooks page, "Deliveries").
const inProgress = {
	id: '018a210d-8ba4-705c-b111-1f1776f7f578',
	type: 'image-to-3d',
	status: 'IN_PROGRESS',
	progress: 50,
	created_at: 1791846275575,
	started_at: 1791846275578,
	finished_at: null,
	expires_at: null,
	preceding_tasks: 0,
	consumed_credits: 30,
	task_error: null,
	input: {
		image_url: 'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
		texture_model: 'meshy-7',
	},
	output: null,
};

// https://docs.meshy.ai/api/v2/tasks#the-task-object: "A failed task".
const failed = {
	id: '018a210d-8ba4-705c-b111-1f1776f7f578',
	type: 'convert',
	status: 'FAILED',
	progress: 0,
	created_at: 1790911760868,
	started_at: 1790911760873,
	finished_at: 1790911770684,
	expires_at: null,
	preceding_tasks: 0,
	consumed_credits: 0,
	task_error: {
		type: 'invalid_input',
		code: 'invalid_input',
		message:
			'No valid objects found in uploaded model. The file may be empty or contain no importable geometry.',
		doc_url: 'https://docs.meshy.ai/en/api/v2/errors#invalid-input',
	},
	input: {
		model_url: 'https://example.com/model.glb',
		target_formats: ['fbx'],
	},
	output: null,
};

// Meshy's docs show no canceled task: this is the in-progress task with the values the
// webhooks page gives a canceled one (`progress` 0, no result).
const canceled = {
	...inProgress,
	status: 'CANCELED',
	progress: 0,
	finished_at: 1791846290000,
};

function headers(extra: Record<string, string> = {}) {
	return {
		'Content-Type': 'application/json',
		'Meshy-Webhook-Version': 'v2',
		'User-Agent': 'MeshyAPIWebhook/1.0.0',
		'X-MESHY-API-WEBHOOK-SECRET-KEY': SECRET,
		'X-MESHY-API-WEBHOOK-USER-ID': USER_ID,
		...extra,
	};
}

const corsair = () =>
	createCorsair({
		plugins: [meshy({ key: 'msy_test', webhookSecret: SECRET })],
	});

describe('Meshy task webhooks', () => {
	it.each([
		['tasks.inProgress', inProgress],
		['tasks.succeeded', succeeded],
		['tasks.failed', failed],
		['tasks.canceled', canceled],
	])('routes a %s delivery and checks the secret', async (action, body) => {
		const result = await processWebhook(
			corsair(),
			headers(),
			JSON.stringify(body),
		);
		expect(result).toMatchObject({
			plugin: 'meshy',
			action,
			response: { success: true },
		});
	});

	it('hands the documented task to the handler, marked as a real delivery', async () => {
		const result = await meshyWebhooksNested.tasks.succeeded.handler(
			{ key: SECRET } as never,
			{
				headers: headers(),
				payload: succeeded,
				rawBody: JSON.stringify(succeeded),
			} as never,
		);
		expect(result).toEqual({
			success: true,
			data: { ...succeeded, webhook_test: false },
		});
		expect(
			meshyWebhookSchemas['tasks.succeeded'].response.parse(result.data),
		).toMatchObject({ id: succeeded.id, status: 'SUCCEEDED' });
	});

	it('describes the body Meshy sends as the payload, without webhook_test', () => {
		// `before` hooks get Meshy's body as is, so the payload schema must accept it.
		const schemas = meshyWebhookSchemas['tasks.succeeded'];
		expect(schemas.payload.safeParse(succeeded).success).toBe(true);
		expect(schemas.response.safeParse(succeeded).success).toBe(false);
		expect(
			schemas.payload.safeParse({ ...succeeded, status: 'FAILED' }).success,
		).toBe(false);
	});

	it('marks a Send test delivery', async () => {
		const result = await meshyWebhooksNested.tasks.succeeded.handler(
			{ key: SECRET } as never,
			{
				headers: headers({ 'Meshy-Webhook-Test': 'true' }),
				payload: succeeded,
				rawBody: JSON.stringify(succeeded),
			} as never,
		);
		expect(result).toMatchObject({
			success: true,
			data: { webhook_test: true },
		});
	});

	it.each([
		['a wrong secret', headers({ 'X-MESHY-API-WEBHOOK-SECRET-KEY': 'nope' })],
		[
			'a secret that only shares a prefix',
			headers({ 'X-MESHY-API-WEBHOOK-SECRET-KEY': `${SECRET}x` }),
		],
		[
			'no secret header',
			Object.fromEntries(
				Object.entries(headers()).filter(
					([name]) => name !== 'X-MESHY-API-WEBHOOK-SECRET-KEY',
				),
			),
		],
	])('refuses %s with 401', async (_, sent) => {
		const result = await processWebhook(
			corsair(),
			sent,
			JSON.stringify(succeeded),
		);
		expect(result).toMatchObject({
			plugin: 'meshy',
			action: 'tasks.succeeded',
			response: { success: false, statusCode: 401 },
		});
	});

	it('fails closed when no secret is configured', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [meshy({ key: 'msy_test' })] }),
			headers(),
			JSON.stringify(succeeded),
		);
		expect(result.response).toMatchObject({
			success: false,
			statusCode: 401,
			error: expect.stringContaining('No Meshy webhook secret is set'),
		});
	});

	it('leaves v1 bodies alone (Creative Lab, or a webhook still on v1)', () => {
		// https://docs.meshy.ai/api/webhooks: a v1 delivery's body is the v1 task object.
		const v1 = {
			id: '018a210d-8ba4-705c-b111-1f1776f7f578',
			model_urls: { glb: 'https://assets.meshy.ai/***/model.glb?Expires=***' },
			status: 'SUCCEEDED',
			progress: 100,
			created_at: 1791846275575,
		};
		const request = {
			headers: headers({ 'Meshy-Webhook-Version': 'v1' }),
			body: v1,
		};
		expect(matchMeshyWebhook(request)).toBe(false);
		expect(meshyWebhooksNested.tasks.succeeded.match(request)).toBe(false);
		// The v2 task object under a v1 header is still read as v1.
		expect(
			meshyWebhooksNested.tasks.succeeded.match({
				headers: headers({ 'Meshy-Webhook-Version': 'v1' }),
				body: succeeded,
			}),
		).toBe(false);
	});

	it('reads the owner user ID for tenant routing', () => {
		expect(
			matchMeshyTenantWebhook({ headers: headers(), body: succeeded }),
		).toEqual({ linkType: 'tenant_external_id', externalId: USER_ID });
		expect(
			matchMeshyTenantWebhook({
				headers: { 'content-type': 'application/json' },
				body: succeeded,
			}),
		).toBeNull();
	});

	it('does not claim deliveries from other senders', () => {
		expect(
			matchMeshyWebhook({
				headers: { 'content-type': 'application/json' },
				body: succeeded,
			}),
		).toBe(false);
		expect(
			matchMeshyWebhook({
				headers: headers(),
				body: { id: 'x', status: 'SUCCEEDED' },
			}),
		).toBe(false);
	});

	it('skips its own check only for a Hub-verified delivery', () => {
		expect(
			verifyMeshyWebhookSecret({ headers: {}, hubVerified: true }, undefined),
		).toEqual({ valid: true });
		expect(verifyMeshyWebhookSecret({ headers: {} }, SECRET)).toMatchObject({
			valid: false,
		});
	});
});
