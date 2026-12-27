import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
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
// Left open: the reference gives no fields for these.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const day = z.iso.date({ error: 'Give a day such as 2026-12-31' });
const moment = z.union([z.iso.date(), z.iso.datetime({ offset: true })], {
	error:
		'Give a day such as 2026-12-31, or a time such as 2026-12-31T23:59:59Z',
});
const idList = z
	.string()
	.regex(/^[\w-]+(,[\w-]+)*$/, 'Give ids with commas between them');
/** Items are written one by one, so the answer says for each whether it was. */
const written = z.looseObject({
	results: z.array(
		z.looseObject({
			index: count,
			kpiId: text,
			status: text,
			periodStartDate: text.nullish(),
			score: open.nullish(),
			error: z.looseObject({ code: text, message: text }).nullish(),
		}),
	),
	summary: z.looseObject({ written: count, failed: count }),
});

const batchScoreItemInput = z.strictObject({
	kpiId: id.describe('The id of the KPI'),
	periodStartDate: moment.describe(
		"Any calendar date inside the target period, as YYYY-MM-DD or an ISO datetime - it does not have to be the first day of the period. The time and timezone are ignored. The period is resolved from the KPI's own cadence using the company weekly start day and fiscal calendar.",
	),
	value: z
		.number()
		.describe(
			'The score value. Overwrites any score already recorded for that period.',
		),
	note: z
		.string()
		.optional()
		.describe(
			"The note for that period. Replaces the period's existing note; omit it to leave the existing note as it is.",
		),
});
const createRockDataInput = z.strictObject({
	teamId: id.describe('Team of the Rock: an id from teams.listAvailable.'),
	title: z.string().min(1).describe('The title of the Rock'),
	dueDate: moment.describe('The due date of the Rock (ISO 8601)'),
	statusCode: z
		.enum(['OFF_TRACK', 'ON_TRACK', 'DONE', 'CANCELED', 'DRAFT'])
		.describe(
			'The status of the Rock: OFF_TRACK, ON_TRACK, DONE, CANCELED, DRAFT',
		),
	levelCode: z
		.enum(['USER', 'COMPANY_AND_DEPARTMENT', 'COMPANY', 'DEPARTMENT'])
		.describe(
			'The level of the Rock: USER, COMPANY_AND_DEPARTMENT, COMPANY, DEPARTMENT',
		),
	quarter: z
		.enum(['Q1', 'Q2', 'Q3', 'Q4', 'None'])
		.describe('The quarter associated with the Rock: Q1, Q2, Q3, Q4, None'),
	description: z.string().optional().describe('The description of the Rock'),
	additionalTeamIds: z
		.array(id)
		.optional()
		.describe('Array of additional team ids that can also view this Rock'),
	futureScope: z
		.enum(['Current', 'Next', 'Later', 'Future'])
		.optional()
		.describe('The future scope of the Rock: Current, Next, Later, Future'),
	rockQuarterYearDueDate: moment
		.optional()
		.describe('The quarter-aligned year due date of the Rock (ISO 8601)'),
});
const commentResponseReply = z.looseObject({
	userId: text.nullish(),
	text: text.nullish(),
	createdDate: text.nullish(),
	editedDate: text.nullish(),
	mentionedUserIds: z.array(text).nullish(),
});
const issueResponseReply = z.looseObject({
	id: text.nullish(),
	userId: text.nullish(),
	teamId: text.nullish(),
	companyId: text.nullish(),
	archived: flag.nullish(),
	archivedDate: text.nullish(),
	completed: flag.nullish(),
	completedDate: text.nullish(),
	createdBy: text.nullish(),
	deleted: flag.nullish(),
	description: text.nullish(),
	intervalCode: text.nullish(),
	rating: map.nullish(),
	priority: count.nullish(),
	title: text.nullish(),
	createdDate: text.nullish(),
	comments: z.array(commentResponseReply).nullish(),
});
const issuesQueryParamsResponseReply = z.looseObject({
	sortField: text.nullish(),
	sortDirection: text.nullish(),
	pageSize: count.nullish(),
	pageIndex: count.nullish(),
	intervalCode: text.nullish(),
});
const issueSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	teamId: text.nullish(),
	userId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	ownerFirstName: text.nullish(),
	ownerLastName: text.nullish(),
	teamName: map.nullish(),
	intervalCode: text.nullish(),
	priority: count.nullish(),
	completed: flag.nullish(),
	archived: flag.nullish(),
	deleted: flag.nullish(),
	createdDate: map.nullish(),
	updatedDate: map.nullish(),
	completedDate: map.nullish(),
	archivedDate: map.nullish(),
	createdByUserId: map.nullish(),
	completedByUserId: map.nullish(),
	archivedByUserId: map.nullish(),
	deletedDate: map.nullish(),
	deletedByUserId: map.nullish(),
	updatedByUserId: map.nullish(),
	who: map.nullish(),
	isPublic: flag.nullish(),
	imported: flag.nullish(),
});
const issueSummaryPaginationReply = z.looseObject({
	nextToken: text.nullish(),
});
const issuePriorityNamesReply = z.looseObject({
	'2': text.nullish(),
	'3': text.nullish(),
	'4': text.nullish(),
	'5': text.nullish(),
});
const todoResponseReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	dueDate: text.nullish(),
	isPersonal: flag.nullish(),
	completed: flag.nullish(),
	archived: flag.nullish(),
	teamId: text.nullish(),
	teamName: text.nullish(),
	userId: text.nullish(),
	companyId: text.nullish(),
	createdDate: text.nullish(),
	updatedDate: text.nullish(),
	comments: z.array(commentResponseReply).nullish(),
});
const todoSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	teamId: text.nullish(),
	userId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	dueDate: text.nullish(),
	ownerFirstName: text.nullish(),
	ownerLastName: text.nullish(),
	teamName: map.nullish(),
	originalDueDate: map.nullish(),
	dueDateChanged: flag.nullish(),
	completed: flag.nullish(),
	archived: flag.nullish(),
	deleted: flag.nullish(),
	createdDate: map.nullish(),
	completedDate: map.nullish(),
	archivedDate: map.nullish(),
	deletedDate: map.nullish(),
	repeat: text.nullish(),
	seriesId: map.nullish(),
	milestoneId: map.nullish(),
});
const todoSummaryPaginationReply = z.looseObject({ nextToken: text.nullish() });
const teamResponseReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
});
const availableTeamResponseReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	isMember: flag.nullish(),
});
const scorecardPeriodReply = z.looseObject({
	label: text.nullish(),
	periodStartDate: text.nullish(),
	isFuture: flag.nullish(),
	partialInterval: flag.nullish(),
});
const scorecardScoreReply = z.looseObject({
	label: text.nullish(),
	periodStartDate: text.nullish(),
	isFuture: flag.nullish(),
	partialInterval: flag.nullish(),
	value: map.nullish(),
	goal: map.nullish(),
	note: map.nullish(),
});
const scorecardKpiReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	unit: text.nullish(),
	currency: text.nullish(),
	ownerName: text.nullish(),
	defaultGoal: map.nullish(),
	average: map.nullish(),
	total: map.nullish(),
	scores: z.array(scorecardScoreReply).nullish(),
});
const scorecardGroupReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	kpis: z.array(scorecardKpiReply).nullish(),
});
const kpiScoreResponseReply = z.looseObject({
	kpiId: text.nullish(),
	title: text.nullish(),
	unit: text.nullish(),
	currency: text.nullish(),
	periodStartDate: text.nullish(),
	periodDisplayDate: text.nullish(),
	label: text.nullish(),
	isFuture: flag.nullish(),
	value: z.union([count, text]).nullish(),
	goal: map.nullish(),
	note: text.nullish(),
});
const kpiGroupSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	teamId: text.nullish(),
	scorecardId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	kpiIds: z.array(text).nullish(),
	updatedBy: text.nullish(),
	ordinal: count.nullish(),
});
const kpiGroupSummaryPaginationReply = z.looseObject({
	nextToken: text.nullish(),
});
const periodValueGoalReply = z.looseObject({
	orientation: text.nullish(),
	value: count.nullish(),
});
const periodRangeGoalReply = z.looseObject({
	orientation: text.nullish(),
	min: count.nullish(),
	max: count.nullish(),
});
const teamReply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const scorecardReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	periodInterval: text.nullish(),
});
const companyKpiScoreReply = z.looseObject({
	periodStartDate: text.nullish(),
	periodDisplayDate: text.nullish(),
	value: count.nullish(),
	goal: z.union([periodValueGoalReply, periodRangeGoalReply, map]).nullish(),
	note: text.nullish(),
});
const companyKpiResponseReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	unit: text.nullish(),
	currency: text.nullish(),
	periodInterval: text.nullish(),
	defaultGoal: z.union([periodValueGoalReply, periodRangeGoalReply]).nullish(),
	isSmart: flag.nullish(),
	userId: text.nullish(),
	userFullName: text.nullish(),
	lastScoreUpdatedAt: text.nullish(),
	teams: z.array(teamReply).nullish(),
	scorecards: z.array(scorecardReply).nullish(),
	scores: z.array(companyKpiScoreReply).nullish(),
});
const companyKpiPaginationReply = z.looseObject({ nextToken: text.nullish() });
const kpiQueryItemResponseReply = z.looseObject({
	_id: text.nullish(),
	currency: text.nullish(),
	defaultGoal: map.nullish(),
	periodInterval: text.nullish(),
	title: text.nullish(),
	unit: text.nullish(),
	userId: map.nullish(),
	userFullName: text.nullish(),
	type: text.nullish(),
	attachmentCount: count.nullish(),
	isSmart: flag.nullish(),
	isUsedInFormula: flag.nullish(),
	lastScoreUpdatedAt: map.nullish(),
	teams: z.array(teamReply).nullish(),
	scorecards: z.array(scorecardReply).nullish(),
});
const milestoneResponseReply = z.looseObject({
	_id: text.nullish(),
	companyId: text.nullish(),
	rockId: text.nullish(),
	teamId: text.nullish(),
	ownedByUserId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	dueDate: text.nullish(),
	isDone: flag.nullish(),
	isDeleted: flag.nullish(),
	completedDate: text.nullish(),
	userOrdinal: count.nullish(),
	followers: z.array(text).nullish(),
	createdBy: text.nullish(),
	createdDate: text.nullish(),
	updatedAt: text.nullish(),
	toDoId: text.nullish(),
});
const rockResponseReply = z.looseObject({
	_id: text.nullish(),
	userId: text.nullish(),
	teamId: text.nullish(),
	companyId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	archived: flag.nullish(),
	deleted: flag.nullish(),
	completed: flag.nullish(),
	dueDate: text.nullish(),
	originalDueDate: text.nullish(),
	statusCode: text.nullish(),
	levelCode: text.nullish(),
	quarter: text.nullish(),
	futureScope: text.nullish(),
	createdBy: text.nullish(),
	createdDate: text.nullish(),
	updatedAt: text.nullish(),
	updatedBy: text.nullish(),
	archivedDate: text.nullish(),
	completedDate: text.nullish(),
	createdByUserId: text.nullish(),
	ordinal: count.nullish(),
	userOrdinal: count.nullish(),
	planningBoardOrdinal: count.nullish(),
	comments: z.array(map).nullish(),
	attachments: z.array(map).nullish(),
	followers: z.array(text).nullish(),
	additionalTeamIds: z.array(text).nullish(),
	rockQuarterYearDueDate: text.nullish(),
	dueDateQuarter: text.nullish(),
	milestones: z.array(milestoneResponseReply).nullish(),
});
const rockSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	teamId: text.nullish(),
	userId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	statusCode: text.nullish(),
	dueDate: text.nullish(),
	quarter: text.nullish(),
	ownerFirstName: text.nullish(),
	ownerLastName: text.nullish(),
});
const rockSummaryPaginationReply = z.looseObject({ nextToken: text.nullish() });
const milestoneSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	rockId: text.nullish(),
	teamId: text.nullish(),
	userId: text.nullish(),
	title: text.nullish(),
	description: map.nullish(),
	isDone: flag.nullish(),
	dueDate: text.nullish(),
	completedDate: map.nullish(),
	rockTitle: text.nullish(),
	ownerFirstName: map.nullish(),
	ownerLastName: map.nullish(),
});
const milestoneSummaryPaginationReply = z.looseObject({
	nextToken: text.nullish(),
});
const companyUserResponseReply = z.looseObject({
	id: text.nullish(),
	primaryEmail: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	role: text.nullish(),
	teamIds: z.array(text).nullish(),
	active: flag.nullish(),
});
const meetingPersonReply = z.looseObject({
	id: text.nullish(),
	primaryEmail: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
});
const meetingAgendaItemReply = z.looseObject({
	name: text.nullish(),
	durationSeconds: count.nullish(),
	ordinal: count.nullish(),
});
const meetingRatingReply = z.looseObject({
	userId: text.nullish(),
	rating: count.nullish(),
});
const meetingHistoryItemReply = z.looseObject({
	id: text.nullish(),
	teamId: text.nullish(),
	date: text.nullish(),
	endDate: text.nullish(),
	meetingType: text.nullish(),
	name: text.nullish(),
	durationSeconds: count.nullish(),
	averageRating: count.nullish(),
	ratings: z.array(meetingRatingReply).nullish(),
	attendeeCount: count.nullish(),
	issuesTracked: count.nullish(),
	issuesSolved: count.nullish(),
	issueSolveRatePercent: count.nullish(),
	issueSolveRateTargetPercent: count.nullish(),
	presenterId: text.nullish(),
	agendaId: text.nullish(),
});
const meetingItemRefReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	ownerId: text.nullish(),
});
const vtoCoreValueReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	ordinal: count.nullish(),
});
const vtoCoreFocusReply = z.looseObject({
	niche: text.nullish(),
	purpose: text.nullish(),
});
const vtoGoalReply = z.looseObject({
	id: text.nullish(),
	description: text.nullish(),
	longDescription: text.nullish(),
	completed: flag.nullish(),
	completedDate: text.nullish(),
	ordinal: count.nullish(),
});
const vtoFutureYearReply = z.looseObject({
	futureDate: text.nullish(),
	goals: z.array(vtoGoalReply).nullish(),
});
const vtoSectionReply = z.looseObject({
	teamId: text.nullish(),
	coreValues: z.array(vtoCoreValueReply).nullish(),
	coreFocus: vtoCoreFocusReply.nullish(),
	oneYear: vtoFutureYearReply.nullish(),
	threeYear: vtoFutureYearReply.nullish(),
});
const vtoResponseReply = z.looseObject({
	teamVto: vtoSectionReply.nullish(),
	sltVto: vtoSectionReply.nullish(),
});
const seatResponsibilityReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const seatHolderReply = z.looseObject({
	userId: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	primaryEmail: text.nullish(),
	active: flag.nullish(),
});
const seatReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	parentSeatId: text.nullish(),
	visionary: flag.nullish(),
	integrator: flag.nullish(),
	isAssistant: flag.nullish(),
	responsibilities: z.array(seatResponsibilityReply).nullish(),
	holders: z.array(seatHolderReply).nullish(),
});
const companySeatResponsibilityReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const companySeatResponseReply = z.looseObject({
	id: text.nullish(),
	chartId: text.nullish(),
	chartTitle: text.nullish(),
	isPrimaryChart: flag.nullish(),
	name: text.nullish(),
	parentSeatId: text.nullish(),
	ordinal: count.nullish(),
	visionary: flag.nullish(),
	integrator: flag.nullish(),
	isAssistant: flag.nullish(),
	responsibilities: z.array(companySeatResponsibilityReply).nullish(),
});
const companySeatHolderResponseReply = z.looseObject({
	seatId: text.nullish(),
	chartId: text.nullish(),
	userId: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	isPrimaryHolder: flag.nullish(),
});
const headlineResponseReply = z.looseObject({
	id: text.nullish(),
	teamId: text.nullish(),
	companyId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	userId: text.nullish(),
	createdByUserId: text.nullish(),
	createdDate: text.nullish(),
	completed: flag.nullish(),
	completedDate: text.nullish(),
	archived: flag.nullish(),
	isCascadedMessage: flag.nullish(),
	cascadedFromTeamId: text.nullish(),
});
const headlineSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	teamId: text.nullish(),
	teamName: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	userId: text.nullish(),
	ownerFirstName: text.nullish(),
	ownerLastName: text.nullish(),
	createdByUserId: text.nullish(),
	createdDate: text.nullish(),
	completed: flag.nullish(),
	completedDate: text.nullish(),
	archived: flag.nullish(),
	isCascadedMessage: flag.nullish(),
	cascadedFromTeamId: text.nullish(),
});
const conversationSummaryResponseReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	managerUserId: text.nullish(),
	managerFullName: text.nullish(),
	manageeUserId: text.nullish(),
	manageeFullName: text.nullish(),
	dueDate: text.nullish(),
	completedDate: text.nullish(),
	completed: flag.nullish(),
	meetingCompleted: flag.nullish(),
	managerStarted: flag.nullish(),
	managerDone: flag.nullish(),
	manageeStarted: flag.nullish(),
	manageeDone: flag.nullish(),
});

