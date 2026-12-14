// Generated from Lumos's OpenAPI spec (https://api.lumos.com/v1/openapi.json,
// fetched 2026-12-12); lumos-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type LumosJsonValue =
	| null
	| boolean
	| number
	| string
	| LumosJsonValue[]
	| { [key: string]: LumosJsonValue | undefined };

export const LUMOS_OPERATION_IDS = [
	'accessPolicies.create',
	'accessPolicies.createDraft',
	'accessPolicies.delete',
	'accessPolicies.deleteDraft',
	'accessPolicies.get',
	'accessPolicies.getDraft',
	'accessPolicies.list',
	'accessPolicies.patchDraft',
	'accessPolicies.publishAccessPolicyDraft',
	'accessPolicies.update',
	'accessRequests.cancel',
	'accessRequests.create',
	'accessRequests.get',
	'accessRequests.list',
	'accessReviews.addAppsToAccessReview',
	'accessReviews.assignReviewers',
	'accessReviews.create',
	'accessReviews.delete',
	'accessReviews.deleteApp',
	'accessReviews.get',
	'accessReviews.getSubject',
	'accessReviews.launchAppReview',
	'accessReviews.list',
	'accessReviews.listScopeFilters',
	'accessReviews.listSubjectFilterValues',
	'accessReviews.listSubjectFilters',
	'accessReviews.listSubjects',
	'accessReviews.syncAppReview',
	'accessReviews.unassignReviewers',
	'accessReviews.update',
	'accounts.listAccountEntitlements',
	'accounts.listAccounts',
	'accounts.uploadAccounts',
	'activityLogs.list',
	'appCategories.listAppCategories',
	'apps.create',
	'apps.delete',
	'apps.disconnect',
	'apps.get',
	'apps.getAdmins',
	'apps.getAppApprovalWorkflow',
	'apps.getAppDeprovisioningWorkflow',
	'apps.getAppProvisioningWorkflow',
	'apps.getStoreCatalog',
	'apps.getStoreSettings',
	'apps.ignore',
	'apps.list',
	'apps.listAppEntitlements',
	'apps.listAppScopeFilters',
	'apps.listEntitlementCatalog',
	'apps.patchStoreSettings',
	'apps.restore',
	'apps.setAdmins',
	'apps.setAppApprovalWorkflow',
	'apps.setAppDeprovisioningWorkflow',
	'apps.setAppProvisioningWorkflow',
	'apps.triggerAppSync',
	'apps.update',
	'customAttributeDefinitions.getCustomAttributeDefinition',
	'customAttributeDefinitions.listCustomAttributeDefinitionConfigs',
	'customAttributeDefinitions.listCustomAttributeDefinitions',
	'entitlements.createEntitlement',
	'entitlements.deleteEntitlement',
	'entitlements.deleteEntitlementApprovalWorkflowOverride',
	'entitlements.getEntitlement',
	'entitlements.getEntitlementAppStoreSettings',
	'entitlements.getEntitlementApprovalWorkflowOverride',
	'entitlements.getEntitlementDeprovisioningWorkflow',
	'entitlements.getEntitlementProvisioningWorkflow',
	'entitlements.listEntitlementAccounts',
	'entitlements.listEntitlements',
	'entitlements.setEntitlementApprovalWorkflowOverride',
	'entitlements.setEntitlementDeprovisioningWorkflow',
	'entitlements.setEntitlementProvisioningWorkflow',
	'entitlements.updateEntitlement',
	'entitlements.updateEntitlementAppStoreSettings',
	'groups.getGroup',
	'groups.listGroupMembers',
	'groups.listGroups',
	'identityEvents.list',
	'inlineWebhooks.listInlineWebhooks',
	'integrations.getIntegration',
	'integrations.getIntegrationConnectionSchema',
	'integrations.listIntegrations',
	'knowledge.createKnowledgeContext',
	'knowledge.createSkill',
	'knowledge.deleteKnowledgeContext',
	'knowledge.getKnowledgeContext',
	'knowledge.getSkill',
	'knowledge.listKnowledgeContext',
	'knowledge.listSkills',
	'knowledge.putSkillFile',
	'knowledge.updateKnowledgeContext',
	'meta.get',
	'offboardings.cancel',
	'offboardings.create',
	'offboardings.get',
	'offboardings.list',
	'operations.getOperation',
	'preApprovalRules.createPreApprovalRule',
	'preApprovalRules.deletePreApprovalRule',
	'preApprovalRules.getPreApprovalRule',
	'preApprovalRules.listPreApprovalRules',
	'preApprovalRules.updatePreApprovalRule',
	'tasks.completeTask',
	'tasks.createTaskComment',
	'tasks.dismissTask',
	'tasks.getTask',
	'tasks.listTaskActions',
	'tasks.listTasks',
	'tasks.performTaskAction',
	'tasks.reassignTask',
	'users.addUserRole',
	'users.get',
	'users.getCurrent',
	'users.list',
	'users.listAccounts',
	'users.listUserRoles',
	'users.removeUserRole',
	'workflowSteps.listWorkflowSteps',
	'workflows.createWorkflow',
	'workflows.deleteWorkflow',
	'workflows.getWorkflow',
	'workflows.listWorkflows',
	'workflows.updateWorkflow',
] as const;

export type LumosOperationId = (typeof LUMOS_OPERATION_IDS)[number];

export type LumosAccessPolicyAppInputInput = {
	/** The ID of this app. */
	id: string;
	/** Whether requests created through this policy for this app are pre-approved. */
	is_preapproved?: boolean | null;
	/** The entitlements granted for this app. Omit, or send an empty list, to grant access to the app itself rather than to specific entitlements. */
	entitlements?: Array<LumosEntitlementRefInputInput> | null;
};

export type LumosAccessRequestCancelInputInput = {
	/** Reason for cancellation. */
	reason?: string | null;
};

/** One uploaded account. Unknown fields return 400. */
export type LumosAccountV1InputInput = {
	/** A unique identifier for this account, such as an account ID or email. */
	unique_identifier: string | null;
	/** The email of this account. */
	email?: string | null;
	/** The first name of the user. */
	first_name?: string | null;
	/** The last name of the user. */
	last_name?: string | null;
	/** The datetime of last activity of the user. */
	last_activity?: string | null;
	/** The datetime of last login of the user. */
	last_login?: string | null;
	/** The status of the account. */
	status?:
		| 'discovered'
		| 'staged'
		| 'access-created'
		| 'active'
		| 'archived'
		| 'suspended'
		| 'deprovisioned'
		| 'manually-removed'
		| 'access-removed'
		| 'non-corporate'
		| 'waiting-manual-removal'
		| null;
	/** The entitlements the account holds. */
	entitlements?: Array<LumosEntitlementV1InputInput>;
	/** The attributes of the account. */
	attributes?: Array<LumosAttributeV1InputInput>;
};

export type LumosActivityLogRollupProductAreaInput =
	| 'APP_STORE'
	| 'ACCESS_REVIEW'
	| 'VENDORS'
	| 'OTHER';

export type LumosAdminAssigneeInputInput = {
	/** The UUID of the user or group to make an admin. */
	id: string;
	/** Whether `id` names a `user` or a `group`. */
	type: 'user' | 'group';
};

/** An app to add to an access review. */
export type LumosAppReviewCreateInputInput = {
	/** The ID of the app to review, which `GET /v1/apps` returns as `id`. */
	app_id: string;
	/** What reviewers decide on: `accounts` reviews each account as a whole, `entitlements` reviews each entitlement an account holds. */
	review_type: 'accounts' | 'entitlements';
	/** Filters that narrow which accounts and entitlements the app review covers. Build them from the fields `GET /v1/apps/{app_id}/access-review-scope-filters` lists for this `review_type`. They can name at most 1,000 values in all. Omit them to review the whole app. To change them after the app… */
	filters?: Array<LumosFilterInput> | null;
};

/** Settings to change on one of the access review's app reviews. Omitted fields keep their value, and no field can be `null`. */
export type LumosAppReviewPatchInputInput = {
	/** The ID of an app review in this access review, which `GET /v1/access-reviews/{access_review_id}?expand=apps` returns as the `id` of an entry in `apps`. */
	app_review_id: string;
	/** The deprovisioning workflow that removes the accounts reviewers reject on this app review. It must belong to this app, be an `account-deprovisioning` workflow, and have at least one step. Accepted while the app review is `in-preparation`, `assigning-reviewers` or `in-review`, on an account… */
	removal_workflow?: LumosAppReviewRemovalWorkflowInputInput;
	/** Whether a removal needs evidence uploaded. `always` requires it for every removal. `default` requires it only when a person removes the access. */
	evidence_upload_setting?: 'always' | 'default';
};

export type LumosAppReviewRemovalWorkflowInputInput = {
	/** The workflow's ID, which `GET /v1/workflows?type=account-deprovisioning&app_id={app_id}` returns as `id`. */
	id: string;
};

/** One attribute on an uploaded account. Unknown fields return 400. */
export type LumosAttributeV1InputInput = {
	/** The unique identifier of the custom attribute */
	unique_identifier?: string | null;
	/** The type of the attribute. */
	type?: string;
	/** The name of the attribute. */
	name?: string;
};

export type LumosCustomIntakeFieldPatchInputInput = {
	/** Stable identifier for this field. Required when creating a field and immutable after creation. */
	reference_key: string;
	/** The kind of input shown for this field. Required when creating a field and immutable after creation. */
	field_type: LumosCustomIntakeFieldTypeInput;
	/** The question shown to the requester. */
	prompt: string;
	/** Additional guidance shown alongside the prompt. */
	description?: string | null;
	/** Whether the requester must answer this field to submit a request. */
	is_required: boolean;
	/** The selectable values for a 'dropdown' field. Dropdown fields require at least one option; 'text' fields cannot have options. */
	dropdown_options?: Array<string> | null;
};

export type LumosCustomIntakeFieldTypeInput = 'text' | 'dropdown';

export type LumosEligibilityClientMessageInputInput = {
	/** The message shown to the requester when the condition rejects a request. `null` means the default message: "Your request for <app> - <entitlement> failed because you are not authorized." */
	client_message?: string | null;
};

export type LumosEligibilityConditionInputInput = {
	/** Who can request this. A request that doesn't match is rejected before it is created, with the client message. `null` means no condition: everyone can request it. A condition is either a single check or several checks combined. A single check looks like `{"attribute": {"label": "<name>", "value":… */
	condition?: Record<string, LumosJsonValue> | null;
};

/** A reference to an entitlement. Unknown fields return 400. */
export type LumosEntitlementRefInputInput = {
	/** The UUID of the entitlement. */
	id: string;
};

export type LumosEntitlementTimeBasedAccessOverridePatchInputInput = {
	/** Full replacement list of time-based access option labels for this entitlement's override, referencing options already defined for your organization. Must contain at least one label; to clear the override entirely, send `time_based_access_override` itself as `null` rather than an empty list here. */
	options: Array<string>;
};

/** One entitlement on an uploaded account. Unknown fields return 400. */
export type LumosEntitlementV1InputInput = {
	/** The unique identifier of the entitlement. */
	unique_identifier?: string;
	/** The type of the entitlement. */
	type?: string;
	/** The name of the entitlement. */
	name?: string;
};

export type LumosExistingAssigneesInput = 'skip' | 'add' | 'replace';

/** One filter predicate. Unknown fields return 400. */
export type LumosFilterInput = {
	/** Field to filter on, named as the acting resource's filter options advertise it. Name a field at most once: filters are AND'ed together, so matching any of several values is one filter carrying them all. The reserved field `ids` targets resources by their own id: `EQ` matches exactly the ids… */
	field: string;
	/** Comparison to apply. Must be one the field advertises. */
	operator: LumosFilterOperatorInput;
	/** Values to compare against. How many are required depends on the operator: `IS_SET` and `NOT_SET` take none, `IN_DATE_RANGE` takes two, `EQ` and `NEQ` take one or more, and every other operator takes exactly one. A date field takes RFC 3339 timestamps, except under the relative operators such as… */
	values?: Array<string>;
};

/** Comparisons a selection filter may apply. */
export type LumosFilterOperatorInput =
	| 'EQ'
	| 'NEQ'
	| 'BEFORE'
	| 'AFTER'
	| 'CONTAINS'
	| 'NOT_CONTAINS'
	| 'IS_SET'
	| 'NOT_SET'
	| 'LAST_N_DAYS'
	| 'NEXT_N_DAYS'
	| 'LAST_N_WEEKS'
	| 'NEXT_N_WEEKS'
	| 'LAST_N_MONTHS'
	| 'NEXT_N_MONTHS'
	| 'IN_DATE_RANGE'
	| 'MORE_THAN_N_DAYS_AGO'
	| 'MORE_THAN_N_WEEKS_AGO'
	| 'MORE_THAN_N_MONTHS_AGO'
	| 'GT'
	| 'GTE'
	| 'LT'
	| 'LTE';

export type LumosKnowledgeProductScopeInput =
	| 'appstore'
	| 'access-reviews'
	| 'albus-chat'
	| 'global'
	| 'albus-deep-research'
	| 'identity-intelligence'
	| 'role-mining';

/** A reference to a user or group owner. Unknown fields return 400. */
export type LumosOwnerReferenceInputInput = {
	/** The UUID of the user or group. */
	id: string;
};

/** The full owner set. Both lists are replaced together, so a list you omit is cleared. */
export type LumosOwnersInputInput = {
	/** The users who own the resource. */
	users?: Array<LumosOwnerReferenceInputInput>;
	/** The groups that own the resource. */
	groups?: Array<LumosOwnerReferenceInputInput>;
};

/** A positional weekday for monthly or yearly recurrences. For example, "the first Monday of the month" is `{"weekday": 0, "n": 1}`. A plain integer weekday (0-6) covers the common case. Use this form only when you need an Nth occurrence, which a plain integer can't express. */
export type LumosPositionalWeekdayInput = {
	/** 0=Monday, 1=Tuesday, ..., 6=Sunday. */
	weekday: number;
	/** Which occurrence of the weekday within the period (e.g. 1 = first, -1 = last). None means every matching weekday. */
	n?: number | null;
};

/** A recurrence rule. Unknown keys return 400. */
export type LumosRecurrenceConfigInputInput = {
	/** Recurrence frequency. Use dateutil.rrule constants: YEARLY=0, MONTHLY=1, WEEKLY=2, DAILY=3, HOURLY=4, MINUTELY=5, SECONDLY=6. */
	freq: number;
	/** Interval between each recurrence. Defaults to 1 (every freq period). */
	interval?: number | null;
	/** Total number of occurrences. Mutually exclusive with until. */
	count?: number | null;
	/** End date/time for the recurrence. ISO 8601 datetime string. Mutually exclusive with count. */
	until?: string | null;
	/** Days of the week to recur on. 0=Monday, 1=Tuesday, ..., 6=Sunday. For positional weekdays (e.g. the first Monday of the month) use the {"weekday": N, "n": K} form, e.g. {"weekday": 0, "n": 1}. */
	byweekday?: Array<number | LumosPositionalWeekdayInput> | null;
	/** Months to recur on (1-12). */
	bymonth?: Array<number> | null;
	/** Days of the month to recur on (1-31, negative values count from end). */
	bymonthday?: Array<number> | null;
	/** Days of the year to recur on (1-366, negative values count from end). */
	byyearday?: Array<number> | null;
	/** Week numbers of the year to recur on (1-53, negative values count from end). */
	byweekno?: Array<number> | null;
	/** Positions within the recurrence set to include (e.g. -1 for last occurrence, 1 for first). */
	bysetpos?: Array<number> | null;
	/** Hours of the day to recur on (0-23). */
	byhour?: Array<number> | null;
	/** Minutes of the hour to recur on (0-59). */
	byminute?: Array<number> | null;
	/** Seconds of the minute to recur on (0-59). */
	bysecond?: Array<number> | null;
	/** Week start day. 0=Monday, 6=Sunday. Defaults to Monday. */
	wkst?: number | null;
};

export type LumosReviewerStrategyInput =
	| 'app-admin'
	| 'permission-owner'
	| 'manager'
	| 'explicit';

export type LumosSkillFileInputInput = {
	/** Path of the file within the skill: `SKILL.md` for its instructions, `custom-instructions.md` for your organization's additions, or any other path such as `references/setup.md` for a reference file. */
	path: string;
	/** Full text of the file. */
	content: string;
};

export type LumosTimeBasedAccessPatchInputInput = {
	/** Labels of your organization's time-based access options to enable for this app. Null or an empty list clears all app-specific options, reverting to your organization's defaults. */
	options?: Array<string> | null;
	/** Label of the option to pre-select on the request form. Null clears the pre-selection. */
	default?: string | null;
};

/** A single configured step in a workflow (request shape). */
export type LumosWorkflowStepInputInput = {
	/** Identifier (catalogue slug) for the step to execute. */
	step: string;
	/** The configured inputs for this step. */
	inputs?: Record<string, LumosJsonValue>;
};

export type LumosAccessPolicyAppOutput = {
	/** The ID of this app. */
	id?: string | null;
	/** The human-readable label of this app. */
	label?: string | null;
	/** Whether requests created via this access policy are pre-approved. */
	is_preapproved?: boolean | null;
	/** The entitlements granted for this app. */
	entitlements?: Array<LumosAccessPolicyEntitlementOutput> | null;
};

/** The draft version of an access policy. Owners, status and enablement belong to the policy rather than a version, so the draft leaves them out. Read them from `GET /v1/access-policies/{id}`. */
export type LumosAccessPolicyDraftOutput = {
	/** The name of the access policy. */
	name?: string | null;
	/** Explanation for why this policy exists. */
	business_justification?: string | null;
	/** The apps and entitlements granted by this access policy. */
	apps?: Array<LumosAccessPolicyAppOutput> | null;
	/** The Lumos Condition object determining which identities qualify for this policy. For more information, see the [Lumos Conditions documentation](https://docs.lumos.com/kb/life_cycle_management/building-conditions-in-lumos). */
	access_condition?: Record<string, LumosJsonValue> | null;
	/** True when the policy applies to everyone in your organization. In that case, `access_condition` holds the condition Lumos uses to match everyone. */
	is_everyone_condition?: boolean | null;
};

/** An entitlement granted by this access policy. `id` is the Entitlement UUID that `GET /v1/entitlements/{entitlement_uuid}` serves. */
export type LumosAccessPolicyEntitlementOutput = {
	/** The UUID of the entitlement. */
	id?: string | null;
	/** The human-readable label of this entitlement. */
	label?: string | null;
};

