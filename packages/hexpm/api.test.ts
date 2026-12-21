import { createCorsair } from 'corsair/core';
import { hexpm } from './index';

const enabled = process.env.HEXPM_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping public Hex.pm reads. Set HEXPM_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)('Live Hex.pm through Corsair', () => {
	const {
		hexpm: { api },
	} = createCorsair({
		plugins: [hexpm({ permissions: { mode: 'readonly' } })],
	});
	it('packages.get', async () => {
		const data = await api.packages.get({ name: 'phoenix' });
		expect(data.name).toBe('phoenix');
	});
	it('packages.list', async () => {
		const data = await api.packages.list({
			search: 'name:phoenix*',
			per_page: 3,
			page: 1,
		});
		expect(data.length).toBeGreaterThan(0);
	});
	it('releases.get', async () => {
		const data = await api.releases.get({
			name: 'phoenix',
			version: '1.7.0',
			downloads: 'month',
			downloads_after: '2025-01-01',
			downloads_before: '2025-04-01',
		});
		expect(data.version).toBe('1.7.0');
		expect(Array.isArray(data.downloads)).toBe(true);
	});
	it('releases.list', async () => {
		const data = await api.releases.list({
			name: 'phoenix',
			limit: 3,
			hasDocs: true,
		});
		expect(data.releases.every((r) => r.has_docs)).toBe(true);
		expect(data.releases.length).toBe(3);
	});
	it('owners.list', async () => {
		const data = await api.owners.list({ name: 'phoenix' });
		expect(data.length).toBeGreaterThan(0);
	});
	it('owners.get', async () => {
		const data = await api.owners.get({
			name: 'phoenix',
			username: 'chrismccord',
		});
		expect(data.username).toBe('chrismccord');
	});
	it('packages.audit', async () => {
		const data = await api.packages.audit({ name: 'phoenix', page: 1 });
		expect(data.length).toBeGreaterThan(0);
		expect(data[0]?.action).toBeTruthy();
	});
	it('users.get', async () => {
		const data = await api.users.get({ username: 'josevalim' });
		expect(data.username).toBe('josevalim');
	});
	it('repositories.list', async () => {
		const data = await api.repositories.list({});
		expect(data.some((r) => r.name === 'hexpm')).toBe(true);
	});
	it('repositories.get', async () => {
		const data = await api.repositories.get({ repository: 'hexpm' });
		expect(data.name).toBe('hexpm');
	});
});

const key = process.env.HEXPM_API_KEY;
if (!enabled || !key)
	process.stderr.write(
		'Skipping Hex.pm personal account check. Set HEXPM_API_KEY and HEXPM_LIVE=1 to run it.\n',
	);
(enabled && key ? it : it.skip)(
	'checks the connected user with api:read',
	async () => {
		const account = createCorsair({
			plugins: [hexpm({ key, permissions: { mode: 'readonly' } })],
		}).hexpm.api;
		const result = await account.account.me({});
		expect(Boolean(result.username)).toBe(true);
		expect(Array.isArray(result.organizations)).toBe(true);
	},
);
