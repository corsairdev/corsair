import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	AlignmentBlock,
	ArchivedId,
	Assembly,
	AssemblyMappings,
	BindingMatrix,
	Biotype,
	Chromosome,
	ConsequenceType,
	Database,
	Feature,
	GeneTree,
	Genome,
	Haplotypes,
	Homologies,
	Link,
	LinkedPair,
	Mappings,
	Phenotype,
	Population,
	Prediction,
	ProteinFeature,
	Reference,
	RegionFeature,
	RegionPhenotypes,
	Release,
	Sequence,
	SpeciesList,
	SpeciesSet,
	Taxon,
	Term,
	Variant,
	VariantNames,
	VariantSource,
} from './schemas';

const words = z.string().trim().min(1);
const species = z
	.string()
	.trim()
	.regex(/^[\w. -]{1,120}$/, 'use a name such as homo_sapiens or human');
const stableId = z
	.string()
	.trim()
	.regex(/^[\w.:-]{1,60}$/, 'use an ID such as ENSG00000157764');
const region = z
	.string()
	.trim()
	.regex(
		/^[\w.]+:\d+(?:-|\.\.)\d+$/,
		'use chromosome:start-end, such as 7:140719327-140724764',
	);
const strandedRegion = z
	.string()
	.trim()
	.regex(
		/^[\w.]+:\d+(?:-|\.\.)\d+(?::-?1)?$/,
		'use chromosome:start-end, such as X:1000000-1000100',
	);
const term = z
	.string()
	.trim()
	.regex(/^\w+:\w+$/, 'use an ID such as GO:0005667');
const assembly = z.enum(['GRCh38', 'GRCh37']);
/** The names that the variant effect predictor gives these inputs. */
const scores = {
	alpha_missense: 'AlphaMissense',
	cadd: 'CADD',
	revel: 'REVEL',
	splice_ai: 'SpliceAI',
};
const extras = (effects: Record<string, boolean | undefined>) =>
	Object.fromEntries(
		Object.entries(effects).map(([name, on]) => [
			new Map(Object.entries(scores)).get(name) ?? name,
			on || undefined,
		]),
	);

