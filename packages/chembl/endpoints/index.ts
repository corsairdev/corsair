import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	Activity,
	Assay,
	AssayClass,
	AtcClass,
	BindingSite,
	CellLine,
	CompoundRecord,
	Document,
	DocumentSimilarity,
	Drug,
	DrugWarning,
	IdLookup,
	Indication,
	Mechanism,
	MetabolicStep,
	Molecule,
	MoleculeForm,
	Organism,
	ProteinClass,
	SimilarMolecule,
	Source,
	Status,
	StructuralAlert,
	Target,
	TargetProtein,
	TargetRelation,
	Tissue,
} from './schemas';

const words = z.string().trim().min(1);
const chemblId = z
	.string()
	.trim()
	.toUpperCase()
	.regex(/^CHEMBL\d+$/, 'use an ID such as CHEMBL25');
const moleculeKey = z
	.string()
	.trim()
	.toUpperCase()
	.regex(
		/^(?:CHEMBL\d+|[A-Z]{14}-[A-Z]{10}-[A-Z])$/,
		'use an ID such as CHEMBL25, or an InChIKey',
	);
const structure = z
	.string()
	.trim()
	.regex(
		/^(?=.*[A-Za-z])\S+$/,
		'use SMILES without spaces, an InChIKey or a ChEMBL ID',
	);
/** ChEMBL ignores a filter it doesn't know and returns everything, so unknown names are refused here. */
const where = (fields: string[]) =>
	z
		.record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
		.refine(
			(filters) =>
				Object.keys(filters).every((name) =>
					fields.includes(name.split('__')[0] ?? ''),
				),
			`the fields are ${fields.join(', ')}`,
		)
		.optional();
