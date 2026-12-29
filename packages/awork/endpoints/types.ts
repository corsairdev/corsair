import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// What is in here depends on the kind of record.
const map = z.record(z.string(), z.json());

/** The IDs of awork, such as 123e4567-e89b-12d3-a456-426614174000. */
const guid = z.guid(
	'Give an ID of awork, such as 123e4567-e89b-12d3-a456-426614174000',
);
const moment = z.iso.datetime({ offset: true });
const tagColor = z.enum([
	'red',
	'coral',
	'yellow',
	'green',
	'teal',
	'arctic',
	'blue',
	'azure',
	'purple',
	'violet',
]);
// awork does not list the colors of projects. They are names such as purple.
const color = z.string().min(1).max(14);
/** A value for one custom field. Which one fits depends on the kind of the field. */
const fieldValue = z
	.strictObject({
		customFieldDefinitionId: guid,
		textValue: z.string().max(750).optional(),
		numberValue: z.number().optional(),
		booleanValue: z.boolean().optional(),
		dateValue: moment.optional(),
		selectionOptionIdValue: guid.optional(),
		selectionOptionIdsValue: z.array(guid).optional(),
		userIdValue: guid.optional(),
		userIdsValue: z.array(guid).optional(),
		clientIdValue: guid.optional(),
	})
	.refine(
		(field) =>
			Object.values(field).filter((value) => value !== undefined).length === 2,
		'Give each field one value',
	);
// awork sends more fields than these, and they come along. These are the ones to rely on.
const named = z.looseObject({
	id: id,
	name: text.nullish(),
	icon: text.nullish(),
	color: text.nullish(),
	type: text.nullish(),
});
const tag = z.looseObject({
	id: id,
	name: text.nullish(),
	color: text.nullish(),
});
const team = z.looseObject({
	id: id,
	name: text.nullish(),
	icon: text.nullish(),
	color: text.nullish(),
	userIds: z.array(id).nullish(),
	projectIds: z.array(id).nullish(),
});
const contact = z.looseObject({
	id: id,
	type: text.nullish(),
	subType: text.nullish(),
	label: text.nullish(),
	value: text.nullish(),
	addressLine1: text.nullish(),
	addressLine2: text.nullish(),
	zipCode: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	isAddress: flag.nullish(),
});
const person = z.looseObject({
	id: id,
	firstName: text.nullish(),
	lastName: text.nullish(),
	position: text.nullish(),
	language: text.nullish(),
	isArchived: flag.nullish(),
	isDeactivated: flag.nullish(),
	isExternal: flag.nullish(),
	userContactInfos: z.array(contact).nullish(),
	teams: z.array(team).nullish(),
	tags: z.array(tag).nullish(),
	workspace: z
		.looseObject({ id, name: text.nullish(), url: text.nullish() })
		.nullish(),
});
const absence = z.looseObject({
	id: id,
	userId: id.nullish(),
	startOn: text.nullish(),
	endOn: text.nullish(),
	description: text.nullish(),
	isHalfDayOnStart: flag.nullish(),
	isHalfDayOnEnd: flag.nullish(),
});
const status = z.looseObject({
	id: id,
	name: text.nullish(),
	type: text.nullish(),
	order: count.nullish(),
	isArchived: flag.nullish(),
	icon: text.nullish(),
});
/** A person in a project. */
const member = z.looseObject({
	id: id,
	userId: id,
	firstName: text.nullish(),
	lastName: text.nullish(),
	projectRoleId: id.nullish(),
	projectRoleName: text.nullish(),
	isResponsible: flag.nullish(),
	isDeactivated: flag.nullish(),
	isExternal: flag.nullish(),
});
/** A type, role or template to choose from. */
const kind = z.looseObject({
	id: id,
	name: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	isArchived: flag.nullish(),
	isDefault: flag.nullish(),
	projectTypeId: id.nullish(),
	workflowId: id.nullish(),
	members: z.array(member).nullish(),
});
const customField = z.looseObject({
	customFieldDefinitionId: id,
	textValue: text.nullish(),
	numberValue: count.nullish(),
	booleanValue: flag.nullish(),
	dateValue: text.nullish(),
	selectionOptionIdValue: id.nullish(),
	userIdValue: id.nullish(),
	clientIdValue: id.nullish(),
	selectionOptionIdsValue: z.array(id).nullish(),
	userIdsValue: z.array(id).nullish(),
});
const project = z.looseObject({
	id: id,
	name: text.nullish(),
	projectKey: text.nullish(),
	description: text.nullish(),
	isPrivate: flag.nullish(),
	startDate: text.nullish(),
	dueDate: text.nullish(),
	companyId: id.nullish(),
	projectTypeId: id.nullish(),
	projectStatusId: id.nullish(),
	color: text.nullish(),
	timeBudget: count.nullish(),
	plannedDuration: count.nullish(),
	trackedDuration: count.nullish(),
	isBillableByDefault: flag.nullish(),
	deductNonBillableHours: flag.nullish(),
	isRetainer: flag.nullish(),
	isExternal: flag.nullish(),
	tasksCount: count.nullish(),
	tasksDoneCount: count.nullish(),
	createdOn: text.nullish(),
	createdBy: id.nullish(),
	updatedOn: text.nullish(),
	closedOn: text.nullish(),
	projectStatus: named.nullish(),
	projectType: named.nullish(),
	company: named.nullish(),
	members: z.array(member).nullish(),
	teams: z.array(team).nullish(),
	tags: z.array(tag).nullish(),
	customFields: z.array(customField).nullish(),
});
const milestone = z.looseObject({
	id: id,
	name: text.nullish(),
	color: text.nullish(),
	dueDate: text.nullish(),
	projectId: id.nullish(),
});
const taskList = z.looseObject({
	id: id,
	name: text.nullish(),
	order: count.nullish(),
	plannedDuration: count.nullish(),
	totalPlannedDuration: count.nullish(),
	trackedDuration: count.nullish(),
	isArchived: flag.nullish(),
	isHiddenForConnectUsers: flag.nullish(),
});
const task = z.looseObject({
	id: id,
	name: text.nullish(),
	taskIdentifier: text.nullish(),
	description: text.nullish(),
	baseType: text.nullish(),
	isPrio: flag.nullish(),
	startOn: text.nullish(),
	dueOn: text.nullish(),
	plannedDuration: count.nullish(),
	trackedDuration: count.nullish(),
	taskStatusId: id.nullish(),
	typeOfWorkId: id.nullish(),
	projectId: id.nullish(),
	userId: id.nullish(),
	parentId: id.nullish(),
	primaryTaskListId: id.nullish(),
	isSubtask: flag.nullish(),
	numberOfSubtasks: count.nullish(),
	isRecurring: flag.nullish(),
	isExternal: flag.nullish(),
	checklistItemsCount: count.nullish(),
	checklistItemsDoneCount: count.nullish(),
	commentCount: count.nullish(),
	createdOn: text.nullish(),
	createdBy: id.nullish(),
	updatedOn: text.nullish(),
	closedOn: text.nullish(),
	taskStatus: named.nullish(),
	typeOfWork: named.nullish(),
	project: named.nullish(),
	assignees: z
		.array(
			z.looseObject({
				id,
				firstName: text.nullish(),
				lastName: text.nullish(),
				plannedEffort: count.nullish(),
			}),
		)
		.nullish(),
	lists: z.array(named).nullish(),
	tags: z.array(tag).nullish(),
	customFields: z.array(customField).nullish(),
});
const checkItem = z.looseObject({
	id: id,
	name: text.nullish(),
	isDone: flag.nullish(),
	order: count.nullish(),
	taskId: id.nullish(),
});
const dependency = z.looseObject({
	id: id,
	predecessorId: id.nullish(),
	successorId: id.nullish(),
});
const comment = z.looseObject({
	id: id,
	message: text.nullish(),
	plainFormattedMessage: text.nullish(),
	entityId: id.nullish(),
	entityType: text.nullish(),
	userId: id.nullish(),
	inReplyToCommentId: id.nullish(),
	isHiddenForConnectUsers: flag.nullish(),
	createdOn: text.nullish(),
	updatedOn: text.nullish(),
	previews: z.array(text).nullish(),
});
const file = z.looseObject({
	id: id,
	name: text.nullish(),
	fileName: text.nullish(),
	description: text.nullish(),
	mimeType: text.nullish(),
	projectId: id.nullish(),
	taskId: id.nullish(),
	isCommentFile: flag.nullish(),
	externalProvider: text.nullish(),
	externalFileUrl: text.nullish(),
	createdOn: text.nullish(),
	createdBy: id.nullish(),
});
const timeEntry = z.looseObject({
	id: id,
	userId: id.nullish(),
	projectId: id.nullish(),
	taskId: id.nullish(),
	note: text.nullish(),
	startDateUtc: text.nullish(),
	startTimeUtc: text.nullish(),
	endDateUtc: text.nullish(),
	endTimeUtc: text.nullish(),
	timezone: text.nullish(),
	duration: count.nullish(),
	breakDuration: count.nullish(),
	isBillable: flag.nullish(),
	isBilled: flag.nullish(),
	typeOfWorkId: id.nullish(),
	project: named.nullish(),
	task: named.nullish(),
	typeOfWork: named.nullish(),
});
const company = z.looseObject({
	id: id,
	name: text.nullish(),
	description: text.nullish(),
	industry: text.nullish(),
	projectsCount: count.nullish(),
	projectsInProgressCount: count.nullish(),
	isExternal: flag.nullish(),
	companyContactInfos: z.array(contact).nullish(),
	tags: z.array(tag).nullish(),
});
const hits = z
	.looseObject({
		totalCount: count.nullish(),
		hits: z
			.array(
				z.looseObject({
					type: text.nullish(),
					score: count.nullish(),
					entity: map.nullish(),
				}),
			)
			.nullish(),
	})
	.nullish();
