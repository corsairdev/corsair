import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Schemas are based on Nozbe's published v1 OpenAPI document. Response fields
// stay optional unless the API schema marks them required; nullable fields
// retain their documented nullability. Request schemas below are strict.

const Id16Schema = z.string().regex(/^[a-zA-Z0-9]{16}$/);
const ProjectIdSchema = z.string().regex(/^([a-zA-Z0-9]{16}|task_me)?$/);
const NameSchema = z.string().min(1).max(255);
const EmptyNameSchema = z.string().min(0).max(255);
const TimestampSchema = z.number().int().min(0);
const NullableTimestampSchema = TimestampSchema.nullable();
const NullableNumberSchema = z.number().nullable();
const NullableStringSchema = z.string().nullable();
const ColorValueSchema = z.enum([
	'elwis',
	'felus',
	'fluffy',
	'luna',
	'maja',
	'pedro',
	'rufus',
	'toto',
	'aquamarine',
	'aubergine',
	'blue',
	'brown',
	'burntsienna',
	'darkgreen',
	'deeppurple',
	'dustpink',
	'green',
	'heather',
	'indigo',
	'karmin',
	'lightblue',
	'lightpink',
	'mauve',
	'midnight',
	'navy',
	'ocean',
	'ocher',
	'olive',
	'orange',
	'pink',
	'purple',
	'red',
	'sand',
	'stone',
	'taupe',
	'teal',
	'ultramarine',
	'yellow',
	'amber',
	'coral',
	'plum',
	'rosewood',
	'sage',
	'steel',
]);
const ColorSchema = ColorValueSchema.nullable();

const PaginationQuerySchema = z
	.object({
		limit: z.number().int().min(1).max(10_000).optional(),
		offset: z.number().int().min(0).optional(),
		sortBy: z
			.string()
			.regex(/^[-a-z_,]*$/)
			.optional(),
		fields: z
			.string()
			.regex(/^[a-z_,]*$/)
			.optional(),
	})
	.strict();
const FieldsQuerySchema = z
	.object({
		fields: z
			.string()
			.regex(/^[a-z_,]*$/)
			.optional(),
	})
	.strict();
const EmptyInputSchema = z.object({}).strict();
const IdInputSchema = z.object({ id: Id16Schema }).strict();
const IdFieldsInputSchema = z
	.object({ id: Id16Schema, query: FieldsQuerySchema.optional() })
	.strict();
const IdBodyInputSchema = z
	.object({ id: Id16Schema, body: z.record(z.string(), z.json()) })
	.strict();
const JsonObjectSchema = z.record(z.string(), z.json());

const VacationSchema = z
	.object({
		id: Id16Schema.optional(),
		vacation_from: TimestampSchema,
		vacation_to: TimestampSchema,
		time_zone: z.string().optional(),
	})
	.strict();

export const UserSchema = z.object({
	id: Id16Schema,
	name: NameSchema,
	color: z.enum([
		'avatarColor1',
		'avatarColor2',
		'avatarColor3',
		'avatarColor4',
		'avatarColor5',
		'avatarColor6',
		'avatarColor7',
		'avatarColor8',
		'avatarColor9',
		'avatarColor10',
		'avatarColor11',
		'avatarColor12',
	]),
	is_placeholder: z.boolean(),
	invitation_email: NullableStringSchema.optional(),
	avatar_url: NullableStringSchema.optional(),
	time_zone: NullableStringSchema.optional(),
});

export const TeamSchema = z.object({
	id: Id16Schema,
	name: NameSchema,
	is_personal: z.literal(false).optional(),
	color: z.union([z.literal(''), ColorValueSchema]).optional(),
	avatar_url: NullableStringSchema.optional(),
	limits: NullableStringSchema.optional(),
	plan_info: NullableStringSchema.optional(),
	sidebar_position: z.number().optional(),
	ai_credits_used: z.number().optional(),
});

