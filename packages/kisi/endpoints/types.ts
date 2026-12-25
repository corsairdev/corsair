import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: metadata and the parts of a record that depend on its type.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// The API reference leaves these open: metadata and the parts of a record that depend on its type.
const map = z.record(z.string(), z.json());

/** An exact moment with its time zone, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true });
const day = z.iso.date();
/** A time of day, such as 09:30. */
const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Give a time as hh:mm');

/** The fields each type of schedule has. Kisi goes by the fields and not by the type, so weekdays with dates would become one event of months. */
const SCHEDULE_FIELDS = {
	holiday_calendar: ['region', 'observed', 'ignored_holidays'],
	recurring_event: [
		'monday',
		'tuesday',
		'wednesday',
		'thursday',
		'friday',
		'saturday',
		'sunday',
		'starts_at_time',
		'ends_at_time',
	],
	single_all_day_event: ['starts_at_date', 'ends_at_date'],
	single_event: ['starts_at', 'ends_at'],
} as const;
const DAYS = SCHEDULE_FIELDS.recurring_event.slice(0, 7);
/** What is wrong with the times of a schedule. A new one needs all its fields, a change only complete pairs. */
// The schema has checked each value; here the fields are looked up by name.
function scheduleFault(value: Record<string, unknown>, isNew: boolean) {
	const given = (name: string) => value[name] !== undefined;
	const type = value.type as keyof typeof SCHEDULE_FIELDS | undefined;
	const all = Object.values(SCHEDULE_FIELDS).flat();
	const own: readonly string[] = type ? SCHEDULE_FIELDS[type] : [];
	const other = all.find((name) => given(name) && !own.includes(name));
	if (other)
		return type
			? `${other} does not belong to a ${type}`
			: `Give the type of the schedule with ${other}`;
	for (const [from, to] of [
		['starts_at', 'ends_at'],
		['starts_at_date', 'ends_at_date'],
		['starts_at_time', 'ends_at_time'],
	] as const) {
		const needed = isNew && own.includes(from) && from !== 'starts_at_time';
		if (given(from) !== given(to) || (needed && !given(from)))
			return `Give both ${from} and ${to}`;
		if (!given(from)) continue;
		const [start, end] = [String(value[from]), String(value[to])];
		const order =
			from === 'starts_at'
				? Date.parse(end) - Date.parse(start)
				: end.localeCompare(start);
		if (order < 0 || (order === 0 && from !== 'starts_at_date'))
			return `${from} has to be before ${to}`;
	}
	if (isNew && type === 'recurring_event' && !DAYS.some((day) => value[day]))
		return 'Give at least one weekday';
	if (
		isNew &&
		type === 'holiday_calendar' &&
		!(given('region') && given('observed'))
	)
		return 'Give region and observed';
	return undefined;
}

/** Dates of access that goes to a group, a place or more. Kisi documents them for groups only. */
function accessFault(
	target: string,
	from: string | null | undefined,
	until: string | null | undefined,
) {
	if (target !== 'Group')
		return from === undefined && until === undefined
			? undefined
			: 'Only access through a group can have dates: use a Group';
	if (until === undefined)
		return 'Give valid_until: the moment the access ends, or null when it never expires';
	return from && until && Date.parse(from) >= Date.parse(until)
		? 'valid_from has to be before valid_until'
		: undefined;
}

/** What is wrong with an invitation. */
function inviteFault(value: {
	invites_to_type: string;
	invitee: {
		resource_type?: string;
		email?: string | null;
		phone_number?: string | null;
	};
	role_assignment?: { valid_from?: string | null; valid_until?: string | null };
}) {
	const { invitee, role_assignment: role } = value;
	if (
		invitee.resource_type === 'Guest'
			? !invitee.email && !invitee.phone_number
			: !invitee.email
	)
		return 'Give the email of a user, or the email or phone_number of a guest';
	if (value.invites_to_type === 'Team')
		return role && 'A team has its own roles: leave role_assignment out';
	return role
		? accessFault(value.invites_to_type, role.valid_from, role.valid_until)
		: 'Give role_assignment for a Place or Group';
}

/** What each type of card needs, from the API reference. */
const CARD_FIELDS: Record<string, readonly string[]> = {
	mifare_desfire: ['token'],
	third_party_hf: ['uid'],
	third_party_hf_mifare_classic: ['data_block_value'],
	third_party_lf_hid_corporate1000_35: ['facility_code', 'card_number'],
	third_party_lf_hid_h10301: ['facility_code', 'card_number'],
	third_party_lf_hid_h10302: ['card_number'],
	third_party_lf_hid_h10304: ['facility_code', 'card_number'],
	third_party_lf_hid_h2004064: ['facility_code', 'card_number'],
	third_party_lf_em_410x_26: ['facility_code', 'card_number'],
	third_party_lf_em_410x_32_34: ['card_id'],
	third_party_lf_keyscan_c15001: ['facility_code', 'card_number', 'oem'],
	third_party_lf_hid_d10202: ['facility_code', 'card_number'],
	third_party_lf: ['uid', 'length'],
	third_party_qr_code: ['uid'],
	third_party_barcode: ['uid'],
	third_party_qr_code_rotating_timestamp: ['uid'],
	third_party_barcode_rotating_timestamp: ['uid'],
	third_party_qr_code_club_os: ['uid'],
};
// The schema has checked each value; here the fields are looked up by name.
function cardFault(value: Record<string, unknown>) {
	const missing = CARD_FIELDS[String(value.type)]?.find(
		(name) => value[name] === undefined,
	);
	return missing && `A card of this type needs ${missing}`;
}

const cameraReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const lockReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const cameraLockReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	camera_id: text.nullish(),
	camera: cameraReply.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
});
const lock2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const camera2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	metadata: map.nullish(),
	type: text.nullish(),
	enabled: flag.nullish(),
	clip_duration: count.nullish(),
	number_of_snapshots: count.nullish(),
	remote_id: text.nullish(),
	snapshot_offset: count.nullish(),
	supports_clips: flag.nullish(),
	supports_images: flag.nullish(),
	supports_thumbnails: flag.nullish(),
	status: text.nullish(),
	status_changed_at: text.nullish(),
	place_id: text.nullish(),
	lock_id: text.nullish(),
	lock: lock2Reply.nullish(),
});
const userReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	email: text.nullish(),
	name: text.nullish(),
});
const cardAssignmentReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	status: text.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
	assignee_type: text.nullish(),
	assignee_id: text.nullish(),
	card_id: text.nullish(),
	created_by_type: text.nullish(),
	created_by_id: text.nullish(),
	created_by: userReply.nullish(),
	guest_id: text.nullish(),
	user_id: text.nullish(),
});
const user2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	email: text.nullish(),
	name: text.nullish(),
});
const mifareDesfireCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	color: text.nullish(),
	form_factor: text.nullish(),
	third_party: flag.nullish(),
});
const thirdPartyHfCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
});
const thirdPartyHfMifareClassicCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
});
const thirdPartyLfHidCorporate100035BitFormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
});
const thirdPartyLfHidH10301FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfHidH10302FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfHidH10304FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfHidH2004064FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
});
const thirdPartyLfEm410x26FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfEm410x3234FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_id: text.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfKeyscanC15001FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
	oem: count.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfHidD10202FormattedCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	format_name: text.nullish(),
	card_number: count.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyLfCardReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	send_two_factor_pin_notification: flag.nullish(),
});
const thirdPartyOpticalQrCodeStaticReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
});
const thirdPartyOpticalBarcodeStaticReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
});
const thirdPartyOpticalQrCodeRotatingReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	validity_window: text.nullish(),
});
const thirdPartyOpticalBarcodeRotatingReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	validity_window: text.nullish(),
});
const thirdPartyOpticalQrCodeClubOsReply = z.looseObject({
	id: text.nullish(),
	last_used_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assigned: flag.nullish(),
	assigned_at: text.nullish(),
	activated_at: text.nullish(),
	deactivated_at: text.nullish(),
	activated: flag.nullish(),
	assigned_by_id: text.nullish(),
	assigned_by: user2Reply.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	type: text.nullish(),
	model: text.nullish(),
	frequency: text.nullish(),
	third_party: flag.nullish(),
	validity_window: text.nullish(),
});
const controllerInputReply = z.looseObject({
	id: text.nullish(),
	channel: count.nullish(),
	name: text.nullish(),
});
const contactSensorConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_input_id: text.nullish(),
	controller_input: controllerInputReply.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
	type: text.nullish(),
	enabled: flag.nullish(),
	duration: count.nullish(),
	end_of_line_type: text.nullish(),
	end_of_line_main_resistor: count.nullish(),
	end_of_line_second_resistor: count.nullish(),
});
const requestToExitConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_input_id: text.nullish(),
	controller_input: controllerInputReply.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
	type: text.nullish(),
	enabled: flag.nullish(),
	duration: count.nullish(),
	end_of_line_type: text.nullish(),
	end_of_line_main_resistor: count.nullish(),
	end_of_line_second_resistor: count.nullish(),
	action: text.nullish(),
});
const zoneReply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const thirdPartyAlarmConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_input_id: text.nullish(),
	controller_input: controllerInputReply.nullish(),
	zone_id: text.nullish(),
	zone: zoneReply.nullish(),
	type: text.nullish(),
	action: text.nullish(),
});
const tamperDetectionConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_input_id: text.nullish(),
	controller_input: controllerInputReply.nullish(),
	type: text.nullish(),
	enabled: flag.nullish(),
	end_of_line_type: text.nullish(),
	end_of_line_main_resistor: count.nullish(),
	end_of_line_second_resistor: count.nullish(),
});
const controllerInput2Reply = z.looseObject({
	id: text.nullish(),
	channel: count.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	controller_id: text.nullish(),
	controller_input_connection_id: text.nullish(),
});
const controllerRelayReply = z.looseObject({
	id: text.nullish(),
	channel: count.nullish(),
	name: text.nullish(),
});
const lockConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	duration: count.nullish(),
	type: text.nullish(),
	controller_relay_id: text.nullish(),
	controller_relay: controllerRelayReply.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
});
const elevatorStopReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const elevatorStopConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	duration: count.nullish(),
	type: text.nullish(),
	controller_relay_id: text.nullish(),
	controller_relay: controllerRelayReply.nullish(),
	elevator_stop_id: text.nullish(),
	elevator_stop: elevatorStopReply.nullish(),
});
const sirenConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	controller_relay_id: text.nullish(),
	controller_relay: controllerRelayReply.nullish(),
	zone_id: text.nullish(),
	zone: zoneReply.nullish(),
});
const thirdPartyAlarmConnection2Reply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	duration_for_away_mode: count.nullish(),
	duration_for_stay_mode: count.nullish(),
	type: text.nullish(),
	controller_relay_id: text.nullish(),
	controller_relay: controllerRelayReply.nullish(),
	zone_id: text.nullish(),
	zone: zoneReply.nullish(),
});
const controllerRelay2Reply = z.looseObject({
	id: text.nullish(),
	channel: count.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	aux: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	controller_id: text.nullish(),
	controller_relay_connection_id: text.nullish(),
});
const placeReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const controllerReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	broadcast_ip_address: text.nullish(),
	configured: flag.nullish(),
	device_id: text.nullish(),
	ethernet_mac: text.nullish(),
	gateway_ip_address: text.nullish(),
	ip_address: text.nullish(),
	model: text.nullish(),
	network_interface: text.nullish(),
	network: text.nullish(),
	online: flag.nullish(),
	revision: text.nullish(),
	token: text.nullish(),
	wifi_mac: text.nullish(),
	zone_controller: flag.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const controllerWiegandReply = z.looseObject({
	id: text.nullish(),
	channel: count.nullish(),
	name: text.nullish(),
});
const elevatorReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const legacyReaderConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_wiegand_id: text.nullish(),
	controller_wiegand: controllerWiegandReply.nullish(),
	type: text.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
	elevator_id: text.nullish(),
	elevator: elevatorReply.nullish(),
});
const legacyControllerConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_wiegand_id: text.nullish(),
	controller_wiegand: controllerWiegandReply.nullish(),
	type: text.nullish(),
	virtual_card_format_name: text.nullish(),
	virtual_card_card_number: count.nullish(),
	virtual_card_card_id: text.nullish(),
	virtual_card_oem: count.nullish(),
	virtual_card_length: count.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
});
const legacyKeypadReaderConnectionReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	controller_wiegand_id: text.nullish(),
	controller_wiegand: controllerWiegandReply.nullish(),
	type: text.nullish(),
	keypad_type: text.nullish(),
	two_factor_enabled: flag.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
	elevator_id: text.nullish(),
	elevator: elevatorReply.nullish(),
});
const controllerWiegand2Reply = z.looseObject({
	id: text.nullish(),
	channel: count.nullish(),
	name: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	controller_id: text.nullish(),
	controller_wiegand_connection_id: text.nullish(),
});
const integrationReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
});
const elevator2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	place_id: text.nullish(),
	integration_id: text.nullish(),
	integration: integrationReply.nullish(),
	elevator_stops_count: count.nullish(),
});
const floorReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	number: count.nullish(),
});
const elevatorStop2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	locked_down: flag.nullish(),
	locked_down_since: text.nullish(),
	on_scheduled_permit: flag.nullish(),
	permitted: flag.nullish(),
	time_restriction_enabled: flag.nullish(),
	elevator_id: text.nullish(),
	elevator: elevatorReply.nullish(),
	floor_id: text.nullish(),
	floor: floorReply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const eventReply = z.looseObject({
	uuid: text.nullish(),
	type: text.nullish(),
	actor_type: text.nullish(),
	actor_id: text.nullish(),
	actor_name: text.nullish(),
	actor_email: text.nullish(),
	authenticated_by_type: text.nullish(),
	authenticated_by_id: text.nullish(),
	authorized_by_type: text.nullish(),
	authorized_by_id: text.nullish(),
	authorized_by_role_id: text.nullish(),
	object_type: text.nullish(),
	object_id: text.nullish(),
	object_name: text.nullish(),
	object: map.nullish(),
	action: text.nullish(),
	created_at: text.nullish(),
	message: text.nullish(),
	success: flag.nullish(),
	code: text.nullish(),
	sequence: text.nullish(),
	organization_id: text.nullish(),
	place_id: text.nullish(),
	error_code: text.nullish(),
	error_message: text.nullish(),
	details: map.nullish(),
	via: map.nullish(),
});
const floor2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	number: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	place_id: text.nullish(),
});
const groupReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const groupElevatorStopReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	elevator_id: text.nullish(),
	elevator: elevatorReply.nullish(),
	elevator_stop_id: text.nullish(),
	floor_id: text.nullish(),
	floor: floorReply.nullish(),
	group_id: text.nullish(),
	group: groupReply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const marketplaceInstallationReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
});
const groupLinkReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	last_used_at: text.nullish(),
	link_enabled: flag.nullish(),
	quick_response_code_type: text.nullish(),
	valid_from: text.nullish(),
	valid_until: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	group_id: text.nullish(),
	group: groupReply.nullish(),
	created_by_type: text.nullish(),
	created_by_id: text.nullish(),
	created_by: z.union([userReply, marketplaceInstallationReply]).nullish(),
	issued_by_id: text.nullish(),
	issued_by: user2Reply.nullish(),
});
const lock3Reply = z.looseObject({
	id: text.nullish(),
	description: text.nullish(),
	name: text.nullish(),
});
const groupLockReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	group_id: text.nullish(),
	group: groupReply.nullish(),
	lock_id: text.nullish(),
	lock: lock3Reply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const group2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	geofence_restriction_enabled: flag.nullish(),
	geofence_restriction_radius: count.nullish(),
	primary_device_restriction_enabled: flag.nullish(),
	managed_device_restriction_enabled: flag.nullish(),
	proximity_restriction_enabled: flag.nullish(),
	time_restriction_enabled: flag.nullish(),
	tap_to_access_restriction_enabled: flag.nullish(),
	login_enabled: flag.nullish(),
	users_count: count.nullish(),
	locks_count: count.nullish(),
	elevator_stops_count: count.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	time_restriction_time_zone: text.nullish(),
	members_count: count.nullish(),
	reader_restriction_enabled: flag.nullish(),
});
const terminalReply = z.looseObject({
	id: text.nullish(),
	description: text.nullish(),
	name: text.nullish(),
});
const groupTerminalReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	group_id: text.nullish(),
	group: groupReply.nullish(),
	terminal_id: text.nullish(),
	terminal: terminalReply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const groupZoneReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	group_id: text.nullish(),
	group: groupReply.nullish(),
	zone_id: text.nullish(),
	zone: zoneReply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const guestReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone_number: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const holidayReply = z.looseObject({
	date: text.nullish(),
	name: text.nullish(),
});
const organizationReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	domain: text.nullish(),
});
const integration2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	enabled: flag.nullish(),
	disabled_due_to_error: flag.nullish(),
	disabled_due_to_error_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	organization_id: text.nullish(),
	organization: organizationReply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
});
const guest2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone_number: text.nullish(),
});
const accessKeyReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	link_enabled: flag.nullish(),
	qr_code_enabled: flag.nullish(),
});
const place2Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const lockWhenAuthenticatedByGroupLinkReply = z.looseObject({
	id: text.nullish(),
	configured: flag.nullish(),
	description: text.nullish(),
	locked_down_since: text.nullish(),
	locked_down: flag.nullish(),
	name: text.nullish(),
	online: flag.nullish(),
	open: flag.nullish(),
	unlocked_until: text.nullish(),
	unlocked: flag.nullish(),
	place_id: text.nullish(),
	place: place2Reply.nullish(),
});
const lock4Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	configured: flag.nullish(),
	description: text.nullish(),
	first_to_arrive_required_until: text.nullish(),
	first_to_arrive_satisfied: flag.nullish(),
	latitude: count.nullish(),
	locked_down: flag.nullish(),
	locked_down_since: text.nullish(),
	longitude: count.nullish(),
	name: text.nullish(),
	on_scheduled_unlock: flag.nullish(),
	online: flag.nullish(),
	open: flag.nullish(),
	order_id: text.nullish(),
	unlocked: flag.nullish(),
	geofence_restriction_enabled: flag.nullish(),
	geofence_restriction_radius: count.nullish(),
	proximity_restriction_enabled: flag.nullish(),
	time_restriction_enabled: flag.nullish(),
	time_restriction_time_zone: text.nullish(),
	favorite: flag.nullish(),
	place_id: text.nullish(),
	place: place2Reply.nullish(),
	floor_id: text.nullish(),
	groups_count: count.nullish(),
	unlocked_until: text.nullish(),
	reader_restriction_enabled: flag.nullish(),
});
const loginReply = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	primary: flag.nullish(),
	expire: flag.nullish(),
	last_used_at: text.nullish(),
	device_brand: text.nullish(),
	device_model: text.nullish(),
	os_name: text.nullish(),
	user_id: text.nullish(),
	user: userReply.nullish(),
	app: z
		.looseObject({ name: text.nullish(), version: text.nullish() })
		.nullish(),
	user_agent: z
		.looseObject({ name: text.nullish(), version: text.nullish() })
		.nullish(),
	device: z
		.looseObject({ brand: text.nullish(), model: text.nullish() })
		.nullish(),
	os: z
		.looseObject({ name: text.nullish(), version: text.nullish() })
		.nullish(),
});
const user3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	email: text.nullish(),
	name: text.nullish(),
	otp_required_for_login: flag.nullish(),
});
const memberReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	image: text.nullish(),
	password_flow_enabled: flag.nullish(),
	access_enabled: flag.nullish(),
	scim_access_enabled: flag.nullish(),
	last_accessed_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	role_id: text.nullish(),
	notes: text.nullish(),
	metadata: map.nullish(),
	organization_id: text.nullish(),
	user_id: text.nullish(),
	user: user3Reply.nullish(),
	place_id: open.nullish(),
	shares_count: count.nullish(),
	confirmed: flag.nullish(),
});
const placeWhenAuthenticatedByGroupLinkReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	address: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	image: text.nullish(),
	time_zone: text.nullish(),
	color: text.nullish(),
	logo: text.nullish(),
});
const place3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	address: text.nullish(),
	image: text.nullish(),
	time_zone: text.nullish(),
	tz_time_zone: text.nullish(),
	locks_count: count.nullish(),
	integrations_count: count.nullish(),
	locked_down: flag.nullish(),
	locked_down_since: text.nullish(),
	occupancy_rate: count.nullish(),
	favorite: flag.nullish(),
	organization_id: text.nullish(),
	organization: organizationReply.nullish(),
	color: text.nullish(),
	logo: text.nullish(),
	user_id: open.nullish(),
	members_count: count.nullish(),
});
const presenceReply = z.looseObject({
	actor_type: text.nullish(),
	actor_id: text.nullish(),
	actor_name: text.nullish(),
	actor_email: text.nullish(),
	last_unlocked_lock_name: text.nullish(),
	last_unlocked_lock_id: text.nullish(),
	first_unlock_at: text.nullish(),
	last_unlock_at: text.nullish(),
	status: text.nullish(),
	place_id: text.nullish(),
});
const terminal2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const readerReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	broadcast_ip_address: text.nullish(),
	configured: flag.nullish(),
	device_id: text.nullish(),
	ethernet_mac: text.nullish(),
	gateway_ip_address: text.nullish(),
	ip_address: text.nullish(),
	model: text.nullish(),
	network_interface: text.nullish(),
	network: text.nullish(),
	online: flag.nullish(),
	revision: text.nullish(),
	token: text.nullish(),
	wifi_mac: text.nullish(),
	backplate: text.nullish(),
	blacklist_enabled: flag.nullish(),
	bluetooth_range: text.nullish(),
	bluetooth_reauthentication_interval: count.nullish(),
	buzzer_enabled: flag.nullish(),
	cards_enabled: flag.nullish(),
	checkout: flag.nullish(),
	device_unlock_restriction_enabled: flag.nullish(),
	held_open_alarm_enabled: flag.nullish(),
	quick_response_code_enabled: flag.nullish(),
	rfid_enabled: flag.nullish(),
	tampered: flag.nullish(),
	tamper_enabled: flag.nullish(),
	wave_to_unlock_enabled: flag.nullish(),
	elevator_id: text.nullish(),
	elevator: elevatorReply.nullish(),
	lock_id: text.nullish(),
	lock: lockReply.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	zone_id: text.nullish(),
	zone: zoneReply.nullish(),
	terminal_id: text.nullish(),
	terminal: terminal2Reply.nullish(),
});
const reportReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	time_zone: text.nullish(),
	organization_id: text.nullish(),
	organization: organizationReply.nullish(),
	place_id: text.nullish(),
	reporter_id: text.nullish(),
});
const teamReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const team2Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const guest3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone_number: text.nullish(),
});
const organization3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	domain: text.nullish(),
});
const organizationRoleAssignmentReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	role_id: text.nullish(),
	notify: flag.nullish(),
	applies_to_type: text.nullish(),
	applies_to_id: text.nullish(),
	applies_to: z.union([organizationReply, placeReply, groupReply]).nullish(),
	assignee_type: text.nullish(),
	assignee_id: text.nullish(),
	assignee: z.union([userReply, teamReply, guest2Reply]).nullish(),
	created_by_type: text.nullish(),
	created_by_id: text.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	assignee_team_id: text.nullish(),
	assignee_team: team2Reply.nullish(),
	guest_id: text.nullish(),
	guest: guest3Reply.nullish(),
	issued_by_id: text.nullish(),
	type: text.nullish(),
	scope: text.nullish(),
	organization_id: text.nullish(),
	organization: organization3Reply.nullish(),
});
const place4Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const placeRoleAssignmentReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	role_id: text.nullish(),
	notify: flag.nullish(),
	applies_to_type: text.nullish(),
	applies_to_id: text.nullish(),
	applies_to: z.union([organizationReply, placeReply, groupReply]).nullish(),
	assignee_type: text.nullish(),
	assignee_id: text.nullish(),
	assignee: z.union([userReply, teamReply, guest2Reply]).nullish(),
	created_by_type: text.nullish(),
	created_by_id: text.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	assignee_team_id: text.nullish(),
	assignee_team: team2Reply.nullish(),
	guest_id: text.nullish(),
	guest: guest3Reply.nullish(),
	issued_by_id: text.nullish(),
	type: text.nullish(),
	scope: text.nullish(),
	place_id: text.nullish(),
	place: place4Reply.nullish(),
});
const group3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
});
const groupRoleAssignmentReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	role_id: text.nullish(),
	notify: flag.nullish(),
	applies_to_type: text.nullish(),
	applies_to_id: text.nullish(),
	applies_to: z.union([organizationReply, placeReply, groupReply]).nullish(),
	assignee_type: text.nullish(),
	assignee_id: text.nullish(),
	assignee: z.union([userReply, teamReply, guest2Reply]).nullish(),
	created_by_type: text.nullish(),
	created_by_id: text.nullish(),
	user_id: text.nullish(),
	user: user2Reply.nullish(),
	assignee_team_id: text.nullish(),
	assignee_team: team2Reply.nullish(),
	guest_id: text.nullish(),
	guest: guest3Reply.nullish(),
	issued_by_id: text.nullish(),
	type: text.nullish(),
	scope: text.nullish(),
	group_id: text.nullish(),
	group: group3Reply.nullish(),
	valid_from: text.nullish(),
	valid_until: text.nullish(),
});
const roleReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	applies_to: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	custom: flag.nullish(),
	permissions: z
		.looseObject({
			access_keys_read: flag.nullish(),
			access_keys_write: flag.nullish(),
			amenities_read: flag.nullish(),
			amenities_write: flag.nullish(),
			analytics_read: flag.nullish(),
			apple_passes_read: flag.nullish(),
			apple_passes_write: flag.nullish(),
			bookings_read: flag.nullish(),
			bookings_write: flag.nullish(),
			camera_locks_read: flag.nullish(),
			camera_locks_write: flag.nullish(),
			camera_snapshot_sets_read: flag.nullish(),
			camera_snapshots_read: flag.nullish(),
			camera_snapshots_write: flag.nullish(),
			cameras_read: flag.nullish(),
			cameras_write: flag.nullish(),
			capacities_read: flag.nullish(),
			capacities_write: flag.nullish(),
			card_assignments_read: flag.nullish(),
			card_assignments_write: flag.nullish(),
			cards_activate: flag.nullish(),
			cards_read: flag.nullish(),
			cards_write: flag.nullish(),
			communication_policies_read: flag.nullish(),
			communication_policies_write: flag.nullish(),
			csv_card_import_read: flag.nullish(),
			csv_card_import_write: flag.nullish(),
			csv_user_import_read: flag.nullish(),
			csv_user_import_write: flag.nullish(),
			custom_roles_read: flag.nullish(),
			custom_roles_write: flag.nullish(),
			dashboards_read: flag.nullish(),
			elevator_stops_permit: flag.nullish(),
			elevator_stops_read: flag.nullish(),
			elevator_stops_write: flag.nullish(),
			elevators_read: flag.nullish(),
			elevators_write: flag.nullish(),
			event_retention_policies_read: flag.nullish(),
			event_retention_policies_write: flag.nullish(),
			events_read: flag.nullish(),
			face_credentials_read: flag.nullish(),
			face_credentials_write: flag.nullish(),
			face_photos_write: flag.nullish(),
			floors_read: flag.nullish(),
			floors_write: flag.nullish(),
			group_elevator_stops_read: flag.nullish(),
			group_elevator_stops_write: flag.nullish(),
			group_links_read: flag.nullish(),
			group_links_write: flag.nullish(),
			group_locks_read: flag.nullish(),
			group_locks_write: flag.nullish(),
			group_terminals_read: flag.nullish(),
			group_terminals_write: flag.nullish(),
			group_zones_read: flag.nullish(),
			group_zones_write: flag.nullish(),
			groups_read: flag.nullish(),
			groups_write: flag.nullish(),
			guests_read: flag.nullish(),
			guests_write: flag.nullish(),
			hardware_read: flag.nullish(),
			hardware_write: flag.nullish(),
			incident_occurrences_read: flag.nullish(),
			incident_policies_read: flag.nullish(),
			incident_policies_write: flag.nullish(),
			incidents_read: flag.nullish(),
			incidents_write: flag.nullish(),
			integrations_read: flag.nullish(),
			integrations_write: flag.nullish(),
			intercom_assignment_read: flag.nullish(),
			intercom_assignment_write: flag.nullish(),
			intercom_completed_call_stream: flag.nullish(),
			intercom_completed_call_stream_read: flag.nullish(),
			invites_write: flag.nullish(),
			kiosk_shortcuts_read: flag.nullish(),
			kiosk_shortcuts_write: flag.nullish(),
			locks_read: flag.nullish(),
			locks_unlock: flag.nullish(),
			locks_write: flag.nullish(),
			logins_read: flag.nullish(),
			logins_write: flag.nullish(),
			managed_devices_read: flag.nullish(),
			managed_devices_write: flag.nullish(),
			marketplace_app_shares_read: flag.nullish(),
			marketplace_app_shares_write: flag.nullish(),
			marketplace_installations_read: flag.nullish(),
			marketplace_installations_write: flag.nullish(),
			marketplace_shortcuts_read: flag.nullish(),
			marketplace_shortcuts_write: flag.nullish(),
			mobile_cache_policies_read: flag.nullish(),
			mobile_cache_policies_write: flag.nullish(),
			place_dashboard_read: flag.nullish(),
			places_read: flag.nullish(),
			places_write: flag.nullish(),
			reports_read: flag.nullish(),
			reports_write: flag.nullish(),
			role_assignments_read: flag.nullish(),
			role_assignments_write: flag.nullish(),
			scanned_card_read: flag.nullish(),
			scanned_card_write: flag.nullish(),
			scheduled_report_read: flag.nullish(),
			scheduled_report_write: flag.nullish(),
			schedules_read: flag.nullish(),
			schedules_write: flag.nullish(),
			shares_read: flag.nullish(),
			shares_write: flag.nullish(),
			subscriptions_read: flag.nullish(),
			team_memberships_read: flag.nullish(),
			team_memberships_write: flag.nullish(),
			teams_read: flag.nullish(),
			teams_write: flag.nullish(),
			terminals_read: flag.nullish(),
			terminals_trigger: flag.nullish(),
			terminals_write: flag.nullish(),
			third_party_hf_uid_read_configurations_read: flag.nullish(),
			third_party_hf_uid_read_configurations_write: flag.nullish(),
			users_read: flag.nullish(),
			users_write: flag.nullish(),
			visualization_page_reporters_read: flag.nullish(),
			visualization_page_reporters_write: flag.nullish(),
			visualization_page_shares_read: flag.nullish(),
			visualization_page_shares_write: flag.nullish(),
			zones_override: flag.nullish(),
			zones_read: flag.nullish(),
			zones_reset: flag.nullish(),
			zones_write: flag.nullish(),
		})
		.nullish(),
	custom_role_id: text.nullish(),
});
const holidayCalendarReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	override: flag.nullish(),
	consequence: text.nullish(),
	scheduleable_type: text.nullish(),
	scheduleable_id: text.nullish(),
	scheduleable: z
		.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	integration_id: text.nullish(),
	type: text.nullish(),
	region: text.nullish(),
	observed: flag.nullish(),
	ignored_holidays: z.array(text).nullish(),
	holidays: z
		.array(z.looseObject({ date: text.nullish(), name: text.nullish() }))
		.nullish(),
});
const recurringEventReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	override: flag.nullish(),
	consequence: text.nullish(),
	scheduleable_type: text.nullish(),
	scheduleable_id: text.nullish(),
	scheduleable: z
		.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	integration_id: text.nullish(),
	type: text.nullish(),
	monday: flag.nullish(),
	tuesday: flag.nullish(),
	wednesday: flag.nullish(),
	thursday: flag.nullish(),
	friday: flag.nullish(),
	saturday: flag.nullish(),
	sunday: flag.nullish(),
	starts_at_time: text.nullish(),
	ends_at_time: text.nullish(),
	next_occurence: z
		.looseObject({ starts_at: text.nullish(), ends_at: text.nullish() })
		.nullish(),
});
const singleAllDayEventReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	override: flag.nullish(),
	consequence: text.nullish(),
	scheduleable_type: text.nullish(),
	scheduleable_id: text.nullish(),
	scheduleable: z
		.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	integration_id: text.nullish(),
	type: text.nullish(),
	starts_at_date: text.nullish(),
	ends_at_date: text.nullish(),
});
const singleEventReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	override: flag.nullish(),
	consequence: text.nullish(),
	scheduleable_type: text.nullish(),
	scheduleable_id: text.nullish(),
	scheduleable: z
		.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	integration_id: text.nullish(),
	type: text.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
});
const scheduledReportReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	period: text.nullish(),
	frequency: count.nullish(),
	scheduled_at: text.nullish(),
	time_zone: text.nullish(),
	enabled: flag.nullish(),
	status: text.nullish(),
	configuration_error: text.nullish(),
	emails: z.array(text).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	organization_id: text.nullish(),
	organization: organizationReply.nullish(),
	place_id: text.nullish(),
	reporter_id: text.nullish(),
});
const featureAddonReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	status: text.nullish(),
	plan: text.nullish(),
	message: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	subscription_id: text.nullish(),
	type: text.nullish(),
	feature: text.nullish(),
});
const resourceAddonReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	status: text.nullish(),
	plan: text.nullish(),
	message: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	subscription_id: text.nullish(),
	type: text.nullish(),
	applies_to_id: text.nullish(),
	applies_to_type: text.nullish(),
});
const teamMembershipReply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	team_id: text.nullish(),
	team: teamReply.nullish(),
	member_type: text.nullish(),
	member_id: text.nullish(),
	member: z.union([userReply, guest2Reply]).nullish(),
});
const team3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const terminal3Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	place_id: text.nullish(),
	place: placeReply.nullish(),
	marketplace_installation_id: text.nullish(),
});
const user4Reply = z.looseObject({
	id: text.nullish(),
	resource_type: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	metadata: map.nullish(),
	image: text.nullish(),
	otp_required_for_login: flag.nullish(),
	password_flow_enabled: flag.nullish(),
	access_enabled: flag.nullish(),
	last_accessed_at: text.nullish(),
	scim_access_enabled: flag.nullish(),
	notes: text.nullish(),
	organization_id: text.nullish(),
	confirmed: flag.nullish(),
	groups_count: count.nullish(),
});
const controller2Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	online: flag.nullish(),
});
const controller3Reply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	online: flag.nullish(),
});
const wirelessLockReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	online: flag.nullish(),
	model: text.nullish(),
	address: text.nullish(),
	firmware_version: text.nullish(),
	serial_number: text.nullish(),
	battery_level: text.nullish(),
	motor_stall: flag.nullish(),
	loss_of_rf: flag.nullish(),
	loss_of_rs485: flag.nullish(),
	unlocked: flag.nullish(),
	opened: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	channel: count.nullish(),
	controller_id: text.nullish(),
	controller: controller2Reply.nullish(),
	wireless_lock_connection_id: text.nullish(),
	lock_id: text.nullish(),
	gateway_id: text.nullish(),
	gateway: controller3Reply.nullish(),
});

