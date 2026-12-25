import { z } from 'zod';

// What these parts hold depends on the kind of record, so they are passed on unchecked.
const open = z.unknown();
// Ensembl sends the same number sometimes as a number and sometimes as text.
const numeric = z.union([z.number(), z.string()]);
const FeatureTranscriptMANE = z.looseObject({
	db_type: z.string().nullish(),
	id: numeric.nullish(),
	strand: numeric.nullish(),
	object_type: z.string().nullish(),
	assembly_name: z.string().nullish(),
	type: z.string().nullish(),
	start: numeric.nullish(),
	version: numeric.nullish(),
	Parent: z.string().nullish(),
	species: z.string().nullish(),
	end: numeric.nullish(),
	refseq_match: z.string().nullish(),
	seq_region_name: z.string().nullish(),
});
const FeatureTranscriptExon = z.looseObject({
	object_type: z.string().nullish(),
	strand: numeric.nullish(),
	assembly_name: z.string().nullish(),
	db_type: z.string().nullish(),
	id: numeric.nullish(),
	end: numeric.nullish(),
	species: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	start: numeric.nullish(),
	version: numeric.nullish(),
});
const FeatureTranscriptTranslation = z.looseObject({
	object_type: z.string().nullish(),
	id: numeric.nullish(),
	length: numeric.nullish(),
	db_type: z.string().nullish(),
	end: numeric.nullish(),
	species: z.string().nullish(),
	Parent: z.string().nullish(),
	start: numeric.nullish(),
	version: numeric.nullish(),
});
const FeatureTranscript = z.looseObject({
	biotype: z.string().nullish(),
	is_canonical: numeric.nullish(),
	object_type: z.string().nullish(),
	MANE: FeatureTranscriptMANE.array().nullish(),
	Exon: FeatureTranscriptExon.array().nullish(),
	db_type: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	end: numeric.nullish(),
	logic_name: z.string().nullish(),
	version: numeric.nullish(),
	Translation: FeatureTranscriptTranslation.nullish(),
	ens_canon_extended: numeric.nullish(),
	display_name: z.string().nullish(),
	assembly_name: z.string().nullish(),
	strand: numeric.nullish(),
	id: numeric.nullish(),
	gencode_primary: numeric.nullish(),
	length: numeric.nullish(),
	species: z.string().nullish(),
	Parent: z.string().nullish(),
	start: numeric.nullish(),
	source: z.string().nullish(),
});
const FeaturePhenotypes = z.looseObject({
	variants: open.nullish(),
	source: z.string().nullish(),
	genes: open.nullish(),
	ontology_accessions: z.string().array().nullish(),
	trait: z.string().nullish(),
});
const FeatureUTR = z.looseObject({
	id: numeric.nullish(),
	strand: numeric.nullish(),
	source: z.string().nullish(),
	assembly_name: z.string().nullish(),
	type: z.string().nullish(),
	Parent: z.string().nullish(),
	start: numeric.nullish(),
	end: numeric.nullish(),
	db_type: z.string().nullish(),
	species: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	object_type: z.string().nullish(),
});
const FeatureExon = z.looseObject({
	start: numeric.nullish(),
	db_type: z.string().nullish(),
	end: numeric.nullish(),
	species: z.string().nullish(),
	object_type: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	version: numeric.nullish(),
	strand: numeric.nullish(),
	id: numeric.nullish(),
	assembly_name: z.string().nullish(),
});
const FeatureMANE = z.looseObject({
	type: z.string().nullish(),
	Parent: z.string().nullish(),
	assembly_name: z.string().nullish(),
	id: numeric.nullish(),
	strand: numeric.nullish(),
	version: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	object_type: z.string().nullish(),
	species: z.string().nullish(),
	refseq_match: z.string().nullish(),
	end: numeric.nullish(),
	db_type: z.string().nullish(),
	start: numeric.nullish(),
});
const FeatureTranslation = z.looseObject({
	Parent: z.string().nullish(),
	id: numeric.nullish(),
	species: z.string().nullish(),
	object_type: z.string().nullish(),
	version: numeric.nullish(),
	start: numeric.nullish(),
	length: numeric.nullish(),
	end: numeric.nullish(),
	db_type: z.string().nullish(),
});
export const Feature = z.looseObject({
	source: z.string().nullish(),
	start: numeric.nullish(),
	description: z.string().nullish(),
	species: z.string().nullish(),
	id: numeric.nullish(),
	strand: numeric.nullish(),
	assembly_name: z.string().nullish(),
	display_name: z.string().nullish(),
	version: numeric.nullish(),
	end: numeric.nullish(),
	logic_name: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	db_type: z.string().nullish(),
	canonical_transcript: z.string().nullish(),
	Transcript: FeatureTranscript.array().nullish(),
	object_type: z.string().nullish(),
	biotype: z.string().nullish(),
	phenotypes: FeaturePhenotypes.array().nullish(),
	Parent: z.string().nullish(),
	UTR: FeatureUTR.array().nullish(),
	Exon: FeatureExon.array().nullish(),
	ens_canon_extended: numeric.nullish(),
	gencode_primary: numeric.nullish(),
	MANE: FeatureMANE.array().nullish(),
	is_canonical: numeric.nullish(),
	Translation: FeatureTranslation.nullish(),
	length: numeric.nullish(),
});
export const Reference = z.looseObject({
	info_text: z.string().nullish(),
	synonyms: z.string().array().nullish(),
	db_display_name: z.string().nullish(),
	primary_id: z.string().nullish(),
	description: z.string().nullish(),
	dbname: z.string().nullish(),
	display_id: z.string().nullish(),
	version: numeric.nullish(),
	info_type: z.string().nullish(),
	ensembl_identity: numeric.nullish(),
	xref_identity: numeric.nullish(),
	ensembl_start: numeric.nullish(),
	cigar_line: z.string().nullish(),
	xref_start: numeric.nullish(),
	ensembl_end: numeric.nullish(),
	evalue: open.nullish(),
	xref_end: numeric.nullish(),
	score: numeric.nullish(),
	linkage_types: z.string().array().nullish(),
});
export const Link = z.looseObject({
	type: z.string().nullish(),
	id: numeric.nullish(),
});
export const ArchivedId = z.looseObject({
	is_current: z.string().nullish(),
	latest: z.string().nullish(),
	possible_replacement: open.array().nullish(),
	id: numeric.nullish(),
	type: z.string().nullish(),
	version: numeric.nullish(),
	assembly: z.string().nullish(),
	release: numeric.nullish(),
	peptide: open.nullish(),
});
export const Phenotype = z.looseObject({
	Gene: z.string().nullish(),
	location: z.string().nullish(),
	description: z.string().nullish(),
	ontology_accessions: z.string().array().nullish(),
	source: z.string().nullish(),
	attributes: z.record(z.string(), open).nullish(),
	Variation: z.string().nullish(),
	mapped_to_accession: z.string().nullish(),
	SupportingStructuralVariation: z.string().nullish(),
	StructuralVariation: z.string().nullish(),
});
export const Sequence = z.looseObject({
	query: z.string().nullish(),
	seq: z.string().nullish(),
	desc: open.nullish(),
	molecule: z.string().nullish(),
	id: numeric.nullish(),
	version: numeric.nullish(),
});
export const RegionFeature = z.looseObject({
	gene_id: z.string().nullish(),
	strand: numeric.nullish(),
	assembly_name: z.string().nullish(),
	start: numeric.nullish(),
	source: z.string().nullish(),
	id: numeric.nullish(),
	canonical_transcript: z.string().nullish(),
	logic_name: z.string().nullish(),
	description: z.string().nullish(),
	biotype: z.string().nullish(),
	feature_type: z.string().nullish(),
	end: numeric.nullish(),
	external_name: z.string().nullish(),
	version: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	is_canonical: numeric.nullish(),
	ccdsid: z.string().nullish(),
	tag: z.string().array().nullish(),
	transcript_support_level: z.string().nullish(),
	transcript_id: z.string().nullish(),
	Parent: z.string().nullish(),
	protein_id: z.string().nullish(),
	phase: numeric.nullish(),
	rank: numeric.nullish(),
	constitutive: numeric.nullish(),
	ensembl_phase: numeric.nullish(),
	ensembl_end_phase: numeric.nullish(),
	exon_id: z.string().nullish(),
	alleles: z.string().array().nullish(),
	consequence_type: z.string().nullish(),
	clinical_significance: z.string().array().nullish(),
	refseq_match: z.string().nullish(),
	type: z.string().nullish(),
	extended_start: numeric.nullish(),
	extended_end: numeric.nullish(),
	ID: numeric.nullish(),
	score: numeric.nullish(),
	stain: z.string().nullish(),
	binding_matrix_stable_id: z.string().nullish(),
	transcription_factor_complex: z.string().nullish(),
	stable_id: z.string().nullish(),
});
export const ProteinFeature = z.looseObject({
	hseqname: z.string().nullish(),
	interpro: z.string().nullish(),
	feature_type: z.string().nullish(),
	align_type: open.nullish(),
	id: numeric.nullish(),
	cigar_string: z.string().nullish(),
	translation_id: numeric.nullish(),
	description: z.string().nullish(),
	end: numeric.nullish(),
	Parent: z.string().nullish(),
	hit_end: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	hit_start: numeric.nullish(),
	type: z.string().nullish(),
	start: numeric.nullish(),
	polyphen: numeric.nullish(),
	sift: numeric.nullish(),
	minor_allele_frequency: numeric.nullish(),
	allele: z.string().nullish(),
	clinical_significance: z.string().array().nullish(),
	translation: z.string().nullish(),
	residues: z.string().nullish(),
	codons: z.string().nullish(),
	rank: numeric.nullish(),
});
const RegionPhenotypesPhenotypeAssociationsAttributes = z.looseObject({
	external_reference: z.string().nullish(),
	p_value: z.string().nullish(),
	risk_allele: z.string().nullish(),
	beta_coefficient: z.string().nullish(),
	associated_gene: z.string().nullish(),
	odds_ratio: z.string().nullish(),
	external_id: z.string().nullish(),
	clinical_significance: z.string().nullish(),
	pubmed_ids: z.string().array().nullish(),
	MIM: z.string().nullish(),
});
const RegionPhenotypesPhenotypeAssociations = z.looseObject({
	description: z.string().nullish(),
	location: z.string().nullish(),
	source: z.string().nullish(),
	ontology_accessions: z.string().array().nullish(),
	attributes: RegionPhenotypesPhenotypeAssociationsAttributes.nullish(),
});
export const RegionPhenotypes = z.looseObject({
	phenotype_associations:
		RegionPhenotypesPhenotypeAssociations.array().nullish(),
	id: numeric.nullish(),
});
const AlignmentBlockAlignments = z.looseObject({
	species: z.string().nullish(),
	seq: z.string().nullish(),
	strand: numeric.nullish(),
	start: numeric.nullish(),
	seq_region: z.string().nullish(),
	description: z.string().nullish(),
	end: numeric.nullish(),
});
export const AlignmentBlock = z.looseObject({
	alignments: AlignmentBlockAlignments.array().nullish(),
	tree: z.string().nullish(),
});
const AssemblyMappingsMappingsMapped = z.looseObject({
	coord_system: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	end: numeric.nullish(),
	start: numeric.nullish(),
	assembly: z.string().nullish(),
	strand: numeric.nullish(),
});
const AssemblyMappingsMappingsOriginal = z.looseObject({
	assembly: z.string().nullish(),
	strand: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	coord_system: z.string().nullish(),
	end: numeric.nullish(),
	start: numeric.nullish(),
});
const AssemblyMappingsMappings = z.looseObject({
	mapped: AssemblyMappingsMappingsMapped.nullish(),
	original: AssemblyMappingsMappingsOriginal.nullish(),
});
export const AssemblyMappings = z.looseObject({
	mappings: AssemblyMappingsMappings.array().nullish(),
});
const MappingsMappings = z.looseObject({
	coord_system: z.string().nullish(),
	rank: numeric.nullish(),
	strand: numeric.nullish(),
	start: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	assembly_name: z.string().nullish(),
	end: numeric.nullish(),
	gap: numeric.nullish(),
});
export const Mappings = z.looseObject({
	mappings: MappingsMappings.array().nullish(),
});
const VariantMappings = z.looseObject({
	seq_region_name: z.string().nullish(),
	location: z.string().nullish(),
	end: numeric.nullish(),
	coord_system: z.string().nullish(),
	start: numeric.nullish(),
	assembly_name: z.string().nullish(),
	allele_string: z.string().nullish(),
	ancestral_allele: z.string().nullish(),
	strand: numeric.nullish(),
});
const VariantPhenotypes = z.looseObject({
	ontology_accessions: z.string().array().nullish(),
	genes: z.string().nullish(),
	source: z.string().nullish(),
	risk_allele: z.string().nullish(),
	variants: z.string().nullish(),
	trait: z.string().nullish(),
	study: z.string().nullish(),
	pvalue: z.string().nullish(),
	beta_coefficient: z.string().nullish(),
});
const VariantPopulations = z.looseObject({
	population: z.string().nullish(),
	allele_count: numeric.nullish(),
	frequency: numeric.nullish(),
	allele: z.string().nullish(),
});
const VariantPopulationGenotypes = z.looseObject({
	count: numeric.nullish(),
	genotype: z.string().nullish(),
	population: z.string().nullish(),
	frequency: numeric.nullish(),
});
const VariantGenotypes = z.looseObject({
	sample: z.string().nullish(),
	gender: z.string().nullish(),
	genotype: z.string().nullish(),
});
export const Variant = z.looseObject({
	minor_allele: z.string().nullish(),
	ambiguity: z.string().nullish(),
	most_severe_consequence: z.string().nullish(),
	source: z.string().nullish(),
	evidence: z.string().array().nullish(),
	var_class: z.string().nullish(),
	MAF: numeric.nullish(),
	mappings: VariantMappings.array().nullish(),
	name: z.string().nullish(),
	synonyms: z.string().array().nullish(),
	phenotypes: VariantPhenotypes.array().nullish(),
	populations: VariantPopulations.array().nullish(),
	clinical_significance: z.string().array().nullish(),
	population_genotypes: VariantPopulationGenotypes.array().nullish(),
	genotypes: VariantGenotypes.array().nullish(),
});
const PredictionTranscriptConsequencesDomains = z.looseObject({
	name: numeric.nullish(),
	db: z.string().nullish(),
});
const PredictionTranscriptConsequencesAlphamissense = z.looseObject({
	am_pathogenicity: numeric.nullish(),
	am_class: z.string().nullish(),
});
const PredictionTranscriptConsequencesSpliceai = z.looseObject({
	DP_AL: numeric.nullish(),
	DS_AG: numeric.nullish(),
	DS_AL: numeric.nullish(),
	DP_AG: numeric.nullish(),
	DP_DL: numeric.nullish(),
	DS_DG: numeric.nullish(),
	DS_DL: numeric.nullish(),
	SYMBOL: z.string().nullish(),
	DP_DG: numeric.nullish(),
});
const PredictionTranscriptConsequences = z.looseObject({
	variant_allele: z.string().nullish(),
	impact: z.string().nullish(),
	sift_score: numeric.nullish(),
	amino_acids: z.string().nullish(),
	polyphen_prediction: z.string().nullish(),
	gene_symbol: z.string().nullish(),
	transcript_id: z.string().nullish(),
	hgnc_id: z.string().nullish(),
	biotype: z.string().nullish(),
	cdna_end: numeric.nullish(),
	gene_id: z.string().nullish(),
	gene_symbol_source: z.string().nullish(),
	codons: z.string().nullish(),
	cdna_start: numeric.nullish(),
	sift_prediction: z.string().nullish(),
	protein_end: numeric.nullish(),
	consequence_terms: z.string().array().nullish(),
	cds_start: numeric.nullish(),
	polyphen_score: numeric.nullish(),
	protein_start: numeric.nullish(),
	strand: numeric.nullish(),
	cds_end: numeric.nullish(),
	protein_id: z.string().nullish(),
	trembl: z.string().array().nullish(),
	uniparc: z.string().array().nullish(),
	domains: PredictionTranscriptConsequencesDomains.array().nullish(),
	hgvsc: z.string().nullish(),
	hgvsp: z.string().nullish(),
	exon: z.string().nullish(),
	flags: z.string().array().nullish(),
	intron: z.string().nullish(),
	mane_plus_clinical: z.string().nullish(),
	mane: z.string().array().nullish(),
	canonical: numeric.nullish(),
	swissprot: z.string().array().nullish(),
	mane_select: z.string().nullish(),
	cadd_phred: numeric.nullish(),
	distance: numeric.nullish(),
	cadd_raw: numeric.nullish(),
	revel: numeric.nullish(),
	alphamissense: PredictionTranscriptConsequencesAlphamissense.nullish(),
	spliceai: PredictionTranscriptConsequencesSpliceai.nullish(),
});
const PredictionColocatedVariants = z.looseObject({
	phenotype_or_disease: numeric.nullish(),
	start: numeric.nullish(),
	strand: numeric.nullish(),
	clinvar_somatic_classification: z.string().nullish(),
	id: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	end: numeric.nullish(),
	allele_string: z.string().nullish(),
	somatic: numeric.nullish(),
	var_synonyms: z.record(z.string(), numeric.array()).nullish(),
	frequencies: z.record(z.string(), open).nullish(),
	clin_sig_allele: z.string().nullish(),
	pubmed: numeric.array().nullish(),
	clin_sig: z.string().array().nullish(),
	clin_sig_ref_allele: z.string().nullish(),
	variation_id: numeric.nullish(),
});
export const Prediction = z.looseObject({
	allele_string: z.string().nullish(),
	input: z.string().nullish(),
	transcript_consequences: PredictionTranscriptConsequences.array().nullish(),
	assembly_name: z.string().nullish(),
	colocated_variants: PredictionColocatedVariants.array().nullish(),
	end: numeric.nullish(),
	most_severe_consequence: z.string().nullish(),
	strand: numeric.nullish(),
	seq_region_name: z.string().nullish(),
	start: numeric.nullish(),
	id: numeric.nullish(),
	variant_class: z.string().nullish(),
});
export const LinkedPair = z.looseObject({
	r2: z.string().nullish(),
	variation2: z.string().nullish(),
	variation1: z.string().nullish(),
	population_name: z.string().nullish(),
	d_prime: z.string().nullish(),
});
const HomologiesDataHomologiesTarget = z.looseObject({
	perc_pos: numeric.nullish(),
	align_seq: z.string().nullish(),
	cigar_line: z.string().nullish(),
	species: z.string().nullish(),
	protein_id: z.string().nullish(),
	taxon_id: numeric.nullish(),
	id: numeric.nullish(),
	perc_id: numeric.nullish(),
});
const HomologiesDataHomologiesSource = z.looseObject({
	perc_id: numeric.nullish(),
	taxon_id: numeric.nullish(),
	id: numeric.nullish(),
	protein_id: z.string().nullish(),
	species: z.string().nullish(),
	perc_pos: numeric.nullish(),
	cigar_line: z.string().nullish(),
	align_seq: z.string().nullish(),
});
const HomologiesDataHomologies = z.looseObject({
	method_link_type: z.string().nullish(),
	taxonomy_level: z.string().nullish(),
	type: z.string().nullish(),
	species: z.string().nullish(),
	protein_id: z.string().nullish(),
	id: numeric.nullish(),
	target: HomologiesDataHomologiesTarget.nullish(),
	source: HomologiesDataHomologiesSource.nullish(),
	dn_ds: open.nullish(),
});
const HomologiesData = z.looseObject({
	homologies: HomologiesDataHomologies.array().nullish(),
	id: numeric.nullish(),
});
export const Homologies = z.looseObject({
	data: HomologiesData.array().nullish(),
});
const GeneTreeTreeConfidence = z.looseObject({
	bootstrap: numeric.nullish(),
	duplication_confidence_score: numeric.nullish(),
});
const GeneTreeTreeTaxonomy = z.looseObject({
	scientific_name: z.string().nullish(),
	common_name: z.string().nullish(),
	timetree_mya: numeric.nullish(),
	id: numeric.nullish(),
});
const GeneTreeTreeEvents = z.looseObject({ type: z.string().nullish() });
const GeneTreeTree = z.looseObject({
	confidence: GeneTreeTreeConfidence.nullish(),
	taxonomy: GeneTreeTreeTaxonomy.nullish(),
	events: GeneTreeTreeEvents.nullish(),
	children: open.array().nullish(),
	branch_length: numeric.nullish(),
});
export const GeneTree = z.looseObject({
	tree: GeneTreeTree.nullish(),
	id: numeric.nullish(),
	type: z.string().nullish(),
	rooted: numeric.nullish(),
});
export const BindingMatrix = z.looseObject({
	unit: z.string().nullish(),
	associated_transcription_factor_complexes: z.string().array().nullish(),
	source: z.string().nullish(),
	elements: z.record(z.string(), z.record(z.string(), numeric)).nullish(),
	name: z.string().nullish(),
	max_position_sum: numeric.nullish(),
	threshold: numeric.nullish(),
	length: numeric.nullish(),
	elements_string: z.string().nullish(),
	stable_id: z.string().nullish(),
});
const HaplotypesCdsHaplotypesDiffs = z.looseObject({
	variation_feature_id: numeric.nullish(),
	variation_feature: z.string().nullish(),
	diff: z.string().nullish(),
});
const HaplotypesCdsHaplotypes = z.looseObject({
	name: z.string().nullish(),
	population_counts: z.record(z.string(), numeric).nullish(),
	hex: z.string().nullish(),
	has_indel: numeric.nullish(),
	other_hexes: z.record(z.string(), open).nullish(),
	contributing_variants: z.string().array().nullish(),
	type: z.string().nullish(),
	frequency: numeric.nullish(),
	population_frequencies: z.record(z.string(), numeric).nullish(),
	diffs: HaplotypesCdsHaplotypesDiffs.array().nullish(),
	count: numeric.nullish(),
});
const HaplotypesProteinHaplotypesDiffs = z.looseObject({
	diff: z.string().nullish(),
	polyphen_prediction: z.string().nullish(),
	sift_score: numeric.nullish(),
	sift_prediction: z.string().nullish(),
	polyphen_score: numeric.nullish(),
});
const HaplotypesProteinHaplotypes = z.looseObject({
	other_hexes: z.record(z.string(), open).nullish(),
	has_indel: numeric.nullish(),
	contributing_variants: open.array().nullish(),
	type: z.string().nullish(),
	population_frequencies: z.record(z.string(), numeric).nullish(),
	frequency: numeric.nullish(),
	diffs: HaplotypesProteinHaplotypesDiffs.array().nullish(),
	count: numeric.nullish(),
	flags: open.array().nullish(),
	population_counts: z.record(z.string(), numeric).nullish(),
	name: z.string().nullish(),
	hex: z.string().nullish(),
});
export const Haplotypes = z.looseObject({
	total_haplotype_count: numeric.nullish(),
	cds_haplotypes: HaplotypesCdsHaplotypes.array().nullish(),
	protein_haplotypes: HaplotypesProteinHaplotypes.array().nullish(),
	total_population_counts: z.record(z.string(), numeric).nullish(),
	transcript_id: z.string().nullish(),
});
const TermParents = z.looseObject({
	subsets: z.string().array().nullish(),
	namespace: z.string().nullish(),
	ontology: z.string().nullish(),
	name: z.string().nullish(),
	definition: z.string().nullish(),
	synonyms: z.string().array().nullish(),
	accession: z.string().nullish(),
});
export const Term = z.looseObject({
	subsets: z.string().array().nullish(),
	synonyms: z.string().array().nullish(),
	ontology: z.string().nullish(),
	accession: z.string().nullish(),
	parents: TermParents.array().nullish(),
	children: TermParents.array().nullish(),
	namespace: z.string().nullish(),
	definition: z.string().nullish(),
	name: z.string().nullish(),
});
const TaxonParent = z.looseObject({
	id: numeric.nullish(),
	leaf: numeric.nullish(),
	name: z.string().nullish(),
	scientific_name: z.string().nullish(),
	tags: z.record(z.string(), z.string().array()).nullish(),
});
const TaxonChildren = z.looseObject({
	leaf: numeric.nullish(),
	id: numeric.nullish(),
	tags: z.record(z.string(), z.string().array()).nullish(),
	scientific_name: z.string().nullish(),
	name: z.string().nullish(),
});
export const Taxon = z.looseObject({
	parent: TaxonParent.nullish(),
	leaf: numeric.nullish(),
	id: numeric.nullish(),
	children: TaxonChildren.array().nullish(),
	scientific_name: z.string().nullish(),
	tags: z.record(z.string(), z.string().array()).nullish(),
	name: z.string().nullish(),
});
const SpeciesListSpecies = z.looseObject({
	groups: z.string().array().nullish(),
	strain_collection: z.string().nullish(),
	aliases: z.string().array().nullish(),
	display_name: z.string().nullish(),
	assembly: z.string().nullish(),
	taxon_id: z.string().nullish(),
	division: z.string().nullish(),
	strain: z.string().nullish(),
	release: numeric.nullish(),
	name: z.string().nullish(),
	common_name: z.string().nullish(),
	accession: z.string().nullish(),
});
export const SpeciesList = z.looseObject({
	species: SpeciesListSpecies.array().nullish(),
});
const GenomeOrganism = z.looseObject({
	serotype: open.nullish(),
	display_name: z.string().nullish(),
	name: z.string().nullish(),
	scientific_name: z.string().nullish(),
	species_taxonomy_id: numeric.nullish(),
	url_name: z.string().nullish(),
	strain: open.nullish(),
	reference: open.nullish(),
	taxonomy_id: numeric.nullish(),
});
const GenomeAssembly = z.looseObject({
	base_count: numeric.nullish(),
	assembly_name: z.string().nullish(),
	assembly_accession: z.string().nullish(),
	assembly_level: z.string().nullish(),
	assembly_default: z.string().nullish(),
	assembly_ucsc: z.string().nullish(),
});
export const Genome = z.looseObject({
	has_variations: numeric.nullish(),
	url_name: z.string().nullish(),
	assembly_ucsc: z.string().nullish(),
	species_taxonomy_id: numeric.nullish(),
	organism_id: numeric.nullish(),
	name: z.string().nullish(),
	scientific_name: z.string().nullish(),
	taxonomy_id: numeric.nullish(),
	assembly_accession: z.string().nullish(),
	serotype: open.nullish(),
	has_peptide_compara: numeric.nullish(),
	display_name: z.string().nullish(),
	assembly_default: z.string().nullish(),
	assembly_level: z.string().nullish(),
	has_pan_compara: numeric.nullish(),
	has_genome_alignments: numeric.nullish(),
	strain: z.string().nullish(),
	assembly_name: z.string().nullish(),
	division: z.string().nullish(),
	reference: open.nullish(),
	genebuild: z.string().nullish(),
	assembly_id: numeric.nullish(),
	has_microarray: numeric.nullish(),
	has_synteny: numeric.nullish(),
	base_count: numeric.nullish(),
	has_other_alignments: numeric.nullish(),
	data_release_id: numeric.nullish(),
	website_packed: numeric.nullish(),
	organism: GenomeOrganism.nullish(),
	assembly: GenomeAssembly.nullish(),
});
const AssemblyTopLevelRegionSynonyms = z.looseObject({
	name: z.string().nullish(),
	dbname: z.string().nullish(),
});
const AssemblyTopLevelRegionBands = z.looseObject({
	strand: numeric.nullish(),
	stain: z.string().nullish(),
	start: numeric.nullish(),
	assembly_name: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	end: numeric.nullish(),
	id: numeric.nullish(),
});
const AssemblyTopLevelRegion = z.looseObject({
	name: z.string().nullish(),
	length: numeric.nullish(),
	coord_system: z.string().nullish(),
	synonyms: AssemblyTopLevelRegionSynonyms.array().nullish(),
	bands: AssemblyTopLevelRegionBands.array().nullish(),
});
export const Assembly = z.looseObject({
	assembly_name: z.string().nullish(),
	genebuild_last_geneset_update: z.string().nullish(),
	genebuild_initial_release_date: z.string().nullish(),
	genebuild_method: z.string().nullish(),
	default_coord_system_version: z.string().nullish(),
	assembly_accession: z.string().nullish(),
	golden_path: numeric.nullish(),
	assembly_date: z.string().nullish(),
	genebuild_start_date: z.string().nullish(),
	coord_system_versions: z.string().array().nullish(),
	karyotype: z.string().array().nullish(),
	top_level_region: AssemblyTopLevelRegion.array().nullish(),
});
const ChromosomeSynonyms = z.looseObject({
	dbname: z.string().nullish(),
	name: z.string().nullish(),
});
const ChromosomeKaryotypeBand = z.looseObject({
	stain: z.string().nullish(),
	strand: numeric.nullish(),
	id: numeric.nullish(),
	assembly_name: z.string().nullish(),
	seq_region_name: z.string().nullish(),
	end: numeric.nullish(),
	start: numeric.nullish(),
});
export const Chromosome = z.looseObject({
	length: numeric.nullish(),
	coordinate_system: z.string().nullish(),
	is_circular: numeric.nullish(),
	assembly_exception_type: z.string().nullish(),
	assembly_name: z.string().nullish(),
	synonyms: ChromosomeSynonyms.array().nullish(),
	is_chromosome: numeric.nullish(),
	karyotype_band: ChromosomeKaryotypeBand.array().nullish(),
});
export const Biotype = z.looseObject({
	objects: z.string().array().nullish(),
	groups: z.string().array().nullish(),
	biotype: z.string().nullish(),
});
export const Database = z.looseObject({
	description: z.string().nullish(),
	release: numeric.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
});
export const VariantSource = z.looseObject({
	data_types: z.string().array().nullish(),
	name: z.string().nullish(),
	somatic_status: z.string().nullish(),
	version: numeric.nullish(),
	description: z.string().nullish(),
	url: z.string().nullish(),
	type: z.string().nullish(),
});
export const Population = z.looseObject({
	size: numeric.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
});
export const ConsequenceType = z.looseObject({
	consequence_ranking: z.string().nullish(),
	description: z.string().nullish(),
	SO_term: z.string().nullish(),
	label: z.string().nullish(),
	SO_accession: z.string().nullish(),
});
export const SpeciesSet = z.looseObject({
	species_set_group: z.string().nullish(),
	method: z.string().nullish(),
	species_set: z.string().array().nullish(),
	name: z.string().nullish(),
});
export const Release = z.looseObject({ releases: numeric.array().nullish() });
export const VariantNames = z.looseObject({
	input: z.string().nullish(),
	id: z.string().array().nullish(),
	hgvsg: z.string().array().nullish(),
	hgvsc: z.string().array().nullish(),
	hgvsp: z.string().array().nullish(),
	spdi: z.string().array().nullish(),
	vcf_string: z.string().array().nullish(),
	var_synonyms: z.record(z.string(), open).nullish(),
});
