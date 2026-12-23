// Generated with endpoints/operation-types.ts from Zeplin's OpenAPI spec:
// one entry per operation in zeplin-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zeplinSchemaEntry } from './openapi-schema';
import { createZeplinOperation as op } from './operations';

export const zeplinEndpointsNested = {
	aliens: {
		list: op('aliens.list'),
	},
	annotations: {
		create: op('annotations.create'),
		delete: op('annotations.delete'),
		get: op('annotations.get'),
		list: op('annotations.list'),
		update: op('annotations.update'),
	},
	billing: {
		get: op('billing.get'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		update: op('comments.update'),
	},
	connectors: {
		get: op('connectors.get'),
		list: op('connectors.list'),
	},
	flowBoards: {
		get: op('flowBoards.get'),
		list: op('flowBoards.list'),
	},
	groups: {
		list: op('groups.list'),
	},
	nodes: {
		get: op('nodes.get'),
		list: op('nodes.list'),
	},
	noteTypes: {
		list: op('noteTypes.list'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	notifications: {
		get: op('notifications.get'),
		list: op('notifications.list'),
		update: op('notifications.update'),
		updateMany: op('notifications.updateMany'),
	},
	organizationMembers: {
		delete: op('organizationMembers.delete'),
		invite: op('organizationMembers.invite'),
		list: op('organizationMembers.list'),
		update: op('organizationMembers.update'),
	},
	organizationWebhooks: {
		create: op('organizationWebhooks.create'),
		delete: op('organizationWebhooks.delete'),
		get: op('organizationWebhooks.get'),
		list: op('organizationWebhooks.list'),
		update: op('organizationWebhooks.update'),
	},
	organizations: {
		get: op('organizations.get'),
		list: op('organizations.list'),
	},
	projectColors: {
		create: op('projectColors.create'),
		list: op('projectColors.list'),
	},
	projectComponentSections: {
		list: op('projectComponentSections.list'),
	},
	projectComponents: {
		get: op('projectComponents.get'),
		getLatestVersion: op('projectComponents.getLatestVersion'),
		list: op('projectComponents.list'),
		update: op('projectComponents.update'),
	},
	projectConnectedComponents: {
		list: op('projectConnectedComponents.list'),
	},
	projectDesignTokens: {
		get: op('projectDesignTokens.get'),
	},
	projectMembers: {
		delete: op('projectMembers.delete'),
		invite: op('projectMembers.invite'),
		list: op('projectMembers.list'),
	},
	projectPages: {
		list: op('projectPages.list'),
	},
	projectSpacingSections: {
		list: op('projectSpacingSections.list'),
	},
	projectSpacingTokens: {
		list: op('projectSpacingTokens.list'),
	},
	projectTextStyles: {
		list: op('projectTextStyles.list'),
		update: op('projectTextStyles.update'),
	},
	projectVariableCollections: {
		list: op('projectVariableCollections.list'),
	},
	projectWebhooks: {
		create: op('projectWebhooks.create'),
		delete: op('projectWebhooks.delete'),
		get: op('projectWebhooks.get'),
		list: op('projectWebhooks.list'),
		update: op('projectWebhooks.update'),
	},
	projects: {
		get: op('projects.get'),
		list: op('projects.list'),
		listByOrganization: op('projects.listByOrganization'),
		listByOrganizationMember: op('projects.listByOrganizationMember'),
		listByStyleguide: op('projects.listByStyleguide'),
		listByUser: op('projects.listByUser'),
		update: op('projects.update'),
	},
	screenComponents: {
		list: op('screenComponents.list'),
	},
	screenSections: {
		get: op('screenSections.get'),
		list: op('screenSections.list'),
	},
	screenVariants: {
		get: op('screenVariants.get'),
		list: op('screenVariants.list'),
	},
	screens: {
		create: op('screens.create'),
		get: op('screens.get'),
		list: op('screens.list'),
		update: op('screens.update'),
	},
	styleguideColors: {
		create: op('styleguideColors.create'),
		list: op('styleguideColors.list'),
		update: op('styleguideColors.update'),
	},
	styleguideComponentSections: {
		list: op('styleguideComponentSections.list'),
	},
	styleguideComponents: {
		get: op('styleguideComponents.get'),
		getLatestVersion: op('styleguideComponents.getLatestVersion'),
		list: op('styleguideComponents.list'),
		update: op('styleguideComponents.update'),
	},
	styleguideConnectedComponents: {
		list: op('styleguideConnectedComponents.list'),
	},
	styleguideDesignTokens: {
		get: op('styleguideDesignTokens.get'),
	},
	styleguideMembers: {
		delete: op('styleguideMembers.delete'),
		invite: op('styleguideMembers.invite'),
		list: op('styleguideMembers.list'),
	},
	styleguidePages: {
		list: op('styleguidePages.list'),
	},
	styleguideSpacingSections: {
		list: op('styleguideSpacingSections.list'),
	},
	styleguideSpacingTokens: {
		list: op('styleguideSpacingTokens.list'),
	},
	styleguideTextStyles: {
		list: op('styleguideTextStyles.list'),
		update: op('styleguideTextStyles.update'),
	},
	styleguideVariableCollections: {
		list: op('styleguideVariableCollections.list'),
	},
	styleguideWebhooks: {
		create: op('styleguideWebhooks.create'),
		delete: op('styleguideWebhooks.delete'),
		get: op('styleguideWebhooks.get'),
		list: op('styleguideWebhooks.list'),
		update: op('styleguideWebhooks.update'),
	},
	styleguides: {
		get: op('styleguides.get'),
		list: op('styleguides.list'),
		listByOrganization: op('styleguides.listByOrganization'),
		listByOrganizationMember: op('styleguides.listByOrganizationMember'),
		listByUser: op('styleguides.listByUser'),
		update: op('styleguides.update'),
	},
	userWebhooks: {
		create: op('userWebhooks.create'),
		delete: op('userWebhooks.delete'),
		get: op('userWebhooks.get'),
		list: op('userWebhooks.list'),
		update: op('userWebhooks.update'),
	},
	users: {
		getCurrent: op('users.getCurrent'),
	},
	versions: {
		create: op('versions.create'),
		get: op('versions.get'),
		getLatest: op('versions.getLatest'),
		list: op('versions.list'),
	},
	workflowStatuses: {
		list: op('workflowStatuses.list'),
	},
} as const;

export const zeplinEndpointSchemas = {
	'aliens.list': zeplinSchemaEntry('aliens.list'),
	'annotations.create': zeplinSchemaEntry('annotations.create'),
	'annotations.delete': zeplinSchemaEntry('annotations.delete'),
	'annotations.get': zeplinSchemaEntry('annotations.get'),
	'annotations.list': zeplinSchemaEntry('annotations.list'),
	'annotations.update': zeplinSchemaEntry('annotations.update'),
	'billing.get': zeplinSchemaEntry('billing.get'),
	'comments.create': zeplinSchemaEntry('comments.create'),
	'comments.delete': zeplinSchemaEntry('comments.delete'),
	'comments.update': zeplinSchemaEntry('comments.update'),
	'connectors.get': zeplinSchemaEntry('connectors.get'),
	'connectors.list': zeplinSchemaEntry('connectors.list'),
	'flowBoards.get': zeplinSchemaEntry('flowBoards.get'),
	'flowBoards.list': zeplinSchemaEntry('flowBoards.list'),
	'groups.list': zeplinSchemaEntry('groups.list'),
	'nodes.get': zeplinSchemaEntry('nodes.get'),
	'nodes.list': zeplinSchemaEntry('nodes.list'),
	'noteTypes.list': zeplinSchemaEntry('noteTypes.list'),
	'notes.create': zeplinSchemaEntry('notes.create'),
	'notes.delete': zeplinSchemaEntry('notes.delete'),
	'notes.get': zeplinSchemaEntry('notes.get'),
	'notes.list': zeplinSchemaEntry('notes.list'),
	'notes.update': zeplinSchemaEntry('notes.update'),
	'notifications.get': zeplinSchemaEntry('notifications.get'),
	'notifications.list': zeplinSchemaEntry('notifications.list'),
	'notifications.update': zeplinSchemaEntry('notifications.update'),
	'notifications.updateMany': zeplinSchemaEntry('notifications.updateMany'),
	'organizationMembers.delete': zeplinSchemaEntry('organizationMembers.delete'),
	'organizationMembers.invite': zeplinSchemaEntry('organizationMembers.invite'),
	'organizationMembers.list': zeplinSchemaEntry('organizationMembers.list'),
	'organizationMembers.update': zeplinSchemaEntry('organizationMembers.update'),
	'organizationWebhooks.create': zeplinSchemaEntry(
		'organizationWebhooks.create',
	),
	'organizationWebhooks.delete': zeplinSchemaEntry(
		'organizationWebhooks.delete',
	),
	'organizationWebhooks.get': zeplinSchemaEntry('organizationWebhooks.get'),
	'organizationWebhooks.list': zeplinSchemaEntry('organizationWebhooks.list'),
	'organizationWebhooks.update': zeplinSchemaEntry(
		'organizationWebhooks.update',
	),
	'organizations.get': zeplinSchemaEntry('organizations.get'),
	'organizations.list': zeplinSchemaEntry('organizations.list'),
	'projectColors.create': zeplinSchemaEntry('projectColors.create'),
	'projectColors.list': zeplinSchemaEntry('projectColors.list'),
	'projectComponentSections.list': zeplinSchemaEntry(
		'projectComponentSections.list',
	),
	'projectComponents.get': zeplinSchemaEntry('projectComponents.get'),
	'projectComponents.getLatestVersion': zeplinSchemaEntry(
		'projectComponents.getLatestVersion',
	),
	'projectComponents.list': zeplinSchemaEntry('projectComponents.list'),
	'projectComponents.update': zeplinSchemaEntry('projectComponents.update'),
	'projectConnectedComponents.list': zeplinSchemaEntry(
		'projectConnectedComponents.list',
	),
	'projectDesignTokens.get': zeplinSchemaEntry('projectDesignTokens.get'),
	'projectMembers.delete': zeplinSchemaEntry('projectMembers.delete'),
	'projectMembers.invite': zeplinSchemaEntry('projectMembers.invite'),
	'projectMembers.list': zeplinSchemaEntry('projectMembers.list'),
	'projectPages.list': zeplinSchemaEntry('projectPages.list'),
	'projectSpacingSections.list': zeplinSchemaEntry(
		'projectSpacingSections.list',
	),
	'projectSpacingTokens.list': zeplinSchemaEntry('projectSpacingTokens.list'),
	'projectTextStyles.list': zeplinSchemaEntry('projectTextStyles.list'),
	'projectTextStyles.update': zeplinSchemaEntry('projectTextStyles.update'),
	'projectVariableCollections.list': zeplinSchemaEntry(
		'projectVariableCollections.list',
	),
	'projectWebhooks.create': zeplinSchemaEntry('projectWebhooks.create'),
	'projectWebhooks.delete': zeplinSchemaEntry('projectWebhooks.delete'),
	'projectWebhooks.get': zeplinSchemaEntry('projectWebhooks.get'),
	'projectWebhooks.list': zeplinSchemaEntry('projectWebhooks.list'),
	'projectWebhooks.update': zeplinSchemaEntry('projectWebhooks.update'),
	'projects.get': zeplinSchemaEntry('projects.get'),
	'projects.list': zeplinSchemaEntry('projects.list'),
	'projects.listByOrganization': zeplinSchemaEntry(
		'projects.listByOrganization',
	),
	'projects.listByOrganizationMember': zeplinSchemaEntry(
		'projects.listByOrganizationMember',
	),
	'projects.listByStyleguide': zeplinSchemaEntry('projects.listByStyleguide'),
	'projects.listByUser': zeplinSchemaEntry('projects.listByUser'),
	'projects.update': zeplinSchemaEntry('projects.update'),
	'screenComponents.list': zeplinSchemaEntry('screenComponents.list'),
	'screenSections.get': zeplinSchemaEntry('screenSections.get'),
	'screenSections.list': zeplinSchemaEntry('screenSections.list'),
	'screenVariants.get': zeplinSchemaEntry('screenVariants.get'),
	'screenVariants.list': zeplinSchemaEntry('screenVariants.list'),
	'screens.create': zeplinSchemaEntry('screens.create'),
	'screens.get': zeplinSchemaEntry('screens.get'),
	'screens.list': zeplinSchemaEntry('screens.list'),
	'screens.update': zeplinSchemaEntry('screens.update'),
	'styleguideColors.create': zeplinSchemaEntry('styleguideColors.create'),
	'styleguideColors.list': zeplinSchemaEntry('styleguideColors.list'),
	'styleguideColors.update': zeplinSchemaEntry('styleguideColors.update'),
	'styleguideComponentSections.list': zeplinSchemaEntry(
		'styleguideComponentSections.list',
	),
	'styleguideComponents.get': zeplinSchemaEntry('styleguideComponents.get'),
	'styleguideComponents.getLatestVersion': zeplinSchemaEntry(
		'styleguideComponents.getLatestVersion',
	),
	'styleguideComponents.list': zeplinSchemaEntry('styleguideComponents.list'),
	'styleguideComponents.update': zeplinSchemaEntry(
		'styleguideComponents.update',
	),
	'styleguideConnectedComponents.list': zeplinSchemaEntry(
		'styleguideConnectedComponents.list',
	),
	'styleguideDesignTokens.get': zeplinSchemaEntry('styleguideDesignTokens.get'),
	'styleguideMembers.delete': zeplinSchemaEntry('styleguideMembers.delete'),
	'styleguideMembers.invite': zeplinSchemaEntry('styleguideMembers.invite'),
	'styleguideMembers.list': zeplinSchemaEntry('styleguideMembers.list'),
	'styleguidePages.list': zeplinSchemaEntry('styleguidePages.list'),
	'styleguideSpacingSections.list': zeplinSchemaEntry(
		'styleguideSpacingSections.list',
	),
	'styleguideSpacingTokens.list': zeplinSchemaEntry(
		'styleguideSpacingTokens.list',
	),
	'styleguideTextStyles.list': zeplinSchemaEntry('styleguideTextStyles.list'),
	'styleguideTextStyles.update': zeplinSchemaEntry(
		'styleguideTextStyles.update',
	),
	'styleguideVariableCollections.list': zeplinSchemaEntry(
		'styleguideVariableCollections.list',
	),
	'styleguideWebhooks.create': zeplinSchemaEntry('styleguideWebhooks.create'),
	'styleguideWebhooks.delete': zeplinSchemaEntry('styleguideWebhooks.delete'),
	'styleguideWebhooks.get': zeplinSchemaEntry('styleguideWebhooks.get'),
	'styleguideWebhooks.list': zeplinSchemaEntry('styleguideWebhooks.list'),
	'styleguideWebhooks.update': zeplinSchemaEntry('styleguideWebhooks.update'),
	'styleguides.get': zeplinSchemaEntry('styleguides.get'),
	'styleguides.list': zeplinSchemaEntry('styleguides.list'),
	'styleguides.listByOrganization': zeplinSchemaEntry(
		'styleguides.listByOrganization',
	),
	'styleguides.listByOrganizationMember': zeplinSchemaEntry(
		'styleguides.listByOrganizationMember',
	),
	'styleguides.listByUser': zeplinSchemaEntry('styleguides.listByUser'),
	'styleguides.update': zeplinSchemaEntry('styleguides.update'),
	'userWebhooks.create': zeplinSchemaEntry('userWebhooks.create'),
	'userWebhooks.delete': zeplinSchemaEntry('userWebhooks.delete'),
	'userWebhooks.get': zeplinSchemaEntry('userWebhooks.get'),
	'userWebhooks.list': zeplinSchemaEntry('userWebhooks.list'),
	'userWebhooks.update': zeplinSchemaEntry('userWebhooks.update'),
	'users.getCurrent': zeplinSchemaEntry('users.getCurrent'),
	'versions.create': zeplinSchemaEntry('versions.create'),
	'versions.get': zeplinSchemaEntry('versions.get'),
	'versions.getLatest': zeplinSchemaEntry('versions.getLatest'),
	'versions.list': zeplinSchemaEntry('versions.list'),
	'workflowStatuses.list': zeplinSchemaEntry('workflowStatuses.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zeplinEndpointsNested>;

export const zeplinEndpointMeta = {
	'aliens.list': {
		riskLevel: 'read',
		description: 'List all aliens in the organization.',
	},
	'annotations.create': {
		riskLevel: 'write',
		description: 'Create an annotation on the screen.',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		description: 'Delete an annotation on the screen.',
	},
	'annotations.get': {
		riskLevel: 'read',
		description: 'Get a screen annotation by id.',
	},
	'annotations.list': {
		riskLevel: 'read',
		description: 'List all annotations in the screen.',
	},
	'annotations.update': {
		riskLevel: 'write',
		description: 'Update an annotation on the screen.',
	},
	'billing.get': {
		riskLevel: 'read',
		description: 'Get total and used seat count in the organization.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description: 'Create comment on the screen note.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a comment on the screen note.',
	},
	'comments.update': {
		riskLevel: 'destructive',
		description: 'Update comments on the screen note.',
	},
	'connectors.get': {
		riskLevel: 'read',
		description: 'Get details of the project flow board connector.',
	},
	'connectors.list': {
		riskLevel: 'read',
		description: 'List all connectors of the flow board in a project.',
	},
	'flowBoards.get': {
		riskLevel: 'read',
		description: 'Get flow board details related to a project.',
	},
	'flowBoards.list': {
		riskLevel: 'read',
		description: 'List all flow boards in a project.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List all flow board groups in a project.',
	},
	'nodes.get': {
		riskLevel: 'read',
		description: 'Get details of the project flow board node.',
	},
	'nodes.list': {
		riskLevel: 'read',
		description: 'List all nodes of the flow board in a project.',
	},
	'noteTypes.list': {
		riskLevel: 'read',
		description: 'List all annotation note types in the project.',
	},
	'notes.create': {
		riskLevel: 'destructive',
		description: 'Create a note on the screen.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a note on the screen.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Get a screen note by id.',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'List all notes in the screen.',
	},
	'notes.update': {
		riskLevel: 'destructive',
		description: 'Update a note on the screen.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description: 'Get a notification by id.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'List all notifications of the user.',
	},
	'notifications.update': {
		riskLevel: 'write',
		description: 'Update a notification for the user.',
	},
	'notifications.updateMany': {
		riskLevel: 'write',
		description:
			'Updates all user notifications unless `type` or `id` parameter is given. If `type` parameter is provided, updates notifications with matching type. Similarly, updates notifications with matching identifiers if `id` parameter is provided. `type` and `id` should not be used in conjunction.',
	},
	'organizationMembers.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a member from organization. *Only organization admins (or higher) can remove members using personal access tokens. OAuth applications are not allowed.*.',
	},
	'organizationMembers.invite': {
		riskLevel: 'destructive',
		description:
			'Invite a new organization member. *Only organization admins (or higher) can invite members using personal access tokens. OAuth applications are not allowed.* A personal access token belonging to an organization admin is required.',
	},
	'organizationMembers.list': {
		riskLevel: 'read',
		description: 'List all members in the organization.',
	},
	'organizationMembers.update': {
		riskLevel: 'destructive',
		description:
			"Update an organization member's role, access restriction, and tags. *Only organization admins (or higher) can update members using personal access tokens. OAuth applications are not allowed.*.",
	},
	'organizationWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook for the organization Wildcard `"*"` can be used for `project_ids` and `styleguide_ids` to receive events for all projects and styleguides that you own. You\'ll also automatically subscribe to the new ones you create in the future. Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account.',
	},
	'organizationWebhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook by id.',
	},
	'organizationWebhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook by id.',
	},
	'organizationWebhooks.list': {
		riskLevel: 'read',
		description:
			'List all webhooks of organization Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed.',
	},
	'organizationWebhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook for the organization Use the subscription signing secret configured for this Corsair account.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get details of the organization.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List all organizations that user is a member of.',
	},
	'projectColors.create': {
		riskLevel: 'write',
		description: "Create a color in the project's local styleguide.",
	},
	'projectColors.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns all of the colors in a project. You need to be a member of the project or a member of the organization that owns the project. Returns `Not Found` response otherwise.',
	},
	'projectComponentSections.list': {
		riskLevel: 'read',
		description: 'List all component sections of the project.',
	},
	'projectComponents.get': {
		riskLevel: 'read',
		description: 'Get a project component by id.',
	},
	'projectComponents.getLatestVersion': {
		riskLevel: 'read',
		description: 'Get latest version of the component in a project.',
	},
	'projectComponents.list': {
		riskLevel: 'read',
		description: 'List all components of a project.',
	},
	'projectComponents.update': {
		riskLevel: 'write',
		description: "Update a component's description in a project.",
	},
	'projectConnectedComponents.list': {
		riskLevel: 'read',
		description: 'List all connected components of a project.',
	},
	'projectDesignTokens.get': {
		riskLevel: 'read',
		description: 'Fetch all design tokens of the project.',
	},
	'projectMembers.delete': {
		riskLevel: 'destructive',
		description: 'Remove a member from the project.',
	},
	'projectMembers.invite': {
		riskLevel: 'destructive',
		description: 'Invite a member to the project.',
	},
	'projectMembers.list': {
		riskLevel: 'read',
		description: 'List all members of the project.',
	},
	'projectPages.list': {
		riskLevel: 'read',
		description: 'List all pages of the project.',
	},
	'projectSpacingSections.list': {
		riskLevel: 'read',
		description: 'List all spacing sections of the project.',
	},
	'projectSpacingTokens.list': {
		riskLevel: 'read',
		description: 'List all spacing tokens of the project.',
	},
	'projectTextStyles.list': {
		riskLevel: 'read',
		description: "List all text styles in the project's local styleguide.",
	},
	'projectTextStyles.update': {
		riskLevel: 'write',
		description: "Update a text style in the project's local styleguide.",
	},
	'projectVariableCollections.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns all of the color variables in a project You need to be a member of the project or a member of the organization that owns the project. Returns `Not Found` response otherwise.',
	},
	'projectWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook for the project Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account.',
	},
	'projectWebhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook by id.',
	},
	'projectWebhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook by id.',
	},
	'projectWebhooks.list': {
		riskLevel: 'read',
		description:
			'List all webhooks of the project Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed.',
	},
	'projectWebhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook for the project Use the subscription signing secret configured for this Corsair account.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get a project by id.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List all projects that user is a member of.',
	},
	'projects.listByOrganization': {
		riskLevel: 'read',
		description: 'List all projects that belong to the organization.',
	},
	'projects.listByOrganizationMember': {
		riskLevel: 'read',
		description:
			'Get a list of projects that an organization member is a part of.',
	},
	'projects.listByStyleguide': {
		riskLevel: 'read',
		description: 'List all projects linked to the styleguide.',
	},
	'projects.listByUser': {
		riskLevel: 'read',
		description: 'List all projects that belong to the current user.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description: "Update a project's name and description.",
	},
	'screenComponents.list': {
		riskLevel: 'read',
		description: 'List all components in the screen.',
	},
	'screenSections.get': {
		riskLevel: 'read',
		description: 'Get a screen section by id.',
	},
	'screenSections.list': {
		riskLevel: 'read',
		description: 'List all screen sections of the project.',
	},
	'screenVariants.get': {
		riskLevel: 'read',
		description: 'Get a screen variant by id.',
	},
	'screenVariants.list': {
		riskLevel: 'read',
		description: 'List all screen variants of the project.',
	},
	'screens.create': {
		riskLevel: 'write',
		description: 'Create a new screen in the project.',
	},
	'screens.get': {
		riskLevel: 'read',
		description: 'Get a single screen by id.',
	},
	'screens.list': {
		riskLevel: 'read',
		description: 'List all screens of the project.',
	},
	'screens.update': {
		riskLevel: 'write',
		description: "Update a screen's description.",
	},
	'styleguideColors.create': {
		riskLevel: 'write',
		description: "Create a color in the styleguide's local styleguide.",
	},
	'styleguideColors.list': {
		riskLevel: 'read',
		description:
			'Returns colors in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideColors.update': {
		riskLevel: 'write',
		description: 'Update a color in the styleguide.',
	},
	'styleguideComponentSections.list': {
		riskLevel: 'read',
		description:
			'Returns the component sections of a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideComponents.get': {
		riskLevel: 'read',
		description:
			'Returns the component in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideComponents.getLatestVersion': {
		riskLevel: 'read',
		description:
			'Returns the latest version of the component in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideComponents.list': {
		riskLevel: 'read',
		description:
			'Returns components in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideComponents.update': {
		riskLevel: 'write',
		description: "Update a component's description in a styleguide.",
	},
	'styleguideConnectedComponents.list': {
		riskLevel: 'read',
		description: 'List all connected components of a project.',
	},
	'styleguideDesignTokens.get': {
		riskLevel: 'read',
		description: 'Fetch all design tokens of the styleguide.',
	},
	'styleguideMembers.delete': {
		riskLevel: 'destructive',
		description: 'Remove a member from the styleguide.',
	},
	'styleguideMembers.invite': {
		riskLevel: 'destructive',
		description: 'Invite a member to the styleguide.',
	},
	'styleguideMembers.list': {
		riskLevel: 'read',
		description:
			'Returns members of a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguidePages.list': {
		riskLevel: 'read',
		description: 'List all pages of the styleguide.',
	},
	'styleguideSpacingSections.list': {
		riskLevel: 'read',
		description:
			'List all spacing sections of the styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideSpacingTokens.list': {
		riskLevel: 'read',
		description:
			'List all spacing tokens of the styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideTextStyles.list': {
		riskLevel: 'read',
		description:
			'Returns the text styles of the styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access.',
	},
	'styleguideTextStyles.update': {
		riskLevel: 'write',
		description: 'Update a text style in the styleguide.',
	},
	'styleguideVariableCollections.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns all of the color variables in a styleguide You need to be a member of the styleguide or a member of the organization that owns the styleguide. Returns `Not Found` response otherwise.',
	},
	'styleguideWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook for the styleguide Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account.',
	},
	'styleguideWebhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook by id.',
	},
	'styleguideWebhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook by id.',
	},
	'styleguideWebhooks.list': {
		riskLevel: 'read',
		description:
			'List all webhooks of the styleguide Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed.',
	},
	'styleguideWebhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook for the styleguide Use the subscription signing secret configured for this Corsair account.',
	},
	'styleguides.get': {
		riskLevel: 'read',
		description:
			"Returns a single styleguide that user has access. User is considered eligible to access a styleguide if any of the following conditions is met: * User is a member of the styleguide * User is a member of the organization that the styleguide belongs to * User is a member of a project which is linked to the styleguide (using `linked_project` parameter) * User is a member of a project and the styleguide is an ancestor of the project's linked styleguide (using `linked_project` parameter) * User is a member of a styleguide that the styleguide is one of its ancestors (using `linked_styleguide` parameter).",
	},
	'styleguides.list': {
		riskLevel: 'read',
		description:
			'Lists all styleguides user is a member of unless `linked_project` or `linked_styleguide` parameter is given. If `linked_project` parameter is provided, lists styleguide linked to the given project and its ancestors. Returns error if the project referenced with `linked_project` is not accessible. Simiarly, lists styleguide linked to the given styleguide and its ancestors if `linked_styleguide` parameter is provided. Returns error if the styleguide referenced with `linked_styleguide` is not accessible. `linked_project` and `linked_styleguide` should not be used in conjunction. Also, styleguides can be filtered by workspace using the `workspace` parameter. `workspace` parameter is ignored when `linked_project` or `linked_styleguide` parameter is provided.',
	},
	'styleguides.listByOrganization': {
		riskLevel: 'read',
		description: 'List all styleguides that belong to the organization.',
	},
	'styleguides.listByOrganizationMember': {
		riskLevel: 'read',
		description:
			'Get a list of styleguides that an organization member is a part of.',
	},
	'styleguides.listByUser': {
		riskLevel: 'read',
		description: 'List all styleguides that belong to the current user.',
	},
	'styleguides.update': {
		riskLevel: 'destructive',
		description: "Update a styleguide's name and description.",
	},
	'userWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook for the user Wildcard `"*"` can be used for `project_ids` and `styleguide_ids` to receive events for all projects and styleguides that you own. You\'ll also automatically subscribe to the new ones you create in the future. Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account.',
	},
	'userWebhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook by id.',
	},
	'userWebhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook by id.',
	},
	'userWebhooks.list': {
		riskLevel: 'read',
		description:
			'List all webhooks of the user Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed.',
	},
	'userWebhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook for the user Use the subscription signing secret configured for this Corsair account.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: "Get current user's details.",
	},
	'versions.create': {
		riskLevel: 'write',
		description: 'Create a new screen version in the project.',
	},
	'versions.get': {
		riskLevel: 'read',
		description: 'Get details of the screen version.',
	},
	'versions.getLatest': {
		riskLevel: 'read',
		description: 'Get details of the latest version.',
	},
	'versions.list': {
		riskLevel: 'read',
		description: 'List all versions of the screen in a project.',
	},
	'workflowStatuses.list': {
		riskLevel: 'read',
		description: 'List all workflow statuses that belong to the organization.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zeplinEndpointsNested>;
