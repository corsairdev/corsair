// Generated with endpoints/operation-types.ts from MotherDuck's OpenAPI spec:
// one entry per operation in motherduck-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { motherduckSchemaEntry } from './openapi-schema';
import { createMotherDuckOperation as op } from './operations';

export const motherduckEndpointsNested = {
	accounts: {
		listActive: op('accounts.listActive'),
	},
	dives: {
		createEmbedSession: op('dives.createEmbedSession'),
	},
	ducklings: {
		get: op('ducklings.get'),
		update: op('ducklings.update'),
	},
	tokens: {
		create: op('tokens.create'),
		createShortLived: op('tokens.createShortLived'),
		list: op('tokens.list'),
		revoke: op('tokens.revoke'),
	},
	users: {
		createServiceAccount: op('users.createServiceAccount'),
		delete: op('users.delete'),
		list: op('users.list'),
	},
} as const;

export const motherduckEndpointSchemas = {
	'accounts.listActive': motherduckSchemaEntry('accounts.listActive'),
	'dives.createEmbedSession': motherduckSchemaEntry('dives.createEmbedSession'),
	'ducklings.get': motherduckSchemaEntry('ducklings.get'),
	'ducklings.update': motherduckSchemaEntry('ducklings.update'),
	'tokens.create': motherduckSchemaEntry('tokens.create'),
	'tokens.createShortLived': motherduckSchemaEntry('tokens.createShortLived'),
	'tokens.list': motherduckSchemaEntry('tokens.list'),
	'tokens.revoke': motherduckSchemaEntry('tokens.revoke'),
	'users.createServiceAccount': motherduckSchemaEntry(
		'users.createServiceAccount',
	),
	'users.delete': motherduckSchemaEntry('users.delete'),
	'users.list': motherduckSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof motherduckEndpointsNested>;

export const motherduckEndpointMeta = {
	'accounts.listActive': {
		riskLevel: 'read',
		description:
			'List active accounts and their active or cooling-down Ducklings. Requires an organization Admin.',
	},
	'dives.createEmbedSession': {
		riskLevel: 'destructive',
		description:
			'Create an embed session for a Dive readable by the specified service account. The response contains the opaque session credential.',
	},
	'ducklings.get': {
		riskLevel: 'read',
		description:
			'Read the current compute configuration for the named user or service account.',
	},
	'ducklings.update': {
		riskLevel: 'destructive',
		description:
			'Set read/write and read-scaling compute settings. Instance size, replica count and cooldown can change compute costs.',
	},
	'tokens.create': {
		riskLevel: 'destructive',
		description:
			'Mint a bearer token for your own user or a service account. The response contains the newly issued credential.',
	},
	'tokens.createShortLived': {
		riskLevel: 'destructive',
		description:
			'Mint a read-scaling credential valid for up to one day. Secure views can use the optional session context.',
	},
	'tokens.list': {
		riskLevel: 'read',
		description: 'List access token metadata for a user or service account.',
	},
	'tokens.revoke': {
		riskLevel: 'destructive',
		description:
			'Invalidate an existing access token using its ID. Applications using it lose access.',
	},
	'users.createServiceAccount': {
		riskLevel: 'destructive',
		description:
			'Create a service account with the Member role. This uses one service-account allocation for the organization.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete an organization user and their data. The deletion cannot be undone.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List organization users by username. Pass a returned next_page_token as page_token to continue.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof motherduckEndpointsNested
>;
