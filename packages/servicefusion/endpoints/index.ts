import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ServicefusionContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	servicefusionEndpointInputSchemas as inputs,
	servicefusionEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<ServicefusionContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Service Fusion ' +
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
					? 'Invalid or empty Service Fusion ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Service Fusion accepted ' +
						id +
						', but its reply was unexpected at ') +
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
const customers = {
	list: operation('customers.list'),
	get: operation('customers.get'),
	create: operation('customers.create'),
};
const equipment = {
	list: operation('equipment.list'),
	get: operation('equipment.get'),
};
const jobs = {
	list: operation('jobs.list'),
	get: operation('jobs.get'),
	revealWorkOrderUrls: operation('jobs.revealWorkOrderUrls'),
	create: operation('jobs.create'),
};
const jobCategories = {
	list: operation('jobCategories.list'),
	get: operation('jobCategories.get'),
};
const jobStatuses = {
	list: operation('jobStatuses.list'),
	get: operation('jobStatuses.get'),
};
const estimates = {
	list: operation('estimates.list'),
	get: operation('estimates.get'),
	create: operation('estimates.create'),
};
const invoices = {
	list: operation('invoices.list'),
	get: operation('invoices.get'),
	revealPayUrl: operation('invoices.revealPayUrl'),
};
const paymentTypes = {
	list: operation('paymentTypes.list'),
	get: operation('paymentTypes.get'),
};
const sources = {
	list: operation('sources.list'),
	get: operation('sources.get'),
};
const techs = {
	list: operation('techs.list'),
	get: operation('techs.get'),
	listDepartments: operation('techs.listDepartments'),
};
const crews = { list: operation('crews.list'), get: operation('crews.get') };
const calendarTasks = {
	list: operation('calendarTasks.list'),
	get: operation('calendarTasks.get'),
};
const availability = { list: operation('availability.list') };

export const endpoints = {
	account,
	customers,
	equipment,
	jobs,
	jobCategories,
	jobStatuses,
	estimates,
	invoices,
	paymentTypes,
	sources,
	techs,
	crews,
	calendarTasks,
	availability,
};
