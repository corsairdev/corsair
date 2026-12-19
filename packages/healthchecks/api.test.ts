import { randomBytes, randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { healthchecks } from './index';

const key = process.env.HEALTHCHECKS_API_KEY;
const readKey = process.env.HEALTHCHECKS_READ_ONLY_API_KEY;
const write = key && process.env.HEALTHCHECKS_TEST_WRITES === '1';
if (!key && !readKey)
	process.stderr.write(
		'Skipping Healthchecks.io live tests. Set HEALTHCHECKS_API_KEY or HEALTHCHECKS_READ_ONLY_API_KEY.\n',
	);
else if (!write)
	process.stderr.write(
		'Skipping Healthchecks.io mutations. Set HEALTHCHECKS_TEST_WRITES=1 with a disposable project key.\n',
	);
async function connect(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'healthchecks');
		const { healthchecks: account } = createCorsair({
			plugins: [healthchecks()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return { account, cleanup };
	} catch (error) {
		cleanup();
		throw error;
	}
}
(key || readKey ? it : it.skip)(
	'reads a project using a stored key',
	async () => {
		const {
			account: { api },
			cleanup,
		} = await connect(readKey || key || '');
		try {
			const { checks } = await api.checks.list({});
			expect(Array.isArray(checks)).toBe(true);
			expect(Boolean((await api.badges.list({})).badges['*'])).toBe(true);
			expect(await api.service.status({})).toBe('OK');
			const id = checks[0]?.unique_key ?? checks[0]?.uuid;
			if (id) {
				const check = await api.checks.get({ id });
				expect((check.unique_key ?? check.uuid) === id).toBe(true);
				expect(
					Array.isArray((await api.flips.list({ id, seconds: 600 })).flips),
				).toBe(true);
			}
		} finally {
			cleanup();
		}
	},
	90000,
);
(write ? it : it.skip)(
	'creates an isolated check, reports five signals and removes only that check',
	async () => {
		const {
			account: { api },
			cleanup,
		} = await connect(key || '');
		const slug = 'corsair-' + randomUUID();
		let uuid: string | undefined;
		try {
			const created = await api.checks.create({
				name: 'Corsair integration test',
				slug,
				timeout: 3600,
				channels: '',
			});
			if (!created.uuid || created.slug !== slug)
				throw new Error('Unexpected check identity');
			uuid = created.uuid;
			expect(created.channels === '').toBe(true);
			const result = await api.checks.update({
				uuid,
				tags: 'corsair test',
				grace: 600,
			});
			expect(result.grace).toBe(600);
			expect(
				(await api.checks.list({ tag: ['corsair', 'test'], slug })).checks
					.length,
			).toBe(1);
			expect((await api.checks.get({ id: uuid })).slug === slug).toBe(true);
			expect((await api.checks.pause({ uuid })).status).toBe('paused');
			expect((await api.checks.resume({ uuid })).status).toBe('new');
			expect(Array.isArray((await api.integrations.list({})).channels)).toBe(
				true,
			);
			const rid = randomUUID();
			await api.pings.start({ uuid, rid });
			await api.pings.log({ uuid, rid, body: 'test log' });
			await api.pings.success({ uuid, rid });
			await api.pings.failure({ uuid });
			await api.pings.exit({ uuid, exitStatus: 0 });
			const { pings } = await api.pings.list({ uuid });
			expect(pings.length).toBe(5);
			const logged = pings.find((p) => p.type === 'log');
			if (!logged) throw new Error('Missing log ping');
			expect(
				(await api.pings.getBody({ uuid, n: logged.n })) === 'test log',
			).toBe(true);
			expect(Array.isArray((await api.flips.list({ id: uuid })).flips)).toBe(
				true,
			);
		} finally {
			try {
				if (uuid) await api.checks.delete({ uuid });
			} finally {
				cleanup();
			}
		}
	},
	180000,
);
