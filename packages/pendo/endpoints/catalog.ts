// Generated with endpoints/operation-types.ts from Pendo's OpenAPI spec:
// one entry per operation in pendo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pendoSchemaEntry } from './openapi-schema';
import { createPendoOperation as op } from './operations';

export const pendoEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
	},
	aggregation: {
		run: op('aggregation.run'),
	},
	events: {
		conversation: op('events.conversation'),
		track: op('events.track'),
	},
	exclusions: {
		list: op('exclusions.list'),
		listByType: op('exclusions.listByType'),
	},
	features: {
		list: op('features.list'),
	},
	feedback: {
		create: op('feedback.create'),
		delete: op('feedback.delete'),
		getOptions: op('feedback.getOptions'),
		update: op('feedback.update'),
	},
	guideTranslations: {
		exportXliff: op('guideTranslations.exportXliff'),
		importXliff: op('guideTranslations.importXliff'),
	},
	guides: {
		downloadExperimentResults: op('guides.downloadExperimentResults'),
		getHistory: op('guides.getHistory'),
		getOrder: op('guides.getOrder'),
		list: op('guides.list'),
		resetAllForVisitor: op('guides.resetAllForVisitor'),
		resetAllStaged: op('guides.resetAllStaged'),
		resetForVisitor: op('guides.resetForVisitor'),
		resetStaged: op('guides.resetStaged'),
		updateSegment: op('guides.updateSegment'),
		updateState: op('guides.updateState'),
	},
	integrationKeys: {
		verify: op('integrationKeys.verify'),
	},
	metadata: {
		createFields: op('metadata.createFields'),
		deleteField: op('metadata.deleteField'),
		getDependencies: op('metadata.getDependencies'),
		getSchema: op('metadata.getSchema'),
		getValue: op('metadata.getValue'),
		listDependencies: op('metadata.listDependencies'),
		setDoNotProcess: op('metadata.setDoNotProcess'),
		setGuideOptOut: op('metadata.setGuideOptOut'),
		setValue: op('metadata.setValue'),
		setValues: op('metadata.setValues'),
	},
	pages: {
		list: op('pages.list'),
	},
	privacy: {
		deleteAccounts: op('privacy.deleteAccounts'),
		deleteVisitors: op('privacy.deleteVisitors'),
		getDeletionRequest: op('privacy.getDeletionRequest'),
		listDeletionRequests: op('privacy.listDeletionRequests'),
	},
	reports: {
		downloadCsv: op('reports.downloadCsv'),
		getResults: op('reports.getResults'),
		list: op('reports.list'),
	},
	segmentExports: {
		download: op('segmentExports.download'),
		getStatus: op('segmentExports.getStatus'),
		start: op('segmentExports.start'),
	},
	segmentVisitors: {
		add: op('segmentVisitors.add'),
		patch: op('segmentVisitors.patch'),
		remove: op('segmentVisitors.remove'),
	},
	segments: {
		createAccountSegment: op('segments.createAccountSegment'),
		createVisitorSegment: op('segments.createVisitorSegment'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		getStatus: op('segments.getStatus'),
		list: op('segments.list'),
		update: op('segments.update'),
	},
	servers: {
		get: op('servers.get'),
		list: op('servers.list'),
		listByFlag: op('servers.listByFlag'),
	},
	surveys: {
		listResponses: op('surveys.listResponses'),
	},
	trackTypes: {
		list: op('trackTypes.list'),
	},
	visitors: {
		get: op('visitors.get'),
		getHistory: op('visitors.getHistory'),
	},
} as const;

