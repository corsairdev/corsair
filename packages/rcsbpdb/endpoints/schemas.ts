import { z } from 'zod';

// RCSB fills these parts differently for each kind of record, so they are passed on unchecked.
const open = z.unknown();
const AuditAuthor = z.looseObject({
	identifier_ORCID: z.string().nullish(),
	name: z.string().nullish(),
	pdbx_ordinal: z.number().nullish(),
});
const Cell = z.looseObject({
	Z_PDB: z.number().nullish(),
	angle_alpha: z.number().nullish(),
	angle_beta: z.number().nullish(),
	angle_gamma: z.number().nullish(),
	formula_units_Z: z.number().nullish(),
	length_a: z.number().nullish(),
	length_b: z.number().nullish(),
	length_c: z.number().nullish(),
	pdbx_unique_axis: z.string().nullish(),
	volume: z.number().nullish(),
});
const Exptl = z.looseObject({
	crystals_number: z.number().nullish(),
	details: z.string().nullish(),
	method: z.string().nullish(),
	method_details: z.string().nullish(),
});
const PdbxDatabaseStatus = z.looseObject({
	SG_entry: z.string().nullish(),
	deposit_site: z.string().nullish(),
	methods_development_category: z.string().nullish(),
	pdb_format_compatible: z.string().nullish(),
	process_site: z.string().nullish(),
	recvd_initial_deposition_date: z.string().nullish(),
	status_code: z.string().nullish(),
	status_code_cs: z.string().nullish(),
	status_code_mr: z.string().nullish(),
	status_code_sf: z.string().nullish(),
});
const RcsbAccessionInfo = z.looseObject({
	deposit_date: z.string().nullish(),
	has_released_experimental_data: z.string().nullish(),
	initial_release_date: z.string().nullish(),
	major_revision: z.number().nullish(),
	minor_revision: z.number().nullish(),
	revision_date: z.string().nullish(),
	status_code: z.string().nullish(),
});
const RcsbEntryContainerIdentifiers = z.looseObject({
	assembly_ids: z.string().array().nullish(),
	branched_entity_ids: z.string().array().nullish(),
	emdb_ids: z.string().array().nullish(),
	entity_ids: z.string().array().nullish(),
	entry_id: z.string().nullish(),
	model_ids: z.number().array().nullish(),
	non_polymer_entity_ids: z.string().array().nullish(),
	polymer_entity_ids: z.string().array().nullish(),
	pubmed_id: z.number().nullish(),
	rcsb_id: z.string(),
	related_emdb_ids: z.string().array().nullish(),
	water_entity_ids: z.string().array().nullish(),
});
const RcsbEntryInfoDiffrnResolutionHigh = z.looseObject({
	provenance_source: z.string().nullish(),
	value: z.number().nullish(),
});
const RcsbEntryInfo = z.looseObject({
	assembly_count: z.number().nullish(),
	branched_entity_count: z.number().nullish(),
	branched_molecular_weight_maximum: z.number().nullish(),
	branched_molecular_weight_minimum: z.number().nullish(),
	cis_peptide_count: z.number().nullish(),
	deposited_atom_count: z.number().nullish(),
	deposited_branched_entity_instance_count: z.number().nullish(),
	deposited_deuterated_water_count: z.number().nullish(),
	deposited_hydrogen_atom_count: z.number().nullish(),
	deposited_model_count: z.number().nullish(),
	deposited_modeled_polymer_monomer_count: z.number().nullish(),
	deposited_nonpolymer_entity_instance_count: z.number().nullish(),
	deposited_polymer_entity_instance_count: z.number().nullish(),
	deposited_polymer_monomer_count: z.number().nullish(),
	deposited_solvent_atom_count: z.number().nullish(),
	deposited_unmodeled_polymer_monomer_count: z.number().nullish(),
	diffrn_radiation_wavelength_maximum: z.number().nullish(),
	diffrn_radiation_wavelength_minimum: z.number().nullish(),
	disulfide_bond_count: z.number().nullish(),
	entity_count: z.number().nullish(),
	experimental_method: z.string().nullish(),
	experimental_method_count: z.number().nullish(),
	ihm_multi_scale_flag: z.string().nullish(),
	ihm_multi_state_flag: z.string().nullish(),
	ihm_ordered_state_flag: z.string().nullish(),
	ihm_structure_description: z.string().nullish(),
	inter_mol_covalent_bond_count: z.number().nullish(),
	inter_mol_metalic_bond_count: z.number().nullish(),
	molecular_weight: z.number().nullish(),
	na_polymer_entity_types: z.string().nullish(),
	ndb_struct_conf_na_feature_combined: z.string().array().nullish(),
	nonpolymer_bound_components: z.string().array().nullish(),
	nonpolymer_entity_count: z.number().nullish(),
	nonpolymer_molecular_weight_maximum: z.number().nullish(),
	nonpolymer_molecular_weight_minimum: z.number().nullish(),
	polymer_composition: z.string().nullish(),
	polymer_entity_count: z.number().nullish(),
	polymer_entity_count_DNA: z.number().nullish(),
	polymer_entity_count_RNA: z.number().nullish(),
	polymer_entity_count_nucleic_acid: z.number().nullish(),
	polymer_entity_count_nucleic_acid_hybrid: z.number().nullish(),
	polymer_entity_count_protein: z.number().nullish(),
	polymer_entity_taxonomy_count: z.number().nullish(),
	polymer_molecular_weight_maximum: z.number().nullish(),
	polymer_molecular_weight_minimum: z.number().nullish(),
	polymer_monomer_count_maximum: z.number().nullish(),
	polymer_monomer_count_minimum: z.number().nullish(),
	representative_model: z.number().nullish(),
	resolution_combined: z.number().array().nullish(),
	selected_polymer_entity_types: z.string().nullish(),
	software_programs_combined: z.string().array().nullish(),
	solvent_entity_count: z.number().nullish(),
	structure_determination_methodology: z.string().nullish(),
	structure_determination_methodology_priority: z.number().nullish(),
	diffrn_resolution_high: RcsbEntryInfoDiffrnResolutionHigh.nullish(),
});
const RcsbPrimaryCitation = z.looseObject({
	book_id_ISBN: z.string().nullish(),
	book_publisher: z.string().nullish(),
	book_publisher_city: z.string().nullish(),
	book_title: z.string().nullish(),
	coordinate_linkage: z.string().nullish(),
	country: z.string().nullish(),
	id: z.string().nullish(),
	journal_abbrev: z.string().nullish(),
	journal_id_ASTM: z.string().nullish(),
	journal_id_CSD: z.string().nullish(),
	journal_id_ISSN: z.string().nullish(),
	journal_issue: z.string().nullish(),
	journal_volume: z.string().nullish(),
	language: z.string().nullish(),
	page_first: z.string().nullish(),
	page_last: z.string().nullish(),
	pdbx_database_id_DOI: z.string().nullish(),
	pdbx_database_id_PubMed: z.number().nullish(),
	rcsb_ORCID_identifiers: z.string().array().nullish(),
	rcsb_authors: z.string().array().nullish(),
	rcsb_journal_abbrev: z.string().nullish(),
	title: z.string().nullish(),
	year: z.number().nullish(),
});
const Refine = z.looseObject({
	B_iso_max: z.number().nullish(),
	B_iso_mean: z.number().nullish(),
	B_iso_min: z.number().nullish(),
	aniso_B_1_1: z.number().nullish(),
	aniso_B_1_2: z.number().nullish(),
	aniso_B_1_3: z.number().nullish(),
	aniso_B_2_2: z.number().nullish(),
	aniso_B_2_3: z.number().nullish(),
	aniso_B_3_3: z.number().nullish(),
	correlation_coeff_Fo_to_Fc: z.number().nullish(),
	correlation_coeff_Fo_to_Fc_free: z.number().nullish(),
	details: z.string().nullish(),
	ls_R_factor_R_free: z.number().nullish(),
	ls_R_factor_R_free_error: z.number().nullish(),
	ls_R_factor_R_free_error_details: z.string().nullish(),
	ls_R_factor_R_work: z.number().nullish(),
	ls_R_factor_all: z.number().nullish(),
	ls_R_factor_obs: z.number().nullish(),
	ls_d_res_high: z.number().nullish(),
	ls_d_res_low: z.number().nullish(),
	ls_matrix_type: z.string().nullish(),
	ls_number_parameters: z.number().nullish(),
	ls_number_reflns_R_free: z.number().nullish(),
	ls_number_reflns_R_work: z.number().nullish(),
	ls_number_reflns_all: z.number().nullish(),
	ls_number_reflns_obs: z.number().nullish(),
	ls_number_restraints: z.number().nullish(),
	ls_percent_reflns_R_free: z.number().nullish(),
	ls_percent_reflns_obs: z.number().nullish(),
	ls_redundancy_reflns_all: z.number().nullish(),
	ls_redundancy_reflns_obs: z.number().nullish(),
	ls_wR_factor_R_free: z.number().nullish(),
	ls_wR_factor_R_work: z.number().nullish(),
	occupancy_max: z.number().nullish(),
	occupancy_min: z.number().nullish(),
	overall_FOM_free_R_set: z.number().nullish(),
	overall_FOM_work_R_set: z.number().nullish(),
	overall_SU_B: z.number().nullish(),
	overall_SU_ML: z.number().nullish(),
	overall_SU_R_Cruickshank_DPI: z.number().nullish(),
	overall_SU_R_free: z.number().nullish(),
	pdbx_R_Free_selection_details: z.string().nullish(),
	pdbx_TLS_residual_ADP_flag: z.string().nullish(),
	pdbx_average_fsc_free: z.number().nullish(),
	pdbx_average_fsc_overall: z.number().nullish(),
	pdbx_average_fsc_work: z.number().nullish(),
	pdbx_data_cutoff_high_absF: z.number().nullish(),
	pdbx_data_cutoff_high_rms_absF: z.number().nullish(),
	pdbx_data_cutoff_low_absF: z.number().nullish(),
	pdbx_diffrn_id: z.string().array().nullish(),
	pdbx_isotropic_thermal_model: z.string().nullish(),
	pdbx_ls_cross_valid_method: z.string().nullish(),
	pdbx_ls_sigma_F: z.number().nullish(),
	pdbx_ls_sigma_Fsqd: z.number().nullish(),
	pdbx_ls_sigma_I: z.number().nullish(),
	pdbx_method_to_determine_struct: z.string().nullish(),
	pdbx_overall_ESU_R: z.number().nullish(),
	pdbx_overall_ESU_R_Free: z.number().nullish(),
	pdbx_overall_SU_R_Blow_DPI: z.number().nullish(),
	pdbx_overall_SU_R_free_Blow_DPI: z.number().nullish(),
	pdbx_overall_SU_R_free_Cruickshank_DPI: z.number().nullish(),
	pdbx_overall_phase_error: z.number().nullish(),
	pdbx_refine_id: z.string().nullish(),
	pdbx_solvent_ion_probe_radii: z.number().nullish(),
	pdbx_solvent_shrinkage_radii: z.number().nullish(),
	pdbx_solvent_vdw_probe_radii: z.number().nullish(),
	pdbx_starting_model: z.string().nullish(),
	pdbx_stereochem_target_val_spec_case: z.string().nullish(),
	pdbx_stereochemistry_target_values: z.string().nullish(),
	solvent_model_details: z.string().nullish(),
	solvent_model_param_bsol: z.number().nullish(),
	solvent_model_param_ksol: z.number().nullish(),
});
const Struct = z.looseObject({
	pdbx_CASP_flag: z.string().nullish(),
	pdbx_descriptor: z.string().nullish(),
	pdbx_model_details: z.string().nullish(),
	pdbx_model_type_details: z.string().nullish(),
	title: z.string().nullish(),
});
const StructKeywords = z.looseObject({
	pdbx_keywords: z.string().nullish(),
	text: z.string().nullish(),
});
const Symmetry = z.looseObject({
	Int_Tables_number: z.number().nullish(),
	cell_setting: z.string().nullish(),
	pdbx_full_space_group_name_H_M: z.string().nullish(),
	space_group_name_H_M: z.string().nullish(),
	space_group_name_Hall: z.string().nullish(),
});
export const CoreEntry = z.looseObject({
	audit_author: AuditAuthor.array().nullish(),
	cell: Cell.nullish(),
	exptl: Exptl.array().nullish(),
	pdbx_database_status: PdbxDatabaseStatus.nullish(),
	rcsb_accession_info: RcsbAccessionInfo.nullish(),
	rcsb_entry_container_identifiers: RcsbEntryContainerIdentifiers.nullish(),
	rcsb_entry_info: RcsbEntryInfo.nullish(),
	rcsb_primary_citation: RcsbPrimaryCitation.nullish(),
	refine: Refine.array().nullish(),
	struct: Struct.nullish(),
	struct_keywords: StructKeywords.nullish(),
	symmetry: Symmetry.nullish(),
	rcsb_id: z.string(),
});
const RcsbPubmedContainerIdentifiers = z.looseObject({
	pubmed_id: z.number().nullish(),
});
const RcsbPubmedMeshDescriptorsLineage = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	depth: z.number().nullish(),
});
export const CorePubmed = z.looseObject({
	rcsb_id: z.string(),
	rcsb_pubmed_container_identifiers: RcsbPubmedContainerIdentifiers.nullish(),
	rcsb_pubmed_central_id: z.string().nullish(),
	rcsb_pubmed_doi: z.string().nullish(),
	rcsb_pubmed_abstract_text: z.string().nullish(),
	rcsb_pubmed_affiliation_info: z.string().array().nullish(),
	rcsb_pubmed_mesh_descriptors: z.string().array().nullish(),
	rcsb_pubmed_mesh_descriptors_lineage:
		RcsbPubmedMeshDescriptorsLineage.array().nullish(),
});
const EntityPoly = z.looseObject({
	nstd_linkage: z.string().nullish(),
	nstd_monomer: z.string().nullish(),
	pdbx_seq_one_letter_code: z.string().nullish(),
	pdbx_seq_one_letter_code_can: z.string().nullish(),
	pdbx_sequence_evidence_code: z.string().nullish(),
	pdbx_strand_id: z.string().nullish(),
	pdbx_target_identifier: z.string().nullish(),
	rcsb_artifact_monomer_count: z.number().nullish(),
	rcsb_conflict_count: z.number().nullish(),
	rcsb_deletion_count: z.number().nullish(),
	rcsb_entity_polymer_type: z.string().nullish(),
	rcsb_insertion_count: z.number().nullish(),
	rcsb_mutation_count: z.number().nullish(),
	rcsb_non_std_monomer_count: z.number().nullish(),
	rcsb_non_std_monomers: z.string().array().nullish(),
	rcsb_prd_id: z.string().nullish(),
	rcsb_sample_sequence_length: z.number().nullish(),
	type: z.string().nullish(),
});
const RcsbClusterMembership = z.looseObject({
	cluster_id: z.number().nullish(),
	identity: z.number().nullish(),
});
const RcsbEntityHostOrganismTaxonomyLineage = z.looseObject({
	depth: z.number().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const RcsbEntityHostOrganism = z.looseObject({
	beg_seq_num: z.number().nullish(),
	common_name: z.string().nullish(),
	end_seq_num: z.number().nullish(),
	ncbi_common_names: z.string().array().nullish(),
	ncbi_parent_scientific_name: z.string().nullish(),
	ncbi_scientific_name: z.string().nullish(),
	ncbi_taxonomy_id: z.number().nullish(),
	pdbx_src_id: z.number().nullish(),
	provenance_source: z.string().nullish(),
	scientific_name: z.string().nullish(),
	taxonomy_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
});
const RcsbEntitySourceOrganismRcsbGeneName = z.looseObject({
	provenance_source: z.string().nullish(),
	value: z.string().nullish(),
});
const RcsbEntitySourceOrganism = z.looseObject({
	beg_seq_num: z.number().nullish(),
	common_name: z.string().nullish(),
	end_seq_num: z.number().nullish(),
	ncbi_common_names: z.string().array().nullish(),
	ncbi_parent_scientific_name: z.string().nullish(),
	ncbi_scientific_name: z.string().nullish(),
	ncbi_taxonomy_id: z.number().nullish(),
	pdbx_src_id: z.number().nullish(),
	provenance_source: z.string().nullish(),
	scientific_name: z.string().nullish(),
	source_type: z.string().nullish(),
	taxonomy_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
	rcsb_gene_name: RcsbEntitySourceOrganismRcsbGeneName.array().nullish(),
});
const RcsbPolymerEntityRcsbMacromolecularNamesCombined = z.looseObject({
	name: z.string().nullish(),
	provenance_code: z.string().nullish(),
	provenance_source: z.string().nullish(),
});
const RcsbPolymerEntityRcsbEnzymeClassCombined = z.looseObject({
	depth: z.number().nullish(),
	ec: z.string().nullish(),
	provenance_source: z.string().nullish(),
});
const RcsbPolymerEntityRcsbPolymerNameCombined = z.looseObject({
	names: z.string().array().nullish(),
	provenance_source: z.string().nullish(),
});
const RcsbPolymerEntity = z.looseObject({
	details: z.string().nullish(),
	formula_weight: z.number().nullish(),
	pdbx_description: z.string().nullish(),
	pdbx_ec: z.string().nullish(),
	pdbx_fragment: z.string().nullish(),
	pdbx_mutation: z.string().nullish(),
	pdbx_number_of_molecules: z.number().nullish(),
	rcsb_multiple_source_flag: z.string().nullish(),
	rcsb_source_part_count: z.number().nullish(),
	rcsb_source_taxonomy_count: z.number().nullish(),
	src_method: z.string().nullish(),
	rcsb_ec_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
	rcsb_macromolecular_names_combined:
		RcsbPolymerEntityRcsbMacromolecularNamesCombined.array().nullish(),
	rcsb_enzyme_class_combined:
		RcsbPolymerEntityRcsbEnzymeClassCombined.array().nullish(),
	rcsb_polymer_name_combined:
		RcsbPolymerEntityRcsbPolymerNameCombined.nullish(),
});
const RcsbPolymerEntityAnnotationAdditionalProperties = z.looseObject({
	name: z.string().nullish(),
	values: z.union([z.string(), z.number()]).array().nullish(),
});
const RcsbPolymerEntityAnnotation = z.looseObject({
	annotation_id: z.string().nullish(),
	assignment_version: z.string().nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
	provenance_source: z.string().nullish(),
	type: z.string().nullish(),
	annotation_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
	additional_properties:
		RcsbPolymerEntityAnnotationAdditionalProperties.array().nullish(),
});
const RcsbPolymerEntityContainerIdentifiersReferenceSequenceIdentifiers =
	z.looseObject({
		database_accession: z.string().nullish(),
		database_isoform: z.string().nullish(),
		database_name: z.string().nullish(),
		entity_sequence_coverage: z.number().nullish(),
		provenance_source: z.string().nullish(),
		reference_sequence_coverage: z.number().nullish(),
	});
const RcsbPolymerEntityContainerIdentifiers = z.looseObject({
	asym_ids: z.string().array().nullish(),
	auth_asym_ids: z.string().array().nullish(),
	chem_comp_monomers: z.string().array().nullish(),
	chem_comp_nstd_monomers: z.string().array().nullish(),
	chem_ref_def_id: z.string().nullish(),
	entity_id: z.string().nullish(),
	entry_id: z.string().nullish(),
	prd_id: z.string().nullish(),
	rcsb_id: z.string(),
	uniprot_ids: z.string().array().nullish(),
	reference_sequence_identifiers:
		RcsbPolymerEntityContainerIdentifiersReferenceSequenceIdentifiers.array().nullish(),
});
const RcsbPolymerEntityGroupMembershipAlignedRegions = z.looseObject({
	entity_beg_seq_id: z.number().nullish(),
	length: z.number().nullish(),
	ref_beg_seq_id: z.number().nullish(),
});
const RcsbPolymerEntityGroupMembership = z.looseObject({
	aggregation_method: z.string().nullish(),
	group_id: z.string().nullish(),
	similarity_cutoff: z.number().nullish(),
	aligned_regions:
		RcsbPolymerEntityGroupMembershipAlignedRegions.array().nullish(),
});
export const CorePolymerEntity = z.looseObject({
	entity_poly: EntityPoly.nullish(),
	rcsb_cluster_membership: RcsbClusterMembership.array().nullish(),
	rcsb_entity_host_organism: RcsbEntityHostOrganism.array().nullish(),
	rcsb_entity_source_organism: RcsbEntitySourceOrganism.array().nullish(),
	rcsb_polymer_entity: RcsbPolymerEntity.nullish(),
	rcsb_polymer_entity_annotation: RcsbPolymerEntityAnnotation.array().nullish(),
	rcsb_polymer_entity_container_identifiers:
		RcsbPolymerEntityContainerIdentifiers.nullish(),
	rcsb_polymer_entity_group_membership:
		RcsbPolymerEntityGroupMembership.array().nullish(),
	rcsb_id: z.string(),
});
const RcsbUniprotKeyword = z.looseObject({
	id: z.string().nullish(),
	value: z.string().nullish(),
});
const RcsbUniprotProteinName = z.looseObject({
	value: z.string().nullish(),
	provenance_code: z.string().nullish(),
});
const RcsbUniprotProteinFunction = z.looseObject({
	details: z.string().nullish(),
	provenance_code: z.string().nullish(),
});
const GeneName = z.looseObject({
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const RcsbUniprotProteinGene = z.looseObject({
	name: GeneName.array().nullish(),
});
const RcsbUniprotProteinSourceOrganism = z.looseObject({
	scientific_name: z.string().nullish(),
	taxonomy_id: z.number().nullish(),
	provenance_code: z.string().nullish(),
});
const RcsbUniprotProteinEc = z.looseObject({
	number: z.string().nullish(),
	provenance_code: z.string().nullish(),
});
const RcsbUniprotProtein = z.looseObject({
	sequence: z.string().nullish(),
	name: RcsbUniprotProteinName.nullish(),
	function: RcsbUniprotProteinFunction.nullish(),
	gene: RcsbUniprotProteinGene.array().nullish(),
	source_organism: RcsbUniprotProteinSourceOrganism.nullish(),
	ec: RcsbUniprotProteinEc.array().nullish(),
});
export const CoreUniprot = z.looseObject({
	rcsb_id: z.string(),
	rcsb_uniprot_accession: z.string().array().nullish(),
	rcsb_uniprot_entry_name: z.string().array().nullish(),
	rcsb_uniprot_keyword: RcsbUniprotKeyword.array().nullish(),
	rcsb_uniprot_protein: RcsbUniprotProtein.nullish(),
	rcsb_uniprot_annotation: RcsbPolymerEntityAnnotation.array().nullish(),
});
const RcsbLigandNeighbors = z.looseObject({
	alt_id: z.string().nullish(),
	atom_id: z.string().nullish(),
	auth_seq_id: z.number().nullish(),
	comp_id: z.string().nullish(),
	distance: z.number().nullish(),
	ligand_alt_id: z.string().nullish(),
	ligand_asym_id: z.string().nullish(),
	ligand_atom_id: z.string().nullish(),
	ligand_comp_id: z.string().nullish(),
	ligand_entity_id: z.string().nullish(),
	ligand_is_bound: z.string().nullish(),
	ligand_model_id: z.number().nullish(),
	seq_id: z.number().nullish(),
});
const RcsbPolymerEntityInstanceContainerIdentifiers = z.looseObject({
	asym_id: z.string().nullish(),
	auth_asym_id: z.string().nullish(),
	auth_to_entity_poly_seq_mapping: z.string().array().nullish(),
	entity_id: z.string().nullish(),
	entry_id: z.string().nullish(),
	rcsb_id: z.string(),
});
const RcsbPolymerInstanceAnnotation = z.looseObject({
	annotation_id: z.string().nullish(),
	assignment_version: z.string().nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
	ordinal: z.number().nullish(),
	provenance_source: z.string().nullish(),
	type: z.string().nullish(),
	annotation_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
});
const RcsbPolymerInstanceInfo = z.looseObject({
	modeled_residue_count: z.number().nullish(),
});
const StructAsym = z.looseObject({
	pdbx_PDB_id: z.string().nullish(),
	pdbx_alt_id: z.string().nullish(),
	pdbx_order: z.number().nullish(),
	pdbx_type: z.string().nullish(),
});
export const CorePolymerEntityInstance = z.looseObject({
	rcsb_ligand_neighbors: RcsbLigandNeighbors.array().nullish(),
	rcsb_polymer_entity_instance_container_identifiers:
		RcsbPolymerEntityInstanceContainerIdentifiers.nullish(),
	rcsb_polymer_instance_annotation:
		RcsbPolymerInstanceAnnotation.array().nullish(),
	rcsb_polymer_instance_info: RcsbPolymerInstanceInfo.nullish(),
	struct_asym: StructAsym.nullish(),
	rcsb_id: z.string(),
});
const PdbxStructAssembly = z.looseObject({
	details: z.string().nullish(),
	id: z.string().nullish(),
	method_details: z.string().nullish(),
	oligomeric_count: z.number().nullish(),
	oligomeric_details: z.string().nullish(),
	rcsb_candidate_assembly: z.string().nullish(),
	rcsb_details: z.string().nullish(),
});
const PdbxStructAssemblyGen = z.looseObject({
	assembly_id: z.string().nullish(),
	asym_id_list: z.string().array().nullish(),
	oper_expression: z.string().nullish(),
	ordinal: z.number().nullish(),
});
const RcsbAssemblyContainerIdentifiers = z.looseObject({
	assembly_id: z.string().nullish(),
	entry_id: z.string().nullish(),
	interface_ids: z.string().array().nullish(),
	rcsb_id: z.string(),
});
const RcsbAssemblyInfo = z.looseObject({
	assembly_id: z.string().nullish(),
	atom_count: z.number().nullish(),
	branched_atom_count: z.number().nullish(),
	branched_entity_count: z.number().nullish(),
	branched_entity_instance_count: z.number().nullish(),
	deuterated_water_count: z.number().nullish(),
	entry_id: z.string().nullish(),
	formula_weight: z.number().nullish(),
	hydrogen_atom_count: z.number().nullish(),
	modeled_polymer_monomer_count: z.number().nullish(),
	na_polymer_entity_types: z.string().nullish(),
	nonpolymer_atom_count: z.number().nullish(),
	nonpolymer_entity_count: z.number().nullish(),
	nonpolymer_entity_instance_count: z.number().nullish(),
	num_heterologous_interface_entities: z.number().nullish(),
	num_heteromeric_interface_entities: z.number().nullish(),
	num_homomeric_interface_entities: z.number().nullish(),
	num_interface_entities: z.number().nullish(),
	num_interfaces: z.number().nullish(),
	num_isologous_interface_entities: z.number().nullish(),
	num_na_interface_entities: z.number().nullish(),
	num_prot_na_interface_entities: z.number().nullish(),
	num_protein_interface_entities: z.number().nullish(),
	polymer_atom_count: z.number().nullish(),
	polymer_composition: z.string().nullish(),
	polymer_entity_count: z.number().nullish(),
	polymer_entity_count_DNA: z.number().nullish(),
	polymer_entity_count_RNA: z.number().nullish(),
	polymer_entity_count_nucleic_acid: z.number().nullish(),
	polymer_entity_count_nucleic_acid_hybrid: z.number().nullish(),
	polymer_entity_count_protein: z.number().nullish(),
	polymer_entity_instance_count: z.number().nullish(),
	polymer_entity_instance_count_DNA: z.number().nullish(),
	polymer_entity_instance_count_RNA: z.number().nullish(),
	polymer_entity_instance_count_nucleic_acid: z.number().nullish(),
	polymer_entity_instance_count_nucleic_acid_hybrid: z.number().nullish(),
	polymer_entity_instance_count_protein: z.number().nullish(),
	polymer_monomer_count: z.number().nullish(),
	selected_polymer_entity_types: z.string().nullish(),
	solvent_atom_count: z.number().nullish(),
	solvent_entity_count: z.number().nullish(),
	solvent_entity_instance_count: z.number().nullish(),
	total_assembly_buried_surface_area: z.number().nullish(),
	total_number_interface_residues: z.number().nullish(),
	unmodeled_polymer_monomer_count: z.number().nullish(),
});
const RcsbStructSymmetryRotationAxes = z.looseObject({
	end: z.number().array().nullish(),
	order: z.number().nullish(),
	start: z.number().array().nullish(),
});
const ClustersMembers = z.looseObject({
	asym_id: z.string().nullish(),
	pdbx_struct_oper_list_ids: z.string().array().nullish(),
});
const RcsbStructSymmetryClusters = z.looseObject({
	members: ClustersMembers.array().nullish(),
	avg_rmsd: z.number().nullish(),
});
const RcsbStructSymmetry = z.looseObject({
	kind: z.string().nullish(),
	oligomeric_state: z.string().nullish(),
	stoichiometry: z.string().array().nullish(),
	symbol: z.string().nullish(),
	type: z.string().nullish(),
	rotation_axes: RcsbStructSymmetryRotationAxes.array().nullish(),
	clusters: RcsbStructSymmetryClusters.array().nullish(),
});
export const CoreAssembly = z.looseObject({
	pdbx_struct_assembly: PdbxStructAssembly.nullish(),
	pdbx_struct_assembly_gen: PdbxStructAssemblyGen.array().nullish(),
	rcsb_assembly_container_identifiers:
		RcsbAssemblyContainerIdentifiers.nullish(),
	rcsb_assembly_info: RcsbAssemblyInfo.nullish(),
	rcsb_struct_symmetry: RcsbStructSymmetry.array().nullish(),
	rcsb_id: z.string(),
});
const RcsbInterfaceContainerIdentifiers = z.looseObject({
	entry_id: z.string().nullish(),
	assembly_id: z.string().nullish(),
	interface_id: z.string().nullish(),
	interface_entity_id: z.string().nullish(),
	rcsb_id: z.string(),
});
const RcsbInterfacePartnerInterfacePartnerIdentifier = z.looseObject({
	entity_id: z.string().nullish(),
	asym_id: z.string().nullish(),
});
const InterfacePartnerFeatureFeaturePositions = z.looseObject({
	beg_seq_id: z.number().nullish(),
	end_seq_id: z.number().nullish(),
	values: z.number().array().nullish(),
});
const RcsbInterfacePartnerInterfacePartnerFeature = z.looseObject({
	assignment_version: z.string().nullish(),
	description: z.string().nullish(),
	feature_id: z.string().nullish(),
	name: z.string().nullish(),
	provenance_source: z.string().nullish(),
	type: z.string().nullish(),
	feature_positions: InterfacePartnerFeatureFeaturePositions.array().nullish(),
	additional_properties:
		RcsbPolymerEntityAnnotationAdditionalProperties.array().nullish(),
});
const RcsbInterfacePartner = z.looseObject({
	interface_partner_identifier:
		RcsbInterfacePartnerInterfacePartnerIdentifier.nullish(),
	interface_partner_feature:
		RcsbInterfacePartnerInterfacePartnerFeature.array().nullish(),
});
const RcsbInterfaceInfo = z.looseObject({
	polymer_composition: z.string().nullish(),
	interface_character: z.string().nullish(),
	interface_area: z.number().nullish(),
	self_jaccard_contact_score: z.number().nullish(),
	num_interface_residues: z.number().nullish(),
	num_core_interface_residues: z.number().nullish(),
});
const RcsbLatestRevision = z.looseObject({
	major_revision: z.number().nullish(),
	minor_revision: z.number().nullish(),
	revision_date: z.string().nullish(),
});
export const CoreInterface = z.looseObject({
	rcsb_id: z.string(),
	rcsb_interface_container_identifiers:
		RcsbInterfaceContainerIdentifiers.nullish(),
	rcsb_interface_partner: RcsbInterfacePartner.array().nullish(),
	rcsb_interface_operator: z.string().array().array().array().nullish(),
	rcsb_interface_info: RcsbInterfaceInfo.nullish(),
	rcsb_latest_revision: RcsbLatestRevision.nullish(),
});
const ChemComp = z.looseObject({
	formula: z.string().nullish(),
	formula_weight: z.number().nullish(),
	id: z.string().nullish(),
	mon_nstd_parent_comp_id: z.string().array().nullish(),
	name: z.string().nullish(),
	one_letter_code: z.string().nullish(),
	pdbx_ambiguous_flag: z.string().nullish(),
	pdbx_comp_type: z.string().nullish(),
	pdbx_formal_charge: z.number().nullish(),
	pdbx_initial_date: z.string().nullish(),
	pdbx_modified_date: z.string().nullish(),
	pdbx_pcm: z.string().nullish(),
	pdbx_processing_site: z.string().nullish(),
	pdbx_release_status: z.string().nullish(),
	pdbx_replaced_by: z.string().nullish(),
	pdbx_replaces: z.string().nullish(),
	pdbx_subcomponent_list: z.string().nullish(),
	three_letter_code: z.string().nullish(),
	type: z.string().nullish(),
});
const RcsbChemCompAnnotation = z.looseObject({
	annotation_id: z.string().nullish(),
	assignment_version: z.string().nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
	provenance_source: z.string().nullish(),
	type: z.string().nullish(),
	annotation_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
});
const RcsbChemCompDescriptor = z.looseObject({
	InChI: z.string().nullish(),
	InChIKey: z.string().nullish(),
	SMILES: z.string().nullish(),
	SMILES_stereo: z.string().nullish(),
	comp_id: z.string().nullish(),
});
const RcsbChemCompInfo = z.looseObject({
	atom_count: z.number().nullish(),
	atom_count_chiral: z.number().nullish(),
	atom_count_heavy: z.number().nullish(),
	bond_count: z.number().nullish(),
	bond_count_aromatic: z.number().nullish(),
	comp_id: z.string().nullish(),
	initial_deposition_date: z.string().nullish(),
	initial_release_date: z.string().nullish(),
	release_status: z.string().nullish(),
	revision_date: z.string().nullish(),
});
const RcsbChemCompRelated = z.looseObject({
	comp_id: z.string().nullish(),
	ordinal: z.number().nullish(),
	related_mapping_method: z.string().nullish(),
	resource_accession_code: z.string().nullish(),
	resource_name: z.string().nullish(),
});
const RcsbChemCompSynonyms = z.looseObject({
	comp_id: z.string().nullish(),
	name: z.string().nullish(),
	ordinal: z.number().nullish(),
	provenance_source: z.string().nullish(),
	type: z.string().nullish(),
});
const RcsbChemCompTarget = z.looseObject({
	comp_id: z.string().nullish(),
	interaction_type: z.string().nullish(),
	name: z.string().nullish(),
	ordinal: z.number().nullish(),
	provenance_source: z.string().nullish(),
	reference_database_accession_code: z.string().nullish(),
	reference_database_name: z.string().nullish(),
	target_actions: z.string().array().nullish(),
});
export const CoreChemComp = z.looseObject({
	chem_comp: ChemComp.nullish(),
	rcsb_chem_comp_annotation: RcsbChemCompAnnotation.array().nullish(),
	rcsb_chem_comp_descriptor: RcsbChemCompDescriptor.nullish(),
	rcsb_chem_comp_info: RcsbChemCompInfo.nullish(),
	rcsb_chem_comp_related: RcsbChemCompRelated.array().nullish(),
	rcsb_chem_comp_synonyms: RcsbChemCompSynonyms.array().nullish(),
	rcsb_chem_comp_target: RcsbChemCompTarget.array().nullish(),
	rcsb_id: z.string(),
});
const DrugbankContainerIdentifiers = z.looseObject({
	drugbank_id: z.string().nullish(),
});
const DrugbankInfoDrugProducts = z.looseObject({
	approved: z.string().nullish(),
	country: z.string().nullish(),
	ended_marketing_on: z.string().nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
	started_marketing_on: z.string().nullish(),
});
const DrugbankInfo = z.looseObject({
	affected_organisms: z.string().array().nullish(),
	atc_codes: z.string().array().nullish(),
	brand_names: z.string().array().nullish(),
	cas_number: z.string().nullish(),
	description: z.string().nullish(),
	drug_categories: z.string().array().nullish(),
	drug_groups: z.string().array().nullish(),
	drugbank_id: z.string().nullish(),
	indication: z.string().nullish(),
	mechanism_of_action: z.string().nullish(),
	name: z.string().nullish(),
	pharmacology: z.string().nullish(),
	synonyms: z.string().array().nullish(),
	drug_products: DrugbankInfoDrugProducts.array().nullish(),
});
const DrugbankTarget = z.looseObject({
	interaction_type: z.string().nullish(),
	name: z.string().nullish(),
	ordinal: z.number().nullish(),
	organism_common_name: z.string().nullish(),
	reference_database_accession_code: z.string().nullish(),
	reference_database_name: z.string().nullish(),
	seq_one_letter_code: z.string().nullish(),
	target_actions: z.string().array().nullish(),
});
export const CoreDrugbank = z.looseObject({
	drugbank_container_identifiers: DrugbankContainerIdentifiers.nullish(),
	drugbank_info: DrugbankInfo.nullish(),
	drugbank_target: DrugbankTarget.array().nullish(),
});
const PdbxEntityNonpoly = z.looseObject({
	comp_id: z.string().nullish(),
	entity_id: z.string().nullish(),
	name: z.string().nullish(),
	rcsb_prd_id: z.string().nullish(),
});
const RcsbNonpolymerEntity = z.looseObject({
	details: z.string().nullish(),
	formula_weight: z.number().nullish(),
	pdbx_description: z.string().nullish(),
	pdbx_number_of_molecules: z.number().nullish(),
});
const RcsbNonpolymerEntityAnnotation = z.looseObject({
	annotation_id: z.string().nullish(),
	assignment_version: z.string().nullish(),
	comp_id: z.string().nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
	provenance_source: z.string().nullish(),
	type: z.string().nullish(),
	annotation_lineage: RcsbEntityHostOrganismTaxonomyLineage.array().nullish(),
});
const RcsbNonpolymerEntityContainerIdentifiers = z.looseObject({
	asym_ids: z.string().array().nullish(),
	auth_asym_ids: z.string().array().nullish(),
	chem_ref_def_id: z.string().nullish(),
	entity_id: z.string().nullish(),
	entry_id: z.string().nullish(),
	nonpolymer_comp_id: z.string().nullish(),
	prd_id: z.string().nullish(),
	rcsb_id: z.string(),
	reference_chemical_identifiers_provenance_source: z
		.string()
		.array()
		.nullish(),
	reference_chemical_identifiers_resource_accession: z
		.string()
		.array()
		.nullish(),
	reference_chemical_identifiers_resource_name: z.string().array().nullish(),
});
export const CoreNonpolymerEntity = z.looseObject({
	pdbx_entity_nonpoly: PdbxEntityNonpoly.nullish(),
	rcsb_nonpolymer_entity: RcsbNonpolymerEntity.nullish(),
	rcsb_nonpolymer_entity_annotation:
		RcsbNonpolymerEntityAnnotation.array().nullish(),
	rcsb_nonpolymer_entity_container_identifiers:
		RcsbNonpolymerEntityContainerIdentifiers.nullish(),
	rcsb_id: z.string(),
});
const RcsbNonpolymerEntityInstanceContainerIdentifiers = z.looseObject({
	asym_id: z.string().nullish(),
	auth_asym_id: z.string().nullish(),
	auth_seq_id: z.string().nullish(),
	comp_id: z.string().nullish(),
	entity_id: z.string().nullish(),
	entry_id: z.string().nullish(),
	rcsb_id: z.string(),
});
const RcsbNonpolymerInstanceValidationScore = z.looseObject({
	Q_score: z.number().nullish(),
	RSCC: z.number().nullish(),
	RSR: z.number().nullish(),
	alt_id: z.string().nullish(),
	average_occupancy: z.number().nullish(),
	completeness: z.number().nullish(),
	intermolecular_clashes: z.number().nullish(),
	is_best_instance: z.string().nullish(),
	is_subject_of_investigation: z.string().nullish(),
	is_subject_of_investigation_provenance: z.string().nullish(),
	mogul_angle_outliers: z.number().nullish(),
	mogul_angles_RMSZ: z.number().nullish(),
	mogul_bond_outliers: z.number().nullish(),
	mogul_bonds_RMSZ: z.number().nullish(),
	natoms_eds: z.number().nullish(),
	num_mogul_angles_RMSZ: z.number().nullish(),
	num_mogul_bonds_RMSZ: z.number().nullish(),
	ranking_model_fit: z.number().nullish(),
	ranking_model_geometry: z.number().nullish(),
	score_model_fit: z.number().nullish(),
	score_model_geometry: z.number().nullish(),
	stereo_outliers: z.number().nullish(),
	type: z.string().nullish(),
});
const RcsbTargetNeighbors = z.looseObject({
	alt_id: z.string().nullish(),
	atom_id: z.string().nullish(),
	comp_id: z.string().nullish(),
	distance: z.number().nullish(),
	target_asym_id: z.string().nullish(),
	target_atom_id: z.string().nullish(),
	target_auth_seq_id: z.number().nullish(),
	target_comp_id: z.string().nullish(),
	target_entity_id: z.string().nullish(),
	target_is_bound: z.string().nullish(),
	target_model_id: z.number().nullish(),
	target_seq_id: z.number().nullish(),
});
export const CoreNonpolymerEntityInstance = z.looseObject({
	rcsb_nonpolymer_entity_instance_container_identifiers:
		RcsbNonpolymerEntityInstanceContainerIdentifiers.nullish(),
	rcsb_nonpolymer_instance_validation_score:
		RcsbNonpolymerInstanceValidationScore.array().nullish(),
	rcsb_target_neighbors: RcsbTargetNeighbors.array().nullish(),
	struct_asym: StructAsym.nullish(),
	rcsb_id: z.string(),
});
const RcsbGroupContainerIdentifiers = z.looseObject({
	group_id: z.string().nullish(),
	group_provenance_id: z.string().nullish(),
	parent_member_ids: z.string().array().nullish(),
	group_member_ids: z.string().array().nullish(),
});
const RcsbGroupInfo = z.looseObject({
	group_name: z.string().nullish(),
	group_description: z.string().nullish(),
	group_members_granularity: z.string().nullish(),
	group_members_count: z.number().nullish(),
});
const RcsbGroupStatistics = z.looseObject({
	similarity_cutoff: z.number().nullish(),
	similarity_score_min: z.number().nullish(),
	similarity_score_max: z.number().nullish(),
});
const RcsbGroupAccessionInfo = z.looseObject({ version: z.number().nullish() });
const RcsbGroupRelated = z.looseObject({
	resource_accession_code: z.string().nullish(),
	resource_name: z.string().nullish(),
});
export const GroupEntry = z.looseObject({
	rcsb_id: z.string(),
	rcsb_group_container_identifiers: RcsbGroupContainerIdentifiers.nullish(),
	rcsb_group_info: RcsbGroupInfo.nullish(),
	rcsb_group_statistics: RcsbGroupStatistics.nullish(),
	rcsb_group_accession_info: RcsbGroupAccessionInfo.nullish(),
	rcsb_group_related: RcsbGroupRelated.array().nullish(),
});
const RcsbPolymerEntityGroupMembersRankingsGroupMembers = z.looseObject({
	member_id: z.string().nullish(),
	rank: z.number().nullish(),
	original_score: z.number().nullish(),
});
const RcsbPolymerEntityGroupMembersRankings = z.looseObject({
	ranking_criteria_type: z.string().nullish(),
	group_members:
		RcsbPolymerEntityGroupMembersRankingsGroupMembers.array().nullish(),
});
const RcsbPolymerEntityGroupSequenceAlignmentAbstractReference = z.looseObject({
	length: z.number().nullish(),
	sequence: z.string().nullish(),
});
const GroupMembersAlignmentScores = z.looseObject({
	target_coverage: z.number().nullish(),
	query_coverage: z.number().nullish(),
	target_length: z.number().nullish(),
	query_length: z.number().nullish(),
});
const RcsbPolymerEntityGroupSequenceAlignmentGroupMembersAlignment =
	z.looseObject({
		member_id: z.string().nullish(),
		scores: GroupMembersAlignmentScores.nullish(),
		aligned_regions: z.number().array().array().nullish(),
	});
const RcsbPolymerEntityGroupSequenceAlignment = z.looseObject({
	abstract_reference:
		RcsbPolymerEntityGroupSequenceAlignmentAbstractReference.nullish(),
	group_members_alignment:
		RcsbPolymerEntityGroupSequenceAlignmentGroupMembersAlignment.array().nullish(),
});
export const GroupPolymerEntity = z.looseObject({
	rcsb_id: z.string(),
	rcsb_group_container_identifiers: RcsbGroupContainerIdentifiers.nullish(),
	rcsb_group_info: RcsbGroupInfo.nullish(),
	rcsb_group_statistics: RcsbGroupStatistics.nullish(),
	rcsb_group_accession_info: RcsbGroupAccessionInfo.nullish(),
	rcsb_group_related: RcsbGroupRelated.array().nullish(),
	rcsb_polymer_entity_group_members_rankings:
		RcsbPolymerEntityGroupMembersRankings.array().nullish(),
	rcsb_polymer_entity_group_sequence_alignment:
		RcsbPolymerEntityGroupSequenceAlignment.nullish(),
});
const RcsbGroupProvenanceContainerIdentifiers = z.looseObject({
	group_provenance_id: z.string().nullish(),
});
const MethodDetails = z.looseObject({
	type: z.string().nullish(),
	name: z.string().nullish(),
	value: z.number().nullish(),
	description: z.string().nullish(),
});
const RcsbGroupAggregationMethodMethod = z.looseObject({
	name: z.string().nullish(),
	version: z.string().nullish(),
	details: MethodDetails.array().nullish(),
});
const RcsbGroupAggregationMethodSimilarityCriteria = z.looseObject({
	similarity_function: z.string().nullish(),
});
const RcsbGroupAggregationMethod = z.looseObject({
	type: z.string().nullish(),
	method: RcsbGroupAggregationMethodMethod.nullish(),
	similarity_criteria: RcsbGroupAggregationMethodSimilarityCriteria.nullish(),
});
export const GroupProvenance = z.looseObject({
	rcsb_id: z.string(),
	rcsb_group_provenance_container_identifiers:
		RcsbGroupProvenanceContainerIdentifiers.nullish(),
	rcsb_group_aggregation_method: RcsbGroupAggregationMethod.nullish(),
});
const RcsbRepositoryHoldingsCombined = z.looseObject({
	id_code_replaced_by_latest: z.string().nullish(),
	status: z.string().nullish(),
	status_code: z.string().nullish(),
});
const RcsbRepositoryHoldingsCombinedEntryContainerIdentifiers = z.looseObject({
	entry_id: z.string().nullish(),
	rcsb_id: z.string(),
	update_id: z.string().nullish(),
});
export const CombinedEntry = z.looseObject({
	rcsb_repository_holdings_combined: RcsbRepositoryHoldingsCombined.nullish(),
	rcsb_repository_holdings_combined_entry_container_identifiers:
		RcsbRepositoryHoldingsCombinedEntryContainerIdentifiers.nullish(),
	rcsb_id: z.string(),
});
const RcsbRepositoryHoldingsPrerelease = z.looseObject({
	entity_id: z.string().nullish(),
	seq_one_letter_code: z.string().nullish(),
});
const RcsbRepositoryHoldingsUnreleased = z.looseObject({
	audit_authors: z.string().array().nullish(),
	author_prerelease_sequence_status: z.string().nullish(),
	deposit_date: z.string().nullish(),
	deposit_date_coordinates: z.string().nullish(),
	deposit_date_nmr_restraints: z.string().nullish(),
	deposit_date_structure_factors: z.string().nullish(),
	hold_date_coordinates: z.string().nullish(),
	hold_date_nmr_restraints: z.string().nullish(),
	hold_date_structure_factors: z.string().nullish(),
	prerelease_sequence_available_flag: z.string().nullish(),
	release_date: z.string().nullish(),
	status_code: z.string().nullish(),
	title: z.string().nullish(),
});
export const UnreleasedEntry = z.looseObject({
	rcsb_repository_holdings_prerelease:
		RcsbRepositoryHoldingsPrerelease.array().nullish(),
	rcsb_repository_holdings_unreleased:
		RcsbRepositoryHoldingsUnreleased.nullish(),
	rcsb_repository_holdings_unreleased_entry_container_identifiers:
		RcsbRepositoryHoldingsCombinedEntryContainerIdentifiers.nullish(),
	rcsb_id: z.string(),
});
const RcsbRepositoryHoldingsInsilicoModels = z.looseObject({
	audit_authors: z.string().array().nullish(),
	deposit_date: z.string().nullish(),
	id_codes_replaced_by: z.string().array().nullish(),
	release_date: z.string().nullish(),
	remove_date: z.string().nullish(),
	status_code: z.string().nullish(),
	title: z.string().nullish(),
});
const RcsbRepositoryHoldingsRemoved = z.looseObject({
	audit_authors: z.string().array().nullish(),
	deposit_date: z.string().nullish(),
	details: z.string().nullish(),
	id_codes_replaced_by: z.string().array().nullish(),
	release_date: z.string().nullish(),
	remove_date: z.string().nullish(),
	repository_content_types: z.string().array().nullish(),
	title: z.string().nullish(),
});
const RcsbRepositoryHoldingsRemovedAuditAuthor = z.looseObject({
	audit_author: z.string().nullish(),
	ordinal_id: z.number().nullish(),
});
const RcsbRepositoryHoldingsSuperseded = z.looseObject({
	id_codes_superseded: z.string().array().nullish(),
});
const RcsbRepositoryHoldingsTransferred = z.looseObject({
	audit_authors: z.string().array().nullish(),
	deposit_date: z.string().nullish(),
	release_date: z.string().nullish(),
	remote_accession_code: z.string().nullish(),
	remote_repository_name: z.string().nullish(),
	repository_content_types: z.string().array().nullish(),
	status_code: z.string().nullish(),
	title: z.string().nullish(),
});
export const RemovedEntry = z.looseObject({
	rcsb_repository_holdings_insilico_models:
		RcsbRepositoryHoldingsInsilicoModels.nullish(),
	rcsb_repository_holdings_removed: RcsbRepositoryHoldingsRemoved.nullish(),
	rcsb_repository_holdings_removed_audit_author:
		RcsbRepositoryHoldingsRemovedAuditAuthor.array().nullish(),
	rcsb_repository_holdings_removed_entry_container_identifiers:
		RcsbRepositoryHoldingsCombinedEntryContainerIdentifiers.nullish(),
	rcsb_repository_holdings_superseded:
		RcsbRepositoryHoldingsSuperseded.nullish(),
	rcsb_repository_holdings_transferred:
		RcsbRepositoryHoldingsTransferred.nullish(),
	rcsb_id: z.string(),
});
const BranchedInstanceRcsbBranchedEntityInstanceContainerIdentifiers =
	z.looseObject({
		asym_id: z.string().nullish(),
		auth_asym_id: z.string().nullish(),
		entity_id: z.string().nullish(),
		entry_id: z.string().nullish(),
		rcsb_id: z.string(),
	});
export const BranchedInstance = z.looseObject({
	rcsb_branched_entity_instance_container_identifiers:
		BranchedInstanceRcsbBranchedEntityInstanceContainerIdentifiers.nullish(),
	rcsb_id: z.string(),
});
export const SearchResult = z.looseObject({
	query_id: z.string().nullish(),
	result_type: z.string().nullish(),
	total_count: z.number(),
	group_by_count: z.number().nullish(),
	result_set: z
		.union([
			z.string(),
			z.looseObject({ identifier: z.string(), score: z.number().nullish() }),
		])
		.array()
		.nullish(),
	group_set: open.array().nullish(),
	facets: open.array().nullish(),
	note: z.string().nullish(),
});
export const Suggestions = z.looseObject({
	note: z.string().nullish(),
	took: z.number().nullish(),
	suggestions: z.record(
		z.string(),
		z.looseObject({ text: z.string(), score: z.number().nullish() }).array(),
	),
});
export const JsonSchema = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
	properties: z.record(z.string(), open),
});
// A query with a mistake has errors and no data.
export const GraphResult = z
	.looseObject({
		data: z.record(z.string(), open).nullish(),
		errors: z.looseObject({ message: z.string() }).array().nullish(),
	})
	.refine(
		(reply) => reply.data !== undefined || reply.errors,
		'neither data nor errors',
	);
export const IdList = z.string().array();
