import type { OperationCoverage, RemoteToolCoverage } from 'corsair/core';
import type { GoogleCalendarEndpointInputs } from '../endpoints/types';

const FEWER_FIELDS =
	'No kind, etag, iCalUID, sequence, source or conference id, nothing about working location, focus time or out of office, no anyoneCanAddSelf, locked, privateCopy or attendeesOmitted, and attachments have only a title and a link.';
const ASKS_FOR_GUESTS =
	'Google asks the person to approve it when the event has other guests.';

/** Every operation of the googlecalendar plugin, and what it becomes here. The README's table is printed from this. */
export const operations: Record<string, OperationCoverage> = {
	'events.create': {
		tool: 'create_event',
		differs: `${ASKS_FOR_GUESTS} The signed-in person is added as a guest when there are others. sendUpdates works; the googlecalendar plugin ignores it here. ${FEWER_FIELDS}`,
		refuses:
			'an event without a title, start or end, or with a day at one end and a time at the other; two time zones; a guest without an email or with a comment; a tentative, cancelled or confidential one; birthday, fromGmail and workingLocation events; a meeting link (conferenceDataVersion); attachments, source, anyoneCanAddSelf, sequence, originalStartTime and recurringEventId',
	},
	'events.get': {
		tool: 'get_event',
		differs: FEWER_FIELDS,
		refuses: 'maxAttendees',
	},
	'events.getMany': {
		tool: 'list_events',
		differs: `Without timeMax it ends at the start of the third year from now, or from timeMin if that is later. A page is at most 250 events. No nextSyncToken. ${FEWER_FIELDS}`,
		refuses:
			'singleEvents other than true; a list without timeMin; updatedMin, iCalUID, showDeleted and showHiddenInvitations; a page token from the googlecalendar plugin',
	},
	'events.update': {
		tool: 'get_event, update_event, respond_to_event',
		differs: `${ASKS_FOR_GUESTS} The event is read first and only what changed is sent. A colour, reminders, guest permissions, and a guest's answer or name that are left out stay as they are. maxAttendees does nothing. ${FEWER_FIELDS}`,
		refuses:
			'what events.create refuses about times, visibility and guests without an email; attachments, source and anyoneCanAddSelf; a meeting link (conferenceDataVersion); a change to how it repeats, so recurrence must be sent back as it was †; a change to its status or to a guest who is already there, except your own answer (not back to needsAction) and its comment †; your answer together with another change †',
	},
	'events.delete': {
		tool: 'delete_event',
		differs: ASKS_FOR_GUESTS,
	},
	'calendar.getAvailability': {
		tool: 'list_events',
		differs:
			'Worked out from the events of each calendar: Google has no free/busy tool. A group is read as a calendar, so it comes back as not found.',
		refuses:
			'groupExpansionMax; calendarExpansionMax; more than 2,500 events in one calendar †',
	},
};

type Inputs = GoogleCalendarEndpointInputs;
type EventInput = Inputs['eventsCreate']['event'];

const LISTED = new Set([
	'calendarId',
	'timeMin',
	'timeMax',
	'timeZone',
	'singleEvents',
	'maxResults',
	'pageToken',
	'q',
	'orderBy',
]);
const WRITTEN = new Set([
	'summary',
	'description',
	'location',
	'start',
	'end',
	'attendees',
	'recurrence',
	'colorId',
	'transparency',
	'visibility',
	'eventType',
	'status',
	'reminders',
	'guestsCanModify',
	'guestsCanInviteOthers',
	'guestsCanSeeOtherGuests',
]);
/** What an event that was read has beside them. The normal API ignores these in an update too. */
const READ_ONLY = new Set([
	'id',
	'kind',
	'etag',
	'htmlLink',
	'created',
	'updated',
	'creator',
	'organizer',
	'iCalUID',
	'sequence',
	'hangoutLink',
	'conferenceData',
	'recurringEventId',
	'originalStartTime',
	'attendeesOmitted',
	'locked',
	'privateCopy',
	'endTimeUnspecified',
]);

const isSet = (value: unknown) => value !== undefined && value !== null;

function unknownField(value: object, known: (key: string) => boolean) {
	const key = Object.entries(value).find(
		([k, v]) => isSet(v) && !known(k),
	)?.[0];
	return key ? `Google's tools don't take ${key}.` : null;
}

function times(event: EventInput): string | null {
	const { start, end } = event;
	if (!(start?.date || start?.dateTime) || !(end?.date || end?.dateTime))
		return 'Google needs both start and end.';
	if (Boolean(start.date) !== Boolean(end.date))
		return 'start and end must both be days, or both be times.';
	return start.timeZone && end.timeZone && start.timeZone !== end.timeZone
		? 'Google takes one time zone for an event.'
		: null;
}

const guests = (event: EventInput) =>
	event.attendees?.some((a) => !a.email)
		? 'every attendee needs an email.'
		: null;

const CONFIDENTIAL = 'Google has no confidential visibility; use private.';
const MEETING = "Google's tools can't set a meeting link from these fields.";

const checks: { [operation: string]: (input: never) => string | null } = {
	'events.get': (i: Inputs['eventsGet']) =>
		unknownField(i, (k) => ['calendarId', 'id', 'timeZone'].includes(k)),
	'events.getMany': (i: Inputs['eventsGetMany']) =>
		unknownField(i, (k) => LISTED.has(k)) ??
		(i.singleEvents !== true
			? 'Google lists the occurrences of a repeating event. Set singleEvents to true.'
			: !i.timeMin
				? 'Google starts from now unless timeMin is given.'
				: i.pageToken && !i.pageToken.startsWith('mcp.')
					? 'this pageToken is from the normal Calendar API. Start again without it.'
					: null),
	'events.create': (i: Inputs['eventsCreate']) =>
		unknownField(i.event ?? {}, (k) => WRITTEN.has(k)) ??
		(!i.event?.summary
			? 'Google needs a title (summary).'
			: isSet(i.event.status) && i.event.status !== 'confirmed'
				? 'Google creates confirmed events only.'
				: i.event.visibility === 'confidential'
					? CONFIDENTIAL
					: ['birthday', 'fromGmail', 'workingLocation'].includes(
								i.event.eventType ?? '',
							)
						? `Google can't create a ${i.event.eventType} event from these fields.`
						: i.conferenceDataVersion
							? MEETING
							: i.event.attendees?.some((a) => a.comment)
								? "Google's tool takes no comment for a guest."
								: (times(i.event) ?? guests(i.event))),
	'events.update': (i: Inputs['eventsUpdate']) =>
		unknownField(i.event ?? {}, (k) => WRITTEN.has(k) || READ_ONLY.has(k)) ??
		times(i.event ?? {}) ??
		guests(i.event ?? {}) ??
		(i.event?.visibility === 'confidential'
			? CONFIDENTIAL
			: i.conferenceDataVersion
				? MEETING
				: null),
	'calendar.getAvailability': (i: Inputs['calendarGetAvailability']) =>
		unknownField(i, (k) =>
			['timeMin', 'timeMax', 'timeZone', 'items'].includes(k),
		),
};

export const remoteTools: RemoteToolCoverage = {
	operations,
	covers(operation, input) {
		if (!operations[operation]?.tool) return 'Google has no tool for it.';
		return checks[operation]?.((input ?? {}) as never) ?? null;
	},
};
