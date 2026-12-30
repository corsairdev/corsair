// Reading and saving calendars and events on the account's own server.
import type { Account, DavItem, DavRequest } from './dav';
import {
	account,
	child,
	childText,
	dav,
	escapeXml,
	ICloudCalendarError,
	idFromHref,
	mayHaveLanded,
	multistatus,
	notTaken,
	segment,
} from './dav';
import type { File } from './ics';
import { forgetNotified, parseFile, sameEvents, writeFile } from './ics';

const CALDAV = 'xmlns:c="urn:ietf:params:xml:ns:caldav"';
const APPLE = 'xmlns:a="http://apple.com/ns/ical/"';

export type Calendar = {
	id: string;
	name: string;
	color: string | null;
	description: string | null;
	readOnly: boolean;
	shared: boolean;
};

const CALENDAR_PROPS = `<d:propfind xmlns:d="DAV:" ${CALDAV} ${APPLE}><d:prop><d:displayname/><d:resourcetype/><d:current-user-privilege-set/><c:supported-calendar-component-set/><c:calendar-description/><a:calendar-color/></d:prop></d:propfind>`;

/** A calendar that holds events, or null for the inbox, the outbox and other folders beside them. */
function readCalendar(item: DavItem): Calendar | null {
	const { props } = item;
	const types = new Set(
		child(props, 'resourcetype')?.children.map((type) => type.name),
	);
	if (!types.has('calendar')) return null;
	const components = child(props, 'supported-calendar-component-set')?.children;
	// Lists from the old Reminders app are calendars too, but hold no events.
	if (components && !components.some((c) => c.attributes.name === 'VEVENT'))
		return null;
	const privileges = child(props, 'current-user-privilege-set')?.children;
	const may = new Set(
		privileges?.flatMap((entry) => entry.children.map((right) => right.name)),
	);
	const color = /^#[0-9a-f]{6}/i.exec(childText(props, 'calendar-color') ?? '');
	return {
		id: item.id,
		name: childText(props, 'displayname') ?? item.id,
		color: color ? color[0].toUpperCase() : null,
		description: childText(props, 'calendar-description') ?? null,
		readOnly:
			privileges !== undefined &&
			!['all', 'write', 'write-content', 'bind'].some((right) =>
				may.has(right),
			),
		shared: types.has('shared') || types.has('shared-owner'),
	};
}

export async function listCalendars(key: string, op: string) {
	const { home } = await account(key);
	const request: DavRequest = {
		op,
		method: 'PROPFIND',
		url: home,
		headers: { Depth: '1' },
		body: CALENDAR_PROPS,
	};
	return multistatus(request, await dav(key, request)).flatMap(
		(item) => readCalendar(item) ?? [],
	);
}

/** The calendar iCloud puts new events in, or null when it doesn't say. */
export async function defaultCalendarId(
	key: string,
	op: string,
): Promise<string | null> {
	const { home } = await account(key);
	const request: DavRequest = {
		op,
		method: 'PROPFIND',
		url: `${home}inbox/`,
		headers: { Depth: '0' },
		body: `<d:propfind xmlns:d="DAV:" ${CALDAV}><d:prop><c:schedule-default-calendar-URL/></d:prop></d:propfind>`,
	};
	const [item] = multistatus(request, await dav(key, request));
	const url = item && child(item.props, 'schedule-default-calendar-URL');
	// iCloud writes the address straight into the element, where the RFC has an href.
	const address = (childText(url, 'href') ?? url?.text.trim()) || null;
	return address ? idFromHref(address) : null;
}

export async function getCalendar(key: string, op: string, calendarId: string) {
	const request: DavRequest = {
		op,
		method: 'PROPFIND',
		url: await calendarUrl(key, calendarId),
		headers: { Depth: '0' },
		body: CALENDAR_PROPS,
	};
	const [item] = multistatus(request, await dav(key, request));
	const calendar = item && readCalendar(item);
	if (!calendar)
		throw new ICloudCalendarError(
			'That id is not a calendar with events. Take one from calendars.list.',
			'not_found',
		);
	return calendar;
}

