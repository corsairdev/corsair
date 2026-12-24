import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());
/** Pipefy reads these ids as whole numbers. */
const whole = z.union([z.number().int(), z.string().regex(/^\d+$/)]);

const memberInputInput = z.strictObject({
	role_name: z
		.string()
		.describe(
			'The user role name Valid roles: 1. Organization: - admin: Team admin, can view/join all pipes and access/manage the team settings; - normal: Team member, can view and join all public pipes; - company_guest: Team guest, can only create cards in authorized…',
		),
	user_id: id.describe('The user ID'),
});
const expirationTimeInputInput = z.strictObject({
	unit: z
		.enum(['seconds', 'minutes', 'hours', 'days'])
		.optional()
		.describe('The service account token expiration time unit'),
	value: z
		.number()
		.int()
		.optional()
		.describe('The service account token expiration time'),
});
const labelInputInput = z.strictObject({
	color: z.string().optional().describe('The color.'),
	name: z.string().describe('The label name'),
});
const phaseInputInput = z.strictObject({
	done: z.boolean().optional().describe('Whether its a final phase'),
	name: z.string().optional().describe('The phase name'),
});
const repoPreferenceInputInput = z.strictObject({
	findable: z
		.boolean()
		.optional()
		.describe('Can be added to Company portal flag'),
	inboxEmailEnabled: z
		.boolean()
		.optional()
		.describe('Whether the email inbox is enable'),
	mainTabViews: z
		.array(z.string())
		.optional()
		.describe('The views selected to be shown in the cards'),
});
const phaseFieldInputInput = z.strictObject({
	label: z.string().optional().describe('The field title'),
	type_id: id
		.optional()
		.describe(
			'The field type Valid options: - assignee_select - attachment - checklist_horizontal - checklist_vertical - cnpj - connector - cpf - currency - date - datetime - due_date - email - id - label_select - long_text - number - phone - radio_horizontal -…',
		),
	description: z.string().optional().describe('The field description'),
	editable: z.boolean().optional().describe('Whether the field is editable'),
	help: z.string().optional().describe('The field help text'),
	options: z
		.array(z.string())
		.optional()
		.describe('The choices of a select, radio or checklist field.'),
	phase_id: id.optional().describe('The id of the phase, from pipes.get.'),
	required: z.boolean().optional().describe('Whether the field is required'),
	sync_with_card: z
		.boolean()
		.optional()
		.describe('Whether the field is sync with the fixed field'),
});
const publicFormSettingsInputInput = z.strictObject({
	afterSubmitMessage: z
		.string()
		.optional()
		.describe('The message shown to user after submitting the public form'),
	backgroundColor: z
		.string()
		.optional()
		.describe('The background color of the public form (RGB)'),
	backgroundImage: z
		.string()
		.optional()
		.describe('The background image URL of the public form'),
	brandColor: z
		.string()
		.optional()
		.describe('The brand color that will be used in the public form (RGB)'),
	title: z.string().optional().describe('The title.'),
	logo: z.string().optional().describe('Logo of the public form'),
	description: z.string().optional().describe('Description of the public form'),
	submitButtonText: z
		.string()
		.optional()
		.describe('Text of the submit button on the public form'),
	displayPipefyLogo: z
		.boolean()
		.optional()
		.describe("Whether to display Pipefy's logo in the public form"),
	showSubmitAnotherResponseButton: z
		.boolean()
		.optional()
		.describe('Whether its allowed to submit another response'),
	submitterEmailCollectionEnabled: z
		.boolean()
		.optional()
		.describe('Whether the submitter email collection is enabled'),
	submitterEmailCollectionMethod: z
		.enum(['required', 'optional', 'from_existing_email_field'])
		.optional()
		.describe('The method to ask for the submitter email in the public form'),
	submitterEmailFieldId: id
		.optional()
		.describe('The email field from which submitter email will be collected'),
	reuseLastSubmissionResponse: z
		.boolean()
		.optional()
		.describe(
			'Fill again with the same values that were used on the last submission',
		),
});
const fieldConditionActionInputInput = z.strictObject({
	actionId: z
		.string()
		.optional()
		.describe('The condition action Valid options: - hide - show'),
	id: id.optional().describe('The id.'),
	phaseFieldId: id.optional().describe('The field ID'),
	phaseId: id.optional().describe('The id of the phase, from pipes.get.'),
	whenEvaluator: z
		.boolean()
		.optional()
		.describe('The validation of the conditional'),
});
const conditionExpressionInputInput = z.strictObject({
	field_address: z.string().optional().describe("The condition field's ID"),
	id: id.optional().describe('The id.'),
	operation: z
		.string()
		.optional()
		.describe(
			'The condition operation Valid options: - equals - not_equals - present - blank - string_contains - string_not_contains - number_greater_than - number_less_than - date_is_today - date_is_yesterday - date_in_current_week - date_in_last_week -…',
		),
	structure_id: id.optional().describe('The structure ID'),
	value: z.string().optional().describe('The value or field ID to be compared'),
});
const conditionInputInput = z.strictObject({
	expressions: z
		.array(conditionExpressionInputInput)
		.optional()
		.describe('Array with the expression inputs'),
	expressions_structure: z
		.array(z.array(z.string()))
		.optional()
		.describe(
			'Array of arrays with the condition\'s order. Defining groups of "AND" and "OR"',
		),
});
const cardSearchInput = z.strictObject({
	assignee_ids: z.array(id).optional().describe('The assignee ID'),
	ignore_ids: z.array(id).optional().describe('The cards ID to be ignored'),
	label_ids: z.array(id).optional().describe('The label ID'),
	title: z.string().optional().describe('The title.'),
	search_strategy: z
		.enum(['union', 'intersection'])
		.optional()
		.describe(
			'The strategy for searching list of ids (label and/or assignees).If nothing is selected, it will use union',
		),
	inbox_emails_read: z
		.boolean()
		.optional()
		.describe(
			'3VL indicating whether theres an unread thread or not in the card',
		),
	include_done: z.boolean().optional().describe('Shows or not done records'),
});
const referenceConnectorFieldInputInput = z.strictObject({
	fieldId: id.optional().describe('The field ID'),
	fieldUuid: z.string().optional().describe('The field UUID'),
	nextConnectorField: open.optional().describe('The next connector field ID'),
});
const advancedSearchInput = z.strictObject({
	field: z.string().optional().describe('The field slug'),
	operator: z
		.enum(['equal', 'gt', 'gte', 'lt', 'lte'])
		.optional()
		.describe('The search operator'),
	value: z.string().optional().describe('The field value'),
	AND: z.array(open).optional().describe('Logical AND on all given filters'),
	OR: z.array(open).optional().describe('Logical OR on all given filters'),
});
const findCardsInput = z.strictObject({
	fieldId: z.string().describe('The field id'),
	fieldValue: z.string().describe('The field value'),
});
const reportPaginationInputInput = z.strictObject({
	page: z.number().int().describe('The page, from 1.'),
	perPage: z.number().int().describe('How many cards a page holds.'),
});
const reportSortDirectionInputInput = z.strictObject({
	direction: z.enum(['asc', 'desc']).optional().describe('The sort direction'),
	field: z.string().optional().describe('The sort field'),
});
const reportCardsFilterInput = z.strictObject({
	groups: z
		.array(open)
		.optional()
		.describe('Groups that must be matched accordingly to the passed operator'),
	id: z.number().int().optional().describe('The id.'),
	lastId: z
		.number()
		.int()
		.optional()
		.describe('Meta data used to allow tracking of each query level'),
	operator: z
		.enum(['and', 'or'])
		.optional()
		.describe('The operator for this query group'),
	queries: z
		.array(
			z.strictObject({
				id: z.number().int().optional(),
				type: z
					.enum([
						'email',
						'number',
						'string',
						'group_select',
						'select',
						'date',
						'boolean',
					])
					.optional(),
				field: z.string(),
				label: z.string().optional(),
				operator: z
					.enum([
						'eq',
						'not_eq',
						'contains',
						'not_contains',
						'gt',
						'gte',
						'lt',
						'lte',
						'exists',
						'not_exists',
						'unknown',
						'period',
					])
					.optional(),
				value: z
					.union([
						z.union([z.string(), z.number(), z.boolean()]),
						z.array(z.union([z.string(), z.number(), z.boolean()])),
					])
					.optional(),
			}),
		)
		.optional()
		.describe(
			'Queries that must be matched accordingly to the passed operator',
		),
});
const filterSetInput = z.strictObject({
	and: z.array(open).optional().describe('Conditions that must all hold.'),
	or: z.array(open).optional().describe('Conditions of which one must hold.'),
	attribute: z
		.string()
		.optional()
		.describe(
			'A built-in attribute, such as ID, TITLE, CREATOR, DUE_DATE, LABELS or ASSIGNEES.',
		),
	field: z
		.string()
		.optional()
		.describe('The uuid of a custom field. Pass attribute or field, not both.'),
	eq: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Equal to.'),
	neq: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Not equal to.'),
	lt: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Less than.'),
	gt: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Greater than.'),
	lte: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('At most.'),
	gte: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('At least.'),
	like: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Holds this text, with the same capitals.'),
	nlike: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Does not hold this text, with the same capitals.'),
	ilike: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Holds this text.'),
	nilike: z
		.union([z.string(), z.number(), z.boolean()])
		.optional()
		.describe('Does not hold this text.'),
	in: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('One of these.'),
	nin: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('None of these.'),
	between: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('Between these two.'),
	nbetween: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('Not between these two.'),
	contains: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('Holds these exact values, for labels and assignees.'),
	ncontains: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe('Does not hold these exact values.'),
});
const orderByInput = z.strictObject({
	attribute: z
		.string()
		.optional()
		.describe('A built-in attribute, such as TITLE.'),
	field: z.string().optional().describe('The uuid of a custom field.'),
	direction: z.enum(['ASC', 'DESC']).optional().describe('ASC when left out.'),
});
const fieldValueInputInput = z.strictObject({
	field_id: id.describe('The field id, from pipes.get or databases.get.'),
	field_value: z
		.array(z.union([z.string(), z.number(), z.boolean()]))
		.optional()
		.describe(
			'The value or values. An attachment field takes the path files.upload returns.',
		),
	generated_by_ai: z
		.boolean()
		.optional()
		.describe('Set whenever the value is generated by AI'),
});
const fieldValuesColumnsInputInput = z.strictObject({
	column: z.string().optional().describe('The spreadsheet column'),
	fieldId: z.string().optional().describe('The field ID'),
});
const emailAttachmentInputInput = z.strictObject({
	fileName: z.string().optional().describe('The file name'),
	fileUrl: z.string().optional().describe("The file's URL"),
	originalFilename: z.string().optional().describe('The original file name'),
	publicUrl: z.string().optional().describe("The file's public URL"),
});
const fieldMapInputInput = z.strictObject({
	fieldId: z.string().optional().describe('The parent-card field ID'),
	inputMode: z
		.string()
		.optional()
		.describe(
			'The value input mode Valid options: - fixed_value - copy_from - fill_with_ai',
		),
	value: z
		.string()
		.optional()
		.describe('The child-card field ID or the fixed value'),
});
const referenceConnectorFieldCoreInputInput = z.strictObject({
	fieldUuid: z.string().optional().describe('The field UUID'),
	nextConnectorField: open.optional().describe('The next connector field ID'),
});
const tableRecordSearchInput = z.strictObject({
	assignee_ids: z.array(id).optional().describe('The assignee ID'),
	ignore_ids: z.array(id).optional().describe('The records ID to be ignored'),
	label_ids: z.array(id).optional().describe('The label ID'),
	orderDirection: z
		.string()
		.optional()
		.describe('The sort direction Valid options: - asc - desc'),
	include_done: z.boolean().optional().describe('Shows or not done records'),
	orderField: z.string().optional().describe('The field used to sort results'),
	title: z.string().optional().describe('The title.'),
});
const batchFileInput = z.strictObject({
	sourceFile: z
		.string()
		.describe('The downloadUrl from files.upload or files.createUpload.'),
	format: z.enum(['csv', 'json']).describe('csv or json.'),
	fieldColumns: z
		.array(z.strictObject({ fieldId: z.string(), column: z.string() }))
		.describe(
			'Which column fills which field. Connection and attachment fields are not accepted.',
		),
	startRow: z
		.number()
		.int()
		.optional()
		.describe(
			'The first data row of a CSV, 2 when left out. The header is the row above it.',
		),
	recordIdColumn: z
		.string()
		.optional()
		.describe('The column with the record id, for matchBy ["$record_id"].'),
	titleColumn: z
		.string()
		.optional()
		.describe('The column with the card title.'),
	assigneesColumn: z
		.string()
		.optional()
		.describe('The column with assignee ids or emails, separated by commas.'),
	dueDateColumn: z
		.string()
		.optional()
		.describe('The column with the due date.'),
	labelsColumn: z
		.string()
		.optional()
		.describe('The column with label ids, separated by commas.'),
});
const pipeReportsOrderInput = z.strictObject({
	direction: z.enum(['asc', 'desc']).optional().describe('Sort direction'),
	field: z
		.enum(['ID', 'NAME', 'CREATED_AT'])
		.optional()
		.describe('Field to sort by'),
});
const automationSortCriteriaInput = z.strictObject({
	by: z
		.enum(['created_at', 'name'])
		.optional()
		.describe('Sort automations by the given field'),
	order: z.enum(['asc', 'desc']).optional().describe('The order.'),
});
const aiBehaviorParamsInputInput = z.strictObject({
	actionsAttributes: z
		.array(open)
		.optional()
		.describe('Action attributes for the behavior'),
	capabilitiesAttributes: z
		.array(open)
		.optional()
		.describe('Capabilities for the behavior (e.g., advanced_ocr)'),
	dataSourceIds: z
		.array(id)
		.optional()
		.describe('Data source IDs (knowledge base) for the behavior'),
	instruction: z.string().optional().describe('Instruction for the behavior'),
	referencedFieldIds: z
		.array(id)
		.optional()
		.describe('Field ids referenced in prompt'),
});
const aiMcpServerConfigInputInput = z.strictObject({
	serverIds: z.array(id).optional().describe('MCP servers ids'),
	toolsFilters: z
		.array(open)
		.optional()
		.describe(
			'Filter by tool name which tools will be available for AI action',
		),
});
const automationAiParamsInputInput = z.strictObject({
	fieldIds: z.array(id).optional().describe('Field ids for AI automation'),
	mcpServerConfig: aiMcpServerConfigInputInput
		.optional()
		.describe('Parameters for AI MCP server'),
	skillsIds: z.array(id).optional().describe('Skills ids of AI automation'),
	value: z.string().optional().describe('Value for AI automation'),
});
const automationSlaRulesHoursInputInput = z.strictObject({
	enabled: z.boolean().optional().describe('Workday?'),
	endHour: z.string().optional().describe('End working hour'),
	startHour: z.string().optional().describe('Start working hour'),
});
const automationSlaRulesParamsInputInput = z.strictObject({
	monday: automationSlaRulesHoursInputInput.optional().describe('Monday'),
	tuesday: automationSlaRulesHoursInputInput.optional().describe('Tuesday'),
	wednesday: automationSlaRulesHoursInputInput.optional().describe('Wednesday'),
	thursday: automationSlaRulesHoursInputInput.optional().describe('Thursday'),
	friday: automationSlaRulesHoursInputInput.optional().describe('Friday'),
	saturday: automationSlaRulesHoursInputInput.optional().describe('Saturday'),
	sunday: automationSlaRulesHoursInputInput.optional().describe('Sunday'),
	timezone: z.string().optional().describe('Timezone'),
	holidays: z
		.array(
			z.strictObject({
				date: z.string().optional(),
				description: z.string().optional(),
				recurrence: z.string().optional(),
			}),
		)
		.optional()
		.describe('Holidays'),
});
const automationTaskParamsInputInput = z.strictObject({
	recipients: z.string().optional().describe('List of recipients of the task'),
	title: z.string().optional().describe('The title.'),
});
const automationActionParamsInputInput = z.strictObject({
	aiBehaviorParams: aiBehaviorParamsInputInput
		.optional()
		.describe('Parameters for AI behavior'),
	aiParams: automationAiParamsInputInput
		.optional()
		.describe('Parameters for AI action'),
	authenticationAddTo: z
		.enum(['HEADERS', 'QUERY_PARAMS'])
		.optional()
		.describe('Where the authentication for HTTP Request will be included'),
	authenticationKey: z
		.string()
		.optional()
		.describe('The authentication key for HTTP Request'),
	authenticationType: z
		.enum(['api_key', 'authorization', 'no_auth', 'oauth2'])
		.optional()
		.describe(
			'The authentication type for HTTP Request (oauth2, authorization, api_key, no_auth)',
		),
	authenticationValue: z
		.string()
		.optional()
		.describe('The authentication value for HTTP Request'),
	body: z
		.string()
		.optional()
		.describe('The body that will be sent in HTTP Request'),
	card_id: z.string().optional().describe('The id of the card.'),
	email_template_id: id
		.optional()
		.describe('The email template to be used for this automation'),
	field_map: z
		.array(fieldMapInputInput)
		.optional()
		.describe('Array of field map inputs'),
	fields_map_order: z
		.array(z.string())
		.optional()
		.describe('Array with the fields ID in order of filling'),
	headers: z
		.string()
		.optional()
		.describe(
			'Headers Pipefy sends along, as JSON text such as {"X-Token":"value"}.',
		),
	httpMethod: z
		.enum(['POST', 'PUT', 'PATCH', 'DELETE', 'GET'])
		.optional()
		.describe('The HTTP Request method'),
	oauth2Uuid: z.string().optional().describe('The oAuth2 connection UUID'),
	slaParams: automationSlaRulesParamsInputInput
		.optional()
		.describe('Parameters of SLA Rules action'),
	strategy: z
		.enum(['ROUND_ROBIN', 'RANDOM'])
		.optional()
		.describe(
			'The type of Distribute Assignment strategy used in the Distribute Assignment automation',
		),
	taskParams: automationTaskParamsInputInput
		.optional()
		.describe('Parameters for send a task action'),
	to_phase_id: id.optional().describe('The destination phase ID'),
	url: z.string().optional().describe('The address.'),
});
const automationEventParamsInputInput = z.strictObject({
	kindOfSla: z
		.string()
		.optional()
		.describe('Time event triggers Valid options: - Expired - Late - Overdue'),
	fromPhaseId: id.optional().describe('The origin phase ID'),
	inPhaseId: id.optional().describe('The current phase ID'),
	to_phase_id: id.optional().describe('The destination phase ID'),
	triggerAutomationId: id
		.optional()
		.describe('The automation ID that triggers this automation event'),
	triggerFieldIds: z.array(id).optional().describe('The trigger fields ID'),
});
const cronInputInput = z.strictObject({
	dayOfMonth: z.string().optional().describe('Day of month'),
	dayOfWeek: z.string().optional().describe('Day of week'),
	hour: z.string().optional().describe('Hour'),
	minute: z.string().optional().describe('Minute'),
	month: z.string().optional().describe('Month'),
});
const searchConditionInputInput = z.strictObject({
	field: z
		.string()
		.optional()
		.describe("The field's ID selected to be a filter"),
	id: id.optional().describe('The id.'),
	operation: z.string().optional().describe('The filter operation'),
	value: z.string().optional().describe('The value or field ID to be compared'),
});
const dateRangeInput = z.strictObject({
	from: z.string().describe('The start date for the time interval'),
	to: z.string().describe('The end date for the time interval'),
});
const filterParamsInput = z.strictObject({
	action: z
		.array(z.string())
		.optional()
		.describe('Filter automation by the given action'),
	event: z
		.array(z.string())
		.optional()
		.describe('Filter automation by the given event'),
	pipes: z.array(z.string()).optional().describe('Pipe'),
	status: z
		.array(z.string())
		.optional()
		.describe('Filter automation by the given status'),
	tagsUuids: z
		.array(z.string())
		.optional()
		.describe('Filter automation by the given tags uuids'),
});
const sortCriteriaInput = z.strictObject({
	by: z
		.enum([
			'action',
			'action_repo_name',
			'automation_id',
			'createdBy',
			'event',
			'event_repo_name',
			'name',
			'status',
			'usage',
		])
		.optional()
		.describe('Sort automation details by the given field'),
	order: z.enum(['asc', 'desc']).optional().describe('The order.'),
});
const aiAgentFilterInputInput = z.strictObject({
	byName: z.string().optional().describe('Filter by name with value'),
	byStatus: z.string().optional().describe('Filter by status with value'),
});
const aiAgentSortCriteriaInputInput = z.strictObject({
	by: z
		.enum(['last_execution', 'name'])
		.optional()
		.describe('Sort AI agents by the given field'),
	order: z.enum(['asc', 'desc']).optional().describe('The order.'),
});
const aiAgentInputInput = z.strictObject({
	behaviors: z
		.array(open)
		.optional()
		.describe(
			'What the agent does: each with name, event_id, action_id, event_params, condition and action_params, as aiAgents.get shows them.',
		),
	dataSourceIds: z
		.array(id)
		.optional()
		.describe('Data source IDs (knowledge base) for the agent'),
	disabledAt: z.string().optional().describe('Disabled at'),
	instruction: z.string().optional().describe('Instruction for the agent'),
	name: z.string().optional().describe('Name of the agent'),
	repoUuid: z
		.string()
		.optional()
		.describe('The uuid of the pipe or database the agent works in.'),
});
const channelConfigurationSearchInput = z.strictObject({
	channelName: z.string().optional().describe('The channel name'),
	channelStatus: z
		.enum(['active', 'blocked', 'disabled', 'pending'])
		.optional()
		.describe('The channel status'),
	channelType: z
		.enum(['whatsapp_business'])
		.optional()
		.describe('The channel type'),
	providerIdentifier: z.string().optional().describe('The provider identifier'),
});

