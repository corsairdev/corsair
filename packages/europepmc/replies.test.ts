import { createCorsair } from 'corsair/core';
import { europepmc } from './index';

const { articles, annotations } = createCorsair({ plugins: [europepmc()] })
	.europepmc.api;
const paper = { source: 'MED', id: '33301246' } as const;

function reply(body: string, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(body, { status }));
}
afterEach(() => jest.restoreAllMocks());

it('reports a refusal that comes inside a 200', async () => {
	reply('{"errCode":404,"errMsg":"Invalid page size provided."}');
	await expect(articles.search({ query: 'malaria' })).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('page size'),
	});
});

it('says that an ID is unknown instead of returning an empty record', async () => {
	reply('{"version":"6.9","hitCount":0,"result":{}}');
	await expect(
		articles.get({ source: 'MED', id: '99999999999' }),
	).rejects.toMatchObject({ status: 404 });
});

it('never returns the note about a closed book as its text', async () => {
	reply(
		'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><ns4:fullTextXMLBean xmlns:ns4="http://webservice.cdb.ebi.ac.uk/"><fullTextXML><pmId>NBK7237</pmId><message>Article is not either Open Access article or a valid NBK/PM ID</message></fullTextXML></ns4:fullTextXMLBean>',
	);
	await expect(articles.getBook({ book_id: 'NBK7237' })).rejects.toThrow(
		'not open access',
	);
});

it('refuses a page that is not XML instead of saving it as a paper', async () => {
	for (const page of [
		'',
		'Temporarily unavailable',
		'<!-- x --><html lang="en">',
		'<!DOCTYPE html>\n<HTML><body>',
		`<!-- ${'x'.repeat(2000)} --><html>`,
	]) {
		reply(page);
		await expect(articles.getFullText({ pmcid: 'PMC2231364' })).rejects.toThrow(
			'did not send an XML document',
		);
	}
});

it('keeps a paper whose comment quotes a web page', async () => {
	for (const quoted of ['<html>', '<ns4:errorBean>']) {
		reply(
			`<?xml version="1.0"?><!DOCTYPE article [<!ENTITY a "b">]><!-- was ${quoted} --><article>malaria</article>`,
		);
		const paper = await articles.getFullText({ pmcid: 'PMC2231364' });
		expect(JSON.stringify(paper)).toContain('xml');
	}
});

it('sends the cursor of the annotations back as it came', async () => {
	reply('{"cursorMark":0,"nextCursorMark":-1,"articles":[]}');
	await annotations.findByEntity({ entity: 'BRCA1', cursor: 426.719765269 });
	const url = new URL(String(jest.mocked(fetch).mock.lastCall?.[0]));
	expect(url.searchParams.get('cursorMark')).toBe('426.719765269');
	expect(url.searchParams.get('filter')).toBe('1');
});

it('explains a wrong cursor, which looks like an outage', async () => {
	reply('{"errCode":503,"errMsg":"Search service is unavailable."}', 503);
	await expect(
		articles.search({ query: 'malaria', cursor: 'abc' }),
	).rejects.toThrow('Check the cursor');
});

it('writes dates and lists the way the API reads them', async () => {
	const sent = reply('{"hitCount":0}');
	await articles.listDataLinks({
		...paper,
		from_date: '2024-02-29',
		tags: ['other', 'fulltext'],
	});
	const url = new URL(String(sent.mock.calls[0]?.[0]));
	expect(url.searchParams.get('fromDate')).toBe('29-02-2024');
	expect(url.searchParams.get('tags')).toBe('other,fulltext');
	await expect(
		articles.listDataLinks({ ...paper, from_date: '2023-02-29' }),
	).rejects.toThrow('from_date');
	reply('[]');
	await annotations.list({ articles: [paper, { source: 'PPR', id: 'PPR1' }] });
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toContain(
		'articleIds=MED%3A33301246%2CPPR%3APPR1&',
	);
});

it('never repeats a search in an error', async () => {
	reply('no', 500);
	await expect(
		articles.search({ query: 'my secret topic' }),
	).rejects.not.toThrow('secret');
});
