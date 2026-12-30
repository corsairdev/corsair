import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { LeapcrmContext } from '../index';
import { fileMeta, fileSchemas, files } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	leapcrmEndpointInputSchemas as inputs,
	leapcrmEndpointOutputSchemas as outputs,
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

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LeapcrmContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Leap CRM ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// A field that is undefined was not given, so it can't take the place of a saved or
			// a safe value. Every input schema is an object of JSON values.
			JSON.parse(JSON.stringify(input.data)) as Record<string, unknown>,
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
					? 'Invalid or empty Leap CRM ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Leap CRM accepted ' + id + ', but its reply was unexpected at ') +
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
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

const customers = {
	list: operation('customers.list'),
	get: operation('customers.get'),
	create: operation('customers.create'),
	update: operation('customers.update'),
};
const prospects = { create: operation('prospects.create') };
const contacts = { list: operation('contacts.list') };
const jobs = {
	list: operation('jobs.list'),
	get: operation('jobs.get'),
	create: operation('jobs.create'),
	update: operation('jobs.update'),
	moveToStage: operation('jobs.moveToStage'),
	listStageHistory: operation('jobs.listStageHistory'),
	getFinancialSummary: operation('jobs.getFinancialSummary'),
	setPrice: operation('jobs.setPrice'),
};
const jobNotes = {
	list: operation('jobNotes.list'),
	create: operation('jobNotes.create'),
	update: operation('jobNotes.update'),
};
const jobFiles = {
	list: operation('jobFiles.list'),
	createFolder: operation('jobFiles.createFolder'),
	upload: files.upload.run,
	uploadPhoto: files.uploadPhoto.run,
	uploadMeasurement: files.uploadMeasurement.run,
	uploadEstimate: files.uploadEstimate.run,
	uploadContract: files.uploadContract.run,
	uploadProposal: files.uploadProposal.run,
	uploadMaterialList: files.uploadMaterialList.run,
	uploadWorkOrder: files.uploadWorkOrder.run,
};
const measurements = { create: operation('measurements.create') };
const vendorBills = { list: operation('vendorBills.list') };
const invoices = { list: operation('invoices.list') };
const changeOrders = { list: operation('changeOrders.list') };
const payments = {
	list: operation('payments.list'),
	listMethods: operation('payments.listMethods'),
	record: operation('payments.record'),
};
const customFields = {
	list: operation('customFields.list'),
	listSubOptions: operation('customFields.listSubOptions'),
};
const trades = { list: operation('trades.list') };
const flags = { list: operation('flags.list') };
const divisions = { list: operation('divisions.list') };
const users = {
	list: operation('users.list'),
	checkEmail: operation('users.checkEmail'),
};
const subcontractors = { list: operation('subcontractors.list') };
const workflowStages = { list: operation('workflowStages.list') };
const referrals = { list: operation('referrals.list') };
const countries = {
	list: operation('countries.list'),
	listStates: operation('countries.listStates'),
};
const appointments = {
	list: operation('appointments.list'),
	create: operation('appointments.create'),
	createWithGuests: operation('appointments.createWithGuests'),
	update: operation('appointments.update'),
	getResult: operation('appointments.getResult'),
	listResultOptions: operation('appointments.listResultOptions'),
	setResult: operation('appointments.setResult'),
};
const schedules = {
	list: operation('schedules.list'),
	get: operation('schedules.get'),
	create: operation('schedules.create'),
	createWithCrew: operation('schedules.createWithCrew'),
	update: operation('schedules.update'),
	delete: operation('schedules.delete'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	create: operation('tasks.create'),
	createAndNotify: operation('tasks.createAndNotify'),
	update: operation('tasks.update'),
	setNotifiedUsers: operation('tasks.setNotifiedUsers'),
	complete: operation('tasks.complete'),
	delete: operation('tasks.delete'),
};
const proposals = {
	list: operation('proposals.list'),
	revealSheetLinks: operation('proposals.revealSheetLinks'),
};
const worksheets = {
	get: operation('worksheets.get'),
	createEstimate: operation('worksheets.createEstimate'),
	createContract: operation('worksheets.createContract'),
	createProposal: operation('worksheets.createProposal'),
	createMaterialList: operation('worksheets.createMaterialList'),
	createWorkOrder: operation('worksheets.createWorkOrder'),
};
const itemCategories = { list: operation('itemCategories.list') };
const suppliers = { list: operation('suppliers.list') };
const items = {
	create: operation('items.create'),
	update: operation('items.update'),
	delete: operation('items.delete'),
};

export const endpoints = {
	customers,
	prospects,
	contacts,
	jobs,
	jobNotes,
	jobFiles,
	measurements,
	vendorBills,
	invoices,
	changeOrders,
	payments,
	customFields,
	trades,
	flags,
	divisions,
	users,
	subcontractors,
	workflowStages,
	referrals,
	countries,
	appointments,
	schedules,
	tasks,
	proposals,
	worksheets,
	itemCategories,
	suppliers,
	items,
};