export const TeamMemberSchema = z.object({
	id: Id16Schema,
	team_id: Id16Schema,
	user_id: Id16Schema,
	alias: z.string().max(255).nullable().optional(),
	description: NullableStringSchema.optional(),
	role: z.enum(['owner', 'admin', 'member']),
	status: z.enum([
		'active',
		'pending',
		'requesting_join',
		'archived',
		'expired',
	]),
	is_favorite: z.boolean().optional(),
	sidebar_position: NullableNumberSchema.optional(),
	color: ColorSchema.optional(),
	team_color: ColorSchema.optional(),
	vacations: z.array(VacationSchema).nullable().optional(),
	contact_info: NullableStringSchema.optional(),
});

export const BusinessSchema = z.object({
	id: Id16Schema,
	name: NameSchema,
	color: z
		.enum([
			'',
			'avatarColor1',
			'avatarColor2',
			'avatarColor3',
			'avatarColor4',
			'avatarColor5',
			'avatarColor6',
			'avatarColor7',
			'avatarColor8',
			'avatarColor9',
			'avatarColor10',
			'avatarColor11',
			'avatarColor12',
			'purple',
			'dodgerblue',
			'red',
			'yellow',
			'pink',
		])
		.optional(),
	avatar_url: NullableStringSchema.optional(),
	plan_info: NullableStringSchema.optional(),
	ai_credits_used: z.number().optional(),
});

export const BusinessMemberSchema = z.object({
	id: Id16Schema,
	business_id: Id16Schema,
	user_id: Id16Schema,
	role: z.enum(['owner', 'admin', 'member']),
	vacations: z.array(VacationSchema).nullable().optional(),
});

export const ProjectSchema = z.object({
	id: Id16Schema.optional(),
	name: EmptyNameSchema,
	team_id: Id16Schema,
	author_id: Id16Schema,
	created_at: TimestampSchema,
	ended_at: NullableTimestampSchema.optional(),
	last_event_at: TimestampSchema,
	last_seen_event_at: NullableTimestampSchema.optional(),
	is_open: z.boolean(),
	is_favorite: z.boolean().optional(),
	is_single_actions: z.boolean().optional(),
	is_template: z.boolean().optional(),
	color: ColorSchema.optional(),
	team_color: ColorSchema.optional(),
	description: NullableStringSchema.optional(),
	extra: NullableStringSchema.optional(),
	preferences: NullableStringSchema.optional(),
	sidebar_position: NullableNumberSchema.optional(),
	shared_team_id: Id16Schema.nullable().optional(),
});

export const ProjectAccessSchema = z.object({
	id: Id16Schema,
	project_id: Id16Schema,
	member_id: Id16Schema,
	is_manager: z.boolean(),
});

export const ProjectSectionSchema = z.object({
	id: Id16Schema,
	project_id: Id16Schema,
	name: NameSchema,
	created_at: TimestampSchema,
	archived_at: NullableTimestampSchema.optional(),
	position: z.number().optional(),
});

export const TaskSchema = z.object({
	id: Id16Schema.optional(),
	name: NameSchema.optional(),
	project_id: ProjectIdSchema.optional(),
	project_section_id: Id16Schema.nullable().optional(),
	author_id: Id16Schema.optional(),
	responsible_id: z
		.string()
		.min(6)
		.max(16)
		.regex(/^([a-zA-Z0-9]{16}|author)$/)
		.nullable()
		.optional(),
	recurrence_id: Id16Schema.nullable().optional(),
	created_at: TimestampSchema.optional(),
	last_modified: TimestampSchema.optional(),
	due_at: z.number().int().nullable().optional(),
	ended_at: NullableTimestampSchema.optional(),
	last_activity_at: TimestampSchema.optional(),
	last_seen_activity_at: NullableTimestampSchema.optional(),
	last_reviewed_at: NullableTimestampSchema.optional(),
	review_triggered_at: NullableTimestampSchema.optional(),
	review_reason: z
		.enum([
			'due_date',
			'reminder',
			'delegated',
			'mention',
			'newly_added',
			'overdue',
		])
		.nullable()
		.optional(),
	is_followed: z.boolean().optional(),
	is_abandoned: z.boolean().optional(),
	is_all_day: z.boolean().optional(),
	project_position: z.number().optional(),
	priority_position: NullableNumberSchema.optional(),
	missed_repeats: z.number().int().min(0).optional(),
	time_needed: NullableTimestampSchema.optional(),
	time_spent: NullableTimestampSchema.optional(),
	type: z.literal('thread').nullable().optional(),
	extra: NullableStringSchema.optional(),
});

