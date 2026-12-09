// Generated from PdfVector's OpenAPI spec (https://global.pdfvector.com/api/reference,
// fetched 2026-12-09); pdfvector-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PdfVectorJsonValue =
	| null
	| boolean
	| number
	| string
	| PdfVectorJsonValue[]
	| { [key: string]: PdfVectorJsonValue | undefined };

export const PDFVECTOR_OPERATION_IDS = [
	'academic.fetch',
	'academic.findCitations',
	'academic.paperGraph',
	'academic.parse',
	'academic.search',
	'academic.searchGrants',
	'academic.similarPapers',
	'bankStatements.ask',
	'bankStatements.extract',
	'bankStatements.parse',
	'documents.ask',
	'documents.extract',
	'documents.parse',
	'identity.ask',
	'identity.extract',
	'identity.parse',
	'invoices.ask',
	'invoices.extract',
	'invoices.parse',
] as const;

export type PdfVectorOperationId = (typeof PDFVECTOR_OPERATION_IDS)[number];

export type PdfVectorOperationInputs = {
	'academic.fetch': {
		/** Publication identifiers to fetch. Supports DOI, PubMed ID, ArXiv ID, Semantic Scholar ID, ERIC ID, Europe PMC ID, OpenAlex ID. */
		ids: Array<string>;
		/** Specific publication fields to return. If omitted, returns all fields except providerData. */
		fields?: Array<
			| 'doi'
			| 'title'
			| 'url'
			| 'providerURL'
			| 'authors'
			| 'date'
			| 'year'
			| 'totalCitations'
			| 'totalReferences'
			| 'abstract'
			| 'pdfURL'
			| 'provider'
			| 'providerData'
		> | null;
	};
	'academic.findCitations': {
		/** Text paragraph to find relevant academic citations for */
		paragraph: string;
		/** Academic databases to search for citations */
		providers?: Array<
			| 'semantic-scholar'
			| 'pubmed'
			| 'arxiv'
			| 'google-scholar'
			| 'eric'
			| 'europe-pmc'
			| 'openalex'
			| 'crossref'
		>;
		/** Specific citation fields to return. If omitted, returns all fields except providerData. */
		fields?: Array<
			| 'doi'
			| 'title'
			| 'url'
			| 'providerURL'
			| 'authors'
			| 'date'
			| 'year'
			| 'totalCitations'
			| 'totalReferences'
			| 'abstract'
			| 'pdfURL'
			| 'provider'
			| 'providerData'
		> | null;
	};
	'academic.paperGraph': {
		/** Paper identifier. Supports DOI, Semantic Scholar ID, ArXiv ID, PubMed ID, OpenAlex ID, or URL. */
		id: string;
		/** Maximum number of citing papers to return */
		citationsLimit?: number;
		/** Maximum number of referenced papers to return */
		referencesLimit?: number;
		/** Pagination offset for citations */
		citationsOffset?: number;
		/** Pagination offset for references */
		referencesOffset?: number;
		/** Specific publication fields to return. If omitted, returns all fields except providerData. */
		fields?: Array<
			| 'doi'
			| 'title'
			| 'url'
			| 'providerURL'
			| 'authors'
			| 'date'
			| 'year'
			| 'totalCitations'
			| 'totalReferences'
			| 'abstract'
			| 'pdfURL'
			| 'provider'
			| 'providerData'
		> | null;
	};
	'academic.parse': {
		/** Publication identifier to resolve and parse. Supports DOI, PubMed ID, ArXiv ID, Semantic Scholar ID, ERIC ID, Europe PMC ID, OpenAlex ID. */
		id?: string;
		/** Publication URL to resolve and parse. Supports known provider URLs such as DOI, ArXiv, PubMed, Semantic Scholar, ERIC, Europe PMC, OpenAlex, Springer, Nature, bioRxiv, and medRxiv. A URL without a scheme is fetched over https. */
		url?: string;
		/** Model tier for parsing. - auto (default): Intelligent fallback — credits based on the tier selected automatically. Up to 2000 pages, 500MB. - nano: 1 credit/page. Simple plain text documents. Up to 30 pages, 40MB. - mini: 2 credits/page. Documents with tables and structured content. Up to 30… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
		/** Set to true to include page-separated markdown in the pages array. Existing markdown output is still returned as the full paper text. */
		includePages?: boolean;
	};
	'academic.search': {
		/** Search query string for academic papers */
		query: string;
		/** Academic databases to search */
		providers?: Array<
			| 'semantic-scholar'
			| 'pubmed'
			| 'arxiv'
			| 'google-scholar'
			| 'eric'
			| 'europe-pmc'
			| 'openalex'
			| 'crossref'
		>;
		/** Results offset */
		offset?: number;
		/** Results per provider */
		limit?: number;
		/** Filter papers published from this year */
		yearFrom?: number | null;
		/** Filter papers published up to this year */
		yearTo?: number | null;
		/** Specific publication fields to return. If omitted, returns all fields except providerData. */
		fields?: Array<
			| 'doi'
			| 'title'
			| 'url'
			| 'providerURL'
			| 'authors'
			| 'date'
			| 'year'
			| 'totalCitations'
			| 'totalReferences'
			| 'abstract'
			| 'pdfURL'
			| 'provider'
			| 'providerData'
		> | null;
	};
	'academic.searchGrants': {
		/** Search query string for grants */
		query: string;
		/** Grant databases to search. Defaults to all providers. */
		providers?: Array<'grants-gov' | 'nih-reporter' | 'cordis' | 'ukri'>;
		/** Results offset for pagination */
		offset?: number;
		/** Maximum results per provider */
		limit?: number;
		/** Filter grants with deadlines from this date (ISO format, e.g. 2026-01-01) */
		deadlineFrom?: string | null;
		/** Filter grants with deadlines up to this date (ISO format, e.g. 2026-12-31) */
		deadlineTo?: string | null;
		/** Minimum funding amount filter */
		fundingMin?: number | null;
		/** Maximum funding amount filter */
		fundingMax?: number | null;
		/** Specific grant fields to return. If omitted, returns all fields except providerData. */
		fields?: Array<
			| 'sourceId'
			| 'title'
			| 'url'
			| 'agency'
			| 'program'
			| 'description'
			| 'eligibility'
			| 'fundingAmountMin'
			| 'fundingAmountMax'
			| 'currency'
			| 'deadlineDate'
			| 'openDate'
			| 'closeDate'
			| 'grantType'
			| 'region'
			| 'keywords'
			| 'piName'
			| 'organizationName'
			| 'provider'
			| 'providerData'
		> | null;
	};
	'academic.similarPapers': {
		/** Seed paper identifier. Supports DOI, Semantic Scholar ID, ArXiv ID, PubMed ID, OpenAlex ID, or URL. */
		id: string;
		/** Maximum number of similar papers to return */
		limit?: number;
		/** Whether to include citing/cited_by edge data for graph construction */
		includeEdges?: boolean;
		/** Specific publication fields to return. If omitted, returns all fields except providerData. */
		fields?: Array<
			| 'doi'
			| 'title'
			| 'url'
			| 'providerURL'
			| 'authors'
			| 'date'
			| 'year'
			| 'totalCitations'
			| 'totalReferences'
			| 'abstract'
			| 'pdfURL'
			| 'provider'
			| 'providerData'
		> | null;
	};
	'bankStatements.ask': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the bank statement file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded bank statement file content */
		base64?: string;
		/** The question to answer about the bank statement */
		question: string;
		/** Model tier for answering the question. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 6 credits/page. Fastest. Best for simple questions about straightforward documents. - mini: 10 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'bankStatements.extract': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the bank statement file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded bank statement file content */
		base64?: string;
		/** The prompt instructing the AI how to extract data from the bank statement */
		prompt: string;
		/** JSON Schema describing the structure of the data to extract from the bank statement. Can be a JSON object or a JSON string. */
		schema: Record<string, PdfVectorJsonValue> | string;
		/** Model tier for extracting structured data. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 6 credits/page. Fastest. Best for simple documents with straightforward schemas. - mini: 10 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'bankStatements.parse': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the bank statement file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded bank statement file content */
		base64?: string;
		/** Model tier for parsing. - auto (default): Intelligent fallback — credits based on the tier selected. - pro: 6 credits/page. Extracts structured bank statement fields with standard accuracy. - max: 10 credits/page. Extracts structured bank statement fields with highest accuracy and fallback. */
		model?: 'pro' | 'max' | 'auto';
	};
	'documents.ask': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the document file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded document file content */
		base64?: string;
		/** The question to answer about the document */
		question: string;
		/** Model tier for answering the question. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 2 credits/page. Fastest. Best for simple questions about straightforward documents. - mini: 4 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'documents.extract': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the document file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded document file content */
		base64?: string;
		/** The prompt instructing the AI how to extract data from the document */
		prompt: string;
		/** JSON Schema describing the structure of the data to extract from the document. Can be a JSON object or a JSON string. */
		schema: Record<string, PdfVectorJsonValue> | string;
		/** Model tier for extracting structured data. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 2 credits/page. Fastest. Best for simple documents with straightforward schemas. - mini: 4 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'documents.parse': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the document file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded document file content */
		base64?: string;
		/** Model tier for parsing. - auto (default): Intelligent fallback — credits based on the tier selected automatically. Up to 2000 pages, 500MB. - nano: 1 credit/page. Simple plain text documents. Up to 30 pages, 40MB. - mini: 2 credits/page. Documents with tables and structured content. Up to 30… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
		/** Set to true to include page-separated markdown in the pages array. Existing markdown output is still returned as the full document text. */
		includePages?: boolean | 'true' | 'false';
	};
	'identity.ask': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the identity document file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded identity document file content */
		base64?: string;
		/** The question to answer about the identity document */
		question: string;
		/** Model tier for answering the question. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 6 credits/page. Fastest. Best for simple questions about straightforward documents. - mini: 10 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'identity.extract': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the identity document file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded identity document file content */
		base64?: string;
		/** The prompt instructing the AI how to extract data from the identity document */
		prompt: string;
		/** JSON Schema describing the structure of the data to extract from the identity document. Can be a JSON object or a JSON string. */
		schema: Record<string, PdfVectorJsonValue> | string;
		/** Model tier for extracting structured data. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 6 credits/page. Fastest. Best for simple documents with straightforward schemas. - mini: 10 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'identity.parse': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the identity document file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded identity document file content */
		base64?: string;
		/** Model tier for parsing. - auto (default): Intelligent fallback — credits based on the tier selected. - pro: 6 credits/page. Extracts structured identity document fields with standard accuracy. - max: 10 credits/page. Extracts structured identity document fields with highest accuracy and fallback. */
		model?: 'pro' | 'max' | 'auto';
	};
	'invoices.ask': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the invoice file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded invoice file content */
		base64?: string;
		/** The question to answer about the invoice */
		question: string;
		/** Model tier for answering the question. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 6 credits/page. Fastest. Best for simple questions about straightforward documents. - mini: 10 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'invoices.extract': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the invoice file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded invoice file content */
		base64?: string;
		/** The prompt instructing the AI how to extract data from the invoice */
		prompt: string;
		/** JSON Schema describing the structure of the data to extract from the invoice. Can be a JSON object or a JSON string. */
		schema: Record<string, PdfVectorJsonValue> | string;
		/** Model tier for extracting structured data. - auto (default): Automatically selects the best tier — credits based on the tier selected. - nano: 6 credits/page. Fastest. Best for simple documents with straightforward schemas. - mini: 10 credits/page. Balanced speed and accuracy. Moderately complex… */
		model?: 'auto' | 'nano' | 'mini' | 'pro' | 'max';
	};
	'invoices.parse': {
		/** Optional document ID to associate with this request. Returned in the response and saved for usage tracking. */
		documentId?: string;
		/** URL of the invoice file to fetch and parse. A URL without a scheme (example.com/file.pdf) is fetched over https. For a file on your computer, send it with file or base64 instead. */
		url?: string;
		/** Base64-encoded invoice file content */
		base64?: string;
		/** Model tier for parsing. - auto (default): Intelligent fallback — credits based on the tier selected. - pro: 6 credits/page. Extracts structured invoice fields with standard accuracy. - max: 10 credits/page. Extracts structured invoice fields with highest accuracy and fallback. */
		model?: 'pro' | 'max' | 'auto';
	};
};

