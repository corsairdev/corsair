// Generated with endpoints/operation-types.ts from Lumos's OpenAPI spec:
// one entry per operation in lumos-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { lumosSchemaEntry } from './openapi-schema';
import { createLumosOperation as op } from './operations';

export const lumosEndpointsNested = {
	accessPolicies: {
		create: op('accessPolicies.create'),
		createDraft: op('accessPolicies.createDraft'),
		delete: op('accessPolicies.delete'),
		deleteDraft: op('accessPolicies.deleteDraft'),
		get: op('accessPolicies.get'),
		getDraft: op('accessPolicies.getDraft'),
		list: op('accessPolicies.list'),
		patchDraft: op('accessPolicies.patchDraft'),
		publishAccessPolicyDraft: op('accessPolicies.publishAccessPolicyDraft'),
		update: op('accessPolicies.update'),
	},
	accessRequests: {
		cancel: op('accessRequests.cancel'),
		create: op('accessRequests.create'),
		get: op('accessRequests.get'),
		list: op('accessRequests.list'),
	},
	accessReviews: {
		addAppsToAccessReview: op('accessReviews.addAppsToAccessReview'),
		assignReviewers: op('accessReviews.assignReviewers'),
		create: op('accessReviews.create'),
		delete: op('accessReviews.delete'),
		deleteApp: op('accessReviews.deleteApp'),
		get: op('accessReviews.get'),
		getSubject: op('accessReviews.getSubject'),
		launchAppReview: op('accessReviews.launchAppReview'),
		list: op('accessReviews.list'),
		listScopeFilters: op('accessReviews.listScopeFilters'),
		listSubjectFilterValues: op('accessReviews.listSubjectFilterValues'),
		listSubjectFilters: op('accessReviews.listSubjectFilters'),
		listSubjects: op('accessReviews.listSubjects'),
		syncAppReview: op('accessReviews.syncAppReview'),
		unassignReviewers: op('accessReviews.unassignReviewers'),
		update: op('accessReviews.update'),
	},
	accounts: {
		listAccountEntitlements: op('accounts.listAccountEntitlements'),
		listAccounts: op('accounts.listAccounts'),
		uploadAccounts: op('accounts.uploadAccounts'),
	},
	activityLogs: {
		list: op('activityLogs.list'),
	},
	appCategories: {
		listAppCategories: op('appCategories.listAppCategories'),
	},
	apps: {
		create: op('apps.create'),
		delete: op('apps.delete'),
		disconnect: op('apps.disconnect'),
		get: op('apps.get'),
		getAdmins: op('apps.getAdmins'),
		getAppApprovalWorkflow: op('apps.getAppApprovalWorkflow'),
		getAppDeprovisioningWorkflow: op('apps.getAppDeprovisioningWorkflow'),
		getAppProvisioningWorkflow: op('apps.getAppProvisioningWorkflow'),
		getStoreCatalog: op('apps.getStoreCatalog'),
		getStoreSettings: op('apps.getStoreSettings'),
		ignore: op('apps.ignore'),
		list: op('apps.list'),
		listAppEntitlements: op('apps.listAppEntitlements'),
		listAppScopeFilters: op('apps.listAppScopeFilters'),
		listEntitlementCatalog: op('apps.listEntitlementCatalog'),
		patchStoreSettings: op('apps.patchStoreSettings'),
		restore: op('apps.restore'),
		setAdmins: op('apps.setAdmins'),
		setAppApprovalWorkflow: op('apps.setAppApprovalWorkflow'),
		setAppDeprovisioningWorkflow: op('apps.setAppDeprovisioningWorkflow'),
		setAppProvisioningWorkflow: op('apps.setAppProvisioningWorkflow'),
		triggerAppSync: op('apps.triggerAppSync'),
		update: op('apps.update'),
	},
	customAttributeDefinitions: {
		getCustomAttributeDefinition: op(
			'customAttributeDefinitions.getCustomAttributeDefinition',
		),
		listCustomAttributeDefinitionConfigs: op(
			'customAttributeDefinitions.listCustomAttributeDefinitionConfigs',
		),
		listCustomAttributeDefinitions: op(
			'customAttributeDefinitions.listCustomAttributeDefinitions',
		),
	},
	entitlements: {
		createEntitlement: op('entitlements.createEntitlement'),
		deleteEntitlement: op('entitlements.deleteEntitlement'),
		deleteEntitlementApprovalWorkflowOverride: op(
			'entitlements.deleteEntitlementApprovalWorkflowOverride',
		),
		getEntitlement: op('entitlements.getEntitlement'),
		getEntitlementAppStoreSettings: op(
			'entitlements.getEntitlementAppStoreSettings',
		),
		getEntitlementApprovalWorkflowOverride: op(
			'entitlements.getEntitlementApprovalWorkflowOverride',
		),
		getEntitlementDeprovisioningWorkflow: op(
			'entitlements.getEntitlementDeprovisioningWorkflow',
		),
		getEntitlementProvisioningWorkflow: op(
			'entitlements.getEntitlementProvisioningWorkflow',
		),
		listEntitlementAccounts: op('entitlements.listEntitlementAccounts'),
		listEntitlements: op('entitlements.listEntitlements'),
		setEntitlementApprovalWorkflowOverride: op(
			'entitlements.setEntitlementApprovalWorkflowOverride',
		),
		setEntitlementDeprovisioningWorkflow: op(
			'entitlements.setEntitlementDeprovisioningWorkflow',
		),
		setEntitlementProvisioningWorkflow: op(
			'entitlements.setEntitlementProvisioningWorkflow',
		),
		updateEntitlement: op('entitlements.updateEntitlement'),
		updateEntitlementAppStoreSettings: op(
			'entitlements.updateEntitlementAppStoreSettings',
		),
	},
	groups: {
		getGroup: op('groups.getGroup'),
		listGroupMembers: op('groups.listGroupMembers'),
		listGroups: op('groups.listGroups'),
	},
	identityEvents: {
		list: op('identityEvents.list'),
	},
	inlineWebhooks: {
		listInlineWebhooks: op('inlineWebhooks.listInlineWebhooks'),
	},
	integrations: {
		getIntegration: op('integrations.getIntegration'),
		getIntegrationConnectionSchema: op(
			'integrations.getIntegrationConnectionSchema',
		),
		listIntegrations: op('integrations.listIntegrations'),
	},
	knowledge: {
		createKnowledgeContext: op('knowledge.createKnowledgeContext'),
		createSkill: op('knowledge.createSkill'),
		deleteKnowledgeContext: op('knowledge.deleteKnowledgeContext'),
		getKnowledgeContext: op('knowledge.getKnowledgeContext'),
		getSkill: op('knowledge.getSkill'),
		listKnowledgeContext: op('knowledge.listKnowledgeContext'),
		listSkills: op('knowledge.listSkills'),
		putSkillFile: op('knowledge.putSkillFile'),
		updateKnowledgeContext: op('knowledge.updateKnowledgeContext'),
	},
	meta: {
		get: op('meta.get'),
	},
	offboardings: {
		cancel: op('offboardings.cancel'),
		create: op('offboardings.create'),
		get: op('offboardings.get'),
		list: op('offboardings.list'),
	},
	operations: {
		getOperation: op('operations.getOperation'),
	},
	preApprovalRules: {
		createPreApprovalRule: op('preApprovalRules.createPreApprovalRule'),
		deletePreApprovalRule: op('preApprovalRules.deletePreApprovalRule'),
		getPreApprovalRule: op('preApprovalRules.getPreApprovalRule'),
		listPreApprovalRules: op('preApprovalRules.listPreApprovalRules'),
		updatePreApprovalRule: op('preApprovalRules.updatePreApprovalRule'),
	},
	tasks: {
		completeTask: op('tasks.completeTask'),
		createTaskComment: op('tasks.createTaskComment'),
		dismissTask: op('tasks.dismissTask'),
		getTask: op('tasks.getTask'),
		listTaskActions: op('tasks.listTaskActions'),
		listTasks: op('tasks.listTasks'),
		performTaskAction: op('tasks.performTaskAction'),
		reassignTask: op('tasks.reassignTask'),
	},
	users: {
		addUserRole: op('users.addUserRole'),
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
		listAccounts: op('users.listAccounts'),
		listUserRoles: op('users.listUserRoles'),
		removeUserRole: op('users.removeUserRole'),
	},
	workflowSteps: {
		listWorkflowSteps: op('workflowSteps.listWorkflowSteps'),
	},
	workflows: {
		createWorkflow: op('workflows.createWorkflow'),
		deleteWorkflow: op('workflows.deleteWorkflow'),
		getWorkflow: op('workflows.getWorkflow'),
		listWorkflows: op('workflows.listWorkflows'),
		updateWorkflow: op('workflows.updateWorkflow'),
	},
} as const;

