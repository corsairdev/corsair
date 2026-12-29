import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { WaitwhileContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	waitwhileEndpointInputSchemas as inputs,
	waitwhileEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<WaitwhileContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Waitwhile ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Waitwhile ${id} answered in a shape this operation does not know, at ${where}.`
					: `Waitwhile accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	apiKeys: {
		get: operation('apiKeys.get'),
		delete: operation('apiKeys.delete'),
		list: operation('apiKeys.list'),
		create: operation('apiKeys.create'),
	},
	customers: {
		get: operation('customers.get'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
		export: operation('customers.export'),
		list: operation('customers.list'),
		create: operation('customers.create'),
		search: operation('customers.search'),
	},
	customerNotes: {
		update: operation('customerNotes.update'),
		delete: operation('customerNotes.delete'),
		list: operation('customerNotes.list'),
		create: operation('customerNotes.create'),
		get: operation('customerNotes.get'),
	},
	dataFields: {
		get: operation('dataFields.get'),
		update: operation('dataFields.update'),
		delete: operation('dataFields.delete'),
		listTree: operation('dataFields.listTree'),
		list: operation('dataFields.list'),
		create: operation('dataFields.create'),
		duplicate: operation('dataFields.duplicate'),
	},
	invites: {
		get: operation('invites.get'),
		delete: operation('invites.delete'),
		list: operation('invites.list'),
		create: operation('invites.create'),
		resend: operation('invites.resend'),
	},
	locations: {
		update: operation('locations.update'),
		delete: operation('locations.delete'),
		get: operation('locations.get'),
		list: operation('locations.list'),
		create: operation('locations.create'),
		setOpen: operation('locations.setOpen'),
		resetData: operation('locations.resetData'),
	},
	messageSettings: {
		get: operation('messageSettings.get'),
		set: operation('messageSettings.set'),
		delete: operation('messageSettings.delete'),
		list: operation('messageSettings.list'),
	},
	messageTexts: {
		get: operation('messageTexts.get'),
		set: operation('messageTexts.set'),
		delete: operation('messageTexts.delete'),
		getTranslation: operation('messageTexts.getTranslation'),
		setTranslation: operation('messageTexts.setTranslation'),
		deleteTranslation: operation('messageTexts.deleteTranslation'),
		list: operation('messageTexts.list'),
	},
	resources: {
		get: operation('resources.get'),
		update: operation('resources.update'),
		delete: operation('resources.delete'),
		listAvailability: operation('resources.listAvailability'),
		listTree: operation('resources.listTree'),
		list: operation('resources.list'),
		create: operation('resources.create'),
		setAway: operation('resources.setAway'),
		duplicate: operation('resources.duplicate'),
	},
	services: {
		get: operation('services.get'),
		update: operation('services.update'),
		delete: operation('services.delete'),
		listTree: operation('services.listTree'),
		list: operation('services.list'),
		create: operation('services.create'),
		duplicate: operation('services.duplicate'),
	},
	users: {
		get: operation('users.get'),
		update: operation('users.update'),
		delete: operation('users.delete'),
		search: operation('users.search'),
		list: operation('users.list'),
		create: operation('users.create'),
	},
	visits: {
		get: operation('visits.get'),
		getPublicId: operation('visits.getPublicId'),
		update: operation('visits.update'),
		annotate: operation('visits.annotate'),
		delete: operation('visits.delete'),
		export: operation('visits.export'),
		listFirstFreeDates: operation('visits.listFirstFreeDates'),
		listFirstFreeSlots: operation('visits.listFirstFreeSlots'),
		search: operation('visits.search'),
		listFreeSlots: operation('visits.listFreeSlots'),
		list: operation('visits.list'),
		create: operation('visits.create'),
		cancelMany: operation('visits.cancelMany'),
		copy: operation('visits.copy'),
		deleteMany: operation('visits.deleteMany'),
		expirePending: operation('visits.expirePending'),
		cancel: operation('visits.cancel'),
	},
	webhooks: {
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
	},
	analytics: {
		getVisits: operation('analytics.getVisits'),
		getVisitsByDate: operation('analytics.getVisitsByDate'),
	},
	locationStatus: {
		get: operation('locationStatus.get'),
		refresh: operation('locationStatus.refresh'),
		list: operation('locationStatus.list'),
		refreshCounters: operation('locationStatus.refreshCounters'),
	},
	messages: {
		get: operation('messages.get'),
		setRead: operation('messages.setRead'),
		list: operation('messages.list'),
	},
	sessions: {
		list: operation('sessions.list'),
		listAvailability: operation('sessions.listAvailability'),
	},
	audits: { list: operation('audits.list') },
};
