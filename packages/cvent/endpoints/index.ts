import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CventContext } from '../index';
import type { Route } from '../transport';
import { CventAPIError, notSent } from '../transport';
import { routes } from './routes';
import {
	cventEndpointInputSchemas as inputs,
	cventEndpointOutputSchemas as outputs,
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

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
	return (
		names.some(
			(name) =>
				/^(message|msg|details?|description|reason)$/i.test(name) &&
				typeof Object(raw)[name] !== 'object',
		) &&
		names.every((name) =>
			/^(message|msg|details?|description|reason|title|type|code|status|timestamp|(request|trace|correlation)_?id)$/i.test(
				name,
			),
		) &&
		!/^(ok|success)$/i.test(String(Object(raw).status))
	);
};

/** A value in a reply by its place, such as `attendee.id`. */
// The reply has passed no schema yet.
const at = (reply: unknown, place: string) =>
	place.split('.').reduce<unknown>((part, name) => Object(part)[name], reply);

/** Why a change that was accepted cannot be called done. */
// Arguments and replies differ per operation; here they are looked up by name.
function doubt(route: Route, args: Record<string, unknown>, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	const { id } = Object(raw);
	if (typeof id === 'string' && !id.trim()) return 'its reply has a blank id';
	if (route.tells && !String(at(raw, route.tells) ?? '').trim())
		return 'its reply does not name the record';
	for (const [where, name] of Object.entries(route.shows ?? {}))
		if (
			args[name] !== undefined &&
			String(at(raw, where)).toLowerCase() !== String(args[name]).toLowerCase()
		)
			return `its reply does not show ${name} as it was sent`;
	const sent = route.lines && args[route.lines];
	if (!Array.isArray(sent)) return undefined;
	const back = Array.isArray(raw) ? raw.length : 0;
	return back === sent.length
		? undefined
		: `its reply is about ${back} of ${sent.length} that were sent`;
}