const operations = {
	'genes.lookup': operation(
		'Read what an Ensembl ID stands for: gene, transcript, exon or protein, with its name, place and biotype.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript, exon or protein, such as ENSG00000157764.',
			),
			expand: z
				.boolean()
				.optional()
				.describe(
					'Include the transcripts, exons and protein of a gene. The default is false.',
				),
			mane: z
				.boolean()
				.optional()
				.describe(
					'With expand, mark the MANE transcripts, the agreed reference for clinical use.',
				),
			utr: z
				.boolean()
				.optional()
				.describe('With expand, include the untranslated regions.'),
			phenotypes: z
				.boolean()
				.optional()
				.describe('Include phenotypes and diseases. Only for genes.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Feature,
		({ id, assembly, ...query }) => ({
			path: `/lookup/id/${segment(id)}`,
			assembly,
			query,
		}),
	),
	'genes.lookupMany': operation(
		'Read up to 1000 Ensembl IDs at once. The reply has one entry for each ID, and null for an unknown one. An ID without an entry was not checked.',
		z.strictObject({
			ids: stableId.array().min(1).max(1000).describe('Ensembl IDs.'),
			expand: z
				.boolean()
				.optional()
				.describe(
					'Include the transcripts, exons and protein of a gene. The default is false.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		z.record(z.string(), Feature.nullable()),
		({ ids, assembly, ...query }) => ({
			path: '/lookup/id',
			assembly,
			query,
			body: { ids },
		}),
	),
	'genes.findBySymbol': operation(
		'Find a gene by its name in one species.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			symbol: words.describe('Name of the gene, such as BRCA2.'),
			expand: z
				.boolean()
				.optional()
				.describe(
					'Include the transcripts, exons and protein of a gene. The default is false.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Feature,
		({ species, symbol, assembly, ...query }) => ({
			path: `/lookup/symbol/${segment(species)}/${segment(symbol)}`,
			assembly,
			query,
		}),
	),
	'genes.findManyBySymbol': operation(
		'Find up to 1000 genes by name in one species. Unknown names are left out of the reply.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			symbols: words
				.array()
				.min(1)
				.max(1000)
				.describe('Names of the genes, such as BRCA2.'),
			expand: z
				.boolean()
				.optional()
				.describe(
					'Include the transcripts, exons and protein of a gene. The default is false.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		z.record(z.string(), Feature.nullable()),
		({ species, symbols, assembly, ...query }) => ({
			path: `/lookup/symbol/${segment(species)}`,
			assembly,
			query,
			body: { symbols },
		}),
	),
	'genes.listReferences': operation(
		'List the records of other databases for a gene, transcript or protein, such as HGNC, UniProt or NCBI Gene.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript or protein, such as ENSG00000157764.',
			),
			all_levels: z
				.boolean()
				.optional()
				.describe(
					'Also list the records of the transcripts and proteins of a gene. Without it only those of the ID itself.',
				),
			external_db: words
				.optional()
				.describe('Only this database, such as HGNC or Uniprot_gn.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Reference.array(),
		({ id, assembly, ...query }) => ({
			path: `/xrefs/id/${segment(id)}`,
			assembly,
			query,
		}),
	),
	'genes.findByReference': operation(
		'Find the Ensembl records linked to a name or to an ID of another database, such as a synonym, a RefSeq or a UniProt ID.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			symbol: words.describe('Name, synonym or ID in another database.'),
			external_db: words.optional().describe('Only links from this database.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Link.array(),
		({ species, symbol, assembly, ...query }) => ({
			path: `/xrefs/symbol/${segment(species)}/${segment(symbol)}`,
			assembly,
			query,
		}),
	),
	'genes.searchReferences': operation(
		'Read what other databases say about a gene name: their ID, description and synonyms.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			name: words.describe('Name or ID in the other database, such as BRCA2.'),
			external_db: words
				.optional()
				.describe('Only this database, such as HGNC.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Reference.array(),
		({ species, name, assembly, ...query }) => ({
			path: `/xrefs/name/${segment(species)}/${segment(name)}`,
			assembly,
			query,
		}),
	),
	'genes.getLatestVersion': operation(
		'Read the latest version of an Ensembl ID, whether it is still in use, and what may replace it.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript or protein, such as ENSG00000157764.',
			),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		ArchivedId,
		({ id, assembly }) => ({ path: `/archive/id/${segment(id)}`, assembly }),
	),
	'genes.getLatestVersions': operation(
		'Read the latest version of up to 1000 Ensembl IDs.',
		z.strictObject({
			ids: stableId.array().min(1).max(1000).describe('Ensembl IDs.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		ArchivedId.array(),
		({ ids, assembly }) => ({
			path: '/archive/id',
			assembly,
			body: { id: ids },
		}),
	),
	'genes.listPhenotypes': operation(
		'List phenotypes and diseases linked to a gene, with the source of each link.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			gene: words.describe('Name or Ensembl ID of the gene.'),
			include_associated: z
				.boolean()
				.optional()
				.describe('Include phenotypes of the variants reported for the gene.'),
			include_overlap: z
				.boolean()
				.optional()
				.describe('Include phenotypes of everything that overlaps the gene.'),
			include_pubmed_id: z
				.boolean()
				.optional()
				.describe('Include PubMed IDs of the papers.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Phenotype.array(),
		({ species, gene, assembly, ...query }) => ({
			path: `/phenotype/gene/${segment(species)}/${segment(gene)}`,
			assembly,
			query,
		}),
	),
	'sequences.get': operation(
		'Read the sequence of a gene, transcript, exon or protein.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript, exon or protein, such as ENSP00000493543.',
			),
			type: z
				.enum(['genomic', 'cdna', 'cds', 'protein'])
				.optional()
				.describe(
					'cdna is the spliced transcript, cds only its coding part, protein the translation. The default is genomic, or protein for a protein ID.',
				),
			start: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Where to begin within it, from 1. Not together with the expand inputs.',
				),
			end: z
				.number()
				.int()
				.positive()
				.optional()
				.describe('Where to stop within it.'),
			expand_5prime: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Extra bases before it.'),
			expand_3prime: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Extra bases after it.'),
			mask: z
				.enum(['hard', 'soft'])
				.optional()
				.describe(
					'hard writes repeats as N, soft in small letters. Only for genomic.',
				),
			multiple_sequences: z
				.boolean()
				.optional()
				.describe(
					'Return every sequence when there is more than one, such as the proteins of a gene.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		z.union([Sequence, Sequence.array()]),
		({ id, assembly, ...query }) => ({
			path: `/sequence/id/${segment(id)}`,
			assembly,
			query,
		}),
	),
	'sequences.getMany': operation(
		'Read the sequences of up to 50 IDs.',
		z.strictObject({
			ids: stableId.array().min(1).max(50).describe('Ensembl IDs.'),
			type: z
				.enum(['genomic', 'cdna', 'cds', 'protein'])
				.optional()
				.describe(
					'cdna is the spliced transcript, cds only its coding part, protein the translation. The default is genomic, or protein for a protein ID.',
				),
			mask: z
				.enum(['hard', 'soft'])
				.optional()
				.describe(
					'hard writes repeats as N, soft in small letters. Only for genomic.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Sequence.array(),
		({ ids, assembly, ...query }) => ({
			path: '/sequence/id',
			assembly,
			query,
			body: { ids },
		}),
	),
	'sequences.getRegion': operation(
		'Read the DNA of a place in the genome.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			region: strandedRegion.describe(
				'Place in the genome, as chromosome:start-end, or with :-1 at the end for the reverse strand, such as X:1000000-1000100:-1. At most 10 million bases.',
			),
			expand_5prime: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Extra bases before it.'),
			expand_3prime: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Extra bases after it.'),
			mask: z
				.enum(['hard', 'soft'])
				.optional()
				.describe(
					'hard writes repeats as N, soft in small letters. Only for genomic.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Sequence,
		({ species, region, assembly, ...query }) => ({
			path: `/sequence/region/${segment(species)}/${segment(region)}`,
			assembly,
			query,
		}),
	),
	'sequences.getRegions': operation(
		'Read the DNA of up to 50 places in the genome of one species.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			regions: strandedRegion
				.array()
				.min(1)
				.max(50)
				.describe(
					'Places, as chromosome:start-end, such as X:1000000-1000100.',
				),
			mask: z
				.enum(['hard', 'soft'])
				.optional()
				.describe(
					'hard writes repeats as N, soft in small letters. Only for genomic.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Sequence.array(),
		({ species, regions, assembly, ...query }) => ({
			path: `/sequence/region/${segment(species)}`,
			assembly,
			query,
			body: { regions },
		}),
	),
	'regions.listFeatures': operation(
		'List genes, transcripts, variants, regulatory elements and other features in a place in the genome.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			region: region.describe(
				'Place in the genome, as chromosome:start-end, such as 7:140719327-140724764. At most 5 million bases.',
			),
			features: z
				.enum([
					'band',
					'gene',
					'transcript',
					'cds',
					'exon',
					'repeat',
					'simple',
					'misc',
					'variation',
					'somatic_variation',
					'structural_variation',
					'somatic_structural_variation',
					'constrained',
					'regulatory',
					'motif',
					'mane',
				])
				.array()
				.min(1)
				.describe(
					'What to list. variation can return very many records, so keep the region small.',
				),
			biotype: words
				.optional()
				.describe(
					'Only genes or transcripts of this biotype, such as protein_coding.',
				),
			consequence: words
				.optional()
				.describe(
					'Only variants with this effect, as a Sequence Ontology term such as missense_variant or SO:0001583.',
				),
			variant_set: words
				.optional()
				.describe('Only variants in this set, such as ClinVar or 1kg_3.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		RegionFeature.array(),
		({
			species,
			region,
			assembly,
			features,
			biotype,
			consequence,
			variant_set,
		}) => ({
			path: `/overlap/region/${segment(species)}/${segment(region)}`,
			assembly,
			query: { feature: features, biotype, so_term: consequence, variant_set },
		}),
	),
	'regions.listFeaturesAt': operation(
		'List features that overlap a gene, transcript or other Ensembl ID.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript or exon, such as ENSG00000157764.',
			),
			features: z
				.enum([
					'band',
					'gene',
					'transcript',
					'cds',
					'exon',
					'repeat',
					'simple',
					'misc',
					'variation',
					'somatic_variation',
					'structural_variation',
					'somatic_structural_variation',
					'constrained',
					'regulatory',
					'motif',
					'mane',
				])
				.array()
				.min(1)
				.describe(
					'What to list. variation can return very many records, so keep the region small.',
				),
			biotype: words
				.optional()
				.describe(
					'Only genes or transcripts of this biotype, such as protein_coding.',
				),
			consequence: words
				.optional()
				.describe(
					'Only variants with this effect, as a Sequence Ontology term such as missense_variant or SO:0001583.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		RegionFeature.array(),
		({ id, assembly, features, biotype, consequence }) => ({
			path: `/overlap/id/${segment(id)}`,
			assembly,
			query: { feature: features, biotype, so_term: consequence },
		}),
	),
	'regions.listProteinFeatures': operation(
		'List the domains and other features of a protein, or the variants in it.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the protein, such as ENSP00000493543.',
			),
			feature: z
				.enum([
					'protein_feature',
					'transcript_variation',
					'somatic_transcript_variation',
					'residue_overlap',
					'translation_exon',
				])
				.optional()
				.describe('What to list. The default is protein_feature.'),
			type: words
				.optional()
				.describe(
					'Only from this source or of this effect, such as Pfam or missense_variant.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		ProteinFeature.array(),
		({ id, assembly, ...query }) => ({
			path: `/overlap/translation/${segment(id)}`,
			assembly,
			query,
		}),
	),
	'regions.listPhenotypes': operation(
		'List phenotypes and diseases linked to variants and genes in a place in the genome.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			region: region.describe(
				'Place in the genome, as chromosome:start-end, such as 9:22125500-22136000. At most 5 million bases.',
			),
			feature_type: z
				.enum(['Variation', 'StructuralVariation', 'Gene', 'QTL'])
				.optional()
				.describe('Only phenotypes of this kind of feature.'),
			include_pubmed_id: z
				.boolean()
				.optional()
				.describe('Include PubMed IDs of the papers.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		RegionPhenotypes.array(),
		({ species, region, assembly, ...query }) => ({
			path: `/phenotype/region/${segment(species)}/${segment(region)}`,
			assembly,
			query,
		}),
	),
	'regions.getAlignment': operation(
		'Compare a place in the genome with other species: aligned sequences in blocks.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			region: region.describe(
				'Place in the genome, as chromosome:start-end, such as 2:106040000-106040050. At most 10 million bases.',
			),
			species_set_group: z
				.enum(['mammals', 'amniotes', 'fish', 'sauropsids', 'murinae'])
				.optional()
				.describe('Group of species to compare with. The default is mammals.'),
			method: z
				.enum([
					'EPO',
					'EPO_EXTENDED',
					'PECAN',
					'LASTZ_NET',
					'BLASTZ_NET',
					'TRANSLATED_BLAT_NET',
					'CACTUS_HAL',
					'CACTUS_HAL_PW',
				])
				.optional()
				.describe('How the genomes were aligned. The default is EPO.'),
			compact: z
				.boolean()
				.optional()
				.describe(
					'Leave out the parts of the tree that hold one sequence. The default is true.',
				),
		}),
		AlignmentBlock.array(),
		({ species, region, ...query }) => ({
			path: `/alignment/region/${segment(species)}/${segment(region)}`,
			query,
		}),
	),
	'coordinates.convertAssembly': operation(
		'Convert a place from one version of a genome to another, such as GRCh37 to GRCh38.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			from: words.describe('Version the place is given in, such as GRCh37.'),
			region: strandedRegion.describe('Place, as chromosome:start-end.'),
			to: words.describe('Version to convert to, such as GRCh38.'),
		}),
		AssemblyMappings,
		({ species, from, region, to }) => ({
			path: `/map/${segment(species)}/${segment(from)}/${segment(region)}/${segment(to)}`,
		}),
	),
	'coordinates.fromCdna': operation(
		'Convert positions in the transcript to positions in the genome.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the transcript, such as ENST00000288602.',
			),
			range: z
				.string()
				.trim()
				.regex(/^\d+(?:-\d+)?$/, 'use positions such as 100-300')
				.describe('First and last position, such as 100-300.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Mappings,
		({ id, range, assembly }) => ({
			path: `/map/cdna/${segment(id)}/${segment(range)}`,
			assembly,
		}),
	),
	'coordinates.fromCds': operation(
		'Convert positions in the coding part of a transcript to positions in the genome.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the transcript, such as ENST00000288602.',
			),
			range: z
				.string()
				.trim()
				.regex(/^\d+(?:-\d+)?$/, 'use positions such as 100-300')
				.describe('First and last position, such as 1-1000.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Mappings,
		({ id, range, assembly }) => ({
			path: `/map/cds/${segment(id)}/${segment(range)}`,
			assembly,
		}),
	),
	'coordinates.fromProtein': operation(
		'Convert positions in a protein to positions in the genome.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the protein, such as ENSP00000288602.',
			),
			range: z
				.string()
				.trim()
				.regex(/^\d+(?:-\d+)?$/, 'use positions such as 100-300')
				.describe('First and last position, such as 100-300.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Mappings,
		({ id, range, assembly }) => ({
			path: `/map/translation/${segment(id)}/${segment(range)}`,
			assembly,
		}),
	),
	'variants.get': operation(
		'Read a known variant: alleles, place, worst effect, frequency, clinical significance and synonyms.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: words.describe(
				'ID of the variant, such as rs56116432, COSV or a ClinVar ID.',
			),
			phenotypes: z
				.boolean()
				.optional()
				.describe('Include phenotypes and diseases.'),
			populations: z
				.boolean()
				.optional()
				.describe('Include how often it occurs in each population.'),
			genotypes: z
				.boolean()
				.optional()
				.describe(
					'Include the genotype of each sampled person in public studies. Can be long.',
				),
			population_genotypes: z
				.boolean()
				.optional()
				.describe('Include genotype frequencies for each population.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Variant,
		({
			species,
			id,
			assembly,
			phenotypes,
			populations,
			genotypes,
			population_genotypes,
		}) => ({
			path: `/variation/${segment(species)}/${segment(id)}`,
			assembly,
			query: { phenotypes, pops: populations, genotypes, population_genotypes },
		}),
	),
	'variants.getMany': operation(
		'Read up to 200 known variants of one species. Unknown IDs are left out of the reply.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			ids: words
				.array()
				.min(1)
				.max(200)
				.describe('IDs of the variants, such as rs56116432.'),
			phenotypes: z
				.boolean()
				.optional()
				.describe('Include phenotypes and diseases.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		z.record(z.string(), Variant.nullable()),
		({ species, ids, assembly, ...query }) => ({
			path: `/variation/${segment(species)}`,
			assembly,
			query,
			body: { ids },
		}),
	),
	'variants.listByPubmedId': operation(
		'List the variants that a paper mentions, by its PubMed ID.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			pmid: z
				.string()
				.trim()
				.regex(/^\d+$/, 'use digits such as 26318936')
				.describe('PubMed ID of the paper.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Variant.array(),
		({ species, pmid, assembly }) => ({
			path: `/variation/${segment(species)}/pmid/${segment(pmid)}`,
			assembly,
		}),
	),
	'variants.listByPmcId': operation(
		'List the variants that a paper mentions, by its PubMed Central ID.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			pmcid: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^PMC\d+$/, 'use an ID such as PMC5002951')
				.describe('PubMed Central ID of the paper.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Variant.array(),
		({ species, pmcid, assembly }) => ({
			path: `/variation/${segment(species)}/pmcid/${segment(pmcid)}`,
			assembly,
		}),
	),
	'variants.convertNames': operation(
		'Turn variant IDs, HGVS or SPDI names into every other name for the same variants. Up to 200 at a time.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			ids: words
				.array()
				.min(1)
				.max(200)
				.describe(
					'Names of the variants, such as rs56116432, ENST00000646891.2:c.1799T>A or NC_000001.11:230710047:A:G.',
				),
			fields: words
				.optional()
				.describe(
					'Only these kinds of name, joined with commas: id, hgvsg, hgvsc, hgvsp, spdi, var_synonyms or vcf_string.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		z.record(z.string(), z.union([VariantNames, z.string().array()])).array(),
		({ species, ids, assembly, ...query }) => ({
			path: `/variant_recoder/${segment(species)}`,
			assembly,
			query,
			body: { ids },
		}),
	),
	'variants.predictByHgvs': operation(
		'Predict what variants do to genes and proteins, from their HGVS names. Up to 200 at a time.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			notations: words
				.array()
				.min(1)
				.max(200)
				.describe(
					'HGVS names, such as ENST00000646891.2:c.1799T>A or 9:g.22125504G>C.',
				),
			canonical: z
				.boolean()
				.optional()
				.describe('Mark the canonical transcripts.'),
			hgvs: z
				.boolean()
				.optional()
				.describe('Include the HGVS names of the effect.'),
			mane: z
				.boolean()
				.optional()
				.describe(
					'Mark the MANE transcripts, the agreed reference for clinical use.',
				),
			protein: z
				.boolean()
				.optional()
				.describe('Include the ID of the protein.'),
			uniprot: z.boolean().optional().describe('Include UniProt IDs.'),
			domains: z
				.boolean()
				.optional()
				.describe('Include protein domains that it touches.'),
			numbers: z
				.boolean()
				.optional()
				.describe('Include the numbers of the exons and introns.'),
			variant_class: z
				.boolean()
				.optional()
				.describe('Include the kind of variant, such as SNV or deletion.'),
			pick: z
				.boolean()
				.optional()
				.describe(
					'Return one effect for each variant instead of one for each transcript.',
				),
			alpha_missense: z
				.boolean()
				.optional()
				.describe('Include AlphaMissense scores.'),
			cadd: z.boolean().optional().describe('Include CADD scores.'),
			revel: z.boolean().optional().describe('Include REVEL scores.'),
			splice_ai: z.boolean().optional().describe('Include SpliceAI scores.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Prediction.array(),
		({ species, notations, assembly, ...effects }) => ({
			path: `/vep/${segment(species)}/hgvs`,
			assembly,
			query: extras(effects),
			body: { hgvs_notations: notations },
		}),
	),
	'variants.predictById': operation(
		'Predict what known variants do to genes and proteins, from their IDs. Up to 200 at a time.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			ids: words
				.array()
				.min(1)
				.max(200)
				.describe('IDs of the variants, such as rs56116432.'),
			canonical: z
				.boolean()
				.optional()
				.describe('Mark the canonical transcripts.'),
			hgvs: z
				.boolean()
				.optional()
				.describe('Include the HGVS names of the effect.'),
			mane: z
				.boolean()
				.optional()
				.describe(
					'Mark the MANE transcripts, the agreed reference for clinical use.',
				),
			protein: z
				.boolean()
				.optional()
				.describe('Include the ID of the protein.'),
			uniprot: z.boolean().optional().describe('Include UniProt IDs.'),
			domains: z
				.boolean()
				.optional()
				.describe('Include protein domains that it touches.'),
			numbers: z
				.boolean()
				.optional()
				.describe('Include the numbers of the exons and introns.'),
			variant_class: z
				.boolean()
				.optional()
				.describe('Include the kind of variant, such as SNV or deletion.'),
			pick: z
				.boolean()
				.optional()
				.describe(
					'Return one effect for each variant instead of one for each transcript.',
				),
			alpha_missense: z
				.boolean()
				.optional()
				.describe('Include AlphaMissense scores.'),
			cadd: z.boolean().optional().describe('Include CADD scores.'),
			revel: z.boolean().optional().describe('Include REVEL scores.'),
			splice_ai: z.boolean().optional().describe('Include SpliceAI scores.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Prediction.array(),
		({ species, ids, assembly, ...effects }) => ({
			path: `/vep/${segment(species)}/id`,
			assembly,
			query: extras(effects),
			body: { ids },
		}),
	),
	'variants.predictByPosition': operation(
		'Predict what variants do to genes and proteins, from their place and alleles. Up to 200 at a time.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			variants: words
				.array()
				.min(1)
				.max(200)
				.describe(
					'Each as chromosome, start, ID or a dot, reference allele and new allele, such as 21 26960070 rs116645811 G A.',
				),
			canonical: z
				.boolean()
				.optional()
				.describe('Mark the canonical transcripts.'),
			hgvs: z
				.boolean()
				.optional()
				.describe('Include the HGVS names of the effect.'),
			mane: z
				.boolean()
				.optional()
				.describe(
					'Mark the MANE transcripts, the agreed reference for clinical use.',
				),
			protein: z
				.boolean()
				.optional()
				.describe('Include the ID of the protein.'),
			uniprot: z.boolean().optional().describe('Include UniProt IDs.'),
			domains: z
				.boolean()
				.optional()
				.describe('Include protein domains that it touches.'),
			numbers: z
				.boolean()
				.optional()
				.describe('Include the numbers of the exons and introns.'),
			variant_class: z
				.boolean()
				.optional()
				.describe('Include the kind of variant, such as SNV or deletion.'),
			pick: z
				.boolean()
				.optional()
				.describe(
					'Return one effect for each variant instead of one for each transcript.',
				),
			alpha_missense: z
				.boolean()
				.optional()
				.describe('Include AlphaMissense scores.'),
			cadd: z.boolean().optional().describe('Include CADD scores.'),
			revel: z.boolean().optional().describe('Include REVEL scores.'),
			splice_ai: z.boolean().optional().describe('Include SpliceAI scores.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Prediction.array(),
		({ species, variants, assembly, ...effects }) => ({
			path: `/vep/${segment(species)}/region`,
			assembly,
			query: extras(effects),
			body: { variants },
		}),
	),
	'linkage.listAround': operation(
		'List variants that are inherited together with one variant in a population.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: words.describe(
				'ID of the variant, such as rs56116432, COSV or a ClinVar ID.',
			),
			population: words.describe(
				'Population, such as 1000GENOMES:phase_3:KHV. species.listPopulations with LD shows them.',
			),
			window_size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'How far to look, in thousands of bases, up to 500. The default is 500.',
				),
			r2: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Only pairs with at least this r².'),
			d_prime: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe("Only pairs with at least this D'."),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		LinkedPair.array(),
		({ species, id, population, assembly, ...query }) => ({
			path: `/ld/${segment(species)}/${segment(id)}/${segment(population)}`,
			assembly,
			query,
		}),
	),
	'linkage.getPair': operation(
		'Read how strongly two variants are inherited together.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id1: words.describe('First variant, such as rs6792369.'),
			id2: words.describe('Second variant.'),
			population: words
				.optional()
				.describe(
					'Population, such as 1000GENOMES:phase_3:KHV. species.listPopulations has them.',
				),
			r2: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Only pairs with at least this r².'),
			d_prime: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe("Only pairs with at least this D'."),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		LinkedPair.array(),
		({ species, id1, id2, assembly, population, r2, d_prime }) => ({
			path: `/ld/${segment(species)}/pairwise/${segment(id1)}/${segment(id2)}`,
			assembly,
			query: { population_name: population, r2, d_prime },
		}),
	),
	'linkage.listInRegion': operation(
		'List pairs of variants in a place in the genome that are inherited together.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			region: region.describe(
				'Place in the genome, as chromosome:start-end, such as 6:25837556-25843455. At most 500,000 bases.',
			),
			population: words.describe(
				'Population, such as 1000GENOMES:phase_3:KHV.',
			),
			r2: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Only pairs with at least this r².'),
			d_prime: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe("Only pairs with at least this D'."),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		LinkedPair.array(),
		({ species, region, population, assembly, ...query }) => ({
			path: `/ld/${segment(species)}/region/${segment(region)}/${segment(population)}`,
			assembly,
			query,
		}),
	),
	'phenotypes.listByTerm': operation(
		'List variants and genes linked to a phenotype or disease, by the name of a phenotype or disease.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			term: words.describe('Name of a phenotype or disease.'),
			include_children: z
				.boolean()
				.optional()
				.describe('Include narrower terms below it.'),
			include_pubmed_id: z
				.boolean()
				.optional()
				.describe('Include PubMed IDs of the papers.'),
			source: words
				.optional()
				.describe('Only links from this source, such as ClinVar.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Phenotype.array(),
		({ species, term, assembly, ...query }) => ({
			path: `/phenotype/term/${segment(species)}/${segment(term)}`,
			assembly,
			query,
		}),
	),
	'phenotypes.listByAccession': operation(
		'List variants and genes linked to a phenotype or disease, by the ontology ID, such as EFO:0003900 or HP:0001943.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			accession: words.describe(
				'Ontology ID, such as EFO:0003900 or HP:0001943.',
			),
			include_children: z
				.boolean()
				.optional()
				.describe('Include narrower terms below it.'),
			include_pubmed_id: z
				.boolean()
				.optional()
				.describe('Include PubMed IDs of the papers.'),
			source: words
				.optional()
				.describe('Only links from this source, such as ClinVar.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Phenotype.array(),
		({ species, accession, assembly, ...query }) => ({
			path: `/phenotype/accession/${segment(species)}/${segment(accession)}`,
			assembly,
			query,
		}),
	),
	'homology.listByGene': operation(
		'List related genes in the same or in other species, by the ID of a gene.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: stableId.describe('Ensembl ID of the gene, such as ENSG00000157764.'),
			type: z
				.enum(['orthologues', 'paralogues', 'projections', 'all'])
				.optional()
				.describe(
					'orthologues are the same gene in other species, paralogues are copies in the same one. The default is all.',
				),
			target_species: species
				.optional()
				.describe('Only this other species, such as mouse.'),
			target_taxon: z
				.number()
				.int()
				.positive()
				.optional()
				.describe('Only species below this NCBI taxon ID.'),
			format: z
				.enum(['full', 'condensed'])
				.default('condensed')
				.describe(
					'full adds the aligned sequences. The default here is condensed.',
				),
			sequence: z
				.enum(['none', 'cdna', 'protein'])
				.optional()
				.describe(
					'With full, which sequences to include. The default is protein.',
				),
			compara: words
				.optional()
				.describe(
					'Database to search: vertebrates, plants, fungi, metazoa, protists or pan_homology. The default is vertebrates.',
				),
		}),
		Homologies,
		({ species, id, ...query }) => ({
			path: `/homology/id/${segment(species)}/${segment(id)}`,
			query,
		}),
	),
	'homology.listBySymbol': operation(
		'List related genes in the same or in other species, by the name of a gene.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			symbol: words.describe('Name of the gene, such as BRCA2.'),
			type: z
				.enum(['orthologues', 'paralogues', 'projections', 'all'])
				.optional()
				.describe(
					'orthologues are the same gene in other species, paralogues are copies in the same one. The default is all.',
				),
			target_species: species
				.optional()
				.describe('Only this other species, such as mouse.'),
			target_taxon: z
				.number()
				.int()
				.positive()
				.optional()
				.describe('Only species below this NCBI taxon ID.'),
			format: z
				.enum(['full', 'condensed'])
				.default('condensed')
				.describe(
					'full adds the aligned sequences. The default here is condensed.',
				),
			sequence: z
				.enum(['none', 'cdna', 'protein'])
				.optional()
				.describe(
					'With full, which sequences to include. The default is protein.',
				),
			compara: words
				.optional()
				.describe(
					'Database to search: vertebrates, plants, fungi, metazoa, protists or pan_homology. The default is vertebrates.',
				),
		}),
		Homologies,
		({ species, symbol, ...query }) => ({
			path: `/homology/symbol/${segment(species)}/${segment(symbol)}`,
			query,
		}),
	),
	'geneTrees.get': operation(
		'Read the family tree of a gene across species, by the ID of the tree.',
		z.strictObject({
			id: z
				.string()
				.trim()
				.regex(/^[\w.]+$/, 'use an ID such as ENSGT00390000003602')
				.describe('ID of the tree, such as ENSGT00390000003602.'),
			prune_species: species.optional().describe('Only this species.'),
			prune_taxon: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Only species below this NCBI taxon ID, such as 9443 for primates. Trees are large, so give it when you can.',
				),
			sequence: z
				.enum(['none', 'cdna', 'protein'])
				.default('none')
				.describe('Which sequences to include. The default here is none.'),
			aligned: z.boolean().optional().describe('Return them aligned.'),
			compara: words
				.optional()
				.describe(
					'Database to search: vertebrates, plants, fungi, metazoa, protists or pan_homology. The default is vertebrates.',
				),
		}),
		GeneTree,
		({ id, ...query }) => ({ path: `/genetree/id/${segment(id)}`, query }),
	),
	'geneTrees.getByGene': operation(
		'Read the family tree of a gene across species, by the ID of a gene in it.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: stableId.describe('Ensembl ID of the gene, such as ENSG00000157764.'),
			prune_species: species.optional().describe('Only this species.'),
			prune_taxon: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Only species below this NCBI taxon ID, such as 9443 for primates. Trees are large, so give it when you can.',
				),
			sequence: z
				.enum(['none', 'cdna', 'protein'])
				.default('none')
				.describe('Which sequences to include. The default here is none.'),
			aligned: z.boolean().optional().describe('Return them aligned.'),
			compara: words
				.optional()
				.describe(
					'Database to search: vertebrates, plants, fungi, metazoa, protists or pan_homology. The default is vertebrates.',
				),
		}),
		GeneTree,
		({ species, id, ...query }) => ({
			path: `/genetree/member/id/${segment(species)}/${segment(id)}`,
			query,
		}),
	),
	'geneTrees.getBySymbol': operation(
		'Read the family tree of a gene across species, by the name of a gene in it.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			symbol: words.describe('Name of the gene, such as BRCA2.'),
			prune_species: species.optional().describe('Only this species.'),
			prune_taxon: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Only species below this NCBI taxon ID, such as 9443 for primates. Trees are large, so give it when you can.',
				),
			sequence: z
				.enum(['none', 'cdna', 'protein'])
				.default('none')
				.describe('Which sequences to include. The default here is none.'),
			aligned: z.boolean().optional().describe('Return them aligned.'),
			compara: words
				.optional()
				.describe(
					'Database to search: vertebrates, plants, fungi, metazoa, protists or pan_homology. The default is vertebrates.',
				),
		}),
		GeneTree,
		({ species, symbol, ...query }) => ({
			path: `/genetree/member/symbol/${segment(species)}/${segment(symbol)}`,
			query,
		}),
	),
	'regulation.getBindingMatrix': operation(
		'Read the binding matrix of a transcription factor: how often each base occurs at each position.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			matrix_id: stableId.describe('ID of the matrix, such as ENSPFM0001.'),
			unit: z
				.enum(['frequencies', 'probabilities', 'bits'])
				.optional()
				.describe('Unit of the numbers. The default is frequencies.'),
		}),
		BindingMatrix,
		({ species, matrix_id, ...query }) => ({
			path: `/species/${segment(species)}/binding_matrix/${segment(matrix_id)}`,
			query,
		}),
	),
	'regulation.listHaplotypes': operation(
		'List the versions of a transcript and its protein that occur in people, with their frequency. Slow for long transcripts.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: stableId.describe(
				'Ensembl ID of the transcript, such as ENST00000288602.',
			),
			sequence: z.boolean().optional().describe('Include the sequences.'),
		}),
		Haplotypes,
		({ species, id, ...query }) => ({
			path: `/transcript_haplotypes/${segment(species)}/${segment(id)}`,
			query,
		}),
	),
	'ontologies.getTerm': operation(
		'Read a term of an ontology such as GO, SO or EFO, with its definition and the terms around it.',
		z.strictObject({
			id: term.describe('ID of the term, such as GO:0005667.'),
			simple: z
				.boolean()
				.optional()
				.describe('Leave out the parent and child terms.'),
		}),
		Term,
		({ id, ...query }) => ({ path: `/ontology/id/${segment(id)}`, query }),
	),
	'ontologies.findTerms': operation(
		'Find ontology terms by name.',
		z.strictObject({
			name: words.describe('Name of the term. % stands for any text.'),
			ontology: words.optional().describe('Only this ontology, such as GO.'),
			simple: z
				.boolean()
				.optional()
				.describe('Leave out the parent and child terms.'),
		}),
		Term.array(),
		({ name, ...query }) => ({
			path: `/ontology/name/${segment(name)}`,
			query,
		}),
	),
	'ontologies.listAncestors': operation(
		'List all broader terms above an ontology term, up to the root.',
		z.strictObject({
			id: term.describe('ID of the term, such as GO:0005667.'),
			ontology: words.optional().describe('Only this ontology, such as GO.'),
		}),
		Term.array(),
		({ id, ...query }) => ({
			/* Ensembl uses these two names the other way round. */ path: `/ontology/descendants/${segment(id)}`,
			query,
		}),
	),
	'ontologies.listDescendants': operation(
		'List all narrower terms below an ontology term, at every level. ontologies.getTerm has only the ones right below.',
		z.strictObject({
			id: term.describe('ID of the term, such as GO:0005667.'),
			ontology: words.optional().describe('Only this ontology, such as GO.'),
		}),
		Term.array(),
		({ id, ...query }) => ({
			/* Ensembl uses these two names the other way round. */ path: `/ontology/ancestors/${segment(id)}`,
			query,
		}),
	),
	'taxonomy.get': operation(
		'Read a taxon: scientific and common names, rank, parent and children.',
		z.strictObject({
			id: z
				.union([z.number().int().positive(), words])
				.describe(
					'NCBI taxon ID or scientific name, such as 9606 or Homo sapiens.',
				),
			simple: z
				.boolean()
				.optional()
				.describe('Leave out the parent and child terms.'),
		}),
		Taxon,
		({ id, ...query }) => ({ path: `/taxonomy/id/${segment(id)}`, query }),
	),
	'taxonomy.listAncestors': operation(
		'List the taxa above one, up to the root.',
		z.strictObject({
			id: z
				.union([z.number().int().positive(), words])
				.describe(
					'NCBI taxon ID or scientific name, such as 9606 or Homo sapiens.',
				),
		}),
		Taxon.array(),
		({ id }) => ({ path: `/taxonomy/classification/${segment(id)}` }),
	),
	'taxonomy.find': operation(
		'Find a taxon by a common name.',
		z.strictObject({
			name: words.describe(
				'Common name, such as human. % stands for any text.',
			),
		}),
		Taxon.array(),
		({ name }) => ({ path: `/taxonomy/name/${segment(name)}` }),
	),
	'species.list': operation(
		'List the species in one division, with their names, taxon IDs and assemblies.',
		z.strictObject({
			division: z
				.enum([
					'EnsemblVertebrates',
					'EnsemblPlants',
					'EnsemblFungi',
					'EnsemblMetazoa',
					'EnsemblProtists',
					'EnsemblBacteria',
				])
				.optional()
				.describe(
					'Part of the tree of life. The default is EnsemblVertebrates.',
				),
			hide_strain_info: z
				.boolean()
				.optional()
				.describe('Leave out details of strains.'),
		}),
		SpeciesList,
		({ ...query }) => ({ path: '/info/species', query }),
	),
	'species.getGenome': operation(
		'Read about one genome: assembly, gene build, source and statistics.',
		z.strictObject({
			name: species.describe(
				'Name of the genome as `name` in species.list, such as arabidopsis_thaliana.',
			),
		}),
		Genome,
		({ name }) => ({ path: `/info/genomes/${segment(name)}` }),
	),
	'species.findGenomesByTaxon': operation(
		'Find genomes of a taxon and everything below it.',
		z.strictObject({
			taxon: z
				.union([z.number().int().positive(), words])
				.describe('NCBI taxon ID or scientific name.'),
		}),
		Genome.array(),
		({ taxon }) => ({ path: `/info/genomes/taxonomy/${segment(taxon)}` }),
	),
	'species.findGenomeByAssembly': operation(
		'Find the genome with an INSDC assembly accession.',
		z.strictObject({
			accession: words.describe('Accession, such as GCA_000001735.1.'),
		}),
		Genome,
		({ accession }) => ({
			path: `/info/genomes/assembly/${segment(accession)}`,
		}),
	),
	'species.getAssembly': operation(
		'Read the assembly of a species: its version, chromosomes and their lengths.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			bands: z
				.boolean()
				.optional()
				.describe('Include the bands of each chromosome.'),
			synonyms: z
				.boolean()
				.optional()
				.describe('Include other names of each sequence.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Assembly,
		({ species, assembly, ...query }) => ({
			path: `/info/assembly/${segment(species)}`,
			assembly,
			query,
		}),
	),
	'species.getChromosome': operation(
		'Read one chromosome or other top-level sequence: length and other facts.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			chromosome: words.describe('Its name, such as X.'),
			bands: z.boolean().optional().describe('Include its bands.'),
			synonyms: z.boolean().optional().describe('Include its other names.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Chromosome,
		({ species, chromosome, assembly, ...query }) => ({
			path: `/info/assembly/${segment(species)}/${segment(chromosome)}`,
			assembly,
			query,
		}),
	),
	'species.listBiotypes': operation(
		'List the biotypes of genes and transcripts in a species, such as protein_coding.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
		}),
		Biotype.array(),
		({ species }) => ({ path: `/info/biotypes/${segment(species)}` }),
	),
	'species.listDatabases': operation(
		'List the outside databases that Ensembl links to for a species.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			filter: words
				.optional()
				.describe('Only names like this one. % stands for any text.'),
		}),
		Database.array(),
		({ species, ...query }) => ({
			path: `/info/external_dbs/${segment(species)}`,
			query,
		}),
	),
	'species.listVariantSources': operation(
		'List the sources of variants for a species, such as dbSNP and ClinVar.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			filter: words.optional().describe('Only this source.'),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		VariantSource.array(),
		({ species, assembly, ...query }) => ({
			path: `/info/variation/${segment(species)}`,
			assembly,
			query,
		}),
	),
	'species.listPopulations': operation(
		'List the populations with variant data for a species.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			filter: z
				.enum(['LD'])
				.optional()
				.describe(
					'LD returns only the populations that the linkage operations take. Leave it out for all of them, which is a long list.',
				),
			assembly: assembly
				.optional()
				.describe(
					'GRCh37 asks the older human genome. The default is the current one, GRCh38.',
				),
		}),
		Population.array(),
		({ species, assembly, ...query }) => ({
			path: `/info/variation/populations/${segment(species)}`,
			assembly,
			query,
		}),
	),
	'reference.listConsequences': operation(
		'List every effect that a variant can have, with its Sequence Ontology ID.',
		z.strictObject({
			rank: z
				.boolean()
				.optional()
				.describe('Add how severe each is, 1 for the most severe.'),
		}),
		ConsequenceType.array(),
		({ ...query }) => ({ path: '/info/variation/consequence_types', query }),
	),
	'reference.listCompareMethods': operation(
		'List the methods used to compare genomes and genes.',
		z.strictObject({
			class: words
				.optional()
				.describe('Only this class, such as GenomicAlign or Homology.'),
		}),
		z.record(z.string(), z.string().array()),
		({ ...query }) => ({ path: '/info/compara/methods', query }),
	),
	'reference.listSpeciesSets': operation(
		'List the groups of species that were compared with one method.',
		z.strictObject({
			method: words.describe(
				'Name of the method, from reference.listCompareMethods, such as EPO.',
			),
		}),
		SpeciesSet.array(),
		({ method }) => ({ path: `/info/compara/species_sets/${segment(method)}` }),
	),
	'reference.getRelease': operation(
		'Read which Ensembl data release the service uses now.',
		z.strictObject({}),
		Release,
		() => ({ path: '/info/data' }),
	),
};

