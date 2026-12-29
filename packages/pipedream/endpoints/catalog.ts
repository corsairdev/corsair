// Generated with endpoints/operation-types.ts from Pipedream's OpenAPI spec:
// one entry per operation in pipedream-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pipedreamSchemaEntry } from './openapi-schema';
import { createPipedreamOperation as op } from './operations';

export const pipedreamEndpointsNested = {
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		deleteByApp: op('accounts.deleteByApp'),
		list: op('accounts.list'),
		listByExternalUser: op('accounts.listByExternalUser'),
		retrieve: op('accounts.retrieve'),
	},
	actions: {
		configureProp: op('actions.configureProp'),
		list: op('actions.list'),
		reloadProps: op('actions.reloadProps'),
		retrieve: op('actions.retrieve'),
		run: op('actions.run'),
	},
	appCategories: {
		list: op('appCategories.list'),
		retrieve: op('appCategories.retrieve'),
	},
	appOverrides: {
		create: op('appOverrides.create'),
		delete: op('appOverrides.delete'),
		list: op('appOverrides.list'),
		retrieve: op('appOverrides.retrieve'),
		update: op('appOverrides.update'),
	},
	apps: {
		facets: op('apps.facets'),
		list: op('apps.list'),
		retrieve: op('apps.retrieve'),
	},
	components: {
		configureProp: op('components.configureProp'),
		list: op('components.list'),
		reloadProps: op('components.reloadProps'),
		retrieve: op('components.retrieve'),
	},
	deployedTriggers: {
		delete: op('deployedTriggers.delete'),
		list: op('deployedTriggers.list'),
		listEvents: op('deployedTriggers.listEvents'),
		listWebhooks: op('deployedTriggers.listWebhooks'),
		listWorkflows: op('deployedTriggers.listWorkflows'),
		regenerateWebhookSigningKey: op(
			'deployedTriggers.regenerateWebhookSigningKey',
		),
		resetWebhookDeliveryState: op('deployedTriggers.resetWebhookDeliveryState'),
		retrieve: op('deployedTriggers.retrieve'),
		retrieveWebhook: op('deployedTriggers.retrieveWebhook'),
		update: op('deployedTriggers.update'),
		updateWebhooks: op('deployedTriggers.updateWebhooks'),
		updateWorkflows: op('deployedTriggers.updateWorkflows'),
	},
	fileStash: {
		downloadFile: op('fileStash.downloadFile'),
	},
	oauthApps: {
		create: op('oauthApps.create'),
		delete: op('oauthApps.delete'),
		list: op('oauthApps.list'),
		retrieve: op('oauthApps.retrieve'),
		update: op('oauthApps.update'),
	},
	projectEnvironment: {
		deleteWebhook: op('projectEnvironment.deleteWebhook'),
		regenerateWebhookSigningKey: op(
			'projectEnvironment.regenerateWebhookSigningKey',
		),
		retrieveWebhook: op('projectEnvironment.retrieveWebhook'),
		updateWebhook: op('projectEnvironment.updateWebhook'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		list: op('projects.list'),
		retrieve: op('projects.retrieve'),
		retrieveInfo: op('projects.retrieveInfo'),
		update: op('projects.update'),
		updateLogo: op('projects.updateLogo'),
	},
	proxy: {
		delete: op('proxy.delete'),
		get: op('proxy.get'),
		patch: op('proxy.patch'),
		post: op('proxy.post'),
		put: op('proxy.put'),
	},
	tokens: {
		create: op('tokens.create'),
		validate: op('tokens.validate'),
	},
	triggers: {
		configureProp: op('triggers.configureProp'),
		deploy: op('triggers.deploy'),
		list: op('triggers.list'),
		reloadProps: op('triggers.reloadProps'),
		retrieve: op('triggers.retrieve'),
	},
	usage: {
		list: op('usage.list'),
	},
	users: {
		deleteExternalUser: op('users.deleteExternalUser'),
		list: op('users.list'),
	},
} as const;

