import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KarbonContext } from '../index';
import { routes } from './routes';
import {
	karbonEndpointInputSchemas as inputs,
	karbonEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return [...(issue?.path ?? []), ...extra]
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KarbonContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid Karbon ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Karbon ' + id + ' response.'
					: 'Karbon accepted ' +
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
	tenantSettings: { get: operation('tenantSettings.get') },
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		getByIdentifier: operation('contacts.getByIdentifier'),
		listFiles: operation('contacts.listFiles'),
		create: operation('contacts.create'),
		createRestricted: operation('contacts.createRestricted'),
		update: operation('contacts.update'),
		setRestrictionLevel: operation('contacts.setRestrictionLevel'),
		replace: operation('contacts.replace'),
	},
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
		getByIdentifier: operation('organizations.getByIdentifier'),
		listFiles: operation('organizations.listFiles'),
		create: operation('organizations.create'),
		createRestricted: operation('organizations.createRestricted'),
		rename: operation('organizations.rename'),
		setRestrictionLevel: operation('organizations.setRestrictionLevel'),
		replace: operation('organizations.replace'),
	},
	clientGroups: {
		list: operation('clientGroups.list'),
		get: operation('clientGroups.get'),
		getByIdentifier: operation('clientGroups.getByIdentifier'),
		listFiles: operation('clientGroups.listFiles'),
		create: operation('clientGroups.create'),
		rename: operation('clientGroups.rename'),
		replace: operation('clientGroups.replace'),
	},
	businessCards: {
		get: operation('businessCards.get'),
		replace: operation('businessCards.replace'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		remove: operation('customFields.remove'),
		getValues: operation('customFields.getValues'),
		replaceValues: operation('customFields.replaceValues'),
	},
	workItems: {
		list: operation('workItems.list'),
		get: operation('workItems.get'),
		create: operation('workItems.create'),
		createFromTemplate: operation('workItems.createFromTemplate'),
		update: operation('workItems.update'),
		setFees: operation('workItems.setFees'),
		setRoles: operation('workItems.setRoles'),
		replace: operation('workItems.replace'),
		listFiles: operation('workItems.listFiles'),
		listFolders: operation('workItems.listFolders'),
	},
	estimates: {
		list: operation('estimates.list'),
		get: operation('estimates.get'),
		update: operation('estimates.update'),
		setHourlyRate: operation('estimates.setHourlyRate'),
	},
	workTemplates: {
		list: operation('workTemplates.list'),
		get: operation('workTemplates.get'),
	},
	workSchedules: {
		get: operation('workSchedules.get'),
		create: operation('workSchedules.create'),
		update: operation('workSchedules.update'),
		replace: operation('workSchedules.replace'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		get: operation('timeEntries.get'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
	},
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
		createManual: operation('payments.createManual'),
		reverseManual: operation('payments.reverseManual'),
		removeManual: operation('payments.removeManual'),
	},
	expenses: { create: operation('expenses.create') },
	notes: {
		get: operation('notes.get'),
		create: operation('notes.create'),
		getComment: operation('notes.getComment'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
	},
	roles: { list: operation('roles.list') },
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		addMembers: operation('teams.addMembers'),
		removeMember: operation('teams.removeMember'),
	},
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
		listMembers: operation('segments.listMembers'),
	},
	files: {
		list: operation('files.list'),
		get: operation('files.get'),
		download: operation('files.download'),
		downloadByUrl: operation('files.downloadByUrl'),
		upload: operation('files.upload'),
		update: operation('files.update'),
	},
	connectedFolders: {
		get: operation('connectedFolders.get'),
		connect: operation('connectedFolders.connect'),
		disconnect: operation('connectedFolders.disconnect'),
	},
	webhookSubscriptions: {
		get: operation('webhookSubscriptions.get'),
		create: operation('webhookSubscriptions.create'),
		setTypes: operation('webhookSubscriptions.setTypes'),
		remove: operation('webhookSubscriptions.remove'),
	},
};
