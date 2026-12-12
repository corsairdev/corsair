// Generated with endpoints/operation-types.ts from Maximizer's OpenAPI spec:
// one entry per operation in maximizer-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { maximizerSchemaEntry } from './openapi-schema';
import { createMaximizerOperation as op } from './operations';

export const maximizerEndpointsNested = {
	accounts: {
		configuration: op('accounts.configuration'),
		session: op('accounts.session'),
		system: op('accounts.system'),
		verifyToken: op('accounts.verifyToken'),
		versions: op('accounts.versions'),
	},
	objects: {
		create: op('objects.create'),
		delete: op('objects.delete'),
		read: op('objects.read'),
		update: op('objects.update'),
		validate: op('objects.validate'),
	},
	webhookSubscriptions: {
		addRecipient: op('webhookSubscriptions.addRecipient'),
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		list: op('webhookSubscriptions.list'),
		removeRecipient: op('webhookSubscriptions.removeRecipient'),
		update: op('webhookSubscriptions.update'),
	},
	webhookTargets: {
		create: op('webhookTargets.create'),
		delete: op('webhookTargets.delete'),
		disable: op('webhookTargets.disable'),
		enable: op('webhookTargets.enable'),
		list: op('webhookTargets.list'),
		update: op('webhookTargets.update'),
	},
	workflows: {
		start: op('workflows.start'),
	},
} as const;

export const maximizerEndpointSchemas = {
	'accounts.configuration': maximizerSchemaEntry('accounts.configuration'),
	'accounts.session': maximizerSchemaEntry('accounts.session'),
	'accounts.system': maximizerSchemaEntry('accounts.system'),
	'accounts.verifyToken': maximizerSchemaEntry('accounts.verifyToken'),
	'accounts.versions': maximizerSchemaEntry('accounts.versions'),
	'objects.create': maximizerSchemaEntry('objects.create'),
	'objects.delete': maximizerSchemaEntry('objects.delete'),
	'objects.read': maximizerSchemaEntry('objects.read'),
	'objects.update': maximizerSchemaEntry('objects.update'),
	'objects.validate': maximizerSchemaEntry('objects.validate'),
	'webhookSubscriptions.addRecipient': maximizerSchemaEntry(
		'webhookSubscriptions.addRecipient',
	),
	'webhookSubscriptions.create': maximizerSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': maximizerSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.list': maximizerSchemaEntry(
		'webhookSubscriptions.list',
	),
	'webhookSubscriptions.removeRecipient': maximizerSchemaEntry(
		'webhookSubscriptions.removeRecipient',
	),
	'webhookSubscriptions.update': maximizerSchemaEntry(
		'webhookSubscriptions.update',
	),
	'webhookTargets.create': maximizerSchemaEntry('webhookTargets.create'),
	'webhookTargets.delete': maximizerSchemaEntry('webhookTargets.delete'),
	'webhookTargets.disable': maximizerSchemaEntry('webhookTargets.disable'),
	'webhookTargets.enable': maximizerSchemaEntry('webhookTargets.enable'),
	'webhookTargets.list': maximizerSchemaEntry('webhookTargets.list'),
	'webhookTargets.update': maximizerSchemaEntry('webhookTargets.update'),
	'workflows.start': maximizerSchemaEntry('workflows.start'),
} satisfies RequiredPluginEndpointSchemas<typeof maximizerEndpointsNested>;