export type PdfVectorOperationOutputs = {
	'academic.fetch': {
		results?: Array<{
			/** Original input identifier */
			id?: string | null;
			/** Provider that returned this result */
			detectedProvider?: string | null;
			doi?: string | null;
			title?: string | null;
			url?: string | null;
			providerURL?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			date?: string | null;
			year?: number | null;
			totalCitations?: number | null;
			totalReferences?: number | null;
			abstract?: string | null;
			pdfURL?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		errors?: Array<{
			id?: string | null;
			error?: string | null;
			code?: string | null;
		}> | null;
		requestId?: number | null;
	};
	'academic.findCitations': {
		results?: Array<{
			sentence?: string | null;
			citations?: Array<{
				/** Relevance score (0-10) */
				score?: number | null;
				doi?: string | null;
				title?: string | null;
				url?: string | null;
				providerURL?: string | null;
				authors?: Array<{
					name?: string | null;
					url?: string | null;
				}> | null;
				date?: string | null;
				year?: number | null;
				totalCitations?: number | null;
				totalReferences?: number | null;
				abstract?: string | null;
				pdfURL?: string | null;
				provider?: string | null;
				providerData?: Record<string, PdfVectorJsonValue> | null;
			}> | null;
		}> | null;
		sentenceCount?: number | null;
		totalCitations?: number | null;
		errors?: Array<string> | null;
		requestId?: number | null;
	};
	'academic.paperGraph': {
		paper?: {
			doi?: string | null;
			title?: string | null;
			url?: string | null;
			providerURL?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			date?: string | null;
			year?: number | null;
			totalCitations?: number | null;
			totalReferences?: number | null;
			abstract?: string | null;
			pdfURL?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		} | null;
		citations?: Array<{
			doi?: string | null;
			title?: string | null;
			url?: string | null;
			providerURL?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			date?: string | null;
			year?: number | null;
			totalCitations?: number | null;
			totalReferences?: number | null;
			abstract?: string | null;
			pdfURL?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		references?: Array<{
			doi?: string | null;
			title?: string | null;
			url?: string | null;
			providerURL?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			date?: string | null;
			year?: number | null;
			totalCitations?: number | null;
			totalReferences?: number | null;
			abstract?: string | null;
			pdfURL?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		totalCitations?: number | null;
		totalReferences?: number | null;
		requestId?: number | null;
	};
	'academic.parse': {
		/** Original input identifier or URL */
		id?: string | null;
		/** Publication title, if available */
		title?: string | null;
		/** Publication DOI, if available */
		doi?: string | null;
		/** PDF Vector publication URL, if available */
		url?: string | null;
		/** Provider publication page URL, if available */
		providerURL?: string | null;
		/** Resolved public PDF URL used for parsing */
		pdfURL?: string | null;
		/** Provider detected from the input identifier or URL */
		detectedProvider?: string | null;
		/** Extracted markdown content from the paper PDF */
		markdown?: string | null;
		/** Total number of pages in the paper PDF */
		pageCount?: number | null;
		/** Model tier used to parse the document. - nano: Fastest, best for simple documents. - mini: Balanced speed and accuracy. - pro: High accuracy for complex documents. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=1, mini=2, pro=4, max=8. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Full HTML representation of the paper content. Only available when using the 'max' model. */
		html?: string | null;
		/** Page-separated markdown content. Returned only when includePages is true. */
		pages?: Array<{
			/** 1-based page number in the source document */
			pageNumber?: number | null;
			/** Extracted markdown content for this page */
			markdown?: string | null;
		}> | null;
	};
	'academic.search': {
		estimatedTotalResults?: number | null;
		results?: Array<{
			doi?: string | null;
			title?: string | null;
			url?: string | null;
			providerURL?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			date?: string | null;
			year?: number | null;
			totalCitations?: number | null;
			totalReferences?: number | null;
			abstract?: string | null;
			pdfURL?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		/** Providers that failed for this request (for example rate limited or unavailable). When present, `results` only contain papers from the providers that succeeded, so treat the response as partial; it is billed like any successful search. If every requested provider fails and they include… */
		errors?: Array<{
			provider?: string | null;
			message?: string | null;
			code?: string | null;
			details?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		requestId?: number | null;
	};
	'academic.searchGrants': {
		estimatedTotalResults?: number | null;
		results?: Array<{
			sourceId?: string | null;
			title?: string | null;
			url?: string | null;
			agency?: string | null;
			program?: string | null;
			description?: string | null;
			eligibility?: string | null;
			fundingAmountMin?: number | null;
			fundingAmountMax?: number | null;
			currency?: string | null;
			deadlineDate?: string | null;
			openDate?: string | null;
			closeDate?: string | null;
			grantType?: string | null;
			region?: string | null;
			keywords?: Array<string> | null;
			piName?: string | null;
			organizationName?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		errors?: Array<{
			provider?: string | null;
			message?: string | null;
			code?: string | null;
			details?: Record<string, PdfVectorJsonValue> | null;
		}> | null;
		requestId?: number | null;
	};
	'academic.similarPapers': {
		seed?: {
			doi?: string | null;
			title?: string | null;
			url?: string | null;
			providerURL?: string | null;
			authors?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			date?: string | null;
			year?: number | null;
			totalCitations?: number | null;
			totalReferences?: number | null;
			abstract?: string | null;
			pdfURL?: string | null;
			provider?: string | null;
			providerData?: Record<string, PdfVectorJsonValue> | null;
		} | null;
		results?: Array<{
			publication?: {
				doi?: string | null;
				title?: string | null;
				url?: string | null;
				providerURL?: string | null;
				authors?: Array<{
					name?: string | null;
					url?: string | null;
				}> | null;
				date?: string | null;
				year?: number | null;
				totalCitations?: number | null;
				totalReferences?: number | null;
				abstract?: string | null;
				pdfURL?: string | null;
				provider?: string | null;
				providerData?: Record<string, PdfVectorJsonValue> | null;
			} | null;
			/** Combined similarity score from citation network analysis */
			similarity?: number | null;
			/** Citation network importance score */
			pageRank?: number | null;
			/** Graph distance from seed paper */
			distance?: number | null;
			/** OpenAlex IDs of papers in result set that cite this paper (only if includeEdges=true) */
			citingIds?: Array<string> | null;
			/** OpenAlex IDs of papers in result set cited by this paper (only if includeEdges=true) */
			citedByIds?: Array<string> | null;
		}> | null;
		requestId?: number | null;
	};
	'bankStatements.ask': {
		/** The answer to the question */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to answer the question. - nano: Fastest, best for simple questions. - mini: Balanced speed and accuracy. - pro: High accuracy for complex questions. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=6, mini=10, pro=14, max=18. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'bankStatements.extract': {
		/** Extracted structured data matching the provided JSON Schema */
		data?: PdfVectorJsonValue | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to extract the data. - nano: Fastest, best for simple documents. - mini: Balanced speed and accuracy. - pro: High accuracy for complex documents. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=6, mini=10, pro=14, max=18. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'bankStatements.parse': {
		/** Extracted text content from the bank statement */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to parse the bank statement */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: pro=6, max=10. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Full HTML representation of the document content. Only available when using the 'max' model. Preserves rich formatting, tables, selection marks, and visual layout that cannot be fully represented in markdown. */
		html?: string | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'documents.ask': {
		/** The answer to the question */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to answer the question. - nano: Fastest, best for simple questions. - mini: Balanced speed and accuracy. - pro: High accuracy for complex questions. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=2, mini=4, pro=8, max=16. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'documents.extract': {
		/** Extracted structured data matching the provided JSON Schema */
		data?: PdfVectorJsonValue | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to extract the data. - nano: Fastest, best for simple documents. - mini: Balanced speed and accuracy. - pro: High accuracy for complex documents. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=2, mini=4, pro=8, max=16. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'documents.parse': {
		/** Detected native document format when supplied by the parser. */
		documentFormat?: string | null;
		/** Billing/output unit: physical PDF page, worksheet, slide, or logical text chunk of at most 4000 Unicode characters; not a rendered Office page. */
		pageUnit?: string | null;
		/** Extraction limitations and best-effort accuracy warnings when supplied by the parser. */
		warnings?: Array<string> | null;
		/** Extracted text content from the document */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to parse the document. - nano: Fastest, best for simple documents. - mini: Balanced speed and accuracy. - pro: High accuracy for complex documents. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=1, mini=2, pro=4, max=8. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Full HTML representation of the document content. Only available when using the 'max' model. Preserves rich formatting, tables, selection marks, and visual layout that cannot be fully represented in markdown. */
		html?: string | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
		/** Page-separated markdown content. Returned only when includePages is true. */
		pages?: Array<{
			/** 1-based page number in the source document */
			pageNumber?: number | null;
			/** Extracted markdown content for this page */
			markdown?: string | null;
		}> | null;
	};
	'identity.ask': {
		/** The answer to the question */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to answer the question. - nano: Fastest, best for simple questions. - mini: Balanced speed and accuracy. - pro: High accuracy for complex questions. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=6, mini=10, pro=14, max=18. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'identity.extract': {
		/** Extracted structured data matching the provided JSON Schema */
		data?: PdfVectorJsonValue | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to extract the data. - nano: Fastest, best for simple documents. - mini: Balanced speed and accuracy. - pro: High accuracy for complex documents. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=6, mini=10, pro=14, max=18. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'identity.parse': {
		/** Extracted text content from the identity document */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to parse the identity document */
		model?: string | null;
		/** Detected identity document type (e.g., passport, driver's license) */
		documentType?: string | null;
		/** Full HTML representation of the document content. Only available when using the 'max' model. Preserves rich formatting, tables, selection marks, and visual layout that cannot be fully represented in markdown. */
		html?: string | null;
		/** Number of credits consumed by this API call. Cost per page: pro=6, max=10. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'invoices.ask': {
		/** The answer to the question */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to answer the question. - nano: Fastest, best for simple questions. - mini: Balanced speed and accuracy. - pro: High accuracy for complex questions. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=6, mini=10, pro=14, max=18. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'invoices.extract': {
		/** Extracted structured data matching the provided JSON Schema */
		data?: PdfVectorJsonValue | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to extract the data. - nano: Fastest, best for simple documents. - mini: Balanced speed and accuracy. - pro: High accuracy for complex documents. - max: Maximum accuracy with deep reasoning. */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: nano=6, mini=10, pro=14, max=18. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
	'invoices.parse': {
		/** Extracted text content from the invoice */
		markdown?: string | null;
		/** Total number of pages in the document */
		pageCount?: number | null;
		/** Model tier used to parse the invoice */
		model?: string | null;
		/** Number of credits consumed by this API call. Cost per page: pro=6, max=10. */
		credits?: number | null;
		/** Unique request identifier for this API call */
		requestId?: number | null;
		/** Full HTML representation of the document content. Only available when using the 'max' model. Preserves rich formatting, tables, selection marks, and visual layout that cannot be fully represented in markdown. */
		html?: string | null;
		/** Document ID if provided via x-pdfvector-document-id header or request body */
		documentId?: string | null;
	};
};