/** Whether something is given besides the IDs that say which record it is. */
// Arguments differ per operation, and only whether they are there counts.
const changes = (args: Record<string, unknown>, ids: readonly string[]) =>
	Object.entries(args).some(
		([name, value]) => value !== undefined && !ids.includes(name),
	);
const later = (start: string, end: string) =>
	Date.parse(end) > Date.parse(start);
/** Which subType goes with which type of contact detail. */
const KINDS: Record<string, readonly string[]> = {
	phone: ['central', 'other'],
	email: ['central', 'invoice', 'other'],
	address: ['central', 'invoice', 'other'],
	url: ['primary', 'other'],
	custom: [],
};

export const aworkEndpointInputSchemas = {
	'users.me': z.strictObject({}),
	'users.list': z.strictObject({
		showArchived: z
			.boolean()
			.optional()
			.describe('true adds people who were archived'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'users.get': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
	}),
	'users.getWorkload': z.strictObject({
		userIds: z
			.array(guid)
			.min(1)
			.max(100)
			.describe('The people: IDs from users.list'),
		intervalStart: z.iso
			.datetime({ offset: true })
			.describe('First day of the period'),
		intervalEnd: z.iso
			.datetime({ offset: true })
			.describe('Last day of the period'),
		roughPlanningFrom: z
			.number()
			.int()
			.min(0)
			.max(3650)
			.describe(
				'From how many days after today awork plans roughly instead of day by day',
			),
		timezone: z
			.string()
			.min(1)
			.optional()
			.describe('Time zone the days are counted in, such as Europe/Berlin'),
		ignoreCalendarEvents: z
			.boolean()
			.optional()
			.describe('true leaves calendar events out, which is faster'),
	}),
	'teams.list': z.strictObject({
		includeUserIds: z
			.boolean()
			.optional()
			.describe('true adds the IDs of the people in each team'),
		includeProjectIds: z
			.boolean()
			.optional()
			.describe('true adds the IDs of the projects of each team'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'absences.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.create': z.strictObject({
		name: z.string().min(1).max(1000).describe('Name of the project'),
		description: z
			.string()
			.max(25_000)
			.nullable()
			.optional()
			.describe('What the project is about. Simple HTML is fine'),
		startDate: moment.nullable().optional().describe('First day'),
		dueDate: moment.nullable().optional().describe('Last day'),
		companyId: guid
			.optional()
			.describe('The client: an ID from companies.list'),
		timeBudget: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Time budget in seconds'),
		isBillableByDefault: z
			.boolean()
			.optional()
			.describe('Whether new time entries count as billable'),
		projectTypeId: guid
			.nullable()
			.optional()
			.describe('Project type ID, from projectTypes.list'),
		color: color.nullable().optional().describe('Color of the project'),
		deductNonBillableHours: z
			.boolean()
			.optional()
			.describe('Whether hours that are not billable use up the budget too'),
		isProjectKeyVisible: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the key shows in the app. null takes the setting of the workspace',
			),
		isPrivate: z
			.boolean()
			.optional()
			.describe('true shows the project only to its members and its creator'),
		projectKey: z
			.string()
			.regex(/^[A-Za-z0-9_-]{1,32}$/)
			.optional()
			.describe(
				'Short key for task numbers, new in the workspace. awork makes one from the name if left out',
			),
		projectStatusId: guid
			.optional()
			.describe(
				'Status to begin with. With a workflow it has to be one of the workflow',
			),
		workflowId: guid
			.optional()
			.describe(
				'Workflow to follow, which gives the project its statuses and rules',
			),
	}),
	'projects.createFromTemplate': z
		.strictObject({
			name: z.string().min(1).max(1000).describe('Name of the project'),
			description: z
				.string()
				.max(25_000)
				.nullable()
				.optional()
				.describe('What the project is about. Simple HTML is fine'),
			startDate: moment.nullable().optional().describe('First day'),
			dueDate: moment.nullable().optional().describe('Last day'),
			companyId: guid
				.optional()
				.describe('The client: an ID from companies.list'),
			timeBudget: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Time budget in seconds'),
			isBillableByDefault: z
				.boolean()
				.optional()
				.describe('Whether new time entries count as billable'),
			projectTypeId: guid
				.nullable()
				.optional()
				.describe('Project type ID, from projectTypes.list'),
			color: color.nullable().optional().describe('Color of the project'),
			deductNonBillableHours: z
				.boolean()
				.optional()
				.describe('Whether hours that are not billable use up the budget too'),
			isProjectKeyVisible: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the key shows in the app. null takes the setting of the workspace',
				),
			isPrivate: z
				.boolean()
				.optional()
				.describe('true shows the project only to its members and its creator'),
			projectKey: z
				.string()
				.regex(/^[A-Za-z0-9_-]{1,32}$/)
				.optional()
				.describe(
					'Short key for task numbers, new in the workspace. awork makes one from the name if left out',
				),
			projectTemplateId: guid.describe(
				'Template to start from: an ID from projectTemplates.list',
			),
			projectStatusId: guid
				.optional()
				.describe('Status to begin with. It has to be one of the template'),
			referenceDateType: z
				.enum(['today', 'start', 'end', 'custom'])
				.optional()
				.describe(
					'What the dates of the template count from. The day it is made if left out',
				),
			referenceDateAnchor: z
				.enum(['starts_on_reference_date', 'ends_on_reference_date'])
				.optional()
				.describe('Whether the template starts or ends on that date'),
			customReferenceDate: z.iso
				.date()
				.optional()
				.describe('The date for custom'),
		})
		.refine(
			({ referenceDateType, customReferenceDate }) =>
				(referenceDateType === 'custom') ===
				(customReferenceDate !== undefined),
			'customReferenceDate goes with referenceDateType custom, and only with it',
		),
	'projects.get': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
	}),
	'projects.update': z
		.strictObject({
			projectId: guid.describe('Project ID, from projects.list'),
			name: z.string().min(1).max(1000).optional().describe('The new name'),
			description: z
				.string()
				.max(25_000)
				.nullable()
				.optional()
				.describe('What the project is about. Simple HTML is fine'),
			startDate: moment.nullable().optional().describe('First day'),
			dueDate: moment.nullable().optional().describe('Last day'),
			companyId: guid
				.nullable()
				.optional()
				.describe(
					'The client: an ID from companies.list. null takes the client off the project',
				),
			timeBudget: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Time budget in seconds'),
			isBillableByDefault: z
				.boolean()
				.optional()
				.describe('Whether new time entries count as billable'),
			projectTypeId: guid
				.nullable()
				.optional()
				.describe('Project type ID, from projectTypes.list'),
			color: color.nullable().optional().describe('Color of the project'),
			deductNonBillableHours: z
				.boolean()
				.optional()
				.describe('Whether hours that are not billable use up the budget too'),
			isProjectKeyVisible: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the key shows in the app. null takes the setting of the workspace',
				),
			isPrivate: z
				.boolean()
				.optional()
				.describe(
					'true shows the project only to its members and its creator. awork can delete the time tracked on a public project when it becomes private, so this is refused while the project shows tracked time. Time the connection may not see is not noticed, nor time that someone records at the same moment: nobody should track time on it until this is done',
				),
		})
		.refine(
			(args) => changes(args, ['projectId']),
			'Give at least one value to change',
		),
	'projects.setStatus': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		projectStatusId: guid.describe(
			'Status ID, from projects.listStatuses of this project',
		),
	}),
	'projects.delete': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		deleteTimeTrackings: z
			.boolean()
			.describe(
				'true deletes the tracked time too, also what was invoiced. false keeps it, without its project and task',
			),
	}),
	'projects.listStatuses': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.listTaskStatuses': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.listMembers': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
	}),
	'projects.addMember': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		userId: guid.describe('User ID, from users.list'),
		projectRoleId: guid.describe('Role ID, from projectRoles.list'),
		isResponsible: z
			.boolean()
			.optional()
			.describe(
				'true makes this person responsible for the project. Only one can be',
			),
	}),
	'projects.updateMember': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		userId: guid.describe('User ID, from users.list'),
		projectRoleId: guid.describe('Role ID, from projectRoles.list'),
		isResponsible: z
			.boolean()
			.describe(
				'Whether this person is responsible for the project. Give the current value to keep it, from projects.listMembers',
			),
	}),
	'projects.removeMember': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		userId: guid.describe('User ID, from projects.listMembers'),
	}),
	'projects.listTags': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.addTags': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		tags: z
			.array(
				z.strictObject({
					name: z.string().min(1).max(255),
					color: tagColor.optional(),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'The tags, each with a name and if you like a color: red, coral, yellow, green, teal, arctic, blue, azure, purple or violet',
			),
	}),
	'projects.removeTags': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		names: z
			.array(z.string().min(1).max(255))
			.min(1)
			.max(100)
			.describe('Names of the tags'),
	}),
	'projects.setCustomFields': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		values: z
			.array(fieldValue)
			.min(1)
			.max(100)
			.describe(
				'One entry for each field: customFieldDefinitionId and one value that fits the kind of the field. An empty selectionOptionIdsValue clears a field with several choices',
			),
	}),
	'projects.listComments': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.addComment': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		message: z
			.string()
			.min(1)
			.max(65000)
			.describe(
				'The comment. Simple HTML is fine. ~[userId:...] with an ID from users.list mentions a person',
			),
		inReplyToCommentId: guid.optional().describe('The comment it answers'),
		isHiddenForConnectUsers: z
			.boolean()
			.optional()
			.describe(
				'true hides it from people of other workspaces who work on this through awork Connect',
			),
		previews: z
			.array(z.url({ protocol: /^https$/ }))
			.max(10)
			.optional()
			.describe('Links to show a preview of'),
	}),
	'projects.updateComment': z
		.strictObject({
			projectId: guid.describe('Project ID, from projects.list'),
			commentId: guid.describe('Comment ID, from the list of comments'),
			message: z
				.string()
				.min(1)
				.max(65000)
				.optional()
				.describe(
					'The new text. Simple HTML is fine. ~[userId:...] with an ID from users.list mentions a person',
				),
			isHiddenForConnectUsers: z
				.boolean()
				.optional()
				.describe(
					'true hides it from people of other workspaces who work on this through awork Connect',
				),
		})
		.refine(
			(args) => changes(args, ['projectId', 'commentId']),
			'Give at least one value to change',
		),
	'projects.deleteComment': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		commentId: guid.describe('Comment ID, from the list of comments'),
	}),
	'projects.listFiles': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projects.uploadFile': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		file: FileInputSchema.describe('The file'),
	}),
	'projects.deleteFile': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		fileId: guid.describe(
			'File ID, from projects.listFiles or tasks.listFiles',
		),
	}),
	'projectTypes.list': z.strictObject({
		showArchived: z.boolean().optional().describe('true adds archived ones'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projectRoles.list': z.strictObject({
		includeMembers: z
			.boolean()
			.optional()
			.describe('true adds the people with each role'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'projectTemplates.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'typesOfWork.list': z.strictObject({
		showArchived: z.boolean().optional().describe('true adds archived ones'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'customFields.list': z.strictObject({
		includeLinkedProjectIds: z
			.boolean()
			.optional()
			.describe('true adds the projects each field is used in'),
	}),
	'milestones.list': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
	}),
	'milestones.create': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		name: z.string().min(1).max(255).describe('Name of the milestone'),
		color: z
			.enum(['blue', 'purple', 'red', 'yellow', 'green', 'asphalt'])
			.describe('Color of the milestone'),
		dueDate: moment.describe('When it is due'),
	}),
	'milestones.update': z
		.strictObject({
			projectMilestoneId: guid.describe('Milestone ID, from milestones.list'),
			name: z.string().min(1).max(255).optional().describe('The new name'),
			color: z
				.enum(['blue', 'purple', 'red', 'yellow', 'green', 'asphalt'])
				.optional()
				.describe('Color of the milestone'),
			dueDate: moment.optional().describe('When it is due'),
		})
		.refine(
			(args) => changes(args, ['projectMilestoneId']),
			'Give at least one value to change',
		),
	'milestones.delete': z.strictObject({
		projectMilestoneId: guid.describe('Milestone ID, from milestones.list'),
	}),
	'taskLists.list': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		showArchived: z.boolean().optional().describe('true adds archived lists'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'taskLists.create': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		name: z.string().min(1).max(1000).describe('Name of the list'),
		plannedDuration: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Planned time in seconds'),
		order: z.number().optional().describe('Place among the lists'),
		isHiddenForConnectUsers: z
			.boolean()
			.optional()
			.describe(
				'true hides the tasks of the list from people of other workspaces in awork Connect',
			),
	}),
	'taskLists.get': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		taskListId: guid.describe('Task list ID, from taskLists.list'),
	}),
	'taskLists.update': z
		.strictObject({
			projectId: guid.describe('Project ID, from projects.list'),
			taskListId: guid.describe('Task list ID, from taskLists.list'),
			name: z.string().min(1).max(1000).optional().describe('The new name'),
			plannedDuration: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Planned time in seconds. null clears it'),
			isHiddenForConnectUsers: z
				.boolean()
				.optional()
				.describe(
					'true hides the tasks of the list from people of other workspaces in awork Connect',
				),
		})
		.refine(
			(args) => changes(args, ['projectId', 'taskListId']),
			'Give at least one value to change',
		),
	'taskLists.archive': z
		.strictObject({
			projectId: guid.describe('Project ID, from projects.list'),
			taskListId: guid.describe('Task list ID, from taskLists.list'),
			openTasks: z
				.enum(['done', 'keep', 'move', 'delete'])
				.describe(
					'For tasks that are not done. done: set them to done. keep: take them off the list only. move: put them on another list. delete: delete them',
				),
			moveToTaskListId: guid.optional().describe('The other list, for move'),
			deleteTimeTrackings: z
				.boolean()
				.optional()
				.describe(
					'Needed for delete, and only there. true deletes the time tracked on those tasks too, false keeps it',
				),
		})
		.refine(
			({ openTasks, moveToTaskListId }) =>
				(openTasks === 'move') === (moveToTaskListId !== undefined),
			'moveToTaskListId goes with openTasks move, and only with it',
		)
		.refine(
			({ openTasks, deleteTimeTrackings }) =>
				(openTasks === 'delete') === (deleteTimeTrackings !== undefined),
			'deleteTimeTrackings goes with openTasks delete, which needs it',
		)
		.refine(
			({ taskListId, moveToTaskListId }) =>
				taskListId.toLowerCase() !== moveToTaskListId?.toLowerCase(),
			'moveToTaskListId has to be another list',
		),
	'taskLists.restore': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		taskListId: guid.describe('Task list ID, from taskLists.list'),
	}),
	'taskLists.delete': z
		.strictObject({
			projectId: guid.describe('Project ID, from projects.list'),
			taskListId: guid.describe('Task list ID, from taskLists.list'),
			deleteTasks: z
				.boolean()
				.describe('true deletes the tasks on the list too'),
			deleteTimes: z
				.boolean()
				.optional()
				.describe(
					'Needed when deleteTasks is true. true deletes the time tracked on them too, false keeps it',
				),
		})
		.refine(
			({ deleteTasks, deleteTimes }) =>
				deleteTasks ? deleteTimes !== undefined : !deleteTimes,
			'deleteTimes goes with deleteTasks true, which needs it',
		),
	'taskLists.addTasks': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		taskListId: guid.describe('Task list ID, from taskLists.list'),
		taskIds: z
			.array(guid)
			.min(1)
			.max(1000)
			.describe('Task IDs, from tasks.listByProject'),
	}),
	'taskLists.removeTasks': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		taskListId: guid.describe('Task list ID, from taskLists.list'),
		taskIds: z
			.array(guid)
			.min(1)
			.max(1000)
			.describe('Task IDs, from tasks.listByProject'),
	}),
	'tasks.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.listByProject': z.strictObject({
		projectId: guid.describe('Project ID, from projects.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.listByUser': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
		inProgress: z
			.boolean()
			.optional()
			.describe(
				'false adds tasks of projects that are not running. Only running ones if left out',
			),
		assignedOnFrom: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only tasks assigned on or after this moment'),
		assignedOnTo: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only tasks assigned up to this moment'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.listPrivate': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.get': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
	}),
	'tasks.update': z
		.strictObject({
			taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
			name: z.string().min(1).max(1000).optional().describe('The new name'),
			description: z
				.string()
				.max(25_000)
				.nullable()
				.optional()
				.describe('What there is to do. Simple HTML is fine'),
			isPrio: z.boolean().optional().describe('Whether it is a priority'),
			startOn: moment.nullable().optional().describe('When work starts'),
			dueOn: moment.nullable().optional().describe('When it is due'),
			plannedDuration: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Planned time in seconds'),
			deriveDatesFromSubtasks: z
				.boolean()
				.optional()
				.describe('true lets the dates follow those of the subtasks'),
			primaryTaskListId: guid
				.nullable()
				.optional()
				.describe(
					'The list its planned time counts for. The task has to be on it',
				),
		})
		.refine(
			(args) => changes(args, ['taskId']),
			'Give at least one value to change',
		),
	'tasks.getByKey': z.strictObject({
		taskIdentifier: segment.describe(
			'Key of the project and number of the task',
		),
	}),
	'tasks.create': z
		.strictObject({
			projectId: guid
				.optional()
				.describe(
					'Project ID, from projects.list. Leave it out for a private task',
				),
			name: z.string().min(1).max(1000).describe('Name of the task'),
			description: z
				.string()
				.max(25_000)
				.nullable()
				.optional()
				.describe('What there is to do. Simple HTML is fine'),
			isPrio: z.boolean().optional().describe('Whether it is a priority'),
			startOn: moment.nullable().optional().describe('When work starts'),
			dueOn: moment.nullable().optional().describe('When it is due'),
			plannedDuration: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Planned time in seconds'),
			deriveDatesFromSubtasks: z
				.boolean()
				.optional()
				.describe('true lets the dates follow those of the subtasks'),
			typeOfWorkId: guid
				.optional()
				.describe(
					'Type of work ID, from typesOfWork.list. The first one if left out',
				),
			taskStatusId: guid
				.optional()
				.describe(
					'Status ID, from projects.listTaskStatuses. The first one to do if left out',
				),
			parentId: guid.optional().describe('Makes it a subtask of this task'),
			taskListIds: z
				.array(guid)
				.min(1)
				.max(20)
				.optional()
				.describe('Task lists to put it on, from taskLists.list'),
		})
		.refine(
			({ projectId, taskListIds }) =>
				projectId !== undefined || taskListIds === undefined,
			'taskListIds needs projectId',
		),
	'tasks.copy': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
	}),
	'tasks.delete': z.strictObject({
		taskIds: z.array(guid).min(1).max(1000).describe('Task IDs'),
		deleteTimeTrackings: z
			.boolean()
			.describe(
				'true deletes the tracked time too, also what was invoiced. false keeps it, without its project and task',
			),
	}),
	'tasks.setStatus': z.strictObject({
		taskIds: z.array(guid).min(1).max(1000).describe('Task IDs'),
		statusId: guid.describe('Status ID, from projects.listTaskStatuses'),
	}),
	'tasks.setAssignees': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		userIds: z
			.array(guid)
			.min(0)
			.max(100)
			.describe('Everyone who should be on the task: IDs from users.list'),
	}),
	'tasks.listTags': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.addTags': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		tags: z
			.array(
				z.strictObject({
					name: z.string().min(1).max(255),
					color: tagColor.optional(),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'The tags, each with a name and if you like a color: red, coral, yellow, green, teal, arctic, blue, azure, purple or violet',
			),
	}),
	'tasks.removeTags': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		names: z
			.array(z.string().min(1).max(255))
			.min(1)
			.max(100)
			.describe('Names of the tags'),
	}),
	'tasks.setCustomFields': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		values: z
			.array(fieldValue)
			.min(1)
			.max(100)
			.describe(
				'One entry for each field: customFieldDefinitionId and one value that fits the kind of the field. An empty selectionOptionIdsValue clears a field with several choices',
			),
	}),
	'tasks.listChecklist': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
	}),
	'tasks.addChecklistItem': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		name: z.string().min(1).max(25000).describe('What to do'),
		isDone: z.boolean().optional().describe('Whether it is done already'),
		order: z.number().optional().describe('Place in the list'),
	}),
	'tasks.updateChecklistItem': z
		.strictObject({
			taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
			checklistItemId: guid.describe(
				'Checklist item ID, from tasks.listChecklist',
			),
			isDone: z.boolean().optional().describe('true ticks it off'),
			name: z.string().min(1).max(25000).optional().describe('The new text'),
			order: z.number().optional().describe('Place in the list'),
		})
		.refine(
			(args) => changes(args, ['taskId', 'checklistItemId']),
			'Give at least one value to change',
		),
	'tasks.deleteChecklistItem': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		checklistItemId: guid.describe(
			'Checklist item ID, from tasks.listChecklist',
		),
	}),
	'tasks.listDependencies': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
	}),
	'tasks.addDependency': z
		.strictObject({
			predecessorId: guid.describe('The task that comes first'),
			successorId: guid.describe('The task that comes after it'),
		})
		.refine(
			({ predecessorId, successorId }) =>
				predecessorId.toLowerCase() !== successorId.toLowerCase(),
			'A task cannot come before itself',
		),
	'tasks.removeDependency': z.strictObject({
		taskDependencyId: guid.describe(
			'Dependency ID, from tasks.listDependencies',
		),
	}),
	'tasks.listComments': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.addComment': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		message: z
			.string()
			.min(1)
			.max(65000)
			.describe(
				'The comment. Simple HTML is fine. ~[userId:...] with an ID from users.list mentions a person',
			),
		inReplyToCommentId: guid.optional().describe('The comment it answers'),
		isHiddenForConnectUsers: z
			.boolean()
			.optional()
			.describe(
				'true hides it from people of other workspaces who work on this through awork Connect',
			),
		previews: z
			.array(z.url({ protocol: /^https$/ }))
			.max(10)
			.optional()
			.describe('Links to show a preview of'),
	}),
	'tasks.updateComment': z
		.strictObject({
			taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
			commentId: guid.describe('Comment ID, from the list of comments'),
			message: z
				.string()
				.min(1)
				.max(65000)
				.optional()
				.describe(
					'The new text. Simple HTML is fine. ~[userId:...] with an ID from users.list mentions a person',
				),
			isHiddenForConnectUsers: z
				.boolean()
				.optional()
				.describe(
					'true hides it from people of other workspaces who work on this through awork Connect',
				),
		})
		.refine(
			(args) => changes(args, ['taskId', 'commentId']),
			'Give at least one value to change',
		),
	'tasks.deleteComment': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		commentId: guid.describe('Comment ID, from the list of comments'),
	}),
	'tasks.listFiles': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'tasks.uploadFile': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		file: FileInputSchema.describe('The file'),
	}),
	'tasks.deleteFile': z.strictObject({
		taskId: guid.describe('Task ID, from tasks.list or tasks.listByProject'),
		fileId: guid.describe(
			'File ID, from projects.listFiles or tasks.listFiles',
		),
	}),
	'files.download': z.strictObject({
		fileId: guid.describe(
			'File ID, from projects.listFiles or tasks.listFiles',
		),
	}),
	'files.getPdf': z.strictObject({
		fileId: guid.describe(
			'File ID, from projects.listFiles or tasks.listFiles',
		),
	}),
	'timeEntries.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'timeEntries.create': z
		.strictObject({
			userId: guid.describe(
				'Who worked: an ID from users.list. Another person than yourself needs admin rights',
			),
			typeOfWorkId: guid.describe('Type of work ID, from typesOfWork.list'),
			start: moment.describe('When it began'),
			end: moment.optional().describe('When it ended'),
			duration: z
				.number()
				.int()
				.min(1)
				.max(2_147_483_647)
				.optional()
				.describe('How long, in seconds, in place of end'),
			timezone: z
				.string()
				.min(1)
				.max(100)
				.describe('Time zone of the person, such as Europe/Berlin'),
			isBillable: z.boolean().describe('Whether the client pays for it'),
			isBilled: z
				.boolean()
				.optional()
				.describe('Whether it was invoiced already'),
			projectId: guid.optional().describe('Project ID, from projects.list'),
			taskId: guid.optional().describe('Task ID'),
			note: z.string().min(1).optional().describe('What was done'),
		})
		.refine(
			({ end, duration }) => (end === undefined) !== (duration === undefined),
			'Give either end or duration',
		)
		.refine(
			({ start, end }) => end === undefined || later(start, end),
			'end has to be after start',
		),
	'timeEntries.get': z.strictObject({
		timeEntryId: guid.describe('Time entry ID, from timeEntries.list'),
	}),
	'timeEntries.update': z
		.strictObject({
			timeEntryId: guid.describe('Time entry ID, from timeEntries.list'),
			start: moment.optional().describe('When it began'),
			end: moment.optional().describe('When it ended'),
			duration: z
				.number()
				.int()
				.min(1)
				.max(2_147_483_647)
				.optional()
				.describe('How long, in seconds'),
			note: z
				.string()
				.nullable()
				.optional()
				.describe('What was done. null clears it'),
			projectId: guid
				.nullable()
				.optional()
				.describe(
					'Project ID, from projects.list. null takes it off the project. If the entry has a task, give taskId too',
				),
			taskId: guid
				.nullable()
				.optional()
				.describe(
					'Task ID. null takes it off the task. For a task of another project, give projectId too',
				),
			typeOfWorkId: guid
				.optional()
				.describe('Type of work ID, from typesOfWork.list'),
			userId: guid.optional().describe('Who worked'),
			timezone: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe('Time zone of the person, such as Europe/Berlin'),
			isBillable: z
				.boolean()
				.optional()
				.describe('Whether the client pays for it'),
			isBilled: z
				.boolean()
				.optional()
				.describe(
					'Whether it was invoiced. Needed to change the time, the project or isBillable of an invoiced entry: true if it stays invoiced',
				),
		})
		.refine(
			(args) => changes(args, ['timeEntryId']),
			'Give at least one value to change',
		)
		.refine(
			({ start, end, duration }) =>
				start === undefined || end === undefined || duration === undefined,
			'Give two of start, end and duration at most',
		)
		.refine(
			({ start, end }) =>
				start === undefined || end === undefined || later(start, end),
			'end has to be after start',
		),
	'timeEntries.delete': z.strictObject({
		timeEntryId: guid.describe('Time entry ID, from timeEntries.list'),
	}),
	'timeEntries.setBilled': z.strictObject({
		timeEntryIds: z
			.array(guid)
			.min(1)
			.max(1000)
			.describe('Time entry IDs, from timeEntries.list'),
		isBilled: z.boolean().describe('true for invoiced, false for not invoiced'),
	}),
	'timeEntries.setBillable': z.strictObject({
		timeEntryIds: z
			.array(guid)
			.min(1)
			.max(1000)
			.describe('Time entry IDs, from timeEntries.list'),
		isBillable: z.boolean().describe('true if the client pays for them'),
	}),
	'timer.getLast': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
	}),
	'timer.start': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
		typeOfWorkId: guid.describe('Type of work ID, from typesOfWork.list'),
		timezone: z
			.string()
			.min(1)
			.max(100)
			.describe('Time zone of the person, such as Europe/Berlin'),
		isBillable: z.boolean().describe('Whether the client pays for it'),
		projectId: guid.optional().describe('Project ID, from projects.list'),
		taskId: guid.optional().describe('Task ID'),
		note: z.string().min(1).optional().describe('What is being done'),
	}),
	'timer.stop': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
	}),
	'timer.pause': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
	}),
	'timer.resume': z.strictObject({
		userId: guid.describe('User ID, from users.list. users.me gives your own'),
	}),
	'companies.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'companies.create': z.strictObject({
		name: z.string().min(1).max(1000).describe('Name of the company'),
		description: z
			.string()
			.max(25_000)
			.nullable()
			.optional()
			.describe('About the company'),
		industry: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe('Its industry'),
	}),
	'companies.get': z.strictObject({
		companyId: guid.describe('Company ID, from companies.list'),
	}),
	'companies.update': z
		.strictObject({
			companyId: guid.describe('Company ID, from companies.list'),
			name: z.string().min(1).max(1000).optional().describe('The new name'),
			description: z
				.string()
				.max(25_000)
				.nullable()
				.optional()
				.describe('About the company'),
			industry: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('Its industry'),
		})
		.refine(
			(args) => changes(args, ['companyId']),
			'Give at least one value to change',
		),
	'companies.delete': z
		.strictObject({
			companyId: guid.describe('Company ID, from companies.list'),
			projects: z
				.enum(['keep', 'move', 'deleteButKeepTime', 'deleteAll'])
				.describe(
					'keep: they stay without a client. move: they go to another company. deleteButKeepTime: projects and tasks are deleted, tracked time stays. deleteAll: tracked time is deleted too, also what was invoiced',
				),
			moveToCompanyId: guid.optional().describe('The other company, for move'),
		})
		.refine(
			({ projects, moveToCompanyId }) =>
				(projects === 'move') === (moveToCompanyId !== undefined),
			'moveToCompanyId goes with projects move, and only with it',
		)
		.refine(
			({ companyId, moveToCompanyId }) =>
				companyId.toLowerCase() !== moveToCompanyId?.toLowerCase(),
			'moveToCompanyId has to be another company',
		),
	'companies.listContacts': z.strictObject({
		companyId: guid.describe('Company ID, from companies.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. The first one if left out'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page. 100 if left out'),
		filterby: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Which records, as a filter of awork. Texts stand in single quotes, IDs as guid'...' and dates as datetime'...'",
			),
		orderby: z
			.string()
			.min(1)
			.optional()
			.describe('A field and asc or desc. Several with a comma and no space'),
	}),
	'companies.addContact': z
		.strictObject({
			companyId: guid.describe('Company ID, from companies.list'),
			type: z
				.enum(['phone', 'email', 'address', 'url', 'custom'])
				.describe('What it is. custom needs label and value'),
			subType: z
				.enum(['central', 'invoice', 'primary', 'other'])
				.optional()
				.describe(
					'Which one it is. central, invoice or other for email and address, central or other for phone, primary or other for url',
				),
			value: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe(
					'The number, address of the email or website, or your own text. Not for a postal address',
				),
			addressLine1: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('Street and number'),
			addressLine2: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('Second line'),
			zipCode: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('Postal code'),
			city: z.string().max(100).nullable().optional().describe('City'),
			state: z.string().max(100).nullable().optional().describe('State'),
			country: z
				.string()
				.length(2)
				.nullable()
				.optional()
				.describe('Country code of two letters'),
			label: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('Name of the detail, for custom'),
		})
		.refine(
			({ type, subType }) =>
				subType === undefined
					? type === 'custom'
					: KINDS[type]?.includes(subType),
			'subType does not fit the type',
		)
		.refine(
			({ type, value, label }) =>
				type === 'address' ||
				(Boolean(value) && (type !== 'custom' || Boolean(label))),
			'This type needs a value, and custom a label too',
		)
		.refine(
			({ type, addressLine1, addressLine2, zipCode, city, state, country }) =>
				(type === 'address') ===
				[addressLine1, addressLine2, zipCode, city, state, country].some(
					Boolean,
				),
			'The parts of an address go with the type address, and only with it',
		),
	'companies.updateContact': z
		.strictObject({
			companyId: guid.describe('Company ID, from companies.list'),
			contactInfoId: guid.describe('Contact ID, from companies.listContacts'),
			subType: z
				.enum(['central', 'invoice', 'primary', 'other'])
				.optional()
				.describe(
					'Which one it is. central, invoice or other for email and address, central or other for phone, primary or other for url',
				),
			value: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe(
					'The number, address of the email or website, or your own text. Not for a postal address',
				),
			addressLine1: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('Street and number'),
			addressLine2: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('Second line'),
			zipCode: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('Postal code'),
			city: z.string().max(100).nullable().optional().describe('City'),
			state: z.string().max(100).nullable().optional().describe('State'),
			country: z
				.string()
				.length(2)
				.nullable()
				.optional()
				.describe('Country code of two letters'),
			label: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('Name of the detail, for custom'),
		})
		.refine(
			(args) => changes(args, ['companyId', 'contactInfoId']),
			'Give at least one value to change',
		),
	'companies.deleteContact': z.strictObject({
		companyId: guid.describe('Company ID, from companies.list'),
		contactInfoId: guid.describe('Contact ID, from companies.listContacts'),
	}),
	'search.all': z.strictObject({
		searchTerm: z.string().min(1).max(50).describe('The words to look for'),
		searchTypes: z
			.array(
				z.enum([
					'task',
					'project',
					'user',
					'company',
					'comment',
					'timeentry',
					'timereport',
					'file',
					'document',
					'tasklist',
					'dashboardnote',
				]),
			)
			.min(1)
			.optional()
			.describe('Which kinds to search. All of them if left out'),
		top: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many results in top. 20 if left out'),
		includeClosedAndStuck: z
			.boolean()
			.optional()
			.describe('true adds what is done, closed or stuck'),
	}),
};