export const maximizerEndpointMeta = {
	'accounts.configuration': {
		riskLevel: 'read',
		description:
			'Read the fiscal year and corporate currency configuration for the connected account.',
	},
	'accounts.session': {
		riskLevel: 'read',
		description:
			'Read the current address book and user, including the WorkspaceId used for webhook delivery.',
	},
	'accounts.system': {
		riskLevel: 'read',
		description:
			'Get system information from the current Octopus Cloud instance.',
	},
	'accounts.verifyToken': {
		riskLevel: 'read',
		description:
			'Verify that the configured Octopus access token is still valid. The vendor returns 401 for an invalid or expired token.',
	},
	'accounts.versions': {
		riskLevel: 'read',
		description:
			'Read current and supported object versions to select compatible Octopus requests.',
	},
	'objects.create': {
		riskLevel: 'destructive',
		description:
			'Create a record for a documented CRM entity. Use the Read endpoint to look up field options before inserting records with required setup keys.',
	},
	'objects.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete the specified record using its opaque Maximizer key. Use a read operation to identify the correct entry first.',
	},
	'objects.read': {
		riskLevel: 'read',
		description:
			'Read one CRM object type with an optional field projection, selection criteria, grouping, ordering, metadata, or field options.',
	},
	'objects.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing CRM record by providing its opaque key and the fields to change.',
	},
	'objects.validate': {
		riskLevel: 'read',
		description:
			'Validate required fields on an opportunity or task before creating or updating it. The vendor returns data and validation details.',
	},
	'webhookSubscriptions.addRecipient': {
		riskLevel: 'destructive',
		description:
			'Add a recipient to a subscription in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Combination of TargetId + Entity + Op must be unique. Filter operators: Operators applied to field values Supported field types: string, bool, int, float Syntax: "field-name": { "operator": "field-value" } $EQ => equal $NE => not equal $GT => greater than $GE => greater than or equal $LT => lower than $LE => lower than or equal $IN => in (list of values) $NIN => not in (list of values) $LIKE => like (with % as the only possible wildcard) $NLIKE => not like (with % as the only possible wildcard) Operators applied to field names Syntax: "operator": "field-name" $EXISTS => field exists in either Original or New data sections $NEXISTS => field does not exist in both Original and New data sections Note about User Defined Fields (UDFs): In the Maximizer CRM, UDFs can be referred to by using three different notations: Udf/$TYPEID(xx) => xx represents an unique integer identifier of the Udf field Udf/$NAME(nn) => nn represents the name of the Udf field Udf/$TAG(tt) => tt represents the tag of the Udf field (for internal use only) As for events, the UDFs are always generated with the default Udf/$TYPEID notation. This means we cannot use the other notations to create filters for events containing UDFs, as they won\'t be represented that way in the event and there will be no match. If you want to create a filter for a UDF, you must use the Udf/$TYPEID notation. To find out the actual TypeId for the UDF you want to filter, you can use Octopus API to read the object definition using the Metadata/Schema search. Please refer to the Developer Portal for more details on how to use the Octopus API for this purpose.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a subscription in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Get list of subscriptions in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookSubscriptions.removeRecipient': {
		riskLevel: 'destructive',
		description:
			'Delete a recipient from a subscription in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Combination of TargetId + Entity + Op must be unique. Filter operators: Operators applied to field values Supported field types: string, bool, int, float Syntax: "field-name": { "operator": "field-value" } $EQ => equal $NE => not equal $GT => greater than $GE => greater than or equal $LT => lower than $LE => lower than or equal $IN => in (list of values) $NIN => not in (list of values) $LIKE => like (with % as the only possible wildcard) $NLIKE => not like (with % as the only possible wildcard) Operators applied to field names Syntax: "operator": "field-name" $EXISTS => field exists in either Original or New data sections $NEXISTS => field does not exist in both Original and New data sections Note about User Defined Fields (UDFs): In the Maximizer CRM, UDFs can be referred to by using three different notations: Udf/$TYPEID(xx) => xx represents an unique integer identifier of the Udf field Udf/$NAME(nn) => nn represents the name of the Udf field Udf/$TAG(tt) => tt represents the tag of the Udf field (for internal use only) As for events, the UDFs are always generated with the default Udf/$TYPEID notation. This means we cannot use the other notations to create filters for events containing UDFs, as they won\'t be represented that way in the event and there will be no match. If you want to create a filter for a UDF, you must use the Udf/$TYPEID notation. To find out the actual TypeId for the UDF you want to filter, you can use Octopus API to read the object definition using the Metadata/Schema search. Please refer to the Developer Portal for more details on how to use the Octopus API for this purpose.',
	},
	'webhookTargets.create': {
		riskLevel: 'destructive',
		description:
			'Create a target in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookTargets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing target in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookTargets.disable': {
		riskLevel: 'destructive',
		description:
			'Disable a target in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookTargets.enable': {
		riskLevel: 'destructive',
		description:
			'Enable a target in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookTargets.list': {
		riskLevel: 'read',
		description:
			'Get list of targets in the connected Maximizer workspace using an administrator credential.',
	},
	'webhookTargets.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing target in the connected Maximizer workspace using an administrator credential.',
	},
	'workflows.start': {
		riskLevel: 'destructive',
		description:
			'Start the selected workflow on a parent address-book entry and create its first tasks.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof maximizerEndpointsNested
>;
