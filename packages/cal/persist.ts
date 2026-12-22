import { asRecord, firstString } from 'corsair/core';
import type { z } from 'zod';
import type { CalContext } from './index';
import { CalSchema } from './schema';
import { CalBooking } from './schema/database';

type Entity = keyof typeof CalSchema.entities;
type CachedEntity = Exclude<Entity, 'bookings'>;

const deletedId: Record<CachedEntity, readonly string[]> = {
	eventTypes: ['eventTypeId'],
	schedules: ['scheduleId'],
	webhooks: ['webhookId'],
	teams: ['teamId'],
	contacts: ['id'],
	events: ['uuid'],
	workflows: ['workflowId'],
	routingForms: ['routingFormId'],
	outOfOffice: ['oooId', 'outOfOfficeId', 'id'],
	eventTypeSequences: ['uid'],
};

const entityGroups: Record<string, Entity> = {
	bookings: 'bookings',
	teamBookings: 'bookings',
	orgBookings: 'bookings',
	orgTeamBookings: 'bookings',
	orgUserBookings: 'bookings',
	eventTypes: 'eventTypes',
	teamEventTypes: 'eventTypes',
	orgTeamEventTypes: 'eventTypes',
	schedules: 'schedules',
	orgSchedules: 'schedules',
	teamSchedules: 'schedules',
	orgTeamSchedules: 'schedules',
	orgUserSchedules: 'schedules',
	orgTeamUserSchedules: 'schedules',
	webhooks: 'webhooks',
	orgWebhooks: 'webhooks',
	eventTypeWebhooks: 'webhooks',
	teamEventTypeWebhooks: 'webhooks',
	teams: 'teams',
	orgTeams: 'teams',
	contacts: 'contacts',
	events: 'events',
	teamEvents: 'events',
	workflows: 'workflows',
	orgTeamWorkflows: 'workflows',
	routingForms: 'routingForms',
	orgRoutingForms: 'routingForms',
	orgTeamRoutingForms: 'routingForms',
	outOfOffice: 'outOfOffice',
	teamUserOutOfOffice: 'outOfOffice',
	orgUserOutOfOffice: 'outOfOffice',
	eventTypeSequences: 'eventTypeSequences',
	orgTeamEventTypeSequences: 'eventTypeSequences',
};

const resourceActions = new Set([
	'list',
	'get',
	'create',
	'update',
	'delete',
	'listAll',
	'listMine',
	'getDefault',
	'getBySeat',
	'duplicate',
	'publish',
	'cancel',
	'confirm',
	'decline',
	'reschedule',
	'updateLocation',
	'reassign',
	'reassignToHost',
	'markAbsent',
	'listForRoutingForms',
	'createForRoutingForms',
	'getForRoutingForms',
	'updateForRoutingForms',
	'deleteForRoutingForms',
	'deleteAll',
]);

const statusByTrigger: Record<string, string> = {
	BOOKING_CREATED: 'accepted',
	BOOKING_REQUESTED: 'pending',
	BOOKING_REJECTED: 'rejected',
	BOOKING_CANCELLED: 'cancelled',
	BOOKING_RESCHEDULED: 'accepted',
	BOOKING_PAID: 'accepted',
};

// A booking never leaves these. Cal stamps `createdAt` when it builds a
// delivery, so a BOOKING_REQUESTED can be stamped after its BOOKING_REJECTED.
const finalStatuses = new Set(['cancelled', 'rejected']);

const inFlightBookings = new Map<string, Promise<unknown>>();

function timestamp(value: unknown): number {
	return typeof value === 'string' ? Date.parse(value) || 0 : 0;
}

function bookingStatus(value: unknown): string | undefined {
	if (typeof value !== 'string') return undefined;
	return value.toLowerCase();
}

function withoutUndefined(
	record: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(record).filter(([, value]) => value !== undefined),
	);
}

function safeBookingFields(record: Record<string, unknown>) {
	// Fields are checked one by one, so an unexpected shape in one of them
	// leaves the rest of the booking stored.
	const safe: Record<string, unknown> = {};
	for (const [key, field] of Object.entries(CalBooking.shape)) {
		const parsed = field.safeParse(record[key]);
		if (parsed.success && parsed.data !== undefined) safe[key] = parsed.data;
	}
	return safe;
}

