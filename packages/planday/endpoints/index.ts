import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { PlandayContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	plandayEndpointInputSchemas as inputs,
	plandayEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

// Corsair renews a refused sign-in for reads. A refused change did nothing, so it is sent once more here.
async function authorized(
	ctx: PlandayContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError && error.status === 401) ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PlandayContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Planday ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([, value]) => value !== undefined,
			),
		);
		const raw = await authorized(ctx, id, given);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. A blank answer, true, or an object that reports no error means that it is done.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Planday ${id} answered in a shape this operation does not know, at ${where}.`
					: `Planday accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	absenceRecords: {
		list: operation('absenceRecords.list'),
		decline: operation('absenceRecords.decline'),
	},
	absenceRequests: {
		getDraft: operation('absenceRequests.getDraft'),
		list: operation('absenceRequests.list'),
		create: operation('absenceRequests.create'),
		approve: operation('absenceRequests.approve'),
		deny: operation('absenceRequests.deny'),
	},
	absenceTypes: { list: operation('absenceTypes.list') },
	absenceAccounts: {
		getBalance: operation('absenceAccounts.getBalance'),
		listBalances: operation('absenceAccounts.listBalances'),
		list: operation('absenceAccounts.list'),
		getPrimary: operation('absenceAccounts.getPrimary'),
		listAdjustments: operation('absenceAccounts.listAdjustments'),
		adjust: operation('absenceAccounts.adjust'),
		listTransactions: operation('absenceAccounts.listTransactions'),
		addTransaction: operation('absenceAccounts.addTransaction'),
	},
	absenceAccountTypes: {
		list: operation('absenceAccountTypes.list'),
		getAccrued: operation('absenceAccountTypes.getAccrued'),
		updateAccrued: operation('absenceAccountTypes.updateAccrued'),
		createAccrued: operation('absenceAccountTypes.createAccrued'),
		delete: operation('absenceAccountTypes.delete'),
	},
	contractRules: {
		list: operation('contractRules.list'),
		get: operation('contractRules.get'),
		getForEmployee: operation('contractRules.getForEmployee'),
		assign: operation('contractRules.assign'),
	},
	dataSets: {
		list: operation('dataSets.list'),
		listValues: operation('dataSets.listValues'),
		replaceValues: operation('dataSets.replaceValues'),
		setValues: operation('dataSets.setValues'),
	},
	metrics: {
		list: operation('metrics.list'),
		getValues: operation('metrics.getValues'),
	},
	countries: { list: operation('countries.list') },
	employeeImages: {
		get: operation('employeeImages.get'),
		create: operation('employeeImages.create'),
		update: operation('employeeImages.update'),
		delete: operation('employeeImages.delete'),
	},
	departments: {
		list: operation('departments.list'),
		create: operation('departments.create'),
		get: operation('departments.get'),
		update: operation('departments.update'),
		delete: operation('departments.delete'),
		listEmployees: operation('departments.listEmployees'),
	},
	employees: {
		listDeactivated: operation('employees.listDeactivated'),
		getFieldDefinitions: operation('employees.getFieldDefinitions'),
		reactivate: operation('employees.reactivate'),
		list: operation('employees.list'),
		create: operation('employees.create'),
		get: operation('employees.get'),
		update: operation('employees.update'),
		updateEmployment: operation('employees.updateEmployment'),
		deactivate: operation('employees.deactivate'),
		listSupervisors: operation('employees.listSupervisors'),
		invite: operation('employees.invite'),
		changeUsername: operation('employees.changeUsername'),
		sendPasswordReset: operation('employees.sendPasswordReset'),
		getHistory: operation('employees.getHistory'),
	},
	employeeGroups: {
		list: operation('employeeGroups.list'),
		create: operation('employeeGroups.create'),
		get: operation('employeeGroups.get'),
		update: operation('employeeGroups.update'),
		delete: operation('employeeGroups.delete'),
		listEmployees: operation('employeeGroups.listEmployees'),
	},
	employeeTypes: { list: operation('employeeTypes.list') },
	skills: {
		list: operation('skills.list'),
		create: operation('skills.create'),
		update: operation('skills.update'),
		delete: operation('skills.delete'),
		listForScheduling: operation('skills.listForScheduling'),
	},
	terminationTypes: { list: operation('terminationTypes.list') },
	salaryAllocations: {
		get: operation('salaryAllocations.get'),
		listHistory: operation('salaryAllocations.listHistory'),
		turnOff: operation('salaryAllocations.turnOff'),
		setMonthlySalary: operation('salaryAllocations.setMonthlySalary'),
		setScheduledHours: operation('salaryAllocations.setScheduledHours'),
		setBusinessDays: operation('salaryAllocations.setBusinessDays'),
	},
	payRates: {
		listDefaults: operation('payRates.listDefaults'),
		getDefault: operation('payRates.getDefault'),
		setDefault: operation('payRates.setDefault'),
		get: operation('payRates.get'),
		listHistory: operation('payRates.listHistory'),
		set: operation('payRates.set'),
		listForEmployee: operation('payRates.listForEmployee'),
	},
	salaries: {
		listHistory: operation('salaries.listHistory'),
		get: operation('salaries.get'),
		set: operation('salaries.set'),
		listTypes: operation('salaries.listTypes'),
	},
	salaryIdentifiers: {
		get: operation('salaryIdentifiers.get'),
		set: operation('salaryIdentifiers.set'),
		list: operation('salaryIdentifiers.list'),
		getForDepartment: operation('salaryIdentifiers.getForDepartment'),
		setForDepartment: operation('salaryIdentifiers.setForDepartment'),
	},
	payroll: { query: operation('payroll.query') },
	portal: { get: operation('portal.get') },
	punchClock: {
		listBreaks: operation('punchClock.listBreaks'),
		startBreak: operation('punchClock.startBreak'),
		endBreak: operation('punchClock.endBreak'),
		getBreakAccess: operation('punchClock.getBreakAccess'),
		listTodaysShifts: operation('punchClock.listTodaysShifts'),
		list: operation('punchClock.list'),
		punchIn: operation('punchClock.punchIn'),
		punchOut: operation('punchClock.punchOut'),
		getByShift: operation('punchClock.getByShift'),
		punchInEmployee: operation('punchClock.punchInEmployee'),
		punchOutEmployee: operation('punchClock.punchOutEmployee'),
	},
	reports: { getSchedulingHistory: operation('reports.getSchedulingHistory') },
	budgets: { list: operation('budgets.list'), set: operation('budgets.set') },
	revenue: {
		list: operation('revenue.list'),
		set: operation('revenue.set'),
		delete: operation('revenue.delete'),
	},
	revenueUnits: {
		list: operation('revenueUnits.list'),
		create: operation('revenueUnits.create'),
		update: operation('revenueUnits.update'),
		listForDepartment: operation('revenueUnits.listForDepartment'),
	},
	availabilities: {
		list: operation('availabilities.list'),
		listForEmployee: operation('availabilities.listForEmployee'),
		create: operation('availabilities.create'),
		update: operation('availabilities.update'),
		delete: operation('availabilities.delete'),
	},
	positions: {
		list: operation('positions.list'),
		create: operation('positions.create'),
		get: operation('positions.get'),
		update: operation('positions.update'),
		delete: operation('positions.delete'),
	},
	scheduleDays: {
		list: operation('scheduleDays.list'),
		update: operation('scheduleDays.update'),
	},
	shifts: {
		getHistory: operation('shifts.getHistory'),
		listRequests: operation('shifts.listRequests'),
		approveRequest: operation('shifts.approveRequest'),
		declineRequest: operation('shifts.declineRequest'),
		list: operation('shifts.list'),
		create: operation('shifts.create'),
		createDraft: operation('shifts.createDraft'),
		get: operation('shifts.get'),
		update: operation('shifts.update'),
		delete: operation('shifts.delete'),
		listDeleted: operation('shifts.listDeleted'),
		createMany: operation('shifts.createMany'),
		publishDrafts: operation('shifts.publishDrafts'),
		listStatuses: operation('shifts.listStatuses'),
		approve: operation('shifts.approve'),
		assign: operation('shifts.assign'),
		listSwaps: operation('shifts.listSwaps'),
		approveSwap: operation('shifts.approveSwap'),
		declineSwap: operation('shifts.declineSwap'),
	},
	shiftTypes: {
		list: operation('shiftTypes.list'),
		create: operation('shiftTypes.create'),
		update: operation('shiftTypes.update'),
	},
	timeAndCost: { get: operation('timeAndCost.get') },
	sections: {
		list: operation('sections.list'),
		listColors: operation('sections.listColors'),
		create: operation('sections.create'),
		update: operation('sections.update'),
		delete: operation('sections.delete'),
	},
	securityGroups: {
		list: operation('securityGroups.list'),
		listMemberships: operation('securityGroups.listMemberships'),
		setMember: operation('securityGroups.setMember'),
		removeMember: operation('securityGroups.removeMember'),
	},
	timesheets: {
		list: operation('timesheets.list'),
		delete: operation('timesheets.delete'),
		approve: operation('timesheets.approve'),
		unapprove: operation('timesheets.unapprove'),
		recalculate: operation('timesheets.recalculate'),
		approveOne: operation('timesheets.approveOne'),
	},
};
