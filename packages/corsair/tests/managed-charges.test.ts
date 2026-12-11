import { bindEndpointsRecursively } from '../core/endpoints/bind';
import type { CorsairPlugin, EndpointMetaEntry } from '../core/plugins';
import type { ManagedCharge } from '../hub';
import { withManagedChargeListener } from '../hub';
import type { HubConfig } from '../hub/types';

// Corsair Cloud's runtime listens around each call a script makes, so a call
// its script's time limit cuts off can be given back by the key its charge was
// taken under (hub: packages/api/src/managed-pricing/cut-off.ts).

const hub: HubConfig = {
	projectApiKey: 'ck_cloud_test',
	signingSecret: 'signing-secret',
	apiUrl: 'https://hub.test',
	instanceKey: 'main',
};

const managed = {
	id: 'firecrawl',
	options: { authType: 'managed_pricing' as const },
} as unknown as CorsairPlugin;
const ownKey = {
	id: 'firecrawl',
	options: { authType: 'api_key' as const },
} as unknown as CorsairPlugin;
const META: Record<string, EndpointMetaEntry> = {
	'scrape.run': { riskLevel: 'read' },
};
type Api = { scrape: { run: (args: unknown) => Promise<unknown> } };

function bind(plugin: CorsairPlugin, run: () => Promise<unknown>): Api {
	const tree: Record<string, unknown> = {};
	bindEndpointsRecursively({
		endpoints: { scrape: { run: () => run() } },
		hooks: undefined,
		ctx: {},
		tree,
		pluginId: 'firecrawl',
		errorHandlers: {},
		currentPath: [],
		endpointMeta: META,
		tenantId: 'me',
		hubConfig: hub,
		plugin,
		// The person's own key: no Hub, no charge.
		...(plugin === ownKey ? { keyBuilder: async () => 'own-key' } : {}),
	});
	// bindEndpointsRecursively writes the bound function at each path of `endpoints`.
	return tree as Api;
}

function mockHub() {
	const keys: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input);
		if (url.endsWith('/managed-pricing/credentials')) {
			keys.push(String(JSON.parse(String(init?.body ?? '{}')).idempotencyKey));
			return new Response(
				JSON.stringify({ api_key: 'fc-test', expires_in: 300 }),
				{ status: 200 },
			);
		}
		return new Response(JSON.stringify({ status: 'released' }), {
			status: 200,
		});
	});
	return keys;
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('a charge on Corsair’s key', () => {
	it('is told to the listener around the call, under the key Hub took it with, before the provider answers', async () => {
		const keys = mockHub();
		const seen: ManagedCharge[] = [];
		let seenBeforeProvider = 0;
		const api = bind(managed, async () => {
			seenBeforeProvider = seen.length;
			return { success: true };
		});

		await withManagedChargeListener(
			(c) => seen.push(c),
			() => api.scrape.run({}),
		);

		expect(seen).toEqual([
			{
				plugin: 'firecrawl',
				tenantId: 'me',
				operation: 'scrape.run',
				idempotencyKey: keys[0],
			},
		]);
		expect(seenBeforeProvider).toBe(1);
	});

	it('is told for each call, still running or not', async () => {
		mockHub();
		const seen: ManagedCharge[] = [];
		let release: () => void = () => {};
		const api = bind(
			managed,
			() => new Promise((r) => (release = () => r({ success: true }))),
		);

		const running = withManagedChargeListener(
			(c) => seen.push(c),
			() => api.scrape.run({}),
		);
		await new Promise((r) => setTimeout(r, 20));
		// Charged and still running: the runtime has the key before the call ends.
		expect(seen).toHaveLength(1);
		release();
		await running;
	});

	it('changes nothing for a call nobody listens to, or one on the person’s own key', async () => {
		mockHub();
		await expect(
			bind(managed, async () => ({ success: true })).scrape.run({}),
		).resolves.toEqual({ success: true });
		const seen: ManagedCharge[] = [];
		await withManagedChargeListener(
			(c) => seen.push(c),
			() => bind(ownKey, async () => ({ ok: 1 })).scrape.run({}),
		);
		expect(seen).toEqual([]);
	});

	it('a listener that throws does not fail the call', async () => {
		mockHub();
		const api = bind(managed, async () => ({ success: true }));
		await expect(
			withManagedChargeListener(
				() => {
					throw new Error('listener broke');
				},
				() => api.scrape.run({}),
			),
		).resolves.toEqual({ success: true });
	});
});
