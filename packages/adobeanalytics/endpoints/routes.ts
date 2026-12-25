export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** What a finished change answers: a field by its path, and its value. One of them is enough. */
	says?: Readonly<Record<string, string>>;
	/** The list a finished delete answers with, empty or not. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Works before the company is known. All other calls name one. */
	anyCompany?: true;
	/** A report, which can come back without some of its columns. */
	partial?: true;
	/** A blank answer is documented only when this input is true. */
	blankWhen?: string;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.listCompanies': {
		method: 'GET',
		path: '/discovery/me',
		query: [],
		riskLevel: 'read',
		description:
			'List the Adobe organizations and Analytics companies this sign-in can reach. With more than one company, save the globalCompanyId you want as the company ID of the connection.',
		anyCompany: true,
	},
	'users.me': {
		method: 'GET',
		path: '/users/me',
		query: [],
		riskLevel: 'read',
		description: 'Read the user this sign-in belongs to.',
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'List the users of the company with name, email address, phone number and last access. This is personal data: repeat only what was asked for. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
	},
	'usageLogs.list': {
		method: 'GET',
		path: '/auditlogs/usage',
		query: [
			'startDate',
			'endDate',
			'login',
			'rsid',
			'eventType',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'List what users did in Adobe Analytics: sign-ins, reports, changes. Each row has a login and an IP address. That is personal data: repeat only what was asked for. One call covers 3 months at most. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
	},
	'reports.run': {
		method: 'POST',
		path: '/reports',
		query: [],
		riskLevel: 'read',
		description:
			'Run a report: one or more metrics for a dimension, such as visits by page or by day, or only their totals without a dimension. dimensions.list and metrics.list have the IDs. A page has 50 rows unless settings.limit says more. totalElements is the number of all rows: read further pages, or say that you saw only a part. Dates are in the time zone of the report suite. Adobe allows 12 calls in 6 seconds and stops a call after 60 seconds, so ask for few rows and a short period. When note is there, columns are missing: say so. An empty table can also mean a wrong segment, a mistyped item or missing rights, not only no visits. Whether a value is a percentage shows in the type of the metric (metrics.get, calculatedMetrics.get), not here. A value can be the text NaN or Infinity when Adobe cannot calculate it.',
		partial: true,
	},
	'reports.runRealtime': {
		method: 'POST',
		path: '/reports/realtime',
		query: [],
		riskLevel: 'read',
		description:
			'Read what is happening on a site now, minute by minute. The report suite needs real-time reports turned on for the dimension and metric. The start can be 20 hours back at most. Give the minutes as dimensions with variables/daterangeminute, or get only totals.',
		partial: true,
	},
	'reports.listTopItems': {
		method: 'GET',
		path: '/reports/topItems',
		query: [
			'rsid',
			'dimension',
			'dateRange',
			'search_clause',
			'lookupNoneValues',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the most frequent values of one dimension, such as the top pages, with the itemId that a breakdown needs. The last 90 days when no dates are given. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		rename: { search_clause: 'search-clause' },
	},
	'dimensions.list': {
		method: 'GET',
		path: '/dimensions',
		query: ['rsid', 'segmentable', 'reportable', 'classifiable', 'expansion'],
		riskLevel: 'read',
		description:
			'List the dimensions of a report suite, such as page, country and eVars, with the IDs that reports use.',
		lists: 'csv',
	},
	'dimensions.get': {
		method: 'GET',
		path: '/dimensions/{id}',
		query: ['rsid', 'expansion'],
		riskLevel: 'read',
		description: 'Read one dimension of a report suite.',
		lists: 'csv',
	},
	'metrics.list': {
		method: 'GET',
		path: '/metrics',
		query: ['rsid', 'segmentable', 'expansion'],
		riskLevel: 'read',
		description:
			'List the metrics of a report suite, such as visits, orders and custom events, with the IDs that reports use.',
		lists: 'csv',
	},
	'metrics.get': {
		method: 'GET',
		path: '/metrics/{id}',
		query: ['rsid', 'expansion'],
		riskLevel: 'read',
		description: 'Read one metric of a report suite.',
		lists: 'csv',
	},
	'segments.list': {
		method: 'GET',
		path: '/segments',
		query: [
			'rsids',
			'segmentFilter',
			'name',
			'tagNames',
			'filterByPublishedSegments',
			'limit',
			'page',
			'sortDirection',
			'sortProperty',
			'expansion',
			'includeType',
		],
		riskLevel: 'read',
		description:
			'List segments, the filters that reports use. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'segments.get': {
		method: 'GET',
		path: '/segments/{id}',
		query: ['expansion'],
		riskLevel: 'read',
		description: 'Read a segment. Set expansion to definition for its content.',
		lists: 'csv',
	},
	'segments.create': {
		method: 'POST',
		path: '/segments',
		query: [],
		riskLevel: 'write',
		description:
			'Create a segment. Check the definition with segments.validate first. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared.',
		tells: ['id'],
	},
	'segments.update': {
		method: 'PUT',
		path: '/segments/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name or description of a segment. Everyone it is shared with sees the change. Fields you leave out stay.',
		tells: ['id'],
	},
	'segments.replaceDefinition': {
		method: 'PUT',
		path: '/segments/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the content of a segment. Every report, project and alert that uses it shows other numbers from then on. The old content is gone, so read it first and keep a copy.',
		tells: ['id'],
	},
	'segments.delete': {
		method: 'DELETE',
		path: '/segments/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a segment. It is hidden from everyone, in all menus and lists. Reports and other sources that already use it can still use it, and segments.get still returns it.',
		says: { status: 'ok', result: 'success', '': 'ok' },
	},
	'segments.validate': {
		method: 'POST',
		path: '/segments/validate',
		query: ['rsid'],
		riskLevel: 'read',
		description:
			'Check a segment definition for a report suite without saving it.',
	},
	'calculatedMetrics.list': {
		method: 'GET',
		path: '/calculatedmetrics',
		query: [
			'rsids',
			'ownerId',
			'filterByIds',
			'toBeUsedInRsid',
			'name',
			'tagNames',
			'favorite',
			'approved',
			'limit',
			'page',
			'sortDirection',
			'sortProperty',
			'expansion',
			'includeType',
		],
		riskLevel: 'read',
		description:
			'List calculated metrics. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'calculatedMetrics.get': {
		method: 'GET',
		path: '/calculatedmetrics/{id}',
		query: ['expansion'],
		riskLevel: 'read',
		description:
			'Read a calculated metric. Set expansion to definition for its content.',
		lists: 'csv',
	},
	'calculatedMetrics.create': {
		method: 'POST',
		path: '/calculatedmetrics',
		query: [],
		riskLevel: 'write',
		description:
			'Create a calculated metric. Check the definition with calculatedMetrics.validate first. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared.',
		tells: ['id'],
	},
	'calculatedMetrics.update': {
		method: 'PUT',
		path: '/calculatedmetrics/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name or description of a calculated metric. Everyone it is shared with sees the change. Fields you leave out stay.',
		tells: ['id'],
	},
	'calculatedMetrics.replaceDefinition': {
		method: 'PUT',
		path: '/calculatedmetrics/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the content of a calculated metric. Every report, project and alert that uses it shows other numbers from then on. The old content is gone, so read it first and keep a copy.',
		tells: ['id'],
	},
	'calculatedMetrics.delete': {
		method: 'DELETE',
		path: '/calculatedmetrics/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a calculated metric. Adobe does not say what happens to reports and projects that use it, so look for them first.',
		says: { result: 'success' },
		tells: ['id'],
	},
	'calculatedMetrics.validate': {
		method: 'POST',
		path: '/calculatedmetrics/validate',
		query: [],
		riskLevel: 'read',
		description:
			'Check the definition of a calculated metric without saving it.',
	},
	'calculatedMetrics.listFunctions': {
		method: 'GET',
		path: '/calculatedmetrics/functions',
		query: [],
		riskLevel: 'read',
		description:
			'List the functions a calculated metric can use, such as divide.',
	},
	'calculatedMetrics.getFunction': {
		method: 'GET',
		path: '/calculatedmetrics/functions/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one function with its parameters.',
	},
	'projects.list': {
		method: 'GET',
		path: '/projects?pagination=true',
		query: [
			'includeType',
			'expansion',
			'filterByIds',
			'ownerId',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'List Workspace projects. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'projects.get': {
		method: 'GET',
		path: '/projects/{id}',
		query: ['expansion'],
		riskLevel: 'read',
		description:
			'Read a Workspace project. Set expansion to definition for its content.',
		lists: 'csv',
	},
	'projects.create': {
		method: 'POST',
		path: '/projects',
		query: [],
		riskLevel: 'write',
		description:
			'Create a Workspace project. Check the definition with projects.validate first. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared.',
		tells: ['id'],
	},
	'projects.update': {
		method: 'PUT',
		path: '/projects/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name or description of a Workspace project. Everyone it is shared with sees the change. Fields you leave out stay.',
		tells: ['id'],
	},
	'projects.replaceDefinition': {
		method: 'PUT',
		path: '/projects/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the content of a Workspace project. Everyone it is shared with sees the new content. The old content is gone, so read it first and keep a copy.',
		tells: ['id'],
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/projects/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a Workspace project. It is hidden from everyone it is shared with, in all menus and lists. projects.get still returns it.',
		says: { result: 'success' },
	},
	'projects.validate': {
		method: 'POST',
		path: '/projects/validate',
		query: ['rsid'],
		riskLevel: 'read',
		description:
			'Check the definition of a Workspace project for a report suite without saving it.',
	},
	'dateRanges.list': {
		method: 'GET',
		path: '/dateranges',
		query: [
			'includeType',
			'expansion',
			'filterByIds',
			'filterByModifiedAfter',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'List saved date ranges. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'dateRanges.get': {
		method: 'GET',
		path: '/dateranges/{id}',
		query: ['expansion'],
		riskLevel: 'read',
		description: 'Read one saved date range.',
		lists: 'csv',
	},
	'dateRanges.create': {
		method: 'POST',
		path: '/dateranges',
		query: [],
		riskLevel: 'write',
		description:
			'Save a date range for use in reports. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared.',
		tells: ['id'],
	},
	'dateRanges.update': {
		method: 'PUT',
		path: '/dateranges/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a saved date range. Fields you leave out stay. Projects that use it show the new period. Templates cannot be changed.',
		tells: ['id'],
	},
	'dateRanges.delete': {
		method: 'DELETE',
		path: '/dateranges/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a saved date range for good.',
		says: { result: 'success' },
	},
	'annotations.list': {
		method: 'GET',
		path: '/annotations',
		query: [
			'expansion',
			'includeType',
			'filterByIds',
			'filterByModifiedAfter',
			'filterByDateRange',
			'limit',
			'page',
			'sortDirection',
			'sortProperty',
		],
		riskLevel: 'read',
		description:
			'List annotations, the notes on dates that people see in their reports. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'annotations.get': {
		method: 'GET',
		path: '/annotations/{id}',
		query: ['expansion'],
		riskLevel: 'read',
		description: 'Read one annotation.',
		lists: 'csv',
	},
	'annotations.create': {
		method: 'POST',
		path: '/annotations',
		query: [],
		riskLevel: 'write',
		description:
			'Add a note to a date or a period, such as a launch or an outage. People you share it with see it in their reports. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared.',
		tells: ['id'],
	},
	'annotations.update': {
		method: 'PUT',
		path: '/annotations/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change an annotation. Fields you leave out stay.',
		tells: ['id'],
	},
	'annotations.delete': {
		method: 'DELETE',
		path: '/annotations/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an annotation. It is hidden from everyone, in all menus and lists. annotations.get still returns it.',
		says: { result: 'success' },
	},
	'reportSuites.list': {
		method: 'GET',
		path: '/reportsuites/collections/suites',
		query: ['limit', 'page', 'expansion', 'rsids', 'rsidContains'],
		riskLevel: 'read',
		description:
			'List the report suites of the company, each the data of a site or an app. Most other calls need an rsid from here. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'reportSuites.get': {
		method: 'GET',
		path: '/reportsuites/collections/suites/{rsid}',
		query: ['expansion'],
		riskLevel: 'read',
		description:
			'Read one report suite. expansion adds settings, such as timezone and currency.',
		lists: 'csv',
	},
	'reportSuites.listTimezones': {
		method: 'GET',
		path: '/reportsuites/reportsuites/timezones',
		query: [],
		riskLevel: 'read',
		description: 'List the time zones a report suite can have.',
	},
	'reportSuites.listMarketingChannels': {
		method: 'POST',
		path: '/marketingchannels',
		query: [],
		riskLevel: 'read',
		description:
			'List the marketing channels of report suites, such as paid search and email.',
	},
	'virtualReportSuites.list': {
		method: 'GET',
		path: '/reportsuites/virtualreportsuites',
		query: ['limit', 'page', 'expansion', 'idContains'],
		riskLevel: 'read',
		description:
			'List virtual report suites, the limited views on a report suite. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'virtualReportSuites.get': {
		method: 'GET',
		path: '/reportsuites/virtualreportsuites/{id}',
		query: ['expansion'],
		riskLevel: 'read',
		description: 'Read one virtual report suite.',
		lists: 'csv',
	},
	'virtualReportSuites.validate': {
		method: 'POST',
		path: '/reportsuites/virtualreportsuites/validate',
		query: [],
		riskLevel: 'read',
		description:
			'Check the settings of a virtual report suite without saving it.',
	},
	'virtualReportSuites.create': {
		method: 'POST',
		path: '/reportsuites/virtualreportsuites',
		query: [],
		riskLevel: 'write',
		description:
			'Create a virtual report suite: a view on a report suite with segments of its own.',
		tells: ['id'],
	},
	'virtualReportSuites.update': {
		method: 'PUT',
		path: '/reportsuites/virtualreportsuites/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a virtual report suite. Everyone who reports on it sees other data when its segments, parent or time zone change.',
		tells: ['id'],
	},
	'virtualReportSuites.delete': {
		method: 'DELETE',
		path: '/reportsuites/virtualreportsuites/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a virtual report suite. Adobe marks it as deleted. It does not say what happens to projects that use it, so look for them first. The data of its parent stays.',
		says: { result: 'success' },
	},
	'tags.list': {
		method: 'GET',
		path: '/componentmetadata/tags',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'List the tags of the company. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
	},
	'tags.get': {
		method: 'GET',
		path: '/componentmetadata/tags/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one tag with the components that have it.',
	},
	'tags.listForComponent': {
		method: 'GET',
		path: '/componentmetadata/tags/search',
		query: ['componentId', 'componentType'],
		riskLevel: 'read',
		description: 'List the tags of one component, such as a segment.',
	},
	'tags.findComponents': {
		method: 'GET',
		path: '/componentmetadata/tags/tagnames',
		query: ['tagNames', 'componentType'],
		riskLevel: 'read',
		description:
			'Find the components that have a tag, by tag name. Several names go in one text with commas between them.',
	},
	'tags.create': {
		method: 'POST',
		path: '/componentmetadata/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Create tags, and put them on components. When Adobe refuses some of them, the error says which, and the others may be saved.',
		tells: ['id'],
	},
	'tags.replaceForComponents': {
		method: 'PUT',
		path: '/componentmetadata/tags/tagitems',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the tags of components. All tags they had before are removed, so give the full list. When Adobe refuses some of them, the error says which, and the others may be saved.',
		tells: ['componentId'],
	},
	'tags.removeFromComponents': {
		method: 'DELETE',
		path: '/componentmetadata/tags',
		query: ['componentIds', 'componentType'],
		riskLevel: 'destructive',
		description: 'Remove all tags from components.',
		lists: 'csv',
		says: { 'status.success': 'true' },
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/componentmetadata/tags/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a tag. It is removed from every component that has it.',
		says: { 'status.success': 'true' },
	},
	'shares.list': {
		method: 'GET',
		path: '/componentmetadata/shares',
		query: ['includeType', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'List what you shared with others. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
		lists: 'csv',
	},
	'shares.get': {
		method: 'GET',
		path: '/componentmetadata/shares/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one share.',
	},
	'shares.listSharedWithMe': {
		method: 'GET',
		path: '/componentmetadata/shares/sharedto/me',
		query: ['componentType'],
		riskLevel: 'read',
		description: 'List the IDs of the components others shared with you.',
	},
	'shares.listForComponents': {
		method: 'POST',
		path: '/componentmetadata/shares/component/search',
		query: ['expansion', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'List with whom components are shared, and what they may do. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true.',
	},
	'shares.create': {
		method: 'POST',
		path: '/componentmetadata/shares',
		query: [],
		riskLevel: 'destructive',
		description:
			'Share a segment or a project with a user, a group or everyone in the company. For a project, accessLevel says what they may do with it.',
		tells: ['shareId'],
	},
	'shares.replaceForComponents': {
		method: 'PUT',
		path: '/componentmetadata/shares',
		query: ['useCache'],
		riskLevel: 'destructive',
		description:
			'Set with whom components are shared. All shares they had before are removed, so read shares.listForComponents and give the full list back, each with its accessLevel. Adobe does not say what someone may do when that is left out. When Adobe refuses some components, the error says which, and the others may be saved.',
		says: { 'status.success': 'true' },
	},
	'shares.delete': {
		method: 'DELETE',
		path: '/componentmetadata/shares/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a share from a component: the user, the group or everyone it was made for.',
		says: { 'status.success': 'true' },
	},
	'dataWarehouse.listRequests': {
		method: 'GET',
		path: '/data_warehouse/scheduled',
		query: [
			'rsid',
			'createdAfter',
			'createdBefore',
			'updatedAfter',
			'updatedBefore',
			'status',
			'sort',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the Data Warehouse requests of a report suite, with their schedule and status. Adobe has no further pages here. When the list is as long as limit, narrow the dates or raise limit, or say that you saw only a part.',
	},
	'dataWarehouse.getRequest': {
		method: 'GET',
		path: '/data_warehouse/scheduled/{UUID}',
		query: [],
		riskLevel: 'read',
		description: 'Read one Data Warehouse request.',
	},
	'dataWarehouse.listReports': {
		method: 'GET',
		path: '/data_warehouse/report',
		query: [
			'scheduledRequestUUID',
			'createdAfter',
			'createdBefore',
			'updatedAfter',
			'updatedBefore',
			'status',
			'sort',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the reports that one Data Warehouse request made or is making, with their status. Adobe has no further pages here. When the list is as long as limit, narrow the dates or raise limit, or say that you saw only a part.',
	},
	'dataWarehouse.getReport': {
		method: 'GET',
		path: '/data_warehouse/report/{UUID}',
		query: [],
		riskLevel: 'read',
		description: 'Read one Data Warehouse report, with its delivery status.',
	},
	'dataWarehouse.resendReport': {
		method: 'PUT',
		path: '/data_warehouse/report/{UUID}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a finished Data Warehouse report to its destination once more, such as an email address or a storage bucket.',
		tells: ['delivery', 'outputFile', 'metadata', 'report'],
	},
	'classifications.listDatasets': {
		method: 'GET',
		path: '/classifications/datasets/compatibilityMetrics/{rsid}',
		query: [],
		riskLevel: 'read',
		description:
			'List what can be classified in a report suite, with the dataset IDs that imports and exports need.',
	},
	'classifications.getDataset': {
		method: 'GET',
		path: '/classifications/datasets/{dataset_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one classification dataset with its columns.',
	},
	'classifications.listJobs': {
		method: 'GET',
		path: '/classifications/job/byDataset/{dataset_id}',
		query: ['lookbackDays', 'page', 'size'],
		riskLevel: 'read',
		description: 'List the import and export jobs of a classification dataset.',
	},
	'classifications.getJob': {
		method: 'GET',
		path: '/classifications/job/{job_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the status of one classification job.',
	},
	'classifications.importRows': {
		method: 'POST',
		path: '/classifications/job/import/json/{dataset_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Import classification values for keys, such as the product name for a product ID. Values that a key has already can be overwritten, and reports show the new ones. Leave out the columns you have no value for. To empty one cell, give the row action delete-field with an empty text for the column. An empty text without it empties the whole column for every key, and is refused unless clearColumn is true. delete-key removes a key with all its values. It runs in the background: read classifications.getJob.',
		tells: ['import_job_id', 'api_job_id'],
	},
	'classifications.listExportFiles': {
		method: 'GET',
		path: '/classifications/job/export/file/{job_id}/list',
		query: [],
		riskLevel: 'read',
		description: 'List the files of a finished export job.',
	},
	'dataSources.listAccounts': {
		method: 'GET',
		path: '/datasources/account/{report_suite_id}',
		query: [],
		riskLevel: 'read',
		description:
			'List the Data Sources accounts of a report suite, which take in data from outside. FTP logins are left out.',
	},
	'dataSources.getAccount': {
		method: 'GET',
		path: '/datasources/account/{report_suite_id}/{data_source_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one Data Sources account. The FTP login is left out.',
	},
	'dataSources.listJobs': {
		method: 'GET',
		path: '/datasources/job/{report_suite_id}/{data_source_id}',
		query: ['status', 'start_date', 'end_date', 'page'],
		riskLevel: 'read',
		description:
			'List the uploads to a Data Sources account with status and errors.',
	},
	'dataSources.getJob': {
		method: 'GET',
		path: '/datasources/job/{report_suite_id}/{data_source_id}/{job_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one upload to a Data Sources account.',
	},
	'dataRepair.estimate': {
		method: 'GET',
		path: '/datarepair/v1/{reportSuiteId}/serverCallEstimate',
		query: ['dateRangeStart', 'dateRangeEnd'],
		riskLevel: 'read',
		description:
			'Count the server calls a data repair would scan, which sets its price. The reply has the validationToken that dataRepair.createJob needs, for the same dates. Data Repair is a paid extra.',
	},
	'dataRepair.createJob': {
		method: 'POST',
		path: '/datarepair/v1/{reportSuiteId}/job',
		query: [
			'validationToken',
			'validateOnly',
			'dateRangeStart',
			'dateRangeEnd',
		],
		riskLevel: 'destructive',
		description:
			'Permanently delete or change collected data of a report suite, in the rows a filter matches. This cannot be undone, it also reaches the data sent on to Adobe Experience Platform, and Adobe charges for the rows it scans. Every delete needs a filter: without one Adobe clears the variable in every row. The dates are the ones of the estimate, in the time zone of the report suite, and end before the current month. One job runs at a time in a report suite. Set validateOnly true first, and try it on a development report suite and one day. Then follow dataRepair.getJob.',
		blankWhen: 'validateOnly',
		tells: ['jobId'],
	},
	'dataRepair.listJobs': {
		method: 'GET',
		path: '/datarepair/v1/{reportSuiteId}/job',
		query: [],
		riskLevel: 'read',
		description: 'List the data repair jobs of a report suite.',
	},
	'dataRepair.getJob': {
		method: 'GET',
		path: '/datarepair/v1/{reportSuiteId}/job/{jobId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the progress of one data repair job.',
	},
} as const satisfies Record<string, Route>;
