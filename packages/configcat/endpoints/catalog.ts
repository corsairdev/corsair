// Generated with endpoints/operation-types.ts from ConfigCat's OpenAPI spec:
// one entry per operation in configcat-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { configcatSchemaEntry } from './openapi-schema';
import { createConfigCatOperation as op } from './operations';

export const configcatEndpointsNested = {
	auditLogs: {
		list: op('auditLogs.list'),
	},
	changeRequests: {
		apply: op('changeRequests.apply'),
		approve: op('changeRequests.approve'),
		claimOwnership: op('changeRequests.claimOwnership'),
		close: op('changeRequests.close'),
		comments: {
			create: op('changeRequests.comments.create'),
			delete: op('changeRequests.comments.delete'),
			update: op('changeRequests.comments.update'),
		},
		create: op('changeRequests.create'),
		get: op('changeRequests.get'),
		list: op('changeRequests.list'),
		proposedChanges: {
			delete: op('changeRequests.proposedChanges.delete'),
			list: op('changeRequests.proposedChanges.list'),
			replace: op('changeRequests.proposedChanges.replace'),
			resolveConflicts: op('changeRequests.proposedChanges.resolveConflicts'),
		},
		removeApproval: op('changeRequests.removeApproval'),
		update: op('changeRequests.update'),
	},
	codeReferences: {
		deleteReports: op('codeReferences.deleteReports'),
		upload: op('codeReferences.upload'),
	},
	configs: {
		create: op('configs.create'),
		delete: op('configs.delete'),
		deletedSettings: {
			list: op('configs.deletedSettings.list'),
		},
		get: op('configs.get'),
		list: op('configs.list'),
		update: op('configs.update'),
	},
	environments: {
		create: op('environments.create'),
		delete: op('environments.delete'),
		get: op('environments.get'),
		list: op('environments.list'),
		update: op('environments.update'),
	},
	integrationLinks: {
		delete: op('integrationLinks.delete'),
		getDetails: op('integrationLinks.getDetails'),
		upsert: op('integrationLinks.upsert'),
	},
	integrations: {
		create: op('integrations.create'),
		delete: op('integrations.delete'),
		get: op('integrations.get'),
		list: op('integrations.list'),
		update: op('integrations.update'),
	},
	invitations: {
		delete: op('invitations.delete'),
	},
	me: {
		get: op('me.get'),
	},
	organizations: {
		auditLogs: {
			list: op('organizations.auditLogs.list'),
		},
		getLimitations: op('organizations.getLimitations'),
		getUsage: op('organizations.getUsage'),
		invitations: {
			list: op('organizations.invitations.list'),
		},
		list: op('organizations.list'),
		members: {
			delete: op('organizations.members.delete'),
			list: op('organizations.members.list'),
			updatePermissions: op('organizations.members.updatePermissions'),
		},
	},
	permissionGroups: {
		create: op('permissionGroups.create'),
		delete: op('permissionGroups.delete'),
		get: op('permissionGroups.get'),
		list: op('permissionGroups.list'),
		update: op('permissionGroups.update'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		invitations: {
			list: op('products.invitations.list'),
		},
		list: op('products.list'),
		members: {
			delete: op('products.members.delete'),
			invite: op('products.members.invite'),
			list: op('products.members.list'),
		},
		preferences: {
			get: op('products.preferences.get'),
			update: op('products.preferences.update'),
		},
		update: op('products.update'),
	},
	proxyProfiles: {
		create: op('proxyProfiles.create'),
		delete: op('proxyProfiles.delete'),
		generateSecret: op('proxyProfiles.generateSecret'),
		get: op('proxyProfiles.get'),
		list: op('proxyProfiles.list'),
		replace: op('proxyProfiles.replace'),
		sdkKeys: {
			deselect: op('proxyProfiles.sdkKeys.deselect'),
			list: op('proxyProfiles.sdkKeys.list'),
			select: op('proxyProfiles.sdkKeys.select'),
		},
		update: op('proxyProfiles.update'),
	},
	sdkKeys: {
		get: op('sdkKeys.get'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		list: op('segments.list'),
		update: op('segments.update'),
	},
	settingFormulas: {
		get: op('settingFormulas.get'),
		list: op('settingFormulas.list'),
		replace: op('settingFormulas.replace'),
		update: op('settingFormulas.update'),
		updateMany: op('settingFormulas.updateMany'),
	},
	settingValues: {
		get: op('settingValues.get'),
		list: op('settingValues.list'),
		replace: op('settingValues.replace'),
		replaceMany: op('settingValues.replaceMany'),
		update: op('settingValues.update'),
	},
	settings: {
		codeReferences: {
			list: op('settings.codeReferences.list'),
		},
		create: op('settings.create'),
		delete: op('settings.delete'),
		get: op('settings.get'),
		list: op('settings.list'),
		predefinedVariations: {
			get: op('settings.predefinedVariations.get'),
			replace: op('settings.predefinedVariations.replace'),
		},
		replace: op('settings.replace'),
		update: op('settings.update'),
	},
	staleFlags: {
		list: op('staleFlags.list'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		settings: {
			list: op('tags.settings.list'),
		},
		update: op('tags.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getSigningKeys: op('webhooks.getSigningKeys'),
		list: op('webhooks.list'),
		replace: op('webhooks.replace'),
		update: op('webhooks.update'),
	},
} as const;

export const configcatEndpointSchemas = {
	'auditLogs.list': configcatSchemaEntry('auditLogs.list'),
	'changeRequests.apply': configcatSchemaEntry('changeRequests.apply'),
	'changeRequests.approve': configcatSchemaEntry('changeRequests.approve'),
	'changeRequests.claimOwnership': configcatSchemaEntry(
		'changeRequests.claimOwnership',
	),
	'changeRequests.close': configcatSchemaEntry('changeRequests.close'),
	'changeRequests.comments.create': configcatSchemaEntry(
		'changeRequests.comments.create',
	),
	'changeRequests.comments.delete': configcatSchemaEntry(
		'changeRequests.comments.delete',
	),
	'changeRequests.comments.update': configcatSchemaEntry(
		'changeRequests.comments.update',
	),
	'changeRequests.create': configcatSchemaEntry('changeRequests.create'),
	'changeRequests.get': configcatSchemaEntry('changeRequests.get'),
	'changeRequests.list': configcatSchemaEntry('changeRequests.list'),
	'changeRequests.proposedChanges.delete': configcatSchemaEntry(
		'changeRequests.proposedChanges.delete',
	),
	'changeRequests.proposedChanges.list': configcatSchemaEntry(
		'changeRequests.proposedChanges.list',
	),
	'changeRequests.proposedChanges.replace': configcatSchemaEntry(
		'changeRequests.proposedChanges.replace',
	),
	'changeRequests.proposedChanges.resolveConflicts': configcatSchemaEntry(
		'changeRequests.proposedChanges.resolveConflicts',
	),
	'changeRequests.removeApproval': configcatSchemaEntry(
		'changeRequests.removeApproval',
	),
	'changeRequests.update': configcatSchemaEntry('changeRequests.update'),
	'codeReferences.deleteReports': configcatSchemaEntry(
		'codeReferences.deleteReports',
	),
	'codeReferences.upload': configcatSchemaEntry('codeReferences.upload'),
	'configs.create': configcatSchemaEntry('configs.create'),
	'configs.delete': configcatSchemaEntry('configs.delete'),
	'configs.deletedSettings.list': configcatSchemaEntry(
		'configs.deletedSettings.list',
	),
	'configs.get': configcatSchemaEntry('configs.get'),
	'configs.list': configcatSchemaEntry('configs.list'),
	'configs.update': configcatSchemaEntry('configs.update'),
	'environments.create': configcatSchemaEntry('environments.create'),
	'environments.delete': configcatSchemaEntry('environments.delete'),
	'environments.get': configcatSchemaEntry('environments.get'),
	'environments.list': configcatSchemaEntry('environments.list'),
	'environments.update': configcatSchemaEntry('environments.update'),
	'integrationLinks.delete': configcatSchemaEntry('integrationLinks.delete'),
	'integrationLinks.getDetails': configcatSchemaEntry(
		'integrationLinks.getDetails',
	),
	'integrationLinks.upsert': configcatSchemaEntry('integrationLinks.upsert'),
	'integrations.create': configcatSchemaEntry('integrations.create'),
	'integrations.delete': configcatSchemaEntry('integrations.delete'),
	'integrations.get': configcatSchemaEntry('integrations.get'),
	'integrations.list': configcatSchemaEntry('integrations.list'),
	'integrations.update': configcatSchemaEntry('integrations.update'),
	'invitations.delete': configcatSchemaEntry('invitations.delete'),
	'me.get': configcatSchemaEntry('me.get'),
	'organizations.auditLogs.list': configcatSchemaEntry(
		'organizations.auditLogs.list',
	),
	'organizations.getLimitations': configcatSchemaEntry(
		'organizations.getLimitations',
	),
	'organizations.getUsage': configcatSchemaEntry('organizations.getUsage'),
	'organizations.invitations.list': configcatSchemaEntry(
		'organizations.invitations.list',
	),
	'organizations.list': configcatSchemaEntry('organizations.list'),
	'organizations.members.delete': configcatSchemaEntry(
		'organizations.members.delete',
	),
	'organizations.members.list': configcatSchemaEntry(
		'organizations.members.list',
	),
	'organizations.members.updatePermissions': configcatSchemaEntry(
		'organizations.members.updatePermissions',
	),
	'permissionGroups.create': configcatSchemaEntry('permissionGroups.create'),
	'permissionGroups.delete': configcatSchemaEntry('permissionGroups.delete'),
	'permissionGroups.get': configcatSchemaEntry('permissionGroups.get'),
	'permissionGroups.list': configcatSchemaEntry('permissionGroups.list'),
	'permissionGroups.update': configcatSchemaEntry('permissionGroups.update'),
	'products.create': configcatSchemaEntry('products.create'),
	'products.delete': configcatSchemaEntry('products.delete'),
	'products.get': configcatSchemaEntry('products.get'),
	'products.invitations.list': configcatSchemaEntry(
		'products.invitations.list',
	),
	'products.list': configcatSchemaEntry('products.list'),
	'products.members.delete': configcatSchemaEntry('products.members.delete'),
	'products.members.invite': configcatSchemaEntry('products.members.invite'),
	'products.members.list': configcatSchemaEntry('products.members.list'),
	'products.preferences.get': configcatSchemaEntry('products.preferences.get'),
	'products.preferences.update': configcatSchemaEntry(
		'products.preferences.update',
	),
	'products.update': configcatSchemaEntry('products.update'),
	'proxyProfiles.create': configcatSchemaEntry('proxyProfiles.create'),
	'proxyProfiles.delete': configcatSchemaEntry('proxyProfiles.delete'),
	'proxyProfiles.generateSecret': configcatSchemaEntry(
		'proxyProfiles.generateSecret',
	),
	'proxyProfiles.get': configcatSchemaEntry('proxyProfiles.get'),
	'proxyProfiles.list': configcatSchemaEntry('proxyProfiles.list'),
	'proxyProfiles.replace': configcatSchemaEntry('proxyProfiles.replace'),
	'proxyProfiles.sdkKeys.deselect': configcatSchemaEntry(
		'proxyProfiles.sdkKeys.deselect',
	),
	'proxyProfiles.sdkKeys.list': configcatSchemaEntry(
		'proxyProfiles.sdkKeys.list',
	),
	'proxyProfiles.sdkKeys.select': configcatSchemaEntry(
		'proxyProfiles.sdkKeys.select',
	),
	'proxyProfiles.update': configcatSchemaEntry('proxyProfiles.update'),
	'sdkKeys.get': configcatSchemaEntry('sdkKeys.get'),
	'segments.create': configcatSchemaEntry('segments.create'),
	'segments.delete': configcatSchemaEntry('segments.delete'),
	'segments.get': configcatSchemaEntry('segments.get'),
	'segments.list': configcatSchemaEntry('segments.list'),
	'segments.update': configcatSchemaEntry('segments.update'),
	'settingFormulas.get': configcatSchemaEntry('settingFormulas.get'),
	'settingFormulas.list': configcatSchemaEntry('settingFormulas.list'),
	'settingFormulas.replace': configcatSchemaEntry('settingFormulas.replace'),
	'settingFormulas.update': configcatSchemaEntry('settingFormulas.update'),
	'settingFormulas.updateMany': configcatSchemaEntry(
		'settingFormulas.updateMany',
	),
	'settingValues.get': configcatSchemaEntry('settingValues.get'),
	'settingValues.list': configcatSchemaEntry('settingValues.list'),
	'settingValues.replace': configcatSchemaEntry('settingValues.replace'),
	'settingValues.replaceMany': configcatSchemaEntry(
		'settingValues.replaceMany',
	),
	'settingValues.update': configcatSchemaEntry('settingValues.update'),
	'settings.codeReferences.list': configcatSchemaEntry(
		'settings.codeReferences.list',
	),
	'settings.create': configcatSchemaEntry('settings.create'),
	'settings.delete': configcatSchemaEntry('settings.delete'),
	'settings.get': configcatSchemaEntry('settings.get'),
	'settings.list': configcatSchemaEntry('settings.list'),
	'settings.predefinedVariations.get': configcatSchemaEntry(
		'settings.predefinedVariations.get',
	),
	'settings.predefinedVariations.replace': configcatSchemaEntry(
		'settings.predefinedVariations.replace',
	),
	'settings.replace': configcatSchemaEntry('settings.replace'),
	'settings.update': configcatSchemaEntry('settings.update'),
	'staleFlags.list': configcatSchemaEntry('staleFlags.list'),
	'tags.create': configcatSchemaEntry('tags.create'),
	'tags.delete': configcatSchemaEntry('tags.delete'),
	'tags.get': configcatSchemaEntry('tags.get'),
	'tags.list': configcatSchemaEntry('tags.list'),
	'tags.settings.list': configcatSchemaEntry('tags.settings.list'),
	'tags.update': configcatSchemaEntry('tags.update'),
	'webhooks.create': configcatSchemaEntry('webhooks.create'),
	'webhooks.delete': configcatSchemaEntry('webhooks.delete'),
	'webhooks.get': configcatSchemaEntry('webhooks.get'),
	'webhooks.getSigningKeys': configcatSchemaEntry('webhooks.getSigningKeys'),
	'webhooks.list': configcatSchemaEntry('webhooks.list'),
	'webhooks.replace': configcatSchemaEntry('webhooks.replace'),
	'webhooks.update': configcatSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof configcatEndpointsNested>;

export const configcatEndpointMeta = {
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'Returns the list of Audit log items for a given Product and the result can be optionally filtered by Config and/or Environment.',
	},
	'changeRequests.apply': {
		riskLevel: 'destructive',
		description:
			'Applies a change request: its proposed flag changes go live in the environment. On a product without required approvals an unapproved request applied at once (live check 2026-12-08).',
	},
	'changeRequests.approve': {
		riskLevel: 'write',
		description:
			'Adds your approval to the Change Request. The creator cannot approve their own: ConfigCat answers 400 "You cannot approve your own change request." (live check 2026-12-08).',
	},
	'changeRequests.claimOwnership': {
		riskLevel: 'write',
		description: 'Claims ownership of the Change Request.',
	},
	'changeRequests.close': {
		riskLevel: 'write',
		description: 'Closes the Change Request without applying it.',
	},
	'changeRequests.comments.create': {
		riskLevel: 'write',
		description: 'Adds a new comment to the Change Request.',
	},
	'changeRequests.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Change Request comment.',
	},
	'changeRequests.comments.update': {
		riskLevel: 'write',
		description: 'Updates an existing Change Request comment.',
	},
	'changeRequests.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Change Request for the specified Config and Environment.',
	},
	'changeRequests.get': {
		riskLevel: 'read',
		description: 'Returns the details of a specific Change Request.',
	},
	'changeRequests.list': {
		riskLevel: 'read',
		description:
			'Returns Change Requests of a Product with optional filtering and pagination.',
	},
	'changeRequests.proposedChanges.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a setting from a Change Request.',
	},
	'changeRequests.proposedChanges.list': {
		riskLevel: 'read',
		description:
			'Returns the proposed changes to the Settings included in a Change Request.',
	},
	'changeRequests.proposedChanges.replace': {
		riskLevel: 'write',
		description:
			'Updates the proposed changes to the Settings included in a Change Request.',
	},
	'changeRequests.proposedChanges.resolveConflicts': {
		riskLevel: 'write',
		description:
			'Updates the proposed changes to a Setting included in the Change Request to resolve conflicts caused by concurrently published changes.',
	},
	'changeRequests.removeApproval': {
		riskLevel: 'write',
		description:
			'Removes your existing approval from the Change Request. Without an approval of yours on it, ConfigCat answers 404 (live check 2026-12-08).',
	},
	'changeRequests.update': {
		riskLevel: 'write',
		description:
			'Updates the metadata of a Change Request, such as title, note, schedule, etc.',
	},
	'codeReferences.deleteReports': {
		riskLevel: 'destructive',
		description:
			'Deletes code reference reports of a repository and branches for a config.',
	},
	'codeReferences.upload': {
		riskLevel: 'destructive',
		description:
			'Uploads a code reference scan report for a config (what the ConfigCat CLI scan sends). Earlier reports of active branches missing from activeBranches are deleted.',
	},
	'configs.create': {
		riskLevel: 'write',
		description:
			'Creates a new Config in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'configs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a Config identified by the `configId` parameter.',
	},
	'configs.deletedSettings.list': {
		riskLevel: 'read',
		description:
			'Returns the list of Feature Flags and Settings that were deleted from the given Config.',
	},
	'configs.get': {
		riskLevel: 'read',
		description:
			'Returns the metadata of a Config identified by the `configId`.',
	},
	'configs.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Configs that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'configs.update': {
		riskLevel: 'write',
		description: 'Updates a Config identified by the `configId` parameter.',
	},
	'environments.create': {
		riskLevel: 'write',
		description:
			'Creates a new Environment in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an Environment identified by the `environmentId` parameter. If the `cleanupAuditLogs` flag is set to true, it also deletes the audit log records related to the environment (except for the `Created a new environment` and `Deleted an environment` records).',
	},
	'environments.get': {
		riskLevel: 'read',
		description:
			'Returns the metadata of an Environment identified by the `environmentId`.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Environments that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'environments.update': {
		riskLevel: 'write',
		description:
			'Updates an Environment identified by the `environmentId` parameter.',
	},
	'integrationLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the link between a feature flag in one environment and a Jira, Trello or monday.com item. The answer says whether the item still has other links.',
	},
	'integrationLinks.getDetails': {
		riskLevel: 'read',
		description:
			'Returns the feature flags linked to a Jira, Trello or monday.com item (the integration link key, such as a Jira issue key), with the product, config, environment and status of each link and the total link count.',
	},
	'integrationLinks.upsert': {
		riskLevel: 'write',
		description:
			"Links a feature flag in one environment to a Jira, Trello or monday.com item (the key, such as a Jira issue key), or updates the link's description and URL. ConfigCat shows linked items next to the flag, and the ConfigCat apps for those tools show the flag on the item.",
	},
	'integrations.create': {
		riskLevel: 'destructive',
		description:
			'Creates an integration in a product, which reports the product\'s flag changes to Datadog, Slack, Amplitude, Mixpanel or Twilio Segment. Parameters per type: Datadog apikey (required) and site (Us, Eu, Us1Fed, Us3 or Us5; default Us); Slack incoming_webhook.url (required; it posts through that incoming webhook, not the ConfigCat Feature Flags Slack app) and includeSensitiveData ("true" includes hashed comparison values; masked by default); Amplitude apiKey and secretKey (both required); Mixpanel serviceAccountUserName, serviceAccountSecret and projectId (required) and server (StandardServer or EUResidencyServer); Twilio Segment writeKey (required) and server (Us or Eu). PubNub is work in progress. The answer returns the parameters as sent, including API keys and webhook URLs.',
	},
	'integrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Integration identified by the `integrationId` parameter.',
	},
	'integrations.get': {
		riskLevel: 'destructive',
		description:
			'Returns an integration with its parameters. Parameters are returned as stored, so API keys, write keys and Slack webhook URLs in them are secrets.',
	},
	'integrations.list': {
		riskLevel: 'destructive',
		description:
			'Lists the integrations of a product (Datadog, Slack, Amplitude, Mixpanel, Segment, PubNub) with their parameters. Parameters are returned as stored, so API keys, write keys and Slack webhook URLs in them are secrets.',
	},
	'integrations.update': {
		riskLevel: 'destructive',
		description:
			'Updates an integration\'s name, parameters, environments and configs. Parameters per type: Datadog apikey (required) and site (Us, Eu, Us1Fed, Us3 or Us5; default Us); Slack incoming_webhook.url (required; it posts through that incoming webhook, not the ConfigCat Feature Flags Slack app) and includeSensitiveData ("true" includes hashed comparison values; masked by default); Amplitude apiKey and secretKey (both required); Mixpanel serviceAccountUserName, serviceAccountSecret and projectId (required) and server (StandardServer or EUResidencyServer); Twilio Segment writeKey (required) and server (Us or Eu). PubNub is work in progress. The answer returns the parameters as stored, including API keys and webhook URLs.',
	},
	'invitations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an Invitation identified by the `invitationId` parameter.',
	},
	'me.get': {
		riskLevel: 'read',
		description: 'Returns the user the API credentials belong to.',
	},
	'organizations.auditLogs.list': {
		riskLevel: 'read',
		description:
			'Returns the list of Audit log items for a given Organization and the result can be optionally filtered by Product and/or Config and/or Environment.',
	},
	'organizations.getLimitations': {
		riskLevel: 'read',
		description:
			'Returns the limitations of an Organization identified by the `organizationId`.',
	},
	'organizations.getUsage': {
		riskLevel: 'destructive',
		description:
			"Returns an organization's usage and quotas: monthly totals, quota limits and over-limit flags, and detailed request statistics (filter them by product with productId). Each detailed statistic names the SDK key its requests came in with, and an SDK key is a secret: anyone holding one can read that config's flag values. The free test organization had no SDK traffic, so whether ConfigCat masks the key there was not seen live.",
	},
	'organizations.invitations.list': {
		riskLevel: 'read',
		description:
			'Returns the list of pending invitations within the given Organization identified by the `organizationId` parameter.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Organizations that belongs to the user.',
	},
	'organizations.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Member identified by the `userId` from the given Organization identified by the `organizationId` parameter.',
	},
	'organizations.members.list': {
		riskLevel: 'read',
		description:
			"Returns the list of Members that belongs to the given Organization, identified by the `organizationId` parameter. The results may vary based on the access level of the user who calls the endpoint: When it's called with Organization Admin privileges, the result will contain each member in the Organization.; When it's called without Organization Admin privileges, the result will contain each Organization Admin along with members of those products where the caller has `Team members and permission groups` (`canManageMembers`) permission.",
	},
	'organizations.members.updatePermissions': {
		riskLevel: 'destructive',
		description:
			'Updates the permissions of a Member identified by the `userId`. This endpoint can also be used to move a Member between Permission Groups within a Product. Only a single Permission Group can be set per Product.',
	},
	'permissionGroups.create': {
		riskLevel: 'write',
		description:
			'Creates a new Permission Group in a specified Product identified by the productId parameter, which can be obtained from the List Products endpoint. Plan limit: the Forever Free plan has "1 permission group with unlimited team members" and Pro has 2 (https://configcat.com/pricing/); over the limit ConfigCat answers 402 Payment Required (live check 2026-12-08 on a Forever Free organization).',
	},
	'permissionGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Permission Group identified by the `permissionGroupId` parameter.',
	},
	'permissionGroups.get': {
		riskLevel: 'read',
		description:
			'Returns the metadata of a Permission Group identified by the `permissionGroupId`.',
	},
	'permissionGroups.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Permission Groups that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'permissionGroups.update': {
		riskLevel: 'destructive',
		description:
			"Replaces a permission group's name and permissions. Every member of the group gets the new permissions at once, so this widens or narrows access for all of them.",
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Creates a new Product in a specified Organization identified by the `organizationId` parameter, which can be obtained from the List Organizations endpoint.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a Product identified by the `productId` parameter.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Returns the metadata of a Product identified by the `productId`.',
	},
	'products.invitations.list': {
		riskLevel: 'read',
		description:
			'Returns the list of pending invitations within the given Product identified by the `productId` parameter.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'Returns the list of the Products that belongs to the user.',
	},
	'products.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Member identified by the `userId` from the given Product identified by the `productId` parameter.',
	},
	'products.members.invite': {
		riskLevel: 'destructive',
		description:
			'Invites people to a product by email. ConfigCat emails each address an invitation.',
	},
	'products.members.list': {
		riskLevel: 'read',
		description:
			'Returns the list of Members that belongs to the given Product, identified by the `productId` parameter.',
	},
	'products.preferences.get': {
		riskLevel: 'read',
		description:
			'Returns the preferences of a Product identified by the `productId`.',
	},
	'products.preferences.update': {
		riskLevel: 'destructive',
		description:
			'Updates the preferences of a Product identified by the `productId` parameter.',
	},
	'products.update': {
		riskLevel: 'write',
		description: 'Updates a Product identified by the `productId` parameter.',
	},
	'proxyProfiles.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Proxy Profile in the given Organization identified by the `organizationId` parameter, which can be obtained from the List Organizations endpoint.',
	},
	'proxyProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Proxy Profile identified by the `proxyProfileId` parameter.',
	},
	'proxyProfiles.generateSecret': {
		riskLevel: 'destructive',
		description:
			'Generates a new secret token for a ConfigCat Proxy profile and returns it. The previous secret stops working.',
	},
	'proxyProfiles.get': {
		riskLevel: 'destructive',
		description:
			'Returns a ConfigCat Proxy profile, including its webhook signing keys (secrets).',
	},
	'proxyProfiles.list': {
		riskLevel: 'destructive',
		description:
			'Lists the ConfigCat Proxy profiles of an organization. Each profile includes its webhook signing keys (secrets).',
	},
	'proxyProfiles.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a Proxy Profile identified by the `proxyProfileId` parameter. Important: As this endpoint is doing a complete replace, it's important to set every other attribute that you don't want to change in its original state. Not listing one means it will reset.",
	},
	'proxyProfiles.sdkKeys.deselect': {
		riskLevel: 'destructive',
		description:
			"Removes the given list of Config / Environment pairs' SDK Keys from a Proxy Profile identified by the `proxyProfileId`.",
	},
	'proxyProfiles.sdkKeys.list': {
		riskLevel: 'destructive',
		description:
			'Lists the config/environment pairs selected for a ConfigCat Proxy profile, with their primary and secondary SDK keys (secrets).',
	},
	'proxyProfiles.sdkKeys.select': {
		riskLevel: 'destructive',
		description:
			"Adds the given list of Config / Environment pairs' SDK Keys to a Proxy Profile identified by the `proxyProfileId`.",
	},
	'proxyProfiles.update': {
		riskLevel: 'destructive',
		description:
			"Updates a Proxy Profile identified by the `proxyProfileId` parameter with a collection of JSON Patch (https://jsonpatch.com) operations. The advantage of using JSON Patch is that you can describe individual update operations on a resource without touching attributes that you don't want to change.",
	},
	'sdkKeys.get': {
		riskLevel: 'destructive',
		description:
			"Returns the primary and secondary SDK keys of a config in one environment. The keys are secrets: anyone holding one can read the config's flag values.",
	},
	'segments.create': {
		riskLevel: 'write',
		description:
			'Creates a new Segment in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a Segment identified by the `segmentId` parameter.',
	},
	'segments.get': {
		riskLevel: 'read',
		description:
			'Returns the metadata of a Segment identified by the `segmentId`.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Segments that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'segments.update': {
		riskLevel: 'write',
		description: 'Updates a Segment identified by the `segmentId` parameter.',
	},
	'settingFormulas.get': {
		riskLevel: 'read',
		description:
			"Returns a flag's value, targeting rules and percentage options in one environment (configs on evaluation version v2).",
	},
	'settingFormulas.list': {
		riskLevel: 'read',
		description:
			'Returns the evaluation formulas of every flag in a config, in one environment (configs on evaluation version v2).',
	},
	'settingFormulas.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a flag's evaluation formula (value, targeting rules, percentage options) in one environment (configs on evaluation version v2). Live SDKs serve the new value.",
	},
	'settingFormulas.update': {
		riskLevel: 'destructive',
		description:
			"Updates a flag's evaluation formula in one environment with JSON Patch operations (configs on evaluation version v2). Live SDKs serve the new value.",
	},
	'settingFormulas.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates the evaluation formulas of several flags in a config, in one environment (configs on evaluation version v2). Live SDKs serve the new values.',
	},
	'settingValues.get': {
		riskLevel: 'read',
		description:
			"Returns a flag's value and targeting rules in one environment (configs on evaluation version v1).",
	},
	'settingValues.list': {
		riskLevel: 'read',
		description:
			'Returns the values and targeting rules of every flag in a config, in one environment (configs on evaluation version v1).',
	},
	'settingValues.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a flag's value and targeting rules in one environment (configs on evaluation version v1). Live SDKs serve the new value. Optional reason is the change note.",
	},
	'settingValues.replaceMany': {
		riskLevel: 'destructive',
		description:
			'Replaces the values of several flags in a config, in one environment (configs on evaluation version v1). Live SDKs serve the new values.',
	},
	'settingValues.update': {
		riskLevel: 'destructive',
		description:
			"Updates a flag's value and targeting rules in one environment with JSON Patch operations (configs on evaluation version v1). Live SDKs serve the new value.",
	},
	'settings.codeReferences.list': {
		riskLevel: 'read',
		description:
			'Lists where a feature flag or setting is used in source code: the references found by the ConfigCat CLI code scan, per repository and branch, with the commit, file and line of each reference and who uploaded the scan.',
	},
	'settings.create': {
		riskLevel: 'write',
		description:
			'Creates a new Feature Flag or Setting in a specified Config identified by the `configId` parameter. Important: The `key` attribute must be unique within the given Config.',
	},
	'settings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a Feature Flag or Setting from a specified Config, identified by the `configId` parameter.',
	},
	'settings.get': {
		riskLevel: 'read',
		description:
			'Returns the metadata attributes of a Feature Flag or Setting identified by the `settingId` parameter.',
	},
	'settings.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Feature Flags and Settings defined in a specified Config, identified by the `configId` parameter.',
	},
	'settings.predefinedVariations.get': {
		riskLevel: 'read',
		description:
			'Returns the predefined variations along with their usages in the Environments for a Feature Flag or Setting identified by the settingId parameter. A flag created without predefined variations answers 400 "The feature flag or setting has no variations." (live check 2026-12-08).',
	},
	'settings.predefinedVariations.replace': {
		riskLevel: 'write',
		description:
			"Updates the predefined variations for a Feature Flag or Setting identified by the `settingId` parameter. Important: You can only update a predefined variation's value if it is not used anywhere in your feature flags.",
	},
	'settings.replace': {
		riskLevel: 'write',
		description:
			"Replaces the whole value of a Feature Flag or Setting identified by the `settingId` parameter. Important: As this endpoint is doing a complete replace, it's important to set every other attribute that you don't want to change in its original state. Not listing one means it will reset.",
	},
	'settings.update': {
		riskLevel: 'write',
		description:
			"Updates the metadata of a Feature Flag or Setting with a collection of JSON Patch (https://jsonpatch.com) operations in a specified Config. Only the `name`, `hint` and `tags` attributes are modifiable by this endpoint. The `tags` attribute is a simple collection of the tag IDs attached to the given setting. The advantage of using JSON Patch is that you can describe individual update operations on a resource without touching attributes that you don't want to change.",
	},
	'staleFlags.list': {
		riskLevel: 'read',
		description:
			'Returns the list of Zombie (stale) flags for a given Product and the result can be optionally filtered by various parameters.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Creates a new Tag in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Tag identified by the `tagId` parameter. To remove a Tag from a Feature Flag or Setting use the Update Flag endpoint.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Returns the metadata of a Tag identified by the `tagId`.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Tags in a specified Product, identified by the `productId` parameter.',
	},
	'tags.settings.list': {
		riskLevel: 'read',
		description:
			'Returns the list of the Settings that has the specified Tag, identified by the `tagId` parameter.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Updates a Tag identified by the `tagId` parameter.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			"Creates a webhook for a config and environment: ConfigCat calls the URL each time changes in that config and environment are published. To receive it with this plugin, set content to CONFIGCAT_WEBHOOK_CONTENT (exported by the package): the plugin then finds the webhook's signing keys with the account's API key. Each webhook has its own signing keys (live check 2026-12-08).",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a Webhook identified by the `webhookId` parameter.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description:
			"Returns a webhook: its URL, HTTP method, body template, headers, config and environment. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret.",
	},
	'webhooks.getSigningKeys': {
		riskLevel: 'destructive',
		description:
			'Returns the signing keys of a webhook (key1, key2). They are secrets; the plugin verifies ConfigCat webhook requests with one of them.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			"Lists the webhooks of a product with their URLs, HTTP methods, body templates, headers, configs and environments. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret.",
	},
	'webhooks.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces a webhook's URL, HTTP method, body template and headers, and returns the webhook. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Updates a webhook with JSON Patch operations and returns the webhook. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof configcatEndpointsNested
>;
