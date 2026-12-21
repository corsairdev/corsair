import { createCorsair } from 'corsair/core';
import { nuget } from './index';

const enabled = process.env.NUGET_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping public NuGet reads. Set NUGET_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)('Live NuGet through Corsair', () => {
	const {
		nuget: { api },
	} = createCorsair({
		plugins: [nuget({ permissions: { mode: 'readonly' } })],
	});
	it('packages.search', async () => {
		const data = await api.packages.search({ q: 'Newtonsoft.Json', take: 3 });
		expect(data.data.some((pkg) => pkg.id === 'Newtonsoft.Json')).toBe(true);
	});
	it('packages.suggest', async () => {
		const data = await api.packages.suggest({ q: 'Newtonsoft', take: 5 });
		expect(data.data.length).toBeGreaterThan(0);
	});
	it('versions.suggest', async () => {
		const data = await api.versions.suggest({ id: 'Newtonsoft.Json', take: 4 });
		expect(data.data.length).toBeGreaterThan(0);
	});
	it('versions.list', async () => {
		const data = await api.versions.list({ id: 'Newtonsoft.Json' });
		expect(data.versions).toContain('13.0.3');
	});
	it('versions.get', async () => {
		const data = await api.versions.get({
			id: 'Newtonsoft.Json',
			version: '13.0.3',
		});
		expect(data.catalogEntry).toContain('newtonsoft.json.13.0.3.json');
	});
	it('registrations.index', async () => {
		const data = await api.registrations.index({ id: 'Newtonsoft.Json' });
		expect(data.items.length).toBeGreaterThan(0);
	});
	it('registrations.page', async () => {
		const data = await api.registrations.page({
			id: 'Microsoft.Extensions.Logging',
			lower: '1.0.0-rc1-final',
			upper: '3.1.23',
		});
		expect(data.lower).toBe('1.0.0-rc1-final');
	});
	it('catalog.index', async () => {
		const data = await api.catalog.index({ limit: 2 });
		expect(data.items.length).toBe(2);
	});
	it('catalog.page', async () => {
		const data = await api.catalog.page({ page: 0 });
		expect(data.items.length).toBeGreaterThan(0);
	});
	it('catalog.entry', async () => {
		const data = await api.catalog.entry({
			url: 'https://api.nuget.org/v3/catalog0/data/2023.03.08.07.46.17/newtonsoft.json.13.0.3.json',
		});
		expect(data.version).toBe('13.0.3');
	});
	it('registry.services', async () => {
		const data = await api.registry.services({});
		expect(data.version).toMatch(/^3/);
		expect(data.resources).toContainEqual(
			expect.objectContaining({
				'@type': 'PackagePublish/2.0.0',
				'@id': 'https://www.nuget.org/api/v2/package',
			}),
		);
	});
	it('registry.signatures', async () => {
		const data = await api.registry.signatures({});
		expect(data.signingCertificates.length).toBeGreaterThan(0);
	});
	it('tools.list', async () => {
		const data = await api.tools.list({});
		expect(data['nuget.exe'].length).toBeGreaterThan(0);
	});
});
