import { z } from 'zod';

// ── Shared Sub-schemas ───────────────────────────────────────────────────────

const PagerdutyReferenceSchema = z.object({
	id: z.string(),
	type: z.string(),
	summary: z.string().optional(),
	html_url: z.string().nullable().optional(),
});

const PagerdutyIncidentBodySchema = z.object({
	type: z.string().optional(),
	details: z.string().optional(),
});

const PagerdutyIncidentSchema = z.object({
	id: z.string(),
	incident_number: z.number().optional(),
	title: z.string().optional(),
	status: z.enum(['triggered', 'acknowledged', 'resolved']).optional(),
	urgency: z.enum(['high', 'low']).optional(),
	html_url: z.string().optional(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
	resolved_at: z.string().nullable().optional(),
	service: PagerdutyReferenceSchema.optional(),
	escalation_policy: PagerdutyReferenceSchema.optional(),
	teams: z.array(PagerdutyReferenceSchema).optional(),
	assignments: z
		.array(
			z.object({
				at: z.string(),
				assignee: PagerdutyReferenceSchema,
			}),
		)
		.optional(),
	body: PagerdutyIncidentBodySchema.optional(),
});

const PagerdutyIncidentNoteSchema = z.object({
	id: z.string(),
	content: z.string().optional(),
	created_at: z.string().optional(),
	user: PagerdutyReferenceSchema.optional(),
	channel: z
		.object({
			type: z.string().optional(),
			name: z.string().optional(),
		})
		.optional(),
});

const PagerdutyLogEntrySchema = z.object({
	id: z.string(),
	type: z.string().optional(),
	summary: z.string().optional(),
	created_at: z.string().optional(),
	html_url: z.string().nullable().optional(),
	incident: PagerdutyReferenceSchema.optional(),
	service: PagerdutyReferenceSchema.optional(),
	teams: z.array(PagerdutyReferenceSchema).optional(),
	agent: PagerdutyReferenceSchema.optional(),
	channel: z
		.object({
			type: z.string(),
			name: z.string().optional(),
		})
		.optional(),
});

const PagerdutyUserSchema = z.object({
	id: z.string(),
	name: z.string().optional(),
	email: z.string().optional(),
	role: z.string().optional(),
	description: z.string().nullable().optional(),
	time_zone: z.string().optional(),
	html_url: z.string().optional(),
	avatar_url: z.string().optional(),
	color: z.string().optional(),
	contact_methods: z.array(PagerdutyReferenceSchema).optional(),
	notification_rules: z.array(PagerdutyReferenceSchema).optional(),
	teams: z.array(PagerdutyReferenceSchema).optional(),
});

// PagerDuty sends `summary` as null on some references, and the full record in
// place of the reference when `include` names it, so other fields are kept.
// Any field but the id may be null: one unset field must not refuse the answer.
const PagerdutyLinkedRecordSchema = z.looseObject({
	id: z.string(),
	type: z.string().nullish(),
	summary: z.string().nullish(),
	html_url: z.string().nullish(),
});

const PagerdutyServiceSchema = z.looseObject({
	id: z.string(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	summary: z.string().nullish(),
	description: z.string().nullish(),
	status: z
		.string()
		.nullish()
		.describe('active, warning, critical, maintenance or disabled'),
	html_url: z.string().nullish(),
	created_at: z.string().nullish(),
	last_incident_timestamp: z.string().nullish(),
	auto_resolve_timeout: z.number().nullish(),
	acknowledgement_timeout: z.number().nullish(),
	alert_creation: z.string().nullish(),
	escalation_policy: PagerdutyLinkedRecordSchema.nullish(),
	teams: z.array(PagerdutyLinkedRecordSchema).nullish(),
	integrations: z.array(PagerdutyLinkedRecordSchema).nullish(),
});

const PagerdutyScheduleEntrySchema = z.looseObject({
	start: z.string().nullish(),
	end: z.string().nullish(),
	user: PagerdutyLinkedRecordSchema.nullish(),
});

const PagerdutySubscheduleSchema = z.looseObject({
	name: z.string().nullish(),
	rendered_schedule_entries: z.array(PagerdutyScheduleEntrySchema).nullish(),
	rendered_coverage_percentage: z.number().nullish(),
});

const PagerdutyScheduleSchema = z.looseObject({
	id: z.string(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	summary: z.string().nullish(),
	description: z.string().nullish(),
	time_zone: z.string().nullish(),
	html_url: z.string().nullish(),
	users: z.array(PagerdutyLinkedRecordSchema).nullish(),
	teams: z.array(PagerdutyLinkedRecordSchema).nullish(),
	escalation_policies: z.array(PagerdutyLinkedRecordSchema).nullish(),
	schedule_layers: z
		.array(
			PagerdutySubscheduleSchema.extend({
				id: z.string().nullish(),
				start: z.string().nullish(),
				end: z.string().nullish(),
				rotation_virtual_start: z.string().nullish(),
				rotation_turn_length_seconds: z.number().nullish(),
			}),
		)
		.nullish(),
	overrides_subschedule: PagerdutySubscheduleSchema.nullish(),
	final_schedule: PagerdutySubscheduleSchema.nullish(),
	next_oncall_for_user: PagerdutyScheduleEntrySchema.nullish(),
});

const PagerdutyOnCallSchema = z.looseObject({
	user: PagerdutyLinkedRecordSchema.nullish(),
	schedule: PagerdutyLinkedRecordSchema.nullish().describe(
		'Null when the escalation policy names the user directly',
	),
	escalation_policy: PagerdutyLinkedRecordSchema.nullish(),
	escalation_level: z
		.number()
		.nullish()
		.describe('1 is notified first, then 2, and so on'),
	start: z.string().nullish().describe('Null when always on call'),
	end: z.string().nullish().describe('Null when always on call'),
});

const PagerdutyEscalationPolicySchema = z.looseObject({
	id: z.string(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	summary: z.string().nullish(),
	description: z.string().nullish(),
	html_url: z.string().nullish(),
	num_loops: z.number().nullish(),
	on_call_handoff_notifications: z.string().nullish(),
	escalation_rules: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				escalation_delay_in_minutes: z.number().nullish(),
				targets: z.array(PagerdutyLinkedRecordSchema).nullish(),
			}),
		)
		.nullish(),
	services: z.array(PagerdutyLinkedRecordSchema).nullish(),
	teams: z.array(PagerdutyLinkedRecordSchema).nullish(),
});

const PagerdutyUserRecordSchema = z.looseObject({
	id: z.string(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	summary: z.string().nullish(),
	role: z.string().nullish(),
	job_title: z.string().nullish(),
	description: z.string().nullish(),
	time_zone: z.string().nullish(),
	html_url: z.string().nullish(),
	avatar_url: z.string().nullish(),
	teams: z.array(PagerdutyLinkedRecordSchema).nullish(),
	contact_methods: z.array(PagerdutyLinkedRecordSchema).nullish(),
	notification_rules: z.array(PagerdutyLinkedRecordSchema).nullish(),
});

// ── Input Schemas ─────────────────────────────────────────────────────────────

const IncidentsCreateInputSchema = z.object({
	title: z.string(),
	from: z.string(),
	service: z.object({
		id: z.string(),
		type: z.literal('service_reference'),
	}),
	urgency: z.enum(['high', 'low']).optional(),
	body: z
		.object({
			type: z.literal('incident_body'),
			details: z.string(),
		})
		.optional(),
	escalation_policy: z
		.object({
			id: z.string(),
			type: z.literal('escalation_policy_reference'),
		})
		.optional(),
	assignments: z
		.array(
			z.object({
				assignee: z.object({
					id: z.string(),
					type: z.literal('user_reference'),
				}),
			}),
		)
		.optional(),
});

const IncidentsGetInputSchema = z.object({
	id: z.string(),
});

const IncidentsListInputSchema = z.object({
	limit: z.number().optional(),
	offset: z.number().optional(),
	statuses: z
		.array(z.enum(['triggered', 'acknowledged', 'resolved']))
		.optional(),
	since: z.string().optional(),
	until: z.string().optional(),
	urgencies: z.array(z.enum(['high', 'low'])).optional(),
	service_ids: z.array(z.string()).optional(),
	team_ids: z.array(z.string()).optional(),
	sort_by: z.string().optional(),
});

const IncidentsUpdateInputSchema = z.object({
	id: z.string(),
	from: z
		.string()
		.optional()
		.describe(
			"Email of the PagerDuty user to act as. Needed with an account API key; a user's own key or sign-in already says who it is",
		),
	status: z.enum(['acknowledged', 'resolved']).optional(),
	urgency: z.enum(['high', 'low']).optional(),
	title: z.string().optional(),
	assignments: z
		.array(
			z.object({
				assignee: z.object({
					id: z.string(),
					type: z.literal('user_reference'),
				}),
			}),
		)
		.optional(),
	escalation_policy: z
		.object({
			id: z.string(),
			type: z.literal('escalation_policy_reference'),
		})
		.optional(),
});

const IncidentNotesCreateInputSchema = z.object({
	incident_id: z.string(),
	content: z.string(),
	from: z
		.string()
		.optional()
		.describe(
			"Email of the PagerDuty user to act as. Needed with an account API key; a user's own key or sign-in already says who it is",
		),
});

const IncidentNotesListInputSchema = z.object({
	incident_id: z.string(),
	limit: z.number().optional(),
	offset: z.number().optional(),
});

const LogEntriesGetInputSchema = z.object({
	id: z.string(),
	include: z.array(z.string()).optional(),
});

const LogEntriesListInputSchema = z.object({
	limit: z.number().optional(),
	offset: z.number().optional(),
	since: z.string().optional(),
	until: z.string().optional(),
	is_overview: z.boolean().optional(),
	include: z.array(z.string()).optional(),
	team_ids: z.array(z.string()).optional(),
});

const UsersGetInputSchema = z.object({
	id: z.string(),
	include: z.array(z.string()).optional(),
});

const pageFields = {
	limit: z.number().int().min(1).max(100).optional(),
	offset: z.number().int().min(0).optional(),
	total: z
		.boolean()
		.optional()
		.describe('Set to true to have `total` counted; it is null otherwise'),
};
const teamIdsField = z
	.array(z.string())
	.optional()
	.describe('Only records of these teams');
const timeZoneField = z
	.string()
	.optional()
	.describe('Time zone for the dates in the answer, like America/New_York');

const ServicesListInputSchema = z.object({
	query: z.string().optional().describe('Text to find in service names'),
	name: z.string().optional().describe('Exact service name'),
	...pageFields,
	time_zone: timeZoneField,
	sort_by: z.enum(['name', 'name:asc', 'name:desc']).optional(),
	team_ids: teamIdsField,
	include: z
		.array(
			z.enum([
				'escalation_policies',
				'teams',
				'integrations',
				'auto_pause_notifications_parameters',
			]),
		)
		.optional(),
});

const ServicesGetInputSchema = z.object({
	id: z.string(),
	include: ServicesListInputSchema.shape.include,
});

const SchedulesListInputSchema = z.object({
	query: z.string().optional().describe('Text to find in schedule names'),
	...pageFields,
	time_zone: timeZoneField,
	since: z.string().optional().describe('Start of the range, ISO 8601'),
	until: z.string().optional().describe('End of the range, ISO 8601'),
	include_next_oncall_for_user: z
		.string()
		.optional()
		.describe("User ID; adds that user's next on-call shift to each schedule"),
	team_ids: teamIdsField,
	include: z
		.array(
			z.enum(['schedule_layers', 'overrides_subschedule', 'final_schedule']),
		)
		.optional(),
});

const SchedulesGetInputSchema = z.object({
	id: z.string(),
	time_zone: timeZoneField,
	since: z
		.string()
		.optional()
		.describe('Start of the shifts to show, ISO 8601. Give `until` too'),
	until: z.string().optional().describe('End of the shifts to show, ISO 8601'),
	overflow: z
		.boolean()
		.optional()
		.describe('Set to true to keep shifts whole at the edges of the range'),
	include_next_oncall_for_user: z.string().optional(),
});

const SchedulesListUsersInputSchema = z.object({
	id: z.string(),
	since: z.string().optional().describe('Start of the range, ISO 8601'),
	until: z.string().optional().describe('End of the range, ISO 8601'),
});

const OnCallsListInputSchema = z.object({
	...pageFields,
	time_zone: timeZoneField,
	since: z
		.string()
		.optional()
		.describe('Start of the range, ISO 8601. Defaults to now'),
	until: z
		.string()
		.optional()
		.describe('End of the range, ISO 8601. Defaults to now'),
	earliest: z
		.boolean()
		.optional()
		.describe(
			'Set to true for only the next shift of each user, policy and level',
		),
	user_ids: z.array(z.string()).optional(),
	escalation_policy_ids: z.array(z.string()).optional(),
	schedule_ids: z.array(z.string()).optional(),
	include: z
		.array(z.enum(['escalation_policies', 'users', 'schedules']))
		.optional(),
});

const EscalationPoliciesListInputSchema = z.object({
	query: z.string().optional().describe('Text to find in policy names'),
	...pageFields,
	sort_by: z.enum(['name', 'name:asc', 'name:desc']).optional(),
	user_ids: z
		.array(z.string())
		.optional()
		.describe('Only policies that notify any of these users'),
	team_ids: teamIdsField,
	include: z
		.array(
			z.enum([
				'services',
				'teams',
				'targets',
				'escalation_rule_assignment_strategies',
			]),
		)
		.optional(),
});

const EscalationPoliciesGetInputSchema = z.object({
	id: z.string(),
	include: EscalationPoliciesListInputSchema.shape.include,
});

const userIncludeField = z
	.array(z.enum(['contact_methods', 'notification_rules', 'teams']))
	.optional();

const UsersListInputSchema = z.object({
	query: z.string().optional().describe('Text to find in user names'),
	...pageFields,
	team_ids: teamIdsField,
	include: userIncludeField,
});

const UsersGetCurrentInputSchema = z.object({
	include: userIncludeField,
});

// ── Output Schemas ────────────────────────────────────────────────────────────

const IncidentsCreateResponseSchema = z.object({
	incident: PagerdutyIncidentSchema,
});

const IncidentsGetResponseSchema = z.object({
	incident: PagerdutyIncidentSchema,
});

const IncidentsListResponseSchema = z.object({
	incidents: z.array(PagerdutyIncidentSchema),
	limit: z.number().optional(),
	offset: z.number().optional(),
	more: z.boolean().optional(),
	total: z.number().nullable().optional(),
});

const IncidentsUpdateResponseSchema = z.object({
	incident: PagerdutyIncidentSchema,
});

const IncidentNotesCreateResponseSchema = z.object({
	note: PagerdutyIncidentNoteSchema,
});

const IncidentNotesListResponseSchema = z.object({
	notes: z.array(PagerdutyIncidentNoteSchema),
});

const LogEntriesGetResponseSchema = z.object({
	log_entry: PagerdutyLogEntrySchema,
});

const LogEntriesListResponseSchema = z.object({
	log_entries: z.array(PagerdutyLogEntrySchema),
	limit: z.number().optional(),
	offset: z.number().optional(),
	more: z.boolean().optional(),
	total: z.number().nullable().optional(),
});

const UsersGetResponseSchema = z.object({
	user: PagerdutyUserSchema,
});

const pageResponseFields = {
	limit: z.number().nullish(),
	offset: z.number().nullish(),
	more: z.boolean().nullish(),
	total: z.number().nullish(),
};

const ServicesListResponseSchema = z.object({
	services: z.array(PagerdutyServiceSchema),
	...pageResponseFields,
});

const ServicesGetResponseSchema = z.object({
	service: PagerdutyServiceSchema,
});

const SchedulesListResponseSchema = z.object({
	schedules: z.array(PagerdutyScheduleSchema),
	...pageResponseFields,
});

const SchedulesGetResponseSchema = z.object({
	schedule: PagerdutyScheduleSchema,
});

const SchedulesListUsersResponseSchema = z.object({
	users: z.array(PagerdutyUserRecordSchema),
});

const OnCallsListResponseSchema = z.object({
	oncalls: z.array(PagerdutyOnCallSchema),
	...pageResponseFields,
});

const EscalationPoliciesListResponseSchema = z.object({
	escalation_policies: z.array(PagerdutyEscalationPolicySchema),
	...pageResponseFields,
});

const EscalationPoliciesGetResponseSchema = z.object({
	escalation_policy: PagerdutyEscalationPolicySchema,
});

const UsersListResponseSchema = z.object({
	users: z.array(PagerdutyUserRecordSchema),
	...pageResponseFields,
});

const UsersGetCurrentResponseSchema = z.object({
	user: PagerdutyUserRecordSchema,
});

// ── Type Exports ──────────────────────────────────────────────────────────────

export type IncidentsCreateInput = z.infer<typeof IncidentsCreateInputSchema>;
export type IncidentsGetInput = z.infer<typeof IncidentsGetInputSchema>;
export type IncidentsListInput = z.infer<typeof IncidentsListInputSchema>;
export type IncidentsUpdateInput = z.infer<typeof IncidentsUpdateInputSchema>;
export type IncidentNotesCreateInput = z.infer<
	typeof IncidentNotesCreateInputSchema
>;
export type IncidentNotesListInput = z.infer<
	typeof IncidentNotesListInputSchema
>;
export type LogEntriesGetInput = z.infer<typeof LogEntriesGetInputSchema>;
export type LogEntriesListInput = z.infer<typeof LogEntriesListInputSchema>;
export type UsersGetInput = z.infer<typeof UsersGetInputSchema>;
export type ServicesListInput = z.infer<typeof ServicesListInputSchema>;
export type ServicesGetInput = z.infer<typeof ServicesGetInputSchema>;
export type SchedulesListInput = z.infer<typeof SchedulesListInputSchema>;
export type SchedulesGetInput = z.infer<typeof SchedulesGetInputSchema>;
export type SchedulesListUsersInput = z.infer<
	typeof SchedulesListUsersInputSchema
>;
export type OnCallsListInput = z.infer<typeof OnCallsListInputSchema>;
export type EscalationPoliciesListInput = z.infer<
	typeof EscalationPoliciesListInputSchema
>;
export type EscalationPoliciesGetInput = z.infer<
	typeof EscalationPoliciesGetInputSchema
>;
export type UsersListInput = z.infer<typeof UsersListInputSchema>;
export type UsersGetCurrentInput = z.infer<typeof UsersGetCurrentInputSchema>;

export type IncidentsCreateResponse = z.infer<
	typeof IncidentsCreateResponseSchema
>;
export type IncidentsGetResponse = z.infer<typeof IncidentsGetResponseSchema>;
export type IncidentsListResponse = z.infer<typeof IncidentsListResponseSchema>;
export type IncidentsUpdateResponse = z.infer<
	typeof IncidentsUpdateResponseSchema
>;
export type IncidentNotesCreateResponse = z.infer<
	typeof IncidentNotesCreateResponseSchema
>;
export type IncidentNotesListResponse = z.infer<
	typeof IncidentNotesListResponseSchema
>;
export type LogEntriesGetResponse = z.infer<typeof LogEntriesGetResponseSchema>;
export type LogEntriesListResponse = z.infer<
	typeof LogEntriesListResponseSchema
>;
export type UsersGetResponse = z.infer<typeof UsersGetResponseSchema>;
export type ServicesListResponse = z.infer<typeof ServicesListResponseSchema>;
export type ServicesGetResponse = z.infer<typeof ServicesGetResponseSchema>;
export type SchedulesListResponse = z.infer<typeof SchedulesListResponseSchema>;
export type SchedulesGetResponse = z.infer<typeof SchedulesGetResponseSchema>;
export type SchedulesListUsersResponse = z.infer<
	typeof SchedulesListUsersResponseSchema
>;
export type OnCallsListResponse = z.infer<typeof OnCallsListResponseSchema>;
export type EscalationPoliciesListResponse = z.infer<
	typeof EscalationPoliciesListResponseSchema
>;
export type EscalationPoliciesGetResponse = z.infer<
	typeof EscalationPoliciesGetResponseSchema
>;
export type UsersListResponse = z.infer<typeof UsersListResponseSchema>;
export type UsersGetCurrentResponse = z.infer<
	typeof UsersGetCurrentResponseSchema
>;

// ── Endpoint I/O Maps ─────────────────────────────────────────────────────────

export type PagerdutyEndpointInputs = {
	incidentsCreate: IncidentsCreateInput;
	incidentsGet: IncidentsGetInput;
	incidentsList: IncidentsListInput;
	incidentsUpdate: IncidentsUpdateInput;
	incidentNotesCreate: IncidentNotesCreateInput;
	incidentNotesList: IncidentNotesListInput;
	logEntriesGet: LogEntriesGetInput;
	logEntriesList: LogEntriesListInput;
	usersGet: UsersGetInput;
	servicesList: ServicesListInput;
	servicesGet: ServicesGetInput;
	schedulesList: SchedulesListInput;
	schedulesGet: SchedulesGetInput;
	schedulesListUsers: SchedulesListUsersInput;
	onCallsList: OnCallsListInput;
	escalationPoliciesList: EscalationPoliciesListInput;
	escalationPoliciesGet: EscalationPoliciesGetInput;
	usersList: UsersListInput;
	usersGetCurrent: UsersGetCurrentInput;
};

export type PagerdutyEndpointOutputs = {
	incidentsCreate: IncidentsCreateResponse;
	incidentsGet: IncidentsGetResponse;
	incidentsList: IncidentsListResponse;
	incidentsUpdate: IncidentsUpdateResponse;
	incidentNotesCreate: IncidentNotesCreateResponse;
	incidentNotesList: IncidentNotesListResponse;
	logEntriesGet: LogEntriesGetResponse;
	logEntriesList: LogEntriesListResponse;
	usersGet: UsersGetResponse;
	servicesList: ServicesListResponse;
	servicesGet: ServicesGetResponse;
	schedulesList: SchedulesListResponse;
	schedulesGet: SchedulesGetResponse;
	schedulesListUsers: SchedulesListUsersResponse;
	onCallsList: OnCallsListResponse;
	escalationPoliciesList: EscalationPoliciesListResponse;
	escalationPoliciesGet: EscalationPoliciesGetResponse;
	usersList: UsersListResponse;
	usersGetCurrent: UsersGetCurrentResponse;
};

export const PagerdutyEndpointInputSchemas = {
	incidentsCreate: IncidentsCreateInputSchema,
	incidentsGet: IncidentsGetInputSchema,
	incidentsList: IncidentsListInputSchema,
	incidentsUpdate: IncidentsUpdateInputSchema,
	incidentNotesCreate: IncidentNotesCreateInputSchema,
	incidentNotesList: IncidentNotesListInputSchema,
	logEntriesGet: LogEntriesGetInputSchema,
	logEntriesList: LogEntriesListInputSchema,
	usersGet: UsersGetInputSchema,
	servicesList: ServicesListInputSchema,
	servicesGet: ServicesGetInputSchema,
	schedulesList: SchedulesListInputSchema,
	schedulesGet: SchedulesGetInputSchema,
	schedulesListUsers: SchedulesListUsersInputSchema,
	onCallsList: OnCallsListInputSchema,
	escalationPoliciesList: EscalationPoliciesListInputSchema,
	escalationPoliciesGet: EscalationPoliciesGetInputSchema,
	usersList: UsersListInputSchema,
	usersGetCurrent: UsersGetCurrentInputSchema,
} as const;

export const PagerdutyEndpointOutputSchemas = {
	incidentsCreate: IncidentsCreateResponseSchema,
	incidentsGet: IncidentsGetResponseSchema,
	incidentsList: IncidentsListResponseSchema,
	incidentsUpdate: IncidentsUpdateResponseSchema,
	incidentNotesCreate: IncidentNotesCreateResponseSchema,
	incidentNotesList: IncidentNotesListResponseSchema,
	logEntriesGet: LogEntriesGetResponseSchema,
	logEntriesList: LogEntriesListResponseSchema,
	usersGet: UsersGetResponseSchema,
	servicesList: ServicesListResponseSchema,
	servicesGet: ServicesGetResponseSchema,
	schedulesList: SchedulesListResponseSchema,
	schedulesGet: SchedulesGetResponseSchema,
	schedulesListUsers: SchedulesListUsersResponseSchema,
	onCallsList: OnCallsListResponseSchema,
	escalationPoliciesList: EscalationPoliciesListResponseSchema,
	escalationPoliciesGet: EscalationPoliciesGetResponseSchema,
	usersList: UsersListResponseSchema,
	usersGetCurrent: UsersGetCurrentResponseSchema,
} as const;
