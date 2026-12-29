import type { HubConfig } from '../hub/types';

const manifest = [
	{ plugin: 'gmail', providerName: 'Gmail', authKind: 'oauth' as const },
];

jest.mock('../hub/setup-introspect', () => ({
	ensureConnectAccountRows: jest.fn(async () => undefined),
	ensureConnectAccountRowsFromContext: jest.fn(async () => undefined),
	buildConnectPluginManifestFromContext: jest.fn(async () => manifest),
}));

const hub: HubConfig = {
	apiUrl: 'https://hub.example',
	projectApiKey: 'ck_prod_test_key',
	signingSecret: 'signing-secret',
};

jest.mock('../core/utils/corsair-instance', () => ({
	getCorsairInternal: () => ({
		plugins: [],
		database: {},
		kek: 'kek',
		multiTenancy: false,
	}),
}));

jest.mock('../hub/config', () => ({
	...(jest.requireActual('../hub/config') as object),
	getHubConfig: () => hub,
}));

import {
	createHubConnectSession,
	createHubConnectSessionForPlugin,
} from '../hub/connect';

function captureBody() {
	const bodies: Record<string, unknown>[] = [];
	global.fetch = jest.fn(
		async (_url: string | URL | Request, init?: RequestInit) => {
			bodies.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
			return new Response(
				JSON.stringify({
					connectUrl: 'https://hub.example/connect/sess-1',
					token: 'hub-connect-token',
					projectId: 'proj-1',
					environmentId: 'env_1',
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
		},
	) as typeof fetch;
	return bodies;
}

describe('connect links bound to a Hub user', () => {
	const originalFetch = global.fetch;
	afterEach(() => {
		global.fetch = originalFetch;
	});

	it('createHubConnectSession forwards userId to Hub', async () => {
		const bodies = captureBody();
		await createHubConnectSession(
			{},
			{ tenantId: 'default', plugin: 'gmail', userId: 'user_1' },
		);
		expect(bodies[0]).toMatchObject({ userId: 'user_1', tenantId: 'default' });
	});

	it('createHubConnectSession sends no userId when none is given', async () => {
		const bodies = captureBody();
		await createHubConnectSession({}, { tenantId: 'default', plugin: 'gmail' });
		expect(bodies[0]).not.toHaveProperty('userId');
	});

	it('createHubConnectSessionForPlugin forwards userId to Hub', async () => {
		const bodies = captureBody();
		await createHubConnectSessionForPlugin(hub, {
			tenantId: 'default',
			plugin: { id: 'gmail' } as never,
			database: {} as never,
			kek: 'kek',
			plugins: [],
			userId: 'user_1',
		});
		expect(bodies[0]).toMatchObject({ userId: 'user_1' });
	});
});
