import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
// JavaScript rounds whole numbers above 2^53, and a rounded ID is the ID of something else. Those have to come as text.
const identifier = z.union([z.string().min(1), z.number().int()]);
// An ID is one part of the address. It is checked here and encoded once, so nothing in it can lead to another address.
const safePart = (value: string | number) =>
	!/^\.{1,2}$|[/\\%?#]|[^\S ]|^ | $|[\x00-\x1f\x7f]/.test(String(value));
const segment = identifier.refine(
	(value) => safePart(value) && !String(value).includes(' '),
);
// A name the customer chose can hold a space.
const ownKey = identifier.refine(safePart);
const recordId = z.union([z.string().min(1), z.number()]);
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
const dateTime = z.iso.datetime({ offset: true });
// A bulk change needs at least one condition that picks something. {}, an empty list, a pattern of wildcards,
// an exclusion or a date everything passes would match nearly every record.
// With or_, every condition has to be real: one empty branch matches everything. Prefect ignores concurrency_limit.
type Condition = object | string | number | boolean | null | undefined;
function narrows(filter: object | null | undefined): boolean {
	const real = Object.entries(filter ?? {})
		.filter(
			([name, value]) =>
				!['operator', 'concurrency_limit'].includes(name) && value != null,
		)
		.map(([name, value]) => picks(name, value));
	return filter && 'operator' in filter && filter.operator === 'or_'
		? real.length > 0 && real.every(Boolean)
		: real.some(Boolean);
}
function picks(name: string, value: Condition): boolean {
	// All nine states together are every run.
	if (
		name === 'any_' &&
		Array.isArray(value) &&
		[
			'SCHEDULED',
			'PENDING',
			'RUNNING',
			'COMPLETED',
			'FAILED',
			'CANCELLED',
			'CRASHED',
			'PAUSED',
			'CANCELLING',
		].every((state) => value.includes(state))
	)
		return false;
	if (['any_', 'all_', 'id_', 'type_'].includes(name))
		return Array.isArray(value)
			? value.length > 0 && !value.includes('')
			: Boolean(value);
	if (name === 'like_') return /[^%_\s]/.test(String(value));
	if (name === 'eq_') return value === true;
	if (name === 'before_') return Date.parse(String(value)) <= Date.now();
	// Prefect is younger than this.
	if (name === 'after_') return Date.parse(String(value)) >= Date.UTC(2018, 0);
	return typeof value === 'object' && !Array.isArray(value) && narrows(value);
}
// Prefect shows a secret as asterisks. In a new block they would be stored as the secret.
// A block's data is the customer's own, so its values can be anything.
function masked(value: unknown): boolean {
	return typeof value === 'string'
		? /^\*{3,}$/.test(value)
		: Boolean(value) &&
				typeof value === 'object' &&
				Object.values(value as object).some(masked);
}
const accountDefaultResultStorageBlockTypeRecord = z.looseObject({
	name: z.string().nullish(),
	slug: z.string().nullish(),
	logo_url: z.string().nullable().nullish(),
	documentation_url: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	code_example: z.string().nullable().nullish(),
});
// Open JSON in fields: the API leaves the shape to the customer or does not document it.
const accountDefaultResultStorageBlockSchemaRecord = z.looseObject({
	checksum: z.string().nullish(),
	fields: z.record(z.string(), z.json()).nullish(),
	capabilities: z.array(z.string().nullable()).nullish(),
	version: z.string().nullish(),
});
// Open JSON in data, block_document_references: the API leaves the shape to the customer or does not document it.
const accountDefaultResultStorageRecord = z.looseObject({
	block_type: accountDefaultResultStorageBlockTypeRecord.nullish(),
	block_schema: accountDefaultResultStorageBlockSchemaRecord.nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	block_document_references: z.record(z.string(), z.json()).nullish(),
});
const accountSettingsRecord = z.looseObject({
	allow_public_workspaces: z.boolean().nullish(),
	ai_log_summaries: z.boolean().nullish(),
	managed_execution: z.boolean().nullish(),
	enforce_ip_allowlist: z.boolean().nullish(),
	enforce_webhook_authentication: z.boolean().nullish(),
	enforce_vpce_binding: z.boolean().nullish(),
	trusted_vpce_ids: z.array(z.string().nullable()).nullish(),
	self_healing_enabled: z.boolean().nullish(),
	scim_role_sync_enabled: z.boolean().nullish(),
	allow_chat_app_actions: z.boolean().nullable().nullish(),
	enabled_feature_flags: z.array(z.string().nullable()).nullish(),
	default_result_storage: accountDefaultResultStorageRecord
		.nullable()
		.nullish(),
});
const accountDefaultResultStorageBlockTypeInput = z.strictObject({
	name: z.string().describe('The block type name.'),
	slug: z.string().describe('The block type slug.'),
	logo_url: z
		.string()
		.nullable()
		.optional()
		.describe("Web URL for the block type's logo."),
	documentation_url: z
		.string()
		.nullable()
		.optional()
		.describe("Web URL for the block type's documentation."),
	description: z
		.string()
		.nullable()
		.optional()
		.describe('A short description of the block type.'),
	code_example: z
		.string()
		.nullable()
		.optional()
		.describe('A code example for the block type.'),
});
// Open JSON in fields: the API leaves the shape to the customer or does not document it.
const accountDefaultResultStorageBlockSchemaInput = z.strictObject({
	checksum: z.string().describe('The block schema checksum.'),
	fields: z
		.record(z.string(), z.json())
		.optional()
		.describe('The block schema fields.'),
	capabilities: z
		.array(z.string())
		.optional()
		.describe('The block schema capabilities.'),
	version: z.string().optional().describe('The block schema version.'),
});
// Open JSON in data, block_document_references: the API leaves the shape to the customer or does not document it.
const accountDefaultResultStorageInput = z.strictObject({
	block_type: accountDefaultResultStorageBlockTypeInput.describe(
		'The block type to materialize into inheriting workspaces.',
	),
	block_schema: accountDefaultResultStorageBlockSchemaInput.describe(
		'The block schema to materialize into inheriting workspaces.',
	),
	data: z
		.record(z.string(), z.json())
		.optional()
		.describe('The block data to materialize into inheriting workspaces.'),
	block_document_references: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Nested account-owned block templates keyed by the field they are referenced under.',
		),
});
const workspaceUsageResponseRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
	automations: z.union([z.number(), z.string()]).nullish(),
	deployments: z.union([z.number(), z.string()]).nullish(),
	mex_compute: z.union([z.number(), z.string()]).nullish(),
	work_pools: z.union([z.number(), z.string()]).nullish(),
	non_managed_work_pools: z.union([z.number(), z.string()]).nullish(),
	managed_work_pools: z.union([z.number(), z.string()]).nullish(),
});
const rateLimitUsageByKeyRecord = z.looseObject({
	limit: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	usage: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	requested: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	granted: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
});
const rateLimitGroupedUsageByGroupRecord = z.looseObject({
	requested: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	granted: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
});
const workspaceRateLimitAllocationRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account_id: anyId.nullish(),
	workspace_id: anyId.nullish(),
	rate_limit_percentage: z.union([z.number(), z.string()]).nullish(),
});
const workspaceRateLimitAllocationEntryInput = z.strictObject({
	workspace_id: identifier.describe(
		'The workspace ID to allocate rate limits for.',
	),
	rate_limit_percentage: z
		.number()
		.min(0.1)
		.max(100.0)
		.describe(
			"Percentage of account's rate limits allocated to this workspace (0.1-100).",
		),
});
const billingObjectDetailsResponseRecord = z.looseObject({
	free_slots: z.union([z.number(), z.string()]).nullish(),
	minimum_slots: z.union([z.number(), z.string()]).nullish(),
	used_slots: z.union([z.number(), z.string()]).nullish(),
	slots: z.union([z.number(), z.string()]).nullable().nullish(),
	price: z.union([z.number(), z.string()]).nullable().nullish(),
});
const teamFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include teams with one of these ids'),
});
const teamNameFilterInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include teams matching these names'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin-ops', 'ceo-marvin', and 'marvin-engineering'.",
		),
});
const teamFilterDirectoryIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include teams with one of these directory group ids'),
});
const teamFilterWorkspaceIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include teams with access to one of these workspace ids'),
});
const teamFilterWorkspaceRoleIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include teams with one of these workspace role ids'),
});
const teamFilterMemberIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include teams with a member matching one of these actor ids',
		),
});
const teamFilterInput = z.strictObject({
	id: teamFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for Team.id'),
	name: teamNameFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for Team.name'),
	directory_id: teamFilterDirectoryIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for Team.workos_directory_group_id'),
	workspace_id: teamFilterWorkspaceIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for WorkspaceTeamAccess.workspace_id'),
	workspace_role_id: teamFilterWorkspaceRoleIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for WorkspaceTeamAccess.workspace_role_id'),
	member_id: teamFilterMemberIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for TeamMembership.actor_id'),
});
const userFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user ids to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user ids to exclude'),
});
const userFilterEmailInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user emails to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin@prefect.example', 'sad-Marvin@prefect.example', and 'marvin-robot@prefect.example'.",
		),
});
const userFilterHandleInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user handles to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin-ops', 'ceo-marvin', and 'marvin-engineering'.",
		),
});
const userFilterNameInput = z.strictObject({
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match on first_name or last_name. For example, passing 'marvin' will match users with 'marvin' in their first or last name.",
		),
});
const userFilterInput = z.strictObject({
	id: userFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for User.id'),
	email: userFilterEmailInput
		.nullable()
		.optional()
		.describe('Filter criteria for UserEmail.email'),
	handle: userFilterHandleInput
		.nullable()
		.optional()
		.describe('Filter criteria for User.handle'),
	name: userFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for User.first_name or User.last_name'),
});
const botFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of bot ids to include'),
});
const botFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of bot names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin-ops', 'ceo-marvin', and 'marvin-engineering'.",
		),
});
const botFilterInput = z.strictObject({
	id: botFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for Bot.id'),
	name: botFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for Bot.name'),
});
const teamMemberResponseRecord = z.looseObject({
	id: anyId.nullish(),
	handle: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullable().nullish(),
	type: z.string().nullish(),
});
const teamWorkspaceAccessRecord = z.looseObject({
	workspace_id: anyId.nullish(),
	workspace_handle: z.string().nullish(),
	workspace_role_id: anyId.nullish(),
	workspace_role_name: z.string().nullish(),
});
const teamResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account_id: anyId.nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	workos_directory_group_id: anyId.nullable().nullish(),
	memberships: z.array(teamMemberResponseRecord).nullish(),
	workspaces: z.array(teamWorkspaceAccessRecord).nullish(),
});
const teamMembershipCreateInput = z.strictObject({
	member_id: identifier.describe(
		'The id of the user or service account to add to the team.',
	),
	member_type: z
		.enum(['user', 'service_account'])
		.describe('The type of member to add to the team.'),
});
const accountMembershipFilterAccountRoleIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include account memberships matching one of these account role id',
		),
});
const accountMembershipFilterUserIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user ids to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user ids to exclude'),
});
const accountMembershipFilterEmailInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of membership emails to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin-ops', 'ceo-marvin', and 'marvin-engineering'.",
		),
});
const accountMembershipFilterHandleInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of user handles to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin-ops', 'ceo-marvin', and 'marvin-engineering'.",
		),
});
const accountMembershipFilterNameInput = z.strictObject({
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match on first_name or last_name. For example, passing 'marvin' will match users with 'marvin' in their first or last name.",
		),
});
const accountMembershipFilterActorIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of actor ids to include'),
});
const accountMembershipFilterLastLoginInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include members whose last login is at or before this time. Members who never logged in are included unless `is_null_` is False.',
		),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include members whose last login is at or after this time'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'If True, only include members who never logged in. If False, only include members who logged in at least once.',
		),
});
const accountMembershipFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	account_role_id: accountMembershipFilterAccountRoleIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for AccountMembership.account_role_id'),
	user_id: accountMembershipFilterUserIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for AccountMembership.actor.user_id'),
	email: accountMembershipFilterEmailInput
		.nullable()
		.optional()
		.describe('Filter criteria for UserEmail.email'),
	handle: accountMembershipFilterHandleInput
		.nullable()
		.optional()
		.describe('Filter criteria for User.handle'),
	name: accountMembershipFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for User.first_name or User.last_name'),
	actor_id: accountMembershipFilterActorIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for AccountMembership.actor_id'),
	last_login: accountMembershipFilterLastLoginInput
		.nullable()
		.optional()
		.describe(
			"Filter criteria for User.last_login. Always narrows the result, regardless of `operator`, so it composes with an OR'd search.",
		),
});
const accountMembershipsResponseRecord = z.looseObject({
	id: anyId.nullish(),
	actor_id: anyId.nullish(),
	user_id: anyId.nullable().nullish(),
	first_name: z.string().nullable().nullish(),
	last_name: z.string().nullable().nullish(),
	handle: z.string().nullable().nullish(),
	email: z.string().nullable().nullish(),
	account_role_name: z.string().nullish(),
	account_role_id: anyId.nullish(),
	last_login: z.string().nullable().nullish(),
	active: z.boolean().nullish(),
});
const teamSummaryRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
});
const accountRoleFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include account roles matching these names'),
});
const accountRoleFilterInput = z.strictObject({
	name: accountRoleFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for AccountRole.name'),
});
const accountRoleRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account_id: anyId.nullable().nullish(),
	name: z.string().nullish(),
	permissions: z.array(z.string().nullable()).nullish(),
	is_system_role: z.boolean().nullish(),
});
const invitationFilterStatusInput = z.strictObject({
	any_: z
		.array(z.enum(['ACCEPTED', 'PENDING', 'REJECTED', 'REVOKED']))
		.nullable()
		.optional()
		.describe('A list of invitation statuses to include'),
});
const invitationFilterExpirationInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include invitations expiring at or before this time'),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include invitations expiring at or after this time'),
});
const invitationFilterEmailInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of invitation emails to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin-ops', 'ceo-marvin', and 'marvin-engineering'.",
		),
});
const invitationFilterInput = z.strictObject({
	status: invitationFilterStatusInput
		.nullable()
		.optional()
		.describe('Filter criteria for Invitation.status'),
	expiration: invitationFilterExpirationInput
		.nullable()
		.optional()
		.describe('Filter criteria for Invitation.expiration'),
	email: invitationFilterEmailInput
		.nullable()
		.optional()
		.describe('Filter criteria for Invitation.email'),
});
const invitationReadResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	email: z.string().nullish(),
	account_id: anyId.nullish(),
	account_role_id: anyId.nullish(),
	status: z.string().nullish(),
	expiration: z.string().nullish(),
});
const invitationCreateInput = z.strictObject({
	email: z.string().describe('The email of the user to invite'),
	account_role_id: identifier.describe('The role id to assign the user'),
});
const aPIKeyReadResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	name: z.string().nullish(),
	expiration: z.string().nullable().nullish(),
	masked_key: z.string().nullable().nullish(),
});
const botReadResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	actor_id: anyId.nullish(),
	account_id: anyId.nullish(),
	name: z.string().nullish(),
	account_role_name: z.string().nullish(),
	api_key: aPIKeyReadResponseRecord.nullish(),
});
const aPIKeyCreateResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	name: z.string().nullish(),
	expiration: z.string().nullable().nullish(),
	key: z.string().nullish(),
});
const botRotateAPIKeyInput = z.strictObject({
	api_key_expiration: dateTime
		.nullable()
		.optional()
		.describe(
			"The time at which the bot's new api key (the one created by calling this endpoint) will expire. If `None`, the api key will not expire.",
		),
	old_key_expires_in_seconds: z
		.number()
		.int()
		.min(0.0)
		.max(172800.0)
		.nullable()
		.optional()
		.describe(
			'Provide this field to set an expiration for the currently active api key. If not provided or provided Null, the current key will be deleted. If provided, it cannot be more than 48 hours (172800 seconds) in the future.',
		),
});
const workspaceFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include workspaces matching these ids'),
});
const workspaceFilterHandleInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include workspaces matching these handles'),
});
const workspaceFilterInput = z.strictObject({
	id: workspaceFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for Workspace.id'),
	handle: workspaceFilterHandleInput
		.nullable()
		.optional()
		.describe('Filter criteria for Workspace.handle'),
});
const workspaceRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account_id: anyId.nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	handle: z.string().nullish(),
	default_workspace_role_id: anyId.nullable().nullish(),
	is_public: z.boolean().nullish(),
});
const workspaceRoleFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include workspace roles matching these names'),
});
const workspaceRoleFilterInput = z.strictObject({
	name: workspaceRoleFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for WorkspaceRole.name'),
	is_global: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'If True, only return global built-in roles. If False, only return workspace roles from this account. Defaults to `None`, which includes both.',
		),
});
const workspaceRoleRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account_id: anyId.nullable().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	permissions: z.array(z.string().nullable()).nullish(),
	scopes: z.array(z.string().nullable()).nullish(),
	inherited_role_id: anyId.nullable().nullish(),
});
const workspaceScopeRecord = z.looseObject({
	name: z.string().nullish(),
	title: z.string().nullish(),
	feature_group: z.string().nullish(),
	includes_scopes: z.array(z.string().nullable()).nullish(),
	see_scope: z.string().nullable().nullish(),
});
const workspaceActorAccessFilterWorkspaceRoleIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include workspace accesses with one of these workspace role ids',
		),
});
const workspaceActorAccessFilterActorIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include workspace accesses with one of these actor ids'),
});
const workspaceActorAccessFilterInput = z.strictObject({
	workspace_role_id: workspaceActorAccessFilterWorkspaceRoleIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for WorkspaceActorAccess.workspace_role_id'),
	actor_id: workspaceActorAccessFilterActorIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for WorkspaceActorAccess.actor_id'),
});
const workspaceUserAccessResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	workspace_id: anyId.nullish(),
	workspace_role_id: anyId.nullish(),
	actor_id: anyId.nullish(),
	user_id: anyId.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	handle: z.string().nullish(),
});
const workspaceUserAccessCreateInput = z.strictObject({
	user_id: identifier.describe('id of user to create a workspace access for'),
	workspace_role_id: identifier.describe('The workspace role id'),
});
const workspaceBotAccessResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	workspace_id: anyId.nullish(),
	workspace_role_id: anyId.nullish(),
	actor_id: anyId.nullish(),
	bot_id: anyId.nullish(),
	bot_name: z.string().nullish(),
});
const workspaceBotAccessCreateInput = z.strictObject({
	bot_id: identifier.describe('id of bot to create a workspace access for'),
	workspace_role_id: identifier.describe('The workspace role id'),
});
const workspaceTeamAccessResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	workspace_id: anyId.nullish(),
	workspace_role_id: anyId.nullish(),
	team_id: anyId.nullish(),
	team_name: z.string().nullish(),
});
const workspaceTeamAccessCreateInput = z.strictObject({
	team_id: identifier.describe('The team id'),
	workspace_role_id: identifier.describe('The workspace role id'),
});
const workspaceTeamAccessRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	team_id: anyId.nullish(),
	workspace_id: anyId.nullish(),
	workspace_role_id: anyId.nullish(),
});
const userSettingsRecord = z.looseObject({
	default_timezone: z.string().nullable().nullish(),
	default_color_palette: z.string().nullable().nullish(),
	tutorial_completed: z.boolean().nullish(),
	feature_previews: z.array(z.string().nullable()).nullish(),
});
const userAccountResponseRecord = z.looseObject({
	account_membership_id: anyId.nullish(),
	account_id: anyId.nullish(),
	account_name: z.string().nullish(),
	account_role_name: z.string().nullish(),
	account_handle: z.string().nullish(),
	account_plan_type: z.string().nullish(),
	account_plan_tier: z.string().nullable().nullish(),
	account_plan_features: z.array(z.string().nullable()).nullish(),
	self_serve: z.boolean().nullish(),
	annual_billing: z.boolean().nullish(),
	annual_self_serve_enabled: z.boolean().nullish(),
	serverless_usage_from_ledger_enabled: z.boolean().nullish(),
	salesforce_account_id: anyId.nullable().nullish(),
});
const userWorkspaceResponseRecord = z.looseObject({
	account_id: anyId.nullish(),
	account_name: z.string().nullish(),
	account_handle: z.string().nullish(),
	workspace_id: anyId.nullish(),
	workspace_name: z.string().nullish(),
	workspace_description: z.string().nullish(),
	workspace_handle: z.string().nullish(),
});
const flowFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow ids to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow ids to exclude'),
	lt_: z
		.string()
		.nullable()
		.optional()
		.describe('Only include flow ids less than this id'),
});
const flowFilterDeploymentInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flows without deployments'),
});
const flowFilterExecutionPlanInput = z.strictObject({
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'If true, only include flows without an execution plan version. If false, only include flows with at least one.',
		),
});
const flowFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin', 'sad-Marvin', and 'marvin-robot'.",
		),
});
const flowFilterTagsInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Flows will be returned only if their tags are a superset of the list',
		),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Flows will be returned if their tags contain any of the tags in the list',
		),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Flows will be excluded if their tags contain any of the tags in the list',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flows without tags'),
});
const flowFilterCreatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flows without a creator'),
});
const flowFilterUpdatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flows without an updater'),
});
const flowFilterArchivedInput = z.strictObject({
	eq_: z
		.boolean()
		.nullable()
		.optional()
		.describe('Only returns flows that are/are not archived'),
});
const flowFilterFlowGroupIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow group ids to include'),
});
const flowFilterFlowGroupInput = z.strictObject({
	id: flowFilterFlowGroupIdInput
		.nullable()
		.optional()
		.describe("Filter criteria for the group's id"),
});
const flowFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: flowFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Flow.id`'),
	deployment: flowFilterDeploymentInput
		.nullable()
		.optional()
		.describe('Filter criteria for Flow deployments'),
	execution_plan: flowFilterExecutionPlanInput
		.nullable()
		.optional()
		.describe('Filter criteria for whether a flow has an execution plan'),
	name: flowFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Flow.name`'),
	tags: flowFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Flow.tags`'),
	created_by: flowFilterCreatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Flow.created_by`'),
	updated_by: flowFilterUpdatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Flow.updated_by`'),
	archived: flowFilterArchivedInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Flow.archived`'),
	flow_group: flowFilterFlowGroupInput
		.nullable()
		.optional()
		.describe("Filter criteria for the flow's group"),
});
const flowRunFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run ids to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run ids to exclude'),
});
const flowRunFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin', 'sad-Marvin', and 'marvin-robot'.",
		),
});
const flowRunFilterTagsInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Flow runs will be returned only if their tags are a superset of the list',
		),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Flow runs will be returned if their tags contain any of the tags in the list',
		),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Flow runs will be excluded if their tags contain any of the tags in the list',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without tags'),
});
const flowRunFilterFlowIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run flow ids to include'),
});
const flowRunFilterDeploymentIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run deployment ids to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without deployment ids'),
});
const flowRunFilterDeploymentVersionIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	deployment_id: identifier.describe('The deployment id to filter by'),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run deployment version ids to include'),
});
const versionInfoInput = z.looseObject({
	type: z.string().describe('The type of version info.'),
	version: z.string().describe('The version of the deployment.'),
});
const flowRunFilterDeploymentVersionInfoInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	deployment_id: identifier.describe('The deployment id to filter by'),
	any_: z
		.array(versionInfoInput)
		.nullable()
		.optional()
		.describe('A list of flow run deployment version infos to include'),
});
const flowRunFilterWorkQueueIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run work queue ids to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without work queue ids'),
});
const flowRunFilterWorkQueueNameInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work queue names to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without work queue names'),
});
const flowRunFilterWorkPoolIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run work pool ids to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without a work pool'),
});
const flowRunFilterStateTypeInput = z.strictObject({
	any_: z
		.array(
			z.enum([
				'SCHEDULED',
				'PENDING',
				'RUNNING',
				'COMPLETED',
				'FAILED',
				'CANCELLED',
				'CRASHED',
				'PAUSED',
				'CANCELLING',
			]),
		)
		.nullable()
		.optional()
		.describe('A list of flow run state types to include'),
	not_any_: z
		.array(
			z.enum([
				'SCHEDULED',
				'PENDING',
				'RUNNING',
				'COMPLETED',
				'FAILED',
				'CANCELLED',
				'CRASHED',
				'PAUSED',
				'CANCELLING',
			]),
		)
		.nullable()
		.optional()
		.describe('A list of flow run state types to exclude'),
});
const flowRunFilterStateNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run state names to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run state names to exclude'),
});
const flowRunFilterStateInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	type: flowRunFilterStateTypeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.state_type`'),
	name: flowRunFilterStateNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.state_name`'),
});
const flowRunFilterFlowVersionInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run flow_versions to include'),
});
const flowRunFilterStartTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include flow runs starting at or before this time'),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include flow runs starting at or after this time'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only return flow runs without a start time'),
});
const flowRunFilterExpectedStartTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include flow runs scheduled to start at or before this time',
		),
	after_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include flow runs scheduled to start at or after this time',
		),
});
const flowRunFilterNextScheduledStartTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include flow runs with a next_scheduled_start_time or before this time',
		),
	after_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include flow runs with a next_scheduled_start_time at or after this time',
		),
});
const flowRunFilterEndTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include flow runs ending at or before this time'),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include flow runs ending at or after this time'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only return flow runs without an end time'),
});
const flowRunFilterParentFlowRunIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of parent flow run ids to include'),
});
const flowRunFilterParentTaskRunIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run parent_task_run_ids to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without parent_task_run_id'),
});
const flowRunFilterIdempotencyKeyInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run idempotency keys to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run idempotency keys to exclude'),
});
const flowRunFilterCreatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			"A list of creator types to include. For example, 'DEPLOYMENT' for scheduled runs or 'AUTOMATION' for runs triggered by automations.",
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include flow runs without a creator'),
});
const flowRunFilterEstimatedRunTimeInput = z.strictObject({
	ge_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Only include flow runs with an estimated run time of at least this',
		),
	lt_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Only include flow runs with an estimated run time less than this',
		),
});
const flowRunFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: flowRunFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.id`'),
	name: flowRunFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.name`'),
	tags: flowRunFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.tags`'),
	flow_id: flowRunFilterFlowIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.flow_id`'),
	deployment_id: flowRunFilterDeploymentIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.deployment_id`'),
	deployment_version_id: flowRunFilterDeploymentVersionIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for the deployment version of flow runs'),
	deployment_version_info: flowRunFilterDeploymentVersionInfoInput
		.nullable()
		.optional()
		.describe('Filter criteria for the deployment version info of flow runs'),
	work_queue_id: flowRunFilterWorkQueueIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.work_queue_id`'),
	work_queue_name: flowRunFilterWorkQueueNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.work_queue_name'),
	work_pool_id: flowRunFilterWorkPoolIdInput
		.nullable()
		.optional()
		.describe(
			"Filter criteria for the work pool of the flow run's work queue: the pool the run was sent to, not the current pool of its deployment",
		),
	state: flowRunFilterStateInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.state`'),
	flow_version: flowRunFilterFlowVersionInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.flow_version`'),
	start_time: flowRunFilterStartTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.start_time`'),
	expected_start_time: flowRunFilterExpectedStartTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.expected_start_time`'),
	next_scheduled_start_time: flowRunFilterNextScheduledStartTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.next_scheduled_start_time`'),
	end_time: flowRunFilterEndTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.end_time`'),
	parent_flow_run_id: flowRunFilterParentFlowRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for subflows of the given flow runs'),
	parent_task_run_id: flowRunFilterParentTaskRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.parent_task_run_id`'),
	idempotency_key: flowRunFilterIdempotencyKeyInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.idempotency_key`'),
	created_by: flowRunFilterCreatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `FlowRun.created_by`'),
	estimated_run_time: flowRunFilterEstimatedRunTimeInput
		.nullable()
		.optional()
		.describe(
			"Filter criteria for the flow run's estimated run time. Cannot be combined with other criteria under the `or_` operator. Only flow run list reads and counts judge an active run by its live run time; other reads that take a nested flow run filter judge it by its stored columns, where an active run never matches.",
		),
});
const taskRunFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run ids to include'),
});
const taskRunFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin', 'sad-Marvin', and 'marvin-robot'.",
		),
});
const taskRunFilterTagsInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Task runs will be returned only if their tags are a superset of the list',
		),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Task runs will be returned if their tags contain any of the tags in the list',
		),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Task runs will be excluded if their tags contain any of the tags in the list',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include task runs without tags'),
});
const taskRunFilterStateTypeInput = z.strictObject({
	any_: z
		.array(
			z.enum([
				'SCHEDULED',
				'PENDING',
				'RUNNING',
				'COMPLETED',
				'FAILED',
				'CANCELLED',
				'CRASHED',
				'PAUSED',
				'CANCELLING',
			]),
		)
		.nullable()
		.optional()
		.describe('A list of task run state types to include'),
});
const taskRunFilterStateNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run state names to include'),
});
const taskRunFilterStateInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	type: taskRunFilterStateTypeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.state_type`'),
	name: taskRunFilterStateNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.state_name`'),
});
const taskRunFilterStartTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include task runs starting at or before this time'),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include task runs starting at or after this time'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only return task runs without a start time'),
});
const taskRunFilterEndTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include task runs ending at or before this time'),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include task runs ending at or after this time'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only return task runs without an end time'),
});
const taskRunFilterExpectedStartTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include task runs expected to start at or before this time',
		),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include task runs expected to start at or after this time'),
});
const taskRunFilterSubFlowRunsInput = z.strictObject({
	exists_: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'If true, only include task runs that are subflow run parents; if false, exclude parent task runs',
		),
});
const taskRunFilterFlowRunIdInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run flow run ids to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('Filter for task runs with None as their flow run id'),
});
const taskRunFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: taskRunFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.id`'),
	name: taskRunFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.name`'),
	tags: taskRunFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.tags`'),
	state: taskRunFilterStateInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.state`'),
	start_time: taskRunFilterStartTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.start_time`'),
	end_time: taskRunFilterEndTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.end_time`'),
	expected_start_time: taskRunFilterExpectedStartTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for TaskRun.expected_start_time'),
	subflow_runs: taskRunFilterSubFlowRunsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.subflow_run`'),
	flow_run_id: taskRunFilterFlowRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `TaskRun.flow_run_id`'),
});
const deploymentFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of deployment ids to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of deployment ids to exclude'),
	lt_: z
		.string()
		.nullable()
		.optional()
		.describe('Only include deployment ids less than this id'),
});
const deploymentFilterBranchInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of branches to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include root deployments, those without branches'),
});
const deploymentFilterBaseInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of deployments that have a base to include'),
});
const deploymentFilterRootInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of deployments that have a root to include'),
});
const deploymentFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of deployment names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin', 'sad-Marvin', and 'marvin-robot'.",
		),
});
const deploymentFilterIsScheduleActiveInput = z.strictObject({
	eq_: z
		.boolean()
		.nullable()
		.optional()
		.describe('Only returns where deployment schedule is/is not active'),
});
const deploymentFilterPausedInput = z.strictObject({
	eq_: z
		.boolean()
		.nullable()
		.optional()
		.describe('Only returns where deployment is/is not paused'),
});
const deploymentFilterTagsInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Deployments will be returned only if their tags are a superset of the list',
		),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of tags to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Deployments will be excluded if their tags contain any of the tags in the list',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include deployments without tags'),
});
const deploymentFilterWorkQueueNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work queue names to include'),
});
const deploymentFilterConcurrencyLimitInput = z.strictObject({
	ge_: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Only include deployments with a concurrency limit greater than or equal to this value',
		),
	le_: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Only include deployments with a concurrency limit less than or equal to this value',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include deployments without a concurrency limit'),
});
const deploymentFilterWorkQueueIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work queue ids to include'),
});
const deploymentFilterStatusInput = z.strictObject({
	any_: z
		.array(z.enum(['READY', 'NOT_READY', 'DISABLED']))
		.nullable()
		.optional()
		.describe('A list of deployment statuses to include'),
});
const deploymentOrFlowNameFilterInput = z.strictObject({
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match on deployment or flow names. For example, passing 'example' might match deployments or flows with 'example' in their names.",
		),
});
const deploymentFilterFlowIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow ids to include'),
});
const deploymentFilterCreatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include deployments without a creator'),
});
const deploymentFilterUpdatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include deployments without an updater'),
});
const deploymentFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: deploymentFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.id`'),
	branch: deploymentFilterBranchInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.branch`'),
	base: deploymentFilterBaseInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.base`'),
	root: deploymentFilterRootInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.root`'),
	name: deploymentFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.name`'),
	is_schedule_active: deploymentFilterIsScheduleActiveInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.is_schedule_active`'),
	paused: deploymentFilterPausedInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.paused`'),
	tags: deploymentFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.tags`'),
	work_queue_name: deploymentFilterWorkQueueNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.work_queue_name`'),
	concurrency_limit: deploymentFilterConcurrencyLimitInput
		.nullable()
		.optional()
		.describe(
			'DEPRECATED: Prefer `Deployment.concurrency_limit_id` over `Deployment.concurrency_limit`. If provided, will be ignored for backwards-compatibility. Will be removed after December 2024.',
		),
	work_queue_id: deploymentFilterWorkQueueIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.work_queue_id`'),
	status: deploymentFilterStatusInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.status`'),
	flow_or_deployment_name: deploymentOrFlowNameFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.name` or `Flow.name`'),
	flow_id: deploymentFilterFlowIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.flow_id`'),
	created_by: deploymentFilterCreatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.created_by`'),
	updated_by: deploymentFilterUpdatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Deployment.updated_by`'),
});
const workPoolFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work pool ids to include'),
});
const workPoolFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work pool names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'my-pool' will match 'my-pool', 'my-pool-1', and 'MY-POOL'.",
		),
});
const workPoolFilterTypeInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work pool types to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work pool types to exclude'),
});
const workPoolFilterPausedInput = z.strictObject({
	eq_: z
		.boolean()
		.nullable()
		.optional()
		.describe('Only returns where work pool is/is not paused'),
});
const workPoolFilterStatusInput = z.strictObject({
	any_: z
		.array(z.enum(['READY', 'NOT_READY', 'PAUSED']))
		.nullable()
		.optional()
		.describe('A list of work pool statuses to include'),
});
const workPoolFilterCreatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include work pools without a creator'),
});
const workPoolFilterUpdatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include work pools without an updater'),
});
const workPoolFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: workPoolFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.id`'),
	name: workPoolFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.name`'),
	type: workPoolFilterTypeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.type`'),
	paused: workPoolFilterPausedInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.is_paused`'),
	status: workPoolFilterStatusInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.status`'),
	created_by: workPoolFilterCreatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.created_by`'),
	updated_by: workPoolFilterUpdatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkPool.updated_by`'),
});
const createdByRecord = z.looseObject({
	id: anyId.nullable().nullish(),
	type: z.string().nullable().nullish(),
	display_value: z.string().nullable().nullish(),
});
const updatedByRecord = z.looseObject({
	id: anyId.nullable().nullish(),
	type: z.string().nullable().nullish(),
	display_value: z.string().nullable().nullish(),
});
const flowRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	created_by: createdByRecord.nullable().nullish(),
	updated_by: updatedByRecord.nullable().nullish(),
	archived: z.boolean().nullish(),
	archived_at: z.string().nullable().nullish(),
});
const flowBulkArchiveResultRecord = z.looseObject({
	flow_id: anyId.nullish(),
	status: z.string().nullish(),
	scheduled_deployments: z.array(z.string().nullable()).nullish(),
	scheduled_execution_plans: z.array(z.string().nullable()).nullish(),
});
const workQueueFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work queue ids to include'),
});
const workQueueFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of work queue names to include'),
	startswith_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			"A list of case-insensitive starts-with matches. For example, passing 'marvin' will match 'marvin', and 'Marvin-robot', but not 'sad-marvin'.",
		),
});
const workQueueFilterCreatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of creator types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include work queues without a creator'),
});
const workQueueFilterUpdatedByInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater IDs to include'),
	type_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of updater types to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include work queues without an updater'),
});
const workQueueFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: workQueueFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkQueue.id`'),
	name: workQueueFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkQueue.name`'),
	created_by: workQueueFilterCreatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkQueue.created_by`'),
	updated_by: workQueueFilterUpdatedByInput
		.nullable()
		.optional()
		.describe('Filter criteria for `WorkQueue.updated_by`'),
});
const versionInfoRecord = z.looseObject({
	type: z.string().nullish(),
	version: z.string().nullish(),
});
const intervalScheduleRecord = z.looseObject({
	interval: z.union([z.union([z.number(), z.string()]), z.string()]).nullish(),
	anchor_date: z.string().nullish(),
	timezone: z.string().nullable().nullish(),
});
const cronScheduleRecord = z.looseObject({
	cron: z.string().nullish(),
	timezone: z.string().nullable().nullish(),
	day_or: z.boolean().nullish(),
});
const rRuleScheduleRecord = z.looseObject({
	rrule: z.string().nullish(),
	timezone: z.string().nullish(),
});
const pendingClaimPolicyRecord = z.looseObject({
	mode: z.string().nullable().nullish(),
	timeout: z.union([z.number(), z.string()]).nullable().nullish(),
	max_timeouts: z.union([z.number(), z.string()]).nullable().nullish(),
});
// Open JSON in parameters: the API leaves the shape to the customer or does not document it.
const deploymentScheduleRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	deployment_id: anyId.nullable().nullish(),
	schedule: z
		.union([intervalScheduleRecord, cronScheduleRecord, rRuleScheduleRecord])
		.nullish(),
	active: z.boolean().nullish(),
	last_scheduled_at: z.string().nullable().nullish(),
	soonest_scheduled_run: z.string().nullable().nullish(),
	latest_scheduled_run: z.string().nullable().nullish(),
	max_active_runs: z.union([z.number(), z.string()]).nullable().nullish(),
	max_scheduled_runs: z.union([z.number(), z.string()]).nullable().nullish(),
	catchup: z.boolean().nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
	slug: z.string().nullable().nullish(),
});
const globalConcurrencyLimitResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	active: z.boolean().nullish(),
	name: z.string().nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
	active_slots: z.union([z.number(), z.string()]).nullish(),
	slot_decay_per_second: z.union([z.number(), z.string()]).nullish(),
});
const concurrencyOptionsRecord = z.looseObject({
	collision_strategy: z.string().nullish(),
	grace_period_seconds: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in infra_overrides, job_variables, parameters, parameter_openapi_schema, pull_steps: the API leaves the shape to the customer or does not document it.
const deploymentResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	infra_overrides: z.record(z.string(), z.json()).nullable().nullish(),
	name: z.string().nullish(),
	version_id: anyId.nullable().nullish(),
	version: z.string().nullable().nullish(),
	version_info: versionInfoRecord.nullable().nullish(),
	branch: z.string().nullable().nullish(),
	root: z.string().nullable().nullish(),
	base: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	flow_id: anyId.nullish(),
	schedule: z
		.union([intervalScheduleRecord, cronScheduleRecord, rRuleScheduleRecord])
		.nullable()
		.nullish(),
	is_schedule_active: z.boolean().nullish(),
	paused: z.boolean().nullish(),
	disabled: z.boolean().nullish(),
	pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
	schedules: z.array(deploymentScheduleRecord).nullish(),
	concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
	global_concurrency_limit: globalConcurrencyLimitResponseRecord
		.nullable()
		.nullish(),
	concurrency_options: concurrencyOptionsRecord.nullable().nullish(),
	job_variables: z.record(z.string(), z.json()).nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	work_queue_name: z.string().nullable().nullish(),
	work_queue_id: anyId.nullable().nullish(),
	last_polled: z.string().nullable().nullish(),
	parameter_openapi_schema: z.record(z.string(), z.json()).nullable().nullish(),
	path: z.string().nullable().nullish(),
	pull_steps: z.array(z.record(z.string(), z.json())).nullable().nullish(),
	entrypoint: z.string().nullable().nullish(),
	manifest_path: z.string().nullable().nullish(),
	storage_document_id: anyId.nullable().nullish(),
	infrastructure_document_id: anyId.nullable().nullish(),
	created_by: createdByRecord.nullable().nullish(),
	updated_by: updatedByRecord.nullable().nullish(),
	work_pool_name: z.string().nullable().nullish(),
	status: z.string().nullable().nullish(),
	enforce_parameter_schema: z.boolean().nullish(),
});
const stateDetailsInput = z.strictObject({
	flow_run_id: identifier.nullable().optional(),
	task_run_id: identifier.nullable().optional(),
	child_flow_run_id: identifier.nullable().optional(),
	scheduled_time: dateTime.nullable().optional(),
	cache_key: z.string().nullable().optional(),
	cache_expiration: dateTime.nullable().optional(),
	deferred: z.boolean().nullable().optional(),
	untrackable_result: z.boolean().optional(),
	pause_timeout: dateTime.nullable().optional(),
	pause_reschedule: z.boolean().optional(),
	pause_key: z.string().nullable().optional(),
	run_input_keyset: z.record(z.string(), z.string()).nullable().optional(),
	refresh_cache: z.boolean().nullable().optional(),
	retriable: z.boolean().nullable().optional(),
	transition_id: identifier.nullable().optional(),
	task_parameters_id: identifier.nullable().optional(),
	traceparent: z.string().nullable().optional(),
	deployment_concurrency_lease_id: identifier.nullable().optional(),
	failure_code: z.string().nullable().optional(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const stateCreateInput = z.strictObject({
	type: z
		.enum([
			'SCHEDULED',
			'PENDING',
			'RUNNING',
			'COMPLETED',
			'FAILED',
			'CANCELLED',
			'CRASHED',
			'PAUSED',
			'CANCELLING',
		])
		.describe('Enumeration of state types.'),
	name: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	data: z
		.json()
		.nullable()
		.optional()
		.describe(
			'Data associated with the state, e.g. a result. Content must be storable as JSON.',
		),
	state_details: stateDetailsInput.optional(),
});
// Open JSON in pause_keys: the API leaves the shape to the customer or does not document it.
const flowRunPolicyInput = z.strictObject({
	max_retries: z
		.number()
		.int()
		.optional()
		.describe(
			'The maximum number of retries. Field is not used. Please use `retries` instead.',
		),
	retry_delay_seconds: z
		.number()
		.optional()
		.describe(
			'The delay between retries. Field is not used. Please use `retry_delay` instead.',
		),
	retries: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The number of retries.'),
	retry_delay: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The delay time between retries, in seconds.'),
	pause_keys: z
		.array(z.json())
		.nullable()
		.optional()
		.describe('Tracks pauses this run has observed.'),
	resuming: z
		.boolean()
		.nullable()
		.optional()
		.describe('Indicates if this run is resuming from a pause.'),
	retry_type: z
		.enum(['in_process', 'reschedule'])
		.nullable()
		.optional()
		.describe('The type of retry this run is undergoing.'),
});
// Open JSON in pause_keys: the API leaves the shape to the customer or does not document it.
const flowRunPolicyRecord = z.looseObject({
	max_retries: z.union([z.number(), z.string()]).nullish(),
	retry_delay_seconds: z.union([z.number(), z.string()]).nullish(),
	retries: z.union([z.number(), z.string()]).nullable().nullish(),
	retry_delay: z.union([z.number(), z.string()]).nullable().nullish(),
	pause_keys: z.array(z.json()).nullable().nullish(),
	resuming: z.boolean().nullable().nullish(),
	retry_type: z.string().nullable().nullish(),
});
const stateDetailsRecord = z.looseObject({
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
	child_flow_run_id: anyId.nullable().nullish(),
	scheduled_time: z.string().nullable().nullish(),
	cache_key: z.string().nullable().nullish(),
	cache_expiration: z.string().nullable().nullish(),
	deferred: z.boolean().nullable().nullish(),
	untrackable_result: z.boolean().nullish(),
	pause_timeout: z.string().nullable().nullish(),
	pause_reschedule: z.boolean().nullish(),
	pause_key: z.string().nullable().nullish(),
	run_input_keyset: z.record(z.string(), z.string()).nullable().nullish(),
	refresh_cache: z.boolean().nullable().nullish(),
	retriable: z.boolean().nullable().nullish(),
	transition_id: anyId.nullable().nullish(),
	task_parameters_id: anyId.nullable().nullish(),
	traceparent: z.string().nullable().nullish(),
	deployment_concurrency_lease_id: anyId.nullable().nullish(),
	failure_code: z.string().nullable().nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const stateRecord = z.looseObject({
	id: anyId.nullish(),
	type: z.string().nullish(),
	name: z.string().nullable().nullish(),
	timestamp: z.string().nullish(),
	message: z.string().nullable().nullish(),
	data: z.json().nullable().nullish(),
	state_details: stateDetailsRecord.nullish(),
});
// Open JSON in parameters, context, job_variables: the API leaves the shape to the customer or does not document it.
const deploymentFlowRunCreateInput = z.strictObject({
	state: stateCreateInput
		.nullable()
		.optional()
		.describe('The state of the flow run to create'),
	name: z
		.string()
		.optional()
		.describe(
			'The name of the flow run. Defaults to a random slug if not specified.',
		),
	parameters: z.record(z.string(), z.json()).optional(),
	enforce_parameter_schema: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether or not to enforce the parameter schema on this run.'),
	context: z.record(z.string(), z.json()).optional(),
	infrastructure_document_id: identifier.nullable().optional(),
	empirical_policy: flowRunPolicyInput
		.optional()
		.describe('The empirical policy for the flow run.'),
	tags: z
		.array(z.string())
		.optional()
		.describe('A list of tags for the flow run.'),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
		)
		.nullable()
		.optional()
		.describe(
			'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
		),
	idempotency_key: z
		.string()
		.nullable()
		.optional()
		.describe(
			'An optional idempotency key. If a flow run with the same idempotency key has already been created, the existing flow run will be returned.',
		),
	parent_task_run_id: identifier.nullable().optional(),
	work_queue_name: z.string().nullable().optional(),
	job_variables: z.record(z.string(), z.json()).nullable().optional(),
});
// Open JSON in parameters, context, job_variables: the API leaves the shape to the customer or does not document it.
const flowRunResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	flow_id: anyId.nullish(),
	flow_name: z.string().nullable().nullish(),
	flow_version: z.string().nullable().nullish(),
	state_id: anyId.nullable().nullish(),
	deployment_id: anyId.nullable().nullish(),
	deployment_version_id: anyId.nullable().nullish(),
	deployment_version_info: versionInfoRecord.nullable().nullish(),
	deployment_version: z.string().nullable().nullish(),
	work_queue_id: anyId.nullable().nullish(),
	work_queue_name: z.string().nullable().nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
	idempotency_key: z.string().nullable().nullish(),
	context: z.record(z.string(), z.json()).nullish(),
	empirical_policy: flowRunPolicyRecord.nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	parent_task_run_id: anyId.nullable().nullish(),
	state_type: z.string().nullable().nullish(),
	state_name: z.string().nullable().nullish(),
	run_count: z.union([z.number(), z.string()]).nullish(),
	expected_start_time: z.string().nullable().nullish(),
	next_scheduled_start_time: z.string().nullable().nullish(),
	start_time: z.string().nullable().nullish(),
	end_time: z.string().nullable().nullish(),
	total_run_time: z.union([z.number(), z.string()]).nullish(),
	estimated_run_time: z.union([z.number(), z.string()]).nullish(),
	estimated_start_time_delta: z.union([z.number(), z.string()]).nullish(),
	auto_scheduled: z.boolean().nullish(),
	infrastructure_document_id: anyId.nullable().nullish(),
	infrastructure_pid: z.string().nullable().nullish(),
	created_by: createdByRecord.nullable().nullish(),
	work_pool_id: anyId.nullable().nullish(),
	work_pool_name: z.string().nullable().nullish(),
	state: stateRecord.nullable().nullish(),
	job_variables: z.record(z.string(), z.json()).nullable().nullish(),
});
const flowRunCreateResultRecord = z.looseObject({
	flow_run_id: anyId.nullable().nullish(),
	status: z.string().nullish(),
	flow_run: flowRunResponseRecord.nullable().nullish(),
	error: z.string().nullable().nullish(),
});
const pendingClaimPolicyInputInput = z.strictObject({
	mode: z.enum(['auto', 'enabled', 'disabled']).nullable().optional(),
	timeout: z.number().int().gt(0.0).nullable().optional(),
	max_timeouts: z.number().int().gt(0.0).nullable().optional(),
});
const intervalScheduleInput = z.strictObject({
	interval: z.union([z.number(), z.string()]),
	anchor_date: dateTime.optional(),
	timezone: z.string().nullable().optional(),
});
const cronScheduleInput = z.strictObject({
	cron: z.string(),
	timezone: z.string().nullable().optional(),
	day_or: z
		.boolean()
		.optional()
		.describe(
			'Control croniter behavior for handling day and day_of_week entries.',
		),
});
const rRuleScheduleInput = z.strictObject({
	rrule: z.string(),
	timezone: z.string().optional(),
});
// Open JSON in parameters: the API leaves the shape to the customer or does not document it.
const deploymentScheduleCreateInput = z.strictObject({
	active: z
		.boolean()
		.optional()
		.describe('Whether or not the schedule is active.'),
	max_active_runs: z
		.number()
		.int()
		.gt(0.0)
		.nullable()
		.optional()
		.describe('The maximum number of active runs for the schedule.'),
	max_scheduled_runs: z
		.number()
		.int()
		.gt(0.0)
		.nullable()
		.optional()
		.describe('The maximum number of scheduled runs for the schedule.'),
	catchup: z
		.boolean()
		.optional()
		.describe(
			'Whether or not a worker should catch up on Late runs for the schedule.',
		),
	schedule: z
		.union([intervalScheduleInput, cronScheduleInput, rRuleScheduleInput])
		.describe('The schedule for the deployment.'),
	parameters: z
		.record(z.string(), z.json())
		.optional()
		.describe('Parameters for the schedule.'),
	slug: z
		.string()
		.nullable()
		.optional()
		.describe('A unique slug for the schedule.'),
	replaces: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The slug of an existing schedule that this schedule replaces. Used for renaming slugs.',
		),
});
const concurrencyOptionsInput = z.strictObject({
	collision_strategy: z
		.enum(['ENQUEUE', 'CANCEL_NEW'])
		.describe('Enumeration of concurrency collision strategies.'),
	grace_period_seconds: z
		.number()
		.int()
		.min(60.0)
		.max(86400.0)
		.optional()
		.describe(
			'Grace period in seconds for infrastructure to start before concurrency slots are revoked',
		),
});
// Open JSON in parameters: the API leaves the shape to the customer or does not document it.
const deploymentScheduleUpdateInput = z.strictObject({
	active: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether or not the schedule is active.'),
	schedule: z
		.union([intervalScheduleInput, cronScheduleInput, rRuleScheduleInput])
		.nullable()
		.optional()
		.describe('The schedule for the deployment.'),
	max_active_runs: z
		.number()
		.int()
		.gt(0.0)
		.nullable()
		.optional()
		.describe('The maximum number of active runs for the schedule.'),
	max_scheduled_runs: z
		.number()
		.int()
		.gt(0.0)
		.nullable()
		.optional()
		.describe('The maximum number of scheduled runs for the schedule.'),
	catchup: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether or not a worker should catch up on Late runs for the schedule.',
		),
	parameters: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('Parameters for the schedule.'),
	slug: z
		.string()
		.nullable()
		.optional()
		.describe('A unique slug for the schedule.'),
	replaces: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The slug of an existing schedule that this schedule replaces. Used for renaming slugs.',
		),
});
const deploymentBranchingOptionsInput = z.strictObject({
	schedule_handling: z
		.enum(['keep', 'remove', 'inactive'])
		.optional()
		.describe(
			'Whether to keep, remove, or set inactive the existing schedules when branching',
		),
});
// Open JSON in infra_overrides, parameters, parameter_openapi_schema, pull_steps, job_variables: the API leaves the shape to the customer or does not document it.
const deploymentUpdateInput = z.strictObject({
	infra_overrides: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('Deprecated field. Use `job_variables` instead.'),
	version: z.string().nullable().optional(),
	version_info: versionInfoInput.nullable().optional(),
	schedule: z
		.union([intervalScheduleInput, cronScheduleInput, rRuleScheduleInput])
		.nullable()
		.optional()
		.describe('The schedule for the deployment.'),
	description: z.string().nullable().optional(),
	is_schedule_active: z
		.boolean()
		.optional()
		.describe('Whether the schedule is active.'),
	paused: z
		.boolean()
		.optional()
		.describe('Whether or not the deployment is paused.'),
	pending_claim: pendingClaimPolicyInputInput
		.nullable()
		.optional()
		.describe('Pending-claim policy overrides for this deployment.'),
	schedules: z
		.array(deploymentScheduleUpdateInput)
		.optional()
		.describe('A list of schedule updates for the deployment.'),
	concurrency_limit: z
		.number()
		.int()
		.gt(0.0)
		.nullable()
		.optional()
		.describe("The deployment's concurrency limit."),
	concurrency_options: concurrencyOptionsInput
		.nullable()
		.optional()
		.describe('Options for configuring deployment concurrency.'),
	global_concurrency_limit_id: identifier
		.nullable()
		.optional()
		.describe(
			'The ID of the global concurrency limit to apply to the deployment.',
		),
	parameters: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('Parameters for flow runs scheduled by the deployment.'),
	parameter_openapi_schema: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('The parameter schema of the flow, including defaults.'),
	tags: z.array(z.string()).optional().describe('A list of deployment tags.'),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
		)
		.nullable()
		.optional()
		.describe(
			'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
		),
	pull_steps: z.array(z.record(z.string(), z.json())).nullable().optional(),
	work_queue_name: z.string().nullable().optional(),
	work_pool_name: z
		.string()
		.nullable()
		.optional()
		.describe("The name of the deployment's work pool."),
	path: z.string().nullable().optional(),
	job_variables: z.record(z.string(), z.json()).nullable().optional(),
	entrypoint: z.string().nullable().optional(),
	manifest_path: z.string().nullable().optional(),
	storage_document_id: identifier.nullable().optional(),
	infrastructure_document_id: identifier.nullable().optional(),
	enforce_parameter_schema: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether or not the deployment should enforce the parameter schema.',
		),
});
const deploymentScheduleResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	deployment_id: anyId.nullable().nullish(),
	schedule: z
		.union([intervalScheduleRecord, cronScheduleRecord, rRuleScheduleRecord])
		.nullish(),
	active: z.boolean().nullish(),
	max_active_runs: z.union([z.number(), z.string()]).nullable().nullish(),
	catchup: z.boolean().nullish(),
	slug: z.string().nullable().nullish(),
});
// Open JSON in infra_overrides, pull_steps, parameters, parameter_openapi_schema, job_variables: the API leaves the shape to the customer or does not document it.
const deploymentVersionResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	infra_overrides: z.record(z.string(), z.json()).nullable().nullish(),
	description: z.string().nullable().nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	entrypoint: z.string().nullable().nullish(),
	pull_steps: z.array(z.record(z.string(), z.json())).nullable().nullish(),
	parameters: z.record(z.string(), z.json()).nullish(),
	parameter_openapi_schema: z.record(z.string(), z.json()).nullable().nullish(),
	enforce_parameter_schema: z.boolean().nullish(),
	work_queue_id: anyId.nullable().nullish(),
	work_queue_name: z.string().nullable().nullish(),
	job_variables: z.record(z.string(), z.json()).nullish(),
	created_by: createdByRecord.nullable().nullish(),
	updated_by: updatedByRecord.nullable().nullish(),
	deployment_id: anyId.nullish(),
	version_info: versionInfoRecord.nullish(),
	last_active: z.string().nullable().nullish(),
	work_pool_name: z.string().nullable().nullish(),
});
const objectActorAccessRecord = z.looseObject({
	id: z.union([anyId, z.string()]).nullish(),
	name: z.string().nullish(),
	email: z.string().nullable().nullish(),
	type: z.string().nullish(),
});
const replaceDeploymentAccessInput = z.strictObject({
	manage_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `manage` access to.'),
	run_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `run` access to.'),
	view_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `view` access to.'),
	manage_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `manage` access to.'),
	run_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `run` access to.'),
	view_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `view` access to.'),
});
const historyResponseStateRecord = z.looseObject({
	state_type: z.string().nullish(),
	state_name: z.string().nullish(),
	count_runs: z.union([z.number(), z.string()]).nullish(),
	sum_estimated_run_time: z.union([z.number(), z.string()]).nullish(),
	sum_estimated_lateness: z.union([z.number(), z.string()]).nullish(),
});
const historyResponseRecord = z.looseObject({
	interval_start: z.string().nullish(),
	interval_end: z.string().nullish(),
	states: z.array(historyResponseStateRecord).nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const graphArtifactRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullish(),
	key: z.string().nullable().nullish(),
	type: z.string().nullish(),
	is_latest: z.boolean().nullish(),
	data: z.json().nullable().nullish(),
});
const graphStateRecord = z.looseObject({
	id: anyId.nullish(),
	timestamp: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const artifactRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	key: z.string().nullable().nullish(),
	type: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	data: z
		.union([z.record(z.string(), z.json()), z.json()])
		.nullable()
		.nullish(),
	metadata_: z.record(z.string(), z.string()).nullable().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
});
const pendingClaimCreateInput = z.strictObject({ id: identifier });
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const flowRunStateCreateInput = z.strictObject({
	type: z
		.enum([
			'SCHEDULED',
			'PENDING',
			'RUNNING',
			'COMPLETED',
			'FAILED',
			'CANCELLED',
			'CRASHED',
			'PAUSED',
			'CANCELLING',
		])
		.describe('Enumeration of state types.'),
	name: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	data: z
		.json()
		.nullable()
		.optional()
		.describe(
			'Data associated with the state, e.g. a result. Content must be storable as JSON.',
		),
	state_details: stateDetailsInput.optional(),
	pending_claim: pendingClaimCreateInput
		.nullable()
		.optional()
		.describe(
			'Client-authored pending claim identity for acquisition and subsequent claim-owned PENDING transitions. The server resolves and persists the canonical claim metadata.',
		),
});
const pendingClaimRecord = z.looseObject({
	id: anyId.nullish(),
	execution_id: anyId.nullable().nullish(),
	timeout_seconds: z.union([z.number(), z.string()]).nullish(),
	max_timeouts: z.union([z.number(), z.string()]).nullish(),
});
const flowRunStateDetailsRecord = z.looseObject({
	pending_claim: pendingClaimRecord.nullable().nullish(),
	pending_timeout_count: z.union([z.number(), z.string()]).nullable().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
	child_flow_run_id: anyId.nullable().nullish(),
	scheduled_time: z.string().nullable().nullish(),
	cache_key: z.string().nullable().nullish(),
	cache_expiration: z.string().nullable().nullish(),
	deferred: z.boolean().nullable().nullish(),
	untrackable_result: z.boolean().nullish(),
	pause_timeout: z.string().nullable().nullish(),
	pause_reschedule: z.boolean().nullish(),
	pause_key: z.string().nullable().nullish(),
	run_input_keyset: z.record(z.string(), z.string()).nullable().nullish(),
	refresh_cache: z.boolean().nullable().nullish(),
	retriable: z.boolean().nullable().nullish(),
	transition_id: anyId.nullable().nullish(),
	task_parameters_id: anyId.nullable().nullish(),
	traceparent: z.string().nullable().nullish(),
	deployment_concurrency_lease_id: anyId.nullable().nullish(),
	failure_code: z.string().nullable().nullish(),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const flowRunStateRecord = z.looseObject({
	id: anyId.nullish(),
	type: z.string().nullish(),
	name: z.string().nullable().nullish(),
	timestamp: z.string().nullish(),
	message: z.string().nullable().nullish(),
	data: z.json().nullable().nullish(),
	state_details: flowRunStateDetailsRecord.nullish(),
});
const stateAcceptDetailsRecord = z.looseObject({ type: z.string().nullish() });
const stateWaitDetailsRecord = z.looseObject({
	type: z.string().nullish(),
	delay_seconds: z.union([z.number(), z.string()]).nullish(),
	reason: z.string().nullable().nullish(),
});
const stateRejectDetailsRecord = z.looseObject({
	type: z.string().nullish(),
	reason: z.string().nullable().nullish(),
});
const stateAbortDetailsRecord = z.looseObject({
	type: z.string().nullish(),
	reason: z.string().nullable().nullish(),
});
const flowRunOrchestrationResultRecord = z.looseObject({
	flow_run_id: anyId.nullish(),
	status: z.string().nullish(),
	state: stateRecord.nullable().nullish(),
	details: z
		.union([
			stateAcceptDetailsRecord,
			stateWaitDetailsRecord,
			stateRejectDetailsRecord,
			stateAbortDetailsRecord,
		])
		.nullish(),
});
const flowRunInputRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	flow_run_id: anyId.nullish(),
	key: z.string().nullish(),
	value: z.string().nullish(),
	sender: z.string().nullable().nullish(),
});
const usageIssueRecord = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const tokenQuantityRecord = z.looseObject({
	reported: z.union([z.number(), z.string()]).nullable().nullish(),
	coverage: z.string().nullish(),
	finality: z.string().nullish(),
	issues: z.array(usageIssueRecord).nullish(),
});
const fleetTokenCategoryRecord = z.looseObject({
	provider: z.string().nullable().nullish(),
	name: z.string().nullish(),
	direction: z.string().nullish(),
	quantity: tokenQuantityRecord.nullish(),
	relationship: z.string().nullish(),
});
const fleetUsageRecord = z.looseObject({
	input_tokens: tokenQuantityRecord.nullish(),
	output_tokens: tokenQuantityRecord.nullish(),
	total_tokens: tokenQuantityRecord.nullish(),
	categories: z.array(fleetTokenCategoryRecord).nullish(),
});
const flowRunTokenUsageRecord = z.looseObject({
	flow_run_id: anyId.nullish(),
	attempt_count: z.union([z.number(), z.string()]).nullish(),
	usage: fleetUsageRecord.nullish(),
});
const taskRunPolicyRecord = z.looseObject({
	max_retries: z.union([z.number(), z.string()]).nullish(),
	retry_delay_seconds: z.union([z.number(), z.string()]).nullish(),
	retries: z.union([z.number(), z.string()]).nullable().nullish(),
	retry_delay: z
		.union([
			z.union([z.number(), z.string()]),
			z.array(z.union([z.number(), z.string()]).nullable()),
		])
		.nullish(),
	retry_jitter_factor: z.union([z.number(), z.string()]).nullable().nullish(),
});
const taskRunResultRecord = z.looseObject({
	input_type: z.string().nullish(),
	id: anyId.nullish(),
});
const flowRunResultRecord = z.looseObject({
	input_type: z.string().nullish(),
	id: anyId.nullish(),
});
const parameterRecord = z.looseObject({
	input_type: z.string().nullish(),
	name: z.string().nullish(),
});
const constantRecord = z.looseObject({
	input_type: z.string().nullish(),
	type: z.string().nullish(),
});
const taskRunRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_key: z.string().nullish(),
	dynamic_key: z.string().nullish(),
	cache_key: z.string().nullable().nullish(),
	cache_expiration: z.string().nullable().nullish(),
	task_version: z.string().nullable().nullish(),
	empirical_policy: taskRunPolicyRecord.nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	state_id: anyId.nullable().nullish(),
	task_inputs: z
		.record(
			z.string(),
			z.array(
				z.union([
					taskRunResultRecord,
					flowRunResultRecord,
					parameterRecord,
					constantRecord,
				]),
			),
		)
		.nullish(),
	state_type: z.string().nullable().nullish(),
	state_name: z.string().nullable().nullish(),
	run_count: z.union([z.number(), z.string()]).nullish(),
	flow_run_run_count: z.union([z.number(), z.string()]).nullish(),
	expected_start_time: z.string().nullable().nullish(),
	next_scheduled_start_time: z.string().nullable().nullish(),
	start_time: z.string().nullable().nullish(),
	end_time: z.string().nullable().nullish(),
	total_run_time: z.union([z.number(), z.string()]).nullish(),
	estimated_run_time: z.union([z.number(), z.string()]).nullish(),
	estimated_start_time_delta: z.union([z.number(), z.string()]).nullish(),
	state: stateRecord.nullable().nullish(),
});
const logFilterLevelInput = z.strictObject({
	ge_: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Include logs with a level greater than or equal to this level'),
	le_: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Include logs with a level less than or equal to this level'),
});
const logFilterTimestampInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include logs with a timestamp at or before this time'),
	after_: dateTime
		.nullable()
		.optional()
		.describe('Only include logs with a timestamp at or after this time'),
});
const logFilterFlowRunIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run IDs to include'),
});
const logFilterTaskRunIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run IDs to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include logs without a task run id'),
});
const logFilterWorkerIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of worker IDs to include'),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include logs without a worker id'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of worker IDs to exclude'),
});
const logFilterLoggersInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of logger names to include'),
});
const logFilterTextSearchInput = z.strictObject({
	query: z.string().describe('Text search query string'),
});
const logFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	level: logFilterLevelInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Log.level`'),
	timestamp: logFilterTimestampInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Log.timestamp`'),
	flow_run_id: logFilterFlowRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Log.flow_run_id`'),
	task_run_id: logFilterTaskRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Log.task_run_id`'),
	worker_id: logFilterWorkerIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Log.worker_id`'),
	loggers: logFilterLoggersInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Log.name` (logger name)'),
	text: logFilterTextSearchInput
		.nullable()
		.optional()
		.describe('Filter criteria for text search across log content'),
});
const logRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	level: z.union([z.number(), z.string()]).nullish(),
	message: z.string().nullish(),
	timestamp: z.string().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
	worker_id: anyId.nullable().nullish(),
});
// Open JSON in attributes: the API leaves the shape to the customer or does not document it.
const spanResponseRecord = z.looseObject({
	span_id: anyId.nullable().nullish(),
	trace_id: anyId.nullable().nullish(),
	parent_span_id: anyId.nullable().nullish(),
	path: z.array(z.string().nullable()).nullish(),
	start_time: z.string().nullable().nullish(),
	end_time: z.string().nullable().nullish(),
	running_time: z.string().nullable().nullish(),
	published: z.string().nullable().nullish(),
	name: z.string().nullish(),
	span_type: z.string().nullish(),
	state_type: z.string().nullable().nullish(),
	state_name: z.string().nullable().nullish(),
	version: z.union([z.number(), z.string()]).nullish(),
	attributes: z.record(z.string(), z.json()).nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	has_children: z.boolean().nullish(),
	child_count: z.union([z.number(), z.string()]).nullish(),
	child_state_counts: z
		.record(z.string(), z.record(z.string(), z.union([z.number(), z.string()])))
		.nullish(),
});
const usageCurrentRecord = z.looseObject({
	limit_seconds: z.union([z.number(), z.string()]).nullish(),
	period_usage_seconds: z.union([z.number(), z.string()]).nullish(),
	remaining_seconds: z.union([z.number(), z.string()]).nullish(),
	utilization_percent: z.union([z.number(), z.string()]).nullable().nullish(),
	period_start: z.string().nullish(),
	resets_at: z.string().nullish(),
	as_of: z.string().nullish(),
});
const usageBucketGroupRecord = z.looseObject({
	key: z.string().nullish(),
	id: anyId.nullable().nullish(),
	role: z.string().nullish(),
	name: z.string().nullish(),
	used_seconds: z.union([z.number(), z.string()]).nullish(),
	run_count: z.union([z.number(), z.string()]).nullish(),
});
const usageBucketRecord = z.looseObject({
	start: z.string().nullish(),
	used_seconds: z.union([z.number(), z.string()]).nullish(),
	run_count: z.union([z.number(), z.string()]).nullish(),
	latest_total_usage_seconds: z
		.union([z.number(), z.string()])
		.nullable()
		.nullish(),
	latest_limit_seconds: z.union([z.number(), z.string()]).nullable().nullish(),
	latest_remaining_seconds: z
		.union([z.number(), z.string()])
		.nullable()
		.nullish(),
	groups: z.array(usageBucketGroupRecord).nullable().nullish(),
});
const usageResourceGroupRecord = z.looseObject({
	key: z.string().nullish(),
	id: anyId.nullable().nullish(),
	role: z.string().nullish(),
	name: z.string().nullish(),
	used_seconds: z.union([z.number(), z.string()]).nullish(),
	run_count: z.union([z.number(), z.string()]).nullish(),
	group_count: z.union([z.number(), z.string()]).nullable().nullish(),
});
const artifactFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact ids to include'),
});
const artifactFilterKeyInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact keys to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A string to match artifact keys against. This can include SQL wildcard characters like `%` and `_`.',
		),
	exists_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include artifacts with a non-null key'),
});
const artifactFilterFlowRunIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run IDs to include'),
});
const artifactFilterTaskRunIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run IDs to include'),
});
const artifactFilterTypeInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact types to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact types to exclude'),
});
const artifactFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: artifactFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.id`'),
	key: artifactFilterKeyInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.key`'),
	flow_run_id: artifactFilterFlowRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.flow_run_id`'),
	task_run_id: artifactFilterTaskRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.task_run_id`'),
	type: artifactFilterTypeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.type`'),
});
const artifactCollectionFilterLatestIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact ids to include'),
});
const artifactCollectionFilterKeyInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact keys to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A string to match artifact keys against. This can include SQL wildcard characters like `%` and `_`.',
		),
	exists_: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'If `true`, only include artifacts with a non-null key. If `false`, only include artifacts with a null key. Should return all rows in the ArtifactCollection table if specified.',
		),
});
const artifactCollectionFilterFlowRunIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of flow run IDs to include'),
});
const artifactCollectionFilterTaskRunIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of task run IDs to include'),
});
const artifactCollectionFilterTypeInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact types to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of artifact types to exclude'),
});
const artifactCollectionFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	latest_id: artifactCollectionFilterLatestIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.id`'),
	key: artifactCollectionFilterKeyInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.key`'),
	flow_run_id: artifactCollectionFilterFlowRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.flow_run_id`'),
	task_run_id: artifactCollectionFilterTaskRunIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.task_run_id`'),
	type: artifactCollectionFilterTypeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Artifact.type`'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const artifactCollectionRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	key: z.string().nullish(),
	latest_id: anyId.nullish(),
	type: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	data: z
		.union([z.record(z.string(), z.json()), z.json()])
		.nullable()
		.nullish(),
	metadata_: z.record(z.string(), z.string()).nullable().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
});
// Open JSON in bundle_upload_step, bundle_execution_step: the API leaves the shape to the customer or does not document it.
const workPoolStorageConfigurationRecord = z.looseObject({
	bundle_upload_step: z.record(z.string(), z.json()).nullable().nullish(),
	bundle_execution_step: z.record(z.string(), z.json()).nullable().nullish(),
	default_result_storage_block_id: anyId.nullable().nullish(),
});
// Open JSON in base_job_template: the API leaves the shape to the customer or does not document it.
const workPoolResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	type: z.string().nullish(),
	base_job_template: z.record(z.string(), z.json()).nullish(),
	pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
	is_paused: z.boolean().nullish(),
	concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
	is_push_pool: z.boolean().nullish(),
	is_mex_pool: z.boolean().nullish(),
	status: z.string().nullable().nullish(),
	default_queue_id: anyId.nullish(),
	storage_configuration: workPoolStorageConfigurationRecord.nullish(),
	last_polled: z.string().nullable().nullish(),
	created_by: createdByRecord.nullable().nullish(),
	updated_by: updatedByRecord.nullable().nullish(),
	active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
});
// Open JSON in bundle_upload_step, bundle_execution_step: the API leaves the shape to the customer or does not document it.
const workPoolStorageConfigurationInput = z.strictObject({
	bundle_upload_step: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('The step to use for uploading bundles to storage.'),
	bundle_execution_step: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe('The step to use for executing bundles.'),
	default_result_storage_block_id: identifier
		.nullable()
		.optional()
		.describe('The block document ID of the default result storage block.'),
});
const flowRunSlotSummaryRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
	state_type: z.string().nullable().nullish(),
	state_name: z.string().nullable().nullish(),
	start_time: z.string().nullable().nullish(),
	state_timestamp: z.string().nullable().nullish(),
	time_in_current_state: z.union([z.number(), z.string()]).nullable().nullish(),
});
const workQueueConcurrencyStatusDetailRecord = z.looseObject({
	queue_id: anyId.nullish(),
	queue_name: z.string().nullish(),
	active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
	concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
	flow_runs: z.array(flowRunSlotSummaryRecord).nullish(),
	flow_run_count: z.union([z.number(), z.string()]).nullable().nullish(),
});
const replaceWorkPoolAccessInput = z.strictObject({
	manage_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `manage` access to.'),
	run_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `run` access to.'),
	view_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `view` access to.'),
	manage_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `manage` access to.'),
	run_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `run` access to.'),
	view_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `view` access to.'),
});
const workerFilterLastHeartbeatTimeInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include processes whose last heartbeat was at or before this time',
		),
	after_: dateTime
		.nullable()
		.optional()
		.describe(
			'Only include processes whose last heartbeat was at or after this time',
		),
});
const workerFilterStatusInput = z.strictObject({
	any_: z
		.array(z.enum(['ONLINE', 'OFFLINE']))
		.nullable()
		.optional()
		.describe('A list of worker statuses to include'),
	not_any_: z
		.array(z.enum(['ONLINE', 'OFFLINE']))
		.nullable()
		.optional()
		.describe('A list of worker statuses to exclude'),
});
const workerFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of worker names to include'),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of worker names to exclude'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe('Fuzzy-match for worker name'),
});
const workerFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	last_heartbeat_time: workerFilterLastHeartbeatTimeInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Worker.last_heartbeat_time`'),
	status: workerFilterStatusInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Worker.status`'),
	name: workerFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Worker.name`'),
});
// Open JSON in metadata_: the API leaves the shape to the customer or does not document it.
const workerRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	work_pool_id: anyId.nullish(),
	last_heartbeat_time: z.string().nullable().nullish(),
	status: z.string().nullish(),
	heartbeat_interval_seconds: z
		.union([z.number(), z.string()])
		.nullable()
		.nullish(),
	client_version: z.string().nullable().nullish(),
	metadata_: z.record(z.string(), z.json()).nullable().nullish(),
	created_by: createdByRecord.nullable().nullish(),
});
const queueFilterRecord = z.looseObject({
	tags: z.array(z.string().nullable()).nullish(),
	deployment_ids: z.array(z.string().nullable()).nullish(),
});
// Open JSON in base_job_template: the API leaves the shape to the customer or does not document it.
const workPoolRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	type: z.string().nullish(),
	base_job_template: z.record(z.string(), z.json()).nullish(),
	pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
	is_paused: z.boolean().nullish(),
	concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
	is_push_pool: z.boolean().nullish(),
	is_mex_pool: z.boolean().nullish(),
	status: z.string().nullable().nullish(),
	default_queue_id: anyId.nullish(),
	storage_configuration: workPoolStorageConfigurationRecord.nullish(),
	last_polled: z.string().nullable().nullish(),
	created_by: createdByRecord.nullable().nullish(),
	updated_by: updatedByRecord.nullable().nullish(),
});
const workQueueResponseRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	is_paused: z.boolean().nullish(),
	concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
	priority: z.union([z.number(), z.string()]).nullish(),
	work_pool_id: anyId.nullable().nullish(),
	filter: queueFilterRecord.nullable().nullish(),
	last_polled: z.string().nullable().nullish(),
	status: z.string().nullable().nullish(),
	work_pool: workPoolRecord.nullable().nullish(),
	created_by: createdByRecord.nullable().nullish(),
	updated_by: updatedByRecord.nullable().nullish(),
	active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
	work_pool_name: z.string().nullable().nullish(),
});
const queueFilterInput = z.strictObject({
	tags: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include flow runs with these tags in the work queue.'),
	deployment_ids: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include flow runs from these deployments in the work queue.',
		),
});
const workQueueHealthPolicyRecord = z.looseObject({
	maximum_late_runs: z.union([z.number(), z.string()]).nullable().nullish(),
	maximum_seconds_since_last_polled: z
		.union([z.number(), z.string()])
		.nullable()
		.nullish(),
});
const automationFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of automation ids to include'),
});
const automationFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of names to match'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'hello' will match 'hello', 'say-Hello', and 'hello-world'.",
		),
});
const automationFilterCreatedInput = z.strictObject({
	before_: dateTime
		.nullable()
		.optional()
		.describe('Only include automations created before this datetime'),
});
const automationFilterTagsInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Automations will be returned only if their tags are a superset of the list',
		),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Automations will be returned if their tags contain any of the tags in the list',
		),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Automations will be excluded if their tags contain any of the tags in the list',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include automations without tags'),
});
const automationFilterManagedInput = z.strictObject({
	eq_: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'If true, only include Prefect-managed automations; if false, only include automations that are not Prefect-managed',
		),
});
const automationFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: automationFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.id`'),
	name: automationFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.name`'),
	created: automationFilterCreatedInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.created`'),
	tags: automationFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.tags`'),
	managed: automationFilterManagedInput
		.nullable()
		.optional()
		.describe('Filter criteria for whether an automation is Prefect-managed'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const eventTriggerRecord = z.looseObject({
	type: z.string().nullish(),
	id: anyId.nullish(),
	match: z
		.record(z.string(), z.union([z.string(), z.array(z.string().nullable())]))
		.nullish(),
	match_related: z
		.union([
			z.record(
				z.string(),
				z.union([z.string(), z.array(z.string().nullable())]),
			),
			z.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.json().nullable())]),
				),
			),
		])
		.nullish(),
	after: z.array(z.string().nullable()).nullish(),
	expect: z.array(z.string().nullable()).nullish(),
	for_each: z.array(z.string().nullable()).nullish(),
	posture: z.string().nullish(),
	threshold: z.union([z.number(), z.string()]).nullish(),
	within: z.union([z.number(), z.string()]).nullish(),
});
const metricTriggerQueryRecord = z.looseObject({
	name: z.string().nullish(),
	threshold: z.union([z.number(), z.string()]).nullish(),
	operator: z.string().nullish(),
	range: z.union([z.number(), z.string()]).nullish(),
	firing_for: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const metricTriggerRecord = z.looseObject({
	type: z.string().nullish(),
	id: anyId.nullish(),
	match: z
		.record(z.string(), z.union([z.string(), z.array(z.string().nullable())]))
		.nullish(),
	match_related: z
		.union([
			z.record(
				z.string(),
				z.union([z.string(), z.array(z.string().nullable())]),
			),
			z.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.json().nullable())]),
				),
			),
		])
		.nullish(),
	posture: z.string().nullish(),
	metric: metricTriggerQueryRecord.nullish(),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const sequenceTriggerRecord = z.looseObject({
	type: z.string().nullish(),
	id: anyId.nullish(),
	triggers: z
		.array(z.union([eventTriggerRecord, metricTriggerRecord, z.json()]))
		.nullish(),
	within: z.union([z.number(), z.string()]).nullable().nullish(),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const compoundTriggerRecord = z.looseObject({
	type: z.string().nullish(),
	id: anyId.nullish(),
	triggers: z
		.array(
			z.union([
				eventTriggerRecord,
				metricTriggerRecord,
				z.json(),
				sequenceTriggerRecord,
			]),
		)
		.nullish(),
	within: z.union([z.number(), z.string()]).nullable().nullish(),
	require: z.union([z.union([z.number(), z.string()]), z.string()]).nullish(),
});
const doNothingRecord = z.looseObject({ type: z.string().nullish() });
// Open JSON in parameters, job_variables: the API leaves the shape to the customer or does not document it.
const runDeploymentRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	deployment_id: anyId.nullable().nullish(),
	parameters: z.record(z.string(), z.json()).nullable().nullish(),
	job_variables: z.record(z.string(), z.json()).nullable().nullish(),
	schedule_after: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in parameters: the API leaves the shape to the customer or does not document it.
const runExecutionPlanRecord = z.looseObject({
	type: z.string().nullish(),
	parameters: z.record(z.string(), z.json()).nullable().nullish(),
	flow_id: anyId.nullish(),
});
const pauseDeploymentRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	deployment_id: anyId.nullable().nullish(),
});
const resumeDeploymentRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	deployment_id: anyId.nullable().nullish(),
});
const pauseScheduleForFlowRunRecord = z.looseObject({
	type: z.string().nullish(),
	deployment_id: anyId.nullable().nullish(),
	schedule_id: anyId.nullable().nullish(),
});
const resumeScheduleRecord = z.looseObject({
	type: z.string().nullish(),
	deployment_id: anyId.nullish(),
	schedule_id: anyId.nullish(),
});
const cancelFlowRunRecord = z.looseObject({
	type: z.string().nullish(),
	force: z.boolean().nullish(),
});
const deleteFlowRunRecord = z.looseObject({ type: z.string().nullish() });
const changeFlowRunStateRecord = z.looseObject({
	type: z.string().nullish(),
	force: z.boolean().nullish(),
	name: z.string().nullable().nullish(),
	state: z.string().nullish(),
	message: z.string().nullable().nullish(),
});
const pauseWorkQueueRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	work_queue_id: anyId.nullable().nullish(),
});
const resumeWorkQueueRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	work_queue_id: anyId.nullable().nullish(),
});
const sendNotificationRecord = z.looseObject({
	type: z.string().nullish(),
	block_document_id: anyId.nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
});
const callWebhookRecord = z.looseObject({
	type: z.string().nullish(),
	block_document_id: anyId.nullish(),
	payload: z.string().nullish(),
});
const pauseAutomationRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	automation_id: anyId.nullable().nullish(),
});
const resumeAutomationRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	automation_id: anyId.nullable().nullish(),
});
const suspendFlowRunRecord = z.looseObject({
	type: z.string().nullish(),
	force: z.boolean().nullish(),
});
const resumeFlowRunRecord = z.looseObject({ type: z.string().nullish() });
const declareIncidentRecord = z.looseObject({ type: z.string().nullish() });
const pauseWorkPoolRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	work_pool_id: anyId.nullable().nullish(),
});
const resumeWorkPoolRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	work_pool_id: anyId.nullable().nullish(),
});
const slaViolationRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	deployment_id: anyId.nullable().nullish(),
	sla_severity: z.string().nullish(),
	sla_payload: z
		.record(
			z.string(),
			z.union([z.string(), z.boolean(), z.union([z.number(), z.string()])]),
		)
		.nullish(),
});
const sendEmailNotificationRecord = z.looseObject({
	type: z.string().nullish(),
	block_document_id: anyId.nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	body_format: z.string().nullish(),
	emails: z.array(z.string().nullable()).nullish(),
});
const sendPrefectNotificationRecord = z.looseObject({
	type: z.string().nullish(),
	notification_type: z.string().nullish(),
	message: z.string().nullish(),
});
const archiveFlowRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	flow_id: anyId.nullable().nullish(),
});
const unarchiveFlowRecord = z.looseObject({
	type: z.string().nullish(),
	source: z.string().nullish(),
	flow_id: anyId.nullable().nullish(),
});
const sendSlackMessageRecord = z.looseObject({
	type: z.string().nullish(),
	channel_id: anyId.nullish(),
	text: z.string().nullish(),
});
const sendTeamsMessageRecord = z.looseObject({
	type: z.string().nullish(),
	channel_id: anyId.nullish(),
	text: z.string().nullish(),
});
const sendRunNotificationsRecord = z.looseObject({
	type: z.string().nullish(),
	sends: z.string().nullish(),
});
const actorReferenceRecord = z.looseObject({
	actor_id: anyId.nullish(),
	handle: z.string().nullish(),
	user_id: anyId.nullable().nullish(),
	bot_id: anyId.nullable().nullish(),
});
const automationRecord = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	trigger: z
		.union([
			eventTriggerRecord,
			metricTriggerRecord,
			compoundTriggerRecord,
			sequenceTriggerRecord,
		])
		.nullish(),
	actions: z
		.array(
			z.union([
				doNothingRecord,
				runDeploymentRecord,
				runExecutionPlanRecord,
				pauseDeploymentRecord,
				resumeDeploymentRecord,
				pauseScheduleForFlowRunRecord,
				resumeScheduleRecord,
				cancelFlowRunRecord,
				deleteFlowRunRecord,
				changeFlowRunStateRecord,
				pauseWorkQueueRecord,
				resumeWorkQueueRecord,
				sendNotificationRecord,
				callWebhookRecord,
				pauseAutomationRecord,
				resumeAutomationRecord,
				suspendFlowRunRecord,
				resumeFlowRunRecord,
				declareIncidentRecord,
				pauseWorkPoolRecord,
				resumeWorkPoolRecord,
				slaViolationRecord,
				sendEmailNotificationRecord,
				sendPrefectNotificationRecord,
				archiveFlowRecord,
				unarchiveFlowRecord,
				sendSlackMessageRecord,
				sendTeamsMessageRecord,
				sendRunNotificationsRecord,
			]),
		)
		.nullish(),
	actions_on_trigger: z
		.array(
			z.union([
				doNothingRecord,
				runDeploymentRecord,
				runExecutionPlanRecord,
				pauseDeploymentRecord,
				resumeDeploymentRecord,
				pauseScheduleForFlowRunRecord,
				resumeScheduleRecord,
				cancelFlowRunRecord,
				deleteFlowRunRecord,
				changeFlowRunStateRecord,
				pauseWorkQueueRecord,
				resumeWorkQueueRecord,
				sendNotificationRecord,
				callWebhookRecord,
				pauseAutomationRecord,
				resumeAutomationRecord,
				suspendFlowRunRecord,
				resumeFlowRunRecord,
				declareIncidentRecord,
				pauseWorkPoolRecord,
				resumeWorkPoolRecord,
				slaViolationRecord,
				sendEmailNotificationRecord,
				sendPrefectNotificationRecord,
				archiveFlowRecord,
				unarchiveFlowRecord,
				sendSlackMessageRecord,
				sendTeamsMessageRecord,
				sendRunNotificationsRecord,
			]),
		)
		.nullish(),
	actions_on_resolve: z
		.array(
			z.union([
				doNothingRecord,
				runDeploymentRecord,
				runExecutionPlanRecord,
				pauseDeploymentRecord,
				resumeDeploymentRecord,
				pauseScheduleForFlowRunRecord,
				resumeScheduleRecord,
				cancelFlowRunRecord,
				deleteFlowRunRecord,
				changeFlowRunStateRecord,
				pauseWorkQueueRecord,
				resumeWorkQueueRecord,
				sendNotificationRecord,
				callWebhookRecord,
				pauseAutomationRecord,
				resumeAutomationRecord,
				suspendFlowRunRecord,
				resumeFlowRunRecord,
				declareIncidentRecord,
				pauseWorkPoolRecord,
				resumeWorkPoolRecord,
				slaViolationRecord,
				sendEmailNotificationRecord,
				sendPrefectNotificationRecord,
				archiveFlowRecord,
				unarchiveFlowRecord,
				sendSlackMessageRecord,
				sendTeamsMessageRecord,
				sendRunNotificationsRecord,
			]),
		)
		.nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account: z.string().nullish(),
	workspace: z.string().nullish(),
	actor: actorReferenceRecord.nullable().nullish(),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const eventTriggerInput = z.strictObject({
	type: z.literal('event'),
	id: identifier.optional().describe('The unique ID of this trigger'),
	match: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.optional()
		.describe('Labels for resources which this trigger will match.'),
	match_related: z
		.union([
			z.record(z.string(), z.union([z.string(), z.array(z.string())])),
			z.array(z.record(z.string(), z.union([z.string(), z.array(z.json())]))),
		])
		.optional()
		.describe('Labels for related resources which this trigger will match.'),
	after: z
		.array(z.string())
		.optional()
		.describe(
			'The event(s) which must first been seen to fire this trigger. If empty, then fire this trigger immediately. Events may include trailing wildcards, like `prefect.flow-run.*`',
		),
	expect: z
		.array(z.string())
		.optional()
		.describe(
			'The event(s) this trigger is expecting to see. If empty, this trigger will match any event. Events may include trailing wildcards, like `prefect.flow-run.*`',
		),
	for_each: z
		.array(z.string())
		.optional()
		.describe(
			'Evaluate the trigger separately for each distinct value of these labels on the resource. By default, labels refer to the primary resource of the triggering event. You may also refer to labels from related resources by specifying `related:<role>:<label>`. This will use the value of that label for the first related resource in that role.',
		),
	posture: z
		.enum(['Reactive', 'Proactive'])
		.describe(
			'The posture of this trigger, either Reactive or Proactive. Reactive triggers respond to the _presence_ of the expected events, while Proactive triggers respond to the _absence_ of those expected events.',
		),
	threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of events required for this trigger to fire (for Reactive triggers), or the number of events expected (for Proactive triggers)',
		),
	within: z
		.union([z.number(), z.string()])
		.optional()
		.describe(
			'The time period over which the events must occur. For Reactive triggers, this may be as low as 0 seconds, but must be at least 10 seconds for Proactive triggers',
		),
});
const metricTriggerQueryInput = z.strictObject({
	name: z
		.enum([
			'lateness',
			'duration',
			'successes',
			'volume',
			'sla_violations',
			'sla_violations_by_severity',
			'concurrency_cancellations',
		])
		.describe('The name of the metric to query.'),
	threshold: z
		.number()
		.describe(
			"The threshold value against which we'll compare the query result.",
		),
	operator: z
		.enum(['<', '<=', '>', '>='])
		.describe(
			'The comparative operator (LT / LTE / GT / GTE) used to compare the query result against the threshold value.',
		),
	range: z
		.union([z.number(), z.string()])
		.optional()
		.describe(
			'The lookback duration (seconds) for a metric query. This duration is used to determine the time range over which the query will be executed. The minimum value is 300 seconds (5 minutes).',
		),
	firing_for: z
		.union([z.number(), z.string()])
		.optional()
		.describe(
			'The duration (seconds) for which the metric query must breach or resolve continuously before the state is updated and the automation is triggered. The minimum value is 300 seconds (5 minutes).',
		),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const metricTriggerInput = z.strictObject({
	type: z.literal('metric'),
	id: identifier.optional().describe('The unique ID of this trigger'),
	match: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.optional()
		.describe('Labels for resources which this trigger will match.'),
	match_related: z
		.union([
			z.record(z.string(), z.union([z.string(), z.array(z.string())])),
			z.array(z.record(z.string(), z.union([z.string(), z.array(z.json())]))),
		])
		.optional()
		.describe('Labels for related resources which this trigger will match.'),
	posture: z
		.literal('Metric')
		.optional()
		.describe('Periodically evaluate the configured metric query.'),
	metric: metricTriggerQueryInput.describe(
		'The metric query to evaluate for this trigger.',
	),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const sequenceTriggerInput = z.strictObject({
	type: z.literal('sequence'),
	id: identifier.optional().describe('The unique ID of this trigger'),
	triggers: z.array(z.union([eventTriggerInput, metricTriggerInput, z.json()])),
	within: z.union([z.number(), z.string()]).nullable(),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const compoundTriggerInput = z.strictObject({
	type: z.literal('compound'),
	id: identifier.optional().describe('The unique ID of this trigger'),
	triggers: z.array(
		z.union([
			eventTriggerInput,
			metricTriggerInput,
			z.json(),
			sequenceTriggerInput,
		]),
	),
	within: z.union([z.number(), z.string()]).nullable(),
	require: z.union([z.number().int(), z.enum(['any', 'all'])]),
});
const doNothingInput = z.strictObject({ type: z.literal('do-nothing') });
// Open JSON in parameters, job_variables: the API leaves the shape to the customer or does not document it.
const runDeploymentInput = z.strictObject({
	type: z.literal('run-deployment'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected deployment (given by `deployment_id`), or to a deployment that is inferred from the triggering event. If the source is 'inferred', the `deployment_id` may not be set. If the source is 'selected', the `deployment_id` must be set.",
		),
	deployment_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the deployment'),
	parameters: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe(
			"The parameters to pass to the deployment, or None to use the deployment's default parameters",
		),
	job_variables: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe(
			"The job variables to pass to the created flow run, or None to use the deployment's default job variables",
		),
	schedule_after: z
		.union([z.number(), z.string()])
		.optional()
		.describe(
			'The amount of time to wait before running the deployment. Defaults to running the deployment immediately.',
		),
});
// Open JSON in parameters: the API leaves the shape to the customer or does not document it.
const runExecutionPlanInput = z.strictObject({
	type: z.literal('run-execution-plan'),
	parameters: z
		.record(z.string(), z.json())
		.nullable()
		.optional()
		.describe(
			'The parameters to pass to the execution plan run, or None to pass no parameters',
		),
	flow_id: identifier.describe(
		'The flow whose active execution plan version to run',
	),
});
const pauseDeploymentInput = z.strictObject({
	type: z.literal('pause-deployment'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected deployment (given by `deployment_id`), or to a deployment that is inferred from the triggering event. If the source is 'inferred', the `deployment_id` may not be set. If the source is 'selected', the `deployment_id` must be set.",
		),
	deployment_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the deployment'),
});
const resumeDeploymentInput = z.strictObject({
	type: z.literal('resume-deployment'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected deployment (given by `deployment_id`), or to a deployment that is inferred from the triggering event. If the source is 'inferred', the `deployment_id` may not be set. If the source is 'selected', the `deployment_id` must be set.",
		),
	deployment_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the deployment'),
});
const pauseScheduleForFlowRunInput = z.strictObject({
	type: z.literal('pause-schedule-for-flow-run'),
	deployment_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the deployment'),
	schedule_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the schedule'),
});
const resumeScheduleInput = z.strictObject({
	type: z.literal('resume-schedule-for-flow-run'),
	deployment_id: identifier.describe('The identifier of the deployment'),
	schedule_id: identifier.describe('The identifier of the schedule'),
});
const cancelFlowRunInput = z.strictObject({
	type: z.literal('cancel-flow-run'),
	force: z
		.boolean()
		.optional()
		.describe('Force the state change, bypassing orchestration rules'),
});
const deleteFlowRunInput = z.strictObject({
	type: z.literal('delete-flow-run'),
});
const changeFlowRunStateInput = z.strictObject({
	type: z.literal('change-flow-run-state'),
	force: z
		.boolean()
		.optional()
		.describe('Force the state change, bypassing orchestration rules'),
	name: z
		.string()
		.nullable()
		.optional()
		.describe('The name of the state to change the flow run to'),
	state: z
		.enum([
			'SCHEDULED',
			'PENDING',
			'RUNNING',
			'COMPLETED',
			'FAILED',
			'CANCELLED',
			'CRASHED',
			'PAUSED',
			'CANCELLING',
		])
		.describe('The type of the state to change the flow run to'),
	message: z
		.string()
		.nullable()
		.optional()
		.describe('An optional message to associate with the state change'),
});
const pauseWorkQueueInput = z.strictObject({
	type: z.literal('pause-work-queue'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected work queue (given by `work_queue_id`), or to a work queue that is inferred from the triggering event. If the source is 'inferred', the `work_queue_id` may not be set. If the source is 'selected', the `work_queue_id` must be set.",
		),
	work_queue_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the work queue to pause'),
});
const resumeWorkQueueInput = z.strictObject({
	type: z.literal('resume-work-queue'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected work queue (given by `work_queue_id`), or to a work queue that is inferred from the triggering event. If the source is 'inferred', the `work_queue_id` may not be set. If the source is 'selected', the `work_queue_id` must be set.",
		),
	work_queue_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the work queue to pause'),
});
const sendNotificationInput = z.strictObject({
	type: z.literal('send-notification'),
	block_document_id: identifier.describe(
		'The identifier of the notification block to use',
	),
	subject: z.string().optional(),
	body: z.string().describe('The text of the notification to send'),
});
const callWebhookInput = z.strictObject({
	type: z.literal('call-webhook'),
	block_document_id: identifier.describe(
		'The identifier of the webhook block to use',
	),
	payload: z
		.string()
		.optional()
		.describe(
			'An optional templatable payload to send when calling the webhook.',
		),
});
const pauseAutomationInput = z.strictObject({
	type: z.literal('pause-automation'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected automation (given by `automation_id`), or to an automation that is inferred from the triggering event. If the source is 'inferred', the `automation_id` may not be set. If the source is 'selected', the `automation_id` must be set.",
		),
	automation_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the automation to act on'),
});
const resumeAutomationInput = z.strictObject({
	type: z.literal('resume-automation'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected automation (given by `automation_id`), or to an automation that is inferred from the triggering event. If the source is 'inferred', the `automation_id` may not be set. If the source is 'selected', the `automation_id` must be set.",
		),
	automation_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the automation to act on'),
});
const suspendFlowRunInput = z.strictObject({
	type: z.literal('suspend-flow-run'),
	force: z
		.boolean()
		.optional()
		.describe('Force the state change, bypassing orchestration rules'),
});
const resumeFlowRunInput = z.strictObject({
	type: z.literal('resume-flow-run'),
});
const declareIncidentInput = z.strictObject({
	type: z.literal('declare-incident'),
});
const pauseWorkPoolInput = z.strictObject({
	type: z.literal('pause-work-pool'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected work pool (given by `work_pool_id`), or to a work pool that is inferred from the triggering event. If the source is 'inferred', the `work_pool_id` may not be set. If the source is 'selected', the `work_pool_id` must be set.",
		),
	work_pool_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the work pool to pause'),
});
const resumeWorkPoolInput = z.strictObject({
	type: z.literal('resume-work-pool'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected work pool (given by `work_pool_id`), or to a work pool that is inferred from the triggering event. If the source is 'inferred', the `work_pool_id` may not be set. If the source is 'selected', the `work_pool_id` must be set.",
		),
	work_pool_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the work pool to pause'),
});
const slaViolationInput = z.strictObject({
	type: z.literal('sla-violation'),
	source: z.literal('inferred').optional(),
	deployment_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the deployment'),
	sla_severity: z
		.enum(['minor', 'low', 'moderate', 'high', 'critical'])
		.optional(),
	sla_payload: z
		.record(
			z.string(),
			z.union([z.string(), z.boolean(), z.number().int(), z.number()]),
		)
		.optional(),
});
const sendEmailNotificationInput = z.strictObject({
	type: z.literal('send-email-notification'),
	block_document_id: identifier
		.optional()
		.describe('The identifier of the notification block to use'),
	subject: z.string().optional(),
	body: z.string().describe('The body of the notification to send'),
	body_format: z
		.enum(['text', 'html'])
		.optional()
		.describe(
			"The format of the email body: 'text' for plain text, 'html' for rich HTML content",
		),
	emails: z
		.array(z.string())
		.describe('The email addresses to send the notification to'),
});
const sendPrefectNotificationInput = z.strictObject({
	type: z.literal('prefect-notification'),
	notification_type: z.string().describe('The type of notification to emit'),
	message: z.string().describe('The message to emit'),
});
const archiveFlowInput = z.strictObject({
	type: z.literal('archive-flow'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected flow (given by `flow_id`), or to a flow that is inferred from the triggering event. If the source is 'inferred', the `flow_id` may not be set. If the source is 'selected', the `flow_id` must be set.",
		),
	flow_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the flow'),
});
const unarchiveFlowInput = z.strictObject({
	type: z.literal('unarchive-flow'),
	source: z
		.enum(['selected', 'inferred'])
		.optional()
		.describe(
			"Whether this Action applies to a specific selected flow (given by `flow_id`), or to a flow that is inferred from the triggering event. If the source is 'inferred', the `flow_id` may not be set. If the source is 'selected', the `flow_id` must be set.",
		),
	flow_id: identifier
		.nullable()
		.optional()
		.describe('The identifier of the flow'),
});
const sendSlackMessageInput = z.strictObject({
	type: z.literal('send-slack-message'),
	channel_id: identifier.describe(
		'The ID of the Slack channel to post to, such as C0123456789',
	),
	text: z.string().min(1).describe('A templatable message to post'),
});
const sendTeamsMessageInput = z.strictObject({
	type: z.literal('send-teams-message'),
	channel_id: identifier.describe('The ID of the Teams channel to post to'),
	text: z
		.string()
		.min(1)
		.describe('A templatable message to post, in Markdown'),
});
const sendRunNotificationsInput = z.strictObject({
	type: z.literal('send-run-notifications'),
	sends: z.enum(['states', 'outputs']).optional(),
});
// Open JSON in settings: the API leaves the shape to the customer or does not document it.
const managedAutomationResponseRecord = z.looseObject({
	type: z.string().nullish(),
	settings: z.record(z.string(), z.json()).nullish(),
	enabled: z.boolean().nullish(),
	automation: automationRecord.nullish(),
});
// Open JSON in defaults, settings_schema: the API leaves the shape to the customer or does not document it.
const managedAutomationTypeResponseRecord = z.looseObject({
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	defaults: z.record(z.string(), z.json()).nullish(),
	settings_schema: z.record(z.string(), z.json()).nullish(),
	default_enabled: z.boolean().nullish(),
});
const slaFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: automationFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.id`'),
	name: automationFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.name`'),
	created: automationFilterCreatedInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.created`'),
	tags: automationFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.tags`'),
	managed: automationFilterManagedInput
		.nullable()
		.optional()
		.describe('Filter criteria for whether an automation is Prefect-managed'),
	severity: z
		.string()
		.nullable()
		.optional()
		.describe('Filter criteria for `Automation.severity`'),
});
const serviceLevelAgreementRecord = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	trigger: z
		.union([
			eventTriggerRecord,
			metricTriggerRecord,
			compoundTriggerRecord,
			sequenceTriggerRecord,
		])
		.nullish(),
	actions: z
		.array(
			z.union([
				doNothingRecord,
				runDeploymentRecord,
				runExecutionPlanRecord,
				pauseDeploymentRecord,
				resumeDeploymentRecord,
				pauseScheduleForFlowRunRecord,
				resumeScheduleRecord,
				cancelFlowRunRecord,
				deleteFlowRunRecord,
				changeFlowRunStateRecord,
				pauseWorkQueueRecord,
				resumeWorkQueueRecord,
				sendNotificationRecord,
				callWebhookRecord,
				pauseAutomationRecord,
				resumeAutomationRecord,
				suspendFlowRunRecord,
				resumeFlowRunRecord,
				declareIncidentRecord,
				pauseWorkPoolRecord,
				resumeWorkPoolRecord,
				slaViolationRecord,
				sendEmailNotificationRecord,
				sendPrefectNotificationRecord,
				archiveFlowRecord,
				unarchiveFlowRecord,
				sendSlackMessageRecord,
				sendTeamsMessageRecord,
				sendRunNotificationsRecord,
			]),
		)
		.nullish(),
	actions_on_trigger: z
		.array(
			z.union([
				doNothingRecord,
				runDeploymentRecord,
				runExecutionPlanRecord,
				pauseDeploymentRecord,
				resumeDeploymentRecord,
				pauseScheduleForFlowRunRecord,
				resumeScheduleRecord,
				cancelFlowRunRecord,
				deleteFlowRunRecord,
				changeFlowRunStateRecord,
				pauseWorkQueueRecord,
				resumeWorkQueueRecord,
				sendNotificationRecord,
				callWebhookRecord,
				pauseAutomationRecord,
				resumeAutomationRecord,
				suspendFlowRunRecord,
				resumeFlowRunRecord,
				declareIncidentRecord,
				pauseWorkPoolRecord,
				resumeWorkPoolRecord,
				slaViolationRecord,
				sendEmailNotificationRecord,
				sendPrefectNotificationRecord,
				archiveFlowRecord,
				unarchiveFlowRecord,
				sendSlackMessageRecord,
				sendTeamsMessageRecord,
				sendRunNotificationsRecord,
			]),
		)
		.nullish(),
	actions_on_resolve: z
		.array(
			z.union([
				doNothingRecord,
				runDeploymentRecord,
				runExecutionPlanRecord,
				pauseDeploymentRecord,
				resumeDeploymentRecord,
				pauseScheduleForFlowRunRecord,
				resumeScheduleRecord,
				cancelFlowRunRecord,
				deleteFlowRunRecord,
				changeFlowRunStateRecord,
				pauseWorkQueueRecord,
				resumeWorkQueueRecord,
				sendNotificationRecord,
				callWebhookRecord,
				pauseAutomationRecord,
				resumeAutomationRecord,
				suspendFlowRunRecord,
				resumeFlowRunRecord,
				declareIncidentRecord,
				pauseWorkPoolRecord,
				resumeWorkPoolRecord,
				slaViolationRecord,
				sendEmailNotificationRecord,
				sendPrefectNotificationRecord,
				archiveFlowRecord,
				unarchiveFlowRecord,
				sendSlackMessageRecord,
				sendTeamsMessageRecord,
				sendRunNotificationsRecord,
			]),
		)
		.nullish(),
	labels: z
		.record(
			z.string(),
			z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
		)
		.nullable()
		.nullish(),
	tags: z.array(z.string().nullable()).nullish(),
	severity: z.string().nullish(),
	type: z.string().nullish(),
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account: z.string().nullish(),
	workspace: z.string().nullable().nullish(),
	actor: actorReferenceRecord.nullable().nullish(),
});
const timeToCompletionSlaInput = z.strictObject({
	name: z.string().describe('The name of this SLA'),
	severity: z
		.enum(['minor', 'low', 'moderate', 'high', 'critical'])
		.optional()
		.describe('The severity of the SLA'),
	enabled: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether this SLA will be evaluated'),
	owner_resource: z
		.string()
		.nullable()
		.optional()
		.describe('The resource that owns this SLA'),
	duration: z
		.number()
		.int()
		.describe(
			'The maximum flow run duration in seconds allowed before the SLA is violated.',
		),
});
const frequencySlaInput = z.strictObject({
	name: z.string().describe('The name of this SLA'),
	severity: z
		.enum(['minor', 'low', 'moderate', 'high', 'critical'])
		.optional()
		.describe('The severity of the SLA'),
	enabled: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether this SLA will be evaluated'),
	owner_resource: z
		.string()
		.nullable()
		.optional()
		.describe('The resource that owns this SLA'),
	stale_after: z
		.union([z.number(), z.string()])
		.describe('The amount of time after a flow run is considered stale.'),
});
const freshnessSlaInput = z.strictObject({
	name: z.string().describe('The name of this SLA'),
	severity: z
		.enum(['minor', 'low', 'moderate', 'high', 'critical'])
		.optional()
		.describe('The severity of the SLA'),
	enabled: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether this SLA will be evaluated'),
	owner_resource: z
		.string()
		.nullable()
		.optional()
		.describe('The resource that owns this SLA'),
	within: z
		.union([z.number(), z.string()])
		.describe('The amount of time after a flow run is considered stale.'),
	resource_match: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.describe('The resource to match for this SLA'),
	expected_event: z
		.string()
		.describe(
			'The event that is expected to occur within the specified time window.',
		),
});
const latenessSlaInput = z.strictObject({
	name: z.string().describe('The name of this SLA'),
	severity: z
		.enum(['minor', 'low', 'moderate', 'high', 'critical'])
		.optional()
		.describe('The severity of the SLA'),
	enabled: z
		.boolean()
		.nullable()
		.optional()
		.describe('Whether this SLA will be evaluated'),
	owner_resource: z
		.string()
		.nullable()
		.optional()
		.describe('The resource that owns this SLA'),
	within: z
		.union([z.number(), z.string()])
		.describe('The amount of time after a flow run is considered late.'),
});
const aPIKeyRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	actor_id: anyId.nullish(),
	name: z.string().nullish(),
	expiration: z.string().nullable().nullish(),
	hash: z.string().nullish(),
	masked_key: z.string().nullable().nullish(),
});
const botPartialRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	actor_id: anyId.nullish(),
	account_id: anyId.nullish(),
	name: z.string().nullish(),
	api_key: aPIKeyRecord.nullish(),
});
const webhookReadRecord = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	service_account_id: anyId.nullable().nullish(),
	template: z.string().nullish(),
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	account: z.string().nullish(),
	workspace: z.string().nullable().nullish(),
	slug: z.string().nullish(),
	service_account: botPartialRecord.nullable().nullish(),
});
const eventOccurredFilterInput = z.strictObject({
	since: dateTime
		.optional()
		.describe('Only include events after this time (inclusive)'),
	until: dateTime
		.optional()
		.describe('Only include events prior to this time (inclusive)'),
});
const eventNameFilterInput = z.strictObject({
	prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include events matching one of these prefixes'),
	exclude_prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Exclude events matching one of these prefixes'),
	name: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include events matching one of these names exactly'),
	exclude_name: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Exclude events matching one of these names exactly'),
});
const eventResourceFilterInput = z.strictObject({
	id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Only include events for resources with these IDs'),
	id_prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include events for resources with IDs starting with these prefixes.',
		),
	labels: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullable()
		.optional()
		.describe('Only include events for resources with these labels'),
	distinct: z
		.boolean()
		.optional()
		.describe('Only include events for distinct resources'),
});
// Open JSON in resources_in_roles: the API leaves the shape to the customer or does not document it.
const eventRelatedFilterInput = z.strictObject({
	id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Only include events for related resources with these IDs'),
	role: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include events for related resources in these roles'),
	resources_in_roles: z
		.array(z.array(z.json()).min(2).max(2))
		.nullable()
		.optional()
		.describe(
			'Only include events with specific related resources in specific roles',
		),
	labels: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullable()
		.optional()
		.describe('Only include events for related resources with these labels'),
	exclude_id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Exclude events related to any resource with these IDs'),
});
const eventAnyResourceFilterInput = z.strictObject({
	id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Only include events for resources with these IDs'),
	id_prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include events for resources with IDs starting with these prefixes',
		),
	labels: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullable()
		.optional()
		.describe('Only include events for related resources with these labels'),
});
const eventScopeFilterInput = z.strictObject({
	account: z
		.string()
		.nullable()
		.optional()
		.describe('Only include events for this account'),
	workspace: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include events for these workspaces'),
});
const eventIDFilterInput = z.strictObject({
	id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Only include events with one of these IDs'),
});
const eventTextFilterInput = z.strictObject({
	query: z.string().describe('Text search query string'),
});
const eventFilterInput = z.strictObject({
	occurred: eventOccurredFilterInput
		.optional()
		.describe('Filter criteria for when the events occurred'),
	event: eventNameFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for the event name'),
	resource: eventResourceFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for the resource of the event'),
	related: z
		.union([eventRelatedFilterInput, z.array(eventRelatedFilterInput)])
		.nullable()
		.optional()
		.describe('Filter criteria for the related resources of the event'),
	any_resource: z
		.union([eventAnyResourceFilterInput, z.array(eventAnyResourceFilterInput)])
		.nullable()
		.optional()
		.describe('Filter criteria for any resource involved in the event'),
	scope: eventScopeFilterInput
		.optional()
		.describe("Filter criteria for the events' workspace"),
	id: eventIDFilterInput
		.optional()
		.describe("Filter criteria for the events' ID"),
	text: eventTextFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for text search across event content'),
	order: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe('The order to return filtered events'),
	limit: z
		.number()
		.int()
		.min(0.0)
		.max(200.0)
		.nullable()
		.optional()
		.describe('The maximum number of events to return'),
	offset: z
		.number()
		.int()
		.min(0.0)
		.max(5000.0)
		.nullable()
		.optional()
		.describe('The number of events to skip'),
});
// Open JSON in payload: the API leaves the shape to the customer or does not document it.
const receivedEventRecord = z.looseObject({
	occurred: z.string().nullish(),
	event: z.string().nullish(),
	resource: z.record(z.string(), z.string()).nullish(),
	related: z.array(z.record(z.string(), z.string())).nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	id: anyId.nullish(),
	follows: z.string().nullable().nullish(),
	account: z.string().nullish(),
	workspace: z.string().nullable().nullish(),
	received: z.string().nullish(),
});
const eventCountRecord = z.looseObject({
	value: z.string().nullish(),
	label: z.string().nullish(),
	count: z.union([z.number(), z.string()]).nullish(),
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
});
// Open JSON in payload: the API leaves the shape to the customer or does not document it.
const eventInput = z.strictObject({
	occurred: dateTime.describe(
		"When the event happened from the sender's perspective",
	),
	event: z.string().describe('The name of the event that happened'),
	resource: z
		.record(z.string(), z.string())
		.describe('The primary Resource this event concerns'),
	related: z
		.array(z.record(z.string(), z.string()))
		.optional()
		.describe('A list of additional Resources involved in this event'),
	payload: z
		.record(z.string(), z.json())
		.optional()
		.describe('An open-ended set of data describing what happened'),
	id: identifier.describe('The client-provided identifier of this event'),
	follows: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The ID of an event that is known to have occurred prior to this one. If set, this may be used to establish a more precise ordering of causally-related events when they occur close enough together in time that the system may receive them out-of-order.',
		),
});
const tagRecord = z.looseObject({
	name: z.string().nullish(),
	first_seen: z.string().nullish(),
	last_seen: z.string().nullish(),
});
const lineageResourceOccurredFilterInput = z.strictObject({
	since: dateTime.optional(),
	until: dateTime
		.optional()
		.describe('Only include events prior to this time (inclusive)'),
});
const eventLineageFilterInput = z.strictObject({
	id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Only include events for resources with these IDs'),
	id_prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Only include events for resources with IDs starting with these prefixes',
		),
	labels: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullable()
		.optional()
		.describe('Only include events for related resources with these labels'),
	exclude_id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Exclude events for resources with these IDs'),
	exclude_id_prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'Exclude events for resources with IDs starting with these prefixes',
		),
	occurred: lineageResourceOccurredFilterInput
		.optional()
		.describe(
			'Filter criteria for when events related to matching resources occurred',
		),
	limit: z
		.number()
		.int()
		.min(0.0)
		.max(200.0)
		.nullable()
		.optional()
		.describe('The maximum number of events to return'),
	offset: z
		.number()
		.int()
		.min(0.0)
		.max(5000.0)
		.nullable()
		.optional()
		.describe('The number of events to skip'),
	order: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe('The order to return filtered resources'),
	scope: eventScopeFilterInput
		.optional()
		.describe("Filter criteria for the events' workspace"),
	group_level: z
		.number()
		.int()
		.min(1.0)
		.nullable()
		.optional()
		.describe('The number of levels to group by'),
});
const assetPropertiesRecord = z.looseObject({
	name: z.string().nullish(),
	url: z.string().nullish(),
	description: z.string().nullish(),
	owners: z.array(z.string().nullable()).nullish(),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const latestReferenceRecord = z.looseObject({
	event_id: anyId.nullable().nullish(),
	occurred: z.string().nullable().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
	originating_workspace_id: anyId.nullable().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const latestMaterializationRecord = z.looseObject({
	event_id: anyId.nullable().nullish(),
	occurred: z.string().nullable().nullish(),
	flow_run_id: anyId.nullable().nullish(),
	task_run_id: anyId.nullable().nullish(),
	originating_workspace_id: anyId.nullable().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	by_tools: z.array(z.string().nullable()).nullish(),
	status: z.string().nullable().nullish(),
});
const assetCatalogItemRecord = z.looseObject({
	key: z.string().nullish(),
	properties: assetPropertiesRecord.nullish(),
	last_seen: z.string().nullish(),
	latest_reference: latestReferenceRecord.nullish(),
	latest_materialization: latestMaterializationRecord.nullish(),
});
const assetKeyFilterInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include assets with these exact keys'),
	prefix: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include assets with keys starting with these prefixes'),
	search: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include assets with keys containing these substrings'),
});
const assetOccurredFilterInput = z.strictObject({
	since: dateTime
		.nullable()
		.optional()
		.describe('Only include assets seen after this time (inclusive)'),
	until: dateTime
		.nullable()
		.optional()
		.describe('Only include assets seen before this time (inclusive)'),
});
// Open JSON in resources_in_roles: the API leaves the shape to the customer or does not document it.
const assetRelatedFilterInput = z.strictObject({
	id: z
		.array(identifier)
		.nullable()
		.optional()
		.describe('Only include assets with related resources matching these IDs'),
	role: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('Only include assets with related resources in these roles'),
	resources_in_roles: z
		.array(z.array(z.json()).min(2).max(2))
		.nullable()
		.optional()
		.describe(
			'Only include assets with specific related resources in specific roles',
		),
	labels: z
		.record(z.string(), z.union([z.string(), z.array(z.string())]))
		.nullable()
		.optional()
		.describe(
			'Only include assets with related resources matching these labels',
		),
});
const assetFilterInput = z.strictObject({
	key: assetKeyFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for asset keys'),
	occurred: assetOccurredFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for asset activity timestamps'),
	related: assetRelatedFilterInput
		.nullable()
		.optional()
		.describe('Filter criteria for related resources from asset events'),
});
const assetDependencyRecord = z.looseObject({
	upstream: z.string().nullish(),
	downstream: z.string().nullish(),
	occurred: z.string().nullish(),
	status: z.string().nullish(),
});
const assetGraphDependencyRecord = z.looseObject({
	upstream_asset_key: z.string().nullish(),
	downstream_asset_key: z.string().nullish(),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const materializationEventRecord = z.looseObject({
	asset_key: z.string().nullish(),
	occurred: z.string().nullish(),
	status: z.string().nullish(),
	task_run_id: anyId.nullish(),
	flow_run_id: anyId.nullable().nullish(),
	event_id: anyId.nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	description: z.string().nullish(),
	owners: z.array(z.string().nullable()).nullish(),
	upstream_assets: z.array(z.string().nullable()).nullish(),
	by_tools: z.array(z.string().nullable()).nullish(),
	originating_workspace_id: anyId.nullable().nullish(),
});
const variableFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of variable ids to include'),
});
const variableFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of variables names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A string to match variable names against. This can include SQL wildcard characters like `%` and `_`.',
		),
});
const variableFilterValueInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of variables value to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A string to match variable value against. This can include SQL wildcard characters like `%` and `_`.',
		),
});
const variableFilterTagsInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Variables will be returned only if their tags are a superset of the list',
		),
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Variables will be returned if their tags contain any of the tags in the list',
		),
	not_any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of tags. Variables will be excluded if their tags contain any of the tags in the list',
		),
	is_null_: z
		.boolean()
		.nullable()
		.optional()
		.describe('If true, only include Variables without tags'),
});
const variableFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: variableFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Variable.id`'),
	name: variableFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Variable.name`'),
	value: variableFilterValueInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Variable.value`'),
	tags: variableFilterTagsInput
		.nullable()
		.optional()
		.describe('Filter criteria for `Variable.tags`'),
});
// Open JSON: the API leaves the shape to the customer or does not document it.
const variableRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	value: z
		.union([
			z.string(),
			z.union([z.number(), z.string()]),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		])
		.nullable()
		.nullish(),
	tags: z.array(z.string().nullable()).nullish(),
});
const concurrencyLimitRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	tag: z.string().nullish(),
	concurrency_limit: z.union([z.number(), z.string()]).nullish(),
	active_slots: z.array(z.string().nullable()).nullish(),
});
const blockTypeFilterNameInput = z.strictObject({
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			"A case-insensitive partial match. For example, passing 'marvin' will match 'marvin', 'sad-Marvin', and 'marvin-robot'.",
		),
});
const blockTypeFilterSlugInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of slugs to match'),
});
const blockTypeFilterInput = z.strictObject({
	name: blockTypeFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockType.name`'),
	slug: blockTypeFilterSlugInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockType.slug`'),
});
const blockSchemaFilterBlockTypeIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of block type ids to include'),
});
const blockSchemaFilterCapabilitiesInput = z.strictObject({
	all_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe(
			'A list of block capabilities. Block entities will be returned only if an associated block schema has a superset of the defined capabilities.',
		),
});
const blockSchemaFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of IDs to include'),
});
const blockSchemaFilterVersionInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of block schema versions.'),
});
const blockSchemaFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	block_type_id: blockSchemaFilterBlockTypeIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockSchema.block_type_id`'),
	block_capabilities: blockSchemaFilterCapabilitiesInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockSchema.capabilities`'),
	id: blockSchemaFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockSchema.id`'),
	version: blockSchemaFilterVersionInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockSchema.version`'),
});
const blockTypeRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	logo_url: z.string().nullable().nullish(),
	documentation_url: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	code_example: z.string().nullable().nullish(),
	is_protected: z.boolean().nullish(),
});
// Open JSON in fields: the API leaves the shape to the customer or does not document it.
const blockSchemaRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	checksum: z.string().nullish(),
	fields: z.record(z.string(), z.json()).nullish(),
	block_type_id: anyId.nullable().nullish(),
	block_type: blockTypeRecord.nullable().nullish(),
	capabilities: z.array(z.string().nullable()).nullish(),
	version: z.string().nullish(),
});
const blockDocumentFilterIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of block ids to include'),
});
const blockDocumentFilterIsAnonymousInput = z.strictObject({
	eq_: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Filter block documents for only those that are or are not anonymous.',
		),
});
const blockDocumentFilterBlockTypeIdInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of block type ids to include'),
});
const blockDocumentFilterNameInput = z.strictObject({
	any_: z
		.array(z.string())
		.nullable()
		.optional()
		.describe('A list of block names to include'),
	like_: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A string to match block names against. This can include SQL wildcard characters like `%` and `_`.',
		),
});
const blockDocumentFilterInput = z.strictObject({
	operator: z
		.enum(['and_', 'or_'])
		.optional()
		.describe("Operator for combining filter criteria. Defaults to 'and_'."),
	id: blockDocumentFilterIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockDocument.id`'),
	is_anonymous: blockDocumentFilterIsAnonymousInput
		.nullable()
		.optional()
		.describe(
			'Filter criteria for `BlockDocument.is_anonymous`. Defaults to excluding anonymous blocks.',
		),
	block_type_id: blockDocumentFilterBlockTypeIdInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockDocument.block_type_id`'),
	name: blockDocumentFilterNameInput
		.nullable()
		.optional()
		.describe('Filter criteria for `BlockDocument.name`'),
});
// Open JSON in data: the API leaves the shape to the customer or does not document it.
const blockDocumentRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullable().nullish(),
	data: z.record(z.string(), z.json()).nullish(),
	block_schema_id: anyId.nullish(),
	block_schema: blockSchemaRecord.nullable().nullish(),
	block_type_id: anyId.nullish(),
	block_type_name: z.string().nullable().nullish(),
	block_type: blockTypeRecord.nullable().nullish(),
	block_document_references: z
		.record(z.string(), z.record(z.string(), z.json()))
		.nullish(),
	is_anonymous: z.boolean().nullish(),
});
const replaceBlockDocumentAccessInput = z.strictObject({
	manage_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `manage` access to.'),
	view_actor_ids: z
		.array(z.union([z.string(), z.literal('*')]))
		.describe('The list of actor IDs to grant `view` access to.'),
	manage_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `manage` access to.'),
	view_team_ids: z
		.array(z.string())
		.optional()
		.describe('The list of team IDs to grant `view` access to.'),
});
// Open JSON in value: the API leaves the shape to the customer or does not document it.
const savedSearchFilterRecord = z.looseObject({
	object: z.string().nullish(),
	property: z.string().nullish(),
	type: z.string().nullish(),
	operation: z.string().nullish(),
	value: z.json().nullish(),
});
const savedSearchRecord = z.looseObject({
	id: anyId.nullish(),
	created: z.string().nullable().nullish(),
	updated: z.string().nullable().nullish(),
	name: z.string().nullish(),
	filters: z.array(savedSearchFilterRecord).nullish(),
});
// Open JSON in value: the API leaves the shape to the customer or does not document it.
const savedSearchFilterInput = z.strictObject({
	object: z.string().describe('The object over which to filter.'),
	property: z
		.string()
		.describe('The property of the object on which to filter.'),
	type: z.string().describe('The type of the property.'),
	operation: z
		.string()
		.describe('The operator to apply to the object. For example, `equals`.'),
	value: z.json().describe('A JSON-compatible value for the filter.'),
});
const publicationResponseRecord = z.looseObject({
	id: anyId.nullish(),
	account_id: anyId.nullish(),
	workspace_id: anyId.nullish(),
	enabled: z.boolean().nullish(),
	event: z.array(z.string().nullable()).nullish(),
	resource: z
		.array(
			z.record(
				z.string(),
				z.union([z.string(), z.array(z.string().nullable())]),
			),
		)
		.nullish(),
	related: z
		.array(
			z.record(
				z.string(),
				z.union([z.string(), z.array(z.string().nullable())]),
			),
		)
		.nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	subscriber_count: z.union([z.number(), z.string()]).nullish(),
});
const publicationSubscriberRecord = z.looseObject({
	workspace_id: anyId.nullish(),
	subscription_id: anyId.nullish(),
	enabled: z.boolean().nullish(),
});
const subscriptionResponseRecord = z.looseObject({
	id: anyId.nullish(),
	account_id: anyId.nullish(),
	workspace_id: anyId.nullish(),
	publication_id: anyId.nullish(),
	enabled: z.boolean().nullish(),
	event: z.array(z.string().nullable()).nullish(),
	resource: z
		.array(
			z.record(
				z.string(),
				z.union([z.string(), z.array(z.string().nullable())]),
			),
		)
		.nullish(),
	related: z
		.array(
			z.record(
				z.string(),
				z.union([z.string(), z.array(z.string().nullable())]),
			),
		)
		.nullish(),
	created: z.string().nullish(),
	updated: z.string().nullish(),
	publication_enabled: z.boolean().nullable().nullish(),
	publication_exists: z.boolean().nullish(),
});
const agentSessionCriteriaInput = z.strictObject({
	session_ids: z.array(z.string()).max(200).nullable().optional(),
	flow_ids: z.array(z.string()).max(200).nullable().optional(),
	flow_run_ids: z.array(z.string()).max(200).nullable().optional(),
	execution_plan_version_ids: z
		.array(z.string())
		.max(200)
		.nullable()
		.optional(),
	activation_ids: z.array(z.string()).max(200).nullable().optional(),
	execution_ids: z.array(z.string()).max(200).nullable().optional(),
	node_ids: z.array(z.string()).max(200).nullable().optional(),
	created_after: dateTime.nullable().optional(),
	created_before: dateTime.nullable().optional(),
});
const agentInvocationRecord = z.looseObject({
	flow_id: anyId.nullish(),
	flow_run_id: anyId.nullish(),
	node_id: anyId.nullish(),
	activation_id: anyId.nullish(),
	task_run_id: anyId.nullish(),
	execution_plan_version_id: anyId.nullish(),
	snapshot_id: anyId.nullish(),
});
const agentExecutionRecord = z.looseObject({
	id: anyId.nullish(),
	attempt_ordinal: z.union([z.number(), z.string()]).nullish(),
	invocation: agentInvocationRecord.nullish(),
});
const agentSessionRecord = z.looseObject({
	id: anyId.nullish(),
	created_at: z.string().nullish(),
	origin: z.string().nullish(),
	execution: agentExecutionRecord.nullish(),
});
const agentSessionAdditionalQuantitiesRecord = z.looseObject({
	cache_read_input_tokens: tokenQuantityRecord.nullish(),
	cache_creation_input_tokens: tokenQuantityRecord.nullish(),
});
const agentSessionUsageRecord = z.looseObject({
	input_tokens: tokenQuantityRecord.nullish(),
	output_tokens: tokenQuantityRecord.nullish(),
	tool_call_count: tokenQuantityRecord.nullish(),
	additional_quantities: agentSessionAdditionalQuantitiesRecord.nullish(),
});
// Open JSON in details: the API leaves the shape to the customer or does not document it.
const agentSessionCollectionStateRecord = z.looseObject({
	status: z.string().nullish(),
	details: z.array(z.record(z.string(), z.json())).nullish(),
});
const agentSessionExecutionRecord = z.looseObject({
	id: anyId.nullish(),
	status: z.string().nullish(),
});
const agentRecordReferenceRecord = z.looseObject({
	record_id: anyId.nullish(),
	revision_id: anyId.nullish(),
});
const agentOperationSourcesRecord = z.looseObject({
	start: agentRecordReferenceRecord.nullish(),
	completion: agentRecordReferenceRecord.nullish(),
});
// Open JSON in resource, scope, operation: the API leaves the shape to the customer or does not document it.
const agentOperationActivityRecord = z.looseObject({
	id: anyId.nullish(),
	source_id: anyId.nullish(),
	content: z.string().nullish(),
	kind: z.string().nullish(),
	resource: z.record(z.string(), z.json()).nullish(),
	resource_schema_url: z.string().nullable().nullish(),
	scope: z.record(z.string(), z.json()).nullish(),
	scope_schema_url: z.string().nullable().nullish(),
	context_source: agentRecordReferenceRecord.nullish(),
	sources: agentOperationSourcesRecord.nullish(),
	operation: z.record(z.string(), z.json()).nullish(),
});
// Open JSON in observation: the API leaves the shape to the customer or does not document it.
const agentObservationActivityRecord = z.looseObject({
	id: anyId.nullish(),
	source_id: anyId.nullish(),
	content: z.string().nullish(),
	kind: z.string().nullish(),
	record: agentRecordReferenceRecord.nullish(),
	observation: z.record(z.string(), z.json()).nullish(),
});
const fleetIntervalInput = z.strictObject({ start: dateTime, end: dateTime });
const executionPlanOutcomeInput = z.strictObject({
	node: z.string(),
	output: z.string(),
});
const executionPlanRunCriteriaInput = z.strictObject({
	workflow_ids: z.array(z.string()).max(200),
	workflow_version_ids: z.array(z.string()).max(200).nullable().optional(),
	state_types: z
		.array(
			z.enum([
				'SCHEDULED',
				'PENDING',
				'RUNNING',
				'COMPLETED',
				'FAILED',
				'CANCELLED',
				'CRASHED',
				'PAUSED',
				'CANCELLING',
			]),
		)
		.max(200)
		.nullable()
		.optional(),
	outcomes: z.array(executionPlanOutcomeInput).max(200).nullable().optional(),
});
const fleetIntervalRecord = z.looseObject({
	start: z.string().nullish(),
	end: z.string().nullish(),
});
const fleetOmittedIntervalRecord = z.looseObject({
	range: fleetIntervalRecord.nullish(),
	reason: z.string().nullish(),
});
const fleetFreshnessRecord = z.looseObject({
	evaluated_at: z.string().nullish(),
	last_publication_at: z.string().nullable().nullish(),
	known_backlog: z.boolean().nullable().nullish(),
});
const fleetCoverageRecord = z.looseObject({
	status: z.string().nullish(),
	reasons: z.array(z.string().nullable()).nullish(),
});
const fleetContextRecord = z.looseObject({
	requested_range: fleetIntervalRecord.nullish(),
	effective_range: fleetIntervalRecord.nullable().nullish(),
	omitted_intervals: z.array(fleetOmittedIntervalRecord).nullish(),
	time_basis: z.string().nullish(),
	group_by: z.array(z.string().nullable()).nullish(),
	freshness: fleetFreshnessRecord.nullish(),
	coverage: fleetCoverageRecord.nullish(),
	provisional: z.boolean().nullish(),
});
const executionPlanRunRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
	workflow_id: anyId.nullish(),
	workflow_version_id: anyId.nullish(),
	snapshot_id: anyId.nullish(),
	start_kind: z.string().nullable().nullish(),
	state_type: z.string().nullable().nullish(),
	state_name: z.string().nullable().nullish(),
	created: z.string().nullish(),
	expected_start_time: z.string().nullish(),
	start_time: z.string().nullable().nullish(),
	end_time: z.string().nullable().nullish(),
	total_run_time: z.union([z.number(), z.string()]).nullish(),
});
export const prefectEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.update': z.strictObject({
		body: z
			.strictObject({
				name: z.string().nullable().optional().describe('The account name.'),
				handle: z
					.string()
					.nullable()
					.optional()
					.describe(
						'A unique identifier for the account containing only lowercase letters, numbers, and dashes.',
					),
				location: z
					.string()
					.nullable()
					.optional()
					.describe(
						'An optional physical location for the account, e.g. Washington, D.C.',
					),
				link: z
					.string()
					.nullable()
					.optional()
					.describe(
						'An optional for an external url associated with the account, e.g. https://prefect.io/.',
					),
				auth_expiration_seconds: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'The number of seconds a user should be considered to be authenticated against this Account.',
					),
				billing_email: z
					.string()
					.nullable()
					.optional()
					.describe("Billing email to apply to the account's stripe customer."),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'account.getSettings': z.strictObject({}),
	'account.updateSettings': z.strictObject({
		body: z
			.strictObject({
				allow_public_workspaces: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether or not this account allows public workspaces.'),
				ai_log_summaries: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether to use AI to generate log summaries.'),
				managed_execution: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether to enable the use of managed work pools'),
				enforce_ip_allowlist: z
					.boolean()
					.nullable()
					.optional()
					.describe("Whether to enforce account's IP allowlist."),
				enforce_webhook_authentication: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether to enforce webhook authentication.'),
				enforce_vpce_binding: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						"Whether to enforce that requests over PrivateLink present a vpce-id in the account's trusted_vpce_ids.",
					),
				trusted_vpce_ids: z
					.array(z.string())
					.nullable()
					.optional()
					.describe(
						'AWS VPC endpoint IDs trusted to authenticate as this account over PrivateLink. Replaces the existing set when provided.',
					),
				self_healing_enabled: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						'Whether to automatically create managed automations for new workspaces.',
					),
				scim_role_sync_enabled: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						"Whether SCIM directory sync may set and update members' account roles from the identity provider's role assignments.",
					),
				default_result_storage: accountDefaultResultStorageInput
					.nullable()
					.optional()
					.describe(
						"The account-owned template to use when materializing the account's default result storage into inheriting workspaces.",
					),
				allow_chat_app_actions: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						'Whether people may act in Prefect from a chat app such as Slack or Teams. Send null to unset it, so that actions are allowed unless the account enforces an IP allowlist or a private endpoint.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			)
			.refine(
				(body) => !masked(body),
				'Asterisks are not a secret. Give the real value.',
			),
	}),
	'account.listDomains': z.strictObject({}),
	'account.replaceDomains': z.strictObject({
		body: z.strictObject({ domain_names: z.array(z.string()) }),
	}),
	'account.getUsageLimits': z.strictObject({}),
	'account.getUsage': z.strictObject({}),
	'rateLimits.getStatus': z.strictObject({}),
	'rateLimits.getUsage': z.strictObject({
		since: dateTime.optional().describe('The start date of the usage period'),
		until: dateTime.optional().describe('The end date of the usage period'),
		keys: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('The keys to query usage for'),
	}),
	'rateLimits.getApiUsage': z.strictObject({
		since: dateTime.describe('Start time of the usage period (inclusive)'),
		until: dateTime.describe('End time of the usage period (inclusive)'),
		group_by: z
			.string()
			.describe(
				'The dimension to group usage by (e.g., workspace_id, api_key_name)',
			),
		workspace_id: identifier
			.nullable()
			.optional()
			.describe('Filter by workspace ID'),
		api_key_name: z
			.string()
			.nullable()
			.optional()
			.describe('Filter by API key name'),
		actor_name: z
			.string()
			.nullable()
			.optional()
			.describe('Filter by actor name'),
	}),
	'rateLimits.getEventUsage': z.strictObject({
		since: dateTime.describe('Start time of the usage period (inclusive)'),
		until: dateTime.describe('End time of the usage period (inclusive)'),
		group_by: z
			.string()
			.describe(
				'The dimension to group usage by (e.g., workspace_id, event_name)',
			),
		workspace_id: identifier
			.nullable()
			.optional()
			.describe('Filter by workspace ID'),
		api_key_name: z
			.string()
			.nullable()
			.optional()
			.describe('Filter by API key name'),
		actor_name: z
			.string()
			.nullable()
			.optional()
			.describe('Filter by actor name'),
	}),
	'rateLimits.listAllocations': z.strictObject({}),
	'rateLimits.saveAllocations': z.strictObject({
		body: z.strictObject({
			allocations: z
				.array(workspaceRateLimitAllocationEntryInput)
				.describe(
					'List of workspace allocations. Workspaces not in this list will have their allocations removed.',
				),
		}),
	}),
	'billing.get': z.strictObject({}),
	'billing.getRestrictions': z.strictObject({}),
	'billing.getAlertThresholds': z.strictObject({
		alert_kind: z
			.enum(['credit_balance', 'subscription_cost'])
			.optional()
			.describe("Which alert's thresholds to read."),
	}),
	'billing.saveAlertThresholds': z.strictObject({
		body: z.strictObject({
			alert_kind: z
				.enum(['credit_balance', 'subscription_cost'])
				.optional()
				.describe(
					'Which alert these thresholds drive. `credit_balance` amounts are credits; `subscription_cost` amounts are USD. Defaults to `credit_balance` when omitted.',
				),
			thresholds: z
				.array(z.number().gt(0.0).max(1000000000.0))
				.describe(
					'Amounts that each trigger an alert. Each must be a positive, finite number, distinct, and at most 10 in all. An empty list clears every threshold.',
				),
		}),
	}),
	'billing.updateSlots': z.strictObject({
		body: z
			.strictObject({
				additional_workspace_slots: z
					.number()
					.int()
					.min(0.0)
					.nullable()
					.optional()
					.describe('The number of additional workspace slots to update to.'),
				additional_user_slots: z
					.number()
					.int()
					.min(0.0)
					.nullable()
					.optional()
					.describe('The number of additional user slots to update to.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'teams.list': z.strictObject({
		body: z
			.strictObject({
				teams: teamFilterInput.optional(),
				users: userFilterInput.optional(),
				bots: botFilterInput.optional(),
				sort: z
					.enum(['NAME_ASC', 'NAME_DESC', 'CREATED_ASC', 'CREATED_DESC'])
					.nullable()
					.optional(),
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
			})
			.optional(),
	}),
	'teams.get': z.strictObject({ id: segment }),
	'teams.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the team.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('An optional description of the team.'),
		}),
	}),
	'teams.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().describe('The name of the team.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('An optional description of the team.'),
		}),
	}),
	'teams.remove': z.strictObject({ id: segment }),
	'teams.addMembers': z.strictObject({
		id: segment,
		body: z.strictObject({ members: z.array(teamMembershipCreateInput) }),
	}),
	'teams.removeMember': z.strictObject({ team_id: segment, actor_id: segment }),
	'members.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				account_memberships: accountMembershipFilterInput.nullable().optional(),
				sort: z
					.enum([
						'CREATED_ASC',
						'CREATED_DESC',
						'LAST_LOGIN_ASC',
						'LAST_LOGIN_DESC',
						'NAME_ASC',
						'NAME_DESC',
						'HANDLE_ASC',
						'HANDLE_DESC',
						'EMAIL_ASC',
						'EMAIL_DESC',
						'ACCOUNT_ROLE_NAME_ASC',
						'ACCOUNT_ROLE_NAME_DESC',
					])
					.nullable()
					.optional(),
				only_users: z.boolean().optional(),
				only_bots: z.boolean().optional(),
				active: z.boolean().nullable().optional(),
			})
			.optional(),
	}),
	'members.count': z.strictObject({
		body: z
			.strictObject({
				account_memberships: accountMembershipFilterInput.nullable().optional(),
				filter: accountMembershipFilterInput.nullable().optional(),
				only_users: z.boolean().optional(),
				only_bots: z.boolean().optional(),
				active: z.boolean().nullable().optional(),
			})
			.optional(),
	}),
	'members.get': z.strictObject({ id: segment }),
	'members.getByUser': z.strictObject({ user_id: segment }),
	'members.getByServiceAccount': z.strictObject({ bot_id: segment }),
	'members.updateRole': z.strictObject({
		id: segment,
		body: z.strictObject({
			account_role_id: identifier.describe(
				'The account role id. The account role defines permissions for the actor in this account.',
			),
		}),
	}),
	'members.setActive': z.strictObject({
		id: segment,
		body: z.strictObject({ active: z.boolean() }),
	}),
	'members.remove': z.strictObject({ id: segment }),
	'accountRoles.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				account_roles: accountRoleFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'accountRoles.get': z.strictObject({ id: segment }),
	'invitations.list': z.strictObject({
		body: z
			.strictObject({
				invitations: invitationFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
			})
			.optional(),
	}),
	'invitations.get': z.strictObject({ id: segment }),
	'invitations.create': z.strictObject({
		body: z.array(invitationCreateInput),
	}),
	'invitations.revoke': z.strictObject({ id: segment }),
	'serviceAccounts.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				service_accounts: botFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'serviceAccounts.get': z.strictObject({ id: segment }),
	'serviceAccounts.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the bot.'),
			api_key_expiration: dateTime
				.nullable()
				.optional()
				.describe(
					"The time at which bot's api key expires. If `None`, the api key will not expire.",
				),
			account_role_id: identifier
				.nullable()
				.optional()
				.describe(
					'The account role id to assign the bot. If `None` the bot will be assignedthe MEMBER role by `models.bots.create_bot`',
				),
		}),
	}),
	'serviceAccounts.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().nullable().optional().describe('The name of the bot.'),
				account_role_id: identifier
					.nullable()
					.optional()
					.describe('The account role id to assign the bot.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'serviceAccounts.remove': z.strictObject({ id: segment }),
	'serviceAccounts.rotateKey': z.strictObject({
		id: segment,
		body: botRotateAPIKeyInput.nullable().optional(),
	}),
	'serviceAccounts.listKeys': z.strictObject({ id: segment }),
	'serviceAccounts.removeKey': z.strictObject({
		id: segment,
		api_key_id: segment,
	}),
	'workspaces.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				workspaces: workspaceFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'workspaces.get': z.strictObject({}),
	'workspaces.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The workspace name'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A description of the workspace'),
			handle: z.string().describe('A unique handle for the workspace'),
		}),
	}),
	'workspaces.update': z.strictObject({
		body: z
			.strictObject({
				name: z.string().nullable().optional().describe('The workspace name'),
				handle: z
					.string()
					.nullable()
					.optional()
					.describe('A unique handle for the workspace'),
				description: z
					.string()
					.nullable()
					.optional()
					.describe('A description of the workspace'),
				default_workspace_role_id: identifier
					.nullable()
					.optional()
					.describe('The default workspace role id.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workspaces.getSettings': z.strictObject({}),
	'workspaces.updateSettings': z.strictObject({
		body: z
			.strictObject({
				inherit_default_result_storage: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						'Whether the workspace should inherit its default result storage from the account.',
					),
				default_result_storage_block_id: identifier
					.nullable()
					.optional()
					.describe(
						"The block document ID of the workspace's default result storage block.",
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workspaceRoles.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				workspace_roles: workspaceRoleFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'workspaceRoles.get': z.strictObject({ id: segment }),
	'workspaceRoles.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The workspace role name'),
			description: z
				.string()
				.optional()
				.describe('A short description of the role.'),
			scopes: z
				.array(z.string())
				.optional()
				.describe("The workspace role's scopes."),
			inherited_role_id: identifier
				.nullable()
				.optional()
				.describe(
					'An optional built-in workspace role id from which this workspace role inherits.',
				),
		}),
	}),
	'workspaceRoles.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z
					.string()
					.nullable()
					.optional()
					.describe('The workspace role name.'),
				description: z
					.string()
					.nullable()
					.optional()
					.describe('A short description of the role.'),
				scopes: z
					.array(z.string())
					.optional()
					.describe("The workspace role's scopes."),
				inherited_role_id: identifier
					.nullable()
					.optional()
					.describe(
						'An optional built-in workspace role id from which this workspace role inherits.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workspaceRoles.remove': z.strictObject({ id: segment }),
	'workspaceRoles.listScopes': z.strictObject({}),
	'access.listUsers': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				workspace_accesses: workspaceActorAccessFilterInput
					.nullable()
					.optional(),
				users: userFilterInput.nullable().optional(),
				sort: z
					.enum([
						'CREATED_ASC',
						'CREATED_DESC',
						'NAME_ASC',
						'NAME_DESC',
						'EMAIL_ASC',
						'EMAIL_DESC',
						'HANDLE_ASC',
						'HANDLE_DESC',
					])
					.nullable()
					.optional(),
			})
			.optional(),
	}),
	'access.saveUser': z.strictObject({
		body: z.union([
			workspaceUserAccessCreateInput,
			z.array(workspaceUserAccessCreateInput),
		]),
	}),
	'access.removeUser': z.strictObject({ id: segment }),
	'access.listServiceAccounts': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
				workspace_accesses: workspaceActorAccessFilterInput
					.nullable()
					.optional(),
				bots: botFilterInput.nullable().optional(),
				sort: z
					.enum([
						'CREATED_ASC',
						'CREATED_DESC',
						'BOT_NAME_ASC',
						'BOT_NAME_DESC',
					])
					.nullable()
					.optional(),
			})
			.optional(),
	}),
	'access.saveServiceAccount': z.strictObject({
		body: z.union([
			workspaceBotAccessCreateInput,
			z.array(workspaceBotAccessCreateInput),
		]),
	}),
	'access.removeServiceAccount': z.strictObject({ id: segment }),
	'access.listTeams': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe('Default 200.'),
				offset: z.number().int().min(0.0).optional(),
			})
			.optional(),
	}),
	'access.saveTeams': z.strictObject({
		body: z.array(workspaceTeamAccessCreateInput),
	}),
	'access.removeTeam': z.strictObject({ team_id: segment }),
	'me.get': z.strictObject({}),
	'me.listAccounts': z.strictObject({}),
	'me.listWorkspaces': z.strictObject({}),
	'me.listScopes': z.strictObject({}),
	'flows.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
				sort: z
					.enum([
						'ID_DESC',
						'CREATED_DESC',
						'CREATED_ASC',
						'UPDATED_DESC',
						'UPDATED_ASC',
						'NAME_ASC',
						'NAME_DESC',
					])
					.optional()
					.describe('Defines flow sorting options.'),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'flows.count': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'flows.get': z.strictObject({ id: segment.describe('The flow id') }),
	'flows.getByName': z.strictObject({
		name: ownKey.describe('The name of the flow'),
	}),
	'flows.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the flow'),
			tags: z.array(z.string()).optional().describe('A list of flow tags'),
			labels: z
				.record(
					z.string(),
					z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
				)
				.nullable()
				.optional()
				.describe(
					'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
				),
		}),
	}),
	'flows.update': z.strictObject({
		id: segment.describe('The flow id'),
		body: z
			.strictObject({
				tags: z.array(z.string()).optional().describe('A list of flow tags'),
				labels: z
					.record(
						z.string(),
						z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
					)
					.nullable()
					.optional()
					.describe(
						'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'flows.archive': z.strictObject({ id: segment.describe('The flow id') }),
	'flows.unarchive': z.strictObject({ id: segment.describe('The flow id') }),
	'flows.remove': z.strictObject({ id: segment.describe('The flow id') }),
	'flows.archiveMany': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.describe('Filter to identify flows to archive'),
				limit: z
					.number()
					.int()
					.min(1.0)
					.max(50.0)
					.optional()
					.describe('Maximum number of flows to archive. Default 50.'),
			})
			.refine((body) => narrows(body['flows']), {
				message:
					'Name what to change: IDs, names, tags, a state or a real date range. Wildcards and exclusions alone match nearly everything.',
			}),
	}),
	'flows.unarchiveMany': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.describe(
					'Filter to identify flows to unarchive',
				),
				limit: z
					.number()
					.int()
					.min(1.0)
					.max(50.0)
					.optional()
					.describe('Maximum number of flows to unarchive. Default 50.'),
			})
			.refine((body) => narrows(body['flows']), {
				message:
					'Name what to change: IDs, names, tags, a state or a real date range. Wildcards and exclusions alone match nearly everything.',
			}),
	}),
	'flows.removeMany': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.describe('Filter to identify flows to delete'),
				limit: z
					.number()
					.int()
					.min(1.0)
					.max(50.0)
					.optional()
					.describe('Maximum number of flows to delete. Default 50.'),
			})
			.refine((body) => narrows(body['flows']), {
				message:
					'Name what to change: IDs, names, tags, a state or a real date range. Wildcards and exclusions alone match nearly everything.',
			}),
	}),
	'deployments.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
				sort: z
					.enum([
						'ID_DESC',
						'CREATED_DESC',
						'CREATED_ASC',
						'UPDATED_DESC',
						'UPDATED_ASC',
						'NAME_ASC',
						'NAME_DESC',
					])
					.optional()
					.describe('Defines deployment sorting options.'),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'deployments.count': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'deployments.get': z.strictObject({
		id: segment.describe('The deployment id'),
	}),
	'deployments.getByName': z.strictObject({
		flow_name: ownKey.describe('The name of the flow'),
		deployment_name: ownKey.describe('The name of the deployment'),
	}),
	// Open JSON in parameters, context, job_variables: the API leaves the shape to the customer or does not document it.
	'deployments.run': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z.strictObject({
			state: stateCreateInput
				.nullable()
				.optional()
				.describe('The state of the flow run to create'),
			name: z
				.string()
				.optional()
				.describe(
					'The name of the flow run. Defaults to a random slug if not specified.',
				),
			parameters: z.record(z.string(), z.json()).optional(),
			enforce_parameter_schema: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether or not to enforce the parameter schema on this run.',
				),
			context: z.record(z.string(), z.json()).optional(),
			infrastructure_document_id: identifier.nullable().optional(),
			empirical_policy: flowRunPolicyInput
				.optional()
				.describe('The empirical policy for the flow run.'),
			tags: z
				.array(z.string())
				.optional()
				.describe('A list of tags for the flow run.'),
			labels: z
				.record(
					z.string(),
					z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
				)
				.nullable()
				.optional()
				.describe(
					'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
				),
			idempotency_key: z
				.string()
				.nullable()
				.optional()
				.describe(
					'An optional idempotency key. If a flow run with the same idempotency key has already been created, the existing flow run will be returned.',
				),
			parent_task_run_id: identifier.nullable().optional(),
			work_queue_name: z.string().nullable().optional(),
			job_variables: z.record(z.string(), z.json()).nullable().optional(),
		}),
	}),
	'deployments.runMany': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z.array(deploymentFlowRunCreateInput).max(250),
	}),
	// Open JSON in parameter_openapi_schema, parameters, pull_steps, job_variables: the API leaves the shape to the customer or does not document it.
	'deployments.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the deployment.'),
			branch: z.string().nullable().optional(),
			base: z.string().nullable().optional(),
			root: z.string().nullable().optional(),
			version: z.string().nullable().optional(),
			version_info: versionInfoInput.nullable().optional(),
			flow_id: identifier.describe(
				'The ID of the flow associated with the deployment.',
			),
			paused: z
				.boolean()
				.optional()
				.describe('Whether or not the deployment is paused.'),
			disabled: z
				.boolean()
				.optional()
				.describe('Whether or not the deployment is disabled.'),
			pending_claim: pendingClaimPolicyInputInput
				.nullable()
				.optional()
				.describe('Pending-claim policy overrides for this deployment.'),
			schedules: z
				.array(deploymentScheduleCreateInput)
				.optional()
				.describe('A list of schedules for the deployment.'),
			concurrency_limit: z
				.number()
				.int()
				.gt(0.0)
				.nullable()
				.optional()
				.describe("The deployment's concurrency limit."),
			concurrency_options: concurrencyOptionsInput
				.nullable()
				.optional()
				.describe('Options for configuring deployment concurrency.'),
			global_concurrency_limit_id: identifier
				.nullable()
				.optional()
				.describe(
					'The ID of the global concurrency limit to apply to the deployment.',
				),
			enforce_parameter_schema: z
				.boolean()
				.optional()
				.describe(
					'Whether or not the deployment should enforce the parameter schema.',
				),
			parameter_openapi_schema: z
				.record(z.string(), z.json())
				.nullable()
				.optional()
				.describe('The parameter schema of the flow, including defaults.'),
			parameters: z
				.record(z.string(), z.json())
				.optional()
				.describe('Parameters for flow runs scheduled by the deployment.'),
			tags: z
				.array(z.string())
				.optional()
				.describe('A list of deployment tags.'),
			labels: z
				.record(
					z.string(),
					z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
				)
				.nullable()
				.optional()
				.describe(
					'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
				),
			pull_steps: z.array(z.record(z.string(), z.json())).nullable().optional(),
			manifest_path: z.string().nullable().optional(),
			work_queue_name: z.string().nullable().optional(),
			work_pool_name: z
				.string()
				.nullable()
				.optional()
				.describe("The name of the deployment's work pool."),
			storage_document_id: identifier.nullable().optional(),
			infrastructure_document_id: identifier.nullable().optional(),
			description: z.string().nullable().optional(),
			path: z.string().nullable().optional(),
			entrypoint: z.string().nullable().optional(),
			job_variables: z
				.record(z.string(), z.json())
				.optional()
				.describe("Overrides for the flow's infrastructure configuration."),
		}),
	}),
	// Open JSON in parameters, parameter_openapi_schema, pull_steps, job_variables: the API leaves the shape to the customer or does not document it.
	'deployments.update': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z
			.strictObject({
				version: z.string().nullable().optional(),
				version_info: versionInfoInput.nullable().optional(),
				description: z.string().nullable().optional(),
				paused: z
					.boolean()
					.optional()
					.describe('Whether or not the deployment is paused.'),
				pending_claim: pendingClaimPolicyInputInput
					.nullable()
					.optional()
					.describe('Pending-claim policy overrides for this deployment.'),
				schedules: z
					.array(deploymentScheduleUpdateInput)
					.optional()
					.describe('A list of schedule updates for the deployment.'),
				concurrency_limit: z
					.number()
					.int()
					.gt(0.0)
					.nullable()
					.optional()
					.describe("The deployment's concurrency limit."),
				concurrency_options: concurrencyOptionsInput
					.nullable()
					.optional()
					.describe('Options for configuring deployment concurrency.'),
				global_concurrency_limit_id: identifier
					.nullable()
					.optional()
					.describe(
						'The ID of the global concurrency limit to apply to the deployment.',
					),
				parameters: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe('Parameters for flow runs scheduled by the deployment.'),
				parameter_openapi_schema: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe('The parameter schema of the flow, including defaults.'),
				tags: z
					.array(z.string())
					.optional()
					.describe('A list of deployment tags.'),
				labels: z
					.record(
						z.string(),
						z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
					)
					.nullable()
					.optional()
					.describe(
						'A dictionary of key-value labels. Values can be strings, numbers, or booleans.',
					),
				pull_steps: z
					.array(z.record(z.string(), z.json()))
					.nullable()
					.optional(),
				work_queue_name: z.string().nullable().optional(),
				work_pool_name: z
					.string()
					.nullable()
					.optional()
					.describe("The name of the deployment's work pool."),
				path: z.string().nullable().optional(),
				job_variables: z.record(z.string(), z.json()).nullable().optional(),
				entrypoint: z.string().nullable().optional(),
				manifest_path: z.string().nullable().optional(),
				storage_document_id: identifier.nullable().optional(),
				infrastructure_document_id: identifier.nullable().optional(),
				enforce_parameter_schema: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						'Whether or not the deployment should enforce the parameter schema.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'deployments.pause': z.strictObject({
		id: segment.describe('The deployment id'),
	}),
	'deployments.resume': z.strictObject({
		id: segment.describe('The deployment id'),
	}),
	'deployments.remove': z.strictObject({
		id: segment.describe('The deployment id'),
	}),
	'deployments.removeMany': z.strictObject({
		body: z
			.strictObject({
				deployments: deploymentFilterInput.describe(
					'Filter to identify deployments to delete',
				),
				limit: z
					.number()
					.int()
					.min(1.0)
					.max(50.0)
					.optional()
					.describe('Maximum number of deployments to delete. Default 50.'),
			})
			.refine((body) => narrows(body['deployments']), {
				message:
					'Name what to change: IDs, names, tags, a state or a real date range. Wildcards and exclusions alone match nearly everything.',
			}),
	}),
	'deployments.scheduleRuns': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z
			.strictObject({
				start_time: dateTime
					.optional()
					.describe('The earliest date to schedule'),
				end_time: dateTime.optional().describe('The latest date to schedule'),
				min_time: z
					.number()
					.optional()
					.describe(
						'Runs will be scheduled until at least this long after the `start_time`',
					),
				min_runs: z
					.number()
					.int()
					.optional()
					.describe('The minimum number of runs to schedule'),
				max_runs: z
					.number()
					.int()
					.optional()
					.describe('The maximum number of runs to schedule'),
			})
			.optional(),
	}),
	'deployments.branch': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z.strictObject({
			branch: z.string().describe('Name of the branch to create'),
			options: deploymentBranchingOptionsInput
				.optional()
				.describe(
					'Configuration options for how the deployment should be branched',
				),
			overrides: deploymentUpdateInput
				.nullable()
				.optional()
				.describe('Optional values to override in the branched deployment'),
		}),
	}),
	'schedules.list': z.strictObject({
		id: segment.describe('The deployment id'),
	}),
	'schedules.create': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z.array(deploymentScheduleCreateInput),
	}),
	// Open JSON in parameters: the API leaves the shape to the customer or does not document it.
	'schedules.update': z.strictObject({
		id: segment.describe('The deployment id'),
		schedule_id: segment.describe('The schedule id'),
		body: z
			.strictObject({
				active: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether or not the schedule is active.'),
				schedule: z
					.union([intervalScheduleInput, cronScheduleInput, rRuleScheduleInput])
					.nullable()
					.optional()
					.describe('The schedule for the deployment.'),
				max_active_runs: z
					.number()
					.int()
					.gt(0.0)
					.nullable()
					.optional()
					.describe('The maximum number of active runs for the schedule.'),
				max_scheduled_runs: z
					.number()
					.int()
					.gt(0.0)
					.nullable()
					.optional()
					.describe('The maximum number of scheduled runs for the schedule.'),
				catchup: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						'Whether or not a worker should catch up on Late runs for the schedule.',
					),
				parameters: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe('Parameters for the schedule.'),
				slug: z
					.string()
					.nullable()
					.optional()
					.describe('A unique slug for the schedule.'),
				replaces: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The slug of an existing schedule that this schedule replaces. Used for renaming slugs.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'schedules.remove': z.strictObject({
		id: segment.describe('The deployment id'),
		schedule_id: segment.describe('The schedule id'),
	}),
	'deploymentVersions.list': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z
			.strictObject({
				page: z.number().int().min(1.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'deploymentVersions.get': z.strictObject({
		id: segment.describe('The deployment id'),
		version_id: segment.describe('The version id'),
	}),
	'deploymentVersions.promote': z.strictObject({
		id: segment.describe('The deployment id'),
		version_id: segment.describe('The version id'),
		body: z
			.strictObject({ reason: z.string().nullable().optional() })
			.optional(),
	}),
	'deploymentVersions.remove': z.strictObject({
		id: segment.describe('The deployment id'),
		version_id: segment.describe('The version id'),
	}),
	'deployments.getAccess': z.strictObject({
		id: segment.describe('The deployment id'),
	}),
	'deployments.replaceAccess': z.strictObject({
		id: segment.describe('The deployment id'),
		body: z.strictObject({
			access_control: replaceDeploymentAccessInput.describe(
				'Data used to replace the existing deployment access.',
			),
		}),
	}),
	'flowRuns.list': z.strictObject({
		body: z
			.strictObject({
				sort: z
					.enum([
						'ID_DESC',
						'START_TIME_ASC',
						'START_TIME_DESC',
						'EXPECTED_START_TIME_ASC',
						'EXPECTED_START_TIME_DESC',
						'NAME_ASC',
						'NAME_DESC',
						'NEXT_SCHEDULED_START_TIME_ASC',
						'END_TIME_DESC',
						'DURATION_DESC',
						'LATENESS_DESC',
					])
					.optional()
					.describe('Defines flow run sorting options.'),
				offset: z.number().int().min(0.0).optional(),
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'flowRuns.count': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'flowRuns.get': z.strictObject({ id: segment.describe('The flow run id') }),
	'flowRuns.getHistory': z.strictObject({
		body: z.strictObject({
			history_start: dateTime.describe("The history's start time."),
			history_end: dateTime.describe("The history's end time."),
			history_interval_seconds: z
				.number()
				.describe(
					'The size of each history interval, in seconds. Must be at least 1 second.',
				),
			flows: flowFilterInput.nullable().optional(),
			flow_runs: flowRunFilterInput.nullable().optional(),
			task_runs: taskRunFilterInput.nullable().optional(),
			deployments: deploymentFilterInput.nullable().optional(),
			work_pools: workPoolFilterInput.nullable().optional(),
			work_queues: workQueueFilterInput.nullable().optional(),
		}),
	}),
	'flowRuns.getLateness': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pools: workPoolFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'flowRuns.getGraph': z.strictObject({
		id: segment.describe('The flow run id'),
		since: dateTime
			.optional()
			.describe('Only include runs that start or end after this time.'),
	}),
	'flowRuns.listArtifacts': z.strictObject({
		id: segment.describe('The flow run id'),
		depth: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Optional depth limit for recursion (0 = flow run only)'),
		since: dateTime
			.nullable()
			.optional()
			.describe('Only return artifacts created on or after this timestamp'),
		until: dateTime
			.nullable()
			.optional()
			.describe('Only return artifacts created on or before this timestamp'),
		sort: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort order by creation time (asc or desc)'),
	}),
	'flowRuns.listEvents': z.strictObject({
		flow_run_id: segment,
		offset: z.number().int().min(0).max(5000).optional(),
		order: z.enum(['ASC', 'DESC']).optional(),
		with_task_runs: z.boolean().optional(),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Defaults to PREFECT_ORION_API_DEFAULT_LIMIT if not provided.'),
	}),
	'flowRuns.listStates': z.strictObject({ flow_run_id: identifier }),
	// Open JSON in parameters, job_variables: the API leaves the shape to the customer or does not document it.
	'flowRuns.update': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z
			.strictObject({
				name: z.string().nullable().optional(),
				flow_version: z.string().nullable().optional(),
				parameters: z.record(z.string(), z.json()).optional(),
				empirical_policy: flowRunPolicyInput
					.optional()
					.describe('Defines of how a flow run should retry.'),
				tags: z.array(z.string()).optional(),
				infrastructure_pid: z.string().nullable().optional(),
				job_variables: z.record(z.string(), z.json()).nullable().optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'flowRuns.updateDetails': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z
			.strictObject({
				name: z.string().nullable().optional(),
				tags: z.array(z.string()).optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'flowRuns.updateLabels': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z.record(
			z.string(),
			z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
		),
	}),
	'flowRuns.setState': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z.strictObject({
			state: flowRunStateCreateInput.describe('The intended state.'),
			force: z
				.boolean()
				.optional()
				.describe(
					'If false, orchestration rules will be applied that may alter or prevent the state transition. If True, orchestration rules are not applied.',
				),
			emit_event: z
				.boolean()
				.optional()
				.describe(
					'If False, the state change will not be emitted as an event server side, expecting the client to do so instead. If True, the state change will be emitted as an event.',
				),
		}),
	}),
	'flowRuns.setStateMany': z.strictObject({
		body: z
			.strictObject({
				flow_runs: flowRunFilterInput.describe(
					'Filter to identify flow runs to update',
				),
				state: stateCreateInput.describe('The intended state'),
				force: z
					.boolean()
					.optional()
					.describe(
						'If false, orchestration rules will be applied that may alter or prevent the state transition. If True, orchestration rules are not applied.',
					),
				limit: z
					.number()
					.int()
					.min(1.0)
					.max(50.0)
					.optional()
					.describe('Maximum number of flow runs to update. Default 50.'),
				emit_event: z
					.boolean()
					.optional()
					.describe(
						'If False, state changes will not be emitted as events server side, which may disable automations that fire when state changes occur.',
					),
			})
			.refine((body) => narrows(body['flow_runs']), {
				message:
					'Name what to change: IDs, names, tags, a state or a real date range. Wildcards and exclusions alone match nearly everything.',
			}),
	}),
	// Open JSON in run_input: the API leaves the shape to the customer or does not document it.
	'flowRuns.resume': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z
			.strictObject({
				run_input: z.record(z.string(), z.json()).nullable().optional(),
			})
			.optional(),
	}),
	'flowRuns.remove': z.strictObject({
		id: segment.describe('The flow run id'),
	}),
	'flowRuns.removeMany': z.strictObject({
		body: z
			.strictObject({
				flow_runs: flowRunFilterInput.describe(
					'Filter to identify flow runs to delete',
				),
				limit: z
					.number()
					.int()
					.min(1.0)
					.max(250.0)
					.optional()
					.describe('Maximum number of flow runs to delete. Defaults to 50.'),
			})
			.refine((body) => narrows(body['flow_runs']), {
				message:
					'Name what to change: IDs, names, tags, a state or a real date range. Wildcards and exclusions alone match nearly everything.',
			}),
	}),
	'flowRunInputs.list': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z.strictObject({
			prefix: z.string().describe('The input key prefix'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('The maximum number of results to return. Default 1.'),
			exclude_keys: z
				.array(z.string())
				.optional()
				.describe('Exclude inputs with these keys'),
		}),
	}),
	'flowRunInputs.get': z.strictObject({
		id: segment.describe('The flow run id'),
		key: ownKey.describe('The input key'),
	}),
	'flowRunInputs.create': z.strictObject({
		id: segment.describe('The flow run id'),
		body: z.strictObject({
			key: z.string().describe('The input key'),
			value: z.string().describe('The value of the input'),
			sender: z
				.string()
				.nullable()
				.optional()
				.describe('The sender of the input'),
		}),
	}),
	'flowRunInputs.remove': z.strictObject({
		id: segment.describe('The flow run id'),
		key: ownKey.describe('The input key'),
	}),
	'flowRuns.getTokenUsage': z.strictObject({
		body: z.strictObject({ flow_run_ids: z.array(z.string()).max(100) }),
	}),
	'taskRuns.list': z.strictObject({
		body: z
			.strictObject({
				sort: z
					.enum([
						'ID_DESC',
						'EXPECTED_START_TIME_ASC',
						'EXPECTED_START_TIME_DESC',
						'NAME_ASC',
						'NAME_DESC',
						'NEXT_SCHEDULED_START_TIME_ASC',
						'END_TIME_DESC',
						'DURATION_DESC',
						'DURATION_ASC',
					])
					.optional()
					.describe('Defines task run sorting options.'),
				offset: z.number().int().min(0.0).max(10001.0).optional(),
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'taskRuns.count': z.strictObject({
		body: z
			.strictObject({
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'taskRuns.get': z.strictObject({ id: segment.describe('The task run id') }),
	'taskRuns.getHistory': z.strictObject({
		body: z.strictObject({
			history_start: dateTime.describe("The history's start time."),
			history_end: dateTime.describe("The history's end time."),
			history_interval_seconds: z
				.number()
				.describe(
					'The size of each history interval, in seconds. Must be at least 1 second.',
				),
			flows: flowFilterInput.nullable().optional(),
			flow_runs: flowRunFilterInput.nullable().optional(),
			task_runs: taskRunFilterInput.nullable().optional(),
			deployments: deploymentFilterInput.nullable().optional(),
		}),
	}),
	'taskRuns.listArtifacts': z.strictObject({
		id: segment.describe('The task run id'),
		depth: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Optional depth limit for recursion (0 = task run only)'),
		since: dateTime
			.nullable()
			.optional()
			.describe('Only return artifacts created on or after this timestamp'),
		until: dateTime
			.nullable()
			.optional()
			.describe('Only return artifacts created on or before this timestamp'),
		sort: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort order by creation time (asc or desc)'),
	}),
	'taskRuns.listStates': z.strictObject({ task_run_id: identifier }),
	'taskRuns.rename': z.strictObject({
		id: segment.describe('The task run id'),
		body: z
			.strictObject({ name: z.string().optional() })
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'taskRuns.remove': z.strictObject({
		id: segment.describe('The task run id'),
	}),
	'logs.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).max(20000.0).optional(),
				logs: logFilterInput.nullable().optional(),
				sort: z
					.enum(['TIMESTAMP_ASC', 'TIMESTAMP_DESC'])
					.optional()
					.describe('Defines log sorting options.'),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'logs.summarize': z.strictObject({ flow_run_id: segment }),
	'traces.get': z.strictObject({
		trace_id: segment.describe('The trace ID to query spans for'),
		parent_span_id: identifier
			.nullable()
			.optional()
			.describe('Filter by parent span ID (None = all spans)'),
		depth: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Filter by depth level (None = all depths)'),
		entities: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				"Filter by entity types (e.g., 'flow-run', 'task-run', 'artifact')",
			),
		state_types: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				"Filter by state types (e.g., 'COMPLETED', 'RUNNING', 'FAILED')",
			),
		state_names: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				"Filter by state names (e.g., 'Completed', 'Running', 'Failed')",
			),
		tags: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'Filter by tags (OR logic - span matches if it has ANY of the specified tags)',
			),
		query: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Text search query across span content (space=OR, -/!=NOT, quotes=phrases)',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of results to return. Default 100.'),
		cursor: z
			.string()
			.nullable()
			.optional()
			.describe('Pagination cursor from previous response'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Pagination direction'),
	}),
	'traces.findByRun': z.strictObject({
		run_id: segment.describe('The run ID to lookup span information for'),
	}),
	'metrics.getFlowRun': z.strictObject({
		flow_run_id: segment.describe('The flow run ID'),
		metric_names: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Filter to specific metric names'),
		start_time: dateTime
			.nullable()
			.optional()
			.describe('Start of time range filter'),
		end_time: dateTime
			.nullable()
			.optional()
			.describe('End of time range filter'),
	}),
	'metrics.listFlowRunNames': z.strictObject({
		flow_run_id: segment.describe('The flow run ID'),
	}),
	'managedExecution.getUsage': z.strictObject({
		since: dateTime
			.nullable()
			.optional()
			.describe(
				'Start of the window, on or after 2020-01-01, at most 366 days after now.',
			),
		until: dateTime
			.nullable()
			.optional()
			.describe(
				'End of the window, on or after 2020-01-01, at most 366 days after now.',
			),
		group_by: z
			.enum(['deployment', 'flow', 'work_pool', 'compute_profile'])
			.nullable()
			.optional(),
		max_groups: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum number of resource groups to return separately before __other__.',
			),
		resource_id: identifier
			.nullable()
			.optional()
			.describe(
				"Return only this resource's group. Requires group_by deployment, flow, or work_pool, and is matched against that resource's id. Buckets, totals, and the current block still cover the whole workspace. A resource with no usage in the window returns no groups.",
			),
		resolution: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Bucket width in minutes: 1, 5, 15, 60, 360, or 1440 (the default). With group_by set, a defaulted window holds at most 367 buckets.',
			),
	}),
	'managedExecution.get': z.strictObject({}),
	'artifacts.list': z.strictObject({
		body: z
			.strictObject({
				sort: z
					.enum([
						'CREATED_DESC',
						'UPDATED_DESC',
						'ID_DESC',
						'KEY_DESC',
						'KEY_ASC',
					])
					.optional()
					.describe('Defines artifact sorting options.'),
				offset: z.number().int().min(0.0).optional(),
				artifacts: artifactFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				flows: flowFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'artifacts.listLatest': z.strictObject({
		body: z
			.strictObject({
				sort: z
					.enum([
						'CREATED_DESC',
						'UPDATED_DESC',
						'ID_DESC',
						'KEY_DESC',
						'KEY_ASC',
					])
					.optional()
					.describe('Defines artifact collection sorting options.'),
				offset: z.number().int().min(0.0).optional(),
				artifacts: artifactCollectionFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				flows: flowFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'artifacts.count': z.strictObject({
		body: z
			.strictObject({
				artifacts: artifactFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				flows: flowFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'artifacts.get': z.strictObject({
		id: segment.describe('The ID of the artifact to retrieve.'),
	}),
	'artifacts.getLatest': z.strictObject({
		key: ownKey.describe('The key of the artifact to retrieve.'),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'artifacts.create': z.strictObject({
		body: z.strictObject({
			key: z
				.string()
				.nullable()
				.optional()
				.describe('An optional unique reference key for this artifact.'),
			type: z
				.string()
				.nullable()
				.optional()
				.describe(
					"An identifier that describes the shape of the data field. e.g. 'result', 'table', 'markdown'",
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A markdown-enabled description of the artifact.'),
			data: z
				.union([z.record(z.string(), z.json()), z.json()])
				.nullable()
				.optional()
				.describe(
					'Data associated with the artifact, e.g. a result.; structure depends on the artifact type.',
				),
			metadata_: z
				.record(z.string(), z.string())
				.nullable()
				.optional()
				.describe(
					'User-defined artifact metadata. Content must be string key and value pairs.',
				),
			flow_run_id: identifier
				.nullable()
				.optional()
				.describe('The flow run associated with the artifact.'),
			task_run_id: identifier
				.nullable()
				.optional()
				.describe('The task run associated with the artifact.'),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'artifacts.update': z.strictObject({
		id: segment.describe('The ID of the artifact to update.'),
		body: z
			.strictObject({
				data: z
					.union([z.record(z.string(), z.json()), z.json()])
					.nullable()
					.optional(),
				description: z.string().nullable().optional(),
				metadata_: z.record(z.string(), z.string()).nullable().optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'artifacts.remove': z.strictObject({
		id: segment.describe('The ID of the artifact to delete.'),
	}),
	'workPools.list': z.strictObject({
		body: z
			.strictObject({
				work_pools: workPoolFilterInput.nullable().optional(),
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
				offset: z.number().int().min(0.0).optional(),
				sort: z
					.enum([
						'ID_DESC',
						'CREATED_DESC',
						'CREATED_ASC',
						'UPDATED_DESC',
						'UPDATED_ASC',
						'NAME_ASC',
						'NAME_DESC',
					])
					.optional()
					.describe('Defines work pool sorting options.'),
				exclude_base_job_template: z
					.boolean()
					.optional()
					.describe(
						'If True, exclude base_job_template from responses to reduce payload size. Use when listing work pools and the full template is not needed.',
					),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'workPools.count': z.strictObject({
		body: z
			.strictObject({
				work_pools: workPoolFilterInput.optional(),
				flows: flowFilterInput.nullable().optional(),
				flow_runs: flowRunFilterInput.nullable().optional(),
				task_runs: taskRunFilterInput.nullable().optional(),
				deployments: deploymentFilterInput.nullable().optional(),
				work_pool_queues: workQueueFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'workPools.get': z.strictObject({
		name: ownKey.describe('The work pool name'),
	}),
	'workPools.listTypes': z.strictObject({}),
	// Open JSON in base_job_template: the API leaves the shape to the customer or does not document it.
	'workPools.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the work pool.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The work pool description.'),
			type: z.string().optional().describe('The work pool type.'),
			base_job_template: z
				.record(z.string(), z.json())
				.optional()
				.describe("The work pool's base job template."),
			pending_claim: pendingClaimPolicyInputInput
				.nullable()
				.optional()
				.describe('Pending-claim policy overrides for this work pool.'),
			is_paused: z
				.boolean()
				.optional()
				.describe('Pausing the work pool stops the delivery of all work.'),
			concurrency_limit: z
				.number()
				.int()
				.min(0.0)
				.nullable()
				.optional()
				.describe('A concurrency limit for the work pool.'),
			storage_configuration: workPoolStorageConfigurationInput
				.optional()
				.describe('The storage configuration for the work pool.'),
		}),
	}),
	// Open JSON in base_job_template: the API leaves the shape to the customer or does not document it.
	'workPools.update': z.strictObject({
		name: ownKey.describe('The work pool name'),
		body: z
			.strictObject({
				description: z.string().nullable().optional(),
				is_paused: z.boolean().nullable().optional(),
				base_job_template: z.record(z.string(), z.json()).optional(),
				pending_claim: pendingClaimPolicyInputInput
					.nullable()
					.optional()
					.describe('Pending-claim policy overrides for this work pool.'),
				concurrency_limit: z.number().int().min(0.0).nullable().optional(),
				storage_configuration: workPoolStorageConfigurationInput
					.optional()
					.describe('The storage configuration for the work pool.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workPools.remove': z.strictObject({
		name: ownKey.describe('The work pool name'),
	}),
	'workPools.getConcurrency': z.strictObject({
		name: ownKey.describe('The work pool name'),
		body: z
			.strictObject({
				page: z.number().int().min(1.0).optional(),
				flow_run_limit: z.number().int().min(0.0).max(200.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'workPools.getAccess': z.strictObject({
		name: ownKey.describe('The work pool name'),
	}),
	'workPools.replaceAccess': z.strictObject({
		name: ownKey.describe('The work pool name'),
		body: z.strictObject({
			access_control: replaceWorkPoolAccessInput.describe(
				'Data used to replace the existing work pool access.',
			),
		}),
	}),
	'workers.list': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		body: z
			.strictObject({
				workers: workerFilterInput.nullable().optional(),
				sort: z
					.enum([
						'NAME_ASC',
						'NAME_DESC',
						'LAST_HEARTBEAT_ASC',
						'LAST_HEARTBEAT_DESC',
						'STATUS_ASC',
						'STATUS_DESC',
						'CLIENT_VERSION_ASC',
						'CLIENT_VERSION_DESC',
					])
					.optional()
					.describe('Defines flow sorting options.'),
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'workers.remove': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		name: ownKey.describe("The work pool's worker name"),
	}),
	'workQueues.list': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		body: z
			.strictObject({
				work_queues: workQueueFilterInput.nullable().optional(),
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'workQueues.get': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		name: ownKey.describe('The work pool queue name'),
	}),
	'workQueues.create': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		body: z.strictObject({
			name: z.string().describe('The name of the work queue.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('An optional description for the work queue.'),
			is_paused: z
				.boolean()
				.optional()
				.describe('Whether or not the work queue is paused.'),
			concurrency_limit: z
				.number()
				.int()
				.min(0.0)
				.nullable()
				.optional()
				.describe("The work queue's concurrency limit."),
			priority: z
				.number()
				.int()
				.gt(0.0)
				.nullable()
				.optional()
				.describe(
					"The queue's priority. Lower values are higher priority (1 is the highest).",
				),
			filter: queueFilterInput
				.nullable()
				.optional()
				.describe('DEPRECATED: Filter criteria for the work queue.'),
		}),
	}),
	'workQueues.update': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		name: ownKey.describe('The work pool queue name'),
		body: z
			.strictObject({
				name: z.string().nullable().optional(),
				description: z.string().nullable().optional(),
				is_paused: z
					.boolean()
					.optional()
					.describe('Whether or not the work queue is paused.'),
				concurrency_limit: z.number().int().min(0.0).nullable().optional(),
				priority: z.number().int().gt(0.0).nullable().optional(),
				filter: queueFilterInput
					.nullable()
					.optional()
					.describe('DEPRECATED: Filter criteria for the work queue.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workQueues.remove': z.strictObject({
		work_pool_name: ownKey.describe('The work pool name'),
		name: ownKey.describe('The work pool queue name'),
	}),
	'workQueues.getStatus': z.strictObject({
		id: segment.describe('The work queue id'),
	}),
	'automations.list': z.strictObject({
		body: z
			.strictObject({
				sort: z
					.enum(['CREATED_DESC', 'UPDATED_DESC', 'NAME_ASC', 'NAME_DESC'])
					.optional()
					.describe('Defines automations sorting options.'),
				offset: z.number().int().min(0.0).optional(),
				automations: automationFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'automations.count': z.strictObject({
		body: z
			.strictObject({
				automations: automationFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'automations.get': z.strictObject({ id: segment }),
	'automations.listByResource': z.strictObject({ resource_id: ownKey }),
	'automations.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of this automation'),
			description: z
				.string()
				.optional()
				.describe('A longer description of this automation'),
			enabled: z
				.boolean()
				.optional()
				.describe('Whether this automation will be evaluated'),
			trigger: z
				.union([
					eventTriggerInput,
					metricTriggerInput,
					compoundTriggerInput,
					sequenceTriggerInput,
				])
				.describe(
					'The criteria for which events this Automation covers and how it will respond to the presence or absence of those events',
				),
			actions: z
				.array(
					z.union([
						doNothingInput,
						runDeploymentInput,
						runExecutionPlanInput,
						pauseDeploymentInput,
						resumeDeploymentInput,
						pauseScheduleForFlowRunInput,
						resumeScheduleInput,
						cancelFlowRunInput,
						deleteFlowRunInput,
						changeFlowRunStateInput,
						pauseWorkQueueInput,
						resumeWorkQueueInput,
						sendNotificationInput,
						callWebhookInput,
						pauseAutomationInput,
						resumeAutomationInput,
						suspendFlowRunInput,
						resumeFlowRunInput,
						declareIncidentInput,
						pauseWorkPoolInput,
						resumeWorkPoolInput,
						slaViolationInput,
						sendEmailNotificationInput,
						sendPrefectNotificationInput,
						archiveFlowInput,
						unarchiveFlowInput,
						sendSlackMessageInput,
						sendTeamsMessageInput,
						sendRunNotificationsInput,
					]),
				)
				.describe('The actions to perform when this Automation triggers'),
			actions_on_trigger: z
				.array(
					z.union([
						doNothingInput,
						runDeploymentInput,
						runExecutionPlanInput,
						pauseDeploymentInput,
						resumeDeploymentInput,
						pauseScheduleForFlowRunInput,
						resumeScheduleInput,
						cancelFlowRunInput,
						deleteFlowRunInput,
						changeFlowRunStateInput,
						pauseWorkQueueInput,
						resumeWorkQueueInput,
						sendNotificationInput,
						callWebhookInput,
						pauseAutomationInput,
						resumeAutomationInput,
						suspendFlowRunInput,
						resumeFlowRunInput,
						declareIncidentInput,
						pauseWorkPoolInput,
						resumeWorkPoolInput,
						slaViolationInput,
						sendEmailNotificationInput,
						sendPrefectNotificationInput,
						archiveFlowInput,
						unarchiveFlowInput,
						sendSlackMessageInput,
						sendTeamsMessageInput,
						sendRunNotificationsInput,
					]),
				)
				.optional()
				.describe(
					'The actions to perform when an Automation goes into a triggered state',
				),
			actions_on_resolve: z
				.array(
					z.union([
						doNothingInput,
						runDeploymentInput,
						runExecutionPlanInput,
						pauseDeploymentInput,
						resumeDeploymentInput,
						pauseScheduleForFlowRunInput,
						resumeScheduleInput,
						cancelFlowRunInput,
						deleteFlowRunInput,
						changeFlowRunStateInput,
						pauseWorkQueueInput,
						resumeWorkQueueInput,
						sendNotificationInput,
						callWebhookInput,
						pauseAutomationInput,
						resumeAutomationInput,
						suspendFlowRunInput,
						resumeFlowRunInput,
						declareIncidentInput,
						pauseWorkPoolInput,
						resumeWorkPoolInput,
						slaViolationInput,
						sendEmailNotificationInput,
						sendPrefectNotificationInput,
						archiveFlowInput,
						unarchiveFlowInput,
						sendSlackMessageInput,
						sendTeamsMessageInput,
						sendRunNotificationsInput,
					]),
				)
				.optional()
				.describe(
					'The actions to perform when an Automation goes into a resolving state',
				),
			labels: z
				.record(
					z.string(),
					z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
				)
				.nullable()
				.optional()
				.describe('Labels to apply to this automation'),
			tags: z
				.array(z.string())
				.optional()
				.describe('A list of tags for the automation'),
			owner_resource: z
				.string()
				.nullable()
				.optional()
				.describe('The resource to which this automation belongs'),
		}),
	}),
	'automations.replace': z.strictObject({
		id: segment,
		body: z.object({
			name: z.string().describe('The name of this automation'),
			description: z
				.string()
				.optional()
				.describe('A longer description of this automation'),
			enabled: z
				.boolean()
				.describe('Whether this automation will be evaluated'),
			trigger: z
				.union([
					eventTriggerInput,
					metricTriggerInput,
					compoundTriggerInput,
					sequenceTriggerInput,
				])
				.describe(
					'The criteria for which events this Automation covers and how it will respond to the presence or absence of those events',
				),
			actions: z
				.array(
					z.union([
						doNothingInput,
						runDeploymentInput,
						runExecutionPlanInput,
						pauseDeploymentInput,
						resumeDeploymentInput,
						pauseScheduleForFlowRunInput,
						resumeScheduleInput,
						cancelFlowRunInput,
						deleteFlowRunInput,
						changeFlowRunStateInput,
						pauseWorkQueueInput,
						resumeWorkQueueInput,
						sendNotificationInput,
						callWebhookInput,
						pauseAutomationInput,
						resumeAutomationInput,
						suspendFlowRunInput,
						resumeFlowRunInput,
						declareIncidentInput,
						pauseWorkPoolInput,
						resumeWorkPoolInput,
						slaViolationInput,
						sendEmailNotificationInput,
						sendPrefectNotificationInput,
						archiveFlowInput,
						unarchiveFlowInput,
						sendSlackMessageInput,
						sendTeamsMessageInput,
						sendRunNotificationsInput,
					]),
				)
				.describe('The actions to perform when this Automation triggers'),
			actions_on_trigger: z
				.array(
					z.union([
						doNothingInput,
						runDeploymentInput,
						runExecutionPlanInput,
						pauseDeploymentInput,
						resumeDeploymentInput,
						pauseScheduleForFlowRunInput,
						resumeScheduleInput,
						cancelFlowRunInput,
						deleteFlowRunInput,
						changeFlowRunStateInput,
						pauseWorkQueueInput,
						resumeWorkQueueInput,
						sendNotificationInput,
						callWebhookInput,
						pauseAutomationInput,
						resumeAutomationInput,
						suspendFlowRunInput,
						resumeFlowRunInput,
						declareIncidentInput,
						pauseWorkPoolInput,
						resumeWorkPoolInput,
						slaViolationInput,
						sendEmailNotificationInput,
						sendPrefectNotificationInput,
						archiveFlowInput,
						unarchiveFlowInput,
						sendSlackMessageInput,
						sendTeamsMessageInput,
						sendRunNotificationsInput,
					]),
				)
				.optional()
				.describe(
					'The actions to perform when an Automation goes into a triggered state',
				),
			actions_on_resolve: z
				.array(
					z.union([
						doNothingInput,
						runDeploymentInput,
						runExecutionPlanInput,
						pauseDeploymentInput,
						resumeDeploymentInput,
						pauseScheduleForFlowRunInput,
						resumeScheduleInput,
						cancelFlowRunInput,
						deleteFlowRunInput,
						changeFlowRunStateInput,
						pauseWorkQueueInput,
						resumeWorkQueueInput,
						sendNotificationInput,
						callWebhookInput,
						pauseAutomationInput,
						resumeAutomationInput,
						suspendFlowRunInput,
						resumeFlowRunInput,
						declareIncidentInput,
						pauseWorkPoolInput,
						resumeWorkPoolInput,
						slaViolationInput,
						sendEmailNotificationInput,
						sendPrefectNotificationInput,
						archiveFlowInput,
						unarchiveFlowInput,
						sendSlackMessageInput,
						sendTeamsMessageInput,
						sendRunNotificationsInput,
					]),
				)
				.optional()
				.describe(
					'The actions to perform when an Automation goes into a resolving state',
				),
			labels: z
				.record(
					z.string(),
					z.union([z.boolean(), z.number().int(), z.number(), z.string()]),
				)
				.nullable()
				.optional()
				.describe('Labels to apply to this automation'),
			tags: z
				.array(z.string())
				.optional()
				.describe('A list of tags for the automation'),
		}),
	}),
	'automations.setEnabled': z.strictObject({
		id: segment,
		body: z.strictObject({
			enabled: z
				.boolean()
				.describe('Whether this automation will be evaluated'),
		}),
	}),
	'automations.remove': z.strictObject({ id: segment }),
	'managedAutomations.list': z.strictObject({}),
	'managedAutomations.listTypes': z.strictObject({}),
	// Open JSON in settings: the API leaves the shape to the customer or does not document it.
	'managedAutomations.save': z.strictObject({
		automation_type: z.enum([
			'zombie-cleanup',
			'stuck-cancelling',
			'archive-dormant-flows',
			'unarchive-flows-on-run',
			'run-notifications-failed',
			'run-notifications-crashed',
			'run-notifications-completed',
			'run-notifications-late',
			'run-notifications-needs-input',
			'run-notifications-input-closed',
			'run-notifications-plan-outputs',
			'run-notifications-node-outputs',
		]),
		body: z.strictObject({
			enabled: z.boolean(),
			settings: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'managedAutomations.remove': z.strictObject({
		automation_type: z.enum([
			'zombie-cleanup',
			'stuck-cancelling',
			'archive-dormant-flows',
			'unarchive-flows-on-run',
			'run-notifications-failed',
			'run-notifications-crashed',
			'run-notifications-completed',
			'run-notifications-late',
			'run-notifications-needs-input',
			'run-notifications-input-closed',
			'run-notifications-plan-outputs',
			'run-notifications-node-outputs',
		]),
	}),
	'slas.list': z.strictObject({
		sort: z
			.enum(['CREATED_DESC', 'UPDATED_DESC', 'NAME_ASC', 'NAME_DESC'])
			.optional(),
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				filter: slaFilterInput.nullable().optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'slas.get': z.strictObject({ sla_id: segment }),
	'slas.create': z.strictObject({
		body: z.union([
			timeToCompletionSlaInput,
			frequencySlaInput,
			freshnessSlaInput,
			latenessSlaInput,
		]),
	}),
	'slas.setEnabled': z.strictObject({
		sla_id: segment,
		body: z.strictObject({
			enabled: z.boolean().describe('Whether this SLA will be evaluated'),
		}),
	}),
	'slas.remove': z.strictObject({ sla_id: segment }),
	'webhooks.list': z.strictObject({
		body: z
			.strictObject({
				sort: z
					.enum([
						'CREATED_ASC',
						'CREATED_DESC',
						'UPDATED_ASC',
						'UPDATED_DESC',
						'NAME_ASC',
						'NAME_DESC',
						'KEY_EXPIRATION_ASC',
						'KEY_EXPIRATION_DESC',
					])
					.optional()
					.describe('Defines webhook sorting options.'),
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'webhooks.get': z.strictObject({ webhook_id: segment }),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the webhook'),
			description: z
				.string()
				.optional()
				.describe('A longer description of the webhook'),
			enabled: z
				.boolean()
				.optional()
				.describe('Whether the webhook is enabled'),
			service_account_id: identifier
				.nullable()
				.optional()
				.describe('The Service Account to which this webhook belongs'),
			template: z
				.string()
				.describe(
					'The template which translates the incoming HTTP headers and body into a Prefect Event',
				),
		}),
	}),
	'webhooks.replace': z.strictObject({
		webhook_id: segment,
		body: z.object({
			name: z.string().describe('The name of the webhook'),
			description: z
				.string()
				.optional()
				.describe('A longer description of the webhook'),
			enabled: z.boolean().describe('Whether the webhook is enabled'),
			service_account_id: identifier
				.nullable()
				.describe('The Service Account to which this webhook belongs'),
			template: z
				.string()
				.describe(
					'The template which translates the incoming HTTP headers and body into a Prefect Event',
				),
		}),
	}),
	'webhooks.setEnabled': z.strictObject({
		webhook_id: segment,
		body: z.strictObject({
			enabled: z.boolean().describe('Whether the webhook is enabled'),
		}),
	}),
	'webhooks.rotate': z.strictObject({ webhook_id: segment }),
	'webhooks.remove': z.strictObject({ webhook_id: segment }),
	'events.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe(
						'The number of events to return with each page. Default 50.',
					),
				filter: eventFilterInput
					.nullable()
					.optional()
					.describe(
						'Additional optional filter criteria to narrow down the set of Events',
					),
			})
			.optional(),
	}),
	'events.nextPage': z.strictObject({
		pageToken: z
			.string()
			.min(1)
			.describe('next_page from the page before, as it is.'),
	}),
	'events.count': z.strictObject({
		countable: z.enum([
			'day',
			'time',
			'event',
			'resource',
			'workspace',
			'actor',
		]),
		body: z
			.strictObject({
				time_unit: z
					.enum(['week', 'day', 'hour', 'minute', 'second'])
					.optional(),
				time_interval: z.number().min(0.01).optional(),
				filter: eventFilterInput
					.nullable()
					.optional()
					.describe(
						'Additional optional filter criteria to narrow down the set of Events',
					),
			})
			.optional(),
	}),
	'events.listAccount': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe(
						'The number of events to return with each page. Default 50.',
					),
				filter: eventFilterInput
					.nullable()
					.optional()
					.describe(
						'Additional optional filter criteria to narrow down the set of Events',
					),
			})
			.optional(),
	}),
	'events.nextAccountPage': z.strictObject({
		pageToken: z
			.string()
			.min(1)
			.describe('next_page from the page before, as it is.'),
	}),
	'events.create': z.strictObject({ body: z.array(eventInput) }),
	'tags.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe('A string to search for in the tag names'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The page number of tags to return.'),
		sort: z
			.enum(['NAME_ASC', 'NAME_DESC', 'LAST_SEEN_ASC', 'LAST_SEEN_DESC'])
			.optional()
			.describe(
				'Sort tags by name (A→Z or Z→A) or recency (most/least recently seen first)',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Defaults to PREFECT_ORION_API_DEFAULT_LIMIT if not provided.'),
	}),
	'tags.remove': z.strictObject({
		tag: z.string().min(1).describe('The tag name'),
	}),
	'resources.list': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe(
						'The number of events to return with each page. Default 50.',
					),
				filter: eventLineageFilterInput
					.nullable()
					.optional()
					.describe(
						'Additional optional filter criteria to narrow down the set of Resources',
					),
			})
			.optional(),
	}),
	'resources.nextPage': z.strictObject({
		pageToken: z
			.string()
			.min(1)
			.describe('next_page from the page before, as it is.'),
	}),
	'assets.list': z.strictObject({
		prefix: z.string().optional().describe('Prefix to search assets keys for'),
		search: z
			.string()
			.optional()
			.describe('Substring to search assets keys for'),
	}),
	'assets.get': z.strictObject({ key: z.string() }),
	'assets.search': z.strictObject({
		body: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(0.0)
					.max(200.0)
					.optional()
					.describe(
						'The number of assets to return with each page. Default 50.',
					),
				filter: assetFilterInput
					.nullable()
					.optional()
					.describe(
						'Additional optional filter criteria to narrow down assets',
					),
			})
			.optional(),
	}),
	'assets.nextPage': z.strictObject({
		pageToken: z
			.string()
			.min(1)
			.describe('next_page from the page before, as it is.'),
	}),
	'assets.getNeighbors': z.strictObject({
		key: z.string().min(1).describe('The asset key to get neighbors for'),
	}),
	'assets.listMaterializations': z.strictObject({
		key: z.string().describe('The asset key to get materializations for'),
		since: dateTime
			.nullable()
			.optional()
			.describe('Only return materializations on or after this timestamp'),
		until: dateTime
			.nullable()
			.optional()
			.describe('Only return materializations on or before this timestamp'),
		sort: z
			.enum(['asc', 'desc'])
			.optional()
			.describe("Sort order: 'asc' or 'desc'"),
	}),
	'assets.remove': z.strictObject({ key: z.string() }),
	'variables.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				variables: variableFilterInput.nullable().optional(),
				sort: z
					.enum(['CREATED_DESC', 'UPDATED_DESC', 'NAME_DESC', 'NAME_ASC'])
					.optional()
					.describe('Defines variables sorting options.'),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'variables.count': z.strictObject({
		body: z
			.strictObject({ variables: variableFilterInput.nullable().optional() })
			.optional(),
	}),
	'variables.getByName': z.strictObject({ name: ownKey }),
	'variables.get': z.strictObject({ id: segment }),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'variables.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the variable'),
			value: z
				.union([
					z.string(),
					z.number().int(),
					z.number(),
					z.boolean(),
					z.record(z.string(), z.json()),
					z.array(z.json()),
				])
				.nullable()
				.describe('The value of the variable'),
			tags: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('A list of variable tags'),
		}),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'variables.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z
					.string()
					.nullable()
					.optional()
					.describe('The name of the variable'),
				value: z
					.union([
						z.string(),
						z.number().int(),
						z.number(),
						z.boolean(),
						z.record(z.string(), z.json()),
						z.array(z.json()),
					])
					.nullable()
					.optional()
					.describe('The value of the variable'),
				tags: z
					.array(z.string())
					.nullable()
					.optional()
					.describe('A list of variable tags'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'variables.updateByName': z.strictObject({
		name: ownKey,
		body: z
			.strictObject({
				name: z
					.string()
					.nullable()
					.optional()
					.describe('The name of the variable'),
				value: z
					.union([
						z.string(),
						z.number().int(),
						z.number(),
						z.boolean(),
						z.record(z.string(), z.json()),
						z.array(z.json()),
					])
					.nullable()
					.optional()
					.describe('The value of the variable'),
				tags: z
					.array(z.string())
					.nullable()
					.optional()
					.describe('A list of variable tags'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'variables.remove': z.strictObject({ id: segment }),
	'variables.removeByName': z.strictObject({ name: ownKey }),
	'concurrencyLimits.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'concurrencyLimits.get': z.strictObject({
		id_or_name: ownKey.describe('The ID or name of the concurrency limit'),
	}),
	'concurrencyLimits.create': z.strictObject({
		body: z.strictObject({
			active: z
				.boolean()
				.optional()
				.describe('Whether the concurrency limit is active.'),
			name: z.string().describe('The name of the concurrency limit.'),
			limit: z.number().int().min(0.0).describe('The concurrency limit.'),
			active_slots: z
				.number()
				.int()
				.min(0.0)
				.optional()
				.describe('The number of active slots.'),
			denied_slots: z
				.number()
				.int()
				.min(0.0)
				.optional()
				.describe('The number of denied slots.'),
			slot_decay_per_second: z
				.number()
				.min(0.0)
				.max(1000000.0)
				.optional()
				.describe('The decay rate for active slots when used as a rate limit.'),
		}),
	}),
	'concurrencyLimits.update': z.strictObject({
		id_or_name: ownKey.describe('The ID or name of the concurrency limit'),
		body: z
			.strictObject({
				active: z.boolean().nullable().optional(),
				name: z.string().nullable().optional(),
				limit: z.number().int().min(0.0).nullable().optional(),
				active_slots: z.number().int().min(0.0).nullable().optional(),
				denied_slots: z.number().int().min(0.0).nullable().optional(),
				slot_decay_per_second: z
					.number()
					.min(0.0)
					.max(1000000.0)
					.nullable()
					.optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'concurrencyLimits.remove': z.strictObject({
		id_or_name: ownKey.describe('The ID or name of the concurrency limit'),
	}),
	'tagLimits.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'tagLimits.get': z.strictObject({ tag: ownKey.describe('The tag name') }),
	'tagLimits.save': z.strictObject({
		body: z.strictObject({
			tag: z.string().describe('A tag the concurrency limit is applied to.'),
			concurrency_limit: z
				.number()
				.int()
				.min(0.0)
				.describe('The concurrency limit.'),
		}),
	}),
	'tagLimits.reset': z.strictObject({
		tag: ownKey.describe('The tag name'),
		body: z
			.strictObject({
				slot_override: z
					.array(z.string())
					.nullable()
					.optional()
					.describe('Manual override for active concurrency limit slots.'),
			})
			.optional(),
	}),
	'tagLimits.remove': z.strictObject({ tag: ownKey.describe('The tag name') }),
	'blockTypes.list': z.strictObject({
		body: z
			.strictObject({
				block_types: blockTypeFilterInput.nullable().optional(),
				block_schemas: blockSchemaFilterInput.nullable().optional(),
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'blockTypes.get': z.strictObject({
		slug: segment.describe('The block type name'),
	}),
	'blockTypes.listSchemas': z.strictObject({
		body: z
			.strictObject({
				block_schemas: blockSchemaFilterInput.nullable().optional(),
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'blocks.list': z.strictObject({
		body: z
			.strictObject({
				block_documents: blockDocumentFilterInput.nullable().optional(),
				block_types: blockTypeFilterInput.nullable().optional(),
				block_schemas: blockSchemaFilterInput.nullable().optional(),
				sort: z
					.enum(['NAME_DESC', 'NAME_ASC', 'BLOCK_TYPE_AND_NAME_ASC'])
					.nullable()
					.optional(),
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'blocks.count': z.strictObject({
		body: z
			.strictObject({
				block_documents: blockDocumentFilterInput.nullable().optional(),
				block_types: blockTypeFilterInput.nullable().optional(),
				block_schemas: blockSchemaFilterInput.nullable().optional(),
			})
			.optional(),
	}),
	'blocks.get': z.strictObject({
		id: segment.describe('The block document id'),
	}),
	'blocks.getByName': z.strictObject({
		slug: segment.describe(
			'The slug of the block type, such as slack-webhook.',
		),
		block_document_name: ownKey.describe(
			'The name of the saved block, such as alerts.',
		),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'blocks.create': z.strictObject({
		body: z
			.strictObject({
				name: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The block document's name. Not required for anonymous block documents.",
					),
				data: z
					.record(z.string(), z.json())
					.optional()
					.describe("The block document's data"),
				block_schema_id: identifier.describe('A block schema ID'),
				block_type_id: identifier.describe('A block type ID'),
				is_anonymous: z
					.boolean()
					.optional()
					.describe(
						'Whether the block is anonymous (anonymous blocks are usually created by Prefect automatically)',
					),
			})
			.refine(
				(body) => !masked(body.data),
				'Asterisks are not a secret. Give the real value.',
			),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'blocks.update': z.strictObject({
		id: segment.describe('The block document id'),
		body: z
			.strictObject({
				block_schema_id: identifier
					.nullable()
					.optional()
					.describe('A block schema ID'),
				data: z
					.record(z.string(), z.json())
					.optional()
					.describe("The block document's data"),
				merge_existing_data: z.boolean().optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'blocks.remove': z.strictObject({
		id: segment.describe('The block document id'),
	}),
	'blocks.getAccess': z.strictObject({
		id: segment.describe('The block_document id'),
	}),
	'blocks.replaceAccess': z.strictObject({
		id: segment.describe('The block_document id'),
		body: z.strictObject({
			access_control: replaceBlockDocumentAccessInput.describe(
				'Data used to replace the existing block document access.',
			),
		}),
	}),
	'savedSearches.list': z.strictObject({
		body: z
			.strictObject({
				offset: z.number().int().min(0.0).optional(),
				limit: z
					.number()
					.int()
					.optional()
					.describe(
						'How many to return. 200 when you leave it out, and at most.',
					),
			})
			.optional(),
	}),
	'savedSearches.save': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the saved search.'),
			filters: z
				.array(savedSearchFilterInput)
				.optional()
				.describe('The filter set for the saved search.'),
		}),
	}),
	'savedSearches.remove': z.strictObject({
		id: segment.describe('The saved search id'),
	}),
	'publications.list': z.strictObject({
		resource_id: identifier.nullable().optional(),
		limit: z.number().int().min(1).max(500).optional().describe('Default 200.'),
		cursor: z.string().nullable().optional(),
	}),
	'publications.get': z.strictObject({ publication_id: segment }),
	'publications.listSubscribers': z.strictObject({
		publication_id: segment,
		limit: z.number().int().min(1).max(500).optional().describe('Default 200.'),
		cursor: z.string().nullable().optional(),
	}),
	'publications.create': z.strictObject({
		body: z.strictObject({
			event: z.array(z.string()),
			resource: z
				.array(z.record(z.string(), z.union([z.string(), z.array(z.string())])))
				.nullable()
				.optional(),
			related: z
				.array(z.record(z.string(), z.union([z.string(), z.array(z.string())])))
				.nullable()
				.optional(),
		}),
	}),
	'publications.update': z.strictObject({
		publication_id: segment,
		body: z
			.strictObject({
				enabled: z.boolean().nullable().optional(),
				event: z.array(z.string()).nullable().optional(),
				resource: z
					.array(
						z.record(z.string(), z.union([z.string(), z.array(z.string())])),
					)
					.nullable()
					.optional(),
				related: z
					.array(
						z.record(z.string(), z.union([z.string(), z.array(z.string())])),
					)
					.nullable()
					.optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'publications.remove': z.strictObject({ publication_id: segment }),
	'subscriptions.list': z.strictObject({
		resource_id: identifier.nullable().optional(),
		limit: z.number().int().min(1).max(500).optional().describe('Default 200.'),
		cursor: z.string().nullable().optional(),
	}),
	'subscriptions.get': z.strictObject({ subscription_id: segment }),
	'subscriptions.create': z.strictObject({
		body: z.strictObject({
			publication_id: identifier,
			event: z.array(z.string()),
			resource: z
				.array(z.record(z.string(), z.union([z.string(), z.array(z.string())])))
				.nullable()
				.optional(),
			related: z
				.array(z.record(z.string(), z.union([z.string(), z.array(z.string())])))
				.nullable()
				.optional(),
		}),
	}),
	'subscriptions.update': z.strictObject({
		subscription_id: segment,
		body: z
			.strictObject({
				enabled: z.boolean().nullable().optional(),
				event: z.array(z.string()).nullable().optional(),
				resource: z
					.array(
						z.record(z.string(), z.union([z.string(), z.array(z.string())])),
					)
					.nullable()
					.optional(),
				related: z
					.array(
						z.record(z.string(), z.union([z.string(), z.array(z.string())])),
					)
					.nullable()
					.optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'subscriptions.remove': z.strictObject({ subscription_id: segment }),
	'agentSessions.list': z.strictObject({
		body: z.strictObject({
			filter: agentSessionCriteriaInput.nullable().optional(),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.nullable()
				.optional()
				.describe('Default 50.'),
			cursor: z.string().nullable().optional(),
		}),
	}),
	'agentSessions.getSummary': z.strictObject({ session_id: segment }),
	'agentSessions.getStatus': z.strictObject({ session_id: segment }),
	'agentSessions.listActivity': z.strictObject({
		session_id: segment,
		limit: z.number().int().min(1).max(100).optional().describe('Default 50.'),
		cursor: z.string().min(1).nullable().optional(),
		operation: z
			.string()
			.optional()
			.describe(
				'At most 16 operation names, separated by commas, each of 1 to 128 characters',
			),
	}),
	'executionPlans.listRuns': z.strictObject({
		body: z.strictObject({
			range: fleetIntervalInput,
			filters: executionPlanRunCriteriaInput,
			sort: z
				.enum([
					'EXPECTED_START_TIME_DESC',
					'EXPECTED_START_TIME_ASC',
					'ID_DESC',
				])
				.nullable()
				.optional(),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.nullable()
				.optional()
				.describe('Default 50.'),
			cursor: z.string().nullable().optional(),
		}),
	}),
	'executionPlans.countRuns': z.strictObject({
		body: z.strictObject({
			range: fleetIntervalInput,
			filters: executionPlanRunCriteriaInput,
		}),
	}),
};
export const prefectEndpointOutputSchemas = {
	'account.get': z.looseObject({
		location: z.string().nullable().nullish(),
		link: z.string().nullable().nullish(),
		image_location: z.string().nullable().nullish(),
		stripe_customer_id: anyId.nullable().nullish(),
		salesforce_account_id: anyId.nullable().nullish(),
		auth_expiration_seconds: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		status_last_updated: z.string().nullable().nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		handle: z.string().nullish(),
		settings: accountSettingsRecord.nullish(),
		status: z.string().nullish(),
		workos_connection_ids: z.array(z.string().nullable()).nullish(),
		workos_directory_ids: z.array(z.string().nullable()).nullish(),
		workos_organization_id: anyId.nullable().nullish(),
		plan_type: z.string().nullish(),
		plan_tier: z.string().nullable().nullish(),
		self_serve: z.boolean().nullish(),
		scim_state: z.string().nullish(),
		sso_state: z.string().nullish(),
		billing_email: z.string().nullable().nullish(),
		features: z.array(z.string().nullable()).nullish(),
		object_access_controls_readable_only: z.boolean().nullish(),
		max_deployments_per_workspace: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		work_pool_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		non_mex_work_pool_limit: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		mex_work_pool_limit: z.union([z.number(), z.string()]).nullish(),
		run_retention_days: z.union([z.number(), z.string()]).nullish(),
		audit_log_retention_days: z.union([z.number(), z.string()]).nullish(),
		automations_limit: z.union([z.number(), z.string()]).nullish(),
	}),
	'account.update': z.null(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'account.getSettings': z.json(),
	'account.updateSettings': z.null(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'account.listDomains': z.json(),
	'account.replaceDomains': z.null(),
	'account.getUsageLimits': z.looseObject({
		audit_log_retention_days: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		automations_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		automation_actions_rate_limit: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		automation_actions_rate_limit_interval_seconds: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		log_rate_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		max_deployments_per_workspace: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		mex_compute_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		mex_concurrency_limit: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		mex_work_pool_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		non_mex_work_pool_limit: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		orchestration_rate_limit: z
			.union([z.number(), z.string()])
			.nullable()
			.nullish(),
		run_retention_days: z.union([z.number(), z.string()]).nullable().nullish(),
		user_limit: z.union([z.number(), z.string()]).nullish(),
		free_user_slots: z.union([z.number(), z.string()]).nullable().nullish(),
		work_pool_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		workspace_limit: z.union([z.number(), z.string()]).nullish(),
	}),
	'account.getUsage': z.array(workspaceUsageResponseRecord),
	'rateLimits.getStatus': z.looseObject({
		exceeded_buckets: z.array(z.string().nullable()).nullish(),
	}),
	'rateLimits.getUsage': z.looseObject({
		account: z.string().nullish(),
		since: z.string().nullish(),
		until: z.string().nullish(),
		minutes: z.array(z.string().nullable()).nullish(),
		keys: z.record(z.string(), rateLimitUsageByKeyRecord).nullish(),
	}),
	'rateLimits.getApiUsage': z.looseObject({
		account: z.string().nullish(),
		since: z.string().nullish(),
		until: z.string().nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		minutes: z.array(z.string().nullable()).nullish(),
		groups: z.record(z.string(), rateLimitGroupedUsageByGroupRecord).nullish(),
	}),
	'rateLimits.getEventUsage': z.looseObject({
		account: z.string().nullish(),
		since: z.string().nullish(),
		until: z.string().nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		minutes: z.array(z.string().nullable()).nullish(),
		groups: z.record(z.string(), rateLimitGroupedUsageByGroupRecord).nullish(),
	}),
	'rateLimits.listAllocations': z.array(workspaceRateLimitAllocationRecord),
	'rateLimits.saveAllocations': z.array(workspaceRateLimitAllocationRecord),
	'billing.get': z.looseObject({
		stripe_customer_id: anyId.nullable().nullish(),
		self_serve: z.boolean().nullish(),
		has_payment_method: z.boolean().nullish(),
		plan_type: z.string().nullish(),
		plan_tier: z.string().nullable().nullish(),
		users: billingObjectDetailsResponseRecord.nullish(),
		workspaces: billingObjectDetailsResponseRecord.nullish(),
		annual_billing: z.boolean().nullish(),
		cancel_at_period_end: z.boolean().nullish(),
		trial_start: z.string().nullable().nullish(),
		trial_end: z.string().nullable().nullish(),
		billing_enabled: z.boolean().nullish(),
	}),
	'billing.getRestrictions': z.looseObject({
		can_upgrade: z.boolean().nullish(),
		can_cancel: z.boolean().nullish(),
		available_tiers: z.array(z.string().nullable()).nullish(),
	}),
	'billing.getAlertThresholds': z.looseObject({
		alert_kind: z.string().nullish(),
		thresholds: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'billing.saveAlertThresholds': z.json(),
	'billing.updateSlots': z.null(),
	'teams.list': z.array(teamResponseRecord),
	'teams.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		workos_directory_group_id: anyId.nullable().nullish(),
		memberships: z.array(teamMemberResponseRecord).nullish(),
		workspaces: z.array(teamWorkspaceAccessRecord).nullish(),
	}),
	'teams.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		workos_directory_group_id: anyId.nullable().nullish(),
		memberships: z.array(teamMemberResponseRecord).nullish(),
		workspaces: z.array(teamWorkspaceAccessRecord).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'teams.update': z.json(),
	'teams.remove': z.null(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'teams.addMembers': z.json(),
	'teams.removeMember': z.null(),
	'members.list': z.array(accountMembershipsResponseRecord),
	'members.count': z.union([z.number(), z.string()]),
	'members.get': z.looseObject({
		id: recordId,
		created: z.string().nullish(),
		updated: z.string().nullish(),
		actor_id: anyId.nullish(),
		account_id: anyId.nullish(),
		user_id: anyId.nullable().nullish(),
		handle: z.string().nullish(),
		first_name: z.string().nullable().nullish(),
		last_name: z.string().nullable().nullish(),
		email: z.string().nullable().nullish(),
		account_role_id: anyId.nullish(),
		account_role_name: z.string().nullish(),
		directory_id: anyId.nullable().nullish(),
		timezone: z.string().nullable().nullish(),
		teams: z.array(teamSummaryRecord).nullish(),
		active: z.boolean().nullish(),
	}),
	'members.getByUser': z.looseObject({
		id: recordId,
		created: z.string().nullish(),
		updated: z.string().nullish(),
		actor_id: anyId.nullish(),
		account_id: anyId.nullish(),
		user_id: anyId.nullable().nullish(),
		handle: z.string().nullish(),
		first_name: z.string().nullable().nullish(),
		last_name: z.string().nullable().nullish(),
		email: z.string().nullable().nullish(),
		account_role_id: anyId.nullish(),
		account_role_name: z.string().nullish(),
		directory_id: anyId.nullable().nullish(),
		timezone: z.string().nullable().nullish(),
		teams: z.array(teamSummaryRecord).nullish(),
		active: z.boolean().nullish(),
	}),
	'members.getByServiceAccount': z.looseObject({
		id: recordId,
		created: z.string().nullish(),
		updated: z.string().nullish(),
		actor_id: anyId.nullish(),
		account_id: anyId.nullish(),
		user_id: anyId.nullable().nullish(),
		handle: z.string().nullish(),
		first_name: z.string().nullable().nullish(),
		last_name: z.string().nullable().nullish(),
		email: z.string().nullable().nullish(),
		account_role_id: anyId.nullish(),
		account_role_name: z.string().nullish(),
		directory_id: anyId.nullable().nullish(),
		timezone: z.string().nullable().nullish(),
		teams: z.array(teamSummaryRecord).nullish(),
		active: z.boolean().nullish(),
	}),
	'members.updateRole': z.null(),
	'members.setActive': z.null(),
	'members.remove': z.null(),
	'accountRoles.list': z.array(accountRoleRecord),
	'accountRoles.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullable().nullish(),
		name: z.string().nullish(),
		permissions: z.array(z.string().nullable()).nullish(),
		is_system_role: z.boolean().nullish(),
	}),
	'invitations.list': z.array(invitationReadResponseRecord),
	'invitations.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		email: z.string().nullish(),
		account_id: anyId.nullish(),
		account_role_id: anyId.nullish(),
		status: z.string().nullish(),
		expiration: z.string().nullish(),
	}),
	'invitations.create': z.union([
		z.array(invitationReadResponseRecord),
		invitationReadResponseRecord,
	]),
	'invitations.revoke': z.null(),
	'serviceAccounts.list': z.array(botReadResponseRecord),
	'serviceAccounts.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		actor_id: anyId.nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		account_role_name: z.string().nullish(),
		api_key: aPIKeyReadResponseRecord.nullish(),
	}),
	'serviceAccounts.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		actor_id: anyId.nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		account_role_name: z.string().nullish(),
		api_key: aPIKeyCreateResponseRecord.nullish(),
	}),
	'serviceAccounts.update': z.null(),
	'serviceAccounts.remove': z.null(),
	'serviceAccounts.rotateKey': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		actor_id: anyId.nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		account_role_name: z.string().nullish(),
		api_key: aPIKeyCreateResponseRecord.nullish(),
	}),
	'serviceAccounts.listKeys': z.looseObject({
		active_key: aPIKeyReadResponseRecord.nullish(),
		rotating_keys: z.array(aPIKeyReadResponseRecord).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'serviceAccounts.removeKey': z.json(),
	'workspaces.list': z.array(workspaceRecord),
	'workspaces.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		handle: z.string().nullish(),
		default_workspace_role_id: anyId.nullable().nullish(),
		is_public: z.boolean().nullish(),
	}),
	'workspaces.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		handle: z.string().nullish(),
		default_workspace_role_id: anyId.nullable().nullish(),
		is_public: z.boolean().nullish(),
	}),
	'workspaces.update': z.null(),
	'workspaces.getSettings': z.looseObject({
		inherit_default_result_storage: z.boolean().nullish(),
		default_result_storage_block_id: anyId.nullable().nullish(),
	}),
	'workspaces.updateSettings': z.null(),
	'workspaceRoles.list': z.array(workspaceRoleRecord),
	'workspaceRoles.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		permissions: z.array(z.string().nullable()).nullish(),
		scopes: z.array(z.string().nullable()).nullish(),
		inherited_role_id: anyId.nullable().nullish(),
	}),
	'workspaceRoles.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account_id: anyId.nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		permissions: z.array(z.string().nullable()).nullish(),
		scopes: z.array(z.string().nullable()).nullish(),
		inherited_role_id: anyId.nullable().nullish(),
	}),
	'workspaceRoles.update': z.null(),
	'workspaceRoles.remove': z.null(),
	'workspaceRoles.listScopes': z.array(workspaceScopeRecord),
	'access.listUsers': z.array(workspaceUserAccessResponseRecord),
	'access.saveUser': z.union([
		workspaceUserAccessResponseRecord,
		z.array(workspaceUserAccessResponseRecord),
	]),
	'access.removeUser': z.null(),
	'access.listServiceAccounts': z.array(workspaceBotAccessResponseRecord),
	'access.saveServiceAccount': z.union([
		workspaceBotAccessResponseRecord,
		z.array(workspaceBotAccessResponseRecord),
	]),
	'access.removeServiceAccount': z.null(),
	'access.listTeams': z.array(workspaceTeamAccessResponseRecord),
	'access.saveTeams': z.array(workspaceTeamAccessRecord),
	'access.removeTeam': z.null(),
	'me.get': z.looseObject({
		id: recordId,
		handle: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		location: z.string().nullable().nullish(),
		personal_account_id: anyId.nullable().nullish(),
		settings: userSettingsRecord.nullable().nullish(),
	}),
	'me.listAccounts': z.array(userAccountResponseRecord),
	'me.listWorkspaces': z.array(userWorkspaceResponseRecord),
	'me.listScopes': z.array(z.string().nullable()),
	'flows.list': z.array(flowRecord),
	'flows.count': z.union([z.number(), z.string()]),
	'flows.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		archived: z.boolean().nullish(),
		archived_at: z.string().nullable().nullish(),
	}),
	'flows.getByName': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		archived: z.boolean().nullish(),
		archived_at: z.string().nullable().nullish(),
	}),
	'flows.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		archived: z.boolean().nullish(),
		archived_at: z.string().nullable().nullish(),
	}),
	'flows.update': z.null(),
	'flows.archive': z.null(),
	'flows.unarchive': z.null(),
	'flows.remove': z.null(),
	'flows.archiveMany': z.looseObject({
		results: z.array(flowBulkArchiveResultRecord),
	}),
	'flows.unarchiveMany': z.looseObject({
		results: z.array(flowBulkArchiveResultRecord),
	}),
	'flows.removeMany': z.looseObject({
		deleted: z.array(z.string().nullable()).nullish(),
	}),
	'deployments.list': z.array(deploymentResponseRecord),
	'deployments.count': z.union([z.number(), z.string()]),
	// Open JSON in infra_overrides, job_variables, parameters, parameter_openapi_schema, pull_steps: the API leaves the shape to the customer or does not document it.
	'deployments.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		infra_overrides: z.record(z.string(), z.json()).nullable().nullish(),
		name: z.string().nullish(),
		version_id: anyId.nullable().nullish(),
		version: z.string().nullable().nullish(),
		version_info: versionInfoRecord.nullable().nullish(),
		branch: z.string().nullable().nullish(),
		root: z.string().nullable().nullish(),
		base: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		flow_id: anyId.nullish(),
		schedule: z
			.union([intervalScheduleRecord, cronScheduleRecord, rRuleScheduleRecord])
			.nullable()
			.nullish(),
		is_schedule_active: z.boolean().nullish(),
		paused: z.boolean().nullish(),
		disabled: z.boolean().nullish(),
		pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
		schedules: z.array(deploymentScheduleRecord).nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		global_concurrency_limit: globalConcurrencyLimitResponseRecord
			.nullable()
			.nullish(),
		concurrency_options: concurrencyOptionsRecord.nullable().nullish(),
		job_variables: z.record(z.string(), z.json()).nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		work_queue_name: z.string().nullable().nullish(),
		work_queue_id: anyId.nullable().nullish(),
		last_polled: z.string().nullable().nullish(),
		parameter_openapi_schema: z
			.record(z.string(), z.json())
			.nullable()
			.nullish(),
		path: z.string().nullable().nullish(),
		pull_steps: z.array(z.record(z.string(), z.json())).nullable().nullish(),
		entrypoint: z.string().nullable().nullish(),
		manifest_path: z.string().nullable().nullish(),
		storage_document_id: anyId.nullable().nullish(),
		infrastructure_document_id: anyId.nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		enforce_parameter_schema: z.boolean().nullish(),
	}),
	// Open JSON in infra_overrides, job_variables, parameters, parameter_openapi_schema, pull_steps: the API leaves the shape to the customer or does not document it.
	'deployments.getByName': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		infra_overrides: z.record(z.string(), z.json()).nullable().nullish(),
		name: z.string().nullish(),
		version_id: anyId.nullable().nullish(),
		version: z.string().nullable().nullish(),
		version_info: versionInfoRecord.nullable().nullish(),
		branch: z.string().nullable().nullish(),
		root: z.string().nullable().nullish(),
		base: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		flow_id: anyId.nullish(),
		schedule: z
			.union([intervalScheduleRecord, cronScheduleRecord, rRuleScheduleRecord])
			.nullable()
			.nullish(),
		is_schedule_active: z.boolean().nullish(),
		paused: z.boolean().nullish(),
		disabled: z.boolean().nullish(),
		pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
		schedules: z.array(deploymentScheduleRecord).nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		global_concurrency_limit: globalConcurrencyLimitResponseRecord
			.nullable()
			.nullish(),
		concurrency_options: concurrencyOptionsRecord.nullable().nullish(),
		job_variables: z.record(z.string(), z.json()).nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		work_queue_name: z.string().nullable().nullish(),
		work_queue_id: anyId.nullable().nullish(),
		last_polled: z.string().nullable().nullish(),
		parameter_openapi_schema: z
			.record(z.string(), z.json())
			.nullable()
			.nullish(),
		path: z.string().nullable().nullish(),
		pull_steps: z.array(z.record(z.string(), z.json())).nullable().nullish(),
		entrypoint: z.string().nullable().nullish(),
		manifest_path: z.string().nullable().nullish(),
		storage_document_id: anyId.nullable().nullish(),
		infrastructure_document_id: anyId.nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		enforce_parameter_schema: z.boolean().nullish(),
	}),
	// Open JSON in parameters, context, job_variables: the API leaves the shape to the customer or does not document it.
	'deployments.run': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		flow_id: anyId.nullish(),
		flow_name: z.string().nullable().nullish(),
		flow_version: z.string().nullable().nullish(),
		state_id: anyId.nullable().nullish(),
		deployment_id: anyId.nullable().nullish(),
		deployment_version_id: anyId.nullable().nullish(),
		deployment_version_info: versionInfoRecord.nullable().nullish(),
		deployment_version: z.string().nullable().nullish(),
		work_queue_id: anyId.nullable().nullish(),
		work_queue_name: z.string().nullable().nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		idempotency_key: z.string().nullable().nullish(),
		context: z.record(z.string(), z.json()).nullish(),
		empirical_policy: flowRunPolicyRecord.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		parent_task_run_id: anyId.nullable().nullish(),
		state_type: z.string().nullable().nullish(),
		state_name: z.string().nullable().nullish(),
		run_count: z.union([z.number(), z.string()]).nullish(),
		expected_start_time: z.string().nullable().nullish(),
		next_scheduled_start_time: z.string().nullable().nullish(),
		start_time: z.string().nullable().nullish(),
		end_time: z.string().nullable().nullish(),
		total_run_time: z.union([z.number(), z.string()]).nullish(),
		estimated_run_time: z.union([z.number(), z.string()]).nullish(),
		estimated_start_time_delta: z.union([z.number(), z.string()]).nullish(),
		auto_scheduled: z.boolean().nullish(),
		infrastructure_document_id: anyId.nullable().nullish(),
		infrastructure_pid: z.string().nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		work_pool_id: anyId.nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
		state: stateRecord.nullable().nullish(),
		job_variables: z.record(z.string(), z.json()).nullable().nullish(),
	}),
	'deployments.runMany': z.looseObject({
		results: z.array(flowRunCreateResultRecord),
	}),
	// Open JSON in infra_overrides, job_variables, parameters, parameter_openapi_schema, pull_steps: the API leaves the shape to the customer or does not document it.
	'deployments.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		infra_overrides: z.record(z.string(), z.json()).nullable().nullish(),
		name: z.string().nullish(),
		version_id: anyId.nullable().nullish(),
		version: z.string().nullable().nullish(),
		version_info: versionInfoRecord.nullable().nullish(),
		branch: z.string().nullable().nullish(),
		root: z.string().nullable().nullish(),
		base: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		flow_id: anyId.nullish(),
		schedule: z
			.union([intervalScheduleRecord, cronScheduleRecord, rRuleScheduleRecord])
			.nullable()
			.nullish(),
		is_schedule_active: z.boolean().nullish(),
		paused: z.boolean().nullish(),
		disabled: z.boolean().nullish(),
		pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
		schedules: z.array(deploymentScheduleRecord).nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		global_concurrency_limit: globalConcurrencyLimitResponseRecord
			.nullable()
			.nullish(),
		concurrency_options: concurrencyOptionsRecord.nullable().nullish(),
		job_variables: z.record(z.string(), z.json()).nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		work_queue_name: z.string().nullable().nullish(),
		work_queue_id: anyId.nullable().nullish(),
		last_polled: z.string().nullable().nullish(),
		parameter_openapi_schema: z
			.record(z.string(), z.json())
			.nullable()
			.nullish(),
		path: z.string().nullable().nullish(),
		pull_steps: z.array(z.record(z.string(), z.json())).nullable().nullish(),
		entrypoint: z.string().nullable().nullish(),
		manifest_path: z.string().nullable().nullish(),
		storage_document_id: anyId.nullable().nullish(),
		infrastructure_document_id: anyId.nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		enforce_parameter_schema: z.boolean().nullish(),
	}),
	'deployments.update': z.null(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'deployments.pause': z.json(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'deployments.resume': z.json(),
	'deployments.remove': z.null(),
	'deployments.removeMany': z.looseObject({
		deleted: z.array(z.string().nullable()).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'deployments.scheduleRuns': z.json(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'deployments.branch': z.json(),
	'schedules.list': z.array(deploymentScheduleResponseRecord),
	'schedules.create': z.array(deploymentScheduleResponseRecord),
	'schedules.update': z.null(),
	'schedules.remove': z.null(),
	'deploymentVersions.list': z.looseObject({
		results: z.array(deploymentVersionResponseRecord),
		count: z.union([z.number(), z.string()]).nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		pages: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
	}),
	// Open JSON in infra_overrides, pull_steps, parameters, parameter_openapi_schema, job_variables: the API leaves the shape to the customer or does not document it.
	'deploymentVersions.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		infra_overrides: z.record(z.string(), z.json()).nullable().nullish(),
		description: z.string().nullable().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		entrypoint: z.string().nullable().nullish(),
		pull_steps: z.array(z.record(z.string(), z.json())).nullable().nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		parameter_openapi_schema: z
			.record(z.string(), z.json())
			.nullable()
			.nullish(),
		enforce_parameter_schema: z.boolean().nullish(),
		work_queue_id: anyId.nullable().nullish(),
		work_queue_name: z.string().nullable().nullish(),
		job_variables: z.record(z.string(), z.json()).nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		deployment_id: anyId.nullish(),
		version_info: versionInfoRecord.nullish(),
		last_active: z.string().nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
	}),
	'deploymentVersions.promote': z.boolean(),
	'deploymentVersions.remove': z.null(),
	'deployments.getAccess': z.looseObject({
		manage_actors: z.array(objectActorAccessRecord).nullish(),
		run_actors: z.array(objectActorAccessRecord).nullish(),
		view_actors: z.array(objectActorAccessRecord).nullish(),
	}),
	'deployments.replaceAccess': z.null(),
	'flowRuns.list': z.array(flowRunResponseRecord),
	'flowRuns.count': z.union([z.number(), z.string()]),
	// Open JSON in parameters, context, job_variables: the API leaves the shape to the customer or does not document it.
	'flowRuns.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		flow_id: anyId.nullish(),
		flow_name: z.string().nullable().nullish(),
		flow_version: z.string().nullable().nullish(),
		state_id: anyId.nullable().nullish(),
		deployment_id: anyId.nullable().nullish(),
		deployment_version_id: anyId.nullable().nullish(),
		deployment_version_info: versionInfoRecord.nullable().nullish(),
		deployment_version: z.string().nullable().nullish(),
		work_queue_id: anyId.nullable().nullish(),
		work_queue_name: z.string().nullable().nullish(),
		parameters: z.record(z.string(), z.json()).nullish(),
		idempotency_key: z.string().nullable().nullish(),
		context: z.record(z.string(), z.json()).nullish(),
		empirical_policy: flowRunPolicyRecord.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		parent_task_run_id: anyId.nullable().nullish(),
		state_type: z.string().nullable().nullish(),
		state_name: z.string().nullable().nullish(),
		run_count: z.union([z.number(), z.string()]).nullish(),
		expected_start_time: z.string().nullable().nullish(),
		next_scheduled_start_time: z.string().nullable().nullish(),
		start_time: z.string().nullable().nullish(),
		end_time: z.string().nullable().nullish(),
		total_run_time: z.union([z.number(), z.string()]).nullish(),
		estimated_run_time: z.union([z.number(), z.string()]).nullish(),
		estimated_start_time_delta: z.union([z.number(), z.string()]).nullish(),
		auto_scheduled: z.boolean().nullish(),
		infrastructure_document_id: anyId.nullable().nullish(),
		infrastructure_pid: z.string().nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		work_pool_id: anyId.nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
		state: stateRecord.nullable().nullish(),
		job_variables: z.record(z.string(), z.json()).nullable().nullish(),
	}),
	'flowRuns.getHistory': z.array(historyResponseRecord),
	'flowRuns.getLateness': z.union([z.number(), z.string()]).nullable(),
	// Open JSON in nodes: the API leaves the shape to the customer or does not document it.
	'flowRuns.getGraph': z.looseObject({
		start_time: z.string().nullish(),
		end_time: z.string().nullable().nullish(),
		root_node_ids: z.array(z.string().nullable()).nullish(),
		nodes: z.array(z.array(z.json())).nullish(),
		artifacts: z.array(graphArtifactRecord).nullish(),
		states: z.array(graphStateRecord).nullish(),
	}),
	'flowRuns.listArtifacts': z.array(artifactRecord),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'flowRuns.listEvents': z.json(),
	'flowRuns.listStates': z.array(stateRecord),
	'flowRuns.update': z.null(),
	'flowRuns.updateDetails': z.null(),
	'flowRuns.updateLabels': z.null(),
	'flowRuns.setState': z.looseObject({
		state: flowRunStateRecord.nullable().nullish(),
		status: z.string().nullish(),
		details: z
			.union([
				stateAcceptDetailsRecord,
				stateWaitDetailsRecord,
				stateRejectDetailsRecord,
				stateAbortDetailsRecord,
			])
			.nullish(),
	}),
	'flowRuns.setStateMany': z.looseObject({
		results: z.array(flowRunOrchestrationResultRecord),
	}),
	'flowRuns.resume': z.looseObject({
		state: stateRecord.nullable().nullish(),
		status: z.string().nullish(),
		details: z
			.union([
				stateAcceptDetailsRecord,
				stateWaitDetailsRecord,
				stateRejectDetailsRecord,
				stateAbortDetailsRecord,
			])
			.nullish(),
	}),
	'flowRuns.remove': z.null(),
	'flowRuns.removeMany': z.looseObject({
		deleted: z.array(z.string().nullable()).nullish(),
	}),
	'flowRunInputs.list': z.array(flowRunInputRecord),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'flowRunInputs.get': z.json(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'flowRunInputs.create': z.json(),
	'flowRunInputs.remove': z.null(),
	'flowRuns.getTokenUsage': z.looseObject({
		flow_runs: z.array(flowRunTokenUsageRecord).nullish(),
	}),
	'taskRuns.list': z.array(taskRunRecord),
	'taskRuns.count': z.union([z.number(), z.string()]),
	'taskRuns.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		flow_run_id: anyId.nullable().nullish(),
		task_key: z.string().nullish(),
		dynamic_key: z.string().nullish(),
		cache_key: z.string().nullable().nullish(),
		cache_expiration: z.string().nullable().nullish(),
		task_version: z.string().nullable().nullish(),
		empirical_policy: taskRunPolicyRecord.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		state_id: anyId.nullable().nullish(),
		task_inputs: z
			.record(
				z.string(),
				z.array(
					z.union([
						taskRunResultRecord,
						flowRunResultRecord,
						parameterRecord,
						constantRecord,
					]),
				),
			)
			.nullish(),
		state_type: z.string().nullable().nullish(),
		state_name: z.string().nullable().nullish(),
		run_count: z.union([z.number(), z.string()]).nullish(),
		flow_run_run_count: z.union([z.number(), z.string()]).nullish(),
		expected_start_time: z.string().nullable().nullish(),
		next_scheduled_start_time: z.string().nullable().nullish(),
		start_time: z.string().nullable().nullish(),
		end_time: z.string().nullable().nullish(),
		total_run_time: z.union([z.number(), z.string()]).nullish(),
		estimated_run_time: z.union([z.number(), z.string()]).nullish(),
		estimated_start_time_delta: z.union([z.number(), z.string()]).nullish(),
		state: stateRecord.nullable().nullish(),
	}),
	'taskRuns.getHistory': z.array(historyResponseRecord),
	'taskRuns.listArtifacts': z.array(artifactRecord),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'taskRuns.listStates': z.json(),
	'taskRuns.rename': z.null(),
	'taskRuns.remove': z.null(),
	'logs.list': z.array(logRecord),
	'logs.summarize': z.looseObject({
		result: z.string().nullable().nullish(),
		detail: z.string().nullable().nullish(),
	}),
	'traces.get': z.looseObject({
		spans: z.array(spanResponseRecord).nullish(),
		next_cursor: z.string().nullable().nullish(),
		prev_cursor: z.string().nullable().nullish(),
	}),
	'traces.findByRun': z.looseObject({
		trace_id: anyId.nullish(),
		span_id: anyId.nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'metrics.getFlowRun': z.record(z.string(), z.json()),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'metrics.listFlowRunNames': z.record(z.string(), z.json()),
	'managedExecution.getUsage': z.looseObject({
		account: z.string().nullish(),
		workspace: z.string().nullish(),
		since: z.string().nullish(),
		until: z.string().nullish(),
		current: usageCurrentRecord.nullish(),
		total_used_seconds: z.union([z.number(), z.string()]).nullish(),
		total_run_count: z.union([z.number(), z.string()]).nullish(),
		group_by: z.string().nullable().nullish(),
		buckets: z.array(usageBucketRecord).nullish(),
		groups: z.array(usageResourceGroupRecord).nullable().nullish(),
	}),
	'managedExecution.get': z.looseObject({
		compute_usage_seconds: z.union([z.number(), z.string()]).nullish(),
		compute_usage_limit_seconds: z.union([z.number(), z.string()]).nullish(),
		mex_concurrency_limit: z.union([z.number(), z.string()]).nullish(),
		mex_work_pool_limit: z.union([z.number(), z.string()]).nullish(),
		next_compute_usage_reset_date: z.string().nullable().nullish(),
	}),
	'artifacts.list': z.array(artifactRecord),
	'artifacts.listLatest': z.array(artifactCollectionRecord),
	'artifacts.count': z.union([z.number(), z.string()]),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'artifacts.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		key: z.string().nullable().nullish(),
		type: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		data: z
			.union([z.record(z.string(), z.json()), z.json()])
			.nullable()
			.nullish(),
		metadata_: z.record(z.string(), z.string()).nullable().nullish(),
		flow_run_id: anyId.nullable().nullish(),
		task_run_id: anyId.nullable().nullish(),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'artifacts.getLatest': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		key: z.string().nullish(),
		latest_id: anyId.nullish(),
		type: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		data: z
			.union([z.record(z.string(), z.json()), z.json()])
			.nullable()
			.nullish(),
		metadata_: z.record(z.string(), z.string()).nullable().nullish(),
		flow_run_id: anyId.nullable().nullish(),
		task_run_id: anyId.nullable().nullish(),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'artifacts.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		key: z.string().nullable().nullish(),
		type: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		data: z
			.union([z.record(z.string(), z.json()), z.json()])
			.nullable()
			.nullish(),
		metadata_: z.record(z.string(), z.string()).nullable().nullish(),
		flow_run_id: anyId.nullable().nullish(),
		task_run_id: anyId.nullable().nullish(),
	}),
	'artifacts.update': z.null(),
	'artifacts.remove': z.null(),
	'workPools.list': z.array(workPoolResponseRecord),
	'workPools.count': z.union([z.number(), z.string()]),
	// Open JSON in base_job_template: the API leaves the shape to the customer or does not document it.
	'workPools.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		type: z.string().nullish(),
		base_job_template: z.record(z.string(), z.json()).nullish(),
		pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
		is_paused: z.boolean().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		is_push_pool: z.boolean().nullish(),
		is_mex_pool: z.boolean().nullish(),
		status: z.string().nullable().nullish(),
		default_queue_id: anyId.nullish(),
		storage_configuration: workPoolStorageConfigurationRecord.nullish(),
		last_polled: z.string().nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'workPools.listTypes': z.record(z.string(), z.json()),
	// Open JSON in base_job_template: the API leaves the shape to the customer or does not document it.
	'workPools.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		type: z.string().nullish(),
		base_job_template: z.record(z.string(), z.json()).nullish(),
		pending_claim: pendingClaimPolicyRecord.nullable().nullish(),
		is_paused: z.boolean().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		is_push_pool: z.boolean().nullish(),
		is_mex_pool: z.boolean().nullish(),
		status: z.string().nullable().nullish(),
		default_queue_id: anyId.nullish(),
		storage_configuration: workPoolStorageConfigurationRecord.nullish(),
		last_polled: z.string().nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
	}),
	'workPools.update': z.null(),
	'workPools.remove': z.null(),
	'workPools.getConcurrency': z.looseObject({
		active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		queues: z.array(workQueueConcurrencyStatusDetailRecord).nullish(),
		pool_slots: z.array(flowRunSlotSummaryRecord).nullish(),
		count: z.union([z.number(), z.string()]).nullable().nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		pages: z.union([z.number(), z.string()]).nullable().nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
	}),
	'workPools.getAccess': z.looseObject({
		manage_actors: z.array(objectActorAccessRecord).nullish(),
		run_actors: z.array(objectActorAccessRecord).nullish(),
		view_actors: z.array(objectActorAccessRecord).nullish(),
	}),
	'workPools.replaceAccess': z.null(),
	'workers.list': z.array(workerRecord),
	'workers.remove': z.null(),
	'workQueues.list': z.array(workQueueResponseRecord),
	'workQueues.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		is_paused: z.boolean().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		priority: z.union([z.number(), z.string()]).nullish(),
		work_pool_id: anyId.nullable().nullish(),
		filter: queueFilterRecord.nullable().nullish(),
		last_polled: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		work_pool: workPoolRecord.nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
	}),
	'workQueues.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		is_paused: z.boolean().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullable().nullish(),
		priority: z.union([z.number(), z.string()]).nullish(),
		work_pool_id: anyId.nullable().nullish(),
		filter: queueFilterRecord.nullable().nullish(),
		last_polled: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		work_pool: workPoolRecord.nullable().nullish(),
		created_by: createdByRecord.nullable().nullish(),
		updated_by: updatedByRecord.nullable().nullish(),
		active_slots: z.union([z.number(), z.string()]).nullable().nullish(),
		work_pool_name: z.string().nullable().nullish(),
	}),
	'workQueues.update': z.null(),
	'workQueues.remove': z.null(),
	'workQueues.getStatus': z.looseObject({
		healthy: z.boolean().nullish(),
		late_runs_count: z.union([z.number(), z.string()]).nullish(),
		last_polled: z.string().nullable().nullish(),
		health_check_policy: workQueueHealthPolicyRecord.nullish(),
	}),
	'automations.list': z.array(automationRecord),
	'automations.count': z.union([z.number(), z.string()]),
	'automations.get': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		trigger: z
			.union([
				eventTriggerRecord,
				metricTriggerRecord,
				compoundTriggerRecord,
				sequenceTriggerRecord,
			])
			.nullish(),
		actions: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_trigger: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_resolve: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullish(),
		actor: actorReferenceRecord.nullable().nullish(),
	}),
	'automations.listByResource': z.array(automationRecord),
	'automations.create': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		trigger: z
			.union([
				eventTriggerRecord,
				metricTriggerRecord,
				compoundTriggerRecord,
				sequenceTriggerRecord,
			])
			.nullish(),
		actions: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_trigger: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_resolve: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullish(),
		actor: actorReferenceRecord.nullable().nullish(),
	}),
	'automations.replace': z.null(),
	'automations.setEnabled': z.null(),
	'automations.remove': z.null(),
	'managedAutomations.list': z.array(managedAutomationResponseRecord),
	'managedAutomations.listTypes': z.array(managedAutomationTypeResponseRecord),
	// Open JSON in settings: the API leaves the shape to the customer or does not document it.
	'managedAutomations.save': z.looseObject({
		type: z.string().nullish(),
		settings: z.record(z.string(), z.json()).nullish(),
		enabled: z.boolean().nullish(),
		automation: automationRecord.nullish(),
	}),
	'managedAutomations.remove': z.null(),
	'slas.list': z.array(serviceLevelAgreementRecord),
	'slas.get': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		trigger: z
			.union([
				eventTriggerRecord,
				metricTriggerRecord,
				compoundTriggerRecord,
				sequenceTriggerRecord,
			])
			.nullish(),
		actions: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_trigger: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_resolve: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		severity: z.string().nullish(),
		type: z.string().nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullable().nullish(),
		actor: actorReferenceRecord.nullable().nullish(),
	}),
	'slas.create': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		trigger: z
			.union([
				eventTriggerRecord,
				metricTriggerRecord,
				compoundTriggerRecord,
				sequenceTriggerRecord,
			])
			.nullish(),
		actions: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_trigger: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		actions_on_resolve: z
			.array(
				z.union([
					doNothingRecord,
					runDeploymentRecord,
					runExecutionPlanRecord,
					pauseDeploymentRecord,
					resumeDeploymentRecord,
					pauseScheduleForFlowRunRecord,
					resumeScheduleRecord,
					cancelFlowRunRecord,
					deleteFlowRunRecord,
					changeFlowRunStateRecord,
					pauseWorkQueueRecord,
					resumeWorkQueueRecord,
					sendNotificationRecord,
					callWebhookRecord,
					pauseAutomationRecord,
					resumeAutomationRecord,
					suspendFlowRunRecord,
					resumeFlowRunRecord,
					declareIncidentRecord,
					pauseWorkPoolRecord,
					resumeWorkPoolRecord,
					slaViolationRecord,
					sendEmailNotificationRecord,
					sendPrefectNotificationRecord,
					archiveFlowRecord,
					unarchiveFlowRecord,
					sendSlackMessageRecord,
					sendTeamsMessageRecord,
					sendRunNotificationsRecord,
				]),
			)
			.nullish(),
		labels: z
			.record(
				z.string(),
				z.union([z.boolean(), z.union([z.number(), z.string()]), z.string()]),
			)
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		severity: z.string().nullish(),
		type: z.string().nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullable().nullish(),
		actor: actorReferenceRecord.nullable().nullish(),
	}),
	'slas.setEnabled': z.boolean(),
	'slas.remove': z.boolean(),
	'webhooks.list': z.array(webhookReadRecord),
	'webhooks.get': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		service_account_id: anyId.nullable().nullish(),
		template: z.string().nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullable().nullish(),
		slug: z.string().nullish(),
		service_account: botPartialRecord.nullable().nullish(),
	}),
	'webhooks.create': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		service_account_id: anyId.nullable().nullish(),
		template: z.string().nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullable().nullish(),
		slug: z.string().nullish(),
	}),
	'webhooks.replace': z.null(),
	'webhooks.setEnabled': z.null(),
	'webhooks.rotate': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		enabled: z.boolean().nullish(),
		service_account_id: anyId.nullable().nullish(),
		template: z.string().nullish(),
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		account: z.string().nullish(),
		workspace: z.string().nullable().nullish(),
		slug: z.string().nullish(),
	}),
	'webhooks.remove': z.null(),
	'events.list': z.looseObject({
		events: z.array(receivedEventRecord),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'events.nextPage': z.looseObject({
		events: z.array(receivedEventRecord),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'events.count': z.array(eventCountRecord),
	'events.listAccount': z.looseObject({
		events: z.array(receivedEventRecord),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'events.nextAccountPage': z.looseObject({
		events: z.array(receivedEventRecord),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'events.create': z.null(),
	'tags.list': z.looseObject({
		results: z.array(tagRecord),
		count: z.union([z.number(), z.string()]).nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		pages: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
	}),
	'tags.remove': z.null(),
	'resources.list': z.looseObject({
		resources: z.array(z.record(z.string(), z.string())),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'resources.nextPage': z.looseObject({
		resources: z.array(z.record(z.string(), z.string())),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'assets.list': z.array(assetCatalogItemRecord),
	'assets.get': z.looseObject({
		key: z.string().nullish(),
		properties: assetPropertiesRecord.nullish(),
		last_seen: z.string().nullish(),
		latest_reference: latestReferenceRecord.nullish(),
		latest_materialization: latestMaterializationRecord.nullish(),
	}),
	'assets.search': z.looseObject({
		assets: z.array(assetCatalogItemRecord),
		dependencies: z.array(assetDependencyRecord).nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'assets.nextPage': z.looseObject({
		assets: z.array(assetCatalogItemRecord),
		dependencies: z.array(assetDependencyRecord).nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullable().nullish(),
	}),
	'assets.getNeighbors': z.looseObject({
		assets: z.record(z.string(), assetCatalogItemRecord).nullish(),
		dependencies: z.array(assetGraphDependencyRecord).nullish(),
		root_asset_key: z.string().nullish(),
	}),
	'assets.listMaterializations': z.array(materializationEventRecord),
	'assets.remove': z.null(),
	'variables.list': z.array(variableRecord),
	'variables.count': z.union([z.number(), z.string()]),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'variables.getByName': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		value: z
			.union([
				z.string(),
				z.union([z.number(), z.string()]),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'variables.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		value: z
			.union([
				z.string(),
				z.union([z.number(), z.string()]),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'variables.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		value: z
			.union([
				z.string(),
				z.union([z.number(), z.string()]),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.nullable()
			.nullish(),
		tags: z.array(z.string().nullable()).nullish(),
	}),
	'variables.update': z.null(),
	'variables.updateByName': z.null(),
	'variables.remove': z.null(),
	'variables.removeByName': z.null(),
	'concurrencyLimits.list': z.array(globalConcurrencyLimitResponseRecord),
	'concurrencyLimits.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		active: z.boolean().nullish(),
		name: z.string().nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		active_slots: z.union([z.number(), z.string()]).nullish(),
		slot_decay_per_second: z.union([z.number(), z.string()]).nullish(),
	}),
	'concurrencyLimits.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		active: z.boolean().nullish(),
		name: z.string().nullish(),
		limit: z.union([z.number(), z.string()]).nullish(),
		active_slots: z.union([z.number(), z.string()]).nullish(),
		denied_slots: z.union([z.number(), z.string()]).nullish(),
		slot_decay_per_second: z.union([z.number(), z.string()]).nullish(),
		avg_slot_occupancy_seconds: z.union([z.number(), z.string()]).nullish(),
	}),
	'concurrencyLimits.update': z.null(),
	'concurrencyLimits.remove': z.null(),
	'tagLimits.list': z.array(concurrencyLimitRecord),
	'tagLimits.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		tag: z.string().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullish(),
		active_slots: z.array(z.string().nullable()).nullish(),
	}),
	'tagLimits.save': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		tag: z.string().nullish(),
		concurrency_limit: z.union([z.number(), z.string()]).nullish(),
		active_slots: z.array(z.string().nullable()).nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'tagLimits.reset': z.json(),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'tagLimits.remove': z.json(),
	'blockTypes.list': z.array(blockTypeRecord),
	'blockTypes.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		slug: z.string().nullish(),
		logo_url: z.string().nullable().nullish(),
		documentation_url: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		code_example: z.string().nullable().nullish(),
		is_protected: z.boolean().nullish(),
	}),
	'blockTypes.listSchemas': z.array(blockSchemaRecord),
	'blocks.list': z.array(blockDocumentRecord),
	'blocks.count': z.union([z.number(), z.string()]),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'blocks.get': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
		block_schema_id: anyId.nullish(),
		block_schema: blockSchemaRecord.nullable().nullish(),
		block_type_id: anyId.nullish(),
		block_type_name: z.string().nullable().nullish(),
		block_type: blockTypeRecord.nullable().nullish(),
		block_document_references: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
		is_anonymous: z.boolean().nullish(),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'blocks.getByName': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
		block_schema_id: anyId.nullish(),
		block_schema: blockSchemaRecord.nullable().nullish(),
		block_type_id: anyId.nullish(),
		block_type_name: z.string().nullable().nullish(),
		block_type: blockTypeRecord.nullable().nullish(),
		block_document_references: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
		is_anonymous: z.boolean().nullish(),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'blocks.create': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
		block_schema_id: anyId.nullish(),
		block_schema: blockSchemaRecord.nullable().nullish(),
		block_type_id: anyId.nullish(),
		block_type_name: z.string().nullable().nullish(),
		block_type: blockTypeRecord.nullable().nullish(),
		block_document_references: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
		is_anonymous: z.boolean().nullish(),
	}),
	'blocks.update': z.null(),
	'blocks.remove': z.null(),
	'blocks.getAccess': z.looseObject({
		manage_actors: z.array(objectActorAccessRecord).nullish(),
		view_actors: z.array(objectActorAccessRecord).nullish(),
	}),
	'blocks.replaceAccess': z.null(),
	'savedSearches.list': z.array(savedSearchRecord),
	'savedSearches.save': z.looseObject({
		id: recordId,
		created: z.string().nullable().nullish(),
		updated: z.string().nullable().nullish(),
		name: z.string().nullish(),
		filters: z.array(savedSearchFilterRecord).nullish(),
	}),
	'savedSearches.remove': z.null(),
	'publications.list': z.looseObject({
		results: z.array(publicationResponseRecord),
		next_cursor: z.string().nullable().nullish(),
	}),
	'publications.get': z.looseObject({
		id: recordId,
		account_id: anyId.nullish(),
		workspace_id: anyId.nullish(),
		enabled: z.boolean().nullish(),
		event: z.array(z.string().nullable()).nullish(),
		resource: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		related: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		subscriber_count: z.union([z.number(), z.string()]).nullish(),
	}),
	'publications.listSubscribers': z.looseObject({
		results: z.array(publicationSubscriberRecord),
		next_cursor: z.string().nullable().nullish(),
	}),
	'publications.create': z.looseObject({
		id: recordId,
		account_id: anyId.nullish(),
		workspace_id: anyId.nullish(),
		enabled: z.boolean().nullish(),
		event: z.array(z.string().nullable()).nullish(),
		resource: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		related: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		subscriber_count: z.union([z.number(), z.string()]).nullish(),
	}),
	'publications.update': z.looseObject({
		id: recordId,
		account_id: anyId.nullish(),
		workspace_id: anyId.nullish(),
		enabled: z.boolean().nullish(),
		event: z.array(z.string().nullable()).nullish(),
		resource: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		related: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		subscriber_count: z.union([z.number(), z.string()]).nullish(),
	}),
	'publications.remove': z.null(),
	'subscriptions.list': z.looseObject({
		results: z.array(subscriptionResponseRecord),
		next_cursor: z.string().nullable().nullish(),
	}),
	'subscriptions.get': z.looseObject({
		id: recordId,
		account_id: anyId.nullish(),
		workspace_id: anyId.nullish(),
		publication_id: anyId.nullish(),
		enabled: z.boolean().nullish(),
		event: z.array(z.string().nullable()).nullish(),
		resource: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		related: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		publication_enabled: z.boolean().nullable().nullish(),
		publication_exists: z.boolean().nullish(),
	}),
	'subscriptions.create': z.looseObject({
		id: recordId,
		account_id: anyId.nullish(),
		workspace_id: anyId.nullish(),
		publication_id: anyId.nullish(),
		enabled: z.boolean().nullish(),
		event: z.array(z.string().nullable()).nullish(),
		resource: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		related: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		publication_enabled: z.boolean().nullable().nullish(),
		publication_exists: z.boolean().nullish(),
	}),
	'subscriptions.update': z.looseObject({
		id: recordId,
		account_id: anyId.nullish(),
		workspace_id: anyId.nullish(),
		publication_id: anyId.nullish(),
		enabled: z.boolean().nullish(),
		event: z.array(z.string().nullable()).nullish(),
		resource: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		related: z
			.array(
				z.record(
					z.string(),
					z.union([z.string(), z.array(z.string().nullable())]),
				),
			)
			.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		publication_enabled: z.boolean().nullable().nullish(),
		publication_exists: z.boolean().nullish(),
	}),
	'subscriptions.remove': z.null(),
	'agentSessions.list': z.looseObject({
		sessions: z.array(agentSessionRecord).nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'agentSessions.getSummary': z.looseObject({
		session_id: anyId.nullish(),
		usage: agentSessionUsageRecord.nullish(),
	}),
	'agentSessions.getStatus': z.looseObject({
		session_id: anyId.nullish(),
		state: agentSessionCollectionStateRecord.nullish(),
		execution: agentSessionExecutionRecord.nullish(),
	}),
	'agentSessions.listActivity': z.looseObject({
		session_id: anyId.nullish(),
		activity: z
			.array(
				z.union([agentOperationActivityRecord, agentObservationActivityRecord]),
			)
			.nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'executionPlans.listRuns': z.looseObject({
		context: fleetContextRecord.nullish(),
		runs: z.array(executionPlanRunRecord).nullish(),
		next_cursor: z.string().nullable().nullish(),
	}),
	'executionPlans.countRuns': z.looseObject({
		context: fleetContextRecord.nullish(),
		count: z.union([z.number(), z.string()]).nullish(),
	}),
};