export type LumosAccessPolicyListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Access policies returned in this page. */
	access_policies?: Array<LumosAccessPolicyOutput> | null;
};

/** The full representation of an access policy returned by the V1 API. */
export type LumosAccessPolicyOutput = {
	/** The name of the access policy. */
	name?: string | null;
	/** Explanation for why this policy exists. */
	business_justification?: string | null;
	/** The apps and entitlements granted by this access policy. */
	apps?: Array<LumosAccessPolicyAppOutput> | null;
	/** The Lumos Condition object determining which identities qualify for this policy. For more information, see the [Lumos Conditions documentation](https://docs.lumos.com/kb/life_cycle_management/building-conditions-in-lumos). */
	access_condition?: Record<string, LumosJsonValue> | null;
	/** The unique ID of the access policy. */
	id?: string | null;
	/** The status of the access policy. */
	status?: string | null;
	/** Whether the access policy is enabled. */
	is_enabled?: boolean | null;
	/** The users and groups that own this access policy. Returned only with `expand=owners`, `owners.users`, or `owners.groups`. */
	owners?: LumosOwnersOutput | null;
	/** True when the policy applies to everyone in your organization. In that case, `access_condition` holds the condition Lumos uses to match everyone. */
	is_everyone_condition?: boolean | null;
};

export type LumosAccessRequest = {
	/** The ID of the access request. */
	id?: string | null;
	/** The ID of the app the request is for. */
	app_id?: string | null;
	/** The name of the app the request is for. */
	app_name?: string | null;
	/** The user who requested access. It's possible for one user to request access on another's behalf. None for system-initiated requests, such as automated onboarding policies, that have no human requester. */
	requester_user?: LumosUser | null;
	/** The user the request is for. */
	target_user?: LumosUser | null;
	/** The last approver, other than a manager, who approved or denied this request. None until such an approver acts. */
	supporter_user?: LumosUser | null;
	/** The current status of the request. */
	status?: string | null;
	/** The reason the user wrote for putting the access request into the given state, keyed by that status. */
	notes?: Record<string, string | null> | null;
	/** For time-based access, when the granted access is removed. None for permanent requests. */
	expires_at?: string | null;
	/** For time-based access requests, the number of seconds after provisioning at which access should be removed. None for permanent requests. */
	expiration_in_seconds?: number | null;
	/** When the request was made. */
	requested_at?: string | null;
	/** The entitlements requested. */
	entitlements?: Array<LumosAccessRequestEntitlement> | null;
	/** The tasks on this request that the caller can see. Only returned with `expand=tasks`. */
	tasks?: Array<LumosTask> | null;
	/** The requester's answers to the app's custom intake fields. Only returned with `expand=custom_fields`. */
	custom_fields?: Array<LumosAccessRequestCustomField> | null;
};

export type LumosAccessRequestCreateOutput = {
	/** The access requests created. One submission fans out into one request per app, so this is a list even when a single app was requested. */
	access_requests?: Array<LumosAccessRequest> | null;
};

/** One answer to an app's custom intake field, as stored on the request. */
export type LumosAccessRequestCustomField = {
	/** The field's `reference_key`, as `GET /v1/apps/{app_id}/appstore-settings` lists it. Null when the field was deleted after the request was made. */
	reference_key?: string | null;
	/** The question shown to the requester. */
	prompt?: string | null;
	/** The requester's answer. */
	response?: string | null;
};

export type LumosAccessRequestEntitlement = {
	/** The Entitlement UUID; `GET /v1/entitlements/{entitlement_uuid}` serves it. */
	id?: string | null;
	/** The entitlement's label. */
	label?: string | null;
};

export type LumosAccessRequestListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Access requests returned in this page. */
	access_requests?: Array<LumosAccessRequest> | null;
};

/** An access review is a campaign that reviews access across one or more apps. */
export type LumosAccessReview = {
	/** The access review's ID. */
	id?: string | null;
	/** A link to this access review in the Lumos web app. */
	url?: string | null;
	/** The access review's name, unique in your organization. */
	name?: string | null;
	/** Where the access review is in its lifecycle. `in-preparation`: its apps are importing, and it moves to `in-progress` when they finish. `in-progress`: the review is under way. `scheduled`: it waits for `target_launch_date`, and Lumos launches it on that date. `scheduled-in-preparation`: it is… */
	status?: string | null;
	/** How the access review was created: in the Lumos web app (`ui`), as the next run of a recurring review (`recurrence`), or through the API, CLI or MCP server (`api`, `cli`, `mcp`). */
	creation_path?: string | null;
	/** The ID of the user who created the access review. */
	created_by_id?: string | null;
	/** When reviewers' decisions are due. */
	deadline_at?: string | null;
	/** When the access review was completed. */
	completed_at?: string | null;
	/** The date a scheduled access review launches on. Null when it isn't scheduled. */
	target_launch_date?: string | null;
	/** The rule the access review recurs by. Null when it doesn't recur by rule. `recurrence_config` and `recurrence_days_frequency` are never both set. */
	recurrence_config?: LumosRecurrenceConfig | null;
	/** The number of days between runs of an access review that recurs on a fixed interval. Null when it doesn't. */
	recurrence_days_frequency?: number | null;
	/** When the access review was created. */
	created_at?: string | null;
	/** When the access review was last updated. */
	updated_at?: string | null;
	/** The access review's app reviews. Requires `expand=apps`. */
	apps?: Array<LumosAppReview> | null;
	/** The users and groups that own the access review, as the same `User` and `Group` that `GET /v1/users` and `GET /v1/groups` return. Owners can update the access review and get its owner notifications. Requires `expand=owners`. */
	owners?: LumosOwnersOutput | null;
};

export type LumosAccessReviewListResponse = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Access reviews returned in this page. */
	access_reviews?: Array<LumosAccessReview> | null;
};

/** One item in a v1 accounts list. */
export type LumosAccount = {
	/** The ID of this account. */
	id?: string | null;
	/** The ID of the app that owns this account. */
	app_id?: string | null;
	/** The type of this account: `user`, `role` (e.g. AWS), or `service` (e.g. GCP). */
	account_type?: string | null;
	/** The status of the account. */
	status?: string | null;
	/** The stable identifier of this account from the associated service. */
	unique_identifier?: string | null;
	/** The email of this account. */
	email?: string | null;
	/** The ID of the user associated with this account, or `null` if the account matches no user. */
	user_id?: string | null;
	/** The time that Lumos first discovered this account, in ISO 8601 format. */
	discovered_at?: string | null;
	/** The last time a user logged into this app, in ISO 8601 format. */
	last_login?: string | null;
	/** The last time a user completed an action tracked by Lumos, in ISO 8601 format. */
	last_activity?: string | null;
	/** The discovery methods through which Lumos identified this account. */
	sources?: Array<string> | null;
	/** The account's app. Present only with `expand=app`. */
	app?: LumosAppBase | null;
};

/** Lean account shape shared across v1 responses. */
export type LumosAccountBase = {
	/** The ID of this account. */
	id?: string | null;
	/** The ID of the app that owns this account. */
	app_id?: string | null;
	/** The type of this account: `user`, `role` (e.g. AWS), or `service` (e.g. GCP). */
	account_type?: string | null;
	/** The status of the account. */
	status?: string | null;
};

export type LumosAccountListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Accounts returned in this page. */
	accounts?: Array<LumosAccountBase> | null;
};

export type LumosActivityLog = {
	/** Unique hash of this event. Use it to skip events you've processed. */
	event_hash?: string | null;
	/** The machine-readable name of the action, such as `ACCESS_POLICY_DELETED`. */
	event_type?: string | null;
	/** A human-readable description of the action. It can be empty. */
	event_type_user_friendly?: string | null;
	/** Result: `Succeeded`, `Failed`, or `Invalid or Misconfigured Action`. */
	outcome?: string | null;
	/** The objects the action was performed on. In each entry, `target_type` says what kind of object it is, such as `App`, `User`, or `Access Request`, and the other keys hold that object's fields. */
	targets?: Array<Record<string, LumosJsonValue>> | null;
	/** Who performed the action. `actor_type` says what kind of actor it is, such as `Lumos user` or `Lumos System`, and the other keys hold the actor's fields. */
	actor?: Record<string, LumosJsonValue> | null;
	/** When Lumos learned the action began, as an ISO 8601 timestamp. */
	event_began_at?: string | null;
	/** Extra details about the event. Which keys appear depends on the event type, and empty ones are left out. Examples include `business_justification`, `access_length`, `permissions`, and `error_message`. */
	event_metadata?: Record<string, LumosJsonValue> | null;
};

export type LumosActivityLogListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Activity logs returned in this page. */
	activity_logs?: Array<LumosActivityLog> | null;
};

export type LumosAdminAssignee = {
	/** The UUID of the admin user or group. */
	id?: string | null;
	/** Whether this admin is a `user` or a `group`. */
	type?: string | null;
};

export type LumosAiRecommendation = {
	/** What AI Assist recommends. A `suggest-` value recommends a decision and leaves it to the reviewer, and an `auto-` value is a decision AI Assist made itself. Neither prefix says how confident it is. `unclear` is no recommendation. */
	decision?: string | null;
	/** The kind of finding behind the recommendation, e.g. `Unusual Access`. Free text — group on it, but do not branch on a fixed set. */
	decision_category?: string | null;
	/** Why the recommendation was made, in plain language. */
	reasoning?: string | null;
};

/** A single field-level error (used for validation failures). */
export type LumosApiErrorField = {
	/** Input field this error refers to, e.g. 'steps[2].inputs.group_id'. */
	field?: string | null;
	/** Stable machine-readable code for this field error. */
	code?: string | null;
	/** Human-readable description of the field error. */
	message?: string | null;
};

export type LumosAppAdminsResponse = {
	/** Users and groups that administer this app: users first, each sorted by id. */
	admins?: Array<LumosAdminAssignee> | null;
};

/** Fields shared by the admin-facing and end-user-facing app views. */
export type LumosAppBase = {
	/** The unique identifier of the app. */
	id?: string | null;
	/** The display name of the app. */
	label?: string | null;
	/** The catalog identifier of the underlying app (e.g. "github.com"). Custom apps return "custom". */
	app_class_id?: string | null;
	/** The app-instance identifier distinguishing multiple instances of the same app. */
	instance_id?: string | null;
	/** URL of the app logo image. */
	logo_url?: string | null;
	/** URL of the app's official website. */
	website_url?: string | null;
	/** The category this app belongs to. */
	category?: string | null;
	/** A description of the app. */
	description?: string | null;
	/** The lifecycle status of this app. One of `discovered`, `in-review`, `needs-review`, `approved`, `blocklisted`, `deprecated`. */
	status?: string | null;
	/** Whether this app has been disconnected (its stored credentials removed via `POST /v1/apps/{app_id}:disconnect`). A disconnected app is excluded from `GET /v1/apps?disconnected=false`; reconnect it by sending credentials to `PATCH /v1/apps/{app_id}`. */
	disconnected?: boolean | null;
};

export type LumosAppCategory = {
	/** The category name. This is the exact string the `category` field reports on `GET /v1/apps` and `GET /v1/apps/{app_id}`. */
	label?: string | null;
};

export type LumosAppCategoryListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Every category an app can belong to, ordered by label. */
	app_categories?: Array<LumosAppCategory> | null;
};

export type LumosAppListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Apps returned in this page. */
	apps?: Array<LumosAppResponse> | null;
};

export type LumosAppResponse = {
	/** The unique identifier of the app. */
	id?: string | null;
	/** The display name of the app. */
	label?: string | null;
	/** The catalog identifier of the underlying app (e.g. "github.com"). Custom apps return "custom". */
	app_class_id?: string | null;
	/** The app-instance identifier distinguishing multiple instances of the same app. */
	instance_id?: string | null;
	/** URL of the app logo image. */
	logo_url?: string | null;
	/** URL of the app's official website. */
	website_url?: string | null;
	/** The category this app belongs to. */
	category?: string | null;
	/** A description of the app. */
	description?: string | null;
	/** The lifecycle status of this app. One of `discovered`, `in-review`, `needs-review`, `approved`, `blocklisted`, `deprecated`. */
	status?: string | null;
	/** Whether this app has been disconnected (its stored credentials removed via `POST /v1/apps/{app_id}:disconnect`). A disconnected app is excluded from `GET /v1/apps?disconnected=false`; reconnect it by sending credentials to `PATCH /v1/apps/{app_id}`. */
	disconnected?: boolean | null;
	/** Whether an admin has ignored this app, which hides it from app lists in the Lumos UI. */
	ignored?: boolean | null;
	/** The display name set for this app in your organization, exactly as written. `label` shows it when set. Null when the app uses its default name. A custom app has no default name, so on one this is always the name it shows. */
	label_override?: string | null;
	/** The description set for this app in your organization, exactly as written. `description` shows it when set. Null when the app uses its default description. A custom app has no default description, so on one this is always the description it shows. */
	description_override?: string | null;
	/** The category set for this app in your organization, exactly as written. `category` shows it when set. Null when the app uses its default category. A custom app has no default category, so on one this is always the category it shows. */
	category_override?: string | null;
	/** The logo URL set for this app in your organization, exactly as written. `logo_url` shows it when set. Null when the app uses its default logo. */
	logo_url_override?: string | null;
	/** The website URL set for this app in your organization, exactly as written. `website_url` shows it when set. Null when the app uses its default website, if any. */
	website_url_override?: string | null;
	/** Custom message shown to the requester after their access request is approved. Omitted when none is set. */
	post_approval_message?: string | null;
	/** Users and groups that administer this app. Only present when expand=admins is requested. */
	admins?: Array<LumosAdminAssignee> | null;
	/** The approval workflow for this app. Returns {id} by default; expand with expand=approval_workflow for the full workflow object. Omitted entirely if the caller lacks read access to approval workflow templates. */
	approval_workflow?: (LumosWorkflow | LumosWorkflowRef) | null;
	/** The default provisioning workflow for this app. Returns {id} by default; expand with expand=default_provisioning_workflow for the full workflow object. Omitted entirely if the caller lacks read access to AppStore item workflows. */
	default_provisioning_workflow?: (LumosWorkflow | LumosWorkflowRef) | null;
	/** The default deprovisioning workflow for this app. Returns {id} by default; expand with expand=default_deprovisioning_workflow for the full workflow object. Omitted entirely if the caller lacks read access to AppStore item workflows. */
	default_deprovisioning_workflow?: (LumosWorkflow | LumosWorkflowRef) | null;
	/** AppStore membership and settings. Present when the caller has read access to AppStore items. Returns {in_app_store} by default; expand with expand=appstore_settings for the full settings object. */
	appstore_settings?:
		| (LumosAppStoreSettingsCompact | LumosAppStoreSettingsResponse)
		| null;
	/** Custom attributes configured on this app. Only present when expand=custom_attributes is requested. */
	custom_attributes?: Record<string, LumosCustomAttribute> | null;
	/** The state of this app's most recent sync: `syncing` while one is running, `success` or `failed` once it finished. Omitted when no sync result is recorded — the app has never synced, or was disconnected. */
	sync_status?: string | null;
};

/** One app within an access review. */
export type LumosAppReview = {
	/** The app review's ID. */
	id?: string | null;
	/** Where the app review is in its lifecycle. `in-preparation`: the app's accounts and entitlements are still importing. `assigning-reviewers`: the import is done and the review has not launched. `in-review`: reviewers are making decisions. `in-removals`: the decisions are final and rejected access… */
	status?: string | null;
	/** When the app review launched. */
	launched_at?: string | null;
	/** A link to this app review in the Lumos web app. */
	url?: string | null;
	/** The ID of the app under review. */
	app_id?: string | null;
	/** The app's display name. */
	app_name?: string | null;
	/** How Lumos discovered the app, such as `okta`, `integration` or `manual`. An app found several ways lists each of them. This describes how Lumos found the app, not where the review's data comes from. */
	app_sources?: Array<string> | null;
	/** What reviewers decide on: `accounts` reviews each account as a whole, `entitlements` reviews each entitlement an account holds. */
	review_type?: string | null;
	/** When Lumos last synced the app from its integration. An app review imports from that synced data. */
	app_last_synced_at?: string | null;
	/** When this app review last imported the app's accounts and entitlements. Reviewers decide on the imported data, not on live data. A value older than `app_last_synced_at` means the import is behind the app. */
	last_synced_at?: string | null;
	/** When the app review was completed. */
	completed_at?: string | null;
	/** The deprovisioning workflow that removes the accounts reviewers reject on this app review. Null when none is set. */
	removal_workflow?: LumosRemovalWorkflowRef | null;
	/** Whether a removal needs evidence uploaded. `always` requires it for every removal. `default` requires it only when a person removes the access. Null when the app review has no setting. */
	evidence_upload_setting?: string | null;
	/** The filters that scope this app review, in the shape you send `filters` in. A filter that names a user, account, entitlement or group gives its ID. A stored whole-number range reads back as its `GTE` and `LTE`. A stored value this leaves out is listed in `omitted_filters`. `:sync` refuses a… */
	filters?: Array<LumosFilter> | null;
	/** The stored scope filter values that `filters` leaves out, one entry per value. The app review is still scoped by them. `:sync` replaces the whole scope, so sending `filters` back as they are removes these values from it. Empty when `filters` shows the whole scope. */
	omitted_filters?: Array<LumosOmittedFilter> | null;
};

/** An app review's ID, status and launch time, as `:launch` returns them. */
export type LumosAppReviewSummary = {
	/** The app review's ID. */
	id?: string | null;
	/** Where the app review is in its lifecycle. `in-preparation`: the app's accounts and entitlements are still importing. `assigning-reviewers`: the import is done and the review has not launched. `in-review`: reviewers are making decisions. `in-removals`: the decisions are final and rejected access… */
	status?: string | null;
	/** When the app review launched. */
	launched_at?: string | null;
};

