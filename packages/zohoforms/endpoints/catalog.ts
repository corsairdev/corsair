// Generated with endpoints/operation-types.ts from the ZohoForms API reference:
// one entry per operation in zohoforms-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohoformsSchemaEntry } from './openapi-schema';
import { createZohoFormsOperation as op } from './operations';

export const zohoformsEndpointsNested = {
	files: {
		download: op('files.download'),
		upload: op('files.upload'),
	},
	forms: {
		get: op('forms.get'),
		list: op('forms.list'),
	},
	records: {
		create: op('records.create'),
		get: op('records.get'),
		list: op('records.list'),
		search: op('records.search'),
	},
	reports: {
		list: op('reports.list'),
		listRecords: op('reports.listRecords'),
		searchRecords: op('reports.searchRecords'),
	},
} as const;

export const zohoformsEndpointSchemas = {
	'files.download': zohoformsSchemaEntry('files.download'),
	'files.upload': zohoformsSchemaEntry('files.upload'),
	'forms.get': zohoformsSchemaEntry('forms.get'),
	'forms.list': zohoformsSchemaEntry('forms.list'),
	'records.create': zohoformsSchemaEntry('records.create'),
	'records.get': zohoformsSchemaEntry('records.get'),
	'records.list': zohoformsSchemaEntry('records.list'),
	'records.search': zohoformsSchemaEntry('records.search'),
	'reports.list': zohoformsSchemaEntry('reports.list'),
	'reports.listRecords': zohoformsSchemaEntry('reports.listRecords'),
	'reports.searchRecords': zohoformsSchemaEntry('reports.searchRecords'),
} satisfies RequiredPluginEndpointSchemas<typeof zohoformsEndpointsNested>;

export const zohoformsEndpointMeta = {
	'files.download': {
		riskLevel: 'read',
		description:
			"Downloads a file attached to a form record. The response is the file content. This API uses the download server of your data center, not the API domain. To get a file's path, use the value of the record's File Upload, Image Upload or Media Upload field in Get a record or List records .",
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Uploads a file attachment to a specific form field. The uploaded file path returned in the response can be referenced when creating a record through the Create Record API.',
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			'Retrieves the metadata and field details of a specific form using its form ID.',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'Retrieves the list of forms you own.',
	},
	'records.create': {
		riskLevel: 'destructive',
		description:
			'Submit fields by API name. For file and image fields, upload the file first and pass its returned path as [{path}].',
	},
	'records.get': {
		riskLevel: 'read',
		description: 'Returns a specific record of a form by its record ID.',
	},
	'records.list': {
		riskLevel: 'read',
		description:
			'Retrieves the records available in a specific form Note: You can retrieve up to 100,000 records in total across paginated requests. For File Upload and Image Upload fields, the response has the path of the uploaded file. To download the file, use the path in Download a file .',
	},
	'records.search': {
		riskLevel: 'read',
		description:
			'Retrieves the records that match your conditions. Operators by field type Field type Operators Value Single Line, Multi Line, Email, Website, Regular Expression, Terms and Conditions, Dropdown, Radio, Unique ID (text) equals, not_equals, contains, not_contains, starts_with, ends_with, is_empty, is_not_empty Text Number, Decimal, Currency, Rating, Formula, Unique ID (numeric), Date, Month-Year, Date-Time, ADDED_TIME, MODIFIED_TIME equals, not_equals, less_than, greater_than, less_equal, greater_equal, is_empty, is_not_empty Number: 10.5 Date: yyyy-MM-dd Month-Year: yyyy-MM Date-Time: yyyy-MM-ddTHH:mm:ssZ Slider equals, not_equals, less_than, greater_than, less_equal, greater_equal Number Time, Phone, Name, Address equals, not_equals, is_empty, is_not_empty Text Time: HH:mm , 24-hour Name, Address: also send input_api_name Checkbox, Multiple Choice, Image Choice, File Upload, Image Upload, Media Upload contains, not_contains, is_empty, is_not_empty Text Random ID equals, is_empty, is_not_empty Text Yes or No is_empty, is_not_empty None Signature is_empty, is_not_empty None',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'List reports for the form, newest first by default.',
	},
	'reports.listRecords': {
		riskLevel: 'read',
		description:
			"Returns the records in a report. The report's filter is applied and only its columns are returned.",
	},
	'reports.searchRecords': {
		riskLevel: 'read',
		description:
			'Searches the records from a report and returns the ones that match your conditions. You can combine up to 5 conditions in a single search. The report’s filter is always applied, in addition to your conditions. This API uses POST, but it doesn’t change any data. If you send an empty body, it returns the first 50 records of the report. Operators by field type Field type Operators Value Single Line, Multi Line, Email, Website, Regular Expression, Terms and Conditions, Dropdown, Radio, Unique ID (text) equals, not_equals, contains, not_contains, starts_with, ends_with, is_empty, is_not_empty Text Number, Decimal, Currency, Rating, Formula, Unique ID (numeric), Date, Month-Year, Date-Time, ADDED_TIME, MODIFIED_TIME equals, not_equals, less_than, greater_than, less_equal, greater_equal, is_empty, is_not_empty Number: 10.5 Date: yyyy-MM-dd Month-Year: yyyy-MM Date-Time: yyyy-MM-ddTHH:mm:ssZ Slider equals, not_equals, less_than, greater_than, less_equal, greater_equal Number Time, Phone, Name, Address equals, not_equals, is_empty, is_not_empty Text Time: HH:mm , 24-hour Name, Address: also send input_api_name Checkbox, Multiple Choice, Image Choice, File Upload, Image Upload, Media Upload contains, not_contains, is_empty, is_not_empty Text Random ID equals, is_empty, is_not_empty Text Yes or No is_empty, is_not_empty None Signature is_empty, is_not_empty None',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohoformsEndpointsNested
>;
