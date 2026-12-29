// Generated with endpoints/operation-types.ts from PdfVector's OpenAPI spec:
// one entry per operation in pdfvector-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pdfvectorSchemaEntry } from './openapi-schema';
import { createPdfVectorOperation as op } from './operations';

export const pdfvectorEndpointsNested = {
	academic: {
		fetch: op('academic.fetch'),
		findCitations: op('academic.findCitations'),
		paperGraph: op('academic.paperGraph'),
		parse: op('academic.parse'),
		search: op('academic.search'),
		searchGrants: op('academic.searchGrants'),
		similarPapers: op('academic.similarPapers'),
	},
	bankStatements: {
		ask: op('bankStatements.ask'),
		extract: op('bankStatements.extract'),
		parse: op('bankStatements.parse'),
	},
	documents: {
		ask: op('documents.ask'),
		extract: op('documents.extract'),
		parse: op('documents.parse'),
	},
	identity: {
		ask: op('identity.ask'),
		extract: op('identity.extract'),
		parse: op('identity.parse'),
	},
	invoices: {
		ask: op('invoices.ask'),
		extract: op('invoices.extract'),
		parse: op('invoices.parse'),
	},
} as const;

export const pdfvectorEndpointSchemas = {
	'academic.fetch': pdfvectorSchemaEntry('academic.fetch'),
	'academic.findCitations': pdfvectorSchemaEntry('academic.findCitations'),
	'academic.paperGraph': pdfvectorSchemaEntry('academic.paperGraph'),
	'academic.parse': pdfvectorSchemaEntry('academic.parse'),
	'academic.search': pdfvectorSchemaEntry('academic.search'),
	'academic.searchGrants': pdfvectorSchemaEntry('academic.searchGrants'),
	'academic.similarPapers': pdfvectorSchemaEntry('academic.similarPapers'),
	'bankStatements.ask': pdfvectorSchemaEntry('bankStatements.ask'),
	'bankStatements.extract': pdfvectorSchemaEntry('bankStatements.extract'),
	'bankStatements.parse': pdfvectorSchemaEntry('bankStatements.parse'),
	'documents.ask': pdfvectorSchemaEntry('documents.ask'),
	'documents.extract': pdfvectorSchemaEntry('documents.extract'),
	'documents.parse': pdfvectorSchemaEntry('documents.parse'),
	'identity.ask': pdfvectorSchemaEntry('identity.ask'),
	'identity.extract': pdfvectorSchemaEntry('identity.extract'),
	'identity.parse': pdfvectorSchemaEntry('identity.parse'),
	'invoices.ask': pdfvectorSchemaEntry('invoices.ask'),
	'invoices.extract': pdfvectorSchemaEntry('invoices.extract'),
	'invoices.parse': pdfvectorSchemaEntry('invoices.parse'),
} satisfies RequiredPluginEndpointSchemas<typeof pdfvectorEndpointsNested>;

