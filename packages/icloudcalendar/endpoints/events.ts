import { createHash, randomUUID } from 'node:crypto';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { z } from 'zod';
import { account, ICloudCalendarError } from '../dav';
import type { CalendarEvent, File, Occurrence } from '../ics';
import {
	addGuests,
	answer,
	createFile,
	describeEvent,
	findOccurrence,
	hasGuests,
	isOrganizer,
	occurrences,
	parseFile,
	removeGuests,
	removeOccurrence,
	splitForImport,
	updateOccurrence,
	updateSeries,
	whole,
} from '../ics';
import type { Calendar } from '../store';
import {
	defaultCalendarId,
	deleteEvent,
	editEvent,
	findEvents,
	listCalendars,
	moveEvent,
	readEvent,
	saveEvent,
} from '../store';
import type { Zone } from '../time';
import { DAY, instant, readWhen, UTC, zoneOrThrow } from '../time';
import { operation } from './operation';
import { schemas } from './types';

type Problem = { calendarId: string; eventId: string | null; reason: string };
export type Range = { from: string; to: string; timeZone?: string };

/** iCloud slows an account down when it asks for everything at once. */
const AT_ONCE = 4;
const LONGEST = 10 * 366 * DAY;
const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
const MAX_IMPORT_EVENTS = 200;

const invalid = (message: string) =>
	new ICloudCalendarError(message, 'invalid');

async function inBatches<T, R>(items: T[], run: (item: T) => Promise<R>) {
	const results: R[] = [];
	for (let i = 0; i < items.length; i += AT_ONCE)
		results.push(...(await Promise.all(items.slice(i, i + AT_ONCE).map(run))));
	return results;
}

export function readRange({ from, to, timeZone }: Range) {
	const show = timeZone ? zoneOrThrow(timeZone) : undefined;
	const zone = show ?? UTC;
	const start = instant(readWhen(from, 'from', zone), zone);
	const end = instant(readWhen(to, 'to', zone), zone);
	if (end <= start) throw invalid('to must be later than from.');
	if (end - start > LONGEST)
		throw invalid('Ask for ten years at most in one call.');
	return { start, end, zone, show };
}

export type Found = {
	occurrence: Occurrence;
	file: File;
	place: { id: string; calendarId: string; etag: string | null };
	calendar: Calendar | undefined;
	begins: number;
};

/** Every event in the range, soonest first, with what could not be read beside it. */
export async function search(
	key: string,
	op: string,
	range: Range & { calendarIds?: string[] },
) {
	const { start, end, zone, show } = readRange(range);
	const all = await listCalendars(key, op);
	const wanted = range.calendarIds
		? [...new Set(range.calendarIds)]
		: all.map((calendar) => calendar.id);
	const problems: Problem[] = [];
	const found: Found[] = [];
	await inBatches(wanted, async (calendarId) => {
		const calendar = all.find(({ id }) => id === calendarId);
		if (!calendar) {
			problems.push({
				calendarId,
				eventId: null,
				reason: 'There is no calendar with this id.',
			});
			return;
		}
		try {
			for (const stored of await findEvents(key, op, calendarId, start, end)) {
				try {
					const file = parseFile(stored.ics);
					for (const occurrence of occurrences(file, start, end, zone))
						found.push({
							occurrence,
							file,
							calendar,
							place: { id: stored.id, calendarId, etag: stored.etag },
							begins: instant(occurrence.start, zone),
						});
				} catch (error) {
					problems.push({
						calendarId,
						eventId: stored.id,
						reason:
							error instanceof ICloudCalendarError
								? error.message
								: 'The plugin could not read this event.',
					});
				}
			}
		} catch (error) {
			// One calendar that fails leaves the rest useful. A refused login or a limit stops everything.
			if (
				wanted.length === 1 ||
				!(error instanceof ApiError || error instanceof ICloudCalendarError) ||
				(error instanceof ApiError && [401, 429].includes(error.status))
			)
				throw error;
			problems.push({ calendarId, eventId: null, reason: error.message });
		}
	});
	if (wanted.length && !found.length && problems.length === wanted.length) {
		const [first] = problems;
		if (first && problems.every((problem) => problem.eventId === null))
			throw new ICloudCalendarError(first.reason, 'not_found');
	}
	found.sort((a, b) => a.begins - b.begins);
	return { found, problems, show, zone };
}

const fold = (value: string) =>
	value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();

function matches(event: CalendarEvent, words: string[]): boolean {
	const text = fold(
		[
			event.title,
			event.description,
			event.location,
			event.organizer?.name,
			event.organizer?.email,
			...event.attendees.flatMap((guest) => [guest.name, guest.email]),
		]
			.filter(Boolean)
			.join('\n'),
	);
	return words.every((word) => text.includes(word));
}

type Where = { calendarId: string; eventId: string; etag?: string };

