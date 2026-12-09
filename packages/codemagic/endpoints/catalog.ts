// Generated with endpoints/operation-types.ts from Codemagic's OpenAPI spec
// and 7 legacy routes from its docs pages:
// one entry per operation in codemagic-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { codemagicSchemaEntry } from './openapi-schema';
import { createCodemagicOperation as op } from './operations';

export const codemagicEndpointsNested = {
	analytics: {
		getBuildDurationPercentiles: op('analytics.getBuildDurationPercentiles'),
		getBuilds: op('analytics.getBuilds'),
		getBuildsByStatus: op('analytics.getBuildsByStatus'),
		getBuildsByStatusOverTime: op('analytics.getBuildsByStatusOverTime'),
		getQueuedTimePercentiles: op('analytics.getQueuedTimePercentiles'),
		getSummary: op('analytics.getSummary'),
	},
	apps: {
		add: op('apps.add'),
		addPrivate: op('apps.addPrivate'),
		get: op('apps.get'),
		list: op('apps.list'),
		listForTeam: op('apps.listForTeam'),
		listWorkflows: op('apps.listWorkflows'),
	},
	artifacts: {
		createPublicUrl: op('artifacts.createPublicUrl'),
		download: op('artifacts.download'),
	},
	auditLog: {
		deleteConnector: op('auditLog.deleteConnector'),
		download: op('auditLog.download'),
		getConnector: op('auditLog.getConnector'),
		updateConnector: op('auditLog.updateConnector'),
	},
	billing: {
		cards: {
			list: op('billing.cards.list'),
		},
		customer: {
			get: op('billing.customer.get'),
			setDefaultPaymentMethod: op('billing.customer.setDefaultPaymentMethod'),
		},
		invoices: {
			list: op('billing.invoices.list'),
		},
		previewInvoice: op('billing.previewInvoice'),
		subscriptions: {
			applyPromotionCode: op('billing.subscriptions.applyPromotionCode'),
			cancel: op('billing.subscriptions.cancel'),
			create: op('billing.subscriptions.create'),
			get: op('billing.subscriptions.get'),
			getInvoicePreview: op('billing.subscriptions.getInvoicePreview'),
			list: op('billing.subscriptions.list'),
			listInvoices: op('billing.subscriptions.listInvoices'),
			setDefaultPaymentMethod: op(
				'billing.subscriptions.setDefaultPaymentMethod',
			),
		},
		updateFeatures: op('billing.updateFeatures'),
	},
	buildSchedules: {
		create: op('buildSchedules.create'),
		delete: op('buildSchedules.delete'),
		list: op('buildSchedules.list'),
		update: op('buildSchedules.update'),
	},
	builds: {
		cancel: op('builds.cancel'),
		get: op('builds.get'),
		getRemoteAccess: op('builds.getRemoteAccess'),
		list: op('builds.list'),
		listActions: op('builds.listActions'),
		start: op('builds.start'),
	},
	caches: {
		delete: op('caches.delete'),
		deleteAll: op('caches.deleteAll'),
		list: op('caches.list'),
	},
	codePush: {
		accessKeys: {
			create: op('codePush.accessKeys.create'),
			delete: op('codePush.accessKeys.delete'),
			list: op('codePush.accessKeys.list'),
		},
		deploymentKeys: {
			list: op('codePush.deploymentKeys.list'),
		},
		deployments: {
			getUsage: op('codePush.deployments.getUsage'),
		},
		getAccount: op('codePush.getAccount'),
		getUsage: op('codePush.getUsage'),
		projects: {
			list: op('codePush.projects.list'),
		},
		releases: {
			list: op('codePush.releases.list'),
		},
	},
	dashboards: {
		get: op('dashboards.get'),
		listBuilds: op('dashboards.listBuilds'),
		rename: op('dashboards.rename'),
	},
	externalRecipients: {
		add: op('externalRecipients.add'),
		list: op('externalRecipients.list'),
		remove: op('externalRecipients.remove'),
	},
	invitations: {
		create: op('invitations.create'),
		getByCode: op('invitations.getByCode'),
		list: op('invitations.list'),
		revoke: op('invitations.revoke'),
	},
	members: {
		list: op('members.list'),
		remove: op('members.remove'),
		update: op('members.update'),
	},
	meta: {
		get: op('meta.get'),
		getShorebird: op('meta.getShorebird'),
	},
	previews: {
		get: op('previews.get'),
		getShared: op('previews.getShared'),
		list: op('previews.list'),
		share: op('previews.share'),
		start: op('previews.start'),
		stop: op('previews.stop'),
	},
	teams: {
		get: op('teams.get'),
		getAllowedEmailDomains: op('teams.getAllowedEmailDomains'),
		list: op('teams.list'),
		listRoles: op('teams.listRoles'),
		transferOwnership: op('teams.transferOwnership'),
		updateAllowedEmailDomains: op('teams.updateAllowedEmailDomains'),
	},
	testerGroups: {
		contacts: {
			delete: op('testerGroups.contacts.delete'),
			import: op('testerGroups.contacts.import'),
			list: op('testerGroups.contacts.list'),
		},
		create: op('testerGroups.create'),
		delete: op('testerGroups.delete'),
		get: op('testerGroups.get'),
		list: op('testerGroups.list'),
		update: op('testerGroups.update'),
	},
	user: {
		get: op('user.get'),
		getPreferences: op('user.getPreferences'),
		getTeamPermissions: op('user.getTeamPermissions'),
		listNotifications: op('user.listNotifications'),
		revokeApiKey: op('user.revokeApiKey'),
		updatePreferences: op('user.updatePreferences'),
		updateProfile: op('user.updateProfile'),
	},
	variableGroups: {
		createForApp: op('variableGroups.createForApp'),
		createForTeam: op('variableGroups.createForTeam'),
		delete: op('variableGroups.delete'),
		get: op('variableGroups.get'),
		listForApp: op('variableGroups.listForApp'),
		listForTeam: op('variableGroups.listForTeam'),
		update: op('variableGroups.update'),
	},
	variables: {
		delete: op('variables.delete'),
		get: op('variables.get'),
		import: op('variables.import'),
		list: op('variables.list'),
		update: op('variables.update'),
	},
} as const;