const pageOf = <K extends string, T extends z.ZodType>(name: K, record: T) =>
	z.looseObject({
		note: z.string().optional(),
		page_meta: z.looseObject({
			limit: z.number(),
			offset: z.number(),
			total_count: z.number(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		}),
		// TypeScript widens a computed key to string. The key is name, whose type is K, so this only keeps it.
		...({ [name]: record.array() } as Record<K, z.ZodArray<T>>),
	});
/** Says why a list may be empty. */
const noted = <T extends { page_meta: { total_count: number } }>(
	reply: T,
	note: string,
) => (reply.page_meta.total_count === 0 ? { ...reply, note } : reply);

const operations = {
	'molecules.search': operation(
		'Search molecules by name, synonym or other text. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read.',
		z.strictObject({
			text: words.describe(
				'Words to look for. The best matches come first, and later ones may match only one word.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('molecules', Molecule),
		(a) => ({
			path: '/molecule/search.json',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		(reply) => noted(reply, 'Nothing matched. Try fewer or other words.'),
	),
	'molecules.list': operation(
		'List molecules that match filters, such as phase, type or weight. For a name, use molecules.search.',
		z.strictObject({
			max_phase: z
				.number()
				.optional()
				.describe(
					'Highest phase reached. 4 is approved, 3 to 1 are clinical phases, 0.5 is early phase 1, and -1 means unknown. Most molecules have none, which means that no clinical phase is recorded.',
				),
			type: words
				.optional()
				.describe(
					'Kind of molecule, such as Small molecule, Antibody or Protein.',
				),
			approved_from: z
				.number()
				.int()
				.optional()
				.describe('First approved in this year or later.'),
			max_weight: z.number().optional().describe('Molecular weight at most.'),
			min_weight: z.number().optional().describe('Molecular weight at least.'),
			inchi_key: words
				.toUpperCase()
				.optional()
				.describe('Standard InChIKey of the molecule.'),
			smiles: words
				.optional()
				.describe(
					'Structure as SMILES. Finds it whatever way the SMILES is written, salts included.',
				),
			atc_code: words
				.toUpperCase()
				.optional()
				.describe('ATC code it has, such as N02BA01.'),
			where: where([
				'atc_classifications',
				'availability_type',
				'biotherapeutic',
				'black_box_warning',
				'chemical_probe',
				'chirality',
				'cross_references',
				'dosed_ingredient',
				'first_approval',
				'first_in_class',
				'helm_notation',
				'inorganic_flag',
				'max_phase',
				'molecule_chembl_id',
				'molecule_hierarchy',
				'molecule_properties',
				'molecule_structures',
				'molecule_synonyms',
				'molecule_type',
				'natural_product',
				'oral',
				'orphan',
				'parenteral',
				'polymer_flag',
				'pref_name',
				'prodrug',
				'structure_type',
				'therapeutic_flag',
				'topical',
				'usan_stem',
				'usan_stem_definition',
				'usan_substem',
				'usan_year',
				'veterinary',
				'withdrawn_flag',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are atc_classifications, availability_type, biotherapeutic, black_box_warning, chemical_probe, chirality, cross_references, dosed_ingredient, first_approval, first_in_class, helm_notation, inorganic_flag, max_phase, molecule_chembl_id, molecule_hierarchy, molecule_properties, molecule_structures, molecule_synonyms, molecule_type, natural_product, oral, orphan, parenteral, polymer_flag, pref_name, prodrug, structure_type, therapeutic_flag, topical, usan_stem, usan_stem_definition, usan_substem, usan_year, veterinary, withdrawn_flag.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('molecules', Molecule),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/molecule.json',
			query: {
				max_phase: a.max_phase,
				molecule_type__iexact: a.type,
				first_approval__gte: a.approved_from,
				molecule_properties__full_mwt__lte: a.max_weight,
				molecule_properties__full_mwt__gte: a.min_weight,
				molecule_structures__standard_inchi_key: a.inchi_key,
				molecule_structures__canonical_smiles__flexmatch: a.smiles,
				atc_classifications__level5: a.atc_code,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'molecules',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'molecules.get': operation(
		'Read one molecule: names, structure, properties, phase, approval year, ATC codes and warnings.',
		z.strictObject({
			molecule_id: moleculeKey.describe(
				'ChEMBL ID of the molecule, such as CHEMBL25. A standard InChIKey works too.',
			),
		}),
		Molecule,
		({ molecule_id }) => ({ path: `/molecule/${segment(molecule_id)}.json` }),
	),
	'molecules.findSimilar': operation(
		'Find molecules with a similar structure.',
		z.strictObject({
			structure: structure.describe(
				'SMILES, InChIKey or ChEMBL ID of the molecule to compare with.',
			),
			percent: z
				.number()
				.int()
				.min(40)
				.max(100)
				.describe(
					'Lowest similarity in percent, from 40 to 100. 100 is the same fingerprint.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('molecules', SimilarMolecule),
		({ structure, percent, ...query }) => ({
			path: `/similarity/${encodeURIComponent(structure)}/${percent}.json`,
			query,
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. Try a lower percentage or a smaller structure.',
			),
	),
	'molecules.findBySubstructure': operation(
		'Find molecules that contain a structure. The search stops at 30000: a total of 30000 means at least that many, and the rest cannot be read. A more specific structure finds fewer.',
		z.strictObject({
			structure: structure.describe(
				'SMILES of at least 5 characters, InChIKey or ChEMBL ID of the part to look for.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('molecules', Molecule),
		({ structure, ...query }) => ({
			path: `/substructure/${encodeURIComponent(structure)}.json`,
			query,
		}),
		(reply) => noted(reply, 'Nothing matched. Try a smaller structure.'),
	),
	'molecules.getImage': operation(
		'Draw the structure of a molecule as an SVG picture.',
		z.strictObject({
			molecule_id: moleculeKey.describe(
				'ChEMBL ID of the molecule, such as CHEMBL25.',
			),
		}),
		FileOutputSchema,
		({ molecule_id }) => ({
			path: `/image/${segment(molecule_id)}.svg`,
			file: `${molecule_id}.svg`,
		}),
	),
	'molecules.listForms': operation(
		'List the salts and other forms of a molecule, with the parent they belong to.',
		z.strictObject({
			parent_id: chemblId
				.optional()
				.describe('ChEMBL ID of the parent molecule, such as CHEMBL25.'),
			molecule_id: chemblId
				.optional()
				.describe('ChEMBL ID of the molecule, such as CHEMBL25.'),
			where: where(['molecule_chembl_id', 'parent_chembl_id']).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are molecule_chembl_id, parent_chembl_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('molecule_forms', MoleculeForm),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/molecule_form.json',
			query: {
				parent_chembl_id: a.parent_id,
				molecule_chembl_id: a.molecule_id,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'molecule_forms',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. parent_id takes the form without a salt. Give a salt as molecule_id.',
			),
	),
	'molecules.listRecords': operation(
		'List the names that papers and other sources used for a molecule.',
		z.strictObject({
			molecule_id: chemblId
				.optional()
				.describe('ChEMBL ID of the molecule, such as CHEMBL25.'),
			document_id: chemblId
				.optional()
				.describe('ChEMBL ID of the paper, such as CHEMBL1134862.'),
			name: words.optional().describe('Part of the name.'),
			where: where([
				'compound_key',
				'compound_name',
				'document_chembl_id',
				'molecule_chembl_id',
				'src_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are compound_key, compound_name, document_chembl_id, molecule_chembl_id, src_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('compound_records', CompoundRecord),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/compound_record.json',
			query: {
				molecule_chembl_id: a.molecule_id,
				document_chembl_id: a.document_id,
				compound_name__icontains: a.name,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'compound_records',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'molecules.listStructuralAlerts': operation(
		'List parts of a structure that are known to cause trouble in drug discovery, such as reactive groups.',
		z.strictObject({
			molecule_id: chemblId
				.optional()
				.describe('ChEMBL ID of the molecule, such as CHEMBL25.'),
			where: where([
				'alert',
				'cpd_str_alert_id',
				'molecule_chembl_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are alert, cpd_str_alert_id, molecule_chembl_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('compound_structural_alerts', StructuralAlert),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/compound_structural_alert.json',
			query: {
				molecule_chembl_id: a.molecule_id,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'compound_structural_alerts',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'drugs.list': operation(
		'List drugs and clinical candidates, with approval year, routes, ATC codes and patents. Give max_phase or approved_from, because without a filter ChEMBL lists every molecule here.',
		z.strictObject({
			approved_from: z
				.number()
				.int()
				.optional()
				.describe('First approved in this year or later.'),
			approved_until: z
				.number()
				.int()
				.optional()
				.describe('First approved in this year or earlier.'),
			usan_stem: words
				.optional()
				.describe('Stem of the name with its hyphen, such as -tinib.'),
			max_phase: z
				.number()
				.optional()
				.describe(
					'Highest phase reached. 4 is approved, 3 to 1 are clinical phases, 0.5 is early phase 1, and -1 means unknown.',
				),
			where: where([
				'availability_type',
				'chirality',
				'first_approval',
				'first_in_class',
				'max_phase',
				'molecule_chembl_id',
				'prodrug',
				'usan_stem',
				'usan_stem_definition',
				'usan_year',
				'withdrawn_flag',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are availability_type, chirality, first_approval, first_in_class, max_phase, molecule_chembl_id, prodrug, usan_stem, usan_stem_definition, usan_year, withdrawn_flag.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('drugs', Drug),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/drug.json',
			query: {
				first_approval__gte: a.approved_from,
				first_approval__lte: a.approved_until,
				usan_stem__iexact: a.usan_stem,
				max_phase: a.max_phase,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'drugs',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'drugs.get': operation(
		'Read one drug.',
		z.strictObject({
			molecule_id: chemblId.describe(
				'ChEMBL ID of the drug, such as CHEMBL25.',
			),
		}),
		Drug,
		({ molecule_id }) => ({ path: `/drug/${segment(molecule_id)}.json` }),
	),
	'drugs.listIndications': operation(
		'List the diseases that drugs treat or were tried for, with the phase reached for each.',
		z.strictObject({
			parent_id: chemblId
				.optional()
				.describe(
					'ChEMBL ID of the drug without its salt, such as CHEMBL941 for imatinib. It covers the drug and all its salts.',
				),
			molecule_id: chemblId
				.optional()
				.describe(
					'Only this exact form. ChEMBL often files a drug under its salt, such as CHEMBL1642 for imatinib mesylate, so parent_id finds more.',
				),
			disease: words
				.optional()
				.describe(
					'Part of the name of the disease in the Experimental Factor Ontology, such as myocardial infarction, not heart attack.',
				),
			efo_id: words
				.optional()
				.describe(
					'EFO ID of the disease as ChEMBL writes it, such as EFO:0000270 or MONDO:0005148.',
				),
			mesh_id: words
				.optional()
				.describe('MeSH ID of the disease, such as D001249.'),
			phase: z
				.number()
				.optional()
				.describe(
					'Highest phase for this disease. 4 is approved, 3 to 1 are clinical phases, 0.5 is early phase 1, and -1 means unknown.',
				),
			where: where([
				'drugind_id',
				'efo_id',
				'efo_term',
				'indication_refs',
				'max_phase_for_ind',
				'mesh_heading',
				'mesh_id',
				'molecule_chembl_id',
				'parent_molecule_chembl_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are drugind_id, efo_id, efo_term, indication_refs, max_phase_for_ind, mesh_heading, mesh_id, molecule_chembl_id, parent_molecule_chembl_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('drug_indications', Indication),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/drug_indication.json',
			query: {
				parent_molecule_chembl_id: a.parent_id,
				molecule_chembl_id: a.molecule_id,
				efo_term__icontains: a.disease,
				efo_id: a.efo_id,
				mesh_id__iexact: a.mesh_id,
				max_phase_for_ind: a.phase,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'drug_indications',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. disease looks in the names of the Experimental Factor Ontology, such as myocardial infarction for heart attack. Try another name, or where {"mesh_heading__icontains": ...}. With molecule_id, try parent_id.',
			),
	),
	'drugs.listMechanisms': operation(
		'List how drugs work: the target and whether they block or activate it.',
		z.strictObject({
			parent_id: chemblId
				.optional()
				.describe(
					'ChEMBL ID of the drug without its salt, such as CHEMBL941 for imatinib. It covers the drug and all its salts.',
				),
			molecule_id: chemblId
				.optional()
				.describe(
					'Only this exact form. ChEMBL often files a drug under its salt, such as CHEMBL1642 for imatinib mesylate, so parent_id finds more.',
				),
			target_id: chemblId
				.optional()
				.describe('ChEMBL ID of the target, such as CHEMBL203.'),
			action_type: words
				.toUpperCase()
				.optional()
				.describe(
					'What the drug does, such as INHIBITOR, AGONIST or ANTAGONIST.',
				),
			where: where([
				'action_type',
				'direct_interaction',
				'disease_efficacy',
				'max_phase',
				'mec_id',
				'mechanism_comment',
				'mechanism_of_action',
				'molecular_mechanism',
				'molecule_chembl_id',
				'parent_molecule_chembl_id',
				'record_id',
				'selectivity_comment',
				'target_chembl_id',
				'variant_sequence',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are action_type, direct_interaction, disease_efficacy, max_phase, mec_id, mechanism_comment, mechanism_of_action, molecular_mechanism, molecule_chembl_id, parent_molecule_chembl_id, record_id, selectivity_comment, target_chembl_id, variant_sequence.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('mechanisms', Mechanism),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/mechanism.json',
			query: {
				parent_molecule_chembl_id: a.parent_id,
				molecule_chembl_id: a.molecule_id,
				target_chembl_id: a.target_id,
				action_type: a.action_type,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'mechanisms',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. Try parent_id, which covers the drug and all its salts.',
			),
	),
	'drugs.listWarnings': operation(
		'List safety warnings and withdrawals of drugs, with country, year and reason.',
		z.strictObject({
			parent_id: chemblId
				.optional()
				.describe(
					'ChEMBL ID of the drug without its salt, such as CHEMBL941 for imatinib. It covers the drug and all its salts.',
				),
			molecule_id: chemblId
				.optional()
				.describe(
					'Only this exact form. ChEMBL often files a drug under its salt, such as CHEMBL1642 for imatinib mesylate, so parent_id finds more.',
				),
			type: words.optional().describe('Withdrawn or Black Box Warning.'),
			class: words.optional().describe('Kind of harm, such as hepatotoxicity.'),
			country: words.optional().describe('Country, such as United States.'),
			where: where([
				'efo_id',
				'efo_id_for_warning_class',
				'efo_term',
				'molecule_chembl_id',
				'parent_molecule_chembl_id',
				'warning_class',
				'warning_country',
				'warning_description',
				'warning_id',
				'warning_refs',
				'warning_type',
				'warning_year',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are efo_id, efo_id_for_warning_class, efo_term, molecule_chembl_id, parent_molecule_chembl_id, warning_class, warning_country, warning_description, warning_id, warning_refs, warning_type, warning_year.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('drug_warnings', DrugWarning),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/drug_warning.json',
			query: {
				parent_molecule_chembl_id: a.parent_id,
				molecule_chembl_id: a.molecule_id,
				warning_type__iexact: a.type,
				warning_class__iexact: a.class,
				warning_country__icontains: a.country,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'drug_warnings',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. That is no proof that a drug has no warning: try parent_id, which covers all its salts, and fewer filters.',
			),
	),
	'drugs.listMetabolism': operation(
		'List how the body changes drugs: each step, its product and the enzyme.',
		z.strictObject({
			drug_id: chemblId
				.optional()
				.describe(
					'ChEMBL ID of the drug in the form that ChEMBL files it, often a salt, such as CHEMBL1642 for imatinib mesylate. Try each form from molecules.listForms.',
				),
			enzyme: words.optional().describe('Part of the name of the enzyme.'),
			where: where([
				'drug_chembl_id',
				'enzyme_name',
				'met_comment',
				'met_conversion',
				'met_id',
				'metabolite_chembl_id',
				'metabolite_name',
				'organism',
				'pathway_id',
				'pathway_key',
				'substrate_chembl_id',
				'substrate_name',
				'target_chembl_id',
				'tax_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are drug_chembl_id, enzyme_name, met_comment, met_conversion, met_id, metabolite_chembl_id, metabolite_name, organism, pathway_id, pathway_key, substrate_chembl_id, substrate_name, target_chembl_id, tax_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('metabolisms', MetabolicStep),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/metabolism.json',
			query: {
				drug_chembl_id: a.drug_id,
				enzyme_name__icontains: a.enzyme,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'metabolisms',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. ChEMBL files this under one form of a drug, often a salt: try each molecule_chembl_id from molecules.listForms.',
			),
	),
	'drugs.listAtcClasses': operation(
		'List classes of the ATC system for drugs, from the organ down to the substance.',
		z.strictObject({
			name: words.optional().describe('Part of the name of the substance.'),
			level1: words
				.toUpperCase()
				.optional()
				.describe('First level, one letter such as N.'),
			level2: words
				.toUpperCase()
				.optional()
				.describe('Second level, such as N02.'),
			level3: words
				.toUpperCase()
				.optional()
				.describe('Third level, such as N02B.'),
			level4: words
				.toUpperCase()
				.optional()
				.describe('Fourth level, such as N02BA.'),
			level5: words
				.toUpperCase()
				.optional()
				.describe('Full code, such as N02BA01.'),
			where: where([
				'level1',
				'level1_description',
				'level2',
				'level2_description',
				'level3',
				'level3_description',
				'level4',
				'level4_description',
				'level5',
				'who_name',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are level1, level1_description, level2, level2_description, level3, level3_description, level4, level4_description, level5, who_name.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('atc', AtcClass),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/atc_class.json',
			query: {
				who_name__icontains: a.name,
				level1: a.level1,
				level2: a.level2,
				level3: a.level3,
				level4: a.level4,
				level5: a.level5,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'atc',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'targets.search': operation(
		'Search drug targets by name, gene or synonym. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read.',
		z.strictObject({
			text: words.describe(
				'Words to look for. The best matches come first, and later ones may match only one word.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('targets', Target),
		(a) => ({
			path: '/target/search.json',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		(reply) => noted(reply, 'Nothing matched. Try fewer or other words.'),
	),
	'targets.list': operation(
		'List targets that match filters. A UniProt accession finds every target with that protein.',
		z.strictObject({
			accession: words
				.toUpperCase()
				.optional()
				.describe(
					'UniProt accession of a protein in the target, such as P00533.',
				),
			name: words.optional().describe('Part of the name.'),
			organism: words
				.optional()
				.describe(
					'Scientific name of the organism, such as Homo sapiens, not human.',
				),
			type: words
				.toUpperCase()
				.optional()
				.describe(
					'Kind of target, such as SINGLE PROTEIN, PROTEIN COMPLEX or CELL-LINE.',
				),
			where: where([
				'organism',
				'pref_name',
				'species_group_flag',
				'target_chembl_id',
				'target_components',
				'target_type',
				'tax_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are organism, pref_name, species_group_flag, target_chembl_id, target_components, target_type, tax_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('targets', Target),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/target.json',
			query: {
				target_components__accession: a.accession,
				pref_name__icontains: a.name,
				organism__iexact: a.organism,
				target_type: a.type,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'targets',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'targets.get': operation(
		'Read one target: name, organism, kind, and the proteins in it with their genes.',
		z.strictObject({
			target_id: chemblId.describe(
				'ChEMBL ID of the target, such as CHEMBL203.',
			),
		}),
		Target,
		({ target_id }) => ({ path: `/target/${segment(target_id)}.json` }),
	),
	'targets.listRelations': operation(
		'List how targets relate, such as a protein that is part of a complex.',
		z.strictObject({
			target_id: chemblId
				.optional()
				.describe('ChEMBL ID of the target, such as CHEMBL203.'),
			relationship: words
				.toUpperCase()
				.optional()
				.describe('SUBSET OF, SUPERSET OF, OVERLAPS WITH or EQUIVALENT TO.'),
			where: where([
				'related_target_chembl_id',
				'relationship',
				'target_chembl_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are related_target_chembl_id, relationship, target_chembl_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('target_relations', TargetRelation),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/target_relation.json',
			query: {
				target_chembl_id: a.target_id,
				relationship: a.relationship,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'target_relations',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'targets.listProteins': operation(
		'List the proteins and other parts that targets are made of, with sequence and cross-references.',
		z.strictObject({
			accession: words
				.toUpperCase()
				.optional()
				.describe('UniProt accession, such as P00533.'),
			organism: words
				.optional()
				.describe(
					'Scientific name of the organism, such as Homo sapiens, not human.',
				),
			description: words.optional().describe('Part of the description.'),
			where: where([
				'accession',
				'component_id',
				'component_type',
				'description',
				'organism',
				'protein_classifications',
				'tax_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are accession, component_id, component_type, description, organism, protein_classifications, tax_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('target_components', TargetProtein),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/target_component.json',
			query: {
				accession: a.accession,
				organism__iexact: a.organism,
				description__icontains: a.description,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'target_components',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'targets.listProteinClasses': operation(
		'List classes of proteins, such as kinases, from broad to narrow.',
		z.strictObject({
			name: words.optional().describe('Part of the name.'),
			level: z.number().int().optional().describe('Depth, 1 for the broadest.'),
			parent_id: z
				.number()
				.int()
				.optional()
				.describe('protein_class_id of the class above.'),
			where: where([
				'class_level',
				'definition',
				'parent_id',
				'pref_name',
				'protein_class_desc',
				'protein_class_id',
				'short_name',
				'sort_order',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are class_level, definition, parent_id, pref_name, protein_class_desc, protein_class_id, short_name, sort_order.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('protein_classifications', ProteinClass),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/protein_classification.json',
			query: {
				pref_name__icontains: a.name,
				class_level: a.level,
				parent_id: a.parent_id,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'protein_classifications',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'targets.listBindingSites': operation(
		'List places on targets where molecules bind.',
		z.strictObject({
			name: words.optional().describe('Part of the name.'),
			where: where(['site_components', 'site_id', 'site_name']).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are site_components, site_id, site_name.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('binding_sites', BindingSite),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/binding_site.json',
			query: { site_name__icontains: a.name, ...more, order_by, limit, offset },
			list: 'binding_sites',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'activities.list': operation(
		'List measured effects of molecules on targets, such as IC50 or Ki, with units and the paper. Name a molecule, target, assay or paper, because there are 24 million. Compare standard_value with standard_units, not value and units, which are as the paper wrote them. standard_relation > means weaker than the value, and data_validity_comment warns of doubtful values. Sorting by -standard_value puts records without a value first.',
		z.strictObject({
			molecule_id: chemblId
				.optional()
				.describe(
					'Only this exact form of a molecule, such as CHEMBL25. parent_id also covers its salts.',
				),
			parent_id: chemblId
				.optional()
				.describe(
					'ChEMBL ID of the molecule without its salt, such as CHEMBL941 for imatinib. It covers the molecule and all its salts.',
				),
			target_id: chemblId
				.optional()
				.describe('ChEMBL ID of the target, such as CHEMBL203.'),
			assay_id: chemblId
				.optional()
				.describe('ChEMBL ID of the assay, such as CHEMBL674637.'),
			document_id: chemblId
				.optional()
				.describe('ChEMBL ID of the paper, such as CHEMBL1134862.'),
			type: words
				.optional()
				.describe('Kind of measurement, such as IC50, Ki, Kd or EC50.'),
			min_pchembl: z
				.number()
				.optional()
				.describe(
					'pChEMBL value at least. 6 is 1 µM, 9 is 1 nM, higher is stronger. Records without a pChEMBL value are left out.',
				),
			assay_type: z
				.enum(['B', 'F', 'A', 'T', 'P', 'U'])
				.optional()
				.describe(
					'B binding, F functional, A ADME, T toxicity, P physicochemical, U unclassified.',
				),
			target_organism: words
				.optional()
				.describe(
					'Scientific name of the organism of the target, such as Homo sapiens, not human.',
				),
			where: where([
				'activity_comment',
				'activity_id',
				'assay_chembl_id',
				'assay_description',
				'assay_type',
				'bao_endpoint',
				'canonical_smiles',
				'data_validity_comment',
				'document_chembl_id',
				'document_journal',
				'document_year',
				'ligand_efficiency',
				'molecule_chembl_id',
				'molecule_pref_name',
				'parent_molecule_chembl_id',
				'pchembl_value',
				'potential_duplicate',
				'qudt_units',
				'record_id',
				'relation',
				'standard_flag',
				'standard_relation',
				'standard_type',
				'standard_units',
				'standard_value',
				'target_chembl_id',
				'target_organism',
				'target_pref_name',
				'target_tax_id',
				'type',
				'units',
				'uo_units',
				'value',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are activity_comment, activity_id, assay_chembl_id, assay_description, assay_type, bao_endpoint, canonical_smiles, data_validity_comment, document_chembl_id, document_journal, document_year, ligand_efficiency, molecule_chembl_id, molecule_pref_name, parent_molecule_chembl_id, pchembl_value, potential_duplicate, qudt_units, record_id, relation, standard_flag, standard_relation, standard_type, standard_units, standard_value, target_chembl_id, target_organism, target_pref_name, target_tax_id, type, units, uo_units, value.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('activities', Activity),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/activity.json',
			query: {
				molecule_chembl_id: a.molecule_id,
				parent_molecule_chembl_id: a.parent_id,
				target_chembl_id: a.target_id,
				assay_chembl_id: a.assay_id,
				document_chembl_id: a.document_id,
				standard_type__iexact: a.type,
				pchembl_value__gte: a.min_pchembl,
				assay_type: a.assay_type,
				target_organism__iexact: a.target_organism,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'activities',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. molecule_id is one exact form, so try parent_id. min_pchembl leaves out every record without a pChEMBL value.',
			),
	),
	'activities.get': operation(
		'Read one measurement.',
		z.strictObject({
			activity_id: z
				.number()
				.int()
				.positive()
				.describe('activity_id from activities.list.'),
		}),
		Activity,
		({ activity_id }) => ({ path: `/activity/${segment(activity_id)}.json` }),
	),
	'assays.search': operation(
		'Search assays by their description. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read.',
		z.strictObject({
			text: words.describe(
				'Words to look for. The best matches come first, and later ones may match only one word.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('assays', Assay),
		(a) => ({
			path: '/assay/search.json',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		(reply) => noted(reply, 'Nothing matched. Try fewer or other words.'),
	),
	'assays.list': operation(
		'List assays, the experiments behind the measurements.',
		z.strictObject({
			target_id: chemblId
				.optional()
				.describe('ChEMBL ID of the target, such as CHEMBL203.'),
			document_id: chemblId
				.optional()
				.describe('ChEMBL ID of the paper, such as CHEMBL1134862.'),
			type: z
				.enum(['B', 'F', 'A', 'T', 'P', 'U'])
				.optional()
				.describe(
					'B binding, F functional, A ADME, T toxicity, P physicochemical, U unclassified.',
				),
			organism: words
				.optional()
				.describe(
					'Scientific name of the organism of the assay, such as Homo sapiens, not human.',
				),
			description: words.optional().describe('Part of the description.'),
			min_confidence: z
				.number()
				.int()
				.optional()
				.describe(
					'How sure the target is, at least. 9 means one known protein.',
				),
			where: where([
				'aidx',
				'assay_cell_type',
				'assay_chembl_id',
				'assay_organism',
				'assay_parameters',
				'assay_subcellular_fraction',
				'assay_tax_id',
				'assay_test_type',
				'assay_tissue',
				'assay_type',
				'bao_format',
				'cell_chembl_id',
				'confidence_score',
				'description',
				'document_chembl_id',
				'relationship_type',
				'src_id',
				'target_chembl_id',
				'variant_sequence',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are aidx, assay_cell_type, assay_chembl_id, assay_organism, assay_parameters, assay_subcellular_fraction, assay_tax_id, assay_test_type, assay_tissue, assay_type, bao_format, cell_chembl_id, confidence_score, description, document_chembl_id, relationship_type, src_id, target_chembl_id, variant_sequence.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('assays', Assay),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/assay.json',
			query: {
				target_chembl_id: a.target_id,
				document_chembl_id: a.document_id,
				assay_type: a.type,
				assay_organism__iexact: a.organism,
				description__icontains: a.description,
				confidence_score__gte: a.min_confidence,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'assays',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'assays.get': operation(
		'Read one assay: description, target, organism, cell line and confidence.',
		z.strictObject({
			assay_id: chemblId.describe(
				'ChEMBL ID of the assay, such as CHEMBL674637.',
			),
		}),
		Assay,
		({ assay_id }) => ({ path: `/assay/${segment(assay_id)}.json` }),
	),
	'assays.listClasses': operation(
		'List the classes of assays on whole animals, by disease and model.',
		z.strictObject({
			level1: words.optional().describe('Broadest class.'),
			level2: words.optional().describe('Class below it.'),
			where: where(['l1', 'l2', 'l3', 'source']).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are l1, l2, l3, source.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('assay_classifications', AssayClass),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/assay_class.json',
			query: {
				l1__iexact: a.level1,
				l2__iexact: a.level2,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'assay_classifications',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'documents.search': operation(
		'Search papers, patents and data sets by title or abstract. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read.',
		z.strictObject({
			text: words.describe(
				'Words to look for. The best matches come first, and later ones may match only one word.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('documents', Document),
		(a) => ({
			path: '/document/search.json',
			query: { q: a.text, limit: a.limit, offset: a.offset },
		}),
		(reply) => noted(reply, 'Nothing matched. Try fewer or other words.'),
	),
	'documents.list': operation(
		'List papers, patents and data sets that match filters.',
		z.strictObject({
			doi: words
				.toLowerCase()
				.optional()
				.describe('DOI, such as 10.1016/s0960-894x(02)00364-5.'),
			pubmed_id: z.number().int().optional().describe('PubMed ID.'),
			journal: words
				.optional()
				.describe('Short name of the journal, such as J Med Chem.'),
			year: z.number().int().optional().describe('Year of publication.'),
			type: words
				.toUpperCase()
				.optional()
				.describe('PUBLICATION, PATENT, DATASET or BOOK.'),
			title: words.optional().describe('Part of the title.'),
			where: where([
				'abstract',
				'authors',
				'chembl_release',
				'doc_type',
				'document_chembl_id',
				'doi',
				'first_page',
				'issue',
				'journal',
				'journal_full_title',
				'last_page',
				'patent_id',
				'pubmed_id',
				'title',
				'volume',
				'year',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are abstract, authors, chembl_release, doc_type, document_chembl_id, doi, first_page, issue, journal, journal_full_title, last_page, patent_id, pubmed_id, title, volume, year.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('documents', Document),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/document.json',
			query: {
				doi: a.doi,
				pubmed_id: a.pubmed_id,
				journal__iexact: a.journal,
				year: a.year,
				doc_type: a.type,
				title__icontains: a.title,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'documents',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'documents.get': operation(
		'Read one paper, patent or data set.',
		z.strictObject({
			document_id: chemblId.describe(
				'ChEMBL ID of the paper, such as CHEMBL1134862.',
			),
		}),
		Document,
		({ document_id }) => ({ path: `/document/${segment(document_id)}.json` }),
	),
	'documents.listSimilar': operation(
		'List papers that tested similar molecules or the same targets as one. ChEMBL stores each pair once, so the other paper is in document_1_chembl_id or in document_2_chembl_id. tid_tani compares the targets and mol_tani the molecules, 1 is the same.',
		z.strictObject({
			document_id: chemblId
				.optional()
				.describe(
					'ChEMBL ID of the paper, such as CHEMBL1144014. Both places of a pair are searched, and limit and offset count for each of the two, so a page can hold twice the limit. Read the next page with a higher offset, until no more pairs come back.',
				),
			where: where(['mol_tani', 'tid_tani']).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are mol_tani, tid_tani.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('document_similarities', DocumentSimilarity),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/document_similarity.json',
			query: {
				document_1_chembl_id: a.document_id,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'document_similarities',
			either: ['document_1_chembl_id', 'document_2_chembl_id'],
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'cellLines.list': operation(
		'List cell lines used in assays.',
		z.strictObject({
			name: words.optional().describe('Part of the name, such as HeLa.'),
			organism: words
				.optional()
				.describe(
					'Scientific name of the organism it comes from, such as Homo sapiens.',
				),
			tissue: words.optional().describe('Tissue it comes from.'),
			where: where([
				'cell_chembl_id',
				'cell_description',
				'cell_id',
				'cell_name',
				'cell_source_organism',
				'cell_source_tax_id',
				'cell_source_tissue',
				'cellosaurus_id',
				'clo_id',
				'efo_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are cell_chembl_id, cell_description, cell_id, cell_name, cell_source_organism, cell_source_tax_id, cell_source_tissue, cellosaurus_id, clo_id, efo_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('cell_lines', CellLine),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/cell_line.json',
			query: {
				cell_name__icontains: a.name,
				cell_source_organism__iexact: a.organism,
				cell_source_tissue__icontains: a.tissue,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'cell_lines',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'cellLines.get': operation(
		'Read one cell line.',
		z.strictObject({
			cell_id: chemblId.describe(
				'ChEMBL ID of the cell line, such as CHEMBL3308376.',
			),
		}),
		CellLine,
		({ cell_id }) => ({ path: `/cell_line/${segment(cell_id)}.json` }),
	),
	'tissues.list': operation(
		'List tissues used in assays.',
		z.strictObject({
			name: words.optional().describe('Part of the name, such as liver.'),
			where: where([
				'bto_id',
				'caloha_id',
				'efo_id',
				'pref_name',
				'tissue_chembl_id',
				'uberon_id',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are bto_id, caloha_id, efo_id, pref_name, tissue_chembl_id, uberon_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('tissues', Tissue),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/tissue.json',
			query: { pref_name__icontains: a.name, ...more, order_by, limit, offset },
			list: 'tissues',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'organisms.list': operation(
		'List the organisms of targets, with their class.',
		z.strictObject({
			tax_id: z
				.number()
				.int()
				.optional()
				.describe('NCBI taxon ID, such as 9606.'),
			level1: words.optional().describe('Broadest class, such as Bacteria.'),
			where: where(['l1', 'l2', 'l3', 'oc_id', 'tax_id']).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are l1, l2, l3, oc_id, tax_id.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('organisms', Organism),
		({ where: more, order_by, limit, offset, ...a }) => ({
			path: '/organism.json',
			query: {
				tax_id: a.tax_id,
				l1__iexact: a.level1,
				...more,
				order_by,
				limit,
				offset,
			},
			list: 'organisms',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'reference.listSources': operation(
		'List where the data comes from, such as journals, patents and deposited data sets.',
		z.strictObject({
			where: where([
				'src_comment',
				'src_description',
				'src_id',
				'src_short_name',
				'src_url',
			]).describe(
				'More filters, as field and value. Add an operator with two underscores: __in with a comma-separated list, __gt, __gte, __lt, __lte, __range, __contains, __icontains, __startswith, __iexact or __isnull. Text counts as ChEMBL writes it, capitals included: Homo sapiens, not human. __iexact ignores capitals. action_type and target_type take only the exact capitals. Fields inside a related record join the same way. The fields are src_comment, src_description, src_id, src_short_name, src_url.',
			),
			order_by: z
				.string()
				.trim()
				.regex(
					/^-?\w+$/,
					'use a field name, with - in front for the highest first',
				)
				.optional()
				.describe('Field to sort by, with - in front for the highest first.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Results a page, up to 1000. The default is 20.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Results to skip, for the next page.'),
		}),
		pageOf('sources', Source),
		({ where: more, ...page }) => ({
			path: '/source.json',
			query: { ...more, ...page },
			list: 'sources',
		}),
		(reply) =>
			noted(
				reply,
				'Nothing matched. In where, text has to be written as ChEMBL writes it, capitals included, so try __iexact or __icontains there.',
			),
	),
	'reference.lookupId': operation(
		'Find out what a ChEMBL ID stands for: a molecule, target, assay, paper, cell line or tissue. The status ACTIVE means that it can be read. INACTIVE and OBS mean that ChEMBL no longer shows the record, so the operation for it answers 404.',
		z.strictObject({ id: chemblId.describe('Any ChEMBL ID.') }),
		IdLookup,
		({ id }) => ({ path: `/chembl_id_lookup/${segment(id)}.json` }),
	),
	'reference.getStatus': operation(
		'Read the version, release date and size of the database.',
		z.strictObject({}),
		Status,
		() => ({ path: '/status.json' }),
	),
};

export const chemblEndpoints = {
	molecules: {
		search: operations['molecules.search'].endpoint,
		list: operations['molecules.list'].endpoint,
		get: operations['molecules.get'].endpoint,
		findSimilar: operations['molecules.findSimilar'].endpoint,
		findBySubstructure: operations['molecules.findBySubstructure'].endpoint,
		getImage: operations['molecules.getImage'].endpoint,
		listForms: operations['molecules.listForms'].endpoint,
		listRecords: operations['molecules.listRecords'].endpoint,
		listStructuralAlerts: operations['molecules.listStructuralAlerts'].endpoint,
	},
	drugs: {
		list: operations['drugs.list'].endpoint,
		get: operations['drugs.get'].endpoint,
		listIndications: operations['drugs.listIndications'].endpoint,
		listMechanisms: operations['drugs.listMechanisms'].endpoint,
		listWarnings: operations['drugs.listWarnings'].endpoint,
		listMetabolism: operations['drugs.listMetabolism'].endpoint,
		listAtcClasses: operations['drugs.listAtcClasses'].endpoint,
	},
	targets: {
		search: operations['targets.search'].endpoint,
		list: operations['targets.list'].endpoint,
		get: operations['targets.get'].endpoint,
		listRelations: operations['targets.listRelations'].endpoint,
		listProteins: operations['targets.listProteins'].endpoint,
		listProteinClasses: operations['targets.listProteinClasses'].endpoint,
		listBindingSites: operations['targets.listBindingSites'].endpoint,
	},
	activities: {
		list: operations['activities.list'].endpoint,
		get: operations['activities.get'].endpoint,
	},
	assays: {
		search: operations['assays.search'].endpoint,
		list: operations['assays.list'].endpoint,
		get: operations['assays.get'].endpoint,
		listClasses: operations['assays.listClasses'].endpoint,
	},
	documents: {
		search: operations['documents.search'].endpoint,
		list: operations['documents.list'].endpoint,
		get: operations['documents.get'].endpoint,
		listSimilar: operations['documents.listSimilar'].endpoint,
	},
	cellLines: {
		list: operations['cellLines.list'].endpoint,
		get: operations['cellLines.get'].endpoint,
	},
	tissues: {
		list: operations['tissues.list'].endpoint,
	},
	organisms: {
		list: operations['organisms.list'].endpoint,
	},
	reference: {
		listSources: operations['reference.listSources'].endpoint,
		lookupId: operations['reference.lookupId'].endpoint,
		getStatus: operations['reference.getStatus'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type ChemblEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type ChemblEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const chemblEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// As above: each entry keeps its own ID.
export const chemblEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
// As above: each entry keeps its own ID.
export const chemblEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
// As above: each entry keeps its own ID.
export const chemblEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
