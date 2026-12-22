import type { z } from 'zod';
import * as agent from './schemas/agent';
import * as agentApiKeys from './schemas/agent-api-keys';
import * as agentGroups from './schemas/agent-groups';
import * as directory from './schemas/directory';
import * as organizationAgents from './schemas/organization-agents';
import * as organizationUsers from './schemas/organization-users';
import * as sellerServices from './schemas/seller-services';
import * as tokens from './schemas/tokens';

export * from './schemas/agent';
export * from './schemas/agent-api-keys';
export * from './schemas/agent-groups';
export * from './schemas/common';
export * from './schemas/directory';
export * from './schemas/organization-agents';
export * from './schemas/organization-users';
export * from './schemas/seller-services';
export * from './schemas/tokens';

export const SkyfireEndpointInputSchemas = {
	// Tokens (4)
	tokensCreate: tokens.TokensCreateInputSchema,
	tokensCharge: tokens.TokensChargeInputSchema,
	tokensIntrospect: tokens.TokensIntrospectInputSchema,
	tokensGetCharges: tokens.TokensGetChargesInputSchema,

	// Directory (5)
	directoryListServices: directory.DirectoryListServicesInputSchema,
	directoryListTags: directory.DirectoryListTagsInputSchema,
	directoryGetService: directory.DirectoryGetServiceInputSchema,
	directoryGetServicesByAgent: directory.DirectoryGetServicesByAgentInputSchema,
	directorySearchServicesByTags:
		directory.DirectorySearchServicesByTagsInputSchema,

	// Seller Services (6)
	sellerServicesList: sellerServices.SellerServicesListInputSchema,
	sellerServicesGet: sellerServices.SellerServiceIdInputSchema,
	sellerServicesCreate: sellerServices.SellerServicesCreateInputSchema,
	sellerServicesUpdate: sellerServices.SellerServicesUpdateInputSchema,
	sellerServicesActivate: sellerServices.SellerServiceIdInputSchema,
	sellerServicesDeactivate: sellerServices.SellerServiceIdInputSchema,

	// Agent (3)
	agentGetBalance: agent.AgentGetBalanceInputSchema,
	agentGetSourceIps: agent.AgentGetSourceIpsInputSchema,
	agentSetSourceIps: agent.AgentSetSourceIpsInputSchema,

	// Organization Users (8)
	organizationUsersList: organizationUsers.OrganizationUsersListInputSchema,
	organizationUsersGet: organizationUsers.OrganizationUserIdInputSchema,
	organizationUsersGetByEmail:
		organizationUsers.OrganizationUsersGetByEmailInputSchema,
	organizationUsersCreate: organizationUsers.OrganizationUsersCreateInputSchema,
	organizationUsersActivate: organizationUsers.OrganizationUserIdInputSchema,
	organizationUsersDeactivate: organizationUsers.OrganizationUserIdInputSchema,
	organizationUsersSetPersonalData:
		organizationUsers.OrganizationUsersSetPersonalDataInputSchema,
	organizationUsersCreateSessionToken:
		organizationUsers.OrganizationUserIdInputSchema,

	// Organization Agents (4)
	organizationAgentsList: organizationAgents.OrganizationAgentsListInputSchema,
	organizationAgentsCreateBuyer:
		organizationAgents.OrganizationAgentsCreateInputSchema,
	organizationAgentsCreateSeller:
		organizationAgents.OrganizationAgentsCreateInputSchema,
	organizationAgentsUpdate:
		organizationAgents.OrganizationAgentsUpdateInputSchema,

	// Agent API Keys (4)
	agentApiKeysList: agentApiKeys.AgentApiKeysListInputSchema,
	agentApiKeysCreate: agentApiKeys.AgentApiKeysCreateInputSchema,
	agentApiKeysActivate: agentApiKeys.AgentApiKeyIdInputSchema,
	agentApiKeysDeactivate: agentApiKeys.AgentApiKeyIdInputSchema,

	// Agent Groups (7)
	agentGroupsList: agentGroups.AgentGroupsListInputSchema,
	agentGroupsGet: agentGroups.AgentGroupIdInputSchema,
	agentGroupsListAgents: agentGroups.AgentGroupsListAgentsInputSchema,
	agentGroupsCreate: agentGroups.AgentGroupsCreateInputSchema,
	agentGroupsUpdate: agentGroups.AgentGroupsUpdateInputSchema,
	agentGroupsEnrollUser: agentGroups.AgentGroupsEnrollmentInputSchema,
	agentGroupsUnenrollUser: agentGroups.AgentGroupsEnrollmentInputSchema,
} as const;

