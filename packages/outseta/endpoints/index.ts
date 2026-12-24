import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OutsetaContext } from '../index';
import { routes } from './routes';
import {
	outsetaEndpointInputSchemas as inputs,
	outsetaEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['custom', 'filter']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OutsetaContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Outseta ' +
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
					? 'Invalid or empty Outseta ' + id + ' response.'
					: 'Outseta accepted ' +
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
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		remove: operation('tags.remove'),
	},
	customProperties: {
		list: operation('customProperties.list'),
		get: operation('customProperties.get'),
		create: operation('customProperties.create'),
		update: operation('customProperties.update'),
	},
	tickets: {
		list: operation('tickets.list'),
		get: operation('tickets.get'),
		create: operation('tickets.create'),
		createAndNotify: operation('tickets.createAndNotify'),
		update: operation('tickets.update'),
		replaceTags: operation('tickets.replaceTags'),
		remove: operation('tickets.remove'),
		reply: operation('tickets.reply'),
		addCustomerResponse: operation('tickets.addCustomerResponse'),
	},
	articles: {
		list: operation('articles.list'),
		get: operation('articles.get'),
		createDraft: operation('articles.createDraft'),
		publish: operation('articles.publish'),
		listCategories: operation('articles.listCategories'),
		listTags: operation('articles.listTags'),
		addTags: operation('articles.addTags'),
		replaceTags: operation('articles.replaceTags'),
		removeTag: operation('articles.removeTag'),
	},
	segments: {
		listTags: operation('segments.listTags'),
		addTags: operation('segments.addTags'),
		replaceTags: operation('segments.replaceTags'),
		removeTag: operation('segments.removeTag'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
		create: operation('templates.create'),
		update: operation('templates.update'),
		remove: operation('templates.remove'),
		send: operation('templates.send'),
		listSentEmails: operation('templates.listSentEmails'),
		listSentEmailsByTemplate: operation('templates.listSentEmailsByTemplate'),
		listTransactionalSettings: operation('templates.listTransactionalSettings'),
		updateTransactionalSettings: operation(
			'templates.updateTransactionalSettings',
		),
		listTags: operation('templates.listTags'),
		addTags: operation('templates.addTags'),
		replaceTags: operation('templates.replaceTags'),
		removeTag: operation('templates.removeTag'),
	},
	drips: {
		list: operation('drips.list'),
		get: operation('drips.get'),
		create: operation('drips.create'),
		update: operation('drips.update'),
		remove: operation('drips.remove'),
		getMessage: operation('drips.getMessage'),
		addMessage: operation('drips.addMessage'),
		updateMessage: operation('drips.updateMessage'),
		removeMessage: operation('drips.removeMessage'),
		sendTest: operation('drips.sendTest'),
	},
	broadcasts: {
		list: operation('broadcasts.list'),
		get: operation('broadcasts.get'),
		create: operation('broadcasts.create'),
		updateContent: operation('broadcasts.updateContent'),
		update: operation('broadcasts.update'),
		unschedule: operation('broadcasts.unschedule'),
		archive: operation('broadcasts.archive'),
		unarchive: operation('broadcasts.unarchive'),
		remove: operation('broadcasts.remove'),
		sendTest: operation('broadcasts.sendTest'),
		listTags: operation('broadcasts.listTags'),
		addTags: operation('broadcasts.addTags'),
		replaceTags: operation('broadcasts.replaceTags'),
		removeTag: operation('broadcasts.removeTag'),
	},
	emailLists: {
		list: operation('emailLists.list'),
		get: operation('emailLists.get'),
		create: operation('emailLists.create'),
		update: operation('emailLists.update'),
		remove: operation('emailLists.remove'),
		listSubscribers: operation('emailLists.listSubscribers'),
		addSubscriber: operation('emailLists.addSubscriber'),
		removeSubscriber: operation('emailLists.removeSubscriber'),
	},
	deals: {
		list: operation('deals.list'),
		get: operation('deals.get'),
		create: operation('deals.create'),
		update: operation('deals.update'),
		remove: operation('deals.remove'),
	},
	registrations: { create: operation('registrations.create') },
	accounts: {
		list: operation('accounts.list'),
		get: operation('accounts.get'),
		create: operation('accounts.create'),
		update: operation('accounts.update'),
		remove: operation('accounts.remove'),
		addPerson: operation('accounts.addPerson'),
		updatePerson: operation('accounts.updatePerson'),
		removePerson: operation('accounts.removePerson'),
		cancel: operation('accounts.cancel'),
		removeCancellation: operation('accounts.removeCancellation'),
		extendTrial: operation('accounts.extendTrial'),
		extendRenewal: operation('accounts.extendRenewal'),
		sendConfirmationEmail: operation('accounts.sendConfirmationEmail'),
		expireSubscription: operation('accounts.expireSubscription'),
	},
	people: {
		list: operation('people.list'),
		get: operation('people.get'),
		create: operation('people.create'),
		update: operation('people.update'),
		updateEmail: operation('people.updateEmail'),
		remove: operation('people.remove'),
		setTemporaryPassword: operation('people.setTemporaryPassword'),
		sendPasswordReset: operation('people.sendPasswordReset'),
		sendMagicLink: operation('people.sendMagicLink'),
	},
	activities: {
		list: operation('activities.list'),
		create: operation('activities.create'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		createFirst: operation('subscriptions.createFirst'),
		previewCharge: operation('subscriptions.previewCharge'),
		previewChange: operation('subscriptions.previewChange'),
		change: operation('subscriptions.change'),
		remove: operation('subscriptions.remove'),
		addDiscount: operation('subscriptions.addDiscount'),
		removeDiscount: operation('subscriptions.removeDiscount'),
		requireUpgrade: operation('subscriptions.requireUpgrade'),
	},
	subscriptionAddOns: {
		list: operation('subscriptionAddOns.list'),
		get: operation('subscriptionAddOns.get'),
		preview: operation('subscriptionAddOns.preview'),
		create: operation('subscriptionAddOns.create'),
		requireUpgrade: operation('subscriptionAddOns.requireUpgrade'),
		end: operation('subscriptionAddOns.end'),
		expire: operation('subscriptionAddOns.expire'),
	},
	usage: { create: operation('usage.create') },
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		create: operation('invoices.create'),
		update: operation('invoices.update'),
		remove: operation('invoices.remove'),
		getPdf: operation('invoices.getPdf'),
		send: operation('invoices.send'),
		sendReceipt: operation('invoices.sendReceipt'),
		charge: operation('invoices.charge'),
	},
	payments: {
		list: operation('payments.list'),
		record: operation('payments.record'),
	},
	plans: {
		list: operation('plans.list'),
		get: operation('plans.get'),
		create: operation('plans.create'),
		update: operation('plans.update'),
		remove: operation('plans.remove'),
		listAddOns: operation('plans.listAddOns'),
	},
	planFamilies: {
		list: operation('planFamilies.list'),
		get: operation('planFamilies.get'),
		create: operation('planFamilies.create'),
		update: operation('planFamilies.update'),
		remove: operation('planFamilies.remove'),
	},
	discounts: {
		list: operation('discounts.list'),
		get: operation('discounts.get'),
		check: operation('discounts.check'),
		create: operation('discounts.create'),
		update: operation('discounts.update'),
		remove: operation('discounts.remove'),
		listRedemptions: operation('discounts.listRedemptions'),
	},
	stripeSubscriptions: {
		list: operation('stripeSubscriptions.list'),
		create: operation('stripeSubscriptions.create'),
		previewChange: operation('stripeSubscriptions.previewChange'),
		change: operation('stripeSubscriptions.change'),
		cancel: operation('stripeSubscriptions.cancel'),
		uncancel: operation('stripeSubscriptions.uncancel'),
		pause: operation('stripeSubscriptions.pause'),
		resume: operation('stripeSubscriptions.resume'),
		start: operation('stripeSubscriptions.start'),
		extend: operation('stripeSubscriptions.extend'),
		releaseSchedule: operation('stripeSubscriptions.releaseSchedule'),
		sync: operation('stripeSubscriptions.sync'),
	},
	stripeInvoices: {
		list: operation('stripeInvoices.list'),
		get: operation('stripeInvoices.get'),
		create: operation('stripeInvoices.create'),
		getPdfLink: operation('stripeInvoices.getPdfLink'),
		changeStatus: operation('stripeInvoices.changeStatus'),
		issueCredit: operation('stripeInvoices.issueCredit'),
		send: operation('stripeInvoices.send'),
		sync: operation('stripeInvoices.sync'),
		listLineItems: operation('stripeInvoices.listLineItems'),
		endLineItemAccess: operation('stripeInvoices.endLineItemAccess'),
	},
	stripePaymentMethods: {
		list: operation('stripePaymentMethods.list'),
		get: operation('stripePaymentMethods.get'),
	},
	stripePrices: {
		list: operation('stripePrices.list'),
		get: operation('stripePrices.get'),
	},
	stripeProducts: {
		list: operation('stripeProducts.list'),
		get: operation('stripeProducts.get'),
		create: operation('stripeProducts.create'),
		update: operation('stripeProducts.update'),
		sync: operation('stripeProducts.sync'),
		syncAll: operation('stripeProducts.syncAll'),
	},
	stripeProductFamilies: {
		list: operation('stripeProductFamilies.list'),
		get: operation('stripeProductFamilies.get'),
		create: operation('stripeProductFamilies.create'),
		update: operation('stripeProductFamilies.update'),
		remove: operation('stripeProductFamilies.remove'),
	},
	stripeCoupons: {
		list: operation('stripeCoupons.list'),
		get: operation('stripeCoupons.get'),
		create: operation('stripeCoupons.create'),
		remove: operation('stripeCoupons.remove'),
		listRedemptions: operation('stripeCoupons.listRedemptions'),
		sync: operation('stripeCoupons.sync'),
		syncAll: operation('stripeCoupons.syncAll'),
	},
	stripePromotionCodes: {
		list: operation('stripePromotionCodes.list'),
		get: operation('stripePromotionCodes.get'),
		find: operation('stripePromotionCodes.find'),
		create: operation('stripePromotionCodes.create'),
		end: operation('stripePromotionCodes.end'),
	},
};
