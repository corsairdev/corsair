import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair';
import { AuthMissingError } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { otilabs } from './index';
import { fakeFetch } from './test-support/harness';
import { recorded } from './test-support/recorded';

// The plugin inside a real Corsair with a database. Only the network is fake.

let net: ReturnType<typeof fakeFetch>;
let database: ReturnType<typeof createTestDatabase>;
beforeEach(() => {
	net = fakeFetch();
	database = createTestDatabase();
});
afterEach(() => {
	net.restore();
	database.cleanup();
});

const example = { domain: 'example.com' };
const sentKeys = () => net.sent.map((s) => s.headers.get('authorization'));

async function start(
	tenant: string,
	options: Parameters<typeof otilabs>[0] = {},
) {
	await createIntegrationAndAccount(database.db, 'otilabs', tenant);
	return createCorsair({
		plugins: [otilabs(options)],
		database: database.db,
		kek: randomBytes(32).toString('base64'),
		multiTenancy: true,
	});
}

it('looks a domain up with the key the tenant stored', async () => {
	const acme = (await start('acme')).withTenant('acme').otilabs;
	await acme.keys.issue_new_dek();
	await acme.keys.set_api_key('oti_acme');
	net.answer({ body: recorded.lookup });

	const result = await acme.api.domain.lookup(example);

	expect(result.whois.created).toContain('1995');
	expect(sentKeys()).toEqual(['Bearer oti_acme']);
});

it('keeps the key and the domain out of the stored events', async () => {
	const acme = (await start('acme')).withTenant('acme').otilabs;
	await acme.keys.issue_new_dek();
	await acme.keys.set_api_key('oti_acme');
	net.answer({ body: recorded.dns });
	await acme.api.domain.dns(example);

	const events = await database.db
		.selectFrom('corsair_events')
		.selectAll()
		.execute();

	expect(events.map((e) => e.event_type)).toContain('otilabs.domain.dns');
	const stored = JSON.stringify(events);
	expect(stored).not.toContain('oti_acme');
	expect(stored).not.toContain('example.com');
});

it('spends the configured key for the default tenant only', async () => {
	const corsair = await start('default', { key: 'oti_configured' });
	net.answer({ body: recorded.dns });
	await corsair.withTenant('default').otilabs.api.domain.dns(example);
	expect(sentKeys()).toEqual(['Bearer oti_configured']);

	await expect(
		corsair.withTenant('acme').otilabs.api.domain.dns(example),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(net.sent).toHaveLength(1);
});

it('sends a refused key to the caller once, without a retry', async () => {
	const corsair = await start('default', { key: 'oti_revoked' });
	net.answer({ status: 401, body: { error: 'Unauthorized' } });
	await expect(
		corsair.withTenant('default').otilabs.api.account.usage({}),
	).rejects.toMatchObject({ status: 401 });
	expect(net.sent).toHaveLength(1);
});
