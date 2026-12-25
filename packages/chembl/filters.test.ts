import { createCorsair } from 'corsair/core';
import { chembl } from './index';

const { molecules, drugs, activities } = createCorsair({ plugins: [chembl()] })
	.chembl.api;

const page_meta = { limit: 20, offset: 0, total_count: 0 };
function reply(body: object | string, status = 200) {
	const text = typeof body === 'string' ? body : JSON.stringify(body);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(text, { status }));
}
const url = () => new URL(String(jest.mocked(fetch).mock.lastCall?.[0]));
afterEach(() => jest.restoreAllMocks());

it('joins named filters, other filters and paging', async () => {
	reply({ page_meta, molecules: [] });
	await molecules.list({
		max_phase: 4,
		where: { pref_name__startswith: 'IMA', oral: true },
		order_by: '-first_approval',
		limit: 5,
		offset: 10,
	});
	expect(Object.fromEntries(url().searchParams)).toEqual({
		max_phase: '4',
		pref_name__startswith: 'IMA',
		oral: 'true',
		order_by: '-first_approval',
		limit: '5',
		offset: '10',
	});
});

it.each(['secret1', 'secret1__gt', 'limit'])(
	'refuses the unknown filter %s, which ChEMBL would ignore',
	async (name) => {
		const sent = reply({ page_meta, molecules: [] });
		const error = await molecules
			.list({ where: { [name]: 1 } })
			.catch((e: Error) => e);
		expect(String(error)).toContain('where: the fields are');
		expect(String(error)).not.toContain('secret1');
		expect(sent).not.toHaveBeenCalled();
	},
);

it('offers no filter that ChEMBL ignores or refuses', async () => {
	const sent = reply({ page_meta, drugs: [] });
	for (const name of ['oral', 'black_box', 'atc_code'])
		await expect(drugs.list({ where: { [name]: true } })).rejects.toThrow(
			'the fields are',
		);
	expect(sent).not.toHaveBeenCalled();
});

it('keeps a structure with slashes in one part of the address', async () => {
	reply({ page_meta, molecules: [] });
	await molecules.findSimilar({ structure: 'F/C=C/F', percent: 80 });
	expect(url().pathname).toBe(
		'/chembl/api/data/similarity/F%2FC%3DC%2FF/80.json',
	);
	await expect(
		molecules.findSimilar({ structure: '../status', percent: 30 }),
	).rejects.toThrow('percent');
});

it('returns an empty list when ChEMBL answers 404 for no matches', async () => {
	// Recorded on 2026-12-25.
	const error_message =
		"Couldn't find an instance of 'AtcClassification' which matched 'who_name__icontains=zzzz'.";
	reply({ error_message, traceback: '' }, 404);
	await expect(
		drugs.listAtcClasses({ name: 'zzzz', limit: 5 }),
	).resolves.toMatchObject({
		atc: [],
		page_meta: { limit: 5, offset: 0, total_count: 0 },
	});
	reply('', 404);
	await expect(drugs.listAtcClasses({ name: 'zzzz' })).rejects.toThrow(
		'answered 404',
	);
});

it('explains a refusal without repeating what was asked', async () => {
	const error_message =
		"The path 'SECRET1' is not valid in the filter expression";
	reply({ error_message, traceback: 'File "/chembl/SECRET1.py"' }, 400);
	const error = activities.list({ target_id: 'CHEMBL203' });
	await expect(error).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('A filter is not allowed for its field'),
	});
	await expect(error).rejects.not.toThrow('SECRET1');
});

it('refuses a page that is not a picture', async () => {
	for (const page of [
		'',
		'<html>Down for maintenance</html>',
		'<html><svg></svg></html>',
		'<!DOCTYPE html><html><svg></svg></html>',
		'<!-- <svg> --><html></html>',
		'<svg[broken',
	]) {
		reply(page);
		await expect(
			molecules.getImage({ molecule_id: 'CHEMBL25' }),
		).rejects.toThrow('did not send a picture');
	}
});

it.each([
	`<?xml version='1.0'?><!-- ${'x'.repeat(2000)} --><svg></svg>`,
	'<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "svg11.dtd">\n<svg></svg>',
	'<!DOCTYPE svg [<!-- ]> --><!ENTITY a "]>">]><svg></svg>',
])('keeps a picture whatever stands before it: %.40s', async (page) => {
	reply(page);
	const picture = await molecules.getImage({ molecule_id: 'CHEMBL25' });
	expect(picture).toMatchObject({ contentType: 'image/svg+xml' });
});

it('tells a picture from a page behind 100,000 comments at once', async () => {
	const comments = '<!-- x -->'.repeat(100_000);
	const read = () => molecules.getImage({ molecule_id: 'CHEMBL25' });
	const start = performance.now();
	reply(`${comments}<html></html>`);
	await expect(read()).rejects.toThrow('did not send a picture');
	reply(`${comments}<svg></svg>`);
	expect(await read()).toMatchObject({ contentType: 'image/svg+xml' });
	expect(performance.now() - start).toBeLessThan(2000);
});

it('finds what is filed under any salt of a drug', async () => {
	reply({ page_meta, mechanisms: [] });
	await drugs.listMechanisms({ parent_id: 'CHEMBL941' });
	expect(url().searchParams.get('parent_molecule_chembl_id')).toBe('CHEMBL941');
});