export const TaskListItemSchema = TaskSchema.extend({
	name: NameSchema,
	author_id: Id16Schema,
	created_at: TimestampSchema,
	last_activity_at: TimestampSchema,
});

export const TaskEventSchema = z.object({
	id: Id16Schema.optional(),
	integration: z
		.enum([
			'api',
			'email',
			'evernote',
			'gcal',
			'mcal',
			'zapier',
			'make',
			'slack',
			'msteams',
		])
		.nullable()
		.optional(),
	task_id: Id16Schema,
	author_id: Id16Schema,
	created_at: TimestampSchema,
	last_modified: TimestampSchema.optional(),
	change: z.string().min(1),
});

export const CommentSchema = z.object({
	id: Id16Schema.optional(),
	body: z.string(),
	task_id: Id16Schema,
	author_id: Id16Schema,
	created_at: TimestampSchema,
	edited_at: NullableTimestampSchema.optional(),
	is_deleted: z.boolean().optional(),
	is_pinned: z.boolean().optional(),
	is_team: z.boolean().optional(),
	extra: NullableStringSchema.optional(),
	reactions: NullableStringSchema.optional(),
});

export const AttachmentSchema = z.object({
	id: Id16Schema.optional(),
	author_id: Id16Schema.optional(),
	status: z.string().optional(),
	name: z.string(),
	mime_type: z.string().optional(),
	created_at: TimestampSchema.optional(),
	size: z.number().int().optional(),
});

export const TagSchema = z.object({
	id: Id16Schema,
	team_id: Id16Schema.nullable().optional(),
	color: ColorSchema.optional(),
	team_color: ColorSchema.optional(),
	icon: z
		.enum([
			'cart',
			'errands',
			'phone',
			'home',
			'bulb',
			'dollar',
			'coffee',
			'timer',
			'book',
			'car',
			'battery',
			'wrench',
			'camera',
			'heart',
			'plane',
			'baby',
			'map-marker',
			'rocket',
			'music',
			'blob',
			'hardware',
			'accessibility',
			'apple-tag',
			'buy',
			'cards',
			'clothes',
			'computer',
			'delivery',
			'down',
			'electricity',
			'food',
			'forklift',
			'gift',
			'image-tag',
			'measure',
			'mic',
			'movie',
			'nok',
			'note',
			'ok',
			'play',
			'promo',
			'saw',
			'up',
			'pet',
			'hourglass',
			'gamepad',
			'shield_x',
			'shield-x',
			'shield',
			'hammer',
			'palette',
			'student',
			'puzzle',
			'layers',
			'crown',
			'volume',
			'folder',
			'qr-code',
			'user',
		])
		.nullable()
		.optional(),
	name: NameSchema,
	is_favorite: z.boolean().optional(),
	sidebar_position: NullableNumberSchema.optional(),
	archived_at: NullableTimestampSchema.optional(),
	preferences: NullableStringSchema.optional(),
});

export const TagAssignmentSchema = z.object({
	id: Id16Schema,
	tag_id: Id16Schema,
	task_id: Id16Schema,
});

export const ProjectGroupSchema = z.object({
	id: Id16Schema.nullable().optional(),
	team_id: Id16Schema,
	name: NameSchema,
	is_private: z.boolean(),
});

export const GroupAssignmentSchema = z.object({
	id: Id16Schema.nullable().optional(),
	group_id: Id16Schema,
	object_id: Id16Schema,
	group_type: z.enum(['project', 'member']),
});

export const ReminderSchema = z.object({
	id: Id16Schema,
	task_id: Id16Schema,
	remind_at: z.number().int(),
	is_relative: z.boolean(),
	is_all_day: z.boolean(),
	is_urgent: z.boolean().optional(),
});

export const TaskRecurrenceSchema = z.object({
	id: Id16Schema.optional(),
	project_id: ProjectIdSchema.optional(),
	current_task_id: Id16Schema.optional(),
	pattern: z.string().min(1).optional(),
});

