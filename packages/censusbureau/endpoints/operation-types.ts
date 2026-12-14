// Generated from Censusbureau's OpenAPI spec (https://api.census.gov/data.json,
// fetched 2026-12-08); censusbureau-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type CensusbureauJsonValue =
	| null
	| boolean
	| number
	| string
	| CensusbureauJsonValue[]
	| { [key: string]: CensusbureauJsonValue | undefined };

export const CENSUSBUREAU_OPERATION_IDS = [
	'datasets.get',
	'datasets.list',
	'datasets.query',
	'examples.list',
	'geographies.list',
	'groups.get',
	'groups.list',
	'tags.list',
	'variables.get',
	'variables.list',
] as const;

export type CensusbureauOperationId =
	(typeof CENSUSBUREAU_OPERATION_IDS)[number];

export type CensusbureauOperationInputs = {
	'datasets.get': {
		dataset: string;
	};
	'datasets.list': Record<string, never>;
	'datasets.query': {
		dataset: string;
		get: string;
		for?: string;
		in?: string | Array<string>;
		time?: string;
		ucgid?: string;
		predicates?: Record<
			string,
			(string | number | boolean) | Array<string | number | boolean>
		>;
	};
	'examples.list': {
		dataset: string;
	};
	'geographies.list': {
		dataset: string;
	};
	'groups.get': {
		dataset: string;
		group: string;
	};
	'groups.list': {
		dataset: string;
	};
	'tags.list': {
		dataset: string;
	};
	'variables.get': {
		dataset: string;
		variable: string;
	};
	'variables.list': {
		dataset: string;
	};
};

export type CensusbureauOperationOutputs = {
	'datasets.get': {
		dataset?: Array<{
			title?: string | null;
			description?: string | null;
			identifier?: string | null;
			c_vintage?: number | null;
			c_dataset?: Array<string> | null;
			c_geographyLink?: string | null;
			c_variablesLink?: string | null;
			c_tagsLink?: string | null;
			c_examplesLink?: string | null;
			c_groupsLink?: string | null;
			c_isAggregate?: boolean | null;
			c_isMicrodata?: boolean | null;
			distribution?: Array<{
				accessURL?: string | null;
				format?: string | null;
				mediaType?: string | null;
			}> | null;
		}> | null;
	};
	'datasets.list': {
		dataset?: Array<{
			title?: string | null;
			description?: string | null;
			identifier?: string | null;
			c_vintage?: number | null;
			c_dataset?: Array<string> | null;
			c_geographyLink?: string | null;
			c_variablesLink?: string | null;
			c_tagsLink?: string | null;
			c_examplesLink?: string | null;
			c_groupsLink?: string | null;
			c_isAggregate?: boolean | null;
			c_isMicrodata?: boolean | null;
			distribution?: Array<{
				accessURL?: string | null;
				format?: string | null;
				mediaType?: string | null;
			}> | null;
		}> | null;
	};
	'datasets.query': Array<Array<(string | number | boolean) | null>>;
	'examples.list': {
		get?: Array<string> | null;
		tabulate?: Array<Record<string, CensusbureauJsonValue>> | null;
		fips?: Array<{
			name?: string | null;
			exampleValue?: string | null;
			geoLevelDisplay?: string | null;
			referenceDate?: string | null;
		}> | null;
	};
	'geographies.list': {
		fips?: Array<{
			name?: string | null;
			geoLevelDisplay?: string | null;
			referenceDate?: string | null;
			requires?: Array<string> | null;
			wildcard?: Array<string> | null;
			optionalWithWCFor?: string | null;
			hierarchy?: string | null;
		}> | null;
	};
	'groups.get': {
		variables?: Record<
			string,
			{
				name?: string | null;
				label?: string | null;
				concept?: string | null;
				predicateType?: string | null;
				group?: string | null;
				limit?: number | null;
				attributes?: string | null;
				required?: string | null;
				predicateOnly?: boolean | null;
			}
		> | null;
	};
	'groups.list': {
		groups?: Array<{
			name?: string | null;
			description?: string | null;
			variables?: string | null;
		}> | null;
	};
	'tags.list': {
		tags?: Array<string> | null;
	};
	'variables.get': {
		name?: string | null;
		label?: string | null;
		concept?: string | null;
		predicateType?: string | null;
		group?: string | null;
		limit?: number | null;
		attributes?: string | null;
		required?: string | null;
		predicateOnly?: boolean | null;
	};
	'variables.list': {
		variables?: Record<
			string,
			{
				name?: string | null;
				label?: string | null;
				concept?: string | null;
				predicateType?: string | null;
				group?: string | null;
				limit?: number | null;
				attributes?: string | null;
				required?: string | null;
				predicateOnly?: boolean | null;
			}
		> | null;
	};
};
