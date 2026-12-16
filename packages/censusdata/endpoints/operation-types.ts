// Generated from CensusData's OpenAPI spec (https://censusdata.xyz/openapi.json,
// fetched 2026-12-12); censusdata-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CensusDataJsonValue =
	| null
	| boolean
	| number
	| string
	| CensusDataJsonValue[]
	| { [key: string]: CensusDataJsonValue | undefined };

export const CENSUSDATA_OPERATION_IDS = [
	'documentation.getSkill',
	'queries.get',
	'queries.run',
	'service.getHealth',
	'variables.explore',
	'variables.list',
] as const;

export type CensusDataOperationId = (typeof CENSUSDATA_OPERATION_IDS)[number];

export type CensusDataQueryResponse = {
	success?: boolean | null;
	error_details?: string | null;
	query?: string | null;
	summary?: string | null;
	raw_data?: Array<CensusDataJsonValue> | null;
	quota?: Record<string, CensusDataJsonValue> | null;
};

export type CensusDataOperationInputs = {
	'documentation.getSkill': Record<string, never>;
	'queries.get': {
		/** The natural language query for Census data, e.g. 'Compare poverty rates in Utah and Idaho.' */
		q: string;
	};
	'queries.run': {
		query: string;
	};
	'service.getHealth': Record<string, never>;
	'variables.explore': {
		/** Topic keyword to search across all 28,000+ Census variables (e.g. 'veterans', 'internet', 'rent', 'disability') */
		keyword: string;
	};
	'variables.list': {
		/** Dataset endpoint: 'profile' (DP tables), 'subject' (S tables), or 'curated' */
		endpoint?: 'profile' | 'subject' | 'curated';
		/** Optional table ID filter (e.g. 'DP02', 'S08', 'S17') */
		category?: string;
		/** Optional keyword search filter */
		search?: string;
		/** Max results to return (default 300, max 1000) */
		limit?: number;
	};
};

export type CensusDataOperationOutputs = {
	'documentation.getSkill': {
		/** The response body as text. */
		text: string;
		/** The content type CensusData answered with. */
		contentType: string | null;
	};
	'queries.get': CensusDataQueryResponse;
	'queries.run': CensusDataQueryResponse;
	'service.getHealth': {
		status?: string | null;
		signups_open?: boolean | null;
	};
	'variables.explore': {
		keyword?: string | null;
		total_found?: number | null;
		variables?: Array<{
			id?: string | null;
			name?: string | null;
			label?: string | null;
			description?: string | null;
			concept?: string | null;
			table?: string | null;
			suggested_query?: string | null;
		}> | null;
	};
	'variables.list': {
		total_matches?: number | null;
		variables?: Array<{
			id?: string | null;
			name?: string | null;
			label?: string | null;
			description?: string | null;
			concept?: string | null;
			table?: string | null;
			suggested_query?: string | null;
		}> | null;
	};
};