export const pipedreamEndpointSchemas = {
	'accounts.create': pipedreamSchemaEntry('accounts.create'),
	'accounts.delete': pipedreamSchemaEntry('accounts.delete'),
	'accounts.deleteByApp': pipedreamSchemaEntry('accounts.deleteByApp'),
	'accounts.list': pipedreamSchemaEntry('accounts.list'),
	'accounts.listByExternalUser': pipedreamSchemaEntry(
		'accounts.listByExternalUser',
	),
	'accounts.retrieve': pipedreamSchemaEntry('accounts.retrieve'),
	'actions.configureProp': pipedreamSchemaEntry('actions.configureProp'),
	'actions.list': pipedreamSchemaEntry('actions.list'),
	'actions.reloadProps': pipedreamSchemaEntry('actions.reloadProps'),
	'actions.retrieve': pipedreamSchemaEntry('actions.retrieve'),
	'actions.run': pipedreamSchemaEntry('actions.run'),
	'appCategories.list': pipedreamSchemaEntry('appCategories.list'),
	'appCategories.retrieve': pipedreamSchemaEntry('appCategories.retrieve'),
	'appOverrides.create': pipedreamSchemaEntry('appOverrides.create'),
	'appOverrides.delete': pipedreamSchemaEntry('appOverrides.delete'),
	'appOverrides.list': pipedreamSchemaEntry('appOverrides.list'),
	'appOverrides.retrieve': pipedreamSchemaEntry('appOverrides.retrieve'),
	'appOverrides.update': pipedreamSchemaEntry('appOverrides.update'),
	'apps.facets': pipedreamSchemaEntry('apps.facets'),
	'apps.list': pipedreamSchemaEntry('apps.list'),
	'apps.retrieve': pipedreamSchemaEntry('apps.retrieve'),
	'components.configureProp': pipedreamSchemaEntry('components.configureProp'),
	'components.list': pipedreamSchemaEntry('components.list'),
	'components.reloadProps': pipedreamSchemaEntry('components.reloadProps'),
	'components.retrieve': pipedreamSchemaEntry('components.retrieve'),
	'deployedTriggers.delete': pipedreamSchemaEntry('deployedTriggers.delete'),
	'deployedTriggers.list': pipedreamSchemaEntry('deployedTriggers.list'),
	'deployedTriggers.listEvents': pipedreamSchemaEntry(
		'deployedTriggers.listEvents',
	),
	'deployedTriggers.listWebhooks': pipedreamSchemaEntry(
		'deployedTriggers.listWebhooks',
	),
	'deployedTriggers.listWorkflows': pipedreamSchemaEntry(
		'deployedTriggers.listWorkflows',
	),
	'deployedTriggers.regenerateWebhookSigningKey': pipedreamSchemaEntry(
		'deployedTriggers.regenerateWebhookSigningKey',
	),
	'deployedTriggers.resetWebhookDeliveryState': pipedreamSchemaEntry(
		'deployedTriggers.resetWebhookDeliveryState',
	),
	'deployedTriggers.retrieve': pipedreamSchemaEntry(
		'deployedTriggers.retrieve',
	),
	'deployedTriggers.retrieveWebhook': pipedreamSchemaEntry(
		'deployedTriggers.retrieveWebhook',
	),
	'deployedTriggers.update': pipedreamSchemaEntry('deployedTriggers.update'),
	'deployedTriggers.updateWebhooks': pipedreamSchemaEntry(
		'deployedTriggers.updateWebhooks',
	),
	'deployedTriggers.updateWorkflows': pipedreamSchemaEntry(
		'deployedTriggers.updateWorkflows',
	),
	'fileStash.downloadFile': pipedreamSchemaEntry('fileStash.downloadFile'),
	'oauthApps.create': pipedreamSchemaEntry('oauthApps.create'),
	'oauthApps.delete': pipedreamSchemaEntry('oauthApps.delete'),
	'oauthApps.list': pipedreamSchemaEntry('oauthApps.list'),
	'oauthApps.retrieve': pipedreamSchemaEntry('oauthApps.retrieve'),
	'oauthApps.update': pipedreamSchemaEntry('oauthApps.update'),
	'projectEnvironment.deleteWebhook': pipedreamSchemaEntry(
		'projectEnvironment.deleteWebhook',
	),
	'projectEnvironment.regenerateWebhookSigningKey': pipedreamSchemaEntry(
		'projectEnvironment.regenerateWebhookSigningKey',
	),
	'projectEnvironment.retrieveWebhook': pipedreamSchemaEntry(
		'projectEnvironment.retrieveWebhook',
	),
	'projectEnvironment.updateWebhook': pipedreamSchemaEntry(
		'projectEnvironment.updateWebhook',
	),
	'projects.create': pipedreamSchemaEntry('projects.create'),
	'projects.delete': pipedreamSchemaEntry('projects.delete'),
	'projects.list': pipedreamSchemaEntry('projects.list'),
	'projects.retrieve': pipedreamSchemaEntry('projects.retrieve'),
	'projects.retrieveInfo': pipedreamSchemaEntry('projects.retrieveInfo'),
	'projects.update': pipedreamSchemaEntry('projects.update'),
	'projects.updateLogo': pipedreamSchemaEntry('projects.updateLogo'),
	'proxy.delete': pipedreamSchemaEntry('proxy.delete'),
	'proxy.get': pipedreamSchemaEntry('proxy.get'),
	'proxy.patch': pipedreamSchemaEntry('proxy.patch'),
	'proxy.post': pipedreamSchemaEntry('proxy.post'),
	'proxy.put': pipedreamSchemaEntry('proxy.put'),
	'tokens.create': pipedreamSchemaEntry('tokens.create'),
	'tokens.validate': pipedreamSchemaEntry('tokens.validate'),
	'triggers.configureProp': pipedreamSchemaEntry('triggers.configureProp'),
	'triggers.deploy': pipedreamSchemaEntry('triggers.deploy'),
	'triggers.list': pipedreamSchemaEntry('triggers.list'),
	'triggers.reloadProps': pipedreamSchemaEntry('triggers.reloadProps'),
	'triggers.retrieve': pipedreamSchemaEntry('triggers.retrieve'),
	'usage.list': pipedreamSchemaEntry('usage.list'),
	'users.deleteExternalUser': pipedreamSchemaEntry('users.deleteExternalUser'),
	'users.list': pipedreamSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof pipedreamEndpointsNested>;

export const pipedreamEndpointMeta = {
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			"Connect a new account for an external user in the project. Needs approval: Stores an app account's credentials (cfmap_json) for the external user, so the project can act on that account.",
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a connected account and its associated credentials. Needs approval: Deletes the connected account and its stored credentials; the user must connect it again.',
	},
	'accounts.deleteByApp': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove all connected accounts for a specific app. Needs approval: Deletes every connected account for the app in the project; each user must connect again.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Retrieve all connected accounts for the project with optional filtering.',
	},
	'accounts.listByExternalUser': {
		riskLevel: 'read',
		description:
			'List all connected accounts for a specific external user, unpaginated and newest first.',
	},
	'accounts.retrieve': {
		riskLevel: 'read',
		description: 'Get the details for a specific connected account.',
	},
	'actions.configureProp': {
		riskLevel: 'read',
		description:
			'Configure a prop of an action to retrieve its options or validate its configuration.',
	},
	'actions.list': {
		riskLevel: 'read',
		description:
			'Retrieve available actions with optional search and app filtering.',
	},
	'actions.reloadProps': {
		riskLevel: 'read',
		description:
			'Reload the prop definition based on the currently configured props.',
	},
	'actions.retrieve': {
		riskLevel: 'read',
		description: 'Get detailed configuration for a specific action by its key.',
	},
	'actions.run': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Execute an action with the provided configuration and return results. Needs approval: Runs a prebuilt action in another app with the external user's connected account; actions can send messages and create, change or delete records there.",
	},
	'appCategories.list': {
		riskLevel: 'read',
		description: 'Retrieve all available categories for integrated apps.',
	},
	'appCategories.retrieve': {
		riskLevel: 'read',
		description: 'Get details of a specific app category by its ID.',
	},
	'appOverrides.create': {
		riskLevel: 'write',
		description: 'Create an app override with pre-defined custom field values.',
	},
	'appOverrides.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an app override without affecting accounts already connected with it. Needs approval: Deletes the app override; accounts already connected with it keep working.',
	},
	'appOverrides.list': {
		riskLevel: 'read',
		description:
			"List the app overrides available to the project, including the parent workspace's.",
	},
	'appOverrides.retrieve': {
		riskLevel: 'read',
		description: 'Get the configuration of a specific app override.',
	},
	'appOverrides.update': {
		riskLevel: 'destructive',
		description:
			"Update an app override's name, custom field values, or OAuth client selection. Needs approval: Can switch the custom OAuth client (oauth_app_id) that users connect accounts through with this override, and change its pre-defined field values.",
	},
	'apps.facets': {
		riskLevel: 'read',
		description:
			'Retrieve the available filter values for apps, and how many apps carry each one.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'Retrieve all available apps with optional filtering and sorting.',
	},
	'apps.retrieve': {
		riskLevel: 'read',
		description:
			'Get detailed information about a specific app by ID or name slug.',
	},
	'components.configureProp': {
		riskLevel: 'read',
		description:
			'Configure a prop of a component to retrieve its options or validate its configuration.',
	},
	'components.list': {
		riskLevel: 'read',
		description:
			'Retrieve available components with optional search and app filtering.',
	},
	'components.reloadProps': {
		riskLevel: 'read',
		description:
			'Reload the prop definition based on the currently configured props.',
	},
	'components.retrieve': {
		riskLevel: 'read',
		description:
			'Get detailed configuration for a specific component by its key.',
	},
	'deployedTriggers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a deployed trigger and stop receiving events. Needs approval: Deletes the deployed trigger; its events stop, and deploying it again makes a new trigger.',
	},
	'deployedTriggers.list': {
		riskLevel: 'read',
		description: 'Retrieve all deployed triggers for a specific external user.',
	},
	'deployedTriggers.listEvents': {
		riskLevel: 'read',
		description: 'Retrieve recent events emitted by a deployed trigger.',
	},
	'deployedTriggers.listWebhooks': {
		riskLevel: 'read',
		description: 'Get webhook URLs configured to receive trigger events.',
	},
	'deployedTriggers.listWorkflows': {
		riskLevel: 'read',
		description: 'Get workflows connected to receive events from this trigger.',
	},
	'deployedTriggers.regenerateWebhookSigningKey': {
		riskLevel: 'destructive',
		description:
			'Regenerate the signing key for a specific webhook on a deployed trigger. Needs approval: Replaces the webhook signing key and returns the new one; deliveries stop verifying with the old one.',
	},
	'deployedTriggers.resetWebhookDeliveryState': {
		riskLevel: 'write',
		description:
			'Reactivate a disabled webhook and clear its delivery failure evidence.',
	},
	'deployedTriggers.retrieve': {
		riskLevel: 'read',
		description: 'Get details of a specific deployed trigger by its ID.',
	},
	'deployedTriggers.retrieveWebhook': {
		riskLevel: 'read',
		description:
			'Retrieve a specific webhook for a deployed trigger, including its signing key.',
	},
	'deployedTriggers.update': {
		riskLevel: 'write',
		description:
			'Modify the configuration of a deployed trigger, including active status.',
	},
	'deployedTriggers.updateWebhooks': {
		riskLevel: 'destructive',
		description:
			"Configure webhook URLs to receive trigger events. `signing_key` is only returned for OAuth-authenticated requests. Needs approval: Changes the URLs that receive the trigger's events (with the app data in them) and returns their signing keys.",
	},
	'deployedTriggers.updateWorkflows': {
		riskLevel: 'destructive',
		description:
			"Connect or disconnect workflows to receive trigger events. Needs approval: Changes which workflows receive the trigger's events.",
	},
	'fileStash.downloadFile': {
		riskLevel: 'read',
		description: 'Download a file from File Stash.',
	},
	'oauthApps.create': {
		riskLevel: 'write',
		description: 'Register a custom OAuth client for an app.',
	},
	'oauthApps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a custom OAuth client that is no longer in use. Needs approval: Deletes the custom OAuth client and its stored secret.',
	},
	'oauthApps.list': {
		riskLevel: 'read',
		description:
			"List the custom OAuth clients available to the project, including the parent workspace's.",
	},
	'oauthApps.retrieve': {
		riskLevel: 'read',
		description:
			"Get the configuration of a specific OAuth client: one of your custom clients, or a Pipedream official client (see an app's `oauth_app_id`)",
	},
	'oauthApps.update': {
		riskLevel: 'destructive',
		description:
			"Update a custom OAuth client's credentials or configuration. Needs approval: Can replace the OAuth client ID, secret or scopes that users connect accounts through.",
	},
	'projectEnvironment.deleteWebhook': {
		riskLevel: 'destructive',
		description:
			"Remove the webhook configured for a project environment. Needs approval: Removes the project's default webhook URL: triggers without their own URL stop delivering events.",
	},
	'projectEnvironment.regenerateWebhookSigningKey': {
		riskLevel: 'destructive',
		description:
			"Regenerate the signing key for the project environment webhook. Needs approval: Replaces the project webhook's signing key and returns the new one; deliveries stop verifying with the old one.",
	},
	'projectEnvironment.retrieveWebhook': {
		riskLevel: 'read',
		description: 'Retrieve the webhook configured for a project environment.',
	},
	'projectEnvironment.updateWebhook': {
		riskLevel: 'destructive',
		description:
			"Create or update the webhook URL for a project environment. Creating a webhook returns `signing_key`; updating an existing webhook does not. Needs approval: Changes where the project's trigger events go (for every trigger without its own URL), and returns the signing key when it creates the webhook.",
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new project for the authenticated workspace.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project owned by the authenticated workspace. Needs approval: Deletes the project with its connected accounts, users and deployed triggers.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List the projects that are available to the authenticated Connect client.',
	},
	'projects.retrieve': {
		riskLevel: 'read',
		description: 'Get the project details for a specific project.',
	},
	'projects.retrieveInfo': {
		riskLevel: 'read',
		description: 'projects.retrieveInfo.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Update project details or application information. Needs approval: Can change which email domains may connect accounts (allowed_email_domains) and the test request for key-based apps.',
	},
	'projects.updateLogo': {
		riskLevel: 'write',
		description: 'Upload or replace the project logo.',
	},
	'proxy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send a DELETE request to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a DELETE request to the app's API with the external user's credentials; it can delete data there.",
	},
	'proxy.get': {
		riskLevel: 'read',
		description:
			"Send a GET request to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. `url` is the full URL (its host must be one the app allows); `params` and `headers` go with it. The answer is the API's own.",
	},
	'proxy.patch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send a PATCH request with a JSON `body` to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a PATCH request to the app's API with the external user's credentials; it can change data there.",
	},
	'proxy.post': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send a POST request with a JSON `body` to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a POST request to the app's API with the external user's credentials; it can create or change data there.",
	},
	'proxy.put': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send a PUT request with a JSON `body` to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a PUT request to the app's API with the external user's credentials; it can replace data there.",
	},
	'tokens.create': {
		riskLevel: 'destructive',
		description:
			'Generate a Connect token to use for client-side authentication. Needs approval: Returns a Connect token and Connect Link URL that let whoever holds them connect an account to the external user until the token expires (up to 4 hours).',
	},
	'tokens.validate': {
		riskLevel: 'read',
		description: 'Confirm the validity of a Connect token.',
	},
	'triggers.configureProp': {
		riskLevel: 'read',
		description:
			'Configure a prop of a trigger to retrieve its options or validate its configuration.',
	},
	'triggers.deploy': {
		riskLevel: 'destructive',
		description:
			"Deploy a trigger to listen for and emit events. Needs approval: Deploys a trigger that sends events from the external user's app account to the given webhook URL or workflow, and returns the webhook signing key.",
	},
	'triggers.list': {
		riskLevel: 'read',
		description:
			'Retrieve available triggers with optional search and app filtering.',
	},
	'triggers.reloadProps': {
		riskLevel: 'read',
		description:
			'Reload the prop definition based on the currently configured props.',
	},
	'triggers.retrieve': {
		riskLevel: 'read',
		description:
			'Get detailed configuration for a specific trigger by its key.',
	},
	'usage.list': {
		riskLevel: 'read',
		description: 'Retrieve Connect usage records for a time window.',
	},
	'users.deleteExternalUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an external user and all their associated accounts and resources. Needs approval: Deletes the external user with all their connected accounts and deployed triggers.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Retrieve all external users for the project.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof pipedreamEndpointsNested
>;
