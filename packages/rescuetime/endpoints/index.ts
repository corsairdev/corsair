import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { RescueTimeContext } from '../index';
import { routes } from './routes';
import {
	rescuetimeEndpointInputSchemas as inputs,
	rescuetimeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'extra',
	'details',
	'settings',
	'alert_params',
]);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RescueTimeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid RescueTime ' +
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
					? 'Invalid or empty RescueTime ' + id + ' response.'
					: 'RescueTime accepted ' +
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
	users: {
		me: operation('users.me'),
		update: operation('users.update'),
		getSettings: operation('users.getSettings'),
		updateSettings: operation('users.updateSettings'),
		listIgnoredActivities: operation('users.listIgnoredActivities'),
		ignoreActivity: operation('users.ignoreActivity'),
		ignoreAndDeleteActivity: operation('users.ignoreAndDeleteActivity'),
		unignoreActivity: operation('users.unignoreActivity'),
	},
	accounts: {
		get: operation('accounts.get'),
		update: operation('accounts.update'),
		startRecording: operation('accounts.startRecording'),
		setBeta: operation('accounts.setBeta'),
	},
	organizations: {
		get: operation('organizations.get'),
		listTeams: operation('organizations.listTeams'),
		listManagedTeams: operation('organizations.listManagedTeams'),
		listManagedUsers: operation('organizations.listManagedUsers'),
		listTeamMembers: operation('organizations.listTeamMembers'),
	},
	extraWork: {
		list: operation('extraWork.list'),
		create: operation('extraWork.create'),
		update: operation('extraWork.update'),
		remove: operation('extraWork.remove'),
	},
	offlineTime: {
		list: operation('offlineTime.list'),
		get: operation('offlineTime.get'),
		add: operation('offlineTime.add'),
		update: operation('offlineTime.update'),
		remove: operation('offlineTime.remove'),
	},
	timeline: {
		getDay: operation('timeline.getDay'),
		removeRange: operation('timeline.removeRange'),
	},
	dailySummaries: {
		list: operation('dailySummaries.list'),
		listFeed: operation('dailySummaries.listFeed'),
	},
	focus: {
		startSession: operation('focus.startSession'),
		startStrictSession: operation('focus.startStrictSession'),
		startZone: operation('focus.startZone'),
		extendSession: operation('focus.extendSession'),
		stopSession: operation('focus.stopSession'),
		clear: operation('focus.clear'),
		getState: operation('focus.getState'),
		countBuddies: operation('focus.countBuddies'),
	},
	focusSessions: {
		list: operation('focusSessions.list'),
		create: operation('focusSessions.create'),
		update: operation('focusSessions.update'),
		complete: operation('focusSessions.complete'),
		setDistractions: operation('focusSessions.setDistractions'),
		setLocation: operation('focusSessions.setLocation'),
		remove: operation('focusSessions.remove'),
		listStarted: operation('focusSessions.listStarted'),
		listEnded: operation('focusSessions.listEnded'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		archive: operation('projects.archive'),
		restore: operation('projects.restore'),
		remove: operation('projects.remove'),
		assignTeams: operation('projects.assignTeams'),
		assignUsers: operation('projects.assignUsers'),
		addTask: operation('projects.addTask'),
		createTask: operation('projects.createTask'),
		removeTask: operation('projects.removeTask'),
		removeClient: operation('projects.removeClient'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		archive: operation('tasks.archive'),
		restore: operation('tasks.restore'),
		remove: operation('tasks.remove'),
		assignTeams: operation('tasks.assignTeams'),
		assignUsers: operation('tasks.assignUsers'),
		linkProject: operation('tasks.linkProject'),
		unlinkProject: operation('tasks.unlinkProject'),
	},
	clients: {
		list: operation('clients.list'),
		get: operation('clients.get'),
		create: operation('clients.create'),
		update: operation('clients.update'),
		archive: operation('clients.archive'),
		restore: operation('clients.restore'),
		remove: operation('clients.remove'),
		assignTeams: operation('clients.assignTeams'),
		assignUsers: operation('clients.assignUsers'),
		linkProject: operation('clients.linkProject'),
	},
	projectTimes: {
		list: operation('projectTimes.list'),
		create: operation('projectTimes.create'),
		replace: operation('projectTimes.replace'),
		merge: operation('projectTimes.merge'),
		split: operation('projectTimes.split'),
		remove: operation('projectTimes.remove'),
		listUnreviewedDays: operation('projectTimes.listUnreviewedDays'),
		removeDrafts: operation('projectTimes.removeDrafts'),
	},
	finalizedDays: {
		list: operation('finalizedDays.list'),
		listRange: operation('finalizedDays.listRange'),
		set: operation('finalizedDays.set'),
	},
	calendar: {
		listEvents: operation('calendar.listEvents'),
		listMeetings: operation('calendar.listMeetings'),
		getEvent: operation('calendar.getEvent'),
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
	},
	overviews: {
		list: operation('overviews.list'),
		get: operation('overviews.get'),
	},
	taxonomies: {
		list: operation('taxonomies.list'),
		get: operation('taxonomies.get'),
		getTree: operation('taxonomies.getTree'),
	},
	productivities: { list: operation('productivities.list') },
	deviceTypes: { list: operation('deviceTypes.list') },
	overrides: {
		list: operation('overrides.list'),
		get: operation('overrides.get'),
		set: operation('overrides.set'),
		update: operation('overrides.update'),
		remove: operation('overrides.remove'),
	},
	alerts: {
		list: operation('alerts.list'),
		create: operation('alerts.create'),
		createBlocking: operation('alerts.createBlocking'),
		updateBlocking: operation('alerts.updateBlocking'),
		update: operation('alerts.update'),
		remove: operation('alerts.remove'),
		listTriggered: operation('alerts.listTriggered'),
	},
	goals: {
		list: operation('goals.list'),
		create: operation('goals.create'),
		update: operation('goals.update'),
		remove: operation('goals.remove'),
	},
	schedules: {
		list: operation('schedules.list'),
		create: operation('schedules.create'),
		update: operation('schedules.update'),
		remove: operation('schedules.remove'),
	},
	notifications: {
		list: operation('notifications.list'),
		count: operation('notifications.count'),
		get: operation('notifications.get'),
		create: operation('notifications.create'),
		mark: operation('notifications.mark'),
		remove: operation('notifications.remove'),
	},
	devices: { list: operation('devices.list'), get: operation('devices.get') },
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		create: operation('events.create'),
		update: operation('events.update'),
	},
	data: { query: operation('data.query') },
	highlights: {
		list: operation('highlights.list'),
		create: operation('highlights.create'),
	},
};
