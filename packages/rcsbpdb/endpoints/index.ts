import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	BranchedInstance,
	CombinedEntry,
	CoreAssembly,
	CoreChemComp,
	CoreDrugbank,
	CoreEntry,
	CoreInterface,
	CoreNonpolymerEntity,
	CoreNonpolymerEntityInstance,
	CorePolymerEntity,
	CorePolymerEntityInstance,
	CorePubmed,
	CoreUniprot,
	GraphResult,
	GroupEntry,
	GroupPolymerEntity,
	GroupProvenance,
	IdList,
	JsonSchema,
	RemovedEntry,
	SearchResult,
	Suggestions,
	UnreleasedEntry,
} from './schemas';

const words = z.string().trim().min(1);
const part = z
	.string()
	.trim()
	.regex(/^[A-Za-z0-9_-]{1,64}$/, 'use letters, digits, _ or -');
const entryId = z
	.string()
	.trim()
	.toUpperCase()
	.regex(
		/^(?:[0-9][A-Z0-9]{3}|(?:PDB|AF|MA|IHM)_[A-Z0-9_-]{4,60})$/,
		'use a PDB ID such as 4HHB',
	);
const ligandId = z
	.string()
	.trim()
	.toUpperCase()
	.regex(/^[A-Z0-9_]{1,20}$/, 'use a ligand code such as HEM');
const sequence = z
	.string()
	.transform((text) => text.replace(/\s+/g, '').toUpperCase())
	.pipe(
		z
			.string()
			.regex(
				/^[A-Z]{10,}$/,
				'use at least 10 one-letter codes, without a FASTA header',
			),
	);
const single = z.union([z.string(), z.number(), z.boolean()]);
const range = z.strictObject({
	from: z.union([z.string(), z.number()]).optional(),
	include_lower: z.boolean().optional(),
	to: z.union([z.string(), z.number()]).optional(),
	include_upper: z.boolean().optional(),
});
const filter = z.strictObject({
	attribute: z
		.string()
		.regex(/^[\w.]+$/, 'use an attribute name such as exptl.method'),
	operator: z.enum([
		'equals',
		'greater',
		'greater_or_equal',
		'less',
		'less_or_equal',
		'range',
		'contains_words',
		'contains_phrase',
		'exact_match',
		'in',
		'exists',
	]),
	value: z
		.union([single, range, z.union([z.string(), z.number()]).array().min(1)])
		.optional(),
	negation: z.boolean().optional(),
});

const queryPath = 'https://search.rcsb.org/rcsbsearch/v2/query';
/** RCSB answers 204 without a body when nothing matches. */
const none = {
	total_count: 0,
	result_set: [],
	note: 'RCSB found nothing. That can be a slip in the request, so check it before you say that there is none: every filter and every word has to match, OR is read as a word (use |), and a value has to be written as RCSB has it. Replaced and unreleased entries are never found, holdings.getStatus tells about those. Computed models are only searched with include_computed_models.',
};
const lists = {
	current_entries: 'current/entry_ids',
	unreleased_entries: 'unreleased/entry_ids',
	removed_entries: 'removed/entry_ids',
	ligands: 'current/ccd_ids',
	bird_molecules: 'current/prd_ids',
};
type Page = { start?: number; rows?: number };
type SearchOptions = Page & {
	include_computed_models?: boolean;
	sort_by?: string;
	sort_direction?: string;
};

const paginate = ({ start = 0, rows = 10 }: Page) => ({ start, rows });
const terminal = (service: string, parameters: object) => ({
	type: 'terminal',
	service,
	parameters,
});
function textQuery({
	text,
	filters = [],
}: {
	text?: string;
	filters?: object[];
}) {
	const nodes = [
		...(text ? [terminal('full_text', { value: text })] : []),
		...filters.map((parameters) => terminal('text', parameters)),
	];
	return nodes.length
		? { type: 'group', logical_operator: 'and', nodes }
		: undefined;
}
function search(
	query: object | undefined,
	return_type: string,
	a: SearchOptions,
) {
	return {
		path: queryPath,
		body: {
			query,
			return_type,
			request_options: {
				paginate: paginate(a),
				...(a.include_computed_models && {
					results_content_type: ['experimental', 'computational'],
				}),
				...(a.sort_by && {
					sort: [{ sort_by: a.sort_by, direction: a.sort_direction ?? 'desc' }],
				}),
			},
		},
		empty: none,
	};
}
function structureFile(id: string, format: 'cif' | 'pdb', assembly?: number) {
	// Assemblies are named 4HHB-assembly1.cif and 4HHB.pdb1.
	const file =
		assembly === undefined
			? `${id}.${format}`
			: format === 'cif'
				? `${id}-assembly${assembly}.cif`
				: `${id}.pdb${assembly}`;
	return { path: `https://files.rcsb.org/download/${file}`, file };
}

