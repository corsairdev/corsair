import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KisiContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	kisiEndpointInputSchemas as inputs,
	kisiEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KisiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Kisi ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so an object that reports no error means that it is done. false, 0 or a word does not.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Kisi ${id} answered in a shape this operation does not know, at ${where}.`
					: `Kisi accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	schedules: {
		getSummary: operation('schedules.getSummary'),
		listHolidays: operation('schedules.listHolidays'),
		listHolidayRegions: operation('schedules.listHolidayRegions'),
		list: operation('schedules.list'),
		create: operation('schedules.create'),
		get: operation('schedules.get'),
		update: operation('schedules.update'),
		delete: operation('schedules.delete'),
	},
	cameras: {
		listLocks: operation('cameras.listLocks'),
		addLock: operation('cameras.addLock'),
		removeLock: operation('cameras.removeLock'),
		list: operation('cameras.list'),
		create: operation('cameras.create'),
		get: operation('cameras.get'),
		update: operation('cameras.update'),
		delete: operation('cameras.delete'),
	},
	cardAssignments: {
		list: operation('cardAssignments.list'),
		create: operation('cardAssignments.create'),
		get: operation('cardAssignments.get'),
		update: operation('cardAssignments.update'),
		delete: operation('cardAssignments.delete'),
		activate: operation('cardAssignments.activate'),
		deactivate: operation('cardAssignments.deactivate'),
	},
	cards: {
		list: operation('cards.list'),
		create: operation('cards.create'),
		get: operation('cards.get'),
		delete: operation('cards.delete'),
		unassign: operation('cards.unassign'),
		activate: operation('cards.activate'),
		deactivate: operation('cards.deactivate'),
	},
	inputConnections: {
		list: operation('inputConnections.list'),
		create: operation('inputConnections.create'),
		get: operation('inputConnections.get'),
		update: operation('inputConnections.update'),
		delete: operation('inputConnections.delete'),
	},
	controllers: {
		listInputs: operation('controllers.listInputs'),
		listRelays: operation('controllers.listRelays'),
		list: operation('controllers.list'),
		assign: operation('controllers.assign'),
		unassign: operation('controllers.unassign'),
		reboot: operation('controllers.reboot'),
		get: operation('controllers.get'),
		update: operation('controllers.update'),
		listWiegands: operation('controllers.listWiegands'),
	},
	relayConnections: {
		list: operation('relayConnections.list'),
		create: operation('relayConnections.create'),
		get: operation('relayConnections.get'),
		update: operation('relayConnections.update'),
		delete: operation('relayConnections.delete'),
	},
	wiegandConnections: {
		list: operation('wiegandConnections.list'),
		create: operation('wiegandConnections.create'),
		get: operation('wiegandConnections.get'),
		update: operation('wiegandConnections.update'),
		delete: operation('wiegandConnections.delete'),
	},
	elevators: {
		list: operation('elevators.list'),
		create: operation('elevators.create'),
		get: operation('elevators.get'),
		update: operation('elevators.update'),
		delete: operation('elevators.delete'),
	},
	elevatorStops: {
		list: operation('elevatorStops.list'),
		create: operation('elevatorStops.create'),
		get: operation('elevatorStops.get'),
		update: operation('elevatorStops.update'),
		delete: operation('elevatorStops.delete'),
		lockDown: operation('elevatorStops.lockDown'),
		cancelLockdown: operation('elevatorStops.cancelLockdown'),
	},
	events: {
		search: operation('events.search'),
		getPage: operation('events.getPage'),
		listTypes: operation('events.listTypes'),
	},
	floors: {
		list: operation('floors.list'),
		create: operation('floors.create'),
		get: operation('floors.get'),
		update: operation('floors.update'),
	},
	groups: {
		listElevatorStops: operation('groups.listElevatorStops'),
		addElevatorStop: operation('groups.addElevatorStop'),
		getElevatorStop: operation('groups.getElevatorStop'),
		removeElevatorStop: operation('groups.removeElevatorStop'),
		listLocks: operation('groups.listLocks'),
		addLock: operation('groups.addLock'),
		getLock: operation('groups.getLock'),
		removeLock: operation('groups.removeLock'),
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		setRestrictions: operation('groups.setRestrictions'),
		delete: operation('groups.delete'),
		listTerminals: operation('groups.listTerminals'),
		addTerminal: operation('groups.addTerminal'),
		getTerminal: operation('groups.getTerminal'),
		removeTerminal: operation('groups.removeTerminal'),
		listZones: operation('groups.listZones'),
		addZone: operation('groups.addZone'),
		getZone: operation('groups.getZone'),
		removeZone: operation('groups.removeZone'),
	},
	groupLinks: {
		list: operation('groupLinks.list'),
		create: operation('groupLinks.create'),
		delete: operation('groupLinks.delete'),
	},
	guests: {
		list: operation('guests.list'),
		create: operation('guests.create'),
		get: operation('guests.get'),
		delete: operation('guests.delete'),
	},
	integrations: {
		list: operation('integrations.list'),
		create: operation('integrations.create'),
		get: operation('integrations.get'),
		update: operation('integrations.update'),
		delete: operation('integrations.delete'),
	},
	invites: { create: operation('invites.create') },
	locks: {
		list: operation('locks.list'),
		create: operation('locks.create'),
		get: operation('locks.get'),
		update: operation('locks.update'),
		setRestrictions: operation('locks.setRestrictions'),
		delete: operation('locks.delete'),
		markFirstArrived: operation('locks.markFirstArrived'),
		markLastLeft: operation('locks.markLastLeft'),
		unlock: operation('locks.unlock'),
		lockDown: operation('locks.lockDown'),
		cancelLockdown: operation('locks.cancelLockdown'),
	},
	logins: {
		list: operation('logins.list'),
		delete: operation('logins.delete'),
	},
	members: {
		list: operation('members.list'),
		get: operation('members.get'),
		delete: operation('members.delete'),
	},
	organization: {
		get: operation('organization.get'),
		update: operation('organization.update'),
		getSettings: operation('organization.getSettings'),
		getDashboard: operation('organization.getDashboard'),
		getSubscription: operation('organization.getSubscription'),
	},
	places: {
		list: operation('places.list'),
		create: operation('places.create'),
		get: operation('places.get'),
		update: operation('places.update'),
		setTimeZone: operation('places.setTimeZone'),
		delete: operation('places.delete'),
		lockDown: operation('places.lockDown'),
		cancelLockdown: operation('places.cancelLockdown'),
		listPresences: operation('places.listPresences'),
	},
	readers: {
		list: operation('readers.list'),
		assign: operation('readers.assign'),
		unassign: operation('readers.unassign'),
		resetTamper: operation('readers.resetTamper'),
		reboot: operation('readers.reboot'),
		get: operation('readers.get'),
		update: operation('readers.update'),
	},
	reports: {
		list: operation('reports.list'),
		create: operation('reports.create'),
		get: operation('reports.get'),
		delete: operation('reports.delete'),
		getDownloadUrl: operation('reports.getDownloadUrl'),
	},
	roleAssignments: {
		list: operation('roleAssignments.list'),
		create: operation('roleAssignments.create'),
		get: operation('roleAssignments.get'),
		update: operation('roleAssignments.update'),
		delete: operation('roleAssignments.delete'),
	},
	roles: { list: operation('roles.list'), get: operation('roles.get') },
	scheduledReports: {
		list: operation('scheduledReports.list'),
		create: operation('scheduledReports.create'),
		get: operation('scheduledReports.get'),
		update: operation('scheduledReports.update'),
		delete: operation('scheduledReports.delete'),
	},
	teamMembers: {
		list: operation('teamMembers.list'),
		create: operation('teamMembers.create'),
		get: operation('teamMembers.get'),
		delete: operation('teamMembers.delete'),
	},
	teams: {
		list: operation('teams.list'),
		create: operation('teams.create'),
		get: operation('teams.get'),
		update: operation('teams.update'),
		delete: operation('teams.delete'),
	},
	terminals: {
		list: operation('terminals.list'),
		create: operation('terminals.create'),
		get: operation('terminals.get'),
		update: operation('terminals.update'),
		delete: operation('terminals.delete'),
		trigger: operation('terminals.trigger'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		setAccess: operation('users.setAccess'),
		delete: operation('users.delete'),
	},
	account: { get: operation('account.get') },
	wirelessLocks: { list: operation('wirelessLocks.list') },
};
