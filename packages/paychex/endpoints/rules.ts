import type { z } from 'zod';

// What Paychex refuses or would read in another way than meant, checked before anything is sent.
type Ctx = z.core.$RefinementCtx;
type Id = string | number;
type Where = (string | number)[];
const say = (ctx: Ctx, path: Where, message: string) =>
	ctx.addIssue({ code: 'custom', path, message });

/** A row that names a record and says nothing about it. */
const alone = (row: object) =>
	Object.values(row).filter((value) => value !== undefined).length < 2;

type Line = {
	payHours?: string;
	payUnits?: string;
	payRate?: string;
	payRateId?: Id;
	payAmount?: string;
	memoed?: boolean;
};
const PAY = [
	'payHours',
	'payUnits',
	'payRate',
	'payRateId',
	'payAmount',
] as const;
const has = (value: Id | undefined) => value !== undefined;

/** A line of a check is paid in one of the eight ways of the reference. */
function linePay(line: Line) {
	const time = has(line.payHours) || has(line.payUnits);
	const rate = has(line.payRate) || has(line.payRateId);
	if (has(line.payHours) && has(line.payUnits))
		return 'Give payHours or payUnits, not both';
	if (has(line.payRate) && has(line.payRateId))
		return 'Give payRate or payRateId, not both';
	if (has(line.payAmount)) {
		if (rate) return 'payAmount takes no payRate and no payRateId';
		if (time && !line.memoed)
			return 'payHours or payUnits beside payAmount need memoed true';
		return;
	}
	if (has(line.payRate) && !time) return 'payRate needs payHours or payUnits';
	if (line.memoed && !(has(line.payHours) && has(line.payRateId)))
		return 'memoed goes with payAmount, or with payHours and the payRateId of a salary';
	if (!time && !rate)
		return 'Say how it is paid with payHours, payUnits, payAmount or payRateId';
}
export function checkLine(line: Line, ctx: Ctx) {
	const problem = linePay(line);
	if (problem) say(ctx, [], problem);
}
/** A change that says nothing about the pay leaves it alone. One that does says it whole. */
export function checkLineChange(line: Line, ctx: Ctx) {
	if (line.memoed || PAY.some((name) => has(line[name]))) checkLine(line, ctx);
}

type Check = {
	workerId?: Id;
	payPeriodId: Id;
	checkCorrelationId?: Id;
	earnings: Line[];
	deductions?: Line[];
	informational?: Line[];
	taxes?: Line[];
};
export function checkPay(check: Check, ctx: Ctx, at: Where = []) {
	for (const list of [
		'earnings',
		'deductions',
		'informational',
		'taxes',
	] as const)
		for (const [i, line] of (check[list] ?? []).entries()) {
			const problem = linePay(line);
			if (problem) say(ctx, [...at, list, i], problem);
		}
}
/** The first value that a row before it has too. */
function repeated<T>(rows: T[], value: (row: T) => Id | undefined) {
	const seen = new Set<string>();
	return rows.findIndex((row) => {
		const id = value(row);
		if (id === undefined) return false;
		const known = seen.has(String(id));
		seen.add(String(id));
		return known;
	});
}
export function checkAll(checks: Check[], ctx: Ctx) {
	for (const [i, check] of checks.entries()) checkPay(check, ctx, [i]);
	const other = checks.findIndex(
		({ payPeriodId }) => String(payPeriodId) !== String(checks[0]?.payPeriodId),
	);
	if (other > 0)
		say(
			ctx,
			[other, 'payPeriodId'],
			'All checks of one call need the same pay period',
		);
	oneEach(checks, 'checkCorrelationId', ctx);
}
/** Several records are told apart by an ID of their own. */
function oneEach<K extends string>(
	rows: { [P in K]?: Id }[],
	name: K,
	ctx: Ctx,
) {
	const missing =
		rows.length > 1 ? rows.findIndex((row) => !has(row[name])) : -1;
	if (missing >= 0) say(ctx, [missing, name], 'Needed when there are several');
	const twice = repeated(rows, (row) => row[name]);
	if (twice >= 0) say(ctx, [twice, name], 'Used twice');
}

type NewWorker = {
	workerCorrelationId?: Id;
	name: { givenName?: string; familyName?: string };
};
export function checkWorkers(workers: NewWorker[], ctx: Ctx) {
	for (const [i, { name }] of workers.entries())
		for (const part of ['givenName', 'familyName'] as const)
			if (!name[part]) say(ctx, [i, 'name', part], 'Needed');
	oneEach(workers, 'workerCorrelationId', ctx);
}

