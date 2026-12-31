import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { AryeoContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	aryeoEndpointInputSchemas as inputs,
	aryeoEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<AryeoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Aryeo ' +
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
					? 'Invalid or empty Aryeo ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Aryeo accepted ' + id + ', but its reply was unexpected at ') +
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

const orders = {
	list: operation('orders.list'),
	get: operation('orders.get'),
	revealLinks: operation('orders.revealLinks'),
	create: operation('orders.create'),
	setNotes: operation('orders.setNotes'),
	setBillingAddress: operation('orders.setBillingAddress'),
	recordPayment: operation('orders.recordPayment'),
	refundPayment: operation('orders.refundPayment'),
	getPaymentInfo: operation('orders.getPaymentInfo'),
	addDiscount: operation('orders.addDiscount'),
	removeDiscount: operation('orders.removeDiscount'),
	redeemPromotionCode: operation('orders.redeemPromotionCode'),
	addTax: operation('orders.addTax'),
	removeTax: operation('orders.removeTax'),
	addTag: operation('orders.addTag'),
	setTags: operation('orders.setTags'),
	removeTag: operation('orders.removeTag'),
};
const orderItems = {
	get: operation('orderItems.get'),
	create: operation('orderItems.create'),
	update: operation('orderItems.update'),
	delete: operation('orderItems.delete'),
	listPayDefaults: operation('orderItems.listPayDefaults'),
};
const appointments = {
	list: operation('appointments.list'),
	get: operation('appointments.get'),
	create: operation('appointments.create'),
	schedule: operation('appointments.schedule'),
	reschedule: operation('appointments.reschedule'),
	update: operation('appointments.update'),
	setItems: operation('appointments.setItems'),
	postpone: operation('appointments.postpone'),
	cancel: operation('appointments.cancel'),
	accept: operation('appointments.accept'),
	decline: operation('appointments.decline'),
	deleteDraft: operation('appointments.deleteDraft'),
	checkAvailability: operation('appointments.checkAvailability'),
	get3dHomeLink: operation('appointments.get3dHomeLink'),
};
const scheduling = {
	listDates: operation('scheduling.listDates'),
	listTimeslots: operation('scheduling.listTimeslots'),
	getAssignment: operation('scheduling.getAssignment'),
	listItemGroupings: operation('scheduling.listItemGroupings'),
	createBlock: operation('scheduling.createBlock'),
	getBlock: operation('scheduling.getBlock'),
	deleteBlock: operation('scheduling.deleteBlock'),
};
const listings = {
	list: operation('listings.list'),
	get: operation('listings.get'),
	create: operation('listings.create'),
	update: operation('listings.update'),
	updateStatus: operation('listings.updateStatus'),
	searchDetails: operation('listings.searchDetails'),
	getStats: operation('listings.getStats'),
	getFloorPlan: operation('listings.getFloorPlan'),
};
const videos = {
	get: operation('videos.get'),
	rename: operation('videos.rename'),
	delete: operation('videos.delete'),
};
const addresses = {
	create: operation('addresses.create'),
	get: operation('addresses.get'),
	update: operation('addresses.update'),
};
const customers = {
	list: operation('customers.list'),
	create: operation('customers.create'),
	listUsers: operation('customers.listUsers'),
	createUser: operation('customers.createUser'),
	addCredit: operation('customers.addCredit'),
};
const customerTeams = {
	getMember: operation('customerTeams.getMember'),
	listMembers: operation('customerTeams.listMembers'),
	addAffiliateMember: operation('customerTeams.addAffiliateMember'),
	addTag: operation('customerTeams.addTag'),
	setTags: operation('customerTeams.setTags'),
	removeTag: operation('customerTeams.removeTag'),
};
const team = {
	list: operation('team.list'),
	get: operation('team.get'),
	listEvents: operation('team.listEvents'),
};
const products = {
	list: operation('products.list'),
	listCategories: operation('products.listCategories'),
	addTag: operation('products.addTag'),
	setTags: operation('products.setTags'),
	removeTag: operation('products.removeTag'),
};
const coupons = { list: operation('coupons.list') };
const orderForms = {
	list: operation('orderForms.list'),
	createSession: operation('orderForms.createSession'),
};
const tags = {
	create: operation('tags.create'),
	update: operation('tags.update'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	create: operation('tasks.create'),
	update: operation('tasks.update'),
	complete: operation('tasks.complete'),
	reopen: operation('tasks.reopen'),
	delete: operation('tasks.delete'),
};
const regions = { list: operation('regions.list') };
const territories = { list: operation('territories.list') };

export const endpoints = {
	orders,
	orderItems,
	appointments,
	scheduling,
	listings,
	videos,
	addresses,
	customers,
	customerTeams,
	team,
	products,
	coupons,
	orderForms,
	tags,
	tasks,
	regions,
	territories,
};