const LOOK = ' Check the outcome before retrying.';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CventContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw notSent(
				id,
				`Invalid Cvent ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const values = input.data as Record<string, unknown>;
		const raw = await send(ctx.key, id, values);
		const unclear = doubt(routes[id], values, raw);
		if (unclear)
			throw new CventAPIError(`Cvent accepted ${id}, but ${unclear}.`, LOOK);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw riskLevel === 'read'
				? new CventAPIError(
						`Cvent ${id} answered in a shape this operation does not know, at ${where}.`,
					)
				: new CventAPIError(
						`Cvent accepted ${id}, but its reply has a shape this operation does not know, at ${where}.`,
						LOOK,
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
	events: {
		listAdmissionItems: operation('events.listAdmissionItems'),
		listQuestions: operation('events.listQuestions'),
		listQuestionChoices: operation('events.listQuestionChoices'),
		list: operation('events.list'),
		create: operation('events.create'),
		getCreationStatus: operation('events.getCreationStatus'),
		getCopyStatus: operation('events.getCopyStatus'),
		get: operation('events.get'),
		update: operation('events.update'),
		checkIn: operation('events.checkIn'),
		undoCheckIn: operation('events.undoCheckIn'),
		copy: operation('events.copy'),
		setCustomField: operation('events.setCustomField'),
		listDonationItems: operation('events.listDonationItems'),
		listFeatures: operation('events.listFeatures'),
		setFeature: operation('events.setFeature'),
		launchFeature: operation('events.launchFeature'),
		listFeeItems: operation('events.listFeeItems'),
		listInvitationLists: operation('events.listInvitationLists'),
		listMembershipItems: operation('events.listMembershipItems'),
		listPlanningDocuments: operation('events.listPlanningDocuments'),
		listQuantityItems: operation('events.listQuantityItems'),
		listRegistrationPaths: operation('events.listRegistrationPaths'),
		listRegistrationTypes: operation('events.listRegistrationTypes'),
		updateRegistrationType: operation('events.updateRegistrationType'),
		listTaxes: operation('events.listTaxes'),
		listUserGroups: operation('events.listUserGroups'),
		addUserGroup: operation('events.addUserGroup'),
		removeUserGroup: operation('events.removeUserGroup'),
		listVouchers: operation('events.listVouchers'),
		listVoucherAttendees: operation('events.listVoucherAttendees'),
		listWeblinks: operation('events.listWeblinks'),
	},
	appointments: {
		listAttendees: operation('appointments.listAttendees'),
		listEvents: operation('appointments.listEvents'),
		listAvailableTimes: operation('appointments.listAvailableTimes'),
		listTypes: operation('appointments.listTypes'),
		create: operation('appointments.create'),
		update: operation('appointments.update'),
		cancel: operation('appointments.cancel'),
		listLocations: operation('appointments.listLocations'),
		list: operation('appointments.list'),
		get: operation('appointments.get'),
	},
	attendees: {
		listDurations: operation('attendees.listDurations'),
		listEngagement: operation('attendees.listEngagement'),
		getEngagement: operation('attendees.getEngagement'),
		list: operation('attendees.list'),
		add: operation('attendees.add'),
		listActivities: operation('attendees.listActivities'),
		addActivity: operation('attendees.addActivity'),
		listActivityTypes: operation('attendees.listActivityTypes'),
		get: operation('attendees.get'),
		update: operation('attendees.update'),
		setEmailSubscription: operation('attendees.setEmailSubscription'),
		setInternalAnswer: operation('attendees.setInternalAnswer'),
		listOptionalItems: operation('attendees.listOptionalItems'),
	},
	segments: {
		list: operation('segments.list'),
		create: operation('segments.create'),
		get: operation('segments.get'),
		update: operation('segments.update'),
		delete: operation('segments.delete'),
		listAttendees: operation('segments.listAttendees'),
		addAttendee: operation('segments.addAttendee'),
		removeAttendee: operation('segments.removeAttendee'),
	},
	emails: {
		listBounces: operation('emails.listBounces'),
		list: operation('emails.list'),
		send: operation('emails.send'),
		getSendStatus: operation('emails.getSendStatus'),
		listForEvent: operation('emails.listForEvent'),
	},
	budgets: {
		listVendors: operation('budgets.listVendors'),
		listItems: operation('budgets.listItems'),
		createItem: operation('budgets.createItem'),
		updateItem: operation('budgets.updateItem'),
		listTotals: operation('budgets.listTotals'),
	},
	contactGroups: {
		list: operation('contactGroups.list'),
		create: operation('contactGroups.create'),
		get: operation('contactGroups.get'),
		delete: operation('contactGroups.delete'),
		listContacts: operation('contactGroups.listContacts'),
		addContact: operation('contactGroups.addContact'),
		removeContact: operation('contactGroups.removeContact'),
	},
	contacts: {
		listTypes: operation('contacts.listTypes'),
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		getObfuscationStatus: operation('contacts.getObfuscationStatus'),
		getHistory: operation('contacts.getHistory'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		setOptOut: operation('contacts.setOptOut'),
		delete: operation('contacts.delete'),
		setCustomField: operation('contacts.setCustomField'),
		merge: operation('contacts.merge'),
		obfuscate: operation('contacts.obfuscate'),
		listRelated: operation('contacts.listRelated'),
		addRelated: operation('contacts.addRelated'),
		removeRelated: operation('contacts.removeRelated'),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
	},
	eventRoles: {
		list: operation('eventRoles.list'),
		assign: operation('eventRoles.assign'),
		unassign: operation('eventRoles.unassign'),
	},
	discounts: {
		list: operation('discounts.list'),
		create: operation('discounts.create'),
		listAgendaItems: operation('discounts.listAgendaItems'),
		update: operation('discounts.update'),
		linkAgendaItem: operation('discounts.linkAgendaItem'),
		unlinkAgendaItem: operation('discounts.unlinkAgendaItem'),
	},
	travel: {
		listFlights: operation('travel.listFlights'),
		listAirRequests: operation('travel.listAirRequests'),
		listHotelRequests: operation('travel.listHotelRequests'),
	},
	exhibitors: {
		listCategories: operation('exhibitors.listCategories'),
		assignCategory: operation('exhibitors.assignCategory'),
		removeCategory: operation('exhibitors.removeCategory'),
		listQuestions: operation('exhibitors.listQuestions'),
		list: operation('exhibitors.list'),
		create: operation('exhibitors.create'),
		get: operation('exhibitors.get'),
		update: operation('exhibitors.update'),
		delete: operation('exhibitors.delete'),
		listAdmins: operation('exhibitors.listAdmins'),
		addAdmin: operation('exhibitors.addAdmin'),
		listBoothStaff: operation('exhibitors.listBoothStaff'),
		addBoothStaff: operation('exhibitors.addBoothStaff'),
		removeBoothStaff: operation('exhibitors.removeBoothStaff'),
		listAnswers: operation('exhibitors.listAnswers'),
		listSponsorshipLevels: operation('exhibitors.listSponsorshipLevels'),
		listLeads: operation('exhibitors.listLeads'),
	},
	orders: {
		listForEvent: operation('orders.listForEvent'),
		listItemsForEvent: operation('orders.listItemsForEvent'),
		list: operation('orders.list'),
		get: operation('orders.get'),
		listItems: operation('orders.listItems'),
		updateQuantityItem: operation('orders.updateQuantityItem'),
	},
	seating: {
		list: operation('seating.list'),
		listAssignments: operation('seating.listAssignments'),
		listTables: operation('seating.listTables'),
	},
	sessions: {
		listLocations: operation('sessions.listLocations'),
		addLocation: operation('sessions.addLocation'),
		listCategories: operation('sessions.listCategories'),
		createCategory: operation('sessions.createCategory'),
		list: operation('sessions.list'),
		create: operation('sessions.create'),
		listAttendance: operation('sessions.listAttendance'),
		listRegistrants: operation('sessions.listRegistrants'),
		get: operation('sessions.get'),
		update: operation('sessions.update'),
		delete: operation('sessions.delete'),
		undoCheckIn: operation('sessions.undoCheckIn'),
		checkIn: operation('sessions.checkIn'),
		updateCheckIn: operation('sessions.updateCheckIn'),
		setCustomField: operation('sessions.setCustomField'),
		listDocuments: operation('sessions.listDocuments'),
		registerAttendee: operation('sessions.registerAttendee'),
		unregisterAttendee: operation('sessions.unregisterAttendee'),
		listSpeakers: operation('sessions.listSpeakers'),
		assignSpeaker: operation('sessions.assignSpeaker'),
		removeSpeaker: operation('sessions.removeSpeaker'),
	},
	surveys: {
		listForEvent: operation('surveys.listForEvent'),
		listEventQuestions: operation('surveys.listEventQuestions'),
		listEventRespondents: operation('surveys.listEventRespondents'),
		listEventResponses: operation('surveys.listEventResponses'),
		listStandalone: operation('surveys.listStandalone'),
		listStandaloneResponses: operation('surveys.listStandaloneResponses'),
		listEmailTemplates: operation('surveys.listEmailTemplates'),
		listStandaloneQuestions: operation('surveys.listStandaloneQuestions'),
		listStandaloneRespondents: operation('surveys.listStandaloneRespondents'),
		sendEmail: operation('surveys.sendEmail'),
		list: operation('surveys.list'),
	},
	transactions: {
		listForEvent: operation('transactions.listForEvent'),
		recordOffline: operation('transactions.recordOffline'),
		listItemsForEvent: operation('transactions.listItemsForEvent'),
		list: operation('transactions.list'),
		get: operation('transactions.get'),
	},
	meetingRequests: {
		listForms: operation('meetingRequests.listForms'),
		list: operation('meetingRequests.list'),
		get: operation('meetingRequests.get'),
	},
	speakers: {
		listCategories: operation('speakers.listCategories'),
		list: operation('speakers.list'),
		create: operation('speakers.create'),
		update: operation('speakers.update'),
		delete: operation('speakers.delete'),
		listSessions: operation('speakers.listSessions'),
	},
	account: {
		getUsage: operation('account.getUsage'),
		getUsageTier: operation('account.getUsageTier'),
	},
};
