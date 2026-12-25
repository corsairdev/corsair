import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ContentsnareContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	contentsnareEndpointInputSchemas as inputs,
	contentsnareEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<ContentsnareContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Content Snare ' +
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
					? 'Invalid or empty Content Snare ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Content Snare accepted ' +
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

export const endpoints = {
	account: { get: operation('account.get') },
	requests: {
		list: operation('requests.list'),
		get: operation('requests.get'),
		getPage: operation('requests.getPage'),
		create: operation('requests.create'),
		duplicate: operation('requests.duplicate'),
		update: operation('requests.update'),
		setOwner: operation('requests.setOwner'),
		setSchedule: operation('requests.setSchedule'),
		setClients: operation('requests.setClients'),
		setLinkAccess: operation('requests.setLinkAccess'),
		publish: operation('requests.publish'),
		unpublish: operation('requests.unpublish'),
		complete: operation('requests.complete'),
		archive: operation('requests.archive'),
		delete: operation('requests.delete'),
		addPage: operation('requests.addPage'),
		addSection: operation('requests.addSection'),
		runIntegrations: operation('requests.runIntegrations'),
	},
	review: {
		approveRequest: operation('review.approveRequest'),
		submitRequest: operation('review.submitRequest'),
		approvePage: operation('review.approvePage'),
		submitPage: operation('review.submitPage'),
		approveSection: operation('review.approveSection'),
		submitSection: operation('review.submitSection'),
		setFieldStatus: operation('review.setFieldStatus'),
	},
	requestFields: {
		create: operation('requestFields.create'),
		update: operation('requestFields.update'),
		changeOptions: operation('requestFields.changeOptions'),
		setAccess: operation('requestFields.setAccess'),
		setAnswers: operation('requestFields.setAnswers'),
		delete: operation('requestFields.delete'),
	},
	requestColumns: {
		create: operation('requestColumns.create'),
		update: operation('requestColumns.update'),
		changeOptions: operation('requestColumns.changeOptions'),
		delete: operation('requestColumns.delete'),
	},
	requestTemplateFields: {
		create: operation('requestTemplateFields.create'),
		update: operation('requestTemplateFields.update'),
		changeOptions: operation('requestTemplateFields.changeOptions'),
		setAccess: operation('requestTemplateFields.setAccess'),
		setAnswers: operation('requestTemplateFields.setAnswers'),
		delete: operation('requestTemplateFields.delete'),
	},
	requestTemplateColumns: {
		create: operation('requestTemplateColumns.create'),
		update: operation('requestTemplateColumns.update'),
		changeOptions: operation('requestTemplateColumns.changeOptions'),
		delete: operation('requestTemplateColumns.delete'),
	},
	pageTemplateFields: {
		create: operation('pageTemplateFields.create'),
		update: operation('pageTemplateFields.update'),
		changeOptions: operation('pageTemplateFields.changeOptions'),
		setAccess: operation('pageTemplateFields.setAccess'),
		setAnswers: operation('pageTemplateFields.setAnswers'),
		delete: operation('pageTemplateFields.delete'),
	},
	pageTemplateColumns: {
		create: operation('pageTemplateColumns.create'),
		update: operation('pageTemplateColumns.update'),
		changeOptions: operation('pageTemplateColumns.changeOptions'),
		delete: operation('pageTemplateColumns.delete'),
	},
	sectionTemplateFields: {
		create: operation('sectionTemplateFields.create'),
		update: operation('sectionTemplateFields.update'),
		changeOptions: operation('sectionTemplateFields.changeOptions'),
		setAccess: operation('sectionTemplateFields.setAccess'),
		setAnswers: operation('sectionTemplateFields.setAnswers'),
		delete: operation('sectionTemplateFields.delete'),
	},
	sectionTemplateColumns: {
		create: operation('sectionTemplateColumns.create'),
		update: operation('sectionTemplateColumns.update'),
		changeOptions: operation('sectionTemplateColumns.changeOptions'),
		delete: operation('sectionTemplateColumns.delete'),
	},
	comments: {
		list: operation('comments.list'),
		listUnread: operation('comments.listUnread'),
		reply: operation('comments.reply'),
		addNote: operation('comments.addNote'),
		markRead: operation('comments.markRead'),
		markAllRead: operation('comments.markAllRead'),
	},
	clients: {
		list: operation('clients.list'),
		get: operation('clients.get'),
		create: operation('clients.create'),
		update: operation('clients.update'),
		setCompanies: operation('clients.setCompanies'),
		changeEmail: operation('clients.changeEmail'),
		delete: operation('clients.delete'),
	},
	clientCompanies: { list: operation('clientCompanies.list') },
	requestTemplates: {
		list: operation('requestTemplates.list'),
		get: operation('requestTemplates.get'),
		create: operation('requestTemplates.create'),
		share: operation('requestTemplates.share'),
	},
	pageTemplates: {
		list: operation('pageTemplates.list'),
		get: operation('pageTemplates.get'),
	},
	sectionTemplates: {
		list: operation('sectionTemplates.list'),
		get: operation('sectionTemplates.get'),
	},
	communicationSchedules: { list: operation('communicationSchedules.list') },
	folders: { list: operation('folders.list') },
	boardColumns: { list: operation('boardColumns.list') },
	activities: { list: operation('activities.list') },
	teamMembers: {
		list: operation('teamMembers.list'),
		get: operation('teamMembers.get'),
		invite: operation('teamMembers.invite'),
		update: operation('teamMembers.update'),
		delete: operation('teamMembers.delete'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		getExamples: operation('webhooks.getExamples'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