export async function calendarUrl(key: string, calendarId: string) {
	const { home } = await account(key);
	return `${home}${segment(calendarId)}/`;
}

const eventUrl = async (key: string, calendarId: string, eventId: string) =>
	(await calendarUrl(key, calendarId)) + segment(eventId);

type Look = { name?: string; color?: string; description?: string };
const lookXml = ({ name, color, description }: Look) =>
	[
		name === undefined
			? ''
			: `<d:displayname>${escapeXml(name)}</d:displayname>`,
		color === undefined
			? ''
			: // Apple writes the opacity after the color.
				`<a:calendar-color>${color.toUpperCase()}FF</a:calendar-color>`,
		description === undefined
			? ''
			: `<c:calendar-description>${escapeXml(description)}</c:calendar-description>`,
	].join('');

export async function makeCalendar(key: string, id: string, look: Look) {
	await dav(key, {
		op: 'calendars.create',
		method: 'MKCALENDAR',
		url: await calendarUrl(key, id),
		write: true,
		body: `<c:mkcalendar xmlns:d="DAV:" ${CALDAV} ${APPLE}><d:set><d:prop>${lookXml(look)}<c:supported-calendar-component-set><c:comp name="VEVENT"/></c:supported-calendar-component-set></d:prop></d:set></c:mkcalendar>`,
	});
}

export async function changeCalendar(key: string, id: string, look: Look) {
	const request: DavRequest = {
		op: 'calendars.update',
		method: 'PROPPATCH',
		url: await calendarUrl(key, id),
		write: true,
		body: `<d:propertyupdate xmlns:d="DAV:" ${CALDAV} ${APPLE}><d:set><d:prop>${lookXml(look)}</d:prop></d:set></d:propertyupdate>`,
	};
	// PROPPATCH answers 207 even when it refused every property.
	const [item] = multistatus(request, await dav(key, request));
	if (item?.props.children.length) return;
	if (!item?.refused)
		throw new ICloudCalendarError(
			'iCloud did not say whether it changed the calendar. Read it before you try again.',
			'bad_reply',
		);
	notTaken();
	throw new ICloudCalendarError(
		'iCloud did not change the calendar. It may be read-only for you.',
		'refused',
	);
}

export type StoredEvent = {
	calendarId: string;
	id: string;
	etag: string | null;
	/** The file as iCloud sent it. Parsed one by one, so a broken one spoils nothing else. */
	ics: string;
};

const utcStamp = (utc: number) =>
	`${new Date(utc).toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`;

export async function findEvents(
	key: string,
	op: string,
	calendarId: string,
	from: number,
	to: number,
): Promise<(Omit<StoredEvent, 'ics'> & { ics: string | null })[]> {
	const request: DavRequest = {
		op,
		method: 'REPORT',
		url: await calendarUrl(key, calendarId),
		headers: { Depth: '1' },
		body: `<c:calendar-query xmlns:d="DAV:" ${CALDAV}><d:prop><d:getetag/><c:calendar-data/></d:prop><c:filter><c:comp-filter name="VCALENDAR"><c:comp-filter name="VEVENT"><c:time-range start="${utcStamp(from)}" end="${utcStamp(to)}"/></c:comp-filter></c:comp-filter></c:filter></c:calendar-query>`,
	};
	return multistatus(request, await dav(key, request))
		.filter((item) => item.id !== calendarId)
		.map((item) => ({
			calendarId,
			id: item.id,
			etag: childText(item.props, 'getetag') ?? null,
			// null when iCloud names the event but fails to send it. The caller has to say so.
			ics: childText(item.props, 'calendar-data') ?? null,
		}));
}

export async function readEvent(
	key: string,
	op: string,
	calendarId: string,
	id: string,
): Promise<StoredEvent> {
	const reply = await dav(key, {
		op,
		method: 'GET',
		url: await eventUrl(key, calendarId, id),
		headers: { Accept: 'text/calendar' },
	});
	return { calendarId, id, etag: reply.etag, ics: reply.text };
}

