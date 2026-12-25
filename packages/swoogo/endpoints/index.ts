import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SwoogoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	swoogoEndpointInputSchemas as inputs,
	swoogoEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SwoogoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Swoogo ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Swoogo ${id} answered in a shape this operation does not know, at ${where}.`
					: `Swoogo accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	registrants: {
		approve: operation('registrants.approve'),
		deny: operation('registrants.deny'),
		addToGroup: operation('registrants.addToGroup'),
		removeFromGroup: operation('registrants.removeFromGroup'),
		addToWaitlist: operation('registrants.addToWaitlist'),
		removeFromWaitlist: operation('registrants.removeFromWaitlist'),
		checkSession: operation('registrants.checkSession'),
		addSession: operation('registrants.addSession'),
		removeSession: operation('registrants.removeSession'),
		checkIn: operation('registrants.checkIn'),
		createPrefilledLink: operation('registrants.createPrefilledLink'),
		create: operation('registrants.create'),
		sendEmail: operation('registrants.sendEmail'),
		list: operation('registrants.list'),
		get: operation('registrants.get'),
		update: operation('registrants.update'),
		setRegistration: operation('registrants.setRegistration'),
	},
	speakerApplicants: {
		create: operation('speakerApplicants.create'),
		delete: operation('speakerApplicants.delete'),
		list: operation('speakerApplicants.list'),
		get: operation('speakerApplicants.get'),
		update: operation('speakerApplicants.update'),
	},
	submissionReviews: {
		create: operation('submissionReviews.create'),
		delete: operation('submissionReviews.delete'),
		list: operation('submissionReviews.list'),
		get: operation('submissionReviews.get'),
		update: operation('submissionReviews.update'),
	},
	submissions: {
		create: operation('submissions.create'),
		delete: operation('submissions.delete'),
		list: operation('submissions.list'),
		get: operation('submissions.get'),
		update: operation('submissions.update'),
	},
	contactFields: {
		list: operation('contactFields.list'),
		get: operation('contactFields.get'),
	},
	contacts: {
		create: operation('contacts.create'),
		forget: operation('contacts.forget'),
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
	},
	dataListItems: {
		create: operation('dataListItems.create'),
		delete: operation('dataListItems.delete'),
		list: operation('dataListItems.list'),
		get: operation('dataListItems.get'),
		update: operation('dataListItems.update'),
	},
	dataLists: {
		create: operation('dataLists.create'),
		delete: operation('dataLists.delete'),
		list: operation('dataLists.list'),
		get: operation('dataLists.get'),
		update: operation('dataLists.update'),
	},
	discounts: {
		clone: operation('discounts.clone'),
		create: operation('discounts.create'),
		delete: operation('discounts.delete'),
		list: operation('discounts.list'),
		get: operation('discounts.get'),
		update: operation('discounts.update'),
	},
	badges: { list: operation('badges.list'), get: operation('badges.get') },
	eventFields: {
		create: operation('eventFields.create'),
		get: operation('eventFields.get'),
		update: operation('eventFields.update'),
		delete: operation('eventFields.delete'),
		list: operation('eventFields.list'),
	},
	folders: { list: operation('folders.list'), get: operation('folders.get') },
	questions: {
		list: operation('questions.list'),
		get: operation('questions.get'),
	},
	websites: {
		list: operation('websites.list'),
		get: operation('websites.get'),
	},
	events: {
		clone: operation('events.clone'),
		create: operation('events.create'),
		list: operation('events.list'),
		get: operation('events.get'),
		update: operation('events.update'),
		setDates: operation('events.setDates'),
	},
	images: {
		getUrl: operation('images.getUrl'),
		upload: operation('images.upload'),
		delete: operation('images.delete'),
	},
	invitationLists: {
		addContact: operation('invitationLists.addContact'),
		removeContact: operation('invitationLists.removeContact'),
		create: operation('invitationLists.create'),
		list: operation('invitationLists.list'),
		listContacts: operation('invitationLists.listContacts'),
		get: operation('invitationLists.get'),
		update: operation('invitationLists.update'),
	},
	packages: {
		getFee: operation('packages.getFee'),
		setFee: operation('packages.setFee'),
		removeFee: operation('packages.removeFee'),
		create: operation('packages.create'),
		delete: operation('packages.delete'),
		list: operation('packages.list'),
		get: operation('packages.get'),
		update: operation('packages.update'),
	},
	pages: { list: operation('pages.list'), get: operation('pages.get') },
	lineItems: {
		listChanges: operation('lineItems.listChanges'),
		list: operation('lineItems.list'),
	},
	registrationTypes: {
		create: operation('registrationTypes.create'),
		delete: operation('registrationTypes.delete'),
		list: operation('registrationTypes.list'),
		get: operation('registrationTypes.get'),
		update: operation('registrationTypes.update'),
	},
	audits: {
		listRegistrantSessions: operation('audits.listRegistrantSessions'),
		listSessions: operation('audits.listSessions'),
		listRegistrations: operation('audits.listRegistrations'),
	},
	attendance: {
		create: operation('attendance.create'),
		list: operation('attendance.list'),
		get: operation('attendance.get'),
		update: operation('attendance.update'),
	},
	sessions: {
		getFee: operation('sessions.getFee'),
		setFee: operation('sessions.setFee'),
		removeFee: operation('sessions.removeFee'),
		create: operation('sessions.create'),
		delete: operation('sessions.delete'),
		list: operation('sessions.list'),
		get: operation('sessions.get'),
		update: operation('sessions.update'),
		setSchedule: operation('sessions.setSchedule'),
	},
	sessionFields: {
		create: operation('sessionFields.create'),
		get: operation('sessionFields.get'),
		update: operation('sessionFields.update'),
		delete: operation('sessionFields.delete'),
		list: operation('sessionFields.list'),
	},
	sessionLocations: {
		create: operation('sessionLocations.create'),
		delete: operation('sessionLocations.delete'),
		list: operation('sessionLocations.list'),
		get: operation('sessionLocations.get'),
		update: operation('sessionLocations.update'),
	},
	scans: {
		create: operation('scans.create'),
		delete: operation('scans.delete'),
		list: operation('scans.list'),
	},
	speakers: {
		addSessions: operation('speakers.addSessions'),
		removeSession: operation('speakers.removeSession'),
		create: operation('speakers.create'),
		delete: operation('speakers.delete'),
		list: operation('speakers.list'),
		get: operation('speakers.get'),
	},
	sponsorVisits: {
		list: operation('sponsorVisits.list'),
		get: operation('sponsorVisits.get'),
	},
	sponsorFields: {
		create: operation('sponsorFields.create'),
		get: operation('sponsorFields.get'),
		update: operation('sponsorFields.update'),
		delete: operation('sponsorFields.delete'),
		list: operation('sponsorFields.list'),
	},
	sponsors: {
		create: operation('sponsors.create'),
		delete: operation('sponsors.delete'),
		list: operation('sponsors.list'),
		get: operation('sponsors.get'),
		update: operation('sponsors.update'),
	},
	surveys: {
		listQuestions: operation('surveys.listQuestions'),
		listResponses: operation('surveys.listResponses'),
		list: operation('surveys.list'),
		get: operation('surveys.get'),
		getResults: operation('surveys.getResults'),
		compareSessions: operation('surveys.compareSessions'),
	},
	tracks: {
		create: operation('tracks.create'),
		delete: operation('tracks.delete'),
		list: operation('tracks.list'),
		get: operation('tracks.get'),
		update: operation('tracks.update'),
	},
	transactions: {
		create: operation('transactions.create'),
		delete: operation('transactions.delete'),
		list: operation('transactions.list'),
		get: operation('transactions.get'),
	},
	webhookGroups: {
		create: operation('webhookGroups.create'),
		delete: operation('webhookGroups.delete'),
		list: operation('webhookGroups.list'),
		get: operation('webhookGroups.get'),
		update: operation('webhookGroups.update'),
	},
	webhooks: {
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
	},
};