type Amount = string | number;
/** An amount or a percentage says nothing without its type, and the other way round. */
function share(kind: string, value: Amount | undefined) {
	if (value === undefined) return 'Needed with the type';
	if (!/^\d+(\.\d+)?$/.test(String(value)))
		return 'Use a plain number, such as 75 or 100.50';
	if (kind === 'PERCENTAGE' && Number(value) > 100)
		return 'A percentage is 0 to 100';
	if (kind !== 'PERCENTAGE' && Number(value) === 0) return 'Has to be above 0';
}
type Deposit = { paymentType?: string; value?: Amount };
export function checkDeposit(
	{ paymentType, value }: Deposit,
	ctx: Ctx,
	at: Where = [],
) {
	if (paymentType === undefined) {
		if (value !== undefined)
			say(ctx, [...at, 'paymentType'], 'Needed with value: dollars or percent');
		return;
	}
	const problem =
		paymentType !== 'REMAINDER'
			? share(paymentType, value)
			: value !== undefined && 'REMAINDER takes no value';
	if (problem) say(ctx, [...at, 'value'], problem);
}
export function checkDeposits(
	rows: (Deposit & { directDepositId: Id })[],
	ctx: Ctx,
) {
	for (const [i, row] of rows.entries()) {
		if (alone(row)) say(ctx, [i], 'Give at least one field to change');
		checkDeposit(row, ctx, [i]);
	}
	oneEach(rows, 'directDepositId', ctx);
	const rest = rows.filter((row) => row.paymentType === 'REMAINDER');
	if (rest.length > 1) say(ctx, [], 'REMAINDER can be used once');
	const percent = rows
		.filter((row) => row.paymentType === 'PERCENTAGE')
		.reduce((sum, row) => sum + Number(row.value), 0);
	if (percent > 100.001)
		say(ctx, [], 'The percentages add up to more than 100');
}

type Component = {
	calculationType?: string;
	calculationBaseId?: Id;
	value?: Amount;
};
export function checkComponent(
	{ calculationType: kind, calculationBaseId, value }: Component,
	ctx: Ctx,
	at: Where = [],
) {
	if (kind === undefined) {
		if (value !== undefined)
			say(
				ctx,
				[...at, 'calculationType'],
				'Needed with value: dollars or percent',
			);
		return;
	}
	const problem = share(kind, value);
	if (problem) say(ctx, [...at, 'value'], problem);
	if (kind !== 'FLAT_DOLLAR_AMOUNT' && !has(calculationBaseId))
		say(
			ctx,
			[...at, 'calculationBaseId'],
			'Needed unless calculationType is FLAT_DOLLAR_AMOUNT',
		);
}
export function checkComponents(
	rows: (Component & { workerComponentId: Id })[],
	ctx: Ctx,
) {
	for (const [i, row] of rows.entries()) {
		if (alone(row)) say(ctx, [i], 'Give at least one field to change');
		checkComponent(row, ctx, [i]);
	}
	oneEach(rows, 'workerComponentId', ctx);
}
/** An amount means another wage under another rate type. */
export function checkRate(
	{ rateType, amount }: { rateType?: string; amount?: string },
	ctx: Ctx,
) {
	if ((rateType === undefined) !== (amount === undefined))
		say(
			ctx,
			[rateType === undefined ? 'rateType' : 'amount'],
			'Give rateType and amount together',
		);
}

type Extra = Record<
	'amount' | 'percent' | 'overrideAmount' | 'overridePercent',
	Amount | undefined
>;
/** Paychex takes an override alone, or an extra amount with one percentage. */
const extraProblem = (extra: Extra) =>
	extra.overrideAmount !== undefined &&
	[extra.amount, extra.percent, extra.overridePercent].some(
		(value) => value !== undefined,
	)
		? 'An override amount goes with no other extra withholding'
		: extra.percent !== undefined && extra.overridePercent !== undefined
			? 'Give an extra or an override percentage, not both'
			: undefined;
export function checkFederal(
	tax: {
		extraWithholdingAmount?: Amount;
		extraWithholdingPercentage?: Amount;
		overrideWithholdingAmount?: Amount;
		overrideWithholdingPercentage?: Amount;
	},
	ctx: Ctx,
) {
	const problem = extraProblem({
		amount: tax.extraWithholdingAmount,
		percent: tax.extraWithholdingPercentage,
		overrideAmount: tax.overrideWithholdingAmount,
		overridePercent: tax.overrideWithholdingPercentage,
	});
	if (problem) say(ctx, [], problem);
}

