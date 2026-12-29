import { bindEndpointsRecursively } from '../core/endpoints/bind';
import type { CorsairPlugin, EndpointMetaEntry } from '../core/plugins';
// '../hub' is the corsair/hub entrypoint (package.json exports): what a runtime imports.
import type { ManagedCharge, ManagedChargeListener } from '../hub';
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

// unknown: binding reads only a plugin's id and options.authType, so the rest
// of a CorsairPlugin is left out of these fixtures and the cast goes through
// unknown (the same fixture managed-pricing-refund.test.ts uses).
const managed = {
	id: 'firecrawl',
	options: { authType: 'managed_pricing' as const },
} as unknown as CorsairPlugin;
// unknown: as above, for an app on the person's own key.
const ownKey = {
	id: 'firecrawl',
	options: { authType: 'api_key' as const },
} as unknown as CorsairPlugin;

const META: Record<string, EndpointMetaEntry> = {
	'scrape.run': { riskLevel: 'read' },
	'crawl.get': { riskLevel: 'read' },
	'crawl.cancel': { riskLevel: 'write' },
};

// What Hub's GET /managed-pricing/job-kinds answers: a crawl's status read and
// its cancel touch a job already started, and take no charge of their own.
const KINDS = [
	{
		plugin: 'firecrawl',
		operation: 'crawl.get',
		role: 'status',
		id_arg: 'id',
		status_path: 'status',
	},
	{
		plugin: 'firecrawl',
		operation: 'crawl.cancel',
		role: 'scoped',
		id_arg: 'id',
	},
];

// unknown: the test endpoints take no real input and the tests read results
// with matchers, so neither side needs a type.
type Fn = (args: unknown) => Promise<unknown>;
type Api = { scrape: { run: Fn }; crawl: { get: Fn; cancel: Fn } };

function bind(plugin: CorsairPlugin, run: () => Promise<unknown>): Api {
	const tree: Record<string, unknown> = {};
	bindEndpointsRecursively({
		endpoints: {
			scrape: { run: () => run() },
			crawl: { get: () => run(), cancel: () => run() },
		},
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

/** Hub answering key requests, each under the idempotency key the SDK sent; returns those keys in order. */
function mockHub() {
	const keys: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input);
		const json = (body: Record<string, unknown>) =>
			new Response(JSON.stringify(body), { status: 200 });
		if (url.endsWith('/managed-pricing/job-kinds'))
			return json({ kinds: KINDS });
		if (url.endsWith('/managed-pricing/credentials')) {
			keys.push(String(JSON.parse(String(init?.body ?? '{}')).idempotencyKey));
			return json({ api_key: 'fc-test', expires_in: 300 });
		}
		return json({ status: 'released' });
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
			(c) => {
				seen.push(c);
			},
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

	it('is told while the call is still running', async () => {
		mockHub();
		const seen: ManagedCharge[] = [];
		let release: () => void = () => {};
		const api = bind(
			managed,
			() => new Promise((r) => (release = () => r({ success: true }))),
		);

		const running = withManagedChargeListener(
			(c) => {
				seen.push(c);
			},
			() => api.scrape.run({}),
		);
		await new Promise((r) => setTimeout(r, 20));
		// Charged and still running: the runtime has the key before the call ends.
		expect(seen).toHaveLength(1);
		release();
		await running;
	});

	it('goes to the listener around each call when calls overlap, and to the innermost when they nest', async () => {
		const keys = mockHub();
		const api = bind(managed, async () => {
			await new Promise((r) => setTimeout(r, 10));
			return { success: true };
		});
		const a: string[] = [];
		const b: string[] = [];
		await Promise.all([
			withManagedChargeListener(
				(c) => {
					a.push(c.idempotencyKey);
				},
				() => api.scrape.run({}),
			),
			withManagedChargeListener(
				(c) => {
					b.push(c.idempotencyKey);
				},
				() => api.scrape.run({}),
			),
		]);
		expect(a).toHaveLength(1);
		expect(b).toHaveLength(1);
		expect(new Set([...a, ...b])).toEqual(new Set(keys));

		const outer: string[] = [];
		const inner: string[] = [];
		await withManagedChargeListener(
			(c) => {
				outer.push(c.idempotencyKey);
			},
			async () => {
				await withManagedChargeListener(
					(c) => {
						inner.push(c.idempotencyKey);
					},
					() => api.scrape.run({}),
				);
				// The outer listener hears its own calls again once the inner scope ends.
				await api.scrape.run({});
			},
		);
		expect(inner).toEqual([keys[2]]);
		expect(outer).toEqual([keys[3]]);
	});

	it('is not told for a job’s status read or a call scoped to a job: neither takes a charge', async () => {
		mockHub();
		const seen: ManagedCharge[] = [];
		const api = bind(managed, async () => ({ status: 'scraping' }));
		await withManagedChargeListener(
			(c) => {
				seen.push(c);
			},
			async () => {
				await api.crawl.get({ id: 'job-1' });
				await api.crawl.cancel({ id: 'job-1' });
			},
		);
		expect(seen).toEqual([]);
	});

	it('changes nothing for a call nobody listens to, or one on the person’s own key', async () => {
		mockHub();
		await expect(
			bind(managed, async () => ({ success: true })).scrape.run({}),
		).resolves.toEqual({ success: true });
		const seen: ManagedCharge[] = [];
		await withManagedChargeListener(
			(c) => {
				seen.push(c);
			},
			() => bind(ownKey, async () => ({ ok: 1 })).scrape.run({}),
		);
		expect(seen).toEqual([]);
	});

	it('a listener that throws, or rejects later, does not fail the call or the process', async () => {
		mockHub();
		const api = bind(managed, async () => ({ success: true }));
		// unknown: a rejected promise can carry any value, so no narrower type is safe.
		const unhandled: unknown[] = [];
		const onUnhandled = (reason: unknown) => {
			unhandled.push(reason);
		};
		process.on('unhandledRejection', onUnhandled);
		try {
			await expect(
				withManagedChargeListener(
					() => {
						throw new Error('listener broke');
					},
					() => api.scrape.run({}),
				),
			).resolves.toEqual({ success: true });
			await expect(
				withManagedChargeListener(
					(async () => {
						await new Promise((r) => setTimeout(r, 5));
						throw new Error('async listener broke');
					}) satisfies ManagedChargeListener,
					() => api.scrape.run({}),
				),
			).resolves.toEqual({ success: true });
			await new Promise((r) => setTimeout(r, 30));
			expect(unhandled).toEqual([]);
		} finally {
			process.off('unhandledRejection', onUnhandled);
		}
	});
});
