import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { notSent, sendAuthorized, unclear } from '../client';
import type { BigmarkerContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	bigmarkerEndpointInputSchemas as inputs,
	bigmarkerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BigmarkerContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw notSent(
				id,
				'Invalid BigMarker ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// A field that is undefined was not given, so it can't take the place of a saved
			// value. Every input schema is an object of JSON values.
			JSON.parse(JSON.stringify(input.data)) as Record<string, unknown>,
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
			throw unclear(
				id,
				routes[id],
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty BigMarker ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'BigMarker accepted ' + id + ', but its reply was unexpected at ') +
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
	channels: {
		list: operation('channels.list'),
		get: operation('channels.get'),
		listSubchannels: operation('channels.listSubchannels'),
		listConferences: operation('channels.listConferences'),
		listStats: operation('channels.listStats'),
		listAuditLogs: operation('channels.listAuditLogs'),
		listLogins: operation('channels.listLogins'),
		listSubscribers: operation('channels.listSubscribers'),
		listBlocked: operation('channels.listBlocked'),
		createSubchannel: operation('channels.createSubchannel'),
		deleteSubchannel: operation('channels.deleteSubchannel'),
		addSubscriber: operation('channels.addSubscriber'),
		removeSubscriber: operation('channels.removeSubscriber'),
		deletePersonData: operation('channels.deletePersonData'),
		addToList: operation('channels.addToList'),
		removeFromList: operation('channels.removeFromList'),
	},
	admins: {
		list: operation('admins.list'),
		create: operation('admins.create'),
		update: operation('admins.update'),
		delete: operation('admins.delete'),
	},
	conferences: {
		list: operation('conferences.list'),
		get: operation('conferences.get'),
		search: operation('conferences.search'),
		listSessions: operation('conferences.listSessions'),
		listRecurring: operation('conferences.listRecurring'),
		listCustomFields: operation('conferences.listCustomFields'),
		getIntegrationSettings: operation('conferences.getIntegrationSettings'),
		listPresenterActivity: operation('conferences.listPresenterActivity'),
		create: operation('conferences.create'),
		update: operation('conferences.update'),
		setWebhooks: operation('conferences.setWebhooks'),
		cancel: operation('conferences.cancel'),
		delete: operation('conferences.delete'),
		createEntryLink: operation('conferences.createEntryLink'),
	},
	files: { add: operation('files.add'), delete: operation('files.delete') },
	handouts: {
		create: operation('handouts.create'),
		list: operation('handouts.list'),
		update: operation('handouts.update'),
		delete: operation('handouts.delete'),
	},
	recordings: {
		getStatus: operation('recordings.getStatus'),
		publish: operation('recordings.publish'),
		unpublish: operation('recordings.unpublish'),
		listViews: operation('recordings.listViews'),
	},
	series: {
		create: operation('series.create'),
		update: operation('series.update'),
		addSessions: operation('series.addSessions'),
		removeSessions: operation('series.removeSessions'),
	},
	registrations: {
		list: operation('registrations.list'),
		listWithFields: operation('registrations.listWithFields'),
		listCheckedIn: operation('registrations.listCheckedIn'),
		listForChannel: operation('registrations.listForChannel'),
		listConferences: operation('registrations.listConferences'),
		revealJoinLink: operation('registrations.revealJoinLink'),
		getStatus: operation('registrations.getStatus'),
		create: operation('registrations.create'),
		createOrUpdate: operation('registrations.createOrUpdate'),
		delete: operation('registrations.delete'),
		cancel: operation('registrations.cancel'),
		setWaitlistStatus: operation('registrations.setWaitlistStatus'),
		checkIn: operation('registrations.checkIn'),
		undoCheckIn: operation('registrations.undoCheckIn'),
	},
	registrationLists: {
		list: operation('registrationLists.list'),
		add: operation('registrationLists.add'),
		remove: operation('registrationLists.remove'),
		enable: operation('registrationLists.enable'),
	},
	presenters: {
		create: operation('presenters.create'),
		list: operation('presenters.list'),
		listConferences: operation('presenters.listConferences'),
		update: operation('presenters.update'),
		setRights: operation('presenters.setRights'),
		delete: operation('presenters.delete'),
	},
	polls: {
		create: operation('polls.create'),
		update: operation('polls.update'),
		setState: operation('polls.setState'),
		delete: operation('polls.delete'),
		updateChoice: operation('polls.updateChoice'),
		deleteChoice: operation('polls.deleteChoice'),
	},
	categories: {
		create: operation('categories.create'),
		delete: operation('categories.delete'),
		addConference: operation('categories.addConference'),
		removeConference: operation('categories.removeConference'),
	},
	meetingSpaces: {
		create: operation('meetingSpaces.create'),
		get: operation('meetingSpaces.get'),
		update: operation('meetingSpaces.update'),
	},
	automations: {
		list: operation('automations.list'),
		createAttendanceMonitor: operation('automations.createAttendanceMonitor'),
	},
	reports: {
		attendees: operation('reports.attendees'),
		registrations: operation('reports.registrations'),
		liveAttendees: operation('reports.liveAttendees'),
		noShows: operation('reports.noShows'),
		onDemandAttendees: operation('reports.onDemandAttendees'),
		chats: operation('reports.chats'),
		questions: operation('reports.questions'),
		summary: operation('reports.summary'),
		enterExitLog: operation('reports.enterExitLog'),
		presenterEngagement: operation('reports.presenterEngagement'),
		attendanceMonitor: operation('reports.attendanceMonitor'),
		polls: operation('reports.polls'),
		offers: operation('reports.offers'),
		reactions: operation('reports.reactions'),
		assessments: operation('reports.assessments'),
		handoutDownloads: operation('reports.handoutDownloads'),
		dialIns: operation('reports.dialIns'),
		survey: operation('reports.survey'),
		refresh: operation('reports.refresh'),
	},
	emails: {
		getAnalytics: operation('emails.getAnalytics'),
		listSuppressed: operation('emails.listSuppressed'),
		getStatistics: operation('emails.getStatistics'),
	},
};
