import { z } from 'zod';

// Shapes follow the Taskade public API v2 OpenAPI document:
// https://www.taskade.com/api/documentation/v2/json
// Every success reply is `{ ok: true, ... }`. A failure is an HTTP error with
// `{ ok: false, code, message }`, which core turns into an ApiError.

const Id = z.string().min(1);

const Ok = z.literal(true).describe('Always `true` on success.');

const SpaceId = (what: string) => Id.describe(`The workspace ${what}.`);
const ProjectId = Id.describe('The project ID (from `projects.list`).');
const TaskId = Id.describe('The task ID (from `tasks.list`).');

const NameFilterSchema = z
	.object({
		name: z.object({
			operator: z.enum(['contains', 'equals']),
			value: z.string(),
		}),
	})
	.optional()
	.describe('Keep only the items whose name contains or equals `value`.');

const TaskContentTypeSchema = z
	.enum(['text/markdown', 'text/plain'])
	.optional()
	.describe(
		'How Taskade reads `content`. The plugin sends `text/markdown` when it is left out.',
	);

const ProjectSchema = z
	.object({
		id: z.string(),
		name: z.string().optional(),
		icon: z.object({ type: z.literal('emoji'), value: z.string() }).nullish(),
		completed: z.boolean().optional(),
		archived: z.boolean().optional(),
		color: z.string().nullish(),
		tags: z.array(z.string()).optional(),
	})
	.loose();

const ProjectRefSchema = z
	.object({ id: z.string(), name: z.string().optional() })
	.loose()
	.describe('The project ID and name.');

const TaskSchema = z
	.object({
		id: z.string(),
		text: z.string(),
		parentId: z.string().optional(),
		completed: z.boolean(),
		fields: z.record(z.string(), z.unknown()).optional(),
	})
	.loose();

const TaskRefSchema = z
	.object({
		id: z.string(),
		text: z.string().optional(),
		completed: z.boolean().optional(),
	})
	.loose();

const WebhookEventNameSchema = z.enum([
	'task.due',
	'comment.created',
	'task.assigned',
	'project.created',
	'project.assigned',
	'project.joined',
]);

const WebhookRegistrationSchema = z
	.object({
		id: z.string(),
		url: z.string(),
		events: z.array(WebhookEventNameSchema),
		spaceIds: z.array(z.string()),
		createdAt: z.string(),
	})
	.loose();

// ── workspaces ───────────────────────────────────────────────────────────────

const WorkspacesListInputSchema = z.object({
	filterBy: NameFilterSchema,
});
export type WorkspacesListInput = z.infer<typeof WorkspacesListInputSchema>;

const WorkspacesListResponseSchema = z.object({
	ok: Ok,
	items: z
		.array(z.object({ id: z.string(), name: z.string() }).loose())
		.describe('The workspaces, each with its ID and name.'),
});
export type WorkspacesListResponse = z.infer<
	typeof WorkspacesListResponseSchema
>;

// ── projects ─────────────────────────────────────────────────────────────────

const ProjectsListInputSchema = z.object({
	spaceId: SpaceId('to list projects for'),
	completed: z
		.boolean()
		.optional()
		.describe(
			'`false` lists open projects only, `true` completed ones only. Leave it out for both.',
		),
});
export type ProjectsListInput = z.infer<typeof ProjectsListInputSchema>;

const ProjectsListResponseSchema = z.object({
	ok: Ok,
	items: z
		.array(ProjectSchema)
		.describe('The projects of the workspace. Archived projects are left out.'),
});
export type ProjectsListResponse = z.infer<typeof ProjectsListResponseSchema>;

const ProjectsGetInputSchema = z.object({ projectId: ProjectId });
export type ProjectsGetInput = z.infer<typeof ProjectsGetInputSchema>;

const ProjectsGetResponseSchema = z.object({
	ok: Ok,
	item: ProjectSchema.describe('The project.'),
});
export type ProjectsGetResponse = z.infer<typeof ProjectsGetResponseSchema>;

const ProjectsCreateInputSchema = z.object({
	spaceId: SpaceId('to create the project in'),
	content: z.string().describe('Markdown content for the project.'),
	view: z
		.enum(['list', 'table', 'board', 'calendar', 'mindmap'])
		.optional()
		.describe(
			'The view the project opens in. Taskade uses `list` when it is left out.',
		),
});
export type ProjectsCreateInput = z.infer<typeof ProjectsCreateInputSchema>;

