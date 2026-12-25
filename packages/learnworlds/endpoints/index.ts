import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LearnWorldsContext } from '../index';
import { routes } from './routes';
import {
	learnworldsEndpointInputSchemas as inputs,
	learnworldsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the school's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['customFields', 'fields']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LearnWorldsContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid LearnWorlds ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty LearnWorlds ' + id + ' response.'
					: 'LearnWorlds accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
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

export const endpoints = {
	courses: {
		list: operation('courses.list'),
		create: operation('courses.create'),
		get: operation('courses.get'),
		update: operation('courses.update'),
		updateDetails: operation('courses.updateDetails'),
		getAnalytics: operation('courses.getAnalytics'),
		getUnitAnalytics: operation('courses.getUnitAnalytics'),
		listUsers: operation('courses.listUsers'),
		createSection: operation('courses.createSection'),
		getContents: operation('courses.getContents'),
		listGrades: operation('courses.listGrades'),
	},
	bundles: { list: operation('bundles.list'), get: operation('bundles.get') },
	subscriptionPlans: {
		list: operation('subscriptionPlans.list'),
		get: operation('subscriptionPlans.get'),
	},
	subscriptions: { list: operation('subscriptions.list') },
	installments: { listActive: operation('installments.listActive') },
	school: { listEvents: operation('school.listEvents') },
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		update: operation('users.update'),
		updateDetails: operation('users.updateDetails'),
		get: operation('users.get'),
		listCourses: operation('users.listCourses'),
		listProducts: operation('users.listProducts'),
		updateTags: operation('users.updateTags'),
		enroll: operation('users.enroll'),
		unenroll: operation('users.unenroll'),
		changeExpiry: operation('users.changeExpiry'),
		getCourseProgress: operation('users.getCourseProgress'),
		listSegments: operation('users.listSegments'),
		suspend: operation('users.suspend'),
		unsuspend: operation('users.unsuspend'),
		listBySegment: operation('users.listBySegment'),
		listByProduct: operation('users.listByProduct'),
		getProgress: operation('users.getProgress'),
		completeCourse: operation('users.completeCourse'),
		resetProgress: operation('users.resetProgress'),
		listSeats: operation('users.listSeats'),
		listGroups: operation('users.listGroups'),
		getRole: operation('users.getRole'),
		updateRole: operation('users.updateRole'),
		sendPasswordReset: operation('users.sendPasswordReset'),
		resendActivation: operation('users.resendActivation'),
		resendVerification: operation('users.resendVerification'),
	},
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
		getInvoiceLink: operation('payments.getInvoiceLink'),
		markPaid: operation('payments.markPaid'),
	},
	leads: { list: operation('leads.list') },
	promotions: {
		listCoupons: operation('promotions.listCoupons'),
		createCoupon: operation('promotions.createCoupon'),
		getCouponUsage: operation('promotions.getCouponUsage'),
		list: operation('promotions.list'),
		create: operation('promotions.create'),
		get: operation('promotions.get'),
		createCoupons: operation('promotions.createCoupons'),
	},
	affiliates: {
		list: operation('affiliates.list'),
		listLeads: operation('affiliates.listLeads'),
		listCustomers: operation('affiliates.listCustomers'),
		listPayments: operation('affiliates.listPayments'),
		listUpcomingPayouts: operation('affiliates.listUpcomingPayouts'),
		listDuePayouts: operation('affiliates.listDuePayouts'),
		listCompletedPayouts: operation('affiliates.listCompletedPayouts'),
		create: operation('affiliates.create'),
	},
	certificates: {
		reissue: operation('certificates.reissue'),
		remove: operation('certificates.remove'),
		revoke: operation('certificates.revoke'),
		list: operation('certificates.list'),
	},
	memory: {
		get: operation('memory.get'),
		remove: operation('memory.remove'),
		updateSection: operation('memory.updateSection'),
		setStatus: operation('memory.setStatus'),
	},
	events: { list: operation('events.list') },
	assessments: {
		listResponses: operation('assessments.listResponses'),
		review: operation('assessments.review'),
	},
	forms: { listResponses: operation('forms.listResponses') },
	jobs: { get: operation('jobs.get') },
	bulk: {
		addUsers: operation('bulk.addUsers'),
		enroll: operation('bulk.enroll'),
		unenroll: operation('bulk.unenroll'),
		completeProgress: operation('bulk.completeProgress'),
		resetProgress: operation('bulk.resetProgress'),
		addTags: operation('bulk.addTags'),
		removeTags: operation('bulk.removeTags'),
		editExpiration: operation('bulk.editExpiration'),
		addToGroup: operation('bulk.addToGroup'),
		removeFromGroup: operation('bulk.removeFromGroup'),
		addToSeatOffering: operation('bulk.addToSeatOffering'),
		removeFromSeatOffering: operation('bulk.removeFromSeatOffering'),
		occupySeat: operation('bulk.occupySeat'),
	},
	seats: {
		list: operation('seats.list'),
		create: operation('seats.create'),
		get: operation('seats.get'),
		update: operation('seats.update'),
		remove: operation('seats.remove'),
		listUsers: operation('seats.listUsers'),
		addUser: operation('seats.addUser'),
		removeUser: operation('seats.removeUser'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		listUsers: operation('groups.listUsers'),
		addUser: operation('groups.addUser'),
		removeUser: operation('groups.removeUser'),
	},
	roles: { list: operation('roles.list') },
	community: { listCollections: operation('community.listCollections') },
	spaces: {
		list: operation('spaces.list'),
		create: operation('spaces.create'),
		get: operation('spaces.get'),
		update: operation('spaces.update'),
		updateDetails: operation('spaces.updateDetails'),
		remove: operation('spaces.remove'),
		listUsers: operation('spaces.listUsers'),
		inviteUsers: operation('spaces.inviteUsers'),
		removeUser: operation('spaces.removeUser'),
	},
	posts: { list: operation('posts.list'), get: operation('posts.get') },
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		update: operation('notes.update'),
		remove: operation('notes.remove'),
	},
};
