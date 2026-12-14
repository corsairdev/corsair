import { createHmac } from 'node:crypto';
import { processWebhook, setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createTestDatabase } from 'corsair/tests';
import { skyvern } from '../index';

const key = 'skyvern-test-signing-key';
const task = {
	run_id: 'tsk_v2_123',
	output: { top_post_title: 'Show HN: A tiny Lisp in 200 lines' },
	failure_reason: null,
	errors: [],
	step_count: 4,
	run_type: 'task_v2',
	recording_url: 'https://media.skyvern.com/recording.webm',
	screenshot_urls: ['https://media.skyvern.com/screenshot_final.png'],
	downloaded_files: [],
	app_url: 'https://app.skyvern.com/runs/wr_123',
	created_at: '2026-09-30T15:20:42.160725',
	finished_at: '2026-09-30T15:23:34.992815',
};

it.each(['completed', 'failed', 'terminated', 'timed_out', 'canceled'])(
	'verifies %s from the exact request bytes and accepts verified retries without its signature',
	async (status) => {
		const client = createCorsair({ plugins: [skyvern({ key })] });
		const body = JSON.stringify({ ...task, status }, null, 2);
		const signature = createHmac('sha256', key).update(body).digest('hex');
		const headers = {
			'x-skyvern-signature': signature,
			'x-skyvern-timestamp': '1790781814',
		};
		expect(await processWebhook(client, headers, body)).toMatchObject({
			plugin: 'skyvern',
			action: status,
			response: { success: true },
		});
		expect(
			await processWebhook(client, headers, body.trimEnd() + '\n'),
		).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(
			await processWebhook(
				createCorsair({ plugins: [skyvern()] }),
				{ 'x-skyvern-timestamp': '1790781814' },
				body,
				undefined,
				{ plugin: 'skyvern', hubVerified: true },
			),
		).toMatchObject({
			plugin: 'skyvern',
			action: status,
			response: { success: true },
		});
	},
);

it('uses the key from the named account for delivery verification', async () => {
	const plugin = skyvern({ key, webhookKeys: ['skyvern-default-second-key'] });
	const resolve = plugin.keyBuilder as unknown as (
		context: unknown,
		source: 'webhook',
	) => Promise<string>;
	const keys = {
		get_api_key: async () => 'skyvern-named-account-key',
		get_webhook_signature: async () => 'skyvern-named-extra-key',
	};
	const ctx = { tenantId: 'account-two', keys };
	expect(await resolve(ctx, 'webhook')).toBe(
		'skyvern-named-account-key skyvern-named-extra-key',
	);
	expect(await resolve({ ...ctx, tenantId: 'default' }, 'webhook')).toBe(
		'skyvern-named-account-key skyvern-named-extra-key',
	);
	expect(await resolve({ tenantId: 'default' }, 'webhook')).toBe(
		'skyvern-test-signing-key skyvern-default-second-key',
	);
});

it('routes signed deliveries to two accounts using their stored keys', async () => {
	const database = createTestDatabase();
	try {
		const instance = createCorsair({
			plugins: [skyvern()],
			database: database.db,
			kek: 'webhook-integration-test-kek-with-32-bytes',
			multiTenancy: true,
		});
		for (const tenant of ['a', 'b']) {
			await setupCorsair(instance, { tenantId: tenant, silent: true });
			const keys = instance.withTenant(tenant).skyvern.keys;
			await keys.set_webhook_route_id(`route-${tenant}`);
			await keys.set_api_key(`skyvern-test-${tenant}`);
		}

		const body = JSON.stringify({
			...task,
			status: 'completed',
			run_type: 'new_engine',
		});
		const headers = (tenant: string) => ({
			'x-skyvern-signature': createHmac('sha256', `skyvern-test-${tenant}`)
				.update(body)
				.digest('hex'),
		});
		const deliver = (route: string, tenant: string) =>
			processWebhook(instance, headers(tenant), body, {
				corsair_webhook_id: `route-${route}`,
			});
		for (const delivery of [() => deliver('a', 'a'), () => deliver('b', 'b')]) {
			expect(await delivery()).toMatchObject({
				plugin: 'skyvern',
				response: { success: true },
			});
		}
		expect(await deliver('b', 'a')).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		database.cleanup();
	}
});

it('removes authenticated artifact links and the live browser address from a signed workflow result', async () => {
	const after = jest.fn();
	const client = createCorsair({
		plugins: [skyvern({ key, webhookHooks: { completed: { after } } })],
	});
	const body = JSON.stringify({
		...task,
		status: 'completed',
		run_type: 'workflow_run',
		run_request: { browser_address: 'wss://skyvern.example/cdp' },
		output: {
			fill_output: {
				artifact_url:
					'https://skyvern.example/artifact?X-Amz-Signature=mock-signature',
				downloaded_files: [
					{ filename: 'report.pdf', url: 'https://skyvern.example/file' },
				],
			},
		},
	});
	const signature = createHmac('sha256', key).update(body).digest('hex');
	const result = await processWebhook(
		client,
		{ 'x-skyvern-signature': signature },
		body,
	);
	expect(result?.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: {
			run_request: {},
			output: {
				fill_output: { downloaded_files: [{ filename: 'report.pdf' }] },
			},
		},
	});
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toMatch(
		/mock-signature|skyvern[.]example/,
	);
});
