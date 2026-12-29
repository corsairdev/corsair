import { apps_create, deploys_plan, envs_set } from './endpoints';
import type { FlooContext } from './index';

// The argument shapes below come from Floo's live tools/list (12-11): the
// request fields of create_app, plan_deploy and set_env_var sit in `body`.
type Call = { name: string; arguments: Record<string, unknown> };

function mockFloo(): Call[] {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (_url: string, init: RequestInit) => {
		const msg = JSON.parse(String(init.body)) as {
			id?: number;
			method: string;
			params?: Call;
		};
		if (msg.method === 'initialize') {
			return new Response(
				JSON.stringify({
					jsonrpc: '2.0',
					id: msg.id,
					result: { protocolVersion: '2025-06-18', capabilities: {} },
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		}
		if (msg.method === 'notifications/initialized') {
			return new Response(null, { status: 202 });
		}
		calls.push(msg.params as Call);
		return new Response(
			JSON.stringify({
				jsonrpc: '2.0',
				id: msg.id,
				result: { content: [{ type: 'text', text: '{"ok":true}' }] },
			}),
			{ status: 200, headers: { 'content-type': 'application/json' } },
		);
	}) as unknown as typeof fetch;
	return calls;
}

const realFetch = global.fetch;
afterEach(() => {
	global.fetch = realFetch;
});

const ctx = { key: 'test-key' } as unknown as FlooContext;

describe('Floo tool arguments', () => {
	it('create_app sends name, access mode and source inside body', async () => {
		const calls = mockFloo();
		await apps_create(ctx, {
			orgId: 'org-1',
			name: 'my-app',
			accessMode: 'public',
			source: { kind: 'floo', template: 'starter' },
		});
		expect(calls).toEqual([
			{
				name: 'create_app',
				arguments: {
					org_id: 'org-1',
					body: {
						name: 'my-app',
						access_mode: 'public',
						source: { kind: 'floo', template: 'starter' },
					},
				},
			},
		]);
	});

	it('plan_deploy plans by app name inside body', async () => {
		const calls = mockFloo();
		await deploys_plan(ctx, { app: 'my-app', source: 'floo' });
		expect(calls).toEqual([
			{
				name: 'plan_deploy',
				arguments: { body: { app: 'my-app', source: 'floo' } },
			},
		]);
	});

	it('set_env_var keeps app_id and env outside body, key and value inside', async () => {
		const calls = mockFloo();
		await envs_set(ctx, {
			appId: '0b7c3a4e-1d2f-4a5b-8c6d-7e8f9a0b1c2d',
			env: 'prod',
			key: 'API_URL',
			value: 'https://example.com',
			isSecret: false,
		});
		expect(calls).toEqual([
			{
				name: 'set_env_var',
				arguments: {
					app_id: '0b7c3a4e-1d2f-4a5b-8c6d-7e8f9a0b1c2d',
					env: 'prod',
					body: {
						key: 'API_URL',
						value: 'https://example.com',
						is_secret: false,
					},
				},
			},
		]);
	});

	it('refuses app names Floo would refuse', async () => {
		mockFloo();
		await expect(apps_create(ctx, { name: 'My App' })).rejects.toThrow();
		await expect(deploys_plan(ctx, { app: 'x' })).rejects.toThrow();
	});
});