export const SkyfireEndpointOutputSchemas = {
	// Tokens (4)
	tokensCreate: tokens.TokensCreateOutputSchema,
	tokensCharge: tokens.TokensChargeOutputSchema,
	tokensIntrospect: tokens.TokensIntrospectOutputSchema,
	tokensGetCharges: tokens.TokensGetChargesOutputSchema,

	// Directory (5)
	directoryListServices: directory.DirectoryListServicesOutputSchema,
	directoryListTags: directory.DirectoryListTagsOutputSchema,
	directoryGetService: directory.DirectoryGetServiceOutputSchema,
	directoryGetServicesByAgent:
		directory.DirectoryGetServicesByAgentOutputSchema,
	directorySearchServicesByTags:
		directory.DirectorySearchServicesByTagsOutputSchema,

	// Seller Services (6)
	sellerServicesList: sellerServices.SellerServicesListOutputSchema,
	sellerServicesGet: sellerServices.SellerServicesGetOutputSchema,
	sellerServicesCreate: sellerServices.SellerServicesCreateOutputSchema,
	sellerServicesUpdate: sellerServices.VoidOutputSchema,
	sellerServicesActivate: sellerServices.VoidOutputSchema,
	sellerServicesDeactivate: sellerServices.VoidOutputSchema,

	// Agent (3)
	agentGetBalance: agent.AgentGetBalanceOutputSchema,
	agentGetSourceIps: agent.AgentGetSourceIpsOutputSchema,
	agentSetSourceIps: agent.AgentSetSourceIpsOutputSchema,

	// Organization Users (8)
	organizationUsersList: organizationUsers.OrganizationUsersListOutputSchema,
	organizationUsersGet: organizationUsers.OrganizationUserSchema,
	organizationUsersGetByEmail: organizationUsers.OrganizationUserSchema,
	organizationUsersCreate:
		organizationUsers.OrganizationUsersCreateOutputSchema,
	organizationUsersActivate: sellerServices.VoidOutputSchema,
	organizationUsersDeactivate: sellerServices.VoidOutputSchema,
	organizationUsersSetPersonalData: sellerServices.VoidOutputSchema,
	organizationUsersCreateSessionToken:
		organizationUsers.OrganizationUsersCreateSessionTokenOutputSchema,

	// Organization Agents (4)
	organizationAgentsList: organizationAgents.OrganizationAgentsListOutputSchema,
	organizationAgentsCreateBuyer:
		organizationAgents.OrganizationAgentsCreateOutputSchema,
	organizationAgentsCreateSeller:
		organizationAgents.OrganizationAgentsCreateOutputSchema,
	organizationAgentsUpdate: sellerServices.VoidOutputSchema,

	// Agent API Keys (4)
	agentApiKeysList: agentApiKeys.AgentApiKeysListOutputSchema,
	agentApiKeysCreate: agentApiKeys.AgentApiKeysCreateOutputSchema,
	agentApiKeysActivate: sellerServices.VoidOutputSchema,
	agentApiKeysDeactivate: sellerServices.VoidOutputSchema,

	// Agent Groups (7)
	agentGroupsList: agentGroups.AgentGroupsListOutputSchema,
	agentGroupsGet: agentGroups.AgentGroupSchema,
	agentGroupsListAgents: agentGroups.AgentGroupsListAgentsOutputSchema,
	agentGroupsCreate: agentGroups.AgentGroupSchema,
	agentGroupsUpdate: agentGroups.AgentGroupSchema,
	agentGroupsEnrollUser: agentGroups.AgentGroupsEnrollOutputSchema,
	agentGroupsUnenrollUser: sellerServices.VoidOutputSchema,
} as const;

export type SkyfireEndpointKey = keyof typeof SkyfireEndpointInputSchemas;

export type SkyfireEndpointInputs = {
	[K in SkyfireEndpointKey]: z.infer<(typeof SkyfireEndpointInputSchemas)[K]>;
};

export type SkyfireEndpointOutputs = {
	[K in SkyfireEndpointKey]: z.infer<(typeof SkyfireEndpointOutputSchemas)[K]>;
};
