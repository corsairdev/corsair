import { createCorsair } from 'corsair/core';
import { wikipedia } from './index';

const live = process.env.WIKIPEDIA_LIVE === '1';
if (!live)
	process.stderr.write(
		'Skipping Wikipedia public API tests. Set WIKIPEDIA_LIVE=1 to run.\n',
	);
(live ? describe : describe.skip)('Wikipedia live reads', () => {
	const {
		wikipedia: { api },
	} = createCorsair({
		plugins: [wikipedia({ permissions: { mode: 'readonly' } })],
	});
	it('search.fullText', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.search.fullText({ query: 'lunar orbit', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('search.prefix', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.search.prefix({ prefix: 'Lunar', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('search.nearby', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.search.nearby({
			latitude: 48.858,
			longitude: 2.294,
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('pages.list', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.list({ prefix: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.random', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.random({ limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.info', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.info({ title: 'Moon' });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.summary', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.summary({ title: 'Moon' });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.extract', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.extract({ title: 'Moon', characters: 400 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.properties', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.properties({ title: 'Moon' });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.coordinates', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.coordinates({ title: 'Eiffel Tower' });
		expect(data).toBeDefined();
	}, 30000);
	it('categories.info', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.categories.info({ title: 'Category:Physics' });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.links', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.links({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.references', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.references({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.languages', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.languages({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.categories', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.categories({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.templates', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.templates({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.images', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.images({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.redirects', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.redirects({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.revisions', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.revisions({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.fileHistory', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.fileHistory({
			title: 'File:Example.jpg',
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('pages.backlinks', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.backlinks({ title: 'Moon', limit: 2 });
		expect(data).toBeDefined();
	}, 30000);
	it('categories.members', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.categories.members({
			title: 'Category:Physics',
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('activity.changes', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.activity.changes({ limit: 2, namespace: 0 });
		expect(data).toBeDefined();
	}, 30000);
	it('activity.logs', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.activity.logs({ limit: 2, title: 'Moon' });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.sections', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.sections({ title: 'Moon' });
		expect(data).toBeDefined();
	}, 30000);
	it('pages.source', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.pages.source({ title: 'Moon', section: 0 });
		expect(data).toBeDefined();
	}, 30000);
	it('site.info', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.site.info({ lang: 'de' });
		expect(data).toBeDefined();
	}, 30000);
});

const accessToken = process.env.WIKIPEDIA_ACCESS_TOKEN;
if (!accessToken)
	process.stderr.write(
		'Skipping authenticated Wikipedia read. Set WIKIPEDIA_ACCESS_TOKEN to run.\n',
	);
(accessToken ? it : it.skip)(
	'checks the connected Wikipedia account without writing',
	async () => {
		const {
			wikipedia: { api },
		} = createCorsair({
			plugins: [
				wikipedia({ key: accessToken, permissions: { mode: 'readonly' } }),
			],
		});
		expect((await api.account.me({})).id).toBeGreaterThan(0);
	},
	30000,
);