/** Saves the file and returns its new etag. `etag` null means it must not exist yet. */
export async function saveEvent(
	key: string,
	op: string,
	calendarId: string,
	id: string,
	file: File,
	etag: string | null,
): Promise<string | null> {
	const body = writeFile(file);
	try {
		const reply = await dav(key, {
			op,
			method: 'PUT',
			url: await eventUrl(key, calendarId, id),
			write: true,
			headers: {
				'Content-Type': 'text/calendar; charset=utf-8',
				...(etag === null ? { 'If-None-Match': '*' } : { 'If-Match': etag }),
			},
			body,
		});
		return reply.etag;
	} catch (error) {
		// Without an answer to a new event, look whether it is there before anyone tries
		// again and makes a second one. Another event can be under the same uid, so it
		// counts only when it says all that this one does.
		if (etag === null && mayHaveLanded(error)) {
			const there = await readEvent(key, op, calendarId, id).catch(() => null);
			try {
				if (there && sameEvents(parseFile(there.ics), parseFile(body)))
					return there.etag;
			} catch {
				// What is there can't be read, so it stays unknown whose it is.
			}
		}
		throw error;
	}
}

const changed = () =>
	new ICloudCalendarError(
		'The event changed since you read it, so nothing was saved. Read it again and repeat the change.',
		'changed',
	);

/**
 * Reads an event, changes it and saves it, refusing when someone else changed
 * it in between. Returns the event as it now is.
 */
export async function editEvent(
	key: string,
	op: string,
	where: { calendarId: string; eventId: string; etag?: string },
	change: (file: File, me: Account) => void,
): Promise<{ file: File; etag: string | null }> {
	const me = await account(key);
	const current = await readEvent(key, op, where.calendarId, where.eventId);
	if (where.etag && current.etag && where.etag !== current.etag)
		throw changed();
	if (!current.etag)
		throw new ICloudCalendarError(
			'iCloud gave no version for this event, so it was left alone.',
			'no_etag',
		);
	const file = parseFile(current.ics);
	change(file, me);
	forgetNotified(file);
	const etag = await saveEvent(
		key,
		op,
		where.calendarId,
		where.eventId,
		file,
		current.etag,
	);
	return { file, etag };
}

export async function deleteItem(
	key: string,
	op: string,
	url: string,
	etag?: string,
) {
	const request: DavRequest = {
		op,
		method: 'DELETE',
		url,
		write: true,
		headers: etag ? { 'If-Match': etag } : {},
	};
	const reply = await dav(key, request);
	// A calendar that could not be emptied: 207, naming what is left (RFC 4918 section 9.6.1).
	if (
		reply.status === 207 &&
		multistatus(request, reply).some(({ status = 200 }) => status >= 400)
	)
		throw new ICloudCalendarError(
			'iCloud deleted only a part of it. Look at what is left before you try again.',
			'partly_deleted',
		);
}

export async function deleteEvent(
	key: string,
	calendarId: string,
	eventId: string,
	etag?: string,
) {
	await deleteItem(
		key,
		'events.delete',
		await eventUrl(key, calendarId, eventId),
		etag,
	);
}

export async function moveEvent(
	key: string,
	from: { calendarId: string; eventId: string; etag?: string },
	toCalendarId: string,
) {
	// iCloud moves an event whatever If-Match says (measured 2026-12-24), so the
	// version is compared here, right before.
	if (from.etag) {
		const now = await readEvent(
			key,
			'events.move',
			from.calendarId,
			from.eventId,
		);
		if (now.etag !== from.etag) throw changed();
	}
	await dav(key, {
		op: 'events.move',
		method: 'MOVE',
		url: await eventUrl(key, from.calendarId, from.eventId),
		write: true,
		headers: {
			Destination: await eventUrl(key, toCalendarId, from.eventId),
			Overwrite: 'F',
		},
	});
}