export const ensemblEndpoints = {
	genes: {
		lookup: operations['genes.lookup'].endpoint,
		lookupMany: operations['genes.lookupMany'].endpoint,
		findBySymbol: operations['genes.findBySymbol'].endpoint,
		findManyBySymbol: operations['genes.findManyBySymbol'].endpoint,
		listReferences: operations['genes.listReferences'].endpoint,
		findByReference: operations['genes.findByReference'].endpoint,
		searchReferences: operations['genes.searchReferences'].endpoint,
		getLatestVersion: operations['genes.getLatestVersion'].endpoint,
		getLatestVersions: operations['genes.getLatestVersions'].endpoint,
		listPhenotypes: operations['genes.listPhenotypes'].endpoint,
	},
	sequences: {
		get: operations['sequences.get'].endpoint,
		getMany: operations['sequences.getMany'].endpoint,
		getRegion: operations['sequences.getRegion'].endpoint,
		getRegions: operations['sequences.getRegions'].endpoint,
	},
	regions: {
		listFeatures: operations['regions.listFeatures'].endpoint,
		listFeaturesAt: operations['regions.listFeaturesAt'].endpoint,
		listProteinFeatures: operations['regions.listProteinFeatures'].endpoint,
		listPhenotypes: operations['regions.listPhenotypes'].endpoint,
		getAlignment: operations['regions.getAlignment'].endpoint,
	},
	coordinates: {
		convertAssembly: operations['coordinates.convertAssembly'].endpoint,
		fromCdna: operations['coordinates.fromCdna'].endpoint,
		fromCds: operations['coordinates.fromCds'].endpoint,
		fromProtein: operations['coordinates.fromProtein'].endpoint,
	},
	variants: {
		get: operations['variants.get'].endpoint,
		getMany: operations['variants.getMany'].endpoint,
		listByPubmedId: operations['variants.listByPubmedId'].endpoint,
		listByPmcId: operations['variants.listByPmcId'].endpoint,
		convertNames: operations['variants.convertNames'].endpoint,
		predictByHgvs: operations['variants.predictByHgvs'].endpoint,
		predictById: operations['variants.predictById'].endpoint,
		predictByPosition: operations['variants.predictByPosition'].endpoint,
	},
	linkage: {
		listAround: operations['linkage.listAround'].endpoint,
		getPair: operations['linkage.getPair'].endpoint,
		listInRegion: operations['linkage.listInRegion'].endpoint,
	},
	phenotypes: {
		listByTerm: operations['phenotypes.listByTerm'].endpoint,
		listByAccession: operations['phenotypes.listByAccession'].endpoint,
	},
	homology: {
		listByGene: operations['homology.listByGene'].endpoint,
		listBySymbol: operations['homology.listBySymbol'].endpoint,
	},
	geneTrees: {
		get: operations['geneTrees.get'].endpoint,
		getByGene: operations['geneTrees.getByGene'].endpoint,
		getBySymbol: operations['geneTrees.getBySymbol'].endpoint,
	},
	regulation: {
		getBindingMatrix: operations['regulation.getBindingMatrix'].endpoint,
		listHaplotypes: operations['regulation.listHaplotypes'].endpoint,
	},
	ontologies: {
		getTerm: operations['ontologies.getTerm'].endpoint,
		findTerms: operations['ontologies.findTerms'].endpoint,
		listAncestors: operations['ontologies.listAncestors'].endpoint,
		listDescendants: operations['ontologies.listDescendants'].endpoint,
	},
	taxonomy: {
		get: operations['taxonomy.get'].endpoint,
		listAncestors: operations['taxonomy.listAncestors'].endpoint,
		find: operations['taxonomy.find'].endpoint,
	},
	species: {
		list: operations['species.list'].endpoint,
		getGenome: operations['species.getGenome'].endpoint,
		findGenomesByTaxon: operations['species.findGenomesByTaxon'].endpoint,
		findGenomeByAssembly: operations['species.findGenomeByAssembly'].endpoint,
		getAssembly: operations['species.getAssembly'].endpoint,
		getChromosome: operations['species.getChromosome'].endpoint,
		listBiotypes: operations['species.listBiotypes'].endpoint,
		listDatabases: operations['species.listDatabases'].endpoint,
		listVariantSources: operations['species.listVariantSources'].endpoint,
		listPopulations: operations['species.listPopulations'].endpoint,
	},
	reference: {
		listConsequences: operations['reference.listConsequences'].endpoint,
		listCompareMethods: operations['reference.listCompareMethods'].endpoint,
		listSpeciesSets: operations['reference.listSpeciesSets'].endpoint,
		getRelease: operations['reference.getRelease'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type EnsemblEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type EnsemblEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const ensemblEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const ensemblEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const ensemblEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const ensemblEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