type RosterChange = 'add' | 'update' | 'remove';

/**
 * A seat or no-show event lists only the attendee it is about. The others stay
 * as they were, and so do the fields the event leaves out.
 */
function mergeAttendees(
	current: CalBooking | undefined,
	incoming: unknown,
	change: RosterChange,
	eventTime: string | undefined,
): Pick<CalBooking, 'attendees' | 'attendeeUpdatedAt'> {
	let merged = current?.attendees;
	let updatedAt = current?.attendeeUpdatedAt;
	const time = timestamp(eventTime);
	for (const value of Array.isArray(incoming) ? incoming : []) {
		const attendee = asRecord(value);
		const email = firstString([attendee?.email])?.toLowerCase();
		if (!attendee || !email) continue;
		const newest = Math.max(
			timestamp(updatedAt?.[email]),
			timestamp(current?.rosterUpdatedAt),
		);
		if (time && time <= newest) continue;
		if (eventTime) updatedAt = { ...updatedAt, [email]: eventTime };
		const known = merged?.some((other) => other.email.toLowerCase() === email);
		const update = {
			...withoutUndefined(attendee),
			// The API calls the webhook's `noShow` flag `absent`.
			...(typeof attendee.noShow === 'boolean'
				? { absent: attendee.noShow }
				: {}),
		};
		if (change === 'remove') {
			merged = merged?.filter((other) => other.email.toLowerCase() !== email);
		} else if (known) {
			merged = merged?.map((other) =>
				other.email.toLowerCase() === email ? { ...other, ...update } : other,
			);
		} else if (change === 'add') {
			const parsed = CalBooking.shape.attendees.safeParse([update]);
			if (parsed.success && parsed.data)
				merged = [...(merged ?? []), ...parsed.data];
		}
	}
	return { attendees: merged, attendeeUpdatedAt: updatedAt };
}

async function storeBooking(
	ctx: CalContext,
	record: Record<string, unknown>,
	eventTime?: string,
	roster?: RosterChange,
): Promise<string | undefined> {
	if (!ctx.database) return undefined;
	const db = ctx.db.bookings;
	const uid = typeof record.uid === 'string' ? record.uid : undefined;
	if (!db || !uid) return undefined;
	const account = await ctx.$getAccountId();
	const lockKey = JSON.stringify([account, uid]);
	const previous = inFlightBookings.get(lockKey);
	const write = (previous ?? Promise.resolve())
		.catch(() => undefined)
		.then(async () => {
			const existing = await db.findByEntityId(uid);
			const current = existing?.data;
			const incomingTime = timestamp(
				eventTime ?? record.updatedAt ?? record.createdAt,
			);
			const newest = Math.max(
				timestamp(current?.webhookUpdatedAt),
				timestamp(current?.updatedAt),
			);
			const status = bookingStatus(record.status);
			const ended =
				eventTime !== undefined &&
				current?.status !== undefined &&
				finalStatuses.has(current.status);
			const stale =
				current &&
				(incomingTime < newest ||
					(eventTime &&
						current.webhookUpdatedAt &&
						incomingTime <= timestamp(current.webhookUpdatedAt)));
			const rescheduledFromUid = firstString([
				record.rescheduledFromUid,
				record.rescheduleUid,
			]);
			const rescheduledToUid = firstString([record.rescheduledToUid]);
			const seats = roster
				? mergeAttendees(current, record.attendees, roster, eventTime)
				: undefined;
			if (stale) {
				// A late event still adds what no later one repeats: that the
				// booking ended, the bookings a reschedule links it to, and its seat.
				const kept = withoutUndefined({
					...(seats?.attendeeUpdatedAt !== current.attendeeUpdatedAt
						? seats
						: {}),
					rescheduledFromUid: current.rescheduledFromUid
						? undefined
						: rescheduledFromUid,
					rescheduledToUid: current.rescheduledToUid
						? undefined
						: rescheduledToUid,
					status:
						eventTime && !ended && status && finalStatuses.has(status)
							? status
							: undefined,
				});
				if (!Object.keys(kept).length) return existing?.id;
				const closed = await db.upsertByEntityId(uid, { ...current, ...kept });
				return closed.id;
			}
			const booking = safeBookingFields({
				...record,
				uid,
				id: record.id ?? record.bookingId,
				start: record.start ?? record.startTime,
				end: record.end ?? record.endTime,
				duration: record.duration ?? record.length,
				rescheduledFromUid,
				rescheduledToUid,
				...(seats ?? {
					attendees: record.attendees,
					rosterUpdatedAt: Array.isArray(record.attendees)
						? firstString([eventTime, record.updatedAt, record.createdAt])
						: undefined,
				}),
				status: ended ? current?.status : status,
			});
			const stored = await db.upsertByEntityId(uid, {
				...(current ? safeBookingFields(current) : {}),
				...withoutUndefined(booking),
				uid,
				...(eventTime
					? { webhookUpdatedAt: eventTime, updatedAt: eventTime }
					: {}),
			});
			return stored.id;
		});
	inFlightBookings.set(lockKey, write);
	try {
		return await write;
	} finally {
		if (inFlightBookings.get(lockKey) === write)
			inFlightBookings.delete(lockKey);
	}
}