/** The saved event as the caller will read it next. */
async function described(
	key: string,
	{ calendarId, eventId }: Where,
	{ file, etag }: { file: File; etag: string | null },
	occurrence?: string,
	show?: Zone,
) {
	const { addresses } = await account(key);
	return {
		event: describeEvent(
			occurrence ? findOccurrence(file, occurrence) : whole(file),
			{ id: eventId, calendarId, etag },
			file,
			addresses,
			show,
		),
	};
}

type ChangeInput = z.output<typeof schemas.eventsUpdate.input>;

async function change(key: string, op: string, input: ChangeInput) {
	const { calendarId, eventId, etag, occurrence, ...fields } = input;
	if (!Object.values(fields).some((value) => value !== undefined))
		throw invalid('Send at least one field to change.');
	const saved = await editEvent(
		key,
		op,
		{ calendarId, eventId, etag },
		(file, me) => {
			const { part } = occurrence
				? findOccurrence(file, occurrence)
				: whole(file);
			if (!isOrganizer(part, me.addresses)) {
				const { alerts, showAs, ...theirs } = fields;
				if (Object.values(theirs).some((value) => value !== undefined))
					throw new ICloudCalendarError(
						'Someone else organizes this event, so only your own alerts and showAs can change. To answer the invitation, use events.respond.',
						'not_organizer',
					);
			} else if (op === 'events.update' && hasGuests(part, me.addresses))
				throw new ICloudCalendarError(
					'This event has guests, and iCloud emails them about changes. Use events.updateAndNotify.',
					'has_guests',
				);
			if (occurrence) updateOccurrence(file, occurrence, fields);
			else updateSeries(file, fields);
		},
	);
	return described(key, { calendarId, eventId }, saved, occurrence);
}

