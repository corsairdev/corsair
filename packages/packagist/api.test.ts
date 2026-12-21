import { createCorsair } from 'corsair/core';
import { packagist } from './index';

const enabled = process.env.PACKAGIST_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping public Packagist reads. Set PACKAGIST_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)('Live Packagist through Corsair', () => {
	const {
		packagist: { api },
	} = createCorsair({
		plugins: [packagist({ permissions: { mode: 'readonly' } })],
	});
	it('packages.get', async () => {
		const data = await api.packages.get({ name: 'monolog/monolog' });
		expect(data.package.name).toBe('monolog/monolog');
	});
	it('packages.search', async () => {
		const data = await api.packages.search({
			q: 'monolog',
			page: 1,
			per_page: 5,
		});
		expect(data.results.length).toBeGreaterThan(0);
	});
	it('packages.popular', async () => {
		const data = await api.packages.popular({ page: 1, per_page: 5 });
		expect(data.packages.length).toBeGreaterThan(0);
	});
	it('packages.names', async () => {
		const data = await api.packages.names({ vendor: 'composer' });
		expect(data.packageNames).toContain('composer/composer');
	});
	it('packages.directory', async () => {
		const data = await api.packages.directory({ vendor: 'composer' });
		expect(Object.keys(data.packages)).toContain('composer/composer');
	});
	it('packages.dependents', async () => {
		const data = await api.packages.dependents({
			name: 'monolog/monolog',
			order_by: 'none',
		});
		expect(data.packages.length).toBeGreaterThan(0);
	});
	it('stats.package', async () => {
		const data = await api.stats.package({ name: 'monolog/monolog' });
		expect(data.downloads.total).toBeGreaterThan(0);
	});
	it('stats.registry', async () => {
		const data = await api.stats.registry({});
		expect(data.totals.downloads).toBeGreaterThan(0);
	});
	it('versions.list', async () => {
		const data = await api.versions.list({ name: 'monolog/monolog', limit: 2 });
		expect(data.versions.length).toBe(2);
	});
	it('versions.get', async () => {
		const data = await api.versions.get({
			name: 'monolog/monolog',
			version: '3.0.0',
		});
		expect(data.version).toBe('3.0.0');
	});
	it('changes.start', async () => {
		const data = await api.changes.start({});
		expect(data.timestamp).toBeGreaterThan(0);
	});
	it('changes.list', async () => {
		const data = await api.changes.list({ since: 16142636710498 });
		expect(data.actions.some((a) => a.type === 'resync')).toBe(true);
	});
});