export const pendoEndpointSchemas = {
	'accounts.get': pendoSchemaEntry('accounts.get'),
	'aggregation.run': pendoSchemaEntry('aggregation.run'),
	'events.conversation': pendoSchemaEntry('events.conversation'),
	'events.track': pendoSchemaEntry('events.track'),
	'exclusions.list': pendoSchemaEntry('exclusions.list'),
	'exclusions.listByType': pendoSchemaEntry('exclusions.listByType'),
	'features.list': pendoSchemaEntry('features.list'),
	'feedback.create': pendoSchemaEntry('feedback.create'),
	'feedback.delete': pendoSchemaEntry('feedback.delete'),
	'feedback.getOptions': pendoSchemaEntry('feedback.getOptions'),
	'feedback.update': pendoSchemaEntry('feedback.update'),
	'guideTranslations.exportXliff': pendoSchemaEntry(
		'guideTranslations.exportXliff',
	),
	'guideTranslations.importXliff': pendoSchemaEntry(
		'guideTranslations.importXliff',
	),
	'guides.downloadExperimentResults': pendoSchemaEntry(
		'guides.downloadExperimentResults',
	),
	'guides.getHistory': pendoSchemaEntry('guides.getHistory'),
	'guides.getOrder': pendoSchemaEntry('guides.getOrder'),
	'guides.list': pendoSchemaEntry('guides.list'),
	'guides.resetAllForVisitor': pendoSchemaEntry('guides.resetAllForVisitor'),
	'guides.resetAllStaged': pendoSchemaEntry('guides.resetAllStaged'),
	'guides.resetForVisitor': pendoSchemaEntry('guides.resetForVisitor'),
	'guides.resetStaged': pendoSchemaEntry('guides.resetStaged'),
	'guides.updateSegment': pendoSchemaEntry('guides.updateSegment'),
	'guides.updateState': pendoSchemaEntry('guides.updateState'),
	'integrationKeys.verify': pendoSchemaEntry('integrationKeys.verify'),
	'metadata.createFields': pendoSchemaEntry('metadata.createFields'),
	'metadata.deleteField': pendoSchemaEntry('metadata.deleteField'),
	'metadata.getDependencies': pendoSchemaEntry('metadata.getDependencies'),
	'metadata.getSchema': pendoSchemaEntry('metadata.getSchema'),
	'metadata.getValue': pendoSchemaEntry('metadata.getValue'),
	'metadata.listDependencies': pendoSchemaEntry('metadata.listDependencies'),
	'metadata.setDoNotProcess': pendoSchemaEntry('metadata.setDoNotProcess'),
	'metadata.setGuideOptOut': pendoSchemaEntry('metadata.setGuideOptOut'),
	'metadata.setValue': pendoSchemaEntry('metadata.setValue'),
	'metadata.setValues': pendoSchemaEntry('metadata.setValues'),
	'pages.list': pendoSchemaEntry('pages.list'),
	'privacy.deleteAccounts': pendoSchemaEntry('privacy.deleteAccounts'),
	'privacy.deleteVisitors': pendoSchemaEntry('privacy.deleteVisitors'),
	'privacy.getDeletionRequest': pendoSchemaEntry('privacy.getDeletionRequest'),
	'privacy.listDeletionRequests': pendoSchemaEntry(
		'privacy.listDeletionRequests',
	),
	'reports.downloadCsv': pendoSchemaEntry('reports.downloadCsv'),
	'reports.getResults': pendoSchemaEntry('reports.getResults'),
	'reports.list': pendoSchemaEntry('reports.list'),
	'segmentExports.download': pendoSchemaEntry('segmentExports.download'),
	'segmentExports.getStatus': pendoSchemaEntry('segmentExports.getStatus'),
	'segmentExports.start': pendoSchemaEntry('segmentExports.start'),
	'segmentVisitors.add': pendoSchemaEntry('segmentVisitors.add'),
	'segmentVisitors.patch': pendoSchemaEntry('segmentVisitors.patch'),
	'segmentVisitors.remove': pendoSchemaEntry('segmentVisitors.remove'),
	'segments.createAccountSegment': pendoSchemaEntry(
		'segments.createAccountSegment',
	),
	'segments.createVisitorSegment': pendoSchemaEntry(
		'segments.createVisitorSegment',
	),
	'segments.delete': pendoSchemaEntry('segments.delete'),
	'segments.get': pendoSchemaEntry('segments.get'),
	'segments.getStatus': pendoSchemaEntry('segments.getStatus'),
	'segments.list': pendoSchemaEntry('segments.list'),
	'segments.update': pendoSchemaEntry('segments.update'),
	'servers.get': pendoSchemaEntry('servers.get'),
	'servers.list': pendoSchemaEntry('servers.list'),
	'servers.listByFlag': pendoSchemaEntry('servers.listByFlag'),
	'surveys.listResponses': pendoSchemaEntry('surveys.listResponses'),
	'trackTypes.list': pendoSchemaEntry('trackTypes.list'),
	'visitors.get': pendoSchemaEntry('visitors.get'),
	'visitors.getHistory': pendoSchemaEntry('visitors.getHistory'),
} satisfies RequiredPluginEndpointSchemas<typeof pendoEndpointsNested>;

