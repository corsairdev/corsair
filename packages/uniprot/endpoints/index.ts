import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { segment } from '../client';
import { operation } from './operation';
import {
	Citation,
	Cluster,
	Database,
	Disease,
	Event,
	Exported,
	FieldGroups,
	Gene,
	JobStatus,
	Keyword,
	Location,
	listOf,
	Mapped,
	MappingFields,
	Member,
	Protein,
	Proteome,
	Publication,
	Rule,
	SequenceRecord,
	SequenceSource,
	Taxon,
	Version,
	VersionDiff,
} from './schemas';

const words = z.string().trim().min(1);
/** A small operator before a field:value term, outside quotes. UniProt reads it as a word, and then finds nothing or something else. */
const smallOperator = /(?:^|[\s)])(?:and|or|not)\s+\(*\w+:/;
const query = words.refine(
	(text) => !smallOperator.test(text.replace(/"(?:[^"\\]|\\.)*"/g, '""')),
	'write AND, OR and NOT in capitals',
);
const nothingFound = (reply: { total?: number | null }) =>
	reply.total === 0
		? 'UniProt found nothing. An unknown field gives an error, but an unknown value does not, so check the spelling of names and values before you say that there is none. All plain words have to match, and small and, or and not are read as words.'
		: undefined;
const names = z
	.string()
	.regex(/^[\w.-]+$/, 'use a field name such as accession')
	.array()
	.min(1);
const plainAccession = z
	.string()
	.trim()
	.toUpperCase()
	.regex(
		/^(?:[OPQ]\d[A-Z0-9]{3}\d|[A-NR-Z]\d(?:[A-Z][A-Z0-9]{2}\d){1,2})$/,
		'use a UniProt accession such as P05067',
	);
const isoform = z
	.string()
	.trim()
	.toUpperCase()
	.regex(
		/^(?:[OPQ]\d[A-Z0-9]{3}\d|[A-NR-Z]\d(?:[A-Z][A-Z0-9]{2}\d){1,2})(?:-\d{1,3})?$/,
		'use a UniProt accession such as P05067 or P05067-2',
	);
const accession = z
	.string()
	.trim()
	.toUpperCase()
	.regex(
		/^[A-Z0-9]{1,16}(?:_[A-Z0-9]{1,5}|-\d{1,3})?$/,
		'use an accession such as P05067 or an entry name such as A4_HUMAN',
	);
const paths = {
	proteins: 'uniprotkb',
	clusters: 'uniref',
	sequences: 'uniparc',
	proteomes: 'proteomes',
	genes: 'genecentric',
	taxonomy: 'taxonomy',
	keywords: 'keywords',
	locations: 'locations',
	diseases: 'diseases',
	citations: 'citations',
	databases: 'database',
	rules: 'unirule',
	automaticRules: 'arba',
};

const operations = {
	'proteins.search': operation(
		'Search proteins by name, gene, organism, function, disease, sequence length and many more fields. A full entry is about 35 KB, so name the fields you need.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as gene:APP AND organism_id:9606 AND reviewed:true. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as accession, protein_name, gene_names, organism_name, length or cc_function. fields.listReturn lists them.',
				),
			sort: z
				.string()
				.regex(
					/^\w+ (?:asc|desc)(?:, ?\w+ (?:asc|desc))*$/,
					'write a field and asc or desc, such as length desc',
				)
				.optional()
				.describe(
					'Order, such as length desc. The best match comes first without it.',
				),
			include_isoforms: z
				.boolean()
				.optional()
				.describe('Also search the isoforms of each protein.'),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Protein),
		(a) => ({
			path: '/uniprotkb/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				sort: a.sort,
				includeIsoform: a.include_isoforms,
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'proteins.get': operation(
		'Read one protein: names, gene, organism, function, features, diseases, references, links to other databases and sequence. An entry that was split or deleted comes back with entryType Inactive, the reason, and for a split one the new accessions in mergeDemergeTo. sequence.length counts amino acids, and molWeight is in daltons.',
		z.strictObject({
			accession: accession.describe(
				'UniProt accession such as P05067, an isoform such as P05067-2, or an entry name such as A4_HUMAN. The number of a merged entry returns the entry it became.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as protein_name, cc_function, ft_binding or sequence. fields.listReturn lists them.',
				),
		}),
		Protein,
		(a) => ({
			path: `/uniprotkb/${segment(a.accession)}`,
			query: { fields: a.fields?.join(',') },
		}),
	),
	'proteins.getMany': operation(
		'Read up to 1,000 proteins by accession. It returns 25 at a time unless you set size: follow next_cursor to the last page before you look for missing ones. Accessions that were merged, split or deleted are missing from the reply, and total still counts them, so then compare the accessions and read the missing ones with proteins.get.',
		z.strictObject({
			accessions: isoform
				.array()
				.min(1)
				.max(1000)
				.describe(
					'UniProt accessions, such as P05067, or P05067-2 for an isoform.',
				),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as accession, gene_names or length. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Protein),
		(a) => ({
			path: '/uniprotkb/accessions',
			query: {
				accessions: a.accessions.join(','),
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
	),
	'proteins.export': operation(
		'Search proteins and get the page as text: a table with the columns you name, sequences in FASTA, or a list of accessions.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as gene:APP AND reviewed:true. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			format: z
				.enum(['tsv', 'fasta', 'list', 'gff'])
				.default('tsv')
				.describe(
					'tsv is a table, fasta the sequences, list only accessions, gff the sequence features. The default is tsv.',
				),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as accession, gene_names or length, for tsv only. fields.listReturn lists them.',
				),
			sort: z
				.string()
				.regex(
					/^\w+ (?:asc|desc)(?:, ?\w+ (?:asc|desc))*$/,
					'write a field and asc or desc, such as length desc',
				)
				.optional()
				.describe(
					'Order, such as length desc. The best match comes first without it.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		Exported,
		({ format, fields, ...query }) => ({
			path: '/uniprotkb/search',
			query: {
				query: query.query,
				fields: fields?.join(','),
				sort: query.sort,
				size: query.size,
				cursor: query.cursor,
			},
			accept: `text/plain; format=${format}`,
		}),
		nothingFound,
	),
	'proteins.getFile': operation(
		'Download one protein as a FASTA, GFF or UniProt text file. An entry that was split or deleted has no file: proteins.get says why.',
		z.strictObject({
			accession: accession.describe(
				'UniProt accession such as P05067, an isoform such as P05067-2, or an entry name such as A4_HUMAN. The number of a merged entry returns the entry it became.',
			),
			format: z
				.enum(['fasta', 'gff', 'txt'])
				.default('fasta')
				.describe(
					'fasta is the sequence, gff the features on it, txt the whole entry. The default is fasta. A gff file with only its first line means that the entry has no features or is no longer active.',
				),
		}),
		FileOutputSchema,
		({ accession, format }) => ({
			path: `/uniprotkb/${segment(accession)}`,
			query: { format },
			file: `${accession}.${format}`,
		}),
	),
	'proteins.listPublications': operation(
		'List the publications about a protein, with what each one was used for.',
		z.strictObject({
			accession: plainAccession.describe('UniProt accession, such as P05067.'),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Publication),
		({ accession, ...query }) => ({
			path: `/uniprotkb/${segment(accession)}/publications`,
			query,
		}),
	),
	'proteins.listVersions': operation(
		'List the versions of a protein entry, newest first, with the release and date of each.',
		z.strictObject({
			accession: plainAccession.describe('UniProt accession, such as P05067.'),
		}),
		z.looseObject({ results: Version.array() }),
		({ accession }) => ({
			path: `/unisave/${segment(accession)}`,
			query: { format: 'json' },
		}),
	),
	'proteins.getVersion': operation(
		'Download an earlier version of a protein entry.',
		z.strictObject({
			accession: plainAccession.describe('UniProt accession, such as P05067.'),
			version: z
				.number()
				.int()
				.positive()
				.describe('Number from proteins.listVersions.'),
			format: z
				.enum(['fasta', 'txt'])
				.default('txt')
				.describe(
					'txt is the whole entry, fasta the sequence. The default is txt.',
				),
		}),
		FileOutputSchema,
		({ accession, version, format }) => ({
			path: `/unisave/${segment(accession)}`,
			query: { format, versions: version },
			file: `${accession}.${version}.${format}`,
		}),
	),
	'proteins.compareVersions': operation(
		'Compare two versions of a protein entry. Returns a diff and both texts.',
		z.strictObject({
			accession: plainAccession.describe('UniProt accession, such as P05067.'),
			from_version: z
				.number()
				.int()
				.positive()
				.describe('The earlier version.'),
			to_version: z.number().int().positive().describe('The later version.'),
		}),
		VersionDiff,
		(a) => ({
			path: `/unisave/${segment(a.accession)}/diff`,
			query: { version1: a.from_version, version2: a.to_version },
		}),
	),
	'proteins.getStatus': operation(
		'Read what happened to an accession: which ones it replaced, what it was merged into, or when and why it was deleted.',
		z.strictObject({
			accession: plainAccession.describe('UniProt accession, such as P05067.'),
		}),
		z.looseObject({ accession: z.string(), events: Event.array() }),
		({ accession }) => ({ path: `/unisave/${segment(accession)}/status` }),
	),
	'clusters.search': operation(
		'Search clusters of similar proteins (UniRef) at 100, 90 or 50 percent identity.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as name:insulin AND identity:0.9. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as id, name, count or length. fields.listReturn lists them.',
				),
			sort: z
				.string()
				.regex(
					/^\w+ (?:asc|desc)(?:, ?\w+ (?:asc|desc))*$/,
					'write a field and asc or desc, such as length desc',
				)
				.optional()
				.describe(
					'Order, such as count desc. The best match comes first without it.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Cluster),
		(a) => ({
			path: '/uniref/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				sort: a.sort,
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'clusters.get': operation(
		'Read one cluster of similar proteins, with its representative and the first members. Clusters are made anew with each release, so an old cluster ID may be gone: search with uniprot_id and the accession of a member.',
		z.strictObject({
			cluster_id: z
				.string()
				.regex(
					/^UniRef(?:100|90|50)_[\w-]+$/,
					'use a cluster ID such as UniRef90_P05067',
				)
				.describe('Cluster ID, such as UniRef90_P05067.'),
		}),
		Cluster,
		({ cluster_id }) => ({ path: `/uniref/${segment(cluster_id)}/light` }),
	),
	'clusters.listMembers': operation(
		'List every protein in a cluster.',
		z.strictObject({
			cluster_id: z
				.string()
				.regex(
					/^UniRef(?:100|90|50)_[\w-]+$/,
					'use a cluster ID such as UniRef90_P05067',
				)
				.describe('Cluster ID, such as UniRef90_P05067.'),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Member),
		({ cluster_id, ...query }) => ({
			path: `/uniref/${segment(cluster_id)}/members`,
			query,
		}),
	),
	'sequences.search': operation(
		'Search every known protein sequence (UniParc), also those that are deleted or in other databases.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as gene:APP AND organism_id:9606. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as upi, organism, length or gene. fields.listReturn lists them.',
				),
			sort: z
				.string()
				.regex(
					/^\w+ (?:asc|desc)(?:, ?\w+ (?:asc|desc))*$/,
					'write a field and asc or desc, such as length desc',
				)
				.optional()
				.describe(
					'Order, such as length desc. The best match comes first without it.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(SequenceRecord),
		(a) => ({
			path: '/uniparc/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				sort: a.sort,
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'sequences.get': operation(
		'Read one sequence with its length, checksum, domains and how many databases hold it.',
		z.strictObject({
			upi: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^UPI[0-9A-F]{10}$/, 'use a UniParc ID such as UPI000002DB1C')
				.describe('UniParc ID, such as UPI000002DB1C.'),
		}),
		SequenceRecord,
		({ upi }) => ({ path: `/uniparc/${segment(upi)}/light` }),
	),
	'sequences.listDatabases': operation(
		'List the database entries that hold a sequence.',
		z.strictObject({
			upi: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^UPI[0-9A-F]{10}$/, 'use a UniParc ID such as UPI000002DB1C')
				.describe('UniParc ID, such as UPI000002DB1C.'),
			active: z
				.boolean()
				.optional()
				.describe(
					'Only entries that still exist, or only those that are gone.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(SequenceSource),
		({ upi, ...query }) => ({
			path: `/uniparc/${segment(upi)}/databases`,
			query,
		}),
	),
	'proteomes.search': operation(
		'Search the sets of proteins that whole genomes make.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as organism_name:cerevisiae AND proteome_type:REFERENCE. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as upid, organism or protein_count. fields.listReturn lists them.',
				),
			sort: z
				.string()
				.regex(
					/^\w+ (?:asc|desc)(?:, ?\w+ (?:asc|desc))*$/,
					'write a field and asc or desc, such as length desc',
				)
				.optional()
				.describe(
					'Order, such as protein_count desc. The best match comes first without it.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Proteome),
		(a) => ({
			path: '/proteomes/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				sort: a.sort,
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'proteomes.get': operation(
		'Read one proteome: organism, genome assembly, chromosomes, number of proteins and completeness.',
		z.strictObject({
			proteome_id: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^UP\d{9}$/, 'use a proteome ID such as UP000005640')
				.describe('Proteome ID, such as UP000005640 for human.'),
		}),
		Proteome,
		({ proteome_id }) => ({ path: `/proteomes/${segment(proteome_id)}` }),
	),
	'genes.search': operation(
		'Search the genes of reference proteomes, each with its main protein and the related ones.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as gene:APP. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as accession, upid or gene. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Gene),
		(a) => ({
			path: '/genecentric/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'genes.get': operation(
		'Read the gene group of a protein: the main protein and the related ones.',
		z.strictObject({
			accession: plainAccession.describe('UniProt accession, such as P05067.'),
		}),
		Gene,
		({ accession }) => ({ path: `/genecentric/${segment(accession)}` }),
	),
	'genes.listInProteome': operation(
		'List the genes of a proteome, each with its proteins.',
		z.strictObject({
			proteome_id: z
				.string()
				.trim()
				.toUpperCase()
				.regex(/^UP\d{9}$/, 'use a proteome ID such as UP000005640')
				.describe('Proteome ID, such as UP000005640 for human.'),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Gene),
		({ proteome_id, ...query }) => ({
			path: `/genecentric/upid/${segment(proteome_id)}`,
			query,
		}),
	),
	'taxonomy.search': operation(
		'Search organisms and groups of organisms.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as scientific:"Danio rerio". A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as scientific_name, common_name or rank. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Taxon),
		(a) => ({
			path: '/taxonomy/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'taxonomy.get': operation(
		'Read one organism or group: names, rank, parents and number of proteins.',
		z.strictObject({
			taxon_id: z
				.number()
				.int()
				.positive()
				.describe('NCBI taxonomy ID, such as 9606 for human.'),
		}),
		Taxon,
		({ taxon_id }) => ({ path: `/taxonomy/${segment(taxon_id)}` }),
	),
	'keywords.search': operation(
		'Search the UniProt keywords for function, process, disease and more.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as name:kinase. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as id, name or definition. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Keyword),
		(a) => ({
			path: '/keywords/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'keywords.get': operation(
		'Read one keyword, with the ones above and below it.',
		z.strictObject({
			keyword_id: z
				.string()
				.trim()
				.regex(/^KW-\d{4}$/, 'use an ID such as KW-0002')
				.describe('Keyword ID, such as KW-0002.'),
		}),
		Keyword,
		({ keyword_id }) => ({ path: `/keywords/${segment(keyword_id)}` }),
	),
	'locations.search': operation(
		'Search places in the cell where proteins are found.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as name:membrane. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as id, name or definition. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Location),
		(a) => ({
			path: '/locations/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'locations.get': operation(
		'Read one place in the cell, with the ones it belongs to.',
		z.strictObject({
			location_id: z
				.string()
				.trim()
				.regex(/^SL-\d{4}$/, 'use an ID such as SL-0039')
				.describe('Location ID, such as SL-0039.'),
		}),
		Location,
		({ location_id }) => ({ path: `/locations/${segment(location_id)}` }),
	),
	'diseases.search': operation(
		'Search human diseases that involve proteins.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as name:alzheimer. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as id, name or definition. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Disease),
		(a) => ({
			path: '/diseases/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'diseases.get': operation(
		'Read one disease, with links to OMIM and other databases.',
		z.strictObject({
			disease_id: z
				.string()
				.trim()
				.regex(/^DI-\d{5}$/, 'use an ID such as DI-03673')
				.describe('Disease ID, such as DI-03673.'),
		}),
		Disease,
		({ disease_id }) => ({ path: `/diseases/${segment(disease_id)}` }),
	),
	'citations.search': operation(
		'Search the publications that UniProt cites or links.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as title:insulin AND author:sanger. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as id, title or authors. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Citation),
		(a) => ({
			path: '/citations/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'citations.get': operation(
		'Read one publication.',
		z.strictObject({
			citation_id: z
				.string()
				.trim()
				.regex(/^(?:CI-\w{1,13}|IND\d+|\d+)$/, 'use an ID such as 2881207')
				.describe('PubMed ID or UniProt citation ID, such as 2881207.'),
		}),
		Citation,
		({ citation_id }) => ({ path: `/citations/${segment(citation_id)}` }),
	),
	'databases.search': operation(
		'Search the databases that UniProt links to.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as category:"3D structure databases". A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as id, abbrev or name. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Database),
		(a) => ({
			path: '/database/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'databases.get': operation(
		'Read one database that UniProt links to.',
		z.strictObject({
			database_id: z
				.string()
				.trim()
				.regex(/^DB-\d{4}$/, 'use an ID such as DB-0070')
				.describe('Database ID, such as DB-0070.'),
		}),
		Database,
		({ database_id }) => ({ path: `/database/${segment(database_id)}` }),
	),
	'rules.search': operation(
		'Search the rules written by experts that annotate unreviewed proteins.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as taxonomy:bacteria. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as rule_id, taxonomic_scope or annotation_covered. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Rule),
		(a) => ({
			path: '/unirule/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'rules.get': operation(
		'Read one expert rule, with its conditions and what it adds.',
		z.strictObject({
			rule_id: z
				.string()
				.trim()
				.regex(/^UR\d{9}$/, 'use an ID such as UR000000032')
				.describe('Rule ID, such as UR000000032.'),
		}),
		Rule,
		({ rule_id }) => ({ path: `/unirule/${segment(rule_id)}` }),
	),
	'automaticRules.search': operation(
		'Search the rules made by machine learning (ARBA) that annotate unreviewed proteins.',
		z.strictObject({
			query: query.describe(
				'What to find. Plain words, or field:value joined with AND, OR and NOT in capitals, such as keyword:membrane. A small one before a field is refused, and anywhere else it is read as a word. * finds everything. fields.listSearch lists the fields.',
			),
			fields: names
				.optional()
				.describe(
					'Return only these parts, such as rule_id, taxonomic_scope or annotation_covered. fields.listReturn lists them.',
				),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		listOf(Rule),
		(a) => ({
			path: '/arba/search',
			query: {
				query: a.query,
				fields: a.fields?.join(','),
				size: a.size,
				cursor: a.cursor,
			},
		}),
		nothingFound,
	),
	'automaticRules.get': operation(
		'Read one machine-made rule, with its conditions and what it adds.',
		z.strictObject({
			rule_id: z
				.string()
				.trim()
				.regex(/^ARBA\d{8}$/, 'use an ID such as ARBA00000001')
				.describe('Rule ID, such as ARBA00000001.'),
		}),
		Rule,
		({ rule_id }) => ({ path: `/arba/${segment(rule_id)}` }),
	),
	'idMapping.run': operation(
		'Start translating IDs from one database to another, such as gene names to UniProt or UniProt to PDB. Returns a jobId. Then read idMapping.status until it is FINISHED, and idMapping.results.',
		z.strictObject({
			from: words.describe(
				'Database of your IDs, such as UniProtKB_AC-ID, Gene_Name or Ensembl. idMapping.listDatabases lists them.',
			),
			to: words.describe(
				'Database to translate to, such as UniProtKB, UniProtKB-Swiss-Prot, PDB or GeneID.',
			),
			ids: z
				.string()
				.trim()
				.regex(/^[^,\s]+$/, 'give one ID per item')
				.array()
				.min(1)
				.max(100000)
				.describe('The IDs, up to 100,000.'),
			taxon_id: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Only for gene names: the organism, such as 9606 for human. Without it a gene name is matched in every organism.',
				),
		}),
		z.looseObject({ jobId: z.string() }),
		({ from, to, ids, taxon_id }) => ({
			path: '/idmapping/run',
			form: {
				from,
				to,
				ids: ids.join(','),
				...(taxon_id !== undefined && { taxId: String(taxon_id) }),
			},
		}),
	),
	'idMapping.status': operation(
		'Check whether an ID mapping is finished.',
		z.strictObject({
			job_id: z
				.string()
				.regex(/^\w+$/, 'use the jobId from idMapping.run')
				.describe('jobId from idMapping.run.'),
		}),
		JobStatus,
		({ job_id }) => ({ path: `/idmapping/status/${segment(job_id)}` }),
	),
	'idMapping.results': operation(
		'Read the results of a finished ID mapping. failedIds holds the IDs without a match, also those that are misspelled or from another database than from.',
		z.strictObject({
			job_id: z
				.string()
				.regex(/^\w+$/, 'use the jobId from idMapping.run')
				.describe('jobId from idMapping.run.'),
			details: z
				.enum(['ids', 'uniprotkb', 'uniref', 'uniparc'])
				.default('ids')
				.describe(
					'ids returns pairs of IDs. The others return the full record as well, when the job translated to that database. The default is ids.',
				),
			fields: names
				.optional()
				.describe('With details, return only these parts of each record.'),
			size: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('How many results to return, up to 500. The default is 25.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the last reply, for the next page. Keep every other input the same.',
				),
		}),
		Mapped,
		({ job_id, details, fields, ...query }) => ({
			path: `/idmapping/${details === 'ids' ? '' : `${details}/`}results/${segment(job_id)}`,
			query: { ...query, fields: fields?.join(',') },
		}),
	),
	'idMapping.listDatabases': operation(
		'List the databases that IDs can be translated from and to. A pair works when the ruleId of the first names the second.',
		z.strictObject({}),
		MappingFields,
		() => ({ path: '/configure/idmapping/fields' }),
	),
	'fields.listSearch': operation(
		'List the fields a search can use, with examples. Large for proteins, so filter it in the script.',
		z.strictObject({
			collection: z
				.enum([
					'proteins',
					'clusters',
					'sequences',
					'proteomes',
					'genes',
					'taxonomy',
					'keywords',
					'locations',
					'diseases',
					'citations',
					'databases',
					'rules',
					'automaticRules',
				])
				.default('proteins')
				.describe('What you want to search. The default is proteins.'),
		}),
		FieldGroups,
		({ collection }) => ({
			path: `/configure/${paths[collection]}/search-fields`,
		}),
	),
	'fields.listReturn': operation(
		'List the names that fields takes, in groups. Large for proteins, so filter it in the script.',
		z.strictObject({
			collection: z
				.enum([
					'proteins',
					'clusters',
					'sequences',
					'proteomes',
					'genes',
					'taxonomy',
					'keywords',
					'locations',
					'diseases',
					'citations',
					'databases',
					'rules',
					'automaticRules',
				])
				.default('proteins')
				.describe('What you want to read. The default is proteins.'),
		}),
		FieldGroups,
		({ collection }) => ({
			path: `/configure/${paths[collection]}/result-fields`,
		}),
	),
};

export const uniprotEndpoints = {
	proteins: {
		search: operations['proteins.search'].endpoint,
		get: operations['proteins.get'].endpoint,
		getMany: operations['proteins.getMany'].endpoint,
		export: operations['proteins.export'].endpoint,
		getFile: operations['proteins.getFile'].endpoint,
		listPublications: operations['proteins.listPublications'].endpoint,
		listVersions: operations['proteins.listVersions'].endpoint,
		getVersion: operations['proteins.getVersion'].endpoint,
		compareVersions: operations['proteins.compareVersions'].endpoint,
		getStatus: operations['proteins.getStatus'].endpoint,
	},
	clusters: {
		search: operations['clusters.search'].endpoint,
		get: operations['clusters.get'].endpoint,
		listMembers: operations['clusters.listMembers'].endpoint,
	},
	sequences: {
		search: operations['sequences.search'].endpoint,
		get: operations['sequences.get'].endpoint,
		listDatabases: operations['sequences.listDatabases'].endpoint,
	},
	proteomes: {
		search: operations['proteomes.search'].endpoint,
		get: operations['proteomes.get'].endpoint,
	},
	genes: {
		search: operations['genes.search'].endpoint,
		get: operations['genes.get'].endpoint,
		listInProteome: operations['genes.listInProteome'].endpoint,
	},
	taxonomy: {
		search: operations['taxonomy.search'].endpoint,
		get: operations['taxonomy.get'].endpoint,
	},
	keywords: {
		search: operations['keywords.search'].endpoint,
		get: operations['keywords.get'].endpoint,
	},
	locations: {
		search: operations['locations.search'].endpoint,
		get: operations['locations.get'].endpoint,
	},
	diseases: {
		search: operations['diseases.search'].endpoint,
		get: operations['diseases.get'].endpoint,
	},
	citations: {
		search: operations['citations.search'].endpoint,
		get: operations['citations.get'].endpoint,
	},
	databases: {
		search: operations['databases.search'].endpoint,
		get: operations['databases.get'].endpoint,
	},
	rules: {
		search: operations['rules.search'].endpoint,
		get: operations['rules.get'].endpoint,
	},
	automaticRules: {
		search: operations['automaticRules.search'].endpoint,
		get: operations['automaticRules.get'].endpoint,
	},
	idMapping: {
		run: operations['idMapping.run'].endpoint,
		status: operations['idMapping.status'].endpoint,
		results: operations['idMapping.results'].endpoint,
		listDatabases: operations['idMapping.listDatabases'].endpoint,
	},
	fields: {
		listSearch: operations['fields.listSearch'].endpoint,
		listReturn: operations['fields.listReturn'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type UniProtEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type UniProtEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const uniprotEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const uniprotEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const uniprotEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const uniprotEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
