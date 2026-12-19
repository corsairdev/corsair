import { createCorsair } from 'corsair/core';
import { cratesio } from './index';

const enabled = process.env.CRATESIO_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping public crates.io reads. Set CRATESIO_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)('Live crates.io through Corsair', () => {
	const {
		cratesio: { api },
	} = createCorsair({
		plugins: [cratesio({ permissions: { mode: 'readonly' } })],
	});
	it('crates.get', async () => {
		const data = await api.crates.get({ name: 'serde' });
		expect(data.crate.name).toBe('serde');
	});
	it('crates.search', async () => {
		const data = await api.crates.search({ q: 'serde', page: 1, per_page: 3 });
		expect(data.crates.length).toBeGreaterThan(0);
	});
	it('versions.list', async () => {
		const data = await api.versions.list({
			name: 'serde',
			tracks: true,
			per_page: 3,
		});
		expect(data.versions.length).toBeLessThanOrEqual(3);
	});
	it('versions.get', async () => {
		const data = await api.versions.get({ name: 'serde', version: '1.0.0' });
		expect(data.version.num).toBe('1.0.0');
	});
	it('dependencies.list', async () => {
		const data = await api.dependencies.list({
			name: 'serde',
			version: '1.0.0',
		});
		expect(Array.isArray(data.dependencies)).toBe(true);
	});
	it('dependencies.reverse', async () => {
		const data = await api.dependencies.reverse({
			name: 'serde',
			page: 1,
			per_page: 3,
		});
		expect(data.meta.total).toBeGreaterThan(0);
	});
	it('downloads.crate', async () => {
		const data = await api.downloads.crate({ name: 'serde', versions: true });
		expect(data.version_downloads.length).toBeGreaterThan(0);
	});
	it('downloads.version', async () => {
		const data = await api.downloads.version({
			name: 'serde',
			version: '1.0.0',
		});
		expect(Array.isArray(data.version_downloads)).toBe(true);
	});
	it('owners.list', async () => {
		const data = await api.owners.list({ name: 'serde' });
		expect(Array.isArray(data.users)).toBe(true);
	});
	it('owners.users', async () => {
		const data = await api.owners.users({ name: 'serde' });
		expect(Array.isArray(data.users)).toBe(true);
	});
	it('owners.teams', async () => {
		const data = await api.owners.teams({ name: 'serde' });
		expect(Array.isArray(data.teams)).toBe(true);
	});
	it('categories.list', async () => {
		const data = await api.categories.list({ page: 1, per_page: 3 });
		expect(data.meta.total).toBeGreaterThan(0);
	});
	it('categories.get', async () => {
		const data = await api.categories.get({ slug: 'game-development' });
		expect(data.category.slug).toBe('game-development');
	});
	it('keywords.list', async () => {
		const data = await api.keywords.list({ page: 1, per_page: 3 });
		expect(data.meta.total).toBeGreaterThan(0);
	});
	it('keywords.get', async () => {
		const data = await api.keywords.get({ keyword: 'http' });
		expect(data.keyword.keyword).toBe('http');
	});
	it('categories.slugs', async () => {
		const data = await api.categories.slugs({});
		expect(data.category_slugs.length).toBeGreaterThan(0);
	});
	it('users.get', async () => {
		const data = await api.users.get({ login: 'dtolnay' });
		expect(data.user.login.toLowerCase()).toBe('dtolnay');
	});
	it('users.stats', async () => {
		const data = await api.users.stats({ id: 1 });
		expect(data.total_downloads).toBeGreaterThanOrEqual(0);
	});
	it('teams.get', async () => {
		const data = await api.teams.get({ team: 'github:rust-lang:crates-io' });
		expect(data.team.login).toContain('rust-lang');
	});
	it('registry.summary', async () => {
		const data = await api.registry.summary({});
		expect(data.num_crates).toBeGreaterThan(0);
	});
	it('registry.status', async () => {
		const data = await api.registry.status({});
		expect(typeof data.read_only).toBe('boolean');
	});
});

const token = process.env.CRATESIO_API_TOKEN;
const invitee = Number(process.env.CRATESIO_INVITEE_ID);
if (!token || !invitee)
	process.stderr.write(
		'Skipping authenticated read. Set CRATESIO_API_TOKEN and CRATESIO_INVITEE_ID.\n',
	);
(token && invitee ? it : it.skip)(
	'validates the current account with a scoped invitation read',
	async () => {
		const {
			cratesio: { api },
		} = createCorsair({
			plugins: [cratesio({ key: token, permissions: { mode: 'readonly' } })],
		});
		const result = await api.invitations.received({
			invitee_id: invitee,
			per_page: 1,
		});
		expect(result.crate_owner_invitations.length).toBeLessThanOrEqual(1);
	},
	30000,
);