export const codemagicEndpointSchemas = {
	'analytics.getBuildDurationPercentiles': codemagicSchemaEntry(
		'analytics.getBuildDurationPercentiles',
	),
	'analytics.getBuilds': codemagicSchemaEntry('analytics.getBuilds'),
	'analytics.getBuildsByStatus': codemagicSchemaEntry(
		'analytics.getBuildsByStatus',
	),
	'analytics.getBuildsByStatusOverTime': codemagicSchemaEntry(
		'analytics.getBuildsByStatusOverTime',
	),
	'analytics.getQueuedTimePercentiles': codemagicSchemaEntry(
		'analytics.getQueuedTimePercentiles',
	),
	'analytics.getSummary': codemagicSchemaEntry('analytics.getSummary'),
	'apps.add': codemagicSchemaEntry('apps.add'),
	'apps.addPrivate': codemagicSchemaEntry('apps.addPrivate'),
	'apps.get': codemagicSchemaEntry('apps.get'),
	'apps.list': codemagicSchemaEntry('apps.list'),
	'apps.listForTeam': codemagicSchemaEntry('apps.listForTeam'),
	'apps.listWorkflows': codemagicSchemaEntry('apps.listWorkflows'),
	'artifacts.createPublicUrl': codemagicSchemaEntry(
		'artifacts.createPublicUrl',
	),
	'artifacts.download': codemagicSchemaEntry('artifacts.download'),
	'auditLog.deleteConnector': codemagicSchemaEntry('auditLog.deleteConnector'),
	'auditLog.download': codemagicSchemaEntry('auditLog.download'),
	'auditLog.getConnector': codemagicSchemaEntry('auditLog.getConnector'),
	'auditLog.updateConnector': codemagicSchemaEntry('auditLog.updateConnector'),
	'billing.cards.list': codemagicSchemaEntry('billing.cards.list'),
	'billing.customer.get': codemagicSchemaEntry('billing.customer.get'),
	'billing.customer.setDefaultPaymentMethod': codemagicSchemaEntry(
		'billing.customer.setDefaultPaymentMethod',
	),
	'billing.invoices.list': codemagicSchemaEntry('billing.invoices.list'),
	'billing.previewInvoice': codemagicSchemaEntry('billing.previewInvoice'),
	'billing.subscriptions.applyPromotionCode': codemagicSchemaEntry(
		'billing.subscriptions.applyPromotionCode',
	),
	'billing.subscriptions.cancel': codemagicSchemaEntry(
		'billing.subscriptions.cancel',
	),
	'billing.subscriptions.create': codemagicSchemaEntry(
		'billing.subscriptions.create',
	),
	'billing.subscriptions.get': codemagicSchemaEntry(
		'billing.subscriptions.get',
	),
	'billing.subscriptions.getInvoicePreview': codemagicSchemaEntry(
		'billing.subscriptions.getInvoicePreview',
	),
	'billing.subscriptions.list': codemagicSchemaEntry(
		'billing.subscriptions.list',
	),
	'billing.subscriptions.listInvoices': codemagicSchemaEntry(
		'billing.subscriptions.listInvoices',
	),
	'billing.subscriptions.setDefaultPaymentMethod': codemagicSchemaEntry(
		'billing.subscriptions.setDefaultPaymentMethod',
	),
	'billing.updateFeatures': codemagicSchemaEntry('billing.updateFeatures'),
	'buildSchedules.create': codemagicSchemaEntry('buildSchedules.create'),
	'buildSchedules.delete': codemagicSchemaEntry('buildSchedules.delete'),
	'buildSchedules.list': codemagicSchemaEntry('buildSchedules.list'),
	'buildSchedules.update': codemagicSchemaEntry('buildSchedules.update'),
	'builds.cancel': codemagicSchemaEntry('builds.cancel'),
	'builds.get': codemagicSchemaEntry('builds.get'),
	'builds.getRemoteAccess': codemagicSchemaEntry('builds.getRemoteAccess'),
	'builds.list': codemagicSchemaEntry('builds.list'),
	'builds.listActions': codemagicSchemaEntry('builds.listActions'),
	'builds.start': codemagicSchemaEntry('builds.start'),
	'caches.delete': codemagicSchemaEntry('caches.delete'),
	'caches.deleteAll': codemagicSchemaEntry('caches.deleteAll'),
	'caches.list': codemagicSchemaEntry('caches.list'),
	'codePush.accessKeys.create': codemagicSchemaEntry(
		'codePush.accessKeys.create',
	),
	'codePush.accessKeys.delete': codemagicSchemaEntry(
		'codePush.accessKeys.delete',
	),
	'codePush.accessKeys.list': codemagicSchemaEntry('codePush.accessKeys.list'),
	'codePush.deploymentKeys.list': codemagicSchemaEntry(
		'codePush.deploymentKeys.list',
	),
	'codePush.deployments.getUsage': codemagicSchemaEntry(
		'codePush.deployments.getUsage',
	),
	'codePush.getAccount': codemagicSchemaEntry('codePush.getAccount'),
	'codePush.getUsage': codemagicSchemaEntry('codePush.getUsage'),
	'codePush.projects.list': codemagicSchemaEntry('codePush.projects.list'),
	'codePush.releases.list': codemagicSchemaEntry('codePush.releases.list'),
	'dashboards.get': codemagicSchemaEntry('dashboards.get'),
	'dashboards.listBuilds': codemagicSchemaEntry('dashboards.listBuilds'),
	'dashboards.rename': codemagicSchemaEntry('dashboards.rename'),
	'externalRecipients.add': codemagicSchemaEntry('externalRecipients.add'),
	'externalRecipients.list': codemagicSchemaEntry('externalRecipients.list'),
	'externalRecipients.remove': codemagicSchemaEntry(
		'externalRecipients.remove',
	),
	'invitations.create': codemagicSchemaEntry('invitations.create'),
	'invitations.getByCode': codemagicSchemaEntry('invitations.getByCode'),
	'invitations.list': codemagicSchemaEntry('invitations.list'),
	'invitations.revoke': codemagicSchemaEntry('invitations.revoke'),
	'members.list': codemagicSchemaEntry('members.list'),
	'members.remove': codemagicSchemaEntry('members.remove'),
	'members.update': codemagicSchemaEntry('members.update'),
	'meta.get': codemagicSchemaEntry('meta.get'),
	'meta.getShorebird': codemagicSchemaEntry('meta.getShorebird'),
	'previews.get': codemagicSchemaEntry('previews.get'),
	'previews.getShared': codemagicSchemaEntry('previews.getShared'),
	'previews.list': codemagicSchemaEntry('previews.list'),
	'previews.share': codemagicSchemaEntry('previews.share'),
	'previews.start': codemagicSchemaEntry('previews.start'),
	'previews.stop': codemagicSchemaEntry('previews.stop'),
	'teams.get': codemagicSchemaEntry('teams.get'),
	'teams.getAllowedEmailDomains': codemagicSchemaEntry(
		'teams.getAllowedEmailDomains',
	),
	'teams.list': codemagicSchemaEntry('teams.list'),
	'teams.listRoles': codemagicSchemaEntry('teams.listRoles'),
	'teams.transferOwnership': codemagicSchemaEntry('teams.transferOwnership'),
	'teams.updateAllowedEmailDomains': codemagicSchemaEntry(
		'teams.updateAllowedEmailDomains',
	),
	'testerGroups.contacts.delete': codemagicSchemaEntry(
		'testerGroups.contacts.delete',
	),
	'testerGroups.contacts.import': codemagicSchemaEntry(
		'testerGroups.contacts.import',
	),
	'testerGroups.contacts.list': codemagicSchemaEntry(
		'testerGroups.contacts.list',
	),
	'testerGroups.create': codemagicSchemaEntry('testerGroups.create'),
	'testerGroups.delete': codemagicSchemaEntry('testerGroups.delete'),
	'testerGroups.get': codemagicSchemaEntry('testerGroups.get'),
	'testerGroups.list': codemagicSchemaEntry('testerGroups.list'),
	'testerGroups.update': codemagicSchemaEntry('testerGroups.update'),
	'user.get': codemagicSchemaEntry('user.get'),
	'user.getPreferences': codemagicSchemaEntry('user.getPreferences'),
	'user.getTeamPermissions': codemagicSchemaEntry('user.getTeamPermissions'),
	'user.listNotifications': codemagicSchemaEntry('user.listNotifications'),
	'user.revokeApiKey': codemagicSchemaEntry('user.revokeApiKey'),
	'user.updatePreferences': codemagicSchemaEntry('user.updatePreferences'),
	'user.updateProfile': codemagicSchemaEntry('user.updateProfile'),
	'variableGroups.createForApp': codemagicSchemaEntry(
		'variableGroups.createForApp',
	),
	'variableGroups.createForTeam': codemagicSchemaEntry(
		'variableGroups.createForTeam',
	),
	'variableGroups.delete': codemagicSchemaEntry('variableGroups.delete'),
	'variableGroups.get': codemagicSchemaEntry('variableGroups.get'),
	'variableGroups.listForApp': codemagicSchemaEntry(
		'variableGroups.listForApp',
	),
	'variableGroups.listForTeam': codemagicSchemaEntry(
		'variableGroups.listForTeam',
	),
	'variableGroups.update': codemagicSchemaEntry('variableGroups.update'),
	'variables.delete': codemagicSchemaEntry('variables.delete'),
	'variables.get': codemagicSchemaEntry('variables.get'),
	'variables.import': codemagicSchemaEntry('variables.import'),
	'variables.list': codemagicSchemaEntry('variables.list'),
	'variables.update': codemagicSchemaEntry('variables.update'),
} satisfies RequiredPluginEndpointSchemas<typeof codemagicEndpointsNested>;

