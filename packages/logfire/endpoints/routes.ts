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
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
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
	/** Takes the read token of the connection when it has one. */
	reader?: true;
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'query.run': {
		method: 'POST',
		path: '/v2/query',
		query: [],
		riskLevel: 'read',
		description:
			'Read traces, logs and metrics with SQL. The tables are records for spans and logs, and metrics. Write a query that reads, in the PostgreSQL style: anything that changes data is refused. It needs the read token of a project, or a key or sign-in for one project that may query telemetry. An organization-wide one cannot query. Each plan has a daily budget for queries, so keep the period short. Rows can hold what users of the app typed.',
		host: 'https://logfire-us.pydantic.dev',
		reader: true,
	},
	'organization.get': {
		method: 'GET',
		path: '/api/v1/organization/',
		query: [],
		riskLevel: 'read',
		description: 'Read the organization this connection belongs to.',
	},
	'projects.list': {
		method: 'GET',
		path: '/api/v1/projects/',
		query: [],
		riskLevel: 'read',
		description: 'List the projects.',
	},
	'projects.get': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one project.',
	},
	'projects.create': {
		method: 'POST',
		path: '/api/v1/projects/',
		query: [],
		riskLevel: 'write',
		description:
			'Create a project. A public project can be seen by everyone in the organization, so say which one it is.',
		tells: [
			'id',
			'project_name',
			'created_at',
			'description',
			'organization_name',
		],
	},
	'projects.update': {
		method: 'PUT',
		path: '/api/v1/projects/{project_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a project, or change its description or who can see it. A new name changes its address.',
		tells: [
			'id',
			'project_name',
			'created_at',
			'description',
			'organization_name',
		],
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a project with its data, alerts, dashboards and tokens. Apps that send data to it lose their target.',
		empty: true,
	},
	'dashboards.list': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/dashboards/',
		query: [],
		riskLevel: 'read',
		description: 'List the dashboards of a project.',
	},
	'dashboards.get': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/dashboards/{dashboard_id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one dashboard with its panels and queries.',
	},
	'dashboards.create': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/dashboards/',
		query: [],
		riskLevel: 'write',
		description: 'Create a dashboard from a definition.',
		tells: ['id', 'project_id', 'created_at', 'updated_at', 'created_by_name'],
	},
	'dashboards.update': {
		method: 'PUT',
		path: '/api/v1/projects/{project_id}/dashboards/{dashboard_id}/',
		query: ['replace_layout'],
		riskLevel: 'destructive',
		description:
			'Change the name or the whole definition of a dashboard. A definition replaces the old one, also on a dashboard that Terraform or another tool manages. Send the version you read, so that you do not overwrite a newer one. dashboards.restoreVersion takes it back.',
		tells: ['id', 'project_id', 'created_at', 'updated_at', 'created_by_name'],
	},
	'dashboards.delete': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/dashboards/{dashboard_id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a dashboard.',
		empty: true,
	},
	'dashboards.listVersions': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/dashboards/{dashboard_id}/versions/',
		query: [],
		riskLevel: 'read',
		description:
			'List the earlier versions of a dashboard. Logfire keeps at most 50. When one person saves several times within 5 minutes, only the version from before the first save stays.',
	},
	'dashboards.getVersion': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/dashboards/{dashboard_id}/versions/{version}/',
		query: [],
		riskLevel: 'read',
		description: 'Read an earlier version of a dashboard.',
	},
	'dashboards.restoreVersion': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/dashboards/{dashboard_id}/versions/{version}/restore/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make an earlier version of a dashboard the current one. The present one stays in the versions. Saved panel positions are lost.',
		tells: ['id', 'project_id', 'created_at', 'updated_at', 'created_by_name'],
	},
	'alerts.list': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/alerts/',
		query: [],
		riskLevel: 'read',
		description:
			'List the alerts of a project. Of their channels, keys are left out and only the host of each address shows.',
		hide: ['*.channels.*.config.auth_key', '*.channels.*.config.routing_key'],
		maskUrls: ['*.channels.*.config.url', '*.channels.*.config.base_url'],
	},
	'alerts.get': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/alerts/{alert_id}/',
		query: [],
		riskLevel: 'read',
		description:
			'Read one alert with its query and channels, without the keys of the channels.',
		hide: ['channels.*.config.auth_key', 'channels.*.config.routing_key'],
		maskUrls: ['channels.*.config.url', 'channels.*.config.base_url'],
	},
	'alerts.create': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/alerts/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an alert that runs an SQL query again and again. It runs by itself and notifies the people behind its channels. With active false it waits until you turn it on.',
		hide: ['channels.*.config.auth_key', 'channels.*.config.routing_key'],
		maskUrls: ['channels.*.config.url', 'channels.*.config.base_url'],
		tells: ['id', 'organization_id', 'project_id', 'slo_id', 'integration_id'],
	},
	'alerts.update': {
		method: 'PUT',
		path: '/api/v1/projects/{project_id}/alerts/{alert_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an alert, or turn it on or off. Fields you leave out stay. To silence an alert, set active to false: an alert with routes still notifies the channels of its routes when channel_assignments is empty. It runs by itself and notifies the people behind its channels.',
		hide: ['channels.*.config.auth_key', 'channels.*.config.routing_key'],
		maskUrls: ['channels.*.config.url', 'channels.*.config.base_url'],
		tells: ['id', 'organization_id', 'project_id', 'slo_id', 'integration_id'],
	},
	'alerts.delete': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/alerts/{alert_id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an alert. Nobody is told about the problem any more.',
		empty: true,
	},
	'slos.list': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/slos/',
		query: ['scope_kind', 'scope_value'],
		riskLevel: 'read',
		description: 'List the service level objectives (SLOs) of a project.',
	},
	'slos.get': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/slos/{slo_id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one SLO.',
	},
	'slos.create': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/slos/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an SLO, a target such as 99.9 percent of requests without an error. It counts spans: one on metrics has to be made in Logfire. Logfire makes three alerts for it. It runs by itself and notifies the people behind its channels.',
		tells: ['id', 'project_id', 'scope_kind', 'scope_value', 'name'],
	},
	'slos.update': {
		method: 'PATCH',
		path: '/api/v1/projects/{project_id}/slos/{slo_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an SLO. Logfire makes its three alerts again. It runs by itself and notifies the people behind its channels. Fields you leave out stay.',
		tells: ['id', 'project_id', 'scope_kind', 'scope_value', 'name'],
	},
	'slos.delete': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/slos/{slo_id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an SLO with its alerts.',
		empty: true,
	},
	'channels.list': {
		method: 'GET',
		path: '/api/v1/channels/',
		query: [],
		riskLevel: 'read',
		description:
			'List the notification channels, such as Slack, email and webhooks. Keys are left out, and only the host of each address shows.',
		hide: ['*.config.auth_key', '*.config.routing_key'],
		maskUrls: ['*.config.url', '*.config.base_url'],
	},
	'channels.get': {
		method: 'GET',
		path: '/api/v1/channels/{channel_id}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one notification channel, without its keys.',
		hide: ['config.auth_key', 'config.routing_key'],
		maskUrls: ['config.url', 'config.base_url'],
	},
	'channels.create': {
		method: 'POST',
		path: '/api/v1/channels/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a channel. Alerts that use it send what they find to it, and that can be data of the app.',
		hide: ['config.auth_key', 'config.routing_key'],
		maskUrls: ['config.url', 'config.base_url'],
		tells: ['id', 'organization_id', 'label', 'active', 'created_at'],
	},
	'channels.update': {
		method: 'PUT',
		path: '/api/v1/channels/{channel_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a channel, or turn it on or off. A config replaces the old one. While it is off, its alerts tell nobody.',
		hide: ['config.auth_key', 'config.routing_key'],
		maskUrls: ['config.url', 'config.base_url'],
		tells: ['id', 'organization_id', 'label', 'active', 'created_at'],
	},
	'channels.delete': {
		method: 'DELETE',
		path: '/api/v1/channels/{channel_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a channel. Alerts that use it no longer reach anyone through it.',
		empty: true,
	},
	'notificationWindows.get': {
		method: 'GET',
		path: '/api/v1/notification-windows/{schedule_id}/',
		query: [],
		riskLevel: 'read',
		description:
			'Read a notification window, the hours in which a channel may be used. Alerts show the IDs as schedule_id.',
	},
	'notificationWindows.create': {
		method: 'POST',
		path: '/api/v1/notification-windows/',
		query: [],
		riskLevel: 'write',
		description:
			'Create a notification window. It counts once an alert uses it.',
		tells: ['id', 'organization_id', 'label', 'timezone', 'windows'],
	},
	'notificationWindows.update': {
		method: 'PUT',
		path: '/api/v1/notification-windows/{schedule_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a notification window. Alerts outside the new hours do not notify through it.',
		tells: ['id', 'organization_id', 'label', 'timezone', 'windows'],
	},
	'notificationWindows.delete': {
		method: 'DELETE',
		path: '/api/v1/notification-windows/{schedule_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a notification window. Alerts that used it then notify at all times.',
		empty: true,
	},
	'variables.list': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/variables/',
		query: [],
		riskLevel: 'read',
		description:
			'List the managed variables of a project, such as prompts and settings that running apps read.',
	},
	'variables.get': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/variables/{name}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one managed variable with its versions and rollout.',
	},
	'variables.create': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/variables/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a managed variable. An app whose code already asks for this name takes the value over the default in its code, at once when it is connected or at its next check.',
		tells: ['id', 'project_id', 'type_id', 'type_name', 'kind'],
	},
	'variables.setRollout': {
		method: 'PUT',
		path: '/api/v1/projects/{project_id}/variables/{name}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace which versions of a variable apps get, and how often. Labels and a latest_weight that you leave out are gone. Without any share, every app falls back to the default in its code: that needs confirmReset. Running apps take it over at once when they are connected, otherwise at their next check, by default within a minute.',
		tells: ['id', 'project_id', 'type_id', 'type_name', 'kind'],
	},
	'variables.delete': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/variables/{name}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a managed variable. Apps that read it fall back to the value in their code.',
		empty: true,
	},
	'writeTokens.list': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/write-tokens/',
		query: [],
		riskLevel: 'read',
		description:
			'List the tokens that send data to a project. The tokens themselves are not shown.',
	},
	'writeTokens.create': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/write-tokens/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a token that can send data to a project. The reply shows it once, and whoever has it can use it.',
		tells: ['token'],
	},
	'writeTokens.revoke': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/write-tokens/{token_id}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'End a token at once. Everything that uses it stops working. Logfire refuses for the token of a frontend application.',
		empty: true,
	},
	'readTokens.list': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}/read-tokens/',
		query: [],
		riskLevel: 'read',
		description:
			'List the tokens that read all data of a project. The tokens themselves are not shown.',
	},
	'readTokens.create': {
		method: 'POST',
		path: '/api/v1/projects/{project_id}/read-tokens/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a token that can read all data of a project. The reply shows it once, and whoever has it can use it.',
		tells: ['token'],
	},
	'readTokens.revoke': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}/read-tokens/{token_id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'End a token at once. Everything that uses it stops working.',
		empty: true,
	},
	'members.list': {
		method: 'GET',
		path: '/api/v1/members/',
		query: [],
		riskLevel: 'read',
		description: 'List the members of the organization with their role.',
	},
	'members.setRole': {
		method: 'PATCH',
		path: '/api/v1/members/{user_id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Change the role of a member. An admin can do everything.',
		empty: true,
	},
	'members.remove': {
		method: 'DELETE',
		path: '/api/v1/members/{user_id}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a member from the organization.',
		empty: true,
	},
	'invitations.list': {
		method: 'GET',
		path: '/api/v1/invitations/',
		query: [],
		riskLevel: 'read',
		description:
			'List the open invitations. Their links are left out, because anyone who has one can join.',
		hide: ['*.invite_url'],
	},
	'invitations.create': {
		method: 'POST',
		path: '/api/v1/invitations/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a link with which people can join the organization. Anyone who has it can use it, up to max_usage_count people.',
		tells: ['invite_url'],
	},
} as const satisfies Record<string, Route>;
