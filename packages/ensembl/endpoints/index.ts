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

/** Why a list may be empty. */
const note = z.string().optional();
const names = z.string().array().default([]);
const words = z.string().trim().min(1);
const version = words.refine(
	(name) => !/^hg\d+$/i.test(name),
	'use GRCh37 for hg19 and GRCh38 for hg38',
);
/** VEP reads other forms too, but in this one the reference allele can be compared with the genome. */
const position = z
	.string()
	.trim()
	.regex(
		/^[\w.]+\s+[1-9]\d*\s+\S+\s+[ACGTN]+\s+[ACGTN,*]+(?:\s+\S+){0,3}$/i,
		'write chromosome, start, ID or a dot, reference allele and new allele, such as 21 25587758 . G A',
	)
	.transform((text) => text.replace(/\s+/g, ' '));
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
/** How many bases a place such as X:100-200 has. */
function basesIn(place: string) {
	const [, start, end] = /:(\d+)(?:-|\.\.)(\d+)/.exec(place) ?? [];
	return Number(end) - Number(start) + 1;
}
/** The place and the bases that each variant says are in the genome. */
const referencesOf = (variants: string[]) =>
	variants.map((variant) => {
		const [chromosome, start, , bases = ''] = variant.split(' ');
		return {
			variant,
			place: `${chromosome}:${start}-${Number(start) + bases.length - 1}`,
			bases: bases.toUpperCase(),
		};
	});
type Variants = {
	results: Record<string, z.output<typeof Variant> | null>;
	missing: string[];
	renamed: Record<string, string>;
};
/** A merged rs ID comes back only under its new ID, which has the old one as a synonym. */
function withRenamed<T extends Variants>(
	reply: T,
	{ ids }: { ids: string[] },
): T {
	const renamed: Record<string, string> = {};
	const missing: string[] = [];
	for (const id of ids) {
		if (reply.results[id]) continue;
		const now = Object.entries(reply.results).find(([, found]) =>
			found?.synonyms?.includes(id),
		)?.[0];
		if (now) renamed[id] = now;
		else missing.push(id);
	}
	return { ...reply, renamed, missing };
}
/** The names that the variant effect predictor gives these inputs. */
const extras = (effects: Record<string, boolean | undefined>) =>
	Object.fromEntries(
		Object.entries(effects).map(([name, on]) => [
			name === 'alpha_missense' ? 'AlphaMissense' : name,
			on || undefined,
		]),
	);

