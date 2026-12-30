import { createCorsair } from 'corsair/core';
import { pypi } from './index';

const enabled = process.env.PYPI_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public PyPI reads. Set PYPI_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'PyPI live public reads through Corsair',
	() => {
		const {
			pypi: { api },
		} = createCorsair({
			plugins: [pypi({ permissions: { mode: 'readonly' } })],
		});
		const project = { project: 'sampleproject' };
		const release = { ...project, version: '4.0.0' };
		const filename = 'sampleproject-4.0.0.tar.gz';
		it('projects.get reads current metadata', async () => {
			const result = await api.projects.get(project);
			expect(result.info.name).toBe('sampleproject');
			expect(result.last_serial).toBeGreaterThan(0);
		});
		it('releases.get reads a pinned release', async () => {
			const result = await api.releases.get(release);
			expect(result.info.version).toBe(release.version);
			expect(result.urls.some((f) => f.filename === filename)).toBe(true);
		});
		it('releases.list advances through the version index', async () => {
			const first = await api.releases.list({ ...project, limit: 1 });
			expect(first.nextOffset).toBe(1);
			const second = await api.releases.list({ ...project, offset: 1 });
			expect(second.versions).toContain('4.0.0');
		});
		it('files.list returns wheels only', async () => {
			const data = await api.files.list({ ...project, kind: 'wheel' });
			expect(data.files.length).toBeGreaterThan(0);
			expect(data.files.every((file) => file.filename.endsWith('.whl'))).toBe(
				true,
			);
		});
		it('files.get reads a source archive’s metadata', async () => {
			const file = await api.files.get({ ...project, filename });
			expect(file.filename).toBe(filename);
			expect(Boolean(file.hashes.sha256)).toBe(true);
		});
		it('index.check supports project ETags and a header-only global check', async () => {
			const first = await api.index.check(project);
			const next = await api.index.check({ ...project, etag: first.etag });
			expect(next.modified).toBe(false);
			expect((await api.index.check({})).serial).toBeGreaterThan(0);
		});
		it('integrity.getProvenance reads a published attestation', async () => {
			const result = await api.integrity.getProvenance({
				...release,
				filename,
			});
			expect(result.attestation_bundles.length).toBeGreaterThan(0);
		});
		it('stats.get returns storage figures', async () => {
			const result = await api.stats.get({});
			expect(result.total_packages_size).toBeGreaterThan(0);
			expect(Object.keys(result.top_packages).length).toBeGreaterThan(0);
		});
		it('feeds.newProjects parses public RSS', async () => {
			expect((await api.feeds.newProjects({})).items.length).toBeGreaterThan(0);
		});
		it('feeds.latestReleases parses recent updates', async () => {
			expect((await api.feeds.latestReleases({})).items.length).toBeGreaterThan(
				0,
			);
		});
		it('feeds.projectReleases parses the project feed', async () => {
			const result = await api.feeds.projectReleases(project);
			expect(result.items.some((i) => i.link.includes('/4.0.0/'))).toBe(true);
		});
	},
);
