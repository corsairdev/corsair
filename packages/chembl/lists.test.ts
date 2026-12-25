import { createCorsair } from 'corsair/core';
import { chembl, chemblEndpointInputSchemas } from './index';

const { molecules, drugs, targets, activities, assays, documents, cellLines } =
	createCorsair({ plugins: [chembl()] }).chembl.api;

const page_meta = { limit: 20, offset: 0, total_count: 0 };
function reply(body: object, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () => new Response(JSON.stringify(body), { status }),
		);
}
const sent = (call = -1) =>
	Object.fromEntries(
		new URL(String(jest.mocked(fetch).mock.calls.at(call)?.[0])).searchParams,
	);
afterEach(() => jest.restoreAllMocks());

it('reads similar papers both ways and joins them', async () => {
	const pair = (one: string, two: string) => ({
		document_1_chembl_id: one,
		document_2_chembl_id: two,
	});
	const pages = [
		{
			page_meta: { ...page_meta, limit: 1, total_count: 1, next: null },
			document_similarities: [pair('CHEMBL1144014', 'CHEMBL7')],
		},
		{
			page_meta: { ...page_meta, limit: 1, total_count: 2, next: '/more' },
			document_similarities: [pair('CHEMBL1148466', 'CHEMBL1144014')],
		},
	];
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () => new Response(JSON.stringify(pages.shift())),
		);
	const found = await documents.listSimilar({
		document_id: 'CHEMBL1144014',
		limit: 1,
	});
	expect(sent(0)).toEqual({
		document_1_chembl_id: 'CHEMBL1144014',
		limit: '1',
	});
	expect(sent(1)).toEqual({
		document_2_chembl_id: 'CHEMBL1144014',
		limit: '1',
	});
	expect(found.document_similarities).toHaveLength(2);
	expect(found.page_meta).toMatchObject({ total_count: 3, offset: 0 });
	// It would lead to more of one search only.
	expect(found.page_meta.next).toBeUndefined();
	expect(found).not.toHaveProperty('note');
});

// Counted on 2026-12-25: as people type them, ChEMBL answers 0 to all of these.
it('finds names whatever capitals they are typed in', async () => {
	reply({ page_meta, drug_warnings: [] });
	await drugs.listWarnings({ type: 'withdrawn', class: 'Hepatotoxicity' });
	expect(sent()).toEqual({
		warning_type__iexact: 'withdrawn',
		warning_class__iexact: 'Hepatotoxicity',
	});
	reply({ page_meta, activities: [] });
	await activities.list({ type: 'ic50', target_organism: 'homo sapiens' });
	expect(sent()).toEqual({
		standard_type__iexact: 'ic50',
		target_organism__iexact: 'homo sapiens',
	});
	reply({ page_meta, molecules: [] });
	await molecules.list({ type: 'small molecule' });
	expect(sent()).toEqual({ molecule_type__iexact: 'small molecule' });
	reply({ page_meta, mechanisms: [] });
	await drugs.listMechanisms({ action_type: 'inhibitor' });
	expect(sent()).toEqual({ action_type: 'INHIBITOR' });
	reply({ page_meta, targets: [] });
	await targets.list({ type: 'single protein', accession: 'p00533' });
	expect(sent()).toEqual({
		target_type: 'SINGLE PROTEIN',
		target_components__accession: 'P00533',
	});
	reply({ page_meta, documents: [] });
	await documents.list({
		doi: '10.1016/S0960-894X(02)00364-5',
		journal: 'j med chem',
		type: 'patent',
	});
	expect(sent()).toEqual({
		doi: '10.1016/s0960-894x(02)00364-5',
		journal__iexact: 'j med chem',
		doc_type: 'PATENT',
	});
	reply({ page_meta, cell_lines: [] });
	await cellLines.list({ organism: 'homo sapiens' });
	expect(sent()).toEqual({ cell_source_organism__iexact: 'homo sapiens' });
});

it('refuses a kind of assay that does not exist', async () => {
	reply({ page_meta, assays: [] });
	// A caller without types can send any text.
	const type = JSON.parse('"binding"');
	await expect(assays.list({ type })).rejects.toThrow('type');
	expect(fetch).not.toHaveBeenCalled();
});

it('finds the activities of a molecule with all its salts', async () => {
	reply({ page_meta, activities: [] });
	await activities.list({ parent_id: 'CHEMBL941' });
	expect(sent()).toEqual({ parent_molecule_chembl_id: 'CHEMBL941' });
});

it('says why a list is empty', async () => {
	reply({ page_meta, metabolisms: [] });
	expect(await drugs.listMetabolism({ drug_id: 'CHEMBL941' })).toMatchObject({
		note: expect.stringContaining('molecules.listForms'),
	});
	reply({ page_meta, drug_indications: [] });
	expect(
		await drugs.listIndications({ disease: 'heart attack' }),
	).toMatchObject({ note: expect.stringContaining('myocardial infarction') });
	reply({ page_meta, drug_warnings: [] });
	expect(await drugs.listWarnings({ molecule_id: 'CHEMBL941' })).toMatchObject({
		note: expect.stringContaining('no proof'),
	});
	reply({ page_meta, targets: [] });
	expect(await targets.list({ where: { organism: 'human' } })).toMatchObject({
		note: expect.stringContaining('capitals'),
	});
});

it('explains a structure that is too short or cannot be read', async () => {
	// Recorded on 2026-12-25.
	reply(
		{
			error_message:
				'Structure C#N is too short. Minimal structure length is 5',
		},
		400,
	);
	const short = molecules.findBySubstructure({ structure: 'C#N' });
	await expect(short).rejects.toThrow('at least 5 characters');
	reply({ error_message: 'rdkit.Chem.rdmolops.SanitizeMol(NoneType)' }, 500);
	const broken = molecules.findBySubstructure({ structure: 'C1CC((' });
	await expect(broken).rejects.toThrow('could not be read');
});

it('gives advice that the search by substructure can follow', async () => {
	reply({ page_meta, molecules: [] });
	const { note } = await molecules.findBySubstructure({
		structure: 'C1CCCCC1',
	});
	expect(note).toBe('Nothing matched. Try a smaller structure.');
});

it('names the fields that where takes', () => {
	const text = (id: 'targets.list' | 'targets.listBindingSites') =>
		chemblEndpointInputSchemas[id].shape.where.description;
	expect(text('targets.list')).toMatch(/The fields are .*target_components/);
	expect(text('targets.listBindingSites')).toMatch(
		/The fields are .*site_name/,
	);
});
