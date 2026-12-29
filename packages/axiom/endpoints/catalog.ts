// Generated with endpoints/operation-types.ts from Axiom's OpenAPI spec:
// one entry per operation in axiom-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { axiomSchemaEntry } from './openapi-schema';
import { createAxiomOperation as op } from './operations';

export const axiomEndpointsNested = {
	annotations: {
		create: op('annotations.create'),
		delete: op('annotations.delete'),
		get: op('annotations.get'),
		list: op('annotations.list'),
		update: op('annotations.update'),
	},
	dashboards: {
		charts: {
			update: op('dashboards.charts.update'),
		},
		create: op('dashboards.create'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
		update: op('dashboards.update'),
	},
	datasets: {
		create: op('datasets.create'),
		delete: op('datasets.delete'),
		fields: {
			delete: op('datasets.fields.delete'),
			deleteMany: op('datasets.fields.deleteMany'),
			get: op('datasets.fields.get'),
			list: op('datasets.fields.list'),
			update: op('datasets.fields.update'),
		},
		get: op('datasets.get'),
		ingest: op('datasets.ingest'),
		list: op('datasets.list'),
		mapFields: {
			create: op('datasets.mapFields.create'),
			delete: op('datasets.mapFields.delete'),
			list: op('datasets.mapFields.list'),
			replace: op('datasets.mapFields.replace'),
		},
		trim: op('datasets.trim'),
		update: op('datasets.update'),
		vacuum: op('datasets.vacuum'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	labels: {
		assignments: {
			list: op('labels.assignments.list'),
			replace: op('labels.assignments.replace'),
		},
		create: op('labels.create'),
		delete: op('labels.delete'),
		get: op('labels.get'),
		list: op('labels.list'),
		update: op('labels.update'),
	},
	metrics: {
		list: op('metrics.list'),
		search: op('metrics.search'),
		tags: {
			list: op('metrics.tags.list'),
			listForMetric: op('metrics.tags.listForMetric'),
			listValues: op('metrics.tags.listValues'),
			listValuesForMetric: op('metrics.tags.listValuesForMetric'),
		},
	},
	monitors: {
		create: op('monitors.create'),
		delete: op('monitors.delete'),
		get: op('monitors.get'),
		history: {
			list: op('monitors.history.list'),
		},
		list: op('monitors.list'),
		update: op('monitors.update'),
	},
	notifiers: {
		create: op('notifiers.create'),
		delete: op('notifiers.delete'),
		get: op('notifiers.get'),
		list: op('notifiers.list'),
		update: op('notifiers.update'),
	},
	orgs: {
		create: op('orgs.create'),
		get: op('orgs.get'),
		list: op('orgs.list'),
		update: op('orgs.update'),
	},
	query: {
		runApl: op('query.runApl'),
		runMpl: op('query.runMpl'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	starredQueries: {
		create: op('starredQueries.create'),
		delete: op('starredQueries.delete'),
		get: op('starredQueries.get'),
		list: op('starredQueries.list'),
		update: op('starredQueries.update'),
	},
	tokens: {
		create: op('tokens.create'),
		delete: op('tokens.delete'),
		get: op('tokens.get'),
		list: op('tokens.list'),
		regenerate: op('tokens.regenerate'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
		updateCurrent: op('users.updateCurrent'),
		updateRole: op('users.updateRole'),
	},
	views: {
		create: op('views.create'),
		delete: op('views.delete'),
		get: op('views.get'),
		list: op('views.list'),
		update: op('views.update'),
	},
	virtualFields: {
		create: op('virtualFields.create'),
		delete: op('virtualFields.delete'),
		get: op('virtualFields.get'),
		list: op('virtualFields.list'),
		update: op('virtualFields.update'),
	},
} as const;

export const axiomEndpointSchemas = {
	'annotations.create': axiomSchemaEntry('annotations.create'),
	'annotations.delete': axiomSchemaEntry('annotations.delete'),
	'annotations.get': axiomSchemaEntry('annotations.get'),
	'annotations.list': axiomSchemaEntry('annotations.list'),
	'annotations.update': axiomSchemaEntry('annotations.update'),
	'dashboards.charts.update': axiomSchemaEntry('dashboards.charts.update'),
	'dashboards.create': axiomSchemaEntry('dashboards.create'),
	'dashboards.delete': axiomSchemaEntry('dashboards.delete'),
	'dashboards.get': axiomSchemaEntry('dashboards.get'),
	'dashboards.list': axiomSchemaEntry('dashboards.list'),
	'dashboards.update': axiomSchemaEntry('dashboards.update'),
	'datasets.create': axiomSchemaEntry('datasets.create'),
	'datasets.delete': axiomSchemaEntry('datasets.delete'),
	'datasets.fields.delete': axiomSchemaEntry('datasets.fields.delete'),
	'datasets.fields.deleteMany': axiomSchemaEntry('datasets.fields.deleteMany'),
	'datasets.fields.get': axiomSchemaEntry('datasets.fields.get'),
	'datasets.fields.list': axiomSchemaEntry('datasets.fields.list'),
	'datasets.fields.update': axiomSchemaEntry('datasets.fields.update'),
	'datasets.get': axiomSchemaEntry('datasets.get'),
	'datasets.ingest': axiomSchemaEntry('datasets.ingest'),
	'datasets.list': axiomSchemaEntry('datasets.list'),
	'datasets.mapFields.create': axiomSchemaEntry('datasets.mapFields.create'),
	'datasets.mapFields.delete': axiomSchemaEntry('datasets.mapFields.delete'),
	'datasets.mapFields.list': axiomSchemaEntry('datasets.mapFields.list'),
	'datasets.mapFields.replace': axiomSchemaEntry('datasets.mapFields.replace'),
	'datasets.trim': axiomSchemaEntry('datasets.trim'),
	'datasets.update': axiomSchemaEntry('datasets.update'),
	'datasets.vacuum': axiomSchemaEntry('datasets.vacuum'),
	'groups.create': axiomSchemaEntry('groups.create'),
	'groups.delete': axiomSchemaEntry('groups.delete'),
	'groups.get': axiomSchemaEntry('groups.get'),
	'groups.list': axiomSchemaEntry('groups.list'),
	'groups.update': axiomSchemaEntry('groups.update'),
	'labels.assignments.list': axiomSchemaEntry('labels.assignments.list'),
	'labels.assignments.replace': axiomSchemaEntry('labels.assignments.replace'),
	'labels.create': axiomSchemaEntry('labels.create'),
	'labels.delete': axiomSchemaEntry('labels.delete'),
	'labels.get': axiomSchemaEntry('labels.get'),
	'labels.list': axiomSchemaEntry('labels.list'),
	'labels.update': axiomSchemaEntry('labels.update'),
	'metrics.list': axiomSchemaEntry('metrics.list'),
	'metrics.search': axiomSchemaEntry('metrics.search'),
	'metrics.tags.list': axiomSchemaEntry('metrics.tags.list'),
	'metrics.tags.listForMetric': axiomSchemaEntry('metrics.tags.listForMetric'),
	'metrics.tags.listValues': axiomSchemaEntry('metrics.tags.listValues'),
	'metrics.tags.listValuesForMetric': axiomSchemaEntry(
		'metrics.tags.listValuesForMetric',
	),
	'monitors.create': axiomSchemaEntry('monitors.create'),
	'monitors.delete': axiomSchemaEntry('monitors.delete'),
	'monitors.get': axiomSchemaEntry('monitors.get'),
	'monitors.history.list': axiomSchemaEntry('monitors.history.list'),
	'monitors.list': axiomSchemaEntry('monitors.list'),
	'monitors.update': axiomSchemaEntry('monitors.update'),
	'notifiers.create': axiomSchemaEntry('notifiers.create'),
	'notifiers.delete': axiomSchemaEntry('notifiers.delete'),
	'notifiers.get': axiomSchemaEntry('notifiers.get'),
	'notifiers.list': axiomSchemaEntry('notifiers.list'),
	'notifiers.update': axiomSchemaEntry('notifiers.update'),
	'orgs.create': axiomSchemaEntry('orgs.create'),
	'orgs.get': axiomSchemaEntry('orgs.get'),
	'orgs.list': axiomSchemaEntry('orgs.list'),
	'orgs.update': axiomSchemaEntry('orgs.update'),
	'query.runApl': axiomSchemaEntry('query.runApl'),
	'query.runMpl': axiomSchemaEntry('query.runMpl'),
	'roles.create': axiomSchemaEntry('roles.create'),
	'roles.delete': axiomSchemaEntry('roles.delete'),
	'roles.get': axiomSchemaEntry('roles.get'),
	'roles.list': axiomSchemaEntry('roles.list'),
	'roles.update': axiomSchemaEntry('roles.update'),
	'starredQueries.create': axiomSchemaEntry('starredQueries.create'),
	'starredQueries.delete': axiomSchemaEntry('starredQueries.delete'),
	'starredQueries.get': axiomSchemaEntry('starredQueries.get'),
	'starredQueries.list': axiomSchemaEntry('starredQueries.list'),
	'starredQueries.update': axiomSchemaEntry('starredQueries.update'),
	'tokens.create': axiomSchemaEntry('tokens.create'),
	'tokens.delete': axiomSchemaEntry('tokens.delete'),
	'tokens.get': axiomSchemaEntry('tokens.get'),
	'tokens.list': axiomSchemaEntry('tokens.list'),
	'tokens.regenerate': axiomSchemaEntry('tokens.regenerate'),
	'users.create': axiomSchemaEntry('users.create'),
	'users.delete': axiomSchemaEntry('users.delete'),
	'users.get': axiomSchemaEntry('users.get'),
	'users.getCurrent': axiomSchemaEntry('users.getCurrent'),
	'users.list': axiomSchemaEntry('users.list'),
	'users.updateCurrent': axiomSchemaEntry('users.updateCurrent'),
	'users.updateRole': axiomSchemaEntry('users.updateRole'),
	'views.create': axiomSchemaEntry('views.create'),
	'views.delete': axiomSchemaEntry('views.delete'),
	'views.get': axiomSchemaEntry('views.get'),
	'views.list': axiomSchemaEntry('views.list'),
	'views.update': axiomSchemaEntry('views.update'),
	'virtualFields.create': axiomSchemaEntry('virtualFields.create'),
	'virtualFields.delete': axiomSchemaEntry('virtualFields.delete'),
	'virtualFields.get': axiomSchemaEntry('virtualFields.get'),
	'virtualFields.list': axiomSchemaEntry('virtualFields.list'),
	'virtualFields.update': axiomSchemaEntry('virtualFields.update'),
} satisfies RequiredPluginEndpointSchemas<typeof axiomEndpointsNested>;

export const axiomEndpointMeta = {
	'annotations.create': {
		riskLevel: 'write',
		description: 'Creates an annotation on one or more existing datasets.',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an annotation by its ID.',
	},
	'annotations.get': {
		riskLevel: 'read',
		description: 'Retrieves an annotation by its ID.',
	},
	'annotations.list': {
		riskLevel: 'read',
		description: 'Lists annotations in the organization.',
	},
	'annotations.update': {
		riskLevel: 'write',
		description: 'Updates an annotation.',
	},
	'dashboards.charts.update': {
		riskLevel: 'write',
		description: 'Applies a JSON merge patch to one chart of a dashboard.',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description:
			"Creates a dashboard from a dashboard document (name, charts, layout, time window; see Axiom's Dashboard JSON reference). Pass `uid` to choose its identifier and `overwrite: true` to replace an existing dashboard with that uid. API tokens only see dashboards shared with the organization or a group.",
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently deletes a dashboard by its uid.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description:
			'Retrieves a dashboard by its uid: the dashboard document with its charts and layout, plus its save version and timestamps.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description:
			'Lists the dashboards in the organization. With an API token, private dashboards are left out: only dashboards shared with the organization or a group come back.',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description:
			'Replaces a dashboard with the given document. A document read with dashboards.get also carries createdAt, updatedAt, version and overrides; leave those out of the document. Pass the `version` that read returned so a newer save is not lost (a stale one is refused with 412), or overwrite: true to replace it without the check.',
	},
	'datasets.create': {
		riskLevel: 'write',
		description:
			'Creates a dataset. `kind` sets what it holds (Axiom events, or OpenTelemetry logs, traces or metrics), `retentionDays` how long its data is kept, and `edgeDeployment` the region it lives in.',
	},
	'datasets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently deletes a dataset and all of its data.',
	},
	'datasets.fields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a field from a dataset.',
	},
	'datasets.fields.deleteMany': {
		riskLevel: 'destructive',
		description: 'Delete fields from a dataset.',
	},
	'datasets.fields.get': {
		riskLevel: 'read',
		description: 'Retrieves a field in the schema of a dataset by its name.',
	},
	'datasets.fields.list': {
		riskLevel: 'read',
		description:
			'Lists the fields in the schema of a dataset with their type, unit, description, and hidden setting.',
	},
	'datasets.fields.update': {
		riskLevel: 'write',
		description:
			'Updates the `unit`, `description`, and `hidden` settings of a field.',
	},
	'datasets.get': {
		riskLevel: 'read',
		description:
			'Retrieves a dataset by name: its kind, description, retention, edge deployment and who created it.',
	},
	'datasets.ingest': {
		riskLevel: 'destructive',
		description:
			"Ingests a JSON array of events into a dataset on the organization's edge deployment. Edge ingest takes API tokens only, not personal access tokens. This operation sends JSON; Axiom's NDJSON and CSV formats and compressed bodies are not offered here. Ingested events cannot be removed one by one.",
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'Lists the datasets in the organization.',
	},
	'datasets.mapFields.create': {
		riskLevel: 'write',
		description: 'Configures a field as a map field.',
	},
	'datasets.mapFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a field from the map fields of a dataset.',
	},
	'datasets.mapFields.list': {
		riskLevel: 'read',
		description:
			'Lists the names of the fields configured as map fields in a dataset.',
	},
	'datasets.mapFields.replace': {
		riskLevel: 'write',
		description: 'Replaces the list of map fields in a dataset.',
	},
	'datasets.trim': {
		riskLevel: 'destructive',
		description:
			'Queues a job that deletes data older than `maxDuration` from a dataset and returns the job ID.',
	},
	'datasets.update': {
		riskLevel: 'destructive',
		description:
			"Updates a dataset's description, labels and retention. Lowering `retentionDays` permanently deletes the events older than the new retention period.",
	},
	'datasets.vacuum': {
		riskLevel: 'destructive',
		description:
			'Queues a job that rebuilds the field schema of a dataset from its stored events, removing fields that no longer occur in any event.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			'Creates a group of users. `members` lists user IDs and `roles` the role IDs the group grants (a custom role or a built-in one: axiom-owner, axiom-admin, axiom-user, axiom-read-only, axiom-none). Needs the role-based access control (RBAC) add-on on the Axiom Cloud plan; without it Axiom answers 403 "only supported for Enterprise plans" (live 2026-12-08).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a group. Its members lose the roles they had only through the group.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieves a group by ID with its members and roles.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Lists the groups in the organization with their members and roles.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			"Replaces a group's name, description, members and roles with the request body.",
	},
	'labels.assignments.list': {
		riskLevel: 'read',
		description: 'Lists the labels assigned to the given resource targets.',
	},
	'labels.assignments.replace': {
		riskLevel: 'write',
		description: 'Replaces the labels assigned to a resource target.',
	},
	'labels.create': {
		riskLevel: 'write',
		description:
			'Creates an organization label (a name, a palette color and a description) to tag dashboards, monitors, notifiers, datasets and other resources.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a label and removes it from every resource it is assigned to.',
	},
	'labels.get': {
		riskLevel: 'read',
		description:
			'Retrieves a label by ID with its color, description and how many resources carry it.',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'Lists the organization labels.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: "Updates a label's name, color and description.",
	},
	'metrics.list': {
		riskLevel: 'read',
		description:
			'Lists the metric names in a metrics dataset between `start` and `end`.',
	},
	'metrics.search': {
		riskLevel: 'read',
		description:
			'Finds the metrics in a metrics dataset that carry a tag with the given `value` between `start` and `end`.',
	},
	'metrics.tags.list': {
		riskLevel: 'read',
		description:
			'Lists the tag names that occur in a metrics dataset between `start` and `end`.',
	},
	'metrics.tags.listForMetric': {
		riskLevel: 'read',
		description:
			'Lists the tag names used by a metric in a metrics dataset between `start` and `end`.',
	},
	'metrics.tags.listValues': {
		riskLevel: 'read',
		description:
			'Lists the values of a tag across all metrics in a metrics dataset between `start` and `end`.',
	},
	'metrics.tags.listValuesForMetric': {
		riskLevel: 'read',
		description:
			'Lists the values of a tag on one metric in a metrics dataset between `start` and `end`.',
	},
	'monitors.create': {
		riskLevel: 'destructive',
		description:
			'Creates a monitor. It runs its APL (or MPL) query every `intervalMinutes` over the last `rangeMinutes` and alerts the notifiers in `notifierIds` when the result crosses `threshold` (Threshold), matches an event (MatchEvent), departs from its history (AnomalyDetection) or shows a new value (NewValues), so it sends alerts to people and services.',
	},
	'monitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a monitor and removes its label assignments.',
	},
	'monitors.get': {
		riskLevel: 'read',
		description: 'Retrieves a monitor by ID.',
	},
	'monitors.history.list': {
		riskLevel: 'read',
		description:
			'Lists the notifications sent for the monitor between `startTime` and `endTime`.',
	},
	'monitors.list': {
		riskLevel: 'read',
		description: 'Lists monitors in the organization, sorted by name.',
	},
	'monitors.update': {
		riskLevel: 'destructive',
		description:
			"Replaces a monitor's configuration with the request body, so omitted fields reset to their defaults.",
	},
	'notifiers.create': {
		riskLevel: 'destructive',
		description:
			'Creates a notifier: where monitor alerts go. `properties` holds exactly one channel (email addresses, a Slack, Microsoft Teams or Discord webhook, PagerDuty, OpsGenie, a webhook URL or a custom webhook with its own body and headers). Some channels need a paid plan: on the free Personal plan, PagerDuty and custom webhook notifiers answer 400 "feature not enabled" (live 2026-12-08).',
	},
	'notifiers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a notifier and removes its label assignments.',
	},
	'notifiers.get': {
		riskLevel: 'destructive',
		description:
			'Retrieves a notifier by ID with its delivery settings. Notifier properties come back as stored, not masked: a live check (2026-12-08) read a Slack webhook URL back in full. Treat Slack, Microsoft Teams, Discord and Amp webhook URLs, PagerDuty routing keys, OpsGenie and Jira Service Management API keys, Discord and agent tokens and custom webhook secret headers in the answer as secrets.',
	},
	'notifiers.list': {
		riskLevel: 'destructive',
		description:
			'Lists all notifiers in the organization, sorted by name, with their delivery settings. Notifier properties come back as stored, not masked: a live check (2026-12-08) read a Slack webhook URL back in full. Treat Slack, Microsoft Teams, Discord and Amp webhook URLs, PagerDuty routing keys, OpsGenie and Jira Service Management API keys, Discord and agent tokens and custom webhook secret headers in the answer as secrets.',
	},
	'notifiers.update': {
		riskLevel: 'destructive',
		description:
			"Replaces a notifier's name, channel `properties`, and `disabledUntil` with the request body, so omitted fields are cleared.",
	},
	'orgs.create': {
		riskLevel: 'write',
		description:
			'Creates an organization on the Personal plan with the authenticated user as its owner. Needs a personal access token.',
	},
	'orgs.get': {
		riskLevel: 'read',
		description:
			'Retrieves an organization the authenticated user is a member of, including its plan and license limits. Needs a personal access token; API tokens get 403.',
	},
	'orgs.list': {
		riskLevel: 'read',
		description:
			'Lists the organizations the authenticated user is a member of. Needs a personal access token; API tokens get 403.',
	},
	'orgs.update': {
		riskLevel: 'write',
		description:
			'Renames an organization and returns the updated organization. Needs a personal access token.',
	},
	'query.runApl': {
		riskLevel: 'read',
		description:
			"Runs an APL query on the organization's edge deployment and returns the result in Axiom's tabular format.",
	},
	'query.runMpl': {
		riskLevel: 'read',
		description:
			"Runs an MPL query against metrics datasets on the organization's edge deployment.",
	},
	'roles.create': {
		riskLevel: 'destructive',
		description:
			'Creates a custom role: which organization, dataset and view capabilities (create, read, update, delete per resource) its members get. Assign it to people with users.updateRole or through a group. Needs the role-based access control (RBAC) add-on on the Axiom Cloud plan; without it Axiom answers 403 "only supported for Enterprise plans" (live 2026-12-08).',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a custom role. Users and groups that had it lose its capabilities.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Retrieves a role by ID with its organization, dataset and view capabilities and its members.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'Lists the built-in and custom roles in the organization with their capabilities.',
	},
	'roles.update': {
		riskLevel: 'destructive',
		description:
			"Replaces a role's name, description and capabilities with the request body. `members` is ignored; use users.updateRole to assign it.",
	},
	'starredQueries.create': {
		riskLevel: 'write',
		description: 'Saves an APL query for the authenticated user.',
	},
	'starredQueries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a saved query by its ID.',
	},
	'starredQueries.get': {
		riskLevel: 'read',
		description: 'Retrieves a saved query by its ID.',
	},
	'starredQueries.list': {
		riskLevel: 'read',
		description:
			'Lists saved APL queries on datasets you can read, sorted by name.',
	},
	'starredQueries.update': {
		riskLevel: 'write',
		description:
			'Replaces the `name`, `dataset`, `query`, and `metadata` of a saved query.',
	},
	'tokens.create': {
		riskLevel: 'destructive',
		description:
			"Creates an API token and returns its secret `token` value, which you can't retrieve again.",
	},
	'tokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes an API token so it can no longer authenticate requests.',
	},
	'tokens.get': {
		riskLevel: 'read',
		description: 'Retrieves an active API token by ID.',
	},
	'tokens.list': {
		riskLevel: 'read',
		description: "Lists the organization's active API tokens.",
	},
	'tokens.regenerate': {
		riskLevel: 'destructive',
		description:
			"Creates a new API token with the existing token's capabilities, or with those in `newToken`, and returns its secret value.",
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Adds a user to the organization with the given role and sends them an invite email.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a user from the organization without deleting their Axiom account.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieves a member of the organization by user ID, including their role.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieves the user who owns the personal access token (PAT) used to authenticate. Needs a PAT; API tokens get 403.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			"Lists all members of the organization, including each member's role.",
	},
	'users.updateCurrent': {
		riskLevel: 'write',
		description:
			'Updates the name of the user who owns the personal access token (PAT) used to authenticate. Needs a PAT; API tokens get 403.',
	},
	'users.updateRole': {
		riskLevel: 'destructive',
		description:
			'Changes the role of a member of the organization and returns the updated user.',
	},
	'views.create': {
		riskLevel: 'write',
		description:
			'Creates a view, a named APL query that you can query like a dataset.',
	},
	'views.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a view by its name.',
	},
	'views.get': {
		riskLevel: 'read',
		description: 'Retrieves a view by its name.',
	},
	'views.list': {
		riskLevel: 'read',
		description:
			'Lists the views in the organization, including views shared with it by other organizations.',
	},
	'views.update': {
		riskLevel: 'write',
		description:
			'Replaces the `aplQuery` and `description` of a view, identified by its name.',
	},
	'virtualFields.create': {
		riskLevel: 'write',
		description: 'Creates a virtual field on a dataset.',
	},
	'virtualFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a virtual field by its ID.',
	},
	'virtualFields.get': {
		riskLevel: 'read',
		description: 'Retrieves a virtual field by its ID.',
	},
	'virtualFields.list': {
		riskLevel: 'read',
		description:
			'Lists the virtual fields of a dataset, ordered by creation time.',
	},
	'virtualFields.update': {
		riskLevel: 'write',
		description: 'Replaces all fields of a virtual field.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof axiomEndpointsNested>;
