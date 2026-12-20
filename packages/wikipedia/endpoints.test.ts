// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { wikipedia } from './index';

const transport = jest.spyOn(globalThis, 'fetch');
const reply = (body: unknown) =>
	new Response(JSON.stringify(body), {
		headers: { 'Content-Type': 'application/json' },
	});
const {
	wikipedia: { api },
} = createCorsair({ plugins: [wikipedia()] });
beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected network access'));
});
afterAll(() => transport.mockRestore());
// Reduced public response fixtures. Replace prose, personal data and media URLs.
it('search.fullText', async () => {
	const body = {
		continue: { sroffset: 2, continue: '-||' },
		batchcomplete: true,
		query: {
			search: [
				{
					ns: 0,
					title: 'Lunar orbit',
					pageid: 5908941,
					snippet: 'Example',
					size: 18851,
					wordcount: 1955,
					timestamp: '2026-11-30T20:12:36Z',
				},
			],
			searchinfo: {
				totalhits: 8314,
				suggestion: 'lunar orbits',
				suggestionsnippet: 'lunar orbits',
			},
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.search.fullText({ query: 'lunar orbit', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=search&srsearch=lunar+orbit&srlimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.search.fullText({ query: 'lunar orbit', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('search.prefix', async () => {
	const body = {
		continue: { psoffset: 2, continue: '-||' },
		batchcomplete: true,
		query: { prefixsearch: [{ ns: 0, title: 'Lunar', pageid: 222867 }] },
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.search.prefix({ prefix: 'Lunar', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=prefixsearch&pssearch=Lunar&pslimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.search.prefix({ prefix: 'Lunar', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('search.nearby', async () => {
	const body = {
		batchcomplete: true,
		query: {
			geosearch: [
				{
					ns: 0,
					title: 'Eiffel Tower',
					pageid: 9232,
					lat: 48.858222222222224,
					lon: 2.2944999999999998,
					dist: 44.1,
					primary: true,
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.search.nearby({
		latitude: 48.858,
		longitude: 2.294,
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=geosearch&gscoord=48.858%7C2.294&gsradius=1000&gslimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.search.nearby({ latitude: 48.858, longitude: 2.294, limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.list', async () => {
	const body = {
		continue: { apcontinue: "Moon's_Lake_House", continue: '-||' },
		batchcomplete: true,
		query: { allpages: [{ ns: 0, title: 'Moon', pageid: 19331 }] },
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.list({ prefix: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=allpages&apprefix=Moon&aplimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.list({ prefix: 'Moon', limit: 2 })).rejects.toThrow(
		/response/,
	);
});
it('pages.random', async () => {
	const body = {
		continue: {
			rncontinue: '0.220427099331|0.22042738527|32453695|0',
			continue: '-||',
		},
		batchcomplete: true,
		query: { random: [{ ns: 0, title: 'NDUFV3', id: 15062900 }] },
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.random({ limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=random&rnnamespace=0&rnlimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.random({ limit: 2 })).rejects.toThrow(/response/);
});
it('accepts invalid titles without a namespace while requiring it on other pages', async () => {
	const invalid = {
		query: {
			pages: [{ title: '[', invalid: true, invalidreason: 'Invalid title' }],
		},
	};
	transport
		.mockResolvedValueOnce(reply(invalid))
		.mockResolvedValueOnce(
			reply({ query: { pages: [{ title: 'Moon', missing: true }] } }),
		)
		.mockResolvedValueOnce(
			reply({
				query: {
					pages: [
						{
							title: 'Moon',
							lastrevid: 1,
							fullurl: 'https://en.wikipedia.org/wiki/Moon',
							touched: '2026-01-01T00:00:00Z',
						},
					],
				},
			}),
		);
	await expect(api.pages.info({ title: '[' })).resolves.toEqual(invalid);
	await expect(api.pages.info({ title: 'Moon' })).rejects.toThrow(/response/);
	await expect(api.pages.info({ title: 'Moon' })).rejects.toThrow(/response/);
});
it('pages.info', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					lastrevid: 1392345227,
					fullurl: 'https://en.wikipedia.org/wiki/Moon',
					touched: '2026-12-19T05:39:05Z',
					protection: [
						{ type: 'edit', level: 'autoconfirmed', expiry: 'infinity' },
					],
					contentmodel: 'wikitext',
					pagelanguage: 'en',
					pagelanguagehtmlcode: 'en',
					pagelanguagedir: 'ltr',
					length: 246436,
					restrictiontypes: ['edit'],
					editurl:
						'https://en.wikipedia.org/w/index.php?title=Moon&action=edit',
					canonicalurl: 'https://en.wikipedia.org/wiki/Moon',
					displaytitle: 'Example',
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.info({ title: 'Moon' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&titles=Moon&redirects=1&prop=info&inprop=url%7Cprotection%7Cdisplaytitle',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.info({ title: 'Moon' })).rejects.toThrow(/response/);
});
it('pages.summary', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					extract: 'Example',
					description: 'Natural satellite orbiting Earth',
					thumbnail: { source: 'Example', width: 320, height: 304 },
					descriptionsource: 'local',
					pageimage: 'FullMoon2010.jpg',
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.summary({ title: 'Moon' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&titles=Moon&redirects=1&prop=extracts%7Cdescription%7Cpageimages&exintro=1&explaintext=1&pithumbsize=320',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.summary({ title: 'Moon' })).rejects.toThrow(
		/response/,
	);
});
it('pages.extract', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [{ ns: 0, title: 'Moon', pageid: 19331, extract: 'Example' }],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.extract({ title: 'Moon', characters: 400 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&titles=Moon&redirects=1&prop=extracts&explaintext=1&exchars=400',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.extract({ title: 'Moon', characters: 400 }),
	).rejects.toThrow(/response/);
});
it('pages.properties', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					pageprops: { page_image_free: 'FullMoon2010.jpg' },
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.properties({ title: 'Moon' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&titles=Moon&redirects=1&prop=pageprops',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.properties({ title: 'Moon' })).rejects.toThrow(
		/response/,
	);
});
it('pages.coordinates', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [
				{
					ns: 0,
					title: 'Eiffel Tower',
					pageid: 9232,
					coordinates: [{ lat: 1, lon: 2, globe: 'earth', primary: true }],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.coordinates({ title: 'Eiffel Tower' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&titles=Eiffel+Tower&redirects=1&prop=coordinates',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.coordinates({ title: 'Eiffel Tower' }),
	).rejects.toThrow(/response/);
});
it('categories.info', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [
				{
					ns: 14,
					title: 'Category:Physics',
					pageid: 692318,
					categoryinfo: {
						size: 42,
						pages: 27,
						files: 0,
						subcats: 15,
						hidden: false,
					},
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.categories.info({ title: 'Category:Physics' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&titles=Category%3APhysics&redirects=1&prop=categoryinfo',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.categories.info({ title: 'Category:Physics' }),
	).rejects.toThrow(/response/);
});
it('pages.links', async () => {
	const body = {
		continue: { plcontinue: '19331|0|107_Camilla', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					links: [{ ns: 0, title: '(136617) 1994 CC' }],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.links({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=links&titles=Moon&redirects=1&pllimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.links({ title: 'Moon', limit: 2 })).rejects.toThrow(
		/response/,
	);
});
it('pages.references', async () => {
	const body = {
		continue: { elcontinue: '1112680921', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					extlinks: [{ url: 'https://doi.org/10.2138%2Frmg.2006.60.3' }],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.references({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=extlinks&titles=Moon&redirects=1&ellimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.references({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.languages', async () => {
	const body = {
		continue: { llcontinue: '19331|af', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					langlinks: [
						{
							lang: 'ab',
							title: 'Амза',
							url: 'https://ab.wikipedia.org/wiki/%D0%90%D0%BC%D0%B7%D0%B0',
						},
					],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.languages({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=langlinks&titles=Moon&redirects=1&lllimit=2&llprop=url',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.languages({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.categories', async () => {
	const body = {
		continue: {
			clcontinue: '19331|Articles_containing_German-language_text',
			continue: '||',
		},
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					categories: [
						{
							ns: 14,
							title:
								'Category:All Wikipedia articles written in American English',
						},
					],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.categories({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=categories&titles=Moon&redirects=1&cllimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.categories({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.templates', async () => {
	const body = {
		continue: { tlcontinue: '19331|10|Abbreviation', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					templates: [{ ns: 0, title: 'Selenography' }],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.templates({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=templates&titles=Moon&redirects=1&tllimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.templates({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.images', async () => {
	const body = {
		continue: { imcontinue: '19331|243_ida_crop.jpg', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					images: [{ ns: 6, title: 'File:11214 2022 871 Fig6 HTML.webp' }],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.images({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=images&titles=Moon&redirects=1&imlimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.images({ title: 'Moon', limit: 2 })).rejects.toThrow(
		/response/,
	);
});
it('pages.redirects', async () => {
	const body = {
		continue: { rdcontinue: '982576', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					redirects: [{ ns: 0, title: 'Selenology', pageid: 963574 }],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.redirects({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=redirects&titles=Moon&redirects=1&rdlimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.redirects({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.revisions', async () => {
	const body = {
		continue: { rvcontinue: '20261219040707|1392333518', continue: '||' },
		query: {
			pages: [
				{
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					revisions: [
						{
							revid: 1392345227,
							parentid: 1392335135,
							timestamp: '2026-12-19T05:39:05Z',
							size: 246436,
						},
					],
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.revisions({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=revisions&titles=Moon&redirects=1&rvlimit=2&rvprop=ids%7Ctimestamp%7Csize%7Ccomment',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.revisions({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.fileHistory', async () => {
	const body = {
		batchcomplete: true,
		query: {
			pages: [
				{
					ns: 6,
					title: 'File:Example.jpg',
					pageid: 586539,
					imageinfo: [
						{
							timestamp: '2024-03-01T09:11:38Z',
							url: 'https://upload.wikimedia.org/wikipedia/en/a/a9/Example.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
							size: 25303,
							mime: 'image/jpeg',
							width: 300,
							height: 300,
							descriptionurl: 'https://en.wikipedia.org/wiki/File:Example.jpg',
							descriptionshorturl:
								'https://en.wikipedia.org/wiki/Special:Redirect/page/586539',
							mediatype: 'BITMAP',
						},
					],
					imagerepository: 'local',
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.fileHistory({
		title: 'File:Example.jpg',
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&prop=imageinfo&titles=File%3AExample.jpg&redirects=1&iilimit=2&iiprop=timestamp%7Curl%7Csize%7Cmime%7Cmediatype',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.fileHistory({ title: 'File:Example.jpg', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('pages.backlinks', async () => {
	const body = {
		continue: { blcontinue: '0|662', continue: '-||' },
		batchcomplete: true,
		query: { backlinks: [{ ns: 0, title: 'Albedo', pageid: 39 }] },
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.backlinks({ title: 'Moon', limit: 2 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=backlinks&bltitle=Moon&bllimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.pages.backlinks({ title: 'Moon', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('categories.members', async () => {
	const body = {
		continue: {
			cmcontinue:
				'page|2a3a2e043c523030042a562a4c30011201dcdcdcc5dcc2dc08|82429008',
			continue: '-||',
		},
		batchcomplete: true,
		query: { categorymembers: [{ ns: 0, title: 'Physics', pageid: 22939 }] },
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.categories.members({
		title: 'Category:Physics',
		limit: 2,
	});
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=categorymembers&cmtitle=Category%3APhysics&cmlimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.categories.members({ title: 'Category:Physics', limit: 2 }),
	).rejects.toThrow(/response/);
});
it('activity.changes', async () => {
	const body = {
		continue: { rccontinue: '20261219122837|2102839923', continue: '-||' },
		batchcomplete: true,
		query: {
			recentchanges: [
				{
					timestamp: '2026-12-19T12:28:39Z',
					ns: 0,
					title: 'Andes chocolate mints',
					type: 'edit',
					pageid: 2581106,
					revid: 1392378134,
					old_revid: 1392377614,
					rcid: 2102839931,
					bot: false,
					new: false,
					minor: false,
					oldlen: 9346,
					newlen: 8921,
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.activity.changes({ limit: 2, namespace: 0 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=recentchanges&rcprop=title%7Cids%7Ctimestamp%7Csizes%7Cflags&rcnamespace=0&rclimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(
		api.activity.changes({ limit: 2, namespace: 0 }),
	).rejects.toThrow(/response/);
});
it('activity.logs', async () => {
	const body = {
		continue: { lecontinue: '20260519234949|180900094', continue: '-||' },
		batchcomplete: true,
		query: {
			logevents: [
				{
					timestamp: '2026-05-23T09:56:22Z',
					type: 'delete',
					action: 'revision',
					logid: 181016708,
					ns: 0,
					title: 'Moon',
					pageid: 19331,
					logpage: 19331,
				},
			],
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.activity.logs({ limit: 2, title: 'Moon' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&list=logevents&letitle=Moon&leprop=title%7Ctype%7Ctimestamp%7Cids&lelimit=2',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.activity.logs({ limit: 2, title: 'Moon' })).rejects.toThrow(
		/response/,
	);
});
it('pages.sections', async () => {
	const body = {
		parse: {
			title: 'Moon',
			revid: 123,
			sections: [
				{
					line: 'Example',
					level: '2',
					index: '1',
					anchor: 'Names_and_etymology',
					toclevel: 1,
					number: '1',
					fromtitle: 'Moon',
					byteoffset: 13659,
					linkAnchor: 'Names_and_etymology',
				},
			],
			pageid: 19331,
			redirects: [],
			showtoc: true,
		},
		warnings: {
			main: { warnings: 'Example' },
			parse: {
				warnings:
					'"prop=sections" has been deprecated. Please use "prop=tocdata" instead.',
			},
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.sections({ title: 'Moon' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=parse&page=Moon&prop=sections%7Crevid&redirects=1',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.sections({ title: 'Moon' })).rejects.toThrow(
		/response/,
	);
});
it('pages.source', async () => {
	const body = {
		parse: { title: 'Moon', wikitext: 'Example', pageid: 19331, redirects: [] },
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.pages.source({ title: 'Moon', section: 0 });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&action=parse&page=Moon&prop=wikitext&section=0&redirects=1',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.pages.source({ title: 'Moon', section: 0 })).rejects.toThrow(
		/response/,
	);
});
it('site.info', async () => {
	const body = {
		batchcomplete: true,
		query: {
			general: { sitename: 'Wikipedia', lang: 'de' },
			statistics: {
				pages: 8666505,
				articles: 3173157,
				edits: 270705071,
				images: 130364,
				users: 5522981,
				activeusers: 32629,
				admins: 164,
				jobs: 0,
				'cirrussearch-article-words': 1778635259,
				'queued-massmessages': 0,
			},
			namespaces: {
				'0': {
					id: 0,
					name: '',
					case: 'first-letter',
					subpages: false,
					content: true,
					nonincludable: false,
				},
			},
		},
	};
	transport.mockResolvedValueOnce(reply(body));
	const value = await api.site.info({ lang: 'de' });
	expect(value).toEqual(body);
	expect(transport).toHaveBeenCalledWith(
		'https://de.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&meta=siteinfo&siprop=general%7Cstatistics%7Cnamespaces',
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
	transport.mockResolvedValueOnce(reply(null));
	await expect(api.site.info({ lang: 'de' })).rejects.toThrow(/response/);
});

it('preserves throttling and strips provider details', async () => {
	transport.mockResolvedValueOnce(
		new Response('do not echo', {
			status: 429,
			headers: { 'Retry-After': '120' },
		}),
	);
	await expect(
		api.search.fullText({ query: 'lunar orbit', limit: 2 }),
	).rejects.toMatchObject({ status: 429, retryAfter: 120000 });
	expect(transport).toHaveBeenCalledTimes(1);
});
it('rejects unknown fields before dispatch', async () => {
	const input = {
		...{ query: 'lunar orbit', limit: 2 },
		url: 'https://example.org',
	};
	await expect(api.search.fullText(input)).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});

it('round trips the entire cursor without accepting request overrides', async () => {
	transport.mockResolvedValueOnce(reply({ query: { search: [] } }));
	await api.search.fullText({
		query: 'moon',
		cursor: { continue: '-||', sroffset: 10 },
	});
	const params = new URL(String(transport.mock.calls[0]?.[0])).searchParams;
	expect(params.get('sroffset')).toBe('10');
	expect(params.get('continue')).toBe('-||');
	await expect(
		api.search.fullText({ query: 'moon', cursor: { action: 'edit' } }),
	).rejects.toThrow();
	await expect(
		api.pages.info({ lang: 'en.test', title: 'Moon' }),
	).rejects.toThrow();
	expect(transport).toHaveBeenCalledTimes(1);
});