const operations = {
	'structures.search': operation(
		'Search structures by words, by attributes, or both. Every filter has to match. Returns IDs with a score, not the records.',
		z.strictObject({
			text: words
				.optional()
				.describe(
					'Words to look for anywhere, such as hemoglobin or a title, author or gene. All words count. Double quotes make a phrase, | means or, and a leading minus leaves a word out. OR is read as a word.',
				),
			filters: filter
				.array()
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Rules on single attributes, such as rcsb_entry_info.resolution_combined less 2. search.attributes lists the names.',
				),
			sort_by: z
				.string()
				.regex(/^[\w.]+$/, 'use an attribute name')
				.optional()
				.describe(
					'Attribute to sort by, such as rcsb_accession_info.initial_release_date. The best match comes first without it.',
				),
			sort_direction: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Order for sort_by. The default is desc.'),
			return_type: z
				.enum([
					'entry',
					'assembly',
					'polymer_entity',
					'non_polymer_entity',
					'polymer_instance',
				])
				.default('entry')
				.describe('What each hit is. The default is entry.'),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
			include_computed_models: z
				.boolean()
				.optional()
				.describe(
					'Also search computed models such as AlphaFold, not only experimental structures.',
				),
		}),
		SearchResult,
		(a) => search(textQuery(a), a.return_type, a),
	),
	'structures.searchBySequence': operation(
		'Find proteins, DNA or RNA in the archive with a similar sequence (MMseqs2).',
		z.strictObject({
			sequence: sequence.describe(
				'At least 10 one-letter codes, without a FASTA header.',
			),
			sequence_type: z
				.enum(['protein', 'dna', 'rna'])
				.default('protein')
				.describe('The default is protein.'),
			identity: z
				.number()
				.min(0)
				.max(1)
				.default(0)
				.describe(
					'Lowest share of identical letters, from 0 to 1, such as 0.9 for 90 percent.',
				),
			evalue: z
				.number()
				.positive()
				.default(0.1)
				.describe('Highest E-value. The default is 0.1.'),
			return_type: z
				.enum([
					'entry',
					'assembly',
					'polymer_entity',
					'non_polymer_entity',
					'polymer_instance',
				])
				.default('polymer_entity')
				.describe('What each hit is. The default is polymer_entity.'),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
			include_computed_models: z
				.boolean()
				.optional()
				.describe(
					'Also search computed models such as AlphaFold, not only experimental structures.',
				),
		}),
		SearchResult,
		(a) =>
			search(
				terminal('sequence', {
					value: a.sequence,
					sequence_type: a.sequence_type,
					identity_cutoff: a.identity,
					evalue_cutoff: a.evalue,
				}),
				a.return_type,
				a,
			),
	),
	'structures.searchByMotif': operation(
		'Find sequences that hold a short pattern, such as a zinc finger.',
		z.strictObject({
			pattern: words.describe(
				'The pattern, such as CXCXXL (simple), C-x(2,4)-C (prosite) or C.{2,4}C (regex).',
			),
			pattern_type: z
				.enum(['simple', 'prosite', 'regex'])
				.describe('How the pattern is written.'),
			sequence_type: z
				.enum(['protein', 'dna', 'rna'])
				.default('protein')
				.describe('The default is protein.'),
			return_type: z
				.enum([
					'entry',
					'assembly',
					'polymer_entity',
					'non_polymer_entity',
					'polymer_instance',
				])
				.default('polymer_entity')
				.describe('What each hit is. The default is polymer_entity.'),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
			include_computed_models: z
				.boolean()
				.optional()
				.describe(
					'Also search computed models such as AlphaFold, not only experimental structures.',
				),
		}),
		SearchResult,
		(a) =>
			search(
				terminal('seqmotif', {
					value: a.pattern,
					pattern_type: a.pattern_type,
					sequence_type: a.sequence_type,
				}),
				a.return_type,
				a,
			),
	),
	'structures.searchByShape': operation(
		'Find structures with a similar 3D shape to an assembly or a chain that is in the archive.',
		z
			.strictObject({
				entry_id: entryId.describe('PDB ID of the structure to compare with.'),
				assembly_id: part
					.optional()
					.describe('Number of its assembly, such as 1.'),
				asym_id: part.optional().describe('Or one of its chains, such as A.'),
				return_type: z
					.enum([
						'entry',
						'assembly',
						'polymer_entity',
						'non_polymer_entity',
						'polymer_instance',
					])
					.default('assembly')
					.describe('What each hit is. The default is assembly.'),
				start: z
					.number()
					.int()
					.nonnegative()
					.optional()
					.describe('How many hits to skip.'),
				rows: z
					.number()
					.int()
					.min(1)
					.max(10000)
					.optional()
					.describe('How many hits to return, up to 10000. The default is 10.'),
				include_computed_models: z
					.boolean()
					.optional()
					.describe(
						'Also search computed models such as AlphaFold, not only experimental structures.',
					),
			})
			.refine(
				(a) => (a.assembly_id === undefined) !== (a.asym_id === undefined),
				{ message: 'give assembly_id or asym_id', path: ['assembly_id'] },
			),
		SearchResult,
		(a) =>
			search(
				terminal('structure', {
					value: {
						entry_id: a.entry_id,
						assembly_id: a.assembly_id,
						asym_id: a.asym_id,
					},
				}),
				a.return_type,
				a,
			),
	),
	'structures.searchByResidues': operation(
		'Find structures that hold the same small arrangement of residues, such as an active site.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID of the structure that has the arrangement.',
			),
			residues: z
				.strictObject({
					label_asym_id: z.string(),
					label_seq_id: z.number().int(),
					struct_oper_id: z.string().optional(),
				})
				.array()
				.min(2)
				.max(10)
				.describe(
					'2 to 10 residues, each with chain letter and position in the PDB numbering.',
				),
			rmsd: z
				.number()
				.positive()
				.default(2)
				.describe('Largest difference in ångström. The default is 2.'),
			return_type: z
				.enum([
					'entry',
					'assembly',
					'polymer_entity',
					'non_polymer_entity',
					'polymer_instance',
				])
				.default('assembly')
				.describe('What each hit is. The default is assembly.'),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
			include_computed_models: z
				.boolean()
				.optional()
				.describe(
					'Also search computed models such as AlphaFold, not only experimental structures.',
				),
		}),
		SearchResult,
		(a) =>
			search(
				terminal('strucmotif', {
					value: { entry_id: a.entry_id, residue_ids: a.residues },
					rmsd_cutoff: a.rmsd,
				}),
				a.return_type,
				a,
			),
	),
	'ligands.searchByStructure': operation(
		'Find small molecules by a SMILES or InChI text. Returns ligand codes such as AIN for ligands.get.',
		z.strictObject({
			descriptor: words.describe('The SMILES or InChI text.'),
			descriptor_type: z
				.enum(['SMILES', 'InChI'])
				.default('SMILES')
				.describe('The default is SMILES.'),
			match: z
				.enum([
					'graph-exact',
					'graph-strict',
					'graph-relaxed',
					'graph-relaxed-stereo',
					'fingerprint-similarity',
					'sub-struct-graph-exact',
					'sub-struct-graph-strict',
					'sub-struct-graph-relaxed',
					'sub-struct-graph-relaxed-stereo',
				])
				.default('graph-exact')
				.describe(
					'How close it has to be. graph-exact, the default, is the narrowest, and can still include the mirror image, so compare the SMILES. graph-relaxed also returns close relatives: for alanine it adds three other compounds. fingerprint-similarity finds similar molecules, and sub-struct those that hold it.',
				),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
		}),
		SearchResult,
		(a) =>
			search(
				terminal('chemical', {
					value: a.descriptor,
					type: 'descriptor',
					descriptor_type: a.descriptor_type,
					match_type: a.match,
				}),
				'mol_definition',
				a,
			),
	),
	'ligands.searchByFormula': operation(
		'Find small molecules by formula. Returns ligand codes for ligands.get.',
		z.strictObject({
			formula: z
				.string()
				.regex(/^[A-Za-z0-9 ]+$/, 'use a formula such as C9H8O4')
				.describe('Molecular formula, such as C9H8O4.'),
			match_subset: z
				.boolean()
				.default(false)
				.describe('Also find molecules that hold more atoms than the formula.'),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
		}),
		SearchResult,
		(a) =>
			search(
				terminal('chemical', {
					value: a.formula,
					type: 'formula',
					match_subset: a.match_subset,
				}),
				'mol_definition',
				a,
			),
	),
	'search.query': operation(
		'Run any query of the RCSB search API, for what the other searches lack: nested groups, facets, grouping and counts.',
		z.strictObject({
			query: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'A terminal or group node, as the search API writes it. Without it every record matches.',
				),
			return_type: z
				.enum([
					'entry',
					'assembly',
					'polymer_entity',
					'non_polymer_entity',
					'polymer_instance',
					'mol_definition',
				])
				.describe('What each hit is.'),
			request_options: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Paging, sorting, facets, group_by or return_counts, as the search API writes them.',
				),
		}),
		SearchResult,
		(body) => ({ path: queryPath, body, empty: none }),
	),
	'search.unreleased': operation(
		'Search structures that are deposited but not public yet, by the words of their title.',
		z.strictObject({
			title: words.describe('Words of the title.'),
			start: z
				.number()
				.int()
				.nonnegative()
				.optional()
				.describe('How many hits to skip.'),
			rows: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('How many hits to return, up to 10000. The default is 10.'),
		}),
		SearchResult,
		(a) => ({
			path: `${queryPath}/unreleased`,
			query: {
				json: JSON.stringify({
					query: terminal('text', {
						attribute: 'rcsb_repository_holdings_unreleased.title',
						operator: 'contains_words',
						value: a.title,
					}),
					return_type: 'unreleased_entry',
					request_options: { paginate: paginate(a) },
				}),
			},
			empty: {
				...none,
				note: 'No unreleased structure has all these words in its public title. Try fewer words. Released structures are in structures.search.',
			},
		}),
	),
	'search.suggest': operation(
		'Complete the start of a word with terms that are in the archive, grouped by attribute. Matches are marked with <em>.',
		z.strictObject({
			text: words.describe('The first letters.'),
			size: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('How many terms for each attribute.'),
		}),
		Suggestions,
		({ text, size }) => ({
			path: 'https://search.rcsb.org/rcsbsearch/v2/suggest',
			query: {
				json: JSON.stringify({ type: 'basic', suggest: { text, size } }),
			},
			empty: {
				suggestions: {},
				note: 'No term in the archive starts like this. Check the spelling, or use fewer letters.',
			},
		}),
	),
	'search.attributes': operation(
		'List every attribute that can be searched, as a JSON schema with descriptions and the operators each one takes. The reply is large, so filter it in the script.',
		z.strictObject({
			kind: z
				.enum(['structure', 'chemical', 'unreleased'])
				.default('structure')
				.describe(
					'Attributes of structures, of small molecules, or of unreleased entries.',
				),
		}),
		JsonSchema,
		({ kind }) => ({
			path: `https://search.rcsb.org/rcsbsearch/v2/metadata/${kind === 'structure' ? '' : `${kind}/`}schema`,
		}),
	),
	'entries.get': operation(
		'Read one structure: title, method, resolution, dates, citation, authors and the numbers of its proteins, ligands and assemblies. proteins.get has the chains. Resolution and cell lengths are in ångström, molecular_weight is in kilodaltons. An entry that was replaced or is not released yet is not found here: holdings.getStatus tells.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
		}),
		CoreEntry,
		({ entry_id }) => ({ path: `/core/entry/${segment(entry_id)}` }),
	),
	'entries.getCitation': operation(
		'Read the PubMed record of the main paper of a structure, with its abstract.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
		}),
		CorePubmed,
		({ entry_id }) => ({ path: `/core/pubmed/${segment(entry_id)}` }),
	),
	'proteins.get': operation(
		'Read one protein, DNA or RNA molecule of a structure: sequence, name, organism, mutations and similar sequences. formula_weight is in kilodaltons.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			entity_id: part.describe(
				'Number of the entity in the entry, such as 1. entries.get lists them.',
			),
		}),
		CorePolymerEntity,
		({ entry_id, entity_id }) => ({
			path: `/core/polymer_entity/${segment(entry_id)}/${segment(entity_id)}`,
		}),
	),
	'proteins.getUniprot': operation(
		'Read the UniProt records that match one protein of a structure.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			entity_id: part.describe(
				'Number of the entity in the entry, such as 1. entries.get lists them.',
			),
		}),
		CoreUniprot.array(),
		({ entry_id, entity_id }) => ({
			path: `/core/uniprot/${segment(entry_id)}/${segment(entity_id)}`,
		}),
	),
	'chains.get': operation(
		'Read one chain of a protein, DNA or RNA molecule: its place in the entry, annotations and ligands close to it. Distances are in ångström.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			asym_id: part.describe(
				'Chain letter in the PDB numbering (label_asym_id), such as A. It can differ from the letter the authors use.',
			),
		}),
		CorePolymerEntityInstance,
		({ entry_id, asym_id }) => ({
			path: `/core/polymer_entity_instance/${segment(entry_id)}/${segment(asym_id)}`,
		}),
	),
	'assemblies.get': operation(
		'Read one biological assembly: how the chains come together, symmetry, size and buried surface. Weights are in kilodaltons, surfaces in square ångström.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			assembly_id: part.describe('Number of the assembly, such as 1.'),
		}),
		CoreAssembly,
		({ entry_id, assembly_id }) => ({
			path: `/core/assembly/${segment(entry_id)}/${segment(assembly_id)}`,
		}),
	),
	'assemblies.getInterface': operation(
		'Read one contact surface between two chains of an assembly. Areas are in square ångström.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			assembly_id: part.describe('Number of the assembly, such as 1.'),
			interface_id: part.describe(
				'Number of the interface, such as 1. assemblies.get says how many there are.',
			),
		}),
		CoreInterface,
		({ entry_id, assembly_id, interface_id }) => ({
			path: `/core/interface/${segment(entry_id)}/${segment(assembly_id)}/${segment(interface_id)}`,
		}),
	),
	'ligands.get': operation(
		'Read one small molecule or building block by its code: name, formula, weight, SMILES, InChI, synonyms and drug targets. formula_weight is in daltons here, but in kilodaltons in ligands.getInEntry. For an obsolete code, pdbx_replaced_by names the new one.',
		z.strictObject({
			comp_id: ligandId.describe('Ligand code, such as HEM, ATP or AIN.'),
		}),
		CoreChemComp,
		({ comp_id }) => ({ path: `/core/chemcomp/${segment(comp_id)}` }),
	),
	'ligands.getDrugbank': operation(
		'Read what DrugBank says about a small molecule: indication, mechanism, categories and targets. Name DrugBank as the source of these texts.',
		z.strictObject({
			comp_id: ligandId.describe('Ligand code, such as HEM or AIN.'),
		}),
		CoreDrugbank,
		({ comp_id }) => ({ path: `/core/drugbank/${segment(comp_id)}` }),
	),
	'ligands.getInEntry': operation(
		'Read a small molecule as it is in one structure. formula_weight is in kilodaltons.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			entity_id: part.describe(
				'Number of the entity in the entry, such as 3. entries.get lists them.',
			),
		}),
		CoreNonpolymerEntity,
		({ entry_id, entity_id }) => ({
			path: `/core/nonpolymer_entity/${segment(entry_id)}/${segment(entity_id)}`,
		}),
	),
	'ligands.getCopy': operation(
		'Read one copy of a small molecule in a structure: how well it fits the data and which residues are close. Distances are in ångström.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			asym_id: part.describe(
				'Chain letter in the PDB numbering (label_asym_id), such as E. It can differ from the letter the authors use.',
			),
		}),
		CoreNonpolymerEntityInstance,
		({ entry_id, asym_id }) => ({
			path: `/core/nonpolymer_entity_instance/${segment(entry_id)}/${segment(asym_id)}`,
		}),
	),
	'glycans.getCopy': operation(
		'Read one copy of a branched sugar (glycan) in a structure. For the sugar itself, use branched_entities in data.query.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
			asym_id: part.describe(
				'Chain letter in the PDB numbering (label_asym_id), such as C. It can differ from the letter the authors use.',
			),
		}),
		BranchedInstance,
		({ entry_id, asym_id }) => ({
			path: `/core/branched_entity_instance/${segment(entry_id)}/${segment(asym_id)}`,
		}),
	),
	'groups.getEntries': operation(
		'Read a group of structures that were deposited together.',
		z.strictObject({
			group_id: part.describe(
				'Group ID, such as G_1002011. entries.get gives it under rcsb_entry_group_membership.',
			),
		}),
		GroupEntry,
		({ group_id }) => ({ path: `/core/entry_groups/${segment(group_id)}` }),
	),
	'groups.getProteins': operation(
		'Read a group of the same or similar proteins across structures, by UniProt ID or by sequence cluster.',
		z.strictObject({
			group_id: part.describe(
				'UniProt ID such as P69905, or a sequence cluster ID such as 1_90. proteins.get gives both.',
			),
		}),
		GroupPolymerEntity,
		({ group_id }) => ({
			path: `/core/polymer_entity_groups/${segment(group_id)}`,
		}),
	),
	'groups.getMethod': operation(
		'Read how a kind of group is made.',
		z.strictObject({
			group_provenance_id: z
				.enum([
					'provenance_sequence_identity',
					'provenance_matching_uniprot_accession',
					'provenance_matching_deposit_group_id',
				])
				.describe(
					'The kind of group, from group_provenance_id in a group record.',
				),
		}),
		GroupProvenance,
		({ group_provenance_id }) => ({
			path: `/core/group_provenance/${segment(group_provenance_id)}`,
		}),
	),
	'holdings.status': operation(
		'Check which PDB IDs are current, unreleased or removed. RCSB also answers CURRENT for an ID that never existed, but then without an update_id.',
		z.strictObject({
			ids: entryId
				.array()
				.min(1)
				.max(500)
				.describe(
					'PDB IDs, such as 4HHB. One ID that is not known can make the whole call fail.',
				),
		}),
		CombinedEntry.array(),
		(a) => ({ path: '/holdings/status', query: { ids: a.ids.join(',') } }),
	),
	'holdings.getStatus': operation(
		'Check whether one PDB ID is current, unreleased or removed. For a removed one, id_code_replaced_by_latest names the current entry. RCSB also answers CURRENT for an ID that never existed, but then without an update_id.',
		z.strictObject({ entry_id: entryId.describe('PDB ID, such as 4HHB.') }),
		CombinedEntry,
		({ entry_id }) => ({ path: `/holdings/status/${segment(entry_id)}` }),
	),
	'holdings.getUnreleased': operation(
		'Read what is public about a structure that is not released yet: title, authors, status and hold date.',
		z.strictObject({
			entry_id: entryId.describe('PDB ID of an unreleased structure.'),
		}),
		UnreleasedEntry,
		({ entry_id }) => ({ path: `/holdings/unreleased/${segment(entry_id)}` }),
	),
	'holdings.getRemoved': operation(
		'Read about a structure that was taken out of the archive, with the IDs that replaced it.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID of a removed structure, such as 1ACE.',
			),
		}),
		RemovedEntry,
		({ entry_id }) => ({ path: `/holdings/removed/${segment(entry_id)}` }),
	),
	'holdings.listIds': operation(
		'List every ID of one kind. The list of current structures holds more than 250,000 IDs, so count or filter it in the script.',
		z.strictObject({
			kind: z
				.enum([
					'current_entries',
					'unreleased_entries',
					'removed_entries',
					'ligands',
					'bird_molecules',
				])
				.describe('Which list to read.'),
		}),
		IdList,
		({ kind }) => ({ path: `/holdings/${lists[kind]}` }),
	),
	'data.schema': operation(
		'Read the JSON schema of one kind of record, with a description of every field.',
		z.strictObject({
			record: z
				.enum([
					'entry',
					'polymer_entity',
					'polymer_entity_instance',
					'nonpolymer_entity',
					'nonpolymer_entity_instance',
					'branched_entity',
					'branched_entity_instance',
					'assembly',
					'chem_comp',
					'uniprot',
					'pubmed',
					'drugbank',
				])
				.describe('The kind of record.'),
		}),
		JsonSchema,
		({ record }) => ({ path: `/schema/${segment(record)}` }),
	),
	'data.query': operation(
		'Read many records in one call with GraphQL, and only the fields you name. A mistake in the query comes back in errors, but an ID that is unknown, replaced or not released yet is just missing from the reply, so compare the IDs. Good for the IDs a search returned. The API only reads.',
		z.strictObject({
			query: words.describe(
				'A GraphQL query, such as { entries(entry_ids: ["4HHB"]) { rcsb_id struct { title } } }.',
			),
			variables: z
				.record(z.string(), z.json())
				.optional()
				.describe('Values for the variables of the query.'),
		}),
		GraphResult,
		(body) => ({ path: 'https://data.rcsb.org/graphql', body }),
	),
	'files.getStructure': operation(
		'Download the coordinates of a structure as an mmCIF or PDB file. Very large structures have no PDB file.',
		z.strictObject({
			entry_id: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^[0-9][A-Z0-9]{3}$/, 'use a PDB ID such as 4HHB')
				.describe('PDB ID, such as 4HHB.'),
			format: z
				.enum(['cif', 'pdb'])
				.default('cif')
				.describe(
					'cif is complete, pdb is the older format. The default is cif.',
				),
			assembly: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Number of a biological assembly, to get that instead of the deposited chains.',
				),
		}),
		FileOutputSchema,
		({ entry_id, format, assembly }) =>
			structureFile(entry_id, format, assembly),
	),
	'files.getSequences': operation(
		'Download the sequences of a structure as a FASTA file.',
		z.strictObject({
			entry_id: entryId.describe(
				'PDB ID such as 4HHB, or the ID of a computed model such as AF_AFP69905F1.',
			),
		}),
		FileOutputSchema,
		({ entry_id }) => ({
			path: `https://www.rcsb.org/fasta/entry/${segment(entry_id)}`,
			file: `${entry_id}.fasta`,
		}),
	),
	'files.getLigand': operation(
		'Download a small molecule as an SDF or CIF file.',
		z.strictObject({
			comp_id: ligandId.describe('Ligand code, such as HEM.'),
			format: z
				.enum(['sdf', 'cif'])
				.default('sdf')
				.describe(
					'sdf holds the ideal coordinates, cif the full definition. The default is sdf.',
				),
		}),
		FileOutputSchema,
		({ comp_id, format }) => {
			const file = format === 'sdf' ? `${comp_id}_ideal.sdf` : `${comp_id}.cif`;
			return { path: `https://files.rcsb.org/ligands/download/${file}`, file };
		},
	),
};