/** An app as the AppStore catalog shows it to a requester. It leaves out admin-only fields: workflow bindings, `post_approval_message`, `admins`, and `custom_attributes`. */
export type LumosAppStoreCatalogAppResponse = {
	/** The unique identifier of the app. */
	id?: string | null;
	/** The display name of the app. */
	label?: string | null;
	/** The catalog identifier of the underlying app (e.g. "github.com"). Custom apps return "custom". */
	app_class_id?: string | null;
	/** The app-instance identifier distinguishing multiple instances of the same app. */
	instance_id?: string | null;
	/** URL of the app logo image. */
	logo_url?: string | null;
	/** URL of the app's official website. */
	website_url?: string | null;
	/** The category this app belongs to. */
	category?: string | null;
	/** A description of the app. */
	description?: string | null;
	/** The lifecycle status of this app. One of `discovered`, `in-review`, `needs-review`, `approved`, `blocklisted`, `deprecated`. */
	status?: string | null;
	/** Whether this app has been disconnected (its stored credentials removed via `POST /v1/apps/{app_id}:disconnect`). A disconnected app is excluded from `GET /v1/apps?disconnected=false`; reconnect it by sending credentials to `PATCH /v1/apps/{app_id}`. */
	disconnected?: boolean | null;
	/** How to request this app: its AppStore request settings. */
	appstore_settings?: LumosAppStoreCatalogSettingsResponse | null;
};

export type LumosAppStoreCatalogListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Catalog apps returned in this page. */
	apps?: Array<LumosAppStoreCatalogAppResponse> | null;
};

/** An app's AppStore settings as the AppStore catalog shows them. `in_app_store` and `catalog_visibility` are left out: every app in the catalog is in the AppStore, and the catalog has already applied its visibility. */
export type LumosAppStoreCatalogSettingsResponse = {
	/** Custom instructions shown to a requester when they open the access-request form. Null means no custom instructions are set. */
	request_instructions?: string | null;
	/** When true, requesters may select which entitlement to request. When false, the default entitlement is used automatically and only approvers can change it. An app that was never configured reports the value Lumos applies when validating its access requests, which may be false. */
	allow_permission_selection?: boolean | null;
	/** When true, requesters may select more than one entitlement in a single request. */
	allow_multiple_permission_selection?: boolean | null;
	/** UUIDs of the groups whose members may request this app. Null means everyone in your organization can request the app. */
	allowed_requester_group_uuids?: Array<string> | null;
	/** Time-based access configuration for this app. */
	time_based_access?: LumosTimeBasedAccess | null;
	/** Deprecated: use `eligibility_condition`. UUID of the inline webhook called to validate access requests before approval. Null means no validation webhook is configured. When request eligibility is enabled for your organization, this is the webhook only when `eligibility_condition` is exactly that… */
	request_validation_webhook_uuid?: string | null;
	/** If set, requesting this app redirects the user to this URL instead of going through the normal access-request flow. Null means no redirect is configured. Max 2048 characters. */
	redirect_url?: string | null;
	/** The entitlement pre-selected by default when a user opens the request form. Null means no default is set. */
	default_entitlement?: LumosEntitlementRef | null;
	/** Custom form questions shown to requesters before they submit an access request. Null means no custom fields are configured. */
	custom_intake_fields?: Array<LumosCustomIntakeField> | null;
};

export type LumosAppStoreSettingsCompact = {
	/** Whether this app is visible in AppStore for config/management. */
	in_app_store?: boolean | null;
};

export type LumosAppStoreSettingsResponse = {
	/** Custom instructions shown to a requester when they open the access-request form. Null means no custom instructions are set. */
	request_instructions?: string | null;
	/** When true, requesters may select which entitlement to request. When false, the default entitlement is used automatically and only approvers can change it. An app that was never configured reports the value Lumos applies when validating its access requests, which may be false. */
	allow_permission_selection?: boolean | null;
	/** When true, requesters may select more than one entitlement in a single request. */
	allow_multiple_permission_selection?: boolean | null;
	/** UUIDs of the groups whose members may request this app. Null means everyone in your organization can request the app. */
	allowed_requester_group_uuids?: Array<string> | null;
	/** Time-based access configuration for this app. */
	time_based_access?: LumosTimeBasedAccess | null;
	/** Deprecated: use `eligibility_condition`. UUID of the inline webhook called to validate access requests before approval. Null means no validation webhook is configured. When request eligibility is enabled for your organization, this is the webhook only when `eligibility_condition` is exactly that… */
	request_validation_webhook_uuid?: string | null;
	/** If set, requesting this app redirects the user to this URL instead of going through the normal access-request flow. Null means no redirect is configured. Max 2048 characters. */
	redirect_url?: string | null;
	/** The entitlement pre-selected by default when a user opens the request form. Null means no default is set. */
	default_entitlement?: LumosEntitlementRef | null;
	/** Custom form questions shown to requesters before they submit an access request. Null means no custom fields are configured. */
	custom_intake_fields?: Array<LumosCustomIntakeField> | null;
	/** Whether this app is listed in the AppStore catalog. */
	in_app_store?: boolean | null;
	/** Visibility of the app within the catalog. "visible" — shown in browse and search; "search-only" — returned only by search, not in browse; "hidden" — enrolled but not visible to requesters. */
	catalog_visibility?: string | null;
	/** Who can request this app. An entitlement uses it unless it overrides it. Present only when request eligibility is enabled for your organization. */
	eligibility_condition?: LumosEligibilityCondition | null;
	/** The message shown when `eligibility_condition` rejects a request. An entitlement uses it unless it overrides it. Present only when request eligibility is enabled for your organization. */
	eligibility_client_message?: LumosEligibilityClientMessage | null;
};

export type LumosApplicationTagOutput = {
	/** UUID of the application tag. */
	id?: string | null;
	/** Display name of the application tag. */
	name?: string | null;
};

export type LumosBaseApp = {
	/** The ID of this app. */
	id?: string | null;
};

/** What a bulk action was asked to act on, and what it managed to act on. */
export type LumosBulkActionResult = {
	/** Number of resources the selection resolved to. */
	matched_count?: number | null;
	/** Number of resources the action was applied to. Every other matched resource is named in `skipped` or `errors`. */
	applied_count?: number | null;
	/** Resources the action left as they were because the request asked it to, each naming the resource by its id in `field` and the reason in `code`. A skip is not a failure. */
	skipped?: Array<LumosApiErrorField> | null;
	/** Per-resource failures, each naming the resource it is about by its id in `field`. Empty when every matched resource was applied or skipped. */
	errors?: Array<LumosApiErrorField> | null;
};

export type LumosCustomAttribute = {
	/** The type of custom attribute. Only text and user options are available today */
	type?: string | null;
	/** The value of the attribute for an individual Order */
	value?: (string | Array<LumosUser> | number) | null;
};

/** One source of a definition's values: a connected app's attribute, or one your team defined in Lumos. When an entity holds values from several, the highest-priority one wins. */
export type LumosCustomAttributeConfig = {
	/** The attribute's name in its source. */
	name?: string | null;
	/** UUID of the app this config belongs to. Null when it has none, or its app no longer exists. */
	app_id?: string | null;
	/** Rank among the definition's configs; `0` is highest. Configs that tie all contribute values. */
	priority?: number | null;
	/** The type of value this config holds. */
	attribute_type?: string | null;
	/** Where this config comes from: `synced` from a connected app, `native` defined by your team in Lumos, or `ai-generated` inferred by Lumos. */
	source_type?: string | null;
};

export type LumosCustomAttributeConfigListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** The definition's configs in this page, highest priority first. */
	custom_attribute_configs?: Array<LumosCustomAttributeConfig> | null;
};

/** A custom-attribute definition: the schema behind custom-attribute values. There is one definition per `label`, unified across every app that supplies it. */
export type LumosCustomAttributeDefinition = {
	/** UUID of this definition. */
	id?: string | null;
	/** Display name, unique among your organization's definitions of a config_type. */
	label?: string | null;
	/** Representative machine/synced attribute name. */
	name?: string | null;
	/** The type of value the attribute holds. */
	attribute_type?: string | null;
	/** Entity type this attribute attaches to. Always `user`. */
	config_type?: string | null;
	/** Where the attribute comes from: `synced` from a connected app, `native` defined by your team in Lumos, or `ai-generated` inferred by Lumos. */
	source_type?: string | null;
};

export type LumosCustomAttributeDefinitionListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Custom attribute definitions returned in this page. */
	custom_attribute_definitions?: Array<LumosCustomAttributeDefinition> | null;
};

export type LumosCustomIntakeField = {
	/** Stable identifier for this field. It is unique within the app and cannot be changed. */
	reference_key?: string | null;
	/** The kind of input shown for this custom intake field. */
	field_type?: LumosCustomIntakeFieldType | null;
	/** The question shown to the requester. */
	prompt?: string | null;
	/** Additional guidance shown alongside the prompt. */
	description?: string | null;
	/** Whether the requester must answer this field to submit a request. */
	is_required?: boolean | null;
	/** Selectable options for this field. Present only when field_type is "dropdown". */
	dropdown_options?: Array<string> | null;
};

export type LumosCustomIntakeFieldType = string;

export type LumosDisconnectIntegrationOutput = {
	/** The app's `id`. */
	id?: string | null;
	/** The canonical integration identifier. */
	app_class_id?: string | null;
	/** Confirms the app was disconnected. Always `true` on a successful response — the app's stored credentials were removed and it was returned to a connectable state (or its record deleted when no users remained). */
	disconnected?: boolean | null;
};

/** A page of accounts, each carrying the full v1 account payload. */
export type LumosDomainAccountListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Accounts returned in this page. */
	accounts?: Array<LumosAccount> | null;
};

export type LumosEligibilityClientMessage = {
	/** The message shown to the requester when the condition rejects a request. `null` means the default message: "Your request for <app> - <entitlement> failed because you are not authorized." */
	client_message?: string | null;
};

export type LumosEligibilityCondition = {
	/** Who can request this. A request that doesn't match is rejected before it is created, with the client message. `null` means no condition: everyone can request it. A condition is either a single check or several checks combined. A single check looks like `{"attribute": {"label": "<name>", "value":… */
	condition?: Record<string, LumosJsonValue> | null;
};

export type LumosEntitlementAppStoreCatalogListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Entitlements returned in this page. */
	entitlements?: Array<LumosEntitlementAppStoreCatalogOutput> | null;
};

/** An entitlement as it appears in a single app's AppStore entitlement catalog. It carries a subset of `EntitlementOutput`'s fields, leaving out admin-only ones such as workflow bindings, `visible_in_appstore`, and `allowed_requester_groups`. */
export type LumosEntitlementAppStoreCatalogOutput = {
	/** The ID of this entitlement. */
	id?: string | null;
	/** Human-readable label for the entitlement (e.g. a role or license name). */
	label?: string | null;
	/** How this entitlement was discovered. `manual` is created in Lumos; other values come from an upstream integration. */
	source?: string | null;
	/** Optional long-form description of the entitlement. */
	description?: string | null;
	/** This entitlement's effective time-based access options -- its own, if overridden, otherwise inherited from the app or your organization. */
	time_based_access?: Array<LumosTimeBasedAccessOverrideOption> | null;
};

export type LumosEntitlementAppStoreSettings = {
	/** Whether this entitlement is visible in the AppStore catalog. */
	visible_in_appstore?: boolean | null;
	/** UUIDs of groups whose members may request this entitlement, overriding the app's allowed requester groups. `null` means this entitlement inherits the app's allowed requester groups. An empty list means the override is on with no group restriction: anyone can request this entitlement, even if the… */
	allowed_requester_group_uuids_override?: Array<string> | null;
	/** This entitlement's own time-based access options. Null means this entitlement inherits the app's time-based access options. */
	time_based_access_override?: LumosTimeBasedAccessOverride | null;
	/** Deprecated: use `eligibility_condition_override`. UUID of the inline webhook called to validate access requests for this entitlement. `null` means no webhook is set on this entitlement. Nothing is inherited from the app. When request eligibility is enabled for your organization, this is the… */
	request_validation_webhook_uuid?: string | null;
	/** This entitlement's own eligibility condition, overriding the app's `eligibility_condition`. `null` means this entitlement inherits the app's. `{"condition": null}` means the override is on with no condition: anyone can request this entitlement, even if the app has a condition. Present only when… */
	eligibility_condition_override?: LumosEligibilityCondition | null;
	/** This entitlement's own message for when its condition rejects a request, overriding the app's `eligibility_client_message`. `null` means this entitlement inherits the app's. `{"client_message": null}` means the default message. Present only when request eligibility is enabled for your organization. */
	eligibility_client_message_override?: LumosEligibilityClientMessage | null;
};

export type LumosEntitlementListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Entitlements returned in this page. */
	entitlements?: Array<LumosEntitlementOutput> | null;
};

/** Public-API representation of an Entitlement. */
export type LumosEntitlementOutput = {
	/** The ID of this entitlement. */
	id?: string | null;
	/** The ID of the app that owns this entitlement. */
	app_id?: string | null;
	/** Human-readable label for the entitlement (e.g. a role or license name). */
	label?: string | null;
	/** Human-readable label for the entitlement's type (e.g. 'Role', 'License', 'Group'). */
	entitlement_type_label?: string | null;
	/** The entitlement's identifier within its app: the upstream system's ID for a synced entitlement, or one Lumos assigns for an entitlement created in Lumos. To give an uploaded account this entitlement, send this value as the entitlement's `unique_identifier` in `POST /v1/accounts:upload`. */
	unique_identifier?: string | null;
	/** How this entitlement was discovered. `manual` is created in Lumos; other values come from an upstream integration. */
	source?: string | null;
	/** The description shown to requesters: `description_override` if set, otherwise the integration's own description. Read-only; set `description_override` instead. */
	description?: string | null;
	/** The description set in Lumos, kept across syncs. Null when none is set, and the entitlement shows its integration's description. */
	description_override?: string | null;
	/** The entitlement's approval workflow override. Returns {id} by default; expand with expand=approval_workflow_override for the full workflow. */
	approval_workflow_override?: (LumosWorkflow | LumosWorkflowRef) | null;
	/** The entitlement's provisioning workflow. Returns {id} by default; expand with expand=provisioning_workflow for the full workflow. */
	provisioning_workflow?: (LumosWorkflow | LumosWorkflowRef) | null;
	/** The entitlement's deprovisioning workflow. Returns {id} by default; expand with expand=deprovisioning_workflow for the full workflow. */
	deprovisioning_workflow?: (LumosWorkflow | LumosWorkflowRef) | null;
	/** This entitlement's own custom approval message, shown to requesters when the entitlement is approved, overriding the app's. Null means this entitlement inherits the app's approval message. */
	custom_approval_message_override?: string | null;
	/** The entitlement's AppStore-catalog settings. Null unless expanded with expand=appstore_settings. Omitted entirely (not present, not null) when the parent app isn't enrolled in the AppStore. */
	appstore_settings?: LumosEntitlementAppStoreSettings | null;
};

/** Reference to an Entitlement embedded in another resource (e.g. AppStoreSettingsResponse). */
export type LumosEntitlementRef = {
	/** The UUID of the entitlement. */
	id?: string | null;
};

export type LumosEvidenceRequiredBy = string;

/** One filter predicate. Unknown fields return 400. */
export type LumosFilter = {
	/** Field to filter on, named as the acting resource's filter options advertise it. Name a field at most once: filters are AND'ed together, so matching any of several values is one filter carrying them all. The reserved field `ids` targets resources by their own id: `EQ` matches exactly the ids… */
	field?: string | null;
	/** Comparison to apply. Must be one the field advertises. */
	operator?: LumosFilterOperator | null;
	/** Values to compare against. How many are required depends on the operator: `IS_SET` and `NOT_SET` take none, `IN_DATE_RANGE` takes two, `EQ` and `NEQ` take one or more, and every other operator takes exactly one. A date field takes RFC 3339 timestamps, except under the relative operators such as… */
	values?: Array<string> | null;
};

/** Value types a filterable field may hold. */
export type LumosFilterDataType = string;

/** Comparisons a selection filter may apply. */
export type LumosFilterOperator = string;

/** One filterable field, as advertised to callers building filter criteria. */
export type LumosFilterOption = {
	/** Field name to use in a selection filter. */
	field?: string | null;
	/** Display label for the field. */
	label?: string | null;
	/** Type of the field's values, which determines the operators it accepts. */
	datatype?: LumosFilterDataType | null;
	/** Operators this field accepts. */
	operators?: Array<LumosFilterOperator> | null;
	/** Values this field accepts, for a field drawn from a fixed set. Empty when the field accepts free-form values. When `discovery_endpoint` is set, holds only the values the resource defines itself, such as `none`, if it has any. */
	values?: Array<LumosFilterValue> | null;
	/** Where to page through this field's values when they are too many to list here. It is a relative URL with every scoping parameter the server already knows filled in. Narrow and page it with the query parameters that endpoint documents. Reading it needs that endpoint's own permission. Send an… */
	discovery_endpoint?: string | null;
};

/** One value a field accepts, and the label a UI shows for it. */
export type LumosFilterValue = {
	/** Machine-matchable value. Send this in a filter's `values`. */
	value?: string | null;
	/** Display-only label. Sending this as a value is rejected. */
	label?: string | null;
};

/** A group in your organization. */
export type LumosGroup = {
	/** The ID of this group. */
	id?: string | null;
	/** The ID of the app this group is synced from. */
	app_id?: string | null;
	/** The ID of this group, specific to the integration. */
	integration_specific_id?: string | null;
	/** The name of this group. */
	name?: string | null;
	/** The description of this group. */
	description?: string | null;
	/** The lifecycle of this group. */
	group_lifecycle?: string | null;
	/** The catalog identifier of the integration this group is synced from, such as `okta.com`. It is the integration's `app_class_id`, not the app's ID. */
	source_app_id?: string | null;
};

export type LumosGroupListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Groups returned in this page. */
	groups?: Array<LumosGroup> | null;
};

export type LumosGroupMemberListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Group members returned in this page. */
	users?: Array<LumosUser> | null;
};

export type LumosIdentityEvent = {
	/** Unique identifier for this identity event. */
	id?: string | null;
	/** UUID of the user whose attribute changed. */
	user_id?: string | null;
	/** Timestamp (ISO-8601) when the change was detected. */
	detected_time?: string | null;
	/** The field that changed. */
	changed_field?: string | null;
	/** Previous value of the changed field. */
	old_field_value?: string | null;
	/** New value of the changed field. */
	new_field_value?: string | null;
};

export type LumosIdentityEventListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Identity events returned in this page. */
	identity_events?: Array<LumosIdentityEvent> | null;
};