const operations = {
	'genes.lookup': operation(
		'Read what an Ensembl ID stands for: gene, transcript, exon or protein, with its name, place and biotype.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript, exon or protein, such as ENSG00000157764. Leave out the version at the end, such as .16.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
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
		'Read up to 1000 Ensembl IDs at once. `missing` holds the IDs that came back without a record.',
		z.strictObject({
			ids: stableId
				.array()
				.min(1)
				.max(1000)
				.describe('Ensembl IDs without the version at the end.'),
			expand: z
				.boolean()
				.optional()
				.describe(
					'Include the transcripts, exons and protein of a gene. The default is false.',
				),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({
			results: z.record(z.string(), Feature.nullable()),
			missing: names,
		}),
		({ ids, assembly, ...query }) => ({
			path: '/lookup/id',
			assembly,
			query,
			body: { ids },
			wrap: 'results',
		}),
		(reply, { ids }) => ({
			...reply,
			missing: ids.filter((id) => !reply.results[id]),
		}),
	),
	'genes.findBySymbol': operation(
		'Find a gene by its current official name in one species, such as TP53. For an older name or a synonym such as p53, use genes.findByReference.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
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
		'Find up to 1000 genes by their current official names in one species. `missing` holds the names that were not found: genes.findByReference finds synonyms.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({
			results: z.record(z.string(), Feature.nullable()),
			missing: names,
		}),
		({ species, symbols, assembly, ...query }) => ({
			path: `/lookup/symbol/${segment(species)}`,
			assembly,
			query,
			body: { symbols },
			wrap: 'results',
		}),
		(reply, { symbols }) => ({
			...reply,
			missing: symbols.filter((symbol) => !reply.results[symbol]),
		}),
	),
	'genes.listReferences': operation(
		'List the records of other databases for a gene, transcript or protein, such as HGNC, UniProt or NCBI Gene.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript or protein, such as ENSG00000157764. Leave out the version at the end, such as .16.',
			),
			all_levels: z
				.boolean()
				.optional()
				.describe(
					'Also list the records of the transcripts and proteins of a gene. Without it only those of the ID itself.',
				),
			external_db: words
				.optional()
				.describe(
					'Only this database, such as HGNC or Uniprot_gn, as species.listDatabases writes it.',
				),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Reference.array(), note }),
		({ id, assembly, ...query }) => ({
			path: `/xrefs/id/${segment(id)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No record is listed. Without all_levels only records of the ID itself are listed, and external_db has to be a name from species.listDatabases.',
					}
				: reply,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Link.array(), note }),
		({ species, symbol, assembly, ...query }) => ({
			path: `/xrefs/symbol/${segment(species)}/${segment(symbol)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Nothing is linked to this name in this species. Check the spelling and external_db.',
					}
				: reply,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Reference.array(), note }),
		({ species, name, assembly, ...query }) => ({
			path: `/xrefs/name/${segment(species)}/${segment(name)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No other database has this name for the species. Check the spelling and external_db.',
					}
				: reply,
	),
	'genes.getLatestVersion': operation(
		'Read the latest version of an Ensembl ID, whether it is still in use, and what may replace it.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript or protein, such as ENSG00000157764. Leave out the version at the end, such as .16.',
			),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		ArchivedId,
		({ id, assembly }) => ({ path: `/archive/id/${segment(id)}`, assembly }),
	),
	'genes.getLatestVersions': operation(
		'Read the latest version of up to 1000 Ensembl IDs. `missing` holds the IDs that Ensembl does not know.',
		z.strictObject({
			ids: stableId.array().min(1).max(1000).describe('Ensembl IDs.'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: ArchivedId.array(), missing: names }),
		({ ids, assembly }) => ({
			path: '/archive/id',
			assembly,
			body: { id: ids },
			wrap: 'results',
		}),
		(reply, { ids }) => ({
			...reply,
			missing: ids.filter(
				(id) => !reply.results.some((found) => found.id === id.split('.')[0]),
			),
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Phenotype.array(), note }),
		({ species, gene, assembly, ...query }) => ({
			path: `/phenotype/gene/${segment(species)}/${segment(gene)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No phenotype is linked to the gene itself. include_associated adds the phenotypes of its variants. The name has to be the current official one.',
					}
				: reply,
	),
	'sequences.get': operation(
		'Read the sequence of a gene, transcript, exon or protein.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript, exon or protein, such as ENSP00000493543. Leave out the version at the end, such as .16.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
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
		'Read the sequences of up to 50 IDs. `missing` holds the IDs without a sequence of this type.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Sequence.array(), missing: names }),
		({ ids, assembly, ...query }) => ({
			path: '/sequence/id',
			assembly,
			query,
			body: { ids },
			wrap: 'results',
		}),
		(reply, { ids }) => ({
			...reply,
			missing: ids.filter(
				(id) => !reply.results.some((found) => found.query === id),
			),
		}),
	),
	'sequences.getRegion': operation(
		'Read the DNA of a place in the genome, on the forward strand unless the region ends in :-1. sequences.get reads a gene on its own strand instead. Human positions are on GRCh38 unless assembly says GRCh37. `note` says when the end of the chromosome cut the sequence short.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		Sequence.extend({ note }),
		({ species, region, assembly, ...query }) => ({
			path: `/sequence/region/${segment(species)}/${segment(region)}`,
			assembly,
			query,
		}),
		(reply, { region, expand_5prime = 0, expand_3prime = 0 }) => {
			const got = reply.seq?.length ?? 0;
			return got < basesIn(region) + expand_5prime + expand_3prime
				? {
						...reply,
						note: `The end of the chromosome cut this short: ${got} bases came back. The id says which.`,
					}
				: reply;
		},
	),
	'sequences.getRegions': operation(
		'Read the DNA of up to 50 places in the genome of one species, on the forward strand unless a region ends in :-1. Human positions are on GRCh38 unless assembly says GRCh37. `missing` holds the places that do not exist, and `cut` the ones that go past the end of a chromosome.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Sequence.array(), missing: names, cut: names }),
		({ species, regions, assembly, ...query }) => ({
			path: `/sequence/region/${segment(species)}`,
			assembly,
			query,
			body: { regions },
			wrap: 'results',
		}),
		(reply, { regions }) => ({
			...reply,
			missing: regions.filter(
				(region) => !reply.results.some((found) => found.query === region),
			),
			cut: regions.filter((region) =>
				reply.results.some(
					(found) =>
						found.query === region &&
						(found.seq?.length ?? 0) < basesIn(region),
				),
			),
		}),
	),
	'regions.listFeatures': operation(
		'List genes, transcripts, variants, regulatory elements and other features in a place in the genome. Human positions are on GRCh38 unless assembly says GRCh37.',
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
					'Only genes or transcripts of this biotype, in the exact form of species.listBiotypes, such as protein_coding.',
				),
			consequence: words
				.optional()
				.describe(
					'Only variants with this effect, as the exact Sequence Ontology term, such as missense_variant or SO:0001583. reference.listConsequences has them.',
				),
			variant_set: words
				.optional()
				.describe('Only variants in this set, such as ClinVar or 1kg_3.'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: RegionFeature.array(), note }),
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
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Nothing is listed here. biotype and consequence have to be the exact term, such as protein_coding or missense_variant, and the position has to be on the assembly that was asked.',
					}
				: reply,
	),
	'regions.listFeaturesAt': operation(
		'List features that overlap a gene, transcript or other Ensembl ID.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the gene, transcript or exon, such as ENSG00000157764. Leave out the version at the end, such as .16.',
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
					'Only genes or transcripts of this biotype, in the exact form of species.listBiotypes, such as protein_coding.',
				),
			consequence: words
				.optional()
				.describe(
					'Only variants with this effect, as the exact Sequence Ontology term, such as missense_variant or SO:0001583. reference.listConsequences has them.',
				),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: RegionFeature.array(), note }),
		({ id, assembly, features, biotype, consequence }) => ({
			path: `/overlap/id/${segment(id)}`,
			assembly,
			query: { feature: features, biotype, so_term: consequence },
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Nothing is listed here. biotype and consequence have to be the exact term, such as protein_coding or missense_variant.',
					}
				: reply,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: ProteinFeature.array(), note }),
		({ id, assembly, ...query }) => ({
			path: `/overlap/translation/${segment(id)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Nothing is listed. type has to be the exact name, such as Pfam or missense_variant.',
					}
				: reply,
	),
	'regions.listPhenotypes': operation(
		'List phenotypes and diseases linked to variants and genes in a place in the genome. Human positions are on GRCh38 unless assembly says GRCh37.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: RegionPhenotypes.array(), note }),
		({ species, region, assembly, ...query }) => ({
			path: `/phenotype/region/${segment(species)}/${segment(region)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No phenotype is linked to this place. Check that the position is on the assembly that was asked.',
					}
				: reply,
	),
	'regions.getAlignment': operation(
		'Compare a place in the genome with other species: aligned sequences in blocks. Human positions are on GRCh38.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			region: region.describe(
				'Place in the genome, as chromosome:start-end, such as 2:106040000-106040050. At most 10 million bases.',
			),
			species_set_group: z
				.enum([
					'mammals',
					'primates',
					'amniotes',
					'fish',
					'sauropsids',
					'murinae',
				])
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
		z.looseObject({ results: AlignmentBlock.array(), note }),
		({ species, region, ...query }) => ({
			path: `/alignment/region/${segment(species)}/${segment(region)}`,
			query,
			wrap: 'results',
		}),
	),
	'coordinates.convertAssembly': operation(
		'Convert a place from one version of a genome to another, such as GRCh37 to GRCh38. Parts without a match in the other version are left out, so compare `original` with what you asked for.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			from: version.describe(
				'Version the place is given in, such as GRCh37, which is hg19.',
			),
			region: strandedRegion.describe('Place, as chromosome:start-end.'),
			to: version.describe(
				'Version to convert to, such as GRCh38, which is hg38.',
			),
		}),
		AssemblyMappings.extend({ note }),
		({ species, from, region, to }) => ({
			path: `/map/${segment(species)}/${segment(from)}/${segment(region)}/${segment(to)}`,
		}),
		(reply) =>
			reply.mappings?.length === 0
				? {
						...reply,
						note: 'This place has no match in the other version of the genome.',
					}
				: reply,
	),
	'coordinates.fromCdna': operation(
		'Convert positions in the transcript to positions in the genome, for human on GRCh38 unless assembly says GRCh37. A row with gap 1 is not a place in the genome: its numbers are the ones you sent.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the transcript, such as ENST00000288602. Leave out the version at the end, such as .16.',
			),
			range: z
				.string()
				.trim()
				.regex(/^\d+-\d+$/, 'use positions such as 100-300, or 5-5 for one')
				.describe('First and last position, such as 100-300, or 5-5 for one.'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		Mappings.extend({ note }),
		({ id, range, assembly }) => ({
			path: `/map/cdna/${segment(id)}/${segment(range)}`,
			assembly,
		}),
		(reply) =>
			reply.mappings?.some((row) => Number(row.gap) === 1)
				? {
						...reply,
						note: 'Rows with gap 1 lie outside the sequence. Their numbers are the ones you sent, not places in the genome.',
					}
				: reply,
	),
	'coordinates.fromCds': operation(
		'Convert positions in the coding part of a transcript to positions in the genome, for human on GRCh38 unless assembly says GRCh37. A row with gap 1 is not a place in the genome: its numbers are the ones you sent.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the transcript, such as ENST00000288602. Leave out the version at the end, such as .16.',
			),
			range: z
				.string()
				.trim()
				.regex(/^\d+-\d+$/, 'use positions such as 100-300, or 5-5 for one')
				.describe('First and last position, such as 1-1000, or 5-5 for one.'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		Mappings.extend({ note }),
		({ id, range, assembly }) => ({
			path: `/map/cds/${segment(id)}/${segment(range)}`,
			assembly,
		}),
		(reply) =>
			reply.mappings?.some((row) => Number(row.gap) === 1)
				? {
						...reply,
						note: 'Rows with gap 1 lie outside the sequence. Their numbers are the ones you sent, not places in the genome.',
					}
				: reply,
	),
	'coordinates.fromProtein': operation(
		'Convert positions in a protein to positions in the genome, for human on GRCh38 unless assembly says GRCh37. A row with gap 1 is not a place in the genome: its numbers are the ones you sent.',
		z.strictObject({
			id: stableId.describe(
				'Ensembl ID of the protein, such as ENSP00000288602. Leave out the version at the end, such as .16.',
			),
			range: z
				.string()
				.trim()
				.regex(/^\d+-\d+$/, 'use positions such as 100-300, or 5-5 for one')
				.describe('First and last position, such as 100-300, or 5-5 for one.'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		Mappings.extend({ note }),
		({ id, range, assembly }) => ({
			path: `/map/translation/${segment(id)}/${segment(range)}`,
			assembly,
		}),
		(reply) =>
			reply.mappings?.some((row) => Number(row.gap) === 1)
				? {
						...reply,
						note: 'Rows with gap 1 lie outside the sequence. Their numbers are the ones you sent, not places in the genome.',
					}
				: reply,
	),
	'variants.get': operation(
		'Read a known variant: alleles, place, worst effect, frequency, clinical significance and synonyms. An rs ID that was merged into another comes back under the new one, with the old one in `synonyms`. Human positions are on GRCh38 unless assembly says GRCh37.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: words.describe(
				'ID of the variant, such as rs1042779, COSV or a ClinVar ID. An rs ID that was merged leads to the new one.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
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
		'Read up to 200 known variants of one species. An rs ID that was merged comes back under its new ID, and `renamed` says which. `missing` holds the IDs that Ensembl does not know. Human positions are on GRCh38 unless assembly says GRCh37.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({
			results: z.record(z.string(), Variant.nullable()),
			missing: names,
			renamed: z.record(z.string(), z.string()).default({}),
		}),
		({ species, ids, assembly, ...query }) => ({
			path: `/variation/${segment(species)}`,
			assembly,
			query,
			body: { ids },
			wrap: 'results',
		}),
		withRenamed,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Variant.array(), note }),
		({ species, pmid, assembly }) => ({
			path: `/variation/${segment(species)}/pmid/${segment(pmid)}`,
			assembly,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Ensembl links no variant to this paper. That does not mean that the paper names none.',
					}
				: reply,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Variant.array(), note }),
		({ species, pmcid, assembly }) => ({
			path: `/variation/${segment(species)}/pmcid/${segment(pmcid)}`,
			assembly,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Ensembl links no variant to this paper. That does not mean that the paper names none.',
					}
				: reply,
	),
	'variants.convertNames': operation(
		'Turn variant IDs, HGVS or SPDI names into every other name for the same variants. Up to 200 at a time. `missing` holds the names that could not be read. If none can be read, the call fails with the reason. Human positions are on GRCh38 unless assembly says GRCh37.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({
			results: z
				.record(z.string(), z.union([VariantNames, z.string().array()]))
				.array(),
			missing: names,
		}),
		({ species, ids, assembly, ...query }) => ({
			path: `/variant_recoder/${segment(species)}`,
			assembly,
			query: {
				...query,
				vcf_string:
					query.fields
						?.split(',')
						.some((name) => name.trim() === 'vcf_string') || undefined,
			},
			body: { ids },
			wrap: 'results',
		}),
		(reply, { ids }) => {
			const read = new Set(
				reply.results.flatMap((alleles) =>
					Object.values(alleles).flatMap((names) =>
						Array.isArray(names) ? [] : (names.input ?? []),
					),
				),
			);
			return { ...reply, missing: ids.filter((id) => !read.has(id)) };
		},
	),
	'variants.predictByHgvs': operation(
		'Predict what variants do to genes and proteins, from their HGVS names. Up to 200 at a time. `missing` holds the names that could not be read, or whose reference base is not the one in the genome. If no name can be used, the call fails with the reason. Human names with a chromosome are on GRCh38 unless assembly says GRCh37.',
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
				.describe('Include AlphaMissense scores (CC BY 4.0).'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Prediction.array(), missing: names }),
		({ species, notations, assembly, ...effects }) => ({
			path: `/vep/${segment(species)}/hgvs`,
			assembly,
			query: extras(effects),
			body: { hgvs_notations: notations },
			wrap: 'results',
		}),
		(reply, { notations }) => ({
			...reply,
			missing: notations.filter(
				(name) => !reply.results.some((found) => found.input === name),
			),
		}),
	),
	'variants.predictById': operation(
		'Predict what known variants do to genes and proteins, from their IDs. Up to 200 at a time. `missing` holds the IDs that Ensembl does not know. If it knows none, the call fails.',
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
				.describe('Include AlphaMissense scores (CC BY 4.0).'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Prediction.array(), missing: names }),
		({ species, ids, assembly, ...effects }) => ({
			path: `/vep/${segment(species)}/id`,
			assembly,
			query: extras(effects),
			body: { ids },
			wrap: 'results',
		}),
		(reply, { ids }) => ({
			...reply,
			missing: ids.filter(
				(id) => !reply.results.some((found) => found.input === id),
			),
		}),
	),
	'variants.predictByPosition': operation(
		'Predict what variants do to genes and proteins, from their place and alleles. Up to 200 at a time. Human positions are on GRCh38 unless assembly says GRCh37. `missing` holds the variants without an answer, such as those at a place that does not exist. The plugin compares the reference allele with the genome: `wrong_reference` holds the variants where it differs, which mostly means that the position is from the other assembly, and no effect is given for them.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			variants: position
				.array()
				.min(1)
				.max(200)
				.describe(
					'Each as chromosome, start, ID or a dot, reference allele and new allele, such as 21 25587758 rs116645811 G A.',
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
				.describe('Include AlphaMissense scores (CC BY 4.0).'),
			assembly: assembly
				.optional()
				.describe(
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({
			results: Prediction.array(),
			missing: names,
			wrong_reference: names,
		}),
		({ species, variants, assembly, ...effects }) => ({
			path: `/vep/${segment(species)}/region`,
			assembly,
			query: extras(effects),
			body: { variants },
			check: referencesOf(variants),
			wrap: 'results',
		}),
		(reply, { variants }) => ({
			...reply,
			missing: variants.filter(
				(variant) =>
					!reply.wrong_reference.includes(variant) &&
					!reply.results.some((found) => found.input === variant),
			),
		}),
	),
	'linkage.listAround': operation(
		'List variants that are inherited together with one variant in a population. An empty list does not mean that nothing is linked.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: words.describe(
				'ID of the variant, such as rs1042779, COSV or a ClinVar ID. An rs ID that was merged leads to the new one.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: LinkedPair.array(), note }),
		({ species, id, population, assembly, ...query }) => ({
			path: `/ld/${segment(species)}/${segment(id)}/${segment(population)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Ensembl gives no pair. That does not mean that nothing is linked: a variant may have no data in this population, sit on another chromosome, or be below r2 or d_prime. species.listPopulations with LD has the populations.',
					}
				: reply,
	),
	'linkage.getPair': operation(
		'Read how strongly two variants are inherited together. An empty list does not mean that they are not linked.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: LinkedPair.array(), note }),
		({ species, id1, id2, assembly, population, r2, d_prime }) => ({
			path: `/ld/${segment(species)}/pairwise/${segment(id1)}/${segment(id2)}`,
			assembly,
			query: { population_name: population, r2, d_prime },
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Ensembl gives no pair. That does not mean that nothing is linked: a variant may have no data in this population, sit on another chromosome, or be below r2 or d_prime. species.listPopulations with LD has the populations.',
					}
				: reply,
	),
	'linkage.listInRegion': operation(
		'List pairs of variants in a place in the genome that are inherited together. Human positions are on GRCh38 unless assembly says GRCh37. An empty list does not mean that nothing is linked.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: LinkedPair.array(), note }),
		({ species, region, population, assembly, ...query }) => ({
			path: `/ld/${segment(species)}/region/${segment(region)}/${segment(population)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Ensembl gives no pair. That does not mean that nothing is linked: a variant may have no data in this population, sit on another chromosome, or be below r2 or d_prime. species.listPopulations with LD has the populations.',
					}
				: reply,
	),
	'phenotypes.listByTerm': operation(
		'List variants and genes linked to a phenotype or disease, by the name of a phenotype or disease. The whole name has to match, as Ensembl writes it: coffee finds nothing. ontologies.findTerms has names and IDs, and phenotypes.listByAccession takes an ID. A common disease can take longer than a minute.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Phenotype.array(), note }),
		({ species, term, assembly, ...query }) => ({
			path: `/phenotype/term/${segment(species)}/${segment(term)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Nothing is listed. The whole name has to match, as Ensembl writes it. Find it with ontologies.findTerms, or use phenotypes.listByAccession.',
					}
				: reply,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Phenotype.array(), note }),
		({ species, accession, assembly, ...query }) => ({
			path: `/phenotype/accession/${segment(species)}/${segment(accession)}`,
			assembly,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'Nothing is listed. Ensembl says the same for an ID that does not exist. ontologies.findTerms has the IDs, and include_children adds narrower terms.',
					}
				: reply,
	),
	'homology.listByGene': operation(
		'List related genes in the same or in other species, by the ID of a gene.',
		z.strictObject({
			species: species.describe(
				'Species, as homo_sapiens or an alias such as human or mouse. species.list has them all.',
			),
			id: stableId.describe(
				'Ensembl ID of the gene, such as ENSG00000157764. Leave out the version at the end, such as .16.',
			),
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
			id: stableId.describe(
				'Ensembl ID of the gene, such as ENSG00000157764. Leave out the version at the end, such as .16.',
			),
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
				'Ensembl ID of the transcript, such as ENST00000288602. Leave out the version at the end, such as .16.',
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
		z.looseObject({ results: Term.array(), note }),
		({ name, ...query }) => ({
			path: `/ontology/name/${segment(name)}`,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No term has this whole name. Put % where any text may stand, such as %coffee%.',
					}
				: reply,
	),
	'ontologies.listAncestors': operation(
		'List all broader terms above an ontology term, up to the root.',
		z.strictObject({
			id: term.describe('ID of the term, such as GO:0005667.'),
			ontology: words.optional().describe('Only this ontology, such as GO.'),
		}),
		z.looseObject({ results: Term.array(), note }),
		({ id, ...query }) => ({
			/* Ensembl uses these two names the other way round. */ path: `/ontology/descendants/${segment(id)}`,
			query,
			wrap: 'results',
		}),
	),
	'ontologies.listDescendants': operation(
		'List all narrower terms below an ontology term, at every level. ontologies.getTerm has only the ones right below.',
		z.strictObject({
			id: term.describe('ID of the term, such as GO:0005667.'),
			ontology: words.optional().describe('Only this ontology, such as GO.'),
		}),
		z.looseObject({ results: Term.array(), note }),
		({ id, ...query }) => ({
			/* Ensembl uses these two names the other way round. */ path: `/ontology/ancestors/${segment(id)}`,
			query,
			wrap: 'results',
		}),
	),
	'taxonomy.get': operation(
		'Read a taxon: scientific and common names, parent and children.',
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
		z.looseObject({ results: Taxon.array(), note }),
		({ id }) => ({
			path: `/taxonomy/classification/${segment(id)}`,
			wrap: 'results',
		}),
	),
	'taxonomy.find': operation(
		'Find a taxon by a common name.',
		z.strictObject({
			name: words.describe(
				'Common name, such as human. % stands for any text.',
			),
		}),
		z.looseObject({ results: Taxon.array(), note }),
		({ name }) => ({
			path: `/taxonomy/name/${segment(name)}`,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No taxon has this whole common name. Put % where any text may stand, such as %zebrafish%.',
					}
				: reply,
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
		z.looseObject({ results: Genome.array(), note }),
		({ taxon }) => ({
			path: `/info/genomes/taxonomy/${segment(taxon)}`,
			wrap: 'results',
		}),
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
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
		z.looseObject({ results: Biotype.array(), note }),
		({ species }) => ({
			path: `/info/biotypes/${segment(species)}`,
			wrap: 'results',
		}),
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
		z.looseObject({ results: Database.array(), note }),
		({ species, ...query }) => ({
			path: `/info/external_dbs/${segment(species)}`,
			query,
			wrap: 'results',
		}),
		(reply) =>
			reply.results.length === 0
				? {
						...reply,
						note: 'No database has this name. Put % where any text may stand, such as Uni%.',
					}
				: reply,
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: VariantSource.array(), note }),
		({ species, assembly, ...query }) => ({
			path: `/info/variation/${segment(species)}`,
			assembly,
			query,
			wrap: 'results',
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
					'For human only: GRCh37 (hg19) asks the older genome. The default is the current one, GRCh38.',
				),
		}),
		z.looseObject({ results: Population.array(), note }),
		({ species, assembly, ...query }) => ({
			path: `/info/variation/populations/${segment(species)}`,
			assembly,
			query,
			wrap: 'results',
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
		z.looseObject({ results: ConsequenceType.array(), note }),
		({ ...query }) => ({
			path: '/info/variation/consequence_types',
			query,
			wrap: 'results',
		}),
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
		z.looseObject({ results: SpeciesSet.array(), note }),
		({ method }) => ({
			path: `/info/compara/species_sets/${segment(method)}`,
			wrap: 'results',
		}),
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
// As above: each entry keeps its own ID.
export const ensemblEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
// As above: each entry keeps its own ID.
export const ensemblEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
// As above: each entry keeps its own ID.
export const ensemblEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