export const lumosEndpointSchemas = {
	'accessPolicies.create': lumosSchemaEntry('accessPolicies.create'),
	'accessPolicies.createDraft': lumosSchemaEntry('accessPolicies.createDraft'),
	'accessPolicies.delete': lumosSchemaEntry('accessPolicies.delete'),
	'accessPolicies.deleteDraft': lumosSchemaEntry('accessPolicies.deleteDraft'),
	'accessPolicies.get': lumosSchemaEntry('accessPolicies.get'),
	'accessPolicies.getDraft': lumosSchemaEntry('accessPolicies.getDraft'),
	'accessPolicies.list': lumosSchemaEntry('accessPolicies.list'),
	'accessPolicies.patchDraft': lumosSchemaEntry('accessPolicies.patchDraft'),
	'accessPolicies.publishAccessPolicyDraft': lumosSchemaEntry(
		'accessPolicies.publishAccessPolicyDraft',
	),
	'accessPolicies.update': lumosSchemaEntry('accessPolicies.update'),
	'accessRequests.cancel': lumosSchemaEntry('accessRequests.cancel'),
	'accessRequests.create': lumosSchemaEntry('accessRequests.create'),
	'accessRequests.get': lumosSchemaEntry('accessRequests.get'),
	'accessRequests.list': lumosSchemaEntry('accessRequests.list'),
	'accessReviews.addAppsToAccessReview': lumosSchemaEntry(
		'accessReviews.addAppsToAccessReview',
	),
	'accessReviews.assignReviewers': lumosSchemaEntry(
		'accessReviews.assignReviewers',
	),
	'accessReviews.create': lumosSchemaEntry('accessReviews.create'),
	'accessReviews.delete': lumosSchemaEntry('accessReviews.delete'),
	'accessReviews.deleteApp': lumosSchemaEntry('accessReviews.deleteApp'),
	'accessReviews.get': lumosSchemaEntry('accessReviews.get'),
	'accessReviews.getSubject': lumosSchemaEntry('accessReviews.getSubject'),
	'accessReviews.launchAppReview': lumosSchemaEntry(
		'accessReviews.launchAppReview',
	),
	'accessReviews.list': lumosSchemaEntry('accessReviews.list'),
	'accessReviews.listScopeFilters': lumosSchemaEntry(
		'accessReviews.listScopeFilters',
	),
	'accessReviews.listSubjectFilterValues': lumosSchemaEntry(
		'accessReviews.listSubjectFilterValues',
	),
	'accessReviews.listSubjectFilters': lumosSchemaEntry(
		'accessReviews.listSubjectFilters',
	),
	'accessReviews.listSubjects': lumosSchemaEntry('accessReviews.listSubjects'),
	'accessReviews.syncAppReview': lumosSchemaEntry(
		'accessReviews.syncAppReview',
	),
	'accessReviews.unassignReviewers': lumosSchemaEntry(
		'accessReviews.unassignReviewers',
	),
	'accessReviews.update': lumosSchemaEntry('accessReviews.update'),
	'accounts.listAccountEntitlements': lumosSchemaEntry(
		'accounts.listAccountEntitlements',
	),
	'accounts.listAccounts': lumosSchemaEntry('accounts.listAccounts'),
	'accounts.uploadAccounts': lumosSchemaEntry('accounts.uploadAccounts'),
	'activityLogs.list': lumosSchemaEntry('activityLogs.list'),
	'appCategories.listAppCategories': lumosSchemaEntry(
		'appCategories.listAppCategories',
	),
	'apps.create': lumosSchemaEntry('apps.create'),
	'apps.delete': lumosSchemaEntry('apps.delete'),
	'apps.disconnect': lumosSchemaEntry('apps.disconnect'),
	'apps.get': lumosSchemaEntry('apps.get'),
	'apps.getAdmins': lumosSchemaEntry('apps.getAdmins'),
	'apps.getAppApprovalWorkflow': lumosSchemaEntry(
		'apps.getAppApprovalWorkflow',
	),
	'apps.getAppDeprovisioningWorkflow': lumosSchemaEntry(
		'apps.getAppDeprovisioningWorkflow',
	),
	'apps.getAppProvisioningWorkflow': lumosSchemaEntry(
		'apps.getAppProvisioningWorkflow',
	),
	'apps.getStoreCatalog': lumosSchemaEntry('apps.getStoreCatalog'),
	'apps.getStoreSettings': lumosSchemaEntry('apps.getStoreSettings'),
	'apps.ignore': lumosSchemaEntry('apps.ignore'),
	'apps.list': lumosSchemaEntry('apps.list'),
	'apps.listAppEntitlements': lumosSchemaEntry('apps.listAppEntitlements'),
	'apps.listAppScopeFilters': lumosSchemaEntry('apps.listAppScopeFilters'),
	'apps.listEntitlementCatalog': lumosSchemaEntry(
		'apps.listEntitlementCatalog',
	),
	'apps.patchStoreSettings': lumosSchemaEntry('apps.patchStoreSettings'),
	'apps.restore': lumosSchemaEntry('apps.restore'),
	'apps.setAdmins': lumosSchemaEntry('apps.setAdmins'),
	'apps.setAppApprovalWorkflow': lumosSchemaEntry(
		'apps.setAppApprovalWorkflow',
	),
	'apps.setAppDeprovisioningWorkflow': lumosSchemaEntry(
		'apps.setAppDeprovisioningWorkflow',
	),
	'apps.setAppProvisioningWorkflow': lumosSchemaEntry(
		'apps.setAppProvisioningWorkflow',
	),
	'apps.triggerAppSync': lumosSchemaEntry('apps.triggerAppSync'),
	'apps.update': lumosSchemaEntry('apps.update'),
	'customAttributeDefinitions.getCustomAttributeDefinition': lumosSchemaEntry(
		'customAttributeDefinitions.getCustomAttributeDefinition',
	),
	'customAttributeDefinitions.listCustomAttributeDefinitionConfigs':
		lumosSchemaEntry(
			'customAttributeDefinitions.listCustomAttributeDefinitionConfigs',
		),
	'customAttributeDefinitions.listCustomAttributeDefinitions': lumosSchemaEntry(
		'customAttributeDefinitions.listCustomAttributeDefinitions',
	),
	'entitlements.createEntitlement': lumosSchemaEntry(
		'entitlements.createEntitlement',
	),
	'entitlements.deleteEntitlement': lumosSchemaEntry(
		'entitlements.deleteEntitlement',
	),
	'entitlements.deleteEntitlementApprovalWorkflowOverride': lumosSchemaEntry(
		'entitlements.deleteEntitlementApprovalWorkflowOverride',
	),
	'entitlements.getEntitlement': lumosSchemaEntry(
		'entitlements.getEntitlement',
	),
	'entitlements.getEntitlementAppStoreSettings': lumosSchemaEntry(
		'entitlements.getEntitlementAppStoreSettings',
	),
	'entitlements.getEntitlementApprovalWorkflowOverride': lumosSchemaEntry(
		'entitlements.getEntitlementApprovalWorkflowOverride',
	),
	'entitlements.getEntitlementDeprovisioningWorkflow': lumosSchemaEntry(
		'entitlements.getEntitlementDeprovisioningWorkflow',
	),
	'entitlements.getEntitlementProvisioningWorkflow': lumosSchemaEntry(
		'entitlements.getEntitlementProvisioningWorkflow',
	),
	'entitlements.listEntitlementAccounts': lumosSchemaEntry(
		'entitlements.listEntitlementAccounts',
	),
	'entitlements.listEntitlements': lumosSchemaEntry(
		'entitlements.listEntitlements',
	),
	'entitlements.setEntitlementApprovalWorkflowOverride': lumosSchemaEntry(
		'entitlements.setEntitlementApprovalWorkflowOverride',
	),
	'entitlements.setEntitlementDeprovisioningWorkflow': lumosSchemaEntry(
		'entitlements.setEntitlementDeprovisioningWorkflow',
	),
	'entitlements.setEntitlementProvisioningWorkflow': lumosSchemaEntry(
		'entitlements.setEntitlementProvisioningWorkflow',
	),
	'entitlements.updateEntitlement': lumosSchemaEntry(
		'entitlements.updateEntitlement',
	),
	'entitlements.updateEntitlementAppStoreSettings': lumosSchemaEntry(
		'entitlements.updateEntitlementAppStoreSettings',
	),
	'groups.getGroup': lumosSchemaEntry('groups.getGroup'),
	'groups.listGroupMembers': lumosSchemaEntry('groups.listGroupMembers'),
	'groups.listGroups': lumosSchemaEntry('groups.listGroups'),
	'identityEvents.list': lumosSchemaEntry('identityEvents.list'),
	'inlineWebhooks.listInlineWebhooks': lumosSchemaEntry(
		'inlineWebhooks.listInlineWebhooks',
	),
	'integrations.getIntegration': lumosSchemaEntry(
		'integrations.getIntegration',
	),
	'integrations.getIntegrationConnectionSchema': lumosSchemaEntry(
		'integrations.getIntegrationConnectionSchema',
	),
	'integrations.listIntegrations': lumosSchemaEntry(
		'integrations.listIntegrations',
	),
	'knowledge.createKnowledgeContext': lumosSchemaEntry(
		'knowledge.createKnowledgeContext',
	),
	'knowledge.createSkill': lumosSchemaEntry('knowledge.createSkill'),
	'knowledge.deleteKnowledgeContext': lumosSchemaEntry(
		'knowledge.deleteKnowledgeContext',
	),
	'knowledge.getKnowledgeContext': lumosSchemaEntry(
		'knowledge.getKnowledgeContext',
	),
	'knowledge.getSkill': lumosSchemaEntry('knowledge.getSkill'),
	'knowledge.listKnowledgeContext': lumosSchemaEntry(
		'knowledge.listKnowledgeContext',
	),
	'knowledge.listSkills': lumosSchemaEntry('knowledge.listSkills'),
	'knowledge.putSkillFile': lumosSchemaEntry('knowledge.putSkillFile'),
	'knowledge.updateKnowledgeContext': lumosSchemaEntry(
		'knowledge.updateKnowledgeContext',
	),
	'meta.get': lumosSchemaEntry('meta.get'),
	'offboardings.cancel': lumosSchemaEntry('offboardings.cancel'),
	'offboardings.create': lumosSchemaEntry('offboardings.create'),
	'offboardings.get': lumosSchemaEntry('offboardings.get'),
	'offboardings.list': lumosSchemaEntry('offboardings.list'),
	'operations.getOperation': lumosSchemaEntry('operations.getOperation'),
	'preApprovalRules.createPreApprovalRule': lumosSchemaEntry(
		'preApprovalRules.createPreApprovalRule',
	),
	'preApprovalRules.deletePreApprovalRule': lumosSchemaEntry(
		'preApprovalRules.deletePreApprovalRule',
	),
	'preApprovalRules.getPreApprovalRule': lumosSchemaEntry(
		'preApprovalRules.getPreApprovalRule',
	),
	'preApprovalRules.listPreApprovalRules': lumosSchemaEntry(
		'preApprovalRules.listPreApprovalRules',
	),
	'preApprovalRules.updatePreApprovalRule': lumosSchemaEntry(
		'preApprovalRules.updatePreApprovalRule',
	),
	'tasks.completeTask': lumosSchemaEntry('tasks.completeTask'),
	'tasks.createTaskComment': lumosSchemaEntry('tasks.createTaskComment'),
	'tasks.dismissTask': lumosSchemaEntry('tasks.dismissTask'),
	'tasks.getTask': lumosSchemaEntry('tasks.getTask'),
	'tasks.listTaskActions': lumosSchemaEntry('tasks.listTaskActions'),
	'tasks.listTasks': lumosSchemaEntry('tasks.listTasks'),
	'tasks.performTaskAction': lumosSchemaEntry('tasks.performTaskAction'),
	'tasks.reassignTask': lumosSchemaEntry('tasks.reassignTask'),
	'users.addUserRole': lumosSchemaEntry('users.addUserRole'),
	'users.get': lumosSchemaEntry('users.get'),
	'users.getCurrent': lumosSchemaEntry('users.getCurrent'),
	'users.list': lumosSchemaEntry('users.list'),
	'users.listAccounts': lumosSchemaEntry('users.listAccounts'),
	'users.listUserRoles': lumosSchemaEntry('users.listUserRoles'),
	'users.removeUserRole': lumosSchemaEntry('users.removeUserRole'),
	'workflowSteps.listWorkflowSteps': lumosSchemaEntry(
		'workflowSteps.listWorkflowSteps',
	),
	'workflows.createWorkflow': lumosSchemaEntry('workflows.createWorkflow'),
	'workflows.deleteWorkflow': lumosSchemaEntry('workflows.deleteWorkflow'),
	'workflows.getWorkflow': lumosSchemaEntry('workflows.getWorkflow'),
	'workflows.listWorkflows': lumosSchemaEntry('workflows.listWorkflows'),
	'workflows.updateWorkflow': lumosSchemaEntry('workflows.updateWorkflow'),
} satisfies RequiredPluginEndpointSchemas<typeof lumosEndpointsNested>;