export type LumosInlineWebhook = {
	/** The ID of this inline webhook. */
	id?: string | null;
	/** What this inline webhook is wired into. */
	type?: string | null;
	/** The name of this inline webhook. */
	name?: string | null;
	/** The description of this inline webhook. */
	description?: string | null;
	/** The fields of a provisioning webhook's response `data` object that later workflow steps can reference, as a JSON Schema object whose `properties` name each field and its type (`string`, `number` or `boolean`). A workflow references a field as `steps.<step label>.<field>`. Null when the webhook… */
	returned_fields?: Record<string, LumosJsonValue> | null;
};

export type LumosInlineWebhookListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Inline webhooks returned in this page. */
	inline_webhooks?: Array<LumosInlineWebhook> | null;
};

/** Schema describing a single input parameter for a workflow step. */
export type LumosInputParameterSchema = {
	/** The type of the parameter. */
	type?: string | null;
	/** A human-readable label for the parameter. */
	label?: string | null;
	/** Whether the parameter is required. */
	required?: boolean | null;
	/** Whether the parameter should be hidden. */
	hidden?: boolean | null;
	/** The JSON forms an assignee parameter accepts, one per assignee. Omitted for any other parameter. */
	description?: string | null;
	/** Available options for the value of this field. */
	options?: Array<string> | null;
	/** The JSON Schema for the expected structure of an object or array parameter. It comes from the underlying OpenAPI operation, as close to verbatim as possible. */
	json_schema?: Record<string, LumosJsonValue> | null;
};

export type LumosIntegrationCatalogListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Integrations returned in this page. */
	integrations?: Array<LumosIntegrationCatalogOutput> | null;
};

/** A connectable integration from the app catalog (not a connected instance). Read via the integration catalog endpoints. Carries catalog metadata only — no connection status. To read the state of an integration you have connected, use the Apps API. */
export type LumosIntegrationCatalogOutput = {
	/** Canonical identifier of the integration (e.g. `okta.com`). Pass it as `app_class_id` when connecting it with the Apps API's create endpoint. */
	app_class_id?: string | null;
	/** Display name of the integration. */
	name?: string | null;
	/** Short description of the integration. */
	description?: string | null;
	/** Category of the integration (e.g. `IT & Security`). */
	category?: string | null;
	/** URL of the integration's logo. */
	logo_url?: string | null;
};

/** An integration's *connection schema* — the `auth` and `settings` a caller must supply to connect it. Read it to discover how to connect an integration before connecting it. */
export type LumosIntegrationConnectionSchemaOutput = {
	/** Canonical identifier of the integration the schema is for (echoes the request). */
	app_class_id?: string | null;
	/** Draft-07 JSON Schema describing the `auth` object to pass to the Apps API's create endpoint. Properties are the credential keys the integration accepts; secret fields are marked `writeOnly`, and fixed-choice fields carry an `enum`. Most integrations use a flat object with credential keys at the… */
	auth_schema?: Record<string, LumosJsonValue> | null;
	/** JSON Schema of the non-secret `settings` object for the Apps API's create endpoint. Carries tenant URLs, routing configuration, and other non-secret values the integration needs beyond credentials. Some integrations require a manually-set instance id as `app_instance_identifier` (e.g. an Okta… */
	settings_schema?: Record<string, LumosJsonValue> | null;
};

export type LumosKnowledgeContextOutput = {
	/** UUID of the knowledge entry. */
	id?: string | null;
	/** Title of the knowledge entry. */
	title?: string | null;
	/** Body text of the knowledge entry (markdown supported). */
	content?: string | null;
	/** URL of the attached file, if any. */
	file_url?: string | null;
	/** Freeform tag strings attached to the entry. */
	generic_tags?: Array<string> | null;
	/** Application tags attached to the entry. */
	application_tags?: Array<LumosApplicationTagOutput> | null;
	/** Products that can consume this knowledge entry. */
	product_scopes?: Array<LumosKnowledgeProductScope> | null;
	/** ISO 8601 creation timestamp. */
	created_at?: string | null;
	/** ISO 8601 last-updated timestamp. */
	updated_at?: string | null;
};

export type LumosKnowledgeProductScope = string;

export type LumosListKnowledgeContextOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Knowledge entries on this page. */
	knowledge_context?: Array<LumosKnowledgeContextOutput> | null;
};

export type LumosListSkillsOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Skills on this page. */
	skills?: Array<LumosSkillListItemOutput> | null;
};

/** One stored scope filter value that an app review's `filters` leaves out. */
export type LumosOmittedFilter = {
	/** The field the value belongs to, in the form `filters` uses. Null when the API has no field name for it, such as an SoD policy filter set in the Lumos web app. */
	field?: string | null;
	/** The value as the Lumos web app shows it. */
	label?: string | null;
	/** Why `filters` leaves the value out. `unsupported`: the API can't express it. `value-not-found`: the API can't find the user, account, entitlement or group it names, usually because it no longer exists. More reasons may be added later. A value with a reason you don't recognize is still left out… */
	reason?: LumosOmittedFilterReason | null;
};

export type LumosOmittedFilterReason = string;

/** 202 response body for endpoints that launch an operation. */
export type LumosOperationEnvelope = {
	/** The launched operation. */
	operation?: LumosOperationOutput | null;
};

/** Terminal failure of an operation, in the standard error shape. */
export type LumosOperationError = {
	/** Stable machine-readable failure code. */
	code?: string | null;
	/** Human-readable failure description. */
	message?: string | null;
	/** Item-level failures for bulk operations, such as one entry for each uploaded account that failed. Empty when the failure is not itemized. */
	errors?: Array<LumosApiErrorField> | null;
};

export type LumosOperationOutput = {
	/** Opaque operation identifier. Poll `GET /v1/operations/{id}` with it; do not decode or construct it. */
	id?: string | null;
	/** Whether the operation reached a terminal state. While false, neither `result` nor `error` is set; when true, exactly one of them is. */
	done?: boolean | null;
	/** Operation output on success. Shape depends on the operation kind. */
	result?: Record<string, LumosJsonValue> | null;
	/** Terminal failure details. Set only when `done` and the operation failed. */
	error?: LumosOperationError | null;
	/** Operation kind and launch context (e.g. type, the resource it runs against). Informational; keys may be added over time. */
	metadata?: Record<string, string> | null;
};

/** Schema for one output that a workflow step produces. */
export type LumosOutputParameterSchema = {
	/** The output's key, for example 'createApp.id'. A downstream step's inputs reference it as 'steps.' followed by the key, for example 'steps.createApp.id'. */
	key?: string | null;
	/** The type of the output value. */
	type?: string | null;
	/** A human-readable label for the output. */
	label?: string | null;
};

/** The owners of a resource. Each entry is a reference holding only `id` unless its list is expanded, in which case it is the same `User` or `Group` that `GET /v1/users` and `GET /v1/groups` return. Expanding only adds fields to an entry. */
export type LumosOwnersOutput = {
	/** The users who own the resource. */
	users?: Array<LumosUser> | null;
	/** The groups that own the resource. */
	groups?: Array<LumosGroup> | null;
};

/** A positional weekday for monthly or yearly recurrences. For example, "the first Monday of the month" is `{"weekday": 0, "n": 1}`. A plain integer weekday (0-6) covers the common case. Use this form only when you need an Nth occurrence, which a plain integer can't express. */
export type LumosPositionalWeekday = {
	/** 0=Monday, 1=Tuesday, ..., 6=Sunday. */
	weekday?: number | null;
	/** Which occurrence of the weekday within the period (e.g. 1 = first, -1 = last). None means every matching weekday. */
	n?: number | null;
};

/** A rule that pre-approves matching access requests for an app. */
export type LumosPreApprovalRule = {
	/** UUID of this pre-approval rule. */
	id?: string | null;
	/** UUID of the app this pre-approval rule applies to. */
	app_id?: string | null;
	/** Justification shown to requesters and reviewers for why this rule exists. */
	justification?: string | null;
	/** Who this rule pre-approves, and for how long they can have access. A condition is either a single check or several checks combined. A single check looks like `{"attribute": {"label": "<name>", "value": "<path>"}, "<operator>": <value>}` and uses exactly one operator. To require every check to… */
	condition?: Record<string, LumosJsonValue> | null;
	/** IDs of the entitlements this rule covers. The rule does not cover a request for any other entitlement. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and `request_has_entitlements` decides which requested entitlements this rule pre-approves. Responses… */
	request_includes_entitlements?: Array<string> | null;
	/** IDs of the entitlements this rule does not cover. The rule covers every other entitlement, and also a request for the app itself with no entitlement attached. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and `request_has_entitlements` decides which… */
	request_does_not_include_entitlements?: Array<string> | null;
	/** `true` covers a request for any entitlement of this app, so you don't need to keep a list of IDs up to date. `false` covers only a request for the app itself with no entitlement attached. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and… */
	request_has_entitlements?: boolean | null;
};

/** A page of pre-approval rules. */
export type LumosPreApprovalRuleListOutput = {
	/** Pre-approval rules in this page. */
	pre_approval_rules?: Array<LumosPreApprovalRule> | null;
	/** Opaque cursor for the next page. Pass back as `page_token` to continue; `null` means this is the last page. */
	next_page_token?: string | null;
};

/** Shape of a recurrence configuration. Fields map directly to dateutil.rrule kwargs. See https://dateutil.readthedocs.io/en/stable/rrule.html for full documentation. The minimum required field is freq. */
export type LumosRecurrenceConfig = {
	/** Recurrence frequency. Use dateutil.rrule constants: YEARLY=0, MONTHLY=1, WEEKLY=2, DAILY=3, HOURLY=4, MINUTELY=5, SECONDLY=6. */
	freq?: number | null;
	/** Interval between each recurrence. Defaults to 1 (every freq period). */
	interval?: number | null;
	/** Total number of occurrences. Mutually exclusive with until. */
	count?: number | null;
	/** End date/time for the recurrence. ISO 8601 datetime string. Mutually exclusive with count. */
	until?: string | null;
	/** Days of the week to recur on. 0=Monday, 1=Tuesday, ..., 6=Sunday. For positional weekdays (e.g. the first Monday of the month) use the {"weekday": N, "n": K} form, e.g. {"weekday": 0, "n": 1}. */
	byweekday?: Array<number | LumosPositionalWeekday> | null;
	/** Months to recur on (1-12). */
	bymonth?: Array<number> | null;
	/** Days of the month to recur on (1-31, negative values count from end). */
	bymonthday?: Array<number> | null;
	/** Days of the year to recur on (1-366, negative values count from end). */
	byyearday?: Array<number> | null;
	/** Week numbers of the year to recur on (1-53, negative values count from end). */
	byweekno?: Array<number> | null;
	/** Positions within the recurrence set to include (e.g. -1 for last occurrence, 1 for first). */
	bysetpos?: Array<number> | null;
	/** Hours of the day to recur on (0-23). */
	byhour?: Array<number> | null;
	/** Minutes of the hour to recur on (0-59). */
	byminute?: Array<number> | null;
	/** Seconds of the minute to recur on (0-59). */
	bysecond?: Array<number> | null;
	/** Week start day. 0=Monday, 6=Sunday. Defaults to Monday. */
	wkst?: number | null;
};

export type LumosRemovalError = {
	/** What failed: the removal capability on a directly-attempted removal (e.g. `DEPROVISION`), or the workflow step on a workflow-driven one. Reported as the removal run recorded it rather than mapped to a fixed set, so a new capability or step surfaces here without an API change. Empty when the run… */
	code?: string | null;
	/** What the integration or the workflow reported back. */
	message?: string | null;
};

export type LumosRemovalItsmTicket = {
	/** The ticket's ID in the ITSM system. Null for a ticket known only by its link. */
	external_id?: string | null;
	/** A link to the ticket. */
	url?: string | null;
};

export type LumosRemovalMethod = string;

export type LumosRemovalStatus = string;

export type LumosRemovalWorkflowRef = {
	/** UUID of the bound workflow. */
	id?: string | null;
	/** Whether the workflow has been deleted since it was set. Removals refuse a deleted workflow, so set another. */
	deleted?: boolean | null;
};

/** The fields an app review can be scoped by. */
export type LumosScopeFiltersResponse = {
	/** Fields to scope by. Filters on different fields must all match. There is one exception. On an `entitlements` review, filters on different `entitlements.<type>` fields that list entitlement ids or use `IS_SET` are alternatives, and an entitlement is in scope when it matches any one of them. A… */
	fields?: Array<LumosFilterOption> | null;
};

export type LumosSkillFileOutput = {
	/** Path of the file within the skill, e.g. `SKILL.md` or `references/setup.md`. A relative pointer inside a skill's instructions names one of these paths. */
	path?: string | null;
	/** Full text of the file. */
	content?: string | null;
};

export type LumosSkillListItemOutput = {
	/** Opaque UUID of the skill. It never changes, including when the skill is renamed or your organization customizes a Lumos-provided skill. Pass it to `PUT /v1/knowledge/skills/{skill_id}/files/{path}`. */
	id?: string | null;
	/** Slug-style title, unique in your organization, e.g. `app-setup`. Pass it to `GET /v1/knowledge/skills/{title}`. Your own skills can be renamed and a freed title reused, so store `id` rather than the title. */
	title?: string | null;
	/** Short summary of what the skill does, or null when it has none. */
	description?: string | null;
	/** True for a skill Lumos provides to every organization, false for your own. */
	is_default?: boolean | null;
	/** False when your organization has switched the skill off. Don't run it. */
	is_enabled?: boolean | null;
	/** ISO 8601 last-updated timestamp, or null when unknown. */
	updated_at?: string | null;
	/** The skill's files: its instructions in `SKILL.md` plus any references. A Lumos-provided skill whose instructions stay internal returns a summary of what it does in place of its instructions. Null when the list was sent `include_files=false`. */
	files?: Array<LumosSkillFileOutput> | null;
};

export type LumosSkillOutput = {
	/** Opaque UUID of the skill. It never changes, including when the skill is renamed or your organization customizes a Lumos-provided skill. Pass it to `PUT /v1/knowledge/skills/{skill_id}/files/{path}`. */
	id?: string | null;
	/** Slug-style title, unique in your organization, e.g. `app-setup`. Pass it to `GET /v1/knowledge/skills/{title}`. Your own skills can be renamed and a freed title reused, so store `id` rather than the title. */
	title?: string | null;
	/** Short summary of what the skill does, or null when it has none. */
	description?: string | null;
	/** True for a skill Lumos provides to every organization, false for your own. */
	is_default?: boolean | null;
	/** False when your organization has switched the skill off. Don't run it. */
	is_enabled?: boolean | null;
	/** ISO 8601 last-updated timestamp, or null when unknown. */
	updated_at?: string | null;
	/** The skill's files: its instructions in `SKILL.md` plus any references. A Lumos-provided skill whose instructions stay internal returns a summary of what it does in place of its instructions. */
	files?: Array<LumosSkillFileOutput> | null;
};

/** One thing under review: an account, or one of an account's entitlements. */
export type LumosSubject = {
	/** The subject's ID. */
	id?: string | null;
	/** Whether this subject is an account or one entitlement held by an account. Follows from the app review's type, so every subject under one app review carries the same value. */
	subject_type?: LumosSubjectType | null;
	/** The account's name in the app being reviewed. */
	account_name?: string | null;
	/** The Lumos user the account belongs to. Null for an account that matched no user — an unmatched account is still reviewed. */
	identity?: LumosUser | null;
	/** Who is assigned to decide this subject. Empty before reviewers are assigned. */
	reviewers?: Array<LumosSubjectAssignee> | null;
	/** The entitlement under review. Present only when `subject_type` is `account-entitlement`. */
	entitlement?: LumosSubjectEntitlement | null;
	/** What the reviewer decided. `pending` until someone decides. */
	decision?: string | null;
	/** Who made the decision. */
	decided_by?: LumosUser | null;
	/** When the decision was made. */
	decided_at?: string | null;
	/** The note the reviewer left for the auditor alongside the decision. */
	note?: string | null;
	/** The removal this decision led to. Null when the decision leaves the access in place, or when removals have not started. Requires `expand=removal`. */
	removal?: LumosSubjectRemoval | null;
	/** Whether any evidence is attached to this subject. Whether any is owed is `evidence_required_by`. */
	is_evidence_attached?: boolean | null;
	/** Why evidence is owed, as the highest-ranked reason that applies: `review-setting-all-removals` when the app review asks for evidence on every removal, `decision-reason` when the decision's reason does, `manual-action` when a person acted on the removal or still must, `no-removal-request` when no… */
	evidence_required_by?: LumosEvidenceRequiredBy | null;
	/** Files attached as evidence for this subject, identifying fields only and no download link. Requires `expand=evidence`. */
	evidence?: Array<LumosSubjectEvidence> | null;
	/** What AI Assist recommended for this subject, if it reached one. Requires `expand=ai_recommendation`. */
	ai_recommendation?: LumosAiRecommendation | null;
};

export type LumosSubjectAssignee = {
	/** The assigned user's ID. Null when a group holds the assignment rather than a user — see `group_id`. */
	id?: string | null;
	/** The assigned group's ID, when a group holds the assignment. */
	group_id?: string | null;
	/** The assigned group's name, when a group holds the assignment. */
	group_name?: string | null;
	/** The assigned user's email address. */
	email?: string | null;
	/** The assigned user's given name. */
	given_name?: string | null;
	/** The assigned user's family name. */
	family_name?: string | null;
};

export type LumosSubjectEntitlement = {
	/** The entitlement's ID, which `GET /v1/apps/{app_id}/entitlements` returns as `id`. Null when the entitlement has been removed from the app since the review imported it. */
	id?: string | null;
	/** The entitlement's name in the app. */
	label?: string | null;
	/** The entitlement's type in the app, e.g. `Role` or `Group`. */
	type?: string | null;
};

/** One file attached as evidence for a subject. Evidence files have no ID. */
export type LumosSubjectEvidence = {
	/** The file's name as uploaded. */
	filename?: string | null;
	/** The file's media type, inferred from its extension. Null when the extension maps to no known type. */
	content_type?: string | null;
	/** The note the uploader attached. */
	description?: string | null;
	/** Who attached the file. */
	uploaded_by?: LumosUser | null;
	/** When the file was attached. */
	uploaded_at?: string | null;
};

/** One page of the values an open-ended subject filter field takes. */
export type LumosSubjectFilterValuesResponse = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Values found among this app review's subjects, as imported. Copy a `value` into a filter's `values` unchanged; `label` is for display. */
	values?: Array<LumosFilterValue> | null;
};