const ProjectsCreateResponseSchema = z.object({
	ok: Ok,
	item: ProjectRefSchema,
});
export type ProjectsCreateResponse = z.infer<
	typeof ProjectsCreateResponseSchema
>;

const ProjectIdInputSchema = z.object({ projectId: ProjectId });

export type ProjectsArchiveInput = z.infer<typeof ProjectIdInputSchema>;
export type ProjectsArchiveResponse = z.infer<
	typeof ProjectsCreateResponseSchema
>;
export type ProjectsRestoreInput = z.infer<typeof ProjectIdInputSchema>;
export type ProjectsRestoreResponse = z.infer<
	typeof ProjectsCreateResponseSchema
>;

// ── tasks ────────────────────────────────────────────────────────────────────

const TasksListInputSchema = z
	.object({
		projectId: ProjectId,
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Tasks per page, 1 to 1000. Taskade returns 100 when it is left out.',
			),
		after: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Cursor: the task ID to list after. Do not combine with `before`.',
			),
		before: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Cursor: the task ID to list before. Do not combine with `after`.',
			),
		completed: z
			.boolean()
			.optional()
			.describe(
				'`false` lists open tasks only, `true` completed ones only. Leave it out for both.',
			),
		fields: z
			.boolean()
			.optional()
			.describe(
				"`true` adds each task's custom field values in `fields`, and `fieldIds` to the reply.",
			),
		filter: z
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'Rows to keep, keyed by field name or `text`, for example `{ Value: { $gte: 5000 } }`.',
			),
		taskIds: z
			.array(Id)
			.min(1)
			.max(100)
			.optional()
			.describe('Return only these tasks (1 to 100 IDs).'),
	})
	.refine((input) => !(input.after && input.before), {
		message: 'Pass `after` or `before`, not both',
	});
export type TasksListInput = z.infer<typeof TasksListInputSchema>;

const TasksListResponseSchema = z.object({
	ok: Ok,
	items: z
		.array(TaskSchema)
		.describe('The tasks. A subtask has the `parentId` of its parent.'),
	fieldIds: z
		.record(z.string(), z.string())
		.optional()
		.describe(
			'Field name to field ID. Only when the call sets `fields: true`.',
		),
	hasNextPage: z
		.boolean()
		.optional()
		.describe(
			'True when more tasks follow. Only when the call sets `fields`, `filter` or `taskIds`.',
		),
	nextCursor: z
		.string()
		.nullish()
		.describe(
			'Pass it as `after` for the next page. Only when the call sets `fields`, `filter` or `taskIds`.',
		),
});
export type TasksListResponse = z.infer<typeof TasksListResponseSchema>;

const TaskContent = z.string().max(2000);

/** Custom field values keyed by field name or field ID, for example `{ Status: 'Won' }`. */
const TaskFieldValues = z.record(z.string(), z.unknown()).optional();

const NewTaskAtRootSchema = z.object({
	content: TaskContent,
	contentType: TaskContentTypeSchema,
	/** `beforeend` (the default here) adds the task at the end of the project, `afterbegin` at the top. */
	placement: z.enum(['afterbegin', 'beforeend']).optional(),
	fields: TaskFieldValues,
	// A task with `taskId` belongs to the branch below. Without this line, a
	// relative task with no `placement` passes here and loses its `taskId`.
	taskId: z.never().optional(),
});

const NewTaskNearTaskSchema = z.object({
	content: TaskContent,
	contentType: TaskContentTypeSchema,
	/** An existing task. `placement` puts the new task before, after, or inside it. */
	taskId: Id,
	placement: z.enum(['beforebegin', 'afterbegin', 'beforeend', 'afterend']),
	fields: TaskFieldValues,
});

const TasksCreateInputSchema = z.object({
	projectId: ProjectId,
	tasks: z
		.array(z.union([NewTaskNearTaskSchema, NewTaskAtRootSchema]))
		.min(1)
		.max(20)
		.describe(
			'1 to 20 tasks. Each has `content` (at most 2000 characters). A task with `taskId` goes before, after or inside that task, by `placement`. Any other task goes at the end of the project, or at the top with `placement` set to `afterbegin`.',
		),
});
export type TasksCreateInput = z.infer<typeof TasksCreateInputSchema>;

