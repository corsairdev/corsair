import { createCorsair } from 'corsair/core';
import { jsdelivr } from './index';

const enabled = process.env.JSDELIVR_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping public jsDelivr reads. Set JSDELIVR_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)('Live jsDelivr through Corsair', () => {
	const {
		jsdelivr: { api },
	} = createCorsair({
		plugins: [jsdelivr({ permissions: { mode: 'readonly' } })],
	});
	it('npm.get', async () => {
		const data = await api.npm.get({ package: 'jquery' });
		expect(data.versions.length).toBeGreaterThan(0);
	});
	it('npm.resolve', async () => {
		const data = await api.npm.resolve({
			package: 'jquery',
			specifier: '3.7.1',
		});
		expect(data.version).toBe('3.7.1');
	});
	it('npm.files', async () => {
		const data = await api.npm.files({
			package: 'jquery',
			version: '3.7.1',
			structure: 'flat',
		});
		expect(data.files.length).toBeGreaterThan(0);
	});
	it('npm.entrypoints', async () => {
		const data = await api.npm.entrypoints({
			package: 'jquery',
			version: '3.7.1',
		});
		expect(data.entrypoints?.js?.file).toBeDefined();
	});
	it('npm.stats', async () => {
		const data = await api.npm.stats({ package: 'jquery', period: 'week' });
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('npm.topVersions', async () => {
		const data = await api.npm.topVersions({
			package: 'jquery',
			period: 'week',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('npm.versionStats', async () => {
		const data = await api.npm.versionStats({
			package: 'jquery',
			version: '3.7.1',
			period: 'week',
		});
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('npm.topFiles', async () => {
		const data = await api.npm.topFiles({
			package: 'jquery',
			version: '3.7.1',
			period: 'week',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('github.get', async () => {
		const data = await api.github.get({ user: 'twbs', repo: 'bootstrap' });
		expect(data.versions.length).toBeGreaterThan(0);
	});
	it('github.resolve', async () => {
		const data = await api.github.resolve({
			user: 'twbs',
			repo: 'bootstrap',
			specifier: '5.3.3',
		});
		expect(data.version).toBe('5.3.3');
	});
	it('github.files', async () => {
		const data = await api.github.files({
			user: 'twbs',
			repo: 'bootstrap',
			version: '5.3.3',
			structure: 'flat',
		});
		expect(data.files.length).toBeGreaterThan(0);
	});
	it('github.stats', async () => {
		const data = await api.github.stats({
			user: 'twbs',
			repo: 'bootstrap',
			period: 'week',
		});
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('github.topVersions', async () => {
		const data = await api.github.topVersions({
			user: 'twbs',
			repo: 'bootstrap',
			period: 'week',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('github.versionStats', async () => {
		const data = await api.github.versionStats({
			user: 'twbs',
			repo: 'bootstrap',
			version: '5.3.3',
			period: 'week',
		});
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('github.topFiles', async () => {
		const data = await api.github.topFiles({
			user: 'twbs',
			repo: 'bootstrap',
			version: '5.3.3',
			period: 'week',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('stats.periods', async () => {
		const data = await api.stats.periods({ page: 1, limit: 3 });
		expect(Array.isArray(data)).toBe(true);
	});
	it('stats.packages', async () => {
		const data = await api.stats.packages({
			period: 'week',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('network.overview', async () => {
		const data = await api.network.overview({ period: 'day' });
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('network.content', async () => {
		const data = await api.network.content({ period: 'day' });
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('network.countries', async () => {
		const data = await api.network.countries({ period: 'day' });
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('browsers.list', async () => {
		const data = await api.browsers.list({
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('browsers.versions', async () => {
		const data = await api.browsers.versions({
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('browsers.countries', async () => {
		const data = await api.browsers.countries({
			name: 'Chrome',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('browsers.platforms', async () => {
		const data = await api.browsers.platforms({
			name: 'Chrome',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('browsers.releases', async () => {
		const data = await api.browsers.releases({
			name: 'Chrome',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('browsers.releaseCountries', async () => {
		const data = await api.browsers.releaseCountries({
			name: 'Chrome',
			version: '131',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('platforms.list', async () => {
		const data = await api.platforms.list({
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('platforms.versions', async () => {
		const data = await api.platforms.versions({
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('platforms.countries', async () => {
		const data = await api.platforms.countries({
			name: 'Windows',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('platforms.browsers', async () => {
		const data = await api.platforms.browsers({
			name: 'Windows',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('platforms.releases', async () => {
		const data = await api.platforms.releases({
			name: 'Windows',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('platforms.releaseCountries', async () => {
		const data = await api.platforms.releaseCountries({
			name: 'Windows',
			version: '10',
			period: 's-month',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('proxies.stats', async () => {
		const data = await api.proxies.stats({ name: 'cocoa', period: 'week' });
		expect(data.hits.total).toBeGreaterThanOrEqual(0);
	});
	it('proxies.topFiles', async () => {
		const data = await api.proxies.topFiles({
			name: 'cocoa',
			period: 'week',
			page: 1,
			limit: 3,
		});
		expect(Array.isArray(data)).toBe(true);
	});
	it('files.lookup', async () => {
		const data = await api.files.lookup({
			hash: '87083882cc6015984eb0411a99d3981817f5dc5c90ba24f0940420c5548d82de',
		});
		expect(data.file).toContain('jquery');
	});
});