/** One booking failing to store must not keep the others from being stored. */
async function storeEach(
	writes: readonly Promise<string | undefined>[],
): Promise<(string | undefined)[]> {
	const results = await Promise.allSettled(writes);
	const failed = results.filter(({ status }) => status === 'rejected').length;
	if (failed)
		console.warn(
			`Cal could not store ${failed} of ${results.length} bookings from a webhook`,
		);
	return results.map((result) =>
		result.status === 'fulfilled' ? result.value : undefined,
	);
}

export async function persistCalBookingEvent(
	ctx: CalContext,
	trigger: string,
	event: Record<string, unknown>,
): Promise<string | undefined> {
	if (trigger === 'SEQUENCE_BOOKING_CREATED') {
		const segments = asRecord(event.payload)?.segments;
		await storeEach(
			(Array.isArray(segments) ? segments : []).flatMap((value) => {
				const segment = asRecord(value);
				return segment
					? storeBooking(
							ctx,
							{
								...segment,
								uid: segment.uid ?? segment.bookingUid,
								status: bookingStatus(segment.status),
							},
							firstString([event.createdAt]),
						)
					: [];
			}),
		);
		return undefined;
	}
	if (
		!(
			trigger.startsWith('BOOKING_') ||
			trigger.startsWith('MEETING_') ||
			trigger === 'INSTANT_MEETING_ACCEPTED'
		)
	)
		return undefined;
	const payload = asRecord(event.payload) ?? event;
	// One seat ending or moving leaves the booking open for the other seats.
	const seat = firstString([payload.attendeeSeatId]) !== undefined;
	const seatLeft =
		seat &&
		['BOOKING_CANCELLED', 'BOOKING_REJECTED', 'BOOKING_SEAT_REJECTED'].includes(
			trigger,
		);
	const seated =
		seat ||
		trigger.startsWith('BOOKING_SEAT_') ||
		Number(payload.seatsPerTimeSlot) > 0;
	const roster: RosterChange | undefined =
		trigger === 'BOOKING_NO_SHOW_UPDATED'
			? 'update'
			: seatLeft
				? 'remove'
				: seated
					? 'add'
					: undefined;
	const status =
		seatLeft && trigger !== 'BOOKING_SEAT_REJECTED'
			? undefined
			: (bookingStatus(payload.status) ?? statusByTrigger[trigger]);
	const time =
		trigger === 'MEETING_STARTED'
			? firstString([payload.updatedAt, payload.startTime, event.createdAt])
			: trigger === 'MEETING_ENDED'
				? firstString([payload.updatedAt, payload.endTime, event.createdAt])
				: firstString([event.createdAt, payload.updatedAt]);
	const writes: Promise<string | undefined>[] = [];
	const replaced = payload.rescheduleUid;
	if (
		trigger === 'BOOKING_RESCHEDULED' &&
		!seat &&
		replaced &&
		replaced !== payload.uid
	)
		writes.push(
			storeBooking(
				ctx,
				{
					uid: replaced,
					id: payload.rescheduleId,
					start: payload.rescheduleStartTime,
					end: payload.rescheduleEndTime,
					rescheduledToUid: payload.uid,
					status: 'cancelled',
				},
				time,
			),
		);
	writes.push(
		storeBooking(
			ctx,
			{
				...payload,
				uid: payload.uid ?? payload.bookingUid,
				createdAt:
					payload.createdAt ??
					(trigger === 'BOOKING_CREATED' ? event.createdAt : undefined),
				status,
			},
			time,
			roster,
		),
	);
	return (await storeEach(writes)).at(-1);
}

