import { z } from 'zod';

// ChEMBL gives no type for these parts, so they are passed on unchecked.
const open = z.unknown();
const MoleculeBiotherapeuticBiocomponents = z.looseObject({
	component_id: z.number().nullish(),
	component_type: z.string().nullish(),
	description: z.string().nullish(),
	organism: z.string().nullish(),
	sequence: z.string().nullish(),
	tax_id: z.number().nullish(),
});
const MoleculeBiotherapeutic = z.looseObject({
	biocomponents: MoleculeBiotherapeuticBiocomponents.array().nullish(),
	description: z.string().nullish(),
	helm_notation: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
});
const MoleculeCrossReferences = z.looseObject({
	xref_id: z.string().nullish(),
	xref_name: z.string().nullish(),
	xref_src: z.string().nullish(),
});
const MoleculeMoleculeHierarchy = z.looseObject({
	active_chembl_id: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	parent_chembl_id: z.string().nullish(),
});
const MoleculeMoleculeProperties = z.looseObject({
	alogp: z.string().nullish(),
	aromatic_rings: z.number().nullish(),
	full_molformula: z.string().nullish(),
	full_mwt: z.string().nullish(),
	hba: z.number().nullish(),
	hbd: z.number().nullish(),
	heavy_atoms: z.number().nullish(),
	mw_freebase: z.string().nullish(),
	np_likeness_score: z.string().nullish(),
	num_ro5_violations: z.number().nullish(),
	psa: z.string().nullish(),
	qed_weighted: z.string().nullish(),
	ro3_pass: z.string().nullish(),
	rtb: z.number().nullish(),
});
const MoleculeMoleculeStructures = z.looseObject({
	canonical_smiles: z.string().nullish(),
	molfile: z.string().nullish(),
	standard_inchi: z.string().nullish(),
	standard_inchi_key: z.string().nullish(),
});
const MoleculeMoleculeSynonyms = z.looseObject({
	molecule_synonym: z.string().nullish(),
	syn_type: z.string().nullish(),
	synonyms: z.string().nullish(),
});
export const Molecule = z.looseObject({
	atc_classifications: z.string().array().nullish(),
	availability_type: z.number().nullish(),
	biotherapeutic: MoleculeBiotherapeutic.nullish(),
	black_box_warning: z.number().nullish(),
	chemical_probe: z.number().nullish(),
	chirality: z.number().nullish(),
	cross_references: MoleculeCrossReferences.array().nullish(),
	dosed_ingredient: z.boolean().nullish(),
	first_approval: z.number().nullish(),
	first_in_class: z.number().nullish(),
	helm_notation: z.string().nullish(),
	inorganic_flag: z.number().nullish(),
	max_phase: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	molecule_hierarchy: MoleculeMoleculeHierarchy.nullish(),
	molecule_properties: MoleculeMoleculeProperties.nullish(),
	molecule_structures: MoleculeMoleculeStructures.nullish(),
	molecule_synonyms: MoleculeMoleculeSynonyms.array().nullish(),
	molecule_type: z.string().nullish(),
	natural_product: z.number().nullish(),
	oral: z.boolean().nullish(),
	orphan: z.number().nullish(),
	parenteral: z.boolean().nullish(),
	polymer_flag: z.number().nullish(),
	pref_name: z.string().nullish(),
	prodrug: z.number().nullish(),
	score: z.number().nullish(),
	structure_type: z.string().nullish(),
	therapeutic_flag: z.boolean().nullish(),
	topical: z.boolean().nullish(),
	usan_stem: z.string().nullish(),
	usan_stem_definition: z.string().nullish(),
	usan_substem: z.string().nullish(),
	usan_year: z.number().nullish(),
	veterinary: z.number().nullish(),
	withdrawn_flag: z.boolean().nullish(),
});
export const MoleculeForm = z.looseObject({
	molecule_chembl_id: z.string().nullish(),
	parent_chembl_id: z.string().nullish(),
});
export const CompoundRecord = z.looseObject({
	compound_key: z.string().nullish(),
	compound_name: z.string().nullish(),
	document_chembl_id: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	record_id: z.number().nullish(),
	src_id: z.number().nullish(),
});
const StructuralAlertAlertAlertSet = z.looseObject({
	priority: z.number().nullish(),
	set_name: z.string().nullish(),
});
const StructuralAlertAlert = z.looseObject({
	alert_id: z.number().nullish(),
	alert_name: z.string().nullish(),
	alert_set: StructuralAlertAlertAlertSet.nullish(),
	smarts: z.string().nullish(),
});
export const StructuralAlert = z.looseObject({
	alert: StructuralAlertAlert.nullish(),
	cpd_str_alert_id: z.number().nullish(),
	molecule_chembl_id: z.string().nullish(),
});
const DrugBiotherapeuticBiocomponents = z.looseObject({
	component_id: z.number().nullish(),
	component_type: z.string().nullish(),
	description: z.string().nullish(),
	organism: open.nullish(),
	sequence: z.string().nullish(),
	tax_id: open.nullish(),
});
const DrugBiotherapeutic = z.looseObject({
	biocomponents: DrugBiotherapeuticBiocomponents.array().nullish(),
	description: z.string().nullish(),
	helm_notation: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
});
export const Drug = z.looseObject({
	applicants: z.string().array().nullish(),
	atc_classification: z
		.looseObject({
			code: z.string().nullish(),
			description: z.string().nullish(),
		})
		.array()
		.nullish(),
	atc_code_description: open.nullish(),
	availability_type: z.number().nullish(),
	biotherapeutic: DrugBiotherapeutic.nullish(),
	black_box: z.number().nullish(),
	black_box_warning: z.string().nullish(),
	chirality: z.number().nullish(),
	drug_type: z.number().nullish(),
	first_approval: z.number().nullish(),
	first_in_class: z.number().nullish(),
	helm_notation: z.string().nullish(),
	max_phase: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	molecule_properties: MoleculeMoleculeProperties.nullish(),
	molecule_structures: MoleculeMoleculeStructures.nullish(),
	molecule_synonyms: MoleculeMoleculeSynonyms.array().nullish(),
	ob_patent: z.string().nullish(),
	oral: z.number().nullish(),
	parenteral: z.number().nullish(),
	prodrug: z.number().nullish(),
	research_codes: z.string().array().nullish(),
	rule_of_five: z.number().nullish(),
	sc_patent: z.string().nullish(),
	synonyms: z.string().array().nullish(),
	topical: z.number().nullish(),
	usan_stem: z.string().nullish(),
	usan_stem_definition: z.string().nullish(),
	usan_stem_substem: z.string().nullish(),
	usan_year: z.number().nullish(),
	withdrawn_flag: z.string().nullish(),
});
const IndicationIndicationRefs = z.looseObject({
	ref_id: z.string().nullish(),
	ref_type: z.string().nullish(),
	ref_url: z.string().nullish(),
});
export const Indication = z.looseObject({
	drugind_id: z.number().nullish(),
	efo_id: z.string().nullish(),
	efo_term: z.string().nullish(),
	indication_refs: IndicationIndicationRefs.array().nullish(),
	max_phase_for_ind: z.string().nullish(),
	mesh_heading: z.string().nullish(),
	mesh_id: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	parent_molecule_chembl_id: z.string().nullish(),
});
const MechanismVariantSequence = z.looseObject({
	accession: z.string().nullish(),
	isoform: z.number().nullish(),
	mutation: z.string().nullish(),
	organism: z.string().nullish(),
	sequence: z.string().nullish(),
	tax_id: z.number().nullish(),
	version: z.number().nullish(),
});
export const Mechanism = z.looseObject({
	action_type: z.string().nullish(),
	binding_site_comment: z.string().nullish(),
	direct_interaction: z.number().nullish(),
	disease_efficacy: z.number().nullish(),
	max_phase: z.number().nullish(),
	mec_id: z.number().nullish(),
	mechanism_comment: z.string().nullish(),
	mechanism_of_action: z.string().nullish(),
	mechanism_refs: IndicationIndicationRefs.array().nullish(),
	molecular_mechanism: z.number().nullish(),
	molecule_chembl_id: z.string().nullish(),
	parent_molecule_chembl_id: z.string().nullish(),
	record_id: z.number().nullish(),
	selectivity_comment: z.string().nullish(),
	site_id: z.number().nullish(),
	target_chembl_id: z.string().nullish(),
	variant_sequence: MechanismVariantSequence.nullish(),
});
export const DrugWarning = z.looseObject({
	efo_id: z.string().nullish(),
	efo_id_for_warning_class: z.string().nullish(),
	efo_term: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	parent_molecule_chembl_id: z.string().nullish(),
	warning_class: z.string().nullish(),
	warning_country: z.string().nullish(),
	warning_description: z.string().nullish(),
	warning_id: z.number().nullish(),
	warning_refs: IndicationIndicationRefs.array().nullish(),
	warning_type: z.string().nullish(),
	warning_year: z.number().nullish(),
});
export const MetabolicStep = z.looseObject({
	drug_chembl_id: z.string().nullish(),
	enzyme_name: z.string().nullish(),
	met_comment: z.string().nullish(),
	met_conversion: z.string().nullish(),
	met_id: z.number().nullish(),
	metabolism_refs: IndicationIndicationRefs.array().nullish(),
	metabolite_chembl_id: z.string().nullish(),
	metabolite_name: z.string().nullish(),
	organism: z.string().nullish(),
	pathway_id: z.number().nullish(),
	pathway_key: z.string().nullish(),
	substrate_chembl_id: z.string().nullish(),
	substrate_name: z.string().nullish(),
	target_chembl_id: z.string().nullish(),
	tax_id: z.number().nullish(),
});
export const AtcClass = z.looseObject({
	level1: z.string().nullish(),
	level1_description: z.string().nullish(),
	level2: z.string().nullish(),
	level2_description: z.string().nullish(),
	level3: z.string().nullish(),
	level3_description: z.string().nullish(),
	level4: z.string().nullish(),
	level4_description: z.string().nullish(),
	level5: z.string().nullish(),
	who_name: z.string().nullish(),
});
const TargetTargetComponentsTargetComponentSynonyms = z.looseObject({
	component_synonym: z.string().nullish(),
	syn_type: z.string().nullish(),
});
const TargetTargetComponentsTargetComponentXrefs = z.looseObject({
	xref_id: z.string().nullish(),
	xref_name: z.string().nullish(),
	xref_src_db: z.string().nullish(),
});
const TargetTargetComponents = z.looseObject({
	accession: z.string().nullish(),
	component_description: z.string().nullish(),
	component_id: z.number().nullish(),
	component_type: z.string().nullish(),
	relationship: z.string().nullish(),
	target_component_synonyms:
		TargetTargetComponentsTargetComponentSynonyms.array().nullish(),
	target_component_xrefs:
		TargetTargetComponentsTargetComponentXrefs.array().nullish(),
});
export const Target = z.looseObject({
	cross_references: MoleculeCrossReferences.array().nullish(),
	organism: z.string().nullish(),
	pref_name: z.string().nullish(),
	score: z.number().nullish(),
	species_group_flag: z.boolean().nullish(),
	target_chembl_id: z.string().nullish(),
	target_components: TargetTargetComponents.array().nullish(),
	target_type: z.string().nullish(),
	tax_id: z.number().nullish(),
});
export const TargetRelation = z.looseObject({
	related_target_chembl_id: z.string().nullish(),
	relationship: z.string().nullish(),
	target_chembl_id: z.string().nullish(),
});
const TargetProteinGoSlims = z.looseObject({ go_id: z.string().nullish() });
const TargetProteinProteinClassifications = z.looseObject({
	protein_classification_id: z.number().nullish(),
});
const TargetProteinTargets = z.looseObject({
	target_chembl_id: z.string().nullish(),
});
export const TargetProtein = z.looseObject({
	accession: z.string().nullish(),
	component_id: z.number().nullish(),
	component_type: z.string().nullish(),
	description: z.string().nullish(),
	go_slims: TargetProteinGoSlims.array().nullish(),
	organism: z.string().nullish(),
	protein_classifications:
		TargetProteinProteinClassifications.array().nullish(),
	sequence: z.string().nullish(),
	target_component_synonyms:
		TargetTargetComponentsTargetComponentSynonyms.array().nullish(),
	target_component_xrefs:
		TargetTargetComponentsTargetComponentXrefs.array().nullish(),
	targets: TargetProteinTargets.array().nullish(),
	tax_id: z.number().nullish(),
});
export const ProteinClass = z.looseObject({
	class_level: z.number().nullish(),
	definition: z.string().nullish(),
	parent_id: z.number().nullish(),
	pref_name: z.string().nullish(),
	protein_class_desc: z.string().nullish(),
	protein_class_id: z.number().nullish(),
	replaced_by: z.number().nullish(),
	short_name: z.string().nullish(),
	sort_order: z.number().nullish(),
});
const BindingSiteSiteComponentsDomain = z.looseObject({
	domain_description: open.nullish(),
	domain_id: z.number().nullish(),
	domain_name: z.string().nullish(),
	domain_type: z.string().nullish(),
	source_domain_id: z.string().nullish(),
});
const BindingSiteSiteComponents = z.looseObject({
	component_id: z.number().nullish(),
	domain: BindingSiteSiteComponentsDomain.nullish(),
	sitecomp_id: z.number().nullish(),
});
export const BindingSite = z.looseObject({
	site_components: BindingSiteSiteComponents.array().nullish(),
	site_id: z.number().nullish(),
	site_name: z.string().nullish(),
});
const ActivityActionType = z.looseObject({
	action_type: z.string().nullish(),
	description: z.string().nullish(),
	parent_type: z.string().nullish(),
});
const ActivityLigandEfficiency = z.looseObject({
	bei: z.string().nullish(),
	le: z.string().nullish(),
	lle: z.string().nullish(),
	sei: z.string().nullish(),
});
export const Activity = z.looseObject({
	action_type: ActivityActionType.nullish(),
	activity_comment: z.string().nullish(),
	activity_id: z.number().nullish(),
	activity_properties: open.array().nullish(),
	assay_chembl_id: z.string().nullish(),
	assay_description: z.string().nullish(),
	assay_type: z.string().nullish(),
	assay_variant_accession: z.string().nullish(),
	assay_variant_mutation: z.string().nullish(),
	bao_endpoint: z.string().nullish(),
	bao_format: z.string().nullish(),
	bao_label: z.string().nullish(),
	canonical_smiles: z.string().nullish(),
	data_validity_comment: z.string().nullish(),
	data_validity_description: z.string().nullish(),
	document_chembl_id: z.string().nullish(),
	document_journal: z.string().nullish(),
	document_year: z.number().nullish(),
	ligand_efficiency: ActivityLigandEfficiency.nullish(),
	modality: z.string().nullish(),
	molecule_chembl_id: z.string().nullish(),
	molecule_pref_name: z.string().nullish(),
	parent_molecule_chembl_id: z.string().nullish(),
	pchembl_value: z.string().nullish(),
	potential_duplicate: z.number().nullish(),
	qudt_units: z.string().nullish(),
	record_id: z.number().nullish(),
	relation: z.string().nullish(),
	src_id: z.number().nullish(),
	standard_flag: z.number().nullish(),
	standard_relation: z.string().nullish(),
	standard_text_value: z.string().nullish(),
	standard_type: z.string().nullish(),
	standard_units: z.string().nullish(),
	standard_upper_value: z.string().nullish(),
	standard_value: z.string().nullish(),
	target_chembl_id: z.string().nullish(),
	target_organism: z.string().nullish(),
	target_pref_name: z.string().nullish(),
	target_tax_id: z.string().nullish(),
	text_value: z.string().nullish(),
	toid: z.number().nullish(),
	type: z.string().nullish(),
	units: z.string().nullish(),
	uo_units: z.string().nullish(),
	upper_value: z.string().nullish(),
	value: z.string().nullish(),
});
const AssayAssayParameters = z.looseObject({
	active: z.number().nullish(),
	comments: z.string().nullish(),
	relation: z.string().nullish(),
	standard_relation: z.string().nullish(),
	standard_text_value: z.string().nullish(),
	standard_type: z.string().nullish(),
	standard_type_fixed: z.number().nullish(),
	standard_units: z.string().nullish(),
	standard_value: z.string().nullish(),
	text_value: z.string().nullish(),
	type: z.string().nullish(),
	units: z.string().nullish(),
	value: z.string().nullish(),
});
export const Assay = z.looseObject({
	aidx: z.string().nullish(),
	assay_category: z.string().nullish(),
	assay_cell_type: z.string().nullish(),
	assay_chembl_id: z.string().nullish(),
	assay_classifications: open.array().nullish(),
	assay_group: z.string().nullish(),
	assay_organism: z.string().nullish(),
	assay_parameters: AssayAssayParameters.array().nullish(),
	assay_strain: z.string().nullish(),
	assay_subcellular_fraction: z.string().nullish(),
	assay_tax_id: z.number().nullish(),
	assay_test_type: z.string().nullish(),
	assay_tissue: z.string().nullish(),
	assay_type: z.string().nullish(),
	assay_type_description: z.string().nullish(),
	bao_format: z.string().nullish(),
	bao_label: z.string().nullish(),
	cell_chembl_id: z.string().nullish(),
	confidence_description: z.string().nullish(),
	confidence_score: z.number().nullish(),
	description: z.string().nullish(),
	document_chembl_id: z.string().nullish(),
	relationship_description: z.string().nullish(),
	relationship_type: z.string().nullish(),
	score: z.number().nullish(),
	src_assay_id: z.string().nullish(),
	src_id: z.number().nullish(),
	target_chembl_id: z.string().nullish(),
	tissue_chembl_id: z.string().nullish(),
	variant_sequence: MechanismVariantSequence.nullish(),
});
export const AssayClass = z.looseObject({
	assay_class_id: z.number().nullish(),
	bao_id: z.string().nullish(),
	class_type: z.string().nullish(),
	l1: z.string().nullish(),
	l2: z.string().nullish(),
	l3: z.string().nullish(),
	source: z.string().nullish(),
});
const DocumentChemblRelease = z.looseObject({
	chembl_release: z.string().nullish(),
	creation_date: z.string().nullish(),
});
export const Document = z.looseObject({
	abstract: z.string().nullish(),
	authors: z.string().nullish(),
	chembl_release: DocumentChemblRelease.nullish(),
	contact: z.string().nullish(),
	doc_type: z.string().nullish(),
	document_chembl_id: z.string().nullish(),
	doi: z.string().nullish(),
	doi_chembl: z.string().nullish(),
	first_page: z.string().nullish(),
	issue: z.string().nullish(),
	journal: z.string().nullish(),
	journal_full_title: z.string().nullish(),
	last_page: z.string().nullish(),
	patent_id: z.string().nullish(),
	pubmed_id: z.number().nullish(),
	score: z.number().nullish(),
	src_id: z.number().nullish(),
	title: z.string().nullish(),
	volume: z.string().nullish(),
	year: z.number().nullish(),
});
export const DocumentSimilarity = z.looseObject({
	document_1_chembl_id: z.string().nullish(),
	document_2_chembl_id: z.string().nullish(),
	mol_tani: z.union([z.string(), z.number()]).nullish(),
	tid_tani: z.union([z.string(), z.number()]).nullish(),
});
export const CellLine = z.looseObject({
	cell_chembl_id: z.string().nullish(),
	cell_description: z.string().nullish(),
	cell_id: z.number().nullish(),
	cell_name: z.string().nullish(),
	cell_source_organism: z.string().nullish(),
	cell_source_tax_id: z.number().nullish(),
	cell_source_tissue: z.string().nullish(),
	cellosaurus_id: z.string().nullish(),
	clo_id: z.string().nullish(),
	efo_id: z.string().nullish(),
});
export const Tissue = z.looseObject({
	bto_id: z.string().nullish(),
	caloha_id: z.string().nullish(),
	efo_id: z.string().nullish(),
	pref_name: z.string().nullish(),
	tissue_chembl_id: z.string().nullish(),
	uberon_id: z.string().nullish(),
});
export const Organism = z.looseObject({
	l1: z.string().nullish(),
	l2: z.string().nullish(),
	l3: z.string().nullish(),
	oc_id: z.number().nullish(),
	tax_id: z.number().nullish(),
});
export const Source = z.looseObject({
	src_comment: z.string().nullish(),
	src_description: z.string().nullish(),
	src_id: z.number().nullish(),
	src_short_name: z.string().nullish(),
	src_url: z.string().nullish(),
});
export const IdLookup = z.looseObject({
	chembl_id: z.string().nullish(),
	entity_type: z.string().nullish(),
	last_active: z.number().nullish(),
	resource_url: z.string().nullish(),
	score: z.number().nullish(),
	status: z.string().nullish(),
});
export const SimilarMolecule = Molecule.extend({
	similarity: z.string().nullish(),
});
export const Status = z.looseObject({
	chembl_db_version: z.string(),
	chembl_release_date: z.string().nullish(),
	status: z.string().nullish(),
	activities: z.number().nullish(),
	compound_records: z.number().nullish(),
	disinct_compounds: z.number().nullish(),
	publications: z.number().nullish(),
	targets: z.number().nullish(),
});