export const pendoEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Gets an account object using an Account ID. Set base64Encoded for an already URL-safe base64 identifier prefixed with b64_.',
	},
	'aggregation.run': {
		riskLevel: 'read',
		description:
			'Run a Pendo aggregation query over documented data sources, including metadata, events, engagement and Listen. Pass the Pendo pipeline in request.pipeline. Pendo limits each query to five minutes and four GB of output; query smaller time windows to recover from limit errors.',
	},
	'events.conversation': {
		riskLevel: 'write',
		description:
			'The Conversations API allows you to capture AI agent interactions beyond traditional web applications, including mobile apps, browser extensions, and other non-web environments. This uses the same Track Event Shared Secret to send event data as outlined in the Track folder above. Note: YourPendo_trackEventSecret_Keyis different from your x-pendo-integration-key or your Pendo Subscription API Key (which is embedded in your install snippet). To find your Pendo_trackEventSecret_Key, navigate to your Subscription Settings and choose your app. Under the "App Details," click on "Show" next to "Track Event Shared Secret." The event records the supplied conversation content and metadata. Requires the connected app’s separate Track Event Shared Secret.',
	},
	'events.track': {
		riskLevel: 'write',
		description:
			'The track endpoint allows you record any actions your users perform, along with any properties that describe the action. Each action is known as an event. Each event has a name and properties. Note: YourPendo_trackEventSecret_Keyis different from your x-pendo-integration-key or your Pendo Subscription API Key (which is embedded in your install snippet). To find your Pendo_trackEventSecret_Key, navigate to your Subscription Settings and choose your app. Under the "App Details," click on "Show" next to "Track Event Shared Secret." Requires the connected app’s separate Track Event Shared Secret.',
	},
	'exclusions.list': {
		riskLevel: 'read',
		description:
			'Returns all items on the exclude list. Note: If you have converted the Server Host/Domain list in the Pendo platform to an Include List, any server returned by this endpoint will have its events included in analytics and all others will not.',
	},
	'exclusions.listByType': {
		riskLevel: 'read',
		description: 'Return all excluded items of a specific type.',
	},
	'features.list': {
		riskLevel: 'read',
		description:
			'Details Method GET URI /api/v1/feature Optional Parameters for Multi-App Subscriptions ?expand=* to return all features from all applications within the subscription ?appId=xxxxx to return all features from a single application within the subscription. This ID can be found at the end of the URL when viewing app details in subscription settings Status Codes 200: Response is sent as body Supply id to return one or more of the specified resources, appId for one app, or expand=* for all apps.',
	},
	'feedback.create': {
		riskLevel: 'write',
		description: 'This endpoint allows you to create new feedback.',
	},
	'feedback.delete': {
		riskLevel: 'destructive',
		description:
			'This endpoint deletes up to 10 feedback items by their IDs. ID values can be pulled from the URL when viewing the feedback item in the UI or in bulk using the vocitems aggregation source documented below.',
	},
	'feedback.getOptions': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of options required for submitting feedback.',
	},
	'feedback.update': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to update an existing feedback request. Supplying labels, product areas, or links replaces that entire list.',
	},
	'guideTranslations.exportXliff': {
		riskLevel: 'read',
		description:
			'Export XLIFF XML for up to 15 guides per request. Guides are selected by guideId. Response contains XML with each guide XLIFF contained in a file tag. The Resource Center and P1/Classic guides are not supported Any incorrect guideIds will cause the request to fail The subscription must have localization enabled in Settings.',
	},
	'guideTranslations.importXliff': {
		riskLevel: 'destructive',
		description:
			'Import up to 15 XLIFF 1.2 files per request. Each file is one guideId/target language combination, delineated by ... contained in the parent .... Import validates each file and will continue to the next file if an import fails. XLIFF files must be formatted correctly with all target elements complete Only P2/Visual Design Studio guides are supported The subscription must have localization and target language enabled in Settings Integration key requires Read/Write access.',
	},
	'guides.downloadExperimentResults': {
		riskLevel: 'read',
		description:
			'Export all experiment results for a single guide. The response will be returned as a .csv.',
	},
	'guides.getHistory': {
		riskLevel: 'read',
		description:
			'Returns a JSON list of all versions of a guide, from current to oldest. Changes to guides through the Pendo user interface often result in multiple individual updates, each of which will be independently reflected in the history.',
	},
	'guides.getOrder': {
		riskLevel: 'read',
		description:
			'Returns the list of guides as set on the Ordering tab of the Guides overview page in the platform.',
	},
	'guides.list': {
		riskLevel: 'read',
		description:
			'Returns a JSON list of all guides for a subscription. For multi-app subscriptions, specify the application in the query parameters. Supply id to return one or more of the specified resources, appId for one app, or expand=* for all apps.',
	},
	'guides.resetAllForVisitor': {
		riskLevel: 'destructive',
		description:
			'Reset the guide seen records for a particular visitor with ID {visitorId}. All seen data will be removed across all guides for that visitor.',
	},
	'guides.resetAllStaged': {
		riskLevel: 'destructive',
		description:
			'Reset ALL staged guides. All visitors that have seen guides previously will be eligible to them again as if they were newly created guides. All previous guide data will be deleted, including any poll response data, though this may take some time to be reflected in the UI.',
	},
	'guides.resetForVisitor': {
		riskLevel: 'destructive',
		description:
			'Reset the guide seen records for a guide with ID guideId for a particular visitor with ID visitorId. The guide can be in any state. Note: The visitor should immediately be able to see the guide again. However, the previous records may not be reflected in the UI for some time.',
	},
	'guides.resetStaged': {
		riskLevel: 'destructive',
		description:
			'Reset an individual staged guide with ID guideId. All visitors that have seen the guide previously will be eligible to see it again as if it were a newly created guide. All previous guide data will be deleted for this guide, including any poll response data, though this may take some time to be reflected in the UI.',
	},
	'guides.updateSegment': {
		riskLevel: 'destructive',
		description:
			'Use to change the segment assigned to a guide. The ID submitted must be an existing shared segment. Supply an empty string ("") to set the segment to everyone. An empty segment ID targets all visitors.',
	},
	'guides.updateState': {
		riskLevel: 'destructive',
		description:
			'Use to change the status of the guide. Allowed state values are public, staged, disabled, and draft. Set a guide to public, staged, disabled or draft.',
	},
	'integrationKeys.verify': {
		riskLevel: 'read',
		description:
			'The verify endpoint allows you to check the validity of an integration key and whether that key has write access. No body is required as the system evaluates the key used in the x-pendo-integration-key header.',
	},
	'metadata.createFields': {
		riskLevel: 'write',
		description:
			'Creates or undeletes up to 24 agent or custom metadata fields. When undeleting, any data for that field that was in Pendo prior to its deletion will be restored within a few hours. However, any values associated with a data scrub or received for the field(s) while it was deleted will not appear.',
	},
	'metadata.deleteField': {
		riskLevel: 'destructive',
		description: 'Deletes an exisiting metadata field.',
	},
	'metadata.getDependencies': {
		riskLevel: 'read',
		description:
			'Returns objects that a metadata field is tied to. This includes: lists of all guides and reports using a draft/custom segment referencing the field lists of all shared segments and reports referencing the field a boolean true/false if the field is used in a report or segment set to "Only Me" visibility.',
	},
	'metadata.getSchema': {
		riskLevel: 'read',
		description:
			'Gets the metadata schema for a single kind of metadata (visitor or account).',
	},
	'metadata.getValue': {
		riskLevel: 'read',
		description:
			'Gets the value of metadata field for an individual account or visitor.',
	},
	'metadata.listDependencies': {
		riskLevel: 'read',
		description:
			'Returns objects that all metadata fields are tied to. This includes: lists of all guides and reports using a draft/custom segment referencing the field lists of all shared segments and reports referencing the field a boolean true/false if the field is used in a report or segment set to "Only Me" visibility.',
	},
	'metadata.setDoNotProcess': {
		riskLevel: 'destructive',
		description:
			'Use this flag to opt-out a visitors from all Pendo analytics and Guides. This flag is typically used to help companies align to GDPR requirements where a user can invoke their data right(s). Learn more about GDPR at Pendo. How does Pendo use this flag? If you select "do not process" for a visitor, the agent will recognize that it\'s a "do not process" visitor on the first hit of a visitor and immediately discard the data. For subsequent visits, Pendo already knows the visitor is DNP and does not even collect any data. For agent versions lower than 2.15.6, Pendo will immediately discard the data. Note: Data for "Do Not Process" Visitors is unrecoverable, regardless of agent version.',
	},
	'metadata.setGuideOptOut': {
		riskLevel: 'destructive',
		description:
			'This provides an opt-out capability for visitors and accounts to prevent them from receiving guides. To use this feature, contact support to enable the setting "Enable guide exclude list per visitor and account". Without this setting, attempts to set blacklistguides metadata will fail.',
	},
	'metadata.setValue': {
		riskLevel: 'write',
		description:
			'Sets the value of an agent or custom metadata field on a single account or visitor. When setting custom metadata fields, a new field will be created if the provided name does not match an existing custom field. When creating fields in this manner, please go to the Data Mappings page to set the data type. Set base64Encoded for an already URL-safe base64 identifier prefixed with b64_.',
	},
	'metadata.setValues': {
		riskLevel: 'destructive',
		description:
			'Sets the value of multiple metadata fields on set of accounts or visitors. When setting custom metadata fields, a new field will be created if the provided name does not match an existing custom field. When creating fields in this manner, please go to the Data Mappings page to set the data type. Any number of records may be submitted for update, but the call is limited to five (5) minutes. Any calls that takes longer will timeout with a 408 Request Timeout.',
	},
	'pages.list': {
		riskLevel: 'read',
		description:
			'Returns full list of pages Supply id to return one or more of the specified resources, appId for one app, or expand=* for all apps.',
	},
	'privacy.deleteAccounts': {
		riskLevel: 'destructive',
		description:
			'Details Method POST URI api/v1/bulkdelete/account Status Codes 200: Response is sent as body 400: No IDs in payload Starts permanent removal of the supplied IDs for a privacy request. Use the returned deletion request ID to track progress.',
	},
	'privacy.deleteVisitors': {
		riskLevel: 'destructive',
		description:
			'Details Method POST URI api/v1/bulkdelete/visitor Status Codes 200: Response is sent as body 400: No IDs in payload Starts permanent removal of the supplied IDs for a privacy request. Use the returned deletion request ID to track progress.',
	},
	'privacy.getDeletionRequest': {
		riskLevel: 'read',
		description:
			'Returns information on a specific bulk deletion request. These are available even after a deletion is complete.Every bulk delete request and its completion status is preserved for all time and serves as a receipt of the request and a record of its completion.',
	},
	'privacy.listDeletionRequests': {
		riskLevel: 'read',
		description:
			'Returns a list of all bulk deletion requests not yet completed.',
	},
	'reports.downloadCsv': {
		riskLevel: 'read',
		description:
			'Returns a .csv of the report contents. Paths, Funnels, Retention, and Data Explorer reports cannot be returned with this endpoint.',
	},
	'reports.getResults': {
		riskLevel: 'read',
		description:
			'Returns a list of JSON objects. Paths, Funnels, Retention, and Data Explorer reports cannot be returned with this endpoint.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Returns an array of JSON objects representing all public reports for a subscription.',
	},
	'segmentExports.download': {
		riskLevel: 'read',
		description:
			'Get the segment export results in CSV format once it has completed processing.',
	},
	'segmentExports.getStatus': {
		riskLevel: 'read',
		description:
			'Retrieve the status of a segment export. The jobId is returned in the response of the "Start export of segment visitors" request above.',
	},
	'segmentExports.start': {
		riskLevel: 'write',
		description: 'Start an asynchronous export of the visitors in a Segment.',
	},
	'segmentVisitors.add': {
		riskLevel: 'write',
		description:
			'Add a single visitor to a segment. This can only be done for segments created via the API.',
	},
	'segmentVisitors.patch': {
		riskLevel: 'destructive',
		description:
			'Add or remove a small batch of visitors in a segment. This can only be done for segments created via the API. Limits for this endpoint are: 10 operations max per patch call 1000 visitors max per patch call.',
	},
	'segmentVisitors.remove': {
		riskLevel: 'destructive',
		description:
			'Delete a single visitor from a segment. This can only be done for segments created via the API.',
	},
	'segments.createAccountSegment': {
		riskLevel: 'write',
		description:
			'Create a segment from a list of accounts. This action supports up to 10 million account IDs. Segments are created instantly but adding accounts to the segment is done via an asynchronous job. Segments process one at a time (per subscription).',
	},
	'segments.createVisitorSegment': {
		riskLevel: 'write',
		description:
			'Create a segment from a list of visitors. This action supports up to 10 million visitor IDs. Segments are created instantly but adding visitors to the segment is done via an asynchronous job. Segments process one at a time (per subscription).',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing segment.',
	},
	'segments.get': {
		riskLevel: 'read',
		description:
			"You may also retrieve a single segment's details by including its segmentId. This can be found at the end of the URL when viewing details for a specific segment within the Pendo UI.",
	},
	'segments.getStatus': {
		riskLevel: 'read',
		description:
			'Get the status of a segment. The segment status will be available for up to 4 hours after processing completes.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Details Method GET URI /api/v1/segment Optional Parameters ?createdByApi=true to return only segments created via the API Status Codes 200: Response is sent as body.',
	},
	'segments.update': {
		riskLevel: 'destructive',
		description:
			'Update the name or visitor list for an existing segment. This can only be done for segments created via the API. At least one value is required. Any value provided will overwrite the previous value. Segments are created instantly but adding visitors to the segment is done via an asynchronous job. Segments process one at a time (per subscription). A supplied visitor list replaces the current membership.',
	},
	'servers.get': {
		riskLevel: 'read',
		description: 'Returns a single server by name.',
	},
	'servers.list': {
		riskLevel: 'read',
		description:
			'Gets all server names recorded by Pendo over the life of the subscription. A note on server exclusion: two mechanisms, two endpoints When a server is added to the exclude list, it\'s recorded in one of two ways depending on how it was entered in the UI: Selected from the known server list: The exact server name is recorded and tracked against that server\'s record. These exclusions are reflected in the /servername endpoint, which returns all known servers along with their exclusion and staging status. Typed in manually: Text entered manually is saved as a pattern (type: serverGlob) rather than a match to an exact server. This is most commonly used for wildcard entries like \\*.server.com. If the value entered is an exact domain name (e.g.app.server.com), it is still stored as a pattern. This /servername endpoint does not return serverGlob entries even when a pattern exactly matches a known server name. This means a server can appear as "blacklisted": false in this /servername response while still being effectively excluded from analytics via a matching pattern. To get a complete picture of all excluded servers, you must query both: GET /servername:returns known servers with their exclusion status GET /blacklist/type/serverGlob: returns all pattern-based exclusions Example: app.server.com showing "blacklisted": false in the /servername response does not mean it is active — a matching serverGlob entry may be excluding it. Always cross-reference both endpoints.',
	},
	'servers.listByFlag': {
		riskLevel: 'read',
		description:
			'Returns a list of all excluded (blacklisted) or staging servers.',
	},
	'surveys.listResponses': {
		riskLevel: 'read',
		description:
			'Returns the individual responses for a Sentiment survey by surveyId over a date range, along with a survey-level summary. The surveyId can be retrieved from the URL in the Pendo UI.',
	},
	'trackTypes.list': {
		riskLevel: 'read',
		description:
			'Returns full list of track events Supply id to return one or more of the specified resources, appId for one app, or expand=* for all apps.',
	},
	'visitors.get': {
		riskLevel: 'read',
		description:
			'Gets a visitor object using a Visitor ID. Set base64Encoded for an already URL-safe base64 identifier prefixed with b64_.',
	},
	'visitors.getHistory': {
		riskLevel: 'read',
		description:
			'Returns a summary of visitor activity for a 24 hour time period. For specific event counts, use the aggregation endpoint and queries below. Set base64Encoded for an already URL-safe base64 identifier prefixed with b64_.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pendoEndpointsNested>;