const TasksCreateResponseSchema = z.object({
	ok: Ok,
	items: z.array(TaskRefSchema).describe('The new tasks.'),
});
export type TasksCreateResponse = z.infer<typeof TasksCreateResponseSchema>;

const TasksUpdateInputSchema = z.object({
	projectId: ProjectId,
	taskId: TaskId,
	content: z
		.string()
		.min(1)
		.max(2000)
		.regex(/^[^\r\n]*$/, 'Task text must be one line')
		.describe('The new text: one line, 1 to 2000 characters.'),
	contentType: TaskContentTypeSchema,
});
export type TasksUpdateInput = z.infer<typeof TasksUpdateInputSchema>;

const TaskItemResponseSchema = z.object({
	ok: Ok,
	item: TaskRefSchema.describe('The task.'),
});
export type TasksUpdateResponse = z.infer<typeof TaskItemResponseSchema>;

const TaskIdInputSchema = z.object({ projectId: ProjectId, taskId: TaskId });

export type TasksCompleteInput = z.infer<typeof TaskIdInputSchema>;

const TasksCompleteResponseSchema = z.object({
	ok: Ok,
	item: TaskRefSchema.extend({
		recurred: z.boolean(),
	}).describe(
		'The task. `recurred` is true when the task repeats: Taskade moved its due date forward instead of checking it off.',
	),
});
export type TasksCompleteResponse = z.infer<typeof TasksCompleteResponseSchema>;

export type TasksUncompleteInput = z.infer<typeof TaskIdInputSchema>;
export type TasksUncompleteResponse = z.infer<typeof TaskItemResponseSchema>;

// ── agents ───────────────────────────────────────────────────────────────────

const AgentsListInputSchema = z.object({
	spaceId: SpaceId('to list agents for'),
	filterBy: NameFilterSchema,
});
export type AgentsListInput = z.infer<typeof AgentsListInputSchema>;

const AgentsListResponseSchema = z.object({
	ok: Ok,
	items: z
		.array(
			z
				.object({
					id: z.string(),
					name: z.string(),
					description: z.string(),
					tools: z.record(z.string(), z.string()),
				})
				.loose(),
		)
		.describe('The agents, each with its ID, name, description and tools.'),
});
export type AgentsListResponse = z.infer<typeof AgentsListResponseSchema>;

const AgentsPromptInputSchema = z.object({
	spaceId: SpaceId('that holds the agent'),
	agentId: Id.describe('The agent ID (from `agents.list`).'),
	prompt: z.string().min(1).describe('The prompt to send to the agent.'),
});
export type AgentsPromptInput = z.infer<typeof AgentsPromptInputSchema>;

const AgentsPromptResponseSchema = z.object({
	ok: Ok,
	summary: z.string().describe("The agent's reply."),
});
export type AgentsPromptResponse = z.infer<typeof AgentsPromptResponseSchema>;

// ── webhooks (registrations) ─────────────────────────────────────────────────

const WebhooksCreateInputSchema = z.object({
	targetUrl: z
		.url({ protocol: /^https$/ })
		.describe(
			'The HTTPS URL that receives the deliveries. It is also the registration ID.',
		),
	events: z
		.array(WebhookEventNameSchema)
		.min(1)
		.describe('The events to send to `targetUrl`.'),
	spaceIds: z
		.array(Id)
		.max(100)
		.optional()
		.describe(
			'The workspaces to receive events from. Empty or left out means all of them.',
		),
});
export type WebhooksCreateInput = z.infer<typeof WebhooksCreateInputSchema>;

const WebhooksCreateResponseSchema = z.object({
	ok: Ok,
	webhook: WebhookRegistrationSchema.describe('The registration.'),
	secret: z
		.string()
		.describe(
			'The signing secret. Taskade shows it once: store it as the webhook secret.',
		),
});
export type WebhooksCreateResponse = z.infer<
	typeof WebhooksCreateResponseSchema
>;

const WebhooksListInputSchema = z.object({});
export type WebhooksListInput = z.infer<typeof WebhooksListInputSchema>;