export const ninetyEndpointInputSchemas = {
	'issues.list': z.strictObject({
		sortField: z
			.string()
			.optional()
			.describe(
				'The field to sort results by. One of title, priority, intervalCode, numOfLikes, createdDate, completedDate, archivedDate, dueDate, team or user. An unrecognised field is rejected . Left out, Ninety uses createdDate.',
			),
		sortDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('The sort direction. Left out, Ninety uses DESC.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of items per page. Left out, Ninety uses 10.'),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Zero-based page index. Left out, Ninety uses 0.'),
		teamId: idList
			.optional()
			.describe(
				'A single team id or a comma-separated list of team ids to filter by. Omit to query all Teams.',
			),
		intervalCode: z
			.enum(['SHORT_TERM', 'LONG_TERM'])
			.optional()
			.describe('Filter by Issue classification'),
		searchText: z
			.string()
			.optional()
			.describe(
				'Search text to match against Issue title, description, and comments',
			),
	}),
	'issues.listCompany': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Ninety uses 20.'),
		nextToken: z
			.string()
			.optional()
			.describe(
				"Opaque cursor from a previous response's pagination.nextToken. Omit to fetch the first page.",
			),
		completed: z.boolean().optional().describe('Filter by completed status'),
		archived: z
			.boolean()
			.optional()
			.describe('Include archived Issues (excluded by default)'),
		deleted: z
			.boolean()
			.optional()
			.describe('Include deleted Issues (excluded by default)'),
		searchText: z
			.string()
			.optional()
			.describe(
				'Search text to match against title, description, and comments',
			),
		title: z.string().optional().describe('Filter by title match'),
		sortBy: z
			.enum(['createdDate', 'completedDate', 'title', 'id'])
			.optional()
			.describe(
				'Field to sort by. Left out, it is id, the order in which Issues were made.',
			),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort direction. Left out, Ninety uses desc.'),
	}),
	'issues.listPriorities': z.strictObject({}),
	'issues.get': z.strictObject({
		issueId: segment.describe('Id of the Issue.'),
	}),
	'issues.update': z
		.strictObject({
			issueId: segment.describe('Id of the Issue.'),
			title: z.string().min(1).optional().describe('Title of the Issue'),
			interval: z
				.enum(['SHORT_TERM', 'LONG_TERM'])
				.optional()
				.describe('Interval classification for the Issue'),
			description: z
				.string()
				.optional()
				.describe('HTML description of the Issue'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(5)
				.optional()
				.describe(
					'Priority of the Issue, from 0 to 5. For a company on priority labels, 5 is the top: 5 Now, 4 Next, 3 Later, 2 Parked. These are the default names. A company can rename them, and issues.listPriorities returns its names. 1 is deprecated: on labels it reads as the name of 2 and is saved as 2. A company that still uses numbers (its priorityNames is null) uses 1 to 5, and the company decides whether 1 or 5 is its top.',
				),
			completed: z
				.boolean()
				.optional()
				.describe('true when it is done, false to open it again.'),
			linkedItemId: id
				.optional()
				.describe(
					'The id of a To-Do, Rock, or Milestone to link this existing Issue to. Must be provided together with linkedItemType. The linked item must belong to the same company as the person who made the token.',
				),
			linkedItemType: z
				.enum(['todo', 'rock', 'milestone'])
				.optional()
				.describe('The type of item linkedItemId refers to.'),
		})
		.refine(
			({ issueId: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.linkedItemId === undefined) ===
				(value.linkedItemType === undefined),
			'linkedItemId and linkedItemType go together',
		),
	'issues.moveToTeam': z.strictObject({
		issueId: segment.describe('Id of the Issue.'),
		teamId: id.describe('Team it moves to: an id from teams.listAvailable.'),
	}),
	'issues.delete': z.strictObject({
		issueId: segment.describe('Id of the Issue.'),
	}),
	'issues.create': z
		.strictObject({
			title: z.string().min(1).describe('Title of the Issue'),
			teamId: id.describe(
				'Team the Issue is for: an id from teams.listAvailable.',
			),
			interval: z
				.enum(['SHORT_TERM', 'LONG_TERM'])
				.optional()
				.describe(
					'Issue classification. Defaults to SHORT_TERM if not provided.',
				),
			description: z
				.string()
				.optional()
				.describe('HTML description of the Issue'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(5)
				.optional()
				.describe(
					'Priority of the Issue, from 0 to 5. For a company on priority labels, 5 is the top: 5 Now, 4 Next, 3 Later, 2 Parked. These are the default names. A company can rename them, and issues.listPriorities returns its names. 1 is deprecated: on labels it reads as the name of 2 and is saved as 2. A company that still uses numbers (its priorityNames is null) uses 1 to 5, and the company decides whether 1 or 5 is its top.',
				),
			linkedItemId: id
				.optional()
				.describe(
					'The id of a To-Do, Rock, or Milestone to link the new Issue to. Must be provided together with linkedItemType. The linked item must belong to the same company as the person who made the token.',
				),
			linkedItemType: z
				.enum(['todo', 'rock', 'milestone'])
				.optional()
				.describe('The type of item linkedItemId refers to.'),
			userId: id
				.optional()
				.describe(
					"id of the user to assign the Issue to. Defaults to the person who made the token. Must be a user in the person who made the token's company - assigning outside it is rejected.",
				),
		})
		.refine(
			(value) =>
				(value.linkedItemId === undefined) ===
				(value.linkedItemType === undefined),
			'linkedItemId and linkedItemType go together',
		),
	'issues.addComment': z.strictObject({
		issueId: segment.describe('Id of the Issue.'),
		text: z
			.string()
			.min(1)
			.describe(
				'The comment text. HTML is sanitized upstream, so send plain text unless you specifically need formatting.',
			),
	}),
	'issues.link': z.strictObject({
		issueId: segment.describe('Id of the Issue.'),
		linkedItemId: id.describe(
			'The id of the existing To-Do, Rock, or Milestone to link this Issue to. Must belong to the same company as the person who made the token.',
		),
		linkedItemType: z
			.enum(['todo', 'rock', 'milestone'])
			.describe('The type of item linkedItemId refers to.'),
	}),
	'issues.unlink': z.strictObject({
		issueId: segment.describe('Id of the Issue.'),
		linkedItemId: segment.describe('Id of the linked item.'),
	}),
	'todos.create': z
		.strictObject({
			title: z.string().min(1).describe('The title of the To-Do'),
			description: z
				.string()
				.optional()
				.describe('The description of the To-Do'),
			dueDate: day.optional().describe('Due date in YYYY-MM-DD format'),
			teamId: id
				.optional()
				.describe(
					'Team that sees the To-Do: an id from teams.listAvailable. Left out, the To-Do is private.',
				),
			repeat: z
				.string()
				.optional()
				.describe(
					'How often it comes back, such as weekly or monthly. Left out, it does not.',
				),
			userId: id
				.optional()
				.describe(
					'id of the user to assign the To-Do to. Defaults to the person who made the token.',
				),
			linkedItemId: id
				.optional()
				.describe(
					'The id of a Rock, Issue, or Milestone to link this To-Do to. Must be provided together with linkedItemType. The linked item must belong to the same company as the person who made the token.',
				),
			linkedItemType: z
				.enum(['rock', 'issue', 'milestone'])
				.optional()
				.describe('The type of item linkedItemId refers to.'),
		})
		.refine(
			(value) =>
				(value.linkedItemId === undefined) ===
				(value.linkedItemType === undefined),
			'linkedItemId and linkedItemType go together',
		),
	'todos.list': z
		.strictObject({
			teamId: id
				.optional()
				.describe(
					'Filter results to a specific team id. Returns the To-Dos of every assignee on that team, not only your own - add userIds to narrow it to specific people. Cannot be combined with isPersonal.',
				),
			sort: z.string().optional().describe('The field to sort results by'),
			order: z.enum(['asc', 'desc']).optional().describe('Sort direction'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number (1-based)'),
			pageSize: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Number of results per page (max 100)'),
			isPersonal: z
				.boolean()
				.optional()
				.describe(
					'Selects which kind of To-Do to return. Personal and team To-Dos cannot be returned by the same call: pass true for personal To-Dos (no team), and omit or pass false for team To-Dos. Omitting it returns team To-Dos ONLY. Cannot be combined with teamId.',
				),
			completed: z.boolean().optional().describe('Filter by completed status'),
			archived: z.boolean().optional().describe('Filter by archived status'),
			searchText: z
				.string()
				.optional()
				.describe('Search text to match against To-Do title and description'),
			title: z.string().optional().describe('Filter by exact title match'),
			userIds: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					"An array of user ids to filter To-Dos by assignee. Omit it alongside teamId to return the whole team; omit it with no teamId to return only the caller's own To-Dos. Personal To-Dos belonging to other people are never returned.",
				),
			dueDateFrom: day
				.optional()
				.describe(
					'Earliest due date to return, as YYYY-MM-DD (UTC). Inclusive.',
				),
			dueDateTo: day
				.optional()
				.describe(
					'Latest due date to return, as YYYY-MM-DD (UTC). Inclusive of the whole day, so a To-Do due at 17:00 on this date is returned.',
				),
		})
		.refine(
			(value) => !(value.isPersonal && value.teamId !== undefined),
			'Give isPersonal or teamId, not both',
		),
	'todos.listCompany': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Ninety uses 20.'),
		nextToken: z
			.string()
			.optional()
			.describe(
				"Opaque cursor from a previous response's pagination.nextToken. Omit to fetch the first page.",
			),
		completed: z.boolean().optional().describe('Filter by completed status'),
		archived: z
			.boolean()
			.optional()
			.describe('Include archived To-Dos (excluded by default)'),
		deleted: z
			.boolean()
			.optional()
			.describe('Include deleted To-Dos (excluded by default)'),
		searchText: z
			.string()
			.optional()
			.describe(
				'Search text to match against title, description, and comments',
			),
		title: z.string().optional().describe('Filter by title match'),
		sortBy: z
			.enum(['createdDate', 'completedDate', 'title'])
			.optional()
			.describe(
				'Field to sort results by. Defaults to insertion order when omitted.',
			),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort direction. Left out, Ninety uses desc.'),
	}),
	'todos.get': z.strictObject({ id: segment.describe('Its id.') }),
	'todos.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			completed: z
				.boolean()
				.optional()
				.describe('true when it is done, false to open it again.'),
			archived: z
				.boolean()
				.optional()
				.describe('true to archive it, false to bring it back.'),
			dueDate: moment.optional().describe('Due date in ISO format'),
			title: z.string().min(1).optional().describe('The title of the todo'),
			description: z
				.string()
				.optional()
				.describe('The description of the todo'),
			repeat: z
				.string()
				.optional()
				.describe('How often it comes back, such as weekly or monthly.'),
			userId: id
				.optional()
				.describe('Hand it to this person: an id from users.list.'),
			linkedItemId: id
				.optional()
				.describe(
					'The id of a Rock, Issue, or Milestone to link this existing To-Do to. Must be provided together with linkedItemType. The linked item must belong to the same company as the person who made the token.',
				),
			linkedItemType: z
				.enum(['rock', 'issue', 'milestone'])
				.optional()
				.describe('The type of item linkedItemId refers to.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.linkedItemId === undefined) ===
				(value.linkedItemType === undefined),
			'linkedItemId and linkedItemType go together',
		),
	'todos.moveToTeam': z.strictObject({
		id: segment.describe('Its id.'),
		teamId: id.describe('Team it moves to: an id from teams.listAvailable.'),
	}),
	'todos.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'todos.addComment': z.strictObject({
		id: segment.describe('Its id.'),
		text: z
			.string()
			.min(1)
			.describe(
				'The comment text. HTML is sanitized upstream, so send plain text unless you specifically need formatting.',
			),
	}),
	'todos.link': z.strictObject({
		todoId: segment.describe('Id of the To-Do.'),
		linkedItemId: id.describe(
			'The id of the existing Rock, Issue, or Milestone to link this To-Do to. Must belong to the same company as the person who made the token.',
		),
		linkedItemType: z
			.enum(['rock', 'issue', 'milestone'])
			.describe('The type of item linkedItemId refers to.'),
	}),
	'todos.unlink': z.strictObject({
		todoId: segment.describe('Id of the To-Do.'),
		linkedItemId: segment.describe('Id of the linked item.'),
	}),
	'teams.list': z.strictObject({}),
	'teams.listAvailable': z.strictObject({}),
	'scores.getScorecard': z
		.strictObject({
			teamId: id.describe('The id of the Team whose Scorecard should be read'),
			periodInterval: z
				.enum(['weekly', 'monthly', 'quarterly', 'annual'])
				.optional()
				.describe(
					"Which of the Team's Scorecards to read. Every Team has one Scorecard per interval. Defaults to weekly.",
				),
			window: z
				.enum(['default', 'qtd', 'ytd', 'currentQuarter', 'currentYear'])
				.optional()
				.describe(
					'Which periods to give. Left out, it is the last 13. Leave it out when you give date: the two do not go together. Not every window fits every interval.',
				),
			date: day
				.optional()
				.describe('Only the period this day is in. Leave out window then.'),
		})
		.refine(
			(value) => value.date === undefined || value.window === undefined,
			'Give date or window, not both',
		),
	'scores.get': z.strictObject({
		kpiId: segment.describe('Id of the KPI, from kpis.list.'),
		date: day.describe(
			"The score returned is the one for the period containing this calendar date. Any date inside the period works - Ninety moves it to the period boundary using the company's weekly start day and fiscal calendar, so for a weekly KPI every day of the same week returns that week's score. The period actually resolved is reported back as periodStartDate and label.",
		),
	}),
	'kpis.listGroups': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Ninety uses 20.'),
		nextToken: z
			.string()
			.optional()
			.describe(
				"Opaque cursor from a previous response's pagination.nextToken. Omit to fetch the first page.",
			),
	}),
	'kpis.listCompany': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Ninety uses 20.'),
		nextToken: z
			.string()
			.optional()
			.describe(
				"Opaque cursor from a previous response's pagination.nextToken. Omit to fetch the first page.",
			),
		scoresFrom: day
			.optional()
			.describe(
				'The earliest periodDisplayDate of the scores returned with each KPI. Inclusive. Defaults to 365 days before scoresTo, and may be at most 366 days before it.',
			),
		scoresTo: day
			.optional()
			.describe(
				'The latest periodDisplayDate of the scores returned with each KPI. Inclusive. Defaults to today in UTC.',
			),
	}),
	'kpis.list': z.strictObject({
		excludeKpiIds: z
			.array(id)
			.min(1)
			.optional()
			.describe('Array of KPI ids to exclude from the response'),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Which page to give, from 0.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to give on a page.'),
		periodInterval: z
			.enum(['weekly', 'monthly', 'quarterly', 'annual'])
			.optional()
			.describe('Limits results to KPIs with the specified period interval'),
		searchOwner: z
			.string()
			.optional()
			.describe(
				'The name, or part of the name, of the owner of the KPIs to retrieve',
			),
		searchText: z
			.string()
			.optional()
			.describe('Text to search for in the KPI title or description'),
		searchTitle: z
			.string()
			.optional()
			.describe('Text to search for in the KPI title only'),
		teamId: id
			.optional()
			.describe(
				"Limits results to KPIs on the given Team's Scorecards. Omit to search every KPI the caller can see.",
			),
		sortField: z
			.enum(['id', 'owner', 'title'])
			.optional()
			.describe('The field to sort KPIs by'),
		sortDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('The sort direction for the selected sort field'),
		unassignedOnly: z
			.boolean()
			.optional()
			.describe('Only include KPIs that have no owner assigned'),
		userIds: z
			.array(id)
			.min(1)
			.optional()
			.describe('An array of user ids to filter KPIs by owner'),
	}),
	'scores.update': z
		.strictObject({
			kpiId: segment.describe('Id of the KPI, from kpis.list.'),
			periodStartDate: moment.describe('A day in the period.'),
			value: z
				.number()
				.nullable()
				.optional()
				.describe('The score value. Omit to leave unchanged; null clears it.'),
			note: z
				.string()
				.nullable()
				.optional()
				.describe('The note. Omit to leave unchanged; null clears it.'),
			goal: z
				.union([
					z.strictObject({
						orientation: z.enum(['gt', 'gte', 'lt', 'lte', 'equal']),
						value: z.number(),
					}),
					z.strictObject({
						orientation: z.enum(['inside', 'outside']),
						min: z.number(),
						max: z.number(),
					}),
				])
				.nullable()
				.optional()
				.describe(
					'Goal for this period only. null takes it away. The goal of the KPI itself stays.',
				),
		})
		.refine(
			(value) =>
				value.value !== undefined ||
				value.note !== undefined ||
				value.goal !== undefined,
			'Give value, note or goal',
		),
	'scores.delete': z.strictObject({
		kpiId: segment.describe('Id of the KPI, from kpis.list.'),
		periodStartDate: moment.describe('A day in the period.'),
	}),
	'scores.enterMany': z.strictObject({
		items: z
			.array(batchScoreItemInput)
			.min(1)
			.max(100)
			.describe(
				'Between 1 and 100 scores to write. Each one names a KPI and a period; a KPI may appear more than once as long as each appearance targets a different period.',
			),
	}),
	'scores.create': z.strictObject({
		kpiId: segment.describe('Id of the KPI, from kpis.list.'),
		value: z.number().describe('The score value'),
		periodStartDate: moment.describe('A day in the period.'),
	}),
	'scores.deleteNote': z.strictObject({
		kpiId: segment.describe('Id of the KPI, from kpis.list.'),
		periodStartDate: moment.describe('A day in the period.'),
	}),
	'rocks.list': z.strictObject({
		sortField: z
			.enum([
				'title',
				'statusCode',
				'dueDate',
				'completedDate',
				'owner',
				'team',
				'dueDateQuarter',
			])
			.optional()
			.describe('Field to sort Rocks by. Defaults to dueDate.'),
		sortDirection: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe('Sort direction. Defaults to DESC.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Number of items per page (max 200). Defaults to 10.'),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.max(1000)
			.optional()
			.describe('Page index (0-based, max 1000). Defaults to 0.'),
		teamId: id.optional().describe('Filter Rocks by team id'),
		userId: id.optional().describe('Filter Rocks by owner user id'),
		statusCode: z
			.enum(['OFF_TRACK', 'ON_TRACK', 'DONE', 'CANCELED', 'DRAFT'])
			.optional()
			.describe(
				'Filter Rocks by status: OFF_TRACK, ON_TRACK, DONE, CANCELED, DRAFT',
			),
		levelCode: z
			.enum(['USER', 'COMPANY_AND_DEPARTMENT', 'COMPANY', 'DEPARTMENT'])
			.optional()
			.describe(
				'Filter Rocks by level: USER, COMPANY_AND_DEPARTMENT, COMPANY, DEPARTMENT',
			),
		futureScope: z
			.enum(['Current', 'Next', 'Later', 'Future', 'all'])
			.optional()
			.describe(
				'Filter by future scope: Current, Next, Later, Future, all (returns Rocks across all future scopes)',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'True for archived Rocks only, false (default) for active Rocks only',
			),
		searchText: z
			.string()
			.optional()
			.describe('Filter Rocks by title or description text'),
		includeRockGoals: z
			.boolean()
			.optional()
			.describe('When true, linked goals are included in the response'),
		userIds: idList
			.optional()
			.describe(
				'Comma-separated list of user ids to filter Rocks by (alternative to userId for multiple users)',
			),
	}),
	'rocks.listCompany': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Ninety uses 20.'),
		nextToken: z
			.string()
			.optional()
			.describe(
				"Opaque cursor from a previous response's pagination.nextToken. Omit to fetch the first page.",
			),
		completed: z.boolean().optional().describe('Filter by completed status'),
		archived: z
			.boolean()
			.optional()
			.describe('Include archived Rocks (excluded by default)'),
		deleted: z
			.boolean()
			.optional()
			.describe('Include deleted Rocks (excluded by default)'),
		searchText: z
			.string()
			.optional()
			.describe('Search text to match against title and description'),
		title: z.string().optional().describe('Filter by title match'),
		sortBy: z
			.enum(['createdDate', 'completedDate', 'title', 'dueDate', 'id'])
			.optional()
			.describe('Field to sort results by. Defaults to dueDate.'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort direction. Left out, Ninety uses desc.'),
	}),
	'rocks.get': z.strictObject({ id: segment.describe('Its id.') }),
	'rocks.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			userId: id.optional().describe('The id of the user who owns the Rock'),
			title: z.string().min(1).optional().describe('The title of the Rock'),
			description: z
				.string()
				.optional()
				.describe('The description of the Rock'),
			statusCode: z
				.enum(['OFF_TRACK', 'ON_TRACK', 'DONE', 'CANCELED', 'DRAFT'])
				.optional()
				.describe(
					'The status of the Rock: OFF_TRACK, ON_TRACK, DONE, CANCELED, DRAFT',
				),
			levelCode: z
				.enum(['USER', 'COMPANY_AND_DEPARTMENT', 'COMPANY', 'DEPARTMENT'])
				.optional()
				.describe(
					'The level of the Rock: USER, COMPANY_AND_DEPARTMENT, COMPANY, DEPARTMENT',
				),
			quarter: z
				.enum(['Q1', 'Q2', 'Q3', 'Q4', 'None'])
				.optional()
				.describe('The quarter associated with the Rock: Q1, Q2, Q3, Q4, None'),
			dueDate: moment
				.optional()
				.describe('The due date of the Rock (ISO 8601)'),
			rockQuarterYearDueDate: moment
				.optional()
				.describe('The quarter-aligned year due date of the Rock (ISO 8601)'),
			archived: z
				.boolean()
				.optional()
				.describe('true to archive it, false to bring it back.'),
			futureScope: z
				.enum(['Current', 'Next', 'Later', 'Future'])
				.optional()
				.describe('The future scope of the Rock: Current, Next, Later, Future'),
			linkedItemId: id
				.optional()
				.describe(
					'The id of a To-Do, Issue, or Milestone to link this existing Rock to. Must be provided together with linkedItemType. The linked item must belong to the same company as the person who made the token.',
				),
			linkedItemType: z
				.enum(['todo', 'issue', 'milestone'])
				.optional()
				.describe('The type of item linkedItemId refers to.'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.linkedItemId === undefined) ===
				(value.linkedItemType === undefined),
			'linkedItemId and linkedItemType go together',
		),
	'rocks.moveToTeam': z.strictObject({
		id: segment.describe('Its id.'),
		teamId: id.describe('Team it moves to: an id from teams.listAvailable.'),
	}),
	'rocks.setTeams': z.strictObject({
		id: segment.describe('Its id.'),
		additionalTeamIds: z
			.array(id)
			.describe(
				'All other teams that can see the Rock: ids from teams.listAvailable.',
			),
	}),
	'rocks.delete': z.strictObject({ id: segment.describe('Its id.') }),
	'rocks.listMilestones': z.strictObject({ id: segment.describe('Its id.') }),
	'rocks.create': z
		.strictObject({
			rock: createRockDataInput.describe('The Rock data'),
			addCreatorToFollowersList: z
				.boolean()
				.optional()
				.describe(
					"When true, the person who made the token is added to the Rock's followers list. Left out, Ninety uses false.",
				),
			linkedItemId: id
				.optional()
				.describe(
					'The id of a To-Do, Issue, or Milestone to link the new Rock to. Must be provided together with linkedItemType. The linked item must belong to the same company as the person who made the token.',
				),
			linkedItemType: z
				.enum(['todo', 'issue', 'milestone'])
				.optional()
				.describe('The type of item linkedItemId refers to.'),
		})
		.refine(
			(value) =>
				(value.linkedItemId === undefined) ===
				(value.linkedItemType === undefined),
			'linkedItemId and linkedItemType go together',
		),
	'rocks.link': z.strictObject({
		rockId: segment.describe('Id of the Rock.'),
		linkedItemId: id.describe(
			'The id of the existing To-Do, Issue, or Milestone to link this Rock to. Must belong to the same company as the person who made the token.',
		),
		linkedItemType: z
			.enum(['todo', 'issue', 'milestone'])
			.describe('The type of item linkedItemId refers to.'),
	}),
	'rocks.unlink': z.strictObject({
		rockId: segment.describe('Id of the Rock.'),
		linkedItemId: segment.describe('Id of the linked item.'),
	}),
	'milestones.listCompany': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum number of items to return. Left out, Ninety uses 20.'),
		nextToken: z
			.string()
			.optional()
			.describe(
				"Opaque cursor from a previous response's pagination.nextToken. Omit to fetch the first page.",
			),
		completed: z.boolean().optional().describe('Filter by completed status'),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Include Milestones whose parent Rock is archived (excluded by default)',
			),
		deleted: z
			.boolean()
			.optional()
			.describe(
				'Include deleted Milestones, or Milestones whose parent Rock is deleted (excluded by default)',
			),
		searchText: z
			.string()
			.optional()
			.describe('Search text to match against title and description'),
		title: z.string().optional().describe('Filter by title match'),
		sortBy: z
			.enum(['createdDate', 'completedDate', 'title', 'dueDate', 'id'])
			.optional()
			.describe('Field to sort results by. Defaults to dueDate.'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort direction. Left out, Ninety uses desc.'),
	}),
	'milestones.get': z.strictObject({ id: segment.describe('Its id.') }),
	'milestones.update': z
		.strictObject({
			id: segment.describe('Its id.'),
			title: z
				.string()
				.min(1)
				.optional()
				.describe('The title of the Milestone'),
			description: z
				.string()
				.optional()
				.describe('The description of the Milestone'),
			dueDate: moment
				.optional()
				.describe('The due date of the Milestone (ISO 8601)'),
			isDone: z
				.boolean()
				.optional()
				.describe('Set to true to mark the Milestone as done'),
			ownedByUserId: id
				.optional()
				.describe('The id of the user who owns this Milestone'),
			completedDate: moment
				.optional()
				.describe(
					'The date the Milestone was completed (ISO 8601). Provide when setting isDone to true.',
				),
			followers: z
				.array(z.string())
				.optional()
				.describe('Array of user ids who are following this Milestone'),
		})
		.refine(
			({ id: record, ...rest }) =>
				Object.values(rest).some((part) => part !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => !value.isDone || value.completedDate !== undefined,
			'isDone needs completedDate',
		),
	'milestones.create': z
		.strictObject({
			rockId: id.describe('The id of the Rock this Milestone belongs to'),
			title: z.string().min(1).describe('The title of the Milestone'),
			dueDate: moment.describe('The due date of the Milestone (ISO 8601)'),
			teamId: id.describe('Team of the milestone: the one of its Rock.'),
			description: z
				.string()
				.optional()
				.describe('The description of the Milestone'),
			userOrdinal: z
				.number()
				.int()
				.optional()
				.describe(
					'The ordinal position of this Milestone for the user (0-based)',
				),
			toDoId: id.optional().describe('The id of a related To-Do item, if any'),
			isDone: z
				.boolean()
				.optional()
				.describe('True if the Milestone is already done at creation time'),
			completedDate: moment
				.optional()
				.describe(
					'The date the Milestone was completed (ISO 8601). Required when isDone is true.',
				),
		})
		.refine(
			(value) => !value.isDone || value.completedDate !== undefined,
			'isDone needs completedDate',
		),
	'users.list': z.strictObject({
		includeInactive: z
			.boolean()
			.optional()
			.describe(
				'Include deactivated Users in the response. Defaults to false, so only active Users are returned.',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Return only the User at this email address, matched case-insensitively against the primaryEmail in the response. An address nobody in the company uses returns an empty array, not an error.',
			),
	}),
	'users.listForTeam': z.strictObject({
		teamId: segment.describe('The Team id'),
		includeInactive: z
			.boolean()
			.optional()
			.describe(
				'Include deactivated Users in the response. Defaults to false, so only active Users are returned.',
			),
	}),
	'users.get': z.strictObject({ id: segment.describe('Its id.') }),
	'meetings.getNext': z.strictObject({
		teamId: id.describe(
			'The id of the Team whose next Meeting to return. Discoverable via teams.list.',
		),
	}),
	'meetings.list': z.strictObject({
		teamId: id.describe(
			'The id of the Team whose past Meetings to return. Discoverable via teams.list.',
		),
		meetingType: z
			.enum([
				'level10',
				'quarterly',
				'annualDayOne',
				'annualDayTwo',
				'focusDay',
				'visionBuildingDayOne',
				'visionBuildingDayTwo',
				'weeklyOneOnOne',
				'custom',
				'other',
			])
			.optional()
			.describe(
				"Which kind of Meeting to return. Ninety filters to exactly one kind per call, so reading a Team's Weekly Meetings and its Quarterlies takes two calls. level10 is the Weekly Meeting. An annual session is stored as two chained documents, and a past read only ever returns the second: annualDayOne and annualDayTwo both select the same day-two rows, because Ninety rewrites the former to the latter for past Meetings. Left out, Ninety uses level10.",
			),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(10)
			.max(100)
			.optional()
			.describe(
				'How many Meetings to return per page. Left out, Ninety uses 25.',
			),
	}),
	'meetings.listCompany': z.strictObject({
		meetingType: z
			.enum([
				'level10',
				'quarterly',
				'annualDayOne',
				'annualDayTwo',
				'focusDay',
				'visionBuildingDayOne',
				'visionBuildingDayTwo',
				'weeklyOneOnOne',
				'custom',
				'other',
			])
			.optional()
			.describe(
				"Which kind of Meeting to return, across every Team. One kind per call, so reading the company's Weekly Meetings and its Quarterlies takes two calls. level10 is the Weekly Meeting. Same rules as meetings.list: annualDayOne and annualDayTwo both return the second day of each annual session, and other returns every Meeting that is not a Weekly, Quarterly or Annual Meeting. Left out, Ninety uses level10.",
			),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.max(100000)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(10)
			.max(100)
			.optional()
			.describe(
				'How many Meetings to return per page. Left out, Ninety uses 25.',
			),
	}),
	'meetings.get': z.strictObject({
		meetingId: segment.describe('Id of the meeting, from meetings.list.'),
	}),
	'teams.getVision': z.strictObject({
		teamId: segment.describe(
			'The id of the Team whose V/TO to return. Discoverable via teams.list.',
		),
	}),
	'orgChart.get': z.strictObject({
		seatIds: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				"Scopes the chart to these Seats plus each one's ancestor chain, instead of every Seat on the chart. Each named Seat's responsibilities carry full detail (id and description); an ancestor pulled in only for tree structure keeps the trimmed summary shape. Omit to list every Seat with the summary shape. An id not on the chart fails the call rather than being silently dropped.",
			),
	}),
	'orgChart.listSeats': z.strictObject({
		chartId: id
			.optional()
			.describe(
				'Only the Seats on this chart. Omit for the Seats on every chart in the company. A chartId that is not a live chart in your company returns an empty page.',
			),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.max(10000)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many Seats to return per page. Left out, Ninety uses 25.'),
	}),
	'orgChart.listHolders': z.strictObject({
		chartId: id
			.optional()
			.describe(
				'Only the holders of Seats on this chart. Omit for every chart in the company. A chartId that is not a live chart in your company returns an empty page.',
			),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.max(10000)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many Seat holders to return per page. Left out, Ninety uses 100.',
			),
	}),
	'headlines.list': z.strictObject({
		teamId: id.describe(
			'The id of the Team whose Headlines to return. Discoverable via teams.listAvailable.',
		),
		isCascadedMessage: z
			.boolean()
			.optional()
			.describe(
				'Return Cascading Messages instead of Headlines. The two share one collection and are never mixed in a response: this selects which kind you get. Left out, Ninety uses false.',
			),
		includeDiscussed: z
			.boolean()
			.optional()
			.describe(
				'Also return Headlines that have already been discussed. Discussed Headlines are left out by default, which is what the app shows.',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Return archived Headlines instead of active ones. Archiving is separate from being discussed, so this is a different list rather than a wider one. Left out, Ninety uses false.',
			),
		searchText: z
			.string()
			.optional()
			.describe('Free-text search across the title and body'),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(5)
			.max(200)
			.optional()
			.describe(
				'How many Headlines to return per page. Left out, Ninety uses 25.',
			),
	}),
	'headlines.create': z.strictObject({
		title: z
			.string()
			.min(1)
			.describe('The Headline itself, as one line of plain text'),
		teamId: id.describe(
			'id of the Team the Headline is for. Discoverable via teams.listAvailable.',
		),
		description: z.string().optional().describe('HTML body of the Headline'),
		userId: id
			.optional()
			.describe(
				'id of the User the Headline is about or owned by. Defaults to the person who made the token, who is recorded as the creator either way. Must be in the same company - anyone else is rejected with a 403.',
			),
		isCascadedMessage: z
			.boolean()
			.optional()
			.describe(
				'Create a Cascading Message rather than a Headline. Left out, Ninety uses false.',
			),
	}),
	'headlines.listCompany': z.strictObject({
		teamId: id
			.optional()
			.describe(
				'Only Headlines on this Team. Narrows the company-wide list; it never widens it.',
			),
		isCascadedMessage: z
			.boolean()
			.optional()
			.describe(
				'Return Cascading Messages instead of Headlines. The two share one collection and are never mixed in a response: this selects which kind you get. Left out, Ninety uses false.',
			),
		includeDiscussed: z
			.boolean()
			.optional()
			.describe(
				'Also return Headlines that have already been discussed. Discussed Headlines are left out by default, which is what the app shows.',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Return archived Headlines instead of active ones. Archiving is separate from being discussed, so this is a different list rather than a wider one. Left out, Ninety uses false.',
			),
		searchText: z
			.string()
			.optional()
			.describe('Free-text search across the title and body'),
		sortBy: z
			.enum(['createdDate', 'title', 'owner'])
			.optional()
			.describe(
				'Field to sort by. Defaults to createdDate. owner sorts by the owner’s name.',
			),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort direction. Left out, Ninety uses desc.'),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many Headlines to return per page. Left out, Ninety uses 25.',
			),
	}),
	'reviews.listCompany': z.strictObject({
		type: z
			.enum(['quarterly', 'annual'])
			.describe(
				'Which kind of Conversation to list. Each type is its own list, as in the app - read both with two calls.',
			),
		userId: id
			.optional()
			.describe(
				'Only Conversations with this User as the manager or the managee',
			),
		completed: z
			.boolean()
			.optional()
			.describe(
				'Filter by completion. Omit for both completed and open Conversations.',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Return archived Conversations instead of active ones. Left out, Ninety uses false.',
			),
		searchText: z
			.string()
			.optional()
			.describe('Case-insensitive match against the title'),
		sortBy: z
			.enum(['dueDate', 'completedDate'])
			.optional()
			.describe(
				'Field to sort by. Defaults to dueDate ascending, or completedDate descending when completed is true.',
			),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Sort direction for sortBy, desc when omitted. Ignored without sortBy, whose own default carries its direction.',
			),
		pageIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Which page to return, counting from 0. Left out, Ninety uses 0.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many Conversations to return per page. Left out, Ninety uses 25.',
			),
	}),
};

