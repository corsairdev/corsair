import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GoToMeetingContext } from '../index';
import { routes } from './routes';
import {
	gotomeetingEndpointInputSchemas as inputs,
	gotomeetingEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

type Issue = z.core.$ZodIssue;
const place = (issue?: Issue) => issue?.path.join('.');

// Where a reply differs from GoTo's docs: the fields and the types, never a value.
function found(
	issue: Issue,
	above: PropertyKey[] = [],
): { path: PropertyKey[]; reason: string }[] {
	const path = [...above, ...issue.path];
	const reason = issue.message.replace(/^Invalid input: /, '');
	if (issue.code !== 'invalid_union') return [{ path, reason }];
	// GoTo has several forms for some replies. Take the one this reply comes
	// closest to: it got past the outer type, then has the fewest differences.
	const forms = issue.errors.filter((form) => form.length > 0);
	const outer = (form: Issue[]) => (form[0]?.path.length ? 0 : 1);
	const [closest] = [...forms].sort(
		(a, b) => outer(a) - outer(b) || a.length - b.length,
	);
	if (!closest) return [{ path, reason }];
	const tied = forms.filter(
		(form) => outer(closest) || form.length === closest.length,
	);
	return closest.flatMap((inner) => {
		// Tied forms that fail at the same place each accept something there.
		const accepted = tied.flatMap((form) =>
			form.flatMap((other) =>
				other.code === 'invalid_type' && place(other) === place(inner)
					? [other.expected]
					: [],
			),
		);
		return found(inner, path).map((field) =>
			accepted.length > 1
				? {
						...field,
						reason: field.reason.replace(
							/^expected \w+/,
							'expected ' + [...new Set(accepted)].join(' or '),
						),
					}
				: field,
		);
	});
}

// Up to five fields, each once however many rows have it.
function differences(error: z.ZodError): string {
	const fields = new Map<string, string>();
	for (const { path, reason } of error.issues.flatMap((i) => found(i))) {
		const field = path.filter((part) => typeof part !== 'number').join('.');
		if (!fields.has(field)) fields.set(field, path.join('.') + ': ' + reason);
	}
	const list = [...fields.values()].slice(0, 5).join('; ');
	return (list.startsWith(':') ? '' : ' at ') + list;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GoToMeetingContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		// In a one-click connection the app is Corsair's. Its signing key covers
		// every customer, so no single account may read or replace it.
		if (
			id === 'webinarHooks.createSigningKey' &&
			ctx.options?.authType === 'managed'
		)
			throw new Error(
				'GoToMeeting webinarHooks.createSigningKey needs your own GoTo app. A one-click connection shares its signing key with other accounts.',
			);
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid GoToMeeting ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty GoToMeeting ' +
					id +
					' response' +
					differences(output.error) +
					'.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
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
	identity: { me: operation('identity.me') },
	meetingReports: {
		organizerAttendees: operation('meetingReports.organizerAttendees'),
		organizerHistory: operation('meetingReports.organizerHistory'),
		organizerUpcoming: operation('meetingReports.organizerUpcoming'),
		groupAttendees: operation('meetingReports.groupAttendees'),
		groupHistory: operation('meetingReports.groupHistory'),
		groupUpcoming: operation('meetingReports.groupUpcoming'),
	},
	meetingSessions: {
		remove: operation('meetingSessions.remove'),
		removeAttendees: operation('meetingSessions.removeAttendees'),
		deleteRecordings: operation('meetingSessions.deleteRecordings'),
	},
	meetings: {
		history: operation('meetings.history'),
		historyById: operation('meetings.historyById'),
		upcoming: operation('meetings.upcoming'),
		create: operation('meetings.create'),
		createWithCoorganizers: operation('meetings.createWithCoorganizers'),
		get: operation('meetings.get'),
		cancel: operation('meetings.cancel'),
		replace: operation('meetings.replace'),
		getHostUrl: operation('meetings.getHostUrl'),
		attendees: operation('meetings.attendees'),
		profile: operation('meetings.profile'),
	},
	webinars: {
		listForAccount: operation('webinars.listForAccount'),
		list: operation('webinars.list'),
		create: operation('webinars.create'),
		schedule: operation('webinars.schedule'),
		inSession: operation('webinars.inSession'),
		get: operation('webinars.get'),
		replace: operation('webinars.replace'),
		cancel: operation('webinars.cancel'),
		attendees: operation('webinars.attendees'),
		times: operation('webinars.times'),
		getAudio: operation('webinars.getAudio'),
		updateAudio: operation('webinars.updateAudio'),
		performance: operation('webinars.performance'),
		getStartUrl: operation('webinars.getStartUrl'),
		copy: operation('webinars.copy'),
	},
	webinarSessions: {
		listForOrganizer: operation('webinarSessions.listForOrganizer'),
		list: operation('webinarSessions.list'),
		get: operation('webinarSessions.get'),
		attendees: operation('webinarSessions.attendees'),
		attendee: operation('webinarSessions.attendee'),
		pollAnswers: operation('webinarSessions.pollAnswers'),
		questionsByAttendee: operation('webinarSessions.questionsByAttendee'),
		surveyAnswers: operation('webinarSessions.surveyAnswers'),
		performance: operation('webinarSessions.performance'),
		polls: operation('webinarSessions.polls'),
		questions: operation('webinarSessions.questions'),
		surveys: operation('webinarSessions.surveys'),
	},
	coorganizers: {
		list: operation('coorganizers.list'),
		invite: operation('coorganizers.invite'),
		remove: operation('coorganizers.remove'),
		resendInvitation: operation('coorganizers.resendInvitation'),
	},
	panelists: {
		list: operation('panelists.list'),
		invite: operation('panelists.invite'),
		resendInvitation: operation('panelists.resendInvitation'),
		remove: operation('panelists.remove'),
	},
	registrants: {
		register: operation('registrants.register'),
		list: operation('registrants.list'),
		cancel: operation('registrants.cancel'),
		get: operation('registrants.get'),
		fields: operation('registrants.fields'),
	},
	recordings: {
		search: operation('recordings.search'),
		searchForAccount: operation('recordings.searchForAccount'),
		list: operation('recordings.list'),
	},
	webinarHooks: {
		createSigningKey: operation('webinarHooks.createSigningKey'),
		list: operation('webinarHooks.list'),
		get: operation('webinarHooks.get'),
		listSubscriptions: operation('webinarHooks.listSubscriptions'),
		getSubscription: operation('webinarHooks.getSubscription'),
	},
	trainings: {
		create: operation('trainings.create'),
		schedule: operation('trainings.schedule'),
		list: operation('trainings.list'),
		get: operation('trainings.get'),
		cancel: operation('trainings.cancel'),
		getManageUrl: operation('trainings.getManageUrl'),
		updateDetails: operation('trainings.updateDetails'),
		organizers: operation('trainings.organizers'),
		replaceOrganizers: operation('trainings.replaceOrganizers'),
		updateRegistration: operation('trainings.updateRegistration'),
		getStartUrl: operation('trainings.getStartUrl'),
		getHostUrl: operation('trainings.getHostUrl'),
		updateTimes: operation('trainings.updateTimes'),
	},
	trainingRecordings: {
		list: operation('trainingRecordings.list'),
		downloadUrl: operation('trainingRecordings.downloadUrl'),
	},
	trainingRegistrants: {
		register: operation('trainingRegistrants.register'),
		list: operation('trainingRegistrants.list'),
		get: operation('trainingRegistrants.get'),
		cancel: operation('trainingRegistrants.cancel'),
	},
	trainingReports: {
		sessions: operation('trainingReports.sessions'),
		attendees: operation('trainingReports.attendees'),
		sessionsByTraining: operation('trainingReports.sessionsByTraining'),
		tests: operation('trainingReports.tests'),
		polls: operation('trainingReports.polls'),
		surveys: operation('trainingReports.surveys'),
		testSubmissions: operation('trainingReports.testSubmissions'),
		pollSubmissions: operation('trainingReports.pollSubmissions'),
		surveySubmissions: operation('trainingReports.surveySubmissions'),
	},
};
