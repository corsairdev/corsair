import { createCorsair } from 'corsair/core';
import { europepmc } from './index';

const { articles, annotations, grants } = createCorsair({
	plugins: [europepmc()],
}).europepmc.api;
const paper = { source: 'MED', id: '33301246' } as const;

function reply(body: object) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(JSON.stringify(body)));
}
beforeEach(() => reply({ hitCount: 1, resultList: { result: [] } }));
afterEach(() => jest.restoreAllMocks());

// Counted on 2026-12-25. Each of these found the opposite, everything or nothing, without an error.
it.each([
	['TITLE:malaria not TITLE:zika', 'in capitals'],
	['TITLE:malaria Not TITLE:zika', 'in capitals'],
	['malaria and zika', 'in capitals'],
	['TITLE:(malaria or zika)', 'in capitals'],
	['TITEL:malaria', 'does not exist'],
	['MESH:malaria', 'does not exist'],
	['TITLE:malaria AND PMID:33301246', 'EXT_ID'],
	['https://doi.org/10.1056/nejmoa2034577', 'in quotes'],
	['P_PDATE_D:[2024-01-01 TO 2024-12-31]', 'only sort'],
	['INDEX_DATE:2024', 'does not exist'],
	['FIRST_PDATE:[01-01-2024 TO 31-12-2024]', 'write dates as'],
	['FIRST_PDATE:[2024/01/01 TO 2024/12/31]', 'write dates as'],
	['FIRST_PDATE:[2024-01-01 to 2024-12-31]', 'TO in capitals'],
	['FIRST_PDATE:[2024-12-31 TO 2024-01-01]', 'earlier date first'],
	['FIRST_PDATE:[2024-02-01 TO 2024-02-31]', 'write dates as'],
	['e_pdate: 31-12-2024', 'write dates as'],
	['PUB_YEAR:2024-05', 'PUB_YEAR as 2024'],
	['PUB_YEAR:[2023 to 2024]', 'TO in capitals'],
	['CITED:>100', 'ignores < and >'],
	['CITED:[100 to 200]', 'TO in capitals'],
	['OPEN_ACCESS:yes', 'Y or N'],
	['HAS_PDF:true', 'Y or N'],
	['SRC:NOPE', 'SRC takes'],
	['malaria[Title]', 'square brackets'],
	['TITLE:"malaria', 'quote is not closed'],
	['PUB_YEAR:(2024-05)', 'PUB_YEAR as 2024'],
	['FIRST_PDATE:(2023 OR (31-12-2024))', 'write dates as'],
	['FIRST_PDATE:([2023 to 2024])', 'write dates as'],
	['OPEN_ACCESS:(y OR yes)', 'Y or N'],
	['SRC:(MED OR NOPE)', 'SRC takes'],
	['CITED:(100 OR >200)', 'ignores < and >'],
	['TITLE:(malaria not zika)', 'in capitals'],
])('refuses the search %s before the call', async (query, reason) => {
	for (const run of [articles.search, articles.count]) {
		const error = await run({ query }).catch((e: Error) => e);
		expect(String(error)).toContain(reason);
		expect(String(error)).not.toMatch(/zika|33301246|nejmoa/);
	}
	expect(fetch).not.toHaveBeenCalled();
});

it.each([
	'malaria vaccine',
	'"bread and butter" AND "covid: a review"',
	'TITLE:malaria NOT TITLE:zika',
	'(title:malaria) OR (TITLE:"not zika")',
	'TITLE :malaria -SRC:PPR',
	'AUTH:"Kariko K" AND DOI:"10.1056/nejmoa2034577"',
	'FIRST_PDATE:[2024-01-01 TO 2024-12-31] AND open_access:y',
	'FIRST_PDATE:2024 OR E_PDATE:2024-05 OR P_PDATE:"2024-05-31"',
	'FIRST_PDATE:[2024 TO 2024-06] AND CREATION_DATE:[2024-01-01 TO *]',
	'FIRST_PDATE:(2023 OR 2024) AND SRC:(MED OR PMC)',
	'FIRST_PDATE:([2020 TO 2021] OR "2024-05") AND PUB_YEAR:(2020 OR 2024)',
	'SRC:("MED" OR (PMC)) 2024-05 yes',
	'-SRC:(PPR OR AGR) malaria',
	'PUB_YEAR:[2020 TO 2024] AND CITED:[99 TO 200] AND CITED:100',
	'HAS_VERSION_EVALUATIONS:Y AND SRC:med',
])('sends the search %s as it is', async (query) => {
	await articles.search({ query });
	const url = new URL(String(jest.mocked(fetch).mock.lastCall?.[0]));
	expect(url.searchParams.get('query')).toBe(query);
});