// Writable request schemas omit fields marked readOnly in the provider spec.
export const ProjectInputSchema = z
	.object({
		id: Id16Schema.optional(),
		name: EmptyNameSchema,
		team_id: Id16Schema,
		is_open: z.boolean(),
		ended_at: NullableTimestampSchema.optional(),
		last_seen_event_at: NullableTimestampSchema.optional(),
		is_favorite: z.boolean().optional(),
		is_single_actions: z.boolean().optional(),
		is_template: z.boolean().optional(),
		color: ColorSchema.optional(),
		team_color: ColorSchema.optional(),
		description: NullableStringSchema.optional(),
		extra: NullableStringSchema.optional(),
		preferences: NullableStringSchema.optional(),
		sidebar_position: NullableNumberSchema.optional(),
	})
	.strict();

export const TaskInputSchema = z
	.object({
		id: Id16Schema.optional(),
		name: NameSchema.optional(),
		project_id: ProjectIdSchema.optional(),
		project_section_id: Id16Schema.nullable().optional(),
		responsible_id: z
			.string()
			.min(6)
			.max(16)
			.regex(/^([a-zA-Z0-9]{16}|author)$/)
			.nullable()
			.optional(),
		recurrence_id: Id16Schema.nullable().optional(),
		due_at: z.number().int().nullable().optional(),
		ended_at: NullableTimestampSchema.optional(),
		last_seen_activity_at: NullableTimestampSchema.optional(),
		last_reviewed_at: NullableTimestampSchema.optional(),
		review_triggered_at: NullableTimestampSchema.optional(),
		review_reason: z
			.enum([
				'due_date',
				'reminder',
				'delegated',
				'mention',
				'newly_added',
				'overdue',
			])
			.nullable()
			.optional(),
		is_followed: z.boolean().optional(),
		is_abandoned: z.boolean().optional(),
		is_all_day: z.boolean().optional(),
		project_position: z.number().optional(),
		priority_position: NullableNumberSchema.optional(),
		missed_repeats: z.number().int().min(0).optional(),
		time_needed: NullableTimestampSchema.optional(),
		time_spent: NullableTimestampSchema.optional(),
		type: z.literal('thread').nullable().optional(),
		extra: NullableStringSchema.optional(),
	})
	.strict();

export const TaskPostInputSchema = TaskInputSchema.extend({
	name: NameSchema,
}).strict();

export const CommentInputSchema = z
	.object({
		id: Id16Schema.optional(),
		body: z.string(),
		task_id: Id16Schema,
		is_deleted: z.boolean().optional(),
		is_pinned: z.boolean().optional(),
		is_team: z.boolean().optional(),
		extra: NullableStringSchema.optional(),
		reactions: NullableStringSchema.optional(),
	})
	.strict();

export const AttachmentInputSchema = z
	.object({
		name: z.string(),
		id: Id16Schema.optional(),
		author_id: Id16Schema.optional(),
		status: z.string().optional(),
		mime_type: z.string().optional(),
		size: z.number().int().optional(),
	})
	.strict();

export const ReminderInputSchema = z
	.object({
		task_id: Id16Schema,
		remind_at: z.number().int(),
		is_relative: z.boolean(),
		is_all_day: z.boolean(),
		is_urgent: z.boolean().optional(),
	})
	.strict();

export const TaskRecurrenceInputSchema = z
	.object({
		id: Id16Schema.optional(),
		project_id: ProjectIdSchema.optional(),
		current_task_id: Id16Schema.optional(),
		pattern: z.string().min(1).optional(),
	})
	.strict();

export const ProjectAccessInputSchema = z
	.object({
		project_id: Id16Schema,
		member_id: Id16Schema,
		is_manager: z.boolean(),
	})
	.strict();

export const ProjectSectionInputSchema = z
	.object({
		project_id: Id16Schema,
		name: NameSchema,
		archived_at: NullableTimestampSchema.optional(),
		position: z.number().optional(),
	})
	.strict();