export const lumosEndpointMeta = {
	'accessPolicies.create': {
		riskLevel: 'destructive',
		description:
			"Create an access policy. Returns 201 with the created policy. Grant entitlements by Entitlement UUID under `apps[].entitlements`, or leave them out to grant access to the app itself. Send `is_everyone_condition: true` for a policy that applies to everyone, or an `access_condition` for one that doesn't; sending both returns 400. The everyone condition a read returns in `access_condition` counts as `is_everyone_condition: true`, so a body built from a read can be sent back as is. An `access_condition` may use only the attributes and operators the Lumos condition builder offers, with one operator per attribute, and a date-time value needs a time zone offset (`2026-01-01T00:00:00Z`). Any other condition returns 400 naming each problem. A policy is created as a draft unless `status` is `published`. A draft can't be enabled, so sending `is_enabled: true` without `status: published` returns 400. Creating a published policy whose condition matches another published policy also returns 400. A draft with the same condition is allowed. When your organization requires approval before publishing, `status: published` returns 400. Listing an app twice, or an entitlement twice under one app, returns 400. An app or entitlement that doesn't resolve returns 404 without saying which. `owners` replaces both owner lists together, so a list you leave out is cleared, and the response includes the owners. Two empty lists clear every owner. Sending a user or group twice returns 400. An owner that doesn't resolve returns 404 without saying which. Changing owners needs permission to update the policy's owners, or the request returns 403. Without `owners`, the creator is the only owner.",
	},
	'accessPolicies.createDraft': {
		riskLevel: 'destructive',
		description:
			"Create a draft of an access policy by copying its published version. Takes no body. Returns 201 with the draft. The published version keeps applying until the draft is published, and owners don't change. Returns 409 if the policy already has a draft, or has no published version to copy, or if another request deletes the new draft before the response is built. Returns 404 if the ID is unknown in your organization.",
	},
	'accessPolicies.delete': {
		riskLevel: 'destructive',
		description:
			"Delete an access policy. Returns 204, or 404 if the ID is unknown in your organization. Deleting also removes the policy's pre-approval rules. It doesn't revoke access that users already received through the policy.",
	},
	'accessPolicies.deleteDraft': {
		riskLevel: 'destructive',
		description:
			"Delete the draft of an access policy. Takes no body. Returns 204. The draft is deleted for good, and the published version and owners don't change. Returns 404 if the policy has no draft or the ID is unknown in your organization. A policy that has only a draft returns 409, since its draft is the whole policy: use `DELETE /v1/access-policies/{id}` instead.",
	},
	'accessPolicies.get': {
		riskLevel: 'read',
		description:
			'Get an access policy by ID. A policy with a published version returns that version. A policy that has only a draft returns the draft. Returns 404 if the ID is unknown in your organization. `expand=owners` returns the owners as ids. `owners.users` and `owners.groups` return the full users and groups. Any owners expand needs permission to list both users and groups, or the request returns 403.',
	},
	'accessPolicies.getDraft': {
		riskLevel: 'read',
		description:
			'Get the draft of an access policy: its name, business justification, condition and apps. Owners, status and enablement belong to the policy, so read them from `GET /v1/access-policies/{id}`. Returns 404 if the policy has no draft or the ID is unknown in your organization.',
	},
	'accessPolicies.list': {
		riskLevel: 'read',
		description:
			'List the access policies in your organization, newest first. `expand=owners` returns the owners as ids. `owners.users` and `owners.groups` return the full users and groups. Any owners expand needs permission to list both users and groups, or the request returns 403. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'accessPolicies.patchDraft': {
		riskLevel: 'destructive',
		description:
			"Update the draft of an access policy; any field you omit keeps its draft value. `apps`, when sent, replaces the draft's grants wholesale. No field can be `null`. Send `is_everyone_condition: true` to reset the condition to everyone. Returns the updated draft. The published version and owners don't change. `owners`, `status` and `is_enabled` belong to the policy, so sending them returns 400. Use `PATCH /v1/access-policies/{id}` for owners. Returns 404 if the policy has no draft. Returns 409 if another request deletes the draft before the response is built; the update was saved. Listing an app twice, or an entitlement twice under one app, returns 400. An app or entitlement that doesn't resolve returns 404 without saying which. An `access_condition` may use only the attributes and operators the Lumos condition builder offers, with one operator per attribute, and a date-time value needs a time zone offset (`2026-01-01T00:00:00Z`). Any other condition returns 400 naming each problem.",
	},
	'accessPolicies.publishAccessPolicyDraft': {
		riskLevel: 'destructive',
		description:
			"Publish the draft of an access policy. Takes no body. The draft becomes the published version, no draft remains, and owners don't change. Returns the policy in the same shape as `GET /v1/access-policies/{id}`. Returns 409 if your organization requires approval and the draft isn't approved (submit it for approval in Lumos first), or if the draft has no changes from the published version. Returns 400 if another published policy has the same condition. Returns 404 if the policy has no draft or the ID is unknown in your organization.",
	},
	'accessPolicies.update': {
		riskLevel: 'destructive',
		description:
			"Update an access policy; any field you omit keeps its value. `apps`, when sent, replaces the policy's complete set of grants wholesale, so leave it out to keep every grant. No field can be `null`. Send `is_everyone_condition: true` to reset the condition to everyone; sending it together with a different `access_condition` returns 400. Listing an app twice, or an entitlement twice under one app, returns 400. An app or entitlement that doesn't resolve returns 404 without saying which. `owners` replaces both owner lists together, so a list you leave out is cleared, and the response includes the owners. Two empty lists clear every owner. Sending a user or group twice returns 400. An owner that doesn't resolve returns 404 without saying which. Changing owners needs permission to update the policy's owners, or the request returns 403. A request that sends only `owners` changes nothing else. An `access_condition` may use only the attributes and operators the Lumos condition builder offers, with one operator per attribute, and a date-time value needs a time zone offset (`2026-01-01T00:00:00Z`). Any other condition returns 400 naming each problem.",
	},
	'accessRequests.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel a pending access request. The JSON body is optional and takes a `reason`. Returns 204. A request you can't read returns 404, the same as `GET /v1/access-requests/{id}`. A request you can read but aren't allowed to cancel returns 403, and one that is no longer pending returns 409. They are checked in that order.",
	},
	'accessRequests.create': {
		riskLevel: 'destructive',
		description:
			"Create a request for access to an app, or to specific entitlements on it, for you or for `target_user_id`. One submission can create several requests, so the 201 response lists them in `access_requests`. Name entitlements in `entitlement_ids` by Entitlement UUID. An unknown ID returns `404 access_request.entitlement_not_found`. An entitlement you can't request on `app_id` returns `400 access_request.entitlement_not_requestable`. Answer the app's custom intake fields in `custom_fields`, keyed by `reference_key`. A missing required answer, an unknown key, an answer over 500 characters, or a dropdown answer that is not one of its options returns `400 access_request.custom_fields_invalid`, with every problem listed in `error.errors` as `custom_fields.<reference_key>`. Any other refusal returns `400 access_request.<reason>`, where the reason is one of `invalid`, `not_requestable`, `entitlement_invalid`, `access_length_invalid`, `expiration_invalid`, `itsm_ticket_id_required`, `missing_fields`, `rejected_by_webhook`, `ineligible`.",
	},
	'accessRequests.get': {
		riskLevel: 'read',
		description:
			"Get an access request by ID. Add `expand=tasks` for the tasks on it that you can see, or `expand=custom_fields` for the requester's answers to the app's intake fields. Unless you can read every access request in your organization, you can read only the requests you made, the ones made for you, and the ones waiting on your approval. Once a request no longer waits on you, you can't read it. Any other ID returns 404, the same as one that doesn't exist.",
	},
	'accessRequests.list': {
		riskLevel: 'read',
		description:
			'List the access requests in your organization. A `user_id`, `target_user_id`, or `requester_user_id` that matches no user in your organization returns 404. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. A `page_token` is only valid with the same filters and `order_by` as the request that returned it.',
	},
	'accessReviews.addAppsToAccessReview': {
		riskLevel: 'destructive',
		description:
			"Add apps to an access review that isn't completed. The app reviews are created, and each app's accounts and entitlements imported, asynchronously. Poll `GET /v1/operations/{id}` until `done` is true: every app review exists once it is. Until then, an app review you added may not be listed yet, and its settings can't be changed with `PATCH /v1/access-reviews/{access_review_id}`. The operation covers every app review in the access review, so it also waits for one that was already importing. It ends in `access_review_import.failed` if the import ends before every app review is created, and in an error listing any app review that failed to import. Retry a failed one with `POST /v1/access-reviews/{access_review_id}/apps/{app_review_id}:sync`. Use operations.getOperation to poll a returned operation ID.",
	},
	'accessReviews.assignReviewers': {
		riskLevel: 'destructive',
		description:
			"Assign reviewers to every subject a selection matches, by strategy or by naming them, and report each subject left unassigned. `filters` and `search` select subjects as `GET .../subjects` does, so a list call's predicates can be replayed here unchanged. `explicit` assigns every reviewer in `reviewer_ids` to every selected subject, so splitting subjects among different reviewers takes one call per reviewer. The other strategies find each subject's own reviewers. The call is synchronous. `matched_count` counts the subjects selected and `applied_count` those that have at least one of them. `skipped[]` names each subject `skip` left as it was, as `subject.already_assigned`, and `errors[]` names each of the rest, both by the subject's id in `field`. So `matched_count` is always `applied_count` plus the lengths of `skipped[]` and `errors[]`. An error's code is one of `reviewer.inactive`, `reviewer.own_account`, `subject.unmatched_account`, `reviewer.unresolved_manager`, `reviewer.unresolved_app_admin`, `reviewer.unresolved_permission_owner`, `subject.not_found`. Read the result back from `GET .../subjects`. Only active users and groups are assigned, and no one is assigned to review their own account. A subject whose managers or permission owners are all inactive is reported as `reviewer.inactive`; an app with no active admin reports `reviewer.unresolved_app_admin`. A reviewer either rule leaves off a subject is not reported when another reviewer lands on it: the app admin whose own account is under review is left off that account only. Reviewers can be assigned while the app review is assigning reviewers or in review; a reviewer assigned in review is notified.",
	},
	'accessReviews.create': {
		riskLevel: 'destructive',
		description:
			"Create an access review, with the apps it reviews. The access review exists when the request returns, and its ID is the operation's `metadata.access_review_id`. Its app reviews are then created, and each app's accounts and entitlements imported, asynchronously. Poll `GET /v1/operations/{id}` until `done` is true. If the import ends before every app review is created, the operation ends in `access_review_import.failed`. If an app review fails to import, the operation ends in an error that lists it. Retry it with `POST /v1/access-reviews/{access_review_id}/apps/{app_review_id}:sync`. With no apps, the operation is already done. The access review is `in-preparation` while its apps import and `in-progress` after. With a `target_launch_date` it is `scheduled-in-preparation` and then `scheduled`. The users and groups in `owners` own it, or you alone when you leave `owners` out. To review what a set of people can access, send `identities`. Without `apps`, the apps are the ones where those people hold an account, each scoped to them. Use operations.getOperation to poll a returned operation ID.",
	},
	'accessReviews.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an access review. It no longer appears in any response.',
	},
	'accessReviews.deleteApp': {
		riskLevel: 'destructive',
		description:
			"Remove an app from an access review that isn't completed. The app review no longer appears in any response.",
	},
	'accessReviews.get': {
		riskLevel: 'read',
		description: 'Read one access review.',
	},
	'accessReviews.getSubject': {
		riskLevel: 'read',
		description:
			"Read one subject: what is being reviewed, who is reviewing it, what they decided, and what removal that decision led to. What a subject is follows from the app review's type — an accounts review reviews accounts, an entitlements review reviews the entitlements an account holds — and `subject_type` says which. An entitlement subject also names the account it belongs to, so one shape serves both. `removal` comes back under `expand=removal`. Its `status` is current even while the removal runs, and its `itsm_tickets` lists every ticket filed for it. Evidence is reported beside `removal` rather than in it (`is_evidence_attached`, `evidence_required_by`, and the files under `expand=evidence`), since an approved subject can owe evidence too. `removal.error` says which capability failed and what the integration reported. It does not say whether retrying will help; a removal waiting on a person clears only once that person acts.",
	},
	'accessReviews.launchAppReview': {
		riskLevel: 'destructive',
		description:
			'Launch one app review: transition `assigning-reviewers` → `in-review`, freeze the snapshot, and notify assigned reviewers. The launch runs synchronously on the request thread (status flip and notification enqueue), so the response is `200 OK` with the updated app review — including idempotent replays of an already-launched review. `202` is reserved for async work that returns an `OperationEnvelope` (see `:sync`); this endpoint does not. Notification delivery is background. `custom_note` is not part of the retry-protection key: a reworded retry is still the same launch.',
	},
	'accessReviews.list': {
		riskLevel: 'read',
		description:
			'List the access reviews in your organization, newest first. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'accessReviews.listScopeFilters': {
		riskLevel: 'read',
		description:
			"List the fields this app review can be scoped by, for the `filters` of `POST /v1/access-reviews/{access_review_id}/apps/{app_review_id}:sync`. Which fields appear depends on the review's type and on what its last import captured, so the set is only known at runtime. Entitlement types and the entitlements, users, groups and accounts a `discovery_endpoint` lists reflect the app's current data, not the last import. An entitlement or account removed from the app since the import is no longer listed, and one added since matches nothing until a `:sync` that pulls new data. Dates are RFC 3339 timestamps with an offset, and values are always strings. This list isn't paginated.",
	},
	'accessReviews.listSubjectFilterValues': {
		riskLevel: 'read',
		description:
			"Page through the values an open-ended subject filter field takes — the field names its `discovery_endpoint` in `GET .../subject-filters`. Values are what the app review imported, not live data. A subject's team, title or manager, or an app's entitlements, may have changed since, so a value here can differ from what `/v1/users` or `/v1/apps/{app_id}/entitlements` returns now. A manager is named by user ID, and a reviewer by `user:` or `group:` followed by the ID. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.",
	},
	'accessReviews.listSubjectFilters': {
		riskLevel: 'read',
		description:
			"List the fields this app review's subjects can be filtered on, each with its datatype, the operators that datatype permits, and — for a field drawn from a fixed set — the values it accepts. Read this before building a `filters` array: the filterable set depends on what the app's data carries and on how far the review has progressed, so it is only known at runtime. A reviewer filter appears once reviewers are being assigned, a decision filter once the review has launched, and a removal filter once removals have started. Copy an option's `value` verbatim into `values`; `label` is display-only and is rejected as a value. Values are always strings, so a numeric or date argument is `[\"90\"]` rather than `[90]`. A field whose values come from the app review's own data — permission, entitlement type, team, title, manager, reviewer — lists no `values` and carries a `discovery_endpoint` instead: page through it for the values to send. Those values are the app review's snapshot, as imported, not live user or entitlement data. An empty `values` with no `discovery_endpoint` means the field takes free-form input. This list isn't paginated.",
	},
	'accessReviews.listSubjects': {
		riskLevel: 'read',
		description:
			'List this app review\'s subjects: who is assigned, what was decided, and what removal that decision led to. What a subject is follows from the app review\'s type — an accounts review reviews accounts, an entitlements review reviews the entitlements an account holds — and `subject_type` says which. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Subjects are ordered by `account_name` ascending, with subjects that have none last. Ties fall into a fixed order, so walking every page returns each subject exactly once. A caller who administers the app review sees every subject in it; a reviewer sees the subjects assigned to them. `filters` and `search` are the same fields a bulk action takes, so a "search, select all, act" replay uses one predicate set end to end.',
	},
	'accessReviews.syncAppReview': {
		riskLevel: 'destructive',
		description:
			'Run the sync for one app review, optionally replacing its scope filters in the same call. The sync runs asynchronously: the request returns `202 Accepted` with an operation. Poll `GET /v1/operations/{id}` until `done` is true. Rebuilding the subject set is what re-scoping means. Reviewer assignments survive for subjects that survive; subjects that fall out of scope take their assignments with them. A caller that re-scopes after assigning should re-check how many subjects are still unassigned before launching. Only an app review at or before `assigning-reviewers` can be synced — once the review has launched, reviewers hold decisions a sync would invalidate. Use operations.getOperation to poll a returned operation ID.',
	},
	'accessReviews.unassignReviewers': {
		riskLevel: 'destructive',
		description:
			"Remove reviewers from every subject a selection matches, and report each subject left as it was. `filters` and `search` select subjects as `GET .../subjects` does. With `reviewer_ids`, each selected subject loses the listed users and groups and keeps its other reviewers. The removal matches IDs and applies to assignments that were already present. Without it, each selected subject loses every reviewer it has, as clearing reviewers in the UI does. A `reviewer` filter only selects subjects: it picks the subjects those users or groups review, and takes nothing off them by itself, so pair it with `reviewer_ids` to remove only that reviewer. With neither `filters` nor `search`, every subject in the app review is selected. Removers are never unassigned. The call is synchronous. `matched_count` counts the subjects selected and `applied_count` those that lost at least one reviewer. `skipped[]` names each subject that had no reviewer to remove (none at all, or none of `reviewer_ids`), as `subject.not_assigned`, and `errors[]` names each `ids` value that names no subject in this app review, as `subject.not_found`, both by the subject's id in `field`. So `matched_count` is always `applied_count` plus the lengths of `skipped[]` and `errors[]`. Repeating a call removes nothing more and reports the subjects in `skipped[]`. Read the result back from `GET .../subjects`. Reviewers can be unassigned while the app review is assigning reviewers or in review.",
	},
	'accessReviews.update': {
		riskLevel: 'destructive',
		description:
			"Update an access review. `name`, `deadline_at`, `apps` and `owners` can't be `null`. `owners` replaces every owner, so it can't leave the access review with none. `apps` doesn't add or remove app reviews. Use `POST /v1/access-reviews/{access_review_id}/apps` and `DELETE /v1/access-reviews/{access_review_id}/apps/{app_review_id}` for that. The response doesn't include `apps` or `owners`. Read them with `GET /v1/access-reviews/{access_review_id}?expand=apps,owners`.",
	},
	'accounts.listAccountEntitlements': {
		riskLevel: 'read',
		description:
			"List entitlements held by an account, paginated via opaque cursor. Pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Returns 404 if `account_uuid` is unknown in the caller's organization.",
	},
	'accounts.listAccounts': {
		riskLevel: 'read',
		description:
			"List all accounts associated with apps at your company, including accounts that match no user (their `user_id` is `null`), such as service accounts or uploaded accounts for people Lumos doesn't know. Use `has_user` to narrow the list to one kind. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Without `expand=app` the `app` key is omitted from each item. Returns 404 if `app_id` is unknown.",
	},
	'accounts.uploadAccounts': {
		riskLevel: 'destructive',
		description:
			'Uploads accounts to an app. The upload runs asynchronously: the request returns `202 Accepted` with an operation. Poll `GET /v1/operations/{id}` until `done` is true to follow its status. Uploaded accounts whose email matches no user are still ingested; `GET /v1/accounts` lists them with a `null` `user_id`. Use operations.getOperation to poll a returned operation ID.',
	},
	'activityLogs.list': {
		riskLevel: 'read',
		description:
			"List activity logs — a record of actions taken across your company's apps and identities. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Pages never repeat an entry. Pass explicit `since` and `until` to hold the result set fixed across a multi-request walk: when omitted, they default to the last 7 days as of each request.",
	},
	'appCategories.listAppCategories': {
		riskLevel: 'read',
		description:
			'List every category an app can belong to. These are the values the `category` field reports on the app read endpoints. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'apps.create': {
		riskLevel: 'destructive',
		description:
			"Create a custom app, or connect an integration. Omit `app_class_id`, or send `custom`, to create a custom app — one Lumos has no connector for, whose accounts you maintain yourself. It needs `label_override`, `category_override` and `description_override`. Any other `app_class_id` instead connects that integration using the credentials in `auth`; which keys are required varies by integration, so read them from `GET /v1/integrations/{app_class_id}/connection-schema` rather than hardcoding them. `auth`, `settings` and `version` only apply when connecting an integration. Either kind of app can be created with its `*_override` fields, the same ones `PATCH /v1/apps/{app_id}` sets, and they're stored exactly as sent. `label`, `description`, `category`, `logo_url` and `website_url` are read-only: they show the override where one is set and the app's default otherwise. Credentials that validate right away connect the app. Its first sync then waits for an admin to review its match rules, and starts from the Lumos UI or from `POST /v1/apps/{app_id}:sync` with `skip_first_sync_review: true`. Integrations that need browser consent are finished in the Lumos UI instead. The response is the created app either way. Both are marked `connection_source=api`, so `GET /v1/apps?connection_source=api&disconnected=false` lists everything you registered here.",
	},
	'apps.delete': {
		riskLevel: 'destructive',
		description:
			"Delete an app — a custom app or a connected integration. A custom app is deleted in the request, together with its own App Store settings, admins and custom attribute configuration, and the call returns 204. If it still has accounts, or other Lumos data still references it, the app is kept and the call returns 409 with code `app.delete_blocked`. An integration is disconnected in the request, removing its stored credentials, and the call returns `202 Accepted` with an operation. Its accounts are removed and its record deleted in the background; poll `GET /v1/operations/{id}` until `done` is true. The operation fails with `app_delete.record_retained` if other Lumos data still references the record. Returns 404 if `app_id` is unknown in the caller's organization. Use operations.getOperation to poll a returned operation ID.",
	},
	'apps.disconnect': {
		riskLevel: 'destructive',
		description:
			"Disconnect an app: removes its stored credentials and returns it to a connectable state. When no users remain the underlying record is also deleted where possible (a record still referenced by other Lumos data is kept, disconnected). Reconnect later by sending credentials to `PATCH /v1/apps/{app_id}`. A custom app with no accounts is instead deleted along with its own configuration, as `DELETE` does. Use `DELETE /v1/apps/{app_id}` instead to remove the app outright; unlike this operation it reports whether the record actually went away. Returns 404 if `app_id` is unknown in the caller's organization.",
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Get one app by its UUID. The three workflow fields are always present, either as an `{ "id": ... }` reference or as `null` when nothing is bound. Name one in `expand` to get its full definition inline instead. Fields you lack permission to read are left out of the response rather than returned as `null`, so absence and `null` carry different meanings here.',
	},
	'apps.getAdmins': {
		riskLevel: 'read',
		description:
			'Get the users and groups that administer an app. If you are already fetching the app, `GET /v1/apps/{app_id}?expand=admins` returns the same admins inline.',
	},
	'apps.getAppApprovalWorkflow': {
		riskLevel: 'read',
		description:
			'Get the approval workflow bound to this app, including its steps. Returns 404 both when no approval workflow is bound and when the bound workflow contains steps this API cannot represent.',
	},
	'apps.getAppDeprovisioningWorkflow': {
		riskLevel: 'read',
		description:
			'Get the deprovisioning workflow that entitlements on this app fall back to. This reads the existing binding only. It never installs a default as a side effect, so a 404 means nothing is bound rather than that a default was just created for you.',
	},
	'apps.getAppProvisioningWorkflow': {
		riskLevel: 'read',
		description:
			'Get the provisioning workflow that entitlements on this app fall back to. This reads the existing binding only. It never installs a default as a side effect, so a 404 means nothing is bound rather than that a default was just created for you.',
	},
	'apps.getStoreCatalog': {
		riskLevel: 'read',
		description:
			'List the AppStore catalog as one user sees it. As in the AppStore itself, an app restricted to "Who Can Request" groups (`allowed_requester_group_uuids`) appears only for members of one of those groups. To list every AppStore app by visibility instead, use `GET /v1/apps?in_app_store=true&catalog_visibility=visible`. A plain listing returns apps whose `catalog_visibility` is `visible`; a `search` also returns matching apps whose `catalog_visibility` is `search-only`. Apps whose `catalog_visibility` is `hidden` never appear. Items carry the same fields as `GET /v1/apps` minus the admin-only ones (workflow bindings, `post_approval_message`, `admins`, `custom_attributes`). `appstore_settings` is always included here rather than requiring `expand`. `target_user_uuid` defaults to the caller. Viewing another user\'s catalog requires permission to read AppStore items. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'apps.getStoreSettings': {
		riskLevel: 'read',
		description:
			"Get an app's AppStore configuration: whether it appears in the catalog, who is allowed to request it, which time-based access durations are offered, and any custom intake fields shown on the request form. If you are already fetching the app, `GET /v1/apps/{app_id}?expand=appstore_settings` returns the same object inline.",
	},
	'apps.ignore': {
		riskLevel: 'destructive',
		description:
			"Ignore an app, which hides it from app lists in the Lumos UI. The app stays in Lumos and keeps its data. Ignoring an app that is already ignored changes nothing. The Lumos Native Identities app can't be ignored, so a request for it returns 409 with code `app.native_identity_locked`.",
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			"List apps in the caller's organization. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Filter to apps flagged for the AppStore with `in_app_store=true` (or apps not so flagged with `in_app_store=false`). This is the admin-management flag rather than end-user catalog visibility — see `GET /v1/apps/appstore-catalog` for the set of apps actually visible to a given user's AppStore. Per-entitlement catalog visibility is a separate setting: `visible_in_appstore` on `GET /v1/apps/{app_id}/entitlements`.",
	},
	'apps.listAppEntitlements': {
		riskLevel: 'read',
		description:
			"List the entitlements on an app: its roles, licenses, groups, and other access rights. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Returns 404 if `app_id` is unknown in your organization. `visible_in_appstore` is the entitlement's own catalog visibility, separate from the app-level `in_app_store` on `GET /v1/apps`: the filter ignores the app's setting, but `expand=appstore_settings` returns no settings while the app is not in the AppStore.",
	},
	'apps.listAppScopeFilters': {
		riskLevel: 'read',
		description:
			"List the fields an app can be scoped by before it has an app review. Send them in the app's `apps[].filters` entry in `POST /v1/access-reviews` or `POST /v1/access-reviews/{access_review_id}/apps`. Fields that come from a review's import, such as team, are not listed here. `GET /v1/access-reviews/{access_review_id}/apps/{app_review_id}/scope-filters` lists them once the app review has imported. Dates are RFC 3339 timestamps with an offset, and values are always strings. This list isn't paginated.",
	},
	'apps.listEntitlementCatalog': {
		riskLevel: 'read',
		description:
			"List the entitlement AppStore catalog for a single app, as seen by a specific user -- the entitlement-level analog of `GET /v1/apps/appstore-catalog`, scoped to one app instead of your whole organization's catalog. Filters: an entitlement's own `visible_in_appstore` setting, and its allowed requester groups (its own if overridden, otherwise the app's). The parent app's own AppStore enrollment is checked too -- an empty page (not 404) is returned when the app isn't in the AppStore. `target_user_uuid` defaults to the caller.",
	},
	'apps.patchStoreSettings': {
		riskLevel: 'destructive',
		description:
			"Update an app's AppStore configuration. This is a merge patch: a field you omit keeps its current value, and a field you send as `null` is cleared. `in_app_store`, `catalog_visibility`, `allow_permission_selection` and `allow_multiple_permission_selection` always hold a value, so sending `null` for one of them returns 400. List fields such as `allowed_requester_group_uuids` and `custom_intake_fields` replace their contents rather than merging into them. A `custom_intake_fields` list the app cannot take returns `400 appstore_settings.custom_intake_fields_invalid` with every problem listed in `error.errors`, each pointing at the field by position, such as `custom_intake_fields[2].reference_key`. `eligibility_condition` and `eligibility_client_message` are each replaced as a whole. They exist only when request eligibility is enabled for your organization. Then the deprecated `request_validation_webhook_uuid` still writes the condition, as that one webhook, and can't be sent together with `eligibility_condition`.",
	},
	'apps.restore': {
		riskLevel: 'destructive',
		description:
			"Restore an ignored app, so it shows in app lists in the Lumos UI again. Restoring an app that isn't ignored changes nothing.",
	},
	'apps.setAdmins': {
		riskLevel: 'destructive',
		description:
			"Replace the users and groups that administer an app. Send the complete set: anyone left out stops being an admin, and an empty list removes every admin. An app needs at least one admin to be listed in the AppStore, so set its admins before setting `in_app_store` to true with `PATCH /v1/apps/{app_id}/appstore-settings`. Removing the last admin doesn't take a listed app out of the AppStore.",
	},
	'apps.setAppApprovalWorkflow': {
		riskLevel: 'destructive',
		description:
			'Bind an approval workflow to this app, replacing whatever was bound before. The workflow must already exist and belong to your organization, or the request returns 404. A workflow that is not an access-request approval workflow returns 422 `workflow.type_mismatch`. It also has to be a usable template: its assignees must resolve inside your organization, or the request returns 400. A workflow that belongs to another app, or is bound to another app or entitlement, returns 409 `workflow.bind_conflict`, as does one deleted while the request ran. A refused request changes nothing.',
	},
	'apps.setAppDeprovisioningWorkflow': {
		riskLevel: 'destructive',
		description:
			'Bind the default deprovisioning workflow for this app, replacing whatever was bound before. Entitlements with no deprovisioning workflow of their own fall back to this one. The workflow must already exist, belong to your organization, and be an account deprovisioning workflow; one of another type returns 422 `workflow.type_mismatch`. A workflow containing steps this API cannot represent is rejected with 400 rather than bound, since you would not be able to read it back afterwards. A workflow that belongs to another app returns 409 `workflow.bind_conflict`, as does one deleted while the request ran.',
	},
	'apps.setAppProvisioningWorkflow': {
		riskLevel: 'destructive',
		description:
			'Bind the default provisioning workflow for this app, replacing whatever was bound before. Entitlements with no provisioning workflow of their own fall back to this one. The workflow must already exist, belong to your organization, and be an account provisioning workflow; one of another type returns 422 `workflow.type_mismatch`. A workflow containing steps this API cannot represent is rejected with 400 rather than bound, since you would not be able to read it back afterwards. A workflow that belongs to another app returns 409 `workflow.bind_conflict`, as does one deleted while the request ran.',
	},
	'apps.triggerAppSync': {
		riskLevel: 'destructive',
		description:
			'Triggers a sync for a connected app. The sync runs asynchronously: the request returns `202 Accepted` with an operation. Poll `GET /v1/operations/{id}` until `done` is true to follow its status. Use operations.getOperation to poll a returned operation ID.',
	},
	'apps.update': {
		riskLevel: 'destructive',
		description:
			"Update an app in place: its domain-specific metadata overrides, its lifecycle `status`, its integration credentials, or any of these together. To ignore or restore an app, use `POST /v1/apps/{app_id}:ignore` and `:restore`. The metadata fields are merge-patched: an omitted field keeps its current value. The `*_override` fields are stored exactly as sent and returned as written; send `null` to clear one, after which the response returns `null` for it and the matching read-only field (`label`, `description` and so on) shows the app's default. A custom app has no default name, description or category, so those three can't be cleared on one. `request_instructions` ignores `null` and keeps its current value; there is no way to clear it through this endpoint. The overrides apply to your organization's copy of the app, not to the shared Lumos app catalog. `post_approval_message` has no default, so `null` removes it. `status` is merge-patched like the metadata fields, but `null` returns 400. The Lumos Native Identities app always stays `approved`. A request that sets any other status for it returns 409 and changes nothing. The credential fields — `auth`, `settings` and `version` — are one group that is *replaced*, not merge-patched. Sending any of the three reconnects the integration with exactly what you send and discards any credentials you leave out, so `auth` is required whenever you send any of them; a partial credential body is rejected with 400 rather than silently erasing credentials. A custom app has no integration, so it refuses all three with 400. A body with none of the three never touches credentials. On a reconnect the credentials are re-validated and a sync is triggered, so the app either reconnects in-band or waits on browser consent in the Lumos UI. For an app that has never completed a sync, that triggered sync is held for match-rule review the same way a first connect is; `POST /v1/apps/{app_id}:sync` with `skip_first_sync_review: true` releases it.",
	},
	'customAttributeDefinitions.getCustomAttributeDefinition': {
		riskLevel: 'read',
		description:
			"Get one of your organization's custom-attribute definitions by its id.",
	},
	'customAttributeDefinitions.listCustomAttributeDefinitionConfigs': {
		riskLevel: 'read',
		description:
			'List the configs a custom-attribute definition coalesces: each app that syncs the attribute, and the native one your team defined, highest priority first. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'customAttributeDefinitions.listCustomAttributeDefinitions': {
		riskLevel: 'read',
		description:
			"List your organization's custom-attribute definitions, unified by label. Filter by label, config_type, source_type, attribute_type, and/or app. Multi-select attributes are not listed. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter. When `next_page_token` is `null`, the current page is the last one.",
	},
	'entitlements.createEntitlement': {
		riskLevel: 'destructive',
		description:
			'Create a requestable entitlement on the named app, so employees can request it from the AppStore. Setting `description_override` also needs permission to edit entitlements, and `custom_approval_message_override` permission to manage approval workflows. Returns 404 if `app_id` is unknown in your organization.',
	},
	'entitlements.deleteEntitlement': {
		riskLevel: 'destructive',
		description:
			'Delete an entitlement. Refuses while anyone still holds the entitlement: that returns 409 `entitlement_in_use`, and the count of current holders arrives as `active_accounts` in the error body. Revoke the remaining access first, then retry. Returns 404 if the entitlement is unknown in your organization.',
	},
	'entitlements.deleteEntitlementApprovalWorkflowOverride': {
		riskLevel: 'destructive',
		description:
			"Turn off this entitlement's approval workflow override, so it uses the approval workflow on its app again. The workflow that was bound stays in place, so turning the override back on restores it. To discard it, delete it with `DELETE /v1/workflows/{workflow_id}`. Returns 204 whether or not an override was on. An entitlement that can't be requested returns 404.",
	},
	'entitlements.getEntitlement': {
		riskLevel: 'read',
		description:
			"Get an entitlement by ID. Returns 404 if the entitlement is unknown in the caller's organization.",
	},
	'entitlements.getEntitlementAppStoreSettings': {
		riskLevel: 'read',
		description:
			"Get an entitlement's AppStore-catalog settings. Returns 404 if the entitlement is unknown in the caller's organization, or if AppStore settings aren't available for it (parent app not enrolled in the AppStore, or the entitlement has no AppStore settings).",
	},
	'entitlements.getEntitlementApprovalWorkflowOverride': {
		riskLevel: 'read',
		description:
			"Get the approval workflow bound to this one entitlement, overriding the approval workflow on its app. Returns 404 when no override is bound, when the bound workflow contains steps this API cannot represent, and when the entitlement can't be requested (`Workflows are not available for this entitlement.`).",
	},
	'entitlements.getEntitlementDeprovisioningWorkflow': {
		riskLevel: 'read',
		description:
			"Get the deprovisioning workflow bound to this one entitlement, which takes the place of the default deprovisioning workflow on its app. Returns 404 when nothing is bound, when the bound workflow contains steps this API cannot represent, and when the entitlement can't be requested.",
	},
	'entitlements.getEntitlementProvisioningWorkflow': {
		riskLevel: 'read',
		description:
			"Get the provisioning workflow bound to this one entitlement, which takes the place of the default provisioning workflow on its app. Returns 404 when nothing is bound, when the bound workflow contains steps this API cannot represent, and when the entitlement can't be requested.",
	},
	'entitlements.listEntitlementAccounts': {
		riskLevel: 'read',
		description:
			"List accounts that hold an entitlement, paginated via opaque cursor. Pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Returns 404 if `entitlement_uuid` is unknown in the caller's organization.",
	},
	'entitlements.listEntitlements': {
		riskLevel: 'read',
		description:
			"List every entitlement across your organization -- roles, licenses, groups, and other access rights -- spanning every app. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. A page can hold fewer items than `page_size` while more results remain. Treat an absent `next_page_token`, not a short page, as the end of the list. A request that takes too long to answer, such as a `search` that matches few entitlements in a large organization, returns 422 with code `entitlements.list_too_broad`. Narrow the `search`, or list one app's entitlements with `GET /v1/apps/{app_id}/entitlements`.",
	},
	'entitlements.setEntitlementApprovalWorkflowOverride': {
		riskLevel: 'destructive',
		description:
			"Bind an approval workflow to this one entitlement, overriding the approval workflow on its app. Replaces any override already bound. The workflow must already exist and belong to your organization, or the request returns 404. One that is not an access-request approval workflow returns 422 `workflow.type_mismatch`, and one that is not a usable approval template returns 400. An entitlement that can't be requested can't take an override and returns 404. A workflow that belongs to another app, or is bound to another app or entitlement, returns 409 `workflow.bind_conflict`, as does one deleted while the request ran. A refused request changes nothing.",
	},
	'entitlements.setEntitlementDeprovisioningWorkflow': {
		riskLevel: 'destructive',
		description:
			"Bind a deprovisioning workflow to this one entitlement, in place of the default on its app. Replaces whatever was bound before. The workflow must already exist and belong to your organization, or the request returns 404. One that is not a deprovisioning workflow returns 422 `workflow.type_mismatch`, and any other invalid workflow returns 400. An entitlement that can't be requested returns 404. A workflow can be bound to one entitlement. A workflow that belongs to another app or is already bound to another entitlement returns 409 `workflow.bind_conflict`, as does one deleted while the request ran.",
	},
	'entitlements.setEntitlementProvisioningWorkflow': {
		riskLevel: 'destructive',
		description:
			"Bind a provisioning workflow to this one entitlement, in place of the default on its app. Replaces whatever was bound before. The workflow must already exist and belong to your organization, or the request returns 404. One that is not a provisioning workflow returns 422 `workflow.type_mismatch`, and any other invalid workflow returns 400. An entitlement that can't be requested returns 404. A workflow can be bound to one entitlement, and must include the step that grants this entitlement, aimed at it. A workflow that belongs to another app or is already bound to another entitlement returns 409 `workflow.bind_conflict`, as does one deleted while the request ran.",
	},
	'entitlements.updateEntitlement': {
		riskLevel: 'destructive',
		description:
			"Update an entitlement's `label`, `description_override` and `custom_approval_message_override`. Fields you omit are left unchanged. Any other field, including the read-only `description`, returns 400. Only entitlements created in Lumos (`source` is `manual`) can be renamed; sending a new `label` for a synced one returns 400 and changes nothing, while its current `label` is accepted and ignored. A `description_override` is stored as sent and kept across syncs, on synced entitlements too; `null` removes it, and is accepted and ignored when none is set. A non-null `custom_approval_message_override` on an entitlement that can't be requested returns 422 with code `entitlement.not_requestable`, while `null` is accepted and ignored. Returns 404 if the entitlement is unknown in the caller's organization.",
	},
	'entitlements.updateEntitlementAppStoreSettings': {
		riskLevel: 'destructive',
		description:
			"Update an entitlement's AppStore-catalog settings. Fields omitted from the request body are left unchanged. Sending an override field as `null` clears it so the entitlement inherits the app's setting. Returns 404 if the entitlement is unknown in the caller's organization, or if AppStore settings aren't available for it (parent app not enrolled in the AppStore, or the entitlement has no AppStore settings).",
	},
	'groups.getGroup': {
		riskLevel: 'read',
		description:
			'Get a group by ID. Returns 404 if the group is unknown in your organization. Reading a group needs permission to read groups. Of the built-in roles, Admin, Read Only Admin, AppStore Read Only Admin, and App Admin have it. Anyone else gets 403.',
	},
	'groups.listGroupMembers': {
		riskLevel: 'read',
		description:
			'List the users who are members of a group. Returns 404 if the group is unknown in your organization. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'groups.listGroups': {
		riskLevel: 'read',
		description:
			'List the groups synced from your connected integrations. Returns 404 if `app_id` is not an app in your organization. Listing groups needs permission to read groups across the organization. Of the built-in roles, Admin, Read Only Admin, AppStore Read Only Admin, and App Admin have it. Anyone else gets 403. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'identityEvents.list': {
		riskLevel: 'read',
		description:
			"List identity events — changes detected on your company's identities (status, group membership, custom attributes, and more). Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.",
	},
	'inlineWebhooks.listInlineWebhooks': {
		riskLevel: 'read',
		description:
			"List the inline webhooks configured for your organization. An app's or entitlement's AppStore settings reference a request-validation webhook in `eligibility_condition`, as `webhook.responses[\"<webhook ID>\"]`, or by the deprecated `request_validation_webhook_uuid`, the only one available without request eligibility enabled for your organization. A workflow's `provisioning_webhook` step takes a `provisioning` webhook's ID as its `provisioning_webhook_id` input, and a `deprovisioning_webhook` step takes a `deprovisioning` webhook's ID as its `deprovisioning_webhook_id` input. A later step can reference a field in the provisioning webhook's `returned_fields` as `steps.<step label>.<field>`, or as `steps.provisioningWebhook.<field>` while the step has no label. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.",
	},
	'integrations.getIntegration': {
		riskLevel: 'read',
		description:
			'Get a connectable integration (app) by its `app_class_id` (e.g. `okta.com`). Returns catalog metadata only; integrations you have connected are read via the Apps API. An integration the catalog list leaves out returns 404.',
	},
	'integrations.getIntegrationConnectionSchema': {
		riskLevel: 'read',
		description:
			"Get the connection schema for an integration — the JSON schema of the `auth` and `settings` fields needed to connect it with the Apps API's create endpoint. Use it to discover how to connect an integration *before* connecting it. `app_class_id` is the canonical identifier (e.g. `okta.com`, `slack_ics`) — the same value the connect body uses. An integration the catalog list leaves out, or whose connection schema Lumos cannot describe yet, returns 404.",
	},
	'integrations.listIntegrations': {
		riskLevel: 'read',
		description:
			'List the integrations (apps) available to connect in your organization (paginated). Only connectable integrations are returned — catalog-only apps (e.g. discovered SaaS without a Lumos integration) are excluded. Returns catalog metadata only — name, category, and logo. Integrations you have connected are read via the Apps API. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter. When `next_page_token` is `null`, the current page is the last one.',
	},
	'knowledge.createKnowledgeContext': {
		riskLevel: 'destructive',
		description:
			'Create a new knowledge entry in your organization. Send as `multipart/form-data`. The `file` field is optional — omit it to create an entry without an attachment.',
	},
	'knowledge.createSkill': {
		riskLevel: 'destructive',
		description:
			'Create a skill in your organization from its files. `SKILL.md` carries its instructions and is required; `custom-instructions.md` and any other path, such as `references/setup.md`, are optional. The title is stored as a slug and must not match another skill in your organization or a Lumos-provided one: a clash returns 409 `skill.already_exists`. The response is the skill as `GET /v1/knowledge/skills/{title}` returns it.',
	},
	'knowledge.deleteKnowledgeContext': {
		riskLevel: 'destructive',
		description:
			"Delete a knowledge entry. It no longer appears in list results, and you can't restore it through the API.",
	},
	'knowledge.getKnowledgeContext': {
		riskLevel: 'read',
		description:
			'Get one knowledge entry by ID, with its content, tags, product scopes, and the URL of any attached file. A deleted entry, or an ID that matches no entry in your organization, returns 404 `knowledge.not_found`.',
	},
	'knowledge.getSkill': {
		riskLevel: 'read',
		description:
			'Get one skill by title, with every file it carries. A disabled skill is still returned, with `is_enabled` false. A title that matches no skill in your organization returns 404 `skill.not_found`.',
	},
	'knowledge.listKnowledgeContext': {
		riskLevel: 'read',
		description:
			'List knowledge entries in your organization with optional filters and cursor pagination. Pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'knowledge.listSkills': {
		riskLevel: 'read',
		description:
			'List the skills available to your organization, including Lumos-provided defaults, with each skill\'s files unless `include_files=false`. Narrow the list with `filters`, a JSON array of `{field, operator, values}`: `title` (`CONTAINS`, `EQ`), `is_enabled` and `is_default` (`EQ` with `true` or `false`), for example `[{"field":"is_default","operator":"EQ","values":["false"]}]`. `title_search`, `enabled_state` and `is_default` are shorthands for the same filters; every filter given applies. Pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.',
	},
	'knowledge.putSkillFile': {
		riskLevel: 'destructive',
		description:
			"Write one file of a skill, creating it or replacing its content. `SKILL.md` replaces the instructions; a frontmatter `name` in it renames the skill, so read `title` from the response. A `name` that matches another skill in your organization or a Lumos-provided one returns 409 `skill.already_exists`. `custom-instructions.md` replaces your organization's additions. Any other path adds or replaces a reference file. A Lumos-provided skill takes no reference files and returns 400 `skill.invalid_input`. An id that matches no skill in your organization returns 404 `skill.not_found`.",
	},
	'knowledge.updateKnowledgeContext': {
		riskLevel: 'destructive',
		description:
			'Patch an existing knowledge entry. Only supplied (non-empty) fields are updated. Tag and scope lists replace existing values entirely — they do not append. Send as `multipart/form-data`. To replace the attached file, include a `file` field. To remove the existing file without uploading a new one, set `clear_attachment=true`.',
	},
	'meta.get': {
		riskLevel: 'read',
		description:
			"Return a liveness report that includes the running API's `git_revision`.",
	},
	'offboardings.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel a user offboarding that is `scheduled` or `in-progress`. Returns 204. An offboarding in any other status can't be cancelled and returns 409. Of the built-in roles, only Admin can cancel one. Anyone else gets 403.",
	},
	'offboardings.create': {
		riskLevel: 'destructive',
		description:
			'Trigger or schedule an offboarding for an identity. Omit `scheduled_at` to run immediately, or provide a future datetime to schedule it. Omit `workflow_config_id` to use the offboarding workflow configuration your organization has selected for automatic offboarding.',
	},
	'offboardings.get': {
		riskLevel: 'read',
		description:
			'Get a user offboarding by ID. `status` is `scheduled` before it starts and `in-progress` while it runs. It ends as `completed`, `failed`, or `cancelled`, and can also be `diverted` or `expired`. Reading offboardings needs permission to view them. Of the built-in roles, Admin and Read Only Admin have it. Anyone else gets 403. An unknown ID returns 404.',
	},
	'offboardings.list': {
		riskLevel: 'read',
		description:
			"List your organization's user offboardings, newest first. The list includes finished offboardings, and ones started in Lumos instead of through the API. Narrow the list with `filters`. To find the offboardings that `:cancel` accepts, send a `status` filter with the values `scheduled` and `in-progress`. A `diverted` offboarding is also unfinished, but `:cancel` returns 409 for it. Contact your Lumos representative to resume or cancel a `diverted` offboarding. Of the built-in roles, Admin and Read Only Admin can list offboardings. A custom role can also allow listing. Anyone else gets 403. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. Send the same `filters` with each `page_token`. The token doesn't carry them.",
	},
	'operations.getOperation': {
		riskLevel: 'read',
		description:
			"Poll a long-running operation by the id returned from the launching endpoint (e.g. `POST /v1/apps/{app_id}:sync`). While `done` is false the work is still running; poll again later. When `done` is true, exactly one of `result` and `error` is set. An app-sync operation reflects the app's latest sync: its id is a per-app view, not a per-run record. Unknown and malformed ids, and ids from another organization, are indistinguishable: all return 404.",
	},
	'preApprovalRules.createPreApprovalRule': {
		riskLevel: 'destructive',
		description:
			"Create a pre-approval rule. If the app has been merged into another app, the rule is created on the app it was merged into, and the response's `app_id` is that app's ID. Returns 400 with `Entitlement ID invalid` if an entitlement ID doesn't exist, belongs to another app, or can't be requested.",
	},
	'preApprovalRules.deletePreApprovalRule': {
		riskLevel: 'destructive',
		description: 'Delete a pre-approval rule by ID.',
	},
	'preApprovalRules.getPreApprovalRule': {
		riskLevel: 'read',
		description:
			"Get a pre-approval rule by ID. `condition` is `null` when the rule is limited by an access policy, because this API can't show that limit. Every rule is returned with exactly one entitlements field. For a rule linked to an access policy, that field is `request_includes_entitlements` with the policy's entitlements for this app, or `request_has_entitlements: false` when the policy lists none. Returns 409 if this API can't represent the access the rule covers.",
	},
	'preApprovalRules.listPreApprovalRules': {
		riskLevel: 'read',
		description:
			"List the pre-approval rules for an app. If the app has been merged into another app, this lists the rules of the app it was merged into, and each rule's `app_id` is that app's ID. Results come in pages. To get the next page, pass the `next_page_token` from the previous response as the `page_token` query parameter. When `next_page_token` is `null`, there are no more pages. `condition` is `null` when the rule is limited by an access policy, because this API can't show that limit. Every rule is returned with exactly one entitlements field. For a rule linked to an access policy, that field is `request_includes_entitlements` with the policy's entitlements for this app, or `request_has_entitlements: false` when the policy lists none. Rules whose access this API can't represent are left out of the page.",
	},
	'preApprovalRules.updatePreApprovalRule': {
		riskLevel: 'destructive',
		description:
			"Update a pre-approval rule by ID. A field you leave out keeps the rule's current value, and a field you set to `null` is cleared. The three entitlements fields are replaced together. Send the one that applies, or send only `null` values to make the rule cover only a request for the app itself. Returns 400 with `Entitlement ID invalid` if an entitlement ID doesn't exist, belongs to another app, or can't be requested. Returns 409 if the rule is limited by an access policy. Also returns 409 if this API can't represent the access the rule covers, unless the request replaces the rule's entitlements fields.",
	},
	'tasks.completeTask': {
		riskLevel: 'destructive',
		description:
			'Complete a task — transition it to `completed` via its unique completion action. For approval tasks that action is "approve". There is no request body. A task with no action that completes it returns `400 task.no_action_for_status`. If it has one but you can\'t take it, the request returns 403. `GET /v1/tasks/{task_id}/actions` lists the actions you can take. When more than one action could complete the task this returns `400 task.action_ambiguous` — use `POST /v1/tasks/{task_id}:perform-action` to pick one. To deny instead, use `POST /v1/tasks/{task_id}:dismiss`.',
	},
	'tasks.createTaskComment': {
		riskLevel: 'destructive',
		description:
			"Add a comment to a task. Returns 201 with the created comment. The comment must be 1 to 4,000 characters, or the request returns 400. A caller who isn't allowed to comment on the task gets 403.",
	},
	'tasks.dismissTask': {
		riskLevel: 'destructive',
		description:
			'Dismiss a task — transition it to `dismissed` via its unique dismissal action. For approval tasks that action is "deny/reject". For other tasks it cancels the task without doing its work. There is no request body. A task with no action that dismisses it returns `400 task.no_action_for_status`. If it has one but you can\'t take it, the request returns 403. `GET /v1/tasks/{task_id}/actions` lists the actions you can take. When more than one action could dismiss the task this returns `400 task.action_ambiguous` — use `POST /v1/tasks/{task_id}:perform-action` to pick one. To approve instead, use `POST /v1/tasks/{task_id}:complete`.',
	},
	'tasks.getTask': {
		riskLevel: 'read',
		description:
			"Get a task by ID. Returns 404 if the ID is unknown in your organization or the task's type isn't available in v1. You can read a task assigned to you directly, through a group you belong to, or through a custom attribute whose value is you. A task you delegated still counts as assigned to you. Of the built-in roles, Admin, Read Only Admin, and AppStore Read Only Admin can read every task. Anyone else gets 403 for a task that isn't assigned to them.",
	},
	'tasks.listTaskActions': {
		riskLevel: 'read',
		description:
			'Actions the caller may perform on a task, with the transitions each can produce. Pass an `action_type` from this response to `POST /v1/tasks/{task_id}:perform-action`.',
	},
	'tasks.listTasks': {
		riskLevel: 'read',
		description:
			'List tasks visible to the current user. Combine `category`, `product_area`, and `status` to scope results, e.g. `GET /v1/tasks?category=approval&product_area=appstore&status=pending`. Pass `expand=actions` or `expand=assignees` to hydrate those fields. Pass `show_all_tasks=true` to see every task in your organization. It needs permission to view every task, such as the Admin role or a custom role that grants it. Cursor-paginated: pass the previous `next_page_token` back as `page_token`. Rely on `next_page_token` being `null` for the last page — not on getting back a short page.',
	},
	'tasks.performTaskAction': {
		riskLevel: 'destructive',
		description:
			"Perform a custom action on a task — the escape hatch for workflow-specific actions beyond approve/deny, and for disambiguating when multiple actions produce the same transition. Discover available actions via `GET /v1/tasks/{task_id}/actions`, then pass the returned `action_type` here. `transition_to` is optional when the action has one target. It must be one of the transitions that action lists, otherwise the request is rejected with `400 task.transition_not_allowed`. An action the task doesn't offer in its current status, such as approving a task that is already approved, returns `400 task.no_action_for_status`.",
	},
	'tasks.reassignTask': {
		riskLevel: 'destructive',
		description:
			'Reassign a task to the given users/groups. Pass `replace=false` to add to the existing set instead of replacing it.',
	},
	'users.addUserRole': {
		riskLevel: 'destructive',
		description:
			"Assign a Lumos role to a user. Assigning an already-held role is a no-op that reports `message` instead of `role_added`. Returns 404 if `user_id` is unknown in the caller's organization.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Get one user by UUID. Returns 404 if the UUID is unknown in the caller's organization.",
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			"Get the user your API token belongs to. The response has the same fields as `GET /v1/users/{user_id}`, but custom attributes can't be expanded here.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			"List all of your company's users. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one. A page can hold fewer items than `page_size` while more results remain. Treat an absent `next_page_token`, not a short page, as the end of the list.",
	},
	'users.listAccounts': {
		riskLevel: 'read',
		description:
			"List the accounts held by one user. Returns 404 if `user_id` is unknown in the caller's organization. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter to fetch the next page. When `next_page_token` is `null`, the current page is the last one.",
	},
	'users.listUserRoles': {
		riskLevel: 'read',
		description:
			"List the Lumos roles assigned to one user. Returns 404 if `user_id` is unknown in the caller's organization.",
	},
	'users.removeUserRole': {
		riskLevel: 'destructive',
		description:
			"Unassign a Lumos role from a user. Removing a role the user does not hold is a no-op. Returns 404 if `user_id` is unknown in the caller's organization.",
	},
	'workflowSteps.listWorkflowSteps': {
		riskLevel: 'read',
		description:
			"List the workflow steps you can assemble into a workflow, each with the input schema it accepts. With `app_id`, the list adds that app's integration steps; without it, the list holds only the steps that need no app. Read this before `POST /v1/workflows` to learn which steps you can assemble and what inputs each one needs. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter. When `next_page_token` is `null`, the current page is the last one. Steps that cannot be represented as templates are omitted, so a page may hold fewer than `page_size` items while more results remain. Treat an absent `next_page_token`, not a short page, as the end of the results.",
	},
	'workflows.createWorkflow': {
		riskLevel: 'destructive',
		description:
			'Create a workflow definition. Build the `steps` from `GET /v1/workflow-steps?app_id={app_id}&type={workflow type}`, which lists the steps available for an app together with the input schema each one accepts. Pass the `type` you are creating here; without it, only the steps every workflow type accepts are listed. Creating a workflow does not put it to work. Bind it to an app or an entitlement through their workflow endpoints, for example `PUT /v1/apps/{app_id}/default-provisioning-workflow`. `type` and `app_id` are fixed once set.',
	},
	'workflows.deleteWorkflow': {
		riskLevel: 'destructive',
		description:
			"Delete a workflow definition by ID. These return 409: - `workflow.bound_delete_not_allowed`: the workflow is still an app's approval workflow, or an entitlement's approval, provisioning or deprovisioning workflow. Unbind it first. - `workflow.default_delete_not_allowed`: the workflow is an app's default workflow. An approval workflow override that was turned off doesn't block the delete. The workflow is removed from that entitlement too, so turning its override back on doesn't bring the workflow back. An approval chain can't be deleted on its own, so deleting one returns 422 `workflow.approval_chain_delete_not_supported`. Edit the approval workflow that uses it instead.",
	},
	'workflows.getWorkflow': {
		riskLevel: 'read',
		description:
			'Get a workflow definition by ID, including its steps. Returns 404 when the workflow contains steps this API cannot represent, which is the case for some workflows Lumos builds for you.',
	},
	'workflows.listWorkflows': {
		riskLevel: 'read',
		description:
			'List workflow definitions. Filter by type and/or app. Paginated via opaque cursor: pass the `next_page_token` value from the previous response back as the `page_token` query parameter. When `next_page_token` is `null`, the current page is the last one. Workflows with no public representation are omitted, so a page may hold fewer than `page_size` items while more results remain. Treat an absent `next_page_token` — not a short page — as the end of the results.',
	},
	'workflows.updateWorkflow': {
		riskLevel: 'destructive',
		description:
			'Update a workflow definition by ID. `type` and `app_id` are fixed at creation, so a change to `type` returns 400 `workflow.type_change_not_allowed` and a change to `app_id` returns 400 `workflow.app_reassignment_not_allowed`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof lumosEndpointsNested>;
