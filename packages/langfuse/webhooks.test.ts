import type { LangfuseContext } from './index';
import {
	langfuseWebhooks,
	matchLangfuseTenantWebhook,
	matchLangfuseWebhook,
} from './webhooks';

const ctx = { key: 'langfuse-test-signing-key' } as LangfuseContext;

// Langfuse's documented prompt version notification, signed with a fixture key.
const rawBody =
	'{"id":"550e8400-e29b-41d4-a716-446655440000","timestamp":"2024-07-10T10:30:00Z","type":"prompt-version","apiVersion":"v1","action":"created","prompt":{"id":"prompt_abc123","name":"movie-critic","version":3,"projectId":"xyz789","labels":["production","latest"],"prompt":"As a {{criticLevel}} movie critic, rate {{movie}} out of 10.","type":"text","config":{"key":"value"},"commitMessage":"Improved critic persona","tags":["entertainment"],"createdAt":"2024-07-10T10:30:00Z","updatedAt":"2024-07-10T10:30:00Z"}}';
const headers = {
	'x-langfuse-signature':
		't=1720701136,v1=63ba5f6c1c0d6058bb884db1363e24669df5c7f6aa8bc4d0d6ebd2d5d67bfee3',
};

it('authenticates the documented prompt webhook and routes by project ID', async () => {
	const payload: unknown = JSON.parse(rawBody);
	expect(matchLangfuseWebhook({ headers, body: rawBody })).toBe(true);
	expect(matchLangfuseTenantWebhook({ headers, body: rawBody })).toEqual({
		linkType: 'project_id',
		externalId: 'xyz789',
	});
	await expect(
		langfuseWebhooks.promptVersions.changed.handler(ctx, {
			headers,
			payload,
			rawBody,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		langfuseWebhooks.promptVersions.changed.handler(ctx, {
			headers,
			payload,
			rawBody: rawBody + ' ',
		}),
	).resolves.toMatchObject({ statusCode: 401 });
	const verified = await langfuseWebhooks.promptVersions.changed.handler(
		{} as LangfuseContext,
		{
			headers: {},
			payload: payload,
			hubVerified: true,
		},
	);
	expect(verified).toMatchObject({ success: true, data: payload });
	expect(verified.statusCode ?? 200).toBe(200);
});
