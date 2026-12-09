// Live HaloPSA reads. Needs HALOPSA_CLIENT_ID and HALOPSA_CLIENT_SECRET (a Halo API
// application with the "Client ID and Secret (Services)" method) and HALOPSA_URL (the
// instance, such as https://acme.halopsa.com); HALOPSA_TENANT when the instance shows one.
// Skips with a warning without them.
import { createHaloPSAOperation } from './endpoints';
import type { HaloPSAContext } from './index';
import { halopsa } from './index';

const clientId = process.env.HALOPSA_CLIENT_ID;
const clientSecret = process.env.HALOPSA_CLIENT_SECRET;
const host = process.env.HALOPSA_URL;
const live = Boolean(clientId && clientSecret && host);

if (!live) {
	process.stderr.write(
		'Skipping live HaloPSA integration test. Set HALOPSA_CLIENT_ID, HALOPSA_CLIENT_SECRET and HALOPSA_URL.\n',
	);
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

async function context(): Promise<HaloPSAContext> {
	const plugin = halopsa({
		clientId,
		clientSecret,
		host,
		...(process.env.HALOPSA_TENANT
			? { tenant: process.env.HALOPSA_TENANT }
			: {}),
	});
	const key = await (plugin.keyBuilder as unknown as KeyBuilder)(
		{ keys: {} },
		'endpoint',
	);
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as HaloPSAContext;
}

(live ? it : it.skip)(
	'mints a token and reads the ticket statuses, the first tickets and one client',
	async () => {
		const ctx = await context();
		const statuses = await createHaloPSAOperation('statuses.list')(ctx, {});
		expect(Array.isArray(statuses) && statuses.length).toBeGreaterThan(0);
		const tickets = await createHaloPSAOperation('tickets.list')(ctx, {
			count: 3,
		});
		expect(tickets).toEqual(
			expect.objectContaining({ record_count: expect.any(Number) }),
		);
		const clients = (await createHaloPSAOperation('clients.list')(ctx, {
			count: 1,
		})) as { clients?: Array<{ id: number }> };
		const first = clients.clients?.[0];
		expect(first).toBeDefined();
		const client = await createHaloPSAOperation('clients.get')(ctx, {
			id: first?.id ?? 0,
		});
		expect(client).toEqual(expect.objectContaining({ id: first?.id }));
	},
	30_000,
);