export const pipefyEndpointInputSchemas = {
	'users.me': z.strictObject({}),
	'users.get': z.strictObject({ id: id.describe('The id.') }),
	'users.suggest': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		orgUuid: z.string().describe('Organization UUID'),
	}),
	'users.setFavoritePipes': z.strictObject({
		pipeIds: z.array(id).describe('Pipe ID'),
	}),
	'organizations.list': z.strictObject({
		ids: z.array(id).optional().describe('The organizations IDs'),
		order: z.boolean().optional().describe('Order by organizations names'),
	}),
	'organizations.get': z.strictObject({
		id: id.describe('The organization ID'),
	}),
	'organizations.getSettings': z.strictObject({
		id: id.describe('The organization ID'),
	}),
	'organizations.create': z.strictObject({
		industry: z
			.string()
			.optional()
			.describe(
				'The organization industry segment Valid options: - construction - consulting - education - energy - financial_services - health - legal_services - manufacturing - marketing - non_profit_organization - public_sector - retail - tourism - technology -…',
			),
		name: z.string().describe('The organization name'),
	}),
	'organizations.update': z.strictObject({
		id: id.describe('The id.'),
		name: z.string().optional().describe('The organization name'),
		only_admin_can_create_pipes: z
			.boolean()
			.optional()
			.describe(
				'Whether the creation of new pipes is restricted to the organization Admin',
			),
		only_admin_can_invite_users: z
			.boolean()
			.optional()
			.describe(
				'Whether the invitation of new users is restricted to the organization Admin',
			),
	}),
	'organizations.delete': z.strictObject({ id: id.describe('The id.') }),
	'organizations.updateAiSettings': z.strictObject({
		aiAssistantsEnabled: z
			.boolean()
			.optional()
			.describe('AI assistants enabled'),
		aiCopilotEnabled: z.boolean().optional().describe('AI copilot enabled'),
		aiEnabled: z.boolean().optional().describe('AI enabled'),
		pipeAiAgentsEnabled: z
			.boolean()
			.optional()
			.describe('Pipe AI agents enabled'),
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
	}),
	'members.list': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
	}),
	'members.listOfPipe': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
	}),
	'members.listOfDatabase': z.strictObject({
		tableId: id.describe('The id of the database.'),
	}),
	'members.invite': z.strictObject({
		emails: z
			.array(z.strictObject({ email: z.string(), role_name: z.string() }))
			.describe('The people to invite, each with an email and a role_name.'),
		message: z
			.string()
			.optional()
			.describe('A message to be sent to the invitees'),
		organization_id: id
			.optional()
			.describe('The id of the organization, from organizations.list.'),
		pipe_id: id.optional().describe('The id of the pipe.'),
		table_id: id.optional().describe('The id of the database.'),
	}),
	'members.setRole': z.strictObject({
		member: memberInputInput.describe('The member information'),
		organization_id: id
			.optional()
			.describe('The id of the organization, from organizations.list.'),
		pipe_id: id.optional().describe('The id of the pipe.'),
		table_id: id.optional().describe('The id of the database.'),
	}),
	'members.setRoles': z.strictObject({
		members: z
			.array(memberInputInput)
			.describe('Array with the user ID and role name'),
		organization_id: id
			.optional()
			.describe('The id of the organization, from organizations.list.'),
		pipe_id: id.optional().describe('The id of the pipe.'),
		table_id: id.optional().describe('The id of the database.'),
	}),
	'members.removeFromOrganization': z.strictObject({
		email: z.string().describe("The user's email"),
		organization_id: id.describe(
			'The id of the organization, from organizations.list.',
		),
	}),
	'members.removeFromPipe': z.strictObject({
		groupsUuids: z
			.array(z.string())
			.optional()
			.describe('Group infomation to be removed from pipe'),
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		usersUuids: z
			.array(z.string())
			.optional()
			.describe('User infomation to be removed from pipe'),
	}),
	'members.removeUserFromPipe': z.strictObject({
		email: z.string().describe("The user's email"),
		pipe_id: id.describe('The id of the pipe.'),
	}),
	'members.removeFromDatabase': z.strictObject({
		email: z.string().describe("The user's email"),
		table_id: id.describe('The id of the database.'),
	}),
	'members.export': z.strictObject({
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
	}),
	'roles.listAvailable': z.strictObject({
		resourceType: z
			.enum(['repo', 'organization', 'interface'])
			.describe('Resource type'),
		resourceUuid: z.string().describe('Resource UUID'),
	}),
	'roles.listAssignable': z.strictObject({
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
	}),
	'roles.listChoosable': z.strictObject({
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'roles.getPermissions': z.strictObject({ roleId: id }),
	'roles.create': z.strictObject({
		description: z.string().optional().describe('The custom role description'),
		orgId: id.describe('The organization id'),
		referenceRole: z
			.string()
			.describe(
				'The role name to copy the default permissions Valid roles: - start_from_scratch: No permission is going to be selected for the new role - super_admin: The permissions selected are going to be the same as the super_admin role - admin: The permissions selected…',
			),
		title: z.string().describe('The title.'),
	}),
	'roles.setPermissions': z.strictObject({
		permissionIds: z.array(id).describe('Array of selected permission ids'),
		roleId: id.describe('Role id to associate permission'),
	}),
	'roles.delete': z.strictObject({ roleId: id.describe('The role id') }),
	'groups.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		organizationUuid: z.string().describe('Organization UUID'),
	}),
	'groups.get': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'groups.listMembers': z.strictObject({
		groupUuid: z.string().describe('The uuid of the group, from groups.list.'),
		searchTerm: z.string().optional().describe('Text to look for.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'groups.listOwners': z.strictObject({
		groupUuid: z.string().describe('The uuid of the group, from groups.list.'),
	}),
	'groups.listPossibleOwners': z.strictObject({
		groupUuid: z.string().describe('The uuid of the group, from groups.list.'),
		searchTerm: z.string().optional().describe('Text to look for.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'groups.listInterfaces': z.strictObject({
		groupUuid: z.string().describe('The uuid of the group, from groups.list.'),
		searchTerm: z.string().optional().describe('Text to look for.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'groups.create': z.strictObject({
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
		name: z.string(),
		description: z.string().optional(),
		userUuids: z.array(z.string()).optional(),
	}),
	'groups.addMembers': z.strictObject({
		groupUuid: z.string().describe('The uuid of the group, from groups.list.'),
		usersEmails: z
			.array(z.string())
			.optional()
			.describe('Array of selected user emails'),
		usersUuids: z
			.array(z.string())
			.optional()
			.describe('Array of selected user uuids'),
	}),
	'serviceAccounts.create': z.strictObject({
		description: z
			.string()
			.optional()
			.describe('The service account description'),
		expirationTime: expirationTimeInputInput
			.optional()
			.describe('The token expiration time'),
		name: z.string().describe('The service account name'),
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
		role: z.string().describe('The service account role on the organization'),
	}),
	'serviceAccounts.delete': z.strictObject({
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
		serviceAccountUuid: z.string().describe('UUID of the service account'),
	}),
	'pipes.search': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		name: z.string().optional(),
	}),
	'pipes.list': z.strictObject({ ids: z.array(id).describe('The pipes IDs') }),
	'pipes.get': z.strictObject({ id: id.describe('The pipe ID') }),
	'pipes.create': z.strictObject({
		name: z.string().describe('The pipe name'),
		organization_id: id.describe(
			'The id of the organization, from organizations.list.',
		),
		labels: z
			.array(labelInputInput)
			.optional()
			.describe("Array of inputs to create pipe's labels"),
		phases: z
			.array(phaseInputInput)
			.optional()
			.describe("Array of inputs to create pipe's phases"),
		preferences: repoPreferenceInputInput
			.optional()
			.describe('The pipe preferences'),
		start_form_fields: z
			.array(phaseFieldInputInput)
			.optional()
			.describe("Array of inputs to create pipe's start form fields"),
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		icon: z
			.string()
			.optional()
			.describe('The icon name, such as rocket or cart.'),
	}),
	'pipes.update': z.strictObject({
		expiration_time_by_unit: z
			.number()
			.int()
			.optional()
			.describe("The pipe's SLA unit"),
		expiration_unit: z
			.number()
			.int()
			.optional()
			.describe(
				"The pipe's SLA expiration period - Minutes: 60 - Hours: 3600 - Day: 86400",
			),
		icon: z
			.string()
			.optional()
			.describe('The icon name, such as rocket or cart.'),
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		id: id.describe('The id.'),
		name: z.string().optional().describe('The pipe name'),
		noun: z.string().optional().describe('Noun for pipe registries'),
		preferences: repoPreferenceInputInput
			.optional()
			.describe('The pipe preferences'),
		title_field_id: id.optional().describe('The title field ID'),
	}),
	'pipes.setPublicForm': z.strictObject({
		id: id.describe('The id.'),
		public: z.boolean().optional().describe('Whether the pipe is public'),
		public_form: z
			.boolean()
			.optional()
			.describe('Whether the public form is active'),
		publicFormSettings: publicFormSettingsInputInput
			.optional()
			.describe('Public form settings'),
	}),
	'pipes.setCardRules': z.strictObject({
		id: id.describe('The id.'),
		only_admin_can_remove_cards: z
			.boolean()
			.optional()
			.describe('Whether only the Admin can delete cards'),
		only_assignees_can_edit_cards: z
			.boolean()
			.optional()
			.describe('Whether only assignee can edit the card'),
	}),
	'pipes.clone': z.strictObject({
		organization_id: id.describe(
			'The id of the organization, from organizations.list.',
		),
		pipe_template_ids: z
			.array(id)
			.describe(
				'Ids of the pipes to copy, or of templates from pipes.listTemplates.',
			),
	}),
	'pipes.delete': z.strictObject({ id: id.describe('The id.') }),
	'pipes.listTemplates': z.strictObject({}),
	'pipes.setSummaryFields': z.strictObject({
		pipe_id: id.optional().describe('The id of the pipe.'),
		summary_attributes: z
			.array(z.string())
			.describe(
				'The fields ID Standard options: - id - title - current_phase - labels - due_date - created_by - assignees - finished_at - created_at - updated_at - last_comment - las_comment_at',
			),
		table_id: id.optional().describe('The id of the database.'),
	}),
	'pipes.setHiddenButtons': z.strictObject({
		repoUuid: z.string().describe('The uuid of the pipe or database.'),
		hiddenTopButtons: z.array(z.string()).optional(),
		hiddenStartFormAttributes: z.array(z.string()).optional(),
	}),
	'phases.get': z.strictObject({ id: id.describe('The phase ID') }),
	'phases.create': z.strictObject({
		can_receive_card_directly_from_draft: z
			.boolean()
			.optional()
			.describe('Whether cards can be created directly in the phase'),
		description: z.string().optional().describe('The phase description'),
		done: z.boolean().optional().describe("Whether it's a final phase"),
		index: z
			.number()
			.optional()
			.describe('The index where phase will be created'),
		lateness_time: z
			.number()
			.int()
			.optional()
			.describe("The phase's SLA in seconds"),
		name: z.string().describe('The phase name'),
		pipe_id: id.describe('The id of the pipe.'),
	}),
	'phases.update': z.strictObject({
		can_receive_card_directly_from_draft: z
			.boolean()
			.optional()
			.describe('Whether cards can be created directly in the phase'),
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		description: z.string().optional().describe('The phase description'),
		done: z.boolean().optional().describe("Whether it's a final phase"),
		id: id.describe('The id.'),
		lateness_time: z
			.number()
			.int()
			.optional()
			.describe("The phase's SLA in seconds"),
		name: z.string().describe('The phase name'),
	}),
	'phases.updateSettings': z.strictObject({
		canReceiveCardDirectlyFromDraft: z
			.boolean()
			.optional()
			.describe('Whether cards can be created directly in the phase'),
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		description: z.string().optional().describe('The phase description'),
		done: z.boolean().optional().describe("Whether it's a final phase"),
		id: id.describe('The id.'),
		identifyTask: z
			.enum(['anonymous', 'identified'])
			.optional()
			.describe('The phase identify_task'),
		latenessTime: z
			.number()
			.int()
			.optional()
			.describe("The phase's SLA in seconds"),
		name: z.string().optional().describe('The phase name'),
		teamMemberIds: z
			.array(id)
			.optional()
			.describe('The phases members to be assigned'),
	}),
	'phases.setMoves': z.strictObject({
		phaseId: id.describe('The id of the phase, from pipes.get.'),
		targetPhaseIds: z.array(id),
	}),
	'phases.delete': z.strictObject({ id: id.describe('The id.') }),
	'phases.setPublicForm': z.strictObject({
		cardId: id.describe('The id of the card.'),
		enable: z.boolean().describe('Status for the Public Phase Form Link'),
	}),
	'fields.create': z.strictObject({
		label: z.string().describe('The field title'),
		phase_id: id.describe('The id of the phase, from pipes.get.'),
		type: z
			.string()
			.describe(
				'The field type Valid options: - assignee_select - attachment - checklist_horizontal - checklist_vertical - cnpj - connector - cpf - currency - date - datetime - due_date - email - id - label_select - long_text - number - phone - radio_horizontal -…',
			),
		allChildrenMustBeDoneToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether all children must be done to finish the parent',
			),
		allChildrenMustBeDoneToMoveParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether all children must be done to move the parent',
			),
		canConnectExisting: z
			.boolean()
			.optional()
			.describe('Connection Field: Whether can connect with existing items'),
		canConnectMultiples: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to connect with multiple items',
			),
		canCreateNewConnected: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to create new connected items',
			),
		childMustExistToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether a child must exist to finish the parent',
			),
		connectedRepoId: id.optional().describe('Connection Field: The Repo ID'),
		custom_validation: z
			.string()
			.optional()
			.describe("The regex used to validate the field's value"),
		description: z.string().optional().describe('The field description'),
		editable: z.boolean().optional().describe('Whether the field is editable'),
		help: z.string().optional().describe('The field help text'),
		index: z.number().optional().describe('The field index'),
		minimal_view: z
			.boolean()
			.optional()
			.describe('Whether the field is minimal'),
		options: z
			.array(z.string())
			.optional()
			.describe('The choices of a select, radio or checklist field.'),
		required: z.boolean().optional().describe('Whether the field is required'),
		sync_with_card: z
			.boolean()
			.optional()
			.describe('Whether the field is sync with the fixed field'),
	}),
	'fields.update': z.strictObject({
		allChildrenMustBeDoneToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether all children must be done to finish the parent',
			),
		allChildrenMustBeDoneToMoveParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether all children must be done to move the parent',
			),
		canConnectExisting: z
			.boolean()
			.optional()
			.describe('Connection Field: Whether can connect with existing items'),
		canConnectMultiples: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to connect with multiple items',
			),
		canCreateNewConnected: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to create new connected items',
			),
		childMustExistToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether a child must exist to finish the parent',
			),
		custom_validation: z
			.string()
			.optional()
			.describe("The regex used to validate the field's value"),
		description: z.string().optional().describe('The field description'),
		editable: z.boolean().optional().describe('Whether the field is editable'),
		help: z.string().optional().describe('The field help text'),
		id: id.describe('The id.'),
		index: z.number().optional().describe('The new field index'),
		label: z.string().describe('The field title'),
		minimal_view: z
			.boolean()
			.optional()
			.describe('Whether the field is minimal'),
		options: z
			.array(z.string())
			.optional()
			.describe('The choices of a select, radio or checklist field.'),
		required: z.boolean().optional().describe('Whether the field is required'),
		sync_with_card: z
			.boolean()
			.optional()
			.describe('Whether the field is sync with the fixed field'),
		uuid: z.string().optional().describe('The uuid.'),
	}),
	'fields.delete': z.strictObject({
		id: id.describe('The id.'),
		pipeUuid: z
			.string()
			.optional()
			.describe('The uuid of the pipe, from pipes.get.'),
	}),
	'fields.archive': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'fields.unarchive': z.strictObject({
		uuid: z.string().describe('The uuid.'),
	}),
	'fields.moveUp': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'fields.moveDown': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'fields.listDependencies': z.strictObject({
		fieldUuid: z.string().describe('Field uuid'),
	}),
	'fieldConditions.list': z.strictObject({
		phaseId: id.describe('The id of the phase, from pipes.get.'),
	}),
	'fieldConditions.get': z.strictObject({ id: id.describe('ID') }),
	'fieldConditions.create': z.strictObject({
		actions: z
			.array(fieldConditionActionInputInput)
			.describe("Array with field condition's actions"),
		condition: conditionInputInput.describe("The field condition's condition"),
		index: z.number().optional().describe('The condition position'),
		name: z.string().describe('The field condition name'),
		phaseId: id.describe('The id of the phase, from pipes.get.'),
	}),
	'fieldConditions.update': z.strictObject({
		actions: z
			.array(fieldConditionActionInputInput)
			.optional()
			.describe("Array with field condition's actions"),
		condition: conditionInputInput
			.optional()
			.describe("The field condition's condition"),
		id: id.describe('The id.'),
		name: z.string().optional().describe('The field condition name'),
		phase_id: id.optional().describe('The id of the phase, from pipes.get.'),
	}),
	'fieldConditions.setOrder': z.strictObject({
		fieldConditionIds: z.array(id).describe('Array of field condition IDs'),
		phaseId: id.describe('The id of the phase, from pipes.get.'),
	}),
	'fieldConditions.delete': z.strictObject({ id: id.describe('The id.') }),
	'labels.create': z.strictObject({
		color: z.string().describe('The color.'),
		name: z.string().describe('The label name'),
		pipe_id: id.optional().describe('The id of the pipe.'),
		table_id: id.optional().describe('The id of the database.'),
	}),
	'labels.update': z.strictObject({
		color: z.string().describe('The color.'),
		id: id.describe('The id.'),
		name: z.string().describe('The label name'),
	}),
	'labels.delete': z.strictObject({ id: id.describe('The id.') }),
	'cards.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		pipe_id: id.describe('The pipe ID'),
		search: cardSearchInput
			.optional()
			.describe('Arguments that can be used to filter the search'),
		pipeRelationId: id
			.optional()
			.describe(
				'The pipe relation being used to list these cards for authorization purposes',
			),
		throughConnectors: referenceConnectorFieldInputInput
			.optional()
			.describe('Through connectors'),
	}),
	'cards.listAll': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		filter: advancedSearchInput.optional().describe('Search filter'),
		pipeId: id.describe('The pipe ID'),
	}),
	'cards.listInPhase': z.strictObject({
		phaseId: id.describe('The id of the phase, from pipes.get.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'cards.find': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		pipeId: id.describe('The pipe ID'),
		search: findCardsInput.describe('Arguments to be used to find cards'),
	}),
	'cards.search': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		pipeIds: z.array(whole).describe('The ids of the pipes, as numbers.'),
		pagination: reportPaginationInputInput,
		sortBy: reportSortDirectionInputInput,
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		partialPipeAccess: z.boolean().optional(),
	}),
	'cards.query': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		phaseId: id.optional().describe('The id of the phase, from pipes.get.'),
		searchTerm: z.string().optional().describe('Text to look for.'),
		where: filterSetInput.optional(),
		orderBy: z.array(orderByInput).optional(),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'cards.get': z.strictObject({ id: id.describe('The card ID') }),
	'cards.getRequest': z.strictObject({ id: id.describe('Card ID') }),
	'cards.create': z.strictObject({
		assignee_ids: z.array(id).optional().describe('The assignee IDs'),
		attachments: z
			.array(z.string())
			.optional()
			.describe('Paths of files sent with files.upload.'),
		cardType: z
			.enum(['card', 'request', 'row'])
			.optional()
			.describe('The card type.'),
		due_date: z.string().optional().describe('The due date, in ISO 8601.'),
		fields_attributes: z
			.array(fieldValueInputInput)
			.optional()
			.describe('The field values, each with a field_id and its field_value.'),
		label_ids: z.array(id).optional().describe('The label ID'),
		parent_ids: z.array(id).optional().describe('Ids of the parent cards.'),
		phase_id: id.optional().describe('The id of the phase, from pipes.get.'),
		pipe_id: id.describe('The id of the pipe.'),
		throughConnectors: referenceConnectorFieldInputInput
			.optional()
			.describe(
				'The connection field that leads to this pipe or database, when it is opened from another one.',
			),
		title: z.string().optional().describe('The title.'),
	}),
	'cards.update': z.strictObject({
		assignee_ids: z.array(id).optional().describe('The assignee IDs'),
		due_date: z.string().optional().describe('The due date, in ISO 8601.'),
		id: id.describe('The id.'),
		label_ids: z.array(id).optional().describe('The label ID'),
		title: z.string().optional().describe('The title.'),
	}),
	'cards.updateField': z.strictObject({
		card_id: id.describe('The id of the card.'),
		field_id: id.describe('The field ID'),
		new_value: z
			.array(z.union([z.string(), z.number(), z.boolean()]))
			.describe(
				'The new value. Several values for a list, checklist, assignee or attachment field.',
			),
	}),
	'cards.updateFields': z.strictObject({
		nodeId: id.describe('The card or table record ID that will be updated.'),
		values: z
			.array(
				z.strictObject({
					fieldId: id,
					value: z
						.array(z.union([z.string(), z.number(), z.boolean()]))
						.optional(),
					operation: z.enum(['ADD', 'REMOVE', 'REPLACE']).optional(),
				}),
			)
			.describe(
				'Array of fields that you want to update with the value and operation. Limit of 30 fields per call.',
			),
	}),
	'cards.move': z.strictObject({
		card_id: id.describe('The id of the card.'),
		destination_phase_id: id.describe('The phase ID'),
	}),
	'cards.duplicate': z.strictObject({
		cardId: id.describe('The id of the card.'),
		fullCopy: z.boolean().optional(),
	}),
	'cards.delete': z.strictObject({ id: id.describe('The id.') }),
	'cards.connect': z.strictObject({
		childId: id.describe('The child-card ID'),
		parentId: id.describe('The parent-card ID'),
		sourceId: id.describe('The connection ID or the field internal ID'),
		sourceType: z
			.string()
			.describe('The connection sorce Valid options: - PipeRelation - Field'),
	}),
	'cards.listActivities': z.strictObject({
		cardUuid: z.string().describe('The uuid of the card, from cards.get.'),
		order: z.enum(['asc', 'desc']).optional().describe('The order.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'cards.import': z.strictObject({
		assigneesColumn: z
			.string()
			.optional()
			.describe('The spreadsheet column with the card assignees email'),
		currentPhaseColumn: z
			.string()
			.optional()
			.describe('The spreadsheet column with the card phase'),
		dueDateColumn: z
			.string()
			.optional()
			.describe('The spreadsheet column with the card due date'),
		fieldValuesColumns: z
			.array(fieldValuesColumnsInputInput)
			.optional()
			.describe(
				'Array with the field ID and its spreadsheet column with the value',
			),
		labelsColumn: z
			.string()
			.optional()
			.describe('The spreadsheet column with the card label ID'),
		pipeId: id.describe('The id of the pipe.'),
		url: z.string().describe('The address.'),
	}),
	'cards.listImports': z.strictObject({
		pipeId: id.describe('The pipe ID'),
		status: z
			.array(z.string())
			.optional()
			.describe(
				'Filter importation by status, which can be either "enqueued", "importing", "failed" or "imported"',
			),
	}),
	'cards.listDeleted': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'comments.create': z.strictObject({
		card_id: id.describe('The id of the card.'),
		text: z.string().describe('The comment text'),
	}),
	'comments.update': z.strictObject({
		id: id.describe('The id.'),
		text: z.string().describe('The comment text'),
	}),
	'comments.delete': z.strictObject({ id: id.describe('The id.') }),
	'tasks.list': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		status: z.enum(['open', 'done', 'all']).optional(),
		order: z.enum(['asc', 'desc']).optional().describe('The order.'),
		search: z.string().optional().describe('Narrow the result.'),
		pipeUuids: z.array(z.string()).optional(),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'tasks.get': z.strictObject({
		cardId: id.describe('The id of the card.'),
		phaseId: id.describe('The id of the phase, from pipes.get.'),
	}),
	'tasks.create': z.strictObject({
		cardId: id.describe('The id of the card.'),
		emails: z
			.array(z.string())
			.optional()
			.describe('Email addresses of the people to assign the task to.'),
		title: z.string().optional().describe('The title.'),
	}),
	'emails.list': z.strictObject({ cardId: id.describe('The id of the card.') }),
	'emails.get': z.strictObject({ inboxEmailId: id }),
	'emails.send': z.strictObject({
		cardId: id.describe('The id of the card.'),
		from: z.string(),
		to: z.array(z.string()),
		subject: z.string(),
		text: z.string().optional(),
		html: z.string().optional(),
		cc: z.array(z.string()).optional(),
		bcc: z.array(z.string()).optional(),
		fromName: z.string().optional(),
		repoId: id.optional().describe('The id of the pipe or database.'),
	}),
	'emails.createDraft': z.strictObject({
		bcc: z
			.array(z.string())
			.optional()
			.describe('The BCC (Blind Carbon Copy) email addresses'),
		card_id: id.describe('The id of the card.'),
		cc: z
			.array(z.string())
			.optional()
			.describe('The CC (Carbon Copy) email addresses'),
		emailAttachments: z
			.array(emailAttachmentInputInput)
			.optional()
			.describe('The email attachments'),
		from: z.string().describe('The sender email address'),
		fromName: z.string().optional().describe('The sender name'),
		html: z.string().optional().describe('The email HTML'),
		repo_id: id.describe('The id of the pipe the card is in.'),
		subject: z.string().describe('The email subject'),
		text: z.string().optional().describe('The email text'),
		to: z.array(z.string()).describe('The email destination addresses'),
	}),
	'emails.sendDraft': z.strictObject({ id: id.describe('The id.') }),
	'emails.delete': z.strictObject({ id: id.describe('The id.') }),
	'emails.listTemplates': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		filterByName: z.string().optional(),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'emails.getTemplate': z.strictObject({ id: id.describe('The id.') }),
	'emails.renderTemplate': z.strictObject({
		emailTemplateId: id,
		cardUuid: z
			.string()
			.optional()
			.describe('The uuid of the card, from cards.get.'),
	}),
	'files.createUpload': z.strictObject({
		contentChecksum: z.string().optional().describe('The content checksum'),
		contentLength: z
			.number()
			.int()
			.optional()
			.describe('The content length in bytes'),
		contentType: z
			.string()
			.optional()
			.describe('File media type (e.g. "image/jpeg", "application/pdf")'),
		fileName: z.string().describe('File name'),
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
	}),
	'files.upload': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		file: FileInputSchema.describe('The file.'),
	}),
	'relations.list': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
	}),
	'relations.getMany': z.strictObject({
		ids: z.array(id).describe('The pipe relation ID'),
	}),
	'relations.getManyOfDatabase': z.strictObject({
		ids: z.array(id).describe('The table relation ID'),
	}),
	'relations.create': z.strictObject({
		allChildrenMustBeDoneToFinishParent: z
			.boolean()
			.describe('Whether all children must be done to finish the parent'),
		allChildrenMustBeDoneToMoveParent: z
			.boolean()
			.describe('Whether all children must be done to move the parent'),
		autoFillFieldEnabled: z
			.boolean()
			.optional()
			.describe('Whether the relation has auto fill active'),
		canConnectExistingItems: z
			.boolean()
			.describe('Whether can connect with existing items'),
		canConnectMultipleItems: z
			.boolean()
			.describe('Whether is possible to connect with multiple items'),
		canCreateNewItems: z
			.boolean()
			.describe('Whether is possible to create new connected items'),
		childId: id.describe('The child Repo ID'),
		childMustExistToFinishParent: z
			.boolean()
			.describe('Whether a child must exist to finish the parent'),
		childMustExistToMoveParent: z
			.boolean()
			.describe('Whether a child must exist to move the parent'),
		name: z.string().describe('The relation name'),
		ownFieldMaps: z
			.array(fieldMapInputInput)
			.optional()
			.describe('Array of field input to be used in the auto fill'),
		parentId: id.describe('The parent Repo ID'),
	}),
	'relations.update': z.strictObject({
		allChildrenMustBeDoneToFinishParent: z
			.boolean()
			.describe('Whether all children must be done to finish the parent'),
		allChildrenMustBeDoneToMoveParent: z
			.boolean()
			.describe('Whether all children must be done to move the parent'),
		autoFillFieldEnabled: z
			.boolean()
			.optional()
			.describe('Whether the relation has auto fill active'),
		canConnectExistingItems: z
			.boolean()
			.describe('Whether can connect with existing items'),
		canConnectMultipleItems: z
			.boolean()
			.describe('Whether is possible to connect with multiple items'),
		canCreateNewItems: z
			.boolean()
			.describe('Whether is possible to create new connected items'),
		childMustExistToFinishParent: z
			.boolean()
			.describe('Whether a child must exist to finish the parent'),
		childMustExistToMoveParent: z
			.boolean()
			.describe('Whether a child must exist to move the parent'),
		id: id.describe('The id.'),
		name: z.string().describe('The relation name'),
		ownFieldMaps: z
			.array(fieldMapInputInput)
			.optional()
			.describe('Array of field input to be used in the auto fill'),
	}),
	'relations.delete': z.strictObject({ id: id.describe('The id.') }),
	'databases.search': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'databases.list': z.strictObject({
		ids: z.array(id).describe('The tables IDs'),
	}),
	'databases.get': z.strictObject({
		id: id.describe('The table ID'),
		throughConnectors: referenceConnectorFieldCoreInputInput
			.optional()
			.describe('Through Connectors'),
	}),
	'databases.create': z.strictObject({
		name: z.string().describe('The table name'),
		organization_id: id.describe(
			'The id of the organization, from organizations.list.',
		),
		description: z.string().optional().describe('The table description'),
		labels: z
			.array(labelInputInput)
			.optional()
			.describe("Array of inputs to create table's labels"),
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		icon: z
			.string()
			.optional()
			.describe('The icon name, such as rocket or cart.'),
	}),
	'databases.update': z.strictObject({
		id: id.describe('The id.'),
		create_record_button_label: z
			.string()
			.optional()
			.describe('The create record button text'),
		description: z.string().optional().describe('The table description'),
		icon: z
			.string()
			.optional()
			.describe('The icon name, such as rocket or cart.'),
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		name: z.string().optional().describe('The table name'),
		noun: z.string().optional().describe('Noun for database registries'),
		summary_attributes: z
			.array(z.string())
			.optional()
			.describe('Array with fields ID'),
		title_field_id: id.optional().describe('The title field ID'),
	}),
	'databases.setPublicForm': z.strictObject({
		id: id.describe('The id.'),
		public: z.boolean().optional().describe('Whether the table is public'),
		public_form: z
			.boolean()
			.optional()
			.describe('Whether the public form is active'),
		publicFormSettings: publicFormSettingsInputInput
			.optional()
			.describe('Public form settings'),
	}),
	'databases.setAccess': z.strictObject({
		id: id.describe('The id.'),
		authorization: z.enum(['read', 'write']).describe('read or write.'),
	}),
	'databases.delete': z.strictObject({ id: id.describe('The id.') }),
	'databases.createField': z.strictObject({
		label: z.string().describe('The field title'),
		table_id: id.describe('The id of the database.'),
		type: z
			.string()
			.describe(
				'The field type Valid options: - assignee_select - attachment - checklist_horizontal - checklist_vertical - cnpj - connector - cpf - currency - date - datetime - due_date - email - id - label_select - long_text - number - phone - radio_horizontal -…',
			),
		allChildrenMustBeDoneToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether all children must be done to finish the parent',
			),
		canConnectExisting: z
			.boolean()
			.optional()
			.describe('Connection Field: Whether can connect with existing items'),
		canConnectMultiples: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to connect with multiple items',
			),
		canCreateNewConnected: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to create new connected items',
			),
		childMustExistToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether a child must exist to finish the parent',
			),
		connectedRepoId: id.optional().describe('Connection Field: The Repo ID'),
		custom_validation: z
			.string()
			.optional()
			.describe("The regex used to validate the field's value"),
		description: z.string().optional().describe('The field description'),
		help: z.string().optional().describe('The field help text'),
		minimal_view: z
			.boolean()
			.optional()
			.describe('Whether the field is minimal'),
		options: z
			.array(z.string())
			.optional()
			.describe('The choices of a select, radio or checklist field.'),
		required: z.boolean().optional().describe('Whether the field is required'),
		unique: z
			.boolean()
			.optional()
			.describe('Whether the field value must be unique'),
	}),
	'databases.updateField': z.strictObject({
		allChildrenMustBeDoneToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether all children must be done to finish the parent',
			),
		canConnectExisting: z
			.boolean()
			.optional()
			.describe('Connection Field: Whether can connect with existing items'),
		canConnectMultiples: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to connect with multiple items',
			),
		canCreateNewConnected: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether is possible to create new connected items',
			),
		childMustExistToFinishParent: z
			.boolean()
			.optional()
			.describe(
				'Connection Field: Whether a child must exist to finish the parent',
			),
		custom_validation: z
			.string()
			.optional()
			.describe("The regex used to validate the field's value"),
		description: z.string().optional().describe('The field description'),
		help: z.string().optional().describe('The field help text'),
		id: id.describe('The id.'),
		label: z.string().describe('The field title'),
		minimal_view: z
			.boolean()
			.optional()
			.describe('Whether the field is minimal'),
		options: z
			.array(z.string())
			.optional()
			.describe('The choices of a select, radio or checklist field.'),
		required: z.boolean().optional().describe('Whether the field is required'),
		table_id: id.describe('The id of the database.'),
		unique: z
			.boolean()
			.optional()
			.describe('Whether the field value must be unique'),
	}),
	'databases.setFieldOrder': z.strictObject({
		field_ids: z.array(id).describe('The fields ID in order'),
		table_id: id.describe('The id of the database.'),
	}),
	'databases.deleteField': z.strictObject({
		id: id.describe('The id.'),
		table_id: id.describe('The id of the database.'),
	}),
	'records.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		search: tableRecordSearchInput
			.optional()
			.describe('Arguments that can be used to filter the search'),
		table_id: id.describe('The table ID'),
	}),
	'records.find': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		search: findCardsInput.describe('Arguments to be used to find cards'),
		tableId: z.string().describe('The table ID'),
	}),
	'records.listConnected': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		search: tableRecordSearchInput.optional().describe('Search'),
		tableId: id.describe('ID'),
		throughConnectors:
			referenceConnectorFieldInputInput.describe('Through Connectors'),
	}),
	'records.get': z.strictObject({ id: id.describe('The record ID') }),
	'records.create': z.strictObject({
		assignee_ids: z.array(id).optional().describe('The assignee IDs'),
		due_date: z.string().optional().describe('The due date, in ISO 8601.'),
		fields_attributes: z
			.array(fieldValueInputInput)
			.optional()
			.describe('The field values, each with a field_id and its field_value.'),
		label_ids: z.array(id).optional().describe('The label ID'),
		table_id: id.describe('The id of the database.'),
		title: z.string().optional().describe('The title.'),
	}),
	'records.createConnected': z.strictObject({
		fieldsAttributes: z
			.array(fieldValueInputInput)
			.optional()
			.describe('The field values, each with a field_id and its field_value.'),
		tableId: id.describe('The id of the database.'),
		throughConnectors: referenceConnectorFieldInputInput.describe(
			'The connection field that leads to this pipe or database, when it is opened from another one.',
		),
	}),
	'records.update': z.strictObject({
		due_date: z.string().optional().describe('The due date, in ISO 8601.'),
		id: id.describe('The id.'),
		statusId: id.optional().describe('The record status'),
		title: z.string().optional().describe('The title.'),
	}),
	'records.setField': z.strictObject({
		field_id: id.describe('The field ID'),
		table_record_id: id.describe('The record ID'),
		value: z
			.array(z.union([z.string(), z.number(), z.boolean()]))
			.describe('The field value'),
	}),
	'records.delete': z.strictObject({ id: id.describe('The id.') }),
	'records.import': z.strictObject({
		fieldValuesColumns: z
			.array(fieldValuesColumnsInputInput)
			.optional()
			.describe(
				'Array with the field ID and its spreadsheet column with the value',
			),
		statusColumn: z
			.string()
			.optional()
			.describe('The spreadsheet column with the record status'),
		tableId: id.describe('The id of the database.'),
		url: z.string().describe('The address.'),
	}),
	'records.listImports': z.strictObject({
		status: z
			.array(z.string())
			.optional()
			.describe('Filter importation by status'),
		tableId: id.describe('The table ID'),
	}),
	'batches.upsert': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		file: batchFileInput,
		matchBy: z.array(z.string()).optional(),
		createIfNotFound: z.boolean().optional(),
		onlyActive: z.boolean().optional(),
		idempotencyKey: z
			.string()
			.optional()
			.describe(
				'Sending the same key again returns the first job in place of a new one.',
			),
		callbackUrl: z
			.string()
			.optional()
			.describe('An address Pipefy calls when the job ends.'),
		suppressAutomations: z.boolean().optional(),
		suppressWebhooks: z.boolean().optional(),
	}),
	'batches.export': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		entity: z.enum(['CARDS', 'TABLE_RECORDS']),
		format: z.enum(['csv', 'json']),
		reportId: id.optional(),
		advancedFilter: reportCardsFilterInput.optional(),
		columns: z
			.array(z.string())
			.optional()
			.describe('The columns to include. All when left out.'),
		idempotencyKey: z
			.string()
			.optional()
			.describe(
				'Sending the same key again returns the first job in place of a new one.',
			),
	}),
	'batches.retry': z.strictObject({ id: id.describe('The id.') }),
	'batches.list': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		status: z
			.enum([
				'queued',
				'pending',
				'processing',
				'completed',
				'completed_with_errors',
				'failed',
			])
			.optional(),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'batches.get': z.strictObject({ id: id.describe('The id.') }),
	'batches.getBulkAction': z.strictObject({ id: id.describe('The id.') }),
	'reports.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		order: pipeReportsOrderInput.optional().describe('Order reports'),
		pipeUuid: z.string().describe('Pipe UUID'),
		reportId: id.optional().describe('The report Id'),
		search: z.string().optional().describe('Search reports by name'),
	}),
	'reports.listColumns': z.strictObject({
		pipeUuid: z.string().describe('Pipe UUID'),
	}),
	'reports.listFilterFields': z.strictObject({
		pipeUuid: z.string().describe('Pipe UUID'),
	}),
	'reports.listOrganizationFilterFields': z.strictObject({}),
	'reports.listColors': z.strictObject({}),
	'reports.create': z.strictObject({
		fields: z
			.array(z.string())
			.optional()
			.describe('Fields to show in the report'),
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		formulas: z
			.array(z.array(z.string()))
			.optional()
			.describe(
				'The formulas, each as a field and what to calculate: ["field_1_number","sum"].',
			),
		name: z.string().describe('Report name'),
		pipeId: id.describe('The id of the pipe.'),
	}),
	'reports.update': z.strictObject({
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		featuredField: z.string().optional().describe('Report featured field'),
		fields: z
			.array(z.string())
			.optional()
			.describe('Fields to show in the report'),
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		formulas: z
			.array(z.array(z.string()))
			.optional()
			.describe(
				'The formulas, each as a field and what to calculate: ["field_1_number","sum"].',
			),
		id: id.describe('The id.'),
		name: z.string().optional().describe('Report name'),
	}),
	'reports.duplicate': z.strictObject({ id: id.describe('The id.') }),
	'reports.delete': z.strictObject({ id: id.describe('The id.') }),
	'reports.export': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
		pipeReportId: id.describe('The report ID'),
		sortBy: reportSortDirectionInputInput
			.optional()
			.describe(
				'The sort direction of the results (as they will appear in the XSLX file)',
			),
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		columns: z
			.array(z.string())
			.optional()
			.describe('The columns to include. All when left out.'),
	}),
	'reports.getExport': z.strictObject({ id: id.describe('The export ID') }),
	'reports.listOfOrganization': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		organizationId: id.describe('The organization ID'),
	}),
	'reports.getOfOrganization': z.strictObject({
		id: id.describe('The organization report ID'),
	}),
	'reports.createForOrganization': z.strictObject({
		fields: z
			.array(z.string())
			.optional()
			.describe('Fields to show in the report'),
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		name: z.string().describe('Report name'),
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		pipeIds: z.array(id).describe('The pipes to be included in the report'),
	}),
	'reports.updateOfOrganization': z.strictObject({
		color: z
			.enum([
				'blue',
				'cyan',
				'gray',
				'green',
				'indigo',
				'lime',
				'pink',
				'purple',
				'orange',
				'red',
				'sky',
				'yellow',
			])
			.optional()
			.describe('The color.'),
		fields: z
			.array(z.string())
			.optional()
			.describe('Fields to show in the report'),
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		id: id.describe('The id.'),
		name: z.string().optional().describe('Report name'),
		pipeIds: z
			.array(id)
			.optional()
			.describe('The pipes to be included in the report'),
	}),
	'reports.deleteOfOrganization': z.strictObject({
		id: id.describe('The id.'),
	}),
	'reports.exportOfOrganization': z.strictObject({
		columns: z
			.array(z.string())
			.optional()
			.describe('The columns to include. All when left out.'),
		filter: reportCardsFilterInput.optional().describe('The filter.'),
		organizationId: whole.describe(
			'The id of the organization, from organizations.list.',
		),
		organizationReportId: whole
			.optional()
			.describe(
				'An optional reference to a previously saved report (which is being exported by this task)',
			),
		pipeIds: z
			.array(whole)
			.optional()
			.describe('The pipes to be included in the exportation'),
		sortBy: reportSortDirectionInputInput
			.optional()
			.describe(
				'The sort direction of the results (as they will appear in the XSLX file)',
			),
	}),
	'reports.getOrganizationExport': z.strictObject({
		id: id.describe('The export ID'),
	}),
	'auditLogs.exportOfPipe': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		auditLogType: z.enum(['card_activity', 'configuration_changes']).optional(),
		outputFormat: z.enum(['CSV', 'JSONL']).optional(),
		deliveryMethod: z.enum(['EMAIL', 'WEBHOOK']).optional(),
		searchTerm: z.string().optional().describe('Text to look for.'),
		filterDateFrom: z.string().optional(),
		filterDateTo: z.string().optional(),
		columns: z
			.array(z.string())
			.optional()
			.describe('The columns to include. All when left out.'),
	}),
	'auditLogs.exportOfOrganization': z.strictObject({
		orgUuid: z.string(),
		outputFormat: z.enum(['CSV', 'JSONL']).optional(),
		deliveryMethod: z.enum(['EMAIL', 'WEBHOOK']).optional(),
		searchTerm: z.string().optional().describe('Text to look for.'),
		filterDateFrom: z.string().optional(),
		filterDateTo: z.string().optional(),
		columns: z
			.array(z.string())
			.optional()
			.describe('The columns to include. All when left out.'),
	}),
	'auditLogs.getExport': z.strictObject({ correlationId: id }),
	'auditLogs.listOrganizationColumns': z.strictObject({ orgUuid: z.string() }),
	'auditLogs.listPipeColumns': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
	}),
	'automations.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		actionId: id.optional().describe('Filter automations by action id'),
		active: z
			.boolean()
			.optional()
			.describe('Filter automations by active or inactive'),
		organizationId: id.describe('Organization ID to search automations'),
		repoId: id.optional().describe('Filter automations by given repo ID'),
		search: z.string().optional().describe('Filter automations by name'),
		sort: automationSortCriteriaInput
			.optional()
			.describe('Sort for automations'),
	}),
	'automations.get': z.strictObject({ id: id.describe('The automation ID') }),
	'automations.listActions': z.strictObject({
		repoId: id.describe('Automation actions enabled for this Repo'),
	}),
	'automations.listEvents': z.strictObject({}),
	'automations.create': z.strictObject({
		action_id: id.describe(
			"The automation's action ID Valid options: - create_card - create_connected_card - distribute_assignments - move_parent_card - move_multiple_cards - move_single_card - schedule_create_card - update_card_field - send_email_template - send_http_request",
		),
		event_id: id.describe(
			"The automation's event ID Valid options: - all_children_in_phase - card_created - card_moved - card_left_phase - field_updated - scheduler - sla_based",
		),
		action_params: automationActionParamsInputInput
			.optional()
			.describe("The automation's action parameters"),
		action_repo_id: id.optional().describe('The action repo ID'),
		active: z.boolean().optional().describe('Whether the automation is active'),
		condition: conditionInputInput
			.optional()
			.describe('The automation condition'),
		event_params: automationEventParamsInputInput
			.optional()
			.describe("The automation's event parameters"),
		event_repo_id: id.optional().describe('The event repo ID'),
		name: z.string().describe('The automation name'),
		responseSchema: open
			.optional()
			.describe('The JSON schema of the reply an HTTP request action expects.'),
		schedulerCron: cronInputInput
			.optional()
			.describe('The schedule information on a crontab format'),
		scheduler_frequency: z
			.string()
			.optional()
			.describe(
				'The automation frequency Valid options: - hourly - daily - weekly - monthly',
			),
		searchFor: z
			.array(searchConditionInputInput)
			.optional()
			.describe('The parameters to select itens in a recurring automation'),
	}),
	'automations.update': z.strictObject({
		id: id.describe('The id.'),
		active: z.boolean().optional().describe('Whether the automation is active'),
		action_id: id
			.optional()
			.describe(
				"The automation's action ID Valid options: - create_card - create_connected_card - move_parent_card - move_multiple_cards - move_single_card - schedule_create_card - update_card_field - send_http_request",
			),
		action_params: automationActionParamsInputInput
			.optional()
			.describe("The automation's action parameters"),
		action_repo_id: id.optional().describe('The action repo ID'),
		condition: conditionInputInput
			.optional()
			.describe('The automation condition'),
		event_id: id
			.optional()
			.describe(
				"The automation's event ID Valid options: - all_children_in_phase - card_created - card_moved - field_updated - scheduler - sla_based",
			),
		event_params: automationEventParamsInputInput
			.optional()
			.describe("The automation's event parameters"),
		event_repo_id: id.optional().describe('The event repo ID'),
		name: z.string().optional().describe('The automation name'),
		responseSchema: open
			.optional()
			.describe('The JSON schema of the reply an HTTP request action expects.'),
		schedulerCron: cronInputInput
			.optional()
			.describe('The schedule information on a crontab format'),
		scheduler_frequency: z
			.string()
			.optional()
			.describe(
				'The automation frequency Valid options: - hourly - daily - weekly - monthly',
			),
		searchFor: z
			.array(searchConditionInputInput)
			.optional()
			.describe('The parameters to select itens in a recurring automation'),
	}),
	'automations.delete': z.strictObject({ id: id.describe('The id.') }),
	'automations.simulate': z.strictObject({
		action_id: z
			.enum(['generate_with_ai'])
			.describe('The automation simulation action ID'),
		event_id: z
			.enum([
				'card_moved',
				'field_updated',
				'card_created',
				'scheduler',
				'sla_based',
				'card_left_phase',
				'card_inbox_received_email',
				'all_children_in_phase',
				'http_response_received',
				'manually_triggered',
			])
			.optional()
			.describe('The automation simulation event ID'),
		action_params: automationActionParamsInputInput
			.optional()
			.describe("The automation's action parameters"),
		action_repo_id: id.optional().describe('The action repo ID'),
		active: z.boolean().optional().describe('Whether the automation is active'),
		condition: conditionInputInput
			.optional()
			.describe('The automation condition'),
		event_params: automationEventParamsInputInput
			.optional()
			.describe("The automation's event parameters"),
		event_repo_id: id.optional().describe('The event repo ID'),
		name: z.string().optional().describe('The automation name'),
		responseSchema: open
			.optional()
			.describe('The JSON schema of the reply an HTTP request action expects.'),
		sampleCardId: id.optional().describe('The sample card ID'),
		schedulerCron: cronInputInput
			.optional()
			.describe('The schedule information on a crontab format'),
		scheduler_frequency: z
			.string()
			.optional()
			.describe(
				'The automation frequency Valid options: - hourly - daily - weekly - monthly',
			),
		searchFor: z
			.array(searchConditionInputInput)
			.optional()
			.describe('The parameters to select itens in a recurring automation'),
	}),
	'automations.getSimulation': z.strictObject({
		simulationId: id.describe('The simulation ID'),
	}),
	'automations.listRuns': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		automationId: id.describe('The automation ID'),
		searchTerm: z
			.string()
			.optional()
			.describe('The text to search (at least 3 characters)'),
		status: z
			.enum(['processing', 'failed', 'success'])
			.optional()
			.describe('The automation log status'),
	}),
	'automations.listRunsOfPipe': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		repoId: id.describe('The repo ID'),
		searchTerm: z
			.string()
			.optional()
			.describe('The text to search (at least 3 characters)'),
		status: z
			.enum(['processing', 'failed', 'success'])
			.optional()
			.describe('The automation log status'),
	}),
	'automations.exportJobs': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		filter: z
			.enum(['last_3_months', 'last_month', 'current_month'])
			.describe('The filter.'),
	}),
	'automations.getJobsExport': z.strictObject({
		id: id.describe('The export ID'),
	}),
	'automations.getUsage': z.strictObject({
		filterDate: dateRangeInput.describe(
			'Filter the usage by date. The maximum interval is 3 months.',
		),
		filters: filterParamsInput
			.optional()
			.describe(
				'Filters the usage. Acceptable values can be checked in FilterParams',
			),
		organizationUuid: z.string().describe('Organization UUID'),
		search: z.string().optional().describe('Search by agent name'),
		sort: sortCriteriaInput
			.optional()
			.describe('Sort by field. Acceptable fields can be checked in SortBy'),
	}),
	'aiAgents.list': z.strictObject({
		after: z.string().optional().describe('After which item'),
		first: z.number().int().optional().describe('How many items'),
		filter: aiAgentFilterInputInput.optional().describe('Filter parameters'),
		repoUuid: z.string().describe('Repo UUID'),
		sort: aiAgentSortCriteriaInputInput.optional().describe('Sort criteria'),
	}),
	'aiAgents.get': z.strictObject({ uuid: z.string().describe('Agent UUID') }),
	'aiAgents.create': z.strictObject({
		agent: aiAgentInputInput.describe('The agent.'),
	}),
	'aiAgents.update': z.strictObject({
		agent: aiAgentInputInput.describe('The agent.'),
		uuid: z.string().describe('The uuid.'),
	}),
	'aiAgents.setActive': z.strictObject({
		active: z.boolean().describe('Active status'),
		uuid: z.string().describe('The uuid.'),
	}),
	'aiAgents.duplicate': z.strictObject({ agentUuid: z.string() }),
	'aiAgents.delete': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'aiAgents.listRuns': z.strictObject({
		repoUuid: z.string().describe('The uuid of the pipe or database.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
		status: z.enum(['processing', 'success', 'failed']).optional(),
		searchTerm: z.string().optional().describe('Text to look for.'),
	}),
	'aiAgents.getRun': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'aiAgents.getUsage': z.strictObject({
		filterDate: dateRangeInput.describe(
			'Filter the usage by date. The maximum interval is 3 months.',
		),
		filters: filterParamsInput
			.optional()
			.describe(
				'Filters the usage. Acceptable values can be checked in FilterParams',
			),
		organizationUuid: z.string().describe('Organization UUID'),
		search: z.string().optional().describe('Search by agent name'),
		sort: sortCriteriaInput
			.optional()
			.describe('Sort by field. Acceptable fields can be checked in SortBy'),
	}),
	'aiAgents.getCreditUsage': z.strictObject({
		organizationUuid: z.string().describe('Organization UUID'),
		period: z
			.enum(['last_3_months', 'last_month', 'current_month'])
			.describe('Period'),
	}),
	'knowledge.list': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
	}),
	'knowledge.getText': z.strictObject({
		id: id.describe('The id.'),
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
	}),
	'knowledge.createText': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		name: z.string(),
		description: z.string().optional(),
		content: z.string(),
	}),
	'knowledge.updateText': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		plainTextId: id,
		name: z.string().optional(),
		description: z.string().optional(),
		content: z.string().optional(),
	}),
	'knowledge.deleteText': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		plainTextId: id,
	}),
	'knowledge.getDocument': z.strictObject({
		id: id.describe('The id.'),
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
	}),
	'knowledge.createDocument': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		name: z.string(),
		description: z.string().optional(),
		documentUrl: z.string(),
	}),
	'knowledge.updateDocument': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		documentId: id,
		name: z.string().optional(),
		description: z.string().optional(),
		documentUrl: z.string().optional(),
	}),
	'knowledge.deleteDocument': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		documentId: id,
	}),
	'knowledge.getLookup': z.strictObject({
		id: id.describe('The id.'),
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
	}),
	'knowledge.createLookup': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		name: z.string(),
		description: z.string().optional(),
		sourceRepoId: id,
		searchQuery: z.string().optional(),
		outputFields: z.array(z.string()),
		conditions: z.array(open).optional(),
	}),
	'knowledge.updateLookup': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		dataLookupId: id,
		name: z.string().optional(),
		description: z.string().optional(),
		sourceRepoId: id.optional(),
		searchQuery: z.string().optional(),
		outputFields: z.array(z.string()).optional(),
		conditions: z.array(open).optional(),
	}),
	'knowledge.deleteLookup': z.strictObject({
		pipeUuid: z.string().describe('The uuid of the pipe, from pipes.get.'),
		dataLookupId: id,
	}),
	'tags.list': z.strictObject({
		organizationUuid: z.string().describe('Organization UUID'),
		search: z.string().optional().describe('Search by tag'),
	}),
	'tags.listCategories': z.strictObject({
		organizationUuid: z.string().describe('Organization UUID'),
	}),
	'tags.listOnResource': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		resourceType: z
			.enum(['pipe', 'database'])
			.describe(
				'Type of the resource to retrieve tags for (e.g., Pipe, Database)',
			),
		resourceUuid: z.string().describe('UUID of the specific resource.'),
		search: z
			.string()
			.optional()
			.describe('Optional search term to filter tags by name.'),
	}),
	'tags.get': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'tags.create': z.strictObject({
		description: z.string().optional().describe('The Tag description'),
		name: z.string().describe('The Tag name'),
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
		tagCategoryUuid: z.string().describe('The tag category UUID'),
		visibleToMembers: z
			.boolean()
			.optional()
			.describe('If the tag is visible to members'),
	}),
	'tags.createMany': z.strictObject({
		names: z.array(z.string()).describe('The Tag names'),
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
		tagCategoryUuid: z.string().describe('The tag category UUID'),
		visibleToMembers: z
			.boolean()
			.optional()
			.describe('Whether the tags should be visible to members'),
	}),
	'tags.update': z.strictObject({
		description: z.string().optional().describe('The Tag description'),
		name: z.string().describe('The Tag name'),
		tagCategoryUuid: z.string().optional().describe('The tag category UUID'),
		uuid: z.string().describe('The uuid.'),
	}),
	'tags.delete': z.strictObject({ uuid: z.string().describe('The uuid.') }),
	'tags.addToResource': z.strictObject({
		resourceType: z
			.enum(['pipe', 'database'])
			.describe('Type of the resource to tag.'),
		resourceUuid: z.string().describe('UUID of the resource to tag.'),
		tagsUuids: z
			.array(z.string())
			.describe('List of tag UUIDs to add or remove from the resource.'),
	}),
	'tags.removeFromResource': z.strictObject({
		resourceType: z.enum(['pipe', 'database']),
		resourceUuid: z.string(),
		tagsUuids: z.array(z.string()),
	}),
	'tags.createCategory': z.strictObject({
		name: z.string(),
		organizationUuid: z
			.string()
			.describe('The uuid of the organization, from organizations.list.'),
	}),
	'tags.updateCategory': z.strictObject({
		name: z.string().describe('The tag category name'),
		uuid: z.string().describe('The uuid.'),
	}),
	'tags.setCategoryVisibility': z.strictObject({
		tagCategoryUuid: z.string().describe('The tag category UUID'),
		visibleToMembers: z.boolean().describe('The visibility status of the tags'),
	}),
	'tags.setVisibility': z.strictObject({
		name: z.string().describe('The Tag name'),
		uuid: z.string().describe('The uuid.'),
		visibleToMembers: z.boolean().describe('If the tag is visible to members'),
	}),
	'tags.deleteCategory': z.strictObject({
		uuid: z.string().describe('The uuid.'),
	}),
	'webhooks.list': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
	}),
	'webhooks.listOfDatabase': z.strictObject({
		tableId: id.describe('The id of the database.'),
	}),
	'webhooks.listOfOrganization': z.strictObject({
		organizationId: id.describe(
			'The id of the organization, from organizations.list.',
		),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
		repoIds: z.array(id).optional(),
		withDeleted: z.boolean().optional(),
	}),
	'webhooks.create': z.strictObject({
		actions: z
			.array(z.string())
			.describe(
				'What to send: card.create, card.move, card.done, card.delete, card.field_update, card.comment_create, card.email_received, card.late, card.expired or card.overdue.',
			),
		email: z.string().optional().describe("The webhook's notification email"),
		name: z.string().describe("The webhook's name"),
		filters: open
			.optional()
			.describe(
				"The webhook's filters. When used, webhooks will only be sent when the configured parameters are met. Only one webhook action can be configured when filters are used. Accepts an array of multiple numeric ids as a value.",
			),
		headers: z
			.string()
			.optional()
			.describe(
				'Headers Pipefy sends along, as JSON text such as {"X-Token":"value"}.',
			),
		pipe_id: id.optional().describe('The id of the pipe.'),
		table_id: id.optional().describe('The id of the database.'),
		url: z.string().describe('The address.'),
		overridePreviousWithSameUrl: z
			.boolean()
			.optional()
			.describe('Override previous webhooks with the same URL and actions'),
		identityPropagationEnabled: z
			.boolean()
			.optional()
			.describe('Enable identity propagation for the webhook'),
	}),
	'webhooks.update': z.strictObject({
		actions: z
			.array(z.string())
			.optional()
			.describe(
				'What to send: card.create, card.move, card.done, card.delete, card.field_update, card.comment_create, card.email_received, card.late, card.expired or card.overdue.',
			),
		email: z.string().optional().describe("The webhook's notification email"),
		filters: open
			.optional()
			.describe(
				"The webhook's filters. When used, webhooks will only be sent when the configured parameters are met. Only one webhook action can be configured when filters are used. Accepts an array of multiple numeric ids as a value.",
			),
		headers: z
			.string()
			.optional()
			.describe(
				'Headers Pipefy sends along, as JSON text such as {"X-Token":"value"}.',
			),
		id: id.describe('The id.'),
		name: z.string().optional().describe("The webhook's name"),
		url: z.string().optional().describe('The address.'),
		identityPropagationEnabled: z
			.boolean()
			.optional()
			.describe('Enable identity propagation for the webhook'),
	}),
	'webhooks.delete': z.strictObject({ id: id.describe('The id.') }),
	'webhooks.createForOrganization': z.strictObject({
		actions: z
			.array(z.string())
			.describe(
				'The valid webhook trigger(s) options are: - user.invitation_sent - user.invitation_acceptance - user.role_set - user.removal_from_org - user.removal_from_pipe - user.removal_from_table',
			),
		email: z.string().optional().describe("The webhook's notification email"),
		headers: z
			.string()
			.optional()
			.describe(
				'Headers Pipefy sends along, as JSON text such as {"X-Token":"value"}.',
			),
		name: z.string().describe("The webhook's name"),
		organization_id: id.describe(
			'The id of the organization, from organizations.list.',
		),
		url: z.string().describe('The address.'),
	}),
	'webhooks.updateOfOrganization': z.strictObject({
		actions: z
			.array(z.string())
			.optional()
			.describe(
				'The valid webhook trigger(s) options are: - user.invitation_sent - user.invitation_acceptance - user.role_set - user.removal_from_org - user.removal_from_pipe - user.removal_from_table',
			),
		email: z.string().optional().describe("The webhook's notification email"),
		headers: z
			.string()
			.optional()
			.describe(
				'Headers Pipefy sends along, as JSON text such as {"X-Token":"value"}.',
			),
		id: id.describe('The id.'),
		name: z.string().optional().describe("The webhook's name"),
		url: z.string().optional().describe('The address.'),
	}),
	'webhooks.deleteOfOrganization': z.strictObject({
		id: id.describe('The id.'),
	}),
	'notifications.list': z.strictObject({}),
	'channels.list': z.strictObject({
		after: z
			.string()
			.optional()
			.describe(
				'Returns the elements in the list that come after the specified cursor.',
			),
		first: z
			.number()
			.int()
			.optional()
			.describe('Returns the first _n_ elements from the list.'),
		search: channelConfigurationSearchInput
			.optional()
			.describe('Arguments that can be used to filter the search'),
		organizationUuid: z.string().describe('UUID of the organization'),
	}),
	'snapshots.list': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
		first: z
			.number()
			.int()
			.optional()
			.describe('How many to return, 50 at most.'),
		after: z
			.string()
			.optional()
			.describe('The endCursor of the previous page.'),
	}),
	'snapshots.get': z.strictObject({
		pipeId: id.describe('The id of the pipe.'),
		versionId: id.optional(),
	}),
	'snapshots.create': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
	}),
	'snapshots.rename': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		versionId: id,
		label: z.string().optional(),
	}),
	'snapshots.restore': z.strictObject({
		repoId: id.describe('The id of the pipe or database.'),
		versionId: id,
	}),
};