/** The filterable fields for one app review's subjects. */
export type LumosSubjectFiltersResponse = {
	/** Fields this app review's subjects can be filtered on. Use a field's `field` and one of its `operators` to build a `filters` entry, and an option's `value` — never its `label` — inside `values`. */
	fields?: Array<LumosFilterOption> | null;
};

/** One page of subjects under an app review. */
export type LumosSubjectListResponse = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Subjects matching the request, ordered by `account_name` ascending, with subjects that have none last and ties in a fixed order. Page until `next_page_token` is absent. */
	subjects?: Array<LumosSubject> | null;
};

export type LumosSubjectRemoval = {
	/** Where the removal stands, current even while the removal runs. `waiting-manual-step` is a workflow blocked on a person; `manual-removal` is a removal left to a person with no workflow to track it. It describes the removal only: a finished removal reads `completed` while evidence of it is still… */
	status?: LumosRemovalStatus | null;
	/** How a completed removal was carried out: `automated` when the workflow did it with no manual task, `manual` when a person did. Null until the removal is `completed`. */
	method?: LumosRemovalMethod | null;
	/** Who is responsible for carrying out a removal that a person performs. An entitlement also lists the removers assigned on its account, whose remit covers every entitlement bundled under it. */
	assignees?: Array<LumosSubjectAssignee> | null;
	/** Why the last removal attempt failed, if one did. Null when the run recorded no reason, which a `failed` status does not by itself guarantee. */
	error?: LumosRemovalError | null;
	/** Every ITSM ticket filed for this removal, in order: the removal's own ticket, the tickets of the manual tasks it raised (oldest first), and a ticket recorded by the older removal process. Empty when none was filed. */
	itsm_tickets?: Array<LumosRemovalItsmTicket> | null;
};

export type LumosSubjectType = string;

export type LumosTask = {
	/** The ID of this task. */
	id?: string | null;
	/** The type of this task. */
	type?: string | null;
	/** The category of this task. */
	category?: string | null;
	/** The current status of this task. */
	status?: string | null;
	/** A description of this task. */
	description?: string | null;
	/** Instructions for completing this task. */
	instructions?: string | null;
	/** The product area this task is related to. */
	product_area?: string | null;
	/** The app this task is related to. */
	app?: LumosBaseApp | null;
	/** The user this task is about. */
	target_user?: LumosUser | null;
	/** The user who resolved this task. */
	resolved_by?: LumosUser | null;
	/** When this task was created. */
	created_at?: string | null;
	/** When this task was last updated. */
	updated_at?: string | null;
	/** The assignees of this task. Requires expand=assignees. */
	assignees?: Array<LumosTaskAssignee> | null;
	/** Available actions for this task. Requires expand=actions. */
	actions?: Array<LumosTaskAction> | null;
	/** Comments on this task. Requires expand=comments. */
	comments?: Array<LumosTaskComment> | null;
	/** The access request this task is associated with, if applicable. */
	access_request_id?: string | null;
	/** The entitlement this task grants or removes, if any. */
	entitlement_id?: string | null;
};

export type LumosTaskAction = {
	/** Identifier for POST /v1/tasks/{task_id}:perform-action. */
	action_type?: string | null;
	/** The possible status transitions for this action. */
	transitions?: Array<LumosTaskActionTransition> | null;
};

export type LumosTaskActionTransition = {
	/** The status the task will transition to when this action is taken. */
	transition_to?: string | null;
};

export type LumosTaskAssignee = {
	/** The ID of the assignee. */
	id?: string | null;
	/** Whether this assignee is a user or group. */
	type?: LumosTaskAssigneeType | null;
	/** The display name of the assignee. */
	name?: string | null;
	/** The email of the assignee. Only set for users. */
	email?: string | null;
};

export type LumosTaskAssigneeType = string;

export type LumosTaskComment = {
	/** The text content of the comment. */
	body?: string | null;
	/** The user who created the comment. */
	created_by?: LumosUser | null;
	/** When the comment was created. */
	created_at?: string | null;
};

export type LumosTaskListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** The tasks in this page of results. */
	tasks?: Array<LumosTask> | null;
};

export type LumosTimeBasedAccess = {
	/** Time-based access options available for this app. Null means the app uses your organization's defaults. */
	options?: Array<LumosTimeBasedAccessOption> | null;
	/** Label of the option pre-selected when a user opens the request form. Null means no option is pre-selected. */
	default?: string | null;
};

export type LumosTimeBasedAccessOption = {
	/** Display label for this time-based access option. */
	label?: string | null;
	/** Duration in seconds. Null indicates a permanent (unlimited) access option. */
	value_seconds?: number | null;
};

export type LumosTimeBasedAccessOverride = {
	/** This entitlement's own time-based access options, overriding the app's. */
	options?: Array<LumosTimeBasedAccessOverrideOption> | null;
};

export type LumosTimeBasedAccessOverrideOption = {
	/** Display label for this time-based access option. */
	label?: string | null;
	/** Duration in seconds. Null indicates a permanent (unlimited) access option. */
	value_seconds?: number | null;
};

export type LumosUser = {
	/** The ID of this user. */
	id?: string | null;
	/** The email of this user. */
	email?: string | null;
	/** The given name of this user. */
	given_name?: string | null;
	/** The family name of this user. */
	family_name?: string | null;
	/** The status of this user. */
	status?: string | null;
};

export type LumosUserAccountListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Accounts returned in this page. */
	accounts?: Array<LumosAccount> | null;
};

export type LumosUserListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Users returned in this page. */
	users?: Array<LumosUserWithCustomAttributes> | null;
};

export type LumosUserOffboardingListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** The user offboardings on this page, newest first. */
	user_offboardings?: Array<LumosUserOffboardingOutput> | null;
};

export type LumosUserOffboardingOutput = {
	/** The unique UUID of the user offboarding. */
	id?: string | null;
	/** The UUID of the offboarded identity. */
	user_id?: string | null;
	/** The status of the offboarding. */
	status?: string | null;
	/** When the offboarding is scheduled to run, if scheduled. */
	scheduled_at?: string | null;
	/** When the offboarding was created. */
	created_at?: string | null;
	/** When the offboarding was cancelled, if it was cancelled. */
	cancelled_at?: string | null;
	/** When the offboarding completed, if it has completed. */
	completed_at?: string | null;
	/** The UUID of the offboarding workflow configuration this offboarding runs under, or null when none can be named for it. This field is only returned for organizations with the multiple offboarding workflows feature. */
	workflow_config_id?: string | null;
};

export type LumosUserRole = {
	/** The role's identifier: a built-in role's kebab-case name, such as `app-admin`, or a custom role's UUID. This is the value the `role_id` path parameter accepts. */
	id?: string | null;
	/** The role's display name, such as `App Admin` for a built-in role or the name your organization gave a custom role. It is not accepted in place of `id`. */
	label?: string | null;
	/** Whether this is a custom role your organization defined. */
	is_custom?: boolean | null;
	/** The type of resource the role applies to, such as `app`. Null for roles that apply across the organization. */
	resource_type?: string | null;
};

/** Exactly one of the two fields is present. */
export type LumosUserRoleAddOutput = {
	/** The role that was assigned. Absent when it was already assigned. */
	role_added?: LumosUserRole | null;
	/** Set when the role was already assigned and nothing changed. */
	message?: string | null;
};

export type LumosUserRolesOutput = {
	/** The UUID of the user whose roles are listed. */
	user_id?: string | null;
	/** The roles currently assigned to the user. */
	roles?: Array<LumosUserRole> | null;
};

export type LumosUserWithCustomAttributes = {
	/** The ID of this user. */
	id?: string | null;
	/** The email of this user. */
	email?: string | null;
	/** The given name of this user. */
	given_name?: string | null;
	/** The family name of this user. */
	family_name?: string | null;
	/** The status of this user. */
	status?: string | null;
	/** Custom attributes configured on the user */
	custom_attributes?: Record<string, LumosCustomAttribute> | null;
};

/** Response shape for a Workflow. */
export type LumosWorkflow = {
	/** A UUID identifying this Workflow. */
	id?: string | null;
	/** A name for this Workflow. */
	name?: string | null;
	/** A description of this Workflow. */
	description?: string | null;
	/** The kind of workflow. */
	type?: string | null;
	/** UUID of the app this Workflow belongs to, if associated. */
	app_id?: string | null;
	/** The ordered steps of the workflow. */
	steps?: Array<LumosWorkflowStepOutput> | null;
};

export type LumosWorkflowListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Workflows returned in this page. */
	workflows?: Array<LumosWorkflow> | null;
};

/** A reference to a bound workflow — shaped `{ "id": "..." }` so the path `<field>.id` is stable whether or not the field is expanded. */
export type LumosWorkflowRef = {
	/** UUID of the bound workflow. */
	id?: string | null;
};

/** A single configured step in a workflow (response shape). */
export type LumosWorkflowStepOutput = {
	/** Identifier (catalogue slug) for the step to execute. */
	step?: string | null;
	/** Server-derived human-readable name for this step. Read-only. */
	name?: string | null;
	/** The configured inputs for this step. */
	inputs?: Record<string, LumosJsonValue> | null;
};

/** A catalogue entry describing an available step and its input schema. */
export type LumosWorkflowStepTemplate = {
	/** Identifier (catalogue slug) for the step. */
	step?: string | null;
	/** The input schema for the step, describing available inputs. */
	input_schema?: Record<string, LumosInputParameterSchema> | null;
	/** A human-readable name for this step. */
	name?: string | null;
	/** The outputs this step produces, by key (for example 'createApp.id'). Downstream steps reference an output as 'steps.' followed by its key. Absent for steps that have no outputs. */
	output_schema?: Record<string, LumosOutputParameterSchema> | null;
};

export type LumosWorkflowStepTemplateListOutput = {
	/** Token for the next page, or null when this is the last page. An absent token is the only end-of-results signal. A page holding fewer than `page_size` items does not mean the results are exhausted. Treat the value as opaque: do not decode, construct, or interpret it. */
	next_page_token?: string | null;
	/** Workflow step templates returned in this page. */
	workflow_steps?: Array<LumosWorkflowStepTemplate> | null;
};