type StateTax = {
	countrySubdivisionCode?: string;
	workerTaxId?: Id;
	isResidentState?: boolean;
	stateAllocationPercent?: number;
	taxStatusType?: string;
	exemptionReasonDescription?: string;
	filingStatusType?: string;
	additionalAmount?: number;
	additionalPercent?: number;
	flatDollarOverride?: number;
	overridePercent?: number;
	countyName?: string;
	withholdingPercent?: number;
	reductionalAmount?: number;
	deductions?: { workerTaxDeductionId: Id; quantity: number }[];
};
const WITHHELD = [
	'filingStatusType',
	'additionalAmount',
	'additionalPercent',
	'flatDollarOverride',
	'overridePercent',
	'reductionalAmount',
	'deductions',
] as const;
const ONLY_IN = {
	countyName: 'MD',
	withholdingPercent: 'AZ',
	reductionalAmount: 'CT',
} as const;
function stateProblem(tax: StateTax): [string, string] | undefined {
	const state = tax.countrySubdivisionCode;
	if (tax.taxStatusType === 'EXEMPT') {
		if (!tax.exemptionReasonDescription)
			return ['exemptionReasonDescription', 'Needed with EXEMPT'];
		const extra = WITHHELD.find((name) => tax[name] !== undefined);
		if (extra) return [extra, 'Paychex does not take this with EXEMPT'];
		// A tax that is there already takes nothing beside its exemption.
		const more = (['isResidentState', 'stateAllocationPercent'] as const).find(
			(name) => !state && tax[name] !== undefined,
		);
		if (more) return [more, 'Paychex does not take this with EXEMPT'];
	}
	if (state) {
		// The names come from the list above, which Object.entries widens to string.
		for (const [name, only] of Object.entries(ONLY_IN))
			if (tax[name as keyof typeof ONLY_IN] !== undefined && state !== only)
				return [name, 'Only for ' + only];
		if (state === 'MD' && tax.isResidentState && !tax.countyName)
			return ['countyName', 'Needed for a resident of Maryland'];
	}
	const problem = extraProblem({
		amount: tax.additionalAmount,
		percent: tax.additionalPercent,
		overrideAmount: tax.flatDollarOverride,
		overridePercent: tax.overridePercent,
	});
	return problem ? ['additionalAmount', problem] : undefined;
}
export function checkStateTaxes(
	{ add = [], change = [] }: { add?: StateTax[]; change?: StateTax[] },
	ctx: Ctx,
) {
	if (!add.length && !change.length) say(ctx, [], 'Give add, change or both');
	for (const [name, rows] of [
		['add', add],
		['change', change],
	] as const) {
		for (const [i, tax] of rows.entries()) {
			const problem = stateProblem(tax);
			if (problem) say(ctx, [name, i, problem[0]], problem[1]);
			if (alone(tax)) say(ctx, [name, i], 'Give at least one field to change');
		}
		const key = name === 'add' ? 'countrySubdivisionCode' : 'workerTaxId';
		const twice = repeated(rows, (row) => row[key]);
		if (twice >= 0) say(ctx, [name, twice, key], 'Used twice');
	}
	const all = [...add, ...change];
	if (all.filter((tax) => tax.isResidentState).length > 1)
		say(ctx, [], 'A worker is a resident of one state');
	const shares = all.reduce(
		(sum, tax) => sum + (tax.stateAllocationPercent ?? 0),
		0,
	);
	if (shares > 100.001) say(ctx, [], 'The shares add up to more than 100');
}

/** Paychex takes one kind of filter in a call, and pages only without one. */
export function checkWorkerSearch(
	search: Record<string, string | number | undefined>,
	ctx: Ctx,
) {
	const kinds = [
		['givenname', 'familyname', 'legallastfour'],
		['from', 'to'],
		['employeeid'],
		['locationid'],
		['status'],
		['offset', 'limit'],
	].filter((names) => names.some((name) => search[name] !== undefined));
	const [first, second] = kinds;
	if (second)
		say(
			ctx,
			[second.find((name) => search[name] !== undefined)!],
			'Paychex does not take this together with ' + first!.join(', '),
		);
	bothOrNone(search, 'from', 'to', ctx);
	bothOrNone(search, 'offset', 'limit', ctx);
}
export function bothOrNone(
	values: Record<string, string | number | undefined>,
	one: string,
	other: string,
	ctx: Ctx,
) {
	if ((values[one] === undefined) !== (values[other] === undefined))
		say(
			ctx,
			[values[one] === undefined ? one : other],
			'Give ' + one + ' and ' + other + ' together',
		);
}