function records(response: unknown, entity: Entity): Record<string, unknown>[] {
	const root = asRecord(response);
	const data = root && Object.hasOwn(root, 'data') ? root.data : response;
	const envelope = asRecord(data);
	const collection = entity === 'eventTypeSequences' ? 'sequences' : entity;
	const list = Array.isArray(data)
		? data
		: (envelope?.[collection] ?? envelope?.items);
	const values = Array.isArray(list) ? list : [data];
	return values.flatMap((value) => {
		const record = asRecord(value);
		return record ? [record] : [];
	});
}

async function persistCachedEntity<T extends CachedEntity>(
	ctx: CalContext,
	entity: T,
	action: string,
	input: Record<string, unknown>,
	response: unknown,
) {
	const db = ctx.db[entity];
	if (!db) return;
	const rows = records(response, entity);
	const scope = firstString([input.eventTypeId]);
	if (action === 'deleteAll' && entity === 'webhooks' && scope) {
		const matches = await ctx.db.webhooks?.search({
			data: { eventTypeScope: scope },
		});
		for (const match of matches ?? [])
			await db.deleteByEntityId(match.entity_id);
		return;
	}
	if (action === 'delete' || action === 'deleteForRoutingForms') {
		const id = firstString(deletedId[entity].map((key) => input[key]));
		const deleteId = firstString([
			rows[0]?.id,
			rows[0]?.uuid,
			rows[0]?.uid,
			id,
		]);
		for (const candidate of new Set([id, deleteId])) {
			if (candidate) await db.deleteByEntityId(candidate);
		}
		return;
	}
	for (const row of rows) {
		const email =
			entity === 'contacts' && typeof row.email === 'string'
				? row.email
				: undefined;
		const draftContactKey = email ? `email:${email.toLowerCase()}` : undefined;
		const key =
			firstString(
				entity === 'events'
					? [row.uuid, row.uid, row.id]
					: [row.id, row.uid, row.uuid],
			) ?? draftContactKey;
		if (!key) continue;
		const existing = await db.findByEntityId(key);
		const draft =
			entity === 'webhooks'
				? { ...row, eventTypeScope: scope ?? firstString([row.eventTypeId]) }
				: entity === 'workflows'
					? { ...row, trigger: asRecord(row.trigger)?.type ?? row.trigger }
					: row;
		const parsed = CalSchema.entities[entity].safeParse({
			...existing?.data,
			...(entity === 'contacts' && action === 'create'
				? { name: input.name }
				: {}),
			...withoutUndefined(draft),
		});
		if (parsed.success) {
			await db.upsertByEntityId(
				key,
				parsed.data as z.input<(typeof CalSchema.entities)[T]>,
			);
			if (draftContactKey && key !== draftContactKey)
				await db.deleteByEntityId(draftContactKey);
		} else {
			console.warn(`Cal could not store a ${entity} row after ${action}`);
		}
	}
}

export async function persistCalResponse(
	ctx: CalContext,
	id: string,
	input: Record<string, unknown>,
	response: unknown,
) {
	const [group, action] = id.split('.');
	if (!ctx.database || !group || !action) return;
	const entity = entityGroups[group];
	if (!entity || !resourceActions.has(action) || !ctx.db?.[entity]) return;
	if (asRecord(response)?.status === 'error') return;
	// The API call already succeeded. A local cache error must never cause
	// core to retry the request or print provider data.
	try {
		if (entity === 'bookings') {
			for (const row of records(response, entity)) await storeBooking(ctx, row);
		} else {
			await persistCachedEntity(ctx, entity, action, input, response);
		}
	} catch {
		console.warn(`Cal could not update the ${entity} cache`);
	}
}