it.each([
	['title:malaria NOT title:zika', 'cannot be searched with NOT'],
	['cancer -ageing', 'minus sign'],
	['title:cancer -ti:ageing', 'minus sign'],
	['title:(cancer -ageing)', 'minus sign'],
	['title:(cancer NOT ageing)', 'cannot be searched with NOT'],
	['cat:Fellowship', 'the fields are'],
	['date:01-05-2024', 'active_date as'],
	['active_date:"01-05-2024"', 'active_date as'],
	['active_date:(2024 OR 01-05-2024)', 'active_date as'],
	['title:malaria or title:zika', 'in capitals'],
	['cancer and ageing', 'in capitals'],
	['funder:"Wellcome Trust"', 'the fields are'],
	['active_date:01-05-2024', 'active_date as'],
	['active_date:[2023 TO 2024]', 'by a range'],
	['title:[2020 TO 2024]', 'by a range'],
	['title:([2020 TO 2024])', 'by a range'],
	['pi:Smith & ga:MRC', '& sign'],
])('refuses the grant search %s before the call', async (query, reason) => {
	await expect(grants.search({ query })).rejects.toThrow(reason);
	expect(fetch).not.toHaveBeenCalled();
});

it.each([
	'title:malaria OR ti:zika',
	'pi:"Smith" AND ga:"Wellcome Trust"',
	'active_date:2024-05-01 kw:cancer',
	'active_date:"2024" title:(malaria OR zika)',
	'date:2024-05 grant_agency:"Wellcome Trust" rorid:029chgv08',
	'grant_id:203141 OR gr:203141',
])('sends the grant search %s', async (query) => {
	reply({ HitCount: '1', RecordList: {} });
	await grants.search({ query });
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toContain(
		`query=${encodeURIComponent(query)}&`,
	);
});

it('says why nothing was found', async () => {
	const note = expect.stringMatching(/^(?:Nothing|No paper)/);
	reply({ hitCount: 0, resultList: { result: [] } });
	expect(await articles.search({ query: 'zzqxw' })).toMatchObject({ note });
	reply({ hitCount: 0 });
	const missing = expect.stringContaining('articles.get');
	for (const run of [
		articles.listReferences,
		articles.listCitations,
		articles.listDataLinks,
		articles.listExternalLinks,
	])
		expect(await run(paper)).toMatchObject({ note: missing });
	expect(
		await articles.listDataLinks({ ...paper, category: 'Clinical trials' }),
	).toMatchObject({ note: expect.stringContaining('capitals') });
	reply({ evaluationList: { evaluation: [] } });
	expect(await articles.listReviews(paper)).toMatchObject({ note: missing });
	reply({ profileList: { source: [{ name: 'MED', count: 0 }] } });
	expect(await articles.count({ query: 'zzqxw' })).toMatchObject({ note });
	reply({ HitCount: '0', RecordList: {} });
	expect(await grants.search({ query: 'ga:Wellcome' })).toMatchObject({
		note: expect.stringContaining('full name'),
	});
	reply({ cursorMark: 0, nextCursorMark: -1, articles: [] });
	expect(await annotations.findByEntity({ entity: 'zzqxw' })).toMatchObject({
		note,
	});
});

it('adds no note when something was found', async () => {
	expect(await articles.search({ query: 'malaria' })).not.toHaveProperty(
		'note',
	);
});

it('names the papers that the annotations leave out', async () => {
	reply([{ source: 'MED', extId: '33301246', annotations: [] }]);
	const missing = [{ source: 'MED', id: '99999999999' }] as const;
	expect(
		await annotations.list({ articles: [paper, ...missing] }),
	).toMatchObject({ articles: [{ extId: '33301246' }], missing });
});

it('knows a paper that was asked for by its PMC ID', async () => {
	// Recorded on 2026-12-25: a PMC ID comes back as the PubMed record.
	reply([
		{
			source: 'MED',
			extId: '17963531',
			pmcid: 'PMC2231364',
			fullTextIdList: ['PMC2231364'],
			annotations: [],
		},
	]);
	const missing = [{ source: 'PMC', id: 'PMC1' }] as const;
	expect(
		await annotations.list({
			articles: [
				{ source: 'PMC', id: 'PMC2231364' },
				{ source: 'PMC', id: '2231364' },
				...missing,
			],
		}),
	).toMatchObject({ articles: [{ extId: '17963531' }], missing });
});

it('gives the retraction notice as a source and an ID', async () => {
	// Recorded on 2026-12-25.
	reply({
		articlesWithStatusUpdate: [
			{
				src: 'MED',
				ext_ID: '9500320',
				statusUpdates: ['RETRACTED'],
				links: [{ rel: 'RETRACTION_NOTICE_ARTICLE', href: 'nullMED/15016483' }],
			},
		],
	});
	const status = await articles.checkStatus({
		articles: [{ source: 'MED', id: '9500320' }],
	});
	const link = status.articlesWithStatusUpdate?.[0]?.links?.[0];
	// Both are declared, so this needs no cast.
	const next: (string | undefined)[] = [link?.source, link?.id];
	expect(next).toEqual(['MED', '15016483']);
	expect(status.articlesWithStatusUpdate?.[0]?.links).toEqual([
		{ rel: 'RETRACTION_NOTICE_ARTICLE', source: 'MED', id: '15016483' },
	]);
});