export const TagInputSchema = z
	.object({
		team_id: Id16Schema.nullable().optional(),
		color: ColorSchema.optional(),
		team_color: ColorSchema.optional(),
		icon: TagSchema.shape.icon,
		name: NameSchema,
		is_favorite: z.boolean().optional(),
		sidebar_position: NullableNumberSchema.optional(),
		archived_at: NullableTimestampSchema.optional(),
		preferences: NullableStringSchema.optional(),
	})
	.strict();

export const TagAssignmentInputSchema = z
	.object({ tag_id: Id16Schema, task_id: Id16Schema })
	.strict();

export const ProjectGroupInputSchema = z
	.object({
		id: Id16Schema.nullable().optional(),
		team_id: Id16Schema,
		name: NameSchema,
		is_private: z.boolean(),
	})
	.strict();

export const GroupAssignmentInputSchema = z
	.object({
		id: Id16Schema.nullable().optional(),
		group_id: Id16Schema,
		object_id: Id16Schema,
		group_type: z.enum(['project', 'member']),
	})
	.strict();

export const TeamMemberInputSchema = z
	.object({
		team_id: Id16Schema,
		user_id: Id16Schema,
		alias: z.string().max(255).nullable().optional(),
		description: NullableStringSchema.optional(),
		role: z.enum(['owner', 'admin', 'member']),
		status: z.enum([
			'active',
			'pending',
			'requesting_join',
			'archived',
			'expired',
		]),
		is_favorite: z.boolean().optional(),
		sidebar_position: NullableNumberSchema.optional(),
		color: ColorSchema.optional(),
		team_color: ColorSchema.optional(),
		vacations: z.array(VacationSchema).nullable().optional(),
	})
	.strict();

export const UserInputSchema = z
	.object({
		name: NameSchema,
		color: UserSchema.shape.color,
		is_placeholder: z.boolean(),
		invitation_email: NullableStringSchema.optional(),
		avatar_url: NullableStringSchema.optional(),
		time_zone: NullableStringSchema.optional(),
	})
	.strict();

const TeamListInputSchema = z
	.object({ query: PaginationQuerySchema.optional() })
	.strict();
const ProjectListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({
			team_id: z.string().optional(),
			is_single_actions: z.boolean().optional(),
		})
			.strict()
			.optional(),
	})
	.strict();
const TaskListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({
			project_id: ProjectIdSchema.optional(),
			// Nozbe's API PDF documents these LHS-bracket filters for GET /tasks.
			ended_at: z.literal('null').optional(),
			'priority_position[ne]': z.literal('null').optional(),
		})
			.strict()
			.optional(),
	})
	.strict();
const TaskPollInputSchema = z
	.object({
		query: z
			.object({
				fields: z
					.string()
					.regex(/^[a-z_,]*$/)
					.optional(),
				project_id: Id16Schema.optional(),
				responsible_id: Id16Schema.optional(),
			})
			.strict()
			.optional(),
	})
	.strict();
const TaskEventListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({ task_id: Id16Schema.optional() })
			.strict()
			.optional(),
	})
	.strict();
const CommentListInputSchema = TaskEventListInputSchema;
const ProjectSectionListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({ project_id: Id16Schema.optional() })
			.strict()
			.optional(),
	})
	.strict();
const TagListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({
			name: z.string().optional(),
			task_id: Id16Schema.optional(),
		})
			.strict()
			.optional(),
	})
	.strict();
const TagAssignmentListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({
			task_id: Id16Schema.optional(),
			tag_id: Id16Schema.optional(),
		})
			.strict()
			.optional(),
	})
	.strict();
const ProjectGroupListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({
			name: z.string().optional(),
			team_id: z.string().optional(),
		})
			.strict()
			.optional(),
	})
	.strict();
const GroupAssignmentListInputSchema = z
	.object({
		query: PaginationQuerySchema.extend({
			object_id: Id16Schema.optional(),
			group_id: Id16Schema.optional(),
			group_type: z.enum(['project', 'member']).optional(),
		})
			.strict()
			.optional(),
	})
	.strict();
const AttachmentPathInputSchema = z
	.object({ commentId: Id16Schema, fileId: Id16Schema })
	.strict();