export type LumosOperationInputs = {
	'accessPolicies.create': {
		/** The name of the access policy. */
		name: string;
		/** Explanation for why this policy exists. */
		business_justification: string;
		/** The status of the access policy, `draft` or `published`. Defaults to `draft`. */
		status?: 'draft' | 'published' | null;
		/** Whether the access policy is enabled. Defaults to false when supported. */
		is_enabled?: boolean | null;
		/** The Lumos Condition object determining which identities qualify for this policy. Required unless `is_everyone_condition` is `true`. This is a recursive JSON structure that allows you to define complex rules for filtering and matching identities using operators like `equals`, `in`, `and`, `or`,… */
		access_condition?: Record<string, LumosJsonValue> | null;
		/** Whether the access policy applies to everyone. Send `true` without `access_condition`, or `false` (the default) with one; sending both returns 400, unless `access_condition` is the everyone condition a read returns. */
		is_everyone_condition?: boolean;
		/** The apps granted by this access policy. */
		apps: Array<LumosAccessPolicyAppInputInput>;
		/** The users and groups that own the resource, as `{id}` references. Replaces both lists: a list you leave out is cleared, and two empty lists clear every owner. Omit to make the creator the only owner. */
		owners?: LumosOwnersInputInput;
	};
	'accessPolicies.createDraft': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
	};
	'accessPolicies.delete': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
	};
	'accessPolicies.deleteDraft': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
	};
	'accessPolicies.get': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
		/** Fields to expand: `owners`, `owners.users`, `owners.groups`. */
		expand?: Array<string> | null;
	};
	'accessPolicies.getDraft': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
	};
	'accessPolicies.list': {
		/** Filter by policy name (case insensitive) */
		name?: string | null;
		/** Fields to expand: `owners`, `owners.users`, `owners.groups`. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'accessPolicies.patchDraft': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
		/** The name of the access policy. */
		name?: string;
		/** Explanation for why this policy exists. */
		business_justification?: string;
		/** The Lumos Condition object determining which identities qualify for this policy. Cannot be sent together with `is_everyone_condition: true`. For more information, see the [Lumos Conditions documentation](https://docs.lumos.com/kb/life_cycle_management/building-conditions-in-lumos). */
		access_condition?: Record<string, LumosJsonValue>;
		/** Send `true` to make the access policy apply to everyone, replacing its `access_condition`. `false` changes nothing. The everyone condition a read returns in `access_condition` counts as `true`. */
		is_everyone_condition?: boolean;
		/** The apps granted by this access policy. Replaces the current apps wholesale. */
		apps?: Array<LumosAccessPolicyAppInputInput>;
	};
	'accessPolicies.publishAccessPolicyDraft': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
	};
	'accessPolicies.update': {
		/** The access policy's ID, which `GET /v1/access-policies` returns as `id`. */
		access_policy_id: string;
		/** The name of the access policy. */
		name?: string;
		/** Explanation for why this policy exists. */
		business_justification?: string;
		/** The Lumos Condition object determining which identities qualify for this policy. Cannot be sent together with `is_everyone_condition: true`. For more information, see the [Lumos Conditions documentation](https://docs.lumos.com/kb/life_cycle_management/building-conditions-in-lumos). */
		access_condition?: Record<string, LumosJsonValue>;
		/** Send `true` to make the access policy apply to everyone, replacing its `access_condition`. `false` changes nothing. The everyone condition a read returns in `access_condition` counts as `true`. */
		is_everyone_condition?: boolean;
		/** The apps granted by this access policy. Replaces the current apps wholesale. */
		apps?: Array<LumosAccessPolicyAppInputInput>;
		/** The status of the access policy, `draft` or `published`. */
		status?: 'draft' | 'published';
		/** Whether the access policy is enabled. */
		is_enabled?: boolean;
		/** The users and groups that own the resource, as `{id}` references. Replaces both lists: a list you leave out is cleared, and two empty lists clear every owner. Omit to keep the current owners. */
		owners?: LumosOwnersInputInput;
	};
	'accessRequests.cancel': {
		/** The access request's ID, which `GET /v1/access-requests` returns as `id`. */
		id: string;
		payload?: LumosAccessRequestCancelInputInput | null;
	};
	'accessRequests.create': {
		/** The UUID of the app to request access to. */
		app_id: string;
		/** Override the user who made the request. If omitted, use the current user. Only organization admins may send this field; any other caller is refused with a 403. */
		requester_user_id?: string | null;
		/** User to request access for. If omitted, request for the current user. */
		target_user_id?: string | null;
		/** [Deprecated - use business_justification] Why the user needs access. */
		note?: string | null;
		/** Why the user needs access. */
		business_justification?: string | null;
		/** Once granted, how long the access should last, in seconds. The value must equal one of the app's time-based access options (when requesting entitlements, one that all of them offer) and be at least 30 minutes; anything else is rejected with 400. Omit it for permanent access, which works only if… */
		expiration_in_seconds?: number | null;
		/** Once granted, how long the access should last. Omitting it means permanent access, which works only if the app offers Unlimited. All possible values are '2 hours', '4 hours', '8 hours', '12 hours', '1 day', '2 days', '3 days', '7 days', '14 days', '30 days', '90 days', 'Unlimited', but the exact… */
		access_length?: string | null;
		/** Entitlement UUIDs to request, as `/v1/entitlements` returns them. Each must be requestable on `app_id`. Omit this to just request access to the app. */
		entitlement_ids?: Array<string> | null;
		/** Answers to the app's custom intake fields, keyed by `reference_key`. `GET /v1/apps/{app_id}/appstore-settings` lists the fields with their keys, required flags and dropdown options. Every required field needs a non-blank answer, and a dropdown answer must match one of its options exactly.… */
		custom_fields?: Record<string, string> | null;
	};
	'accessRequests.get': {
		/** The access request's ID, which `GET /v1/access-requests` returns as `id`. */
		id: string;
		/** Fields to expand. Supported values: tasks, custom_fields. */
		expand?: Array<string> | null;
	};
	'accessRequests.list': {
		/** Sort by when the request was made: `created_at` for oldest first (the default), `created_at desc` for newest first. */
		order_by?: 'created_at' | 'created_at desc' | null;
		/** Fields to expand. Supported values: tasks, custom_fields. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
		/** Filters requests by the ID of the target user. */
		target_user_id?: string | null;
		/** Filters requests by the ID of the requesting user. */
		requester_user_id?: string | null;
		/** Filters requests by the ID of the user. */
		user_id?: string | null;
		/** Filters requests by their status. Possible values: 'pending', 'pending-manager-approval', 'manager-approved', 'manager-denied', 'pending-approval', 'approved', 'denied', 'expired', 'cancelled', 'pending-provisioning', 'pending-manual-provisioning', 'denied-provisioning', 'provisioned',… */
		statuses?: Array<
			| 'pending'
			| 'pending-manager-approval'
			| 'manager-approved'
			| 'manager-denied'
			| 'pending-approval'
			| 'approved'
			| 'denied'
			| 'expired'
			| 'cancelled'
			| 'pending-provisioning'
			| 'pending-manual-provisioning'
			| 'denied-provisioning'
			| 'provisioned'
			| 'pending-deprovisioning'
			| 'pending-manual-deprovisioning'
			| 'time-based-expired'
			| 'completed'
			| 'reverting'
			| 'reverted'
			| 'time-based-expired-failed'
			| 'time-based-expired-cancelled'
		> | null;
	};
	'accessReviews.addAppsToAccessReview': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The apps to add, at most 1000. If any of them can't be added, none are. */
		apps: Array<LumosAppReviewCreateInputInput>;
	};
	'accessReviews.assignReviewers': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** Predicates a subject must all match to be selected, in the form `GET .../subjects` takes them; `GET .../subject-filters` lists the fields. With neither `filters` nor `search`, every subject in the app review is selected. An `ids` filter names at most 1000 subjects. */
		filters?: Array<LumosFilterInput>;
		/** Substring match over the account's name and email. */
		search?: string | null;
		/** How each subject's reviewers are found: `app-admin` assigns the app's admins, `permission-owner` the owner of each subject's entitlement (entitlements reviews only), `manager` the manager of the person each account belongs to, and `explicit` every reviewer in `reviewer_ids`. */
		strategy: LumosReviewerStrategyInput;
		/** Ids of the users and groups to assign to every selected subject, each an active user or group of your organization. Required when `strategy` is `explicit`, and refused otherwise. */
		reviewer_ids?: Array<string> | null;
		/** What happens to a subject that already has reviewers: `skip` leaves it alone and reports it in `skipped[]` as `subject.already_assigned`, `add` keeps its reviewers and adds the new ones, and `replace` swaps its reviewers for the new ones. A subject no reviewer is found for keeps the reviewers it… */
		existing_assignees?: LumosExistingAssigneesInput;
	};
	'accessReviews.create': {
		/** The access review's name, unique in your organization. Leading and trailing whitespace is removed, and the name must not be blank. */
		name: string;
		/** When reviewers' decisions are due. Must be in the future. */
		deadline_at: string;
		/** The date the access review launches on. It waits in `scheduled` until then, and Lumos launches it on that date once its apps are ready. Must not be in the past or after `deadline_at`. */
		target_launch_date?: string | null;
		/** A recurrence rule, in `dateutil.rrule` terms, for running the access review again. Needs `target_launch_date`. Send this or `recurrence_days_frequency`, not both. The rule must be monthly (`freq` 1) and name the day it repeats on, with either a `bymonthday` from 1 to 28 or a `byweekday` with `n`… */
		recurrence_config?: LumosRecurrenceConfigInputInput | null;
		/** The number of days between runs of the access review, from 1 to 365, such as 7 for weekly. Needs `target_launch_date`. Send this or `recurrence_config`, not both. */
		recurrence_days_frequency?: number | null;
		/** The apps to review, at most 1000. If any of them can't be added, nothing is created. Leave it empty to add apps later, or send `identities` without it to have the apps picked for you. */
		apps?: Array<LumosAppReviewCreateInputInput>;
		/** The users and groups that own the access review, as `{id}` references to `GET /v1/users` and `GET /v1/groups`. Owners can update the access review and get its owner notifications. Name at least one, each active, and at most 100 users and 100 groups. A list you leave out is empty. Omit it to be… */
		owners?: LumosOwnersInputInput;
		/** The users to review, by the `id` `GET /v1/users` returns, at most 1000. Each app review gets an `identity` filter for these users, on top of any `filters` its `apps` entry sends. Without `apps`, the access review gets every app where one of these users holds an account that an app review… */
		identities?: Array<string>;
		/** What reviewers decide on: `accounts` reviews each account as a whole, `entitlements` reviews each entitlement an account holds. Applies to the apps picked from `identities`, so it is required when `identities` is sent without `apps`, and refused otherwise. An account with no entitlements has… */
		review_type?: 'accounts' | 'entitlements';
	};
	'accessReviews.delete': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
	};
	'accessReviews.deleteApp': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
	};
	'accessReviews.get': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** Related data to include. `apps` adds each access review's app reviews. `owners` adds the users and groups that own it, and needs permission to list users and groups. A field you don't request is absent from the response, not null. */
		expand?: Array<string> | null;
	};
	'accessReviews.getSubject': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** The subject's ID. A subject is one thing under review in the app review that `app_review_id` names: an account, or one entitlement an account holds. */
		subject_id: string;
		/** Comma-separated related data to load: `ai_recommendation`, `evidence`, `removal`. A field not asked for is absent from the response rather than null. */
		expand?: Array<string> | null;
	};
	'accessReviews.launchAppReview': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** Free-text note included in the launch notification, at most 5,000 characters. Omitted or `null` sends the default copy. Newlines and hyperlinks must survive intact in the delivered notification. */
		custom_note?: string | null;
	};
	'accessReviews.list': {
		/** Related data to include. `apps` adds each access review's app reviews. `owners` adds the users and groups that own it, and needs permission to list users and groups. A field you don't request is absent from the response, not null. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'accessReviews.listScopeFilters': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
	};
	'accessReviews.listSubjectFilterValues': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** The open-ended field, as `subject-filters` names it. */
		field: string;
		/** Case-insensitive substring to narrow the values by — the name or email for a manager or reviewer. */
		search?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'accessReviews.listSubjectFilters': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
	};
	'accessReviews.listSubjects': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** JSON array of `{field, operator, values}` predicates, AND'ed together. Same shape a bulk action takes in its body. Discover valid fields via `GET .../subject-filters`. Values are always strings. */
		filters?: string | null;
		/** Substring match over the account's name and email. */
		search?: string | null;
		/** Comma-separated related data to load: `ai_recommendation`, `evidence`, `removal`. A field not asked for is absent from the response rather than null. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'accessReviews.syncAppReview': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** Replaces the app review's scope filters wholesale — this POST replaces the filters, so send the full set you want and omit the field entirely to sync against the filters already set. An empty list clears them. `GET /v1/access-reviews/{access_review_id}/apps/{app_review_id}/scope-filters` lists the… */
		filters?: Array<LumosFilterInput> | null;
		/** When true, rebuilds the subject set from data already synced instead of pulling fresh data from the integration — the fast path when only the filters changed. */
		skip_new_data?: boolean;
	};
	'accessReviews.unassignReviewers': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The app review's ID. An app review is one app within the access review that `access_review_id` names. `GET /v1/access-reviews/{access_review_id}?expand=apps` returns this ID as the `id` of an entry in `apps`. */
		app_review_id: string;
		/** Predicates a subject must all match to be selected, in the form `GET .../subjects` takes them; `GET .../subject-filters` lists the fields. With neither `filters` nor `search`, every subject in the app review is selected. An `ids` filter names at most 1000 subjects. A `reviewer` filter only… */
		filters?: Array<LumosFilterInput>;
		/** Substring match over the account's name and email. */
		search?: string | null;
		/** Ids of the users and groups to remove. Each selected subject loses only these reviewers, at every review stage, and keeps the rest; a subject that has none of them is reported in `skipped[]` as `subject.not_assigned`. Inactive users and groups can be named. Omitted or `null`, each selected… */
		reviewer_ids?: Array<string> | null;
	};
	'accessReviews.update': {
		/** The access review's ID, which `GET /v1/access-reviews` returns as `id`. */
		access_review_id: string;
		/** The access review's name, unique in your organization. Leading and trailing whitespace is removed, and the name must not be blank. */
		name?: string;
		/** When reviewers' decisions are due. Must be in the future. */
		deadline_at?: string;
		/** The date the access review launches on. It waits in `scheduled` until then, and Lumos launches it on that date once its apps are ready. Must not be in the past or after `deadline_at`. Send `null` to unschedule the access review, which also stops it recurring. Can't change while the access review… */
		target_launch_date?: string | null;
		/** A recurrence rule, in `dateutil.rrule` terms, for running the access review again. Needs `target_launch_date`. Send this or `recurrence_days_frequency`, not both. The rule must be monthly (`freq` 1) and name the day it repeats on, with either a `bymonthday` from 1 to 28 or a `byweekday` with `n`… */
		recurrence_config?: LumosRecurrenceConfigInputInput | null;
		/** The number of days between runs of the access review, from 1 to 365, such as 7 for weekly. Needs `target_launch_date`. Send this or `recurrence_config`, not both. Send `null` to stop it recurring. */
		recurrence_days_frequency?: number | null;
		/** Settings to change on some of the access review's app reviews, at most 200, each named once. App reviews you leave out keep their settings. */
		apps?: Array<LumosAppReviewPatchInputInput>;
		/** The users and groups that own the access review, as `{id}` references to `GET /v1/users` and `GET /v1/groups`. Owners can update the access review and get its owner notifications. Name at least one, each active, and at most 100 users and 100 groups. A list you leave out is empty. Replaces every… */
		owners?: LumosOwnersInputInput;
	};
	'accounts.listAccountEntitlements': {
		/** The account's ID, which `GET /v1/accounts` returns as `id`. */
		account_uuid: string;
		/** Fields to expand. Supported fields: approval_workflow_override, provisioning_workflow, deprovisioning_workflow. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'accounts.listAccounts': {
		/** Filter to accounts on this app. */
		app_id?: string | null;
		/** Filter to accounts whose `discovered_at` is at or before this time. */
		discovered_before?: string | null;
		/** Filter to accounts whose `discovered_at` is at or after this time. */
		discovered_after?: string | null;
		/** Filter to accounts discovered by these sources. */
		sources?: Array<
			| 'google-workspace-quick-inbox'
			| 'google-workspace-deep-inbox'
			| 'microsoft-deep-inbox'
			| 'microsoft-oauth'
			| 'microsoft-gcc'
			| 'google-workspace-oauth'
			| 'okta'
			| 'manual'
			| 'onelogin'
			| 'atlassian'
			| 'google-cloud'
			| 'integration'
			| 'jumpcloud'
			| 'custom'
			| 'mcp'
			| 'native'
		> | null;
		/** Filter to accounts whose email (as reported by the app) matches this value. Matching is case-insensitive. */
		email?: string | null;
		/** Filter to accounts in these lifecycle statuses. */
		status?: Array<
			| 'discovered'
			| 'staged'
			| 'access-created'
			| 'active'
			| 'archived'
			| 'suspended'
			| 'deprovisioned'
			| 'manually-removed'
			| 'access-removed'
			| 'non-corporate'
			| 'waiting-manual-removal'
		> | null;
		/** `true` lists only accounts matched to a user, `false` only accounts with no user. Omit to list both. */
		has_user?: boolean | null;
		/** Fields to expand. Supported fields: app. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'accounts.uploadAccounts': {
		/** Accounts to upload. */
		accounts: Array<LumosAccountV1InputInput>;
		/** The ID of the app to upload accounts to. */
		app_id: string;
	};
	'activityLogs.list': {
		/** Only include logs whose `event_began_at` is at or after this ISO-8601 timestamp (inclusive). */
		since?: string | null;
		/** Only include logs whose `event_began_at` is at or before this ISO-8601 timestamp (inclusive). */
		until?: string | null;
		/** Filter logs by product area (APP_STORE, ACCESS_REVIEW, VENDORS, or OTHER). When specified, only returns activity logs associated with that product area and requires the corresponding product-area-specific READ permission. */
		product_area?: LumosActivityLogRollupProductAreaInput | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'appCategories.listAppCategories': {
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'apps.create': {
		/** Canonical identifier of an integration, e.g. `okta.com`. On create, an integration's id connects it with `auth`/`settings`. Omit it, or send `custom`, to create a custom app. On update it is optional and, when supplied, must match the app's own integration — a mismatch is rejected with 400. */
		app_class_id?: string | null;
		/** Credentials for the integration, as a JSON object — **all secrets go here**. The accepted keys depend on the integration; read them from `GET /v1/integrations/{app_class_id}/connection-schema` rather than hardcoding them. Some integrations connect in-band from these credentials; others require… */
		auth?: Record<string, LumosJsonValue> | null;
		/** Non-secret configuration for the integration, as a JSON object — e.g. host, region, or tenant / instance URL. The accepted keys vary by integration and some integrations need none. Only applies to integrations. */
		settings?: Record<string, LumosJsonValue> | null;
		/** Optional integration version override. Pins the connection to a specific integration implementation/version instead of the current default; leave unset (`null`) unless directed otherwise. Only applies to integrations. */
		version?: string | null;
		/** The app's display name in your organization, shown as `label`. Required when creating a custom app, and can't be cleared on one, since a custom app has no default name. On any other app, send `null` to clear it, so `label` shows the app's default name. It can't be empty. At most 255 characters. */
		label_override?: string | null;
		/** The app's description in your organization, shown as `description`. Required when creating a custom app, and can't be cleared on one, since a custom app has no default description. On any other app, send `null` to clear it, so `description` shows the app's default description. It can't be empty.… */
		description_override?: string | null;
		/** The app's category in your organization, shown as `category`. Required when creating a custom app, and can't be cleared on one, since a custom app has no default category. On any other app, send `null` to clear it, so `category` shows the app's default category. Possible values: 'Accounting &… */
		category_override?: string | null;
		/** URL of the app's logo in your organization, shown as `logo_url`. Send `null` to clear it, so `logo_url` shows the app's default logo. It can't be empty. At most 2,048 characters. */
		logo_url_override?: string | null;
		/** URL of the app's website in your organization, shown as `website_url`. Send `null` to clear it, so `website_url` shows the app's default website, if it has one. It can't be empty. At most 2,048 characters. */
		website_url_override?: string | null;
		/** Instructions shown to a requester when they request access to this app. Unlike the override fields, `null` is ignored here rather than clearing the current value. */
		request_instructions?: string | null;
		/** Message sent to the requester when their access request is approved. Applies to a custom app and a connected integration alike. */
		post_approval_message?: string | null;
	};
	'apps.delete': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.disconnect': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.get': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** Fields to expand. Supported fields: admins, approval_workflow, default_provisioning_workflow, default_deprovisioning_workflow, custom_attributes, appstore_settings. */
		expand?: Array<string> | null;
	};
	'apps.getAdmins': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.getAppApprovalWorkflow': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.getAppDeprovisioningWorkflow': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.getAppProvisioningWorkflow': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.getStoreCatalog': {
		/** The user to return the catalog for. Defaults to the caller. Viewing anyone else's catalog requires permission to read AppStore items. */
		target_user_uuid?: string | null;
		/** Case-insensitive substring match against the app's label and description. Resend it with each `page_token`. */
		search?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 250 are clamped to 250 rather than rejected. */
		page_size?: number;
	};
	'apps.getStoreSettings': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.ignore': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.list': {
		/** Fields to expand. Supported fields: admins, approval_workflow, default_provisioning_workflow, default_deprovisioning_workflow, custom_attributes, appstore_settings. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 250 are clamped to 250 rather than rejected. */
		page_size?: number;
		/** Filter by the app's `appstore_settings.catalog_visibility` (`visible`, `search-only` or `hidden`). Pair it with `in_app_store=true` to list the AppStore by visibility; "Who Can Request" groups don't narrow this list. */
		catalog_visibility?: 'visible' | 'search-only' | 'hidden' | null;
		/** Filter to integrations connected via this source (`api` or `ui`). */
		connection_source?: 'api' | 'ui' | null;
		/** Filter on whether the app has been disconnected. `false` excludes disconnected apps, `true` returns only disconnected apps whose record Lumos still holds, and omitting it lists every app. Pair `false` with `connection_source=api` to list only the connected apps you manage through the API. */
		disconnected?: boolean | null;
		/** Filter by AppStore membership. `true` returns only apps in the AppStore; `false` returns only apps not in the AppStore; omit for all apps. */
		in_app_store?: boolean | null;
		/** Case-insensitive substring match against the app's label, instance identifier, and app class ID. Resend it with each `page_token`. */
		search?: string | null;
	};
	'apps.listAppEntitlements': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** Fields to expand. Supported fields: approval_workflow_override, provisioning_workflow, deprovisioning_workflow, appstore_settings. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
		/** Filter by AppStore catalog visibility. When present, only entitlements configured in the AppStore catalog are considered: `true` returns those visible in the catalog, `false` those hidden from it. While the app isn't in the AppStore, all of its entitlements count as hidden. Entitlements that… */
		visible_in_appstore?: boolean | null;
		/** Case-insensitive substring match against the entitlement's label. Resend it with each `page_token`. */
		search?: string | null;
		/** Only return entitlements whose `entitlement_type_label` equals this value, for example `Role`. */
		entitlement_type_label?: string | null;
		/** When `true`, also list the entitlements of the apps merged with this one, each under its own app's `app_id`. Returns 403 unless you can read the entitlements of each of those apps. Can't be combined with `visible_in_appstore` or `expand=appstore_settings`. */
		include_merged_apps?: boolean;
	};
	'apps.listAppScopeFilters': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** The `review_type` the app will be reviewed with. With it, the list leaves out fields only the other review type can filter by. */
		review_type?: 'accounts' | 'entitlements' | null;
		/** The ID of the access review you will add this app to. With it, the caller needs permission to update that access review rather than to create access reviews, so its owners can list the fields before adding the app. */
		access_review_id?: string | null;
	};
	'apps.listEntitlementCatalog': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** UUID of the user whose entitlement AppStore catalog to view. Defaults to the caller. Viewing another user's catalog requires READ_APP_STORE_ITEMS on this app. */
		target_user_uuid?: string | null;
		/** Case-insensitive substring match against the entitlement's label. Resend it with each `page_token`. */
		search?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'apps.patchStoreSettings': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** Set to true to list this app in the AppStore catalog. */
		in_app_store?: boolean;
		/** Visibility within the catalog. "visible", "search-only", or "hidden". Omit to leave unchanged. */
		catalog_visibility?: 'visible' | 'search-only' | 'hidden';
		/** Custom instructions shown on the access-request form. Null clears any existing instructions. */
		request_instructions?: string | null;
		/** When true, requesters may select which entitlement to request. When false, the default entitlement is used automatically and only approvers can change it. Omit to leave unchanged. */
		allow_permission_selection?: boolean;
		/** When true, requesters may select more than one entitlement per request. Omit to leave unchanged. */
		allow_multiple_permission_selection?: boolean;
		/** UUIDs of groups whose members may request this app. Null or an empty list removes the restriction, so everyone in your organization can request the app. */
		allowed_requester_group_uuids?: Array<string> | null;
		/** Time-based access configuration. Omit to leave all sub-fields unchanged. */
		time_based_access?: LumosTimeBasedAccessPatchInputInput | null;
		/** Deprecated: use `eligibility_condition`. UUID of the inline webhook to use for request validation. Null clears any existing webhook. When request eligibility is enabled for your organization, a UUID replaces `eligibility_condition` with that webhook accepting the request, and null removes it.… */
		request_validation_webhook_uuid?: string | null;
		/** Who can request this app, replacing the current condition as a whole. `{"condition": null}` removes it. Omit to leave unchanged. Returns 400 when request eligibility isn't enabled for your organization. */
		eligibility_condition?: LumosEligibilityConditionInputInput | null;
		/** The message shown when `eligibility_condition` rejects a request. `{"client_message": null}` sets the default message back. Omit to leave unchanged. Returns 400 when request eligibility isn't enabled for your organization. */
		eligibility_client_message?: LumosEligibilityClientMessageInputInput | null;
		/** If set, requesting this app redirects the user to this URL instead of going through the normal access-request flow. Send null to clear an existing redirect; omit the field to leave it unchanged. An empty string is rejected. Max 2048 characters. */
		redirect_url?: string | null;
		/** Entitlement to pre-select on the access-request form. Must belong to this app. Null clears the pre-selection. Omit to leave unchanged. */
		default_entitlement?: LumosEntitlementRefInputInput | null;
		/** The complete desired custom intake field list, matched by reference_key. Fields you omit from the list are deleted. Null or an empty list deletes all of them. Omit this property to leave them unchanged. */
		custom_intake_fields?: Array<LumosCustomIntakeFieldPatchInputInput> | null;
	};
	'apps.restore': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
	};
	'apps.setAdmins': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** The complete set of users and groups that administer this app. It replaces the current admins; an empty list removes them all. */
		admins: Array<LumosAdminAssigneeInputInput>;
	};
	'apps.setAppApprovalWorkflow': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** UUID of the workflow to associate. */
		workflow_id: string;
	};
	'apps.setAppDeprovisioningWorkflow': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** UUID of the workflow to associate. */
		workflow_id: string;
	};
	'apps.setAppProvisioningWorkflow': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** UUID of the workflow to associate. */
		workflow_id: string;
	};
	'apps.triggerAppSync': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** Which sync to run. Required. Today only `full-sync` (a full integration sync that re-pulls accounts, groups, and entitlements) is supported; any other value is rejected with 400. The field is required even with one value so the contract stays stable as more sync kinds are added. */
		sync_type: 'full-sync';
		/** Set to `true` to start the app's first sync without an admin reviewing its match rules. A newly connected app's first sync is held for that review and stays deferred until it's started from the Lumos UI or with this flag, so without the flag the request returns 409. It has no effect once the app… */
		skip_first_sync_review?: boolean;
	};
	'apps.update': {
		/** The app's ID, which `GET /v1/apps` returns as `id`. */
		app_id: string;
		/** Canonical identifier of an integration, e.g. `okta.com`. On create, an integration's id connects it with `auth`/`settings`. Omit it, or send `custom`, to create a custom app. On update it is optional and, when supplied, must match the app's own integration — a mismatch is rejected with 400. */
		app_class_id?: string | null;
		/** Credentials for the integration, as a JSON object — **all secrets go here**. The accepted keys depend on the integration; read them from `GET /v1/integrations/{app_class_id}/connection-schema` rather than hardcoding them. Some integrations connect in-band from these credentials; others require… */
		auth?: Record<string, LumosJsonValue> | null;
		/** Non-secret configuration for the integration, as a JSON object — e.g. host, region, or tenant / instance URL. The accepted keys vary by integration and some integrations need none. Only applies to integrations. */
		settings?: Record<string, LumosJsonValue> | null;
		/** Optional integration version override. Pins the connection to a specific integration implementation/version instead of the current default; leave unset (`null`) unless directed otherwise. Only applies to integrations. */
		version?: string | null;
		/** The app's display name in your organization, shown as `label`. Required when creating a custom app, and can't be cleared on one, since a custom app has no default name. On any other app, send `null` to clear it, so `label` shows the app's default name. It can't be empty. At most 255 characters. */
		label_override?: string | null;
		/** The app's description in your organization, shown as `description`. Required when creating a custom app, and can't be cleared on one, since a custom app has no default description. On any other app, send `null` to clear it, so `description` shows the app's default description. It can't be empty.… */
		description_override?: string | null;
		/** The app's category in your organization, shown as `category`. Required when creating a custom app, and can't be cleared on one, since a custom app has no default category. On any other app, send `null` to clear it, so `category` shows the app's default category. Possible values: 'Accounting &… */
		category_override?: string | null;
		/** URL of the app's logo in your organization, shown as `logo_url`. Send `null` to clear it, so `logo_url` shows the app's default logo. It can't be empty. At most 2,048 characters. */
		logo_url_override?: string | null;
		/** URL of the app's website in your organization, shown as `website_url`. Send `null` to clear it, so `website_url` shows the app's default website, if it has one. It can't be empty. At most 2,048 characters. */
		website_url_override?: string | null;
		/** Instructions shown to a requester when they request access to this app. Unlike the override fields, `null` is ignored here rather than clearing the current value. */
		request_instructions?: string | null;
		/** Message sent to the requester when their access request is approved. `null` removes it. */
		post_approval_message?: string | null;
		/** The app's lifecycle status. Omit it to keep the current status. `null` returns 400. The Lumos Native Identities app always stays `approved`, so any other value for it returns 409. */
		status?:
			| 'discovered'
			| 'in-review'
			| 'needs-review'
			| 'approved'
			| 'blocklisted'
			| 'deprecated';
	};
	'customAttributeDefinitions.getCustomAttributeDefinition': {
		definition_id: string;
	};
	'customAttributeDefinitions.listCustomAttributeDefinitionConfigs': {
		definition_id: string;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'customAttributeDefinitions.listCustomAttributeDefinitions': {
		/** Return the single unified definition for this exact label. */
		label?: string | null;
		/** Filter by the entity type the attribute attaches to. Only `user` definitions are listed. */
		config_type?: 'user' | null;
		/** Filter by where the attribute comes from: `synced` from a connected app, `native` defined by your team in Lumos, or `ai-generated` inferred by Lumos. */
		source_type?: 'synced' | 'native' | 'ai-generated' | null;
		/** Filter by the type of value the attribute holds. */
		attribute_type?:
			| 'string'
			| 'boolean'
			| 'integer'
			| 'datetime'
			| 'json'
			| 'user'
			| 'group'
			| 'single-select'
			| null;
		/** UUID of an app. Returns only the definitions that app supplies. */
		app_id?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'entitlements.createEntitlement': {
		/** The ID of the app that will own this entitlement. */
		app_id: string;
		/** Human-readable label for the entitlement. */
		label: string;
		/** Description shown to requesters, kept as sent. Omit it, or send `null`, for no description. */
		description_override?: string | null;
		/** Message sent when a request is approved. Omit it, or send `null`, to inherit the app's message. */
		custom_approval_message_override?: string | null;
	};
	'entitlements.deleteEntitlement': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
	};
	'entitlements.deleteEntitlementApprovalWorkflowOverride': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
	};
	'entitlements.getEntitlement': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** Fields to expand. Supported fields: approval_workflow_override, provisioning_workflow, deprovisioning_workflow, appstore_settings. */
		expand?: Array<string> | null;
	};
	'entitlements.getEntitlementAppStoreSettings': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
	};
	'entitlements.getEntitlementApprovalWorkflowOverride': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
	};
	'entitlements.getEntitlementDeprovisioningWorkflow': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
	};
	'entitlements.getEntitlementProvisioningWorkflow': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
	};
	'entitlements.listEntitlementAccounts': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'entitlements.listEntitlements': {
		/** Fields to expand. Supported fields: approval_workflow_override, provisioning_workflow, deprovisioning_workflow, appstore_settings. */
		expand?: Array<string> | null;
		/** Filter by AppStore catalog visibility. When present, only entitlements configured in the AppStore catalog are considered: `true` returns those visible in the catalog, `false` those hidden from it. An entitlement on an app that isn't in the AppStore counts as hidden. Entitlements that aren't… */
		visible_in_appstore?: boolean | null;
		/** Case-insensitive substring match against the entitlement's label. Resend it with each `page_token`. */
		search?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'entitlements.setEntitlementApprovalWorkflowOverride': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** UUID of the workflow to associate. */
		workflow_id: string;
	};
	'entitlements.setEntitlementDeprovisioningWorkflow': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** UUID of the workflow to associate. */
		workflow_id: string;
	};
	'entitlements.setEntitlementProvisioningWorkflow': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** UUID of the workflow to associate. */
		workflow_id: string;
	};
	'entitlements.updateEntitlement': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** New human-readable label for the entitlement. Only entitlements created in Lumos (`source` is `manual`) can be renamed; the integration owns a synced entitlement's label. */
		label?: string;
		/** Description shown to requesters in place of the integration's, kept as sent and across syncs. `null` removes it, and the integration's own description returns on its next sync; when none is set, `null` changes nothing. */
		description_override?: string | null;
		/** Message sent when a request is approved. `null` inherits the app's message. */
		custom_approval_message_override?: string | null;
	};
	'entitlements.updateEntitlementAppStoreSettings': {
		/** The entitlement's ID, which `GET /v1/entitlements` and `GET /v1/apps/{app_id}/entitlements` return as `id`. */
		entitlement_uuid: string;
		/** Whether this entitlement is visible in the AppStore catalog. */
		visible_in_appstore?: boolean | null;
		/** UUIDs of groups whose members may request this entitlement, overriding the app's allowed requester groups. `null` clears the override so this entitlement inherits the app's allowed requester groups. An empty list turns the override on with no group restriction: anyone can request this… */
		allowed_requester_group_uuids_override?: Array<string> | null;
		/** This entitlement's own time-based access options, overriding the app's. Null clears the override so this entitlement inherits the app's time-based access options. */
		time_based_access_override?: LumosEntitlementTimeBasedAccessOverridePatchInputInput | null;
		/** Deprecated: use `eligibility_condition_override`. UUID of the inline webhook to call to validate access requests for this entitlement. Null removes this entitlement's webhook. Nothing is inherited from the app. When a request names entitlements, only the webhooks set on those entitlements run.… */
		request_validation_webhook_uuid?: string | null;
		/** This entitlement's own eligibility condition, overriding the app's, replacing the current one as a whole. Null clears the override so this entitlement inherits the app's condition. `{"condition": null}` turns the override on with no condition. Returns 400 when request eligibility isn't enabled… */
		eligibility_condition_override?: LumosEligibilityConditionInputInput | null;
		/** This entitlement's own message for when its condition rejects a request, overriding the app's. Null clears the override so this entitlement inherits the app's message. `{"client_message": null}` turns the override on with the default message. Returns 400 when request eligibility isn't enabled… */
		eligibility_client_message_override?: LumosEligibilityClientMessageInputInput | null;
	};
	'groups.getGroup': {
		/** The group's ID, which `GET /v1/groups` returns as `id`. */
		group_id: string;
	};
	'groups.listGroupMembers': {
		/** The group's ID, which `GET /v1/groups` returns as `id`. */
		group_id: string;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'groups.listGroups': {
		/** Filters groups by integration specific ID, e.g. the group's Okta ID. */
		integration_specific_id?: string | null;
		/** Filters groups by name. */
		name?: string | null;
		/** Search filter should be an exact match. */
		exact_match?: boolean;
		/** Filters groups by the ID of the app to which they belong. */
		app_id?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'identityEvents.list': {
		/** Filter events tied to specific user UUIDs. */
		identity_ids?: Array<string> | null;
		/** Filter to events whose `changed_field` is one of these labels, matched exactly and case-sensitively. Use the labels `changed_field` returns, such as `Status` or `Group Membership`, or a custom attribute's label. An event whose custom attribute has been deleted shows `-`, which is not a filter… */
		changed_fields?: Array<string> | null;
		/** Only include events detected at or after this ISO-8601 timestamp (inclusive). */
		start_time?: string | null;
		/** Only include events detected at or before this ISO-8601 timestamp (inclusive). */
		end_time?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'inlineWebhooks.listInlineWebhooks': {
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'integrations.getIntegration': {
		/** The integration's catalog identifier, such as `okta.com`, which `GET /v1/integrations` returns as `app_class_id`. It is not a UUID. */
		app_class_id: string;
	};
	'integrations.getIntegrationConnectionSchema': {
		/** The integration's catalog identifier, such as `okta.com`, which `GET /v1/integrations` returns as `app_class_id`. It is not a UUID. */
		app_class_id: string;
	};
	'integrations.listIntegrations': {
		/** Case-insensitive substring filter over the integration's `app_class_id` and name. `google` matches both `workspace.google.com` and `cloud.google.com`. */
		query?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'knowledge.createKnowledgeContext': {
		/** Title of the knowledge entry. Must be unique in your organization. */
		title: string;
		/** Body text (markdown supported). Omit when providing a file attachment instead. */
		content?: string | null;
		/** Freeform tag strings to attach. */
		generic_tags?: Array<string>;
		/** Products that can consume this entry. */
		product_scopes?: Array<LumosKnowledgeProductScopeInput>;
		/** Optional file attachment. */
		file?: FileInput | null;
	};
	'knowledge.createSkill': {
		/** Title for the skill, unique in your organization. It is stored as a slug, so `Vendor Onboarding` becomes `vendor-onboarding`; the response carries the stored title. */
		title: string;
		/** The skill's files. Exactly one must be `SKILL.md`, which may open with YAML frontmatter whose `description` becomes the skill's summary. Paths must be unique. */
		files: Array<LumosSkillFileInputInput>;
	};
	'knowledge.deleteKnowledgeContext': {
		/** The knowledge entry's ID, which `GET /v1/knowledge/context` returns as `id`. */
		knowledge_context_id: string;
	};
	'knowledge.getKnowledgeContext': {
		/** The knowledge entry's ID, which `GET /v1/knowledge/context` returns as `id`. */
		knowledge_context_id: string;
	};
	'knowledge.getSkill': {
		/** The skill's title, which `GET /v1/knowledge/skills` returns. */
		title: string;
	};
	'knowledge.listKnowledgeContext': {
		/** Case-insensitive substring match against knowledge entry titles. */
		title_search?: string | null;
		/** Filter to entries tagged with any of these product scopes. */
		product_scopes?: Array<LumosKnowledgeProductScopeInput> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 25 are clamped to 25 rather than rejected. */
		page_size?: number;
	};
	'knowledge.listSkills': {
		/** JSON array of `{field, operator, values}` predicates, AND'ed together. Fields: `title`, `is_enabled`, `is_default`. */
		filters?: string | null;
		/** Shorthand for a `title` `CONTAINS` filter; case-insensitive. */
		title_search?: string | null;
		/** Shorthand for an `is_enabled` filter. `any` (the default) adds none. */
		enabled_state?: 'enabled' | 'disabled' | 'any';
		/** Shorthand for an `is_default` filter. */
		is_default?: boolean | null;
		/** Return each skill's files. Send `false` for titles and summaries only. */
		include_files?: boolean;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 25 are clamped to 25 rather than rejected. */
		page_size?: number;
	};
	'knowledge.putSkillFile': {
		/** The skill's `id`, which every skill read and write returns. */
		skill_id: string;
		/** Path of the file within the skill, e.g. `references/setup.md`. */
		path: string;
		/** Full text of the file; replaces any existing file at this path. For `SKILL.md`, a frontmatter `name` renames the skill and `description` replaces its summary. */
		content: string;
	};
	'knowledge.updateKnowledgeContext': {
		/** The knowledge entry's ID, which `GET /v1/knowledge/context` returns as `id`. */
		knowledge_context_id: string;
		/** New title. Omit to leave unchanged. */
		title?: string | null;
		/** New content body. Omit to leave unchanged. */
		content?: string | null;
		/** Replacement tag list — replaces all existing tags. Omit to leave unchanged. */
		generic_tags?: Array<string>;
		/** Replacement product scope list — replaces all existing scopes. Omit to leave unchanged. */
		product_scopes?: Array<LumosKnowledgeProductScopeInput>;
		/** When true, removes the existing file attachment without uploading a new one. */
		clear_attachment?: boolean;
		/** Replacement file attachment. Omit to leave existing file unchanged. */
		file?: FileInput | null;
	};
	'meta.get': Record<string, never>;
	'offboardings.cancel': {
		/** The UUID of the user offboarding. */
		user_offboarding_id: string;
	};
	'offboardings.create': {
		/** The UUID of the identity to offboard. */
		user_id: string;
		/** When to run the offboarding, as an ISO 8601 datetime. Omit to trigger the offboarding immediately; provide a future datetime to schedule it. */
		scheduled_at?: string | null;
		/** The UUID of the offboarding workflow configuration to run. Omit to use the configuration your organization has selected for automatic offboarding. This field is only accepted for organizations with the multiple offboarding workflows feature; a request that includes it is rejected otherwise. */
		workflow_config_id?: string | null;
	};
	'offboardings.get': {
		/** The UUID of the user offboarding. */
		user_offboarding_id: string;
	};
	'offboardings.list': {
		/** A JSON array of `{field, operator, values}` filters. An offboarding must match every filter. To match one filter, it must match any one of the filter's `values`. Fields: - `user_id` (`EQ`): The `id`s of users, as `GET /v1/users` returns them. A request with an unknown `id` returns 404. -… */
		filters?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'operations.getOperation': {
		/** The `id` of an operation returned in a `202` response. It is opaque, so don't decode it or build one yourself. */
		operation_id: string;
	};
	'preApprovalRules.createPreApprovalRule': {
		app_id: string;
		/** Justification shown to requesters and reviewers for why this rule exists. */
		justification: string;
		/** Who this rule pre-approves, and for how long they can have access. A condition is either a single check or several checks combined. A single check looks like `{"attribute": {"label": "<name>", "value": "<path>"}, "<operator>": <value>}` and uses exactly one operator. To require every check to… */
		condition?: Record<string, LumosJsonValue> | null;
		/** IDs of the entitlements this rule covers. The rule does not cover a request for any other entitlement. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and `request_has_entitlements` decides which requested entitlements this rule pre-approves. Responses… */
		request_includes_entitlements?: Array<string> | null;
		/** IDs of the entitlements this rule does not cover. The rule covers every other entitlement, and also a request for the app itself with no entitlement attached. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and `request_has_entitlements` decides which… */
		request_does_not_include_entitlements?: Array<string> | null;
		/** `true` covers a request for any entitlement of this app, so you don't need to keep a list of IDs up to date. `false` covers only a request for the app itself with no entitlement attached. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and… */
		request_has_entitlements?: boolean | null;
	};
	'preApprovalRules.deletePreApprovalRule': {
		app_id: string;
		pre_approval_rule_id: string;
	};
	'preApprovalRules.getPreApprovalRule': {
		app_id: string;
		pre_approval_rule_id: string;
	};
	'preApprovalRules.listPreApprovalRules': {
		app_id: string;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'preApprovalRules.updatePreApprovalRule': {
		app_id: string;
		pre_approval_rule_id: string;
		/** Justification shown to requesters and reviewers for why this rule exists. Leave it out to keep the current value. It cannot be `null`. */
		justification?: string | null;
		/** Who this rule pre-approves, and for how long they can have access. A condition is either a single check or several checks combined. A single check looks like `{"attribute": {"label": "<name>", "value": "<path>"}, "<operator>": <value>}` and uses exactly one operator. To require every check to… */
		condition?: Record<string, LumosJsonValue> | null;
		/** IDs of the entitlements this rule covers. The rule does not cover a request for any other entitlement. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and `request_has_entitlements` decides which requested entitlements this rule pre-approves. Responses… */
		request_includes_entitlements?: Array<string> | null;
		/** IDs of the entitlements this rule does not cover. The rule covers every other entitlement, and also a request for the app itself with no entitlement attached. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and `request_has_entitlements` decides which… */
		request_does_not_include_entitlements?: Array<string> | null;
		/** `true` covers a request for any entitlement of this app, so you don't need to keep a list of IDs up to date. `false` covers only a request for the app itself with no entitlement attached. Exactly one of `request_includes_entitlements`, `request_does_not_include_entitlements`, and… */
		request_has_entitlements?: boolean | null;
	};
	'tasks.completeTask': {
		/** The ID of the task. */
		task_id: string;
	};
	'tasks.createTaskComment': {
		/** The ID of the task. */
		task_id: string;
		/** The comment text to add. */
		comment: string;
	};
	'tasks.dismissTask': {
		/** The ID of the task. */
		task_id: string;
	};
	'tasks.getTask': {
		/** The ID of the task. */
		task_id: string;
		/** Fields to expand: actions, assignees, comments. */
		expand?: Array<string> | null;
	};
	'tasks.listTaskActions': {
		/** The ID of the task. */
		task_id: string;
	};
	'tasks.listTasks': {
		/** Sort spec: `created_at`, `type`, `app`, or `target_user`, optionally followed by ` desc` (e.g. `created_at desc`). Defaults to newest first. */
		order_by?: string | null;
		/** Fields to expand: actions, assignees. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
		/** Filter by task type. */
		type?: string | null;
		/** Filter by task category. Ignored when `type` is passed. */
		category?: string | null;
		/** Filter by task status. */
		status?: string | null;
		/** Filter by product area. */
		product_area?: string | null;
		/** Search string. */
		search?: string | null;
		/** Filter by assigned user IDs. */
		assigned_user_ids?: Array<string> | null;
		/** Filter by assigned group IDs. */
		assigned_group_ids?: Array<string> | null;
		/** Filter by access request ID. */
		access_request_id?: string | null;
		/** Show every task in your organization, not only the tasks assigned to you. Needs permission to view every task, such as the Admin role or a custom role that grants it. */
		show_all_tasks?: boolean;
	};
	'tasks.performTaskAction': {
		/** The ID of the task. */
		task_id: string;
		/** The action to perform, as returned by `GET /v1/tasks/{task_id}/actions`. */
		action_type: string;
		/** Status to transition to; inferred if omitted and the action has one target. */
		transition_to?: string | null;
	};
	'tasks.reassignTask': {
		/** The ID of the task. */
		task_id: string;
		/** IDs of users to assign. */
		user_ids?: Array<string> | null;
		/** IDs of groups to assign. */
		group_ids?: Array<string> | null;
		/** Whether to replace existing assignees or add to them. */
		replace?: boolean;
	};
	'users.addUserRole': {
		/** The user's ID, which `GET /v1/users` returns as `id`. */
		user_id: string;
		/** The role to assign or remove, by the `id` that `GET /v1/users/{user_id}/roles` returns. It is either a built-in role's id or the UUID of a custom role in your organization. The built-in ids are `organization-admin` (Admin), `read-only-organization-admin` (Read Only Admin), `auditor` (Auditor),… */
		role_id: string;
	};
	'users.get': {
		/** The user's ID, which `GET /v1/users` returns as `id`. */
		user_id: string;
		/** Fields to expand. Supported fields: custom_attributes. */
		expand?: Array<string> | null;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': {
		/** Search for users by name or email. */
		search?: string | null;
		/** Only return users whose name or email equals `search` exactly. */
		exact_match?: boolean;
		/** Only return users who have at least one account on this app. If the app has been merged into another app, this returns the users with an account on the app it was merged into. Returns 404 if `app_id` is unknown in your organization. */
		app_id?: string | null;
		/** Fields to expand. Supported fields: custom_attributes. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'users.listAccounts': {
		/** The user's ID, which `GET /v1/users` returns as `id`. */
		user_id: string;
		/** Fields to expand. Supported fields: app. */
		expand?: Array<string> | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 100 are clamped to 100 rather than rejected. */
		page_size?: number;
	};
	'users.listUserRoles': {
		/** The user's ID, which `GET /v1/users` returns as `id`. */
		user_id: string;
	};
	'users.removeUserRole': {
		/** The user's ID, which `GET /v1/users` returns as `id`. */
		user_id: string;
		/** The role to assign or remove, by the `id` that `GET /v1/users/{user_id}/roles` returns. It is either a built-in role's id or the UUID of a custom role in your organization. The built-in ids are `organization-admin` (Admin), `read-only-organization-admin` (Read Only Admin), `auditor` (Auditor),… */
		role_id: string;
	};
	'workflowSteps.listWorkflowSteps': {
		/** The app to list steps for. Omit to list only app-independent steps. */
		app_id?: string | null;
		/** The type of workflow the steps are for. With `type`, the list holds exactly the steps a workflow of that type accepts: for example, `approval` accepts only `branch` and `approval-chain` only `approval_task`. Without `type`, the list is every step any workflow type accepts for the app, so it can… */
		type?: string | null;
		/** Case-insensitive substring filter over step names. */
		search?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'workflows.createWorkflow': {
		/** A name for this Workflow. */
		name: string;
		/** A description of this Workflow. */
		description?: string | null;
		/** The kind of workflow. */
		type:
			| 'approval'
			| 'approval-chain'
			| 'entitlement-provisioning'
			| 'entitlement-deprovisioning'
			| 'account-provisioning'
			| 'account-deprovisioning';
		/** UUID of the app this Workflow belongs to. May be null for a shared, not-yet-associated Workflow. Immutable on update: a PUT whose app_id differs from the Workflow's current app is rejected with a 400 (workflow.app_reassignment_not_allowed). */
		app_id?: string | null;
		/** The ordered steps of the workflow. */
		steps: Array<LumosWorkflowStepInputInput>;
	};
	'workflows.deleteWorkflow': {
		/** The workflow's ID, which `GET /v1/workflows` returns as `id`. The workflow fields on an app or entitlement carry the same `id`. */
		workflow_id: string;
	};
	'workflows.getWorkflow': {
		/** The workflow's ID, which `GET /v1/workflows` returns as `id`. The workflow fields on an app or entitlement carry the same `id`. */
		workflow_id: string;
	};
	'workflows.listWorkflows': {
		/** Filter by workflow type. */
		type?: string | null;
		/** Filter by app UUID. */
		app_id?: string | null;
		/** Opaque cursor from a previous response's `next_page_token`. Omit to fetch the first page. Treat as opaque: do not decode, construct, or interpret it. */
		page_token?: string | null;
		/** Maximum number of items to return per page. Values above 1000 are clamped to 1000 rather than rejected. */
		page_size?: number;
	};
	'workflows.updateWorkflow': {
		/** The workflow's ID, which `GET /v1/workflows` returns as `id`. The workflow fields on an app or entitlement carry the same `id`. */
		workflow_id: string;
		/** A name for this Workflow. */
		name: string;
		/** A description of this Workflow. */
		description?: string | null;
		/** The kind of workflow. */
		type:
			| 'approval'
			| 'approval-chain'
			| 'entitlement-provisioning'
			| 'entitlement-deprovisioning'
			| 'account-provisioning'
			| 'account-deprovisioning';
		/** UUID of the app this Workflow belongs to. May be null for a shared, not-yet-associated Workflow. Immutable on update: a PUT whose app_id differs from the Workflow's current app is rejected with a 400 (workflow.app_reassignment_not_allowed). */
		app_id?: string | null;
		/** The ordered steps of the workflow. */
		steps: Array<LumosWorkflowStepInputInput>;
	};
};

type ProviderOutputs = {
	'accessPolicies.create': LumosAccessPolicyOutput;
	'accessPolicies.createDraft': LumosAccessPolicyDraftOutput;
	'accessPolicies.delete': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'accessPolicies.deleteDraft': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'accessPolicies.get': LumosAccessPolicyOutput;
	'accessPolicies.getDraft': LumosAccessPolicyDraftOutput;
	'accessPolicies.list': LumosAccessPolicyListOutput;
	'accessPolicies.patchDraft': LumosAccessPolicyDraftOutput;
	'accessPolicies.publishAccessPolicyDraft': LumosAccessPolicyOutput;
	'accessPolicies.update': LumosAccessPolicyOutput;
	'accessRequests.cancel': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'accessRequests.create': LumosAccessRequestCreateOutput;
	'accessRequests.get': LumosAccessRequest;
	'accessRequests.list': LumosAccessRequestListOutput;
	'accessReviews.addAppsToAccessReview': LumosOperationEnvelope;
	'accessReviews.assignReviewers': LumosBulkActionResult;
	'accessReviews.create': LumosOperationEnvelope;
	'accessReviews.delete': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'accessReviews.deleteApp': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'accessReviews.get': LumosAccessReview;
	'accessReviews.getSubject': LumosSubject;
	'accessReviews.launchAppReview': LumosAppReviewSummary;
	'accessReviews.list': LumosAccessReviewListResponse;
	'accessReviews.listScopeFilters': LumosScopeFiltersResponse;
	'accessReviews.listSubjectFilterValues': LumosSubjectFilterValuesResponse;
	'accessReviews.listSubjectFilters': LumosSubjectFiltersResponse;
	'accessReviews.listSubjects': LumosSubjectListResponse;
	'accessReviews.syncAppReview': LumosOperationEnvelope;
	'accessReviews.unassignReviewers': LumosBulkActionResult;
	'accessReviews.update': LumosAccessReview;
	'accounts.listAccountEntitlements': LumosEntitlementListOutput;
	'accounts.listAccounts': LumosDomainAccountListOutput;
	'accounts.uploadAccounts': LumosOperationEnvelope;
	'activityLogs.list': LumosActivityLogListOutput;
	'appCategories.listAppCategories': LumosAppCategoryListOutput;
	'apps.create': LumosAppResponse;
	'apps.delete':
		| LumosOperationEnvelope
		| {
				/** Lumos accepted the call; it answered with no body. */ success: true;
		  };
	'apps.disconnect': LumosDisconnectIntegrationOutput;
	'apps.get': LumosAppResponse;
	'apps.getAdmins': LumosAppAdminsResponse;
	'apps.getAppApprovalWorkflow': LumosWorkflow;
	'apps.getAppDeprovisioningWorkflow': LumosWorkflow;
	'apps.getAppProvisioningWorkflow': LumosWorkflow;
	'apps.getStoreCatalog': LumosAppStoreCatalogListOutput;
	'apps.getStoreSettings': LumosAppStoreSettingsResponse;
	'apps.ignore': LumosAppResponse;
	'apps.list': LumosAppListOutput;
	'apps.listAppEntitlements': LumosEntitlementListOutput;
	'apps.listAppScopeFilters': LumosScopeFiltersResponse;
	'apps.listEntitlementCatalog': LumosEntitlementAppStoreCatalogListOutput;
	'apps.patchStoreSettings': LumosAppStoreSettingsResponse;
	'apps.restore': LumosAppResponse;
	'apps.setAdmins': LumosAppAdminsResponse;
	'apps.setAppApprovalWorkflow': LumosWorkflow;
	'apps.setAppDeprovisioningWorkflow': LumosWorkflow;
	'apps.setAppProvisioningWorkflow': LumosWorkflow;
	'apps.triggerAppSync': LumosOperationEnvelope;
	'apps.update': LumosAppResponse;
	'customAttributeDefinitions.getCustomAttributeDefinition': LumosCustomAttributeDefinition;
	'customAttributeDefinitions.listCustomAttributeDefinitionConfigs': LumosCustomAttributeConfigListOutput;
	'customAttributeDefinitions.listCustomAttributeDefinitions': LumosCustomAttributeDefinitionListOutput;
	'entitlements.createEntitlement': LumosEntitlementOutput;
	'entitlements.deleteEntitlement': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.deleteEntitlementApprovalWorkflowOverride': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'entitlements.getEntitlement': LumosEntitlementOutput;
	'entitlements.getEntitlementAppStoreSettings': LumosEntitlementAppStoreSettings;
	'entitlements.getEntitlementApprovalWorkflowOverride': LumosWorkflow;
	'entitlements.getEntitlementDeprovisioningWorkflow': LumosWorkflow;
	'entitlements.getEntitlementProvisioningWorkflow': LumosWorkflow;
	'entitlements.listEntitlementAccounts': LumosAccountListOutput;
	'entitlements.listEntitlements': LumosEntitlementListOutput;
	'entitlements.setEntitlementApprovalWorkflowOverride': LumosWorkflow;
	'entitlements.setEntitlementDeprovisioningWorkflow': LumosWorkflow;
	'entitlements.setEntitlementProvisioningWorkflow': LumosWorkflow;
	'entitlements.updateEntitlement': LumosEntitlementOutput;
	'entitlements.updateEntitlementAppStoreSettings': LumosEntitlementAppStoreSettings;
	'groups.getGroup': LumosGroup;
	'groups.listGroupMembers': LumosGroupMemberListOutput;
	'groups.listGroups': LumosGroupListOutput;
	'identityEvents.list': LumosIdentityEventListOutput;
	'inlineWebhooks.listInlineWebhooks': LumosInlineWebhookListOutput;
	'integrations.getIntegration': LumosIntegrationCatalogOutput;
	'integrations.getIntegrationConnectionSchema': LumosIntegrationConnectionSchemaOutput;
	'integrations.listIntegrations': LumosIntegrationCatalogListOutput;
	'knowledge.createKnowledgeContext': LumosKnowledgeContextOutput;
	'knowledge.createSkill': LumosSkillOutput;
	'knowledge.deleteKnowledgeContext': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'knowledge.getKnowledgeContext': LumosKnowledgeContextOutput;
	'knowledge.getSkill': LumosSkillOutput;
	'knowledge.listKnowledgeContext': LumosListKnowledgeContextOutput;
	'knowledge.listSkills': LumosListSkillsOutput;
	'knowledge.putSkillFile': LumosSkillOutput;
	'knowledge.updateKnowledgeContext': LumosKnowledgeContextOutput;
	'meta.get': Record<string, LumosJsonValue>;
	'offboardings.cancel': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'offboardings.create': LumosUserOffboardingOutput;
	'offboardings.get': LumosUserOffboardingOutput;
	'offboardings.list': LumosUserOffboardingListOutput;
	'operations.getOperation': LumosOperationOutput;
	'preApprovalRules.createPreApprovalRule': LumosPreApprovalRule;
	'preApprovalRules.deletePreApprovalRule': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'preApprovalRules.getPreApprovalRule': LumosPreApprovalRule;
	'preApprovalRules.listPreApprovalRules': LumosPreApprovalRuleListOutput;
	'preApprovalRules.updatePreApprovalRule': LumosPreApprovalRule;
	'tasks.completeTask': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.createTaskComment': LumosTaskComment;
	'tasks.dismissTask': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.getTask': LumosTask;
	'tasks.listTaskActions': Array<LumosTaskAction>;
	'tasks.listTasks': LumosTaskListOutput;
	'tasks.performTaskAction': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.reassignTask': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'users.addUserRole': LumosUserRoleAddOutput;
	'users.get': LumosUserWithCustomAttributes;
	'users.getCurrent': LumosUser;
	'users.list': LumosUserListOutput;
	'users.listAccounts': LumosUserAccountListOutput;
	'users.listUserRoles': LumosUserRolesOutput;
	'users.removeUserRole': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'workflowSteps.listWorkflowSteps': LumosWorkflowStepTemplateListOutput;
	'workflows.createWorkflow': LumosWorkflow;
	'workflows.deleteWorkflow': {
		/** Lumos accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.getWorkflow': LumosWorkflow;
	'workflows.listWorkflows': LumosWorkflowListOutput;
	'workflows.updateWorkflow': LumosWorkflow;
};

export type LumosOperationOutputs = {
	[Id in keyof ProviderOutputs]:
		| ProviderOutputs[Id]
		| (Id extends
				| 'accessPolicies.create'
				| 'accessPolicies.createDraft'
				| 'accessPolicies.delete'
				| 'accessPolicies.deleteDraft'
				| 'accessPolicies.patchDraft'
				| 'accessPolicies.publishAccessPolicyDraft'
				| 'accessPolicies.update'
				| 'accessRequests.cancel'
				| 'accessRequests.create'
				| 'accessReviews.addAppsToAccessReview'
				| 'accessReviews.assignReviewers'
				| 'accessReviews.create'
				| 'accessReviews.delete'
				| 'accessReviews.deleteApp'
				| 'accessReviews.launchAppReview'
				| 'accessReviews.syncAppReview'
				| 'accessReviews.unassignReviewers'
				| 'accessReviews.update'
				| 'accounts.uploadAccounts'
				| 'apps.create'
				| 'apps.delete'
				| 'apps.disconnect'
				| 'apps.ignore'
				| 'apps.patchStoreSettings'
				| 'apps.restore'
				| 'apps.setAdmins'
				| 'apps.setAppApprovalWorkflow'
				| 'apps.setAppDeprovisioningWorkflow'
				| 'apps.setAppProvisioningWorkflow'
				| 'apps.triggerAppSync'
				| 'apps.update'
				| 'entitlements.createEntitlement'
				| 'entitlements.deleteEntitlement'
				| 'entitlements.deleteEntitlementApprovalWorkflowOverride'
				| 'entitlements.setEntitlementApprovalWorkflowOverride'
				| 'entitlements.setEntitlementDeprovisioningWorkflow'
				| 'entitlements.setEntitlementProvisioningWorkflow'
				| 'entitlements.updateEntitlement'
				| 'entitlements.updateEntitlementAppStoreSettings'
				| 'knowledge.createKnowledgeContext'
				| 'knowledge.createSkill'
				| 'knowledge.deleteKnowledgeContext'
				| 'knowledge.putSkillFile'
				| 'knowledge.updateKnowledgeContext'
				| 'offboardings.cancel'
				| 'offboardings.create'
				| 'preApprovalRules.createPreApprovalRule'
				| 'preApprovalRules.deletePreApprovalRule'
				| 'preApprovalRules.updatePreApprovalRule'
				| 'tasks.completeTask'
				| 'tasks.createTaskComment'
				| 'tasks.dismissTask'
				| 'tasks.performTaskAction'
				| 'tasks.reassignTask'
				| 'users.addUserRole'
				| 'users.removeUserRole'
				| 'workflows.createWorkflow'
				| 'workflows.deleteWorkflow'
				| 'workflows.updateWorkflow'
				? {
						success: true;
						status?: number;
						responseVerified?: false;
						response?: unknown;
					}
				: never);
};