export const kisiEndpointInputSchemas = {
	'schedules.getSummary': z.strictObject({
		around: z
			.string()
			.describe(
				'The time range to scope the summary. The timestamp is expected to be in ISO8601 format. Supported patterns: - Start/End, eg. 2019-03-09T13:00:00Z/2019-03-10T15:30:00Z - Start/Duration, eg. 2019-03-09T13:00:00Z/P1Y2M10D - Duration/End, eg. PT2H30M/2019-03-09T15:30:00Z Duration on its own (eg. P1Y2MT1H) is not supported.',
			),
		consequence: z
			.enum(['allow', 'first_to_arrive', 'permit', 'unlock'])
			.describe('Filter by consequence'),
		elevator_stop_id: id
			.optional()
			.describe('Filter by the id of the scheduled elevator stop'),
		group_id: id.optional().describe('Filter by the id of the scheduled group'),
		lock_id: id.optional().describe('Filter by the id of the scheduled lock'),
	}),
	'cameras.listLocks': z.strictObject({
		camera_id: id.optional().describe('Filter by camera IDs'),
		lock_id: id.optional().describe('Filter by lock ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'cameras.addLock': z.strictObject({
		camera_id: id.describe('The camera ID of the camera lock'),
		lock_id: id.describe('The lock ID of the camera lock'),
	}),
	'cameras.removeLock': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cameras.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		place_id: id.optional().describe('Filter by place ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		status: z
			.enum(['online', 'offline'])
			.optional()
			.describe('Filter by status'),
		sort: z
			.enum(['name', '-name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by camera name, alphabetically -name sort by camera name in reverse order',
			),
	}),
	'cameras.create': z.strictObject({
		clip_duration: z
			.number()
			.int()
			.min(3)
			.max(60)
			.optional()
			.describe('Duration in seconds of the video clip to take.'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the camera'),
		metadata: map
			.optional()
			.describe(
				'The metadata for the camera. - Only basic types are allowed: string, null, integer, float, boolean. - Keys have a limit of 50 characters. - Values have a limit of 500 characters. - Keys number is limited to 50.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe(
				'Whether the camera is enabled or not. Only enabled cameras takes snapshots.',
			),
		name: z.string().optional().describe('The name of the camera'),
		number_of_snapshots: z
			.number()
			.int()
			.min(1)
			.max(9)
			.optional()
			.describe('The number of snapshots to fetch.'),
		place_id: id.describe('The place ID of the camera'),
		remote_id: id.describe('The remote id of the camera.'),
		snapshot_offset: z
			.number()
			.int()
			.min(-30)
			.max(30)
			.optional()
			.describe(
				'Offset in seconds of the clock of the camera if it has a drift from the API.',
			),
		supports_clips: z
			.boolean()
			.optional()
			.describe('Whether the camera supports clips.'),
		supports_images: z
			.boolean()
			.optional()
			.describe('Whether the camera supports images.'),
		supports_thumbnails: z
			.boolean()
			.optional()
			.describe('Whether the camera supports thumbnails.'),
	}),
	'cameras.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cameras.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			clip_duration: z
				.number()
				.int()
				.min(3)
				.max(60)
				.optional()
				.describe('Duration in seconds of the video clip to take.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the camera'),
			metadata: map
				.optional()
				.describe(
					'The metadata for the camera. - Only basic types are allowed: string, null, integer, float, boolean. - Keys have a limit of 50 characters. - Values have a limit of 500 characters. - Keys number is limited to 50.',
				),
			enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the camera is enabled or not. Only enabled cameras takes snapshots.',
				),
			name: z.string().optional().describe('The name of the camera'),
			number_of_snapshots: z
				.number()
				.int()
				.min(1)
				.max(9)
				.optional()
				.describe('The number of snapshots to fetch.'),
			snapshot_offset: z
				.number()
				.int()
				.min(-30)
				.max(30)
				.optional()
				.describe(
					'Offset in seconds of the clock of the camera if it has a drift from the API.',
				),
			supports_clips: z
				.boolean()
				.optional()
				.describe('Whether the camera supports clips.'),
			supports_images: z
				.boolean()
				.optional()
				.describe('Whether the camera supports images.'),
			supports_thumbnails: z
				.boolean()
				.optional()
				.describe('Whether the camera supports thumbnails.'),
			status: z
				.enum(['online', 'offline'])
				.optional()
				.describe('Whether the camera is online or offline.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'cameras.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cardAssignments.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		assignee_type: z
			.enum(['User', 'Guest'])
			.optional()
			.describe('Filter by assignee type'),
		assignee_id: id
			.optional()
			.describe('Filter by assignee ID. Must be used with assignee_type'),
		status: z
			.enum(['activated', 'deactivated'])
			.optional()
			.describe('Filter by status'),
		card_id: id.optional().describe('Filter by card IDs'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'cardAssignments.create': z.strictObject({
		assignee_type: z
			.enum(['User', 'Guest'])
			.describe('The assignee type of the card assignment'),
		assignee_id: id.describe('The assignee ID of the card assignment'),
		card_id: id.describe('The card ID of the card assignment'),
		two_factor_pin: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Pin code used as two factor authentication for the card assignment.',
			),
		send_two_factor_pin_notification: z
			.boolean()
			.optional()
			.describe(
				'Whether to send a notification to the assignee when the two factor pin is set/changed.',
			),
	}),
	'cardAssignments.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cardAssignments.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			two_factor_pin: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Pin code used as two factor authentication for the card assignment.',
				),
			send_two_factor_pin_notification: z
				.boolean()
				.optional()
				.describe(
					'Whether to send a notification to the assignee when the two factor pin is set/changed.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'cardAssignments.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cardAssignments.activate': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cardAssignments.deactivate': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cards.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		status: z
			.enum(['activated', 'deactivated', 'unassigned'])
			.optional()
			.describe('Filter by status'),
		token: z.string().optional().describe('Filter by the token of the card.'),
		data_block_value: z
			.string()
			.optional()
			.describe(
				'Filter by the data_block_value of the card. Only relevant for Mifare Classic cards.',
			),
		uid: z.string().optional().describe('Filter by the uid of the card.'),
		facility_code: z
			.number()
			.int()
			.optional()
			.describe(
				'Filter by the facility code of the record. Only relevant for LF cards.',
			),
		card_number: z
			.number()
			.int()
			.optional()
			.describe(
				'Filter by the card number of the record. Only relevant for LF cards.',
			),
		card_id: id
			.optional()
			.describe(
				'Filter by the card id of the record. Only relevant for LF cards.',
			),
		sort: z
			.enum(['last_used_at', '-last_used_at'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. last_used_at - sort by when the card was last used',
			),
	}),
	'cards.create': z
		.strictObject({
			token: z.string().optional().describe('The token of the Card.'),
			type: z
				.enum([
					'mifare_desfire',
					'third_party_hf',
					'third_party_hf_mifare_classic',
					'third_party_lf_hid_corporate1000_35',
					'third_party_lf_hid_h10301',
					'third_party_lf_hid_h10302',
					'third_party_lf_hid_h10304',
					'third_party_lf_hid_h2004064',
					'third_party_lf_em_410x_26',
					'third_party_lf_em_410x_32_34',
					'third_party_lf_keyscan_c15001',
					'third_party_lf_hid_d10202',
					'third_party_lf',
					'third_party_qr_code',
					'third_party_barcode',
					'third_party_qr_code_rotating_timestamp',
					'third_party_barcode_rotating_timestamp',
					'third_party_qr_code_club_os',
				])
				.describe('The type of the Card.'),
			uid: z
				.union([z.string(), z.string().max(2000)])
				.optional()
				.describe('The UID of the Card.'),
			data_block_value: z
				.string()
				.optional()
				.describe('The data block value used in the Card.'),
			facility_code: z
				.number()
				.int()
				.optional()
				.describe('The facility code of the Card'),
			card_number: z
				.number()
				.int()
				.optional()
				.describe('The card number of the Card'),
			card_id: id.optional().describe('The card id of the Card'),
			oem: z.number().int().optional().describe('The oem of the Card'),
			length: z.number().int().optional().describe('The bit length of the uid'),
			validity_window: z
				.enum(['PT5S', 'PT10S', 'PT30S', 'PT1M', 'PT5M', 'PT1H', 'P1D'])
				.optional()
				.describe(
					'How long after it was issued a code is accepted, as an ISO8601 duration. Defaults to PT5M.',
				),
		})
		.superRefine((value, ctx) => {
			const message = cardFault(value);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'cards.get': z.strictObject({ id: segment.describe('The ID of the object') }),
	'cards.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cards.unassign': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cards.activate': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'cards.deactivate': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'inputConnections.list': z.strictObject({
		controller_id: id.describe('Filter by controller ID'),
	}),
	'inputConnections.create': z.strictObject({
		controller_input_id: id.describe(
			'The controller_input ID of the controller input connection',
		),
		type: z.enum([
			'contact_sensor',
			'request_to_exit',
			'third_party_alarm',
			'tamper_detection',
		]),
		enabled: z.boolean().optional().describe('Whether the input is enabled'),
		duration: z
			.union([z.number().min(3.0).max(600.0), z.number().min(0.5).max(600.0)])
			.optional()
			.describe('The duration of the input'),
		end_of_line_type: z
			.enum(['cut_detect', 'short_detect', 'cut_and_short_detect'])
			.nullable()
			.optional()
			.describe('The end of line type of the input'),
		end_of_line_main_resistor: z
			.number()
			.int()
			.min(0)
			.max(100000)
			.nullable()
			.optional(),
		end_of_line_second_resistor: z
			.number()
			.int()
			.min(0)
			.max(100000)
			.nullable()
			.optional(),
		name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the controller input connection'),
		lock_id: id
			.optional()
			.describe('The lock ID of the controller input connection'),
		action: z
			.enum([
				'last_to_leave',
				'last_to_unlock',
				'unlock',
				'none',
				'away',
				'stay',
				'disarmed',
				'violated',
			])
			.optional()
			.describe('The action of the input'),
		zone_id: id
			.optional()
			.describe('The zone ID of the controller input connection'),
	}),
	'inputConnections.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'inputConnections.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			enabled: z.boolean().optional().describe('Whether the input is enabled'),
			duration: z
				.union([z.number().min(3.0).max(600.0), z.number().min(0.5).max(600.0)])
				.optional()
				.describe('The duration of the input'),
			end_of_line_type: z
				.enum(['cut_detect', 'short_detect', 'cut_and_short_detect'])
				.nullable()
				.optional()
				.describe('The end of line type of the input'),
			end_of_line_main_resistor: z
				.number()
				.int()
				.min(0)
				.max(100000)
				.nullable()
				.optional(),
			end_of_line_second_resistor: z
				.number()
				.int()
				.min(0)
				.max(100000)
				.nullable()
				.optional(),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the controller input connection'),
			action: z
				.enum([
					'last_to_leave',
					'last_to_unlock',
					'unlock',
					'none',
					'away',
					'stay',
					'disarmed',
					'violated',
				])
				.optional()
				.describe('The action of the input'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'inputConnections.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'controllers.listInputs': z.strictObject({
		controller_id: id.describe('Filter by controller ID'),
	}),
	'relayConnections.list': z.strictObject({
		controller_id: id.describe('Filter by controller ID'),
	}),
	'relayConnections.create': z.strictObject({
		type: z.enum(['lock', 'elevator_stop', 'siren', 'third_party_alarm']),
		controller_relay_id: id.describe(
			'The controller_relay ID of the controller relay connection. Must not be aux.',
		),
		lock_id: id
			.optional()
			.describe('The lock ID of the controller relay connection'),
		duration: z
			.number()
			.min(0.5)
			.max(600.0)
			.optional()
			.describe('The duration of the relay'),
		name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the controller relay connection'),
		elevator_stop_id: id
			.optional()
			.describe('The elevator_stop ID of the controller relay connection'),
		zone_id: id
			.optional()
			.describe('The zone ID of the controller relay connection'),
		duration_for_away_mode: z
			.number()
			.min(0)
			.max(600.0)
			.nullable()
			.optional()
			.describe(
				'The duration of the relay used for changing the zone to away mode',
			),
		duration_for_stay_mode: z
			.number()
			.min(0)
			.max(600.0)
			.nullable()
			.optional()
			.describe(
				'The duration of the relay used for changing the zone to stay mode',
			),
	}),
	'relayConnections.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'relayConnections.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			duration: z
				.number()
				.min(0.5)
				.max(600.0)
				.optional()
				.describe('The duration of the relay'),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the controller relay connection'),
			duration_for_away_mode: z
				.number()
				.min(0)
				.max(600.0)
				.nullable()
				.optional()
				.describe(
					'The duration of the relay used for changing the zone to away mode',
				),
			duration_for_stay_mode: z
				.number()
				.min(0)
				.max(600.0)
				.nullable()
				.optional()
				.describe(
					'The duration of the relay used for changing the zone to stay mode',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'relayConnections.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'controllers.listRelays': z.strictObject({
		controller_id: id.describe('Filter by controller ID'),
	}),
	'controllers.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe(
				'Filter by a freetext string. Properties searched: name, device_id, token',
			),
		place_id: id.optional().describe('Filter by place ID'),
		lock_id: id.optional().describe('Filter by lock ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		status: z
			.enum(['online', 'offline'])
			.optional()
			.describe('Filter by status'),
		sort: z
			.enum(['name', '-name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by group name, alphabetically',
			),
	}),
	'controllers.assign': z.strictObject({
		token: segment.describe('The token of the controller.'),
		name: z.string().describe('The name of the controller'),
		place_id: id.describe('The place ID of the controller'),
	}),
	'controllers.unassign': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'controllers.reboot': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'controllers.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'controllers.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the controller'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the controller'),
			zone_controller: z
				.boolean()
				.optional()
				.describe('Whether the controller is a zone_controller'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'wiegandConnections.list': z.strictObject({
		controller_id: id.describe('Filter by controller ID'),
	}),
	'wiegandConnections.create': z.strictObject({
		type: z.enum([
			'legacy_reader',
			'legacy_controller',
			'legacy_keypad_reader',
		]),
		controller_wiegand_id: id.describe(
			'The controller_wiegand ID of the controller wiegand connection',
		),
		lock_id: id
			.optional()
			.describe('The lock ID of the controller wiegand connection'),
		elevator_id: id
			.nullable()
			.optional()
			.describe('The elevator ID of the controller wiegand connection'),
		name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the controller wiegand connection'),
		virtual_card_format_name: z
			.enum([
				'hid_h10301',
				'hid_h10302',
				'hid_h10304',
				'em_410x_26',
				'em_410x_32_34',
				'keyscan_c15001',
				'hid_d10202',
			])
			.nullable()
			.optional()
			.describe('The format of the virtual card.'),
		virtual_card_card_number: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The card number of the virtual card.'),
		virtual_card_facility_code: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The facility code of the virtual card.'),
		virtual_card_card_id: id
			.nullable()
			.optional()
			.describe(
				'The card id of the virtual card. Only applies to EM_410X_32_34 cards.',
			),
		virtual_card_oem: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The oem of the virtual card. Only applies to KEYSCAN_C15001 cards.',
			),
		virtual_card_uid: z
			.string()
			.nullable()
			.optional()
			.describe('The uid of the virtual card.'),
		virtual_card_length: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe("The bit length of the virtual card's uid."),
		master_pin_code: z
			.string()
			.nullable()
			.optional()
			.describe('The master pin code of the legacy keypad reader connection.'),
		facility_code: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The facility code of the keypad reader.'),
		keypad_type: z
			.enum([
				'single_key_wiegand_6_bit_rosslare_format',
				'single_key_wiegand_8_bit_nibbles_complemented',
				'four_keys_binary_plus_facility_code_wiegand_26_bit',
				'one_to_five_keys_plus_facility_code_wiegand_26_bit',
				'single_key_wiegand_4_bit',
			])
			.optional()
			.describe('The type of keypad connected to the wiegand channel.'),
	}),
	'wiegandConnections.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'wiegandConnections.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the controller wiegand connection'),
			virtual_card_format_name: z
				.enum([
					'hid_h10301',
					'hid_h10302',
					'hid_h10304',
					'em_410x_26',
					'em_410x_32_34',
					'keyscan_c15001',
					'hid_d10202',
				])
				.nullable()
				.optional()
				.describe('The format of the virtual card.'),
			virtual_card_card_number: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The card number of the virtual card.'),
			virtual_card_facility_code: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The facility code of the virtual card.'),
			virtual_card_card_id: id
				.nullable()
				.optional()
				.describe(
					'The card id of the virtual card. Only applies to EM_410X_32_34 cards.',
				),
			virtual_card_oem: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The oem of the virtual card. Only applies to KEYSCAN_C15001 cards.',
				),
			virtual_card_uid: z
				.string()
				.nullable()
				.optional()
				.describe('The uid of the virtual card.'),
			virtual_card_length: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe("The bit length of the virtual card's uid."),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'wiegandConnections.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'controllers.listWiegands': z.strictObject({
		controller_id: id.describe('Filter by controller ID'),
	}),
	'elevators.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		place_id: id.optional().describe('Filter by place ID'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'elevators.create': z.strictObject({
		name: z.string().describe('The name of the elevator'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the elevator'),
		integration_id: id
			.nullable()
			.optional()
			.describe('The integration ID of the elevator'),
		place_id: id.describe('The place ID of the elevator'),
	}),
	'elevators.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'elevators.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the elevator'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the elevator'),
			integration_id: id
				.nullable()
				.optional()
				.describe('The integration ID of the elevator'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'elevators.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'elevatorStops.list': z.strictObject({
		place_id: id.describe('The ID of the place to scope by'),
		ids: z.string().optional().describe('Filter by object IDs'),
		elevator_id: id.optional().describe('Filter by elevator ID'),
		floor_id: id.optional().describe('Filter by floor ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'elevatorStops.create': z.strictObject({
		elevator_id: id.describe('The elevator ID of the elevator stop'),
		floor_id: id.describe('The floor ID of the elevator stop'),
		time_restriction_enabled: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the elevator stop is time restricted. Time restriction enforces that users may only permit at specific hours',
			),
	}),
	'elevatorStops.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'elevatorStops.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			elevator_id: id
				.optional()
				.describe('The elevator ID of the elevator stop'),
			floor_id: id.optional().describe('The floor ID of the elevator stop'),
			time_restriction_enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the elevator stop is time restricted. Time restriction enforces that users may only permit at specific hours',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'elevatorStops.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'elevatorStops.lockDown': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'elevatorStops.cancelLockdown': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'events.search': z.strictObject({
		interval: z
			.string()
			.optional()
			.describe(
				'Filter by the creation date of the event. The timestamp is expected to be in ISO8601 format. The interval defaults to the past 90 days. The interval cannot be wider than 90 days. Supported patterns: - Start/End, eg. 2019-03-09T13:00:00Z/2019-03-10T15:30:00Z - Start/Duration, eg. 2019-03-09T13:00:00Z/P1Y2M10D - Duration/End, eg. PT2H30M/2019-03-09T15:30:00Z Duration on its own (eg. P1Y2MT1H) is not supported.',
			),
		event_actor_id: id.nullable().optional(),
		event_actor_type: z.string().nullable().optional(),
		event_authenticated_by_id: id.nullable().optional(),
		event_authenticated_by_type: z.string().nullable().optional(),
		event_object_id: id.nullable().optional(),
		event_object_type: z.string().nullable().optional(),
		event_place_id: id
			.nullable()
			.optional()
			.describe(
				'The place ID to filter events by. Only one of event_place_id and place_id can be set.',
			),
		event_success: z.boolean().nullable().optional(),
		event_sequence: z
			.string()
			.nullable()
			.optional()
			.describe('Multiple sequences are separated with ,'),
		event_type: z
			.string()
			.nullable()
			.optional()
			.describe('Multiple types are separated with ,'),
		event_uuid: z
			.string()
			.nullable()
			.optional()
			.describe('Multiple UUIDs are separated with ,'),
		place_id: id
			.nullable()
			.optional()
			.describe(
				'The place ID of a place-scoped event set. Only one of place_id and event_place_id can be set.',
			),
	}),
	'events.getPage': z.strictObject({
		id: segment.describe('The ID of the object'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('The number of rows. Kisi gives 50 when you give none.'),
		cursor: z.string().optional(),
	}),
	'events.listTypes': z.strictObject({}),
	'floors.list': z.strictObject({
		place_id: id.describe('The ID of the place to scope by'),
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'floors.create': z.strictObject({
		number: z.number().int().describe('The number of the floor'),
		name: z.string().describe('The name of the floor'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the floor'),
		place_id: id.describe('The place ID of the floor'),
	}),
	'floors.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'floors.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			number: z.number().int().optional().describe('The number of the floor'),
			name: z.string().optional().describe('The name of the floor'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the floor'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'groups.listElevatorStops': z.strictObject({
		group_id: id.describe('The ID of the group to scope by'),
		ids: z.string().optional().describe('Filter by object IDs'),
		elevator_stop_id: id.optional().describe('Filter by elevator stop ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'groups.addElevatorStop': z.strictObject({
		group_id: id.describe('The ID of the group to scope by'),
		elevator_stop_id: id.describe(
			'The elevator_stop ID of the group elevator stop',
		),
	}),
	'groups.getElevatorStop': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.removeElevatorStop': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groupLinks.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		group_id: id.optional().describe('Filter by group ID'),
		query: z
			.string()
			.optional()
			.describe(
				"Filter by the name, email or phone of the record. Also filters on the group's name.",
			),
		sort: z
			.enum([
				'name',
				'-name',
				'unlock',
				'-unlock',
				'valid_until',
				'-valid_until',
				'group_name',
				'-group_name',
			])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by group link name, alphabetically unlock - sort by last unlock; no unlocks first, then oldest to most recent valid_until - Sort by group link valid_until; earliest to final, then no expiration',
			),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'groupLinks.create': z
		.strictObject({
			email: z
				.string()
				.nullable()
				.optional()
				.describe('The email to the person who should have access.'),
			group_id: id.describe('The group ID of the group link'),
			name: z.string().describe('The name of the group link'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The phone number of the person who should have access. Only US, Canadian and Puerto Rican numbers in the format +11234567890 (E.164) are accepted.',
				),
			quick_response_code_type: z
				.enum(['online', 'offline'])
				.nullable()
				.optional()
				.describe(
					'Will generate a QR code (optionally offline capable) that can be scanned with compatible Kisi readers. Will be sent as part of the access link email, if an email address is provided. Will never be sent as part of SMS.',
				),
			link_enabled: z
				.boolean()
				.optional()
				.describe('Will generate a link that can be used for access.'),
			valid_from: instant
				.nullable()
				.optional()
				.describe(
					'When the link starts to work, with a time zone. Without it the link works at once.',
				),
			valid_until: instant
				.nullable()
				.describe(
					'When the link stops working, with a time zone. Give null for no end: the access then never expires.',
				),
		})
		.superRefine((value, ctx) => {
			const message = accessFault('Group', value.valid_from, value.valid_until);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'groupLinks.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.listLocks': z.strictObject({
		group_id: id.describe('The ID of the group to scope by'),
		ids: z.string().optional().describe('Filter by object IDs'),
		lock_id: id.optional().describe('Filter by lock ID'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'groups.addLock': z.strictObject({
		group_id: id.describe('The group ID of the group lock'),
		lock_id: id.describe('The lock ID of the group lock'),
	}),
	'groups.getLock': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.removeLock': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		scope: z
			.enum(['organization', 'place'])
			.optional()
			.describe('Filter by scope'),
		place_id: id.optional().describe('Filter by place ID'),
		elevator_stop_id: id.optional().describe('Filter by elevator stop ID'),
		lock_id: id.optional().describe('Filter by lock ID'),
		sort: z
			.enum(['name', '-name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by group name, alphabetically',
			),
	}),
	'groups.create': z.strictObject({
		name: z.string().describe('The name of the group'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the group'),
		place_id: id.nullable().optional().describe('The place ID of the group'),
		login_enabled: z
			.boolean()
			.optional()
			.describe('Whether app access is enabled'),
		geofence_restriction_enabled: z
			.boolean()
			.optional()
			.describe('Whether geofence restriction is enabled'),
		primary_device_restriction_enabled: z
			.boolean()
			.optional()
			.describe('Whether primary device restriction is enabled'),
		managed_device_restriction_enabled: z
			.boolean()
			.optional()
			.describe('Whether managed device restriction is enabled'),
		proximity_restriction_enabled: z
			.boolean()
			.optional()
			.describe('Whether proximity restriction is enabled'),
		time_restriction_enabled: z
			.boolean()
			.optional()
			.describe('Whether time restriction is enabled'),
		tap_to_access_restriction_enabled: z
			.boolean()
			.optional()
			.describe('Whether reader unlock restriction is enabled'),
	}),
	'groups.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the group'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the group'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'groups.setRestrictions': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			login_enabled: z
				.boolean()
				.optional()
				.describe('Whether app access is enabled'),
			geofence_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether geofence restriction is enabled'),
			primary_device_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether primary device restriction is enabled'),
			managed_device_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether managed device restriction is enabled'),
			proximity_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether proximity restriction is enabled'),
			time_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether time restriction is enabled'),
			tap_to_access_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether reader unlock restriction is enabled'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.listTerminals': z.strictObject({
		group_id: id.describe('The ID of the group to scope by'),
		ids: z.string().optional().describe('Filter by object IDs'),
		terminal_id: id.optional().describe('Filter by terminal ID'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'groups.addTerminal': z.strictObject({
		group_id: id.describe('The group ID of the group terminal'),
		terminal_id: id.describe('The terminal ID of the group terminal'),
	}),
	'groups.getTerminal': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.removeTerminal': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.listZones': z.strictObject({
		group_id: id.describe('The ID of the group to scope by'),
		ids: z.string().optional().describe('Filter by object IDs'),
		zone_id: id.optional().describe('Filter by zone ID'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'groups.addZone': z.strictObject({
		group_id: id.describe('The group ID of the group zone'),
		zone_id: id.describe('The zone ID of the group zone'),
	}),
	'groups.getZone': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'groups.removeZone': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'guests.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'guests.create': z.strictObject({
		name: z.string().describe('The name of the guest'),
		email: z.string().nullable().optional().describe('The email of the guest.'),
		phone_number: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The phone number of the guest. Only US, Canadian and Puerto Rican numbers in the format +11234567890 (E.164) are accepted.',
			),
	}),
	'guests.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'guests.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'schedules.listHolidays': z.strictObject({
		region: segment.describe('Specifies the region'),
		year: z.string().describe('Specifies the year'),
		observed: z.boolean().describe('Specifies the observance'),
	}),
	'schedules.listHolidayRegions': z.strictObject({}),
	'integrations.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		place_id: id.optional().describe('Filter by place ID'),
		scope: z
			.enum(['organization', 'place'])
			.optional()
			.describe('Filter by scope'),
		group_id: id.optional().describe('Filter by group ID'),
		enabled: z.boolean().optional().describe('Filter by enabled'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'integrations.create': z.strictObject({
		name: z.string().describe('The name of the integration'),
		enabled: z
			.boolean()
			.optional()
			.describe('Whether the integration is enabled'),
		type: z
			.enum([
				'active_directory_user_import',
				'braxos_elevator',
				'event_webhook',
				'jumpcloud_user_import',
			])
			.describe('The type of the integration'),
		active_directory_group_id: id
			.optional()
			.describe('The group ID of the Active Directory'),
		active_directory_tenant_id: id
			.optional()
			.describe('The tenant ID of the Active Directory'),
		active_directory_user_email_property: z
			.enum(['mail', 'userPrincipalName'])
			.optional()
			.describe('Which property match against when importing users'),
		group_id: id
			.nullable()
			.optional()
			.describe('The group ID of the integration'),
		import_members_only: z
			.boolean()
			.optional()
			.describe(
				'Whether users should be imported to the place or organization, without adding them to a group',
			),
		place_id: id.optional().describe('The place ID of the integration'),
		api_key: z.string().optional().describe('The Braxos API key'),
		url: z
			.string()
			.optional()
			.describe('The URL to call when events are triggered'),
		enabled_events: z
			.array(
				z.enum([
					'access_key.create',
					'access_key.destroy',
					'amenity.create',
					'amenity.destroy',
					'amenity.update',
					'apple_pass.destroy',
					'apple_pass_instance.destroy',
					'apple_pass_instance.resume',
					'apple_pass_instance.suspend',
					'beacon.update',
					'booking.cancel',
					'booking.create',
					'camera.create',
					'camera.destroy',
					'camera.import',
					'camera_lock.create',
					'camera_lock.destroy',
					'camera.rate_limited',
					'camera_snapshot_set.create',
					'camera.update',
					'card.activate_with_token',
					'card.activate',
					'card.assign',
					'card.create',
					'card.deactivate',
					'card.deassign',
					'card.destroy',
					'card.update',
					'communication_policy.update',
					'controller.assign',
					'controller.deassign',
					'controller_input.closed',
					'controller_input_connection.create',
					'controller_input_connection.destroy',
					'controller_input_connection.update',
					'controller_input.opened',
					'controller_input.tamper',
					'controller_input.triggered',
					'controller.reboot',
					'controller_relay_connection.create',
					'controller_relay_connection.destroy',
					'controller_relay_connection.update',
					'controller.tamper',
					'controller.update',
					'controller.wiegand_board_connect',
					'controller.wiegand_board_disconnect',
					'controller_wiegand_connection.create',
					'controller_wiegand_connection.destroy',
					'controller_wiegand_connection.excessive_pin_attempts',
					'controller_wiegand_connection.update',
					'csv_card_import.create',
					'csv_user_import.create',
					'custom_role.create',
					'custom_role.destroy',
					'custom_role.update',
					'elevator.create',
					'elevator.destroy',
					'elevator.permit',
					'elevator_stop.cancel_lockdown',
					'elevator_stop.create',
					'elevator_stop.destroy',
					'elevator_stop.lock_down',
					'elevator_stop.scheduled_permit_ended',
					'elevator_stop.scheduled_permit_started',
					'elevator_stop.update',
					'elevator.update',
					'event_retention_policy.create',
					'event_retention_policy.destroy',
					'event_retention_policy.update',
					'face_credential.create',
					'face_credential.destroy',
					'face_credential.enroll',
					'face_photo.create',
					'floor.create',
					'floor.destroy',
					'floor.update',
					'group.create',
					'group.destroy',
					'group_elevator_stop.create',
					'group_elevator_stop.destroy',
					'group_link.create',
					'group_link.destroy',
					'group_lock.create',
					'group_lock.destroy',
					'group_terminal.create',
					'group_terminal.destroy',
					'group.update',
					'group_zone.create',
					'group_zone.destroy',
					'guest.create',
					'guest.destroy',
					'incident.create',
					'incident_policy.create',
					'incident_policy.destroy',
					'incident_policy_subscription.create',
					'incident_policy_subscription.destroy',
					'incident_policy_subscription.update',
					'incident_policy.update',
					'incident.update',
					'integration.create',
					'integration.destroy',
					'integration.disable_due_to_error',
					'integration.update',
					'integration.warn_due_to_error',
					'intercom.answer_call',
					'intercom.assign',
					'intercom_assignment.create',
					'intercom_assignment.destroy',
					'intercom_completed_call.create',
					'intercom.deassign',
					'intercom.dismiss_call',
					'intercom.finish_call',
					'intercom.initiate_streaming',
					'intercom.miss_call',
					'intercom.timeout_call',
					'intercom.trigger_call',
					'intercom.update',
					'invite.create',
					'kiosk.assign',
					'kiosk.deassign',
					'kiosk_shortcut.create',
					'kiosk_shortcut.destroy',
					'kiosk.update',
					'lock.cancel_lockdown',
					'lock.closed',
					'lock.create',
					'lock.destroy',
					'lock.first_to_arrive',
					'lock.forced_open',
					'lock.held_open',
					'lock.last_to_leave',
					'lock.lock_down',
					'lock.locked',
					'lock.opened',
					'lock.scheduled_unlock_ended',
					'lock.scheduled_unlock_started',
					'lock.tailgate',
					'lock.unlock',
					'lock.update',
					'login.create',
					'login.destroy',
					'login.promote',
					'login.resolve',
					'marketplace_app_share.create',
					'marketplace_app_share.destroy',
					'marketplace_installation.create',
					'marketplace_installation.destroy',
					'marketplace_installation.update',
					'marketplace_shortcut.create',
					'marketplace_shortcut.destroy',
					'marketplace_shortcut.update',
					'member.create',
					'member.destroy',
					'member.update',
					'third_party_hf_uid_read_configuration.create',
					'third_party_hf_uid_read_configuration.destroy',
					'mifare_classic_data_block_configuration.create',
					'mifare_classic_data_block_configuration.destroy',
					'mifare_desfire_extra_application_configuration.create',
					'mifare_desfire_master_key_configuration.create',
					'mobile_cache_policy.update',
					'mobile_cache_policy.invalidate',
					'organization.accept_transfer',
					'organization.cancel_transfer',
					'organization.create',
					'organization.generate_next_certificate',
					'organization.reject_transfer',
					'organization.request_transfer',
					'organization.reset_scim_token',
					'organization.rotate_certificate',
					'organization.update',
					'place.cancel_lockdown',
					'place_card.create',
					'place_card.destroy',
					'place.create',
					'place.destroy',
					'place.lock_down',
					'place.occupancy_rate_limit_reach',
					'place.update',
					'reader.access',
					'reader.assign',
					'reader.deassign',
					'reader.reboot',
					'reader.reset_tamper',
					'reader.tamper',
					'reader.update',
					'report.create',
					'report.destroy',
					'report.download',
					'report.finish',
					'role_assignment.create',
					'role_assignment.destroy',
					'role_assignment.update',
					'schedule.create',
					'schedule.destroy',
					'schedule.update',
					'scheduled_report.create',
					'scheduled_report.destroy',
					'scheduled_report.update',
					'share.create',
					'share.destroy',
					'share.update',
					'subscription.update',
					'team.create',
					'team.destroy',
					'team_membership.create',
					'team_membership.destroy',
					'team.update',
					'terminal.create',
					'terminal.destroy',
					'terminal.trigger',
					'terminal.update',
					'user.activate_2fa',
					'user.create_backup_codes',
					'user.create_password',
					'user.create',
					'user.deactivate_2fa',
					'user.destroy',
					'user.destroy_face_photos',
					'user.show_confirmation',
					'user.update_password',
					'user.update',
					'visualization_page_reporter.create',
					'visualization_page_reporter.destroy',
					'visualization_page_reporter.update',
					'visualization_page_share.create',
					'visualization_page_share.destroy',
					'wireless_lock.battery_warning',
					'wireless_lock.closed',
					'wireless_lock_connection.create',
					'wireless_lock_connection.destroy',
					'wireless_lock_connection.update',
					'wireless_lock.disenroll',
					'wireless_lock.locked',
					'wireless_lock.opened',
					'wireless_lock.tampered',
					'wireless_lock.unlocked',
					'wireless_lock.update',
					'zone.create',
					'zone.destroy',
					'zone.external_mode_override',
					'zone.override',
					'zone.policy_activate',
					'zone.policy_override',
					'zone.policy_transition',
					'zone.policy_violate',
					'zone.reset',
					'zone.update',
				]),
			)
			.optional()
			.describe('The event types for which the webhook would be enabled.'),
		signature_key: z
			.string()
			.optional()
			.describe(
				'The key to use for webhook payload signatures. We build and attach the signature as follows: - Take the body - Calculate the HMAC-SHA256 MAC using the body as payload and the signature key as key - Set the "X-Signature" header to sha256=',
			),
		jumpcloud_organization_id: id
			.nullable()
			.optional()
			.describe(
				'The ID of the organization in JumpCloud to import from. Required for multi-tenant JumpCloud users.',
			),
		jumpcloud_group_id: id
			.nullable()
			.optional()
			.describe(
				'The ID of the group in JumpCloud to import from. Required to enable integration',
			),
	}),
	'integrations.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'integrations.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the integration'),
			enabled: z
				.boolean()
				.optional()
				.describe('Whether the integration is enabled'),
			active_directory_group_id: id
				.optional()
				.describe('The group ID of the Active Directory'),
			active_directory_tenant_id: id
				.optional()
				.describe('The tenant ID of the Active Directory'),
			active_directory_user_email_property: z
				.enum(['mail', 'userPrincipalName'])
				.optional()
				.describe('Which property match against when importing users'),
			group_id: id
				.nullable()
				.optional()
				.describe('The group ID of the integration'),
			import_members_only: z
				.boolean()
				.optional()
				.describe(
					'Whether users should be imported to the place or organization, without adding them to a group',
				),
			place_id: id.optional().describe('The place ID of the integration'),
			api_key: z.string().optional().describe('The Braxos API key'),
			url: z
				.string()
				.optional()
				.describe('The URL to call when events are triggered'),
			enabled_events: z
				.array(
					z.enum([
						'access_key.create',
						'access_key.destroy',
						'amenity.create',
						'amenity.destroy',
						'amenity.update',
						'apple_pass.destroy',
						'apple_pass_instance.destroy',
						'apple_pass_instance.resume',
						'apple_pass_instance.suspend',
						'beacon.update',
						'booking.cancel',
						'booking.create',
						'camera.create',
						'camera.destroy',
						'camera.import',
						'camera_lock.create',
						'camera_lock.destroy',
						'camera.rate_limited',
						'camera_snapshot_set.create',
						'camera.update',
						'card.activate_with_token',
						'card.activate',
						'card.assign',
						'card.create',
						'card.deactivate',
						'card.deassign',
						'card.destroy',
						'card.update',
						'communication_policy.update',
						'controller.assign',
						'controller.deassign',
						'controller_input.closed',
						'controller_input_connection.create',
						'controller_input_connection.destroy',
						'controller_input_connection.update',
						'controller_input.opened',
						'controller_input.tamper',
						'controller_input.triggered',
						'controller.reboot',
						'controller_relay_connection.create',
						'controller_relay_connection.destroy',
						'controller_relay_connection.update',
						'controller.tamper',
						'controller.update',
						'controller.wiegand_board_connect',
						'controller.wiegand_board_disconnect',
						'controller_wiegand_connection.create',
						'controller_wiegand_connection.destroy',
						'controller_wiegand_connection.excessive_pin_attempts',
						'controller_wiegand_connection.update',
						'csv_card_import.create',
						'csv_user_import.create',
						'custom_role.create',
						'custom_role.destroy',
						'custom_role.update',
						'elevator.create',
						'elevator.destroy',
						'elevator.permit',
						'elevator_stop.cancel_lockdown',
						'elevator_stop.create',
						'elevator_stop.destroy',
						'elevator_stop.lock_down',
						'elevator_stop.scheduled_permit_ended',
						'elevator_stop.scheduled_permit_started',
						'elevator_stop.update',
						'elevator.update',
						'event_retention_policy.create',
						'event_retention_policy.destroy',
						'event_retention_policy.update',
						'face_credential.create',
						'face_credential.destroy',
						'face_credential.enroll',
						'face_photo.create',
						'floor.create',
						'floor.destroy',
						'floor.update',
						'group.create',
						'group.destroy',
						'group_elevator_stop.create',
						'group_elevator_stop.destroy',
						'group_link.create',
						'group_link.destroy',
						'group_lock.create',
						'group_lock.destroy',
						'group_terminal.create',
						'group_terminal.destroy',
						'group.update',
						'group_zone.create',
						'group_zone.destroy',
						'guest.create',
						'guest.destroy',
						'incident.create',
						'incident_policy.create',
						'incident_policy.destroy',
						'incident_policy_subscription.create',
						'incident_policy_subscription.destroy',
						'incident_policy_subscription.update',
						'incident_policy.update',
						'incident.update',
						'integration.create',
						'integration.destroy',
						'integration.disable_due_to_error',
						'integration.update',
						'integration.warn_due_to_error',
						'intercom.answer_call',
						'intercom.assign',
						'intercom_assignment.create',
						'intercom_assignment.destroy',
						'intercom_completed_call.create',
						'intercom.deassign',
						'intercom.dismiss_call',
						'intercom.finish_call',
						'intercom.initiate_streaming',
						'intercom.miss_call',
						'intercom.timeout_call',
						'intercom.trigger_call',
						'intercom.update',
						'invite.create',
						'kiosk.assign',
						'kiosk.deassign',
						'kiosk_shortcut.create',
						'kiosk_shortcut.destroy',
						'kiosk.update',
						'lock.cancel_lockdown',
						'lock.closed',
						'lock.create',
						'lock.destroy',
						'lock.first_to_arrive',
						'lock.forced_open',
						'lock.held_open',
						'lock.last_to_leave',
						'lock.lock_down',
						'lock.locked',
						'lock.opened',
						'lock.scheduled_unlock_ended',
						'lock.scheduled_unlock_started',
						'lock.tailgate',
						'lock.unlock',
						'lock.update',
						'login.create',
						'login.destroy',
						'login.promote',
						'login.resolve',
						'marketplace_app_share.create',
						'marketplace_app_share.destroy',
						'marketplace_installation.create',
						'marketplace_installation.destroy',
						'marketplace_installation.update',
						'marketplace_shortcut.create',
						'marketplace_shortcut.destroy',
						'marketplace_shortcut.update',
						'member.create',
						'member.destroy',
						'member.update',
						'third_party_hf_uid_read_configuration.create',
						'third_party_hf_uid_read_configuration.destroy',
						'mifare_classic_data_block_configuration.create',
						'mifare_classic_data_block_configuration.destroy',
						'mifare_desfire_extra_application_configuration.create',
						'mifare_desfire_master_key_configuration.create',
						'mobile_cache_policy.update',
						'mobile_cache_policy.invalidate',
						'organization.accept_transfer',
						'organization.cancel_transfer',
						'organization.create',
						'organization.generate_next_certificate',
						'organization.reject_transfer',
						'organization.request_transfer',
						'organization.reset_scim_token',
						'organization.rotate_certificate',
						'organization.update',
						'place.cancel_lockdown',
						'place_card.create',
						'place_card.destroy',
						'place.create',
						'place.destroy',
						'place.lock_down',
						'place.occupancy_rate_limit_reach',
						'place.update',
						'reader.access',
						'reader.assign',
						'reader.deassign',
						'reader.reboot',
						'reader.reset_tamper',
						'reader.tamper',
						'reader.update',
						'report.create',
						'report.destroy',
						'report.download',
						'report.finish',
						'role_assignment.create',
						'role_assignment.destroy',
						'role_assignment.update',
						'schedule.create',
						'schedule.destroy',
						'schedule.update',
						'scheduled_report.create',
						'scheduled_report.destroy',
						'scheduled_report.update',
						'share.create',
						'share.destroy',
						'share.update',
						'subscription.update',
						'team.create',
						'team.destroy',
						'team_membership.create',
						'team_membership.destroy',
						'team.update',
						'terminal.create',
						'terminal.destroy',
						'terminal.trigger',
						'terminal.update',
						'user.activate_2fa',
						'user.create_backup_codes',
						'user.create_password',
						'user.create',
						'user.deactivate_2fa',
						'user.destroy',
						'user.destroy_face_photos',
						'user.show_confirmation',
						'user.update_password',
						'user.update',
						'visualization_page_reporter.create',
						'visualization_page_reporter.destroy',
						'visualization_page_reporter.update',
						'visualization_page_share.create',
						'visualization_page_share.destroy',
						'wireless_lock.battery_warning',
						'wireless_lock.closed',
						'wireless_lock_connection.create',
						'wireless_lock_connection.destroy',
						'wireless_lock_connection.update',
						'wireless_lock.disenroll',
						'wireless_lock.locked',
						'wireless_lock.opened',
						'wireless_lock.tampered',
						'wireless_lock.unlocked',
						'wireless_lock.update',
						'zone.create',
						'zone.destroy',
						'zone.external_mode_override',
						'zone.override',
						'zone.policy_activate',
						'zone.policy_override',
						'zone.policy_transition',
						'zone.policy_violate',
						'zone.reset',
						'zone.update',
					]),
				)
				.optional()
				.describe('The event types for which the webhook would be enabled.'),
			signature_key: z
				.string()
				.optional()
				.describe(
					'The key to use for webhook payload signatures. We build and attach the signature as follows: - Take the body - Calculate the HMAC-SHA256 MAC using the body as payload and the signature key as key - Set the "X-Signature" header to sha256=',
				),
			jumpcloud_organization_id: id
				.nullable()
				.optional()
				.describe(
					'The ID of the organization in JumpCloud to import from. Required for multi-tenant JumpCloud users.',
				),
			jumpcloud_group_id: id
				.nullable()
				.optional()
				.describe(
					'The ID of the group in JumpCloud to import from. Required to enable integration',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'integrations.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'invites.create': z
		.strictObject({
			notify: z.boolean().describe('Whether Kisi emails or texts the person.'),
			invites_to_type: z.enum(['Place', 'Group', 'Team']),
			invites_to_id: id.describe(
				'The id of the place, group or team, as invites_to_type says.',
			),
			invitee: z
				.strictObject({
					resource_type: z
						.enum(['User', 'Guest'])
						.describe('The resource type of the user'),
					email: z
						.string()
						.nullable()
						.describe(
							'The email of the person. A guest can have null here when phone_number is given.',
						),
					name: z.string().describe('The name of the user'),
					phone_number: z
						.string()
						.nullable()
						.optional()
						.describe(
							'The phone number of the guest. Only US, Canadian and Puerto Rican numbers in the format +11234567890 (E.164) are accepted.',
						),
				})
				.describe('The resource invited'),
			access_key: z
				.strictObject({
					link_enabled: z
						.boolean()
						.optional()
						.describe('Will generate a link that can be used for access.'),
					qr_code_enabled: z
						.boolean()
						.optional()
						.describe('Will generate a QR code that can be used for access.'),
				})
				.optional()
				.describe(
					'For a guest only. Kisi makes a link that opens doors unless link_enabled is false.',
				),
			role_assignment: z
				.strictObject({
					role_id: id
						.optional()
						.describe('The role ID of the role assignment.'),
					valid_from: instant
						.nullable()
						.optional()
						.describe('When the role assignment starts to be valid.'),
					valid_until: instant
						.nullable()
						.optional()
						.describe('When the role assignment stops to be valid.'),
				})
				.optional()
				.describe(
					'The role they get. Required for a Place or Group, and not for a Team. Dates are for a Group only: valid_until is required there, null when the access never expires.',
				),
		})
		.superRefine((value, ctx) => {
			const message = inviteFault(value);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'locks.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		floor_id: id.optional().describe('Filter by floor ID'),
		place_id: id.optional().describe('Filter by place ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		configured: z
			.boolean()
			.optional()
			.describe('Filter by whether the lock has been configured.'),
		online: z
			.boolean()
			.optional()
			.describe('Filter by whether the lock is online.'),
		unlocked: z
			.boolean()
			.optional()
			.describe('Filter by whether the lock is unlocked or locked.'),
		locked_down: z
			.boolean()
			.optional()
			.describe('Filter by whether the lock is locked down.'),
		favorite: z
			.enum(['true', 'false', '*'])
			.optional()
			.describe(
				'Include favorite status in response and/or filter by it. - include favorite field in response true - include favorite field in response and return favorites false - include favorite field in response and return non-favorites',
			),
		sort: z
			.enum(['favorite', 'name', '-name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. favorite - sort by favorite, most recent favorites first name - sort by lock name, alphabetically',
			),
	}),
	'locks.create': z.strictObject({
		name: z.string().describe('The name of the lock'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the lock'),
		latitude: z
			.number()
			.nullable()
			.optional()
			.describe('The latitude of the lock.'),
		longitude: z
			.number()
			.nullable()
			.optional()
			.describe('The longitude of the lock.'),
		geofence_restriction_enabled: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the lock is geofence restricted. Geofence restriction enforces that users may only unlock when they are near the lock.',
			),
		proximity_restriction_enabled: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether proximity restriction is enabled. Proximity restriction enforces that users may only unlock in-app when they are near a reader.',
			),
		time_restriction_enabled: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the lock is time restricted. Time restriction enforces that users may only unlock at specific hours.',
			),
		order_id: id
			.nullable()
			.optional()
			.describe(
				'The position of the lock, determining the sort order of the locks.',
			),
		floor_id: id.nullable().optional().describe('The floor ID of the lock'),
		place_id: id.describe('The place ID of the lock'),
	}),
	'locks.get': z.strictObject({
		id: segment.describe('The ID of the object'),
		favorite: z
			.boolean()
			.optional()
			.describe('Include favorite status in response'),
	}),
	'locks.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the lock'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the lock'),
			order_id: id
				.nullable()
				.optional()
				.describe(
					'The position of the lock, determining the sort order of the locks.',
				),
			floor_id: id.nullable().optional().describe('The floor ID of the lock'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'locks.setRestrictions': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			latitude: z
				.number()
				.nullable()
				.optional()
				.describe('The latitude of the lock.'),
			longitude: z
				.number()
				.nullable()
				.optional()
				.describe('The longitude of the lock.'),
			geofence_restriction_enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the lock is geofence restricted. Geofence restriction enforces that users may only unlock when they are near the lock.',
				),
			proximity_restriction_enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether proximity restriction is enabled. Proximity restriction enforces that users may only unlock in-app when they are near a reader.',
				),
			time_restriction_enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the lock is time restricted. Time restriction enforces that users may only unlock at specific hours.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'locks.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'locks.markFirstArrived': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'locks.markLastLeft': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'locks.unlock': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'locks.lockDown': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'locks.cancelLockdown': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'logins.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		user_id: id
			.optional()
			.describe(
				'Filter by user ID or by current user if value is me. If not used, it will default to me.',
			),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'logins.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'members.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		place_id: id
			.optional()
			.describe('Filters members that have access to given place.'),
		sort: z
			.enum([
				'name',
				'-name',
				'unlock',
				'-unlock',
				'access_enabled',
				'-access_enabled',
			])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by member name, alphabetically unlock - sort by last unlock; no unlocks first, then oldest to most recent',
			),
		group_id: id.optional().describe('Filter by group ID'),
		query: z
			.string()
			.optional()
			.describe(
				'Filter by a freetext string. Properties searched: user.email, user.name, user.notes',
			),
		user_id: id
			.optional()
			.describe('Filter by user ID or by current user if value is me.'),
		limit: z
			.number()
			.int()
			.max(100)
			.default(100)
			.describe(
				'The number of rows, at most 100. The plugin asks for 100 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'members.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'members.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'organization.get': z.strictObject({}),
	'organization.update': z
		.strictObject({
			name: z.string().optional().describe('The name of the organization'),
			logo: z
				.string()
				.nullable()
				.optional()
				.describe('The URL to the logo of the organization.'),
			address: z
				.string()
				.nullable()
				.optional()
				.describe('The address of the organization.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the organization'),
			device_logins_expire_after: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.nullable()
				.optional()
				.describe(
					'The device login expiration in seconds. If not defined, it defaults to 2 weeks of inactivity.',
				),
			time_zone: z
				.string()
				.optional()
				.describe(
					'The time zone of the organization. It should be a valid IANA time zone name.',
				),
			metadata: z
				.string()
				.nullable()
				.optional()
				.describe('The SSO metadata of the organization.'),
			scim_enabled: z
				.boolean()
				.optional()
				.describe('Whether SCIM is enabled for the organization.'),
			web_authentication_api_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether web authentication api is enabled. Only for organizations using SSO and IdP authentication is done using WebAuthn.',
				),
			identity_provider_issuer_url: z
				.string()
				.optional()
				.describe('The identity provider issuer url for the organization.'),
		})
		.refine(
			(value) => Object.keys(value).length > 0,
			'Give at least one value to change',
		),
	'organization.getSettings': z.strictObject({}),
	'organization.getDashboard': z.strictObject({}),
	'places.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		favorite: z
			.enum(['true', 'false', '*'])
			.optional()
			.describe(
				'Include favorite status in response and/or filter by it. - include favorite field in response true - include favorite field in response and return favorites false - include favorite field in response and return non-favorites',
			),
		sort: z
			.enum(['favorite', 'name', '-name'])
			.optional()
			.describe('Sort the results'),
	}),
	'places.create': z.strictObject({
		name: z.string().describe('The name of the place'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the place'),
		address: z.string().max(500).describe('The address of the place'),
		latitude: z
			.number()
			.nullable()
			.optional()
			.describe('The latitude of the place'),
		longitude: z
			.number()
			.nullable()
			.optional()
			.describe('The longitude of the place'),
		image: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The URI to the image of the place. The image can be uploaded by first using the Signed upload url endpoint to generate a signed URL and then using the URL to upload the image.',
			),
		time_zone: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The time zone of the place. It should be a valid IANA time zone name.',
			),
	}),
	'places.get': z.strictObject({
		id: segment.describe('The ID of the object'),
		favorite: z
			.boolean()
			.optional()
			.describe('Include favorite status in response'),
	}),
	'places.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the place'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the place'),
			address: z
				.string()
				.max(500)
				.optional()
				.describe('The address of the place'),
			latitude: z
				.number()
				.nullable()
				.optional()
				.describe('The latitude of the place'),
			longitude: z
				.number()
				.nullable()
				.optional()
				.describe('The longitude of the place'),
			image: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The URI to the image of the place. The image can be uploaded by first using the Signed upload url endpoint to generate a signed URL and then using the URL to upload the image.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'places.setTimeZone': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			time_zone: z
				.string()
				.nullable()
				.describe(
					'The time zone of the place. It should be a valid IANA time zone name.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'places.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'places.lockDown': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'places.cancelLockdown': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'places.listPresences': z.strictObject({
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		place_id: id.describe('The ID of the place to scope by'),
		date: instant.describe(
			"Filters the presences by date. In the place's time zone.",
		),
	}),
	'readers.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe(
				'Filter by a freetext string. Properties searched: name, device_id, token',
			),
		model: z
			.enum([
				'reader-1.0',
				'reader-2.0',
				'reader-pro-2.1',
				'reader-pro-2.1-hf',
				'reader-pro-3.0',
			])
			.optional()
			.describe('Filter by model'),
		place_id: id.optional().describe('Filter by place ID'),
		lock_id: id.optional().describe('Filter by lock ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		status: z
			.enum(['online', 'offline'])
			.optional()
			.describe('Filter by status'),
		sort: z
			.enum(['name', '-name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by group name, alphabetically',
			),
	}),
	'readers.assign': z.strictObject({
		token: segment.describe('The token of the reader.'),
		name: z.string().describe('The name of the reader'),
		place_id: id.describe('The place ID of the reader'),
	}),
	'readers.unassign': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'readers.resetTamper': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'readers.reboot': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'readers.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'readers.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			blacklist_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the reader ignores nearby Bluetooth devices that are not running Kisi',
				),
			bluetooth_range: z
				.enum(['short', 'medium', 'long'])
				.optional()
				.describe(
					'The Bluetooth detection range of the reader. The reader ignores phones with a signal weaker than the limit of the range: -58 dBm for short, -68 dBm for medium and -73 dBm for long.',
				),
			bluetooth_reauthentication_interval: z
				.literal([3, 7])
				.optional()
				.describe(
					'The number of seconds before the reader detects the same Bluetooth device again',
				),
			buzzer_enabled: z
				.boolean()
				.optional()
				.describe('Whether the reader is buzzer enabled'),
			checkout: z
				.boolean()
				.optional()
				.describe('Whether the reader is checkout enabled'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The description of the reader'),
			device_unlock_restriction_enabled: z
				.boolean()
				.optional()
				.describe('Whether the reader is device unlock restriction enabled'),
			elevator_id: id
				.nullable()
				.optional()
				.describe('The elevator ID of the reader'),
			lock_id: id.nullable().optional().describe('The lock ID of the reader'),
			name: z.string().optional().describe('The name of the reader'),
			rfid_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the reader accepts low-frequency RFID cards and fobs',
				),
			tamper_enabled: z
				.boolean()
				.optional()
				.describe('Whether the reader is tamper enabled'),
			wave_to_unlock_enabled: z
				.boolean()
				.optional()
				.describe('Whether the reader is wave to unlock enabled'),
			zone_id: id.nullable().optional().describe('The zone ID of the reader'),
			terminal_id: id
				.nullable()
				.optional()
				.describe('The terminal ID of the reader'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'reports.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'reports.create': z.strictObject({
		name: z.string().describe('The name of the report'),
		start_date: day
			.optional()
			.describe(
				'The start date of the interval used to filter the data for the report. This timestamp is expected to be in date format, YYYY-MM-DD. If provided, it defines the beginning of the reporting period. The interval cannot be shorter than the minimum and cannot be longer than the maximum, as defined by the reporter. Current minimum interval days: no limit Current maximum interval days: 180',
			),
		end_date: day
			.optional()
			.describe(
				'The end date of the interval used to filter the data for the report. This timestamp is expected to be in date format, YYYY-MM-DD. If provided, it defines the end of the reporting period. The interval cannot be shorter than the minimum and cannot be longer than the maximum, as defined by the reporter. Current minimum interval days: no limit Current maximum interval days: 180',
			),
		time_zone: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The time zone used for interpreting the start and end dates of the report. This should be provided as a valid time zone identifier (e.g., "America/New_York"). If not provided, it defaults to the organization\'s time zone.',
			),
		reporter_id: id.describe('The reporter ID of the report'),
	}),
	'reports.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'reports.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'reports.getDownloadUrl': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'roleAssignments.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe(
				'Filter by a freetext string. Properties searched: user.email, user.name',
			),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		role_id: id.optional().describe('Filter by role ID'),
		assignee_type: z
			.enum(['User', 'Team', 'Guest'])
			.optional()
			.describe('Filter by assignee type'),
		assignee_id: id
			.optional()
			.describe('Filter by assignee ID. Must be used with assignee_type'),
		applies_to_type: z
			.enum(['Organization', 'Place', 'Group'])
			.optional()
			.describe('Filter by applies to type'),
		applies_to_id: id
			.optional()
			.describe('Filter by applies to ID. Must be used with applies_to_type'),
		sort: z
			.enum(['user.name', '-user.name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. user.name - sort by user name, alphabetically',
			),
	}),
	'roleAssignments.create': z
		.strictObject({
			applies_to_type: z.enum(['Organization', 'Place', 'Group']),
			applies_to_id: id.describe('The applies_to ID of the role assignment'),
			assignee_type: z
				.enum(['User', 'Team', 'Guest'])
				.describe('The assignee type of the role assignment'),
			assignee_id: id.describe('The assignee ID of the role assignment'),
			role_id: id.describe('The role ID of the role assignment.'),
			notify: z
				.boolean()
				.describe('Whether Kisi emails the person about this role.'),
			valid_from: instant
				.nullable()
				.optional()
				.describe('When the access starts. Only for a Group.'),
			valid_until: instant
				.nullable()
				.optional()
				.describe(
					'When the access ends, with a time zone. Only for a Group, and required there. Give null for no end: the access then never expires.',
				),
		})
		.superRefine((value, ctx) => {
			const message = accessFault(
				value.applies_to_type,
				value.valid_from,
				value.valid_until,
			);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'roleAssignments.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'roleAssignments.update': z.strictObject({
		id: segment.describe('The ID of the object'),
		role_id: id.describe('The role ID of the role assignment.'),
	}),
	'roleAssignments.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'roles.list': z.strictObject({}),
	'roles.get': z.strictObject({ id: segment.describe('The ID of the object') }),
	'schedules.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		consequence: z
			.enum(['allow', 'first_to_arrive', 'permit', 'unlock'])
			.optional()
			.describe('Filter by consequence'),
		scheduleable_type: z
			.enum(['Group', 'Lock', 'ElevatorStop'])
			.optional()
			.describe(
				'Filter by the scheduleable type of the schedule. Either both or none of scheduleable_id and scheduleable_type are required.',
			),
		scheduleable_id: id
			.optional()
			.describe(
				'Filter by the scheduleable id of the schedule. Either both or none of scheduleable_id and scheduleable_type are required.',
			),
	}),
	'schedules.create': z
		.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the schedule'),
			enabled: z.boolean().describe('Whether the schedule is enabled'),
			override: z
				.boolean()
				.optional()
				.describe(
					'true makes an exception to the other schedules with the same consequence: in that time unlock keeps the door locked and allow lets nobody in. Leave it out for a normal schedule.',
				),
			consequence: z
				.enum(['allow', 'first_to_arrive', 'permit', 'unlock'])
				.describe(
					'Defines what happens to the scheduleable when the schedule is occuring. The unlock value only applies to schedules with scheduleable_type set to Lock. The permit value only applies to schedules with scheduleable_type set to ElevatorStop.',
				),
			scheduleable_type: z
				.enum(['Group', 'Lock', 'ElevatorStop'])
				.describe('The type of the schedulable'),
			scheduleable_id: id.describe('The ID of the schedulable'),
			type: z
				.enum([
					'holiday_calendar',
					'recurring_event',
					'single_all_day_event',
					'single_event',
				])
				.describe(
					'Decides which fields the schedule has. recurring_event: weekdays, with starts_at_time and ends_at_time or the whole day. single_all_day_event: starts_at_date and ends_at_date. single_event: starts_at and ends_at. holiday_calendar: region and observed.',
				),
			region: z
				.enum([
					'ar',
					'at',
					'au',
					'au_act',
					'au_nsw',
					'au_nt',
					'au_qld',
					'au_sa',
					'au_tas',
					'au_vic',
					'au_wa',
					'bg',
					'br',
					'by',
					'ca',
					'ca_ab',
					'ca_bc',
					'ca_mb',
					'ca_nb',
					'ca_nl',
					'ca_ns',
					'ca_nt',
					'ca_nu',
					'ca_on',
					'ca_pe',
					'ca_qc',
					'ca_sk',
					'ca_yt',
					'ch',
					'ch_ag',
					'ch_ai',
					'ch_ar',
					'ch_be',
					'ch_bl',
					'ch_bs',
					'ch_fr',
					'ch_ge',
					'ch_gl',
					'ch_gr',
					'ch_ju',
					'ch_lu',
					'ch_ne',
					'ch_nw',
					'ch_ow',
					'ch_sg',
					'ch_sh',
					'ch_so',
					'ch_sz',
					'ch_tg',
					'ch_ti',
					'ch_ur',
					'ch_vd',
					'ch_vs',
					'ch_zg',
					'ch_zh',
					'cl',
					'cn',
					'co',
					'cr',
					'cy',
					'cz',
					'de',
					'de_bb',
					'de_be',
					'de_bw',
					'de_by',
					'de_hb',
					'de_he',
					'de_hh',
					'de_mv',
					'de_ni',
					'de_nw',
					'de_rp',
					'de_sh',
					'de_sl',
					'de_sn',
					'de_st',
					'de_th',
					'dk',
					'ee',
					'es',
					'es_an',
					'es_ar',
					'es_ce',
					'es_cl',
					'es_cm',
					'es_cn',
					'es_ct',
					'es_ex',
					'es_ga',
					'es_ib',
					'es_lo',
					'es_m',
					'es_mu',
					'es_na',
					'es_o',
					'es_pv',
					'es_v',
					'es_vc',
					'fi',
					'fr',
					'gb',
					'gb_con',
					'gb_eng',
					'gb_nir',
					'gb_sct',
					'gb_wls',
					'ge',
					'gr',
					'hk',
					'hr',
					'hu',
					'id',
					'ie',
					'il',
					'in',
					'in_ap',
					'in_ar',
					'in_as',
					'in_br',
					'in_cg',
					'in_ga',
					'in_gj',
					'in_hp',
					'in_hr',
					'in_jh',
					'in_jk',
					'in_ka',
					'in_kl',
					'in_mh',
					'in_mp',
					'in_mz',
					'in_nl',
					'in_od',
					'in_pb',
					'in_py',
					'in_sk',
					'in_tr',
					'in_ts',
					'in_wb',
					'is',
					'it',
					'it_bl',
					'it_fi',
					'it_ge',
					'it_pd',
					'it_rm',
					'it_ro',
					'it_to',
					'it_tv',
					'it_ve',
					'it_vi',
					'it_vr',
					'jp',
					'ke',
					'kr',
					'kz',
					'li',
					'lt',
					'lu',
					'lv',
					'ma',
					'mc',
					'mx',
					'mx_pue',
					'my',
					'ng',
					'nl',
					'no',
					'nz',
					'pe',
					'ph',
					'pl',
					'pt',
					'ro',
					'ru',
					'se',
					'sg',
					'si',
					'sk',
					'th',
					'tn',
					'tr',
					'ua',
					'us',
					'us_ak',
					'us_al',
					'us_ar',
					'us_az',
					'us_ca',
					'us_co',
					'us_ct',
					'us_dc',
					'us_de',
					'us_fl',
					'us_ga',
					'us_gu',
					'us_hi',
					'us_ia',
					'us_id',
					'us_il',
					'us_in',
					'us_ks',
					'us_ky',
					'us_la',
					'us_ma',
					'us_md',
					'us_me',
					'us_mi',
					'us_mn',
					'us_mo',
					'us_ms',
					'us_mt',
					'us_nc',
					'us_nd',
					'us_ne',
					'us_nh',
					'us_nj',
					'us_nm',
					'us_nv',
					'us_ny',
					'us_oh',
					'us_ok',
					'us_or',
					'us_pa',
					'us_pr',
					'us_ri',
					'us_sc',
					'us_sd',
					'us_tn',
					'us_tx',
					'us_ut',
					'us_va',
					'us_vi',
					'us_vt',
					'us_wa',
					'us_wi',
					'us_wv',
					'us_wy',
					've',
					'vn',
					'za',
				])
				.optional()
				.describe(
					"Which region's holiday rules to follow for event generation. For details on regions, see the holiday calendar endpoint for regions.",
				),
			observed: z
				.boolean()
				.optional()
				.describe('Whether the events should consider observances'),
			ignored_holidays: z
				.array(z.string())
				.optional()
				.describe('The names of ignored holidays'),
			monday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			tuesday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			wednesday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			thursday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			friday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			saturday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			sunday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			starts_at_date: day
				.optional()
				.describe(
					'When the schedule starts at A whole day in the time zone of the place.',
				),
			ends_at_date: day
				.optional()
				.describe(
					'When the schedule ends at A whole day in the time zone of the place.',
				),
			starts_at: instant
				.optional()
				.describe(
					'When the schedule starts, with a time zone. Seconds are ignored.',
				),
			ends_at: instant
				.optional()
				.describe(
					'When the schedule ends, with a time zone. Seconds are ignored.',
				),
			starts_at_time: clock
				.optional()
				.describe(
					'When a recurring schedule starts on its days, as hh:mm. Leave both out for the whole day. In the time zone of the place, and for an access group in its own time zone.',
				),
			ends_at_time: clock
				.optional()
				.describe(
					'When a recurring schedule ends on its days, as hh:mm. Leave both out for the whole day. In the time zone of the place, and for an access group in its own time zone.',
				),
		})
		.superRefine((value, ctx) => {
			const message = scheduleFault(value, true);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'schedules.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'schedules.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the schedule'),
			enabled: z
				.boolean()
				.optional()
				.describe('Whether the schedule is enabled'),
			override: z
				.boolean()
				.optional()
				.describe(
					'true makes an exception to the other schedules with the same consequence: in that time unlock keeps the door locked and allow lets nobody in. Leave it out for a normal schedule.',
				),
			type: z
				.enum([
					'holiday_calendar',
					'recurring_event',
					'single_all_day_event',
					'single_event',
				])
				.optional()
				.describe(
					'Decides which fields the schedule has. recurring_event: weekdays, with starts_at_time and ends_at_time or the whole day. single_all_day_event: starts_at_date and ends_at_date. single_event: starts_at and ends_at. holiday_calendar: region and observed.',
				),
			region: z
				.enum([
					'ar',
					'at',
					'au',
					'au_act',
					'au_nsw',
					'au_nt',
					'au_qld',
					'au_sa',
					'au_tas',
					'au_vic',
					'au_wa',
					'bg',
					'br',
					'by',
					'ca',
					'ca_ab',
					'ca_bc',
					'ca_mb',
					'ca_nb',
					'ca_nl',
					'ca_ns',
					'ca_nt',
					'ca_nu',
					'ca_on',
					'ca_pe',
					'ca_qc',
					'ca_sk',
					'ca_yt',
					'ch',
					'ch_ag',
					'ch_ai',
					'ch_ar',
					'ch_be',
					'ch_bl',
					'ch_bs',
					'ch_fr',
					'ch_ge',
					'ch_gl',
					'ch_gr',
					'ch_ju',
					'ch_lu',
					'ch_ne',
					'ch_nw',
					'ch_ow',
					'ch_sg',
					'ch_sh',
					'ch_so',
					'ch_sz',
					'ch_tg',
					'ch_ti',
					'ch_ur',
					'ch_vd',
					'ch_vs',
					'ch_zg',
					'ch_zh',
					'cl',
					'cn',
					'co',
					'cr',
					'cy',
					'cz',
					'de',
					'de_bb',
					'de_be',
					'de_bw',
					'de_by',
					'de_hb',
					'de_he',
					'de_hh',
					'de_mv',
					'de_ni',
					'de_nw',
					'de_rp',
					'de_sh',
					'de_sl',
					'de_sn',
					'de_st',
					'de_th',
					'dk',
					'ee',
					'es',
					'es_an',
					'es_ar',
					'es_ce',
					'es_cl',
					'es_cm',
					'es_cn',
					'es_ct',
					'es_ex',
					'es_ga',
					'es_ib',
					'es_lo',
					'es_m',
					'es_mu',
					'es_na',
					'es_o',
					'es_pv',
					'es_v',
					'es_vc',
					'fi',
					'fr',
					'gb',
					'gb_con',
					'gb_eng',
					'gb_nir',
					'gb_sct',
					'gb_wls',
					'ge',
					'gr',
					'hk',
					'hr',
					'hu',
					'id',
					'ie',
					'il',
					'in',
					'in_ap',
					'in_ar',
					'in_as',
					'in_br',
					'in_cg',
					'in_ga',
					'in_gj',
					'in_hp',
					'in_hr',
					'in_jh',
					'in_jk',
					'in_ka',
					'in_kl',
					'in_mh',
					'in_mp',
					'in_mz',
					'in_nl',
					'in_od',
					'in_pb',
					'in_py',
					'in_sk',
					'in_tr',
					'in_ts',
					'in_wb',
					'is',
					'it',
					'it_bl',
					'it_fi',
					'it_ge',
					'it_pd',
					'it_rm',
					'it_ro',
					'it_to',
					'it_tv',
					'it_ve',
					'it_vi',
					'it_vr',
					'jp',
					'ke',
					'kr',
					'kz',
					'li',
					'lt',
					'lu',
					'lv',
					'ma',
					'mc',
					'mx',
					'mx_pue',
					'my',
					'ng',
					'nl',
					'no',
					'nz',
					'pe',
					'ph',
					'pl',
					'pt',
					'ro',
					'ru',
					'se',
					'sg',
					'si',
					'sk',
					'th',
					'tn',
					'tr',
					'ua',
					'us',
					'us_ak',
					'us_al',
					'us_ar',
					'us_az',
					'us_ca',
					'us_co',
					'us_ct',
					'us_dc',
					'us_de',
					'us_fl',
					'us_ga',
					'us_gu',
					'us_hi',
					'us_ia',
					'us_id',
					'us_il',
					'us_in',
					'us_ks',
					'us_ky',
					'us_la',
					'us_ma',
					'us_md',
					'us_me',
					'us_mi',
					'us_mn',
					'us_mo',
					'us_ms',
					'us_mt',
					'us_nc',
					'us_nd',
					'us_ne',
					'us_nh',
					'us_nj',
					'us_nm',
					'us_nv',
					'us_ny',
					'us_oh',
					'us_ok',
					'us_or',
					'us_pa',
					'us_pr',
					'us_ri',
					'us_sc',
					'us_sd',
					'us_tn',
					'us_tx',
					'us_ut',
					'us_va',
					'us_vi',
					'us_vt',
					'us_wa',
					'us_wi',
					'us_wv',
					'us_wy',
					've',
					'vn',
					'za',
				])
				.optional()
				.describe(
					"Which region's holiday rules to follow for event generation. For details on regions, see the holiday calendar endpoint for regions.",
				),
			observed: z
				.boolean()
				.optional()
				.describe('Whether the events should consider observances'),
			ignored_holidays: z
				.array(z.string())
				.optional()
				.describe('The names of ignored holidays'),
			monday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			tuesday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			wednesday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			thursday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			friday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			saturday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			sunday: z
				.boolean()
				.optional()
				.describe('Whether the schedule occurs on this day'),
			starts_at_date: day
				.optional()
				.describe(
					'When the schedule starts at A whole day in the time zone of the place.',
				),
			ends_at_date: day
				.optional()
				.describe(
					'When the schedule ends at A whole day in the time zone of the place.',
				),
			starts_at: instant
				.optional()
				.describe(
					'When the schedule starts, with a time zone. Seconds are ignored.',
				),
			ends_at: instant
				.optional()
				.describe(
					'When the schedule ends, with a time zone. Seconds are ignored.',
				),
			starts_at_time: clock
				.optional()
				.describe(
					'When a recurring schedule starts on its days, as hh:mm. In the time zone of the place, and for an access group in its own time zone.',
				),
			ends_at_time: clock
				.optional()
				.describe(
					'When a recurring schedule ends on its days, as hh:mm. In the time zone of the place, and for an access group in its own time zone.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.superRefine((value, ctx) => {
			const message = scheduleFault(value, false);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'schedules.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'scheduledReports.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'scheduledReports.create': z.strictObject({
		name: z.string().describe('The name of the scheduled report'),
		reporter_id: id.describe('The reporter ID of the scheduled report'),
		emails: z
			.array(z.string())
			.min(1)
			.max(5)
			.optional()
			.describe('The emails to send the reports to'),
		period: z
			.enum(['day', 'week', 'month'])
			.describe(
				"The period of the scheduled report. If the reporter has a minimum interval days, the frequency, together with the period, can't be shorter than that value. Current minimum interval days: no limit If the reporter has a maximum interval days, the frequency, together with the period, can't be longer than that value. Current maximum interval days: 180",
			),
		frequency: z
			.number()
			.int()
			.describe(
				"The frequency of the scheduled report. If the reporter has a minimum interval days, the frequency, together with the period, can't be shorter than that value. Current minimum interval days: no limit If the reporter has a maximum interval days, the frequency, together with the period, can't be longer than that value. Current maximum interval days: 180",
			),
		scheduled_at: day.describe('The date at which the schedule will start'),
		time_zone: z
			.string()
			.describe(
				'The time zone of the scheduled report. It should be a valid IANA time zone name.',
			),
		status: z
			.enum(['enabled', 'disabled'])
			.optional()
			.describe('The status of the scheduled report.'),
	}),
	'scheduledReports.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'scheduledReports.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the scheduled report'),
			status: z
				.enum(['enabled', 'disabled'])
				.optional()
				.describe('The status of the scheduled report.'),
			period: z
				.enum(['day', 'week', 'month'])
				.optional()
				.describe(
					"The period of the scheduled report. If the reporter has a minimum interval days, the frequency, together with the period, can't be shorter than that value. Current minimum interval days: no limit If the reporter has a maximum interval days, the frequency, together with the period, can't be longer than that value. Current maximum interval days: 180",
				),
			frequency: z
				.number()
				.int()
				.optional()
				.describe(
					"The frequency of the scheduled report. If the reporter has a minimum interval days, the frequency, together with the period, can't be shorter than that value. Current minimum interval days: no limit If the reporter has a maximum interval days, the frequency, together with the period, can't be longer than that value. Current maximum interval days: 180",
				),
			scheduled_at: day
				.optional()
				.describe('The date at which the schedule will start'),
			emails: z
				.array(z.string())
				.min(1)
				.max(5)
				.optional()
				.describe('The emails to send the reports to'),
			time_zone: z
				.string()
				.optional()
				.describe(
					'The time zone of the scheduled report. It should be a valid IANA time zone name.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'scheduledReports.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'organization.getSubscription': z.strictObject({}),
	'teamMembers.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		member_type: z
			.enum(['User', 'Guest'])
			.optional()
			.describe('Filter by member type'),
		member_id: id
			.optional()
			.describe('Filter by member ID. Must be used with member_type'),
		team_id: id.optional().describe('Filter by team ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'teamMembers.create': z.strictObject({
		team_id: id.describe('The team ID of the team membership'),
		member_id: id.describe('The member ID of the team membership'),
		member_type: z
			.enum(['User', 'Guest'])
			.describe('The member type of the team membership'),
	}),
	'teamMembers.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'teamMembers.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'teams.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
		scope: z
			.enum(['organization', 'place'])
			.optional()
			.describe('Filter by scope'),
		sort: z
			.enum(['name', '-name'])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by team name, alphabetically',
			),
	}),
	'teams.create': z.strictObject({
		name: z.string().describe('The name of the team'),
	}),
	'teams.get': z.strictObject({ id: segment.describe('The ID of the object') }),
	'teams.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the team'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'teams.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'terminals.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		place_id: id.optional().describe('Filter by place ID'),
		query: z
			.string()
			.optional()
			.describe('Filter by a freetext string. Properties searched: name'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'terminals.create': z.strictObject({
		name: z.string().describe('The name of the terminal'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('The description of the terminal'),
		place_id: id.describe('The place ID of the terminal'),
		marketplace_installation_id: id
			.nullable()
			.optional()
			.describe('The marketplace_installation ID of the terminal'),
	}),
	'terminals.get': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'terminals.update': z.strictObject({
		id: segment.describe('The ID of the object'),
		name: z.string().describe('The name of the terminal'),
		description: z
			.string()
			.nullable()
			.describe('The description of the terminal'),
		marketplace_installation_id: id
			.nullable()
			.describe('The marketplace_installation ID of the terminal'),
	}),
	'terminals.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'terminals.trigger': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'users.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		place_id: id
			.optional()
			.describe('Filters users that have access to given place.'),
		email: z.string().optional().describe('Filter by email.'),
		group_id: id.optional().describe('Filter by group ID'),
		query: z
			.string()
			.optional()
			.describe(
				'Filter by a freetext string. Properties searched: email, name, notes',
			),
		user_id: id
			.optional()
			.describe('Filter by user ID or by current user if value is me.'),
		sort: z
			.enum([
				'name',
				'-name',
				'unlock',
				'-unlock',
				'access_enabled',
				'-access_enabled',
			])
			.optional()
			.describe(
				'Sort the results. Prepend - to sort in reverse order. name - sort by user name, alphabetically unlock - sort by last unlock; no unlocks first, then oldest to most recent',
			),
		limit: z
			.number()
			.int()
			.max(100)
			.default(100)
			.describe(
				'The number of rows, at most 100. The plugin asks for 100 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
	'users.create': z.strictObject({
		name: z.string().optional().describe('The name of the user'),
		image: z
			.string()
			.nullable()
			.optional()
			.describe('The url to the image of the user.'),
		send_emails: z
			.boolean()
			.optional()
			.describe('Whether the user should receive emails.'),
		confirm: z
			.boolean()
			.optional()
			.describe(
				"Whether the user's corresponding user should be auto-confirmed on creation.",
			),
		access_enabled: z
			.boolean()
			.optional()
			.describe(
				'Whether the user is allowed to access locks and elevators. If the user is managed by SCIM, user access will be disabled unless both the access_enabled field and scim_access_enabled fields are set to true.',
			),
		password_flow_enabled: z
			.boolean()
			.optional()
			.describe(
				'Whether the user can login with password flow. Only relevant for organizations.',
			),
		metadata: map
			.optional()
			.describe(
				'The metadata for the user. - Only basic types are allowed: string, null, integer, float, boolean. - Keys have a limit of 50 characters. - Values have a limit of 500 characters. - Keys number is limited to 50.',
			),
		notes: z.string().nullable().optional().describe('The notes for the user.'),
		email: z.string().describe('The email of the user.'),
	}),
	'users.get': z.strictObject({ id: segment.describe('The ID of the object') }),
	'users.update': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			name: z.string().optional().describe('The name of the user'),
			image: z
				.string()
				.nullable()
				.optional()
				.describe('The url to the image of the user.'),
			metadata: map
				.optional()
				.describe(
					'The metadata for the user. - Only basic types are allowed: string, null, integer, float, boolean. - Keys have a limit of 50 characters. - Values have a limit of 500 characters. - Keys number is limited to 50.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('The notes for the user.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'users.setAccess': z
		.strictObject({
			id: segment.describe('The ID of the object'),
			access_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the user is allowed to access locks and elevators. If the user is managed by SCIM, user access will be disabled unless both the access_enabled field and scim_access_enabled fields are set to true.',
				),
			password_flow_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the user can login with password flow. Only relevant for organizations.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'users.delete': z.strictObject({
		id: segment.describe('The ID of the object'),
	}),
	'account.get': z.strictObject({}),
	'wirelessLocks.list': z.strictObject({
		ids: z.string().optional().describe('Filter by object IDs'),
		lock_id: id.optional().describe('Filter by lock ID'),
		controller_id: id.optional().describe('Filter by controller ID'),
		limit: z
			.number()
			.int()
			.max(250)
			.default(250)
			.describe(
				'The number of rows, at most 250. The plugin asks for 250 when you give none.',
			),
		offset: z
			.number()
			.int()
			.max(20000)
			.optional()
			.describe('The number of objects to offset'),
	}),
};

export const kisiEndpointOutputSchemas = {
	'schedules.getSummary': z.looseObject({
		events: z
			.array(
				z.looseObject({ starts_at: text.nullish(), ends_at: text.nullish() }),
			)
			.nullish(),
		exceptions: z
			.array(
				z.looseObject({ starts_at: text.nullish(), ends_at: text.nullish() }),
			)
			.nullish(),
		schedules_by_day: z
			.array(
				z.looseObject({
					date: text.nullish(),
					schedule_ids: z.array(text).nullish(),
				}),
			)
			.nullish(),
	}),
	'cameras.listLocks': z.array(cameraLockReply),
	'cameras.addLock': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		camera_id: text.nullish(),
		camera: cameraReply.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
	}),
	'cameras.removeLock': z.null(),
	'cameras.list': z.array(camera2Reply),
	'cameras.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		metadata: map.nullish(),
		type: text.nullish(),
		enabled: flag.nullish(),
		clip_duration: count.nullish(),
		number_of_snapshots: count.nullish(),
		remote_id: text.nullish(),
		snapshot_offset: count.nullish(),
		supports_clips: flag.nullish(),
		supports_images: flag.nullish(),
		supports_thumbnails: flag.nullish(),
		status: text.nullish(),
		status_changed_at: text.nullish(),
		place_id: text.nullish(),
		lock_id: text.nullish(),
		lock: lock2Reply.nullish(),
	}),
	'cameras.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		metadata: map.nullish(),
		type: text.nullish(),
		enabled: flag.nullish(),
		clip_duration: count.nullish(),
		number_of_snapshots: count.nullish(),
		remote_id: text.nullish(),
		snapshot_offset: count.nullish(),
		supports_clips: flag.nullish(),
		supports_images: flag.nullish(),
		supports_thumbnails: flag.nullish(),
		status: text.nullish(),
		status_changed_at: text.nullish(),
		place_id: text.nullish(),
		lock_id: text.nullish(),
		lock: lock2Reply.nullish(),
	}),
	'cameras.update': z.null(),
	'cameras.delete': z.null(),
	'cardAssignments.list': z.array(cardAssignmentReply),
	'cardAssignments.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		status: text.nullish(),
		send_two_factor_pin_notification: flag.nullish(),
		assignee_type: text.nullish(),
		assignee_id: text.nullish(),
		card_id: text.nullish(),
		created_by_type: text.nullish(),
		created_by_id: text.nullish(),
		created_by: userReply.nullish(),
		guest_id: text.nullish(),
		user_id: text.nullish(),
	}),
	'cardAssignments.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		status: text.nullish(),
		send_two_factor_pin_notification: flag.nullish(),
		assignee_type: text.nullish(),
		assignee_id: text.nullish(),
		card_id: text.nullish(),
		created_by_type: text.nullish(),
		created_by_id: text.nullish(),
		created_by: userReply.nullish(),
		guest_id: text.nullish(),
		user_id: text.nullish(),
	}),
	'cardAssignments.update': z.null(),
	'cardAssignments.delete': z.null(),
	'cardAssignments.activate': z.null(),
	'cardAssignments.deactivate': z.null(),
	'cards.list': z.array(
		z.union([
			mifareDesfireCardReply,
			thirdPartyHfCardReply,
			thirdPartyHfMifareClassicCardReply,
			thirdPartyLfHidCorporate100035BitFormattedCardReply,
			thirdPartyLfHidH10301FormattedCardReply,
			thirdPartyLfHidH10302FormattedCardReply,
			thirdPartyLfHidH10304FormattedCardReply,
			thirdPartyLfHidH2004064FormattedCardReply,
			thirdPartyLfEm410x26FormattedCardReply,
			thirdPartyLfEm410x3234FormattedCardReply,
			thirdPartyLfKeyscanC15001FormattedCardReply,
			thirdPartyLfHidD10202FormattedCardReply,
			thirdPartyLfCardReply,
			thirdPartyOpticalQrCodeStaticReply,
			thirdPartyOpticalBarcodeStaticReply,
			thirdPartyOpticalQrCodeRotatingReply,
			thirdPartyOpticalBarcodeRotatingReply,
			thirdPartyOpticalQrCodeClubOsReply,
		]),
	),
	'cards.create': z.looseObject({
		id: text,
		last_used_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		assigned: flag.nullish(),
		assigned_at: text.nullish(),
		activated_at: text.nullish(),
		deactivated_at: text.nullish(),
		activated: flag.nullish(),
		assigned_by_id: text.nullish(),
		assigned_by: user2Reply.nullish(),
		user_id: text.nullish(),
		user: user2Reply.nullish(),
		type: text.nullish(),
		model: text.nullish(),
		frequency: text.nullish(),
		color: text.nullish(),
		form_factor: text.nullish(),
		third_party: flag.nullish(),
		format_name: text.nullish(),
		card_number: count.nullish(),
		send_two_factor_pin_notification: flag.nullish(),
		card_id: text.nullish(),
		oem: count.nullish(),
		validity_window: text.nullish(),
	}),
	'cards.get': z.looseObject({
		id: text,
		last_used_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		assigned: flag.nullish(),
		assigned_at: text.nullish(),
		activated_at: text.nullish(),
		deactivated_at: text.nullish(),
		activated: flag.nullish(),
		assigned_by_id: text.nullish(),
		assigned_by: user2Reply.nullish(),
		user_id: text.nullish(),
		user: user2Reply.nullish(),
		type: text.nullish(),
		model: text.nullish(),
		frequency: text.nullish(),
		color: text.nullish(),
		form_factor: text.nullish(),
		third_party: flag.nullish(),
		format_name: text.nullish(),
		card_number: count.nullish(),
		send_two_factor_pin_notification: flag.nullish(),
		card_id: text.nullish(),
		oem: count.nullish(),
		validity_window: text.nullish(),
	}),
	'cards.delete': z.null(),
	'cards.unassign': z.null(),
	'cards.activate': z.null(),
	'cards.deactivate': z.null(),
	'inputConnections.list': z.array(
		z.union([
			contactSensorConnectionReply,
			requestToExitConnectionReply,
			thirdPartyAlarmConnectionReply,
			tamperDetectionConnectionReply,
		]),
	),
	'inputConnections.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		controller_input_id: text.nullish(),
		controller_input: controllerInputReply.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		type: text.nullish(),
		enabled: flag.nullish(),
		duration: count.nullish(),
		end_of_line_type: text.nullish(),
		end_of_line_main_resistor: count.nullish(),
		end_of_line_second_resistor: count.nullish(),
		action: text.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
	}),
	'inputConnections.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		controller_input_id: text.nullish(),
		controller_input: controllerInputReply.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		type: text.nullish(),
		enabled: flag.nullish(),
		duration: count.nullish(),
		end_of_line_type: text.nullish(),
		end_of_line_main_resistor: count.nullish(),
		end_of_line_second_resistor: count.nullish(),
		action: text.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
	}),
	'inputConnections.update': z.null(),
	'inputConnections.delete': z.null(),
	'controllers.listInputs': z.array(controllerInput2Reply),
	'relayConnections.list': z.array(
		z.union([
			lockConnectionReply,
			elevatorStopConnectionReply,
			sirenConnectionReply,
			thirdPartyAlarmConnection2Reply,
		]),
	),
	'relayConnections.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		duration: count.nullish(),
		type: text.nullish(),
		controller_relay_id: text.nullish(),
		controller_relay: controllerRelayReply.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		elevator_stop_id: text.nullish(),
		elevator_stop: elevatorStopReply.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
		duration_for_away_mode: count.nullish(),
		duration_for_stay_mode: count.nullish(),
	}),
	'relayConnections.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		duration: count.nullish(),
		type: text.nullish(),
		controller_relay_id: text.nullish(),
		controller_relay: controllerRelayReply.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		elevator_stop_id: text.nullish(),
		elevator_stop: elevatorStopReply.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
		duration_for_away_mode: count.nullish(),
		duration_for_stay_mode: count.nullish(),
	}),
	'relayConnections.update': z.null(),
	'relayConnections.delete': z.null(),
	'controllers.listRelays': z.array(controllerRelay2Reply),
	'controllers.list': z.array(controllerReply),
	'controllers.assign': z.null(),
	'controllers.unassign': z.null(),
	'controllers.reboot': z.null(),
	'controllers.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		broadcast_ip_address: text.nullish(),
		configured: flag.nullish(),
		device_id: text.nullish(),
		ethernet_mac: text.nullish(),
		gateway_ip_address: text.nullish(),
		ip_address: text.nullish(),
		model: text.nullish(),
		network_interface: text.nullish(),
		network: text.nullish(),
		online: flag.nullish(),
		revision: text.nullish(),
		token: text.nullish(),
		wifi_mac: text.nullish(),
		zone_controller: flag.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'controllers.update': z.null(),
	'wiegandConnections.list': z.array(
		z.union([
			legacyReaderConnectionReply,
			legacyControllerConnectionReply,
			legacyKeypadReaderConnectionReply,
		]),
	),
	'wiegandConnections.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		controller_wiegand_id: text.nullish(),
		controller_wiegand: controllerWiegandReply.nullish(),
		type: text.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		virtual_card_format_name: text.nullish(),
		virtual_card_card_number: count.nullish(),
		virtual_card_card_id: text.nullish(),
		virtual_card_oem: count.nullish(),
		virtual_card_length: count.nullish(),
		keypad_type: text.nullish(),
		two_factor_enabled: flag.nullish(),
	}),
	'wiegandConnections.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		controller_wiegand_id: text.nullish(),
		controller_wiegand: controllerWiegandReply.nullish(),
		type: text.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		virtual_card_format_name: text.nullish(),
		virtual_card_card_number: count.nullish(),
		virtual_card_card_id: text.nullish(),
		virtual_card_oem: count.nullish(),
		virtual_card_length: count.nullish(),
		keypad_type: text.nullish(),
		two_factor_enabled: flag.nullish(),
	}),
	'wiegandConnections.update': z.null(),
	'wiegandConnections.delete': z.null(),
	'controllers.listWiegands': z.array(controllerWiegand2Reply),
	'elevators.list': z.array(elevator2Reply),
	'elevators.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		place_id: text.nullish(),
		integration_id: text.nullish(),
		integration: integrationReply.nullish(),
		elevator_stops_count: count.nullish(),
	}),
	'elevators.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		place_id: text.nullish(),
		integration_id: text.nullish(),
		integration: integrationReply.nullish(),
		elevator_stops_count: count.nullish(),
	}),
	'elevators.update': z.null(),
	'elevators.delete': z.null(),
	'elevatorStops.list': z.array(elevatorStop2Reply),
	'elevatorStops.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		locked_down: flag.nullish(),
		locked_down_since: text.nullish(),
		on_scheduled_permit: flag.nullish(),
		permitted: flag.nullish(),
		time_restriction_enabled: flag.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		floor_id: text.nullish(),
		floor: floorReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'elevatorStops.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		locked_down: flag.nullish(),
		locked_down_since: text.nullish(),
		on_scheduled_permit: flag.nullish(),
		permitted: flag.nullish(),
		time_restriction_enabled: flag.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		floor_id: text.nullish(),
		floor: floorReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'elevatorStops.update': z.null(),
	'elevatorStops.delete': z.null(),
	'elevatorStops.lockDown': z.null(),
	'elevatorStops.cancelLockdown': z.null(),
	'events.search': z.looseObject({
		id: text,
		created_at: text.nullish(),
		status: text.nullish(),
		interval: text.nullish(),
		event_actor_id: text.nullish(),
		event_actor_type: text.nullish(),
		event_authenticated_by_id: text.nullish(),
		event_authenticated_by_type: text.nullish(),
		event_object_id: text.nullish(),
		event_object_type: text.nullish(),
		event_place_id: text.nullish(),
		event_success: flag.nullish(),
		event_sequence: text.nullish(),
		event_type: text.nullish(),
		event_uuid: text.nullish(),
		events: z.array(eventReply).nullish(),
		cursor: text.nullish(),
		place_id: text.nullish(),
	}),
	'events.getPage': z.looseObject({
		id: text,
		created_at: text.nullish(),
		status: text.nullish(),
		interval: text.nullish(),
		event_actor_id: text.nullish(),
		event_actor_type: text.nullish(),
		event_authenticated_by_id: text.nullish(),
		event_authenticated_by_type: text.nullish(),
		event_object_id: text.nullish(),
		event_object_type: text.nullish(),
		event_place_id: text.nullish(),
		event_success: flag.nullish(),
		event_sequence: text.nullish(),
		event_type: text.nullish(),
		event_uuid: text.nullish(),
		events: z.array(eventReply).nullish(),
		cursor: text.nullish(),
		place_id: text.nullish(),
	}),
	'events.listTypes': z.array(text),
	'floors.list': z.array(floor2Reply),
	'floors.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		number: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		place_id: text.nullish(),
	}),
	'floors.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		number: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		place_id: text.nullish(),
	}),
	'floors.update': z.null(),
	'groups.listElevatorStops': z.array(groupElevatorStopReply),
	'groups.addElevatorStop': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		elevator_stop_id: text.nullish(),
		floor_id: text.nullish(),
		floor: floorReply.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.getElevatorStop': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		elevator_stop_id: text.nullish(),
		floor_id: text.nullish(),
		floor: floorReply.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.removeElevatorStop': z.null(),
	'groupLinks.list': z.array(groupLinkReply),
	'groupLinks.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		last_used_at: text.nullish(),
		link_enabled: flag.nullish(),
		quick_response_code_type: text.nullish(),
		valid_from: text.nullish(),
		valid_until: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		created_by_type: text.nullish(),
		created_by_id: text.nullish(),
		created_by: z.union([userReply, marketplaceInstallationReply]).nullish(),
		issued_by_id: text.nullish(),
		issued_by: user2Reply.nullish(),
		secret: text.nullish(),
		quick_response_code_token: text.nullish(),
		quick_response_code_image: text.nullish(),
	}),
	'groupLinks.delete': z.null(),
	'groups.listLocks': z.array(groupLockReply),
	'groups.addLock': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		lock_id: text.nullish(),
		lock: lock3Reply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.getLock': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		lock_id: text.nullish(),
		lock: lock3Reply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.removeLock': z.null(),
	'groups.list': z.array(group2Reply),
	'groups.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		geofence_restriction_enabled: flag.nullish(),
		geofence_restriction_radius: count.nullish(),
		primary_device_restriction_enabled: flag.nullish(),
		managed_device_restriction_enabled: flag.nullish(),
		proximity_restriction_enabled: flag.nullish(),
		time_restriction_enabled: flag.nullish(),
		tap_to_access_restriction_enabled: flag.nullish(),
		login_enabled: flag.nullish(),
		users_count: count.nullish(),
		locks_count: count.nullish(),
		elevator_stops_count: count.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		time_restriction_time_zone: text.nullish(),
		members_count: count.nullish(),
		reader_restriction_enabled: flag.nullish(),
	}),
	'groups.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		geofence_restriction_enabled: flag.nullish(),
		geofence_restriction_radius: count.nullish(),
		primary_device_restriction_enabled: flag.nullish(),
		managed_device_restriction_enabled: flag.nullish(),
		proximity_restriction_enabled: flag.nullish(),
		time_restriction_enabled: flag.nullish(),
		tap_to_access_restriction_enabled: flag.nullish(),
		login_enabled: flag.nullish(),
		users_count: count.nullish(),
		locks_count: count.nullish(),
		elevator_stops_count: count.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		time_restriction_time_zone: text.nullish(),
		members_count: count.nullish(),
		reader_restriction_enabled: flag.nullish(),
	}),
	'groups.update': z.null(),
	'groups.setRestrictions': z.null(),
	'groups.delete': z.null(),
	'groups.listTerminals': z.array(groupTerminalReply),
	'groups.addTerminal': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		terminal_id: text.nullish(),
		terminal: terminalReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.getTerminal': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		terminal_id: text.nullish(),
		terminal: terminalReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.removeTerminal': z.null(),
	'groups.listZones': z.array(groupZoneReply),
	'groups.addZone': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.getZone': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
	}),
	'groups.removeZone': z.null(),
	'guests.list': z.array(guestReply),
	'guests.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone_number: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'guests.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone_number: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'guests.delete': z.null(),
	'schedules.listHolidays': z.array(holidayReply),
	'schedules.listHolidayRegions': map,
	'integrations.list': z.array(integration2Reply),
	'integrations.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		enabled: flag.nullish(),
		disabled_due_to_error: flag.nullish(),
		disabled_due_to_error_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		active_directory_tenant_id: text.nullish(),
		active_directory_group_id: text.nullish(),
		active_directory_user_email_property: text.nullish(),
		import_members_only: flag.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		url: text.nullish(),
		enabled_events: z.array(text).nullish(),
		jumpcloud_group_id: text.nullish(),
		jumpcloud_organization_id: text.nullish(),
	}),
	'integrations.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		enabled: flag.nullish(),
		disabled_due_to_error: flag.nullish(),
		disabled_due_to_error_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		active_directory_tenant_id: text.nullish(),
		active_directory_group_id: text.nullish(),
		active_directory_user_email_property: text.nullish(),
		import_members_only: flag.nullish(),
		group_id: text.nullish(),
		group: groupReply.nullish(),
		url: text.nullish(),
		enabled_events: z.array(text).nullish(),
		jumpcloud_group_id: text.nullish(),
		jumpcloud_organization_id: text.nullish(),
	}),
	'integrations.update': z.null(),
	'integrations.delete': z.null(),
	'invites.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		notify: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		invites_to_type: text.nullish(),
		invites_to_id: text.nullish(),
		invitee_type: text.nullish(),
		invitee_id: text.nullish(),
		invitee: z.union([userReply, guest2Reply]).nullish(),
		access_key: accessKeyReply.nullish(),
		role_assignment_id: text.nullish(),
		role_assignment: z
			.looseObject({
				id: text.nullish(),
				resource_type: text.nullish(),
				role_id: text.nullish(),
				valid_from: text.nullish(),
				valid_until: text.nullish(),
			})
			.nullish(),
		team_membership_id: text.nullish(),
	}),
	'locks.list': z.array(
		z.union([lockWhenAuthenticatedByGroupLinkReply, lock4Reply]),
	),
	'locks.create': z.looseObject({
		id: text,
		configured: flag.nullish(),
		description: text.nullish(),
		locked_down_since: text.nullish(),
		locked_down: flag.nullish(),
		name: text.nullish(),
		online: flag.nullish(),
		open: flag.nullish(),
		unlocked_until: text.nullish(),
		unlocked: flag.nullish(),
		place_id: text.nullish(),
		place: place2Reply.nullish(),
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		first_to_arrive_required_until: text.nullish(),
		first_to_arrive_satisfied: flag.nullish(),
		latitude: count.nullish(),
		longitude: count.nullish(),
		on_scheduled_unlock: flag.nullish(),
		order_id: text.nullish(),
		geofence_restriction_enabled: flag.nullish(),
		geofence_restriction_radius: count.nullish(),
		proximity_restriction_enabled: flag.nullish(),
		time_restriction_enabled: flag.nullish(),
		time_restriction_time_zone: text.nullish(),
		favorite: flag.nullish(),
		floor_id: text.nullish(),
		groups_count: count.nullish(),
		reader_restriction_enabled: flag.nullish(),
	}),
	'locks.get': z.looseObject({
		id: text,
		configured: flag.nullish(),
		description: text.nullish(),
		locked_down_since: text.nullish(),
		locked_down: flag.nullish(),
		name: text.nullish(),
		online: flag.nullish(),
		open: flag.nullish(),
		unlocked_until: text.nullish(),
		unlocked: flag.nullish(),
		place_id: text.nullish(),
		place: place2Reply.nullish(),
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		first_to_arrive_required_until: text.nullish(),
		first_to_arrive_satisfied: flag.nullish(),
		latitude: count.nullish(),
		longitude: count.nullish(),
		on_scheduled_unlock: flag.nullish(),
		order_id: text.nullish(),
		geofence_restriction_enabled: flag.nullish(),
		geofence_restriction_radius: count.nullish(),
		proximity_restriction_enabled: flag.nullish(),
		time_restriction_enabled: flag.nullish(),
		time_restriction_time_zone: text.nullish(),
		favorite: flag.nullish(),
		floor_id: text.nullish(),
		groups_count: count.nullish(),
		reader_restriction_enabled: flag.nullish(),
	}),
	'locks.update': z.null(),
	'locks.setRestrictions': z.null(),
	'locks.delete': z.null(),
	'locks.markFirstArrived': z.null(),
	'locks.markLastLeft': z.null(),
	'locks.unlock': z.looseObject({ message: text }),
	'locks.lockDown': z.null(),
	'locks.cancelLockdown': z.null(),
	'logins.list': z.array(loginReply),
	'logins.delete': z.null(),
	'members.list': z.array(memberReply),
	'members.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		image: text.nullish(),
		password_flow_enabled: flag.nullish(),
		access_enabled: flag.nullish(),
		scim_access_enabled: flag.nullish(),
		last_accessed_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		role_id: text.nullish(),
		notes: text.nullish(),
		metadata: map.nullish(),
		organization_id: text.nullish(),
		user_id: text.nullish(),
		user: user3Reply.nullish(),
		place_id: open.nullish(),
		shares_count: count.nullish(),
		confirmed: flag.nullish(),
	}),
	'members.delete': z.null(),
	'organization.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		domain: text.nullish(),
		logo: text.nullish(),
		address: text.nullish(),
		description: text.nullish(),
		time_zone: text.nullish(),
		transfer_to_id: text.nullish(),
		transfer_to: userReply.nullish(),
		image: text.nullish(),
		color: text.nullish(),
		device_logins_expire_after: count.nullish(),
		places_count: count.nullish(),
		scim_enabled: flag.nullish(),
		sso_flow_enabled: flag.nullish(),
		sso_expiration_override_enabled: flag.nullish(),
		sso_expiration_override: count.nullish(),
		metadata: text.nullish(),
		web_authentication_api_enabled: flag.nullish(),
		apple_pass_enabled: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		user_id: text.nullish(),
	}),
	'organization.update': z.null(),
	'organization.getSettings': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		domain: text.nullish(),
		logo: text.nullish(),
		address: text.nullish(),
		description: text.nullish(),
		device_logins_expire_after: count.nullish(),
		places_count: count.nullish(),
		scim_enabled: flag.nullish(),
		sso_flow_enabled: flag.nullish(),
		sso_expiration_override_enabled: flag.nullish(),
		sso_expiration_override: count.nullish(),
		metadata: text.nullish(),
		time_zone: text.nullish(),
		web_authentication_api_enabled: flag.nullish(),
		apple_pass_enabled: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		user_id: text.nullish(),
		transfer_to_id: text.nullish(),
		transfer_to: userReply.nullish(),
		image: text.nullish(),
		color: text.nullish(),
		sp_certificate_expires_at: text.nullish(),
		sp_certificate_required: flag.nullish(),
		sp_certificate: text.nullish(),
		identity_provider_issuer_url: text.nullish(),
		sso_configured: flag.nullish(),
		scim_configured: flag.nullish(),
		user: userReply.nullish(),
	}),
	'organization.getDashboard': z.looseObject({
		apple_passes_count: count.nullish(),
		cameras_count: count.nullish(),
		users_count: count.nullish(),
		places_count: count.nullish(),
		locks_count: count.nullish(),
		groups_count: count.nullish(),
		members_count: count.nullish(),
	}),
	'places.list': z.array(
		z.union([placeWhenAuthenticatedByGroupLinkReply, place3Reply]),
	),
	'places.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		address: text.nullish(),
		latitude: count.nullish(),
		longitude: count.nullish(),
		image: text.nullish(),
		time_zone: text.nullish(),
		color: text.nullish(),
		logo: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		tz_time_zone: text.nullish(),
		locks_count: count.nullish(),
		integrations_count: count.nullish(),
		locked_down: flag.nullish(),
		locked_down_since: text.nullish(),
		occupancy_rate: count.nullish(),
		favorite: flag.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		user_id: open.nullish(),
		members_count: count.nullish(),
	}),
	'places.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		address: text.nullish(),
		latitude: count.nullish(),
		longitude: count.nullish(),
		image: text.nullish(),
		time_zone: text.nullish(),
		color: text.nullish(),
		logo: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		tz_time_zone: text.nullish(),
		locks_count: count.nullish(),
		integrations_count: count.nullish(),
		locked_down: flag.nullish(),
		locked_down_since: text.nullish(),
		occupancy_rate: count.nullish(),
		favorite: flag.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		user_id: open.nullish(),
		members_count: count.nullish(),
	}),
	'places.update': z.null(),
	'places.setTimeZone': z.null(),
	'places.delete': z.null(),
	'places.lockDown': z.null(),
	'places.cancelLockdown': z.null(),
	'places.listPresences': z.array(presenceReply),
	'readers.list': z.array(readerReply),
	'readers.assign': z.null(),
	'readers.unassign': z.null(),
	'readers.resetTamper': z.null(),
	'readers.reboot': z.null(),
	'readers.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		broadcast_ip_address: text.nullish(),
		configured: flag.nullish(),
		device_id: text.nullish(),
		ethernet_mac: text.nullish(),
		gateway_ip_address: text.nullish(),
		ip_address: text.nullish(),
		model: text.nullish(),
		network_interface: text.nullish(),
		network: text.nullish(),
		online: flag.nullish(),
		revision: text.nullish(),
		token: text.nullish(),
		wifi_mac: text.nullish(),
		backplate: text.nullish(),
		blacklist_enabled: flag.nullish(),
		bluetooth_range: text.nullish(),
		bluetooth_reauthentication_interval: count.nullish(),
		buzzer_enabled: flag.nullish(),
		cards_enabled: flag.nullish(),
		checkout: flag.nullish(),
		device_unlock_restriction_enabled: flag.nullish(),
		held_open_alarm_enabled: flag.nullish(),
		quick_response_code_enabled: flag.nullish(),
		rfid_enabled: flag.nullish(),
		tampered: flag.nullish(),
		tamper_enabled: flag.nullish(),
		wave_to_unlock_enabled: flag.nullish(),
		elevator_id: text.nullish(),
		elevator: elevatorReply.nullish(),
		lock_id: text.nullish(),
		lock: lockReply.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		zone_id: text.nullish(),
		zone: zoneReply.nullish(),
		terminal_id: text.nullish(),
		terminal: terminal2Reply.nullish(),
	}),
	'readers.update': z.null(),
	'reports.list': z.array(reportReply),
	'reports.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		time_zone: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
		reporter_id: text.nullish(),
	}),
	'reports.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		time_zone: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
		reporter_id: text.nullish(),
	}),
	'reports.delete': z.null(),
	'reports.getDownloadUrl': z.looseObject({ url: text }),
	'roleAssignments.list': z.array(
		z.union([
			organizationRoleAssignmentReply,
			placeRoleAssignmentReply,
			groupRoleAssignmentReply,
		]),
	),
	'roleAssignments.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		role_id: text.nullish(),
		notify: flag.nullish(),
		applies_to_type: text.nullish(),
		applies_to_id: text.nullish(),
		applies_to: z.union([organizationReply, placeReply, groupReply]).nullish(),
		assignee_type: text.nullish(),
		assignee_id: text.nullish(),
		assignee: z.union([userReply, teamReply, guest2Reply]).nullish(),
		created_by_type: text.nullish(),
		created_by_id: text.nullish(),
		user_id: text.nullish(),
		user: user2Reply.nullish(),
		assignee_team_id: text.nullish(),
		assignee_team: team2Reply.nullish(),
		guest_id: text.nullish(),
		guest: guest3Reply.nullish(),
		issued_by_id: text.nullish(),
		type: text.nullish(),
		scope: text.nullish(),
		organization_id: text.nullish(),
		organization: organization3Reply.nullish(),
		place_id: text.nullish(),
		place: place4Reply.nullish(),
		group_id: text.nullish(),
		group: group3Reply.nullish(),
		valid_from: text.nullish(),
		valid_until: text.nullish(),
	}),
	'roleAssignments.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		role_id: text.nullish(),
		notify: flag.nullish(),
		applies_to_type: text.nullish(),
		applies_to_id: text.nullish(),
		applies_to: z.union([organizationReply, placeReply, groupReply]).nullish(),
		assignee_type: text.nullish(),
		assignee_id: text.nullish(),
		assignee: z.union([userReply, teamReply, guest2Reply]).nullish(),
		created_by_type: text.nullish(),
		created_by_id: text.nullish(),
		user_id: text.nullish(),
		user: user2Reply.nullish(),
		assignee_team_id: text.nullish(),
		assignee_team: team2Reply.nullish(),
		guest_id: text.nullish(),
		guest: guest3Reply.nullish(),
		issued_by_id: text.nullish(),
		type: text.nullish(),
		scope: text.nullish(),
		organization_id: text.nullish(),
		organization: organization3Reply.nullish(),
		place_id: text.nullish(),
		place: place4Reply.nullish(),
		group_id: text.nullish(),
		group: group3Reply.nullish(),
		valid_from: text.nullish(),
		valid_until: text.nullish(),
	}),
	'roleAssignments.update': z.null(),
	'roleAssignments.delete': z.null(),
	'roles.list': z.array(roleReply),
	'roles.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		applies_to: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		custom: flag.nullish(),
		permissions: z
			.looseObject({
				access_keys_read: flag.nullish(),
				access_keys_write: flag.nullish(),
				amenities_read: flag.nullish(),
				amenities_write: flag.nullish(),
				analytics_read: flag.nullish(),
				apple_passes_read: flag.nullish(),
				apple_passes_write: flag.nullish(),
				bookings_read: flag.nullish(),
				bookings_write: flag.nullish(),
				camera_locks_read: flag.nullish(),
				camera_locks_write: flag.nullish(),
				camera_snapshot_sets_read: flag.nullish(),
				camera_snapshots_read: flag.nullish(),
				camera_snapshots_write: flag.nullish(),
				cameras_read: flag.nullish(),
				cameras_write: flag.nullish(),
				capacities_read: flag.nullish(),
				capacities_write: flag.nullish(),
				card_assignments_read: flag.nullish(),
				card_assignments_write: flag.nullish(),
				cards_activate: flag.nullish(),
				cards_read: flag.nullish(),
				cards_write: flag.nullish(),
				communication_policies_read: flag.nullish(),
				communication_policies_write: flag.nullish(),
				csv_card_import_read: flag.nullish(),
				csv_card_import_write: flag.nullish(),
				csv_user_import_read: flag.nullish(),
				csv_user_import_write: flag.nullish(),
				custom_roles_read: flag.nullish(),
				custom_roles_write: flag.nullish(),
				dashboards_read: flag.nullish(),
				elevator_stops_permit: flag.nullish(),
				elevator_stops_read: flag.nullish(),
				elevator_stops_write: flag.nullish(),
				elevators_read: flag.nullish(),
				elevators_write: flag.nullish(),
				event_retention_policies_read: flag.nullish(),
				event_retention_policies_write: flag.nullish(),
				events_read: flag.nullish(),
				face_credentials_read: flag.nullish(),
				face_credentials_write: flag.nullish(),
				face_photos_write: flag.nullish(),
				floors_read: flag.nullish(),
				floors_write: flag.nullish(),
				group_elevator_stops_read: flag.nullish(),
				group_elevator_stops_write: flag.nullish(),
				group_links_read: flag.nullish(),
				group_links_write: flag.nullish(),
				group_locks_read: flag.nullish(),
				group_locks_write: flag.nullish(),
				group_terminals_read: flag.nullish(),
				group_terminals_write: flag.nullish(),
				group_zones_read: flag.nullish(),
				group_zones_write: flag.nullish(),
				groups_read: flag.nullish(),
				groups_write: flag.nullish(),
				guests_read: flag.nullish(),
				guests_write: flag.nullish(),
				hardware_read: flag.nullish(),
				hardware_write: flag.nullish(),
				incident_occurrences_read: flag.nullish(),
				incident_policies_read: flag.nullish(),
				incident_policies_write: flag.nullish(),
				incidents_read: flag.nullish(),
				incidents_write: flag.nullish(),
				integrations_read: flag.nullish(),
				integrations_write: flag.nullish(),
				intercom_assignment_read: flag.nullish(),
				intercom_assignment_write: flag.nullish(),
				intercom_completed_call_stream: flag.nullish(),
				intercom_completed_call_stream_read: flag.nullish(),
				invites_write: flag.nullish(),
				kiosk_shortcuts_read: flag.nullish(),
				kiosk_shortcuts_write: flag.nullish(),
				locks_read: flag.nullish(),
				locks_unlock: flag.nullish(),
				locks_write: flag.nullish(),
				logins_read: flag.nullish(),
				logins_write: flag.nullish(),
				managed_devices_read: flag.nullish(),
				managed_devices_write: flag.nullish(),
				marketplace_app_shares_read: flag.nullish(),
				marketplace_app_shares_write: flag.nullish(),
				marketplace_installations_read: flag.nullish(),
				marketplace_installations_write: flag.nullish(),
				marketplace_shortcuts_read: flag.nullish(),
				marketplace_shortcuts_write: flag.nullish(),
				mobile_cache_policies_read: flag.nullish(),
				mobile_cache_policies_write: flag.nullish(),
				place_dashboard_read: flag.nullish(),
				places_read: flag.nullish(),
				places_write: flag.nullish(),
				reports_read: flag.nullish(),
				reports_write: flag.nullish(),
				role_assignments_read: flag.nullish(),
				role_assignments_write: flag.nullish(),
				scanned_card_read: flag.nullish(),
				scanned_card_write: flag.nullish(),
				scheduled_report_read: flag.nullish(),
				scheduled_report_write: flag.nullish(),
				schedules_read: flag.nullish(),
				schedules_write: flag.nullish(),
				shares_read: flag.nullish(),
				shares_write: flag.nullish(),
				subscriptions_read: flag.nullish(),
				team_memberships_read: flag.nullish(),
				team_memberships_write: flag.nullish(),
				teams_read: flag.nullish(),
				teams_write: flag.nullish(),
				terminals_read: flag.nullish(),
				terminals_trigger: flag.nullish(),
				terminals_write: flag.nullish(),
				third_party_hf_uid_read_configurations_read: flag.nullish(),
				third_party_hf_uid_read_configurations_write: flag.nullish(),
				users_read: flag.nullish(),
				users_write: flag.nullish(),
				visualization_page_reporters_read: flag.nullish(),
				visualization_page_reporters_write: flag.nullish(),
				visualization_page_shares_read: flag.nullish(),
				visualization_page_shares_write: flag.nullish(),
				zones_override: flag.nullish(),
				zones_read: flag.nullish(),
				zones_reset: flag.nullish(),
				zones_write: flag.nullish(),
			})
			.nullish(),
		custom_role_id: text.nullish(),
	}),
	'schedules.list': z.array(
		z.union([
			holidayCalendarReply,
			recurringEventReply,
			singleAllDayEventReply,
			singleEventReply,
		]),
	),
	'schedules.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		enabled: flag.nullish(),
		override: flag.nullish(),
		consequence: text.nullish(),
		scheduleable_type: text.nullish(),
		scheduleable_id: text.nullish(),
		scheduleable: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		integration_id: text.nullish(),
		type: text.nullish(),
		region: text.nullish(),
		observed: flag.nullish(),
		ignored_holidays: z.array(text).nullish(),
		holidays: z
			.array(z.looseObject({ date: text.nullish(), name: text.nullish() }))
			.nullish(),
		monday: flag.nullish(),
		tuesday: flag.nullish(),
		wednesday: flag.nullish(),
		thursday: flag.nullish(),
		friday: flag.nullish(),
		saturday: flag.nullish(),
		sunday: flag.nullish(),
		starts_at_time: text.nullish(),
		ends_at_time: text.nullish(),
		next_occurence: z
			.looseObject({ starts_at: text.nullish(), ends_at: text.nullish() })
			.nullish(),
		starts_at_date: text.nullish(),
		ends_at_date: text.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
	}),
	'schedules.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		enabled: flag.nullish(),
		override: flag.nullish(),
		consequence: text.nullish(),
		scheduleable_type: text.nullish(),
		scheduleable_id: text.nullish(),
		scheduleable: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		integration_id: text.nullish(),
		type: text.nullish(),
		region: text.nullish(),
		observed: flag.nullish(),
		ignored_holidays: z.array(text).nullish(),
		holidays: z
			.array(z.looseObject({ date: text.nullish(), name: text.nullish() }))
			.nullish(),
		monday: flag.nullish(),
		tuesday: flag.nullish(),
		wednesday: flag.nullish(),
		thursday: flag.nullish(),
		friday: flag.nullish(),
		saturday: flag.nullish(),
		sunday: flag.nullish(),
		starts_at_time: text.nullish(),
		ends_at_time: text.nullish(),
		next_occurence: z
			.looseObject({ starts_at: text.nullish(), ends_at: text.nullish() })
			.nullish(),
		starts_at_date: text.nullish(),
		ends_at_date: text.nullish(),
		starts_at: text.nullish(),
		ends_at: text.nullish(),
	}),
	'schedules.update': z.null(),
	'schedules.delete': z.null(),
	'scheduledReports.list': z.array(scheduledReportReply),
	'scheduledReports.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		period: text.nullish(),
		frequency: count.nullish(),
		scheduled_at: text.nullish(),
		time_zone: text.nullish(),
		enabled: flag.nullish(),
		status: text.nullish(),
		configuration_error: text.nullish(),
		emails: z.array(text).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
		reporter_id: text.nullish(),
	}),
	'scheduledReports.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		period: text.nullish(),
		frequency: count.nullish(),
		scheduled_at: text.nullish(),
		time_zone: text.nullish(),
		enabled: flag.nullish(),
		status: text.nullish(),
		configuration_error: text.nullish(),
		emails: z.array(text).nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
		reporter_id: text.nullish(),
	}),
	'scheduledReports.update': z.null(),
	'scheduledReports.delete': z.null(),
	'organization.getSubscription': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		reseller: flag.nullish(),
		reseller_contact_details: text.nullish(),
		resources: z
			.looseObject({
				access_keys: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				active_users: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				apple_passes: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				cameras: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				custom_roles: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				elevator_stops: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				group_links: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				incident_policies: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				integrations: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				locks: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				monthly_email_access_keys: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				monthly_email_group_links: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				monthly_sms_access_keys: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				monthly_sms_group_links: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				places: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				terminals: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				users: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
				zones: z
					.looseObject({ count: count.nullish(), quota: count.nullish() })
					.nullish(),
			})
			.nullish(),
		addons: z.array(z.union([featureAddonReply, resourceAddonReply])).nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
		place_id: text.nullish(),
	}),
	'teamMembers.list': z.array(teamMembershipReply),
	'teamMembers.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		team_id: text.nullish(),
		team: teamReply.nullish(),
		member_type: text.nullish(),
		member_id: text.nullish(),
		member: z.union([userReply, guest2Reply]).nullish(),
	}),
	'teamMembers.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		team_id: text.nullish(),
		team: teamReply.nullish(),
		member_type: text.nullish(),
		member_id: text.nullish(),
		member: z.union([userReply, guest2Reply]).nullish(),
	}),
	'teamMembers.delete': z.null(),
	'teams.list': z.array(team3Reply),
	'teams.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'teams.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'teams.update': z.null(),
	'teams.delete': z.null(),
	'terminals.list': z.array(terminal3Reply),
	'terminals.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		marketplace_installation_id: text.nullish(),
	}),
	'terminals.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		place_id: text.nullish(),
		place: placeReply.nullish(),
		marketplace_installation_id: text.nullish(),
	}),
	'terminals.update': z.null(),
	'terminals.delete': z.null(),
	'terminals.trigger': z.null(),
	'users.list': z.array(user4Reply),
	'users.create': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		metadata: map.nullish(),
		image: text.nullish(),
		otp_required_for_login: flag.nullish(),
		password_flow_enabled: flag.nullish(),
		access_enabled: flag.nullish(),
		last_accessed_at: text.nullish(),
		scim_access_enabled: flag.nullish(),
		notes: text.nullish(),
		organization_id: text.nullish(),
		confirmed: flag.nullish(),
		groups_count: count.nullish(),
	}),
	'users.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		metadata: map.nullish(),
		image: text.nullish(),
		otp_required_for_login: flag.nullish(),
		password_flow_enabled: flag.nullish(),
		access_enabled: flag.nullish(),
		last_accessed_at: text.nullish(),
		scim_access_enabled: flag.nullish(),
		notes: text.nullish(),
		organization_id: text.nullish(),
		confirmed: flag.nullish(),
		groups_count: count.nullish(),
	}),
	'users.update': z.null(),
	'users.setAccess': z.null(),
	'users.delete': z.null(),
	'account.get': z.looseObject({
		id: text,
		resource_type: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		image: text.nullish(),
		locale: text.nullish(),
		notifications_unread_count: count.nullish(),
		otp_required_for_login: flag.nullish(),
		otp_enabled_at: text.nullish(),
		primary_login_exists: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		announcements_last_seen_at: text.nullish(),
		last_read_at: z.record(z.string(), text).nullish(),
		notes: text.nullish(),
		organization_id: text.nullish(),
		organization: organizationReply.nullish(),
	}),
	'wirelessLocks.list': z.array(wirelessLockReply),
};
