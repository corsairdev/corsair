import { createCorsair } from 'corsair/core';
import { wikidata } from './index';

const live = process.env.WIKIDATA_LIVE === '1';
if (!live)
	process.stderr.write(
		'Skipping Wikidata public API tests. Set WIKIDATA_LIVE=1 to run.\n',
	);
(live ? describe : describe.skip)('Wikidata live reads', () => {
	const {
		wikidata: { api },
	} = createCorsair({
		plugins: [wikidata({ permissions: { mode: 'readonly' } })],
	});
	it('items.search', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.search({
			q: 'Douglas Adams',
			language: 'en',
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.suggest', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.suggest({
			q: 'Douglas Adams',
			language: 'en',
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.get', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.get({ id: 'Q42' });
		expect(data).toBeDefined();
	}, 30000);
	it('items.labels', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.labels({ id: 'Q42' });
		expect(data).toBeDefined();
	}, 30000);
	it('items.labelInLanguage', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.labelInLanguage({
			id: 'Q42',
			language: 'mul',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.labelWithFallback', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.labelWithFallback({
			id: 'Q42',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.descriptions', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.descriptions({ id: 'Q42' });
		expect(data).toBeDefined();
	}, 30000);
	it('items.descriptionInLanguage', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.descriptionInLanguage({
			id: 'Q42',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.descriptionWithFallback', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.descriptionWithFallback({
			id: 'Q42',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.aliases', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.aliases({ id: 'Q42' });
		expect(data).toBeDefined();
	}, 30000);
	it('items.aliasesInLanguage', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.aliasesInLanguage({
			id: 'Q42',
			language: 'mul',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('items.statements', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.statements({ id: 'Q42', property: 'P31' });
		expect(data).toBeDefined();
	}, 30000);
	it('items.statement', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.statement({
			id: 'Q42',
			statementId: 'Q42$F078E5B3-F9A8-480E-B7AC-D97778CBBEF9',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.search', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.search({
			q: 'instance of',
			language: 'en',
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.suggest', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.suggest({
			q: 'instance of',
			language: 'en',
			limit: 2,
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.get', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.get({ id: 'P31' });
		expect(data).toBeDefined();
	}, 30000);
	it('properties.labels', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.labels({ id: 'P31' });
		expect(data).toBeDefined();
	}, 30000);
	it('properties.labelInLanguage', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.labelInLanguage({
			id: 'P31',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.labelWithFallback', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.labelWithFallback({
			id: 'P31',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.descriptions', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.descriptions({ id: 'P31' });
		expect(data).toBeDefined();
	}, 30000);
	it('properties.descriptionInLanguage', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.descriptionInLanguage({
			id: 'P31',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.descriptionWithFallback', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.descriptionWithFallback({
			id: 'P31',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.aliases', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.aliases({ id: 'P31' });
		expect(data).toBeDefined();
	}, 30000);
	it('properties.aliasesInLanguage', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.aliasesInLanguage({
			id: 'P31',
			language: 'en',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.statements', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.statements({
			id: 'P31',
			property: 'P1628',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.statement', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.statement({
			id: 'P31',
			statementId: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('statements.get', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.statements.get({
			statementId: 'P31$696d3f45-4cba-b3db-1648-0da6c3b29380',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('properties.dataTypes', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.properties.dataTypes({});
		expect(data).toBeDefined();
	}, 30000);
	it('items.sitelinks', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.sitelinks({ id: 'Q42' });
		expect(data).toBeDefined();
	}, 30000);
	it('items.sitelink', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.items.sitelink({ id: 'Q42', site: 'enwiki' });
		expect(data).toBeDefined();
	}, 30000);
	it('lexemes.get', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.lexemes.get({ id: 'L1' });
		expect(data).toBeDefined();
	}, 30000);
});

const accessToken = process.env.WIKIDATA_ACCESS_TOKEN;
if (!accessToken)
	process.stderr.write(
		'Skipping authenticated Wikidata read. Set WIKIDATA_ACCESS_TOKEN to run.\n',
	);
(accessToken ? it : it.skip)(
	'checks the connected Wikidata account without writing',
	async () => {
		const {
			wikidata: { api },
		} = createCorsair({
			plugins: [
				wikidata({ key: accessToken, permissions: { mode: 'readonly' } }),
			],
		});
		expect((await api.account.me({})).id).toBeGreaterThan(0);
	},
	30000,
);
