import type { routes } from './endpoints/routes';

export type Document = {
	query: string;
	/** The field of the reply that holds the result. */
	field: string;
	/** The arguments travel as one input object. */
	input?: boolean;
	/** The part of the result the operation is for. */
	needs?: string;
	/** Ids that the API wants as whole numbers. */
	integers?: readonly string[];
	/** The arguments are written into the document; the names listed hold enum values. */
	inline?: readonly string[];
};

// One fixed GraphQL document per operation, checked against https://api-docs.pipefy.com/reference/overview
export const documents: Record<keyof typeof routes, Document> = {
	'users.me': {
		query:
			'query { me { id uuid name email username locale timezone currentOrganizationRole displayName } }',
		field: 'me',
	},
	'users.get': {
		query: 'query($id: ID!) { user(id: $id) { id name email username } }',
		field: 'user',
	},
	'users.suggest': {
		query:
			'query($after: String, $first: Int, $orgUuid: ID!) { usersSuggestions(after: $after, first: $first, orgUuid: $orgUuid) { nodes { id user { id uuid name email roleName } organization { id uuid name } repo { id uuid name } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'usersSuggestions',
	},
	'users.setFavoritePipes': {
		query:
			'mutation($input: SetFavoritePipesInput!) { setFavoritePipes(input: $input) { success } }',
		field: 'setFavoritePipes',
		input: true,
	},
	'organizations.list': {
		query:
			'query($ids: [ID!], $order: Boolean) { organizations(ids: $ids, order: $order) { id uuid name planName role membersCount pipesCount createdAt } }',
		field: 'organizations',
	},
	'organizations.get': {
		query:
			'query($id: ID!) { organization(id: $id) { id uuid name planName role membersCount pipesCount createdAt onlyAdminCanCreatePipes onlyAdminCanInviteUsers ssoEnabled customDomain daysToExpirePlan createdBy { id uuid name email } } }',
		field: 'organization',
	},
	'organizations.getSettings': {
		query:
			'query($id: ID!) { organizationSettings(id: $id) { id uuid name locale onlyAdminCanCreatePipes onlyAdminCanInviteUsers companyGuestCanCreatePipe groupsProvisioningEnabled userProvisioningEnabled ssoEnabled ssoOnly displayPipefyLogo createdAt parent { id name } child { id name } } }',
		field: 'organizationSettings',
	},
	'organizations.create': {
		query:
			'mutation($input: CreateOrganizationInput!) { createOrganization(input: $input) { organization { id uuid name } } }',
		field: 'createOrganization',
		input: true,
	},
	'organizations.update': {
		query:
			'mutation($input: UpdateOrganizationInput!) { updateOrganization(input: $input) { organization { id name onlyAdminCanCreatePipes onlyAdminCanInviteUsers } } }',
		field: 'updateOrganization',
		input: true,
	},
	'organizations.delete': {
		query:
			'mutation($input: DeleteOrganizationInput!) { deleteOrganization(input: $input) { success } }',
		field: 'deleteOrganization',
		input: true,
	},
	'organizations.updateAiSettings': {
		query:
			'mutation($input: UpdateAiSettingsInput!) { updateAiSettings(input: $input) { success organizationPreferences { aiEnabled aiAssistantsEnabled aiCopilotEnabled pipeAiAgentsEnabled } } }',
		field: 'updateAiSettings',
		input: true,
	},
	'members.list': {
		query:
			'query($organizationId: ID!) { organization(id: $organizationId) { id members { role_name customRole billable joinedAt user { id uuid name email } } } }',
		field: 'organization',
		needs: 'members',
	},
	'members.listOfPipe': {
		query:
			'query($pipeId: ID!) { pipe(id: $pipeId) { id uuid members { role_name customRole billable joinedAt user { id uuid name email } } } }',
		field: 'pipe',
		needs: 'members',
	},
	'members.listOfDatabase': {
		query:
			'query($tableId: ID!) { table(id: $tableId) { id uuid members { role_name customRole billable joinedAt user { id uuid name email } } } }',
		field: 'table',
		needs: 'members',
	},
	'members.invite': {
		query:
			'mutation($input: InviteMembersInput!) { inviteMembers(input: $input) { users { id uuid name email } errors { index message } } }',
		field: 'inviteMembers',
		input: true,
	},
	'members.setRole': {
		query:
			'mutation($input: SetRoleInput!) { setRole(input: $input) { member { role_name user { id uuid name email } } } }',
		field: 'setRole',
		input: true,
	},
	'members.setRoles': {
		query:
			'mutation($input: SetRolesInput!) { setRoles(input: $input) { members { role_name user { id uuid name email } } errors } }',
		field: 'setRoles',
		input: true,
	},
	'members.removeFromOrganization': {
		query:
			'mutation($input: RemoveUserFromOrgInput!) { removeUserFromOrg(input: $input) { success } }',
		field: 'removeUserFromOrg',
		input: true,
	},
	'members.removeFromPipe': {
		query:
			'mutation($input: RemoveMembersFromPipeInput!) { removeMembersFromPipe(input: $input) { success removedUsersUuids removedGroupsUuids errors } }',
		field: 'removeMembersFromPipe',
		input: true,
	},
	'members.removeUserFromPipe': {
		query:
			'mutation($input: RemoveUserFromPipeInput!) { removeUserFromPipe(input: $input) { success } }',
		field: 'removeUserFromPipe',
		input: true,
	},
	'members.removeFromDatabase': {
		query:
			'mutation($input: RemoveUserFromTableInput!) { removeUserFromTable(input: $input) { success } }',
		field: 'removeUserFromTable',
		input: true,
	},
	'members.export': {
		query:
			'mutation { exportOrganizationMembers(input: { $args }) { success url errors } }',
		field: 'exportOrganizationMembers',
		inline: [],
	},
	'roles.listAvailable': {
		query:
			'query($resourceType: Resources!, $resourceUuid: ID!) { availableRoles(resourceType: $resourceType, resourceUuid: $resourceUuid) }',
		field: 'availableRoles',
	},
	'roles.listAssignable': {
		query: 'query { assignableRoles($args) { name uuid title } }',
		field: 'assignableRoles',
		inline: [],
	},
	'roles.listChoosable': {
		query:
			'query { choosableRoles($args) { edges { node { name title description custom } } pageInfo { endCursor hasNextPage } } }',
		field: 'choosableRoles',
		inline: [],
	},
	'roles.getPermissions': {
		query:
			'query { permissionsByRoleId($args) { role { id name title isCustom } permissions { id name resourceType selected enabled } permissionSession { name permissions { id name resourceType selected enabled } } } }',
		field: 'permissionsByRoleId',
		inline: [],
	},
	'roles.create': {
		query:
			'mutation($input: CreateCustomRoleInput!) { createCustomRole(input: $input) { success role { id uuid name title description isCustom } } }',
		field: 'createCustomRole',
		input: true,
	},
	'roles.setPermissions': {
		query:
			'mutation($input: SaveRolePermissionInput!) { saveRolePermission(input: $input) { success } }',
		field: 'saveRolePermission',
		input: true,
	},
	'roles.delete': {
		query:
			'mutation($input: DeleteCustomRoleInput!) { deleteCustomRole(input: $input) { success } }',
		field: 'deleteCustomRole',
		input: true,
	},
	'groups.list': {
		query:
			'query($after: String, $first: Int, $organizationUuid: ID!) { groups(after: $after, first: $first, organizationUuid: $organizationUuid) { nodes { id uuid name description totalUsers provisioned createdAt updatedAt } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'groups',
	},
	'groups.get': {
		query:
			'query { group($args) { uuid name description totalUsers createdAt updatedAt } }',
		field: 'group',
		inline: [],
	},
	'groups.listMembers': {
		query:
			'query { groupUsers($args) { edges { node { id email name uuid avatarUrl roleName } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'groupUsers',
		inline: [],
	},
	'groups.listOwners': {
		query:
			'query { groupOwners($args) { owners { id uuid name email avatarUrl } maxAllowedOwners } }',
		field: 'groupOwners',
		inline: [],
	},
	'groups.listPossibleOwners': {
		query:
			'query { usersAvailableToBecomeGroupOwners($args) { edges { node { id uuid name email avatarUrl } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'usersAvailableToBecomeGroupOwners',
		inline: [],
	},
	'groups.listInterfaces': {
		query:
			'query { interfacesAvailableToGroup($args) { edges { node { availableRoles interface { id name } } } pageInfo { endCursor hasNextPage } totalCount } }',
		field: 'interfacesAvailableToGroup',
		inline: [],
	},
	'groups.create': {
		query:
			'mutation($organizationUuid: ID!, $name: String!, $description: String, $userUuids: [ID!]) { createGroup(input: { organizationUuid: $organizationUuid, name: $name, description: $description, userUuids: $userUuids }) { success group { uuid name } } }',
		field: 'createGroup',
	},
	'groups.addMembers': {
		query:
			'mutation($input: InviteUserToGroupInput!) { inviteUserToGroup(input: $input) { success users { id uuid name email } } }',
		field: 'inviteUserToGroup',
		input: true,
	},
	'serviceAccounts.create': {
		query:
			'mutation($input: CreateServiceAccountInput!) { createServiceAccount(input: $input) { success serviceAccount { id uuid name email description role { id name } client { id secret } token { endpoint } } } }',
		field: 'createServiceAccount',
		input: true,
	},
	'serviceAccounts.delete': {
		query:
			'mutation($input: DeleteServiceAccountInput!) { deleteServiceAccount(input: $input) { success } }',
		field: 'deleteServiceAccount',
		input: true,
	},
	'pipes.search': {
		query:
			'query($organizationId: ID!, $name: String) { organization(id: $organizationId) { id name pipes(name_search: $name) { id uuid name description color icon public cards_count opened_cards_count } } }',
		field: 'organization',
		needs: 'pipes',
	},
	'pipes.list': {
		query:
			'query($ids: [ID!]!) { pipes(ids: $ids) { id uuid name description color icon public cards_count opened_cards_count organizationId phases { id name } } }',
		field: 'pipes',
	},
	'pipes.get': {
		query:
			'query($id: ID!) { pipe(id: $id) { id uuid suid name description color icon noun public organizationId emailAddress cards_count opened_cards_count users_count startFormPhaseId expiration_time_by_unit expiration_unit only_admin_can_remove_cards only_assignees_can_edit_cards title_field { id label } labels { id name color } start_form_fields { id internal_id uuid label type required editable description help options index is_multiple custom_validation connectedRepo { __typename ...on PublicPipe { id name } ...on PublicTable { id name } } } phases { id uuid name description color done index cards_count lateness_time fields { id internal_id uuid label type required options } } } }',
		field: 'pipe',
	},
	'pipes.create': {
		query:
			'mutation($input: CreatePipeInput!) { createPipe(input: $input) { pipe { id uuid name startFormPhaseId phases { id name done } start_form_fields { id internal_id label type } labels { id name color } } } }',
		field: 'createPipe',
		input: true,
	},
	'pipes.update': {
		query:
			'mutation($input: UpdatePipeInput!) { updatePipe(input: $input) { pipe { id uuid name color icon noun } } }',
		field: 'updatePipe',
		input: true,
	},
	'pipes.setPublicForm': {
		query:
			'mutation($input: UpdatePipeInput!) { updatePipe(input: $input) { pipe { id name public publicForm { active url title } } } }',
		field: 'updatePipe',
		input: true,
	},
	'pipes.setCardRules': {
		query:
			'mutation($input: UpdatePipeInput!) { updatePipe(input: $input) { pipe { id name only_admin_can_remove_cards only_assignees_can_edit_cards } } }',
		field: 'updatePipe',
		input: true,
	},
	'pipes.clone': {
		query:
			'mutation($input: ClonePipesInput!) { clonePipes(input: $input) { pipes { id uuid name phases { id name } } } }',
		field: 'clonePipes',
		input: true,
	},
	'pipes.delete': {
		query:
			'mutation($input: DeletePipeInput!) { deletePipe(input: $input) { success } }',
		field: 'deletePipe',
		input: true,
	},
	'pipes.listTemplates': {
		query: 'query { pipe_templates { id name icon image } }',
		field: 'pipe_templates',
	},
	'pipes.setSummaryFields': {
		query:
			'mutation($input: SetSummaryAttributesInput!) { setSummaryAttributes(input: $input) { summary_attributes } }',
		field: 'setSummaryAttributes',
		input: true,
	},
	'pipes.setHiddenButtons': {
		query:
			'mutation { updateRepoPreferences(input: { $args }) { repoPreferences { hiddenTopButtons hiddenStartFormAttributes } } }',
		field: 'updateRepoPreferences',
		inline: [],
	},
	'phases.get': {
		query:
			'query($id: ID!) { phase(id: $id) { id uuid name description color done index lateness_time cards_count can_receive_card_directly_from_draft repo_id cards_can_be_moved_to_phases { id name } next_phase_ids previous_phase_ids fields { id internal_id uuid label type required editable description help options index is_multiple custom_validation connectedRepo { __typename ...on PublicPipe { id name } ...on PublicTable { id name } } } } }',
		field: 'phase',
	},
	'phases.create': {
		query:
			'mutation($input: CreatePhaseInput!) { createPhase(input: $input) { phase { id uuid name description color done index lateness_time cards_count can_receive_card_directly_from_draft } } }',
		field: 'createPhase',
		input: true,
	},
	'phases.update': {
		query:
			'mutation($input: UpdatePhaseInput!) { updatePhase(input: $input) { phase { id uuid name description color done index lateness_time cards_count can_receive_card_directly_from_draft } } }',
		field: 'updatePhase',
		input: true,
	},
	'phases.updateSettings': {
		query:
			'mutation($input: SettingsInput!) { phaseSettings(input: $input) { id name description color done latenessTime canReceiveCardDirectlyFromDraft identifyTask } }',
		field: 'phaseSettings',
		input: true,
	},
	'phases.setMoves': {
		query: 'mutation { updatePhaseJumps(input: { $args }) { success } }',
		field: 'updatePhaseJumps',
		inline: [],
	},
	'phases.delete': {
		query:
			'mutation($input: DeletePhaseInput!) { deletePhase(input: $input) { success } }',
		field: 'deletePhase',
		input: true,
	},
	'phases.setPublicForm': {
		query:
			'mutation($input: configurePublicPhaseFormLinkInput!) { configurePublicPhaseFormLink(input: $input) { active url } }',
		field: 'configurePublicPhaseFormLink',
		input: true,
	},
	'fields.create': {
		query:
			'mutation($input: CreatePhaseFieldInput!) { createPhaseField(input: $input) { phase_field { id internal_id uuid label type required editable description help options index is_multiple custom_validation connectedRepo { __typename ...on PublicPipe { id name } ...on PublicTable { id name } } } } }',
		field: 'createPhaseField',
		input: true,
	},
	'fields.update': {
		query:
			'mutation($input: UpdatePhaseFieldInput!) { updatePhaseField(input: $input) { phase_field { id internal_id uuid label type required editable description help options index is_multiple custom_validation connectedRepo { __typename ...on PublicPipe { id name } ...on PublicTable { id name } } } } }',
		field: 'updatePhaseField',
		input: true,
	},
	'fields.delete': {
		query:
			'mutation($input: DeletePhaseFieldInput!) { deletePhaseField(input: $input) { success } }',
		field: 'deletePhaseField',
		input: true,
	},
	'fields.archive': {
		query:
			'mutation($uuid: String!) { archiveField(input: { uuid: $uuid }) { success } }',
		field: 'archiveField',
	},
	'fields.unarchive': {
		query:
			'mutation($uuid: String!) { unarchiveField(input: { uuid: $uuid }) { success } }',
		field: 'unarchiveField',
	},
	'fields.moveUp': {
		query: 'mutation { moveUpPhaseField(input: { $args }) { success } }',
		field: 'moveUpPhaseField',
		inline: [],
	},
	'fields.moveDown': {
		query: 'mutation { moveDownPhaseField(input: { $args }) { success } }',
		field: 'moveDownPhaseField',
		inline: [],
	},
	'fields.listDependencies': {
		query:
			'query($fieldUuid: ID!) { field(fieldUuid: $fieldUuid) { dependentAutomations { nodes { id name } totalCount } dependentAiAgents { nodes { id name } totalCount } dependentConditionals { nodes { id name } totalCount } dependentConnections { nodes { id name url } totalCount } dependentDynamicFields { nodes { id name url } totalCount } dependentEmailTemplates { nodes { id name url } totalCount } } }',
		field: 'field',
	},
	'fieldConditions.list': {
		query:
			'query($phaseId: ID!) { phase(id: $phaseId) { id name fieldConditions { id name phase { id name } condition { id expressions { id structure_id field_address operation value } expressions_structure } actions { id actionId whenEvaluator phase { id name } phaseField { id internal_id label } } } } }',
		field: 'phase',
		needs: 'fieldConditions',
	},
	'fieldConditions.get': {
		query:
			'query($id: ID!) { fieldCondition(id: $id) { id name phase { id name } condition { id expressions { id structure_id field_address operation value } expressions_structure } actions { id actionId whenEvaluator phase { id name } phaseField { id internal_id label } } } }',
		field: 'fieldCondition',
	},
	'fieldConditions.create': {
		query:
			'mutation($input: createFieldConditionInput!) { createFieldCondition(input: $input) { fieldCondition { id name phase { id name } condition { id expressions { id structure_id field_address operation value } expressions_structure } actions { id actionId whenEvaluator phase { id name } phaseField { id internal_id label } } } } }',
		field: 'createFieldCondition',
		input: true,
	},
	'fieldConditions.update': {
		query:
			'mutation($input: UpdateFieldConditionInput!) { updateFieldCondition(input: $input) { fieldCondition { id name phase { id name } condition { id expressions { id structure_id field_address operation value } expressions_structure } actions { id actionId whenEvaluator phase { id name } phaseField { id internal_id label } } } } }',
		field: 'updateFieldCondition',
		input: true,
	},
	'fieldConditions.setOrder': {
		query:
			'mutation($input: setFieldConditionOrderInput!) { setFieldConditionOrder(input: $input) { fieldConditions { id name } } }',
		field: 'setFieldConditionOrder',
		input: true,
	},
	'fieldConditions.delete': {
		query:
			'mutation($input: DeleteFieldConditionInput!) { deleteFieldCondition(input: $input) { success } }',
		field: 'deleteFieldCondition',
		input: true,
	},
	'labels.create': {
		query:
			'mutation($input: CreateLabelInput!) { createLabel(input: $input) { label { id name color } } }',
		field: 'createLabel',
		input: true,
	},
	'labels.update': {
		query:
			'mutation($input: UpdateLabelInput!) { updateLabel(input: $input) { label { id name color } } }',
		field: 'updateLabel',
		input: true,
	},
	'labels.delete': {
		query:
			'mutation($input: DeleteLabelInput!) { deleteLabel(input: $input) { success } }',
		field: 'deleteLabel',
		input: true,
	},
	'cards.list': {
		query:
			'query($after: String, $first: Int, $pipe_id: ID!, $search: CardSearch, $pipeRelationId: ID, $throughConnectors: ReferenceConnectorFieldInput) { cards(after: $after, first: $first, pipe_id: $pipe_id, search: $search, pipeRelationId: $pipeRelationId, throughConnectors: $throughConnectors) { nodes { id uuid title url done late expired overdue due_date createdAt updated_at finished_at current_phase { id name } assignees { id uuid name email } labels { id name } fields { name value field { id internal_id } } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'cards',
	},
	'cards.listAll': {
		query:
			'query($after: String, $first: Int, $filter: AdvancedSearch, $pipeId: ID!) { allCards(after: $after, first: $first, filter: $filter, pipeId: $pipeId) { nodes { id uuid title url done late expired overdue due_date createdAt updated_at finished_at current_phase { id name } assignees { id uuid name email } labels { id name } fields { name value field { id internal_id } } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'allCards',
	},
	'cards.listInPhase': {
		query:
			'query($phaseId: ID!, $first: Int, $after: String) { phase(id: $phaseId) { id name cards_count cards(first: $first, after: $after) { nodes { id uuid title url done late expired overdue due_date createdAt updated_at finished_at current_phase { id name } assignees { id uuid name email } labels { id name } fields { name value field { id internal_id } } } totalCount pageInfo { endCursor hasNextPage } } } }',
		field: 'phase',
		needs: 'cards',
	},
	'cards.find': {
		query:
			'query($after: String, $first: Int, $pipeId: ID!, $search: FindCards!) { findCards(after: $after, first: $first, pipeId: $pipeId, search: $search) { nodes { id uuid title url done late expired overdue due_date createdAt updated_at finished_at current_phase { id name } assignees { id uuid name email } labels { id name } fields { name value field { id internal_id } } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'findCards',
	},
	'cards.search': {
		query:
			'query($organizationId: ID!, $pipeIds: [Int!]!, $pagination: ReportPaginationInput!, $sortBy: ReportSortDirectionInput!, $filter: ReportCardsFilter, $partialPipeAccess: Boolean) { cardSearch(organizationId: $organizationId, pipeIds: $pipeIds, pagination: $pagination, sortBy: $sortBy, filter: $filter, partialPipeAccess: $partialPipeAccess) { count next_page previous_page wait cards { id title current_phase { id name } pipe { id name } } } }',
		field: 'cardSearch',
		integers: ['pipeIds'],
	},
	'cards.query': {
		query:
			'query($repoId: ID!, $phaseId: ID, $searchTerm: String, $where: FilterSet, $orderBy: [OrderBy!], $first: Int, $after: String) { records(repoId: $repoId, phaseId: $phaseId, searchTerm: $searchTerm, where: $where, orderBy: $orderBy, first: $first, after: $after) { totalCount pageInfo { endCursor hasNextPage } edges { node { id uuid title createdAt updatedAt finishedAt dueDate currentPhase { id name done } assignees { id name } labels { id name } createdBy { id name } fields { name value field { id uuid } } } } } }',
		field: 'records',
	},
	'cards.get': {
		query:
			'query($id: ID!) { card(id: $id) { id uuid suid title url done late expired overdue due_date createdAt updated_at finished_at started_current_phase_at current_phase_age comments_count attachments_count checklist_items_count checklist_items_checked_count creatorEmail emailMessagingAddress pipe { id uuid name } current_phase { id name } createdBy { id uuid name email } assignees { id uuid name email } labels { id name color } fields { name value array_value datetime_value float_value filled_at updated_at field { id internal_id label type } } comments { id text author_name created_at author { id name } } attachments { path url createdAt field { id label } } phases_history { phase { id name } firstTimeIn lastTimeIn lastTimeOut duration became_late } child_relations { id name source_type pipe { id name } cards { id title } } parent_relations { id name source_type pipe { id name } cards { id title } } } }',
		field: 'card',
	},
	'cards.getRequest': {
		query:
			'query($id: ID!) { ticket(id: $id) { id uuid title createdAt emailMessagingAddress createdBy { id name } currentPhase { id name } repo { id uuid name } fieldValues { value array_value field { id label type } } phasesHistory { createdAt duration phase { id name } } } }',
		field: 'ticket',
	},
	'cards.create': {
		query:
			'mutation($input: CreateCardInput!) { createCard(input: $input) { card { id uuid title url due_date updated_at current_phase { id name } assignees { id uuid name email } labels { id name } } } }',
		field: 'createCard',
		input: true,
	},
	'cards.update': {
		query:
			'mutation($input: UpdateCardInput!) { updateCard(input: $input) { card { id uuid title url due_date updated_at current_phase { id name } assignees { id uuid name email } labels { id name } } } }',
		field: 'updateCard',
		input: true,
	},
	'cards.updateField': {
		query:
			'mutation($input: UpdateCardFieldInput!) { updateCardField(input: $input) { success card { id uuid title url due_date updated_at current_phase { id name } assignees { id uuid name email } labels { id name } } } }',
		field: 'updateCardField',
		input: true,
	},
	'cards.updateFields': {
		query:
			'mutation($input: UpdateFieldsValuesInput!) { updateFieldsValues(input: $input) { success userErrors { field message } updatedNode { ...on Card { id title updated_at fields { name value field { id } } } ...on TableRecord { id title updated_at record_fields { name value field { id } } } } } }',
		field: 'updateFieldsValues',
		input: true,
	},
	'cards.move': {
		query:
			'mutation($input: MoveCardToPhaseInput!) { moveCardToPhase(input: $input) { card { id uuid title url due_date updated_at current_phase { id name } assignees { id uuid name email } labels { id name } } } }',
		field: 'moveCardToPhase',
		input: true,
	},
	'cards.duplicate': {
		query:
			'mutation { cardDuplicate(input: { $args }) { card { id title current_phase { id name } } } }',
		field: 'cardDuplicate',
		inline: [],
	},
	'cards.delete': {
		query:
			'mutation($input: DeleteCardInput!) { deleteCard(input: $input) { success } }',
		field: 'deleteCard',
		input: true,
	},
	'cards.connect': {
		query:
			'mutation($input: CreateCardRelationInput!) { createCardRelation(input: $input) { cardRelation { id parentId childId sourceId sourceType } } }',
		field: 'createCardRelation',
		input: true,
	},
	'cards.listActivities': {
		query:
			'query { activities($args) { edges { node { __typename ...on PhaseActivity { timestamp kind target direction } ...on EmailActivity { timestamp inboxEmailId shortBody address attachmentsCount } } } pageInfo { endCursor hasNextPage } } }',
		field: 'activities',
		inline: ['order'],
	},
	'cards.import': {
		query:
			'mutation($input: CardsImporterInput!) { cardsImporter(input: $input) { cardsImportation { id status importedCards url createdAt createdBy { id name } } } }',
		field: 'cardsImporter',
		input: true,
	},
	'cards.listImports': {
		query:
			'query($pipeId: ID!, $status: [String!]) { cardsImportations(pipeId: $pipeId, status: $status) { id status importedCards url createdAt createdBy { id name } } }',
		field: 'cardsImportations',
	},
	'cards.listDeleted': {
		query:
			'query($pipeId: ID!, $first: Int, $after: String) { deletedCards(pipeId: $pipeId, first: $first, after: $after) { edges { node { id title deletedAt expirationDate createdAt createdBy { id name } phaseName } } pageInfo { endCursor hasNextPage } } }',
		field: 'deletedCards',
	},
	'comments.create': {
		query:
			'mutation($input: CreateCommentInput!) { createComment(input: $input) { comment { id text author_name created_at } } }',
		field: 'createComment',
		input: true,
	},
	'comments.update': {
		query:
			'mutation($input: UpdateCommentInput!) { updateComment(input: $input) { comment { id text author_name created_at } } }',
		field: 'updateComment',
		input: true,
	},
	'comments.delete': {
		query:
			'mutation($input: DeleteCommentInput!) { deleteComment(input: $input) { success } }',
		field: 'deleteComment',
		input: true,
	},
	'tasks.list': {
		query:
			'query { tasks($args) { edges { node { id title done countFulfilled cardId dueDate phase { id name } repo { id name } } } pageInfo { endCursor hasNextPage } } }',
		field: 'tasks',
		inline: ['status', 'order'],
	},
	'tasks.get': {
		query:
			'query { task($args) { id title done countFulfilled repo { id name } phase { id name } phaseFormLink { url slug } assignees { type status user { id } } } }',
		field: 'task',
		inline: [],
	},
	'tasks.create': {
		query:
			'mutation { createTask(input: { $args }) { task { id title phase { id name } assignees { type status user { id } } } } }',
		field: 'createTask',
		inline: [],
	},
	'emails.list': {
		query:
			'query($cardId: ID!) { card(id: $cardId) { id title inbox_emails { id type state subject from fromName to cc bcc body clean_text sent_via_automation message_id created_at updated_at user { id name } attachments { id filename originalFilename public_url fileUrl } } } }',
		field: 'card',
		needs: 'inbox_emails',
	},
	'emails.get': {
		query:
			'query { inboxEmail($args) { id from fromName to main_to cc bcc subject state origin sent_via_automation message_id clean_text clean_html card { id } pipe { id } attachments { filename public_url originalFilename downloadUrl } } }',
		field: 'inboxEmail',
		inline: [],
	},
	'emails.send': {
		query:
			'mutation($cardId: ID!, $from: String!, $to: [String!]!, $subject: String!, $text: String, $html: String, $cc: [String!], $bcc: [String!], $fromName: String, $repoId: ID) { createAndSendInboxEmail(input: { cardId: $cardId, from: $from, to: $to, subject: $subject, text: $text, html: $html, cc: $cc, bcc: $bcc, fromName: $fromName, repoId: $repoId }) { emailSent errors inboxEmail { id from subject state } } }',
		field: 'createAndSendInboxEmail',
	},
	'emails.createDraft': {
		query:
			'mutation($input: CreateInboxEmailInput!) { createInboxEmail(input: $input) { inbox_email { id state subject from to created_at } } }',
		field: 'createInboxEmail',
		input: true,
	},
	'emails.sendDraft': {
		query:
			'mutation($input: SendInboxEmailInput!) { sendInboxEmail(input: $input) { success } }',
		field: 'sendInboxEmail',
		input: true,
	},
	'emails.delete': {
		query:
			'mutation($input: DeleteInboxEmailInput!) { deleteInboxEmail(input: $input) { success } }',
		field: 'deleteInboxEmail',
		input: true,
	},
	'emails.listTemplates': {
		query:
			'query($repoId: ID!, $filterByName: String, $first: Int, $after: String) { emailTemplates(repoId: $repoId, filterByName: $filterByName, first: $first, after: $after) { edges { node { id name subject body fromEmail fromName toEmail ccEmail bccEmail repoId defaultTemplate } } pageInfo { endCursor hasNextPage } } }',
		field: 'emailTemplates',
	},
	'emails.getTemplate': {
		query:
			'query { emailTemplate($args) { id name subject body fromEmail fromName toEmail ccEmail bccEmail repoId defaultTemplate } }',
		field: 'emailTemplate',
		inline: [],
	},
	'emails.renderTemplate': {
		query:
			'query($emailTemplateId: ID!, $cardUuid: ID) { parsedEmailTemplate(emailTemplateId: $emailTemplateId, cardUuid: $cardUuid) { id name subject body fromEmail fromName toEmail ccEmail bccEmail repoId defaultTemplate } }',
		field: 'parsedEmailTemplate',
	},
	'files.createUpload': {
		query:
			'mutation($input: CreatePresignedUrlInput!) { createPresignedUrl(input: $input) { url downloadUrl } }',
		field: 'createPresignedUrl',
		input: true,
	},
	'files.upload': {
		query:
			'mutation($input: CreatePresignedUrlInput!) { createPresignedUrl(input: $input) { url downloadUrl } }',
		field: 'createPresignedUrl',
		input: true,
	},
	'relations.list': {
		query:
			'query($pipeId: ID!) { pipe(id: $pipeId) { id name parentsRelations { id name allChildrenMustBeDoneToFinishParent allChildrenMustBeDoneToMoveParent autoFillFieldEnabled canConnectExistingItems canConnectMultipleItems canCreateNewItems childMustExistToFinishParent childMustExistToMoveParent parent { __typename ...on Pipe { id name } ...on Table { id name } } child { __typename ...on Pipe { id name } ...on Table { id name } } ownFieldMaps { fieldId inputMode value } } childrenRelations { id name allChildrenMustBeDoneToFinishParent allChildrenMustBeDoneToMoveParent autoFillFieldEnabled canConnectExistingItems canConnectMultipleItems canCreateNewItems childMustExistToFinishParent childMustExistToMoveParent parent { __typename ...on Pipe { id name } ...on Table { id name } } child { __typename ...on Pipe { id name } ...on Table { id name } } ownFieldMaps { fieldId inputMode value } } } }',
		field: 'pipe',
		needs: 'childrenRelations',
	},
	'relations.getMany': {
		query:
			'query($ids: [ID!]!) { pipe_relations(ids: $ids) { id name allChildrenMustBeDoneToFinishParent allChildrenMustBeDoneToMoveParent autoFillFieldEnabled canConnectExistingItems canConnectMultipleItems canCreateNewItems childMustExistToFinishParent childMustExistToMoveParent parent { __typename ...on Pipe { id name } ...on Table { id name } } child { __typename ...on Pipe { id name } ...on Table { id name } } ownFieldMaps { fieldId inputMode value } } }',
		field: 'pipe_relations',
	},
	'relations.getManyOfDatabase': {
		query:
			'query($ids: [ID!]!) { table_relations(ids: $ids) { id name allChildrenMustBeDoneToFinishParent allChildrenMustBeDoneToMoveParent canConnectExistingItems canConnectMultipleItems canCreateNewItems childMustExistToFinishParent childMustExistToMoveParent parent { __typename ...on Pipe { id name } ...on Table { id name } } child { __typename ...on Pipe { id name } ...on Table { id name } } } }',
		field: 'table_relations',
	},
	'relations.create': {
		query:
			'mutation($input: CreatePipeRelationInput!) { createPipeRelation(input: $input) { pipeRelation { id name allChildrenMustBeDoneToFinishParent allChildrenMustBeDoneToMoveParent autoFillFieldEnabled canConnectExistingItems canConnectMultipleItems canCreateNewItems childMustExistToFinishParent childMustExistToMoveParent parent { __typename ...on Pipe { id name } ...on Table { id name } } child { __typename ...on Pipe { id name } ...on Table { id name } } ownFieldMaps { fieldId inputMode value } } } }',
		field: 'createPipeRelation',
		input: true,
	},
	'relations.update': {
		query:
			'mutation($input: UpdatePipeRelationInput!) { updatePipeRelation(input: $input) { pipeRelation { id name allChildrenMustBeDoneToFinishParent allChildrenMustBeDoneToMoveParent autoFillFieldEnabled canConnectExistingItems canConnectMultipleItems canCreateNewItems childMustExistToFinishParent childMustExistToMoveParent parent { __typename ...on Pipe { id name } ...on Table { id name } } child { __typename ...on Pipe { id name } ...on Table { id name } } ownFieldMaps { fieldId inputMode value } } } }',
		field: 'updatePipeRelation',
		input: true,
	},
	'relations.delete': {
		query:
			'mutation($input: DeletePipeRelationInput!) { deletePipeRelation(input: $input) { success } }',
		field: 'deletePipeRelation',
		input: true,
	},
	'databases.search': {
		query:
			'query($organizationId: ID!, $first: Int, $after: String) { organization(id: $organizationId) { id name tables(first: $first, after: $after) { nodes { id uuid name description table_records_count } totalCount pageInfo { endCursor hasNextPage } } } }',
		field: 'organization',
		needs: 'tables',
	},
	'databases.list': {
		query:
			'query($ids: [ID!]!) { tables(ids: $ids) { id internal_id uuid name description url authorization table_records_count } }',
		field: 'tables',
	},
	'databases.get': {
		query:
			'query($id: ID!, $throughConnectors: ReferenceConnectorFieldCoreInput) { table(id: $id, throughConnectors: $throughConnectors) { id internal_id uuid name description url icon color noun public authorization table_records_count title_field { id label } statuses { id name } labels { id name color } table_fields { id internal_id uuid label type required unique description help options index is_multiple custom_validation } } }',
		field: 'table',
	},
	'databases.create': {
		query:
			'mutation($input: CreateTableInput!) { createTable(input: $input) { table { id uuid name url } } }',
		field: 'createTable',
		input: true,
	},
	'databases.update': {
		query:
			'mutation($input: UpdateTableInput!) { updateTable(input: $input) { table { id uuid name url } } }',
		field: 'updateTable',
		input: true,
	},
	'databases.setPublicForm': {
		query:
			'mutation($input: UpdateTableInput!) { updateTable(input: $input) { table { id name public publicForm { active url title } } } }',
		field: 'updateTable',
		input: true,
	},
	'databases.setAccess': {
		query:
			'mutation($input: UpdateTableInput!) { updateTable(input: $input) { table { id name authorization } } }',
		field: 'updateTable',
		input: true,
	},
	'databases.delete': {
		query:
			'mutation($input: DeleteTableInput!) { deleteTable(input: $input) { success } }',
		field: 'deleteTable',
		input: true,
	},
	'databases.createField': {
		query:
			'mutation($input: CreateTableFieldInput!) { createTableField(input: $input) { table_field { id internal_id uuid label type required unique description help options index is_multiple custom_validation } } }',
		field: 'createTableField',
		input: true,
	},
	'databases.updateField': {
		query:
			'mutation($input: UpdateTableFieldInput!) { updateTableField(input: $input) { table_field { id internal_id uuid label type required unique description help options index is_multiple custom_validation } } }',
		field: 'updateTableField',
		input: true,
	},
	'databases.setFieldOrder': {
		query:
			'mutation($input: SetTableFieldOrderInput!) { setTableFieldOrder(input: $input) { table_fields { id label } } }',
		field: 'setTableFieldOrder',
		input: true,
	},
	'databases.deleteField': {
		query:
			'mutation($input: DeleteTableFieldInput!) { deleteTableField(input: $input) { success } }',
		field: 'deleteTableField',
		input: true,
	},
	'records.list': {
		query:
			'query($after: String, $first: Int, $search: TableRecordSearch, $table_id: ID!) { table_records(after: $after, first: $first, search: $search, table_id: $table_id) { nodes { id uuid title url done due_date created_at updated_at finished_at status { id name } assignees { id uuid name email } labels { id name } created_by { id uuid name email } record_fields { name value array_value field { id internal_id label type } } } totalCount matchCount pageInfo { endCursor hasNextPage } } }',
		field: 'table_records',
	},
	'records.find': {
		query:
			'query($after: String, $first: Int, $search: FindCards!, $tableId: String!) { findRecords(after: $after, first: $first, search: $search, tableId: $tableId) { nodes { id uuid title url updated_at fields { name value field { id internal_id } } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'findRecords',
	},
	'records.listConnected': {
		query:
			'query($after: String, $first: Int, $search: TableRecordSearch, $tableId: ID!, $throughConnectors: ReferenceConnectorFieldInput!) { connectedTableRecords(after: $after, first: $first, search: $search, tableId: $tableId, throughConnectors: $throughConnectors) { nodes { id uuid title url created_at status { id name } summary { title value } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'connectedTableRecords',
	},
	'records.get': {
		query:
			'query($id: ID!) { table_record(id: $id) { id uuid title url done due_date created_at updated_at finished_at status { id name } assignees { id uuid name email } labels { id name } created_by { id uuid name email } record_fields { name value array_value field { id internal_id label type } } table { id name } parent_relations { id name } } }',
		field: 'table_record',
	},
	'records.create': {
		query:
			'mutation($input: CreateTableRecordInput!) { createTableRecord(input: $input) { table_record { id uuid title url done due_date created_at updated_at finished_at status { id name } assignees { id uuid name email } labels { id name } created_by { id uuid name email } record_fields { name value array_value field { id internal_id label type } } } } }',
		field: 'createTableRecord',
		input: true,
	},
	'records.createConnected': {
		query:
			'mutation($input: CreateTableRecordInRestrictedTableInput!) { createTableRecordInRestrictedTable(input: $input) { tableRecord { id uuid title url created_at } } }',
		field: 'createTableRecordInRestrictedTable',
		input: true,
	},
	'records.update': {
		query:
			'mutation($input: UpdateTableRecordInput!) { updateTableRecord(input: $input) { table_record { id uuid title due_date status { id name } updated_at } } }',
		field: 'updateTableRecord',
		input: true,
	},
	'records.setField': {
		query:
			'mutation($input: SetTableRecordFieldValueInput!) { setTableRecordFieldValue(input: $input) { table_record { id title updated_at } table_record_field { name value } } }',
		field: 'setTableRecordFieldValue',
		input: true,
	},
	'records.delete': {
		query:
			'mutation($input: DeleteTableRecordInput!) { deleteTableRecord(input: $input) { success } }',
		field: 'deleteTableRecord',
		input: true,
	},
	'records.import': {
		query:
			'mutation($input: RecordsImporterInput!) { recordsImporter(input: $input) { recordsImportation { id status importedRecords url createdAt createdBy { id name } } } }',
		field: 'recordsImporter',
		input: true,
	},
	'records.listImports': {
		query:
			'query($status: [String!], $tableId: ID!) { recordsImportations(status: $status, tableId: $tableId) { id status importedRecords url createdAt createdBy { id name } } }',
		field: 'recordsImportations',
	},
	'batches.upsert': {
		query:
			'mutation($input: BatchUpsertInput!) { batchUpsert(input: $input) { batchOperation { id operationType status totalCount resultFile createdAt finishedAt suppressAutomations suppressWebhooks requestedBy { id name } } } }',
		field: 'batchUpsert',
		input: true,
	},
	'batches.export': {
		query:
			'mutation($input: BatchExportDataInput!) { batchExportData(input: $input) { batchOperation { id status operationType } } }',
		field: 'batchExportData',
		input: true,
	},
	'batches.retry': {
		query:
			'mutation($input: ReprocessBatchOperationInput!) { reprocessBatchOperation(input: $input) { batchOperation { id status totalCount finishedAt } } }',
		field: 'reprocessBatchOperation',
		input: true,
	},
	'batches.list': {
		query:
			'query($repoId: ID!, $status: BatchOperationStatus, $first: Int, $after: String) { batchOperations(repoId: $repoId, status: $status, first: $first, after: $after) { edges { node { id operationType status totalCount resultFile createdAt finishedAt suppressAutomations suppressWebhooks requestedBy { id name } } } pageInfo { endCursor hasNextPage } } }',
		field: 'batchOperations',
	},
	'batches.get': {
		query:
			'query($id: ID!) { batchOperation(id: $id) { id operationType status totalCount resultFile createdAt finishedAt suppressAutomations suppressWebhooks requestedBy { id name } } }',
		field: 'batchOperation',
	},
	'batches.getBulkAction': {
		query:
			'query { bulkActionStatus($args) { id status numberOfBuckets processedBuckets erroredBuckets erroredRecordset } }',
		field: 'bulkActionStatus',
		inline: [],
	},
	'reports.list': {
		query:
			'query($after: String, $first: Int, $order: PipeReportsOrder, $pipeUuid: String!, $reportId: ID, $search: String) { pipeReports(after: $after, first: $first, order: $order, pipeUuid: $pipeUuid, reportId: $reportId, search: $search) { nodes { id name color fields filter featuredField createdAt lastUpdatedAt sortBy { field direction } selectedFormulaFields { indexName label selectedFormula } } pageInfo { endCursor hasNextPage } } }',
		field: 'pipeReports',
	},
	'reports.listColumns': {
		query:
			'query($pipeUuid: String!) { pipeReportColumns(pipeUuid: $pipeUuid) { name label type visible archived options { id name } } }',
		field: 'pipeReportColumns',
	},
	'reports.listFilterFields': {
		query:
			'query($pipeUuid: String!) { pipeReportFilterableFields(pipeUuid: $pipeUuid) { title list { label list { name label type options { id name } } } } }',
		field: 'pipeReportFilterableFields',
	},
	'reports.listOrganizationFilterFields': {
		query: 'query { organizationReportFilterableFields { label name type } }',
		field: 'organizationReportFilterableFields',
	},
	'reports.listColors': {
		query: 'query { colors { name uuid } }',
		field: 'colors',
	},
	'reports.create': {
		query:
			'mutation($input: CreatePipeReportInput!) { createPipeReport(input: $input) { pipeReport { id name color fields filter featuredField createdAt lastUpdatedAt sortBy { field direction } selectedFormulaFields { indexName label selectedFormula } } } }',
		field: 'createPipeReport',
		input: true,
	},
	'reports.update': {
		query:
			'mutation($input: UpdatePipeReportInput!) { updatePipeReport(input: $input) { pipeReport { id name color fields filter featuredField createdAt lastUpdatedAt sortBy { field direction } selectedFormulaFields { indexName label selectedFormula } } } }',
		field: 'updatePipeReport',
		input: true,
	},
	'reports.duplicate': {
		query:
			'mutation { duplicatePipeReport(input: { $args }) { pipeReport { id name color createdAt fields filter featuredField } } }',
		field: 'duplicatePipeReport',
		inline: [],
	},
	'reports.delete': {
		query:
			'mutation($input: DeletePipeReportInput!) { deletePipeReport(input: $input) { success } }',
		field: 'deletePipeReport',
		input: true,
	},
	'reports.export': {
		query:
			'mutation($input: ExportPipeReportInput!) { exportPipeReport(input: $input) { pipeReportExport { id state fileURL startedAt finishedAt requestedBy { id name } } } }',
		field: 'exportPipeReport',
		input: true,
	},
	'reports.getExport': {
		query:
			'query($id: ID!) { pipeReportExport(id: $id) { id state fileURL startedAt finishedAt requestedBy { id name } } }',
		field: 'pipeReportExport',
	},
	'reports.listOfOrganization': {
		query:
			'query($after: String, $first: Int, $organizationId: ID!) { organizationReports(after: $after, first: $first, organizationId: $organizationId) { nodes { id name cardCount color fields filter createdAt lastUpdatedAt repos { id name } sortBy { field direction } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'organizationReports',
	},
	'reports.getOfOrganization': {
		query:
			'query($id: ID!) { organizationReport(id: $id) { id name cardCount color fields filter createdAt lastUpdatedAt repos { id name } sortBy { field direction } } }',
		field: 'organizationReport',
	},
	'reports.createForOrganization': {
		query:
			'mutation($input: CreateOrganizationReportInput!) { createOrganizationReport(input: $input) { organizationReport { id name cardCount color fields filter createdAt lastUpdatedAt repos { id name } sortBy { field direction } } } }',
		field: 'createOrganizationReport',
		input: true,
	},
	'reports.updateOfOrganization': {
		query:
			'mutation($input: UpdateOrganizationReportInput!) { updateOrganizationReport(input: $input) { organizationReport { id name cardCount color fields filter createdAt lastUpdatedAt repos { id name } sortBy { field direction } } } }',
		field: 'updateOrganizationReport',
		input: true,
	},
	'reports.deleteOfOrganization': {
		query:
			'mutation($input: DeleteOrganizationReportInput!) { deleteOrganizationReport(input: $input) { success } }',
		field: 'deleteOrganizationReport',
		input: true,
	},
	'reports.exportOfOrganization': {
		query:
			'mutation($input: ExportOrganizationReportInput!) { exportOrganizationReport(input: $input) { organizationReportExport { id state fileURL startedAt finishedAt requestedBy { id name } } } }',
		field: 'exportOrganizationReport',
		input: true,
		integers: ['organizationId', 'organizationReportId', 'pipeIds'],
	},
	'reports.getOrganizationExport': {
		query:
			'query($id: ID!) { organizationReportExport(id: $id) { id state fileURL startedAt finishedAt requestedBy { id name } } }',
		field: 'organizationReportExport',
	},
	'auditLogs.exportOfPipe': {
		query:
			'mutation($pipeUuid: ID!, $auditLogType: AuditLogTypeEnum, $outputFormat: AuditLogOutputFormat, $deliveryMethod: AuditLogDeliveryMethod, $searchTerm: String, $filterDateFrom: DateTime, $filterDateTo: DateTime, $columns: [String!]) { exportPipeAuditLogsReport(input: { pipeUuid: $pipeUuid, auditLogType: $auditLogType, outputFormat: $outputFormat, deliveryMethod: $deliveryMethod, searchTerm: $searchTerm, filterDateFrom: $filterDateFrom, filterDateTo: $filterDateTo, columns: $columns }) { success correlationId } }',
		field: 'exportPipeAuditLogsReport',
	},
	'auditLogs.exportOfOrganization': {
		query:
			'mutation($orgUuid: ID!, $outputFormat: AuditLogOutputFormat, $deliveryMethod: AuditLogDeliveryMethod, $searchTerm: String, $filterDateFrom: DateTime, $filterDateTo: DateTime, $columns: [String!]) { exportOrgAuditLogsReport(input: { orgUuid: $orgUuid, outputFormat: $outputFormat, deliveryMethod: $deliveryMethod, searchTerm: $searchTerm, filterDateFrom: $filterDateFrom, filterDateTo: $filterDateTo, columns: $columns }) { success correlationId warning } }',
		field: 'exportOrgAuditLogsReport',
	},
	'auditLogs.getExport': {
		query:
			'query($correlationId: ID!) { auditLogExportRequest(correlationId: $correlationId) { correlationId status outputFormat deliveryMethod signedUrl signedUrlExpiresAt dateFrom dateTo observation createdAt finishedAt pipe { id uuid name } } }',
		field: 'auditLogExportRequest',
	},
	'auditLogs.listOrganizationColumns': {
		query:
			'query($orgUuid: ID!) { orgAuditLogExportColumns(orgUuid: $orgUuid) { value label pinned } }',
		field: 'orgAuditLogExportColumns',
	},
	'auditLogs.listPipeColumns': {
		query:
			'query($pipeUuid: ID!) { pipeAuditLogExportColumns(pipeUuid: $pipeUuid) { value label pinned } }',
		field: 'pipeAuditLogExportColumns',
	},
	'automations.list': {
		query:
			'query($after: String, $first: Int, $actionId: ID, $active: Boolean, $organizationId: ID!, $repoId: ID, $search: String, $sort: AutomationSortCriteria) { automations(after: $after, first: $first, actionId: $actionId, active: $active, organizationId: $organizationId, repoId: $repoId, search: $search, sort: $sort) { nodes { id name active actionEnabled disabledReason event_id action_id event_repo { id name } event_params { fromPhaseId inPhaseId to_phase_id kindOfSla triggerAutomationId triggerFieldIds } condition { id expressions { id structure_id field_address operation value } expressions_structure } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'automations',
	},
	'automations.get': {
		query:
			'query($id: ID!) { automation(id: $id) { id uuid name url active actionEnabled disabledReason event_id action_id created_at updatedAt event_repo { id name } action_repo_v2 { __typename ...on Pipe { id name } ...on Table { id name } } scheduler_frequency schedulerCron { minute hour dayOfMonth month dayOfWeek } searchFor { id field operation value } responseSchema event_params { fromPhaseId inPhaseId to_phase_id kindOfSla triggerAutomationId triggerFieldIds } action_params { to_phase_id card_id email_template_id url httpMethod headers body authenticationType authenticationAddTo hasAuthenticationValue strategy field_map { fieldId inputMode value } fields_map_order taskParams { recipients title } aiParams { value fieldIds skillsIds } } condition { id expressions { id structure_id field_address operation value } expressions_structure } } }',
		field: 'automation',
	},
	'automations.listActions': {
		query:
			'query($repoId: ID) { automationActions(repoId: $repoId) { id enabled acceptedParameters disabledReason eventsBlacklist triggerEvents initiallyHidden } }',
		field: 'automationActions',
	},
	'automations.listEvents': {
		query:
			'query { automationEvents { id acceptedParameters actionsBlacklist } }',
		field: 'automationEvents',
	},
	'automations.create': {
		query:
			'mutation($input: CreateAutomationInput!) { createAutomation(input: $input) { automation { id name active actionEnabled disabledReason event_id action_id event_repo { id name } event_params { fromPhaseId inPhaseId to_phase_id kindOfSla triggerAutomationId triggerFieldIds } condition { id expressions { id structure_id field_address operation value } expressions_structure } } error_details { object_name object_key messages } } }',
		field: 'createAutomation',
		input: true,
	},
	'automations.update': {
		query:
			'mutation($input: UpdateAutomationInput!) { updateAutomation(input: $input) { automation { id name active actionEnabled disabledReason event_id action_id event_repo { id name } event_params { fromPhaseId inPhaseId to_phase_id kindOfSla triggerAutomationId triggerFieldIds } condition { id expressions { id structure_id field_address operation value } expressions_structure } } error_details { object_name object_key messages } } }',
		field: 'updateAutomation',
		input: true,
	},
	'automations.delete': {
		query:
			'mutation($input: DeleteAutomationInput!) { deleteAutomation(input: $input) { success } }',
		field: 'deleteAutomation',
		input: true,
	},
	'automations.simulate': {
		query:
			'mutation($input: CreateAutomationSimulationInput!) { createAutomationSimulation(input: $input) { simulationId } }',
		field: 'createAutomationSimulation',
		input: true,
	},
	'automations.getSimulation': {
		query:
			'query($simulationId: ID!) { automationSimulation(simulationId: $simulationId) { status simulationResult details { errorType message } } }',
		field: 'automationSimulation',
	},
	'automations.listRuns': {
		query:
			'query($after: String, $first: Int, $automationId: ID!, $searchTerm: String, $status: AutomationLogStatus) { automationLogs(after: $after, first: $first, automationId: $automationId, searchTerm: $searchTerm, status: $status) { nodes { uuid automationId automationName cardId cardTitle datetime status details { errorType message } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'automationLogs',
	},
	'automations.listRunsOfPipe': {
		query:
			'query($after: String, $first: Int, $repoId: ID!, $searchTerm: String, $status: AutomationLogStatus) { automationLogsByRepo(after: $after, first: $first, repoId: $repoId, searchTerm: $searchTerm, status: $status) { nodes { uuid automationId automationName cardId cardTitle datetime status details { errorType message } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'automationLogsByRepo',
	},
	'automations.exportJobs': {
		query:
			'mutation($input: CreateAutomationJobsExportInput!) { createAutomationJobsExport(input: $input) { automationJobsExport { id status fileUrl } errorDetails { object_name object_key messages } } }',
		field: 'createAutomationJobsExport',
		input: true,
	},
	'automations.getJobsExport': {
		query:
			'query($id: ID!) { automationJobsExport(id: $id) { id status fileUrl } }',
		field: 'automationJobsExport',
	},
	'automations.getUsage': {
		query:
			'query($filterDate: DateRange!, $filters: FilterParams, $organizationUuid: ID!, $search: String, $sort: SortCriteria) { automationsUsageDetails(filterDate: $filterDate, filters: $filters, organizationUuid: $organizationUuid, search: $search, sort: $sort) { usage automations { nodes { id name usage status action event createdAt updatedAt actionRepo { uuid name } eventRepo { uuid name } } totalCount pageInfo { endCursor hasNextPage } } } }',
		field: 'automationsUsageDetails',
	},
	'aiAgents.list': {
		query:
			'query($after: String, $first: Int, $filter: AiAgentFilterInput, $repoUuid: ID!, $sort: AiAgentSortCriteriaInput) { aiAgents(after: $after, first: $first, filter: $filter, repoUuid: $repoUuid, sort: $sort) { edges { node { uuid name instruction repoUuid disabledAt } } pageInfo { endCursor hasNextPage } } }',
		field: 'aiAgents',
	},
	'aiAgents.get': {
		query:
			'query($uuid: ID!) { aiAgent(uuid: $uuid) { uuid name instruction repoUuid dataSourceIds disabledAt needReview lastExecution createdAt updatedAt behaviors { id name active event_id action_id event_params { kindOfSla fromPhaseId inPhaseId to_phase_id triggerFieldIds triggerAutomationId } condition { expressions_structure expressions { id field_address operation value structure_id } } action_params { aiBehaviorParams { instruction dataSourceIds referencedFieldIds providerId systemProviderId capabilitiesAttributes { capabilityType enabled } actionsAttributes { id name actionType referenceId metadata { destinationPhaseId pipeId tableId emailTemplateId allowTemplateModifications fieldsAttributes { fieldId inputMode value } emails title mcpServerId toolName toolInputs { fieldId name source value } } } } } } } }',
		field: 'aiAgent',
	},
	'aiAgents.create': {
		query:
			'mutation($input: CreateAgentInput!) { createAiAgent(input: $input) { agent { uuid name repoUuid instruction dataSourceIds disabledAt } } }',
		field: 'createAiAgent',
		input: true,
	},
	'aiAgents.update': {
		query:
			'mutation($input: UpdateAgentInput!) { updateAiAgent(input: $input) { agent { uuid name repoUuid instruction dataSourceIds disabledAt } } }',
		field: 'updateAiAgent',
		input: true,
	},
	'aiAgents.setActive': {
		query:
			'mutation($input: UpdateAgentStatusInput!) { updateAiAgentStatus(input: $input) { success } }',
		field: 'updateAiAgentStatus',
		input: true,
	},
	'aiAgents.duplicate': {
		query:
			'mutation { duplicateAiAgent(input: { $args }) { agent { uuid name instruction repoUuid disabledAt } } }',
		field: 'duplicateAiAgent',
		inline: [],
	},
	'aiAgents.delete': {
		query:
			'mutation($input: DeleteAgentInput!) { deleteAiAgent(input: $input) { success errors } }',
		field: 'deleteAiAgent',
		input: true,
	},
	'aiAgents.listRuns': {
		query:
			'query($repoUuid: ID!, $first: Int, $after: String, $status: AiAgentLogStatus, $searchTerm: String) { aiAgentLogsByRepo(repoUuid: $repoUuid, first: $first, after: $after, status: $status, searchTerm: $searchTerm) { nodes { uuid agentUuid agentName automationId automationName cardId cardTitle status createdAt updatedAt } pageInfo { endCursor hasNextPage } totalCount } }',
		field: 'aiAgentLogsByRepo',
	},
	'aiAgents.getRun': {
		query:
			'query($uuid: ID!) { aiAgentLogDetails(uuid: $uuid) { uuid agentUuid agentName automation { id name } cardId cardTitle status executionTime createdAt finishedAt tracingNodes { nodeName status message } llmConfigInfo { model name provider } } }',
		field: 'aiAgentLogDetails',
	},
	'aiAgents.getUsage': {
		query:
			'query($filterDate: DateRange!, $filters: FilterParams, $organizationUuid: ID!, $search: String, $sort: SortCriteria) { agentsUsageDetails(filterDate: $filterDate, filters: $filters, organizationUuid: $organizationUuid, search: $search, sort: $sort) { usage agents { nodes { id name usage status action event createdAt updatedAt actionRepo { uuid name } eventRepo { uuid name } } totalCount pageInfo { endCursor hasNextPage } } } }',
		field: 'agentsUsageDetails',
	},
	'aiAgents.getCreditUsage': {
		query:
			'query($organizationUuid: ID!, $period: PeriodFilter!) { aiCreditUsageStats(organizationUuid: $organizationUuid, period: $period) { active usage limit hasAddon updatedAt aiAutomation { enabled usage } assistants { enabled usage } freeAiCredit { limit usage } } }',
		field: 'aiCreditUsageStats',
	},
	'knowledge.list': {
		query:
			'query($pipeUuid: ID!) { aiKnowledgeBases(pipeUuid: $pipeUuid) { id name description type updatedAt } }',
		field: 'aiKnowledgeBases',
	},
	'knowledge.getText': {
		query:
			'query($id: ID!, $pipeUuid: ID!) { aiKnowledgeBasePlainText(id: $id, pipeUuid: $pipeUuid) { id name description content updatedAt } }',
		field: 'aiKnowledgeBasePlainText',
	},
	'knowledge.createText': {
		query:
			'mutation($input: CreateKnowledgeBasePlainTextInput!) { createAiKnowledgeBasePlainText(input: $input) { knowledgeBasePlainText { id name description content updatedAt } } }',
		field: 'createAiKnowledgeBasePlainText',
		input: true,
	},
	'knowledge.updateText': {
		query:
			'mutation($input: UpdateKnowledgeBasePlainTextInput!) { updateAiKnowledgeBasePlainText(input: $input) { knowledgeBasePlainText { id name description content updatedAt } } }',
		field: 'updateAiKnowledgeBasePlainText',
		input: true,
	},
	'knowledge.deleteText': {
		query:
			'mutation($input: DeleteKnowledgeBasePlainTextInput!) { deleteAiKnowledgeBasePlainText(input: $input) { success errors } }',
		field: 'deleteAiKnowledgeBasePlainText',
		input: true,
	},
	'knowledge.getDocument': {
		query:
			'query($id: ID!, $pipeUuid: ID!) { aiKnowledgeBaseDocument(id: $id, pipeUuid: $pipeUuid) { id name description content updatedAt } }',
		field: 'aiKnowledgeBaseDocument',
	},
	'knowledge.createDocument': {
		query:
			'mutation($input: CreateKnowledgeBaseDocumentInput!) { createAiKnowledgeBaseDocument(input: $input) { knowledgeBaseDocument { id name description content updatedAt } } }',
		field: 'createAiKnowledgeBaseDocument',
		input: true,
	},
	'knowledge.updateDocument': {
		query:
			'mutation($input: UpdateKnowledgeBaseDocumentInput!) { updateAiKnowledgeBaseDocument(input: $input) { knowledgeBaseDocument { id name description content updatedAt } } }',
		field: 'updateAiKnowledgeBaseDocument',
		input: true,
	},
	'knowledge.deleteDocument': {
		query:
			'mutation($input: DeleteKnowledgeBaseDocumentInput!) { deleteAiKnowledgeBaseDocument(input: $input) { success errors } }',
		field: 'deleteAiKnowledgeBaseDocument',
		input: true,
	},
	'knowledge.getLookup': {
		query:
			'query($id: ID!, $pipeUuid: ID!) { aiKnowledgeBaseDataLookup(id: $id, pipeUuid: $pipeUuid) { id name description sourceRepoId searchQuery outputFields updatedAt } }',
		field: 'aiKnowledgeBaseDataLookup',
	},
	'knowledge.createLookup': {
		query:
			'mutation($input: CreateKnowledgeBaseDataLookupInput!) { createAiKnowledgeBaseDataLookup(input: $input) { knowledgeBaseDataLookup { id name description sourceRepoId searchQuery outputFields updatedAt } } }',
		field: 'createAiKnowledgeBaseDataLookup',
		input: true,
	},
	'knowledge.updateLookup': {
		query:
			'mutation($input: UpdateKnowledgeBaseDataLookupInput!) { updateAiKnowledgeBaseDataLookup(input: $input) { knowledgeBaseDataLookup { id name description sourceRepoId searchQuery outputFields updatedAt } } }',
		field: 'updateAiKnowledgeBaseDataLookup',
		input: true,
	},
	'knowledge.deleteLookup': {
		query:
			'mutation($input: DeleteKnowledgeBaseDataLookupInput!) { deleteAiKnowledgeBaseDataLookup(input: $input) { success errors } }',
		field: 'deleteAiKnowledgeBaseDataLookup',
		input: true,
	},
	'tags.list': {
		query:
			'query($organizationUuid: ID!, $search: String) { tagsByCategory(organizationUuid: $organizationUuid, search: $search) { uuid name default total visibleToMembers tags { uuid name description visibleToMembers } } }',
		field: 'tagsByCategory',
	},
	'tags.listCategories': {
		query:
			'query($organizationUuid: ID!) { tagCategories(organizationUuid: $organizationUuid) { uuid name default createdAt } }',
		field: 'tagCategories',
	},
	'tags.listOnResource': {
		query:
			'query($after: String, $first: Int, $resourceType: TagResourceTypeEnum!, $resourceUuid: ID!, $search: String) { tagsByCategoryOnResource(after: $after, first: $first, resourceType: $resourceType, resourceUuid: $resourceUuid, search: $search) { nodes { uuid name tags { onResource tag { uuid name description visibleToMembers } } } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'tagsByCategoryOnResource',
	},
	'tags.get': {
		query:
			'query($uuid: ID!) { tag(uuid: $uuid) { uuid name description visibleToMembers createdAt category { uuid name } } }',
		field: 'tag',
	},
	'tags.create': {
		query:
			'mutation($input: CreateInput!) { createTag(input: $input) { uuid name description visibleToMembers tagCategory { uuid name } } }',
		field: 'createTag',
		input: true,
	},
	'tags.createMany': {
		query:
			'mutation($input: BulkTagsInput!) { createTagsInBulk(input: $input) { tags { uuid name description visibleToMembers } } }',
		field: 'createTagsInBulk',
		input: true,
	},
	'tags.update': {
		query:
			'mutation($input: UpdateTagInput!) { updateTag(input: $input) { uuid name description visibleToMembers tagCategory { uuid name } } }',
		field: 'updateTag',
		input: true,
	},
	'tags.delete': {
		query: 'mutation { deleteTag(input: { $args }) { success } }',
		field: 'deleteTag',
		inline: [],
	},
	'tags.addToResource': {
		query:
			'mutation($input: AddTagsResourceInput!) { addTagsToResource(input: $input) { success errors tags { uuid name description visibleToMembers } } }',
		field: 'addTagsToResource',
		input: true,
	},
	'tags.removeFromResource': {
		query:
			'mutation($input: RemoveTagsResourceInput!) { removeTagsFromResource(input: $input) { success errors tags { uuid name } } }',
		field: 'removeTagsFromResource',
		input: true,
	},
	'tags.createCategory': {
		query: 'mutation { createTagCategory(input: { $args }) { uuid name } }',
		field: 'createTagCategory',
		inline: [],
	},
	'tags.updateCategory': {
		query:
			'mutation($input: UpdateTagCategoryInput!) { updateTagCategory(input: $input) { uuid name } }',
		field: 'updateTagCategory',
		input: true,
	},
	'tags.setCategoryVisibility': {
		query:
			'mutation($input: UpdateTagsVisibilityByCategoryInput!) { updateTagsVisibilityByCategory(input: $input) { success } }',
		field: 'updateTagsVisibilityByCategory',
		input: true,
	},
	'tags.setVisibility': {
		query:
			'mutation($input: UpdateTagInput!) { updateTag(input: $input) { uuid name visibleToMembers } }',
		field: 'updateTag',
		input: true,
	},
	'tags.deleteCategory': {
		query: 'mutation { deleteTagCategory(input: { $args }) { success } }',
		field: 'deleteTagCategory',
		inline: [],
	},
	'webhooks.list': {
		query:
			'query($pipeId: ID!) { pipe(id: $pipeId) { id name webhooks { id name url email actions filters identityPropagationEnabled } } }',
		field: 'pipe',
		needs: 'webhooks',
	},
	'webhooks.listOfDatabase': {
		query:
			'query($tableId: ID!) { table(id: $tableId) { id name webhooks { id name url email actions filters identityPropagationEnabled } } }',
		field: 'table',
		needs: 'webhooks',
	},
	'webhooks.listOfOrganization': {
		query:
			'query($organizationId: ID!, $first: Int, $after: String, $repoIds: [ID!], $withDeleted: Boolean) { organization(id: $organizationId) { id webhooksInventory(first: $first, after: $after, repoIds: $repoIds, withDeleted: $withDeleted) { edges { node { id name url email actions filters identityPropagationEnabled hasHeaders scope origin { id name deletedAt } createdAt updatedAt deletedAt } } totalCount pageInfo { endCursor hasNextPage } } } }',
		field: 'organization',
		needs: 'webhooksInventory',
	},
	'webhooks.create': {
		query:
			'mutation($input: CreateWebhookInput!) { createWebhook(input: $input) { webhook { id name url email actions filters identityPropagationEnabled } } }',
		field: 'createWebhook',
		input: true,
	},
	'webhooks.update': {
		query:
			'mutation($input: UpdateWebhookInput!) { updateWebhook(input: $input) { webhook { id name url email actions filters identityPropagationEnabled } } }',
		field: 'updateWebhook',
		input: true,
	},
	'webhooks.delete': {
		query:
			'mutation($input: DeleteWebhookInput!) { deleteWebhook(input: $input) { success } }',
		field: 'deleteWebhook',
		input: true,
	},
	'webhooks.createForOrganization': {
		query:
			'mutation($input: CreateOrganizationWebhookInput!) { createOrganizationWebhook(input: $input) { webhook { id name url email actions filters identityPropagationEnabled } } }',
		field: 'createOrganizationWebhook',
		input: true,
	},
	'webhooks.updateOfOrganization': {
		query:
			'mutation($input: UpdateOrganizationWebhookInput!) { updateOrganizationWebhook(input: $input) { webhook { id name url email actions filters identityPropagationEnabled } } }',
		field: 'updateOrganizationWebhook',
		input: true,
	},
	'webhooks.deleteOfOrganization': {
		query:
			'mutation($input: DeleteOrganizationWebhookGQLMutationInput!) { deleteOrganizationWebhook(input: $input) { success } }',
		field: 'deleteOrganizationWebhook',
		input: true,
	},
	'notifications.list': {
		query:
			'query { notifications { unreadCount messages { nodes { id event type text viewed createdAt link senderName referenceId referenceTitle referenceType resourceTitle } totalCount pageInfo { endCursor hasNextPage } } } }',
		field: 'notifications',
	},
	'channels.list': {
		query:
			'query($after: String, $first: Int, $search: ChannelConfigurationSearch, $organizationUuid: ID!) { channelConfigurations(after: $after, first: $first, search: $search, organizationUuid: $organizationUuid) { nodes { identifier channelId channelName channelStatus channelType providerIdentifier createdAt updatedAt } totalCount pageInfo { endCursor hasNextPage } } }',
		field: 'channelConfigurations',
	},
	'snapshots.list': {
		query:
			'query($pipeId: ID!, $first: Int, $after: String) { pipe(id: $pipeId) { id name snapshots(first: $first, after: $after) { edges { node { versionId label sequenceIndex status createdAt } } pageInfo { endCursor hasNextPage } } } }',
		field: 'pipe',
		needs: 'snapshots',
	},
	'snapshots.get': {
		query:
			'query($pipeId: ID!, $versionId: ID) { pipe(id: $pipeId) { id snapshot(versionId: $versionId) { id versionId label sequenceIndex status metrics error signedUrl uploadedAt createdAt createdBy { id name } } } }',
		field: 'pipe',
		needs: 'snapshot',
	},
	'snapshots.create': {
		query:
			'mutation { createRepoSnapshot(input: { $args }) { repoSnapshot { id status } } }',
		field: 'createRepoSnapshot',
		inline: [],
	},
	'snapshots.rename': {
		query:
			'mutation { renameRepoSnapshot(input: { $args }) { repoSnapshot { id versionId label sequenceIndex status createdAt } } }',
		field: 'renameRepoSnapshot',
		inline: [],
	},
	'snapshots.restore': {
		query:
			'mutation { restoreRepoToSnapshot(input: { $args }) { repoSnapshot { id versionId sequenceIndex status } } }',
		field: 'restoreRepoToSnapshot',
		inline: [],
	},
};
