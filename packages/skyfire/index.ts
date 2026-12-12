import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	Agent,
	AgentApiKeys,
	AgentGroups,
	Directory,
	OrganizationAgents,
	OrganizationUsers,
	SellerServices,
	Tokens,
} from './endpoints';
import type {
	SkyfireEndpointInputs,
	SkyfireEndpointKey,
	SkyfireEndpointOutputs,
} from './endpoints/types';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SkyfireSchema } from './schema';

export type SkyfirePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	sandbox?: boolean;
	hooks?: InternalSkyfirePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof skyfireEndpointsNested>;
};

export type SkyfireContext = CorsairPluginContext<
	typeof SkyfireSchema,
	SkyfirePluginOptions
>;

export type SkyfireKeyBuilderContext = KeyBuilderContext<SkyfirePluginOptions>;

export type SkyfireBoundEndpoints = BindEndpoints<
	typeof skyfireEndpointsNested
>;

type SkyfireEndpoint<K extends keyof SkyfireEndpointOutputs> = CorsairEndpoint<
	SkyfireContext,
	SkyfireEndpointInputs[K],
	SkyfireEndpointOutputs[K]
>;

export type SkyfireEndpoints = {
	[K in SkyfireEndpointKey]: SkyfireEndpoint<K>;
};

const skyfireEndpointsNested = {
	tokens: {
		create: Tokens.create,
		charge: Tokens.charge,
		introspect: Tokens.introspect,
		getCharges: Tokens.getCharges,
	},
	directory: {
		listServices: Directory.listServices,
		listTags: Directory.listTags,
		getService: Directory.getService,
		getServicesByAgent: Directory.getServicesByAgent,
		searchServicesByTags: Directory.searchServicesByTags,
	},
	sellerServices: {
		list: SellerServices.list,
		get: SellerServices.get,
		create: SellerServices.create,
		update: SellerServices.update,
		activate: SellerServices.activate,
		deactivate: SellerServices.deactivate,
	},
	agent: {
		getBalance: Agent.getBalance,
		getSourceIps: Agent.getSourceIps,
		setSourceIps: Agent.setSourceIps,
	},
	organizationUsers: {
		list: OrganizationUsers.list,
		get: OrganizationUsers.get,
		getByEmail: OrganizationUsers.getByEmail,
		create: OrganizationUsers.create,
		activate: OrganizationUsers.activate,
		deactivate: OrganizationUsers.deactivate,
		setPersonalData: OrganizationUsers.setPersonalData,
		createSessionToken: OrganizationUsers.createSessionToken,
	},
	organizationAgents: {
		list: OrganizationAgents.list,
		createBuyer: OrganizationAgents.createBuyer,
		createSeller: OrganizationAgents.createSeller,
		update: OrganizationAgents.update,
	},
	agentApiKeys: {
		list: AgentApiKeys.list,
		create: AgentApiKeys.create,
		activate: AgentApiKeys.activate,
		deactivate: AgentApiKeys.deactivate,
	},
	agentGroups: {
		list: AgentGroups.list,
		get: AgentGroups.get,
		listAgents: AgentGroups.listAgents,
		create: AgentGroups.create,
		update: AgentGroups.update,
		enrollUser: AgentGroups.enrollUser,
		unenrollUser: AgentGroups.unenrollUser,
	},
} as const;

const skyfireWebhooksNested = {} as const;

