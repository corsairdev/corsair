// Generated with endpoints/operation-types.ts from Quickenrich's OpenAPI spec:
// one entry per operation in quickenrich-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { quickenrichSchemaEntry } from './openapi-schema';
import { createQuickenrichOperation as op } from './operations';

export const quickenrichEndpointsNested = {
	companies: {
		search: op('companies.search'),
	},
	contacts: {
		reveal: op('contacts.reveal'),
		search: op('contacts.search'),
	},
	employees: {
		enrich: op('employees.enrich'),
		enrichPhone: op('employees.enrichPhone'),
		getBulkVerification: op('employees.getBulkVerification'),
		reverseEmail: op('employees.reverseEmail'),
		searchDomain: op('employees.searchDomain'),
		startBulkVerification: op('employees.startBulkVerification'),
	},
	lookups: {
		companyServices: op('lookups.companyServices'),
		countries: op('lookups.countries'),
		employeeBands: op('lookups.employeeBands'),
		employeeRanges: op('lookups.employeeRanges'),
		industries: op('lookups.industries'),
		press: op('lookups.press'),
		regions: op('lookups.regions'),
		revenueRanges: op('lookups.revenueRanges'),
		technologies: op('lookups.technologies'),
	},
} as const;

export const quickenrichEndpointSchemas = {
	'companies.search': quickenrichSchemaEntry('companies.search'),
	'contacts.reveal': quickenrichSchemaEntry('contacts.reveal'),
	'contacts.search': quickenrichSchemaEntry('contacts.search'),
	'employees.enrich': quickenrichSchemaEntry('employees.enrich'),
	'employees.enrichPhone': quickenrichSchemaEntry('employees.enrichPhone'),
	'employees.getBulkVerification': quickenrichSchemaEntry(
		'employees.getBulkVerification',
	),
	'employees.reverseEmail': quickenrichSchemaEntry('employees.reverseEmail'),
	'employees.searchDomain': quickenrichSchemaEntry('employees.searchDomain'),
	'employees.startBulkVerification': quickenrichSchemaEntry(
		'employees.startBulkVerification',
	),
	'lookups.companyServices': quickenrichSchemaEntry('lookups.companyServices'),
	'lookups.countries': quickenrichSchemaEntry('lookups.countries'),
	'lookups.employeeBands': quickenrichSchemaEntry('lookups.employeeBands'),
	'lookups.employeeRanges': quickenrichSchemaEntry('lookups.employeeRanges'),
	'lookups.industries': quickenrichSchemaEntry('lookups.industries'),
	'lookups.press': quickenrichSchemaEntry('lookups.press'),
	'lookups.regions': quickenrichSchemaEntry('lookups.regions'),
	'lookups.revenueRanges': quickenrichSchemaEntry('lookups.revenueRanges'),
	'lookups.technologies': quickenrichSchemaEntry('lookups.technologies'),
} satisfies RequiredPluginEndpointSchemas<typeof quickenrichEndpointsNested>;

