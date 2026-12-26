import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { RemotecomContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	remotecomEndpointInputSchemas as inputs,
	remotecomEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RemotecomContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Remote ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Remote ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Remote accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

const account = { get: operation('account.get') };
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
	listLegalEntities: operation('companies.listLegalEntities'),
	listActions: operation('companies.listActions'),
	getComplianceProfile: operation('companies.getComplianceProfile'),
	listPayCodes: operation('companies.listPayCodes'),
};
const departments = {
	list: operation('departments.list'),
	create: operation('departments.create'),
};
const managers = {
	list: operation('managers.list'),
	get: operation('managers.get'),
	invite: operation('managers.invite'),
	delete: operation('managers.delete'),
};
const employments = {
	list: operation('employments.list'),
	get: operation('employments.get'),
	reveal: operation('employments.reveal'),
	create: operation('employments.create'),
	update: operation('employments.update'),
	invite: operation('employments.invite'),
	cancelOnboarding: operation('employments.cancelOnboarding'),
	listOnboardingSteps: operation('employments.listOnboardingSteps'),
	getJob: operation('employments.getJob'),
	listContractDocuments: operation('employments.listContractDocuments'),
	listFiles: operation('employments.listFiles'),
	listContracts: operation('employments.listContracts'),
	listCustomFields: operation('employments.listCustomFields'),
};
const files = { download: operation('files.download') };
const customFields = {
	list: operation('customFields.list'),
	setValue: operation('customFields.setValue'),
};
const countries = {
	list: operation('countries.list'),
	getForm: operation('countries.getForm'),
	listHolidays: operation('countries.listHolidays'),
};
const helpArticles = { get: operation('helpArticles.get') };
const timeOff = {
	list: operation('timeOff.list'),
	get: operation('timeOff.get'),
	listTypes: operation('timeOff.listTypes'),
	getPolicies: operation('timeOff.getPolicies'),
	getBalances: operation('timeOff.getBalances'),
	create: operation('timeOff.create'),
	update: operation('timeOff.update'),
	approve: operation('timeOff.approve'),
	decline: operation('timeOff.decline'),
	cancel: operation('timeOff.cancel'),
	approveCancellation: operation('timeOff.approveCancellation'),
	declineCancellation: operation('timeOff.declineCancellation'),
};
const timesheets = {
	list: operation('timesheets.list'),
	get: operation('timesheets.get'),
	approve: operation('timesheets.approve'),
	sendBack: operation('timesheets.sendBack'),
};
const expenses = {
	list: operation('expenses.list'),
	get: operation('expenses.get'),
	listCategories: operation('expenses.listCategories'),
	downloadReceipt: operation('expenses.downloadReceipt'),
	create: operation('expenses.create'),
	approve: operation('expenses.approve'),
	decline: operation('expenses.decline'),
};
const incentives = {
	list: operation('incentives.list'),
	get: operation('incentives.get'),
	create: operation('incentives.create'),
	update: operation('incentives.update'),
	delete: operation('incentives.delete'),
};
const recurringIncentives = {
	list: operation('recurringIncentives.list'),
	create: operation('recurringIncentives.create'),
	delete: operation('recurringIncentives.delete'),
};
const payItems = {
	list: operation('payItems.list'),
	createMany: operation('payItems.createMany'),
	update: operation('payItems.update'),
	delete: operation('payItems.delete'),
};
const payrollRuns = {
	list: operation('payrollRuns.list'),
	get: operation('payrollRuns.get'),
	listEmployeeDetails: operation('payrollRuns.listEmployeeDetails'),
	listCalendars: operation('payrollRuns.listCalendars'),
};
const payslips = {
	list: operation('payslips.list'),
	download: operation('payslips.download'),
};
const billing = {
	list: operation('billing.list'),
	get: operation('billing.get'),
	getBreakdown: operation('billing.getBreakdown'),
	download: operation('billing.download'),
};
const contractorInvoices = {
	list: operation('contractorInvoices.list'),
	get: operation('contractorInvoices.get'),
};
const invoiceSchedules = {
	list: operation('invoiceSchedules.list'),
	get: operation('invoiceSchedules.get'),
	create: operation('invoiceSchedules.create'),
	update: operation('invoiceSchedules.update'),
};
const contractors = {
	listRates: operation('contractors.listRates'),
	listCurrencies: operation('contractors.listCurrencies'),
	deactivate: operation('contractors.deactivate'),
	activate: operation('contractors.activate'),
};
const contractorTerminations = {
	list: operation('contractorTerminations.list'),
	create: operation('contractorTerminations.create'),
};
const projects = {
	list: operation('projects.list'),
	get: operation('projects.get'),
	create: operation('projects.create'),
	update: operation('projects.update'),
};
const offboardings = {
	list: operation('offboardings.list'),
	get: operation('offboardings.get'),
	create: operation('offboardings.create'),
};
const resignations = {
	get: operation('resignations.get'),
	answer: operation('resignations.answer'),
	answerBeforeStart: operation('resignations.answerBeforeStart'),
};
const contractAmendments = {
	list: operation('contractAmendments.list'),
	get: operation('contractAmendments.get'),
	getForm: operation('contractAmendments.getForm'),
	check: operation('contractAmendments.check'),
	create: operation('contractAmendments.create'),
};
const probation = {
	extend: operation('probation.extend'),
	complete: operation('probation.complete'),
};
const workAuthorizations = {
	list: operation('workAuthorizations.list'),
	get: operation('workAuthorizations.get'),
	approve: operation('workAuthorizations.approve'),
	decline: operation('workAuthorizations.decline'),
};
const travelLetters = {
	list: operation('travelLetters.list'),
	get: operation('travelLetters.get'),
	approve: operation('travelLetters.approve'),
	decline: operation('travelLetters.decline'),
};
const benefits = {
	list: operation('benefits.list'),
	listByCountry: operation('benefits.listByCountry'),
	listRenewals: operation('benefits.listRenewals'),
};
const costCalculator = {
	listCountries: operation('costCalculator.listCountries'),
	estimate: operation('costCalculator.estimate'),
};
const currencies = { convert: operation('currencies.convert') };
const webhookEndpoints = {
	list: operation('webhookEndpoints.list'),
	create: operation('webhookEndpoints.create'),
	delete: operation('webhookEndpoints.delete'),
};

export const endpoints = {
	account,
	companies,
	departments,
	managers,
	employments,
	files,
	customFields,
	countries,
	helpArticles,
	timeOff,
	timesheets,
	expenses,
	incentives,
	recurringIncentives,
	payItems,
	payrollRuns,
	payslips,
	billing,
	contractorInvoices,
	invoiceSchedules,
	contractors,
	contractorTerminations,
	projects,
	offboardings,
	resignations,
	contractAmendments,
	probation,
	workAuthorizations,
	travelLetters,
	benefits,
	costCalculator,
	currencies,
	webhookEndpoints,
};
