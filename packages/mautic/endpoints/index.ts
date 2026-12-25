import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import type { Args } from '../client';
import { send } from '../client';
import type { MauticContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	mauticEndpointInputSchemas as inputs,
	mauticEndpointOutputSchemas as outputs,
} from './types';

export type OperationId = keyof typeof routes;
type Input<K extends OperationId> = z.input<(typeof inputs)[K]>;
type Output<K extends OperationId> = z.output<(typeof outputs)[K]>;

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

/** A 401 means Mautic did nothing. Corsair signs in again for a read, so a change does it here, once. */
async function authorized(
	ctx: MauticContext & { _refreshAuth?: () => Promise<string> },
	id: OperationId,
	args: Args,
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		const refused = error instanceof ApiError && error.status === 401;
		if (!refused || !ctx._refreshAuth || routes[id].riskLevel === 'read')
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends OperationId>(
	id: K,
): CorsairEndpoint<MauticContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid Mautic ${id} input at ${where}`);
		}
		// Every input schema is an object, which TypeScript can't see through the indexed union.
		const reply = await authorized(ctx, id, input.data as Args);
		const output = outputs[id].safeParse(reply);
		if (!output.success) {
			const route: Route = routes[id];
			const field =
				nameOf(outputs[id], output.error.issues[0]?.path) || 'the top level';
			throw new Error(
				route.riskLevel === 'read'
					? `Mautic ${id} sent a reply this plugin does not recognise at ${field}.`
					: `Mautic ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
			);
		}
		// This ID picked the schema that just validated the value.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as OperationId[];

export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as {
	[K in OperationId]: Pick<(typeof routes)[K], 'description' | 'riskLevel'>;
};

export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as {
	[K in OperationId]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
	};
};