export const events = {
	list: operation({
		...schemas.eventsList,
		riskLevel: 'read',
		description:
			'List or search the events in a date range, in all calendars or some. A repeating event appears once for each date',
		run: async (key, { query, limit, ...range }) => {
			const { found, problems, show } = await search(key, 'events.list', range);
			const { addresses } = await account(key);
			const words = query ? fold(query).split(/\s+/).filter(Boolean) : [];
			const listed = [];
			let truncated = false;
			for (const { occurrence, place, file, calendar } of found) {
				const event = describeEvent(occurrence, place, file, addresses, show);
				if (words.length && !matches(event, words)) continue;
				if (listed.length === limit) {
					truncated = true;
					break;
				}
				listed.push({ ...event, calendarName: calendar?.name ?? null });
			}
			return { events: listed, truncated, problems };
		},
	}),
	get: operation({
		...schemas.eventsGet,
		riskLevel: 'read',
		description: 'Get one event, or one date of a repeating event',
		run: async (key, { calendarId, eventId, occurrence, timeZone }) => {
			const stored = await readEvent(key, 'events.get', calendarId, eventId);
			return described(
				key,
				{ calendarId, eventId },
				{ file: parseFile(stored.ics), etag: stored.etag },
				occurrence,
				timeZone ? zoneOrThrow(timeZone) : undefined,
			);
		},
	}),
	create: operation({
		...schemas.eventsCreate,
		riskLevel: 'write',
		description:
			'Add an event to a calendar, once or repeating. To invite people, call events.invite afterwards',
		run: async (key, { calendarId: given, uid, ...fields }) => {
			const id = uid ?? randomUUID().toUpperCase();
			const file = createFile(fields, id);
			const calendarId =
				given ?? (await defaultCalendarId(key, 'events.create'));
			if (!calendarId)
				throw invalid(
					'iCloud does not say which calendar is the default. Send a calendarId from calendars.list.',
				);
			const eventId = `${id}.ics`;
			const etag = await saveEvent(
				key,
				'events.create',
				calendarId,
				eventId,
				file,
				null,
			);
			return described(key, { calendarId, eventId }, { file, etag });
		},
	}),
	update: operation({
		...schemas.eventsUpdate,
		riskLevel: 'write',
		description:
			'Change an event, its whole series, or one date of it. Only the fields you send change. Refuses an event with guests: use events.updateAndNotify for those',
		run: (key, input) => change(key, 'events.update', input),
	}),
	updateAndNotify: operation({
		...schemas.eventsUpdateAndNotify,
		riskLevel: 'destructive',
		description:
			'Change an event that has guests. iCloud emails them about the change',
		run: (key, input) => change(key, 'events.updateAndNotify', input),
	}),
	move: operation({
		...schemas.eventsMove,
		riskLevel: 'write',
		description: 'Move an event to another calendar in the same account',
		run: async (key, { calendarId, eventId, toCalendarId }) => {
			if (calendarId === toCalendarId)
				throw invalid('The event is already in that calendar.');
			await moveEvent(key, { calendarId, eventId }, toCalendarId);
			return { eventId, calendarId: toCalendarId };
		},
	}),
	delete: operation({
		...schemas.eventsDelete,
		riskLevel: 'destructive',
		description:
			'Delete an event, its whole series, or one date of it. Guests get a cancellation; deleting an invitation declines it',
		run: async (key, { calendarId, eventId, occurrence, etag }) => {
			if (occurrence)
				await editEvent(
					key,
					'events.delete',
					{ calendarId, eventId, etag },
					(file) => removeOccurrence(file, occurrence),
				);
			else await deleteEvent(key, calendarId, eventId, etag);
			return {
				deleted: true as const,
				eventId,
				occurrence: occurrence ?? null,
			};
		},
	}),
	invite: operation({
		...schemas.eventsInvite,
		riskLevel: 'destructive',
		description: 'Add guests to an event. iCloud emails each one an invitation',
		run: async (key, { calendarId, eventId, guests, etag }) => {
			let invited = 0;
			const saved = await editEvent(
				key,
				'events.invite',
				{ calendarId, eventId, etag },
				(file, me) => {
					if (!isOrganizer(whole(file).part, me.addresses))
						throw new ICloudCalendarError(
							'Someone else organizes this event, so only they can invite people.',
							'not_organizer',
						);
					invited = addGuests(file, guests, me);
					if (!invited)
						throw invalid('Everyone in guests is on the event already.');
				},
			);
			return {
				...(await described(key, { calendarId, eventId }, saved)),
				invited,
			};
		},
	}),
	uninvite: operation({
		...schemas.eventsUninvite,
		riskLevel: 'destructive',
		description:
			'Take guests off an event. iCloud emails each one a cancellation',
		run: async (key, { calendarId, eventId, emails, etag }) => {
			let removed = 0;
			const saved = await editEvent(
				key,
				'events.uninvite',
				{ calendarId, eventId, etag },
				(file, me) => {
					if (!isOrganizer(whole(file).part, me.addresses))
						throw new ICloudCalendarError(
							'Someone else organizes this event, so only they can change the guests.',
							'not_organizer',
						);
					removed = removeGuests(file, emails, me.addresses);
					if (!removed)
						throw invalid('None of these addresses are guests of the event.');
				},
			);
			return {
				...(await described(key, { calendarId, eventId }, saved)),
				removed,
			};
		},
	}),
	respond: operation({
		...schemas.eventsRespond,
		riskLevel: 'destructive',
		description:
			'Accept, decline or tentatively accept an invitation. iCloud tells the organizer',
		run: async (key, { calendarId, eventId, response, etag }) => {
			const saved = await editEvent(
				key,
				'events.respond',
				{ calendarId, eventId, etag },
				(file, me) => {
					if (isOrganizer(whole(file).part, me.addresses))
						throw new ICloudCalendarError(
							'This is your own event, not an invitation.',
							'own_event',
						);
					answer(file, response, me.addresses);
				},
			);
			return described(key, { calendarId, eventId }, saved);
		},
	}),
	export: operation({
		...schemas.eventsExport,
		riskLevel: 'read',
		description: 'Get an event as an .ics file, to hand to another app',
		run: async (key, { calendarId, eventId }) => {
			const { ics } = await readEvent(
				key,
				'events.export',
				calendarId,
				eventId,
			);
			return toFileOutput(Buffer.from(ics, 'utf8'), 'text/calendar', {
				filename: /\.ics$/i.test(eventId) ? eventId : `${eventId}.ics`,
			});
		},
	}),
	import: operation({
		...schemas.eventsImport,
		riskLevel: 'write',
		description:
			'Add the events of an .ics file to a calendar. Guest lists are left out, so nobody is emailed',
		run: async (key, { calendarId, file }) => {
			const { bytes } = await resolveFileInput(file, {
				maxBytes: MAX_IMPORT_BYTES,
				fallbackName: 'events.ics',
			});
			const parts = splitForImport(
				parseFile(
					Buffer.from(bytes)
						.toString('utf8')
						.replace(/^\uFEFF/, ''),
				),
			);
			if (!parts.length) throw invalid('The file has no events in it.');
			if (parts.length > MAX_IMPORT_EVENTS)
				throw invalid(
					`The file has ${parts.length} events. Import ${MAX_IMPORT_EVENTS} at most in one call.`,
				);
			const imported: { eventId: string; title: string }[] = [];
			const failed: { title: string; reason: string }[] = [];
			await inBatches(parts, async (part) => {
				const title = String(
					whole(part.file).part.getFirstPropertyValue('summary') ?? '',
				);
				// A uid can be anything, a file name can't. The same event always gets the same name.
				const eventId = /^[\w.@-]{1,150}$/.test(part.uid)
					? `${part.uid}.ics`
					: `${createHash('sha256').update(part.uid).digest('hex').slice(0, 40)}.ics`;
				try {
					await saveEvent(
						key,
						'events.import',
						calendarId,
						eventId,
						part.file,
						null,
					);
					imported.push({ eventId, title });
				} catch (error) {
					if (
						!(error instanceof ApiError) &&
						!(error instanceof ICloudCalendarError)
					)
						throw error;
					failed.push({ title, reason: error.message });
				}
			});
			if (!imported.length && failed[0])
				throw new ICloudCalendarError(
					`Nothing was imported. ${failed[0].reason}`,
					'refused',
				);
			return { imported, failed };
		},
	}),
};
