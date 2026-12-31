import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { PhoneburnerContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	phoneburnerEndpointInputSchemas as inputs,
	phoneburnerEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<PhoneburnerContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid PhoneBurner ' +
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
					? 'Invalid or empty PhoneBurner ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'PhoneBurner accepted ' +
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
	members: {
		getCurrent: operation('members.getCurrent'),
		list: operation('members.list'),
		get: operation('members.get'),
		listSeats: operation('members.listSeats'),
		create: operation('members.create'),
		update: operation('members.update'),
		delete: operation('members.delete'),
		getTimezone: operation('members.getTimezone'),
		setTimezone: operation('members.setTimezone'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		find: operation('contacts.find'),
		findByLeadId: operation('contacts.findByLeadId'),
		create: operation('contacts.create'),
		upsert: operation('contacts.upsert'),
		update: operation('contacts.update'),
		transfer: operation('contacts.transfer'),
		restore: operation('contacts.restore'),
		trash: operation('contacts.trash'),
		trashMany: operation('contacts.trashMany'),
		deletePermanently: operation('contacts.deletePermanently'),
		listActivities: operation('contacts.listActivities'),
		listChanges: operation('contacts.listChanges'),
	},
	activities: { list: operation('activities.list') },
	changes: { list: operation('changes.list') },
	contactEmails: {
		list: operation('contactEmails.list'),
		get: operation('contactEmails.get'),
		add: operation('contactEmails.add'),
		update: operation('contactEmails.update'),
		replaceAll: operation('contactEmails.replaceAll'),
		delete: operation('contactEmails.delete'),
	},
	contactPhones: {
		list: operation('contactPhones.list'),
		get: operation('contactPhones.get'),
		add: operation('contactPhones.add'),
		update: operation('contactPhones.update'),
		replaceAll: operation('contactPhones.replaceAll'),
		delete: operation('contactPhones.delete'),
	},
	contactTags: {
		list: operation('contactTags.list'),
		add: operation('contactTags.add'),
		remove: operation('contactTags.remove'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		rename: operation('tags.rename'),
		delete: operation('tags.delete'),
	},
	contactFields: {
		list: operation('contactFields.list'),
		set: operation('contactFields.set'),
		clear: operation('contactFields.clear'),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		changeType: operation('customFields.changeType'),
		delete: operation('customFields.delete'),
	},
	folders: {
		list: operation('folders.list'),
		get: operation('folders.get'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		delete: operation('folders.delete'),
	},
	notes: {
		list: operation('notes.list'),
		listForCall: operation('notes.listForCall'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	dialSessions: {
		list: operation('dialSessions.list'),
		get: operation('dialSessions.get'),
		getUsage: operation('dialSessions.getUsage'),
		launch: operation('dialSessions.launch'),
	},
	calls: {
		get: operation('calls.get'),
		getTranscript: operation('calls.getTranscript'),
	},
	dispositions: {
		list: operation('dispositions.list'),
		getSet: operation('dispositions.getSet'),
		getButton: operation('dispositions.getButton'),
	},
	doNotCall: {
		list: operation('doNotCall.list'),
		check: operation('doNotCall.check'),
		checkMany: operation('doNotCall.checkMany'),
		add: operation('doNotCall.add'),
		addMany: operation('doNotCall.addMany'),
		remove: operation('doNotCall.remove'),
	},
	dialer: {
		getSettings: operation('dialer.getSettings'),
		updateSettings: operation('dialer.updateSettings'),
	},
	timezones: { list: operation('timezones.list') },
	team: { list: operation('team.list'), get: operation('team.get') },
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		rename: operation('groups.rename'),
		setMembers: operation('groups.setMembers'),
		delete: operation('groups.delete'),
	},
	transferAgents: { list: operation('transferAgents.list') },
	voicemails: { list: operation('voicemails.list') },
	content: { list: operation('content.list') },
	numbers: {
		search: operation('numbers.search'),
		getPrice: operation('numbers.getPrice'),
	},
	webhookUrls: {
		list: operation('webhookUrls.list'),
		get: operation('webhookUrls.get'),
		create: operation('webhookUrls.create'),
		update: operation('webhookUrls.update'),
		delete: operation('webhookUrls.delete'),
	},
};
