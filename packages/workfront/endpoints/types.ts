import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
const guid = z
	.string()
	.regex(
		/^[\w-]{1,64}$/,
		'Use the ID of the record, such as 4c78821c0000d6fa8d5e52f07a1d54d0',
	);
const guids = z.array(guid).min(1).max(100);
// Workfront writes 2027-01-31T09:00:00:000-0700 and takes shorter forms too.
const when = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\d(T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d([.:]\d{3})?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?)?$/,
		'Use a date such as 2027-01-31 or 2027-01-31T09:00:00',
	)
	.refine(exists, 'Use a date that exists');
const text = z.string().nullable();
const amount = z.number().nullable();
// Passwords, keys and the token of a public share link can be named here like any
// other field, so they are refused. owner:password, OR:1:apiKey and password_Mod name
// them too. What follows DE is a custom field, whatever it is called.
const isLogin = (name: string) => {
	const parts = name.split(':');
	const end = parts.indexOf('DE');
	return (end < 0 ? parts : parts.slice(0, end)).some((part) =>
		/^(password|apiKey|sessionID|username|publicToken)(_\w+)?$/i.test(part),
	);
};
const fieldName = z
	.string()
	// A longer one never gets to the pattern.
	.max(200, { abort: true })
	.regex(
		/^(DE:[^,]+|[A-Za-z_]\w*(:\w+)*(:DE:[^,]+|:\*)?|\*)$/,
		'Use a name such as name, owner:name, tasks:* or DE:Region',
	)
	.refine((v) => !isLogin(v), 'Logins are not read here');
const fieldNames = z
	.array(fieldName)
	.min(1)
	.max(200)
	.describe(
		'More fields for each record, such as plannedCompletionDate, owner:name for a linked record, tasks:* for a list in it, or DE:Region for a custom field.',
	);
const filterValue = z.union([
	z.string(),
	z.number(),
	z.boolean(),
	z.array(z.union([z.string(), z.number()])).min(1),
]);
const filters = z
	.record(z.string().min(1), filterValue)
	.refine(
		(v) =>
			!Object.keys(v).some(
				(name) => isLogin(name) || /^(method|updates|action)$/i.test(name),
			),
		'This name is not a field to search by',
	)
	.describe(
		'What to look for, such as {"status":"CUR","name":"launch","name_Mod":"cicontains"}. A name with _Mod says how: eq, ne, gte, lte, lt, in, notin, contains, cicontains (any case), isnull, notnull, or between with _Range for the end. owner:name looks into a linked record, DE:Region into a custom field, and OR:1:status starts another way to match. $$USER.ID is the connected account, which is not a person with a server-to-server credential, and $$TODAY today, as in $$TODAY-7d. Names and values are case-sensitive.',
	);
const direction = z.enum(['asc', 'desc']);
const sort = z
	.array(z.strictObject({ field: fieldName, direction: direction.optional() }))
	.min(1)
	.max(3);
const custom = z
	.record(
		z.string().regex(/^DE:.+/, 'Write DE: before the name of a custom field'),
		z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.array(z.string()),
			z.null(),
		]),
	)
	.refine((v) => Object.keys(v).length > 0, 'Name at least one custom field')
	.describe(
		'Custom form fields by name, such as {"DE:Region":"EMEA"}. The form has to be on the record: categoryID puts it there.',
	);
const linkedTo = z
	.enum([
		'PROJ',
		'TASK',
		'OPTASK',
		'PORT',
		'PRGM',
		'TMPL',
		'DOCU',
		'USER',
		'TSHET',
		'ITRN',
	])
	.describe(
		'The kind of record: PROJ project, TASK task, OPTASK issue, PORT portfolio, PRGM program, TMPL template, DOCU document, TSHET timesheet, ITRN iteration.',
	);
const record = z.looseObject({
	ID: z.string(),
	name: z.string().nullish(),
	objCode: z.string().nullish(),
});
// Adobe does not describe these replies. A bare text is not one of them.
const finished = z
	.looseObject({
		data: z
			.union([z.record(z.string(), z.json()), z.array(z.json())])
			.optional(),
	})
	.nullable();
const made = z.looseObject({
	data: z.union([z.record(z.string(), z.json()), z.array(z.json())]),
});
// Workfront counts hours for the connected account unless somebody is named.
const whose = z
	.union([guid, z.literal('this_connection')])
	.describe(
		'Whose time it is: the ID of a person from users.list. this_connection logs it for the connected account, which is a technical one with a server-to-server credential.',
	);
const file = FileInputSchema.refine(
	(v) => !/^http:/i.test(typeof v === 'string' ? v : 'url' in v ? v.url : ''),
	'Only https links are read',
).describe('The file, or an https link to it. A plain http link is refused.');

const projectsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const projectsGetInput = z.strictObject({
	project_id: guid,
	fields: fieldNames.optional(),
});
const projectsCountInput = z.strictObject({ filters: filters.optional() });
const projectsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: text.optional(),
		priority: z
			.number()
			.int()
			.optional()
			.describe('0 none, 1 low, 2 normal, 3 high, 4 urgent.'),
		condition: z
			.string()
			.min(1)
			.optional()
			.describe('ON on target, AR at risk, IT in trouble.'),
		conditionType: z
			.enum(['PG', 'MN'])
			.optional()
			.describe('PG progress status, MN manual.'),
		plannedStartDate: when.nullable().optional(),
		plannedCompletionDate: when.nullable().optional(),
		ownerID: guid.nullable().optional().describe('The person in charge.'),
		sponsorID: guid.nullable().optional(),
		groupID: guid.nullable().optional(),
		companyID: guid.nullable().optional(),
		portfolioID: guid.nullable().optional(),
		programID: guid.nullable().optional(),
		templateID: guid.nullable().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		approvalProcessID: guid
			.nullable()
			.optional()
			.describe(
				'Everybody in it is asked to approve when its status comes up.',
			),
		milestonePathID: guid.nullable().optional(),
		scheduleID: guid.nullable().optional(),
		scheduleMode: z
			.enum(['S', 'C'])
			.optional()
			.describe('S start date, C completion date.'),
		teamID: guid.nullable().optional(),
		budget: z.number().nullable().optional(),
		fixedCost: z.number().nullable().optional(),
		fixedRevenue: z.number().nullable().optional(),
		URL: text.optional(),
		extRefID: guid.nullable().optional(),
		custom: custom.optional(),
	}),
});
const projectsUpdateInput = z.strictObject({
	project_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			status: z
				.string()
				.min(1)
				.optional()
				.describe(
					'CUR current, ONH on hold, PLN planning, CPL complete, DED dead, REQ requested, APR approved, REJ rejected, IDA idea. Your admin can add others: statuses.list shows them.',
				),
			priority: z
				.number()
				.int()
				.optional()
				.describe('0 none, 1 low, 2 normal, 3 high, 4 urgent.'),
			condition: z
				.string()
				.min(1)
				.optional()
				.describe('ON on target, AR at risk, IT in trouble.'),
			conditionType: z
				.enum(['PG', 'MN'])
				.optional()
				.describe('PG progress status, MN manual.'),
			plannedStartDate: when.nullable().optional(),
			plannedCompletionDate: when.nullable().optional(),
			ownerID: guid.nullable().optional().describe('The person in charge.'),
			sponsorID: guid.nullable().optional(),
			groupID: guid.nullable().optional(),
			companyID: guid.nullable().optional(),
			portfolioID: guid.nullable().optional(),
			programID: guid.nullable().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			approvalProcessID: guid
				.nullable()
				.optional()
				.describe(
					'Everybody in it is asked to approve when its status comes up.',
				),
			milestonePathID: guid.nullable().optional(),
			scheduleID: guid.nullable().optional(),
			scheduleMode: z
				.enum(['S', 'C'])
				.optional()
				.describe('S start date, C completion date.'),
			teamID: guid.nullable().optional(),
			budget: z.number().nullable().optional(),
			fixedCost: z.number().nullable().optional(),
			fixedRevenue: z.number().nullable().optional(),
			URL: text.optional(),
			extRefID: guid.nullable().optional(),
			statusUpdate: text.optional(),
			custom: custom.optional(),
		}),
	),
});
const projectsDeleteInput = z.strictObject({
	project_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const projectsCopyInput = z.strictObject({
	source_id: guid.describe('The project to copy.'),
	body: z.strictObject({ name: z.string().min(1) }),
});
const projectsAttachTemplateInput = z.strictObject({
	project_id: guid,
	templateID: guid,
	parentTaskID: guid.optional().describe('Put them under this task.'),
	predecessorTaskID: guid.optional().describe('They start after this task.'),
	excludeTemplateTaskIDs: guids.optional(),
});
const projectsRecalculateTimelineInput = z.strictObject({ project_id: guid });
const projectsRecalculateFinanceInput = z.strictObject({ project_id: guid });
const projectsApproveInput = z.strictObject({
	project_id: guid,
	auditNote: z
		.string()
		.max(4000)
		.optional()
		.describe('A comment for the others.'),
	sendNoteAsEmail: z.boolean().optional(),
});
const projectsRejectInput = z.strictObject({
	project_id: guid,
	auditNote: z
		.string()
		.max(4000)
		.optional()
		.describe('A comment for the others.'),
	sendNoteAsEmail: z.boolean().optional(),
});
const projectsRecallApprovalInput = z.strictObject({ project_id: guid });
const projectsShareInput = z.strictObject({
	project_id: guid,
	accessorID: guid.describe('The person, team, group, role or company.'),
	accessorObjCode: z
		.enum(['USER', 'TEAMOB', 'GROUP', 'ROLE', 'CMPY'])
		.describe(
			'What accessorID is: USER, TEAMOB for a team, GROUP, ROLE for a job role, CMPY for a company.',
		),
	coreAction: z
		.enum(['VIEW', 'LIMITED_EDIT', 'EDIT', 'DELETE'])
		.describe(
			'VIEW to look, LIMITED_EDIT to contribute, EDIT to manage, DELETE to manage and delete.',
		),
});
const projectsUnshareInput = z.strictObject({
	project_id: guid,
	accessorID: guid.describe('The person, team, group, role or company.'),
	accessorObjCode: z
		.enum(['USER', 'TEAMOB', 'GROUP', 'ROLE', 'CMPY'])
		.describe(
			'What accessorID is: USER, TEAMOB for a team, GROUP, ROLE for a job role, CMPY for a company.',
		),
});
const tasksListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const tasksGetInput = z.strictObject({
	task_id: guid,
	fields: fieldNames.optional(),
});
const tasksCountInput = z.strictObject({ filters: filters.optional() });
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: text.optional(),
		status: z
			.string()
			.min(1)
			.optional()
			.describe(
				'NEW new, INP in progress, CPL complete, CPA complete - pending approval, CPI complete - pending issues. Your admin can add others: statuses.list shows them.',
			),
		priority: z
			.number()
			.int()
			.optional()
			.describe('0 none, 1 low, 2 normal, 3 high, 4 urgent.'),
		condition: z
			.number()
			.int()
			.optional()
			.describe('0 going smoothly, 1 some concerns, 2 major roadblocks.'),
		percentComplete: z.number().nullable().optional(),
		projectID: guid,
		parentID: guid.nullable().optional().describe('The record above this one.'),
		plannedStartDate: when.nullable().optional(),
		plannedCompletionDate: when.nullable().optional(),
		taskConstraint: z
			.enum([
				'FIXT',
				'MSO',
				'MFO',
				'ASAP',
				'ALAP',
				'EAT',
				'LAT',
				'SNLT',
				'SNET',
				'FNLT',
				'FNET',
			])
			.optional()
			.describe(
				'FIXT fixed dates, MSO must start on, MFO must finish on, ASAP as soon as possible, ALAP as late as possible, EAT earliest available time, LAT latest available time, SNLT start no later than, SNET start no earlier than, FNLT finish no later than, FNET finish no earlier than.',
			),
		constraintDate: when.nullable().optional(),
		durationMinutes: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('In working minutes.'),
		durationType: z
			.enum(['W', 'D', 'A', 'S'])
			.optional()
			.describe(
				'W calculated work, D effort driven, A calculated assignment, S simple.',
			),
		durationUnit: z
			.enum(['M', 'H', 'D', 'W', 'T', 'EM', 'EH', 'ED', 'EW', 'ET'])
			.optional()
			.describe(
				'M minutes, H hours, D days, W weeks, T months, EM elapsed minutes, EH elapsed hours, ED elapsed days, EW elapsed weeks, ET elapsed months.',
			),
		workRequired: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Planned effort in minutes.'),
		assignedToID: guid
			.nullable()
			.optional()
			.describe('The person who does it. Workfront tells them.'),
		teamID: guid.nullable().optional(),
		roleID: guid.nullable().optional().describe('The job role.'),
		milestoneID: guid.nullable().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		approvalProcessID: guid
			.nullable()
			.optional()
			.describe(
				'Everybody in it is asked to approve when its status comes up.',
			),
		iterationID: guid.nullable().optional(),
		storyPoints: z.number().nullable().optional(),
		commitDate: when.nullable().optional(),
		extRefID: guid.nullable().optional(),
		custom: custom.optional(),
	}),
});
const tasksUpdateInput = z.strictObject({
	task_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			status: z
				.string()
				.min(1)
				.optional()
				.describe(
					'NEW new, INP in progress, CPL complete, CPA complete - pending approval, CPI complete - pending issues. Your admin can add others: statuses.list shows them.',
				),
			priority: z
				.number()
				.int()
				.optional()
				.describe('0 none, 1 low, 2 normal, 3 high, 4 urgent.'),
			condition: z
				.number()
				.int()
				.optional()
				.describe('0 going smoothly, 1 some concerns, 2 major roadblocks.'),
			percentComplete: z.number().nullable().optional(),
			plannedStartDate: when.nullable().optional(),
			plannedCompletionDate: when.nullable().optional(),
			taskConstraint: z
				.enum([
					'FIXT',
					'MSO',
					'MFO',
					'ASAP',
					'ALAP',
					'EAT',
					'LAT',
					'SNLT',
					'SNET',
					'FNLT',
					'FNET',
				])
				.optional()
				.describe(
					'FIXT fixed dates, MSO must start on, MFO must finish on, ASAP as soon as possible, ALAP as late as possible, EAT earliest available time, LAT latest available time, SNLT start no later than, SNET start no earlier than, FNLT finish no later than, FNET finish no earlier than.',
				),
			constraintDate: when.nullable().optional(),
			durationMinutes: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('In working minutes.'),
			durationType: z
				.enum(['W', 'D', 'A', 'S'])
				.optional()
				.describe(
					'W calculated work, D effort driven, A calculated assignment, S simple.',
				),
			durationUnit: z
				.enum(['M', 'H', 'D', 'W', 'T', 'EM', 'EH', 'ED', 'EW', 'ET'])
				.optional()
				.describe(
					'M minutes, H hours, D days, W weeks, T months, EM elapsed minutes, EH elapsed hours, ED elapsed days, EW elapsed weeks, ET elapsed months.',
				),
			workRequired: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Planned effort in minutes.'),
			assignedToID: guid
				.nullable()
				.optional()
				.describe('The person who does it. Workfront tells them.'),
			teamID: guid.nullable().optional(),
			roleID: guid.nullable().optional().describe('The job role.'),
			milestoneID: guid.nullable().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			approvalProcessID: guid
				.nullable()
				.optional()
				.describe(
					'Everybody in it is asked to approve when its status comes up.',
				),
			iterationID: guid.nullable().optional(),
			storyPoints: z.number().nullable().optional(),
			commitDate: when.nullable().optional(),
			extRefID: guid.nullable().optional(),
			statusUpdate: text.optional(),
			custom: custom.optional(),
		}),
	),
});
const tasksDeleteInput = z.strictObject({
	task_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const issuesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const issuesGetInput = z.strictObject({
	issue_id: guid,
	fields: fieldNames.optional(),
});
const issuesCountInput = z.strictObject({ filters: filters.optional() });
const issuesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: text.optional(),
		status: z
			.string()
			.min(1)
			.optional()
			.describe(
				"NEW new, INP in progress, AWF awaiting feedback, ONH on hold, ROP reopened, CND cannot duplicate, WTR won't resolve, RLV resolved, VCP verified complete, CLS closed. Your admin can add others: statuses.list shows them.",
			),
		priority: z
			.number()
			.int()
			.optional()
			.describe('0 none, 1 low, 2 normal, 3 high, 4 urgent.'),
		severity: z
			.number()
			.int()
			.optional()
			.describe(
				'1 cosmetic, 2 causes confusion, 3 bug with workaround, 4 bug with no workaround, 5 fatal error.',
			),
		condition: z
			.number()
			.int()
			.optional()
			.describe('0 going smoothly, 1 some concerns, 2 major roadblocks.'),
		opTaskType: z
			.string()
			.min(1)
			.optional()
			.describe('ISU issue, BUG bug report, CHO change order, REQ request.'),
		projectID: guid,
		queueTopicID: guid.nullable().optional(),
		plannedStartDate: when.nullable().optional(),
		plannedCompletionDate: when.nullable().optional(),
		assignedToID: guid
			.nullable()
			.optional()
			.describe('The person who does it. Workfront tells them.'),
		teamID: guid.nullable().optional(),
		roleID: guid.nullable().optional().describe('The job role.'),
		ownerID: guid.nullable().optional().describe('The person in charge.'),
		sourceTaskID: guid.nullable().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		approvalProcessID: guid
			.nullable()
			.optional()
			.describe(
				'Everybody in it is asked to approve when its status comes up.',
			),
		workRequired: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Planned effort in minutes.'),
		storyPoints: z.number().nullable().optional(),
		iterationID: guid.nullable().optional(),
		commitDate: when.nullable().optional(),
		extRefID: guid.nullable().optional(),
		custom: custom.optional(),
	}),
});
const issuesUpdateInput = z.strictObject({
	issue_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			status: z
				.string()
				.min(1)
				.optional()
				.describe(
					"NEW new, INP in progress, AWF awaiting feedback, ONH on hold, ROP reopened, CND cannot duplicate, WTR won't resolve, RLV resolved, VCP verified complete, CLS closed. Your admin can add others: statuses.list shows them.",
				),
			priority: z
				.number()
				.int()
				.optional()
				.describe('0 none, 1 low, 2 normal, 3 high, 4 urgent.'),
			severity: z
				.number()
				.int()
				.optional()
				.describe(
					'1 cosmetic, 2 causes confusion, 3 bug with workaround, 4 bug with no workaround, 5 fatal error.',
				),
			condition: z
				.number()
				.int()
				.optional()
				.describe('0 going smoothly, 1 some concerns, 2 major roadblocks.'),
			opTaskType: z
				.string()
				.min(1)
				.optional()
				.describe('ISU issue, BUG bug report, CHO change order, REQ request.'),
			queueTopicID: guid.nullable().optional(),
			plannedStartDate: when.nullable().optional(),
			plannedCompletionDate: when.nullable().optional(),
			assignedToID: guid
				.nullable()
				.optional()
				.describe('The person who does it. Workfront tells them.'),
			teamID: guid.nullable().optional(),
			roleID: guid.nullable().optional().describe('The job role.'),
			ownerID: guid.nullable().optional().describe('The person in charge.'),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			approvalProcessID: guid
				.nullable()
				.optional()
				.describe(
					'Everybody in it is asked to approve when its status comes up.',
				),
			workRequired: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Planned effort in minutes.'),
			storyPoints: z.number().nullable().optional(),
			iterationID: guid.nullable().optional(),
			commitDate: when.nullable().optional(),
			extRefID: guid.nullable().optional(),
			statusUpdate: text.optional(),
			custom: custom.optional(),
		}),
	),
});
const issuesDeleteInput = z.strictObject({
	issue_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const tasksAssignInput = z
	.strictObject({
		task_id: guid,
		userIDs: guids.optional(),
		roleIDs: guids.optional(),
		teamID: guid.optional(),
	})
	.refine(
		(v) => [v.userIDs, v.roleIDs, v.teamID].some((x) => x !== undefined),
		{ path: ['userIDs'], message: 'Name people, job roles or a team' },
	);
const tasksUnassignInput = z.strictObject({ task_id: guid, userID: guid });
const tasksMarkDoneInput = z.strictObject({
	task_id: guid,
	status: z
		.string()
		.min(1)
		.optional()
		.describe('The status it gets, such as CPL.'),
});
const tasksMarkNotDoneInput = z.strictObject({
	task_id: guid,
	assignmentID: guid,
});
const tasksAcceptWorkInput = z.strictObject({
	task_id: guid,
	status: z
		.string()
		.min(1)
		.optional()
		.describe('The status it gets, such as INP.'),
});
const tasksReplyToAssignmentInput = z.strictObject({
	task_id: guid,
	noteText: z.string().min(1).max(4000),
	commitDate: when,
});
const tasksMoveInput = z.strictObject({
	task_id: guid,
	projectID: guid,
	parentID: guid.optional().describe('Put it under this task.'),
});
const tasksCopyManyInput = z.strictObject({
	taskIDs: guids,
	projectID: guid,
	parentID: guid.optional(),
});
const tasksApproveInput = z.strictObject({
	task_id: guid,
	auditNote: z
		.string()
		.max(4000)
		.optional()
		.describe('A comment for the others.'),
	sendNoteAsEmail: z.boolean().optional(),
});
const tasksRejectInput = z.strictObject({
	task_id: guid,
	auditNote: z
		.string()
		.max(4000)
		.optional()
		.describe('A comment for the others.'),
	sendNoteAsEmail: z.boolean().optional(),
});
const tasksRecallApprovalInput = z.strictObject({ task_id: guid });
const tasksShareInput = z.strictObject({
	task_id: guid,
	accessorID: guid.describe('The person, team, group, role or company.'),
	accessorObjCode: z
		.enum(['USER', 'TEAMOB', 'GROUP', 'ROLE', 'CMPY'])
		.describe(
			'What accessorID is: USER, TEAMOB for a team, GROUP, ROLE for a job role, CMPY for a company.',
		),
	coreAction: z
		.enum(['VIEW', 'LIMITED_EDIT', 'EDIT', 'DELETE'])
		.describe(
			'VIEW to look, LIMITED_EDIT to contribute, EDIT to manage, DELETE to manage and delete.',
		),
});
const tasksUnshareInput = z.strictObject({
	task_id: guid,
	accessorID: guid.describe('The person, team, group, role or company.'),
	accessorObjCode: z
		.enum(['USER', 'TEAMOB', 'GROUP', 'ROLE', 'CMPY'])
		.describe(
			'What accessorID is: USER, TEAMOB for a team, GROUP, ROLE for a job role, CMPY for a company.',
		),
});
const issuesAssignInput = z
	.strictObject({
		issue_id: guid,
		userIDs: guids.optional(),
		roleIDs: guids.optional(),
		teamID: guid.optional(),
	})
	.refine(
		(v) => [v.userIDs, v.roleIDs, v.teamID].some((x) => x !== undefined),
		{ path: ['userIDs'], message: 'Name people, job roles or a team' },
	);
const issuesUnassignInput = z.strictObject({ issue_id: guid, userID: guid });
const issuesMarkDoneInput = z.strictObject({
	issue_id: guid,
	status: z
		.string()
		.min(1)
		.optional()
		.describe('The status it gets, such as CPL.'),
});
const issuesMarkNotDoneInput = z.strictObject({
	issue_id: guid,
	assignmentID: guid,
});
const issuesAcceptWorkInput = z.strictObject({
	issue_id: guid,
	status: z
		.string()
		.min(1)
		.optional()
		.describe('The status it gets, such as INP.'),
});
const issuesReplyToAssignmentInput = z.strictObject({
	issue_id: guid,
	noteText: z.string().min(1).max(4000),
	commitDate: when,
});
const issuesMoveInput = z.strictObject({ issue_id: guid, projectID: guid });
const issuesCopyInput = z.strictObject({
	opTaskID: guid.describe('The issue to copy.'),
	name: z.string().min(1).optional(),
	projectID: guid.optional(),
	options: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'What to leave out, added up: 2 assignments, 4 progress, 128 documents, 65536 comments, 524288 permissions, 1048576 custom fields.',
		),
});
const issuesApproveInput = z.strictObject({
	issue_id: guid,
	auditNote: z
		.string()
		.max(4000)
		.optional()
		.describe('A comment for the others.'),
	sendNoteAsEmail: z.boolean().optional(),
});
const issuesRejectInput = z.strictObject({
	issue_id: guid,
	auditNote: z
		.string()
		.max(4000)
		.optional()
		.describe('A comment for the others.'),
	sendNoteAsEmail: z.boolean().optional(),
});
const issuesRecallApprovalInput = z.strictObject({ issue_id: guid });
const issuesShareInput = z.strictObject({
	issue_id: guid,
	accessorID: guid.describe('The person, team, group, role or company.'),
	accessorObjCode: z
		.enum(['USER', 'TEAMOB', 'GROUP', 'ROLE', 'CMPY'])
		.describe(
			'What accessorID is: USER, TEAMOB for a team, GROUP, ROLE for a job role, CMPY for a company.',
		),
	coreAction: z
		.enum(['VIEW', 'LIMITED_EDIT', 'EDIT', 'DELETE'])
		.describe(
			'VIEW to look, LIMITED_EDIT to contribute, EDIT to manage, DELETE to manage and delete.',
		),
});
const issuesUnshareInput = z.strictObject({
	issue_id: guid,
	accessorID: guid.describe('The person, team, group, role or company.'),
	accessorObjCode: z
		.enum(['USER', 'TEAMOB', 'GROUP', 'ROLE', 'CMPY'])
		.describe(
			'What accessorID is: USER, TEAMOB for a team, GROUP, ROLE for a job role, CMPY for a company.',
		),
});
const issuesConvertToTaskInput = z.strictObject({
	issue_id: guid,
	task: z.strictObject({
		name: z.string().min(1),
		projectID: guid,
		parentID: guid.optional(),
		assignedToID: guid.optional(),
	}),
	copyCategories: z
		.boolean()
		.optional()
		.describe('Take the custom forms along.'),
});
const issuesConvertToProjectInput = z.strictObject({
	issue_id: guid,
	project: z.strictObject({
		name: z.string().min(1),
		templateID: guid.optional(),
		ownerID: guid.optional(),
		groupID: guid.optional(),
		portfolioID: guid.optional(),
	}),
	copyCategories: z
		.boolean()
		.optional()
		.describe('Take the custom forms along.'),
});
const assignmentsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const assignmentsGetInput = z.strictObject({
	assignment_id: guid,
	fields: fieldNames.optional(),
});
const assignmentsCreateInput = z.strictObject({
	body: z
		.strictObject({
			taskID: guid.nullable().optional(),
			opTaskID: guid.nullable().optional(),
			assignedToID: guid
				.nullable()
				.optional()
				.describe('The person who does it. Workfront tells them.'),
			roleID: guid.nullable().optional().describe('The job role.'),
			teamID: guid.nullable().optional(),
			assignmentPercent: z.number().nullable().optional(),
			workRequired: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Planned effort in minutes.'),
			isPrimary: z.boolean().optional(),
		})
		.refine((v) => (v.taskID == null) !== (v.opTaskID == null), {
			path: ['taskID'],
			message: 'Give taskID, or opTaskID for an issue',
		})
		.refine(
			(v) => [v.assignedToID, v.roleID, v.teamID].some((x) => x != null),
			{
				path: ['assignedToID'],
				message: 'Name a person, a job role or a team',
			},
		),
});
const assignmentsUpdateInput = z.strictObject({
	assignment_id: guid,
	body: some(
		z.strictObject({
			assignedToID: guid
				.nullable()
				.optional()
				.describe('The person who does it. Workfront tells them.'),
			roleID: guid.nullable().optional().describe('The job role.'),
			teamID: guid.nullable().optional(),
			assignmentPercent: z.number().nullable().optional(),
			workRequired: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Planned effort in minutes.'),
			isPrimary: z.boolean().optional(),
		}),
	),
});
const assignmentsDeleteInput = z.strictObject({
	assignment_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const commentsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const commentsGetInput = z.strictObject({
	comment_id: guid,
	fields: fieldNames.optional(),
});
const commentsCreateInput = z.strictObject({
	body: z.strictObject({
		noteText: z.string().min(1),
		noteObjCode: linkedTo,
		objID: guid,
		parentNoteID: guid.nullable().optional(),
		isPrivate: z
			.boolean()
			.optional()
			.describe('Only people in the own company see it.'),
		subject: text.optional(),
	}),
});
const commentsUpdateInput = z.strictObject({
	comment_id: guid,
	body: some(z.strictObject({ noteText: text.optional() })),
});
const commentsDeleteInput = z.strictObject({
	comment_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const commentsLikeInput = z.strictObject({ comment_id: guid });
const commentsUnlikeInput = z.strictObject({ comment_id: guid });
const hoursListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const hoursGetInput = z.strictObject({
	hour_id: guid,
	fields: fieldNames.optional(),
});
const hoursCountInput = z.strictObject({ filters: filters.optional() });
const hoursCreateInput = z.strictObject({
	body: z
		.strictObject({
			hours: z.number(),
			entryDate: when,
			description: text.optional(),
			hourTypeID: guid.nullable().optional(),
			projectID: guid.nullable().optional(),
			taskID: guid.nullable().optional(),
			opTaskID: guid.nullable().optional(),
			ownerID: whose,
			roleID: guid.nullable().optional().describe('The job role.'),
			timesheetID: guid.nullable().optional(),
			custom: custom.optional(),
		})
		.refine(
			(v) =>
				[v.projectID, v.taskID, v.opTaskID, v.hourTypeID].some(
					(x) => x != null,
				),
			{
				path: ['taskID'],
				message:
					'Say what the time was for: taskID, opTaskID, projectID or hourTypeID',
			},
		),
});
const hoursUpdateInput = z.strictObject({
	hour_id: guid,
	body: some(
		z.strictObject({
			hours: z.number().nullable().optional(),
			entryDate: when.nullable().optional(),
			description: text.optional(),
			hourTypeID: guid.nullable().optional(),
			roleID: guid.nullable().optional().describe('The job role.'),
			custom: custom.optional(),
		}),
	),
});
const hoursDeleteInput = z.strictObject({
	hour_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const hoursApproveInput = z.strictObject({ hourID: guid });
const hoursUnapproveInput = z.strictObject({
	hourID: guid,
	comment: z.string().min(1).max(2000),
});
const timesheetsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const timesheetsGetInput = z.strictObject({
	timesheet_id: guid,
	fields: fieldNames.optional(),
});
const timesheetsUpdateInput = z.strictObject({
	timesheet_id: guid,
	body: some(
		z.strictObject({
			status: z
				.enum(['O', 'S', 'R', 'C'])
				.optional()
				.describe('O open, S submitted, R rejected, C closed.'),
		}),
	),
});
const hoursSummarizeInput = z.strictObject({
	filters: filters.optional(),
	group_by: z
		.array(fieldName)
		.min(1)
		.max(3)
		.describe('Fields to group by, from the outside in, such as project:name.'),
	sum: z
		.array(fieldName)
		.min(1)
		.max(5)
		.describe('Number fields to add up, such as hours.'),
	rollup: z.boolean().optional().describe('Also give a total for each level.'),
});
const tasksSummarizeInput = z.strictObject({
	filters: filters.optional(),
	group_by: z
		.array(fieldName)
		.min(1)
		.max(3)
		.describe('Fields to group by, from the outside in, such as project:name.'),
	sum: z
		.array(fieldName)
		.min(1)
		.max(5)
		.describe('Number fields to add up, such as workRequired.'),
	rollup: z.boolean().optional().describe('Also give a total for each level.'),
});
const expensesSummarizeInput = z.strictObject({
	filters: filters.optional(),
	group_by: z
		.array(fieldName)
		.min(1)
		.max(3)
		.describe(
			'Fields to group by, from the outside in, such as expenseType:name.',
		),
	sum: z
		.array(fieldName)
		.min(1)
		.max(5)
		.describe('Number fields to add up, such as actualAmount.'),
	rollup: z.boolean().optional().describe('Also give a total for each level.'),
});
const documentsUploadFileInput = z.strictObject({
	body: z.strictObject({ uploadedFile: file }),
});
const documentsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const documentsGetInput = z.strictObject({
	document_id: guid,
	fields: fieldNames.optional(),
});
const documentsUpdateInput = z.strictObject({
	document_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			isPrivate: z
				.boolean()
				.optional()
				.describe('Only people in the own company see it.'),
			custom: custom.optional(),
		}),
	),
});
const documentsDeleteInput = z.strictObject({
	document_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const documentsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		handle: z.string().min(1).describe('From documents.uploadFile.'),
		docObjCode: linkedTo,
		objID: guid,
		currentVersion: z.strictObject({
			version: z.string().min(1).max(20).describe('Such as 1 or v1.0.'),
			fileName: z.string().min(1),
		}),
		description: text.optional(),
	}),
});
const documentsAddVersionInput = z.strictObject({
	body: z.strictObject({
		documentID: guid,
		handle: z.string().min(1).describe('From documents.uploadFile.'),
		fileName: z.string().min(1),
		version: z.string().min(1).max(20),
	}),
});
const documentsListVersionsInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const documentsMoveToFolderInput = z.strictObject({
	documentIDs: guids,
	folderID: guid,
});
const documentsCheckOutInput = z.strictObject({ documentIDs: guids });
const documentsCheckInInput = z.strictObject({ documentIDs: guids });
const documentFoldersListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const documentFoldersGetInput = z.strictObject({
	folder_id: guid,
	fields: fieldNames.optional(),
});
const documentFoldersCreateInput = z.strictObject({
	body: z
		.strictObject({
			name: z.string().min(1),
			parentID: guid
				.nullable()
				.optional()
				.describe('The record above this one.'),
			projectID: guid.nullable().optional(),
			taskID: guid.nullable().optional(),
			issueID: guid.nullable().optional(),
			portfolioID: guid.nullable().optional(),
			programID: guid.nullable().optional(),
			templateID: guid.nullable().optional(),
			iterationID: guid.nullable().optional(),
		})
		.refine(
			(v) =>
				Object.entries(v).some(
					([name, value]) => name !== 'name' && value != null,
				),
			{
				path: ['projectID'],
				message: 'Say where the folder goes, such as projectID',
			},
		),
});
const documentFoldersUpdateInput = z.strictObject({
	folder_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			parentID: guid
				.nullable()
				.optional()
				.describe('The record above this one.'),
		}),
	),
});
const documentFoldersDeleteInput = z.strictObject({
	folder_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const portfoliosListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const portfoliosGetInput = z.strictObject({
	portfolio_id: guid,
	fields: fieldNames.optional(),
});
const portfoliosCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: text.optional(),
		ownerID: guid.nullable().optional().describe('The person in charge.'),
		groupID: guid.nullable().optional(),
		budget: z.number().nullable().optional(),
		isActive: z.boolean().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		custom: custom.optional(),
	}),
});
const portfoliosUpdateInput = z.strictObject({
	portfolio_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			ownerID: guid.nullable().optional().describe('The person in charge.'),
			groupID: guid.nullable().optional(),
			budget: z.number().nullable().optional(),
			isActive: z.boolean().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			custom: custom.optional(),
		}),
	),
});
const portfoliosDeleteInput = z.strictObject({
	portfolio_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const programsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const programsGetInput = z.strictObject({
	program_id: guid,
	fields: fieldNames.optional(),
});
const programsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: text.optional(),
		portfolioID: guid,
		ownerID: guid.nullable().optional().describe('The person in charge.'),
		groupID: guid.nullable().optional(),
		isActive: z.boolean().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		custom: custom.optional(),
	}),
});
const programsUpdateInput = z.strictObject({
	program_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			ownerID: guid.nullable().optional().describe('The person in charge.'),
			groupID: guid.nullable().optional(),
			isActive: z.boolean().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			custom: custom.optional(),
		}),
	),
});
const programsDeleteInput = z.strictObject({
	program_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const templatesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const templatesGetInput = z.strictObject({
	template_id: guid,
	fields: fieldNames.optional(),
});
const milestonePathsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const milestonePathsGetInput = z.strictObject({
	milestone_path_id: guid,
	fields: fieldNames.optional(),
});
const risksListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const risksGetInput = z.strictObject({
	risk_id: guid,
	fields: fieldNames.optional(),
});
const risksCreateInput = z.strictObject({
	body: z.strictObject({
		projectID: guid,
		description: z.string().min(1),
		probability: z.number().nullable().optional(),
		estimatedEffect: z.number().nullable().optional(),
		mitigationCost: z.number().nullable().optional(),
		mitigationDescription: text.optional(),
		riskTypeID: guid.nullable().optional(),
		status: z
			.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
			.optional()
			.describe('0 identified, 1 avoided, 2 mitigated, 3 occurred.'),
	}),
});
const risksUpdateInput = z.strictObject({
	risk_id: guid,
	body: some(
		z.strictObject({
			description: text.optional(),
			probability: z.number().nullable().optional(),
			estimatedEffect: z.number().nullable().optional(),
			mitigationCost: z.number().nullable().optional(),
			mitigationDescription: text.optional(),
			riskTypeID: guid.nullable().optional(),
			status: z
				.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe('0 identified, 1 avoided, 2 mitigated, 3 occurred.'),
		}),
	),
});
const risksDeleteInput = z.strictObject({
	risk_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const expensesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const expensesGetInput = z.strictObject({
	expense_id: guid,
	fields: fieldNames.optional(),
});
const expensesCreateInput = z.strictObject({
	body: z.strictObject({
		description: text.optional(),
		expenseTypeID: guid,
		projectID: guid.nullable().optional(),
		taskID: guid.nullable().optional(),
		plannedAmount: z.number().nullable().optional(),
		actualAmount: z.number().nullable().optional(),
		plannedDate: when.nullable().optional(),
		effectiveDate: when.nullable().optional(),
		isBillable: z.boolean().optional(),
		isReimbursable: z.boolean().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		custom: custom.optional(),
	}),
});
const expensesUpdateInput = z.strictObject({
	expense_id: guid,
	body: some(
		z.strictObject({
			description: text.optional(),
			expenseTypeID: guid.nullable().optional(),
			plannedAmount: z.number().nullable().optional(),
			actualAmount: z.number().nullable().optional(),
			plannedDate: when.nullable().optional(),
			effectiveDate: when.nullable().optional(),
			isBillable: z.boolean().optional(),
			isReimbursable: z.boolean().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			custom: custom.optional(),
		}),
	),
});
const expensesDeleteInput = z.strictObject({
	expense_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const expensesListTypesInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const hoursListTypesInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const baselinesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const baselinesCreateInput = z.strictObject({
	body: z.strictObject({ projectID: guid, name: z.string().min(1) }),
});
const iterationsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const iterationsGetInput = z.strictObject({
	iteration_id: guid,
	fields: fieldNames.optional(),
});
const iterationsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		goal: text.optional(),
		teamID: guid,
		startDate: when,
		endDate: when,
		capacity: z.number().nullable().optional(),
		focusFactor: z.number().nullable().optional(),
		status: z
			.enum(['NEW', 'INP', 'CPL'])
			.optional()
			.describe('NEW new, INP in progress, CPL complete.'),
	}),
});
const iterationsUpdateInput = z.strictObject({
	iteration_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			goal: text.optional(),
			startDate: when.nullable().optional(),
			endDate: when.nullable().optional(),
			capacity: z.number().nullable().optional(),
			focusFactor: z.number().nullable().optional(),
			status: z
				.enum(['NEW', 'INP', 'CPL'])
				.optional()
				.describe('NEW new, INP in progress, CPL complete.'),
		}),
	),
});
const iterationsDeleteInput = z.strictObject({
	iteration_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const iterationsAddStoriesInput = z.strictObject({
	iterationID: guid,
	teamID: guid,
	storyIDs: guids,
});
const iterationsAddIssuesInput = z.strictObject({
	iterationID: guid,
	teamID: guid,
	issueIDs: guids,
});
const usersListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const usersGetInput = z.strictObject({
	user_id: guid,
	fields: fieldNames.optional(),
});
const usersGetMeInput = z.strictObject({ fields: fieldNames.optional() });
const usersUpdateInput = z.strictObject({
	user_id: guid,
	body: some(
		z.strictObject({
			title: text.optional(),
			managerID: guid.nullable().optional(),
			homeTeamID: guid.nullable().optional(),
			homeGroupID: guid.nullable().optional(),
			companyID: guid.nullable().optional(),
			roleID: guid.nullable().optional().describe('The job role.'),
			phoneNumber: text.optional(),
			mobilePhoneNumber: text.optional(),
			scheduleID: guid.nullable().optional(),
			timesheetProfileID: guid.nullable().optional(),
			isActive: z.boolean().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			custom: custom.optional(),
		}),
	),
});
const teamsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const teamsGetInput = z.strictObject({
	team_id: guid,
	fields: fieldNames.optional(),
});
const teamsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: text.optional(),
		groupID: guid,
		ownerID: guid.nullable().optional().describe('The person in charge.'),
		isActive: z.boolean().optional(),
	}),
});
const teamsUpdateInput = z.strictObject({
	team_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			description: text.optional(),
			ownerID: guid.nullable().optional().describe('The person in charge.'),
			isActive: z.boolean().optional(),
		}),
	),
});
const teamsDeleteInput = z.strictObject({
	team_id: guid,
	force: z
		.boolean()
		.optional()
		.describe('Delete it although other records hang on it, and those too.'),
});
const groupsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const groupsGetInput = z.strictObject({
	group_id: guid,
	fields: fieldNames.optional(),
});
const companiesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const companiesGetInput = z.strictObject({
	company_id: guid,
	fields: fieldNames.optional(),
});
const companiesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		isActive: z.boolean().optional(),
		categoryID: guid.nullable().optional().describe('The custom form.'),
		custom: custom.optional(),
	}),
});
const companiesUpdateInput = z.strictObject({
	company_id: guid,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			isActive: z.boolean().optional(),
			categoryID: guid.nullable().optional().describe('The custom form.'),
			custom: custom.optional(),
		}),
	),
});
const jobRolesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const jobRolesGetInput = z.strictObject({
	role_id: guid,
	fields: fieldNames.optional(),
});
const schedulesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const schedulesGetInput = z.strictObject({
	schedule_id: guid,
	fields: fieldNames.optional(),
});
const requestQueuesGetInput = z.strictObject({
	queue_id: guid,
	fields: fieldNames.optional(),
});
const requestQueuesListInput = z.strictObject({
	filters: filters.optional(),
	fields: fieldNames.optional(),
});
const requestQueuesListTopicsInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const customFormsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const customFormsGetInput = z.strictObject({
	form_id: guid,
	fields: fieldNames.optional(),
});
const customFormsAttachInput = z.strictObject({
	objID: guid,
	objCode: z
		.enum([
			'PROJ',
			'TASK',
			'OPTASK',
			'PORT',
			'PRGM',
			'TMPL',
			'DOCU',
			'USER',
			'CMPY',
			'EXPNS',
		])
		.describe(
			'PROJ project, TASK task, OPTASK issue, PORT portfolio, PRGM program, TMPL template, DOCU document, CMPY company, EXPNS expense.',
		),
	categoryIDs: guids.describe('The IDs of the forms.'),
});
const customFormsDetachInput = z.strictObject({
	objID: guid,
	objCode: z
		.enum([
			'PROJ',
			'TASK',
			'OPTASK',
			'PORT',
			'PRGM',
			'TMPL',
			'DOCU',
			'USER',
			'CMPY',
			'EXPNS',
		])
		.describe(
			'PROJ project, TASK task, OPTASK issue, PORT portfolio, PRGM program, TMPL template, DOCU document, CMPY company, EXPNS expense.',
		),
	categoryIDs: guids.describe('The IDs of the forms.'),
});
const customFieldsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const customFieldsGetInput = z.strictObject({
	field_id: guid,
	fields: fieldNames.optional(),
});
const statusesListProjectsInput = z.strictObject({
	includeHidden: z.boolean().optional(),
});
const statusesListTasksInput = z.strictObject({
	includeHidden: z.boolean().optional(),
});
const statusesListIssuesInput = z.strictObject({
	includeHidden: z.boolean().optional(),
});
const myWorkListInput = z.strictObject({
	filters: filters.optional(),
	fields: fieldNames.optional(),
});
const myWorkListRequestsInput = z.strictObject({
	filters: filters.optional(),
	fields: fieldNames.optional(),
});
const myWorkListTeamRequestsInput = z.strictObject({
	filters: filters.optional(),
	fields: fieldNames.optional(),
});
const myWorkListDoneInput = z.strictObject({
	filters: filters.optional(),
	fields: fieldNames.optional(),
});
const approvalsListMineInput = z.strictObject({
	objectType: z
		.enum(['PROJ', 'TASK', 'OPTASK', 'DOCU', 'TSHET', 'ACSREQ'])
		.optional(),
});
const approvalsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const approvalProcessesListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const approvalProcessesGetInput = z.strictObject({
	process_id: guid,
	fields: fieldNames.optional(),
});
const accessRequestsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const accessRequestsGrantInput = z.strictObject({
	accessRequestID: guid,
	actionType: z
		.enum(['VIEW', 'LIMITED_EDIT', 'EDIT'])
		.describe('VIEW to look, LIMITED_EDIT to contribute, EDIT to manage.'),
});
const accessRequestsIgnoreInput = z.strictObject({ accessRequestID: guid });
const followersListInput = z.strictObject({ objID: guid, objCode: linkedTo });
const followersAddInput = z.strictObject({
	userIDs: guids,
	objID: guid,
	objCode: linkedTo,
});
const followersRemoveInput = z.strictObject({
	userIDs: guids,
	objID: guid,
	objCode: linkedTo,
});
const historyListInput = z.strictObject({
	objID: guid,
	objCode: linkedTo,
	sinceDate: when.optional(),
});
const historyListChangesInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const reportsListInput = z
	.strictObject({
		filters: filters.optional(),
		fields: fieldNames.optional(),
		sort: sort
			.optional()
			.describe(
				'Needed with first, so that no record is missed or comes twice. ID works for every kind of record.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(2000)
			.optional()
			.describe(
				'How many to return. Workfront returns 100 when it is left out.',
			),
		first: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, for the next page.'),
	})
	.refine((v) => v.first === undefined || v.sort !== undefined, {
		path: ['sort'],
		message:
			'Needed with first, or records are missed and come twice. ID works for every kind of record',
	});
const reportsGetInput = z.strictObject({
	report_id: guid,
	fields: fieldNames.optional(),
});
export const workfrontEndpointInputSchemas: {
	'projects.list': typeof projectsListInput;
	'projects.get': typeof projectsGetInput;
	'projects.count': typeof projectsCountInput;
	'projects.create': typeof projectsCreateInput;
	'projects.update': typeof projectsUpdateInput;
	'projects.delete': typeof projectsDeleteInput;
	'projects.copy': typeof projectsCopyInput;
	'projects.attachTemplate': typeof projectsAttachTemplateInput;
	'projects.recalculateTimeline': typeof projectsRecalculateTimelineInput;
	'projects.recalculateFinance': typeof projectsRecalculateFinanceInput;
	'projects.approve': typeof projectsApproveInput;
	'projects.reject': typeof projectsRejectInput;
	'projects.recallApproval': typeof projectsRecallApprovalInput;
	'projects.share': typeof projectsShareInput;
	'projects.unshare': typeof projectsUnshareInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.count': typeof tasksCountInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.delete': typeof tasksDeleteInput;
	'issues.list': typeof issuesListInput;
	'issues.get': typeof issuesGetInput;
	'issues.count': typeof issuesCountInput;
	'issues.create': typeof issuesCreateInput;
	'issues.update': typeof issuesUpdateInput;
	'issues.delete': typeof issuesDeleteInput;
	'tasks.assign': typeof tasksAssignInput;
	'tasks.unassign': typeof tasksUnassignInput;
	'tasks.markDone': typeof tasksMarkDoneInput;
	'tasks.markNotDone': typeof tasksMarkNotDoneInput;
	'tasks.acceptWork': typeof tasksAcceptWorkInput;
	'tasks.replyToAssignment': typeof tasksReplyToAssignmentInput;
	'tasks.move': typeof tasksMoveInput;
	'tasks.copyMany': typeof tasksCopyManyInput;
	'tasks.approve': typeof tasksApproveInput;
	'tasks.reject': typeof tasksRejectInput;
	'tasks.recallApproval': typeof tasksRecallApprovalInput;
	'tasks.share': typeof tasksShareInput;
	'tasks.unshare': typeof tasksUnshareInput;
	'issues.assign': typeof issuesAssignInput;
	'issues.unassign': typeof issuesUnassignInput;
	'issues.markDone': typeof issuesMarkDoneInput;
	'issues.markNotDone': typeof issuesMarkNotDoneInput;
	'issues.acceptWork': typeof issuesAcceptWorkInput;
	'issues.replyToAssignment': typeof issuesReplyToAssignmentInput;
	'issues.move': typeof issuesMoveInput;
	'issues.copy': typeof issuesCopyInput;
	'issues.approve': typeof issuesApproveInput;
	'issues.reject': typeof issuesRejectInput;
	'issues.recallApproval': typeof issuesRecallApprovalInput;
	'issues.share': typeof issuesShareInput;
	'issues.unshare': typeof issuesUnshareInput;
	'issues.convertToTask': typeof issuesConvertToTaskInput;
	'issues.convertToProject': typeof issuesConvertToProjectInput;
	'assignments.list': typeof assignmentsListInput;
	'assignments.get': typeof assignmentsGetInput;
	'assignments.create': typeof assignmentsCreateInput;
	'assignments.update': typeof assignmentsUpdateInput;
	'assignments.delete': typeof assignmentsDeleteInput;
	'comments.list': typeof commentsListInput;
	'comments.get': typeof commentsGetInput;
	'comments.create': typeof commentsCreateInput;
	'comments.update': typeof commentsUpdateInput;
	'comments.delete': typeof commentsDeleteInput;
	'comments.like': typeof commentsLikeInput;
	'comments.unlike': typeof commentsUnlikeInput;
	'hours.list': typeof hoursListInput;
	'hours.get': typeof hoursGetInput;
	'hours.count': typeof hoursCountInput;
	'hours.create': typeof hoursCreateInput;
	'hours.update': typeof hoursUpdateInput;
	'hours.delete': typeof hoursDeleteInput;
	'hours.approve': typeof hoursApproveInput;
	'hours.unapprove': typeof hoursUnapproveInput;
	'timesheets.list': typeof timesheetsListInput;
	'timesheets.get': typeof timesheetsGetInput;
	'timesheets.update': typeof timesheetsUpdateInput;
	'hours.summarize': typeof hoursSummarizeInput;
	'tasks.summarize': typeof tasksSummarizeInput;
	'expenses.summarize': typeof expensesSummarizeInput;
	'documents.uploadFile': typeof documentsUploadFileInput;
	'documents.list': typeof documentsListInput;
	'documents.get': typeof documentsGetInput;
	'documents.update': typeof documentsUpdateInput;
	'documents.delete': typeof documentsDeleteInput;
	'documents.create': typeof documentsCreateInput;
	'documents.addVersion': typeof documentsAddVersionInput;
	'documents.listVersions': typeof documentsListVersionsInput;
	'documents.moveToFolder': typeof documentsMoveToFolderInput;
	'documents.checkOut': typeof documentsCheckOutInput;
	'documents.checkIn': typeof documentsCheckInInput;
	'documentFolders.list': typeof documentFoldersListInput;
	'documentFolders.get': typeof documentFoldersGetInput;
	'documentFolders.create': typeof documentFoldersCreateInput;
	'documentFolders.update': typeof documentFoldersUpdateInput;
	'documentFolders.delete': typeof documentFoldersDeleteInput;
	'portfolios.list': typeof portfoliosListInput;
	'portfolios.get': typeof portfoliosGetInput;
	'portfolios.create': typeof portfoliosCreateInput;
	'portfolios.update': typeof portfoliosUpdateInput;
	'portfolios.delete': typeof portfoliosDeleteInput;
	'programs.list': typeof programsListInput;
	'programs.get': typeof programsGetInput;
	'programs.create': typeof programsCreateInput;
	'programs.update': typeof programsUpdateInput;
	'programs.delete': typeof programsDeleteInput;
	'templates.list': typeof templatesListInput;
	'templates.get': typeof templatesGetInput;
	'milestonePaths.list': typeof milestonePathsListInput;
	'milestonePaths.get': typeof milestonePathsGetInput;
	'risks.list': typeof risksListInput;
	'risks.get': typeof risksGetInput;
	'risks.create': typeof risksCreateInput;
	'risks.update': typeof risksUpdateInput;
	'risks.delete': typeof risksDeleteInput;
	'expenses.list': typeof expensesListInput;
	'expenses.get': typeof expensesGetInput;
	'expenses.create': typeof expensesCreateInput;
	'expenses.update': typeof expensesUpdateInput;
	'expenses.delete': typeof expensesDeleteInput;
	'expenses.listTypes': typeof expensesListTypesInput;
	'hours.listTypes': typeof hoursListTypesInput;
	'baselines.list': typeof baselinesListInput;
	'baselines.create': typeof baselinesCreateInput;
	'iterations.list': typeof iterationsListInput;
	'iterations.get': typeof iterationsGetInput;
	'iterations.create': typeof iterationsCreateInput;
	'iterations.update': typeof iterationsUpdateInput;
	'iterations.delete': typeof iterationsDeleteInput;
	'iterations.addStories': typeof iterationsAddStoriesInput;
	'iterations.addIssues': typeof iterationsAddIssuesInput;
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'users.getMe': typeof usersGetMeInput;
	'users.update': typeof usersUpdateInput;
	'teams.list': typeof teamsListInput;
	'teams.get': typeof teamsGetInput;
	'teams.create': typeof teamsCreateInput;
	'teams.update': typeof teamsUpdateInput;
	'teams.delete': typeof teamsDeleteInput;
	'groups.list': typeof groupsListInput;
	'groups.get': typeof groupsGetInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'companies.create': typeof companiesCreateInput;
	'companies.update': typeof companiesUpdateInput;
	'jobRoles.list': typeof jobRolesListInput;
	'jobRoles.get': typeof jobRolesGetInput;
	'schedules.list': typeof schedulesListInput;
	'schedules.get': typeof schedulesGetInput;
	'requestQueues.get': typeof requestQueuesGetInput;
	'requestQueues.list': typeof requestQueuesListInput;
	'requestQueues.listTopics': typeof requestQueuesListTopicsInput;
	'customForms.list': typeof customFormsListInput;
	'customForms.get': typeof customFormsGetInput;
	'customForms.attach': typeof customFormsAttachInput;
	'customForms.detach': typeof customFormsDetachInput;
	'customFields.list': typeof customFieldsListInput;
	'customFields.get': typeof customFieldsGetInput;
	'statuses.listProjects': typeof statusesListProjectsInput;
	'statuses.listTasks': typeof statusesListTasksInput;
	'statuses.listIssues': typeof statusesListIssuesInput;
	'myWork.list': typeof myWorkListInput;
	'myWork.listRequests': typeof myWorkListRequestsInput;
	'myWork.listTeamRequests': typeof myWorkListTeamRequestsInput;
	'myWork.listDone': typeof myWorkListDoneInput;
	'approvals.listMine': typeof approvalsListMineInput;
	'approvals.list': typeof approvalsListInput;
	'approvalProcesses.list': typeof approvalProcessesListInput;
	'approvalProcesses.get': typeof approvalProcessesGetInput;
	'accessRequests.list': typeof accessRequestsListInput;
	'accessRequests.grant': typeof accessRequestsGrantInput;
	'accessRequests.ignore': typeof accessRequestsIgnoreInput;
	'followers.list': typeof followersListInput;
	'followers.add': typeof followersAddInput;
	'followers.remove': typeof followersRemoveInput;
	'history.list': typeof historyListInput;
	'history.listChanges': typeof historyListChangesInput;
	'reports.list': typeof reportsListInput;
	'reports.get': typeof reportsGetInput;
} = {
	'projects.list': projectsListInput,
	'projects.get': projectsGetInput,
	'projects.count': projectsCountInput,
	'projects.create': projectsCreateInput,
	'projects.update': projectsUpdateInput,
	'projects.delete': projectsDeleteInput,
	'projects.copy': projectsCopyInput,
	'projects.attachTemplate': projectsAttachTemplateInput,
	'projects.recalculateTimeline': projectsRecalculateTimelineInput,
	'projects.recalculateFinance': projectsRecalculateFinanceInput,
	'projects.approve': projectsApproveInput,
	'projects.reject': projectsRejectInput,
	'projects.recallApproval': projectsRecallApprovalInput,
	'projects.share': projectsShareInput,
	'projects.unshare': projectsUnshareInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.count': tasksCountInput,
	'tasks.create': tasksCreateInput,
	'tasks.update': tasksUpdateInput,
	'tasks.delete': tasksDeleteInput,
	'issues.list': issuesListInput,
	'issues.get': issuesGetInput,
	'issues.count': issuesCountInput,
	'issues.create': issuesCreateInput,
	'issues.update': issuesUpdateInput,
	'issues.delete': issuesDeleteInput,
	'tasks.assign': tasksAssignInput,
	'tasks.unassign': tasksUnassignInput,
	'tasks.markDone': tasksMarkDoneInput,
	'tasks.markNotDone': tasksMarkNotDoneInput,
	'tasks.acceptWork': tasksAcceptWorkInput,
	'tasks.replyToAssignment': tasksReplyToAssignmentInput,
	'tasks.move': tasksMoveInput,
	'tasks.copyMany': tasksCopyManyInput,
	'tasks.approve': tasksApproveInput,
	'tasks.reject': tasksRejectInput,
	'tasks.recallApproval': tasksRecallApprovalInput,
	'tasks.share': tasksShareInput,
	'tasks.unshare': tasksUnshareInput,
	'issues.assign': issuesAssignInput,
	'issues.unassign': issuesUnassignInput,
	'issues.markDone': issuesMarkDoneInput,
	'issues.markNotDone': issuesMarkNotDoneInput,
	'issues.acceptWork': issuesAcceptWorkInput,
	'issues.replyToAssignment': issuesReplyToAssignmentInput,
	'issues.move': issuesMoveInput,
	'issues.copy': issuesCopyInput,
	'issues.approve': issuesApproveInput,
	'issues.reject': issuesRejectInput,
	'issues.recallApproval': issuesRecallApprovalInput,
	'issues.share': issuesShareInput,
	'issues.unshare': issuesUnshareInput,
	'issues.convertToTask': issuesConvertToTaskInput,
	'issues.convertToProject': issuesConvertToProjectInput,
	'assignments.list': assignmentsListInput,
	'assignments.get': assignmentsGetInput,
	'assignments.create': assignmentsCreateInput,
	'assignments.update': assignmentsUpdateInput,
	'assignments.delete': assignmentsDeleteInput,
	'comments.list': commentsListInput,
	'comments.get': commentsGetInput,
	'comments.create': commentsCreateInput,
	'comments.update': commentsUpdateInput,
	'comments.delete': commentsDeleteInput,
	'comments.like': commentsLikeInput,
	'comments.unlike': commentsUnlikeInput,
	'hours.list': hoursListInput,
	'hours.get': hoursGetInput,
	'hours.count': hoursCountInput,
	'hours.create': hoursCreateInput,
	'hours.update': hoursUpdateInput,
	'hours.delete': hoursDeleteInput,
	'hours.approve': hoursApproveInput,
	'hours.unapprove': hoursUnapproveInput,
	'timesheets.list': timesheetsListInput,
	'timesheets.get': timesheetsGetInput,
	'timesheets.update': timesheetsUpdateInput,
	'hours.summarize': hoursSummarizeInput,
	'tasks.summarize': tasksSummarizeInput,
	'expenses.summarize': expensesSummarizeInput,
	'documents.uploadFile': documentsUploadFileInput,
	'documents.list': documentsListInput,
	'documents.get': documentsGetInput,
	'documents.update': documentsUpdateInput,
	'documents.delete': documentsDeleteInput,
	'documents.create': documentsCreateInput,
	'documents.addVersion': documentsAddVersionInput,
	'documents.listVersions': documentsListVersionsInput,
	'documents.moveToFolder': documentsMoveToFolderInput,
	'documents.checkOut': documentsCheckOutInput,
	'documents.checkIn': documentsCheckInInput,
	'documentFolders.list': documentFoldersListInput,
	'documentFolders.get': documentFoldersGetInput,
	'documentFolders.create': documentFoldersCreateInput,
	'documentFolders.update': documentFoldersUpdateInput,
	'documentFolders.delete': documentFoldersDeleteInput,
	'portfolios.list': portfoliosListInput,
	'portfolios.get': portfoliosGetInput,
	'portfolios.create': portfoliosCreateInput,
	'portfolios.update': portfoliosUpdateInput,
	'portfolios.delete': portfoliosDeleteInput,
	'programs.list': programsListInput,
	'programs.get': programsGetInput,
	'programs.create': programsCreateInput,
	'programs.update': programsUpdateInput,
	'programs.delete': programsDeleteInput,
	'templates.list': templatesListInput,
	'templates.get': templatesGetInput,
	'milestonePaths.list': milestonePathsListInput,
	'milestonePaths.get': milestonePathsGetInput,
	'risks.list': risksListInput,
	'risks.get': risksGetInput,
	'risks.create': risksCreateInput,
	'risks.update': risksUpdateInput,
	'risks.delete': risksDeleteInput,
	'expenses.list': expensesListInput,
	'expenses.get': expensesGetInput,
	'expenses.create': expensesCreateInput,
	'expenses.update': expensesUpdateInput,
	'expenses.delete': expensesDeleteInput,
	'expenses.listTypes': expensesListTypesInput,
	'hours.listTypes': hoursListTypesInput,
	'baselines.list': baselinesListInput,
	'baselines.create': baselinesCreateInput,
	'iterations.list': iterationsListInput,
	'iterations.get': iterationsGetInput,
	'iterations.create': iterationsCreateInput,
	'iterations.update': iterationsUpdateInput,
	'iterations.delete': iterationsDeleteInput,
	'iterations.addStories': iterationsAddStoriesInput,
	'iterations.addIssues': iterationsAddIssuesInput,
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'users.getMe': usersGetMeInput,
	'users.update': usersUpdateInput,
	'teams.list': teamsListInput,
	'teams.get': teamsGetInput,
	'teams.create': teamsCreateInput,
	'teams.update': teamsUpdateInput,
	'teams.delete': teamsDeleteInput,
	'groups.list': groupsListInput,
	'groups.get': groupsGetInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'companies.create': companiesCreateInput,
	'companies.update': companiesUpdateInput,
	'jobRoles.list': jobRolesListInput,
	'jobRoles.get': jobRolesGetInput,
	'schedules.list': schedulesListInput,
	'schedules.get': schedulesGetInput,
	'requestQueues.get': requestQueuesGetInput,
	'requestQueues.list': requestQueuesListInput,
	'requestQueues.listTopics': requestQueuesListTopicsInput,
	'customForms.list': customFormsListInput,
	'customForms.get': customFormsGetInput,
	'customForms.attach': customFormsAttachInput,
	'customForms.detach': customFormsDetachInput,
	'customFields.list': customFieldsListInput,
	'customFields.get': customFieldsGetInput,
	'statuses.listProjects': statusesListProjectsInput,
	'statuses.listTasks': statusesListTasksInput,
	'statuses.listIssues': statusesListIssuesInput,
	'myWork.list': myWorkListInput,
	'myWork.listRequests': myWorkListRequestsInput,
	'myWork.listTeamRequests': myWorkListTeamRequestsInput,
	'myWork.listDone': myWorkListDoneInput,
	'approvals.listMine': approvalsListMineInput,
	'approvals.list': approvalsListInput,
	'approvalProcesses.list': approvalProcessesListInput,
	'approvalProcesses.get': approvalProcessesGetInput,
	'accessRequests.list': accessRequestsListInput,
	'accessRequests.grant': accessRequestsGrantInput,
	'accessRequests.ignore': accessRequestsIgnoreInput,
	'followers.list': followersListInput,
	'followers.add': followersAddInput,
	'followers.remove': followersRemoveInput,
	'history.list': historyListInput,
	'history.listChanges': historyListChangesInput,
	'reports.list': reportsListInput,
	'reports.get': reportsGetInput,
};
const projectsListOutput = z.looseObject({ data: z.array(record) });
const projectsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const projectsCountOutput = z.looseObject({
	data: z.looseObject({ count: z.number() }),
});
const projectsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const projectsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const projectsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const projectsCopyOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const projectsAttachTemplateOutput = finished;
const projectsRecalculateTimelineOutput = finished;
const projectsRecalculateFinanceOutput = finished;
const projectsApproveOutput = finished;
const projectsRejectOutput = finished;
const projectsRecallApprovalOutput = finished;
const projectsShareOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const projectsUnshareOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const tasksListOutput = z.looseObject({ data: z.array(record) });
const tasksGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const tasksCountOutput = z.looseObject({
	data: z.looseObject({ count: z.number() }),
});
const tasksCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const tasksUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const tasksDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const issuesListOutput = z.looseObject({ data: z.array(record) });
const issuesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const issuesCountOutput = z.looseObject({
	data: z.looseObject({ count: z.number() }),
});
const issuesCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const issuesUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const issuesDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const tasksAssignOutput = finished;
const tasksUnassignOutput = finished;
const tasksMarkDoneOutput = finished;
const tasksMarkNotDoneOutput = finished;
const tasksAcceptWorkOutput = finished;
const tasksReplyToAssignmentOutput = finished;
const tasksMoveOutput = finished;
const tasksCopyManyOutput = made;
const tasksApproveOutput = finished;
const tasksRejectOutput = finished;
const tasksRecallApprovalOutput = finished;
const tasksShareOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const tasksUnshareOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const issuesAssignOutput = finished;
const issuesUnassignOutput = finished;
const issuesMarkDoneOutput = finished;
const issuesMarkNotDoneOutput = finished;
const issuesAcceptWorkOutput = finished;
const issuesReplyToAssignmentOutput = finished;
const issuesMoveOutput = finished;
const issuesCopyOutput = made;
const issuesApproveOutput = finished;
const issuesRejectOutput = finished;
const issuesRecallApprovalOutput = finished;
const issuesShareOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const issuesUnshareOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const issuesConvertToTaskOutput = made;
const issuesConvertToProjectOutput = made;
const assignmentsListOutput = z.looseObject({ data: z.array(record) });
const assignmentsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const assignmentsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const assignmentsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const assignmentsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const commentsListOutput = z.looseObject({ data: z.array(record) });
const commentsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const commentsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const commentsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const commentsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const commentsLikeOutput = finished;
const commentsUnlikeOutput = finished;
const hoursListOutput = z.looseObject({ data: z.array(record) });
const hoursGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const hoursCountOutput = z.looseObject({
	data: z.looseObject({ count: z.number() }),
});
const hoursCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const hoursUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const hoursDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const hoursApproveOutput = finished;
const hoursUnapproveOutput = finished;
const timesheetsListOutput = z.looseObject({ data: z.array(record) });
const timesheetsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const timesheetsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const hoursSummarizeOutput = z.looseObject({
	data: z.record(z.string(), z.json()),
});
const tasksSummarizeOutput = z.looseObject({
	data: z.record(z.string(), z.json()),
});
const expensesSummarizeOutput = z.looseObject({
	data: z.record(z.string(), z.json()),
});
const documentsUploadFileOutput = z.union([
	z.looseObject({ data: z.looseObject({ handle: z.string().min(1) }) }),
	z.looseObject({ handle: z.string().min(1) }),
]);
const documentsListOutput = z.looseObject({ data: z.array(record) });
const documentsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const documentsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentsAddVersionOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentsListVersionsOutput = z.looseObject({ data: z.array(record) });
const documentsMoveToFolderOutput = finished;
const documentsCheckOutOutput = finished;
const documentsCheckInOutput = finished;
const documentFoldersListOutput = z.looseObject({ data: z.array(record) });
const documentFoldersGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentFoldersCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentFoldersUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const documentFoldersDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const portfoliosListOutput = z.looseObject({ data: z.array(record) });
const portfoliosGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const portfoliosCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const portfoliosUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const portfoliosDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const programsListOutput = z.looseObject({ data: z.array(record) });
const programsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const programsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const programsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const programsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const templatesListOutput = z.looseObject({ data: z.array(record) });
const templatesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const milestonePathsListOutput = z.looseObject({ data: z.array(record) });
const milestonePathsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const risksListOutput = z.looseObject({ data: z.array(record) });
const risksGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const risksCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const risksUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const risksDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const expensesListOutput = z.looseObject({ data: z.array(record) });
const expensesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const expensesCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const expensesUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const expensesDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const expensesListTypesOutput = z.looseObject({ data: z.array(record) });
const hoursListTypesOutput = z.looseObject({ data: z.array(record) });
const baselinesListOutput = z.looseObject({ data: z.array(record) });
const baselinesCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const iterationsListOutput = z.looseObject({ data: z.array(record) });
const iterationsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const iterationsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const iterationsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const iterationsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const iterationsAddStoriesOutput = finished;
const iterationsAddIssuesOutput = finished;
const usersListOutput = z.looseObject({ data: z.array(record) });
const usersGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const usersGetMeOutput = z.looseObject({ data: z.array(record).length(1) });
const usersUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const teamsListOutput = z.looseObject({ data: z.array(record) });
const teamsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const teamsCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const teamsUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const teamsDeleteOutput = z.looseObject({
	data: z.looseObject({ success: z.boolean() }),
});
const groupsListOutput = z.looseObject({ data: z.array(record) });
const groupsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const companiesListOutput = z.looseObject({ data: z.array(record) });
const companiesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const companiesCreateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const companiesUpdateOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const jobRolesListOutput = z.looseObject({ data: z.array(record) });
const jobRolesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const schedulesListOutput = z.looseObject({ data: z.array(record) });
const schedulesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const requestQueuesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const requestQueuesListOutput = z.looseObject({ data: z.array(record) });
const requestQueuesListTopicsOutput = z.looseObject({ data: z.array(record) });
const customFormsListOutput = z.looseObject({ data: z.array(record) });
const customFormsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const customFormsAttachOutput = finished;
const customFormsDetachOutput = finished;
const customFieldsListOutput = z.looseObject({ data: z.array(record) });
const customFieldsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const statusesListProjectsOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			valueAsString: z.string().nullish(),
			label: z.string().nullish(),
		}),
	),
});
const statusesListTasksOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			valueAsString: z.string().nullish(),
			label: z.string().nullish(),
		}),
	),
});
const statusesListIssuesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			valueAsString: z.string().nullish(),
			label: z.string().nullish(),
		}),
	),
});
const myWorkListOutput = z.looseObject({ data: z.array(record) });
const myWorkListRequestsOutput = z.looseObject({ data: z.array(record) });
const myWorkListTeamRequestsOutput = z.looseObject({ data: z.array(record) });
const myWorkListDoneOutput = z.looseObject({ data: z.array(record) });
const approvalsListMineOutput = z.looseObject({
	data: z.array(z.looseObject({ ID: z.string().optional() })),
});
const approvalsListOutput = z.looseObject({ data: z.array(record) });
const approvalProcessesListOutput = z.looseObject({ data: z.array(record) });
const approvalProcessesGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
const accessRequestsListOutput = z.looseObject({ data: z.array(record) });
const accessRequestsGrantOutput = finished;
const accessRequestsIgnoreOutput = finished;
const followersListOutput = z.looseObject({ data: z.array(record) });
const followersAddOutput = finished;
const followersRemoveOutput = finished;
const historyListOutput = z.looseObject({ data: z.array(z.looseObject({})) });
const historyListChangesOutput = z.looseObject({ data: z.array(record) });
const reportsListOutput = z.looseObject({ data: z.array(record) });
const reportsGetOutput = z.looseObject({
	data: z.union([record, z.array(record).min(1)]),
});
export const workfrontEndpointOutputSchemas: {
	'projects.list': typeof projectsListOutput;
	'projects.get': typeof projectsGetOutput;
	'projects.count': typeof projectsCountOutput;
	'projects.create': typeof projectsCreateOutput;
	'projects.update': typeof projectsUpdateOutput;
	'projects.delete': typeof projectsDeleteOutput;
	'projects.copy': typeof projectsCopyOutput;
	'projects.attachTemplate': typeof projectsAttachTemplateOutput;
	'projects.recalculateTimeline': typeof projectsRecalculateTimelineOutput;
	'projects.recalculateFinance': typeof projectsRecalculateFinanceOutput;
	'projects.approve': typeof projectsApproveOutput;
	'projects.reject': typeof projectsRejectOutput;
	'projects.recallApproval': typeof projectsRecallApprovalOutput;
	'projects.share': typeof projectsShareOutput;
	'projects.unshare': typeof projectsUnshareOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.count': typeof tasksCountOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'issues.list': typeof issuesListOutput;
	'issues.get': typeof issuesGetOutput;
	'issues.count': typeof issuesCountOutput;
	'issues.create': typeof issuesCreateOutput;
	'issues.update': typeof issuesUpdateOutput;
	'issues.delete': typeof issuesDeleteOutput;
	'tasks.assign': typeof tasksAssignOutput;
	'tasks.unassign': typeof tasksUnassignOutput;
	'tasks.markDone': typeof tasksMarkDoneOutput;
	'tasks.markNotDone': typeof tasksMarkNotDoneOutput;
	'tasks.acceptWork': typeof tasksAcceptWorkOutput;
	'tasks.replyToAssignment': typeof tasksReplyToAssignmentOutput;
	'tasks.move': typeof tasksMoveOutput;
	'tasks.copyMany': typeof tasksCopyManyOutput;
	'tasks.approve': typeof tasksApproveOutput;
	'tasks.reject': typeof tasksRejectOutput;
	'tasks.recallApproval': typeof tasksRecallApprovalOutput;
	'tasks.share': typeof tasksShareOutput;
	'tasks.unshare': typeof tasksUnshareOutput;
	'issues.assign': typeof issuesAssignOutput;
	'issues.unassign': typeof issuesUnassignOutput;
	'issues.markDone': typeof issuesMarkDoneOutput;
	'issues.markNotDone': typeof issuesMarkNotDoneOutput;
	'issues.acceptWork': typeof issuesAcceptWorkOutput;
	'issues.replyToAssignment': typeof issuesReplyToAssignmentOutput;
	'issues.move': typeof issuesMoveOutput;
	'issues.copy': typeof issuesCopyOutput;
	'issues.approve': typeof issuesApproveOutput;
	'issues.reject': typeof issuesRejectOutput;
	'issues.recallApproval': typeof issuesRecallApprovalOutput;
	'issues.share': typeof issuesShareOutput;
	'issues.unshare': typeof issuesUnshareOutput;
	'issues.convertToTask': typeof issuesConvertToTaskOutput;
	'issues.convertToProject': typeof issuesConvertToProjectOutput;
	'assignments.list': typeof assignmentsListOutput;
	'assignments.get': typeof assignmentsGetOutput;
	'assignments.create': typeof assignmentsCreateOutput;
	'assignments.update': typeof assignmentsUpdateOutput;
	'assignments.delete': typeof assignmentsDeleteOutput;
	'comments.list': typeof commentsListOutput;
	'comments.get': typeof commentsGetOutput;
	'comments.create': typeof commentsCreateOutput;
	'comments.update': typeof commentsUpdateOutput;
	'comments.delete': typeof commentsDeleteOutput;
	'comments.like': typeof commentsLikeOutput;
	'comments.unlike': typeof commentsUnlikeOutput;
	'hours.list': typeof hoursListOutput;
	'hours.get': typeof hoursGetOutput;
	'hours.count': typeof hoursCountOutput;
	'hours.create': typeof hoursCreateOutput;
	'hours.update': typeof hoursUpdateOutput;
	'hours.delete': typeof hoursDeleteOutput;
	'hours.approve': typeof hoursApproveOutput;
	'hours.unapprove': typeof hoursUnapproveOutput;
	'timesheets.list': typeof timesheetsListOutput;
	'timesheets.get': typeof timesheetsGetOutput;
	'timesheets.update': typeof timesheetsUpdateOutput;
	'hours.summarize': typeof hoursSummarizeOutput;
	'tasks.summarize': typeof tasksSummarizeOutput;
	'expenses.summarize': typeof expensesSummarizeOutput;
	'documents.uploadFile': typeof documentsUploadFileOutput;
	'documents.list': typeof documentsListOutput;
	'documents.get': typeof documentsGetOutput;
	'documents.update': typeof documentsUpdateOutput;
	'documents.delete': typeof documentsDeleteOutput;
	'documents.create': typeof documentsCreateOutput;
	'documents.addVersion': typeof documentsAddVersionOutput;
	'documents.listVersions': typeof documentsListVersionsOutput;
	'documents.moveToFolder': typeof documentsMoveToFolderOutput;
	'documents.checkOut': typeof documentsCheckOutOutput;
	'documents.checkIn': typeof documentsCheckInOutput;
	'documentFolders.list': typeof documentFoldersListOutput;
	'documentFolders.get': typeof documentFoldersGetOutput;
	'documentFolders.create': typeof documentFoldersCreateOutput;
	'documentFolders.update': typeof documentFoldersUpdateOutput;
	'documentFolders.delete': typeof documentFoldersDeleteOutput;
	'portfolios.list': typeof portfoliosListOutput;
	'portfolios.get': typeof portfoliosGetOutput;
	'portfolios.create': typeof portfoliosCreateOutput;
	'portfolios.update': typeof portfoliosUpdateOutput;
	'portfolios.delete': typeof portfoliosDeleteOutput;
	'programs.list': typeof programsListOutput;
	'programs.get': typeof programsGetOutput;
	'programs.create': typeof programsCreateOutput;
	'programs.update': typeof programsUpdateOutput;
	'programs.delete': typeof programsDeleteOutput;
	'templates.list': typeof templatesListOutput;
	'templates.get': typeof templatesGetOutput;
	'milestonePaths.list': typeof milestonePathsListOutput;
	'milestonePaths.get': typeof milestonePathsGetOutput;
	'risks.list': typeof risksListOutput;
	'risks.get': typeof risksGetOutput;
	'risks.create': typeof risksCreateOutput;
	'risks.update': typeof risksUpdateOutput;
	'risks.delete': typeof risksDeleteOutput;
	'expenses.list': typeof expensesListOutput;
	'expenses.get': typeof expensesGetOutput;
	'expenses.create': typeof expensesCreateOutput;
	'expenses.update': typeof expensesUpdateOutput;
	'expenses.delete': typeof expensesDeleteOutput;
	'expenses.listTypes': typeof expensesListTypesOutput;
	'hours.listTypes': typeof hoursListTypesOutput;
	'baselines.list': typeof baselinesListOutput;
	'baselines.create': typeof baselinesCreateOutput;
	'iterations.list': typeof iterationsListOutput;
	'iterations.get': typeof iterationsGetOutput;
	'iterations.create': typeof iterationsCreateOutput;
	'iterations.update': typeof iterationsUpdateOutput;
	'iterations.delete': typeof iterationsDeleteOutput;
	'iterations.addStories': typeof iterationsAddStoriesOutput;
	'iterations.addIssues': typeof iterationsAddIssuesOutput;
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'users.getMe': typeof usersGetMeOutput;
	'users.update': typeof usersUpdateOutput;
	'teams.list': typeof teamsListOutput;
	'teams.get': typeof teamsGetOutput;
	'teams.create': typeof teamsCreateOutput;
	'teams.update': typeof teamsUpdateOutput;
	'teams.delete': typeof teamsDeleteOutput;
	'groups.list': typeof groupsListOutput;
	'groups.get': typeof groupsGetOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'companies.create': typeof companiesCreateOutput;
	'companies.update': typeof companiesUpdateOutput;
	'jobRoles.list': typeof jobRolesListOutput;
	'jobRoles.get': typeof jobRolesGetOutput;
	'schedules.list': typeof schedulesListOutput;
	'schedules.get': typeof schedulesGetOutput;
	'requestQueues.get': typeof requestQueuesGetOutput;
	'requestQueues.list': typeof requestQueuesListOutput;
	'requestQueues.listTopics': typeof requestQueuesListTopicsOutput;
	'customForms.list': typeof customFormsListOutput;
	'customForms.get': typeof customFormsGetOutput;
	'customForms.attach': typeof customFormsAttachOutput;
	'customForms.detach': typeof customFormsDetachOutput;
	'customFields.list': typeof customFieldsListOutput;
	'customFields.get': typeof customFieldsGetOutput;
	'statuses.listProjects': typeof statusesListProjectsOutput;
	'statuses.listTasks': typeof statusesListTasksOutput;
	'statuses.listIssues': typeof statusesListIssuesOutput;
	'myWork.list': typeof myWorkListOutput;
	'myWork.listRequests': typeof myWorkListRequestsOutput;
	'myWork.listTeamRequests': typeof myWorkListTeamRequestsOutput;
	'myWork.listDone': typeof myWorkListDoneOutput;
	'approvals.listMine': typeof approvalsListMineOutput;
	'approvals.list': typeof approvalsListOutput;
	'approvalProcesses.list': typeof approvalProcessesListOutput;
	'approvalProcesses.get': typeof approvalProcessesGetOutput;
	'accessRequests.list': typeof accessRequestsListOutput;
	'accessRequests.grant': typeof accessRequestsGrantOutput;
	'accessRequests.ignore': typeof accessRequestsIgnoreOutput;
	'followers.list': typeof followersListOutput;
	'followers.add': typeof followersAddOutput;
	'followers.remove': typeof followersRemoveOutput;
	'history.list': typeof historyListOutput;
	'history.listChanges': typeof historyListChangesOutput;
	'reports.list': typeof reportsListOutput;
	'reports.get': typeof reportsGetOutput;
} = {
	'projects.list': projectsListOutput,
	'projects.get': projectsGetOutput,
	'projects.count': projectsCountOutput,
	'projects.create': projectsCreateOutput,
	'projects.update': projectsUpdateOutput,
	'projects.delete': projectsDeleteOutput,
	'projects.copy': projectsCopyOutput,
	'projects.attachTemplate': projectsAttachTemplateOutput,
	'projects.recalculateTimeline': projectsRecalculateTimelineOutput,
	'projects.recalculateFinance': projectsRecalculateFinanceOutput,
	'projects.approve': projectsApproveOutput,
	'projects.reject': projectsRejectOutput,
	'projects.recallApproval': projectsRecallApprovalOutput,
	'projects.share': projectsShareOutput,
	'projects.unshare': projectsUnshareOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.count': tasksCountOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.delete': tasksDeleteOutput,
	'issues.list': issuesListOutput,
	'issues.get': issuesGetOutput,
	'issues.count': issuesCountOutput,
	'issues.create': issuesCreateOutput,
	'issues.update': issuesUpdateOutput,
	'issues.delete': issuesDeleteOutput,
	'tasks.assign': tasksAssignOutput,
	'tasks.unassign': tasksUnassignOutput,
	'tasks.markDone': tasksMarkDoneOutput,
	'tasks.markNotDone': tasksMarkNotDoneOutput,
	'tasks.acceptWork': tasksAcceptWorkOutput,
	'tasks.replyToAssignment': tasksReplyToAssignmentOutput,
	'tasks.move': tasksMoveOutput,
	'tasks.copyMany': tasksCopyManyOutput,
	'tasks.approve': tasksApproveOutput,
	'tasks.reject': tasksRejectOutput,
	'tasks.recallApproval': tasksRecallApprovalOutput,
	'tasks.share': tasksShareOutput,
	'tasks.unshare': tasksUnshareOutput,
	'issues.assign': issuesAssignOutput,
	'issues.unassign': issuesUnassignOutput,
	'issues.markDone': issuesMarkDoneOutput,
	'issues.markNotDone': issuesMarkNotDoneOutput,
	'issues.acceptWork': issuesAcceptWorkOutput,
	'issues.replyToAssignment': issuesReplyToAssignmentOutput,
	'issues.move': issuesMoveOutput,
	'issues.copy': issuesCopyOutput,
	'issues.approve': issuesApproveOutput,
	'issues.reject': issuesRejectOutput,
	'issues.recallApproval': issuesRecallApprovalOutput,
	'issues.share': issuesShareOutput,
	'issues.unshare': issuesUnshareOutput,
	'issues.convertToTask': issuesConvertToTaskOutput,
	'issues.convertToProject': issuesConvertToProjectOutput,
	'assignments.list': assignmentsListOutput,
	'assignments.get': assignmentsGetOutput,
	'assignments.create': assignmentsCreateOutput,
	'assignments.update': assignmentsUpdateOutput,
	'assignments.delete': assignmentsDeleteOutput,
	'comments.list': commentsListOutput,
	'comments.get': commentsGetOutput,
	'comments.create': commentsCreateOutput,
	'comments.update': commentsUpdateOutput,
	'comments.delete': commentsDeleteOutput,
	'comments.like': commentsLikeOutput,
	'comments.unlike': commentsUnlikeOutput,
	'hours.list': hoursListOutput,
	'hours.get': hoursGetOutput,
	'hours.count': hoursCountOutput,
	'hours.create': hoursCreateOutput,
	'hours.update': hoursUpdateOutput,
	'hours.delete': hoursDeleteOutput,
	'hours.approve': hoursApproveOutput,
	'hours.unapprove': hoursUnapproveOutput,
	'timesheets.list': timesheetsListOutput,
	'timesheets.get': timesheetsGetOutput,
	'timesheets.update': timesheetsUpdateOutput,
	'hours.summarize': hoursSummarizeOutput,
	'tasks.summarize': tasksSummarizeOutput,
	'expenses.summarize': expensesSummarizeOutput,
	'documents.uploadFile': documentsUploadFileOutput,
	'documents.list': documentsListOutput,
	'documents.get': documentsGetOutput,
	'documents.update': documentsUpdateOutput,
	'documents.delete': documentsDeleteOutput,
	'documents.create': documentsCreateOutput,
	'documents.addVersion': documentsAddVersionOutput,
	'documents.listVersions': documentsListVersionsOutput,
	'documents.moveToFolder': documentsMoveToFolderOutput,
	'documents.checkOut': documentsCheckOutOutput,
	'documents.checkIn': documentsCheckInOutput,
	'documentFolders.list': documentFoldersListOutput,
	'documentFolders.get': documentFoldersGetOutput,
	'documentFolders.create': documentFoldersCreateOutput,
	'documentFolders.update': documentFoldersUpdateOutput,
	'documentFolders.delete': documentFoldersDeleteOutput,
	'portfolios.list': portfoliosListOutput,
	'portfolios.get': portfoliosGetOutput,
	'portfolios.create': portfoliosCreateOutput,
	'portfolios.update': portfoliosUpdateOutput,
	'portfolios.delete': portfoliosDeleteOutput,
	'programs.list': programsListOutput,
	'programs.get': programsGetOutput,
	'programs.create': programsCreateOutput,
	'programs.update': programsUpdateOutput,
	'programs.delete': programsDeleteOutput,
	'templates.list': templatesListOutput,
	'templates.get': templatesGetOutput,
	'milestonePaths.list': milestonePathsListOutput,
	'milestonePaths.get': milestonePathsGetOutput,
	'risks.list': risksListOutput,
	'risks.get': risksGetOutput,
	'risks.create': risksCreateOutput,
	'risks.update': risksUpdateOutput,
	'risks.delete': risksDeleteOutput,
	'expenses.list': expensesListOutput,
	'expenses.get': expensesGetOutput,
	'expenses.create': expensesCreateOutput,
	'expenses.update': expensesUpdateOutput,
	'expenses.delete': expensesDeleteOutput,
	'expenses.listTypes': expensesListTypesOutput,
	'hours.listTypes': hoursListTypesOutput,
	'baselines.list': baselinesListOutput,
	'baselines.create': baselinesCreateOutput,
	'iterations.list': iterationsListOutput,
	'iterations.get': iterationsGetOutput,
	'iterations.create': iterationsCreateOutput,
	'iterations.update': iterationsUpdateOutput,
	'iterations.delete': iterationsDeleteOutput,
	'iterations.addStories': iterationsAddStoriesOutput,
	'iterations.addIssues': iterationsAddIssuesOutput,
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'users.getMe': usersGetMeOutput,
	'users.update': usersUpdateOutput,
	'teams.list': teamsListOutput,
	'teams.get': teamsGetOutput,
	'teams.create': teamsCreateOutput,
	'teams.update': teamsUpdateOutput,
	'teams.delete': teamsDeleteOutput,
	'groups.list': groupsListOutput,
	'groups.get': groupsGetOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'companies.create': companiesCreateOutput,
	'companies.update': companiesUpdateOutput,
	'jobRoles.list': jobRolesListOutput,
	'jobRoles.get': jobRolesGetOutput,
	'schedules.list': schedulesListOutput,
	'schedules.get': schedulesGetOutput,
	'requestQueues.get': requestQueuesGetOutput,
	'requestQueues.list': requestQueuesListOutput,
	'requestQueues.listTopics': requestQueuesListTopicsOutput,
	'customForms.list': customFormsListOutput,
	'customForms.get': customFormsGetOutput,
	'customForms.attach': customFormsAttachOutput,
	'customForms.detach': customFormsDetachOutput,
	'customFields.list': customFieldsListOutput,
	'customFields.get': customFieldsGetOutput,
	'statuses.listProjects': statusesListProjectsOutput,
	'statuses.listTasks': statusesListTasksOutput,
	'statuses.listIssues': statusesListIssuesOutput,
	'myWork.list': myWorkListOutput,
	'myWork.listRequests': myWorkListRequestsOutput,
	'myWork.listTeamRequests': myWorkListTeamRequestsOutput,
	'myWork.listDone': myWorkListDoneOutput,
	'approvals.listMine': approvalsListMineOutput,
	'approvals.list': approvalsListOutput,
	'approvalProcesses.list': approvalProcessesListOutput,
	'approvalProcesses.get': approvalProcessesGetOutput,
	'accessRequests.list': accessRequestsListOutput,
	'accessRequests.grant': accessRequestsGrantOutput,
	'accessRequests.ignore': accessRequestsIgnoreOutput,
	'followers.list': followersListOutput,
	'followers.add': followersAddOutput,
	'followers.remove': followersRemoveOutput,
	'history.list': historyListOutput,
	'history.listChanges': historyListChangesOutput,
	'reports.list': reportsListOutput,
	'reports.get': reportsGetOutput,
};