const CommentPathInputSchema = z.object({ commentId: Id16Schema }).strict();
const CsvFileSchema = z.union([FileInputSchema, z.instanceof(Blob)]);
const CsvInputSchema = z
	.object({
		tasks: CsvFileSchema.optional(),
		projects: CsvFileSchema.optional(),
	})
	.strict();

// Every operation in this map is backed by an explicit v1 OpenAPI path.
// The three attachment-content routes are deliberately absent: their success
// responses have no documented body or media type, and uploads have no required
// file field, so a safe Corsair request/response contract cannot be stated.
export const NozbeTeamsEndpointInputSchemas = {
	'teams.list.get': TeamListInputSchema,
	'teams.getById.get': IdFieldsInputSchema,
	'teams.update.put': IdBodyInputSchema,
	'projects.list.get': ProjectListInputSchema,
	'projects.create.post': z.object({ body: ProjectInputSchema }).strict(),
	'projects.getById.get': IdFieldsInputSchema,
	'projects.update.put': IdBodyInputSchema,
	'projects.delete.delete': IdInputSchema,
	'projects.fromTemplate.post': z
		.object({ id: Id16Schema, body: JsonObjectSchema.optional() })
		.strict(),
	'tasks.pollNew.get': TaskPollInputSchema,
	'tasks.pollUpdated.get': TaskPollInputSchema,
	'tasks.list.get': TaskListInputSchema,
	'tasks.create.post': z.object({ body: TaskPostInputSchema }).strict(),
	'tasks.getById.get': IdFieldsInputSchema,
	'tasks.update.put': z
		.object({ id: Id16Schema, body: TaskInputSchema })
		.strict(),
	'tasks.delete.delete': IdInputSchema,
	'taskEvents.list.get': TaskEventListInputSchema,
	'taskEvents.getById.get': IdFieldsInputSchema,
	'comments.list.get': CommentListInputSchema,
	'comments.create.post': z.object({ body: CommentInputSchema }).strict(),
	'comments.getById.get': IdFieldsInputSchema,
	'comments.update.put': IdBodyInputSchema,
	'comments.delete.delete': IdInputSchema,
	'attachments.getById.get': AttachmentPathInputSchema,
	'attachments.delete.delete': AttachmentPathInputSchema,
	'attachments.list.get': CommentPathInputSchema,
	'attachments.create.post': z
		.object({ commentId: Id16Schema, body: AttachmentInputSchema })
		.strict(),
	'reminders.list.get': z
		.object({ query: PaginationQuerySchema.optional() })
		.strict(),
	'reminders.create.post': z.object({ body: ReminderInputSchema }).strict(),
	'reminders.getById.get': IdFieldsInputSchema,
	'reminders.delete.delete': IdInputSchema,
	'taskRecurrences.list.get': z
		.object({ query: PaginationQuerySchema.optional() })
		.strict(),
	'taskRecurrences.create.post': z
		.object({ body: TaskRecurrenceInputSchema })
		.strict(),
	'taskRecurrences.getById.get': IdFieldsInputSchema,
	'taskRecurrences.update.put': z
		.object({ id: Id16Schema, body: TaskRecurrenceInputSchema })
		.strict(),
	'taskRecurrences.delete.delete': IdInputSchema,
	'projectAccesses.list.get': z
		.object({ query: PaginationQuerySchema.optional() })
		.strict(),
	'projectAccesses.create.post': z
		.object({ body: ProjectAccessInputSchema })
		.strict(),
	'projectAccesses.getById.get': IdFieldsInputSchema,
	'projectAccesses.update.put': IdBodyInputSchema,
	'projectAccesses.delete.delete': IdInputSchema,
	'projectSections.list.get': ProjectSectionListInputSchema,
	'projectSections.create.post': z
		.object({ body: ProjectSectionInputSchema })
		.strict(),
	'projectSections.getById.get': IdFieldsInputSchema,
	'projectSections.update.put': IdBodyInputSchema,
	'projectSections.delete.delete': IdInputSchema,
	'tags.list.get': TagListInputSchema,
	'tags.create.post': z.object({ body: TagInputSchema }).strict(),
	'tags.getById.get': IdFieldsInputSchema,
	'tags.update.put': IdBodyInputSchema,
	'tagAssignments.list.get': TagAssignmentListInputSchema,
	'tagAssignments.create.post': z
		.object({ body: TagAssignmentInputSchema })
		.strict(),
	'tagAssignments.getById.get': IdFieldsInputSchema,
	'tagAssignments.delete.delete': IdInputSchema,
	'projectGroups.list.get': ProjectGroupListInputSchema,
	'projectGroups.create.post': z
		.object({ body: ProjectGroupInputSchema })
		.strict(),
	'projectGroups.getById.get': IdFieldsInputSchema,
	'projectGroups.update.put': IdBodyInputSchema,
	'projectGroups.delete.delete': IdInputSchema,
	'groupAssignments.list.get': GroupAssignmentListInputSchema,
	'groupAssignments.create.post': z
		.object({ body: GroupAssignmentInputSchema })
		.strict(),
	'groupAssignments.getById.get': IdFieldsInputSchema,
	'groupAssignments.delete.delete': IdInputSchema,
	'teamMembers.list.get': TeamListInputSchema,
	'teamMembers.create.post': z.object({ body: TeamMemberInputSchema }).strict(),
	'teamMembers.getById.get': IdFieldsInputSchema,
	'teamMembers.update.put': IdBodyInputSchema,
	'teamMembers.delete.delete': IdInputSchema,
	'users.list.get': TeamListInputSchema,
	'users.create.post': z.object({ body: UserInputSchema }).strict(),
	'users.getById.get': IdFieldsInputSchema,
	'users.update.put': IdBodyInputSchema,
	'csv.import.post': CsvInputSchema,
	'businesses.list.get': TeamListInputSchema,
	'businesses.getById.get': IdFieldsInputSchema,
	'businessMembers.list.get': TeamListInputSchema,
	'businessMembers.getById.get': IdFieldsInputSchema,
	'businessMembers.update.put': IdBodyInputSchema,
} as const;