export const rcsbpdbEndpoints = {
	structures: {
		search: operations['structures.search'].endpoint,
		searchBySequence: operations['structures.searchBySequence'].endpoint,
		searchByMotif: operations['structures.searchByMotif'].endpoint,
		searchByShape: operations['structures.searchByShape'].endpoint,
		searchByResidues: operations['structures.searchByResidues'].endpoint,
	},
	ligands: {
		searchByStructure: operations['ligands.searchByStructure'].endpoint,
		searchByFormula: operations['ligands.searchByFormula'].endpoint,
		get: operations['ligands.get'].endpoint,
		getDrugbank: operations['ligands.getDrugbank'].endpoint,
		getInEntry: operations['ligands.getInEntry'].endpoint,
		getCopy: operations['ligands.getCopy'].endpoint,
	},
	search: {
		query: operations['search.query'].endpoint,
		unreleased: operations['search.unreleased'].endpoint,
		suggest: operations['search.suggest'].endpoint,
		attributes: operations['search.attributes'].endpoint,
	},
	entries: {
		get: operations['entries.get'].endpoint,
		getCitation: operations['entries.getCitation'].endpoint,
	},
	proteins: {
		get: operations['proteins.get'].endpoint,
		getUniprot: operations['proteins.getUniprot'].endpoint,
	},
	chains: {
		get: operations['chains.get'].endpoint,
	},
	assemblies: {
		get: operations['assemblies.get'].endpoint,
		getInterface: operations['assemblies.getInterface'].endpoint,
	},
	glycans: {
		getCopy: operations['glycans.getCopy'].endpoint,
	},
	groups: {
		getEntries: operations['groups.getEntries'].endpoint,
		getProteins: operations['groups.getProteins'].endpoint,
		getMethod: operations['groups.getMethod'].endpoint,
	},
	holdings: {
		status: operations['holdings.status'].endpoint,
		getStatus: operations['holdings.getStatus'].endpoint,
		getUnreleased: operations['holdings.getUnreleased'].endpoint,
		getRemoved: operations['holdings.getRemoved'].endpoint,
		listIds: operations['holdings.listIds'].endpoint,
	},
	data: {
		schema: operations['data.schema'].endpoint,
		query: operations['data.query'].endpoint,
	},
	files: {
		getStructure: operations['files.getStructure'].endpoint,
		getSequences: operations['files.getSequences'].endpoint,
		getLigand: operations['files.getLigand'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type RcsbPdbEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type RcsbPdbEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const rcsbpdbEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const rcsbpdbEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const rcsbpdbEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const rcsbpdbEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
