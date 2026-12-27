import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { DoorloopContext } from '../index';
import { fileMeta, fileSchemas, uploads } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	doorloopEndpointInputSchemas as inputs,
	doorloopEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<DoorloopContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid DoorLoop ' +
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
					? 'Invalid or empty DoorLoop ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'DoorLoop accepted ' + id + ', but its reply was unexpected at ') +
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

const users = {
	getCurrent: operation('users.getCurrent'),
	list: operation('users.list'),
	get: operation('users.get'),
};
const accounts = {
	list: operation('accounts.list'),
	get: operation('accounts.get'),
	create: operation('accounts.create'),
	update: operation('accounts.update'),
	delete: operation('accounts.delete'),
};
const portfolios = {
	list: operation('portfolios.list'),
	get: operation('portfolios.get'),
};
const properties = {
	list: operation('properties.list'),
	get: operation('properties.get'),
	orderPictures: operation('properties.orderPictures'),
	removePicture: operation('properties.removePicture'),
	addPicture: uploads.propertyPictureUpload.run,
};
const units = {
	list: operation('units.list'),
	get: operation('units.get'),
	update: operation('units.update'),
	setListing: operation('units.setListing'),
	setActive: operation('units.setActive'),
	orderPictures: operation('units.orderPictures'),
	removePicture: operation('units.removePicture'),
	addPicture: uploads.unitPictureUpload.run,
};
const leases = {
	list: operation('leases.list'),
	get: operation('leases.get'),
	listTenants: operation('leases.listTenants'),
	create: operation('leases.create'),
	moveIn: operation('leases.moveIn'),
	moveOut: operation('leases.moveOut'),
};
const leaseCharges = {
	list: operation('leaseCharges.list'),
	get: operation('leaseCharges.get'),
	create: operation('leaseCharges.create'),
	update: operation('leaseCharges.update'),
	delete: operation('leaseCharges.delete'),
};
const leaseCredits = {
	list: operation('leaseCredits.list'),
	get: operation('leaseCredits.get'),
	create: operation('leaseCredits.create'),
	update: operation('leaseCredits.update'),
	delete: operation('leaseCredits.delete'),
};
const leasePayments = {
	list: operation('leasePayments.list'),
	get: operation('leasePayments.get'),
	create: operation('leasePayments.create'),
	update: operation('leasePayments.update'),
	delete: operation('leasePayments.delete'),
};
const returnedPayments = {
	list: operation('returnedPayments.list'),
	get: operation('returnedPayments.get'),
	create: operation('returnedPayments.create'),
	delete: operation('returnedPayments.delete'),
};
const expenses = {
	list: operation('expenses.list'),
	get: operation('expenses.get'),
	create: operation('expenses.create'),
	update: operation('expenses.update'),
	delete: operation('expenses.delete'),
};
const vendorBills = {
	list: operation('vendorBills.list'),
	get: operation('vendorBills.get'),
	create: operation('vendorBills.create'),
	update: operation('vendorBills.update'),
	delete: operation('vendorBills.delete'),
};
const vendorCredits = {
	list: operation('vendorCredits.list'),
	get: operation('vendorCredits.get'),
	create: operation('vendorCredits.create'),
	update: operation('vendorCredits.update'),
	delete: operation('vendorCredits.delete'),
};
const tenants = {
	list: operation('tenants.list'),
	get: operation('tenants.get'),
	create: operation('tenants.create'),
	update: operation('tenants.update'),
	setPortalAccess: operation('tenants.setPortalAccess'),
	delete: operation('tenants.delete'),
};
const owners = {
	list: operation('owners.list'),
	get: operation('owners.get'),
	create: operation('owners.create'),
	update: operation('owners.update'),
	setActive: operation('owners.setActive'),
	setTaxInfo: operation('owners.setTaxInfo'),
	delete: operation('owners.delete'),
};
const vendors = {
	list: operation('vendors.list'),
	get: operation('vendors.get'),
	create: operation('vendors.create'),
	update: operation('vendors.update'),
	setActive: operation('vendors.setActive'),
	setTaxInfo: operation('vendors.setTaxInfo'),
	delete: operation('vendors.delete'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	create: operation('tasks.create'),
	createAndNotify: operation('tasks.createAndNotify'),
	update: operation('tasks.update'),
	updateAndNotify: operation('tasks.updateAndNotify'),
	postUpdate: operation('tasks.postUpdate'),
	postUpdateAndNotify: operation('tasks.postUpdateAndNotify'),
	delete: operation('tasks.delete'),
};
const notes = {
	list: operation('notes.list'),
	get: operation('notes.get'),
	create: operation('notes.create'),
	update: operation('notes.update'),
	delete: operation('notes.delete'),
};
const files = {
	list: operation('files.list'),
	get: operation('files.get'),
	download: operation('files.download'),
	delete: operation('files.delete'),
	upload: uploads.fileUpload.run,
};
const communications = {
	list: operation('communications.list'),
	get: operation('communications.get'),
	create: operation('communications.create'),
	update: operation('communications.update'),
	delete: operation('communications.delete'),
};
const reports = {
	balanceSheet: operation('reports.balanceSheet'),
	cashFlow: operation('reports.cashFlow'),
	profitAndLoss: operation('reports.profitAndLoss'),
	rentRoll: operation('reports.rentRoll'),
};

export const endpoints = {
	users,
	accounts,
	portfolios,
	properties,
	units,
	leases,
	leaseCharges,
	leaseCredits,
	leasePayments,
	returnedPayments,
	expenses,
	vendorBills,
	vendorCredits,
	tenants,
	owners,
	vendors,
	tasks,
	notes,
	files,
	communications,
	reports,
};
