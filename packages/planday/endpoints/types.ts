import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z
	.union([z.string().min(1), z.number()])
	.refine((value) => Number(value) !== 0, 'There is no id 0');
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open, and custom fields that differ per portal.
const open = z.json();

/** A real day and time, such as 2027-03-01T08:00, without a zone. */
const minute = z.iso.datetime({ local: true, precision: -1 });
const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, 'Use 24 hours, such as 16:00');
const customFields = z.record(
	z
		.string()
		.regex(
			/^custom_\d+$/,
			'Use the name of a custom field, such as custom_146688',
		),
	z.union([z.string(), z.number(), z.boolean(), z.null()]),
);

const rangeStringInput = z.strictObject({
	start: z.string().nullable().optional(),
	end: z.string().nullable().optional(),
});
const amountUnitResultInputInput = z.strictObject({
	type: z.string().nullable().optional(),
});
const amountResultInputInput = z.strictObject({
	value: z.number(),
	unit: amountUnitResultInputInput.nullable().optional(),
});
const absenceRequestRegistrationAccountInputInput = z.strictObject({
	id: id.nullable().optional(),
	costs: z.array(amountResultInputInput).nullable().optional(),
});
const absenceRequestRegistrationInputInput = z.strictObject({
	date: z.string(),
	account: absenceRequestRegistrationAccountInputInput.nullable().optional(),
});
const existingShiftsChangeInputModelInput = z.strictObject({
	shiftTypeId: id.nullable().optional(),
});
const existingShiftsInputModelInput = z.strictObject({
	action: z
		.enum(['NoAction', 'Delete', 'ChangeShiftType'])
		.describe(
			"What happens to the employee's shifts in the absence period when the request is approved: NoAction keeps them, Delete deletes them, and ChangeShiftType changes them to the shift type in change.shiftTypeId.",
		),
	change: existingShiftsChangeInputModelInput.nullable().optional(),
});
const coverShiftsInputModelInput = z.strictObject({
	action: z
		.enum(['DoNotCreate', 'CreateOpen'])
		.describe(
			"Whether to create open shifts that cover the employee's shifts in the absence period when the request is approved: CreateOpen creates an open copy of each shift, and DoNotCreate creates none.",
		),
});
const employeeBalanceDateInputModelInput = z.strictObject({
	employeeId: id,
	balanceDate: z.iso.date(),
});
const spendingUnitInputInput = z.strictObject({
	type: z.enum(['Days', 'Hours']).nullable().optional(),
});
const dayOfYearInputInput = z.strictObject({
	day: z.number().int().min(1).max(31),
	month: z.number().int().min(1).max(12),
});
const periodInputInput = z.strictObject({
	start: dayOfYearInputInput,
	value: z.string(),
});
const accruingRateUnitInputInput = z.strictObject({
	type: z.enum([
		'Percent',
		'DaysPerMonth',
		'DaysPerYear',
		'HoursPerDay',
		'HoursPerMonth',
		'HoursPerYear',
	]),
});
const accruingRateInputInput = z.strictObject({
	value: z.number().nullable().optional(),
	unit: accruingRateUnitInputInput,
});
const accruingUnitInputInput = z.strictObject({
	type: z
		.enum([
			'DaysPerYear',
			'DaysPerMonth',
			'HoursPerDay',
			'HoursPerMonth',
			'HoursPerYear',
		])
		.describe(
			'The unit of value and how often the limit starts over: for example, DaysPerYear lets the account accrue at most value days a year. For HoursPerDay, HoursPerMonth and HoursPerYear, give value in minutes.',
		),
});
const accruingInputInput = z.strictObject({
	value: z.number().nullable().optional(),
	unit: accruingUnitInputInput,
});
const amountUnitInputWorkDayLengthInOutInput = z.strictObject({
	type: z.enum(['Hours']),
});
const amountInputWorkDayLengthInOutInput = z.strictObject({
	value: z.number(),
	unit: amountUnitInputWorkDayLengthInOutInput.nullable().optional(),
});
const workDayLengthInputInput = z.strictObject({
	fixedLength: amountInputWorkDayLengthInOutInput,
	calculationPeriod: z
		.enum(['Employee', 'P', 'P12W', 'P13W', 'P52W', 'P0D'])
		.describe(
			"How many hours a day of absence counts as when spendingUnit.type is Hours. Employee (or P0D) takes it from the employee's settings, P uses fixedLength, and P12W, P13W or P52W use the average hours per day worked in the previous 12, 13 or 52 weeks.",
		),
});
const amountUnitInputVacationEarningsInOutInput = z.strictObject({
	type: z.enum(['Money']),
});
const amountInputVacationEarningsInOutInput = z.strictObject({
	value: z.number(),
	unit: amountUnitInputVacationEarningsInOutInput.nullable().optional(),
});
const vacationEarningsInputInput = z.strictObject({
	value: amountInputVacationEarningsInOutInput,
	calculationPeriod: z
		.enum(['Employee', 'P', 'P12W', 'P13W', 'P52W', 'P0D'])
		.describe(
			"How leave pay is calculated. P0D (or P) pays the fixed amount in value for each day of leave, and P12W, P13W or P52W pay the employee's average pay over the previous 12, 13 or 52 weeks of work.",
		),
});
const amountUnitInputCarryOverInOutInput = z.strictObject({
	type: z.enum(['Days', 'Hours']),
});
const amountInputCarryOverInOutInput = z.strictObject({
	value: z.number(),
	unit: amountUnitInputCarryOverInOutInput.nullable().optional(),
});
const carryOverInputInput = z.strictObject({
	max: amountInputCarryOverInOutInput,
	validTo: dayOfYearInputInput,
});
const amountUnitInputVacationLengthInRowInOutInput = z.strictObject({
	type: z.enum(['Days', 'Hours']),
});
const amountInputVacationLengthInRowInOutInput = z.strictObject({
	value: z.number(),
	unit: amountUnitInputVacationLengthInRowInOutInput.nullable().optional(),
});
const amountUnitInputNegativeBalanceInOutInput = z.strictObject({
	type: z.enum(['Days', 'Hours']),
});
const amountInputNegativeBalanceInOutInput = z.strictObject({
	value: z.number(),
	unit: amountUnitInputNegativeBalanceInOutInput.nullable().optional(),
});
const amountUnitInputStartBalanceInOutInput = z.strictObject({
	type: z.enum(['Days', 'Hours']),
});
const amountInputStartBalanceInOutInput = z.strictObject({
	value: z.number(),
	unit: amountUnitInputStartBalanceInOutInput.nullable().optional(),
});
const amountUnitInputModelInput = z.strictObject({ type: z.string() });
const amountInputModelInput = z.strictObject({
	value: z.number().nullable().optional(),
	unit: amountUnitInputModelInput,
});
const dataSetValueInputInput = z.strictObject({
	value: z.number().describe('Numeric value itself'),
	departmentId: id
		.nullable()
		.optional()
		.describe(
			'Id of the related department. If the AssignmentType of the metric is "Department", "Position" or "Section" then this field is required. Otherwise it will be ignored',
		),
	positionId: id
		.nullable()
		.optional()
		.describe(
			'Id of the related position. If the AssignmentType of the metric is "Position" then this field is required. Otherwise it will be ignored',
		),
	sectionId: id
		.nullable()
		.optional()
		.describe(
			'Id of the related section. If the AssignmentType of the metric is "Section" then this field is required. Otherwise it will be ignored',
		),
	timeStamp: z
		.string()
		.describe(
			'Date and time of the occurrence of the value, in yyyy-MM-ddTHH:mm format. Must be between from and to dates, provided in request URL. If the metric\'s TimeUnit is "Daily", then this value must be midnight. If the metric\'s TimeUnit is "Hourly", then this value must be full hour.',
		),
});
const bankAccountInputInput = z.strictObject({
	registrationNumber: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Registration number of the bank account (only used in a few countries)',
		),
	accountNumber: z
		.string()
		.nullable()
		.optional()
		.describe('Bank account number'),
});
const createRepeatingSettingInputInput = z.strictObject({
	dayOfMonth: z.number().int().nullable().optional().describe('Day of month'),
});
const createDepartmentDistributionInputInput = z.strictObject({
	departmentId: id.nullable().optional().describe('Department id'),
	weekDaysWeight: z
		.strictObject({
			None: z.number().int().optional(),
			Monday: z.number().int().optional(),
			Tuesday: z.number().int().optional(),
			Wednesday: z.number().int().optional(),
			Thursday: z.number().int().optional(),
			Friday: z.number().int().optional(),
			Saturday: z.number().int().optional(),
			Sunday: z.number().int().optional(),
		})
		.describe(
			"How the department's share of the salary is spread over the weekdays. Each value is a relative weight: a day with 2 gets twice the salary of a day with 1, and 0 means no salary on that day. At least one day must be greater than 0. Days you leave out count as 0, and None is ignored.",
		),
	departmentWeight: z
		.number()
		.int()
		.describe(
			"The department's share of the salary, relative to the other departments in the list. Must be greater than 0.",
		),
});
const departmentSalaryIdentifiersInputInput = z.strictObject({
	departmentId: id.describe('Unique identifier of the department'),
	salaryIdentifier: z
		.string()
		.nullable()
		.optional()
		.describe('The salary identifier for the department'),
});
const createUpdateDailyBudgetInputInput = z.strictObject({
	id: id
		.nullable()
		.optional()
		.describe(
			'The unique identifier of the budget entry. If null, a new budget entry will be created.',
		),
	departmentId: id
		.nullable()
		.optional()
		.describe(
			'The ID of the department associated with the budget. If null, the budget is not linked to a specific department.',
		),
	startDate: z.iso.date().describe('The date for which the budget applies.'),
	salaryPercentage: z
		.number()
		.describe('The percentage of salary costs allocated in the budget.'),
	description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'An optional description providing additional details about the budget entry.',
		),
	revenue: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The expected revenue associated with this budget entry. If null, revenue is not specified.',
		),
	salaryBudget: z
		.number()
		.nullable()
		.optional()
		.describe('Optional salary budget allocated for the day.'),
});
const defaultWageInput = z.strictObject({
	amount: z.number().nullable().optional().describe('Amount'),
	type: z
		.enum(['PerHour', 'PerShift'])
		.nullable()
		.optional()
		.describe(
			'Whether amount is paid for each hour of the shift (PerHour) or once for the whole shift (PerShift).',
		),
});
const manualBreakInputModelInput = z.strictObject({
	startTime: clock.describe('Start time of the break.'),
	endTime: clock.describe(
		'End time of the break. For a break that crosses midnight, use an end time earlier than the start time, for example 23:30 to 00:15.',
	),
	isPaidBreak: z.boolean().describe('Describes if the break is paid.'),
});
const departmentRequestInput = z.strictObject({
	id: id.describe('Id of the department'),
	basedOnPrimary: z
		.boolean()
		.describe(
			'If true, the membership only applies to employees with the department as their primary department; otherwise it applies to all employees being a member of the department',
		),
});
const deleteShiftRequestInput = z.strictObject({
	kind: z
		.enum(['Scheduled', 'PunchClock', 'Combined'])
		.describe(
			'Whether the shift to delete exists only in the schedule (Scheduled), only in punch clock (PunchClock), or in both (Combined).',
		),
	id: id
		.nullable()
		.optional()
		.describe('Shift identifier: used for Scheduled and PunchClock.'),
	scheduledShiftId: id
		.nullable()
		.optional()
		.describe('Scheduled shift identifier: used for Combined.'),
	punchClockShiftId: id
		.nullable()
		.optional()
		.describe('Punch-clock shift identifier: used for Combined.'),
	departmentId: id.describe(
		'Department ID: required for Scheduled and Combined.',
	),
	shiftSeriesId: id.nullable().optional().describe('Optional shift-series ID.'),
});
const breakRuleIdentifierRequestInput = z.strictObject({
	kind: z
		.enum(['Standard', 'Shadow'])
		.describe(
			'Whether value is the ID of a current break rule (Standard) or of a copy of a break rule saved when the shift was salary locked (Shadow).',
		),
	value: z.number().int().describe('Unique identifier of the break rule.'),
});
const breakRequestInput = z.strictObject({
	kind: z
		.enum([
			'Manual',
			'PunchClock',
			'TimeAfterStartBreakRule',
			'TimeAfterStartBreakRuleAdjustment',
			'TimeOfDayBreakRule',
			'TimeOfDayBreakRuleAdjustment',
		])
		.describe(
			'Where the break comes from: added by hand (Manual), registered through punch clock (PunchClock), or created by a break rule that places it a set time after the shift starts (TimeAfterStartBreakRule) or at a set time of day (TimeOfDayBreakRule). TimeAfterStartBreakRuleAdjustment and TimeOfDayBreakRuleAdjustment are break rule breaks that a user has adjusted. Defaults to Manual.',
		),
	start: z.iso
		.datetime({ offset: true, local: true })
		.describe('Start time of the break.'),
	end: z.iso
		.datetime({ offset: true, local: true })
		.describe('End time of the break.'),
	isPaid: z.boolean().describe('Whether the break is paid.'),
	uid: z
		.uuid()
		.nullable()
		.optional()
		.describe(
			"Identifier that is unique across all break types: required for Manual. Generate a new value for breaks that don't exist yet.",
		),
	id: id
		.nullable()
		.optional()
		.describe(
			'Type-specific break identifier: optional for Manual, required for PunchClock.',
		),
	ruleId: breakRuleIdentifierRequestInput
		.nullable()
		.optional()
		.describe(
			'Break rule this break originates from: required for all rule-based kinds.',
		),
	title: z
		.string()
		.nullable()
		.optional()
		.describe('Title of the break rule: required for all rule-based kinds.'),
	duration: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Duration of the rule-based break: required for TimeAfterStartBreakRule and TimeAfterStartBreakRuleAdjustment.',
		),
	offset: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Offset from the shift start: required for TimeAfterStartBreakRule, optional for TimeAfterStartBreakRuleAdjustment (null when the underlying break rule has been deleted).',
		),
	isForecasted: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether the break is forecasted: required for all rule-based kinds.',
		),
	isEnabled: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether the break is enabled: required for the rule adjustment kinds.',
		),
});
const manualSupplementUpdateRequestInput = z.strictObject({
	kind: z
		.enum(['SingleShift', 'FixedAmount'])
		.describe(
			"Whether the supplement is a single-shift supplement, paid as set up on the supplement (SingleShift), or a fixed-amount supplement that pays the amount you set (FixedAmount). Must match the supplement's type.",
		),
	supplementId: id.describe('Unique identifier of the supplement.'),
	relationId: id
		.nullable()
		.optional()
		.describe(
			'Unique identifier of an existing supplement-shift relation, when updating one.',
		),
	amount: z
		.number()
		.nullable()
		.optional()
		.describe('The fixed amount: required for FixedAmount.'),
});
const manualSupplementsUpdateRequestInput = z.strictObject({
	kind: z
		.enum(['Ignore', 'RemoveInvalid', 'Apply'])
		.describe(
			"What to do with the shift's manual supplements: Ignore leaves them as they are, RemoveInvalid removes those that no longer apply to the shift's shift type or employee group, and Apply replaces them with the supplements in updates. RemoveInvalid works only when updating a Scheduled or Combined shift. Defaults to Ignore.",
		),
	updates: z
		.array(manualSupplementUpdateRequestInput)
		.describe('Supplement relations to apply: used for Apply.'),
});
const createShiftRequestInput = z.strictObject({
	employeeGroupId: id.describe('Employee group the shift belongs to.'),
	departmentId: id.describe('Department the shift belongs to.'),
	positionId: id
		.nullable()
		.optional()
		.describe('Optional position for this shift.'),
	shiftTypeId: id.nullable().optional().describe('Optional shift type.'),
	start: z.iso
		.datetime({ offset: true, local: true })
		.describe('Start time of the shift.'),
	end: z.iso
		.datetime({ offset: true, local: true })
		.describe('End time of the shift.'),
	canModifyBreakRules: z
		.boolean()
		.describe('Whether the break rules can be modified.'),
	templateBreaks: z
		.array(breakRequestInput)
		.describe('Template-based breaks within the shift.'),
	manualSupplementsUpdate: manualSupplementsUpdateRequestInput.describe(
		'The manual supplement operation to perform for the shift.',
	),
	shiftNote: z
		.string()
		.nullable()
		.optional()
		.describe('Optional employee-facing shift note.'),
	managerComment: z
		.string()
		.nullable()
		.optional()
		.describe('Optional manager-facing comment.'),
});
const updateShiftRequestInput = z.strictObject({
	kind: z
		.enum(['Scheduled', 'PunchClock', 'Combined'])
		.describe(
			'Whether the shift to update exists only in the schedule (Scheduled), only in punch clock (PunchClock), or in both (Combined).',
		),
	id: id
		.nullable()
		.optional()
		.describe('Shift identifier: used for Scheduled and PunchClock.'),
	scheduledShiftId: id
		.nullable()
		.optional()
		.describe('Scheduled shift identifier: used for Combined.'),
	punchClockShiftId: id
		.nullable()
		.optional()
		.describe('Punch-clock shift identifier: used for Combined.'),
	employeeGroupId: id.describe('Employee group the shift belongs to.'),
	departmentId: id.describe('Department the shift belongs to.'),
	shiftTypeId: id.nullable().optional().describe('Optional shift type.'),
	start: z.iso
		.datetime({ offset: true, local: true })
		.describe('Start time of the shift.'),
	end: z.iso
		.datetime({ offset: true, local: true })
		.describe('End time of the shift.'),
	positionId: id.nullable().optional().describe('Optional position.'),
	shiftSeriesId: id.nullable().optional().describe('Optional shift-series ID.'),
	canModifyBreakRules: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether the break rules can be modified. Null keeps the existing state.',
		),
	templateBreaks: z
		.array(breakRequestInput)
		.describe('Template-based breaks within the shift.'),
	manualSupplementsUpdate: manualSupplementsUpdateRequestInput.describe(
		'The manual supplement operation to perform for the shift.',
	),
	shiftNote: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Optional employee-facing shift note. Null keeps the existing value.',
		),
	managerComment: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Optional manager-facing comment. Null keeps the existing value.',
		),
});
const approveShiftBlockRequestInput = z.strictObject({
	departmentId: id.describe('Department the shift block belongs to.'),
	floatingBreaks: z
		.array(breakRequestInput)
		.describe('Floating breaks within the shift block.'),
	shiftsToCreate: z
		.array(createShiftRequestInput)
		.describe('Shifts to create within this block.'),
	shiftsToUpdate: z
		.array(updateShiftRequestInput)
		.describe('Shifts to update within this block.'),
	shiftsToDelete: z
		.array(deleteShiftRequestInput)
		.describe('Shifts to delete within this block.'),
});
const approveTimesheetRequestInput = z.strictObject({
	shiftBlocks: z
		.array(approveShiftBlockRequestInput)
		.describe('Shift blocks to approve.'),
});
const unapproveShiftRequestInput = z.strictObject({
	departmentId: id.describe('Department the shift belongs to.'),
	shiftId: id.describe(
		"Unique identifier of the scheduled shift to unapprove. For combined shifts this is the scheduled shift id; standalone punch-clock shifts can't be unapproved.",
	),
	shiftSeriesId: id.nullable().optional().describe('Optional shift-series ID.'),
});
const recalculateShiftRequestInput = z.strictObject({
	kind: z
		.enum(['Scheduled', 'PunchClock', 'Combined', 'New'])
		.describe(
			"Whether the shift exists only in the schedule (Scheduled), only in punch clock (PunchClock), or in both (Combined). New is a shift that doesn't exist yet.",
		),
	id: id
		.nullable()
		.optional()
		.describe('Shift identifier: used for Scheduled and PunchClock.'),
	newShiftId: z
		.uuid()
		.nullable()
		.optional()
		.describe(
			"Caller-supplied identifier for a shift that doesn't exist yet: used for New. Echoed back on the corresponding response shift so it can be correlated with the request.",
		),
	scheduledShiftId: id
		.nullable()
		.optional()
		.describe('Scheduled shift identifier: used for Combined.'),
	punchClockShiftId: id
		.nullable()
		.optional()
		.describe('Punch-clock shift identifier: used for Combined.'),
	employeeGroupId: id.describe('Employee group the shift belongs to.'),
	departmentId: id.describe('Department the shift belongs to.'),
	shiftTypeId: id.nullable().optional().describe('Optional shift type.'),
	start: z.iso
		.datetime({ offset: true, local: true })
		.describe('Start time of the shift.'),
	end: z.iso
		.datetime({ offset: true, local: true })
		.describe('End time of the shift.'),
	positionId: id
		.nullable()
		.optional()
		.describe('Optional position: used for Scheduled, Combined and New.'),
	shiftSeriesId: id
		.nullable()
		.optional()
		.describe('Optional shift-series ID: used for Scheduled and Combined.'),
	canModifyBreakRules: z
		.boolean()
		.describe('Whether the break rules can be modified.'),
	templateBreaks: z
		.array(breakRequestInput)
		.describe('Template-based breaks within the shift.'),
});
const recalculateShiftBlockRequestInput = z.strictObject({
	id: z
		.uuid()
		.nullable()
		.optional()
		.describe(
			'Optional client-supplied identifier used to correlate request blocks with response blocks.',
		),
	departmentId: id.describe('Department the shift block belongs to.'),
	shifts: z
		.array(recalculateShiftRequestInput)
		.describe('Shifts within the block to recalculate.'),
	floatingBreaks: z
		.array(breakRequestInput)
		.describe('Floating breaks within the block to recalculate.'),
});
const recalculateShiftBlockGroupRequestInput = z.strictObject({
	employeeId: id.describe('Unique identifier of the employee.'),
	shiftBlocks: z
		.array(recalculateShiftBlockRequestInput)
		.describe('Shift blocks within the group to recalculate.'),
});
const rangeStringReply = z.looseObject({
	start: text.nullish(),
	end: text.nullish(),
});
const absenceRecordAmountUnitResultReply = z.looseObject({
	type: text.nullish(),
});
const absenceRecordAmountResultReply = z.looseObject({
	value: count.nullish(),
	unit: absenceRecordAmountUnitResultReply.nullish(),
});
const absenceRecordAccountResultReply = z.looseObject({
	id: text.nullish(),
	costs: z.array(absenceRecordAmountResultReply).nullish(),
});
const absenceRecordRegistrationResultReply = z.looseObject({
	date: text.nullish(),
	time: rangeStringReply.nullish(),
	account: absenceRecordAccountResultReply.nullish(),
});
const absenceRecordResultReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	status: text.nullish(),
	note: text.nullish(),
	absencePeriod: rangeStringReply.nullish(),
	registrations: z.array(absenceRecordRegistrationResultReply).nullish(),
});
const amountUnitResultOutputReply = z.looseObject({ type: text.nullish() });
const amountResultOutputReply = z.looseObject({
	value: count.nullish(),
	unit: amountUnitResultOutputReply.nullish(),
});
const absenceRequestRegistrationAccountResultReply = z.looseObject({
	id: text.nullish(),
	costs: z.array(amountResultOutputReply).nullish(),
});
const absenceRegistrationResultReply = z.looseObject({
	date: text.nullish(),
	account: absenceRequestRegistrationAccountResultReply.nullish(),
});
const absenceRequestResultAbsenceReply = z.looseObject({
	note: text.nullish(),
	absenceType: text.nullish(),
	absencePeriod: rangeStringReply.nullish(),
	registrations: z.array(absenceRegistrationResultReply).nullish(),
});
const changeIenumerableAmountResultOutputReply = z.looseObject({
	before: z.array(amountResultOutputReply).nullish(),
	after: z.array(amountResultOutputReply).nullish(),
});
const absenceRequestAccountResultReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	validityPeriod: rangeStringReply.nullish(),
	balance: changeIenumerableAmountResultOutputReply.nullish(),
});
const absenceRequestDraftResultReply = z.looseObject({
	absenceRequest: absenceRequestResultAbsenceReply.nullish(),
	accounts: z.array(absenceRequestAccountResultReply).nullish(),
});
const absencePeriodResultReply = z.looseObject({
	start: text.nullish(),
	end: text.nullish(),
});
const accountCostResultAccountCostUnitResultReply = z.looseObject({
	type: text.nullish(),
});
const accountCostResultReply = z.looseObject({
	value: count.nullish(),
	unit: accountCostResultAccountCostUnitResultReply.nullish(),
});
const requestedAccountsResultReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	cost: z.array(accountCostResultReply).nullish(),
});
const absenceRequestResultReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	note: text.nullish(),
	absencePeriod: absencePeriodResultReply.nullish(),
	status: text.nullish(),
	requestedAccounts: z.array(requestedAccountsResultReply).nullish(),
});
const pagingReply = z.looseObject({
	offset: count.nullish(),
	limit: count.nullish(),
	total: count.nullish(),
});
const absenceTypeResultReply = z.looseObject({ name: text.nullish() });
const accountBalanceAmountUnitResultReply = z.looseObject({
	type: text.nullish(),
});
const accountBalanceAmountResultReply = z.looseObject({
	value: count.nullish(),
	unit: accountBalanceAmountUnitResultReply.nullish(),
});
const accountBalanceResultReply = z.looseObject({
	accountId: text.nullish(),
	balance: z.array(accountBalanceAmountResultReply).nullish(),
});
const absenceAccountResultReply = z.looseObject({
	id: text.nullish(),
	typeId: text.nullish(),
	name: text.nullish(),
});
const balancedAccountResultReply = z.looseObject({
	account: absenceAccountResultReply.nullish(),
	balance: z.array(accountBalanceAmountResultReply).nullish(),
});
const employeeBalancedAccountsResultReply = z.looseObject({
	employeeId: text.nullish(),
	balancedAccounts: z.array(balancedAccountResultReply).nullish(),
});
const accountResultReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	typeId: text.nullish(),
	status: text.nullish(),
	name: text.nullish(),
	validityPeriod: rangeStringReply.nullish(),
	salaryCodeCompanyPaid: text.nullish(),
});
const spendingUnitResultReply = z.looseObject({ type: text.nullish() });
const unitResultReply = z.looseObject({ type: text.nullish() });
const startBalanceResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const accruingRateResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const accountTypeResultReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	absenceType: text.nullish(),
	spendingUnit: spendingUnitResultReply.nullish(),
	startBalance: startBalanceResultReply.nullish(),
	isDeleted: flag.nullish(),
	accruingRate: accruingRateResultReply.nullish(),
	employeeTypes: z.array(count).nullish(),
});
const startResultReply = z.looseObject({
	day: count.nullish(),
	month: count.nullish(),
});
const accruingPeriodResultReply = z.looseObject({
	start: startResultReply.nullish(),
	value: text.nullish(),
});
const spendingPeriodResultReply = z.looseObject({
	start: startResultReply.nullish(),
	value: text.nullish(),
});
const maxAccruingResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const fixedLengthResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const workDayLengthResultReply = z.looseObject({
	fixedLength: fixedLengthResultReply.nullish(),
	calculationPeriod: text.nullish(),
});
const valueResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const vacationEarningsResultReply = z.looseObject({
	value: valueResultReply.nullish(),
	calculationPeriod: text.nullish(),
});
const allowedVacationLengthInRowResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const allowedNegativeBalanceResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const maxResultReply = z.looseObject({
	value: count.nullish(),
	unit: unitResultReply.nullish(),
});
const validToResultReply = z.looseObject({
	day: count.nullish(),
	month: count.nullish(),
});
const carryOverResultReply = z.looseObject({
	max: maxResultReply.nullish(),
	validTo: validToResultReply.nullish(),
});
const accruedAccountTypeResultReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	absenceType: text.nullish(),
	spendingUnit: spendingUnitResultReply.nullish(),
	startBalance: startBalanceResultReply.nullish(),
	accruingPeriod: accruingPeriodResultReply.nullish(),
	spendingPeriod: spendingPeriodResultReply.nullish(),
	accruingRate: accruingRateResultReply.nullish(),
	firstMonthAccruingRate: text.nullish(),
	maxAccruing: maxAccruingResultReply.nullish(),
	employeeTypes: z.array(count).nullish(),
	workDayLength: workDayLengthResultReply.nullish(),
	vacationEarnings: vacationEarningsResultReply.nullish(),
	allowedVacationLengthInRow: allowedVacationLengthInRowResultReply.nullish(),
	allowedNegativeBalance: allowedNegativeBalanceResultReply.nullish(),
	canEditDaysInRequest: flag.nullish(),
	carryOver: carryOverResultReply.nullish(),
	accountPriority: text.nullish(),
	salaryCodeCompanyPaid: text.nullish(),
	salaryCodeCompanyPaid2: text.nullish(),
	isDeleted: flag.nullish(),
	renewAutomatically: flag.nullish(),
	createAutomatically: flag.nullish(),
	areShiftsRequiredForAccrual: flag.nullish(),
});
const adjustmentResultReply = z.looseObject({
	id: text.nullish(),
	value: count.nullish(),
	effectiveDate: text.nullish(),
	comment: text.nullish(),
	externalReference: text.nullish(),
	createdBy: count.nullish(),
	createdDate: text.nullish(),
});
const transactionAmountUnitResultReply = z.looseObject({
	type: text.nullish(),
});
const transactionAmountResultReply = z.looseObject({
	value: count.nullish(),
	unit: transactionAmountUnitResultReply.nullish(),
});
const transactionResultReply = z.looseObject({
	accountId: text.nullish(),
	type: text.nullish(),
	date: text.nullish(),
	costs: z.array(transactionAmountResultReply).nullish(),
	externalId: text.nullish(),
	note: text.nullish(),
});
const contractRuleOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const dataSetOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	unit: text.nullish(),
	timeUnit: text.nullish(),
	assignmentType: text.nullish(),
	departmentId: text.nullish(),
});
const dataSetValueOutputReply = z.looseObject({
	dataSetId: text.nullish(),
	value: count.nullish(),
	departmentId: text.nullish(),
	positionId: text.nullish(),
	sectionId: text.nullish(),
	timeStamp: text.nullish(),
});
const formulaOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	unit: text.nullish(),
	assignmentType: text.nullish(),
	formula: text.nullish(),
});
const formulaValueOutputReply = z.looseObject({
	value: count.nullish(),
	departmentId: text.nullish(),
	positionId: text.nullish(),
	sectionId: text.nullish(),
});
const formulaWithValuesOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	unit: text.nullish(),
	assignmentType: text.nullish(),
	formula: text.nullish(),
	values: z.array(formulaValueOutputReply).nullish(),
});
const countryOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	isoCode: text.nullish(),
	phonePrefix: text.nullish(),
});
const departmentOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	number: text.nullish(),
});
const departmentEmployeeOutputReply = z.looseObject({
	employeeId: text.nullish(),
});
const departmentSectionOutputReply = z.looseObject({
	departmentId: text.nullish(),
	sectionId: text.nullish(),
});
const bankAccountOutputReply = z.looseObject({
	registrationNumber: text.nullish(),
	accountNumber: text.nullish(),
});
const deactivatedEmployeeOutputReply = z.looseObject({
	hiredDate: text.nullish(),
	deactivationDate: text.nullish(),
	primaryDepartmentId: text.nullish(),
	id: text.nullish(),
	dateTimeCreated: text.nullish(),
	dateTimeModified: text.nullish(),
	dateTimeDeleted: text.nullish(),
	employeeTypeId: text.nullish(),
	salaryIdentifier: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	userName: text.nullish(),
	cellPhone: text.nullish(),
	cellPhoneWithoutCountryPrefix: text.nullish(),
	street1: text.nullish(),
	street2: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	phone: text.nullish(),
	phoneWithoutCountryPrefix: text.nullish(),
	email: text.nullish(),
	departments: z.array(count).nullish(),
	employeeGroups: z.array(count).nullish(),
	departmentSections: z.array(departmentSectionOutputReply).nullish(),
	isPublic: flag.nullish(),
	terminationTypeId: text.nullish(),
	terminationTypeName: text.nullish(),
	deactivationReason: text.nullish(),
	bankAccount: bankAccountOutputReply.nullish(),
	birthDate: text.nullish(),
	ssn: text.nullish(),
	cellPhoneCountryPrefix: text.nullish(),
	cellPhoneCountryCode: text.nullish(),
	phoneCountryPrefix: text.nullish(),
	phoneCountryCode: text.nullish(),
});
const employeeOutputReply = z.looseObject({
	hiredDate: text.nullish(),
	deactivationDate: text.nullish(),
	securityGroups: z.array(count).nullish(),
	supervisorId: text.nullish(),
	primaryDepartmentId: text.nullish(),
	id: text.nullish(),
	dateTimeCreated: text.nullish(),
	dateTimeModified: text.nullish(),
	dateTimeDeleted: text.nullish(),
	employeeTypeId: text.nullish(),
	salaryIdentifier: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	userName: text.nullish(),
	cellPhone: text.nullish(),
	cellPhoneWithoutCountryPrefix: text.nullish(),
	street1: text.nullish(),
	street2: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	phone: text.nullish(),
	phoneWithoutCountryPrefix: text.nullish(),
	email: text.nullish(),
	departments: z.array(count).nullish(),
	employeeGroups: z.array(count).nullish(),
	departmentSections: z.array(departmentSectionOutputReply).nullish(),
	isPublic: flag.nullish(),
	terminationTypeId: text.nullish(),
	terminationTypeName: text.nullish(),
	deactivationReason: text.nullish(),
	bankAccount: bankAccountOutputReply.nullish(),
	birthDate: text.nullish(),
	ssn: text.nullish(),
	cellPhoneCountryPrefix: text.nullish(),
	cellPhoneCountryCode: text.nullish(),
	phoneCountryPrefix: text.nullish(),
	phoneCountryCode: text.nullish(),
});
const createEmployeeOutputReply = z.looseObject({
	id: text.nullish(),
	hiredFrom: text.nullish(),
	deactivationDate: text.nullish(),
	salaryIdentifier: text.nullish(),
	gender: text.nullish(),
	jobTitle: text.nullish(),
	employeeTypeId: text.nullish(),
	primaryDepartmentId: text.nullish(),
	dateTimeCreated: text.nullish(),
	dateTimeModified: text.nullish(),
	bankAccount: bankAccountOutputReply.nullish(),
	supervisorEmployeeId: text.nullish(),
	supervisorId: text.nullish(),
	isSupervisor: flag.nullish(),
	isPublic: flag.nullish(),
	securityGroups: z.array(count).nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	userName: text.nullish(),
	cellPhone: text.nullish(),
	birthDate: text.nullish(),
	ssn: text.nullish(),
	cellPhoneCountryCode: text.nullish(),
	street1: text.nullish(),
	street2: text.nullish(),
	zip: text.nullish(),
	phone: text.nullish(),
	phoneCountryCode: text.nullish(),
	city: text.nullish(),
	countryId: text.nullish(),
	email: text.nullish(),
	departments: z.array(count).nullish(),
	employeeGroups: z.array(count).nullish(),
	skillIds: z.array(text).nullish(),
	contractRulesRuleId: text.nullish(),
	workHours: count.nullish(),
});
const employeeDetailsOutputReply = z.looseObject({
	id: text.nullish(),
	hiredFrom: text.nullish(),
	deactivationDate: text.nullish(),
	salaryIdentifier: text.nullish(),
	gender: text.nullish(),
	jobTitle: text.nullish(),
	employeeTypeId: text.nullish(),
	primaryDepartmentId: text.nullish(),
	dateTimeCreated: text.nullish(),
	dateTimeModified: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	userName: text.nullish(),
	cellPhone: text.nullish(),
	street1: text.nullish(),
	street2: text.nullish(),
	zip: text.nullish(),
	phone: text.nullish(),
	city: text.nullish(),
	countryId: text.nullish(),
	email: text.nullish(),
	departments: z.array(count).nullish(),
	employeeGroups: z.array(count).nullish(),
	departmentSections: z.array(departmentSectionOutputReply).nullish(),
	supervisorEmployeeId: text.nullish(),
	securityGroups: z.array(count).nullish(),
	skillIds: z.array(text).nullish(),
	supervisorId: text.nullish(),
	contractRulesRuleId: text.nullish(),
	workHours: count.nullish(),
	isPublic: flag.nullish(),
	terminationTypeId: text.nullish(),
	terminationTypeName: text.nullish(),
	deactivationReason: text.nullish(),
	isDeactivated: flag.nullish(),
	bankAccount: bankAccountOutputReply.nullish(),
	birthDate: text.nullish(),
	ssn: text.nullish(),
	cellPhoneCountryPrefix: text.nullish(),
	cellPhoneCountryCode: text.nullish(),
	phoneCountryPrefix: text.nullish(),
	phoneCountryCode: text.nullish(),
});
const supervisorOutputReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	name: text.nullish(),
});
const employeeGroupOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const employeeGroupEmployeeOutputReply = z.looseObject({
	employeeId: text.nullish(),
});
const employeeChangeHistoryOutputReply = z.looseObject({
	op: text.nullish(),
	path: text.nullish(),
	value: text.nullish(),
	modificationDateTime: text.nullish(),
	modifiedBy: count.nullish(),
	modifiedByUserGuid: text.nullish(),
});
const employeeTypeOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const skillsOutputReply = z.looseObject({
	skillId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	isTimeLimited: flag.nullish(),
});
const terminationTypeOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	sortOrder: count.nullish(),
	isActive: flag.nullish(),
});
const departmentReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	isMember: flag.nullish(),
});
const weekDaysWeight2Reply = z.looseObject({
	none: count.nullish(),
	monday: count.nullish(),
	tuesday: count.nullish(),
	wednesday: count.nullish(),
	thursday: count.nullish(),
	friday: count.nullish(),
	saturday: count.nullish(),
	sunday: count.nullish(),
});
const weeklyDepartmentDistributionReply = z.looseObject({
	department: departmentReply.nullish(),
	weekDaysWeight: weekDaysWeight2Reply.nullish(),
	departmentWeight: count.nullish(),
});
const getEmployeeSalaryAllocationOutputReply = z.looseObject({
	repeatingDayOfMonth: count.nullish(),
	repetitionMode: text.nullish(),
	departmentDistributions: z.array(weeklyDepartmentDistributionReply).nullish(),
	employeeId: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	costAllocation: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
});
const employeeSalaryAllocationNoAllocationOutputReply = z.looseObject({
	employeeId: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	costAllocation: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
});
const employeeSalaryAllocationMonthlySalaryOutputReply = z.looseObject({
	repeatingDayOfMonth: count.nullish(),
	repetitionMode: text.nullish(),
	employeeId: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	costAllocation: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
});
const employeeSalaryAllocationScheduledHoursOutputReply = z.looseObject({
	repeatingDayOfMonth: count.nullish(),
	repetitionMode: text.nullish(),
	employeeId: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	costAllocation: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
});
const departmentViewModelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	is_member: flag.nullish(),
});
const weeklyDepartmentDistributionViewModelReply = z.looseObject({
	department: departmentViewModelReply.nullish(),
	week_days_weight: weekDaysWeight2Reply.nullish(),
	department_weight: count.nullish(),
});
const employeeSalaryAllocationBusinessDaysOutputReply = z.looseObject({
	repeatingDayOfMonth: count.nullish(),
	repetitionMode: text.nullish(),
	departmentDistributions: z
		.array(weeklyDepartmentDistributionViewModelReply)
		.nullish(),
	employeeId: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	costAllocation: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
});
const employeeGroupDefaultPayRateOutputReply = z.looseObject({
	employeeGroupId: text.nullish(),
	defaultWageType: text.nullish(),
	hourlyRate: count.nullish(),
	shiftRate: count.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
});
const updateDefaultPayRateOutputReply = z.looseObject({
	defaultWageType: text.nullish(),
	hourlyRate: count.nullish(),
	shiftRate: count.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
});
const employeeSalaryOutputReply = z.looseObject({
	employeeId: text.nullish(),
	salary: count.nullish(),
	salaryCode: text.nullish(),
	hours: count.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
	salaryTypeId: text.nullish(),
});
const employeePayRateOutputReply = z.looseObject({
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	salaryCode: text.nullish(),
	wageType: text.nullish(),
	rate: count.nullish(),
	validTo: text.nullish(),
});
const employeePayRateHistoryOutputReply = z.looseObject({
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	wageType: text.nullish(),
	rate: count.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	createdByEmployeeId: text.nullish(),
	createdAt: text.nullish(),
});
const salaryTypeOutputReply = z.looseObject({
	translation: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	period: text.nullish(),
});
const departmentSalaryIdentifiersOutputReply = z.looseObject({
	departmentId: text.nullish(),
	salaryIdentifier: text.nullish(),
});
const employeeSalaryIdentifiersOutputReply = z.looseObject({
	employeeId: text.nullish(),
	salaryIdentifier: text.nullish(),
	departmentSalaryIdentifiers: z
		.array(departmentSalaryIdentifiersOutputReply)
		.nullish(),
});
const employeeDepartmentSalaryIdentifierOutputReply = z.looseObject({
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	salaryIdentifier: text.nullish(),
});
const wageResponseReply = z.looseObject({
	rate: count.nullish(),
	type: text.nullish(),
});
const supplementResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
	start: text.nullish(),
	end: text.nullish(),
});
const breakResponseReply = z.looseObject({
	title: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
	isPaid: flag.nullish(),
});
const hourlyShiftPayrollResponseReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	date: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	isApproved: flag.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
	supplements: z.array(supplementResponseReply).nullish(),
	breaks: z.array(breakResponseReply).nullish(),
});
const periodSupplementPayrollResponseReply = z.looseObject({
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	employeeGroupId: text.nullish(),
	name: text.nullish(),
	date: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
});
const salaryEmployeePayrollResponseReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	employeeGroupId: text.nullish(),
	title: text.nullish(),
	date: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
	expectedHours: count.nullish(),
});
const absencePayrollResponseReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	employeeGroupId: text.nullish(),
	accountId: text.nullish(),
	periodId: text.nullish(),
	absenceType: text.nullish(),
	calculationUnit: text.nullish(),
	title: text.nullish(),
	date: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
});
const leavePayDayResponseReply = z.looseObject({
	date: text.nullish(),
	units: count.nullish(),
	salary: count.nullish(),
});
const leavePayPayrollResponseReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	employeeGroupId: text.nullish(),
	calculationUnit: text.nullish(),
	title: text.nullish(),
	date: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	wageSource: text.nullish(),
	dailyBreakdown: z.array(leavePayDayResponseReply).nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
});
const employeePurchasePayrollResponseReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	employeeGroupId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	date: text.nullish(),
	salaryCode: text.nullish(),
	salaryCode2: text.nullish(),
	units: count.nullish(),
	wage: wageResponseReply.nullish(),
	salary: count.nullish(),
	discount: count.nullish(),
});
const employeeResponseReply = z.looseObject({
	id: text.nullish(),
	salaryIdentifier: text.nullish(),
});
const networkPortalOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	aliases: z.array(text).nullish(),
});
const getPortalInfoOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	companyName: text.nullish(),
	country: text.nullish(),
	timeZone: text.nullish(),
	maxDepartments: count.nullish(),
	aliases: z.array(text).nullish(),
	portals: z.array(networkPortalOutputReply).nullish(),
});
const breakResponsePunchclockReply = z.looseObject({
	id: text.nullish(),
	punchClocksShiftId: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	duration: text.nullish(),
});
const totalPagingReply = z.looseObject({ total: count.nullish() });
const breakAccessResponseReply = z.looseObject({ canCreate: flag.nullish() });
const shiftsAssignedToEmployeeResponseReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	date: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	description: text.nullish(),
});
const punchClockShiftResponseReply = z.looseObject({
	id: text.nullish(),
	shiftId: text.nullish(),
	departmentId: text.nullish(),
	employeeId: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	shiftStartDateTime: text.nullish(),
	shiftEndDateTime: text.nullish(),
	description: text.nullish(),
	isApproved: flag.nullish(),
});
const paginationResponseReply = z.looseObject({
	offset: count.nullish(),
	limit: count.nullish(),
	total: count.nullish(),
});
const createPunchClockShiftOutputReply = z.looseObject({
	punchClockShiftId: text.nullish(),
	shiftId: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
});
const updatePunchClockShiftResponseReply = z.looseObject({
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	departmentId: text.nullish(),
});
const breakEntryReply = z.looseObject({
	start: text.nullish(),
	end: text.nullish(),
	isPaid: flag.nullish(),
});
const shiftWorkTimeReply = z.looseObject({
	employeeGroupId: text.nullish(),
	shiftTypeId: text.nullish(),
	comment: text.nullish(),
	date: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	breaks: z.array(breakEntryReply).nullish(),
});
const shiftHistoryEntryReply = z.looseObject({
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	shiftId: text.nullish(),
	punchclockId: text.nullish(),
	atWorkStart: shiftWorkTimeReply.nullish(),
	workedTime: shiftWorkTimeReply.nullish(),
	firstApproved: shiftWorkTimeReply.nullish(),
	approved: shiftWorkTimeReply.nullish(),
	current: shiftWorkTimeReply.nullish(),
	approvedByEmployeeId: text.nullish(),
	lastModifiedByEmployeeId: text.nullish(),
});
const getDailyBudgetOutputReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	startDate: text.nullish(),
	salaryPercentage: count.nullish(),
	description: text.nullish(),
	revenue: count.nullish(),
	salaryBudget: count.nullish(),
});
const createOrUpdateDailyBudgetsOutputReply = z.looseObject({
	departmentId: text.nullish(),
	startDate: text.nullish(),
	salaryPercentage: count.nullish(),
	description: text.nullish(),
	revenue: count.nullish(),
	salaryBudget: count.nullish(),
});
const getRevenueOutputReply = z.looseObject({
	dayScheduleId: text.nullish(),
	revenueUnitId: text.nullish(),
	departmentId: text.nullish(),
	turnover: count.nullish(),
	date: text.nullish(),
	description: text.nullish(),
});
const createRevenueOutputReply = z.looseObject({
	dayScheduleId: text.nullish(),
	revenueUnitId: text.nullish(),
	description: text.nullish(),
});
const getRevenueUnitOutputModelReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	allowPurchases: flag.nullish(),
	allowSale: flag.nullish(),
	sortValue: count.nullish(),
	includeInGlobalTurnover: flag.nullish(),
});
const createRevenueUnitOutputModelReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	allowPurchases: flag.nullish(),
	allowSale: flag.nullish(),
	sortValue: count.nullish(),
	includeInGlobalTurnover: flag.nullish(),
});
const availabilityOutputModelReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	date: text.nullish(),
	status: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	description: text.nullish(),
	locked: flag.nullish(),
	alreadyWorking: flag.nullish(),
});
const positionOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	isActive: flag.nullish(),
	departmentId: text.nullish(),
	sectionId: text.nullish(),
	employeeGroupId: text.nullish(),
	affectRevenue: flag.nullish(),
	revenueUnitId: text.nullish(),
});
const positionOutputDetailsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	isActive: flag.nullish(),
	departmentId: text.nullish(),
	sectionId: text.nullish(),
	employeeGroupId: text.nullish(),
	affectRevenue: flag.nullish(),
	revenueUnitId: text.nullish(),
	skillIds: z.array(text).nullish(),
});
const scheduleHolidayOutputModelReply = z.looseObject({
	title: text.nullish(),
	calendarName: text.nullish(),
});
const daySchedulesOutputModelReply = z.looseObject({
	date: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	isVisible: flag.nullish(),
	holiday: z.array(scheduleHolidayOutputModelReply).nullish(),
	lockState: text.nullish(),
	departmentId: text.nullish(),
	id: text.nullish(),
});
const employeeOutputModelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const shiftHistoryOutputModelReply = z.looseObject({
	modifiedAt: text.nullish(),
	modifiedBy: employeeOutputModelReply.nullish(),
	changes: z.array(text).nullish(),
});
const shiftRequesterOutputModelReply = z.looseObject({
	employeeId: text.nullish(),
	shiftRequestId: text.nullish(),
	dateCreated: text.nullish(),
});
const shiftWithRequestsOutputModelReply = z.looseObject({
	shiftId: text.nullish(),
	departmentId: text.nullish(),
	date: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	status: text.nullish(),
	requesters: z.array(shiftRequesterOutputModelReply).nullish(),
});
const getManualBreakOutputModelReply = z.looseObject({
	id: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	isPaidBreak: flag.nullish(),
});
const getShiftOutputModelReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	date: text.nullish(),
	comment: text.nullish(),
	timeZone: text.nullish(),
	punchClockShiftId: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	status: text.nullish(),
	dateTimeCreated: text.nullish(),
	dateTimeModified: text.nullish(),
	skillIds: z.array(text).nullish(),
	manualBreaks: z.array(getManualBreakOutputModelReply).nullish(),
});
const defaultWageReply = z.looseObject({
	amount: count.nullish(),
	type: text.nullish(),
});
const manualBreakOutputModelReply = z.looseObject({
	id: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	isPaidBreak: flag.nullish(),
});
const createShiftOutputModelReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	date: text.nullish(),
	comment: text.nullish(),
	timeZone: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	defaultWage: defaultWageReply.nullish(),
	skillIds: z.array(text).nullish(),
	isDraft: flag.nullish(),
	manualBreaks: z.array(manualBreakOutputModelReply).nullish(),
});
const updateShiftOutputModelReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	date: text.nullish(),
	comment: text.nullish(),
	timeZone: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	defaultWage: defaultWageReply.nullish(),
	skillIds: z.array(text).nullish(),
	isDraft: flag.nullish(),
	manualBreaks: z.array(manualBreakOutputModelReply).nullish(),
});
const getDeletedShiftOutputModelReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	employeeId: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	date: text.nullish(),
	comment: text.nullish(),
	timeZone: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	status: text.nullish(),
	dateTimeCreated: text.nullish(),
	dateTimeModified: text.nullish(),
	dateTimeDeleted: text.nullish(),
	deletedBy: count.nullish(),
});
const shiftStatusOutputModelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const shiftSwapShiftOutputModelReply = z.looseObject({
	shiftId: text.nullish(),
	departmentId: text.nullish(),
	date: text.nullish(),
	startDateTime: text.nullish(),
	endDateTime: text.nullish(),
	timeZone: text.nullish(),
	employeeGroupId: text.nullish(),
	positionId: text.nullish(),
	shiftTypeId: text.nullish(),
	status: text.nullish(),
	employee: employeeOutputModelReply.nullish(),
});
const shiftSwapOutputModelReply = z.looseObject({
	type: text.nullish(),
	shift: shiftSwapShiftOutputModelReply.nullish(),
	handoverToEmployee: employeeOutputModelReply.nullish(),
	swapWithShiftId: text.nullish(),
	swapWithShift: shiftSwapShiftOutputModelReply.nullish(),
});
const shiftTypeOutputReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	salaryCode: text.nullish(),
	isActive: flag.nullish(),
	payPercentage: count.nullish(),
	payMonetary: count.nullish(),
	allowsBreaks: flag.nullish(),
	allowBooking: flag.nullish(),
	paymentType: text.nullish(),
	includeInSchedulePrint: flag.nullish(),
});
const skillOutputModelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	isRemoved: flag.nullish(),
	isDeleted: flag.nullish(),
	description: text.nullish(),
	employeeGroupIds: z.array(text).nullish(),
	allEmployeeGroups: flag.nullish(),
});
const shiftTimeAndCostOutputReply = z.looseObject({
	shiftId: text.nullish(),
	duration: text.nullish(),
	cost: count.nullish(),
	employeeId: text.nullish(),
	date: text.nullish(),
	shiftTypeId: text.nullish(),
	positionId: text.nullish(),
});
const timeAndCostOutputReply = z.looseObject({
	costs: z.array(shiftTimeAndCostOutputReply).nullish(),
	currencySymbol: text.nullish(),
	currencyFormatString: text.nullish(),
});
const sectionOutputModelSchedulingv20Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	departmentId: text.nullish(),
	color: text.nullish(),
	type: text.nullish(),
});
const securityGroupResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	employeeCount: count.nullish(),
});
const departmentResponseReply = z.looseObject({
	id: text.nullish(),
	basedOnPrimary: flag.nullish(),
});
const securityGroupMembershipResponseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	allDepartments: flag.nullish(),
	departments: z.array(departmentResponseReply).nullish(),
});
const breakRuleIdentifierResponseReply = z.looseObject({
	kind: text.nullish(),
	value: count.nullish(),
});
const breakResponseTimesheetReply = z.looseObject({
	kind: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	isPaid: flag.nullish(),
	uid: text.nullish(),
	id: text.nullish(),
	ruleId: breakRuleIdentifierResponseReply.nullish(),
	title: text.nullish(),
	duration: text.nullish(),
	offset: text.nullish(),
	isForecasted: flag.nullish(),
	isEnabled: flag.nullish(),
});
const manualSupplementResponseReply = z.looseObject({
	kind: text.nullish(),
	relationId: text.nullish(),
	supplementId: text.nullish(),
	name: text.nullish(),
	amount: count.nullish(),
});
const shiftSuggestionResponseReply = z.looseObject({
	start: text.nullish(),
	end: text.nullish(),
});
const punchAccessPointResponseReply = z.looseObject({
	validationMethod: text.nullish(),
	client: text.nullish(),
	device: text.nullish(),
	geofenceId: text.nullish(),
	ipId: text.nullish(),
	profileId: text.nullish(),
	entityType: text.nullish(),
	entityName: text.nullish(),
});
const punchAccessMetaDataResponseReply = z.looseObject({
	start: punchAccessPointResponseReply.nullish(),
	end: punchAccessPointResponseReply.nullish(),
});
const timesheetShiftResponseReply = z.looseObject({
	kind: text.nullish(),
	id: text.nullish(),
	scheduledShiftId: text.nullish(),
	punchClockShiftId: text.nullish(),
	employeeGroupId: text.nullish(),
	departmentId: text.nullish(),
	shiftTypeId: text.nullish(),
	positionId: text.nullish(),
	shiftSeriesId: text.nullish(),
	isApproved: flag.nullish(),
	canModifyBreakRules: flag.nullish(),
	scheduledStart: text.nullish(),
	scheduledEnd: text.nullish(),
	registeredStart: text.nullish(),
	registeredEnd: text.nullish(),
	comment: text.nullish(),
	shiftNote: text.nullish(),
	managerComment: text.nullish(),
	templateBreaks: z.array(breakResponseTimesheetReply).nullish(),
	supplements: z.array(manualSupplementResponseReply).nullish(),
	updateSuggestion: shiftSuggestionResponseReply.nullish(),
	punchAccessMetaData: punchAccessMetaDataResponseReply.nullish(),
	unpaidBreakDuration: text.nullish(),
	paidDuration: text.nullish(),
	breakDuration: text.nullish(),
	workedDuration: text.nullish(),
});
const timesheetShiftBlockResponseReply = z.looseObject({
	id: text.nullish(),
	employeeId: text.nullish(),
	departmentId: text.nullish(),
	date: text.nullish(),
	shifts: z.array(timesheetShiftResponseReply).nullish(),
	floatingBreaks: z.array(breakResponseTimesheetReply).nullish(),
	isApproved: flag.nullish(),
});
const timesheetResponseReply = z.looseObject({
	employeeId: text.nullish(),
	date: text.nullish(),
	isApproved: flag.nullish(),
	isSalaryLocked: flag.nullish(),
	shiftBlocks: z.array(timesheetShiftBlockResponseReply).nullish(),
});
const paginationResponseTimesheetReply = z.looseObject({
	limit: count.nullish(),
	offset: count.nullish(),
	total: count.nullish(),
});
const deleteTimesheetResponseReply = z.looseObject({
	shiftsDeletedSuccessfully: count.nullish(),
	shiftsDeletedUnsuccessfully: count.nullish(),
});
const bulkOperationResultResponseReply = z.looseObject({
	success: count.nullish(),
	failure: count.nullish(),
});
const recalculatedShiftResponseReply = z.looseObject({
	kind: text.nullish(),
	id: text.nullish(),
	newShiftId: text.nullish(),
	scheduledShiftId: text.nullish(),
	punchClockShiftId: text.nullish(),
	employeeGroupId: text.nullish(),
	departmentId: text.nullish(),
	shiftTypeId: text.nullish(),
	positionId: text.nullish(),
	shiftSeriesId: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	canModifyBreakRules: flag.nullish(),
	templateBreaks: z.array(breakResponseTimesheetReply).nullish(),
	unpaidBreakDuration: text.nullish(),
	paidDuration: text.nullish(),
	breakDuration: text.nullish(),
	workedDuration: text.nullish(),
});
const recalculatedShiftBlockResponseReply = z.looseObject({
	id: text.nullish(),
	departmentId: text.nullish(),
	shifts: z.array(recalculatedShiftResponseReply).nullish(),
	floatingBreaks: z.array(breakResponseTimesheetReply).nullish(),
});
const recalculatedShiftBlockGroupResponseReply = z.looseObject({
	employeeId: text.nullish(),
	shiftBlocks: z.array(recalculatedShiftBlockResponseReply).nullish(),
});