export const skyfireEndpointSchemas = {
	// Tokens (4)
	'tokens.create': {
		input: SkyfireEndpointInputSchemas.tokensCreate,
		output: SkyfireEndpointOutputSchemas.tokensCreate,
	},
	'tokens.charge': {
		input: SkyfireEndpointInputSchemas.tokensCharge,
		output: SkyfireEndpointOutputSchemas.tokensCharge,
	},
	'tokens.introspect': {
		input: SkyfireEndpointInputSchemas.tokensIntrospect,
		output: SkyfireEndpointOutputSchemas.tokensIntrospect,
	},
	'tokens.getCharges': {
		input: SkyfireEndpointInputSchemas.tokensGetCharges,
		output: SkyfireEndpointOutputSchemas.tokensGetCharges,
	},

	// Directory (5)
	'directory.listServices': {
		input: SkyfireEndpointInputSchemas.directoryListServices,
		output: SkyfireEndpointOutputSchemas.directoryListServices,
	},
	'directory.listTags': {
		input: SkyfireEndpointInputSchemas.directoryListTags,
		output: SkyfireEndpointOutputSchemas.directoryListTags,
	},
	'directory.getService': {
		input: SkyfireEndpointInputSchemas.directoryGetService,
		output: SkyfireEndpointOutputSchemas.directoryGetService,
	},
	'directory.getServicesByAgent': {
		input: SkyfireEndpointInputSchemas.directoryGetServicesByAgent,
		output: SkyfireEndpointOutputSchemas.directoryGetServicesByAgent,
	},
	'directory.searchServicesByTags': {
		input: SkyfireEndpointInputSchemas.directorySearchServicesByTags,
		output: SkyfireEndpointOutputSchemas.directorySearchServicesByTags,
	},

	// Seller Services (6)
	'sellerServices.list': {
		input: SkyfireEndpointInputSchemas.sellerServicesList,
		output: SkyfireEndpointOutputSchemas.sellerServicesList,
	},
	'sellerServices.get': {
		input: SkyfireEndpointInputSchemas.sellerServicesGet,
		output: SkyfireEndpointOutputSchemas.sellerServicesGet,
	},
	'sellerServices.create': {
		input: SkyfireEndpointInputSchemas.sellerServicesCreate,
		output: SkyfireEndpointOutputSchemas.sellerServicesCreate,
	},
	'sellerServices.update': {
		input: SkyfireEndpointInputSchemas.sellerServicesUpdate,
		output: SkyfireEndpointOutputSchemas.sellerServicesUpdate,
	},
	'sellerServices.activate': {
		input: SkyfireEndpointInputSchemas.sellerServicesActivate,
		output: SkyfireEndpointOutputSchemas.sellerServicesActivate,
	},
	'sellerServices.deactivate': {
		input: SkyfireEndpointInputSchemas.sellerServicesDeactivate,
		output: SkyfireEndpointOutputSchemas.sellerServicesDeactivate,
	},

	// Agent (3)
	'agent.getBalance': {
		input: SkyfireEndpointInputSchemas.agentGetBalance,
		output: SkyfireEndpointOutputSchemas.agentGetBalance,
	},
	'agent.getSourceIps': {
		input: SkyfireEndpointInputSchemas.agentGetSourceIps,
		output: SkyfireEndpointOutputSchemas.agentGetSourceIps,
	},
	'agent.setSourceIps': {
		input: SkyfireEndpointInputSchemas.agentSetSourceIps,
		output: SkyfireEndpointOutputSchemas.agentSetSourceIps,
	},

	// Organization Users (8)
	'organizationUsers.list': {
		input: SkyfireEndpointInputSchemas.organizationUsersList,
		output: SkyfireEndpointOutputSchemas.organizationUsersList,
	},
	'organizationUsers.get': {
		input: SkyfireEndpointInputSchemas.organizationUsersGet,
		output: SkyfireEndpointOutputSchemas.organizationUsersGet,
	},
	'organizationUsers.getByEmail': {
		input: SkyfireEndpointInputSchemas.organizationUsersGetByEmail,
		output: SkyfireEndpointOutputSchemas.organizationUsersGetByEmail,
	},
	'organizationUsers.create': {
		input: SkyfireEndpointInputSchemas.organizationUsersCreate,
		output: SkyfireEndpointOutputSchemas.organizationUsersCreate,
	},
	'organizationUsers.activate': {
		input: SkyfireEndpointInputSchemas.organizationUsersActivate,
		output: SkyfireEndpointOutputSchemas.organizationUsersActivate,
	},
	'organizationUsers.deactivate': {
		input: SkyfireEndpointInputSchemas.organizationUsersDeactivate,
		output: SkyfireEndpointOutputSchemas.organizationUsersDeactivate,
	},
	'organizationUsers.setPersonalData': {
		input: SkyfireEndpointInputSchemas.organizationUsersSetPersonalData,
		output: SkyfireEndpointOutputSchemas.organizationUsersSetPersonalData,
	},
	'organizationUsers.createSessionToken': {
		input: SkyfireEndpointInputSchemas.organizationUsersCreateSessionToken,
		output: SkyfireEndpointOutputSchemas.organizationUsersCreateSessionToken,
	},

	// Organization Agents (4)
	'organizationAgents.list': {
		input: SkyfireEndpointInputSchemas.organizationAgentsList,
		output: SkyfireEndpointOutputSchemas.organizationAgentsList,
	},
	'organizationAgents.createBuyer': {
		input: SkyfireEndpointInputSchemas.organizationAgentsCreateBuyer,
		output: SkyfireEndpointOutputSchemas.organizationAgentsCreateBuyer,
	},
	'organizationAgents.createSeller': {
		input: SkyfireEndpointInputSchemas.organizationAgentsCreateSeller,
		output: SkyfireEndpointOutputSchemas.organizationAgentsCreateSeller,
	},
	'organizationAgents.update': {
		input: SkyfireEndpointInputSchemas.organizationAgentsUpdate,
		output: SkyfireEndpointOutputSchemas.organizationAgentsUpdate,
	},

	// Agent API Keys (4)
	'agentApiKeys.list': {
		input: SkyfireEndpointInputSchemas.agentApiKeysList,
		output: SkyfireEndpointOutputSchemas.agentApiKeysList,
	},
	'agentApiKeys.create': {
		input: SkyfireEndpointInputSchemas.agentApiKeysCreate,
		output: SkyfireEndpointOutputSchemas.agentApiKeysCreate,
	},
	'agentApiKeys.activate': {
		input: SkyfireEndpointInputSchemas.agentApiKeysActivate,
		output: SkyfireEndpointOutputSchemas.agentApiKeysActivate,
	},
	'agentApiKeys.deactivate': {
		input: SkyfireEndpointInputSchemas.agentApiKeysDeactivate,
		output: SkyfireEndpointOutputSchemas.agentApiKeysDeactivate,
	},

	// Agent Groups (7)
	'agentGroups.list': {
		input: SkyfireEndpointInputSchemas.agentGroupsList,
		output: SkyfireEndpointOutputSchemas.agentGroupsList,
	},
	'agentGroups.get': {
		input: SkyfireEndpointInputSchemas.agentGroupsGet,
		output: SkyfireEndpointOutputSchemas.agentGroupsGet,
	},
	'agentGroups.listAgents': {
		input: SkyfireEndpointInputSchemas.agentGroupsListAgents,
		output: SkyfireEndpointOutputSchemas.agentGroupsListAgents,
	},
	'agentGroups.create': {
		input: SkyfireEndpointInputSchemas.agentGroupsCreate,
		output: SkyfireEndpointOutputSchemas.agentGroupsCreate,
	},
	'agentGroups.update': {
		input: SkyfireEndpointInputSchemas.agentGroupsUpdate,
		output: SkyfireEndpointOutputSchemas.agentGroupsUpdate,
	},
	'agentGroups.enrollUser': {
		input: SkyfireEndpointInputSchemas.agentGroupsEnrollUser,
		output: SkyfireEndpointOutputSchemas.agentGroupsEnrollUser,
	},
	'agentGroups.unenrollUser': {
		input: SkyfireEndpointInputSchemas.agentGroupsUnenrollUser,
		output: SkyfireEndpointOutputSchemas.agentGroupsUnenrollUser,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof skyfireEndpointsNested
>;

const skyfireWebhookSchemas =
	{} as const satisfies RequiredPluginWebhookSchemas<
		typeof skyfireWebhooksNested
	>;

const skyfireEndpointMeta = {
	// Tokens (4)
	'tokens.create': {
		// pay and kya-pay tokens commit tokenAmount against the buyer's wallet
		riskLevel: 'destructive',
		description:
			'Create a kya, pay, or kya-pay token for an onboarded or external seller as a buyer agent',
	},
	'tokens.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a buyer-issued pay or kya-pay token to collect payment as a seller agent',
	},
	'tokens.introspect': {
		riskLevel: 'read',
		description:
			'Check whether a kya, pay, or kya-pay token is valid and retrieve its remaining balance',
	},
	'tokens.getCharges': {
		riskLevel: 'read',
		description:
			'List paginated charges recorded against a pay or kya-pay token',
	},

	// Directory (5)
	'directory.listServices': {
		riskLevel: 'read',
		description:
			'List all approved and active services in the Skyfire Directory',
	},
	'directory.listTags': {
		riskLevel: 'read',
		description: 'List all tags available for searching directory services',
	},
	'directory.getService': {
		riskLevel: 'read',
		description: 'Get details for a single directory service by service ID',
	},
	'directory.getServicesByAgent': {
		riskLevel: 'read',
		description: 'List directory services belonging to a specific seller agent',
	},
	'directory.searchServicesByTags': {
		riskLevel: 'read',
		description: 'Search directory services matching comma-delimited tags',
	},

	// Seller Services (6)
	'sellerServices.list': {
		riskLevel: 'read',
		description:
			'List all seller services belonging to the authenticated agent',
	},
	'sellerServices.get': {
		riskLevel: 'read',
		description: 'Get details for a single seller service owned by the agent',
	},
	'sellerServices.create': {
		riskLevel: 'write',
		description:
			'Create a new seller service belonging to the authenticated agent',
	},
	'sellerServices.update': {
		riskLevel: 'write',
		description:
			'Update metadata, pricing, terms, or accepted tokens on a seller service',
	},
	'sellerServices.activate': {
		riskLevel: 'write',
		description: 'Activate an approved seller service belonging to the agent',
	},
	'sellerServices.deactivate': {
		riskLevel: 'write',
		description: 'Deactivate a seller service belonging to the agent',
	},

	// Agent (3)
	'agent.getBalance': {
		riskLevel: 'read',
		description:
			'Get available, held, pending charge, and pending deposit wallet balances for the agent',
	},
	'agent.getSourceIps': {
		riskLevel: 'read',
		description: 'Get the configured source IP allowlist for the agent',
	},
	'agent.setSourceIps': {
		riskLevel: 'write',
		description: 'Set the source IP allowlist for the authenticated agent',
	},

	// Organization Users (8)
	'organizationUsers.list': {
		riskLevel: 'read',
		description:
			'List organization users with cursor pagination and optional JSON filter criteria',
	},
	'organizationUsers.get': {
		riskLevel: 'read',
		description: 'Fetch a single organization user by user ID',
	},
	'organizationUsers.getByEmail': {
		riskLevel: 'read',
		description:
			'Fetch a single organization user by exact case-insensitive email address',
	},
	'organizationUsers.create': {
		riskLevel: 'write',
		description:
			'Create an organization user with a buyer agent, wallet, and API key (and admin key if ADMIN)',
	},
	'organizationUsers.activate': {
		riskLevel: 'write',
		description: 'Reactivate a deactivated organization user and their agents',
	},
	'organizationUsers.deactivate': {
		riskLevel: 'write',
		description:
			'Deactivate an organization user and revoke access for their agents',
	},
	'organizationUsers.setPersonalData': {
		riskLevel: 'write',
		description:
			'Set verified personal identity data for an active organization user',
	},
	'organizationUsers.createSessionToken': {
		riskLevel: 'write',
		description:
			'Create a short-lived 5-minute session token for a user in the organization',
	},

	// Organization Agents (4)
	'organizationAgents.list': {
		riskLevel: 'read',
		description:
			'List an organization user’s agents and their enrolled payment cards',
	},
	'organizationAgents.createBuyer': {
		riskLevel: 'write',
		description:
			'Create an ungrouped buyer agent with a wallet and initial API key for an organization user',
	},
	'organizationAgents.createSeller': {
		riskLevel: 'write',
		description:
			'Create a seller agent with a wallet and initial API key for an organization user',
	},
	'organizationAgents.update': {
		riskLevel: 'write',
		description:
			'Rename, deactivate, or reactivate an ungrouped agent owned by an organization user',
	},

	// Agent API Keys (4)
	'agentApiKeys.list': {
		riskLevel: 'read',
		description:
			'List active and inactive API keys for an organization user’s agent with cursor pagination',
	},
	'agentApiKeys.create': {
		riskLevel: 'write',
		description: 'Create a new API key for an active organization user agent',
	},
	'agentApiKeys.activate': {
		riskLevel: 'write',
		description:
			'Re-enable a deactivated API key for an organization user agent',
	},
	'agentApiKeys.deactivate': {
		riskLevel: 'write',
		description:
			'Disable an API key for an organization user agent without deleting it',
	},

	// Agent Groups (7)
	'agentGroups.list': {
		riskLevel: 'read',
		description:
			'List organization agent groups with optional inactive filter and cursor pagination',
	},
	'agentGroups.get': {
		riskLevel: 'read',
		description: 'Fetch a single organization agent group by ID',
	},
	'agentGroups.listAgents': {
		riskLevel: 'read',
		description:
			'List enrolled (and optionally unenrolled) user agent instances in an agent group',
	},
	'agentGroups.create': {
		riskLevel: 'write',
		description: 'Create a new active agent group in the organization',
	},
	'agentGroups.update': {
		riskLevel: 'write',
		description:
			'Rename, update description, pause, or reactivate an organization agent group',
	},
	'agentGroups.enrollUser': {
		riskLevel: 'write',
		description:
			'Enroll an organization user in an agent group, minting a buyer agent instance and API key',
	},
	'agentGroups.unenrollUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unenroll a user from an agent group, permanently deactivating the instance agent and removing its cards',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof skyfireEndpointsNested>;

const defaultAuthType = 'api_key' satisfies AuthTypes;

export const skyfireAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseSkyfirePlugin<T extends SkyfirePluginOptions> = CorsairPlugin<
	'skyfire',
	typeof SkyfireSchema,
	typeof skyfireEndpointsNested,
	typeof skyfireWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSkyfirePlugin = BaseSkyfirePlugin<SkyfirePluginOptions>;

export type ExternalSkyfirePlugin<T extends SkyfirePluginOptions> =
	BaseSkyfirePlugin<T>;

export function skyfire<const T extends SkyfirePluginOptions>(
	incomingOptions: T,
): ExternalSkyfirePlugin<T>;
export function skyfire(
	incomingOptions?: SkyfirePluginOptions,
): ExternalSkyfirePlugin<SkyfirePluginOptions>;
export function skyfire(
	incomingOptions: SkyfirePluginOptions = {},
): InternalSkyfirePlugin {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'skyfire',
		authConfig: skyfireAuthConfig,
		schema: SkyfireSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: skyfireEndpointsNested,
		webhooks: skyfireWebhooksNested,
		endpointMeta: skyfireEndpointMeta,
		endpointSchemas: skyfireEndpointSchemas,
		webhookSchemas: skyfireWebhookSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: SkyfireKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}
			if (source === 'endpoint') {
				if (!ctx.keys) {
					throw new AuthMissingError('skyfire', 'api_key');
				}
				try {
					const key = await ctx.keys.get_api_key();
					if (key) return key;
				} catch (error) {
					if (
						error instanceof AuthMissingError ||
						(error instanceof Error && /no dek found/i.test(error.message))
					) {
						throw new AuthMissingError('skyfire', 'api_key');
					}
					throw error;
				}
			}
			throw new AuthMissingError('skyfire', 'api_key');
		},
	} satisfies InternalSkyfirePlugin;
}

export type {
	SkyfireEndpointInputs,
	SkyfireEndpointOutputs,
} from './endpoints/types';
export { SkyfireSchema } from './schema';
