import { createCorsair } from 'corsair/core';
import { zotero } from './index';
import { privateReads, privateWrites } from './smoke';

const key = process.env.ZOTERO_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping private Zotero reads. Set ZOTERO_API_KEY for the personal library.\n',
	);
(key ? it : it.skip)(
	'checks the stored API key and reads private library resources',
	async () => {
		await privateReads(key ?? '');
	},
	120000,
);
const writes = !!key && process.env.ZOTERO_TEST_WRITES === '1';
if (!writes)
	process.stderr.write(
		'Skipping Zotero collection lifecycle. Set ZOTERO_TEST_WRITES=1 with a dedicated test key to enable.\n',
	);
(writes ? it : it.skip)(
	'creates, edits and deletes only its own empty test collection',
	async () => {
		await privateWrites(key ?? '');
	},
	180000,
);

const runPublic = process.env.ZOTERO_PUBLIC_TESTS === '1';
if (!runPublic)
	process.stderr.write(
		'Skipping public Zotero network calls. Set ZOTERO_PUBLIC_TESTS=1 to enable.\n',
	);
(runPublic ? describe : describe.skip)('public Zotero reads', () => {
	const { api } = createCorsair({ plugins: [zotero()] }).zotero;
	const group = { libraryType: 'group' as const, libraryId: 10885 };
	const user = { libraryType: 'user' as const, libraryId: 475425 };
	const collection = { ...user, collectionKey: '9KH9TNSJ' };
	it('reads metadata, templates and supported creator roles', async () => {
		expect(
			(await api.metadata.schema({})).result.itemTypes.length,
		).toBeGreaterThan(0);
		expect((await api.metadata.itemTypes({})).result.length).toBeGreaterThan(0);
		expect((await api.metadata.fields({})).result.length).toBeGreaterThan(0);
		expect(
			(await api.metadata.fieldsForType({ itemType: 'book' })).result.length,
		).toBeGreaterThan(0);
		expect(
			(await api.metadata.creatorFields({})).result.length,
		).toBeGreaterThan(0);
		expect(
			(await api.metadata.creatorTypes({ itemType: 'book' })).result.length,
		).toBeGreaterThan(0);
		expect(
			(await api.metadata.template({ itemType: 'book' })).result.itemType,
		).toBe('book');
	}, 100000);
	it('reads a public group and follows pagination by offset', async () => {
		expect((await api.groups.get({ groupId: group.libraryId })).result.id).toBe(
			group.libraryId,
		);
		const page = await api.items.list({ ...group, limit: 2 });
		expect(page.nextStart).toBe(2);
		expect(page.totalResults).toBeGreaterThan(2);
		expect(
			(await api.items.list({ ...group, limit: 2, start: page.nextStart }))
				.result.length,
		).toBe(2);
		const first = page.result[0]!.key;
		expect((await api.items.get({ ...group, itemKey: first })).result.key).toBe(
			first,
		);
		await api.items.children({ ...group, itemKey: first, limit: 1 });
		await api.tags.forItem({ ...group, itemKey: first, limit: 1 });
		await api.tags.list({ ...group, limit: 1 });
		await api.collections.list({ ...group, limit: 1 });
		await api.searches.list({ ...group, limit: 1 });
		expect(
			(await api.items.versions({ ...group, limit: 2 })).result[first],
		).toBe(page.result[0]!.version);
		expect((await api.items.keys({ ...group, limit: 2 })).result[0]).toBe(
			first,
		);
	}, 120000);
	it('reads a user collection, renders citations and exports BibTeX', async () => {
		expect((await api.collections.get(collection)).result.key).toBe(
			collection.collectionKey,
		);
		expect(
			(await api.items.inCollection({ ...collection, limit: 5 })).result.length,
		).toBeGreaterThan(0);
		const page = await api.items.topInCollection({
			...collection,
			limit: 2,
			include: ['data', 'citation'],
			style: 'apa',
		});
		expect(page.result[0]?.citation).toBeTruthy();
		expect(
			(
				await api.items.export({
					...collection,
					topLevel: true,
					format: 'bibtex',
					limit: 2,
				})
			).result,
		).toContain('@');
		expect(
			(await api.items.bibliography({ ...collection, style: 'apa' })).result,
		).toContain('csl');
	}, 90000);
});