export const quickenrichEndpointMeta = {
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Filter-based company search. At least one filter is required. `company_url` supports include only (exclude is rejected). Constrained dimensions (`country_code`, `region_code`, `number_of_employees`, `revenue`, `services`, `industry`) must use exact lookup values. `region_code` is the abbreviation from GET /api/lookups/region-codes, not the full state name. Charges 1 credit per company returned on the page (unless the account has an unlimited Contact Finder subscription). Offset `page` pagination is limited to the first 10,000 results. To continue, pass `meta.next_cursor` as `cursor` (page is ignored when cursor is set). Free plans are limited to the first 5 pages and cannot use `cursor`.',
	},
	'contacts.reveal': {
		riskLevel: 'destructive',
		description:
			'Unlock email/phone for a contact from a prior search. Provide one of: `document_id`, `emp_id`, `employee_linkedin`, or (`first_name` + `last_name` + `company_url`). Consumes credits when reveal succeeds.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Filter-based contact search. Email and phone values are masked (`has_email` / `has_phone`); use `/reveal` to unlock contact details. At least one filter is required: a non-empty include/exclude dimension, `has_email`, or `has_phone`. Constrained dimensions (`country_code`, `region_code`, `industry_linkedin`, `number_of_employees`, `revenue`, `services`) must use exact values from the Lookups endpoints. `region_code` is the abbreviation from GET /api/lookups/region-codes, not the full state name. Max 100 values per include/exclude list. Offset `page` pagination is limited to the first 10,000 results. To continue, pass `meta.next_cursor` as `cursor` (page is ignored when cursor is set).',
	},
	'employees.enrich': {
		riskLevel: 'destructive',
		description:
			'Search by LinkedIn URL and/or company + name. Returns one employee record, including email_verification_date. Consumes 1 credit when a real email is returned. Bounceban verification on the fly is available to GTM Unlimited through POST /api/employees/bulk-find-verify.',
	},
	'employees.enrichPhone': {
		riskLevel: 'destructive',
		description:
			'Same lookup rules as /search. Returns phone fields (and limited identity/company fields). Consumes 1 credit when a phone is returned.',
	},
	'employees.getBulkVerification': {
		riskLevel: 'read',
		description:
			'Check a Bulk Find and Verify task with the task_id from the submit response. GTM Unlimited only. data.status can be pending, completed, or failed. data.total_rows is the number of people submitted. When status is completed, data.results is the rows as JSON, 100 per page by default. Each record has status found or not_found, then email_status (deliverable, risky, unknown, or null). The verification date stays in email_verification_date. When status is failed, data.error_message explains why and no credits are used. One credit is used for each real email in the finished result.',
	},
	'employees.reverseEmail': {
		riskLevel: 'destructive',
		description:
			'Lookup one employee by exact email. Consumes 1 credit when a real email is present on the returned record.',
	},
	'employees.searchDomain': {
		riskLevel: 'destructive',
		description:
			'Search by normalized company URL. Returns up to 20 contacts per page. Charging: With `title`, 1 credit per contact on the current page that has email or phone. Without `title`, flat 1 credit when the page has results.',
	},
	'employees.startBulkVerification': {
		riskLevel: 'destructive',
		description:
			'Submit up to 10,000 people in one JSON request and start a bulk email find and verify task. All emails are validated from Bounceban before you receive them. This is only available in the GTM Unlimited subscription. Because Bounceban tests each email on the fly, response times are longer, however the data is much cleaner. reverify and include_risky apply to the whole task. reverify left off returns the cached emails, while reverify=1 reverifies every stored email. Risky and unknown emails are left off the result unless include_risky=1. If a previously valid email is now risky, the last verified date is included in the results. The response data.task_id is a unique 32-character id. The lookup runs after the call returns. Each person in the finished results has status found or not_found. Use GET /api/employees/bulk-verify/{task_id} to check progress. Task status can be pending, completed, or failed. This call allows 5 tasks in progress at one time.',
	},
	'lookups.companyServices': {
		riskLevel: 'read',
		description:
			'Without `q`, returns top services by popularity (`value` + `count`). With `q`, autocomplete search. No API key required.',
	},
	'lookups.countries': {
		riskLevel: 'read',
		description:
			'ISO 2-letter country codes for Contact/Company Finder filters. No API key required.',
	},
	'lookups.employeeBands': {
		riskLevel: 'read',
		description:
			'Return the allowed employee-count range strings for company and contact filter requests.',
	},
	'lookups.employeeRanges': {
		riskLevel: 'read',
		description:
			'Allowed values for `number_of_employees`. Alias: `/api/lookups/employee-bands`. No API key required.',
	},
	'lookups.industries': {
		riskLevel: 'read',
		description:
			'Allowed values for Contact Finder `industry_linkedin`. No API key required.',
	},
	'lookups.press': {
		riskLevel: 'read',
		description: 'Return press category names for company and contact filters.',
	},
	'lookups.regions': {
		riskLevel: 'read',
		description:
			'Allowed region/state values for Contact Finder and Company Finder `region_code` filters. Each item has `region_code` (the abbreviation to send, from `statesregions.state_abbrev` where `include = 1`) and `full_state` (the display name). No API key required.',
	},
	'lookups.revenueRanges': {
		riskLevel: 'read',
		description: 'Allowed values for `revenue`. No API key required.',
	},
	'lookups.technologies': {
		riskLevel: 'read',
		description:
			'Return technology names usable in company and contact filter searches.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof quickenrichEndpointsNested
>;
