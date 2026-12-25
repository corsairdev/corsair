import type { Route } from '../transport';

// https://openobserve.ai/docs/api/
export const routes = {
	'organizations.list': {
		method: 'GET',
		path: '/organizations',
		riskLevel: 'read',
		description:
			'Lists the organizations this user can see. This connection works in one of them.',
	},
	'alerts.list': {
		method: 'GET',
		path: '/v2/{org_id}/alerts',
		query: [
			'folder',
			'stream_type',
			'stream_name',
			'alert_name_substring',
			'owner',
			'enabled',
			'alert_type',
			'tags',
			'page_idx',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'Lists alerts with what they look for and when they last fired.',
	},
	'alerts.create': {
		method: 'POST',
		path: '/v2/{org_id}/alerts',
		query: ['folder'],
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes an alert. When it is enabled, it sends messages to its destinations as soon as it fires.',
	},
	'alerts.previewSql': {
		method: 'POST',
		path: '/v2/{org_id}/alerts/generate_sql',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Gives the SQL that simple conditions stand for, to try with search.run.',
	},
	'alerts.listHistory': {
		method: 'GET',
		path: '/v2/{org_id}/alerts/history',
		query: ['alert_id', 'start_time', 'end_time', 'from', 'size', 'sort_order'],
		riskLevel: 'read',
		description:
			'Lists the times alerts fired or failed, with the outcome of their messages.',
	},
	'alerts.move': {
		method: 'PATCH',
		path: '/v2/{org_id}/alerts/move',
		body: 'json',
		riskLevel: 'write',
		description: 'Moves alerts to another folder.',
	},
	'alerts.listTags': {
		method: 'GET',
		path: '/v2/{org_id}/alerts/tags',
		riskLevel: 'read',
		description: 'Lists the tags that alerts have.',
	},
	'alerts.get': {
		method: 'GET',
		path: '/v2/{org_id}/alerts/{alert_id}',
		riskLevel: 'read',
		description: 'Gives one alert with all its settings.',
	},
	'alerts.update': {
		method: 'PUT',
		path: '/v2/{org_id}/alerts/{alert_id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes an alert and keeps what is left out. A change made by someone else at the same moment is not overwritten.',
	},
	'alerts.delete': {
		method: 'DELETE',
		path: '/v2/{org_id}/alerts/{alert_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an alert for good.',
	},
	'alerts.acknowledge': {
		method: 'POST',
		path: '/v2/{org_id}/alerts/{alert_id}/ack',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Says that someone looks at an alert that fires. It sends no more messages until it is over.',
	},
	'alerts.listAcknowledgements': {
		method: 'GET',
		path: '/v2/{org_id}/alerts/{alert_id}/acks',
		riskLevel: 'read',
		description: 'Lists who acknowledged an alert that fires.',
	},
	'alerts.copy': {
		method: 'POST',
		path: '/v2/{org_id}/alerts/{alert_id}/clone',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a copy of an alert. The copy is on when the alert is on.',
	},
	'alerts.setEnabled': {
		method: 'PATCH',
		path: '/v2/{org_id}/alerts/{alert_id}/enable',
		query: ['enabled'],
		riskLevel: 'destructive',
		description:
			'Switches an alert on or off. An alert that is off checks nothing and tells nobody.',
	},
	'alerts.sendNow': {
		method: 'PATCH',
		path: '/v2/{org_id}/alerts/{alert_id}/trigger',
		riskLevel: 'destructive',
		description:
			'Sends the message of an alert to its destinations now, whether it fires or not.',
	},
	'alerts.unacknowledge': {
		method: 'POST',
		path: '/v2/{org_id}/alerts/{alert_id}/unack',
		riskLevel: 'destructive',
		description:
			'Takes the acknowledgement of an alert back. Messages go out again.',
	},
	'folders.list': {
		method: 'GET',
		path: '/v2/{org_id}/folders/{folder_type}',
		riskLevel: 'read',
		description: 'Lists the folders of dashboards, alerts or reports.',
	},
	'folders.create': {
		method: 'POST',
		path: '/v2/{org_id}/folders/{folder_type}',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes a folder.',
	},
	'folders.get': {
		method: 'GET',
		path: '/v2/{org_id}/folders/{folder_type}/{folder_id}',
		riskLevel: 'read',
		description: 'Gives one folder.',
	},
	'folders.update': {
		method: 'PUT',
		path: '/v2/{org_id}/folders/{folder_type}/{folder_id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name or description of a folder.',
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/v2/{org_id}/folders/{folder_type}/{folder_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an empty folder. Refused while something is in it, and for the folder default.',
	},
	'reports.list': {
		method: 'GET',
		path: '/v2/{org_id}/reports',
		query: ['folder', 'dashboard_id', 'report_name_substring'],
		riskLevel: 'read',
		description: 'Lists the reports that mail dashboards on a schedule.',
	},
	'reports.create': {
		method: 'POST',
		path: '/v2/{org_id}/reports',
		query: ['folder'],
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes a report that mails a dashboard as a PDF on a schedule. The server needs mail and a report server set up.',
	},
	'reports.listHistory': {
		method: 'GET',
		path: '/v2/{org_id}/reports/history',
		query: ['report_id', 'start_time', 'end_time', 'status', 'from', 'size'],
		riskLevel: 'read',
		description: 'Lists the times reports went out or failed.',
	},
	'reports.move': {
		method: 'PATCH',
		path: '/v2/{org_id}/reports/move',
		body: 'json',
		riskLevel: 'write',
		description: 'Moves reports to another folder.',
	},
	'reports.get': {
		method: 'GET',
		path: '/v2/{org_id}/reports/{report_id}',
		riskLevel: 'read',
		description: 'Gives one report with its people and schedule.',
	},
	'reports.update': {
		method: 'PUT',
		path: '/v2/{org_id}/reports/{report_id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a report and keeps what is left out. A change someone else makes at the same moment can be lost, so a person they took out can get the mail again.',
	},
	'reports.delete': {
		method: 'DELETE',
		path: '/v2/{org_id}/reports/{report_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a report for good.',
	},
	'reports.setEnabled': {
		method: 'PATCH',
		path: '/v2/{org_id}/reports/{report_id}/enable',
		query: ['enabled'],
		riskLevel: 'destructive',
		description: 'Switches a report on or off.',
	},
	'reports.sendNow': {
		method: 'PUT',
		path: '/v2/{org_id}/reports/{report_id}/trigger',
		riskLevel: 'destructive',
		description: 'Mails a report to its people now.',
	},
	'search.run': {
		method: 'POST',
		path: '/{org_id}/_search',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Searches logs, metrics or traces with SQL in a time range. total counts the rows of this answer, not all that match: as many rows as size means there can be more. A stream can have a longest time range. The server then searches a shorter one, and says so in function_error, new_start_time and new_end_time. Passwords, tokens and the like in the rows come back as [hidden] where a name or a form gives them away. A query that gives such a field another name shows it.',
	},
	'alertDestinations.list': {
		method: 'GET',
		path: '/{org_id}/alerts/destinations',
		riskLevel: 'read',
		description:
			'Lists the addresses and people that alerts can tell, without their secrets.',
	},
	'alertDestinations.create': {
		method: 'POST',
		path: '/{org_id}/alerts/destinations',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes a destination: a web address or people to mail. Alerts that use it send data there.',
	},
	'alertDestinations.get': {
		method: 'GET',
		path: '/{org_id}/alerts/destinations/{destination_name}',
		riskLevel: 'read',
		description: 'Gives one destination, without its secrets.',
	},
	'alertDestinations.update': {
		method: 'PUT',
		path: '/{org_id}/alerts/destinations/{destination_name}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a destination of type http or email and keeps what is left out. An address on another server is refused while headers, metadata or a certificate setting of the old one would go along. A change someone else makes at the same moment can be lost. Alerts that use it send to the new one at once.',
	},
	'alertDestinations.delete': {
		method: 'DELETE',
		path: '/{org_id}/alerts/destinations/{destination_name}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a destination for good. The server refuses it while an alert uses it.',
	},
	'alertDestinations.sendTest': {
		method: 'POST',
		path: '/{org_id}/alerts/destinations/{destination_name}/test_send',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Sends a message with sample data to a destination.',
	},
	'alertTemplates.list': {
		method: 'GET',
		path: '/{org_id}/alerts/templates',
		riskLevel: 'read',
		description:
			'Lists the templates for messages, those that come with OpenObserve too.',
	},
	'alertTemplates.create': {
		method: 'POST',
		path: '/{org_id}/alerts/templates',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description: 'Makes a template for messages.',
	},
	'alertTemplates.get': {
		method: 'GET',
		path: '/{org_id}/alerts/templates/{template_name}',
		riskLevel: 'read',
		description: 'Gives one template.',
	},
	'alertTemplates.update': {
		method: 'PUT',
		path: '/{org_id}/alerts/templates/{template_name}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a template. Every alert that uses it sends the new text at once.',
	},
	'alertTemplates.delete': {
		method: 'DELETE',
		path: '/{org_id}/alerts/templates/{template_name}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a template for good. The server refuses it while something uses it.',
	},
	'organizations.getServerConfig': {
		method: 'GET',
		path: '/{org_id}/config',
		riskLevel: 'read',
		description: 'Gives the version and limits of the server.',
	},
	'dashboards.list': {
		method: 'GET',
		path: '/{org_id}/dashboards',
		query: ['folder', 'title', 'pageSize'],
		riskLevel: 'read',
		description: 'Lists dashboards with their tabs and panels.',
	},
	'dashboards.create': {
		method: 'POST',
		path: '/{org_id}/dashboards',
		query: ['folder'],
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Makes a dashboard without panels. Add them with dashboards.addPanel.',
	},
	'dashboards.move': {
		method: 'PATCH',
		path: '/{org_id}/dashboards/move',
		body: 'json',
		riskLevel: 'write',
		description: 'Moves dashboards to another folder.',
	},
	'dashboards.get': {
		method: 'GET',
		path: '/{org_id}/dashboards/{dashboard_id}',
		riskLevel: 'read',
		description: 'Gives one dashboard with its tabs, panels and queries.',
	},
	'dashboards.update': {
		method: 'PUT',
		path: '/{org_id}/dashboards/{dashboard_id}',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Changes the title, description or refresh of a dashboard and keeps the rest.',
	},
	'dashboards.delete': {
		method: 'DELETE',
		path: '/{org_id}/dashboards/{dashboard_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a dashboard with its panels for good, takes back its public links, and deletes the reports that have no other dashboard. The answer names those reports.',
	},
	'dashboards.listAnnotations': {
		method: 'GET',
		path: '/{org_id}/dashboards/{dashboard_id}/annotations',
		query: ['start_time', 'end_time', 'panels'],
		comma: ['panels'],
		riskLevel: 'read',
		description:
			'Lists the notes on the time axis of a dashboard in a time range.',
	},
	'dashboards.addAnnotations': {
		method: 'POST',
		path: '/{org_id}/dashboards/{dashboard_id}/annotations',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description: 'Adds notes to the time axis of panels, such as a release.',
	},
	'dashboards.deleteAnnotations': {
		method: 'DELETE',
		path: '/{org_id}/dashboards/{dashboard_id}/annotations',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes notes from the time axis for good.',
	},
	'dashboards.addPanel': {
		method: 'POST',
		path: '/{org_id}/dashboards/{dashboard_id}/panels',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Adds a panel with a chart, table, number or text to a dashboard.',
	},
	'dashboards.updatePanel': {
		method: 'PUT',
		path: '/{org_id}/dashboards/{dashboard_id}/panels/{panel_id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a panel and keeps what is left out. queries replaces all its queries and their settings.',
	},
	'dashboards.deletePanel': {
		method: 'DELETE',
		path: '/{org_id}/dashboards/{dashboard_id}/panels/{panel_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one panel for good.',
	},
	'enrichmentTables.listImports': {
		method: 'GET',
		path: '/{org_id}/enrichment_tables/status',
		riskLevel: 'read',
		description: 'Lists the imports of lookup tables with their state.',
	},
	'enrichmentTables.importFromUrl': {
		method: 'POST',
		path: '/{org_id}/enrichment_tables/{table_name}/url',
		query: ['append'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Loads a CSV file from an address into a lookup table, in the background. With append false it replaces the whole table.',
	},
	'functions.list': {
		method: 'GET',
		path: '/{org_id}/functions',
		riskLevel: 'read',
		description: 'Lists functions with their code.',
	},
	'functions.create': {
		method: 'POST',
		path: '/{org_id}/functions',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Makes a function in VRL that a pipeline or query can use on each record.',
	},
	'functions.test': {
		method: 'POST',
		path: '/{org_id}/functions/test',
		body: 'json',
		riskLevel: 'read',
		description:
			'Runs VRL code on sample records and gives the outcome. Nothing is saved.',
	},
	'functions.listPipelines': {
		method: 'GET',
		path: '/{org_id}/functions/{name}',
		riskLevel: 'read',
		description: 'Lists the pipelines that use a function.',
	},
	'functions.update': {
		method: 'PUT',
		path: '/{org_id}/functions/{name}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes the code of a function. Pipelines that use it run the new code at once.',
	},
	'functions.delete': {
		method: 'DELETE',
		path: '/{org_id}/functions/{name}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a function for good. The server refuses it while a pipeline uses it.',
	},
	'metrics.add': {
		method: 'POST',
		path: '/{org_id}/ingest/metrics/_json',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds values to metrics. They cannot be taken out one by one, and alerts act on them. A label cannot be called value, which is the number itself.',
	},
	'keyValues.list': {
		method: 'GET',
		path: '/{org_id}/kv',
		query: ['prefix'],
		riskLevel: 'read',
		description: 'Lists the keys of the key-value store.',
	},
	'keyValues.get': {
		method: 'GET',
		path: '/{org_id}/kv/{key}',
		reply: 'text',
		accept: 'text/plain',
		riskLevel: 'read',
		description:
			'Gives the value of a key. The value of a key that is called a password, token or the like comes back as [hidden].',
	},
	'keyValues.set': {
		method: 'POST',
		path: '/{org_id}/kv/{key}',
		body: 'json',
		reply: 'text',
		accept: 'text/plain',
		whole: true,
		contentType: 'text/plain',
		riskLevel: 'destructive',
		description:
			'Saves a value under a key. A value that was there is replaced.',
	},
	'keyValues.delete': {
		method: 'DELETE',
		path: '/{org_id}/kv/{key}',
		reply: 'text',
		accept: 'text/plain',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a key with its value for good.',
	},
	'metrics.getUsage': {
		method: 'GET',
		path: '/{org_id}/metrics/usage',
		riskLevel: 'read',
		description:
			'Counts for each metric the dashboards, alerts and pipelines that use it.',
	},
	'organizations.getOverview': {
		method: 'GET',
		path: '/{org_id}/overview',
		query: ['top'],
		riskLevel: 'read',
		description:
			'Gives the largest streams, the alerts that fire and the state of pipelines.',
	},
	'pipelines.list': {
		method: 'GET',
		path: '/{org_id}/pipelines',
		riskLevel: 'read',
		description: 'Lists pipelines with their nodes.',
	},
	'pipelines.create': {
		method: 'POST',
		path: '/{org_id}/pipelines',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Makes a pipeline and starts it. New data of a realtime source then goes only where the pipeline sends it: without an output node for the source stream, that stream gets nothing any more. The name is saved in small letters.',
	},
	'pipelines.update': {
		method: 'PUT',
		path: '/{org_id}/pipelines',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a pipeline and keeps what is left out. It works on new data at once.',
	},
	'pipelines.listHistory': {
		method: 'GET',
		path: '/{org_id}/pipelines/history',
		query: [
			'pipeline_id',
			'start_time',
			'end_time',
			'from',
			'size',
			'sort_order',
		],
		riskLevel: 'read',
		description: 'Lists the runs of pipelines on a schedule.',
	},
	'pipelines.listStreams': {
		method: 'GET',
		path: '/{org_id}/pipelines/streams',
		riskLevel: 'read',
		description: 'Lists the streams that have a pipeline.',
	},
	'pipelines.get': {
		method: 'GET',
		path: '/{org_id}/pipelines/{pipeline_id}',
		riskLevel: 'read',
		description: 'Gives one pipeline.',
	},
	'pipelines.delete': {
		method: 'DELETE',
		path: '/{org_id}/pipelines/{pipeline_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a pipeline for good. Data it wrote stays, and new data goes to the source stream as it is, with nothing filtered or masked any more.',
	},
	'pipelines.setEnabled': {
		method: 'PUT',
		path: '/{org_id}/pipelines/{pipeline_id}/enable',
		query: ['enabled'],
		riskLevel: 'destructive',
		description:
			'Switches a pipeline on or off. While it is off, new data goes to the source stream as it is, with nothing filtered or masked.',
	},
	'metrics.listLabelValues': {
		method: 'GET',
		path: '/{org_id}/prometheus/api/v1/label/{label_name}/values',
		query: ['match', 'start', 'end'],
		riskLevel: 'read',
		description: 'Lists the values of one label.',
	},
	'metrics.listLabels': {
		method: 'GET',
		path: '/{org_id}/prometheus/api/v1/labels',
		query: ['match', 'start', 'end'],
		riskLevel: 'read',
		description: 'Lists the names of labels.',
	},
	'metrics.list': {
		method: 'GET',
		path: '/{org_id}/prometheus/api/v1/metadata',
		query: ['metric', 'limit'],
		riskLevel: 'read',
		description: 'Lists metrics with their type, unit and help text.',
	},
	'metrics.query': {
		method: 'GET',
		path: '/{org_id}/prometheus/api/v1/query',
		query: ['query', 'time'],
		riskLevel: 'read',
		description: 'Runs a PromQL query for one moment.',
	},
	'metrics.queryRange': {
		method: 'GET',
		path: '/{org_id}/prometheus/api/v1/query_range',
		query: ['query', 'start', 'end', 'step'],
		riskLevel: 'read',
		description:
			'Runs a PromQL query over a time range, with a value for every step.',
	},
	'metrics.listSeries': {
		method: 'GET',
		path: '/{org_id}/prometheus/api/v1/series',
		query: ['match', 'start', 'end'],
		riskLevel: 'read',
		description: 'Lists the series that match a selector.',
	},
	'search.listFunctions': {
		method: 'GET',
		path: '/{org_id}/query_functions',
		riskLevel: 'read',
		description: 'Lists the SQL functions a query can use.',
	},
	'search.listHistory': {
		method: 'GET',
		path: '/{org_id}/query_history',
		query: [
			'source',
			'status',
			'stream',
			'q',
			'starred',
			'ran_from',
			'ran_to',
			'limit',
			'offset',
		],
		comma: ['source'],
		riskLevel: 'read',
		description:
			'Lists the queries this user ran in the pages of OpenObserve, newest first.',
	},
	'organizations.rename': {
		method: 'PUT',
		path: '/{org_id}/rename',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name of the organization. Its identifier stays. Only the root user can do this.',
	},
	'search.describe': {
		method: 'POST',
		path: '/{org_id}/result_schema',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Gives the columns a query would have, split in groups, times and numbers.',
	},
	'serviceAccounts.list': {
		method: 'GET',
		path: '/{org_id}/service_accounts',
		riskLevel: 'read',
		description: 'Lists service accounts, without their tokens.',
	},
	'serviceAccounts.delete': {
		method: 'DELETE',
		path: '/{org_id}/service_accounts/{email}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a service account. What uses its token stops working at once. The one of this connection is refused.',
	},
	'organizations.getSettings': {
		method: 'GET',
		path: '/{org_id}/settings',
		riskLevel: 'read',
		description: 'Gives the settings of the organization.',
	},
	'organizations.updateSettings': {
		method: 'POST',
		path: '/{org_id}/settings',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Changes settings of the organization and keeps the others.',
	},
	'streams.list': {
		method: 'GET',
		path: '/{org_id}/streams',
		query: ['type', 'keyword', 'offset', 'limit', 'sort'],
		riskLevel: 'read',
		description:
			'Lists streams with their size and number of records, without their fields.',
	},
	'streams.create': {
		method: 'POST',
		path: '/{org_id}/streams/{stream_name}',
		query: ['type'],
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Makes an empty stream. Adding records to a new name does so as well.',
	},
	'streams.delete': {
		method: 'DELETE',
		path: '/{org_id}/streams/{stream_name}',
		query: ['type', 'delete_all'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a stream with all its data for good, and with delete_all also every alert and pipeline that uses it.',
	},
	'streams.deleteData': {
		method: 'DELETE',
		path: '/{org_id}/streams/{stream_name}/data_by_time_range',
		query: ['type', 'start', 'end'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all data of a stream in a time range for good. A range that covers everything is refused: that is what streams.delete is for. It works in the background: see streams.getDeletion.',
	},
	'streams.getDeletion': {
		method: 'GET',
		path: '/{org_id}/streams/{stream_name}/data_by_time_range/status/{id}',
		riskLevel: 'read',
		description: 'Tells how far a deletion of data is.',
	},
	'streams.deleteFields': {
		method: 'PUT',
		path: '/{org_id}/streams/{stream_name}/delete_fields',
		query: ['type'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes fields out of a stream. Queries, alerts and dashboards that use them fail.',
	},
	'streams.get': {
		method: 'GET',
		path: '/{org_id}/streams/{stream_name}/schema',
		query: ['type', 'keyword', 'offset', 'limit'],
		riskLevel: 'read',
		description: 'Gives a stream with its fields and settings.',
	},
	'streams.updateSettings': {
		method: 'PUT',
		path: '/{org_id}/streams/{stream_name}/settings',
		query: ['type'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes settings of a stream and keeps the others. A shorter data_retention deletes older data for good, and 0 can be shorter than what it was.',
	},
	'organizations.getSummary': {
		method: 'GET',
		path: '/{org_id}/summary',
		riskLevel: 'read',
		description:
			'Counts streams, records, pipelines, alerts, functions and dashboards.',
	},
	'users.list': {
		method: 'GET',
		path: '/{org_id}/users',
		riskLevel: 'read',
		description: 'Lists the members of the organization with their role.',
	},
	'users.create': {
		method: 'POST',
		path: '/{org_id}/users',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a new user in the organization, who can sign in at once. It sends no mail. Someone who has a user on this server already keeps the old password. OpenObserve Cloud refuses this: people are invited there.',
	},
	'users.listRoles': {
		method: 'GET',
		path: '/{org_id}/users/roles',
		riskLevel: 'read',
		description: 'Lists the roles a member can have on this server.',
	},
	'users.addExisting': {
		method: 'POST',
		path: '/{org_id}/users/{email}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a user of the server access to this organization. OpenObserve Cloud refuses this: people are invited there.',
	},
	'users.update': {
		method: 'PUT',
		path: '/{org_id}/users/{email}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name or role of a member, and checks the role afterwards. The role of the user of this connection is refused.',
	},
	'users.remove': {
		method: 'DELETE',
		path: '/{org_id}/users/{email}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes a member out of the organization. A user without another organization is deleted. The user of this connection is refused.',
	},
	'search.around': {
		method: 'GET',
		path: '/{org_id}/{stream_name}/_around',
		query: ['key', 'size', 'type'],
		riskLevel: 'read',
		description: 'Gives the records right before and after one record.',
	},
	'logs.add': {
		method: 'POST',
		path: '/{org_id}/{stream_name}/_json',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds records to a log stream. They cannot be changed or taken out one by one, and alerts and pipelines act on them.',
	},
	'search.listValues': {
		method: 'GET',
		path: '/{org_id}/{stream_name}/_values',
		query: [
			'fields',
			'start_time',
			'end_time',
			'type',
			'keyword',
			'filter',
			'from',
			'size',
		],
		comma: ['fields'],
		riskLevel: 'read',
		description:
			'Lists the most common values of fields in a time range, with how often they occur.',
	},
	'traces.list': {
		method: 'GET',
		path: '/{org_id}/{stream_name}/traces/latest',
		query: [
			'start_time',
			'end_time',
			'filter',
			'from',
			'size',
			'sort_by',
			'sort_order',
		],
		riskLevel: 'read',
		description:
			'Lists traces in a time range with their services, length and errors.',
	},
	'traces.get': {
		method: 'GET',
		path: '/{org_id}/{stream_name}/traces/{trace_id}/details',
		query: [
			'start_time',
			'end_time',
			'size',
			'after_start_time',
			'after_span_id',
		],
		riskLevel: 'read',
		description: 'Gives the spans of one trace.',
	},
} as const satisfies Record<string, Route>;