export const aworkEndpointOutputSchemas = {
	'users.me': person,
	'users.list': z.array(person),
	'users.get': person,
	'users.getWorkload': z.array(
		z.looseObject({
			userId: id,
			workloads: z
				.array(
					z.looseObject({
						date: text,
						duration: count.nullish(),
						userCapacity: count.nullish(),
						remainingUserCapacity: count.nullish(),
						projects: z.array(map).nullish(),
						tasks: z.array(map).nullish(),
						appointments: z.array(map).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'teams.list': z.array(team),
	'absences.list': z.array(absence),
	'projects.list': z.array(project),
	'projects.create': project,
	'projects.createFromTemplate': project,
	'projects.get': project,
	'projects.update': project,
	'projects.setStatus': z.null(),
	'projects.delete': z.null(),
	'projects.listStatuses': z.array(status),
	'projects.listTaskStatuses': z.array(status),
	'projects.listMembers': z.array(member),
	'projects.addMember': member,
	'projects.updateMember': member,
	'projects.removeMember': z.null(),
	'projects.listTags': z.array(tag),
	'projects.addTags': z.array(tag).min(1),
	'projects.removeTags': z.null(),
	'projects.setCustomFields': z.null(),
	'projects.listComments': z.array(comment),
	'projects.addComment': comment,
	'projects.updateComment': comment,
	'projects.deleteComment': z.null(),
	'projects.listFiles': z.array(file),
	'projects.uploadFile': file,
	'projects.deleteFile': z.null(),
	'projectTypes.list': z.array(kind),
	'projectRoles.list': z.array(kind),
	'projectTemplates.list': z.array(kind),
	'typesOfWork.list': z.array(kind),
	'customFields.list': z.array(
		z.looseObject({
			id,
			name: text.nullish(),
			entity: text.nullish(),
			type: text.nullish(),
			selectionOptions: z
				.array(
					z.looseObject({
						id,
						value: text.nullish(),
						color: text.nullish(),
						order: count.nullish(),
					}),
				)
				.nullish(),
			linkedProjectIds: z.array(id).nullish(),
		}),
	),
	'milestones.list': z.array(milestone),
	'milestones.create': milestone,
	'milestones.update': milestone,
	'milestones.delete': z.null(),
	'taskLists.list': z.array(taskList),
	'taskLists.create': taskList,
	'taskLists.get': taskList,
	'taskLists.update': taskList,
	'taskLists.archive': taskList,
	'taskLists.restore': taskList,
	'taskLists.delete': z.null(),
	'taskLists.addTasks': z
		.array(z.looseObject({ id, order: count.nullish() }))
		.min(1),
	'taskLists.removeTasks': z.null(),
	'tasks.list': z.array(task),
	'tasks.listByProject': z.array(task),
	'tasks.listByUser': z.array(task),
	'tasks.listPrivate': z.array(task),
	'tasks.get': task,
	'tasks.update': task,
	'tasks.getByKey': task,
	'tasks.create': task,
	'tasks.copy': task,
	'tasks.delete': z.null(),
	'tasks.setStatus': z.null(),
	'tasks.setAssignees': z.null(),
	'tasks.listTags': z.array(tag),
	'tasks.addTags': z.array(tag).min(1),
	'tasks.removeTags': z.null(),
	'tasks.setCustomFields': z.null(),
	'tasks.listChecklist': z.array(checkItem),
	'tasks.addChecklistItem': checkItem,
	'tasks.updateChecklistItem': checkItem,
	'tasks.deleteChecklistItem': z.null(),
	'tasks.listDependencies': z.array(dependency),
	'tasks.addDependency': dependency,
	'tasks.removeDependency': z.null(),
	'tasks.listComments': z.array(comment),
	'tasks.addComment': comment,
	'tasks.updateComment': comment,
	'tasks.deleteComment': z.null(),
	'tasks.listFiles': z.array(file),
	'tasks.uploadFile': file,
	'tasks.deleteFile': z.null(),
	'files.download': FileOutputSchema,
	'files.getPdf': FileOutputSchema,
	'timeEntries.list': z.array(timeEntry),
	'timeEntries.create': timeEntry,
	'timeEntries.get': timeEntry,
	'timeEntries.update': timeEntry,
	'timeEntries.delete': z.null(),
	'timeEntries.setBilled': z.looseObject({
		ok: z.looseObject({ ids: z.array(id) }),
	}),
	'timeEntries.setBillable': z.looseObject({
		ok: z.looseObject({ ids: z.array(id) }),
	}),
	'timer.getLast': timeEntry.nullable(),
	'timer.start': timeEntry,
	'timer.stop': timeEntry.nullable(),
	'timer.pause': timeEntry.nullable(),
	'timer.resume': timeEntry.nullable(),
	'companies.list': z.array(company),
	'companies.create': company,
	'companies.get': company,
	'companies.update': company,
	'companies.delete': z.null(),
	'companies.listContacts': z.array(contact),
	'companies.addContact': contact,
	'companies.updateContact': contact,
	'companies.deleteContact': z.null(),
	'search.all': z.looseObject({
		totalCount: count,
		top: z.array(map).nullish(),
		taskHits: hits,
		projectHits: hits,
		userHits: hits,
		companyHits: hits,
		commentHits: hits,
		timeEntriesHits: hits,
		timeReportsHits: hits,
		fileHits: hits,
		documentHits: hits,
		taskListHits: hits,
		dashboardNotesHits: hits,
	}),
};
