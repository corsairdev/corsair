import { randomBytes, randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { healthchecks, healthchecksCheckRef } from './index';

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
			const id = checks[0]?.unique_key;
			if (id) {
				const check = await api.checks.get({ id });
				expect(check.unique_key === id).toBe(true);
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
		const targetAccountId = 'healthchecks-account';
		const slug = 'corsair-' + randomUUID();
		let uuid: string | undefined;
		try {
			const created = await api.checks.create({
				targetAccountId,
				name: 'Corsair integration test',
				slug,
				timeout: 3600,
				channels: '',
			});
			if (!created.uuid || created.slug !== slug)
				throw new Error('Unexpected check identity');
			uuid = created.uuid;
			const target = { targetAccountId, checkRef: healthchecksCheckRef(uuid) };
			expect(created.channels === '').toBe(true);
			const result = await api.checks.update({
				...target,
				tags: 'corsair test',
				grace: 600,
			});
			expect(result.grace).toBe(600);
			expect(
				(await api.checks.list({ tag: ['corsair', 'test'], slug })).checks
					.length,
			).toBe(1);
			expect((await api.checks.get({ id: uuid })).slug === slug).toBe(true);
			expect((await api.checks.pause(target)).status).toBe('paused');
			expect((await api.checks.resume(target)).status).toBe('new');
			expect(Array.isArray((await api.integrations.list({})).channels)).toBe(
				true,
			);
			const rid = randomUUID();
			await api.pings.start({ ...target, rid });
			await api.pings.log({ ...target, rid, body: 'test log' });
			await api.pings.success({ ...target, rid });
			await api.pings.failure(target);
			await api.pings.exit({ ...target, exitStatus: 0 });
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
				if (uuid)
					await api.checks.delete({
						targetAccountId,
						checkRef: healthchecksCheckRef(uuid),
					});
			} finally {
				cleanup();
			}
		}
	},
	180000,
);
