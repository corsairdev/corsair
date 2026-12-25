import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { PaychexContext } from '../index';
import { download, fileMeta, fileSchemas, upload } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	paychexEndpointInputSchemas as inputs,
	paychexEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<PaychexContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Paychex ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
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
					? 'Invalid or empty Paychex ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Paychex accepted ' + id + ', but its reply was unexpected at ') +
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

export const endpoints = {
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		listStateTaxes: operation('companies.listStateTaxes'),
		listEmploymentTypes: operation('companies.listEmploymentTypes'),
		listContactTypes: operation('companies.listContactTypes'),
		listDocumentCategories: operation('companies.listDocumentCategories'),
	},
	jobs: {
		list: operation('jobs.list'),
		get: operation('jobs.get'),
		create: operation('jobs.create'),
		update: operation('jobs.update'),
		getSegments: operation('jobs.getSegments'),
	},
	jobTitles: {
		list: operation('jobTitles.list'),
		get: operation('jobTitles.get'),
	},
	laborAssignments: {
		list: operation('laborAssignments.list'),
		get: operation('laborAssignments.get'),
	},
	locations: {
		list: operation('locations.list'),
		get: operation('locations.get'),
	},
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
	},
	workerStatuses: {
		list: operation('workerStatuses.list'),
		get: operation('workerStatuses.get'),
	},
	payPeriods: {
		list: operation('payPeriods.list'),
		get: operation('payPeriods.get'),
		listFrequencies: operation('payPeriods.listFrequencies'),
	},
	companyPayComponents: {
		list: operation('companyPayComponents.list'),
		get: operation('companyPayComponents.get'),
		listCalculationBases: operation(
			'companyPayComponents.listCalculationBases',
		),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
	},
	customFieldCategories: {
		list: operation('customFieldCategories.list'),
		get: operation('customFieldCategories.get'),
		create: operation('customFieldCategories.create'),
		update: operation('customFieldCategories.update'),
		delete: operation('customFieldCategories.delete'),
	},
	workers: {
		list: operation('workers.list'),
		get: operation('workers.get'),
		listStatuses: operation('workers.listStatuses'),
		create: operation('workers.create'),
		update: operation('workers.update'),
		setStatus: operation('workers.setStatus'),
		deleteInProgress: operation('workers.deleteInProgress'),
		getI9Status: operation('workers.getI9Status'),
		listTimeOff: operation('workers.listTimeOff'),
		listAssignmentDistributions: operation(
			'workers.listAssignmentDistributions',
		),
	},
	communications: {
		list: operation('communications.list'),
		get: operation('communications.get'),
		create: operation('communications.create'),
		update: operation('communications.update'),
		delete: operation('communications.delete'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
	},
	workerCustomFields: {
		list: operation('workerCustomFields.list'),
		get: operation('workerCustomFields.get'),
		create: operation('workerCustomFields.create'),
		update: operation('workerCustomFields.update'),
		delete: operation('workerCustomFields.delete'),
	},
	payRates: {
		list: operation('payRates.list'),
		get: operation('payRates.get'),
		create: operation('payRates.create'),
		update: operation('payRates.update'),
		delete: operation('payRates.delete'),
		getCompensation: operation('payRates.getCompensation'),
		getStandards: operation('payRates.getStandards'),
	},
	workerPayComponents: {
		list: operation('workerPayComponents.list'),
		get: operation('workerPayComponents.get'),
		create: operation('workerPayComponents.create'),
		update: operation('workerPayComponents.update'),
		updateMany: operation('workerPayComponents.updateMany'),
		delete: operation('workerPayComponents.delete'),
	},
	directDeposits: {
		list: operation('directDeposits.list'),
		get: operation('directDeposits.get'),
		create: operation('directDeposits.create'),
		update: operation('directDeposits.update'),
		updateMany: operation('directDeposits.updateMany'),
		delete: operation('directDeposits.delete'),
	},
	federalTax: {
		get: operation('federalTax.get'),
		update: operation('federalTax.update'),
	},
	stateTaxes: {
		list: operation('stateTaxes.list'),
		update: operation('stateTaxes.update'),
	},
	checks: {
		listForCompany: operation('checks.listForCompany'),
		listForWorker: operation('checks.listForWorker'),
		get: operation('checks.get'),
		createForWorker: operation('checks.createForWorker'),
		createForCompany: operation('checks.createForCompany'),
		delete: operation('checks.delete'),
		deleteAllFromApp: operation('checks.deleteAllFromApp'),
		addComponent: operation('checks.addComponent'),
		updateComponent: operation('checks.updateComponent'),
		removeComponent: operation('checks.removeComponent'),
	},
	documents: {
		list: operation('documents.list'),
		delete: operation('documents.delete'),
		download: download,
		upload: upload,
	},
};