export const ninetyEndpointOutputSchemas = {
	'issues.list': z.looseObject({
		items: z.array(issueResponseReply),
		totalCount: count.nullish(),
		params: issuesQueryParamsResponseReply.nullish(),
	}),
	'issues.listCompany': z.looseObject({
		data: z.array(issueSummaryResponseReply),
		pagination: issueSummaryPaginationReply.nullish(),
	}),
	'issues.listPriorities': z.looseObject({
		priorityNames: issuePriorityNamesReply.nullable(),
	}),
	'issues.get': z.looseObject({
		id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		archived: flag.nullish(),
		archivedDate: text.nullish(),
		completed: flag.nullish(),
		completedDate: text.nullish(),
		createdBy: text.nullish(),
		deleted: flag.nullish(),
		description: text.nullish(),
		intervalCode: text.nullish(),
		rating: map.nullish(),
		priority: count.nullish(),
		title: text.nullish(),
		createdDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'issues.update': z.looseObject({
		id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		archived: flag.nullish(),
		archivedDate: text.nullish(),
		completed: flag.nullish(),
		completedDate: text.nullish(),
		createdBy: text.nullish(),
		deleted: flag.nullish(),
		description: text.nullish(),
		intervalCode: text.nullish(),
		rating: map.nullish(),
		priority: count.nullish(),
		title: text.nullish(),
		createdDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'issues.moveToTeam': z.looseObject({
		id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		archived: flag.nullish(),
		archivedDate: text.nullish(),
		completed: flag.nullish(),
		completedDate: text.nullish(),
		createdBy: text.nullish(),
		deleted: flag.nullish(),
		description: text.nullish(),
		intervalCode: text.nullish(),
		rating: map.nullish(),
		priority: count.nullish(),
		title: text.nullish(),
		createdDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'issues.delete': z.null(),
	'issues.create': z.looseObject({
		id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		archived: flag.nullish(),
		archivedDate: text.nullish(),
		completed: flag.nullish(),
		completedDate: text.nullish(),
		createdBy: text.nullish(),
		deleted: flag.nullish(),
		description: text.nullish(),
		intervalCode: text.nullish(),
		rating: map.nullish(),
		priority: count.nullish(),
		title: text.nullish(),
		createdDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'issues.addComment': z.array(commentResponseReply),
	'issues.link': z.looseObject({
		id: text,
		issueId: text.nullish(),
		linkedItemId: text.nullish(),
		linkedItemType: text.nullish(),
		createdDate: text.nullish(),
	}),
	'issues.unlink': z.null(),
	'todos.create': z.looseObject({
		id: text,
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isPersonal: flag.nullish(),
		completed: flag.nullish(),
		archived: flag.nullish(),
		teamId: text.nullish(),
		teamName: text.nullish(),
		userId: text.nullish(),
		companyId: text.nullish(),
		createdDate: text.nullish(),
		updatedDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'todos.list': z.looseObject({
		items: z.array(todoResponseReply),
		totalCount: count.nullish(),
	}),
	'todos.listCompany': z.looseObject({
		data: z.array(todoSummaryResponseReply),
		pagination: todoSummaryPaginationReply.nullish(),
	}),
	'todos.get': z.looseObject({
		id: text,
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isPersonal: flag.nullish(),
		completed: flag.nullish(),
		archived: flag.nullish(),
		teamId: text.nullish(),
		teamName: text.nullish(),
		userId: text.nullish(),
		companyId: text.nullish(),
		createdDate: text.nullish(),
		updatedDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'todos.update': z.looseObject({
		id: text,
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isPersonal: flag.nullish(),
		completed: flag.nullish(),
		archived: flag.nullish(),
		teamId: text.nullish(),
		teamName: text.nullish(),
		userId: text.nullish(),
		companyId: text.nullish(),
		createdDate: text.nullish(),
		updatedDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'todos.moveToTeam': z.looseObject({
		id: text,
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isPersonal: flag.nullish(),
		completed: flag.nullish(),
		archived: flag.nullish(),
		teamId: text.nullish(),
		teamName: text.nullish(),
		userId: text.nullish(),
		companyId: text.nullish(),
		createdDate: text.nullish(),
		updatedDate: text.nullish(),
		comments: z.array(commentResponseReply).nullish(),
	}),
	'todos.delete': z.null(),
	'todos.addComment': z.array(commentResponseReply),
	'todos.link': z.looseObject({
		id: text,
		todoId: text.nullish(),
		linkedItemId: text.nullish(),
		linkedItemType: text.nullish(),
		createdDate: text.nullish(),
	}),
	'todos.unlink': z.null(),
	'teams.list': z.array(teamResponseReply),
	'teams.listAvailable': z.array(availableTeamResponseReply),
	'scores.getScorecard': z.looseObject({
		id: text,
		name: text.nullish(),
		periodInterval: text.nullish(),
		teamId: text.nullish(),
		periods: z.array(scorecardPeriodReply).nullish(),
		groups: z.array(scorecardGroupReply).nullish(),
	}),
	'scores.get': kpiScoreResponseReply,
	'kpis.listGroups': z.looseObject({
		data: z.array(kpiGroupSummaryResponseReply),
		pagination: kpiGroupSummaryPaginationReply.nullish(),
	}),
	'kpis.listCompany': z.looseObject({
		data: z.array(companyKpiResponseReply),
		pagination: companyKpiPaginationReply.nullish(),
	}),
	'kpis.list': z.looseObject({
		currentPage: count.nullish(),
		items: z.array(kpiQueryItemResponseReply),
		itemsCount: count.nullish(),
		totalCount: count.nullish(),
		totalPages: count.nullish(),
	}),
	'scores.update': z.looseObject({
		id: text,
		periodStartDate: text.nullish(),
		value: count.nullish(),
		note: text.nullish(),
		goal: z.union([periodValueGoalReply, periodRangeGoalReply, map]).nullish(),
	}),
	'scores.delete': z.null(),
	'scores.enterMany': written,
	'scores.create': z.looseObject({
		id: text,
		value: count.nullish(),
		periodStartDate: text.nullish(),
	}),
	'scores.deleteNote': z.null(),
	'rocks.list': z.looseObject({
		items: z.array(rockResponseReply),
		totalCount: count.nullish(),
	}),
	'rocks.listCompany': z.looseObject({
		data: z.array(rockSummaryResponseReply),
		pagination: rockSummaryPaginationReply.nullish(),
	}),
	'rocks.get': z.looseObject({
		_id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		deleted: flag.nullish(),
		completed: flag.nullish(),
		dueDate: text.nullish(),
		originalDueDate: text.nullish(),
		statusCode: text.nullish(),
		levelCode: text.nullish(),
		quarter: text.nullish(),
		futureScope: text.nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		updatedBy: text.nullish(),
		archivedDate: text.nullish(),
		completedDate: text.nullish(),
		createdByUserId: text.nullish(),
		ordinal: count.nullish(),
		userOrdinal: count.nullish(),
		planningBoardOrdinal: count.nullish(),
		comments: z.array(map).nullish(),
		attachments: z.array(map).nullish(),
		followers: z.array(text).nullish(),
		additionalTeamIds: z.array(text).nullish(),
		rockQuarterYearDueDate: text.nullish(),
		dueDateQuarter: text.nullish(),
		milestones: z.array(milestoneResponseReply).nullish(),
	}),
	'rocks.update': z.looseObject({
		_id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		deleted: flag.nullish(),
		completed: flag.nullish(),
		dueDate: text.nullish(),
		originalDueDate: text.nullish(),
		statusCode: text.nullish(),
		levelCode: text.nullish(),
		quarter: text.nullish(),
		futureScope: text.nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		updatedBy: text.nullish(),
		archivedDate: text.nullish(),
		completedDate: text.nullish(),
		createdByUserId: text.nullish(),
		ordinal: count.nullish(),
		userOrdinal: count.nullish(),
		planningBoardOrdinal: count.nullish(),
		comments: z.array(map).nullish(),
		attachments: z.array(map).nullish(),
		followers: z.array(text).nullish(),
		additionalTeamIds: z.array(text).nullish(),
		rockQuarterYearDueDate: text.nullish(),
		dueDateQuarter: text.nullish(),
		milestones: z.array(milestoneResponseReply).nullish(),
	}),
	'rocks.moveToTeam': z.looseObject({
		_id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		deleted: flag.nullish(),
		completed: flag.nullish(),
		dueDate: text.nullish(),
		originalDueDate: text.nullish(),
		statusCode: text.nullish(),
		levelCode: text.nullish(),
		quarter: text.nullish(),
		futureScope: text.nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		updatedBy: text.nullish(),
		archivedDate: text.nullish(),
		completedDate: text.nullish(),
		createdByUserId: text.nullish(),
		ordinal: count.nullish(),
		userOrdinal: count.nullish(),
		planningBoardOrdinal: count.nullish(),
		comments: z.array(map).nullish(),
		attachments: z.array(map).nullish(),
		followers: z.array(text).nullish(),
		additionalTeamIds: z.array(text).nullish(),
		rockQuarterYearDueDate: text.nullish(),
		dueDateQuarter: text.nullish(),
		milestones: z.array(milestoneResponseReply).nullish(),
	}),
	'rocks.setTeams': z.looseObject({
		_id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		deleted: flag.nullish(),
		completed: flag.nullish(),
		dueDate: text.nullish(),
		originalDueDate: text.nullish(),
		statusCode: text.nullish(),
		levelCode: text.nullish(),
		quarter: text.nullish(),
		futureScope: text.nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		updatedBy: text.nullish(),
		archivedDate: text.nullish(),
		completedDate: text.nullish(),
		createdByUserId: text.nullish(),
		ordinal: count.nullish(),
		userOrdinal: count.nullish(),
		planningBoardOrdinal: count.nullish(),
		comments: z.array(map).nullish(),
		attachments: z.array(map).nullish(),
		followers: z.array(text).nullish(),
		additionalTeamIds: z.array(text).nullish(),
		rockQuarterYearDueDate: text.nullish(),
		dueDateQuarter: text.nullish(),
		milestones: z.array(milestoneResponseReply).nullish(),
	}),
	'rocks.delete': z.looseObject({
		_id: text,
		userId: text.nullish(),
		teamId: text.nullish(),
		companyId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		deleted: flag.nullish(),
		completed: flag.nullish(),
		dueDate: text.nullish(),
		originalDueDate: text.nullish(),
		statusCode: text.nullish(),
		levelCode: text.nullish(),
		quarter: text.nullish(),
		futureScope: text.nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		updatedBy: text.nullish(),
		archivedDate: text.nullish(),
		completedDate: text.nullish(),
		createdByUserId: text.nullish(),
		ordinal: count.nullish(),
		userOrdinal: count.nullish(),
		planningBoardOrdinal: count.nullish(),
		comments: z.array(map).nullish(),
		attachments: z.array(map).nullish(),
		followers: z.array(text).nullish(),
		additionalTeamIds: z.array(text).nullish(),
		rockQuarterYearDueDate: text.nullish(),
		dueDateQuarter: text.nullish(),
		milestones: z.array(milestoneResponseReply).nullish(),
	}),
	'rocks.listMilestones': z.looseObject({
		_id: text,
		companyId: text.nullish(),
		rockId: text.nullish(),
		teamId: text.nullish(),
		ownedByUserId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isDone: flag.nullish(),
		isDeleted: flag.nullish(),
		completedDate: text.nullish(),
		userOrdinal: count.nullish(),
		followers: z.array(text).nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		toDoId: text.nullish(),
	}),
	'rocks.create': z.array(rockResponseReply),
	'rocks.link': z.looseObject({
		id: text,
		rockId: text.nullish(),
		linkedItemId: text.nullish(),
		linkedItemType: text.nullish(),
		createdDate: text.nullish(),
	}),
	'rocks.unlink': z.null(),
	'milestones.listCompany': z.looseObject({
		data: z.array(milestoneSummaryResponseReply),
		pagination: milestoneSummaryPaginationReply.nullish(),
	}),
	'milestones.get': z.looseObject({
		_id: text,
		companyId: text.nullish(),
		rockId: text.nullish(),
		teamId: text.nullish(),
		ownedByUserId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isDone: flag.nullish(),
		isDeleted: flag.nullish(),
		completedDate: text.nullish(),
		userOrdinal: count.nullish(),
		followers: z.array(text).nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		toDoId: text.nullish(),
	}),
	'milestones.update': z.looseObject({
		_id: text,
		companyId: text.nullish(),
		rockId: text.nullish(),
		teamId: text.nullish(),
		ownedByUserId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isDone: flag.nullish(),
		isDeleted: flag.nullish(),
		completedDate: text.nullish(),
		userOrdinal: count.nullish(),
		followers: z.array(text).nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		toDoId: text.nullish(),
	}),
	'milestones.create': z.looseObject({
		_id: text,
		companyId: text.nullish(),
		rockId: text.nullish(),
		teamId: text.nullish(),
		ownedByUserId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		dueDate: text.nullish(),
		isDone: flag.nullish(),
		isDeleted: flag.nullish(),
		completedDate: text.nullish(),
		userOrdinal: count.nullish(),
		followers: z.array(text).nullish(),
		createdBy: text.nullish(),
		createdDate: text.nullish(),
		updatedAt: text.nullish(),
		toDoId: text.nullish(),
	}),
	'users.list': z.array(companyUserResponseReply),
	'users.listForTeam': z.array(companyUserResponseReply),
	'users.get': z.looseObject({
		id: text,
		primaryEmail: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		role: text.nullish(),
		teamIds: z.array(text).nullish(),
	}),
	'meetings.getNext': z.looseObject({
		scheduleId: text.nullish(),
		teamId: text.nullish(),
		teamName: text.nullish(),
		meetingType: text.nullish(),
		cadence: text.nullish(),
		scheduledDate: text.nullish(),
		agendaId: text.nullish(),
		agendaName: text.nullish(),
		presenter: meetingPersonReply.nullish(),
		scribe: meetingPersonReply.nullish(),
		agenda: z.array(meetingAgendaItemReply),
		attendees: z.array(meetingPersonReply),
	}),
	'meetings.list': z.looseObject({
		items: z.array(meetingHistoryItemReply),
		totalCount: count.nullish(),
	}),
	'meetings.listCompany': z.looseObject({
		items: z.array(meetingHistoryItemReply),
		totalCount: count.nullish(),
	}),
	'meetings.get': z.looseObject({
		id: text,
		teamId: text.nullish(),
		date: text.nullish(),
		endDate: text.nullish(),
		meetingType: text.nullish(),
		name: text.nullish(),
		durationSeconds: count.nullish(),
		averageRating: count.nullish(),
		ratings: z.array(meetingRatingReply).nullish(),
		attendeeCount: count.nullish(),
		issuesTracked: count.nullish(),
		issuesSolved: count.nullish(),
		issueSolveRatePercent: count.nullish(),
		issueSolveRateTargetPercent: count.nullish(),
		presenterId: text.nullish(),
		agendaId: text.nullish(),
		notes: text.nullish(),
		presenter: meetingPersonReply.nullish(),
		attendees: z.array(meetingPersonReply).nullish(),
		doneHeadlines: z.array(meetingItemRefReply).nullish(),
		cascadingMessages: z.array(meetingItemRefReply).nullish(),
		workedIssues: z.array(meetingItemRefReply).nullish(),
		newTodos: z.array(meetingItemRefReply).nullish(),
		newRocks: z.array(meetingItemRefReply).nullish(),
	}),
	'teams.getVision': vtoResponseReply,
	'orgChart.get': z.looseObject({
		chartId: text.nullish(),
		seats: z.array(seatReply),
	}),
	'orgChart.listSeats': z.looseObject({
		items: z.array(companySeatResponseReply),
		totalCount: count.nullish(),
	}),
	'orgChart.listHolders': z.looseObject({
		items: z.array(companySeatHolderResponseReply),
		totalCount: count.nullish(),
	}),
	'headlines.list': z.looseObject({
		items: z.array(headlineResponseReply),
		totalCount: count.nullish(),
	}),
	'headlines.create': z.looseObject({
		id: text,
		teamId: text.nullish(),
		companyId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		userId: text.nullish(),
		createdByUserId: text.nullish(),
		createdDate: text.nullish(),
		completed: flag.nullish(),
		completedDate: text.nullish(),
		archived: flag.nullish(),
		isCascadedMessage: flag.nullish(),
		cascadedFromTeamId: text.nullish(),
	}),
	'headlines.listCompany': z.looseObject({
		items: z.array(headlineSummaryResponseReply),
		totalCount: count.nullish(),
	}),
	'reviews.listCompany': z.looseObject({
		items: z.array(conversationSummaryResponseReply),
		totalCount: count.nullish(),
	}),
};