const WebhooksListResponseSchema = z.object({
	ok: Ok,
	items: z
		.array(WebhookRegistrationSchema)
		.describe('The registrations of the account.'),
});
export type WebhooksListResponse = z.infer<typeof WebhooksListResponseSchema>;

const WebhooksDeleteInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('The registration ID, which is its target URL (not encoded).'),
});
export type WebhooksDeleteInput = z.infer<typeof WebhooksDeleteInputSchema>;

const WebhooksDeleteResponseSchema = z.object({
	ok: Ok,
	deleted: z.boolean().describe('False when no registration had that ID.'),
});
export type WebhooksDeleteResponse = z.infer<
	typeof WebhooksDeleteResponseSchema
>;

// ── maps ─────────────────────────────────────────────────────────────────────

export type TaskadeEndpointInputs = {
	workspacesList: WorkspacesListInput;
	projectsList: ProjectsListInput;
	projectsGet: ProjectsGetInput;
	projectsCreate: ProjectsCreateInput;
	projectsArchive: ProjectsArchiveInput;
	projectsRestore: ProjectsRestoreInput;
	tasksList: TasksListInput;
	tasksCreate: TasksCreateInput;
	tasksUpdate: TasksUpdateInput;
	tasksComplete: TasksCompleteInput;
	tasksUncomplete: TasksUncompleteInput;
	agentsList: AgentsListInput;
	agentsPrompt: AgentsPromptInput;
	webhooksCreate: WebhooksCreateInput;
	webhooksList: WebhooksListInput;
	webhooksDelete: WebhooksDeleteInput;
};

export type TaskadeEndpointOutputs = {
	workspacesList: WorkspacesListResponse;
	projectsList: ProjectsListResponse;
	projectsGet: ProjectsGetResponse;
	projectsCreate: ProjectsCreateResponse;
	projectsArchive: ProjectsArchiveResponse;
	projectsRestore: ProjectsRestoreResponse;
	tasksList: TasksListResponse;
	tasksCreate: TasksCreateResponse;
	tasksUpdate: TasksUpdateResponse;
	tasksComplete: TasksCompleteResponse;
	tasksUncomplete: TasksUncompleteResponse;
	agentsList: AgentsListResponse;
	agentsPrompt: AgentsPromptResponse;
	webhooksCreate: WebhooksCreateResponse;
	webhooksList: WebhooksListResponse;
	webhooksDelete: WebhooksDeleteResponse;
};

export const TaskadeEndpointInputSchemas = {
	workspacesList: WorkspacesListInputSchema,
	projectsList: ProjectsListInputSchema,
	projectsGet: ProjectsGetInputSchema,
	projectsCreate: ProjectsCreateInputSchema,
	projectsArchive: ProjectIdInputSchema,
	projectsRestore: ProjectIdInputSchema,
	tasksList: TasksListInputSchema,
	tasksCreate: TasksCreateInputSchema,
	tasksUpdate: TasksUpdateInputSchema,
	tasksComplete: TaskIdInputSchema,
	tasksUncomplete: TaskIdInputSchema,
	agentsList: AgentsListInputSchema,
	agentsPrompt: AgentsPromptInputSchema,
	webhooksCreate: WebhooksCreateInputSchema,
	webhooksList: WebhooksListInputSchema,
	webhooksDelete: WebhooksDeleteInputSchema,
} as const;

export const TaskadeEndpointOutputSchemas = {
	workspacesList: WorkspacesListResponseSchema,
	projectsList: ProjectsListResponseSchema,
	projectsGet: ProjectsGetResponseSchema,
	projectsCreate: ProjectsCreateResponseSchema,
	projectsArchive: ProjectsCreateResponseSchema,
	projectsRestore: ProjectsCreateResponseSchema,
	tasksList: TasksListResponseSchema,
	tasksCreate: TasksCreateResponseSchema,
	tasksUpdate: TaskItemResponseSchema,
	tasksComplete: TasksCompleteResponseSchema,
	tasksUncomplete: TaskItemResponseSchema,
	agentsList: AgentsListResponseSchema,
	agentsPrompt: AgentsPromptResponseSchema,
	webhooksCreate: WebhooksCreateResponseSchema,
	webhooksList: WebhooksListResponseSchema,
	webhooksDelete: WebhooksDeleteResponseSchema,
} as const;