export const pdfvectorEndpointMeta = {
	'academic.fetch': {
		riskLevel: 'read',
		description:
			'Fetch metadata for up to 100 publications by mixed IDs. The entire batch costs 2 credits.',
	},
	'academic.findCitations': {
		riskLevel: 'read',
		description:
			'Find academic citations for each sentence in a paragraph. PDF Vector charges 2 credits per sentence. The input is capped at 800 characters, with an upper bound of 1,600 credits if each character is a separate sentence.',
	},
	'academic.paperGraph': {
		riskLevel: 'read',
		description:
			'Fetch the papers that cite a publication and the publications it references. Each side is capped at 100 results, for a maximum cost of 4 credits per request.',
	},
	'academic.parse': {
		riskLevel: 'destructive',
		description:
			'Resolve an academic paper URL or identifier to a public PDF URL, parse the PDF, and return markdown using the same model tiers as document.parse. When the first copy cannot be downloaded (for example a publisher that blocks automated downloads), other open-access copies are tried: arXiv, PubMed Central, and repository copies listed by OpenAlex; pdfURL in the response is the copy that was parsed. Returns NOT_FOUND when the paper cannot be found or no public PDF is available. PDF Vector charges up to 8 credits per page at the highest model tier, up to 2,000 pages and 16,000 credits per call.',
	},
	'academic.search': {
		riskLevel: 'read',
		description:
			'Search for academic publications across multiple databases with relevance ranking. Costs 2 credits per request, also when no papers match. If every provider fails, it returns HTTP 503 and charges nothing.',
	},
	'academic.searchGrants': {
		riskLevel: 'read',
		description:
			'Search for research grants and funding opportunities across multiple databases (Grants.gov, NIH RePORTER, CORDIS, UKRI) with unified results, relevance ranking, and filtering by deadline and funding amount. Costs 2 credits per request.',
	},
	'academic.similarPapers': {
		riskLevel: 'read',
		description:
			'Find papers similar to a seed paper using citation network analysis. Returns papers ranked by similarity with optional graph edge data for visualization. Costs 3 credits per request.',
	},
	'bankStatements.ask': {
		riskLevel: 'destructive',
		description:
			'Parse a bank statement and answer a question about its content using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the bank statement using exactly one of url or base64.',
	},
	'bankStatements.extract': {
		riskLevel: 'destructive',
		description:
			'Parse a bank statement and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the bank statement using exactly one of url or base64.',
	},
	'bankStatements.parse': {
		riskLevel: 'destructive',
		description:
			'Extract text and structured data from a bank statement. PDF Vector charges up to 10 credits per page at the highest model tier. Supply the bank statement using exactly one of url or base64.',
	},
	'documents.ask': {
		riskLevel: 'destructive',
		description:
			'Parse a document and answer a question about its content using AI. PDF Vector charges up to 16 credits per page at the highest model tier. Supply the document using exactly one of url or base64. This route supports up to 2,000 pages and at most 32,000 credits per call. A model limit error may include data.suggestedModel with the tier to try next.',
	},
	'documents.extract': {
		riskLevel: 'destructive',
		description:
			'Parse a document and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 16 credits per page at the highest model tier. Supply the document using exactly one of url or base64. This route supports up to 2,000 pages and at most 32,000 credits per call. A model limit error may include data.suggestedModel with the tier to try next.',
	},
	'documents.parse': {
		riskLevel: 'destructive',
		description:
			'Extract text and page count from a document. PDF Vector charges up to 8 credits per page at the highest model tier. Supply the document using exactly one of url or base64. This route supports up to 2,000 pages and at most 16,000 credits per call. A model limit error may include data.suggestedModel with the tier to try next.',
	},
	'identity.ask': {
		riskLevel: 'destructive',
		description:
			'Parse an identity document and answer a question about its content using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the identity document using exactly one of url or base64.',
	},
	'identity.extract': {
		riskLevel: 'destructive',
		description:
			'Parse an identity document and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the identity document using exactly one of url or base64.',
	},
	'identity.parse': {
		riskLevel: 'destructive',
		description:
			'Extract text and structured data from an identity document. PDF Vector charges up to 10 credits per page at the highest model tier. Supply the identity document using exactly one of url or base64.',
	},
	'invoices.ask': {
		riskLevel: 'destructive',
		description:
			'Parse an invoice and answer a question about its content using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the invoice using exactly one of url or base64.',
	},
	'invoices.extract': {
		riskLevel: 'destructive',
		description:
			'Parse an invoice and extract structured data matching a provided JSON Schema using AI. PDF Vector charges up to 18 credits per page at the highest model tier. Supply the invoice using exactly one of url or base64.',
	},
	'invoices.parse': {
		riskLevel: 'destructive',
		description:
			'Extract text and structured data from an invoice. PDF Vector charges up to 10 credits per page at the highest model tier. Supply the invoice using exactly one of url or base64.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof pdfvectorEndpointsNested
>;
