import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { TimetasticContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		TimetasticContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.code;
			throw new Error(
				`Invalid Timetastic ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Timetastic ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const schemaTimetasticWebApiResourceModelsDepartment = z.object({
	id: z.int(),
	organisationId: z.int().nullish(),
	name: z.string().nullish(),
	managerId: z.int().nullish(),
	bossId: z.int().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	archived: z.boolean().nullish(),
	userCount: z.int().nullish(),
	maxOff: z.int().nullish(),
});

const schemaTimetasticWebApiResourceModelsUser = z.object({
	id: z.int(),
	firstname: z.string().nullish(),
	surname: z.string().nullish(),
	admin: z.boolean().nullish(),
	director: z.boolean().nullish(),
	accountOwner: z.boolean().nullish(),
	organisationId: z.int().nullish(),
	departmentId: z.int().nullish(),
	allowanceUnit: z.string().nullish(),
	managerOfDepartments: z.array(z.int()).nullish(),
	bossOfDepartments: z.array(z.int()).nullish(),
	endDate: z.string().nullish(),
	departmentName: z.string().nullish(),
	allowanceRemaining: z.number().nullish(),
	hasLoggedOn: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
	approverId: z.int().nullish(),
	isApprover: z.boolean().nullish(),
	deptManagerId: z.int().nullish(),
	deptBossId: z.int().nullish(),
	startDate: z.string().nullish(),
	hasPublicHolidays: z.boolean().nullish(),
	userInitials: z.string().nullish(),
	countryCode: z.string().nullish(),
	currentYearAllowance: z.number().nullish(),
	nextYearAllowance: z.number().nullish(),
	userLinkedWithGoogle: z.boolean().nullish(),
	userManagedExternally: z.boolean().nullish(),
	mfaEnabled: z.boolean().nullish(),
	inviteSentTimeUtc: z.string().nullish(),
	inviteSentTimeHumanised: z.string().nullish(),
	yearStart: z.int().nullish(),
	accrualSystem: z.boolean().nullish(),
	isEmailConfirmed: z.boolean().nullish(),
});

const schemaTimetasticWebApiResourceModelsWorkingDay = z.object({
	dayOfWeek: z.string().nullish(),
	fromTimeAm: z.int().nullish(),
	toTimeAm: z.int().nullish(),
	fromTimePm: z.int().nullish(),
	toTimePm: z.int().nullish(),
	workingAm: z.boolean().nullish(),
	workingPm: z.boolean().nullish(),
});

const schemaTimetasticWebApiResourceModelsWorkSchedule = z.object({
	start: z.string().nullish(),
	repeat: z.string().nullish(),
	days: z.array(schemaTimetasticWebApiResourceModelsWorkingDay).nullish(),
});

const schemaTimetasticWebApiResourceModelsToilAllowance = z.object({
	separated: z.boolean().nullish(),
	earned: z.number().nullish(),
	broughtForward: z.number().nullish(),
	spent: z.number().nullish(),
	remaining: z.number().nullish(),
});

const schemaTimetasticWebApiResourceModelsLeaveAllowance = z.object({
	year: z.int(),
	allowance: z.number().nullish(),
	remaining: z.number().nullish(),
	used: z.number().nullish(),
	toil: schemaTimetasticWebApiResourceModelsToilAllowance.nullish(),
});

const schemaTimetasticWebApiResourceModelsUserDetail = z.object({
	id: z.int(),
	firstname: z.string().nullish(),
	surname: z.string().nullish(),
	admin: z.boolean().nullish(),
	director: z.boolean().nullish(),
	accountOwner: z.boolean().nullish(),
	organisationId: z.int().nullish(),
	departmentId: z.int().nullish(),
	allowanceUnit: z.string().nullish(),
	managerOfDepartments: z.array(z.int()).nullish(),
	bossOfDepartments: z.array(z.int()).nullish(),
	endDate: z.string().nullish(),
	departmentName: z.string().nullish(),
	allowanceRemaining: z.number().nullish(),
	hasLoggedOn: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
	approverId: z.int().nullish(),
	isApprover: z.boolean().nullish(),
	deptManagerId: z.int().nullish(),
	deptBossId: z.int().nullish(),
	startDate: z.string().nullish(),
	hasPublicHolidays: z.boolean().nullish(),
	userInitials: z.string().nullish(),
	countryCode: z.string().nullish(),
	currentYearAllowance: z.number().nullish(),
	nextYearAllowance: z.number().nullish(),
	userLinkedWithGoogle: z.boolean().nullish(),
	userManagedExternally: z.boolean().nullish(),
	mfaEnabled: z.boolean().nullish(),
	inviteSentTimeUtc: z.string().nullish(),
	inviteSentTimeHumanised: z.string().nullish(),
	yearStart: z.int().nullish(),
	accrualSystem: z.boolean().nullish(),
	isEmailConfirmed: z.boolean().nullish(),
	workingDays: z
		.array(schemaTimetasticWebApiResourceModelsWorkingDay)
		.nullish(),
	workSchedules: z
		.array(schemaTimetasticWebApiResourceModelsWorkSchedule)
		.nullish(),
	allowances: z
		.array(schemaTimetasticWebApiResourceModelsLeaveAllowance)
		.nullish(),
});

const schemaTimetasticCoreModelsApiModelsToils = z.object({
	total: z.number().nullish(),
	spent: z.number().nullish(),
	remaining: z.number().nullish(),
});

const schemaTimetasticCoreModelsApiModelsUserAllowanceResponse = z.object({
	year: z.int(),
	allowance: z.number().nullish(),
	toils: schemaTimetasticCoreModelsApiModelsToils.nullish(),
	carryForward: z.number().nullish(),
});

const schemaTimetasticCoreModelsApiModelsUsersAllowancesResponse = z.object({
	userId: z.int(),
	userAllowances: z
		.array(schemaTimetasticCoreModelsApiModelsUserAllowanceResponse)
		.nullish(),
});

const schemaTimetasticWebApiResourceModelsLeaveTypeResponse = z.object({
	id: z.int(),
	name: z.string().nullish(),
	organisationId: z.int().nullish(),
	deducted: z.boolean().nullish(),
	linkedToToil: z.boolean().nullish(),
	requiresApproval: z.boolean().nullish(),
	includeMaxOff: z.boolean().nullish(),
	isPrivate: z.boolean().nullish(),
	active: z.boolean().nullish(),
	isInUse: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	color: z.string().nullish(),
	icon: z.string().nullish(),
	calendarVisibility: z.int().nullish(),
	limitHours: z.number().nullish(),
	limitDays: z.number().nullish(),
});

const schemaTimetasticCoreModelsApiModelsHolidayApiModel = z.object({
	id: z.int(),
	dateRangeString: z.string().nullish(),
	startDateString: z.string().nullish(),
	endDateString: z.string().nullish(),
	startDate: z.string().nullish(),
	adjustedStartDateUtc: z.string().nullish(),
	startType: z.string().nullish(),
	endDate: z.string().nullish(),
	adjustedEndDateUtc: z.string().nullish(),
	endType: z.string().nullish(),
	userId: z.int().nullish(),
	userName: z.string().nullish(),
	requestedById: z.int().nullish(),
	leaveTypeId: z.int().nullish(),
	duration: z.number().nullish(),
	deduction: z.number().nullish(),
	actionerId: z.int().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	reason: z.string().nullish(),
	declineReason: z.string().nullish(),
	status: z.string().nullish(),
	autoApproved: z.boolean().nullish(),
	bookingUnit: z.string().nullish(),
	leaveType: z.string().nullish(),
});

const schemaTimetasticCoreModelsApiModelsHolidayListResponse = z.object({
	holidays: z
		.array(schemaTimetasticCoreModelsApiModelsHolidayApiModel)
		.nullable(),
	totalRecords: z.int().nullish(),
	pageNumber: z.int().nullish(),
	nextPageLink: z.string().nullish(),
	previousPageLink: z.string().nullish(),
});

const schemaTimetasticCoreCommandsAbsence = z.object({
	absenceType: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	detail: z.string().nullish(),
	entityId: z.int().nullish(),
	userId: z.int().nullable(),
	userName: z.string().nullish(),
	startUtc: z.string().nullish(),
	endUtc: z.string().nullish(),
});

const schemaTimetasticCoreCommandsAbsenceDay = z.object({
	date: z.string(),
	absences: z.array(schemaTimetasticCoreCommandsAbsence).nullish(),
});

const schemaTimetasticWebApiResourceModelsPublicHoliday = z.object({
	id: z.int(),
	name: z.string().nullish(),
	date: z.string().nullish(),
	formattedDate: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	countryCode: z.string().nullish(),
	bankHolidaySetId: z.int().nullish(),
	bankHolidaySetName: z.string().nullish(),
});

const schemaTimetasticCoreModelsWebhookEvent = z.object({
	id: z.int(),
	organisationId: z.int().nullish(),
	recordId: z.int().nullish(),
	userId: z.int().nullish(),
	retryCount: z.int().nullish(),
	eventType: z.int().nullish(),
	expiresAt: z.string().nullish(),
	timestamp: z.string().nullish(),
	isProcessed: z.boolean().nullish(),
	lastProcessedAt: z.string().nullish(),
	lastResponseCode: z.int().nullish(),
	nextAttempt: z.string().nullish(),
	type: z.int().nullish(),
});

const operations = {
	'departments.list': operation(
		'departments.list',
		'GET',
		'/api/departments',
		z.strictObject({}),
		z.array(schemaTimetasticWebApiResourceModelsDepartment),
		'List departments and staffing limits.',
	),
	'departments.get': operation(
		'departments.get',
		'GET',
		'/api/departments/{id}',
		z.strictObject({ id: z.int().positive() }),
		schemaTimetasticWebApiResourceModelsDepartment,
		'Get one department by ID.',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/api/users',
		z.strictObject({
			departmentId: z.int().positive().optional(),
			includeArchivedUsers: z.boolean().optional(),
			onlyShowArchivedUsers: z.boolean().optional(),
		}),
		z.array(schemaTimetasticWebApiResourceModelsUser),
		'List users by department and archival state.',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/api/users/{id}',
		z.strictObject({ id: z.int().positive() }),
		schemaTimetasticWebApiResourceModelsUserDetail,
		'Get one user and their leave settings.',
	),
	'allowances.list': operation(
		'allowances.list',
		'GET',
		'/api/users/allowances',
		z.strictObject({}),
		z.array(schemaTimetasticCoreModelsApiModelsUsersAllowancesResponse),
		'List current allowances by user.',
	),
	'allowances.listByYear': operation(
		'allowances.listByYear',
		'GET',
		'/api/users/allowances/{year}',
		z.strictObject({ year: z.int().positive() }),
		z.array(schemaTimetasticCoreModelsApiModelsUsersAllowancesResponse),
		'List allowances for the selected leave year.',
	),
	'allowances.listByUser': operation(
		'allowances.listByUser',
		'GET',
		'/api/users/{userId}/allowances',
		z.strictObject({ userId: z.int().positive() }),
		z.array(schemaTimetasticCoreModelsApiModelsUserAllowanceResponse),
		'List a user\u2019s allowances.',
	),
	'allowances.listByUserYear': operation(
		'allowances.listByUserYear',
		'GET',
		'/api/users/{userId}/allowances/{year}',
		z.strictObject({ userId: z.int().positive(), year: z.int().positive() }),
		z.array(schemaTimetasticCoreModelsApiModelsUserAllowanceResponse),
		'List a user\u2019s allowances for one year.',
	),
	'leaveTypes.list': operation(
		'leaveTypes.list',
		'GET',
		'/api/leavetypes',
		z.strictObject({ includeInactive: z.boolean().optional() }),
		z.array(schemaTimetasticWebApiResourceModelsLeaveTypeResponse),
		'List leave types with optional inactive entries.',
	),
	'leaveTypes.get': operation(
		'leaveTypes.get',
		'GET',
		'/api/leavetypes/{id}',
		z.strictObject({ id: z.int().positive() }),
		schemaTimetasticWebApiResourceModelsLeaveTypeResponse,
		'Get a leave type and its approval rules.',
	),
	'holidays.list': operation(
		'holidays.list',
		'GET',
		'/api/holidays',
		z.strictObject({
			DepartmentId: z.int().positive().optional(),
			LeaveTypeId: z.int().positive().optional(),
			DepartmentManagersOnly: z.boolean().optional(),
			MyTeamOnly: z.int().positive().optional(),
			MyFavouritesOnly: z.int().positive().optional(),
			UserIds: z.string().trim().min(1).optional(),
			ExclusionUserIds: z.string().trim().min(1).optional(),
			NonArchivedUsersOnly: z.boolean().optional(),
			Start: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			TransactionYear: z.int().positive().optional(),
			End: z.union([z.iso.date(), z.iso.datetime({ offset: true })]).optional(),
			Status: z
				.enum([
					'PendingOrApproved',
					'Pending',
					'Approved',
					'Cancelled',
					'Declined',
					'Any',
				])
				.optional(),
			ApproverId: z.int().positive().optional(),
			PageNumber: z.int().positive().optional(),
		}),
		schemaTimetasticCoreModelsApiModelsHolidayListResponse,
		'Filter holiday requests by user, date or status. Increment PageNumber from 1.',
	),
	'holidays.get': operation(
		'holidays.get',
		'GET',
		'/api/holidays/{id}',
		z.strictObject({
			id: z.int().positive(),
			filter: z.string().trim().min(1).optional(),
		}),
		schemaTimetasticCoreModelsApiModelsHolidayApiModel,
		'Get holiday request details.',
	),
	'absences.list': operation(
		'absences.list',
		'GET',
		'/api/absences',
		z
			.strictObject({
				Start: z.iso.date(),
				End: z.iso.date(),
				AbsenceQueryType: z.int().min(0).max(3).optional(),
			})
			.refine(
				({ Start, End }) =>
					End >= Start && Date.parse(End) - Date.parse(Start) <= 30 * 86400000,
			),
		z.array(schemaTimetasticCoreCommandsAbsenceDay),
		'Check daily absences over a range of up to 31 days.',
	),
	'publicHolidays.list': operation(
		'publicHolidays.list',
		'GET',
		'/api/publicholidays',
		z.strictObject({
			countryCode: z.string().trim().min(1).optional(),
			year: z.int().positive().optional(),
			userId: z.int().positive().optional(),
			bankHolidaySetId: z.int().positive().optional(),
			useOrgLeaveYear: z.boolean().optional(),
		}),
		z.array(schemaTimetasticWebApiResourceModelsPublicHoliday),
		'List public holidays by year, country, user or calendar.',
	),
	'publicHolidays.get': operation(
		'publicHolidays.get',
		'GET',
		'/api/publicholidays/{id}',
		z.strictObject({ id: z.int().positive() }),
		schemaTimetasticWebApiResourceModelsPublicHoliday,
		'Get one public holiday.',
	),
	'events.list': operation(
		'events.list',
		'GET',
		'/api/webhooks/list/{daysHistory}',
		z.strictObject({ daysHistory: z.int().positive().max(30).default(1) }),
		z.array(schemaTimetasticCoreModelsWebhookEvent),
		'List webhook delivery states for the last 1 to 30 days.',
	),
};
export const timetasticEndpoints = {
	departments: {
		list: operations['departments.list'].endpoint,
		get: operations['departments.get'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
	},
	allowances: {
		list: operations['allowances.list'].endpoint,
		listByYear: operations['allowances.listByYear'].endpoint,
		listByUser: operations['allowances.listByUser'].endpoint,
		listByUserYear: operations['allowances.listByUserYear'].endpoint,
	},
	leaveTypes: {
		list: operations['leaveTypes.list'].endpoint,
		get: operations['leaveTypes.get'].endpoint,
	},
	holidays: {
		list: operations['holidays.list'].endpoint,
		get: operations['holidays.get'].endpoint,
	},
	absences: { list: operations['absences.list'].endpoint },
	publicHolidays: {
		list: operations['publicHolidays.list'].endpoint,
		get: operations['publicHolidays.get'].endpoint,
	},
	events: { list: operations['events.list'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses the link between each ID and its field type. Every ID
	// appears once and keeps the field from its own operation.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries widens schema pairs to a union. Both schemas come from the
// same operation and we keep its ID unchanged.
export const timetasticEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const timetasticEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const timetasticEndpointInputSchemas = project('input');
export const timetasticEndpointOutputSchemas = project('output');
