import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SystemeioContext } from '../index';
import { routes } from './routes';
import {
	systemeioEndpointInputSchemas as inputs,
	systemeioEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** The parts of a schema that lead to a field. */
type Node = {
	shape?: Record<string, Node>;
	element?: Node;
	unwrap?: () => Node;
};

/** Names a field as far as the schema declares it. The keys of a free-form record can be personal. */
function nameOf(schema: object, path: PropertyKey[] = []) {
	const names: PropertyKey[] = [];
	let node: Node | undefined = schema;
	for (const part of path) {
		while (node?.unwrap && !node.element) node = node.unwrap();
		node =
			typeof part === 'number' ? node?.element : node?.shape?.[String(part)];
		if (!node) break;
		names.push(part);
	}
	return names.join('.');
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SystemeioContext, Input<K>, Output<K>> {
	const { riskLevel, empty } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Systemeio ' +
					id +
					' input at ' +
					(nameOf(inputs[id], input.error.issues[0]?.path) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success) {
			// The change is made, and this call has nothing to tell.
			if (empty) return null as Output<K>;
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Systemeio ' + id + ' response.'
					: 'Systemeio ' +
							id +
							': the service made the change, but its reply was unexpected. Check the outcome before retrying.',
			);
		}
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
	rules: {
		list: operation('rules.list'),
		create: operation('rules.create'),
		get: operation('rules.get'),
		delete: operation('rules.delete'),
		update: operation('rules.update'),
	},
	bookings: { list: operation('bookings.list') },
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		delete: operation('events.delete'),
		update: operation('events.update'),
		editDetails: operation('events.editDetails'),
	},
	availability: {
		get: operation('availability.get'),
		create: operation('availability.create'),
		update: operation('availability.update'),
	},
	communities: {
		list: operation('communities.list'),
		create: operation('communities.create'),
		get: operation('communities.get'),
		delete: operation('communities.delete'),
		update: operation('communities.update'),
		editDetails: operation('communities.editDetails'),
	},
	memberships: {
		create: operation('memberships.create'),
		list: operation('memberships.list'),
		delete: operation('memberships.delete'),
	},
	topics: {
		list: operation('topics.list'),
		create: operation('topics.create'),
		get: operation('topics.get'),
		delete: operation('topics.delete'),
		update: operation('topics.update'),
	},
	posts: {
		list: operation('posts.list'),
		create: operation('posts.create'),
		get: operation('posts.get'),
		delete: operation('posts.delete'),
		update: operation('posts.update'),
		pin: operation('posts.pin'),
		unpin: operation('posts.unpin'),
		publish: operation('posts.publish'),
	},
	attachments: {
		create: operation('attachments.create'),
		delete: operation('attachments.delete'),
		update: operation('attachments.update'),
		list: operation('attachments.list'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		delete: operation('contacts.delete'),
		update: operation('contacts.update'),
		addTag: operation('contacts.addTag'),
		removeTag: operation('contacts.removeTag'),
	},
	contactFields: {
		list: operation('contactFields.list'),
		create: operation('contactFields.create'),
		delete: operation('contactFields.delete'),
		update: operation('contactFields.update'),
	},
	domains: { list: operation('domains.list') },
	files: { list: operation('files.list') },
	funnelSteps: {
		get: operation('funnelSteps.get'),
		list: operation('funnelSteps.list'),
		create: operation('funnelSteps.create'),
		listAll: operation('funnelSteps.listAll'),
		move: operation('funnelSteps.move'),
	},
	funnels: {
		list: operation('funnels.list'),
		create: operation('funnels.create'),
		get: operation('funnels.get'),
	},
	guides: {
		funnels: operation('guides.funnels'),
		emailTemplate: operation('guides.emailTemplate'),
		emailHtml: operation('guides.emailHtml'),
		emailSchema: operation('guides.emailSchema'),
		themeSchema: operation('guides.themeSchema'),
		pageContent: operation('guides.pageContent'),
		pageEditing: operation('guides.pageEditing'),
		pageSchema: operation('guides.pageSchema'),
		pageTemplate: operation('guides.pageTemplate'),
		payment: operation('guides.payment'),
		courses: operation('guides.courses'),
	},
	newsletters: {
		list: operation('newsletters.list'),
		create: operation('newsletters.create'),
		get: operation('newsletters.get'),
		update: operation('newsletters.update'),
		delete: operation('newsletters.delete'),
		getExcludedTags: operation('newsletters.getExcludedTags'),
		replaceExcludedTags: operation('newsletters.replaceExcludedTags'),
		getIncludedTags: operation('newsletters.getIncludedTags'),
		replaceIncludedTags: operation('newsletters.replaceIncludedTags'),
		getSchedule: operation('newsletters.getSchedule'),
		schedule: operation('newsletters.schedule'),
		send: operation('newsletters.send'),
		sendTest: operation('newsletters.sendTest'),
		statistics: operation('newsletters.statistics'),
		listStatistics: operation('newsletters.listStatistics'),
		summary: operation('newsletters.summary'),
		recipients: operation('newsletters.recipients'),
	},
	campaignSteps: {
		get: operation('campaignSteps.get'),
		delete: operation('campaignSteps.delete'),
		update: operation('campaignSteps.update'),
		editDetails: operation('campaignSteps.editDetails'),
		list: operation('campaignSteps.list'),
		create: operation('campaignSteps.create'),
		sendTest: operation('campaignSteps.sendTest'),
		statistics: operation('campaignSteps.statistics'),
		listStatistics: operation('campaignSteps.listStatistics'),
		summary: operation('campaignSteps.summary'),
		recipients: operation('campaignSteps.recipients'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		get: operation('campaigns.get'),
		delete: operation('campaigns.delete'),
		update: operation('campaigns.update'),
	},
	automationEmails: {
		list: operation('automationEmails.list'),
		create: operation('automationEmails.create'),
		get: operation('automationEmails.get'),
		update: operation('automationEmails.update'),
		statistics: operation('automationEmails.statistics'),
		listStatistics: operation('automationEmails.listStatistics'),
		summary: operation('automationEmails.summary'),
		recipients: operation('automationEmails.recipients'),
	},
	addressedEmails: {
		list: operation('addressedEmails.list'),
		create: operation('addressedEmails.create'),
		get: operation('addressedEmails.get'),
		update: operation('addressedEmails.update'),
	},
	pages: {
		replaceContent: operation('pages.replaceContent'),
		previewTemplate: operation('pages.previewTemplate'),
		applyTemplate: operation('pages.applyTemplate'),
	},
	coupons: {
		list: operation('coupons.list'),
		create: operation('coupons.create'),
		get: operation('coupons.get'),
		delete: operation('coupons.delete'),
		update: operation('coupons.update'),
		editDetails: operation('coupons.editDetails'),
	},
	pricePlans: {
		list: operation('pricePlans.list'),
		create: operation('pricePlans.create'),
		get: operation('pricePlans.get'),
		delete: operation('pricePlans.delete'),
		update: operation('pricePlans.update'),
	},
	digitalProducts: {
		list: operation('digitalProducts.list'),
		create: operation('digitalProducts.create'),
		get: operation('digitalProducts.get'),
		delete: operation('digitalProducts.delete'),
		update: operation('digitalProducts.update'),
		editDetails: operation('digitalProducts.editDetails'),
	},
	offers: {
		create: operation('offers.create'),
		get: operation('offers.get'),
		update: operation('offers.update'),
	},
	physicalProducts: {
		list: operation('physicalProducts.list'),
		create: operation('physicalProducts.create'),
		get: operation('physicalProducts.get'),
		delete: operation('physicalProducts.delete'),
		update: operation('physicalProducts.update'),
		editDetails: operation('physicalProducts.editDetails'),
	},
	saleSettings: {
		listMethods: operation('saleSettings.listMethods'),
		get: operation('saleSettings.get'),
		update: operation('saleSettings.update'),
	},
	smsTemplates: {
		list: operation('smsTemplates.list'),
		create: operation('smsTemplates.create'),
		get: operation('smsTemplates.get'),
		delete: operation('smsTemplates.delete'),
		update: operation('smsTemplates.update'),
	},
	sms: {
		listServices: operation('sms.listServices'),
		listNumbers: operation('sms.listNumbers'),
		getAccount: operation('sms.getAccount'),
	},
	courses: {
		list: operation('courses.list'),
		listThemes: operation('courses.listThemes'),
		get: operation('courses.get'),
		delete: operation('courses.delete'),
		update: operation('courses.update'),
		editDetails: operation('courses.editDetails'),
		createClassic: operation('courses.createClassic'),
		listModulesWithLectures: operation('courses.listModulesWithLectures'),
		activate: operation('courses.activate'),
		deactivate: operation('courses.deactivate'),
	},
	enrollments: {
		create: operation('enrollments.create'),
		list: operation('enrollments.list'),
		delete: operation('enrollments.delete'),
	},
	modules: {
		list: operation('modules.list'),
		get: operation('modules.get'),
		delete: operation('modules.delete'),
		update: operation('modules.update'),
		create: operation('modules.create'),
	},
	lectures: {
		get: operation('lectures.get'),
		delete: operation('lectures.delete'),
		update: operation('lectures.update'),
		editDetails: operation('lectures.editDetails'),
		activate: operation('lectures.activate'),
		deactivate: operation('lectures.deactivate'),
		createClassic: operation('lectures.createClassic'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		cancel: operation('subscriptions.cancel'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		rename: operation('tags.rename'),
		delete: operation('tags.delete'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		delete: operation('webhooks.delete'),
		update: operation('webhooks.update'),
	},
	workflowSteps: {
		replace: operation('workflowSteps.replace'),
		delete: operation('workflowSteps.delete'),
		list: operation('workflowSteps.list'),
		create: operation('workflowSteps.create'),
	},
	workspace: { listMembers: operation('workspace.listMembers') },
};