export const pipefyEndpointOutputSchemas = {
	'users.me': z.looseObject({
		id: id,
		uuid: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		username: text.nullish(),
		locale: text.nullish(),
		timezone: text.nullish(),
		currentOrganizationRole: text.nullish(),
		displayName: text.nullish(),
	}),
	'users.get': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		username: text.nullish(),
	}),
	'users.suggest': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				user: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
						roleName: text.nullish(),
					})
					.nullish(),
				organization: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
					})
					.nullish(),
				repo: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
					})
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'users.setFavoritePipes': z.looseObject({ success: flag }),
	'organizations.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				planName: text.nullish(),
				role: text.nullish(),
				membersCount: count.nullish(),
				pipesCount: count.nullish(),
				createdAt: text.nullish(),
			}),
		),
	}),
	'organizations.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		name: text.nullish(),
		planName: text.nullish(),
		role: text.nullish(),
		membersCount: count.nullish(),
		pipesCount: count.nullish(),
		createdAt: text.nullish(),
		onlyAdminCanCreatePipes: flag.nullish(),
		onlyAdminCanInviteUsers: flag.nullish(),
		ssoEnabled: flag.nullish(),
		customDomain: text.nullish(),
		daysToExpirePlan: count.nullish(),
		createdBy: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
			})
			.nullish(),
	}),
	'organizations.getSettings': z.looseObject({
		id: id,
		uuid: text.nullish(),
		name: text.nullish(),
		locale: text.nullish(),
		onlyAdminCanCreatePipes: flag.nullish(),
		onlyAdminCanInviteUsers: flag.nullish(),
		companyGuestCanCreatePipe: flag.nullish(),
		groupsProvisioningEnabled: flag.nullish(),
		userProvisioningEnabled: flag.nullish(),
		ssoEnabled: flag.nullish(),
		ssoOnly: flag.nullish(),
		displayPipefyLogo: flag.nullish(),
		createdAt: text.nullish(),
		parent: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		child: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	}),
	'organizations.create': z.looseObject({
		organization: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
		}),
	}),
	'organizations.update': z.looseObject({
		organization: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			onlyAdminCanCreatePipes: flag.nullish(),
			onlyAdminCanInviteUsers: flag.nullish(),
		}),
	}),
	'organizations.delete': z.looseObject({ success: flag }),
	'organizations.updateAiSettings': z.looseObject({
		success: flag,
		organizationPreferences: z
			.looseObject({
				aiEnabled: flag.nullish(),
				aiAssistantsEnabled: flag.nullish(),
				aiCopilotEnabled: flag.nullish(),
				pipeAiAgentsEnabled: flag.nullish(),
			})
			.nullish(),
	}),
	'members.list': z.looseObject({
		id: id.nullish(),
		members: z.array(
			z.looseObject({
				role_name: text.nullish(),
				customRole: flag.nullish(),
				billable: flag.nullish(),
				joinedAt: text.nullish(),
				user: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'members.listOfPipe': z.looseObject({
		id: id.nullish(),
		uuid: text.nullish(),
		members: z.array(
			z.looseObject({
				role_name: text.nullish(),
				customRole: flag.nullish(),
				billable: flag.nullish(),
				joinedAt: text.nullish(),
				user: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'members.listOfDatabase': z.looseObject({
		id: id.nullish(),
		uuid: text.nullish(),
		members: z.array(
			z.looseObject({
				role_name: text.nullish(),
				customRole: flag.nullish(),
				billable: flag.nullish(),
				joinedAt: text.nullish(),
				user: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'members.invite': z.looseObject({
		users: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
			}),
		),
		errors: z
			.array(z.looseObject({ index: count.nullish(), message: text.nullish() }))
			.nullish(),
	}),
	'members.setRole': z.looseObject({
		member: z.looseObject({
			role_name: text.nullish(),
			user: z
				.looseObject({
					id: id.nullish(),
					uuid: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'members.setRoles': z.looseObject({
		members: z.array(
			z.looseObject({
				role_name: text.nullish(),
				user: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
		errors: z.array(text).nullish(),
	}),
	'members.removeFromOrganization': z.looseObject({ success: flag }),
	'members.removeFromPipe': z.looseObject({
		success: flag,
		removedUsersUuids: z.array(text).nullish(),
		removedGroupsUuids: z.array(text).nullish(),
		errors: z.array(text).nullish(),
	}),
	'members.removeUserFromPipe': z.looseObject({ success: flag }),
	'members.removeFromDatabase': z.looseObject({ success: flag }),
	'members.export': z.looseObject({
		success: flag,
		url: text.nullish(),
		errors: z.array(text).nullish(),
	}),
	'roles.listAvailable': z.looseObject({ items: z.array(text) }),
	'roles.listAssignable': z.looseObject({
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
			}),
		),
	}),
	'roles.listChoosable': z.looseObject({
		nodes: z.array(
			z.looseObject({
				name: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				custom: flag.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'roles.getPermissions': z.looseObject({
		role: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			title: text.nullish(),
			isCustom: flag.nullish(),
		}),
		permissions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					resourceType: text.nullish(),
					selected: flag.nullish(),
					enabled: flag.nullish(),
				}),
			)
			.nullish(),
		permissionSession: z
			.array(
				z.looseObject({
					name: text.nullish(),
					permissions: z
						.array(
							z.looseObject({
								id: id.nullish(),
								name: text.nullish(),
								resourceType: text.nullish(),
								selected: flag.nullish(),
								enabled: flag.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'roles.create': z.looseObject({
		success: flag,
		role: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				isCustom: flag.nullish(),
			})
			.nullish(),
	}),
	'roles.setPermissions': z.looseObject({ success: flag }),
	'roles.delete': z.looseObject({ success: flag }),
	'groups.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				totalUsers: count.nullish(),
				provisioned: flag.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'groups.get': z.looseObject({
		uuid: text,
		name: text.nullish(),
		description: text.nullish(),
		totalUsers: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'groups.listMembers': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				email: text.nullish(),
				name: text.nullish(),
				uuid: text.nullish(),
				avatarUrl: text.nullish(),
				roleName: text.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'groups.listOwners': z.looseObject({
		owners: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				avatarUrl: text.nullish(),
			}),
		),
		maxAllowedOwners: count.nullish(),
	}),
	'groups.listPossibleOwners': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				avatarUrl: text.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'groups.listInterfaces': z.looseObject({
		nodes: z.array(
			z.looseObject({
				availableRoles: z.array(text).nullish(),
				interface: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
		totalCount: count.nullish(),
	}),
	'groups.create': z.looseObject({
		success: flag,
		group: z
			.looseObject({ uuid: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'groups.addMembers': z.looseObject({
		success: flag,
		users: z
			.array(
				z.looseObject({
					id: id.nullish(),
					uuid: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'serviceAccounts.create': z.looseObject({
		success: flag,
		serviceAccount: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				description: text.nullish(),
				role: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				client: z
					.looseObject({ id: id.nullish(), secret: text.nullish() })
					.nullish(),
				token: z.looseObject({ endpoint: text.nullish() }).nullish(),
			})
			.nullish(),
	}),
	'serviceAccounts.delete': z.looseObject({ success: flag }),
	'pipes.search': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		pipes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				color: text.nullish(),
				icon: text.nullish(),
				public: flag.nullish(),
				cards_count: count.nullish(),
				opened_cards_count: count.nullish(),
			}),
		),
	}),
	'pipes.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				color: text.nullish(),
				icon: text.nullish(),
				public: flag.nullish(),
				cards_count: count.nullish(),
				opened_cards_count: count.nullish(),
				organizationId: id.nullish(),
				phases: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
			}),
		),
	}),
	'pipes.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		suid: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		color: text.nullish(),
		icon: text.nullish(),
		noun: text.nullish(),
		public: flag.nullish(),
		organizationId: id.nullish(),
		emailAddress: text.nullish(),
		cards_count: count.nullish(),
		opened_cards_count: count.nullish(),
		users_count: count.nullish(),
		startFormPhaseId: id.nullish(),
		expiration_time_by_unit: count.nullish(),
		expiration_unit: count.nullish(),
		only_admin_can_remove_cards: flag.nullish(),
		only_assignees_can_edit_cards: flag.nullish(),
		title_field: z
			.looseObject({ id: id.nullish(), label: text.nullish() })
			.nullish(),
		labels: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					color: text.nullish(),
				}),
			)
			.nullish(),
		start_form_fields: z
			.array(
				z.looseObject({
					id: id.nullish(),
					internal_id: id.nullish(),
					uuid: text.nullish(),
					label: text.nullish(),
					type: text.nullish(),
					required: flag.nullish(),
					editable: flag.nullish(),
					description: text.nullish(),
					help: text.nullish(),
					options: z.array(text).nullish(),
					index: count.nullish(),
					is_multiple: flag.nullish(),
					custom_validation: text.nullish(),
					connectedRepo: z
						.looseObject({
							__typename: text.nullish(),
							id: id.nullish(),
							name: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		phases: z
			.array(
				z.looseObject({
					id: id.nullish(),
					uuid: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					color: text.nullish(),
					done: flag.nullish(),
					index: count.nullish(),
					cards_count: count.nullish(),
					lateness_time: count.nullish(),
					fields: z
						.array(
							z.looseObject({
								id: id.nullish(),
								internal_id: id.nullish(),
								uuid: text.nullish(),
								label: text.nullish(),
								type: text.nullish(),
								required: flag.nullish(),
								options: z.array(text).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'pipes.create': z.looseObject({
		pipe: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
			startFormPhaseId: id.nullish(),
			phases: z
				.array(
					z.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						done: flag.nullish(),
					}),
				)
				.nullish(),
			start_form_fields: z
				.array(
					z.looseObject({
						id: id.nullish(),
						internal_id: id.nullish(),
						label: text.nullish(),
						type: text.nullish(),
					}),
				)
				.nullish(),
			labels: z
				.array(
					z.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						color: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'pipes.update': z.looseObject({
		pipe: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
			color: text.nullish(),
			icon: text.nullish(),
			noun: text.nullish(),
		}),
	}),
	'pipes.setPublicForm': z.looseObject({
		pipe: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			public: flag.nullish(),
			publicForm: z
				.looseObject({
					active: flag.nullish(),
					url: text.nullish(),
					title: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'pipes.setCardRules': z.looseObject({
		pipe: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			only_admin_can_remove_cards: flag.nullish(),
			only_assignees_can_edit_cards: flag.nullish(),
		}),
	}),
	'pipes.clone': z.looseObject({
		pipes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				phases: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
			}),
		),
	}),
	'pipes.delete': z.looseObject({ success: flag }),
	'pipes.listTemplates': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				icon: text.nullish(),
				image: text.nullish(),
			}),
		),
	}),
	'pipes.setSummaryFields': z.looseObject({
		summary_attributes: z.array(text),
	}),
	'pipes.setHiddenButtons': z.looseObject({
		repoPreferences: z.looseObject({
			hiddenTopButtons: z.array(text).nullish(),
			hiddenStartFormAttributes: z.array(text).nullish(),
		}),
	}),
	'phases.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		color: text.nullish(),
		done: flag.nullish(),
		index: count.nullish(),
		lateness_time: count.nullish(),
		cards_count: count.nullish(),
		can_receive_card_directly_from_draft: flag.nullish(),
		repo_id: id.nullish(),
		cards_can_be_moved_to_phases: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		next_phase_ids: z.array(id).nullish(),
		previous_phase_ids: z.array(id).nullish(),
		fields: z
			.array(
				z.looseObject({
					id: id.nullish(),
					internal_id: id.nullish(),
					uuid: text.nullish(),
					label: text.nullish(),
					type: text.nullish(),
					required: flag.nullish(),
					editable: flag.nullish(),
					description: text.nullish(),
					help: text.nullish(),
					options: z.array(text).nullish(),
					index: count.nullish(),
					is_multiple: flag.nullish(),
					custom_validation: text.nullish(),
					connectedRepo: z
						.looseObject({
							__typename: text.nullish(),
							id: id.nullish(),
							name: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'phases.create': z.looseObject({
		phase: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			color: text.nullish(),
			done: flag.nullish(),
			index: count.nullish(),
			lateness_time: count.nullish(),
			cards_count: count.nullish(),
			can_receive_card_directly_from_draft: flag.nullish(),
		}),
	}),
	'phases.update': z.looseObject({
		phase: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			color: text.nullish(),
			done: flag.nullish(),
			index: count.nullish(),
			lateness_time: count.nullish(),
			cards_count: count.nullish(),
			can_receive_card_directly_from_draft: flag.nullish(),
		}),
	}),
	'phases.updateSettings': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		color: text.nullish(),
		done: flag.nullish(),
		latenessTime: count.nullish(),
		canReceiveCardDirectlyFromDraft: flag.nullish(),
		identifyTask: text.nullish(),
	}),
	'phases.setMoves': z.looseObject({ success: flag }),
	'phases.delete': z.looseObject({ success: flag }),
	'phases.setPublicForm': z.looseObject({ active: flag, url: text.nullish() }),
	'fields.create': z.looseObject({
		phase_field: z.looseObject({
			id: id.nullish(),
			internal_id: id.nullish(),
			uuid: text.nullish(),
			label: text.nullish(),
			type: text.nullish(),
			required: flag.nullish(),
			editable: flag.nullish(),
			description: text.nullish(),
			help: text.nullish(),
			options: z.array(text).nullish(),
			index: count.nullish(),
			is_multiple: flag.nullish(),
			custom_validation: text.nullish(),
			connectedRepo: z
				.looseObject({
					__typename: text.nullish(),
					id: id.nullish(),
					name: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'fields.update': z.looseObject({
		phase_field: z.looseObject({
			id: id.nullish(),
			internal_id: id.nullish(),
			uuid: text.nullish(),
			label: text.nullish(),
			type: text.nullish(),
			required: flag.nullish(),
			editable: flag.nullish(),
			description: text.nullish(),
			help: text.nullish(),
			options: z.array(text).nullish(),
			index: count.nullish(),
			is_multiple: flag.nullish(),
			custom_validation: text.nullish(),
			connectedRepo: z
				.looseObject({
					__typename: text.nullish(),
					id: id.nullish(),
					name: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'fields.delete': z.looseObject({ success: flag }),
	'fields.archive': z.looseObject({ success: flag }),
	'fields.unarchive': z.looseObject({ success: flag }),
	'fields.moveUp': z.looseObject({ success: flag }),
	'fields.moveDown': z.looseObject({ success: flag }),
	'fields.listDependencies': z.looseObject({
		dependentAutomations: z.looseObject({
			nodes: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
			totalCount: count.nullish(),
		}),
		dependentAiAgents: z
			.looseObject({
				nodes: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				totalCount: count.nullish(),
			})
			.nullish(),
		dependentConditionals: z
			.looseObject({
				nodes: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				totalCount: count.nullish(),
			})
			.nullish(),
		dependentConnections: z
			.looseObject({
				nodes: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							url: text.nullish(),
						}),
					)
					.nullish(),
				totalCount: count.nullish(),
			})
			.nullish(),
		dependentDynamicFields: z
			.looseObject({
				nodes: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							url: text.nullish(),
						}),
					)
					.nullish(),
				totalCount: count.nullish(),
			})
			.nullish(),
		dependentEmailTemplates: z
			.looseObject({
				nodes: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							url: text.nullish(),
						}),
					)
					.nullish(),
				totalCount: count.nullish(),
			})
			.nullish(),
	}),
	'fieldConditions.list': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		fieldConditions: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				phase: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				condition: z
					.looseObject({
						id: id.nullish(),
						expressions: z
							.array(
								z.looseObject({
									id: id.nullish(),
									structure_id: id.nullish(),
									field_address: text.nullish(),
									operation: text.nullish(),
									value: text.nullish(),
								}),
							)
							.nullish(),
						expressions_structure: open.nullish(),
					})
					.nullish(),
				actions: z
					.array(
						z.looseObject({
							id: id.nullish(),
							actionId: id.nullish(),
							whenEvaluator: flag.nullish(),
							phase: z
								.looseObject({ id: id.nullish(), name: text.nullish() })
								.nullish(),
							phaseField: z
								.looseObject({
									id: id.nullish(),
									internal_id: id.nullish(),
									label: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'fieldConditions.get': z.looseObject({
		id: id,
		name: text.nullish(),
		phase: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		condition: z
			.looseObject({
				id: id.nullish(),
				expressions: z
					.array(
						z.looseObject({
							id: id.nullish(),
							structure_id: id.nullish(),
							field_address: text.nullish(),
							operation: text.nullish(),
							value: text.nullish(),
						}),
					)
					.nullish(),
				expressions_structure: open.nullish(),
			})
			.nullish(),
		actions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					actionId: id.nullish(),
					whenEvaluator: flag.nullish(),
					phase: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
					phaseField: z
						.looseObject({
							id: id.nullish(),
							internal_id: id.nullish(),
							label: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'fieldConditions.create': z.looseObject({
		fieldCondition: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			condition: z
				.looseObject({
					id: id.nullish(),
					expressions: z
						.array(
							z.looseObject({
								id: id.nullish(),
								structure_id: id.nullish(),
								field_address: text.nullish(),
								operation: text.nullish(),
								value: text.nullish(),
							}),
						)
						.nullish(),
					expressions_structure: open.nullish(),
				})
				.nullish(),
			actions: z
				.array(
					z.looseObject({
						id: id.nullish(),
						actionId: id.nullish(),
						whenEvaluator: flag.nullish(),
						phase: z
							.looseObject({ id: id.nullish(), name: text.nullish() })
							.nullish(),
						phaseField: z
							.looseObject({
								id: id.nullish(),
								internal_id: id.nullish(),
								label: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'fieldConditions.update': z.looseObject({
		fieldCondition: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			condition: z
				.looseObject({
					id: id.nullish(),
					expressions: z
						.array(
							z.looseObject({
								id: id.nullish(),
								structure_id: id.nullish(),
								field_address: text.nullish(),
								operation: text.nullish(),
								value: text.nullish(),
							}),
						)
						.nullish(),
					expressions_structure: open.nullish(),
				})
				.nullish(),
			actions: z
				.array(
					z.looseObject({
						id: id.nullish(),
						actionId: id.nullish(),
						whenEvaluator: flag.nullish(),
						phase: z
							.looseObject({ id: id.nullish(), name: text.nullish() })
							.nullish(),
						phaseField: z
							.looseObject({
								id: id.nullish(),
								internal_id: id.nullish(),
								label: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'fieldConditions.setOrder': z.looseObject({
		fieldConditions: z.array(
			z.looseObject({ id: id.nullish(), name: text.nullish() }),
		),
	}),
	'fieldConditions.delete': z.looseObject({ success: flag }),
	'labels.create': z.looseObject({
		label: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			color: text.nullish(),
		}),
	}),
	'labels.update': z.looseObject({
		label: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			color: text.nullish(),
		}),
	}),
	'labels.delete': z.looseObject({ success: flag }),
	'cards.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				done: flag.nullish(),
				late: flag.nullish(),
				expired: flag.nullish(),
				overdue: flag.nullish(),
				due_date: text.nullish(),
				createdAt: text.nullish(),
				updated_at: text.nullish(),
				finished_at: text.nullish(),
				current_phase: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				assignees: z
					.array(
						z.looseObject({
							id: id.nullish(),
							uuid: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
				labels: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z
								.looseObject({ id: id.nullish(), internal_id: id.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'cards.listAll': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				done: flag.nullish(),
				late: flag.nullish(),
				expired: flag.nullish(),
				overdue: flag.nullish(),
				due_date: text.nullish(),
				createdAt: text.nullish(),
				updated_at: text.nullish(),
				finished_at: text.nullish(),
				current_phase: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				assignees: z
					.array(
						z.looseObject({
							id: id.nullish(),
							uuid: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
				labels: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z
								.looseObject({ id: id.nullish(), internal_id: id.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'cards.listInPhase': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		cards_count: count.nullish(),
		cards: z.looseObject({
			nodes: z
				.array(
					z.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						title: text.nullish(),
						url: text.nullish(),
						done: flag.nullish(),
						late: flag.nullish(),
						expired: flag.nullish(),
						overdue: flag.nullish(),
						due_date: text.nullish(),
						createdAt: text.nullish(),
						updated_at: text.nullish(),
						finished_at: text.nullish(),
						current_phase: z
							.looseObject({ id: id.nullish(), name: text.nullish() })
							.nullish(),
						assignees: z
							.array(
								z.looseObject({
									id: id.nullish(),
									uuid: text.nullish(),
									name: text.nullish(),
									email: text.nullish(),
								}),
							)
							.nullish(),
						labels: z
							.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
							.nullish(),
						fields: z
							.array(
								z.looseObject({
									name: text.nullish(),
									value: text.nullish(),
									field: z
										.looseObject({
											id: open.nullish(),
											internal_id: open.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			totalCount: count.nullish(),
			pageInfo: z
				.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
				.nullish(),
		}),
	}),
	'cards.find': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				done: flag.nullish(),
				late: flag.nullish(),
				expired: flag.nullish(),
				overdue: flag.nullish(),
				due_date: text.nullish(),
				createdAt: text.nullish(),
				updated_at: text.nullish(),
				finished_at: text.nullish(),
				current_phase: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				assignees: z
					.array(
						z.looseObject({
							id: id.nullish(),
							uuid: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
				labels: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z
								.looseObject({ id: id.nullish(), internal_id: id.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'cards.search': z.looseObject({
		count: count,
		next_page: count.nullish(),
		previous_page: count.nullish(),
		wait: flag.nullish(),
		cards: z
			.array(
				z.looseObject({
					id: id.nullish(),
					title: text.nullish(),
					current_phase: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
					pipe: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'cards.query': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				finishedAt: text.nullish(),
				dueDate: text.nullish(),
				currentPhase: z
					.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						done: flag.nullish(),
					})
					.nullish(),
				assignees: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				labels: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				createdBy: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z
								.looseObject({ id: id.nullish(), uuid: text.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'cards.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		suid: text.nullish(),
		title: text.nullish(),
		url: text.nullish(),
		done: flag.nullish(),
		late: flag.nullish(),
		expired: flag.nullish(),
		overdue: flag.nullish(),
		due_date: text.nullish(),
		createdAt: text.nullish(),
		updated_at: text.nullish(),
		finished_at: text.nullish(),
		started_current_phase_at: text.nullish(),
		current_phase_age: count.nullish(),
		comments_count: count.nullish(),
		attachments_count: count.nullish(),
		checklist_items_count: count.nullish(),
		checklist_items_checked_count: count.nullish(),
		creatorEmail: text.nullish(),
		emailMessagingAddress: text.nullish(),
		pipe: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		current_phase: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		createdBy: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
			})
			.nullish(),
		assignees: z
			.array(
				z.looseObject({
					id: id.nullish(),
					uuid: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				}),
			)
			.nullish(),
		labels: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					color: text.nullish(),
				}),
			)
			.nullish(),
		fields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					array_value: z.array(text).nullish(),
					datetime_value: text.nullish(),
					float_value: count.nullish(),
					filled_at: text.nullish(),
					updated_at: text.nullish(),
					field: z
						.looseObject({
							id: id.nullish(),
							internal_id: id.nullish(),
							label: text.nullish(),
							type: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		comments: z
			.array(
				z.looseObject({
					id: id.nullish(),
					text: text.nullish(),
					author_name: text.nullish(),
					created_at: text.nullish(),
					author: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
		attachments: z
			.array(
				z.looseObject({
					path: text.nullish(),
					url: text.nullish(),
					createdAt: text.nullish(),
					field: z
						.looseObject({ id: id.nullish(), label: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
		phases_history: z
			.array(
				z.looseObject({
					phase: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
					firstTimeIn: text.nullish(),
					lastTimeIn: text.nullish(),
					lastTimeOut: text.nullish(),
					duration: count.nullish(),
					became_late: flag.nullish(),
				}),
			)
			.nullish(),
		child_relations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					source_type: text.nullish(),
					pipe: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
					cards: z
						.array(z.looseObject({ id: id.nullish(), title: text.nullish() }))
						.nullish(),
				}),
			)
			.nullish(),
		parent_relations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					source_type: text.nullish(),
					pipe: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
					cards: z
						.array(z.looseObject({ id: id.nullish(), title: text.nullish() }))
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'cards.getRequest': z.looseObject({
		id: id,
		uuid: text.nullish(),
		title: text.nullish(),
		createdAt: text.nullish(),
		emailMessagingAddress: text.nullish(),
		createdBy: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		currentPhase: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		repo: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		fieldValues: z
			.array(
				z.looseObject({
					value: text.nullish(),
					array_value: z.array(text).nullish(),
					field: z
						.looseObject({
							id: id.nullish(),
							label: text.nullish(),
							type: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		phasesHistory: z
			.array(
				z.looseObject({
					createdAt: text.nullish(),
					duration: count.nullish(),
					phase: z
						.looseObject({ id: id.nullish(), name: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'cards.create': z.looseObject({
		card: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			title: text.nullish(),
			url: text.nullish(),
			due_date: text.nullish(),
			updated_at: text.nullish(),
			current_phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			assignees: z
				.array(
					z.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			labels: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
		}),
	}),
	'cards.update': z.looseObject({
		card: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			title: text.nullish(),
			url: text.nullish(),
			due_date: text.nullish(),
			updated_at: text.nullish(),
			current_phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			assignees: z
				.array(
					z.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			labels: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
		}),
	}),
	'cards.updateField': z.looseObject({
		success: flag,
		card: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				due_date: text.nullish(),
				updated_at: text.nullish(),
				current_phase: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				assignees: z
					.array(
						z.looseObject({
							id: id.nullish(),
							uuid: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
				labels: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
			})
			.nullish(),
	}),
	'cards.updateFields': z.looseObject({
		success: flag,
		userErrors: z
			.array(
				z.looseObject({
					field: z.array(text).nullish(),
					message: text.nullish(),
				}),
			)
			.nullish(),
		updatedNode: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				updated_at: text.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z.looseObject({ id: id.nullish() }).nullish(),
						}),
					)
					.nullish(),
				record_fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z.looseObject({ id: id.nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'cards.move': z.looseObject({
		card: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			title: text.nullish(),
			url: text.nullish(),
			due_date: text.nullish(),
			updated_at: text.nullish(),
			current_phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			assignees: z
				.array(
					z.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			labels: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
		}),
	}),
	'cards.duplicate': z.looseObject({
		card: z.looseObject({
			id: id.nullish(),
			title: text.nullish(),
			current_phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'cards.delete': z.looseObject({ success: flag }),
	'cards.connect': z.looseObject({
		cardRelation: z.looseObject({
			id: id.nullish(),
			parentId: id.nullish(),
			childId: id.nullish(),
			sourceId: id.nullish(),
			sourceType: text.nullish(),
		}),
	}),
	'cards.listActivities': z.looseObject({
		nodes: z.array(
			z.looseObject({
				__typename: text.nullish(),
				timestamp: text.nullish(),
				kind: text.nullish(),
				target: text.nullish(),
				direction: text.nullish(),
				inboxEmailId: id.nullish(),
				shortBody: text.nullish(),
				address: text.nullish(),
				attachmentsCount: count.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'cards.import': z.looseObject({
		cardsImportation: z.looseObject({
			id: id.nullish(),
			status: text.nullish(),
			importedCards: count.nullish(),
			url: text.nullish(),
			createdAt: text.nullish(),
			createdBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'cards.listImports': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				status: text.nullish(),
				importedCards: count.nullish(),
				url: text.nullish(),
				createdAt: text.nullish(),
				createdBy: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
	}),
	'cards.listDeleted': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				deletedAt: text.nullish(),
				expirationDate: text.nullish(),
				createdAt: text.nullish(),
				createdBy: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				phaseName: text.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'comments.create': z.looseObject({
		comment: z.looseObject({
			id: id.nullish(),
			text: text.nullish(),
			author_name: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'comments.update': z.looseObject({
		comment: z.looseObject({
			id: id.nullish(),
			text: text.nullish(),
			author_name: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'comments.delete': z.looseObject({ success: flag }),
	'tasks.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				done: flag.nullish(),
				countFulfilled: count.nullish(),
				cardId: id.nullish(),
				dueDate: text.nullish(),
				phase: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				repo: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'tasks.get': z.looseObject({
		id: id,
		title: text.nullish(),
		done: flag.nullish(),
		countFulfilled: count.nullish(),
		repo: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		phase: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		phaseFormLink: z
			.looseObject({ url: text.nullish(), slug: text.nullish() })
			.nullish(),
		assignees: z
			.array(
				z.looseObject({
					type: text.nullish(),
					status: text.nullish(),
					user: z.looseObject({ id: id.nullish() }).nullish(),
				}),
			)
			.nullish(),
	}),
	'tasks.create': z.looseObject({
		task: z.looseObject({
			id: id.nullish(),
			title: text.nullish(),
			phase: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			assignees: z
				.array(
					z.looseObject({
						type: text.nullish(),
						status: text.nullish(),
						user: z.looseObject({ id: id.nullish() }).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'emails.list': z.looseObject({
		id: id.nullish(),
		title: text.nullish(),
		inbox_emails: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				state: text.nullish(),
				subject: text.nullish(),
				from: text.nullish(),
				fromName: text.nullish(),
				to: z.array(text).nullish(),
				cc: z.array(text).nullish(),
				bcc: z.array(text).nullish(),
				body: text.nullish(),
				clean_text: text.nullish(),
				sent_via_automation: flag.nullish(),
				message_id: id.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				user: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				attachments: z
					.array(
						z.looseObject({
							id: id.nullish(),
							filename: text.nullish(),
							originalFilename: text.nullish(),
							public_url: text.nullish(),
							fileUrl: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'emails.get': z.looseObject({
		id: id,
		from: text.nullish(),
		fromName: text.nullish(),
		to: z.array(text).nullish(),
		main_to: text.nullish(),
		cc: z.array(text).nullish(),
		bcc: z.array(text).nullish(),
		subject: text.nullish(),
		state: text.nullish(),
		origin: text.nullish(),
		sent_via_automation: flag.nullish(),
		message_id: id.nullish(),
		clean_text: text.nullish(),
		clean_html: text.nullish(),
		card: z.looseObject({ id: id.nullish() }).nullish(),
		pipe: z.looseObject({ id: id.nullish() }).nullish(),
		attachments: z
			.array(
				z.looseObject({
					filename: text.nullish(),
					public_url: text.nullish(),
					originalFilename: text.nullish(),
					downloadUrl: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'emails.send': z.looseObject({
		emailSent: flag,
		errors: z.array(text).nullish(),
		inboxEmail: z
			.looseObject({
				id: id.nullish(),
				from: text.nullish(),
				subject: text.nullish(),
				state: text.nullish(),
			})
			.nullish(),
	}),
	'emails.createDraft': z.looseObject({
		inbox_email: z.looseObject({
			id: id.nullish(),
			state: text.nullish(),
			subject: text.nullish(),
			from: text.nullish(),
			to: z.array(text).nullish(),
			created_at: text.nullish(),
		}),
	}),
	'emails.sendDraft': z.looseObject({ success: flag }),
	'emails.delete': z.looseObject({ success: flag }),
	'emails.listTemplates': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				subject: text.nullish(),
				body: text.nullish(),
				fromEmail: text.nullish(),
				fromName: text.nullish(),
				toEmail: text.nullish(),
				ccEmail: text.nullish(),
				bccEmail: text.nullish(),
				repoId: id.nullish(),
				defaultTemplate: flag.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'emails.getTemplate': z.looseObject({
		id: id,
		name: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		fromEmail: text.nullish(),
		fromName: text.nullish(),
		toEmail: text.nullish(),
		ccEmail: text.nullish(),
		bccEmail: text.nullish(),
		repoId: id.nullish(),
		defaultTemplate: flag.nullish(),
	}),
	'emails.renderTemplate': z.looseObject({
		id: id,
		name: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		fromEmail: text.nullish(),
		fromName: text.nullish(),
		toEmail: text.nullish(),
		ccEmail: text.nullish(),
		bccEmail: text.nullish(),
		repoId: id.nullish(),
		defaultTemplate: flag.nullish(),
	}),
	'files.createUpload': z.looseObject({
		url: text,
		downloadUrl: text.nullish(),
	}),
	'files.upload': z.looseObject({
		path: z.string().describe('What an attachment field takes.'),
		downloadUrl: z
			.string()
			.nullish()
			.describe('What batches.upsert and knowledge.createDocument take.'),
	}),
	'relations.list': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		parentsRelations: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					allChildrenMustBeDoneToFinishParent: flag.nullish(),
					allChildrenMustBeDoneToMoveParent: flag.nullish(),
					autoFillFieldEnabled: flag.nullish(),
					canConnectExistingItems: flag.nullish(),
					canConnectMultipleItems: flag.nullish(),
					canCreateNewItems: flag.nullish(),
					childMustExistToFinishParent: flag.nullish(),
					childMustExistToMoveParent: flag.nullish(),
					parent: z
						.looseObject({
							__typename: text.nullish(),
							id: id.nullish(),
							name: text.nullish(),
						})
						.nullish(),
					child: z
						.looseObject({
							__typename: text.nullish(),
							id: id.nullish(),
							name: text.nullish(),
						})
						.nullish(),
					ownFieldMaps: z
						.array(
							z.looseObject({
								fieldId: id.nullish(),
								inputMode: text.nullish(),
								value: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		childrenRelations: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				allChildrenMustBeDoneToFinishParent: flag.nullish(),
				allChildrenMustBeDoneToMoveParent: flag.nullish(),
				autoFillFieldEnabled: flag.nullish(),
				canConnectExistingItems: flag.nullish(),
				canConnectMultipleItems: flag.nullish(),
				canCreateNewItems: flag.nullish(),
				childMustExistToFinishParent: flag.nullish(),
				childMustExistToMoveParent: flag.nullish(),
				parent: z
					.looseObject({
						__typename: text.nullish(),
						id: id.nullish(),
						name: text.nullish(),
					})
					.nullish(),
				child: z
					.looseObject({
						__typename: text.nullish(),
						id: id.nullish(),
						name: text.nullish(),
					})
					.nullish(),
				ownFieldMaps: z
					.array(
						z.looseObject({
							fieldId: id.nullish(),
							inputMode: text.nullish(),
							value: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'relations.getMany': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				allChildrenMustBeDoneToFinishParent: flag.nullish(),
				allChildrenMustBeDoneToMoveParent: flag.nullish(),
				autoFillFieldEnabled: flag.nullish(),
				canConnectExistingItems: flag.nullish(),
				canConnectMultipleItems: flag.nullish(),
				canCreateNewItems: flag.nullish(),
				childMustExistToFinishParent: flag.nullish(),
				childMustExistToMoveParent: flag.nullish(),
				parent: z
					.looseObject({
						__typename: text.nullish(),
						id: id.nullish(),
						name: text.nullish(),
					})
					.nullish(),
				child: z
					.looseObject({
						__typename: text.nullish(),
						id: id.nullish(),
						name: text.nullish(),
					})
					.nullish(),
				ownFieldMaps: z
					.array(
						z.looseObject({
							fieldId: id.nullish(),
							inputMode: text.nullish(),
							value: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'relations.getManyOfDatabase': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				allChildrenMustBeDoneToFinishParent: flag.nullish(),
				allChildrenMustBeDoneToMoveParent: flag.nullish(),
				canConnectExistingItems: flag.nullish(),
				canConnectMultipleItems: flag.nullish(),
				canCreateNewItems: flag.nullish(),
				childMustExistToFinishParent: flag.nullish(),
				childMustExistToMoveParent: flag.nullish(),
				parent: z
					.looseObject({
						__typename: text.nullish(),
						id: id.nullish(),
						name: text.nullish(),
					})
					.nullish(),
				child: z
					.looseObject({
						__typename: text.nullish(),
						id: id.nullish(),
						name: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'relations.create': z.looseObject({
		pipeRelation: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			allChildrenMustBeDoneToFinishParent: flag.nullish(),
			allChildrenMustBeDoneToMoveParent: flag.nullish(),
			autoFillFieldEnabled: flag.nullish(),
			canConnectExistingItems: flag.nullish(),
			canConnectMultipleItems: flag.nullish(),
			canCreateNewItems: flag.nullish(),
			childMustExistToFinishParent: flag.nullish(),
			childMustExistToMoveParent: flag.nullish(),
			parent: z
				.looseObject({
					__typename: text.nullish(),
					id: id.nullish(),
					name: text.nullish(),
				})
				.nullish(),
			child: z
				.looseObject({
					__typename: text.nullish(),
					id: id.nullish(),
					name: text.nullish(),
				})
				.nullish(),
			ownFieldMaps: z
				.array(
					z.looseObject({
						fieldId: id.nullish(),
						inputMode: text.nullish(),
						value: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'relations.update': z.looseObject({
		pipeRelation: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			allChildrenMustBeDoneToFinishParent: flag.nullish(),
			allChildrenMustBeDoneToMoveParent: flag.nullish(),
			autoFillFieldEnabled: flag.nullish(),
			canConnectExistingItems: flag.nullish(),
			canConnectMultipleItems: flag.nullish(),
			canCreateNewItems: flag.nullish(),
			childMustExistToFinishParent: flag.nullish(),
			childMustExistToMoveParent: flag.nullish(),
			parent: z
				.looseObject({
					__typename: text.nullish(),
					id: id.nullish(),
					name: text.nullish(),
				})
				.nullish(),
			child: z
				.looseObject({
					__typename: text.nullish(),
					id: id.nullish(),
					name: text.nullish(),
				})
				.nullish(),
			ownFieldMaps: z
				.array(
					z.looseObject({
						fieldId: id.nullish(),
						inputMode: text.nullish(),
						value: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'relations.delete': z.looseObject({ success: flag }),
	'databases.search': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		tables: z.looseObject({
			nodes: z
				.array(
					z.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						table_records_count: count.nullish(),
					}),
				)
				.nullish(),
			totalCount: count.nullish(),
			pageInfo: z
				.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
				.nullish(),
		}),
	}),
	'databases.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				internal_id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				url: text.nullish(),
				authorization: text.nullish(),
				table_records_count: count.nullish(),
			}),
		),
	}),
	'databases.get': z.looseObject({
		id: id,
		internal_id: id.nullish(),
		uuid: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		url: text.nullish(),
		icon: text.nullish(),
		color: text.nullish(),
		noun: text.nullish(),
		public: flag.nullish(),
		authorization: text.nullish(),
		table_records_count: count.nullish(),
		title_field: z
			.looseObject({ id: id.nullish(), label: text.nullish() })
			.nullish(),
		statuses: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		labels: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					color: text.nullish(),
				}),
			)
			.nullish(),
		table_fields: z
			.array(
				z.looseObject({
					id: id.nullish(),
					internal_id: id.nullish(),
					uuid: text.nullish(),
					label: text.nullish(),
					type: text.nullish(),
					required: flag.nullish(),
					unique: flag.nullish(),
					description: text.nullish(),
					help: text.nullish(),
					options: z.array(text).nullish(),
					index: count.nullish(),
					is_multiple: flag.nullish(),
					custom_validation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'databases.create': z.looseObject({
		table: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
			url: text.nullish(),
		}),
	}),
	'databases.update': z.looseObject({
		table: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			name: text.nullish(),
			url: text.nullish(),
		}),
	}),
	'databases.setPublicForm': z.looseObject({
		table: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			public: flag.nullish(),
			publicForm: z
				.looseObject({
					active: flag.nullish(),
					url: text.nullish(),
					title: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'databases.setAccess': z.looseObject({
		table: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			authorization: text.nullish(),
		}),
	}),
	'databases.delete': z.looseObject({ success: flag }),
	'databases.createField': z.looseObject({
		table_field: z.looseObject({
			id: id.nullish(),
			internal_id: id.nullish(),
			uuid: text.nullish(),
			label: text.nullish(),
			type: text.nullish(),
			required: flag.nullish(),
			unique: flag.nullish(),
			description: text.nullish(),
			help: text.nullish(),
			options: z.array(text).nullish(),
			index: count.nullish(),
			is_multiple: flag.nullish(),
			custom_validation: text.nullish(),
		}),
	}),
	'databases.updateField': z.looseObject({
		table_field: z.looseObject({
			id: id.nullish(),
			internal_id: id.nullish(),
			uuid: text.nullish(),
			label: text.nullish(),
			type: text.nullish(),
			required: flag.nullish(),
			unique: flag.nullish(),
			description: text.nullish(),
			help: text.nullish(),
			options: z.array(text).nullish(),
			index: count.nullish(),
			is_multiple: flag.nullish(),
			custom_validation: text.nullish(),
		}),
	}),
	'databases.setFieldOrder': z.looseObject({
		table_fields: z.array(
			z.looseObject({ id: id.nullish(), label: text.nullish() }),
		),
	}),
	'databases.deleteField': z.looseObject({ success: flag }),
	'records.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				done: flag.nullish(),
				due_date: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				finished_at: text.nullish(),
				status: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				assignees: z
					.array(
						z.looseObject({
							id: id.nullish(),
							uuid: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
				labels: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				created_by: z
					.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				record_fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							array_value: z.array(text).nullish(),
							field: z
								.looseObject({
									id: id.nullish(),
									internal_id: id.nullish(),
									label: text.nullish(),
									type: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		matchCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'records.find': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				updated_at: text.nullish(),
				fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							field: z
								.looseObject({ id: id.nullish(), internal_id: id.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'records.listConnected': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				created_at: text.nullish(),
				status: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				summary: z
					.array(
						z.looseObject({ title: text.nullish(), value: text.nullish() }),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'records.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		title: text.nullish(),
		url: text.nullish(),
		done: flag.nullish(),
		due_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		finished_at: text.nullish(),
		status: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		assignees: z
			.array(
				z.looseObject({
					id: id.nullish(),
					uuid: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				}),
			)
			.nullish(),
		labels: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		created_by: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
			})
			.nullish(),
		record_fields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					array_value: z.array(text).nullish(),
					field: z
						.looseObject({
							id: id.nullish(),
							internal_id: id.nullish(),
							label: text.nullish(),
							type: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		table: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		parent_relations: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'records.create': z.looseObject({
		table_record: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			title: text.nullish(),
			url: text.nullish(),
			done: flag.nullish(),
			due_date: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			finished_at: text.nullish(),
			status: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			assignees: z
				.array(
					z.looseObject({
						id: id.nullish(),
						uuid: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			labels: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
			created_by: z
				.looseObject({
					id: id.nullish(),
					uuid: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			record_fields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						value: text.nullish(),
						array_value: z.array(text).nullish(),
						field: z
							.looseObject({
								id: id.nullish(),
								internal_id: id.nullish(),
								label: text.nullish(),
								type: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'records.createConnected': z.looseObject({
		tableRecord: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			title: text.nullish(),
			url: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'records.update': z.looseObject({
		table_record: z.looseObject({
			id: id.nullish(),
			uuid: text.nullish(),
			title: text.nullish(),
			due_date: text.nullish(),
			status: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			updated_at: text.nullish(),
		}),
	}),
	'records.setField': z.looseObject({
		table_record: z.looseObject({
			id: id.nullish(),
			title: text.nullish(),
			updated_at: text.nullish(),
		}),
		table_record_field: z
			.looseObject({ name: text.nullish(), value: text.nullish() })
			.nullish(),
	}),
	'records.delete': z.looseObject({ success: flag }),
	'records.import': z.looseObject({
		recordsImportation: z.looseObject({
			id: id.nullish(),
			status: text.nullish(),
			importedRecords: count.nullish(),
			url: text.nullish(),
			createdAt: text.nullish(),
			createdBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'records.listImports': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				status: text.nullish(),
				importedRecords: count.nullish(),
				url: text.nullish(),
				createdAt: text.nullish(),
				createdBy: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
	}),
	'batches.upsert': z.looseObject({
		batchOperation: z.looseObject({
			id: id.nullish(),
			operationType: text.nullish(),
			status: text.nullish(),
			totalCount: count.nullish(),
			resultFile: text.nullish(),
			createdAt: text.nullish(),
			finishedAt: text.nullish(),
			suppressAutomations: flag.nullish(),
			suppressWebhooks: flag.nullish(),
			requestedBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'batches.export': z.looseObject({
		batchOperation: z.looseObject({
			id: id.nullish(),
			status: text.nullish(),
			operationType: text.nullish(),
		}),
	}),
	'batches.retry': z.looseObject({
		batchOperation: z.looseObject({
			id: id.nullish(),
			status: text.nullish(),
			totalCount: count.nullish(),
			finishedAt: text.nullish(),
		}),
	}),
	'batches.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				operationType: text.nullish(),
				status: text.nullish(),
				totalCount: count.nullish(),
				resultFile: text.nullish(),
				createdAt: text.nullish(),
				finishedAt: text.nullish(),
				suppressAutomations: flag.nullish(),
				suppressWebhooks: flag.nullish(),
				requestedBy: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'batches.get': z.looseObject({
		id: id,
		operationType: text.nullish(),
		status: text.nullish(),
		totalCount: count.nullish(),
		resultFile: text.nullish(),
		createdAt: text.nullish(),
		finishedAt: text.nullish(),
		suppressAutomations: flag.nullish(),
		suppressWebhooks: flag.nullish(),
		requestedBy: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'batches.getBulkAction': z.looseObject({
		id: id,
		status: text.nullish(),
		numberOfBuckets: count.nullish(),
		processedBuckets: count.nullish(),
		erroredBuckets: count.nullish(),
		erroredRecordset: text.nullish(),
	}),
	'reports.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				color: text.nullish(),
				fields: z.array(text).nullish(),
				filter: open.nullish(),
				featuredField: text.nullish(),
				createdAt: text.nullish(),
				lastUpdatedAt: text.nullish(),
				sortBy: z
					.looseObject({ field: text.nullish(), direction: text.nullish() })
					.nullish(),
				selectedFormulaFields: z
					.array(
						z.looseObject({
							indexName: text.nullish(),
							label: text.nullish(),
							selectedFormula: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'reports.listColumns': z.looseObject({
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				label: text.nullish(),
				type: text.nullish(),
				visible: flag.nullish(),
				archived: flag.nullish(),
				options: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
			}),
		),
	}),
	'reports.listFilterFields': z.looseObject({
		items: z.array(
			z.looseObject({
				title: text.nullish(),
				list: z
					.array(
						z.looseObject({
							label: text.nullish(),
							list: z
								.array(
									z.looseObject({
										name: open.nullish(),
										label: open.nullish(),
										type: open.nullish(),
										options: open.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.listOrganizationFilterFields': z.looseObject({
		items: z.array(
			z.looseObject({
				label: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'reports.listColors': z.looseObject({
		items: z.array(
			z.looseObject({ name: text.nullish(), uuid: text.nullish() }),
		),
	}),
	'reports.create': z.looseObject({
		pipeReport: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			color: text.nullish(),
			fields: z.array(text).nullish(),
			filter: open.nullish(),
			featuredField: text.nullish(),
			createdAt: text.nullish(),
			lastUpdatedAt: text.nullish(),
			sortBy: z
				.looseObject({ field: text.nullish(), direction: text.nullish() })
				.nullish(),
			selectedFormulaFields: z
				.array(
					z.looseObject({
						indexName: text.nullish(),
						label: text.nullish(),
						selectedFormula: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'reports.update': z.looseObject({
		pipeReport: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			color: text.nullish(),
			fields: z.array(text).nullish(),
			filter: open.nullish(),
			featuredField: text.nullish(),
			createdAt: text.nullish(),
			lastUpdatedAt: text.nullish(),
			sortBy: z
				.looseObject({ field: text.nullish(), direction: text.nullish() })
				.nullish(),
			selectedFormulaFields: z
				.array(
					z.looseObject({
						indexName: text.nullish(),
						label: text.nullish(),
						selectedFormula: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'reports.duplicate': z.looseObject({
		pipeReport: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			color: text.nullish(),
			createdAt: text.nullish(),
			fields: z.array(text).nullish(),
			filter: open.nullish(),
			featuredField: text.nullish(),
		}),
	}),
	'reports.delete': z.looseObject({ success: flag }),
	'reports.export': z.looseObject({
		pipeReportExport: z.looseObject({
			id: id.nullish(),
			state: text.nullish(),
			fileURL: text.nullish(),
			startedAt: text.nullish(),
			finishedAt: text.nullish(),
			requestedBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'reports.getExport': z.looseObject({
		id: id,
		state: text.nullish(),
		fileURL: text.nullish(),
		startedAt: text.nullish(),
		finishedAt: text.nullish(),
		requestedBy: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'reports.listOfOrganization': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				cardCount: count.nullish(),
				color: text.nullish(),
				fields: z.array(text).nullish(),
				filter: open.nullish(),
				createdAt: text.nullish(),
				lastUpdatedAt: text.nullish(),
				repos: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				sortBy: z
					.looseObject({ field: text.nullish(), direction: text.nullish() })
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'reports.getOfOrganization': z.looseObject({
		id: id,
		name: text.nullish(),
		cardCount: count.nullish(),
		color: text.nullish(),
		fields: z.array(text).nullish(),
		filter: open.nullish(),
		createdAt: text.nullish(),
		lastUpdatedAt: text.nullish(),
		repos: z
			.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
			.nullish(),
		sortBy: z
			.looseObject({ field: text.nullish(), direction: text.nullish() })
			.nullish(),
	}),
	'reports.createForOrganization': z.looseObject({
		organizationReport: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			cardCount: count.nullish(),
			color: text.nullish(),
			fields: z.array(text).nullish(),
			filter: open.nullish(),
			createdAt: text.nullish(),
			lastUpdatedAt: text.nullish(),
			repos: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
			sortBy: z
				.looseObject({ field: text.nullish(), direction: text.nullish() })
				.nullish(),
		}),
	}),
	'reports.updateOfOrganization': z.looseObject({
		organizationReport: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			cardCount: count.nullish(),
			color: text.nullish(),
			fields: z.array(text).nullish(),
			filter: open.nullish(),
			createdAt: text.nullish(),
			lastUpdatedAt: text.nullish(),
			repos: z
				.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
				.nullish(),
			sortBy: z
				.looseObject({ field: text.nullish(), direction: text.nullish() })
				.nullish(),
		}),
	}),
	'reports.deleteOfOrganization': z.looseObject({ success: flag }),
	'reports.exportOfOrganization': z.looseObject({
		organizationReportExport: z.looseObject({
			id: id.nullish(),
			state: text.nullish(),
			fileURL: text.nullish(),
			startedAt: text.nullish(),
			finishedAt: text.nullish(),
			requestedBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'reports.getOrganizationExport': z.looseObject({
		id: id,
		state: text.nullish(),
		fileURL: text.nullish(),
		startedAt: text.nullish(),
		finishedAt: text.nullish(),
		requestedBy: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'auditLogs.exportOfPipe': z.looseObject({
		success: flag,
		correlationId: id.nullish(),
	}),
	'auditLogs.exportOfOrganization': z.looseObject({
		success: flag,
		correlationId: id.nullish(),
		warning: text.nullish(),
	}),
	'auditLogs.getExport': z.looseObject({
		correlationId: id,
		status: text.nullish(),
		outputFormat: text.nullish(),
		deliveryMethod: text.nullish(),
		signedUrl: text.nullish(),
		signedUrlExpiresAt: text.nullish(),
		dateFrom: text.nullish(),
		dateTo: text.nullish(),
		observation: text.nullish(),
		createdAt: text.nullish(),
		finishedAt: text.nullish(),
		pipe: z
			.looseObject({
				id: id.nullish(),
				uuid: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
	}),
	'auditLogs.listOrganizationColumns': z.looseObject({
		items: z.array(
			z.looseObject({
				value: text.nullish(),
				label: text.nullish(),
				pinned: flag.nullish(),
			}),
		),
	}),
	'auditLogs.listPipeColumns': z.looseObject({
		items: z.array(
			z.looseObject({
				value: text.nullish(),
				label: text.nullish(),
				pinned: flag.nullish(),
			}),
		),
	}),
	'automations.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				active: flag.nullish(),
				actionEnabled: flag.nullish(),
				disabledReason: text.nullish(),
				event_id: id.nullish(),
				action_id: id.nullish(),
				event_repo: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				event_params: z
					.looseObject({
						fromPhaseId: id.nullish(),
						inPhaseId: id.nullish(),
						to_phase_id: id.nullish(),
						kindOfSla: text.nullish(),
						triggerAutomationId: id.nullish(),
						triggerFieldIds: z.array(id).nullish(),
					})
					.nullish(),
				condition: z
					.looseObject({
						id: id.nullish(),
						expressions: z
							.array(
								z.looseObject({
									id: id.nullish(),
									structure_id: id.nullish(),
									field_address: text.nullish(),
									operation: text.nullish(),
									value: text.nullish(),
								}),
							)
							.nullish(),
						expressions_structure: open.nullish(),
					})
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'automations.get': z.looseObject({
		id: id,
		uuid: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		active: flag.nullish(),
		actionEnabled: flag.nullish(),
		disabledReason: text.nullish(),
		event_id: id.nullish(),
		action_id: id.nullish(),
		created_at: text.nullish(),
		updatedAt: text.nullish(),
		event_repo: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		action_repo_v2: z
			.looseObject({
				__typename: text.nullish(),
				id: id.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		scheduler_frequency: text.nullish(),
		schedulerCron: z
			.looseObject({
				minute: text.nullish(),
				hour: text.nullish(),
				dayOfMonth: text.nullish(),
				month: text.nullish(),
				dayOfWeek: text.nullish(),
			})
			.nullish(),
		searchFor: z
			.array(
				z.looseObject({
					id: id.nullish(),
					field: text.nullish(),
					operation: text.nullish(),
					value: text.nullish(),
				}),
			)
			.nullish(),
		responseSchema: open.nullish(),
		event_params: z
			.looseObject({
				fromPhaseId: id.nullish(),
				inPhaseId: id.nullish(),
				to_phase_id: id.nullish(),
				kindOfSla: text.nullish(),
				triggerAutomationId: id.nullish(),
				triggerFieldIds: z.array(id).nullish(),
			})
			.nullish(),
		action_params: z
			.looseObject({
				to_phase_id: id.nullish(),
				card_id: id.nullish(),
				email_template_id: id.nullish(),
				url: text.nullish(),
				httpMethod: text.nullish(),
				headers: text.nullish(),
				body: text.nullish(),
				authenticationType: text.nullish(),
				authenticationAddTo: text.nullish(),
				hasAuthenticationValue: flag.nullish(),
				strategy: text.nullish(),
				field_map: z
					.array(
						z.looseObject({
							fieldId: id.nullish(),
							inputMode: text.nullish(),
							value: text.nullish(),
						}),
					)
					.nullish(),
				fields_map_order: z.array(text).nullish(),
				taskParams: z
					.looseObject({ recipients: text.nullish(), title: text.nullish() })
					.nullish(),
				aiParams: z
					.looseObject({
						value: text.nullish(),
						fieldIds: z.array(id).nullish(),
						skillsIds: z.array(id).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		condition: z
			.looseObject({
				id: id.nullish(),
				expressions: z
					.array(
						z.looseObject({
							id: id.nullish(),
							structure_id: id.nullish(),
							field_address: text.nullish(),
							operation: text.nullish(),
							value: text.nullish(),
						}),
					)
					.nullish(),
				expressions_structure: open.nullish(),
			})
			.nullish(),
	}),
	'automations.listActions': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				enabled: flag.nullish(),
				acceptedParameters: open.nullish(),
				disabledReason: text.nullish(),
				eventsBlacklist: open.nullish(),
				triggerEvents: open.nullish(),
				initiallyHidden: flag.nullish(),
			}),
		),
	}),
	'automations.listEvents': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				acceptedParameters: open.nullish(),
				actionsBlacklist: open.nullish(),
			}),
		),
	}),
	'automations.create': z.looseObject({
		automation: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			active: flag.nullish(),
			actionEnabled: flag.nullish(),
			disabledReason: text.nullish(),
			event_id: id.nullish(),
			action_id: id.nullish(),
			event_repo: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			event_params: z
				.looseObject({
					fromPhaseId: id.nullish(),
					inPhaseId: id.nullish(),
					to_phase_id: id.nullish(),
					kindOfSla: text.nullish(),
					triggerAutomationId: id.nullish(),
					triggerFieldIds: z.array(id).nullish(),
				})
				.nullish(),
			condition: z
				.looseObject({
					id: id.nullish(),
					expressions: z
						.array(
							z.looseObject({
								id: id.nullish(),
								structure_id: id.nullish(),
								field_address: text.nullish(),
								operation: text.nullish(),
								value: text.nullish(),
							}),
						)
						.nullish(),
					expressions_structure: open.nullish(),
				})
				.nullish(),
		}),
		error_details: z
			.array(
				z.looseObject({
					object_name: text.nullish(),
					object_key: text.nullish(),
					messages: z.array(text).nullish(),
				}),
			)
			.nullish(),
	}),
	'automations.update': z.looseObject({
		automation: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			active: flag.nullish(),
			actionEnabled: flag.nullish(),
			disabledReason: text.nullish(),
			event_id: id.nullish(),
			action_id: id.nullish(),
			event_repo: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			event_params: z
				.looseObject({
					fromPhaseId: id.nullish(),
					inPhaseId: id.nullish(),
					to_phase_id: id.nullish(),
					kindOfSla: text.nullish(),
					triggerAutomationId: id.nullish(),
					triggerFieldIds: z.array(id).nullish(),
				})
				.nullish(),
			condition: z
				.looseObject({
					id: id.nullish(),
					expressions: z
						.array(
							z.looseObject({
								id: id.nullish(),
								structure_id: id.nullish(),
								field_address: text.nullish(),
								operation: text.nullish(),
								value: text.nullish(),
							}),
						)
						.nullish(),
					expressions_structure: open.nullish(),
				})
				.nullish(),
		}),
		error_details: z
			.array(
				z.looseObject({
					object_name: text.nullish(),
					object_key: text.nullish(),
					messages: z.array(text).nullish(),
				}),
			)
			.nullish(),
	}),
	'automations.delete': z.looseObject({ success: flag }),
	'automations.simulate': z.looseObject({ simulationId: id }),
	'automations.getSimulation': z.looseObject({
		status: text,
		simulationResult: open.nullish(),
		details: z
			.looseObject({ errorType: text.nullish(), message: text.nullish() })
			.nullish(),
	}),
	'automations.listRuns': z.looseObject({
		nodes: z.array(
			z.looseObject({
				uuid: text.nullish(),
				automationId: id.nullish(),
				automationName: text.nullish(),
				cardId: id.nullish(),
				cardTitle: text.nullish(),
				datetime: text.nullish(),
				status: text.nullish(),
				details: z
					.looseObject({ errorType: text.nullish(), message: text.nullish() })
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'automations.listRunsOfPipe': z.looseObject({
		nodes: z.array(
			z.looseObject({
				uuid: text.nullish(),
				automationId: id.nullish(),
				automationName: text.nullish(),
				cardId: id.nullish(),
				cardTitle: text.nullish(),
				datetime: text.nullish(),
				status: text.nullish(),
				details: z
					.looseObject({ errorType: text.nullish(), message: text.nullish() })
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'automations.exportJobs': z.looseObject({
		automationJobsExport: z.looseObject({
			id: id.nullish(),
			status: text.nullish(),
			fileUrl: text.nullish(),
		}),
		errorDetails: z
			.array(
				z.looseObject({
					object_name: text.nullish(),
					object_key: text.nullish(),
					messages: z.array(text).nullish(),
				}),
			)
			.nullish(),
	}),
	'automations.getJobsExport': z.looseObject({
		id: id,
		status: text.nullish(),
		fileUrl: text.nullish(),
	}),
	'automations.getUsage': z.looseObject({
		usage: count,
		automations: z
			.looseObject({
				nodes: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							usage: count.nullish(),
							status: text.nullish(),
							action: text.nullish(),
							event: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
							actionRepo: z
								.looseObject({ uuid: text.nullish(), name: text.nullish() })
								.nullish(),
							eventRepo: z
								.looseObject({ uuid: text.nullish(), name: text.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
				totalCount: count.nullish(),
				pageInfo: z
					.looseObject({
						endCursor: text.nullish(),
						hasNextPage: flag.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'aiAgents.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				uuid: text.nullish(),
				name: text.nullish(),
				instruction: text.nullish(),
				repoUuid: text.nullish(),
				disabledAt: text.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'aiAgents.get': z.looseObject({
		uuid: text,
		name: text.nullish(),
		instruction: text.nullish(),
		repoUuid: text.nullish(),
		dataSourceIds: z.array(id).nullish(),
		disabledAt: text.nullish(),
		needReview: flag.nullish(),
		lastExecution: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		behaviors: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					active: flag.nullish(),
					event_id: id.nullish(),
					action_id: id.nullish(),
					event_params: z
						.looseObject({
							kindOfSla: text.nullish(),
							fromPhaseId: id.nullish(),
							inPhaseId: id.nullish(),
							to_phase_id: id.nullish(),
							triggerFieldIds: z.array(id).nullish(),
							triggerAutomationId: id.nullish(),
						})
						.nullish(),
					condition: z
						.looseObject({
							expressions_structure: open.nullish(),
							expressions: z
								.array(
									z.looseObject({
										id: id.nullish(),
										field_address: text.nullish(),
										operation: text.nullish(),
										value: text.nullish(),
										structure_id: id.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					action_params: z
						.looseObject({
							aiBehaviorParams: z
								.looseObject({
									instruction: text.nullish(),
									dataSourceIds: z.array(id).nullish(),
									referencedFieldIds: z.array(id).nullish(),
									providerId: id.nullish(),
									systemProviderId: id.nullish(),
									capabilitiesAttributes: z
										.array(
											z.looseObject({
												capabilityType: open.nullish(),
												enabled: open.nullish(),
											}),
										)
										.nullish(),
									actionsAttributes: z
										.array(
											z.looseObject({
												id: open.nullish(),
												name: open.nullish(),
												actionType: open.nullish(),
												referenceId: open.nullish(),
												metadata: open.nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'aiAgents.create': z.looseObject({
		agent: z.looseObject({
			uuid: text.nullish(),
			name: text.nullish(),
			repoUuid: text.nullish(),
			instruction: text.nullish(),
			dataSourceIds: z.array(id).nullish(),
			disabledAt: text.nullish(),
		}),
	}),
	'aiAgents.update': z.looseObject({
		agent: z.looseObject({
			uuid: text.nullish(),
			name: text.nullish(),
			repoUuid: text.nullish(),
			instruction: text.nullish(),
			dataSourceIds: z.array(id).nullish(),
			disabledAt: text.nullish(),
		}),
	}),
	'aiAgents.setActive': z.looseObject({ success: flag }),
	'aiAgents.duplicate': z.looseObject({
		agent: z.looseObject({
			uuid: text.nullish(),
			name: text.nullish(),
			instruction: text.nullish(),
			repoUuid: text.nullish(),
			disabledAt: text.nullish(),
		}),
	}),
	'aiAgents.delete': z.looseObject({
		success: flag,
		errors: z.array(text).nullish(),
	}),
	'aiAgents.listRuns': z.looseObject({
		nodes: z.array(
			z.looseObject({
				uuid: text.nullish(),
				agentUuid: text.nullish(),
				agentName: text.nullish(),
				automationId: id.nullish(),
				automationName: text.nullish(),
				cardId: id.nullish(),
				cardTitle: text.nullish(),
				status: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
		totalCount: count.nullish(),
	}),
	'aiAgents.getRun': z.looseObject({
		uuid: text,
		agentUuid: text.nullish(),
		agentName: text.nullish(),
		automation: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		cardId: id.nullish(),
		cardTitle: text.nullish(),
		status: text.nullish(),
		executionTime: count.nullish(),
		createdAt: text.nullish(),
		finishedAt: text.nullish(),
		tracingNodes: z
			.array(
				z.looseObject({
					nodeName: text.nullish(),
					status: text.nullish(),
					message: text.nullish(),
				}),
			)
			.nullish(),
		llmConfigInfo: z
			.looseObject({
				model: text.nullish(),
				name: text.nullish(),
				provider: text.nullish(),
			})
			.nullish(),
	}),
	'aiAgents.getUsage': z.looseObject({
		usage: count,
		agents: z
			.looseObject({
				nodes: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							usage: count.nullish(),
							status: text.nullish(),
							action: text.nullish(),
							event: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
							actionRepo: z
								.looseObject({ uuid: text.nullish(), name: text.nullish() })
								.nullish(),
							eventRepo: z
								.looseObject({ uuid: text.nullish(), name: text.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
				totalCount: count.nullish(),
				pageInfo: z
					.looseObject({
						endCursor: text.nullish(),
						hasNextPage: flag.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'aiAgents.getCreditUsage': z.looseObject({
		active: flag,
		usage: count.nullish(),
		limit: count.nullish(),
		hasAddon: flag.nullish(),
		updatedAt: text.nullish(),
		aiAutomation: z
			.looseObject({ enabled: flag.nullish(), usage: count.nullish() })
			.nullish(),
		assistants: z
			.looseObject({ enabled: flag.nullish(), usage: count.nullish() })
			.nullish(),
		freeAiCredit: z
			.looseObject({ limit: count.nullish(), usage: count.nullish() })
			.nullish(),
	}),
	'knowledge.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				type: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
	}),
	'knowledge.getText': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		content: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'knowledge.createText': z.looseObject({
		knowledgeBasePlainText: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			content: text.nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'knowledge.updateText': z.looseObject({
		knowledgeBasePlainText: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			content: text.nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'knowledge.deleteText': z.looseObject({
		success: flag,
		errors: z.array(text).nullish(),
	}),
	'knowledge.getDocument': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		content: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'knowledge.createDocument': z.looseObject({
		knowledgeBaseDocument: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			content: text.nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'knowledge.updateDocument': z.looseObject({
		knowledgeBaseDocument: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			content: text.nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'knowledge.deleteDocument': z.looseObject({
		success: flag,
		errors: z.array(text).nullish(),
	}),
	'knowledge.getLookup': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		sourceRepoId: id.nullish(),
		searchQuery: text.nullish(),
		outputFields: z.array(text).nullish(),
		updatedAt: text.nullish(),
	}),
	'knowledge.createLookup': z.looseObject({
		knowledgeBaseDataLookup: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			sourceRepoId: id.nullish(),
			searchQuery: text.nullish(),
			outputFields: z.array(text).nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'knowledge.updateLookup': z.looseObject({
		knowledgeBaseDataLookup: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			sourceRepoId: id.nullish(),
			searchQuery: text.nullish(),
			outputFields: z.array(text).nullish(),
			updatedAt: text.nullish(),
		}),
	}),
	'knowledge.deleteLookup': z.looseObject({
		success: flag,
		errors: z.array(text).nullish(),
	}),
	'tags.list': z.looseObject({
		items: z.array(
			z.looseObject({
				uuid: text.nullish(),
				name: text.nullish(),
				default: flag.nullish(),
				total: count.nullish(),
				visibleToMembers: flag.nullish(),
				tags: z
					.array(
						z.looseObject({
							uuid: text.nullish(),
							name: text.nullish(),
							description: text.nullish(),
							visibleToMembers: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'tags.listCategories': z.looseObject({
		items: z.array(
			z.looseObject({
				uuid: text.nullish(),
				name: text.nullish(),
				default: flag.nullish(),
				createdAt: text.nullish(),
			}),
		),
	}),
	'tags.listOnResource': z.looseObject({
		nodes: z.array(
			z.looseObject({
				uuid: text.nullish(),
				name: text.nullish(),
				tags: z
					.array(
						z.looseObject({
							onResource: flag.nullish(),
							tag: z
								.looseObject({
									uuid: text.nullish(),
									name: text.nullish(),
									description: text.nullish(),
									visibleToMembers: flag.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'tags.get': z.looseObject({
		uuid: text,
		name: text.nullish(),
		description: text.nullish(),
		visibleToMembers: flag.nullish(),
		createdAt: text.nullish(),
		category: z
			.looseObject({ uuid: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'tags.create': z.looseObject({
		uuid: text,
		name: text.nullish(),
		description: text.nullish(),
		visibleToMembers: flag.nullish(),
		tagCategory: z
			.looseObject({ uuid: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'tags.createMany': z.looseObject({
		tags: z.array(
			z.looseObject({
				uuid: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				visibleToMembers: flag.nullish(),
			}),
		),
	}),
	'tags.update': z.looseObject({
		uuid: text,
		name: text.nullish(),
		description: text.nullish(),
		visibleToMembers: flag.nullish(),
		tagCategory: z
			.looseObject({ uuid: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'tags.delete': z.looseObject({ success: flag }),
	'tags.addToResource': z.looseObject({
		success: flag,
		errors: z.array(text).nullish(),
		tags: z
			.array(
				z.looseObject({
					uuid: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					visibleToMembers: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'tags.removeFromResource': z.looseObject({
		success: flag,
		errors: z.array(text).nullish(),
		tags: z
			.array(z.looseObject({ uuid: text.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'tags.createCategory': z.looseObject({ uuid: text, name: text.nullish() }),
	'tags.updateCategory': z.looseObject({ uuid: text, name: text.nullish() }),
	'tags.setCategoryVisibility': z.looseObject({ success: flag }),
	'tags.setVisibility': z.looseObject({
		uuid: text,
		name: text.nullish(),
		visibleToMembers: flag.nullish(),
	}),
	'tags.deleteCategory': z.looseObject({ success: flag }),
	'webhooks.list': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		webhooks: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				url: text.nullish(),
				email: text.nullish(),
				actions: z.array(text).nullish(),
				filters: open.nullish(),
				identityPropagationEnabled: flag.nullish(),
			}),
		),
	}),
	'webhooks.listOfDatabase': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		webhooks: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				url: text.nullish(),
				email: text.nullish(),
				actions: z.array(text).nullish(),
				filters: open.nullish(),
				identityPropagationEnabled: flag.nullish(),
			}),
		),
	}),
	'webhooks.listOfOrganization': z.looseObject({
		id: id.nullish(),
		webhooksInventory: z.looseObject({
			nodes: z
				.array(
					z.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						url: text.nullish(),
						email: text.nullish(),
						actions: z.array(text).nullish(),
						filters: open.nullish(),
						identityPropagationEnabled: flag.nullish(),
						hasHeaders: flag.nullish(),
						scope: text.nullish(),
						origin: z
							.looseObject({
								id: id.nullish(),
								name: text.nullish(),
								deletedAt: text.nullish(),
							})
							.nullish(),
						createdAt: text.nullish(),
						updatedAt: text.nullish(),
						deletedAt: text.nullish(),
					}),
				)
				.nullish(),
			totalCount: count.nullish(),
			pageInfo: z
				.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
				.nullish(),
		}),
	}),
	'webhooks.create': z.looseObject({
		webhook: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			url: text.nullish(),
			email: text.nullish(),
			actions: z.array(text).nullish(),
			filters: open.nullish(),
			identityPropagationEnabled: flag.nullish(),
		}),
	}),
	'webhooks.update': z.looseObject({
		webhook: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			url: text.nullish(),
			email: text.nullish(),
			actions: z.array(text).nullish(),
			filters: open.nullish(),
			identityPropagationEnabled: flag.nullish(),
		}),
	}),
	'webhooks.delete': z.looseObject({ success: flag }),
	'webhooks.createForOrganization': z.looseObject({
		webhook: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			url: text.nullish(),
			email: text.nullish(),
			actions: z.array(text).nullish(),
			filters: open.nullish(),
			identityPropagationEnabled: flag.nullish(),
		}),
	}),
	'webhooks.updateOfOrganization': z.looseObject({
		webhook: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			url: text.nullish(),
			email: text.nullish(),
			actions: z.array(text).nullish(),
			filters: open.nullish(),
			identityPropagationEnabled: flag.nullish(),
		}),
	}),
	'webhooks.deleteOfOrganization': z.looseObject({ success: flag }),
	'notifications.list': z.looseObject({
		unreadCount: count,
		messages: z
			.looseObject({
				nodes: z
					.array(
						z.looseObject({
							id: id.nullish(),
							event: text.nullish(),
							type: text.nullish(),
							text: text.nullish(),
							viewed: flag.nullish(),
							createdAt: text.nullish(),
							link: text.nullish(),
							senderName: text.nullish(),
							referenceId: id.nullish(),
							referenceTitle: text.nullish(),
							referenceType: text.nullish(),
							resourceTitle: text.nullish(),
						}),
					)
					.nullish(),
				totalCount: count.nullish(),
				pageInfo: z
					.looseObject({
						endCursor: text.nullish(),
						hasNextPage: flag.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'channels.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				identifier: text.nullish(),
				channelId: id.nullish(),
				channelName: text.nullish(),
				channelStatus: text.nullish(),
				channelType: text.nullish(),
				providerIdentifier: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		totalCount: count.nullish(),
		pageInfo: z
			.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
			.nullish(),
	}),
	'snapshots.list': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		snapshots: z.looseObject({
			nodes: z
				.array(
					z.looseObject({
						versionId: id.nullish(),
						label: text.nullish(),
						sequenceIndex: count.nullish(),
						status: text.nullish(),
						createdAt: text.nullish(),
					}),
				)
				.nullish(),
			pageInfo: z
				.looseObject({ endCursor: text.nullish(), hasNextPage: flag.nullish() })
				.nullish(),
		}),
	}),
	'snapshots.get': z.looseObject({
		id: id.nullish(),
		snapshot: z.looseObject({
			id: id.nullish(),
			versionId: id.nullish(),
			label: text.nullish(),
			sequenceIndex: count.nullish(),
			status: text.nullish(),
			metrics: open.nullish(),
			error: text.nullish(),
			signedUrl: text.nullish(),
			uploadedAt: text.nullish(),
			createdAt: text.nullish(),
			createdBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	}),
	'snapshots.create': z.looseObject({
		repoSnapshot: z.looseObject({ id: id.nullish(), status: text.nullish() }),
	}),
	'snapshots.rename': z.looseObject({
		repoSnapshot: z.looseObject({
			id: id.nullish(),
			versionId: id.nullish(),
			label: text.nullish(),
			sequenceIndex: count.nullish(),
			status: text.nullish(),
			createdAt: text.nullish(),
		}),
	}),
	'snapshots.restore': z.looseObject({
		repoSnapshot: z.looseObject({
			id: id.nullish(),
			versionId: id.nullish(),
			sequenceIndex: count.nullish(),
			status: text.nullish(),
		}),
	}),
};