export const endpoints = {
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
		updateAndMerge: operation('contacts.updateAndMerge'),
		createMany: operation('contacts.createMany'),
		updateMany: operation('contacts.updateMany'),
		deleteMany: operation('contacts.deleteMany'),
		stopMessages: operation('contacts.stopMessages'),
		allowMessages: operation('contacts.allowMessages'),
		changePoints: operation('contacts.changePoints'),
		changeGroupPoints: operation('contacts.changeGroupPoints'),
		listGroupPoints: operation('contacts.listGroupPoints'),
		getGroupPoints: operation('contacts.getGroupPoints'),
		listNotes: operation('contacts.listNotes'),
		listSegments: operation('contacts.listSegments'),
		listCampaigns: operation('contacts.listCampaigns'),
		listCompanies: operation('contacts.listCompanies'),
		listDevices: operation('contacts.listDevices'),
		listActivity: operation('contacts.listActivity'),
		listAllActivity: operation('contacts.listAllActivity'),
		listOwners: operation('contacts.listOwners'),
		listFields: operation('contacts.listFields'),
		listAvailableSegments: operation('contacts.listAvailableSegments'),
		addUtmTags: operation('contacts.addUtmTags'),
		removeUtmTags: operation('contacts.removeUtmTags'),
	},
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		create: operation('companies.create'),
		update: operation('companies.update'),
		delete: operation('companies.delete'),
		addContact: operation('companies.addContact'),
		removeContact: operation('companies.removeContact'),
	},
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
		create: operation('segments.create'),
		update: operation('segments.update'),
		delete: operation('segments.delete'),
		addContact: operation('segments.addContact'),
		addContacts: operation('segments.addContacts'),
		removeContact: operation('segments.removeContact'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		create: operation('campaigns.create'),
		update: operation('campaigns.update'),
		delete: operation('campaigns.delete'),
		listContacts: operation('campaigns.listContacts'),
		export: operation('campaigns.export'),
		import: operation('campaigns.import'),
		addContact: operation('campaigns.addContact'),
		removeContact: operation('campaigns.removeContact'),
	},
	campaignEvents: {
		list: operation('campaignEvents.list'),
		get: operation('campaignEvents.get'),
		listForContact: operation('campaignEvents.listForContact'),
		listForContactInCampaign: operation(
			'campaignEvents.listForContactInCampaign',
		),
		reschedule: operation('campaignEvents.reschedule'),
	},
	emails: {
		list: operation('emails.list'),
		get: operation('emails.get'),
		create: operation('emails.create'),
		update: operation('emails.update'),
		delete: operation('emails.delete'),
		send: operation('emails.send'),
		sendToContact: operation('emails.sendToContact'),
		logReply: operation('emails.logReply'),
	},
	textMessages: {
		list: operation('textMessages.list'),
		get: operation('textMessages.get'),
		create: operation('textMessages.create'),
		update: operation('textMessages.update'),
		delete: operation('textMessages.delete'),
		send: operation('textMessages.send'),
	},
	notifications: {
		list: operation('notifications.list'),
		get: operation('notifications.get'),
		create: operation('notifications.create'),
		update: operation('notifications.update'),
		delete: operation('notifications.delete'),
	},
	tweets: {
		list: operation('tweets.list'),
		get: operation('tweets.get'),
		create: operation('tweets.create'),
		update: operation('tweets.update'),
		delete: operation('tweets.delete'),
	},
	marketingMessages: {
		list: operation('marketingMessages.list'),
		get: operation('marketingMessages.get'),
		create: operation('marketingMessages.create'),
		update: operation('marketingMessages.update'),
		delete: operation('marketingMessages.delete'),
	},
	dynamicContent: {
		list: operation('dynamicContent.list'),
		get: operation('dynamicContent.get'),
		create: operation('dynamicContent.create'),
		update: operation('dynamicContent.update'),
		delete: operation('dynamicContent.delete'),
	},
	pages: {
		list: operation('pages.list'),
		get: operation('pages.get'),
		create: operation('pages.create'),
		update: operation('pages.update'),
		delete: operation('pages.delete'),
	},
	focusItems: {
		list: operation('focusItems.list'),
		get: operation('focusItems.get'),
		create: operation('focusItems.create'),
		update: operation('focusItems.update'),
		delete: operation('focusItems.delete'),
		getScript: operation('focusItems.getScript'),
	},
	forms: {
		list: operation('forms.list'),
		get: operation('forms.get'),
		create: operation('forms.create'),
		update: operation('forms.update'),
		delete: operation('forms.delete'),
		listSubmissions: operation('forms.listSubmissions'),
		getSubmission: operation('forms.getSubmission'),
		listContactSubmissions: operation('forms.listContactSubmissions'),
		deleteFields: operation('forms.deleteFields'),
		deleteActions: operation('forms.deleteActions'),
	},
	assets: {
		list: operation('assets.list'),
		get: operation('assets.get'),
		create: operation('assets.create'),
		update: operation('assets.update'),
		delete: operation('assets.delete'),
	},
	files: {
		list: operation('files.list'),
		upload: operation('files.upload'),
		delete: operation('files.delete'),
	},
	themes: {
		list: operation('themes.list'),
		download: operation('themes.download'),
		install: operation('themes.install'),
		delete: operation('themes.delete'),
	},
	notes: {
		list: operation('notes.list'),
		get: operation('notes.get'),
		create: operation('notes.create'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
	},
	stages: {
		list: operation('stages.list'),
		get: operation('stages.get'),
		create: operation('stages.create'),
		update: operation('stages.update'),
		delete: operation('stages.delete'),
		addContact: operation('stages.addContact'),
		removeContact: operation('stages.removeContact'),
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
		create: operation('categories.create'),
		update: operation('categories.update'),
		delete: operation('categories.delete'),
	},
	devices: {
		list: operation('devices.list'),
		get: operation('devices.get'),
		create: operation('devices.create'),
		update: operation('devices.update'),
		delete: operation('devices.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
	},
	pointActions: {
		list: operation('pointActions.list'),
		get: operation('pointActions.get'),
		create: operation('pointActions.create'),
		update: operation('pointActions.update'),
		delete: operation('pointActions.delete'),
		listTypes: operation('pointActions.listTypes'),
	},
	pointTriggers: {
		list: operation('pointTriggers.list'),
		get: operation('pointTriggers.get'),
		create: operation('pointTriggers.create'),
		update: operation('pointTriggers.update'),
		delete: operation('pointTriggers.delete'),
		listEventTypes: operation('pointTriggers.listEventTypes'),
	},
	pointGroups: {
		list: operation('pointGroups.list'),
		get: operation('pointGroups.get'),
		create: operation('pointGroups.create'),
		update: operation('pointGroups.update'),
		delete: operation('pointGroups.delete'),
	},
	pointInsights: {
		list: operation('pointInsights.list'),
		get: operation('pointInsights.get'),
		create: operation('pointInsights.create'),
		update: operation('pointInsights.update'),
		delete: operation('pointInsights.delete'),
	},
	reports: {
		list: operation('reports.list'),
		create: operation('reports.create'),
		update: operation('reports.update'),
		delete: operation('reports.delete'),
		run: operation('reports.run'),
	},
	stats: {
		listTables: operation('stats.listTables'),
		get: operation('stats.get'),
	},
	dashboard: {
		listWidgets: operation('dashboard.listWidgets'),
		get: operation('dashboard.get'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		update: operation('users.update'),
		delete: operation('users.delete'),
		me: operation('users.me'),
		listRoles: operation('users.listRoles'),
		checkPermissions: operation('users.checkPermissions'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		create: operation('roles.create'),
		update: operation('roles.update'),
		delete: operation('roles.delete'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		listTriggers: operation('webhooks.listTriggers'),
	},
};
