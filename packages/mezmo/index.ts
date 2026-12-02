import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	AccessToken,
	Account,
	Archiving,
	Board,
	Enterprise,
	Exclusions,
	Export,
	IndexRateAlert,
	Investigations,
	Keys,
	Members,
	ParsingTemplates,
	Roles,
	Screens,
	ServiceAccounts,
	Suspensions,
	Usage,
	Users,
} from './endpoints';
import {
	MezmoEndpointInputSchemas,
	MezmoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MezmoSchema } from './schema';

const mezmoEndpointsNested = {
	accessToken: AccessToken,
	account: Account,
	archiving: Archiving,
	board: Board,
	enterprise: Enterprise,
	exclusions: Exclusions,
	export: Export,
	indexRateAlert: IndexRateAlert,
	investigations: Investigations,
	keys: Keys,
	members: Members,
	parsingTemplates: ParsingTemplates,
	roles: Roles,
	screens: Screens,
	serviceAccounts: ServiceAccounts,
	suspensions: Suspensions,
	usage: Usage,
	users: Users,
} as const;

export type MezmoEndpoints = typeof mezmoEndpointsNested;

export type MezmoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	delegateAccountId?: string;
	hooks?: InternalMezmoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mezmoEndpointsNested>;
};

export type MezmoContext = CorsairPluginContext<
	typeof MezmoSchema,
	MezmoPluginOptions
>;
export type MezmoKeyBuilderContext = KeyBuilderContext<MezmoPluginOptions>;
export type MezmoBoundEndpoints = BindEndpoints<typeof mezmoEndpointsNested>;

