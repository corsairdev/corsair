import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { npm } from './index';

const live = process.env.NPM_REGISTRY_LIVE === '1';
if (!live)
	process.stderr.write(
		'Skipping live public npm reads. Set NPM_REGISTRY_LIVE=1 to run them.\n',
	);
const token = process.env.NPM_REGISTRY_API_KEY;
if (!token)
	process.stderr.write(
		'Skipping live npm token check. Set NPM_REGISTRY_API_KEY to run it.\n',
	);

(live ? describe : describe.skip)(
	'npm live through Corsair without a token',
	() => {
		const {
			npm: { api },
		} = createCorsair({
			plugins: [npm({ permissions: { mode: 'readonly' } })],
		});
		const pkg = { package: '@corsair-dev/github' };
		it('packages.search pages through search results', async () => {
			const result = await api.packages.search({
				text: 'corsair',
				from: 1,
				size: 2,
			});
			expect(result.objects).toHaveLength(2);
			expect(result.total).toBeGreaterThan(2);
		});
		it('packages.get includes the latest release manifest', async () => {
			const result = await api.packages.get(pkg);
			expect(result.versions[result['dist-tags'].latest!]?.name).toBe(
				pkg.package,
			);
		});
		it('packages.get reads the abbreviated install metadata format', async () => {
			const data = await api.packages.get({ ...pkg, abbreviated: true });
			expect(data.modified).toBeTruthy();
			expect(data.versions[data['dist-tags'].latest!]?.name).toBe(pkg.package);
			expect(data.readme).toBeUndefined();
		});
		it('packages.listVersions reads the version timeline', async () => {
			const result = await api.packages.listVersions(pkg);
			expect(result.versions.some((v) => v.publishedAt)).toBe(true);
		});
		it('packages.getVersion supports tags and pinned versions', async () => {
			const current = await api.packages.getVersion({
				...pkg,
				version: 'latest',
			});
			const pinned = await api.packages.getVersion({
				...pkg,
				version: current.version,
			});
			expect(pinned.dist.tarball === current.dist.tarball).toBe(true);
		});
		it('packages.attestations reads bundles for a scoped release', async () => {
			const data = await api.packages.attestations({
				package: '@actions/core',
				version: '3.0.1',
			});
			expect(data.attestations.length).toBeGreaterThan(0);
			expect(
				data.attestations.every(
					(item) => !('signedAccessSignatureUrl' in item),
				),
			).toBe(true);
		});
		it('distTags.list resolves latest', async () => {
			expect((await api.distTags.list(pkg)).latest).toBeTruthy();
		});
		it('access.visibility finds a public package', async () => {
			expect((await api.access.visibility(pkg)).public).toBe(true);
		});
		it('access.collaborators reads public permissions', async () => {
			expect(
				Object.values(await api.access.collaborators(pkg)).length,
			).toBeGreaterThan(0);
		});
		it('users.packages lists a public maintainer’s packages', async () => {
			expect(
				Object.keys(await api.users.packages({ user: 'corsair.dev' })).length,
			).toBeGreaterThan(0);
		});
		it('organizations.packages lists the Corsair scope', async () => {
			expect(
				(await api.organizations.packages({ org: 'corsair-dev' }))[pkg.package],
			).toBeTruthy();
		});
		it('organizations.members reads the public roster', async () => {
			expect(
				typeof (await api.organizations.members({ org: 'corsair-dev' })),
			).toBe('object');
		});
		it('downloads.total reads scoped and registry-wide downloads', async () => {
			expect(
				(await api.downloads.total({ ...pkg, period: 'last-week' })).package,
			).toBe(pkg.package);
			expect(
				(await api.downloads.total({ period: 'last-day' })).downloads,
			).toBeGreaterThan(0);
		});
		it('downloads.daily reads one week of a scoped package', async () => {
			expect(
				(await api.downloads.daily({ ...pkg, period: 'last-week' })).downloads,
			).toHaveLength(7);
		});
		const bulk = { packages: ['corsair', 'zod'], period: 'last-week' };
		it('downloads.bulkTotals compares two packages', async () => {
			expect(
				(await api.downloads.bulkTotals(bulk)).corsair?.downloads,
			).toBeGreaterThan(0);
		});
		it('downloads.bulkDaily compares daily trends', async () => {
			expect((await api.downloads.bulkDaily(bulk)).zod?.downloads).toHaveLength(
				7,
			);
		});
		it('downloads.byVersion reads release-level downloads', async () => {
			expect((await api.downloads.byVersion(pkg)).package).toBe(pkg.package);
		});
	},
);

(token ? it : it.skip)(
	'validates an npm token from a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'npm');
			const { npm: account } = createCorsair({
				plugins: [npm({ permissions: { mode: 'readonly' } })],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(token!);
			expect(Boolean((await account.api.account.whoami({})).username)).toBe(
				true,
			);
		} finally {
			cleanup();
		}
	},
);