export const codemagicEndpointMeta = {
	'analytics.getBuildDurationPercentiles': {
		riskLevel: 'read',
		description:
			'Returns build duration percentiles for a team (25th, 50th and 75th unless percentile lists others). period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow.',
	},
	'analytics.getBuilds': {
		riskLevel: 'read',
		description:
			"Returns a team's build counts over time. period_from and period_to (ISO 8601) set the window.",
	},
	'analytics.getBuildsByStatus': {
		riskLevel: 'read',
		description:
			"Returns how many of a team's builds finished, failed, were canceled or timed out. period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow.",
	},
	'analytics.getBuildsByStatusOverTime': {
		riskLevel: 'read',
		description:
			"Returns a team's build counts per status over time. period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow.",
	},
	'analytics.getQueuedTimePercentiles': {
		riskLevel: 'read',
		description:
			"Returns percentiles of how long a team's builds waited in the queue (25th, 50th and 75th unless percentile lists others). period_from and period_to (ISO 8601) set the window. app_id and workflow_id narrow it to one app or workflow.",
	},
	'analytics.getSummary': {
		riskLevel: 'read',
		description:
			"Returns a team's build usage summary: build count, total build duration and how many apps were built. period_from and period_to (ISO 8601) set the window.",
	},
	'apps.add': {
		riskLevel: 'write',
		description:
			'Adds a Git repository to Codemagic as an app, from its SSH or HTTPS clone URL (repositoryUrl); teamId adds it to a team you administer. A public repository needs no key. Legacy route on api.codemagic.io (the v3 API has no app creation).',
	},
	'apps.addPrivate': {
		riskLevel: 'destructive',
		description:
			'Adds a private Git repository as an app with an SSH key: repositoryUrl, sshKey.data (the base64-encoded private key file) and sshKey.passphrase (null for none); projectType flutter-app for a Flutter app; teamId for a team you administer. The key is a credential Codemagic keeps, so this is rated destructive. Legacy route on api.codemagic.io.',
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Returns an app: name, team, repository, where its settings come from (codemagic.yaml or the Workflow Editor), project type, last build id and whether it is archived.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'Lists the apps you can reach, filtered by name; pages with page and page_size (up to 100).',
	},
	'apps.listForTeam': {
		riskLevel: 'read',
		description:
			"Lists a team's apps, filtered by app id or name; pages with page and page_size (up to 100).",
	},
	'apps.listWorkflows': {
		riskLevel: 'read',
		description:
			"Lists an app's workflows. Workflows defined in codemagic.yaml are only known once a build has read the file.",
	},
	'artifacts.createPublicUrl': {
		riskLevel: 'destructive',
		description:
			"Creates a public download URL for a build artifact that works without a token until expiresAt (UNIX seconds, in the future: for an hour, the current time in seconds plus 3600). Anyone with the URL can download the artifact. Take the three parts from the artifact's `download` in builds.get. Legacy route on api.codemagic.io.",
	},
	'artifacts.download': {
		riskLevel: 'read',
		description:
			"Downloads a build artifact (an .ipa, .apk, .aab, log archive, ...). Take artifact_group, artifact_id and file_name from the artifact's `download` in builds.get (absent when Codemagic's URL has another form). Legacy route on api.codemagic.io.",
	},
	'auditLog.deleteConnector': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Turns off the team's Audit Log Connector and deletes its settings, including the AWS credentials it wrote with.",
	},
	'auditLog.download': {
		riskLevel: 'read',
		description:
			"Downloads the team's audit log as CSV: who did what, and when, in the team.",
	},
	'auditLog.getConnector': {
		riskLevel: 'read',
		description:
			"Returns the team's Audit Log Connector settings: whether it is on, the AWS S3 bucket and access key id it writes to (never the secret key), and the last sync result.",
	},
	'auditLog.updateConnector': {
		riskLevel: 'destructive',
		description:
			"Sets the team's Audit Log Connector: Codemagic writes the audit log to the AWS S3 bucket with the AWS access key id and secret key given. The secret key is a credential, so this is rated destructive.",
	},
	'billing.cards.list': {
		riskLevel: 'read',
		description:
			"Lists the cards saved for a team's billing: owner, brand, last four digits and expiry (never the full number); pages with cursor and page_size.",
	},
	'billing.customer.get': {
		riskLevel: 'read',
		description:
			"Returns the team's billing customer record with its default payment method. Codemagic may send other billing fields too; only the default payment method is part of the contract.",
	},
	'billing.customer.setDefaultPaymentMethod': {
		riskLevel: 'destructive',
		description:
			"Sets the card the team's billing customer is charged to by default (type card and the card's provider_id from billing.cards.list).",
	},
	'billing.invoices.list': {
		riskLevel: 'read',
		description:
			"Lists a team's invoices, newest first; pages with cursor and page_size.",
	},
	'billing.previewInvoice': {
		riskLevel: 'read',
		description:
			'Previews the invoice for chosen line items. Nothing is bought.',
	},
	'billing.subscriptions.applyPromotionCode': {
		riskLevel: 'destructive',
		description:
			"Applies a promotion code to a team's subscription, which changes what the team pays.",
	},
	'billing.subscriptions.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancels a team's subscription (202); the team falls back to the free allowance when the paid period ends.",
	},
	'billing.subscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Creates a paid subscription for a team. Codemagic charges the team's payment method.",
	},
	'billing.subscriptions.get': {
		riskLevel: 'destructive',
		description:
			"Returns a team's subscription: pricing model, status, category, trial end, its items and, while the first payment waits on a 3-D Secure check, sca_secret (a Stripe client secret), so this read is rated destructive.",
	},
	'billing.subscriptions.getInvoicePreview': {
		riskLevel: 'read',
		description:
			"Previews the next invoice of a team's subscription: line items, subtotal, taxes, discounts, total and billing period.",
	},
	'billing.subscriptions.list': {
		riskLevel: 'read',
		description:
			"Lists a team's subscriptions: pricing model, status, category and trial end.",
	},
	'billing.subscriptions.listInvoices': {
		riskLevel: 'read',
		description:
			"Lists the invoices of a team's subscription, newest first; pages with cursor and page_size.",
	},
	'billing.subscriptions.setDefaultPaymentMethod': {
		riskLevel: 'destructive',
		description:
			"Sets the card a team's subscription is charged to (type card and the card's provider_id from billing.cards.list).",
	},
	'billing.updateFeatures': {
		riskLevel: 'destructive',
		description:
			"Changes the paid features of a team's subscription, which changes what the team pays.",
	},
	'buildSchedules.create': {
		riskLevel: 'destructive',
		description:
			'Creates a schedule that starts builds of a workflow on a branch at set times. Each scheduled build uses build minutes.',
	},
	'buildSchedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a build schedule of an app; builds it already started keep running.',
	},
	'buildSchedules.list': {
		riskLevel: 'read',
		description:
			"Lists an app's build schedules. A schedule starts one workflow on the given weekdays at the given hour (UTC); schedules are started once an hour, so a change counts from the next full hour. A schedule runs only while its workflow_source (ui for the Workflow Editor, file for codemagic.yaml) matches how the app is configured; pages with page and page_size (up to 100).",
	},
	'buildSchedules.update': {
		riskLevel: 'destructive',
		description:
			"Replaces a build schedule's workflow, branch and times. Each scheduled build uses build minutes.",
	},
	'builds.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancels a running build and releases its machine; the build's work so far is lost. A finished build answers an error.",
	},
	'builds.get': {
		riskLevel: 'read',
		description:
			"Returns a build: status, app, workflow, branch or tag, commit, start and finish times, and its artifacts: name, size, type, version and, when the artifact's URL has the /artifacts/<artifact_group>/<artifact_id>/<file_name> form, `download` (those three parts, which artifacts.download and artifacts.createPublicUrl take); otherwise no `download`. Codemagic also sends a short-lived download URL that works without the API token; the plugin leaves it out.",
	},
	'builds.getRemoteAccess': {
		riskLevel: 'destructive',
		description:
			"Returns how to reach a running build's machine: an SSH script URL and VNC host, port, user name and password. The password is a secret, so this read is rated destructive.",
	},
	'builds.list': {
		riskLevel: 'read',
		description:
			"Lists a team's builds, newest first, filtered by app, status, workflow, branch, tag or label; pages with cursor.",
	},
	'builds.listActions': {
		riskLevel: 'read',
		description:
			'Lists the steps of a build in order: name, type, script, status, start and finish times, and whether the step has test results; pages with page and page_size.',
	},
	'builds.start': {
		riskLevel: 'destructive',
		description:
			"Starts a build of an app: workflow_id (a codemagic.yaml workflow key or a Workflow Editor workflow id) and exactly one of branch or tag; optional labels, instance type, priority, workflow inputs and environment overrides, and ssh_access_enabled (opens SSH and VNC access to the build machine while it runs). The workflow's own publishing steps run too: a release workflow can upload to App Store Connect, Google Play or other stores. Builds use the team's build minutes, billed past the plan's free allowance.",
	},
	'caches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one build cache of an app (asynchronously, 202). Legacy route on api.codemagic.io.',
	},
	'caches.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every build cache of an app. Codemagic answers 202 with the ids it is deleting and deletes them asynchronously. Legacy route on api.codemagic.io.',
	},
	'caches.list': {
		riskLevel: 'read',
		description:
			"Lists an app's build caches: id, workflow, size in bytes and when each was last used. Legacy route on api.codemagic.io.",
	},
	'codePush.accessKeys.create': {
		riskLevel: 'destructive',
		description:
			'Creates a CodePush access key for a team. The answer holds its token once (a secret that can publish updates), so this is rated destructive.',
	},
	'codePush.accessKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a CodePush access key; tools that publish updates with it stop working.',
	},
	'codePush.accessKeys.list': {
		riskLevel: 'read',
		description:
			"Lists a team's CodePush access keys: name, creator, creation and expiry. Tokens are not returned; pages with page and page_size (up to 100).",
	},
	'codePush.deploymentKeys.list': {
		riskLevel: 'destructive',
		description:
			"Lists a CodePush project's deployment keys. An app built with a key pulls that deployment's updates, so the keys are secrets and this read is rated destructive; pages with page and page_size (up to 100).",
	},
	'codePush.deployments.getUsage': {
		riskLevel: 'read',
		description:
			"Returns a CodePush deployment's usage over time for one metric: download_count, deployment_succeeded_count or deployment_failed_count. period_from and period_to (ISO 8601) set the window.",
	},
	'codePush.getAccount': {
		riskLevel: 'read',
		description:
			'Returns whether CodePush (over-the-air updates for React Native apps) is set up for you, and the team it runs under.',
	},
	'codePush.getUsage': {
		riskLevel: 'read',
		description:
			"Returns a team's CodePush usage over time with a summary. period_from and period_to (ISO 8601) set the window.",
	},
	'codePush.projects.list': {
		riskLevel: 'read',
		description:
			"Lists a team's CodePush projects with their deployment channels and last update; pages with page and page_size.",
	},
	'codePush.releases.list': {
		riskLevel: 'read',
		description:
			'Lists the releases of a CodePush deployment, newest first: version, app version, release time, status and summary; pages with page and page_size.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description:
			'Returns a shared build dashboard by its uuid. Codemagic answers it without a token; the plugin still needs a stored API key.',
	},
	'dashboards.listBuilds': {
		riskLevel: 'read',
		description:
			'Lists the builds shown on a shared build dashboard; pages with cursor. Codemagic answers it without a token; the plugin still needs a stored API key.',
	},
	'dashboards.rename': {
		riskLevel: 'write',
		description: 'Renames a build dashboard; its shared link stays the same.',
	},
	'externalRecipients.add': {
		riskLevel: 'destructive',
		description:
			'Registers email addresses outside the team as build notification recipients. Codemagic can email them build results.',
	},
	'externalRecipients.list': {
		riskLevel: 'read',
		description:
			'Lists the email addresses outside the team that get its build notifications; pages with page and page_size.',
	},
	'externalRecipients.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the recipient from this team. An address that has not confirmed, or that bounced or unsubscribed, is retained internally so that removing and re-adding it cannot be used to send it repeated confirmation requests.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description:
			'Invites a person to a team by email with a role; Codemagic emails them an invitation link.',
	},
	'invitations.getByCode': {
		riskLevel: 'read',
		description:
			'Returns a team invitation from the code in its invitation link (team name, role, inviter). Codemagic answers it without a token; the plugin still needs a stored API key.',
	},
	'invitations.list': {
		riskLevel: 'read',
		description:
			"Lists a team's pending invitations: email, roles, status, creation and expiry, filtered by role, scope or app; pages with page and page_size.",
	},
	'invitations.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revokes a pending team invitation; its link stops working.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			"Lists a team's members: role, team roles, app grants, email, name and join date, filtered by user id, role, scope (team or app) or app; pages with page and page_size.",
	},
	'members.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a member from a team; they lose access to its apps and builds.',
	},
	'members.update': {
		riskLevel: 'destructive',
		description:
			"Changes a member's team role or the apps they can reach (role, or roles with app grants). It changes what that person can read and do in the team.",
	},
	'meta.get': {
		riskLevel: 'read',
		description:
			'Returns meta information about Codemagic, including a list of public IP addresses in use. These IP addresses are in CIDR notation (https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation). If needed, you can use an online conversion tool to convert from CIDR notation to IP address ranges. Please note that these IP addresses may change from time to time, so if you use them for IP whitelisting or any kind of automation, we strongly encourage you to regularly monitor our API.',
	},
	'meta.getShorebird': {
		riskLevel: 'read',
		description:
			"Returns the Flutter versions Codemagic's Shorebird integration supports and the Shorebird version it uses. Codemagic answers it without a token; the plugin still needs a stored API key.",
	},
	'previews.get': {
		riskLevel: 'destructive',
		description:
			"Returns an app preview: platform, app, build, artifact, creation, expiry, once stopped when it was deleted, and the streaming_public_key that opens a running preview's stream (rated destructive, like previews.share).",
	},
	'previews.getShared': {
		riskLevel: 'read',
		description:
			'Returns a shared app preview by the shared_preview_id previews.share returns. Codemagic answers it without a token; the plugin still needs a stored API key.',
	},
	'previews.list': {
		riskLevel: 'destructive',
		description:
			"Lists a team's app previews: platform, app, build, artifact, creation and expiry, and the streaming_public_key that opens a running preview's stream (rated destructive, like previews.share); pages with page and page_size.",
	},
	'previews.share': {
		riskLevel: 'destructive',
		description:
			'Shares an app preview: the answer has shared_preview_id, which previews.getShared takes. Anyone with the shared preview can use the running app.',
	},
	'previews.start': {
		riskLevel: 'destructive',
		description:
			'Starts an app preview of a build: the app runs on a cloud simulator or emulator you can open in a browser. Previews use build minutes.',
	},
	'previews.stop': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stops an app preview and releases its simulator or emulator; shared links to it stop working.',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Returns a team: id, name, icon, creation time and whether it is a personal account.',
	},
	'teams.getAllowedEmailDomains': {
		riskLevel: 'read',
		description:
			"Returns the email domains the team's build notifications may be sent to.",
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Lists the teams you belong to, your personal account included (personal: true tells it apart). With an OAuth access token, lists the teams the token was granted, whatever its scopes; pages with page and page_size (up to 100).',
	},
	'teams.listRoles': {
		riskLevel: 'read',
		description:
			'Every role that can be held in the team, most privileged first, with the permissions it grants. A personal account lists only `owner`, with what owning a personal account grants.',
	},
	'teams.transferOwnership': {
		riskLevel: 'destructive',
		description:
			'Transfers ownership of a team to another member. You lose owner rights.',
	},
	'teams.updateAllowedEmailDomains': {
		riskLevel: 'destructive',
		description:
			'Replaces the email domains build notifications may be sent to.',
	},
	'testerGroups.contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a contact from a tester group; builds published to the group stop notifying them.',
	},
	'testerGroups.contacts.import': {
		riskLevel: 'destructive',
		description:
			'Adds tester contacts (emails) to a tester group in bulk. Builds published to the group notify them.',
	},
	'testerGroups.contacts.list': {
		riskLevel: 'read',
		description:
			"Lists a tester group's contacts: email, status, when added and when confirmed; pages with page and page_size.",
	},
	'testerGroups.create': {
		riskLevel: 'write',
		description:
			'Creates a tester group for an app, by name. Contacts are added with testerGroups.contacts.import.',
	},
	'testerGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a tester group and its contact list.',
	},
	'testerGroups.get': {
		riskLevel: 'read',
		description: 'Returns a tester group: id, name and creation time.',
	},
	'testerGroups.list': {
		riskLevel: 'read',
		description:
			"Lists an app's tester groups (the groups its builds can be published to for testing); pages with page and page_size.",
	},
	'testerGroups.update': {
		riskLevel: 'write',
		description: 'Renames a tester group; its contacts stay.',
	},
	'user.get': {
		riskLevel: 'read',
		description:
			'Returns the user the API token belongs to: id, email, name and avatar URL.',
	},
	'user.getPreferences': {
		riskLevel: 'read',
		description:
			'Returns your Codemagic UI preferences: theme, selected team, whether navigation is expanded, onboarding flow and pinned apps per team.',
	},
	'user.getTeamPermissions': {
		riskLevel: 'read',
		description:
			"With an OAuth access token, the permissions the token may use. A team the token wasn't granted returns 404.",
	},
	'user.listNotifications': {
		riskLevel: 'read',
		description:
			'Lists your Codemagic notifications: category, text and the link each points to; pages with page and page_size.',
	},
	'user.revokeApiKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revokes your Codemagic API token: the token this plugin uses stops working at once. A new one is shown under Account settings > API token.',
	},
	'user.updatePreferences': {
		riskLevel: 'write',
		description:
			'Changes your Codemagic UI preferences (theme, selected team, expanded navigation, onboarding flow, pinned apps); fields left out keep their value.',
	},
	'user.updateProfile': {
		riskLevel: 'write',
		description:
			'Updates your Codemagic profile (name and other profile fields).',
	},
	'variableGroups.createForApp': {
		riskLevel: 'write',
		description:
			'Creates an environment variable group for an app, by name. Variables are added with variables.import.',
	},
	'variableGroups.createForTeam': {
		riskLevel: 'write',
		description:
			'Creates a team environment variable group, by name, with advanced security settings that limit which apps may use it.',
	},
	'variableGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a variable group and every variable in it.',
	},
	'variableGroups.get': {
		riskLevel: 'read',
		description:
			"Returns a variable group: id, name and, for a team's group, its advanced security settings (whether they are on and which apps may use the group).",
	},
	'variableGroups.listForApp': {
		riskLevel: 'read',
		description:
			"Lists an app's environment variable groups (codemagic.yaml imports them by name); pages with page and page_size.",
	},
	'variableGroups.listForTeam': {
		riskLevel: 'read',
		description:
			"Lists a team's environment variable groups (shared by its apps); pages with page and page_size.",
	},
	'variableGroups.update': {
		riskLevel: 'destructive',
		description:
			"Renames a variable group or changes a team group's advanced security settings (whether they are on and which apps may read its variables, secure ones included). Rated destructive, since it can open a team's secrets to more builds.",
	},
	'variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a variable from a group; builds that import the group stop getting it.',
	},
	'variables.get': {
		riskLevel: 'read',
		description:
			'Returns one variable of a group. Secure variables come back with value null; the others with their value.',
	},
	'variables.import': {
		riskLevel: 'destructive',
		description:
			'Adds variables to a group in bulk (name, value, secure). Builds that import the group get them as environment variables; secure values are never shown again.',
	},
	'variables.list': {
		riskLevel: 'read',
		description:
			'Lists the variables of a group, filtered by search. Secure variables come back with value null; the others with their value; pages with page and page_size (up to 100).',
	},
	'variables.update': {
		riskLevel: 'destructive',
		description:
			"Changes a variable's name, value or secure flag. Builds that import the group get the new value.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof codemagicEndpointsNested
>;