export const mezmoEndpointSchemas = {
	'accessToken.list': {
		input: MezmoEndpointInputSchemas['accessToken.list'],
		output: MezmoEndpointOutputSchemas['accessToken.list'],
	},
	'accessToken.create': {
		input: MezmoEndpointInputSchemas['accessToken.create'],
		output: MezmoEndpointOutputSchemas['accessToken.create'],
	},
	'accessToken.update': {
		input: MezmoEndpointInputSchemas['accessToken.update'],
		output: MezmoEndpointOutputSchemas['accessToken.update'],
	},
	'accessToken.delete': {
		input: MezmoEndpointInputSchemas['accessToken.delete'],
		output: MezmoEndpointOutputSchemas['accessToken.delete'],
	},
	'account.list': {
		input: MezmoEndpointInputSchemas['account.list'],
		output: MezmoEndpointOutputSchemas['account.list'],
	},
	'account.get': {
		input: MezmoEndpointInputSchemas['account.get'],
		output: MezmoEndpointOutputSchemas['account.get'],
	},
	'archiving.get': {
		input: MezmoEndpointInputSchemas['archiving.get'],
		output: MezmoEndpointOutputSchemas['archiving.get'],
	},
	'archiving.create': {
		input: MezmoEndpointInputSchemas['archiving.create'],
		output: MezmoEndpointOutputSchemas['archiving.create'],
	},
	'archiving.update': {
		input: MezmoEndpointInputSchemas['archiving.update'],
		output: MezmoEndpointOutputSchemas['archiving.update'],
	},
	'archiving.delete': {
		input: MezmoEndpointInputSchemas['archiving.delete'],
		output: MezmoEndpointOutputSchemas['archiving.delete'],
	},
	'board.list': {
		input: MezmoEndpointInputSchemas['board.list'],
		output: MezmoEndpointOutputSchemas['board.list'],
	},
	'enterprise.get': {
		input: MezmoEndpointInputSchemas['enterprise.get'],
		output: MezmoEndpointOutputSchemas['enterprise.get'],
	},
	'enterprise.accounts.create': {
		input: MezmoEndpointInputSchemas['enterprise.accounts.create'],
		output: MezmoEndpointOutputSchemas['enterprise.accounts.create'],
	},
	'enterprise.accounts.get': {
		input: MezmoEndpointInputSchemas['enterprise.accounts.get'],
		output: MezmoEndpointOutputSchemas['enterprise.accounts.get'],
	},
	'enterprise.accounts.attach': {
		input: MezmoEndpointInputSchemas['enterprise.accounts.attach'],
		output: MezmoEndpointOutputSchemas['enterprise.accounts.attach'],
	},
	'enterprise.accounts.detach': {
		input: MezmoEndpointInputSchemas['enterprise.accounts.detach'],
		output: MezmoEndpointOutputSchemas['enterprise.accounts.detach'],
	},
	'enterprise.pipelines.list': {
		input: MezmoEndpointInputSchemas['enterprise.pipelines.list'],
		output: MezmoEndpointOutputSchemas['enterprise.pipelines.list'],
	},
	'enterprise.pipelines.usageMetrics': {
		input: MezmoEndpointInputSchemas['enterprise.pipelines.usageMetrics'],
		output: MezmoEndpointOutputSchemas['enterprise.pipelines.usageMetrics'],
	},
	'enterprise.pipelines.listNodes': {
		input: MezmoEndpointInputSchemas['enterprise.pipelines.listNodes'],
		output: MezmoEndpointOutputSchemas['enterprise.pipelines.listNodes'],
	},
	'exclusions.list': {
		input: MezmoEndpointInputSchemas['exclusions.list'],
		output: MezmoEndpointOutputSchemas['exclusions.list'],
	},
	'exclusions.create': {
		input: MezmoEndpointInputSchemas['exclusions.create'],
		output: MezmoEndpointOutputSchemas['exclusions.create'],
	},
	'exclusions.get': {
		input: MezmoEndpointInputSchemas['exclusions.get'],
		output: MezmoEndpointOutputSchemas['exclusions.get'],
	},
	'exclusions.update': {
		input: MezmoEndpointInputSchemas['exclusions.update'],
		output: MezmoEndpointOutputSchemas['exclusions.update'],
	},
	'exclusions.delete': {
		input: MezmoEndpointInputSchemas['exclusions.delete'],
		output: MezmoEndpointOutputSchemas['exclusions.delete'],
	},
	'export.v2': {
		input: MezmoEndpointInputSchemas['export.v2'],
		output: MezmoEndpointOutputSchemas['export.v2'],
	},
	'indexRateAlert.get': {
		input: MezmoEndpointInputSchemas['indexRateAlert.get'],
		output: MezmoEndpointOutputSchemas['indexRateAlert.get'],
	},
	'indexRateAlert.update': {
		input: MezmoEndpointInputSchemas['indexRateAlert.update'],
		output: MezmoEndpointOutputSchemas['indexRateAlert.update'],
	},
	'investigations.list': {
		input: MezmoEndpointInputSchemas['investigations.list'],
		output: MezmoEndpointOutputSchemas['investigations.list'],
	},
	'investigations.get': {
		input: MezmoEndpointInputSchemas['investigations.get'],
		output: MezmoEndpointOutputSchemas['investigations.get'],
	},
	'keys.list': {
		input: MezmoEndpointInputSchemas['keys.list'],
		output: MezmoEndpointOutputSchemas['keys.list'],
	},
	'keys.create': {
		input: MezmoEndpointInputSchemas['keys.create'],
		output: MezmoEndpointOutputSchemas['keys.create'],
	},
	'keys.get': {
		input: MezmoEndpointInputSchemas['keys.get'],
		output: MezmoEndpointOutputSchemas['keys.get'],
	},
	'keys.update': {
		input: MezmoEndpointInputSchemas['keys.update'],
		output: MezmoEndpointOutputSchemas['keys.update'],
	},
	'keys.delete': {
		input: MezmoEndpointInputSchemas['keys.delete'],
		output: MezmoEndpointOutputSchemas['keys.delete'],
	},
	'members.list': {
		input: MezmoEndpointInputSchemas['members.list'],
		output: MezmoEndpointOutputSchemas['members.list'],
	},
	'members.create': {
		input: MezmoEndpointInputSchemas['members.create'],
		output: MezmoEndpointOutputSchemas['members.create'],
	},
	'members.get': {
		input: MezmoEndpointInputSchemas['members.get'],
		output: MezmoEndpointOutputSchemas['members.get'],
	},
	'members.update': {
		input: MezmoEndpointInputSchemas['members.update'],
		output: MezmoEndpointOutputSchemas['members.update'],
	},
	'members.delete': {
		input: MezmoEndpointInputSchemas['members.delete'],
		output: MezmoEndpointOutputSchemas['members.delete'],
	},
	'parsingTemplates.list': {
		input: MezmoEndpointInputSchemas['parsingTemplates.list'],
		output: MezmoEndpointOutputSchemas['parsingTemplates.list'],
	},
	'parsingTemplates.get': {
		input: MezmoEndpointInputSchemas['parsingTemplates.get'],
		output: MezmoEndpointOutputSchemas['parsingTemplates.get'],
	},
	'roles.permissions': {
		input: MezmoEndpointInputSchemas['roles.permissions'],
		output: MezmoEndpointOutputSchemas['roles.permissions'],
	},
	'roles.list': {
		input: MezmoEndpointInputSchemas['roles.list'],
		output: MezmoEndpointOutputSchemas['roles.list'],
	},
	'roles.create': {
		input: MezmoEndpointInputSchemas['roles.create'],
		output: MezmoEndpointOutputSchemas['roles.create'],
	},
	'roles.get': {
		input: MezmoEndpointInputSchemas['roles.get'],
		output: MezmoEndpointOutputSchemas['roles.get'],
	},
	'roles.update': {
		input: MezmoEndpointInputSchemas['roles.update'],
		output: MezmoEndpointOutputSchemas['roles.update'],
	},
	'roles.delete': {
		input: MezmoEndpointInputSchemas['roles.delete'],
		output: MezmoEndpointOutputSchemas['roles.delete'],
	},
	'roles.users': {
		input: MezmoEndpointInputSchemas['roles.users'],
		output: MezmoEndpointOutputSchemas['roles.users'],
	},
	'screens.list': {
		input: MezmoEndpointInputSchemas['screens.list'],
		output: MezmoEndpointOutputSchemas['screens.list'],
	},
	'screens.create': {
		input: MezmoEndpointInputSchemas['screens.create'],
		output: MezmoEndpointOutputSchemas['screens.create'],
	},
	'screens.get': {
		input: MezmoEndpointInputSchemas['screens.get'],
		output: MezmoEndpointOutputSchemas['screens.get'],
	},
	'screens.delete': {
		input: MezmoEndpointInputSchemas['screens.delete'],
		output: MezmoEndpointOutputSchemas['screens.delete'],
	},
	'serviceAccounts.list': {
		input: MezmoEndpointInputSchemas['serviceAccounts.list'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.list'],
	},
	'serviceAccounts.create': {
		input: MezmoEndpointInputSchemas['serviceAccounts.create'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.create'],
	},
	'serviceAccounts.get': {
		input: MezmoEndpointInputSchemas['serviceAccounts.get'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.get'],
	},
	'serviceAccounts.update': {
		input: MezmoEndpointInputSchemas['serviceAccounts.update'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.update'],
	},
	'serviceAccounts.delete': {
		input: MezmoEndpointInputSchemas['serviceAccounts.delete'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.delete'],
	},
	'serviceAccounts.roles': {
		input: MezmoEndpointInputSchemas['serviceAccounts.roles'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.roles'],
	},
	'serviceAccounts.rotateKey': {
		input: MezmoEndpointInputSchemas['serviceAccounts.rotateKey'],
		output: MezmoEndpointOutputSchemas['serviceAccounts.rotateKey'],
	},
	'suspensions.getStatus': {
		input: MezmoEndpointInputSchemas['suspensions.getStatus'],
		output: MezmoEndpointOutputSchemas['suspensions.getStatus'],
	},
	'suspensions.begin': {
		input: MezmoEndpointInputSchemas['suspensions.begin'],
		output: MezmoEndpointOutputSchemas['suspensions.begin'],
	},
	'suspensions.confirm': {
		input: MezmoEndpointInputSchemas['suspensions.confirm'],
		output: MezmoEndpointOutputSchemas['suspensions.confirm'],
	},
	'suspensions.resume': {
		input: MezmoEndpointInputSchemas['suspensions.resume'],
		output: MezmoEndpointOutputSchemas['suspensions.resume'],
	},
	'usage.totals': {
		input: MezmoEndpointInputSchemas['usage.totals'],
		output: MezmoEndpointOutputSchemas['usage.totals'],
	},
	'usage.apps.list': {
		input: MezmoEndpointInputSchemas['usage.apps.list'],
		output: MezmoEndpointOutputSchemas['usage.apps.list'],
	},
	'usage.apps.get': {
		input: MezmoEndpointInputSchemas['usage.apps.get'],
		output: MezmoEndpointOutputSchemas['usage.apps.get'],
	},
	'usage.hosts.list': {
		input: MezmoEndpointInputSchemas['usage.hosts.list'],
		output: MezmoEndpointOutputSchemas['usage.hosts.list'],
	},
	'usage.hosts.get': {
		input: MezmoEndpointInputSchemas['usage.hosts.get'],
		output: MezmoEndpointOutputSchemas['usage.hosts.get'],
	},
	'usage.tags.list': {
		input: MezmoEndpointInputSchemas['usage.tags.list'],
		output: MezmoEndpointOutputSchemas['usage.tags.list'],
	},
	'usage.tags.get': {
		input: MezmoEndpointInputSchemas['usage.tags.get'],
		output: MezmoEndpointOutputSchemas['usage.tags.get'],
	},
	'users.list': {
		input: MezmoEndpointInputSchemas['users.list'],
		output: MezmoEndpointOutputSchemas['users.list'],
	},
	'users.create': {
		input: MezmoEndpointInputSchemas['users.create'],
		output: MezmoEndpointOutputSchemas['users.create'],
	},
	'users.get': {
		input: MezmoEndpointInputSchemas['users.get'],
		output: MezmoEndpointOutputSchemas['users.get'],
	},
	'users.update': {
		input: MezmoEndpointInputSchemas['users.update'],
		output: MezmoEndpointOutputSchemas['users.update'],
	},
	'users.delete': {
		input: MezmoEndpointInputSchemas['users.delete'],
		output: MezmoEndpointOutputSchemas['users.delete'],
	},
	'users.replaceRoles': {
		input: MezmoEndpointInputSchemas['users.replaceRoles'],
		output: MezmoEndpointOutputSchemas['users.replaceRoles'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof mezmoEndpointsNested>;

const mezmoEndpointMeta = {
	'accessToken.list': {
		riskLevel: 'read',
		description:
			'Retrieve all access tokens for a user Requires the access_token:read permission.',
	},
	'accessToken.create': {
		riskLevel: 'write',
		description:
			'Create access token Requires the access_token:write permission.',
	},
	'accessToken.update': {
		riskLevel: 'write',
		description:
			'Update an access token Requires the access_token:write permission.',
	},
	'accessToken.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an access token Requires the access_token:write permission.',
	},
	'account.list': {
		riskLevel: 'read',
		description:
			'Retrieve all available platform accounts Requires the account:read permission.',
	},
	'account.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific platform account Requires the account:read permission.',
	},
	'archiving.get': {
		riskLevel: 'read',
		description:
			'Get Archive Configuration Requires the archiving:read permission.',
	},
	'archiving.create': {
		riskLevel: 'write',
		description:
			'Create Archive Configuration Requires the archiving:write permission.',
	},
	'archiving.update': {
		riskLevel: 'write',
		description:
			'Update Archive Configuration Requires the archiving:write permission.',
	},
	'archiving.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Archive Configuration Requires the archiving:manage permission.',
	},
	'board.list': {
		riskLevel: 'read',
		description: 'List Boards Requires the board:read permission.',
	},
	'enterprise.get': {
		riskLevel: 'read',
		description: 'Get an Enterprise and its child Accounts',
	},
	'enterprise.accounts.create': {
		riskLevel: 'write',
		description: 'Create a new Enterprise Child Organization (Account)',
	},
	'enterprise.accounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific child account under an enterprise organization',
	},
	'enterprise.accounts.attach': {
		riskLevel: 'write',
		description: 'Link Child Account',
	},
	'enterprise.accounts.detach': {
		riskLevel: 'destructive',
		description: 'Unlink Child Account',
	},
	'enterprise.pipelines.list': {
		riskLevel: 'read',
		description: 'Get pipelines for all child organizations of an enterprise',
	},
	'enterprise.pipelines.usageMetrics': {
		riskLevel: 'read',
		description:
			'Get pipeline usage metrics for all child organizations of an enterprise',
	},
	'enterprise.pipelines.listNodes': {
		riskLevel: 'read',
		description: 'Get pipeline node types and schemas',
	},
	'exclusions.list': {
		riskLevel: 'read',
		description: 'List Exclusion Rules Requires the exclusion:read permission.',
	},
	'exclusions.create': {
		riskLevel: 'destructive',
		description:
			'Create Exclusion Rule Requires the exclusion:write permission.',
	},
	'exclusions.get': {
		riskLevel: 'read',
		description: 'Get Exclusion Rule Requires the exclusion:read permission.',
	},
	'exclusions.update': {
		riskLevel: 'destructive',
		description:
			'Update Exclusion Rule Requires the exclusion:write permission.',
	},
	'exclusions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Exclusion Rule Requires the exclusion:manage permission.',
	},
	'export.v2': {
		riskLevel: 'read',
		description: 'Export log lines Requires the log:read permission.',
	},
	'indexRateAlert.get': {
		riskLevel: 'read',
		description:
			'Get Index Rate Alert Requires the index_rate_alert:read permission.',
	},
	'indexRateAlert.update': {
		riskLevel: 'write',
		description:
			'Update Index Rate Alert Requires the index_rate_alert:write permission.',
	},
	'investigations.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of AI investigations for the account',
	},
	'investigations.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific AI investigation.',
	},
	'keys.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the keys Requires the ingest_key:manage permission.',
	},
	'keys.create': {
		riskLevel: 'write',
		description: 'Create a new key Requires the ingest_key:manage permission.',
	},
	'keys.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific key Requires the ingest_key:manage permission.',
	},
	'keys.update': {
		riskLevel: 'write',
		description:
			'Update one or more fields of a key resource Requires the ingest_key:manage permission.',
	},
	'keys.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific key Requires the ingest_key:manage permission.',
	},
	'members.list': {
		riskLevel: 'read',
		description: 'Lists all members Requires the user:read permission.',
	},
	'members.create': {
		riskLevel: 'write',
		description: 'Creates a new member Requires the account:manage permission.',
	},
	'members.get': {
		riskLevel: 'read',
		description: 'Retrieve a member Requires the user:read permission.',
	},
	'members.update': {
		riskLevel: 'write',
		description: 'Update a member Requires the account:manage permission.',
	},
	'members.delete': {
		riskLevel: 'destructive',
		description: 'Delete a member Requires the account:manage permission.',
	},
	'parsingTemplates.list': {
		riskLevel: 'read',
		description:
			'List Parsing Templates Requires the custom_parsing:read permission.',
	},
	'parsingTemplates.get': {
		riskLevel: 'read',
		description:
			'Get Parsing Template Requires the custom_parsing:read permission.',
	},
	'roles.permissions': {
		riskLevel: 'read',
		description: 'Retrieve the set of defined permissions',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of roles Requires the role:read permission.',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create a new role Requires the role:write permission.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Get a specific role by its identifier Requires the role:read permission.',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update a single role Requires the role:write permission.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		description: 'Delete a role Requires the role:manage permission.',
	},
	'roles.users': {
		riskLevel: 'read',
		description:
			'Retrieve the users assigned to a role Requires the user:read permission.',
	},
	'screens.list': {
		riskLevel: 'read',
		description: 'List all screens Requires the screen:read permission.',
	},
	'screens.create': {
		riskLevel: 'write',
		description: 'Creates a new screen Requires the screen:write permission.',
	},
	'screens.get': {
		riskLevel: 'read',
		description: 'Retrieve a screen Requires the screen:read permission.',
	},
	'screens.delete': {
		riskLevel: 'destructive',
		description: 'Delete a screen Requires the screen:manage permission.',
	},
	'serviceAccounts.list': {
		riskLevel: 'read',
		description:
			'Retrieve all service accounts Requires the service_account:read permission.',
	},
	'serviceAccounts.create': {
		riskLevel: 'write',
		description:
			'Create a new service account Requires the service_account:write permission.',
	},
	'serviceAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve information about a specific service account Requires the service_account:read permission.',
	},
	'serviceAccounts.update': {
		riskLevel: 'write',
		description:
			'Update a service account with new roles and permissions Requires the service_account:write permission.',
	},
	'serviceAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a service account Requires the service_account:manage permission.',
	},
	'serviceAccounts.roles': {
		riskLevel: 'read',
		description:
			'Retrieve the roles assigned to a service account Requires the role:read permission.',
	},
	'serviceAccounts.rotateKey': {
		riskLevel: 'destructive',
		description:
			'Rotate the access key of a service account Requires the service_account:write permission.',
	},
	'suspensions.getStatus': {
		riskLevel: 'read',
		description: 'Get Ingestion Status Requires the log:read permission.',
	},
	'suspensions.begin': {
		riskLevel: 'write',
		description:
			'Initiate Ingestion Suspension Requires the log:manage permission.',
	},
	'suspensions.confirm': {
		riskLevel: 'destructive',
		description:
			'Confirm Ingestion Suspension Requires the log:manage permission.',
	},
	'suspensions.resume': {
		riskLevel: 'write',
		description: 'Resume Ingestion Requires the log:manage permission.',
	},
	'usage.totals': {
		riskLevel: 'read',
		description:
			'Retrieve account usage totals Requires the log:read permission.',
	},
	'usage.apps.list': {
		riskLevel: 'read',
		description: 'List Usage By App Requires the log:read permission.',
	},
	'usage.apps.get': {
		riskLevel: 'read',
		description: 'Get Usage By App Requires the log:read permission.',
	},
	'usage.hosts.list': {
		riskLevel: 'read',
		description: 'List Usage by Host Requires the log:read permission.',
	},
	'usage.hosts.get': {
		riskLevel: 'read',
		description: 'Get Usage by Host Requires the log:read permission.',
	},
	'usage.tags.list': {
		riskLevel: 'read',
		description: 'List Usage by Tag Requires the log:read permission.',
	},
	'usage.tags.get': {
		riskLevel: 'read',
		description: 'Get Usage by Tag Requires the log:read permission.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of users Requires the user:read permission.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create or join a user Requires the user:manage permission.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user Requires the user:read permission.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Modify a user Requires the user:manage permission.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a user from the account Requires the user:manage permission.',
	},
	'users.replaceRoles': {
		riskLevel: 'write',
		description:
			'Replace the roles assigned to a user Requires the user:manage permission.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mezmoEndpointsNested>;

export const mezmoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

const defaultAuthType: AuthTypes = 'api_key';

export type BaseMezmoPlugin<T extends MezmoPluginOptions> = CorsairPlugin<
	'mezmo',
	typeof MezmoSchema,
	typeof mezmoEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;
export type InternalMezmoPlugin = BaseMezmoPlugin<MezmoPluginOptions>;
export type ExternalMezmoPlugin<T extends MezmoPluginOptions> =
	BaseMezmoPlugin<T>;

export function mezmo<const T extends MezmoPluginOptions>(
	incomingOptions: MezmoPluginOptions & T = {} as MezmoPluginOptions & T,
): ExternalMezmoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtInHandlers } = errorHandlers;
	const { DEFAULT: callerDefault, ...callerHandlers } =
		options.errorHandlers ?? {};
	const orderedErrorHandlers = {
		...callerHandlers,
		...builtInHandlers,
		...callerHandlers,
		DEFAULT: callerDefault ?? builtInDefault,
	};
	return {
		id: 'mezmo',
		authConfig: mezmoAuthConfig,
		schema: MezmoSchema,
		options,
		hooks: options.hooks,
		endpoints: mezmoEndpointsNested,
		webhooks: {},
		endpointMeta: mezmoEndpointMeta,
		endpointSchemas: mezmoEndpointSchemas,
		errorHandlers: orderedErrorHandlers,
		keyBuilder: async (ctx: MezmoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('mezmo', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('mezmo', 'api_key');
			return apiKey;
		},
	} satisfies InternalMezmoPlugin;
}

export {
	MEZMO_OPERATION_IDS,
	MezmoOperationDefinitions,
} from './endpoints/catalog';
export type {
	MezmoEndpointInputs,
	MezmoEndpointOutputs,
	MezmoOperationId,
} from './endpoints/types';