const TaskArraySchema = z.array(TaskSchema);
const TaskListArraySchema = z.array(TaskListItemSchema);
const ProjectArraySchema = z.array(ProjectSchema);
const TeamArraySchema = z.array(TeamSchema);
const TeamMemberArraySchema = z.array(TeamMemberSchema);
const BusinessArraySchema = z.array(BusinessSchema);
const BusinessMemberArraySchema = z.array(BusinessMemberSchema);
const TaskEventArraySchema = z.array(TaskEventSchema);
const CommentArraySchema = z.array(CommentSchema);
const AttachmentArraySchema = z.array(AttachmentSchema);
const ReminderArraySchema = z.array(ReminderSchema);
const TaskRecurrenceArraySchema = z.array(TaskRecurrenceSchema);
const ProjectAccessArraySchema = z.array(ProjectAccessSchema);
const ProjectSectionArraySchema = z.array(ProjectSectionSchema);
const TagArraySchema = z.array(TagSchema);
const TagAssignmentArraySchema = z.array(TagAssignmentSchema);
const ProjectGroupArraySchema = z.array(ProjectGroupSchema);
const GroupAssignmentArraySchema = z.array(GroupAssignmentSchema);
const EmptyResponseSchema = z.undefined();

export const NozbeTeamsEndpointOutputSchemas = {
	'teams.list.get': TeamArraySchema,
	'teams.getById.get': TeamSchema,
	'teams.update.put': TeamSchema,
	'projects.list.get': ProjectArraySchema,
	'projects.create.post': ProjectSchema,
	'projects.getById.get': ProjectSchema,
	'projects.update.put': ProjectSchema,
	'projects.delete.delete': EmptyResponseSchema,
	'projects.fromTemplate.post': ProjectSchema,
	'tasks.pollNew.get': TaskArraySchema,
	'tasks.pollUpdated.get': TaskArraySchema,
	'tasks.list.get': TaskListArraySchema,
	'tasks.create.post': TaskSchema,
	'tasks.getById.get': TaskSchema,
	'tasks.update.put': TaskSchema,
	'tasks.delete.delete': EmptyResponseSchema,
	'taskEvents.list.get': TaskEventArraySchema,
	'taskEvents.getById.get': TaskEventSchema,
	'comments.list.get': CommentArraySchema,
	'comments.create.post': CommentSchema,
	'comments.getById.get': CommentSchema,
	'comments.update.put': CommentSchema,
	'comments.delete.delete': CommentSchema,
	'attachments.getById.get': AttachmentSchema,
	'attachments.delete.delete': AttachmentSchema,
	'attachments.list.get': AttachmentArraySchema,
	'attachments.create.post': AttachmentSchema,
	'reminders.list.get': ReminderArraySchema,
	'reminders.create.post': ReminderSchema,
	'reminders.getById.get': ReminderSchema,
	'reminders.delete.delete': EmptyResponseSchema,
	'taskRecurrences.list.get': TaskRecurrenceArraySchema,
	'taskRecurrences.create.post': TaskRecurrenceSchema,
	'taskRecurrences.getById.get': TaskRecurrenceSchema,
	'taskRecurrences.update.put': TaskRecurrenceSchema,
	'taskRecurrences.delete.delete': EmptyResponseSchema,
	'projectAccesses.list.get': ProjectAccessArraySchema,
	'projectAccesses.create.post': ProjectAccessSchema,
	'projectAccesses.getById.get': ProjectAccessSchema,
	'projectAccesses.update.put': ProjectAccessSchema,
	'projectAccesses.delete.delete': EmptyResponseSchema,
	'projectSections.list.get': ProjectSectionArraySchema,
	'projectSections.create.post': ProjectSectionSchema,
	'projectSections.getById.get': ProjectSectionSchema,
	'projectSections.update.put': ProjectSectionSchema,
	'projectSections.delete.delete': EmptyResponseSchema,
	'tags.list.get': TagArraySchema,
	'tags.create.post': TagSchema,
	'tags.getById.get': TagSchema,
	'tags.update.put': TagSchema,
	'tagAssignments.list.get': TagAssignmentArraySchema,
	'tagAssignments.create.post': TagAssignmentSchema,
	'tagAssignments.getById.get': TagAssignmentSchema,
	'tagAssignments.delete.delete': EmptyResponseSchema,
	'projectGroups.list.get': ProjectGroupArraySchema,
	'projectGroups.create.post': ProjectGroupSchema,
	'projectGroups.getById.get': ProjectGroupSchema,
	'projectGroups.update.put': ProjectGroupSchema,
	'projectGroups.delete.delete': EmptyResponseSchema,
	'groupAssignments.list.get': GroupAssignmentArraySchema,
	'groupAssignments.create.post': GroupAssignmentSchema,
	'groupAssignments.getById.get': GroupAssignmentSchema,
	'groupAssignments.delete.delete': EmptyResponseSchema,
	'teamMembers.list.get': TeamMemberArraySchema,
	'teamMembers.create.post': TeamMemberSchema,
	'teamMembers.getById.get': TeamMemberSchema,
	'teamMembers.update.put': TeamMemberSchema,
	'teamMembers.delete.delete': EmptyResponseSchema,
	'users.list.get': z.array(UserSchema),
	'users.create.post': UserSchema,
	'users.getById.get': UserSchema,
	'users.update.put': UserSchema,
	'csv.import.post': z.union([ProjectArraySchema, TaskArraySchema]),
	'businesses.list.get': BusinessArraySchema,
	'businesses.getById.get': BusinessSchema,
	'businessMembers.list.get': BusinessMemberArraySchema,
	'businessMembers.getById.get': BusinessMemberSchema,
	'businessMembers.update.put': BusinessMemberSchema,
} as const;

export type NozbeTeamsEndpointInputs = {
	[K in keyof typeof NozbeTeamsEndpointInputSchemas]: z.infer<
		(typeof NozbeTeamsEndpointInputSchemas)[K]
	>;
};

export type NozbeTeamsEndpointOutputs = {
	[K in keyof typeof NozbeTeamsEndpointOutputSchemas]: z.infer<
		(typeof NozbeTeamsEndpointOutputSchemas)[K]
	>;
};

export type NozbeTeamsEndpointOperation = keyof NozbeTeamsEndpointInputs;