export const plandayEndpointInputSchemas = {
	'absenceRecords.list': z.strictObject({
		startDate: z.iso.date().optional().describe('Start date'),
		endDate: z.iso.date().optional().describe('End date'),
		employeeId: id.optional().describe('Employee id'),
		statuses: z
			.array(z.enum(['Declined', 'Approved']))
			.min(1)
			.optional()
			.describe('Statuses Allowed values: Declined, Approved.'),
		modifiedFrom: z.iso
			.date()
			.optional()
			.describe(
				'Return only records created or modified at or after the given portal local date (inclusive).',
			),
		modifiedTo: z.iso
			.date()
			.optional()
			.describe(
				'Return only records created or modified at or before the given portal local date (inclusive).',
			),
	}),
	'absenceRecords.decline': z.strictObject({
		id: segment.describe('Absence record id'),
		reason: z.string().nullable().optional().describe('Reason'),
		notify: z
			.boolean()
			.nullable()
			.optional()
			.describe('true sends the employee a notification'),
	}),
	'absenceRequests.getDraft': z.strictObject({
		startDate: z.iso
			.date()
			.optional()
			.describe('Start date of the requesting absence (inclusive)'),
		endDate: z.iso
			.date()
			.optional()
			.describe('End date of the requesting absence (inclusive)'),
		accountId: id.optional().describe('Absence account that should be used'),
		absenceType: z
			.enum(['Vacation', 'Absence', 'Flextime', 'Accrued'])
			.optional()
			.describe(
				'Which absence type should be taken into account. If not specified then accountId is used',
			),
		employeeId: id
			.optional()
			.describe('From which employee to generate the draft'),
	}),
	'absenceRequests.list': z.strictObject({
		Limit: z.number().int().min(1).optional(),
		Offset: z.number().int().min(0).optional(),
		employeeId: id.optional().describe('Employee id'),
		status: z
			.array(z.enum(['Submitted', 'Declined', 'Approved', 'Cancelled']))
			.min(1)
			.optional()
			.describe(
				'Absence request status Allowed values: Submitted, Declined, Approved, Cancelled.',
			),
		startDate: z.iso
			.date()
			.optional()
			.describe('Fetch requests for time off ending on this date or later.'),
		endDate: z.iso
			.date()
			.optional()
			.describe(
				'Fetch requests for time off starting on this date or earlier.',
			),
		modifiedFrom: z.iso
			.date()
			.optional()
			.describe(
				'Fetch requests created or modified at or after the given portal local date (inclusive).',
			),
		modifiedTo: z.iso
			.date()
			.optional()
			.describe(
				'Fetch requests created or modified at or before the given portal local date (inclusive).',
			),
	}),
	'absenceRequests.create': z.strictObject({
		note: z.string().nullable().optional(),
		absenceType: z
			.enum(['Vacation', 'Absence', 'Flextime', 'Accrued'])
			.nullable()
			.optional(),
		absencePeriod: rangeStringInput,
		registrations: z.array(absenceRequestRegistrationInputInput),
	}),
	'absenceRequests.approve': z.strictObject({
		id: segment.describe('Absence request id'),
		reason: z.string().nullable().optional().describe('Reason'),
		notify: z
			.boolean()
			.nullable()
			.optional()
			.describe('true sends the employee a notification'),
		existingShifts: existingShiftsInputModelInput,
		coverShifts: coverShiftsInputModelInput,
	}),
	'absenceRequests.deny': z.strictObject({
		id: segment.describe('Absence request id'),
		reason: z.string().nullable().optional().describe('Reason'),
		notify: z
			.boolean()
			.nullable()
			.optional()
			.describe('true sends the employee a notification'),
	}),
	'absenceTypes.list': z.strictObject({}),
	'absenceAccounts.getBalance': z.strictObject({
		id: segment.describe('Account id'),
		balanceDate: z.iso
			.date()
			.optional()
			.describe(
				'If no date is provided, all approved requests are taken into account. If you provide a specific date, balance is calculated based on approved requests up to that date (with the day included)',
			),
	}),
	'absenceAccounts.listBalances': z.strictObject({
		absenceType: z
			.enum(['Vacation', 'Absence', 'Flextime', 'Accrued'])
			.optional()
			.describe('Absence Type'),
		onlyAccountsValidOnBalanceDate: z
			.boolean()
			.optional()
			.describe('Include accounts in the past'),
		employees: z
			.array(employeeBalanceDateInputModelInput)
			.min(1)
			.max(1000)
			.describe('Employees with the day to look at'),
	}),
	'absenceAccounts.list': z.strictObject({
		Limit: z.number().int().min(1).optional(),
		Offset: z.number().int().min(0).optional(),
		id: id.optional().describe('Account id'),
		employeeId: id.optional().describe('Employee id'),
		accountTypeId: z.array(id).min(1).optional().describe('Account type id'),
		status: z
			.enum(['Active', 'Inactive'])
			.optional()
			.describe('Account status'),
		startDate: z.iso
			.date()
			.optional()
			.describe('Fetch accounts valid on this date or later.'),
		endDate: z.iso
			.date()
			.optional()
			.describe('Fetch accounts valid on this date or earlier.'),
	}),
	'absenceAccounts.getPrimary': z.strictObject({
		employeeId: id.describe('Employee id'),
		date: z.iso.date().describe('Date (query parameter date).'),
		accountTypeIds: z.array(id).min(1).describe('Account type ids'),
	}),
	'absenceAccountTypes.list': z.strictObject({
		id: id.optional().describe('Account type id'),
		absenceType: z
			.array(z.enum(['Vacation', 'Absence', 'Flextime', 'Accrued']))
			.min(1)
			.optional()
			.describe(
				'Absence type Allowed values: Vacation, Absence, Flextime, Accrued.',
			),
		isDeleted: z.boolean().optional(),
	}),
	'absenceAccountTypes.getAccrued': z.strictObject({
		id: segment.describe('Account type id'),
	}),
	'absenceAccountTypes.updateAccrued': z.strictObject({
		id: segment.describe(
			'The ID of the account type definition (of type Accrued) that should be updated.',
		),
		name: z.string(),
		description: z.string(),
		spendingUnit: spendingUnitInputInput,
		accountPriority: z
			.enum(['None', 'First', 'Last'])
			.describe(
				"The order in which an employee's accounts are used when Planday fills in an absence request: accounts of a First type are used before accounts of a Last type. Accounts of a None type come last, unless the employee chose that account for the request. Defaults to None.",
			),
		employeeTypes: z
			.array(z.number().int())
			.nullable()
			.optional()
			.describe('Ids of the employee types it is for'),
		accruingPeriod: periodInputInput,
		spendingPeriod: periodInputInput,
		accruingRate: accruingRateInputInput,
		firstMonthAccruingRate: z.enum(['Fixed', 'Calculated']),
		maxAccruing: accruingInputInput,
		workDayLength: workDayLengthInputInput,
		vacationEarnings: vacationEarningsInputInput,
		carryOver: carryOverInputInput,
		canEditDaysInRequest: z.boolean().nullable().optional(),
		allowedVacationLengthInRow: amountInputVacationLengthInRowInOutInput,
		allowedNegativeBalance: amountInputNegativeBalanceInOutInput,
		salaryCodeCompanyPaid: z.string().nullable().optional(),
		salaryCodeCompanyPaid2: z.string().nullable().optional(),
		renewAutomatically: z
			.boolean()
			.nullable()
			.optional()
			.describe('true lets Planday renew accounts by itself'),
		createAutomatically: z
			.boolean()
			.nullable()
			.optional()
			.describe('true lets Planday open accounts by itself'),
		areShiftsRequiredForAccrual: z.boolean().nullable().optional(),
	}),
	'absenceAccountTypes.createAccrued': z.strictObject({
		name: z.string(),
		description: z.string(),
		spendingUnit: spendingUnitInputInput,
		startBalance: amountInputStartBalanceInOutInput,
		accruingPeriod: periodInputInput,
		spendingPeriod: periodInputInput,
		accruingRate: accruingRateInputInput,
		firstMonthAccruingRate: z.enum(['Fixed', 'Calculated']),
		maxAccruing: accruingInputInput,
		employeeTypes: z
			.array(z.number().int())
			.nullable()
			.optional()
			.describe('Ids of the employee types it is for'),
		workDayLength: workDayLengthInputInput,
		vacationEarnings: vacationEarningsInputInput,
		allowedVacationLengthInRow: amountInputVacationLengthInRowInOutInput,
		allowedNegativeBalance: amountInputNegativeBalanceInOutInput,
		canEditDaysInRequest: z.boolean(),
		carryOver: carryOverInputInput,
		accountPriority: z
			.enum(['None', 'First', 'Last'])
			.nullable()
			.optional()
			.describe(
				"The order in which an employee's accounts are used when Planday fills in an absence request: accounts of a First type are used before accounts of a Last type. Accounts of a None type come last, unless the employee chose that account for the request. Defaults to None.",
			),
		salaryCodeCompanyPaid: z.string().nullable().optional(),
		salaryCodeCompanyPaid2: z.string().nullable().optional(),
		renewAutomatically: z
			.boolean()
			.describe('true lets Planday renew accounts by itself'),
		createAutomatically: z
			.boolean()
			.describe('true lets Planday open accounts by itself'),
		areShiftsRequiredForAccrual: z.boolean().nullable().optional(),
	}),
	'absenceAccountTypes.delete': z.strictObject({
		id: segment.describe('Account type id'),
	}),
	'absenceAccounts.listAdjustments': z.strictObject({
		accountId: segment.describe('Absence account ID'),
		Limit: z.number().int().min(1).optional(),
		Offset: z.number().int().min(0).optional(),
		startDate: z.iso
			.date()
			.optional()
			.describe(
				'Fetch adjustments effective on this date or later. Use yyyy-mm-dd format',
			),
		endDate: z.iso
			.date()
			.optional()
			.describe(
				'Fetch adjustments effective on this date or earlier. Use yyyy-mm-dd format',
			),
	}),
	'absenceAccounts.adjust': z.strictObject({
		accountId: segment.describe('Absence account ID'),
		value: z.number().describe('Non-zero value to adjust the account balance'),
		effectiveDate: z
			.string()
			.describe(
				"Effective date must be within the account's validity period. Use yyyy-mm-dd format",
			),
		comment: z.string().nullable().optional().describe('Adjustment comment'),
		externalReference: z
			.string()
			.nullable()
			.optional()
			.describe('Adjustment external reference'),
	}),
	'absenceAccounts.listTransactions': z.strictObject({
		accountId: segment.describe('Account id'),
		date: z.iso.date().optional().describe('Date (query parameter date).'),
		externalId: z
			.union([z.string().min(1), z.number()])
			.optional()
			.describe('External id'),
	}),
	'absenceAccounts.addTransaction': z.strictObject({
		accountId: segment.describe('Account id'),
		externalId: z
			.union([z.string().min(1), z.number()])
			.nullable()
			.optional(),
		type: z
			.enum(['Adjustment', 'Entry'])
			.nullable()
			.optional()
			.describe(
				'Use Adjustment: the transaction changes the account balance directly. Transactions that come from absence requests have the type Entry; to add one, submit an absence request.',
			),
		date: z.iso.date().nullable().optional(),
		amounts: z.array(amountInputModelInput),
		note: z.string().nullable().optional(),
	}),
	'contractRules.list': z.strictObject({}),
	'contractRules.get': z.strictObject({
		contractRuleId: segment.describe('Id of a contract rule to be returned.'),
	}),
	'contractRules.getForEmployee': z.strictObject({
		employeeId: segment.describe(
			'Id of an employee whose contract rule is to be fetched.',
		),
	}),
	'contractRules.assign': z.strictObject({
		employeeId: segment.describe(
			'Id of an employee for whom the contract rule is to be assigned.',
		),
		contractRuleId: id.describe(
			'Id of a contract rule which is to be assigned.',
		),
	}),
	'dataSets.list': z.strictObject({}),
	'dataSets.listValues': z.strictObject({
		id: segment.describe('Id of the data set for which data is to be returned'),
		from: minute.describe(
			'Start of the time frame for which the data is to be returned.. Such as 2027-01-15T08:00',
		),
		to: minute.describe(
			'End of the time frame for which the data is to be returned.. Such as 2027-01-15T08:00',
		),
		sectionId: id
			.optional()
			.describe('Id of the section for which data is to be returned'),
	}),
	'dataSets.replaceValues': z.strictObject({
		id: segment.describe('Id of the data set for which data is to be replaced'),
		from: minute.describe(
			'Start of the time frame in which the data is to be replaced.. Such as 2027-01-15T08:00',
		),
		to: minute.describe(
			'End of the time frame in which the data is to be replaced.. Such as 2027-01-15T08:00',
		),
		values: z
			.array(dataSetValueInputInput)
			.min(1)
			.max(1000)
			.describe('Values with their time'),
	}),
	'dataSets.setValues': z.strictObject({
		id: segment.describe(
			'Id of the data set for which data is to be inserted or updated',
		),
		values: z
			.array(dataSetValueInputInput)
			.min(1)
			.max(1000)
			.describe('Values with their time'),
	}),
	'metrics.list': z.strictObject({}),
	'metrics.getValues': z.strictObject({
		id: segment.describe('Id of the formula for which data is to be returned'),
		from: z.iso
			.date()
			.describe(
				'Start of the time frame for which the data is to be returned. Use yyyy-MM-dd format',
			),
		to: z.iso
			.date()
			.describe(
				'End of the time frame for which the data is to be returned. Use yyyy-MM-dd format',
			),
		departmentId: id.describe(
			'Id of the department for which the data is to be returned.',
		),
	}),
	'countries.list': z.strictObject({}),
	'employeeImages.get': z.strictObject({
		employeeId: segment.describe('Employee id, must be a non-negative value'),
		customPropertyName: segment.describe(
			'The identifier of the custom field, with format "custom_123456"',
		),
	}),
	'employeeImages.create': z.strictObject({
		employeeId: segment.describe(
			'The id of the employee whose attachment value should be retrieved.',
		),
		customPropertyName: segment.describe('The name of the custom property.'),
		image: FileInputSchema.describe('The picture'),
	}),
	'employeeImages.update': z.strictObject({
		employeeId: segment.describe(
			'The id of the employee whose attachment value should be retrieved.',
		),
		customPropertyName: segment.describe('The name of the custom property.'),
		image: FileInputSchema.describe('The picture'),
	}),
	'employeeImages.delete': z.strictObject({
		employeeId: segment.describe(
			'The id of the employee whose attachment value should be deleted.',
		),
		customPropertyName: segment.describe('The name of the custom property.'),
	}),
	'departments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
	}),
	'departments.create': z.strictObject({
		name: z.string(),
		number: z.string().nullable().optional(),
	}),
	'departments.get': z.strictObject({
		id: segment.describe('Department id'),
		includeDeleted: z
			.boolean()
			.optional()
			.describe('Include deleted departments'),
	}),
	'departments.update': z.strictObject({
		id: segment.describe('Department id, must be a non-negative value'),
		name: z.string(),
		number: z.string().nullable().optional(),
	}),
	'departments.delete': z.strictObject({
		id: segment.describe('Department id, must be a non-negative value'),
	}),
	'departments.listEmployees': z.strictObject({
		id: segment.describe('Department id, must be a non-negative value'),
	}),
	'employees.listDeactivated': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		createdFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees created after specified instant. Such as 2027-01-15T08:00:00Z',
			),
		createdTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees created before specified instant. Such as 2027-01-15T08:00:00Z',
			),
		modifiedFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees last modified, created or deleted after specified instant. Such as 2027-01-15T08:00:00Z',
			),
		modifiedTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees last modified, created or deleted before specified instant. Such as 2027-01-15T08:00:00Z',
			),
		deactivatedFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees that were last deactivated after specified instant. Use yyyy-mm-ddThh:mm:ssZ',
			),
		deactivatedTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees that were last deactivated before specified instant. Use yyyy-mm-ddThh:mm:ssZ',
			),
		special: z
			.array(z.enum(['BankAccount', 'BirthDate', 'Ssn']))
			.min(1)
			.optional()
			.describe(
				'Extra fields to include for each employee: BankAccount adds bankAccount, BirthDate adds birthDate and Ssn adds ssn (social security number). Each needs its read scope: bankaccount:read, birthdate:read or ssn:read. Allowed values: BankAccount, BirthDate, Ssn.',
			),
		searchQuery: z
			.string()
			.optional()
			.describe(
				'Free text search query that allows to filter employees by First Name, Last Name, Email, Phone/Cell Phone Number, Salary Identifier and SSN',
			),
	}),
	'employees.getFieldDefinitions': z.strictObject({
		type: z
			.enum(['Post', 'Put'])
			.optional()
			.describe(
				'The type of employee definition (JsonSchema) to return; describing Post and Put employee endpoints respectively.',
			),
	}),
	'employees.reactivate': z.strictObject({
		employeeId: segment,
		comment: z.string().nullable().optional(),
		departments: z.array(z.number().int()).nullable().optional(),
	}),
	'employees.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		createdFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees created after specified instant. Such as 2027-01-15T08:00:00Z',
			),
		createdTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees created before specified instant. Such as 2027-01-15T08:00:00Z',
			),
		modifiedFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees modified, created or deleted after specified instant. Such as 2027-01-15T08:00:00Z',
			),
		modifiedTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return only employees that were last modified, created or deleted before specified instant. Use yyyy-mm-ddThh:mm:ssZ',
			),
		special: z
			.array(z.enum(['BankAccount', 'BirthDate', 'Ssn']))
			.min(1)
			.optional()
			.describe(
				'Extra fields to include for each employee: BankAccount adds bankAccount, BirthDate adds birthDate and Ssn adds ssn (social security number). Each needs its read scope: bankaccount:read, birthdate:read or ssn:read. Allowed values: BankAccount, BirthDate, Ssn.',
			),
		includeSecurityGroups: z
			.boolean()
			.optional()
			.describe('Include security groups for each employee'),
		searchQuery: z
			.string()
			.optional()
			.describe(
				'Free text search query that allows to filter employees by First Name, Last Name, Email, Phone/Cell Phone Number, Salary Identifier and SSN',
			),
	}),
	'employees.create': z.strictObject({
		firstName: z.string().describe('First name of the employee'),
		lastName: z.string().describe('Last name of the employee'),
		userName: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Username of the employee - must be an e-mail. Leave out together with email to create a draft employee, and provide the email later when inviting the employee.',
			),
		departments: z
			.array(z.number().int())
			.describe(
				'List of Departments associated with the employee, specified as a list of Department IDs',
			),
		cellPhone: z
			.string()
			.nullable()
			.optional()
			.describe('Cell phone number associated with the employee'),
		birthDate: z.iso
			.date()
			.nullable()
			.optional()
			.describe(
				'Birthdate of the employee. Needs the scope birthdate:create, which an OAuth sign-in through this plugin does not ask for',
			),
		ssn: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Social security number of the employee. Needs the scope ssn:create, which an OAuth sign-in through this plugin does not ask for',
			),
		cellPhoneCountryCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Country code of the cell phone number. Follows ISO 3155. alpha-2 codes.',
			),
		cellPhoneCountryId: id
			.nullable()
			.optional()
			.describe('Country code od of the cell phone number'),
		street1: z
			.string()
			.nullable()
			.optional()
			.describe("Address 1 information of the employee's address"),
		street2: z
			.string()
			.nullable()
			.optional()
			.describe("Address 2 information of the employee's address"),
		zip: z
			.string()
			.nullable()
			.optional()
			.describe("Zip code of the employee's address"),
		phone: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Phone number associated with the employee (not frequently used)',
			),
		phoneCountryCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Country code of the phone number. Follows ISO 3155. alpha-2 codes.',
			),
		phoneCountryId: id
			.nullable()
			.optional()
			.describe('Country code id of the phone number'),
		city: z
			.string()
			.nullable()
			.optional()
			.describe("City of the employee's address"),
		countryId: id
			.nullable()
			.optional()
			.describe("ID of the country of the employee's address."),
		email: z
			.string()
			.nullable()
			.optional()
			.describe('Primary email address of the employee'),
		employeeGroups: z
			.array(z.number().int())
			.nullable()
			.optional()
			.describe(
				'List of Employee Groups associated with the employee, specified as a list of Employee Groups IDs',
			),
		hiredFrom: z.iso.date().nullable().optional().describe('First day of work'),
		gender: z
			.enum(['Male', 'Female'])
			.nullable()
			.optional()
			.describe('Gender of the employee'),
		primaryDepartmentId: id
			.nullable()
			.optional()
			.describe('Available only on portals with the field enabled.'),
		jobTitle: z.string().nullable().optional(),
		employeeTypeId: id
			.nullable()
			.optional()
			.describe('ID of the employee type associated with the employee'),
		bankAccount: bankAccountInputInput
			.nullable()
			.optional()
			.describe(
				'Needs the scope bankaccount:create, which an OAuth sign-in through this plugin does not ask for',
			),
		salaryIdentifier: z
			.string()
			.nullable()
			.optional()
			.describe('Id of the employee in the payroll system'),
		contractRulesRuleId: id
			.nullable()
			.optional()
			.describe('ID of the contract rule associated with the employee'),
		workHours: z.number().nullable().optional().describe('Hours per month'),
		isSupervisor: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Setting this to true will create an Employee visible in GET Supervisors',
			),
		isPublic: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				"Whether the employee's data is publicly visible to other employees",
			),
		supervisorId: id
			.nullable()
			.optional()
			.describe(
				'Supervisor associated with the employee, specified as Supervisor Id',
			),
		skillIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'List of Skills associated with the employee, specified as a list of Skill IDs',
			),
		customFields: customFields
			.optional()
			.describe(
				'Values of custom fields by name, such as {"custom_146688": true}. Send the value itself, and for a dropdown the text of the option',
			),
	}),
	'employees.get': z.strictObject({
		employeeId: segment.describe('Employee ID'),
		special: z
			.array(z.enum(['BankAccount', 'BirthDate', 'Ssn']))
			.min(1)
			.optional()
			.describe(
				'Extra fields to include for the employee: BankAccount adds bankAccount, BirthDate adds birthDate and Ssn adds ssn (social security number). Each needs its read scope: bankaccount:read, birthdate:read or ssn:read. Allowed values: BankAccount, BirthDate, Ssn.',
			),
	}),
	'employees.update': z
		.strictObject({
			employeeId: segment.describe('Employee id'),
			useValidation: z
				.boolean()
				.optional()
				.describe(
					'If any required field in the employee profile is empty, require the field value in the update request.',
				),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('First name of the employee'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('Last name of the employee'),
			cellPhone: z
				.string()
				.nullable()
				.optional()
				.describe('Cell phone number associated with the employee'),
			birthDate: z.iso
				.date()
				.nullable()
				.optional()
				.describe(
					'Birthdate of the employee. Needs the scope birthdate:update, which an OAuth sign-in through this plugin does not ask for',
				),
			cellPhoneCountryCode: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Country code of the cell phone number. Follows ISO 3155. alpha-2 codes.',
				),
			cellPhoneCountryId: id
				.nullable()
				.optional()
				.describe('Country code od of the cell phone number'),
			street1: z
				.string()
				.nullable()
				.optional()
				.describe("Address 1 information of the employee's address"),
			street2: z
				.string()
				.nullable()
				.optional()
				.describe("Address 2 information of the employee's address"),
			zip: z
				.string()
				.nullable()
				.optional()
				.describe("Zip code of the employee's address"),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Phone number associated with the employee (not frequently used)',
				),
			phoneCountryCode: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Country code of the phone number. Follows ISO 3155. alpha-2 codes.',
				),
			phoneCountryId: id
				.nullable()
				.optional()
				.describe('Country code id of the phone number'),
			city: z
				.string()
				.nullable()
				.optional()
				.describe("City of the employee's address"),
			countryId: id
				.nullable()
				.optional()
				.describe("ID of the country of the employee's address."),
			gender: z
				.enum(['Male', 'Female'])
				.nullable()
				.optional()
				.describe('Gender of the employee'),
			jobTitle: z.string().nullable().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined &&
						!['employeeId', 'useValidation'].includes(name),
				),
			'Give at least one value to change',
		),
	'employees.updateEmployment': z
		.strictObject({
			employeeId: segment.describe('Employee id'),
			useValidation: z
				.boolean()
				.optional()
				.describe(
					'If any required field in the employee profile is empty, require the field value in the update request.',
				),
			departments: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe(
					'List of Departments associated with the employee, specified as a list of Department IDs',
				),
			ssn: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Social security number of the employee. Needs the scope ssn:update, which an OAuth sign-in through this plugin does not ask for',
				),
			employeeGroups: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe(
					'List of Employee Groups associated with the employee, specified as a list of Employee Groups IDs',
				),
			hiredFrom: z.iso
				.date()
				.nullable()
				.optional()
				.describe('First day of work'),
			primaryDepartmentId: id
				.nullable()
				.optional()
				.describe('Available only on portals with the field enabled.'),
			employeeTypeId: id
				.nullable()
				.optional()
				.describe('ID of the employee type associated with the employee'),
			bankAccount: bankAccountInputInput
				.nullable()
				.optional()
				.describe(
					'Needs the scope bankaccount:update, which an OAuth sign-in through this plugin does not ask for',
				),
			salaryIdentifier: z
				.string()
				.nullable()
				.optional()
				.describe('Id of the employee in the payroll system'),
			contractRulesRuleId: id
				.nullable()
				.optional()
				.describe('ID of the contract rule associated with the employee'),
			workHours: z.number().nullable().optional().describe('Hours per month'),
			isSupervisor: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Setting this to true will create an Employee visible in GET Supervisors',
				),
			isPublic: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Whether the employee's data is publicly visible to other employees",
				),
			supervisorId: id
				.nullable()
				.optional()
				.describe(
					'Supervisor associated with the employee, specified as Supervisor Id',
				),
			skillIds: z
				.array(id)
				.nullable()
				.optional()
				.describe(
					'List of Skills associated with the employee, specified as a list of Skill IDs',
				),
			customFields: customFields
				.optional()
				.describe(
					'Values of custom fields by name, such as {"custom_146688": true}. Send the value itself, and for a dropdown the text of the option',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined &&
						!['employeeId', 'useValidation'].includes(name),
				),
			'Give at least one value to change',
		),
	'employees.deactivate': z.strictObject({
		employeeId: segment.describe('Employee ID'),
		date: z.iso
			.date()
			.nullable()
			.optional()
			.describe(
				"The last date (in ISO-8601 date format 'YYYY-MM-DD') where the user is active. If {null}, the user will be deactivated immediately using the portal's current date",
			),
		reason: z
			.string()
			.nullable()
			.optional()
			.describe('Value shown to users in the “Detail” field.'),
		terminationTypeId: id
			.nullable()
			.optional()
			.describe(
				"Id of the termination type to assign when deactivating the employee. Required when the portal's termination settings mandate a termination type; otherwise optional. See the termination types endpoint for available values.",
			),
		keepShifts: z
			.boolean()
			.describe(
				'True - keeps shifts assigned to the employee False - unassigns the employee from shifts scheduled past their deactivation date',
			),
	}),
	'employees.listSupervisors': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'employees.invite': z.strictObject({
		employeeId: segment,
		email: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Do not provide for normal employees. Only set for draft employees (employees without an email), which will set their username and email before inviting the employee.',
			),
	}),
	'employees.changeUsername': z.strictObject({
		employeeId: segment,
		newUsername: z
			.string()
			.describe(
				'New username must be a valid email address unique to the portal',
			),
	}),
	'employees.sendPasswordReset': z.strictObject({ employeeId: segment }),
	'employeeGroups.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
	}),
	'employeeGroups.create': z.strictObject({
		name: z.string().describe('Name of the employee group'),
	}),
	'employeeGroups.get': z.strictObject({
		id: segment.describe('Employee group id, must be a non-negative value'),
	}),
	'employeeGroups.update': z.strictObject({
		id: segment.describe('Employee group id, must be a non-negative value'),
		name: z.string().describe('Name of the employee group'),
	}),
	'employeeGroups.delete': z.strictObject({
		id: segment.describe('Employee group id, must be a non-negative value'),
	}),
	'employeeGroups.listEmployees': z.strictObject({
		id: segment.describe('Employee group id, must be a non-negative value'),
	}),
	'employees.getHistory': z.strictObject({
		employeeId: segment.describe('Employee ID'),
		startDateTime: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only records with creation date equal or greater than "startDateTime" wil be returned. Use yyyy-mm-dd format',
			),
		endDateTime: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only records with creation date equal or lower than "endDateTime" will be returned. Use yyyy-mm-dd format',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'employeeTypes.list': z.strictObject({}),
	'skills.list': z.strictObject({}),
	'skills.create': z.strictObject({
		name: z.string(),
		description: z.string().nullable().optional(),
		isTimeLimited: z
			.boolean()
			.describe('true when an employee has the skill only for a time'),
	}),
	'skills.update': z.strictObject({
		skillId: id.describe('Skill Id'),
		name: z.string(),
		description: z.string().nullable().optional(),
		isTimeLimited: z
			.boolean()
			.describe('true when an employee has the skill only for a time'),
	}),
	'skills.delete': z.strictObject({ skillId: id.describe('Skill Id') }),
	'terminationTypes.list': z.strictObject({}),
	'salaryAllocations.get': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		date: z.iso
			.date()
			.optional()
			.describe(
				'Return records from given date (inclusive). Use "yyyy-MM-dd" format.',
			),
	}),
	'salaryAllocations.listHistory': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		from: z.iso
			.date()
			.optional()
			.describe(
				'Return records from given date (inclusive). Use "yyyy-MM-dd" format.',
			),
		to: z.iso
			.date()
			.optional()
			.describe(
				'Return records till given date (inclusive). Use "yyyy-MM-dd" format.',
			),
	}),
	'salaryAllocations.turnOff': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		repetition: z
			.enum(['PortalStandard', 'PeriodSalary'])
			.describe(
				'Use PeriodSalary when allocating by monthly salary, scheduled hours or business days, and PortalStandard when turning allocation off.',
			),
		from: z
			.string()
			.describe(
				'Date from which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date by which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
	}),
	'salaryAllocations.setMonthlySalary': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		repeatingSettingModel: createRepeatingSettingInputInput
			.nullable()
			.optional()
			.describe('Day of month in which repeating should happen'),
		repetition: z
			.enum(['PortalStandard', 'PeriodSalary'])
			.describe(
				'Use PeriodSalary when allocating by monthly salary, scheduled hours or business days, and PortalStandard when turning allocation off.',
			),
		from: z
			.string()
			.describe(
				'Date from which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date by which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
	}),
	'salaryAllocations.setScheduledHours': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		repeatingSettingModel: createRepeatingSettingInputInput
			.nullable()
			.optional()
			.describe('Day of month in which repeating should happen'),
		repetition: z
			.enum(['PortalStandard', 'PeriodSalary'])
			.describe(
				'Use PeriodSalary when allocating by monthly salary, scheduled hours or business days, and PortalStandard when turning allocation off.',
			),
		from: z
			.string()
			.describe(
				'Date from which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date by which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
	}),
	'salaryAllocations.setBusinessDays': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		repeatingSettingModel: createRepeatingSettingInputInput
			.nullable()
			.optional()
			.describe('Day of month in which repeating should happen'),
		weeklyDepartmentDistributionModel: z
			.array(createDepartmentDistributionInputInput)
			.nullable()
			.optional()
			.describe(
				"The departments the salary is allocated to, and which weekdays count as business days for each. Give each department its own weekdays: when two departments share a day, only one of them gets that day's salary.",
			),
		repetition: z
			.enum(['PortalStandard', 'PeriodSalary'])
			.describe(
				'Use PeriodSalary when allocating by monthly salary, scheduled hours or business days, and PortalStandard when turning allocation off.',
			),
		from: z
			.string()
			.describe(
				'Date from which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date by which salary allocation should be valid. Use "yyyy-MM-dd" format.',
			),
	}),
	'payRates.listDefaults': z.strictObject({}),
	'payRates.getDefault': z.strictObject({
		employeeGroupId: segment.describe(
			'Id of employee group, which pay rate is to be returned.',
		),
	}),
	'payRates.setDefault': z.strictObject({
		employeeGroupId: segment,
		defaultWageType: z
			.enum(['HourlyRate', 'ShiftRate'])
			.describe('Default Wage Type'),
		hourlyRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Hourly rate value. It applies only when DefaultWageType is set to HourlyRate.',
			),
		shiftRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Shift rate value. It applies only when DefaultWageType is set to ShiftRate.',
			),
		salaryCode: z.string().nullable().optional().describe('Salary code'),
		salaryCode2: z.string().nullable().optional().describe('Salary code 2'),
	}),
	'salaries.listHistory': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		from: z.iso
			.date()
			.optional()
			.describe(
				'Return records from given date (inclusive). Use "yyyy-MM-dd" format.',
			),
		to: z.iso
			.date()
			.optional()
			.describe(
				'Return records till given date (inclusive). Use "yyyy-MM-dd" format.',
			),
	}),
	'salaries.get': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		date: z.iso
			.date()
			.optional()
			.describe(
				'Return records from given date (inclusive). Use "yyyy-MM-dd" format.',
			),
	}),
	'salaries.set': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
		from: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date from which salary should be valid. Use "yyyy-MM-dd" format.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date by which salary should be valid. Use "yyyy-MM-dd" format.',
			),
		salary: z.number().describe('Salary value'),
		salaryCode: z.string().nullable().optional().describe('Salary code'),
		hours: z.number().describe('Number of hours to be worked'),
		salaryTypeId: id.nullable().optional().describe('Salary Type Id'),
	}),
	'payRates.get': z.strictObject({
		employeeGroupId: segment.describe('Unique identifier of employee group.'),
		employeeId: segment.describe('Unique identifier of employee.'),
		at: z.iso
			.date()
			.optional()
			.describe(
				'Return records from given date (inclusive). Use "yyyy-MM-dd" format.',
			),
	}),
	'payRates.listHistory': z.strictObject({
		employeeGroupId: segment.describe('Unique identifier of employee group.'),
		employeeId: segment.describe('Unique identifier of employee.'),
	}),
	'payRates.set': z.strictObject({
		employeeGroupId: segment.describe('Unique identifier of employee group.'),
		wageType: z
			.enum(['HourlyRate', 'ShiftRate'])
			.describe(
				'Whether the rate is paid for each hour of a shift (HourlyRate) or once per shift (ShiftRate).',
			),
		rate: z.number().describe('Pay rate value'),
		salaryCode: z.string().nullable().optional().describe('Salary code value'),
		employeeIds: z
			.array(id)
			.min(1)
			.describe('Collection of employee ids without duplicates'),
		validFrom: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date from which pay rate will be valid. Use the following format: YYYY-MM-dd',
			),
		overwriteSalaries: z
			.boolean()
			.describe(
				'Indicates whether the salaries in the future will be overwritten.',
			),
	}),
	'payRates.listForEmployee': z.strictObject({
		employeeId: segment.describe('Unique identifier of employee.'),
	}),
	'salaries.listTypes': z.strictObject({}),
	'salaryIdentifiers.get': z.strictObject({
		employeeId: segment.describe('The employee id'),
	}),
	'salaryIdentifiers.set': z.strictObject({
		employeeId: segment.describe('The unique employee identifier'),
		salaryIdentifier: z
			.string()
			.nullable()
			.optional()
			.describe('The salary identifier for the employee'),
		departmentSalaryIdentifiers: z
			.array(departmentSalaryIdentifiersInputInput)
			.describe(
				'The salary identifiers for the departments the employee is associated with',
			),
	}),
	'salaryIdentifiers.list': z.strictObject({}),
	'salaryIdentifiers.getForDepartment': z.strictObject({
		employeeId: segment.describe('Unique employee identifier'),
		departmentId: segment.describe('Unique department identifier'),
	}),
	'salaryIdentifiers.setForDepartment': z.strictObject({
		employeeId: segment.describe('Unique employee identifier'),
		departmentId: segment.describe('Unique department identifier'),
		salaryIdentifier: z.string().describe('The new salary identifier'),
	}),
	'payroll.query': z.strictObject({
		departmentIds: z
			.array(id)
			.describe('Return data only for specified departments'),
		from: z.iso
			.date()
			.describe(
				'Return data from given date (inclusive). Use yyyy-mm-dd format',
			),
		to: z.iso
			.date()
			.describe(
				'Return data till given date (inclusive). Use yyyy-mm-dd format. The period can be at most 3 months',
			),
		shiftStatus: z
			.enum(['Approved', 'Nonapproved'])
			.nullable()
			.optional()
			.describe(
				'Return data only for shifts with this status. If not provided, all shifts are returned',
			),
		returnFullSalaryForMonthlyPaid: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'If set to true, then full monthly salary will be returned for monthly paid employees. If set to false or not provided, then only the salary for provided time period will be returned for those employees.',
			),
		employeeIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Return data only for specified employees. If not provided, data for all employees in the given departments is returned.',
			),
		employeeTypeIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Return data only for employees of the specified employee types. If not provided, data for all employee types is returned.',
			),
		includeEmployeePurchases: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'If set to true, employee purchases are returned in employeePurchasesPayroll.',
			),
		includeNonSalariedInAbsence: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'If set to true, absence is also returned for employees without a monthly salary, e.g. hourly paid employees, with a wage of 0. Version 1.0 calculates payroll with this set to false.',
			),
	}),
	'portal.get': z.strictObject({}),
	'punchClock.listBreaks': z.strictObject({ punchClockShiftId: segment }),
	'punchClock.startBreak': z.strictObject({
		punchClockShiftId: segment,
		deviceCode: z.uuid().optional(),
		employeeId: id,
		startDateTime: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Start. Now when it is left out'),
	}),
	'punchClock.endBreak': z.strictObject({
		punchClockShiftId: segment,
		deviceCode: z.uuid().optional(),
		employeeId: id,
		endDateTime: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('End. Now when it is left out'),
	}),
	'punchClock.getBreakAccess': z.strictObject({
		punchClockShiftId: segment,
		employeeId: id,
	}),
	'punchClock.listTodaysShifts': z.strictObject({ employeeId: id.optional() }),
	'punchClock.list': z.strictObject({
		shiftId: id.optional(),
		employeeId: id.optional(),
		from: z.iso.datetime({ offset: true, local: true }),
		to: z.iso.datetime({ offset: true, local: true }),
		offset: z.number().int().min(0).optional(),
		limit: z.number().int().min(1).optional(),
	}),
	'punchClock.punchIn': z.strictObject({
		deviceCode: z.uuid().optional(),
		shiftId: id.nullable().optional().describe('Unique identifier of shift'),
		employeeId: id.describe('Unique identifier of employee'),
		departmentId: id.describe('Unique identifier of department'),
		employeeGroupId: id
			.nullable()
			.optional()
			.describe('Unique identifier of employee group'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comment to be included in new Punch Clock shift'),
		salaryNote: z
			.string()
			.nullable()
			.optional()
			.describe('Salary note to be included in new Punch Clock shift'),
		startDateTime: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Date and time of shift start'),
	}),
	'punchClock.punchOut': z.strictObject({
		deviceCode: z.uuid().optional(),
		punchClockShiftId: id,
		employeeId: id,
		departmentId: id,
		comment: z.string().nullable().optional(),
		salaryNote: z.string().nullable().optional().describe('Note for payroll'),
		endDateTime: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('End. Now when it is left out'),
	}),
	'punchClock.getByShift': z.strictObject({ shiftId: segment }),
	'punchClock.punchInEmployee': z.strictObject({
		employeeId: segment,
		deviceCode: z.uuid().optional(),
		shiftId: id.nullable().optional().describe('Unique identifier of shift'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comment to be included in new Punch Clock shift'),
		salaryNote: z
			.string()
			.nullable()
			.optional()
			.describe('Salary note to be included in new Punch Clock shift'),
		startDateTime: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Date and time of shift start'),
	}),
	'punchClock.punchOutEmployee': z.strictObject({
		employeeId: segment,
		deviceCode: z.uuid().optional(),
		comment: z.string().nullable().optional(),
		salaryNote: z.string().nullable().optional().describe('Note for payroll'),
		endDateTime: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('End. Now when it is left out'),
	}),
	'reports.getSchedulingHistory': z.strictObject({
		from: z.iso.date().describe('Start date of data range.'),
		to: z.iso.date().describe('End date of data range.'),
		departmentIds: z
			.array(id)
			.nullable()
			.optional()
			.describe('Department Ids filter.'),
		employeeIds: z
			.array(id)
			.nullable()
			.optional()
			.describe('Employee Ids filter.'),
		shiftTypeIds: z
			.array(id)
			.nullable()
			.optional()
			.describe('Shift Type Ids filter.'),
		shiftStatus: z
			.enum(['NotApproved', 'Approved', 'Both'])
			.nullable()
			.optional()
			.describe(
				'Return data only for approved (Approved) or not approved (NotApproved) shifts. Use Both, or leave it out, to include both.',
			),
		daysOfWeek: z
			.array(
				z.enum([
					'Sunday',
					'Monday',
					'Tuesday',
					'Wednesday',
					'Thursday',
					'Friday',
					'Saturday',
				]),
			)
			.nullable()
			.optional()
			.describe(
				'Weekdays filter. Allowed values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.',
			),
	}),
	'budgets.list': z.strictObject({
		from: z.iso.date().describe('The start date of the budget period.'),
		to: z.iso.date().describe('The end date of the budget period.'),
		departmentIds: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'An optional array of department IDs to filter the budget data. If left out, budgets for all departments are returned.',
			),
	}),
	'budgets.set': z.strictObject({
		budgets: z
			.array(createUpdateDailyBudgetInputInput)
			.min(1)
			.max(1000)
			.describe('Budgets by day'),
	}),
	'revenue.list': z.strictObject({
		revenueUnitId: id
			.optional()
			.describe('Return records for given Revenue unit'),
		departmentId: id.optional().describe('Return records for given Department'),
		from: z.iso
			.date()
			.optional()
			.describe('Return records from given date (inclusive)'),
		to: z.iso
			.date()
			.optional()
			.describe('Return records till given date (inclusive)'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'revenue.set': z.strictObject({
		description: z.string().nullable().optional().describe('Description'),
		turnover: z.number().describe('Turnover'),
		revenueUnitId: id.describe('Revenue unit id'),
		date: z.iso.date().describe('Date'),
	}),
	'revenue.delete': z.strictObject({
		date: z.iso.date().describe('Date'),
		revenueUnitId: id.describe('Revenue unit id'),
	}),
	'revenueUnits.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request.',
			),
	}),
	'revenueUnits.create': z.strictObject({
		departmentId: id.describe('Department Id'),
		name: z.string().describe('Name'),
		description: z.string().describe('Description'),
		allowPurchases: z
			.boolean()
			.nullable()
			.optional()
			.describe('Allow Purchases'),
		allowSale: z.boolean().nullable().optional().describe('Allow Sale'),
		sortValue: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Sort Value'),
		includeInGlobalTurnover: z
			.boolean()
			.nullable()
			.optional()
			.describe('Include In Global Turnover'),
	}),
	'revenueUnits.update': z.strictObject({
		id: segment.describe('Revenue unit ID'),
		departmentId: id.describe('Department ID'),
		name: z.string().describe('Name'),
		description: z.string().describe('Description'),
		allowPurchases: z.boolean().describe('Allow Purchases'),
		allowSale: z.boolean().describe('Allow Sale'),
		sortValue: z.number().int().min(0).max(2147483647).describe('Sort Value'),
		includeInGlobalTurnover: z.boolean().describe('Include In Global Turnover'),
	}),
	'revenueUnits.listForDepartment': z.strictObject({
		departmentId: segment.describe('Department ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request.',
			),
	}),
	'availabilities.list': z.strictObject({
		departmentId: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Return records for employees in the given departments (at most 50; every value must be a whole number). When omitted, all departments where the caller can edit shifts are included',
			),
		isAvailable: z
			.boolean()
			.optional()
			.describe(
				'Return only available (true) or only unavailable (false) records',
			),
		hasShift: z
			.boolean()
			.optional()
			.describe(
				'Return only records on dates where the employee already has (true) or has no (false) shift',
			),
		from: z.iso
			.date()
			.describe(
				'Return records from given date (inclusive). Use yyyy-mm-dd format',
			),
		to: z.iso
			.date()
			.describe(
				'Return records till given date (inclusive). Use yyyy-mm-dd format. The period can be at most 31 days',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'availabilities.listForEmployee': z.strictObject({
		employeeId: segment.describe('Employee Id'),
		from: z.iso
			.date()
			.describe(
				'Return records from given date (inclusive). Use yyyy-mm-dd format',
			),
		to: z.iso
			.date()
			.describe(
				'Return records till given date (inclusive). Use yyyy-mm-dd format. The period can be at most 31 days',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'availabilities.create': z.strictObject({
		employeeId: segment.describe('Employee Id'),
		status: z
			.enum(['Unavailable', 'Available'])
			.describe('Whether the employee is available or unavailable'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Description. When the portal uses interval availability, it must be one of the portal's allowed descriptions",
			),
		startTime: clock
			.nullable()
			.optional()
			.describe(
				'Start time. Only allowed when the portal uses time-based availability. Use HH:mm format',
			),
		endTime: clock
			.nullable()
			.optional()
			.describe(
				'End time. Only allowed when the portal uses time-based availability. Use HH:mm format',
			),
		date: z.iso
			.date()
			.describe('Date of the availability. Use yyyy-mm-dd format'),
	}),
	'availabilities.update': z.strictObject({
		employeeId: segment.describe('Employee Id'),
		availabilityId: segment.describe('Availability Id'),
		status: z
			.enum(['Unavailable', 'Available'])
			.describe('Whether the employee is available or unavailable'),
		description: z
			.string()
			.nullable()
			.describe(
				"Description. When the portal uses interval availability, it must be one of the portal's allowed descriptions",
			),
		startTime: clock
			.nullable()
			.describe(
				'Start time. Only allowed when the portal uses time-based availability. Use HH:mm format',
			),
		endTime: clock
			.nullable()
			.describe(
				'End time. Only allowed when the portal uses time-based availability. Use HH:mm format',
			),
		locked: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the availability is locked. When omitted, the current lock state is kept',
			),
	}),
	'availabilities.delete': z.strictObject({
		employeeId: segment.describe('Employee Id'),
		availabilityId: segment.describe('Availability Id'),
	}),
	'positions.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
		isActive: z.boolean().optional().describe('Status of the position'),
	}),
	'positions.create': z.strictObject({
		sectionId: id.nullable().optional().describe('Id of the Section'),
		name: z.string().describe('Name'),
		color: z
			.string()
			.nullable()
			.optional()
			.describe('Position color. For example #21E56E.'),
		validFrom: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Valid from'),
		validTo: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Valid to'),
		skillIds: z.array(id).nullable().optional().describe('List of skill ids'),
		affectRevenue: z.boolean().describe('Affect revenue'),
		revenueUnitId: id.nullable().optional().describe('Id of revenue unit'),
		departmentId: id.describe('Id of department'),
		employeeGroupId: id.describe('Id of employee group'),
	}),
	'positions.get': z.strictObject({
		positionId: segment.describe('Position Id'),
	}),
	'positions.update': z.strictObject({
		positionId: segment,
		sectionId: id.nullable().optional().describe('Id of the Section'),
		name: z.string().describe('Name'),
		color: z
			.string()
			.nullable()
			.optional()
			.describe('Position color. For example #21E56E.'),
		validFrom: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Valid from'),
		validTo: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Valid to'),
		skillIds: z.array(id).nullable().optional().describe('List of skill ids'),
		affectRevenue: z.boolean().describe('Affect revenue'),
		revenueUnitId: id.nullable().optional().describe('Id of revenue unit'),
	}),
	'positions.delete': z
		.strictObject({
			positionId: segment.describe('Position Id'),
			replacementPositionId: id
				.optional()
				.describe(
					'ID of the position to move the shifts to. Required when deleteOption is ReplacePosition, and must be left out otherwise.',
				),
			deleteOption: z
				.enum([
					'Undecided',
					'KeepPosition',
					'RemovePosition',
					'ReplacePosition',
					'DeleteShifts',
				])
				.describe(
					"What happens to the position's shifts dated after today: they keep the deleted position (KeepPosition), lose their position (RemovePosition), get the position in replacementPositionId (ReplacePosition), or are deleted (DeleteShifts). With Undecided, the position is only deleted if it has no such shifts.",
				),
		})
		.refine(
			(value) =>
				(value.deleteOption === 'ReplacePosition') ===
				(value.replacementPositionId !== undefined),
			'replacementPositionId goes with ReplacePosition, and only with it',
		),
	'scheduleDays.list': z.strictObject({
		departmentId: id.describe('Department Id'),
		from: z.iso.date().describe('From'),
		to: z.iso.date().describe('To'),
		offset: z.number().int().min(0).optional().describe('Offset'),
		limit: z.number().int().min(1).max(50).optional().describe('Limit'),
	}),
	'scheduleDays.update': z.strictObject({
		departmentId: id.describe('Department Id'),
		date: z.iso.date().describe('Date'),
		title: z.string().nullable().optional().describe('Title'),
		description: z.string().nullable().optional().describe('Description'),
		isVisible: z.boolean().describe('Is Visible'),
	}),
	'shifts.getHistory': z.strictObject({
		shiftId: segment.describe('Shift Id'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'shifts.listRequests': z.strictObject({
		departmentId: z
			.array(id)
			.min(1)
			.describe(
				'Departments to include (1-50; every value must be a whole number). The caller must be allowed to approve shift requests in every one of them',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'shifts.approveRequest': z.strictObject({
		shiftId: segment.describe("The 'shiftId' from the shift requests list"),
		employeeId: segment.describe(
			"The 'requesters[].employeeId' from the shift requests list",
		),
		notifyBySms: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employee by SMS. Defaults to false'),
		notifyByMessage: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employee by message. Defaults to false'),
	}),
	'shifts.declineRequest': z.strictObject({
		shiftId: segment.describe("The 'shiftId' from the shift requests list"),
		employeeId: segment.describe(
			"The 'requesters[].employeeId' from the shift requests list",
		),
		notifyBySms: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employee by SMS. Defaults to false'),
		notifyByMessage: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employee by message. Defaults to false'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Optional comment sent to the employee with the notification'),
	}),
	'shifts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 5000 records per request',
			),
		departmentId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given Department'),
		employeeGroupId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given EmployeeGroup'),
		shiftTypeId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given ShiftType'),
		positionId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given Position'),
		employeeId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given Employee'),
		shiftStatus: z
			.enum([
				'Open',
				'Assigned',
				'Approved',
				'ForSale',
				'Draft',
				'OnDuty',
				'PendingSwapAcceptance',
				'PendingApproval',
			])
			.optional()
			.describe(
				'Return records for given ShiftStatus (e.g. shiftStatus=Approved)',
			),
		from: z.iso
			.date()
			.optional()
			.describe('Return records from given date (inclusive)'),
		to: z.iso
			.date()
			.optional()
			.describe('Return records till given date (inclusive)'),
		createdFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records created after given datetime. Such as 2027-01-15T08:00:00Z',
			),
		createdTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records created before given datetime. Such as 2027-01-15T08:00:00Z',
			),
		modifiedFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records modified after given datetime. Such as 2027-01-15T08:00:00Z',
			),
		modifiedTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records modified before given datetime. Such as 2027-01-15T08:00:00Z',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
	}),
	'shifts.create': z.strictObject({
		allowConflicts: z
			.boolean()
			.describe(
				'true saves the shift even when it conflicts with other shifts or rules. false refuses it then',
			),
		useBreaks: z
			.boolean()
			.describe(
				'true adds the breaks that the break settings give for this shift',
			),
		date: z.iso
			.date()
			.describe(
				'The date of a shift - what date in schedule the shift belongs to (a shift can cross midnight and the date property will always relate to the startDate).',
			),
		startTime: clock.nullable().optional().describe('Start time of the shift.'),
		endTime: clock
			.nullable()
			.optional()
			.describe('End time of a shift (max 24h after startTime).'),
		employeeId: id
			.nullable()
			.optional()
			.describe('Planday id of the employee assigned to a shift.'),
		employeeGroupId: id
			.nullable()
			.describe('Planday id of the employee group a shift is related to.'),
		positionId: id
			.nullable()
			.optional()
			.describe('Planday id of the schedule position a shift is related to.'),
		shiftTypeId: id
			.nullable()
			.optional()
			.describe('Planday id of the shift type set to a shift.'),
		defaultWage: defaultWageInput
			.nullable()
			.optional()
			.describe('Default Wage for shift.'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The comment set by a manager on a shift. Can be seen by managers and employees.',
			),
		skillIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Skill ids required for the employee to have to be assigned this shift.',
			),
		timeZone: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Time zone of the shift - if left null, the time zone of the department will be used.',
			),
		manualBreaks: z
			.array(manualBreakInputModelInput)
			.nullable()
			.optional()
			.describe(
				'Manual breaks on the shift. They are added on top of any breaks from break rules, so set useBreaks to false to only use manual breaks. The shift must have a start and end time, and its shift type must allow breaks. Each break must be within the shift; a break outside the shift is rejected with 409 Conflict. When updating a shift, leave unset to keep the current manual breaks. A list replaces all existing manual breaks, and an empty list removes them. Manual breaks that no longer fit within the shift after its times change are removed.',
			),
		departmentId: id.describe(
			'Planday id of the department a shift is related to.',
		),
	}),
	'shifts.createDraft': z.strictObject({
		allowConflicts: z
			.boolean()
			.describe(
				'true saves the shift even when it conflicts with other shifts or rules. false refuses it then',
			),
		useBreaks: z
			.boolean()
			.describe(
				'true adds the breaks that the break settings give for this shift',
			),
		date: z.iso
			.date()
			.describe(
				'The date of a shift - what date in schedule the shift belongs to (a shift can cross midnight and the date property will always relate to the startDate).',
			),
		startTime: clock.nullable().optional().describe('Start time of the shift.'),
		endTime: clock
			.nullable()
			.optional()
			.describe('End time of a shift (max 24h after startTime).'),
		employeeId: id
			.nullable()
			.optional()
			.describe('Planday id of the employee assigned to a shift.'),
		employeeGroupId: id
			.nullable()
			.describe('Planday id of the employee group a shift is related to.'),
		positionId: id
			.nullable()
			.optional()
			.describe('Planday id of the schedule position a shift is related to.'),
		shiftTypeId: id
			.nullable()
			.optional()
			.describe('Planday id of the shift type set to a shift.'),
		defaultWage: defaultWageInput
			.nullable()
			.optional()
			.describe('Default Wage for shift.'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The comment set by a manager on a shift. Can be seen by managers and employees.',
			),
		skillIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Skill ids required for the employee to have to be assigned this shift.',
			),
		timeZone: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Time zone of the shift - if left null, the time zone of the department will be used.',
			),
		manualBreaks: z
			.array(manualBreakInputModelInput)
			.nullable()
			.optional()
			.describe(
				'Manual breaks on the shift. They are added on top of any breaks from break rules, so set useBreaks to false to only use manual breaks. The shift must have a start and end time, and its shift type must allow breaks. Each break must be within the shift; a break outside the shift is rejected with 409 Conflict. When updating a shift, leave unset to keep the current manual breaks. A list replaces all existing manual breaks, and an empty list removes them. Manual breaks that no longer fit within the shift after its times change are removed.',
			),
		departmentId: id.describe(
			'Planday id of the department a shift is related to.',
		),
	}),
	'shifts.get': z.strictObject({ shiftId: segment }),
	'shifts.update': z.strictObject({
		shiftId: segment,
		allowConflicts: z
			.boolean()
			.describe(
				'true saves the shift even when it conflicts with other shifts or rules. false refuses it then',
			),
		useBreaks: z
			.boolean()
			.describe(
				'true adds the breaks that the break settings give for this shift',
			),
		date: z.iso
			.date()
			.describe(
				'The date of a shift - what date in schedule the shift belongs to (a shift can cross midnight and the date property will always relate to the startDate).',
			),
		startTime: clock.nullable().optional().describe('Start time of the shift.'),
		endTime: clock
			.nullable()
			.optional()
			.describe('End time of a shift (max 24h after startTime).'),
		employeeId: id
			.nullable()
			.optional()
			.describe('Planday id of the employee assigned to a shift.'),
		employeeGroupId: id
			.nullable()
			.describe('Planday id of the employee group a shift is related to.'),
		positionId: id
			.nullable()
			.optional()
			.describe('Planday id of the schedule position a shift is related to.'),
		shiftTypeId: id
			.nullable()
			.optional()
			.describe('Planday id of the shift type set to a shift.'),
		defaultWage: defaultWageInput
			.nullable()
			.optional()
			.describe('Default Wage for shift.'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The comment set by a manager on a shift. Can be seen by managers and employees.',
			),
		skillIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Skill ids required for the employee to have to be assigned this shift.',
			),
		timeZone: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Time zone of the shift - if left null, the time zone of the department will be used.',
			),
		manualBreaks: z
			.array(manualBreakInputModelInput)
			.nullable()
			.optional()
			.describe(
				'Manual breaks on the shift. They are added on top of any breaks from break rules, so set useBreaks to false to only use manual breaks. The shift must have a start and end time, and its shift type must allow breaks. Each break must be within the shift; a break outside the shift is rejected with 409 Conflict. When updating a shift, leave unset to keep the current manual breaks. A list replaces all existing manual breaks, and an empty list removes them. Manual breaks that no longer fit within the shift after its times change are removed.',
			),
		isDraft: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				"Describes if the shift should be updated as a draft. Leave unset to keep the shift's current draft state unchanged.",
			),
	}),
	'shifts.delete': z.strictObject({ shiftId: segment.describe('Shift Id') }),
	'shifts.listDeleted': z.strictObject({
		deletedFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records deleted from given date (inclusive). Such as 2027-01-15T08:00:00Z',
			),
		deletedTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records deleted to given date (inclusive). Such as 2027-01-15T08:00:00Z',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 1000 records per request',
			),
		departmentId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given Department'),
		employeeGroupId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given EmployeeGroup'),
		shiftTypeId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given ShiftType'),
		positionId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given Position'),
		employeeId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Return records for given Employee'),
		shiftStatus: z
			.enum([
				'Open',
				'Assigned',
				'Approved',
				'ForSale',
				'Draft',
				'OnDuty',
				'PendingSwapAcceptance',
				'PendingApproval',
			])
			.optional()
			.describe(
				'Return records for given ShiftStatus (e.g. shiftStatus=Approved)',
			),
		from: z.iso
			.date()
			.optional()
			.describe('Return records from given date (inclusive)'),
		to: z.iso
			.date()
			.optional()
			.describe('Return records till given date (inclusive)'),
		createdFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records created after given datetime. Such as 2027-01-15T08:00:00Z',
			),
		createdTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records created before given datetime. Such as 2027-01-15T08:00:00Z',
			),
		modifiedFrom: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records modified after given datetime. Such as 2027-01-15T08:00:00Z',
			),
		modifiedTo: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Return records modified before given datetime. Such as 2027-01-15T08:00:00Z',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
	}),
	'shifts.createMany': z.strictObject({
		departmentId: id.describe(
			'Planday id of the department the shifts are related to.',
		),
		shifts: z
			.array(
				z.strictObject({
					allowConflicts: z
						.boolean()
						.describe(
							'true saves the shift even when it conflicts with other shifts or rules. false refuses it then',
						),
					useBreaks: z
						.boolean()
						.describe(
							'true adds the breaks that the break settings give for this shift',
						),
					date: z.iso
						.date()
						.describe(
							'The date of a shift - what date in schedule the shift belongs to (a shift can cross midnight and the date property will always relate to the startDate).',
						),
					startTime: clock
						.nullable()
						.optional()
						.describe('Start time of the shift.'),
					endTime: clock
						.nullable()
						.optional()
						.describe('End time of a shift (max 24h after startTime).'),
					employeeId: id
						.nullable()
						.optional()
						.describe('Planday id of the employee assigned to a shift.'),
					employeeGroupId: id
						.nullable()
						.describe(
							'Planday id of the employee group a shift is related to.',
						),
					positionId: id
						.nullable()
						.optional()
						.describe(
							'Planday id of the schedule position a shift is related to.',
						),
					shiftTypeId: id
						.nullable()
						.optional()
						.describe('Planday id of the shift type set to a shift.'),
					defaultWage: defaultWageInput
						.nullable()
						.optional()
						.describe('Default Wage for shift.'),
					comment: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The comment set by a manager on a shift. Can be seen by managers and employees.',
						),
					skillIds: z
						.array(id)
						.nullable()
						.optional()
						.describe(
							'Skill ids required for the employee to have to be assigned this shift.',
						),
					timeZone: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Time zone of the shift - if left null, the time zone of the department will be used.',
						),
					manualBreaks: z
						.array(manualBreakInputModelInput)
						.nullable()
						.optional()
						.describe(
							'Manual breaks on the shift. They are added on top of any breaks from break rules, so set useBreaks to false to only use manual breaks. The shift must have a start and end time, and its shift type must allow breaks. Each break must be within the shift; a break outside the shift is rejected with 409 Conflict. When updating a shift, leave unset to keep the current manual breaks. A list replaces all existing manual breaks, and an empty list removes them. Manual breaks that no longer fit within the shift after its times change are removed.',
						),
					isDraft: z
						.boolean()
						.describe(
							'true makes a draft, false shows the shift to employees at once',
						),
				}),
			)
			.min(1)
			.max(50)
			.describe(
				'The shifts to create (1 to 50). If any shift fails validation, none of the shifts are created.',
			),
	}),
	'shifts.publishDrafts': z.strictObject({
		departmentId: id.describe(
			'Planday id of the department the draft shifts belong to.',
		),
		shiftIds: z
			.array(id)
			.min(1)
			.describe('Planday ids of the draft shifts to publish.'),
	}),
	'shifts.listStatuses': z.strictObject({}),
	'shifts.approve': z.strictObject({ shiftId: segment }),
	'shifts.assign': z.strictObject({
		shiftId: segment,
		employeeId: id
			.nullable()
			.describe('Employee Id of employee to be assigned to shift'),
	}),
	'shifts.listSwaps': z.strictObject({
		departmentId: z
			.array(id)
			.min(1)
			.describe(
				'Departments to include (1-50; every value must be a whole number). The caller must be allowed to approve shift requests in every one of them',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'shifts.approveSwap': z.strictObject({
		shiftId: segment.describe("The 'shift.shiftId' from the shift swaps list"),
		swapWithShiftId: id
			.nullable()
			.optional()
			.describe(
				"Id of the shift to swap with, as returned in 'swapWithShift.shiftId' by the shift swaps list. Leave out for a handover",
			),
		notifyBySms: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employees by SMS. Defaults to false'),
		notifyByMessage: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employees by message. Defaults to false'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Optional comment that is sent to the employees together with the notification',
			),
	}),
	'shifts.declineSwap': z.strictObject({
		shiftId: segment.describe("The 'shift.shiftId' from the shift swaps list"),
		swapWithShiftId: id
			.nullable()
			.optional()
			.describe(
				"Id of the shift to swap with, as returned in 'swapWithShift.shiftId' by the shift swaps list. Leave out for a handover",
			),
		notifyBySms: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employees by SMS. Defaults to false'),
		notifyByMessage: z
			.boolean()
			.nullable()
			.optional()
			.describe('Notify the employees by message. Defaults to false'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Optional comment that is sent to the employees together with the notification',
			),
	}),
	'shiftTypes.list': z.strictObject({
		isActive: z
			.boolean()
			.optional()
			.describe('Return records for active or inactive shift types'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
	}),
	'shiftTypes.create': z.strictObject({
		name: z.string().describe('Shift type name.'),
		color: z.string().describe('Shift type color. For example #21E56E.'),
		salaryCode: z.string().describe('Shift type salary code.'),
		allowsBreaks: z.boolean().nullable().optional().describe('Allow breaks'),
		includeSupplementSalary: z
			.boolean()
			.nullable()
			.optional()
			.describe('Include supplement salary'),
	}),
	'shiftTypes.update': z.strictObject({
		id: segment.describe('Shift type id'),
		name: z.string().describe('Shift type name.'),
		color: z.string().describe('Shift type color. For example #21E56E.'),
		salaryCode: z.string().describe('Shift type salary code.'),
		allowsBreaks: z.boolean().nullable().optional().describe('Allow breaks'),
		includeSupplementSalary: z
			.boolean()
			.nullable()
			.optional()
			.describe('Include supplement salary'),
	}),
	'skills.listForScheduling': z.strictObject({
		departmentId: id.describe('Department Id'),
		employeeGroupId: id.optional().describe('Employee Group Id'),
		offset: z.number().int().min(0).optional().describe('Offset'),
		limit: z.number().int().min(1).max(50).optional().describe('Limit'),
	}),
	'timeAndCost.get': z.strictObject({
		departmentId: segment.describe(
			'Required. Department from which the scheduled time and cost will be returned',
		),
		from: z.iso
			.date()
			.describe(
				'Required. Beginning of the time period from which the data will be returned. Use yyyy-mm-dd format',
			),
		to: z.iso
			.date()
			.describe(
				'Required. End of the time period from which the data will be returned. Use yyyy-mm-dd format',
			),
	}),
	'sections.list': z.strictObject({
		departmentId: id.optional().describe('Return records for given Department'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Skip first "offset" records (for paging purposes)'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Return no more than "limit" records. Maximum of 50 records per request',
			),
	}),
	'sections.listColors': z.strictObject({}),
	'sections.create': z.strictObject({
		departmentId: segment.describe(
			'Id of the department to create the section in',
		),
		name: z.string().describe('Name of the section'),
		color: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Section color as a hex code, for example #2CD08E. Must be one of the colors of sections.listColors',
			),
		type: z
			.enum(['Position', 'Employee'])
			.describe(
				'Schedule view the section belongs to: Employee (Employees view) or Position (Positions view). The type is set on creation and cannot be changed afterwards.',
			),
	}),
	'sections.update': z.strictObject({
		departmentId: segment.describe(
			'Id of the department the section belongs to',
		),
		sectionId: segment.describe('Section Id'),
		name: z.string().describe('Name of the section'),
		color: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Section color as a hex code, for example #2CD08E. Must be one of the colors of sections.listColors',
			),
	}),
	'sections.delete': z.strictObject({
		departmentId: segment.describe(
			'Id of the department the section belongs to',
		),
		sectionId: segment.describe('Section Id'),
	}),
	'securityGroups.list': z.strictObject({}),
	'securityGroups.listMemberships': z.strictObject({ userId: segment }),
	'securityGroups.setMember': z
		.strictObject({
			userId: id.describe('Id of the employee'),
			roleId: id.describe('Id of the security group'),
			manageAllDepartments: z
				.boolean()
				.describe(
					'If true, the membership applies to all departments in the portal; otherwise only the departments listed in Departments',
				),
			departments: z
				.array(departmentRequestInput)
				.nullable()
				.optional()
				.describe('Departments the membership applies to'),
		})
		.refine(
			(value) => value.manageAllDepartments || value.departments?.length,
			'Give departments, or manageAllDepartments true',
		),
	'securityGroups.removeMember': z.strictObject({
		userId: id.describe('Id of the employee'),
		roleIds: z
			.array(id)
			.min(1)
			.describe('Ids of the security groups to remove the employee from'),
	}),
	'timesheets.list': z.strictObject({
		from: z.iso.date().describe('Starting date (inclusive).'),
		to: z.iso
			.date()
			.describe('Ending date (inclusive). Must be on or after from.'),
		shiftStatusFilter: z
			.enum(['All', 'Approved', 'Pending'])
			.describe('Filter by shift approval status. Defaults to All.'),
		departmentIds: z
			.array(id)
			.nullable()
			.optional()
			.describe('Return timesheets for the given department IDs only.'),
		employeeIds: z
			.array(id)
			.nullable()
			.optional()
			.describe('Return timesheets for the given employee IDs only.'),
		employeeGroupIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Return timesheets that contain shifts assigned to the given employee groups.',
			),
		positionIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Return timesheets that contain shifts assigned to the given positions.',
			),
		includeDeletedShiftTypes: z
			.boolean()
			.nullable()
			.optional()
			.describe('Include shifts with a deleted shift type. Defaults to false.'),
		includeSalaryLocked: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Include timesheets within salary-locked periods. Defaults to false.',
			),
		sortBy: z
			.enum(['Ascending', 'Descending'])
			.describe('Sort order for the returned timesheets.'),
		shiftFilter: z
			.enum([
				'All',
				'WithDeviations',
				'WithoutDeviations',
				'WithPunchClock',
				'WithoutPunchClock',
			])
			.describe('Filter for the shifts within the timesheets.'),
		limit: z
			.number()
			.int()
			.min(0)
			.max(50)
			.nullable()
			.optional()
			.describe(
				'Maximum number of timesheets to return. Must be between 0 and 50. Defaults to 50.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Pagination offset. Defaults to 0.'),
		includeDeactivatedEmployees: z
			.boolean()
			.nullable()
			.optional()
			.describe('Include deactivated employees. Defaults to false.'),
	}),
	'timesheets.delete': z.strictObject({
		shiftsToDelete: z
			.array(deleteShiftRequestInput)
			.min(1)
			.describe('Shifts to delete.'),
	}),
	'timesheets.approve': z.strictObject({
		employeeId: id.describe(
			'Unique identifier of the employee whose timesheets are being approved.',
		),
		timesheets: z
			.array(approveTimesheetRequestInput)
			.min(1)
			.describe(
				"Timesheets to approve. Each entry is approved as one unit and counted once in the response's success or failure count, regardless of how many shifts or shift blocks it contains.",
			),
	}),
	'timesheets.unapprove': z.strictObject({
		shiftsToUnapprove: z
			.array(unapproveShiftRequestInput)
			.min(1)
			.describe('Shifts to unapprove.'),
	}),
	'timesheets.recalculate': z.strictObject({
		groups: z
			.array(recalculateShiftBlockGroupRequestInput)
			.describe('Shift block groups to recalculate.'),
	}),
	'timesheets.approveOne': z.strictObject({
		employeeId: id.describe(
			'Unique identifier of the employee whose timesheet is being approved.',
		),
		shiftId: id.describe(
			'Identifier of the specific shift to approve. For scheduled shifts use the shift id. For punch-clock shifts use the shift id. For combined shifts use the scheduledShiftId.',
		),
		punchClockShiftId: id
			.nullable()
			.optional()
			.describe(
				'Punch-clock component identifier: required when approving a combined shift. Use the punchClockShiftId from timesheets.list. Leave null for standalone scheduled or punch-clock shifts.',
			),
		start: z.iso
			.datetime({ offset: true, local: true })
			.describe(
				"Start time to apply to the shift, in the portal's local time without a UTC offset.",
			),
		end: z.iso
			.datetime({ offset: true, local: true })
			.describe(
				"End time to apply to the shift, in the portal's local time without a UTC offset.",
			),
		note: z
			.string()
			.nullable()
			.optional()
			.describe('Optional employee-facing shift note.'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Optional manager-facing comment.'),
	}),
};

