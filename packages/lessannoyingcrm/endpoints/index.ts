import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { LessAnnoyingCRMContext } from '../index';
import { routes } from './routes';
import {
	lessannoyingcrmEndpointInputSchemas as inputs,
	lessannoyingcrmEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Corsair renews a refused sign-in for reads. A 401 means nothing ran, so a change is sent once more here.
async function authorized(
	ctx: LessAnnoyingCRMContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LessAnnoyingCRMContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid LessAnnoyingCRM ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Less Annoying CRM ' + id + ' response.'
					: 'Less Annoying CRM ' +
							id +
							': Less Annoying CRM accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	contacts: {
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
		get: operation('contacts.get'),
		getMany: operation('contacts.getMany'),
		search: operation('contacts.search'),
	},
	emails: {
		log: operation('emails.log'),
		get: operation('emails.get'),
		list: operation('emails.list'),
		listForContact: operation('emails.listForContact'),
		delete: operation('emails.delete'),
	},
	events: {
		create: operation('events.create'),
		update: operation('events.update'),
		delete: operation('events.delete'),
		get: operation('events.get'),
		list: operation('events.list'),
		listForContact: operation('events.listForContact'),
	},
	files: {
		get: operation('files.get'),
		listForContact: operation('files.listForContact'),
		upload: operation('files.upload'),
		download: operation('files.download'),
	},
	groups: {
		addContact: operation('groups.addContact'),
		removeContact: operation('groups.removeContact'),
		listForContact: operation('groups.listForContact'),
		listContacts: operation('groups.listContacts'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		get: operation('groups.get'),
		list: operation('groups.list'),
		share: operation('groups.share'),
	},
	notes: {
		create: operation('notes.create'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
		get: operation('notes.get'),
		list: operation('notes.list'),
		listForContact: operation('notes.listForContact'),
	},
	pipelineItems: {
		create: operation('pipelineItems.create'),
		update: operation('pipelineItems.update'),
		delete: operation('pipelineItems.delete'),
		deleteMany: operation('pipelineItems.deleteMany'),
		get: operation('pipelineItems.get'),
		search: operation('pipelineItems.search'),
		listForContact: operation('pipelineItems.listForContact'),
		createAndRunAutomation: operation('pipelineItems.createAndRunAutomation'),
		updateAndRunAutomation: operation('pipelineItems.updateAndRunAutomation'),
	},
	relationships: {
		create: operation('relationships.create'),
		update: operation('relationships.update'),
		delete: operation('relationships.delete'),
		get: operation('relationships.get'),
		listForContact: operation('relationships.listForContact'),
	},
	tasks: {
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		get: operation('tasks.get'),
		list: operation('tasks.list'),
		listForContact: operation('tasks.listForContact'),
	},
	calendars: { list: operation('calendars.list') },
	customFields: {
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
		get: operation('customFields.get'),
		list: operation('customFields.list'),
		replaceOptions: operation('customFields.replaceOptions'),
	},
	pipelineStatuses: {
		create: operation('pipelineStatuses.create'),
		update: operation('pipelineStatuses.update'),
		delete: operation('pipelineStatuses.delete'),
		list: operation('pipelineStatuses.list'),
	},
	pipelines: {
		create: operation('pipelines.create'),
		update: operation('pipelines.update'),
		delete: operation('pipelines.delete'),
		get: operation('pipelines.get'),
		list: operation('pipelines.list'),
		share: operation('pipelines.share'),
	},
	teams: {
		create: operation('teams.create'),
		update: operation('teams.update'),
		delete: operation('teams.delete'),
		get: operation('teams.get'),
		list: operation('teams.list'),
	},
	users: { current: operation('users.current'), list: operation('users.list') },
	webhookSubscriptions: {
		create: operation('webhookSubscriptions.create'),
		get: operation('webhookSubscriptions.get'),
		list: operation('webhookSubscriptions.list'),
		delete: operation('webhookSubscriptions.delete'),
	},
} as const;