export const plandayEndpointOutputSchemas = {
	'absenceRecords.list': z.looseObject({
		data: z.array(absenceRecordResultReply).nullable(),
	}),
	'absenceRecords.decline': z.null(),
	'absenceRequests.getDraft': z.looseObject({
		data: absenceRequestDraftResultReply.nullable(),
	}),
	'absenceRequests.list': z.looseObject({
		data: z.array(absenceRequestResultReply),
		paging: pagingReply.nullish(),
	}),
	'absenceRequests.create': z.looseObject({ id: text, status: text.nullish() }),
	'absenceRequests.approve': z.null(),
	'absenceRequests.deny': z.null(),
	'absenceTypes.list': z.looseObject({
		data: z.array(absenceTypeResultReply).nullable(),
	}),
	'absenceAccounts.getBalance': z.looseObject({
		data: accountBalanceResultReply.nullable(),
	}),
	'absenceAccounts.listBalances': z.looseObject({
		data: z.array(employeeBalancedAccountsResultReply).nullable(),
	}),
	'absenceAccounts.list': z.looseObject({
		data: z.array(accountResultReply),
		paging: pagingReply.nullish(),
	}),
	'absenceAccounts.getPrimary': z.looseObject({
		data: accountResultReply.nullable(),
	}),
	'absenceAccountTypes.list': z.looseObject({
		data: z.array(accountTypeResultReply),
		paging: pagingReply.nullish(),
	}),
	'absenceAccountTypes.getAccrued': z.looseObject({
		data: accruedAccountTypeResultReply.nullable(),
	}),
	'absenceAccountTypes.updateAccrued': z.null(),
	'absenceAccountTypes.createAccrued': z.looseObject({ data: count }),
	'absenceAccountTypes.delete': z.null(),
	'absenceAccounts.listAdjustments': z.looseObject({
		data: z.array(adjustmentResultReply),
		paging: pagingReply.nullish(),
	}),
	'absenceAccounts.adjust': z.looseObject({
		data: adjustmentResultReply.nullable(),
	}),
	'absenceAccounts.listTransactions': z.looseObject({
		data: z.array(transactionResultReply),
		paging: pagingReply.nullish(),
	}),
	'absenceAccounts.addTransaction': z.null(),
	'contractRules.list': z.looseObject({
		data: z.array(contractRuleOutputReply),
		paging: pagingReply.nullish(),
	}),
	'contractRules.get': z.looseObject({ data: contractRuleOutputReply }),
	'contractRules.getForEmployee': z.looseObject({
		data: contractRuleOutputReply,
	}),
	'contractRules.assign': z.null(),
	'dataSets.list': z.looseObject({
		data: z.array(dataSetOutputReply).nullable(),
	}),
	'dataSets.listValues': z.looseObject({
		data: z.array(dataSetValueOutputReply).nullable(),
	}),
	'dataSets.replaceValues': z.null(),
	'dataSets.setValues': z.null(),
	'metrics.list': z.looseObject({
		data: z.array(formulaOutputReply).nullable(),
	}),
	'metrics.getValues': z.looseObject({
		data: formulaWithValuesOutputReply.nullable(),
	}),
	'countries.list': z.looseObject({
		data: z.array(countryOutputReply),
		paging: pagingReply.nullish(),
	}),
	'employeeImages.get': FileOutputSchema,
	'employeeImages.create': text,
	'employeeImages.update': text,
	'employeeImages.delete': z.literal(true),
	'departments.list': z.looseObject({
		data: z.array(departmentOutputReply),
		paging: pagingReply.nullish(),
	}),
	'departments.create': z.looseObject({
		data: departmentOutputReply.nullable(),
	}),
	'departments.get': z.looseObject({ data: departmentOutputReply.nullable() }),
	'departments.update': z.null(),
	'departments.delete': z.null(),
	'departments.listEmployees': z.looseObject({
		data: z.array(departmentEmployeeOutputReply).nullable(),
	}),
	'employees.listDeactivated': z.looseObject({
		data: z.array(deactivatedEmployeeOutputReply),
		paging: pagingReply.nullish(),
	}),
	'employees.getFieldDefinitions': open,
	'employees.reactivate': z.null(),
	'employees.list': z.looseObject({
		data: z.array(employeeOutputReply),
		paging: pagingReply.nullish(),
	}),
	'employees.create': z.looseObject({
		data: createEmployeeOutputReply.nullable(),
	}),
	'employees.get': z.looseObject({
		data: employeeDetailsOutputReply.nullable(),
	}),
	'employees.update': z.null(),
	'employees.updateEmployment': z.null(),
	'employees.deactivate': z.null(),
	'employees.listSupervisors': z.looseObject({
		data: z.array(supervisorOutputReply),
		paging: pagingReply.nullish(),
	}),
	'employees.invite': z.null(),
	'employees.changeUsername': z.null(),
	'employees.sendPasswordReset': z.null(),
	'employeeGroups.list': z.looseObject({
		data: z.array(employeeGroupOutputReply),
		paging: pagingReply.nullish(),
	}),
	'employeeGroups.create': z.looseObject({
		data: employeeGroupOutputReply.nullable(),
	}),
	'employeeGroups.get': z.looseObject({
		data: employeeGroupOutputReply.nullable(),
	}),
	'employeeGroups.update': z.null(),
	'employeeGroups.delete': z.null(),
	'employeeGroups.listEmployees': z.looseObject({
		data: z.array(employeeGroupEmployeeOutputReply).nullable(),
	}),
	'employees.getHistory': z.looseObject({
		data: z.array(employeeChangeHistoryOutputReply),
		paging: pagingReply.nullish(),
	}),
	'employeeTypes.list': z.looseObject({
		data: z.array(employeeTypeOutputReply),
		paging: pagingReply.nullish(),
	}),
	'skills.list': z.array(skillsOutputReply),
	'skills.create': z.null(),
	'skills.update': z.null(),
	'skills.delete': z.null(),
	'terminationTypes.list': z.looseObject({
		data: z.array(terminationTypeOutputReply),
		paging: pagingReply.nullish(),
	}),
	'salaryAllocations.get': z
		.looseObject({
			repeatingDayOfMonth: count.nullish(),
			repetitionMode: text.nullish(),
			departmentDistributions: z.array(weeklyDepartmentDistributionReply),
			employeeId: text.nullish(),
			validFrom: text.nullish(),
			validTo: text.nullish(),
			costAllocation: text.nullish(),
			createdByEmployeeId: text.nullish(),
			createdAt: text.nullish(),
		})
		.nullable(),
	'salaryAllocations.listHistory': z.array(
		getEmployeeSalaryAllocationOutputReply,
	),
	'salaryAllocations.turnOff': z.looseObject({
		data: employeeSalaryAllocationNoAllocationOutputReply.nullable(),
	}),
	'salaryAllocations.setMonthlySalary': z.looseObject({
		data: employeeSalaryAllocationMonthlySalaryOutputReply.nullable(),
	}),
	'salaryAllocations.setScheduledHours': z.looseObject({
		data: employeeSalaryAllocationScheduledHoursOutputReply.nullable(),
	}),
	'salaryAllocations.setBusinessDays': z.looseObject({
		data: employeeSalaryAllocationBusinessDaysOutputReply.nullable(),
	}),
	'payRates.listDefaults': z.array(employeeGroupDefaultPayRateOutputReply),
	'payRates.getDefault': employeeGroupDefaultPayRateOutputReply,
	'payRates.setDefault': updateDefaultPayRateOutputReply,
	'salaries.listHistory': z.union([
		z.array(employeeSalaryOutputReply),
		employeeSalaryOutputReply,
	]),
	'salaries.get': employeeSalaryOutputReply.nullable(),
	'salaries.set': employeeSalaryOutputReply,
	'payRates.get': employeePayRateOutputReply,
	'payRates.listHistory': z.array(employeePayRateHistoryOutputReply),
	'payRates.set': z.null(),
	'payRates.listForEmployee': z.array(employeePayRateOutputReply),
	'salaries.listTypes': z.array(salaryTypeOutputReply),
	'salaryIdentifiers.get': z.looseObject({
		employeeId: text.nullish(),
		salaryIdentifier: text.nullish(),
		departmentSalaryIdentifiers: z.array(
			departmentSalaryIdentifiersOutputReply,
		),
	}),
	'salaryIdentifiers.set': z.looseObject({
		employeeId: text.nullish(),
		salaryIdentifier: text.nullish(),
		departmentSalaryIdentifiers: z.array(
			departmentSalaryIdentifiersOutputReply,
		),
	}),
	'salaryIdentifiers.list': z
		.looseObject({ employees: z.array(employeeSalaryIdentifiersOutputReply) })
		.nullable(),
	'salaryIdentifiers.getForDepartment':
		employeeDepartmentSalaryIdentifierOutputReply,
	'salaryIdentifiers.setForDepartment': z.null(),
	'payroll.query': z.looseObject({
		shiftsPayroll: z.array(hourlyShiftPayrollResponseReply),
		supplementsPayroll: z.array(periodSupplementPayrollResponseReply),
		salariedPayroll: z.array(salaryEmployeePayrollResponseReply),
		absencePayroll: z.array(absencePayrollResponseReply),
		leavePayPayroll: z.array(leavePayPayrollResponseReply),
		employeePurchasesPayroll: z.array(employeePurchasePayrollResponseReply),
		employees: z.array(employeeResponseReply),
		currencySymbol: text.nullish(),
		currencyFormatString: text.nullish(),
	}),
	'portal.get': z.looseObject({ data: getPortalInfoOutputReply.nullable() }),
	'punchClock.listBreaks': z.looseObject({
		data: z.array(breakResponsePunchclockReply),
		paging: totalPagingReply.nullish(),
	}),
	'punchClock.startBreak': z.looseObject({
		data: breakResponsePunchclockReply.nullable(),
	}),
	'punchClock.endBreak': z.looseObject({
		data: breakResponsePunchclockReply.nullable(),
	}),
	'punchClock.getBreakAccess': z.looseObject({
		data: breakAccessResponseReply.nullable(),
	}),
	'punchClock.listTodaysShifts': z.looseObject({
		data: z.array(shiftsAssignedToEmployeeResponseReply),
		paging: totalPagingReply.nullish(),
	}),
	'punchClock.list': z.looseObject({
		data: z.array(punchClockShiftResponseReply),
		paging: paginationResponseReply.nullish(),
	}),
	'punchClock.punchIn': z.looseObject({
		data: createPunchClockShiftOutputReply.nullable(),
	}),
	'punchClock.punchOut': z.looseObject({
		data: z.array(updatePunchClockShiftResponseReply),
		paging: totalPagingReply.nullish(),
	}),
	'punchClock.getByShift': z.looseObject({
		data: punchClockShiftResponseReply.nullable(),
	}),
	'punchClock.punchInEmployee': z.looseObject({
		data: createPunchClockShiftOutputReply.nullable(),
	}),
	'punchClock.punchOutEmployee': z.looseObject({
		data: z.array(updatePunchClockShiftResponseReply),
		paging: totalPagingReply.nullish(),
	}),
	'reports.getSchedulingHistory': z.array(shiftHistoryEntryReply),
	'budgets.list': z.looseObject({
		data: z.array(getDailyBudgetOutputReply).nullable(),
	}),
	'budgets.set': z.looseObject({
		data: z.array(createOrUpdateDailyBudgetsOutputReply).nullable(),
	}),
	'revenue.list': z.looseObject({
		data: z.array(getRevenueOutputReply),
		paging: pagingReply.nullish(),
	}),
	'revenue.set': z.looseObject({ data: createRevenueOutputReply.nullable() }),
	'revenue.delete': z.null(),
	'revenueUnits.list': z.looseObject({
		data: z.array(getRevenueUnitOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'revenueUnits.create': z.looseObject({
		data: createRevenueUnitOutputModelReply.nullable(),
	}),
	'revenueUnits.update': z.null(),
	'revenueUnits.listForDepartment': z.looseObject({
		data: z.array(getRevenueUnitOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'availabilities.list': z.looseObject({
		data: z.array(availabilityOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'availabilities.listForEmployee': z.looseObject({
		data: z.array(availabilityOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'availabilities.create': z.looseObject({
		data: availabilityOutputModelReply.nullable(),
	}),
	'availabilities.update': z.looseObject({
		data: availabilityOutputModelReply.nullable(),
	}),
	'availabilities.delete': z.null(),
	'positions.list': z.looseObject({
		data: z.array(positionOutputReply),
		paging: pagingReply.nullish(),
	}),
	'positions.create': z.looseObject({
		data: positionOutputDetailsReply.nullable(),
	}),
	'positions.get': z.looseObject({
		data: positionOutputDetailsReply.nullable(),
	}),
	'positions.update': z.looseObject({
		data: positionOutputDetailsReply.nullable(),
	}),
	'positions.delete': z.null(),
	'scheduleDays.list': z.looseObject({
		data: z.array(daySchedulesOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'scheduleDays.update': z.null(),
	'shifts.getHistory': z.looseObject({
		data: z.array(shiftHistoryOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'shifts.listRequests': z.looseObject({
		data: z.array(shiftWithRequestsOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'shifts.approveRequest': z.null(),
	'shifts.declineRequest': z.null(),
	'shifts.list': z.looseObject({
		data: z.array(getShiftOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'shifts.create': z.looseObject({
		data: createShiftOutputModelReply.nullable(),
	}),
	'shifts.createDraft': z.looseObject({
		data: createShiftOutputModelReply.nullable(),
	}),
	'shifts.get': z.looseObject({ data: getShiftOutputModelReply.nullable() }),
	'shifts.update': z.looseObject({
		data: updateShiftOutputModelReply.nullable(),
	}),
	'shifts.delete': z.null(),
	'shifts.listDeleted': z.looseObject({
		data: z.array(getDeletedShiftOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'shifts.createMany': z.looseObject({
		data: z.array(createShiftOutputModelReply).nullable(),
	}),
	'shifts.publishDrafts': z.null(),
	'shifts.listStatuses': z.looseObject({
		data: z.array(shiftStatusOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'shifts.approve': z.null(),
	'shifts.assign': z.null(),
	'shifts.listSwaps': z.looseObject({
		data: z.array(shiftSwapOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'shifts.approveSwap': z.null(),
	'shifts.declineSwap': z.null(),
	'shiftTypes.list': z.looseObject({
		data: z.array(shiftTypeOutputReply),
		paging: pagingReply.nullish(),
	}),
	'shiftTypes.create': z.looseObject({ id: text }),
	'shiftTypes.update': z.null(),
	'skills.listForScheduling': z.looseObject({
		data: z.array(skillOutputModelReply),
		paging: pagingReply.nullish(),
	}),
	'timeAndCost.get': z.looseObject({ data: timeAndCostOutputReply.nullable() }),
	'sections.list': z.looseObject({
		data: z.array(sectionOutputModelSchedulingv20Reply),
		paging: pagingReply.nullish(),
	}),
	'sections.listColors': z.looseObject({ data: z.array(text).nullable() }),
	'sections.create': z.looseObject({
		data: sectionOutputModelSchedulingv20Reply.nullable(),
	}),
	'sections.update': z.looseObject({
		data: sectionOutputModelSchedulingv20Reply.nullable(),
	}),
	'sections.delete': z.null(),
	'securityGroups.list': z.array(securityGroupResponseReply),
	'securityGroups.listMemberships': z.array(
		securityGroupMembershipResponseReply,
	),
	'securityGroups.setMember': z.null(),
	'securityGroups.removeMember': z.null(),
	'timesheets.list': z.looseObject({
		timesheets: z.array(timesheetResponseReply),
		pagination: paginationResponseTimesheetReply.nullish(),
	}),
	'timesheets.delete': deleteTimesheetResponseReply,
	'timesheets.approve': bulkOperationResultResponseReply,
	'timesheets.unapprove': bulkOperationResultResponseReply,
	'timesheets.recalculate': z.looseObject({
		groups: z.array(recalculatedShiftBlockGroupResponseReply),
	}),
	'timesheets.approveOne': z.null(),
};
