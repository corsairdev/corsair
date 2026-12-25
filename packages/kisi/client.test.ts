import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { kisi } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [kisi({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).kisi;
const reply = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const sent = () => JSON.parse(String(mock.mock.calls[0]![1]?.body));

test('unlocks a door, and takes no location that would get around its check', async () => {
	reply({ message: 'Unlocked!' });
	expect(await api.locks.unlock({ id: 5678 })).toEqual({
		message: 'Unlocked!',
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.kisi.io/locks/5678/unlock',
	);
	expect(sent()).toEqual({});
	const context = { location: { latitude: 40.7, longitude: -73.9 } };
	await expect(
		api.locks.unlock({ id: 5678, context } as never),
	).rejects.toThrow('there is no field context');
	expect(mock).toHaveBeenCalledTimes(1);
});

const door = {
	enabled: true,
	consequence: 'unlock',
	scheduleable_type: 'Lock',
	scheduleable_id: 5,
} as const;
const mondays = {
	...door,
	type: 'recurring_event',
	monday: true,
	starts_at_time: '09:00',
	ends_at_time: '17:00',
} as const;
const moment = (start: string, end: string) => ({
	...door,
	type: 'single_event' as const,
	starts_at: start,
	ends_at: end,
});

test('takes every type of schedule with its own fields only', async () => {
	const { type: _type, ...untyped } = mondays;
	for (const [schedule, words] of [
		[
			{ ...mondays, starts_at_date: '2027-01-04', ends_at_date: '2027-03-31' },
			'starts_at_date does not belong to a recurring_event',
		],
		[untyped, 'type'],
		[{ ...door, type: 'recurring_event' }, 'at least one weekday'],
		[{ ...mondays, ends_at_time: undefined }, 'both starts_at_time'],
		[{ ...mondays, ends_at_time: '08:00' }, 'has to be before'],
		[{ ...door, type: 'single_event' }, 'both starts_at and ends_at'],
		[moment('2027-01-04T09:00:00', '2027-01-04T10:00:00'), 'starts_at'],
		[
			moment('2027-01-04T09:00:00+01:00', '2027-01-04T08:00:00Z'),
			'has to be before',
		],
		[{ ...door, type: 'holiday_calendar', region: 'us' }, 'observed'],
	] as const)
		await expect(api.schedules.create(schedule as never)).rejects.toThrow(
			words,
		);
	for (const [change, words] of [
		[{ ends_at_date: '2027-03-31' }, 'Give the type'],
		[{ type: 'recurring_event', ends_at_date: '2027-03-31' }, 'belong'],
		[{ type: 'single_event', ends_at: '2027-03-31T10:00:00Z' }, 'both'],
	] as const)
		await expect(api.schedules.update({ id: 1, ...change })).rejects.toThrow(
			words,
		);
	expect(mock).not.toHaveBeenCalled();
	for (const schedule of [
		mondays,
		moment('2027-01-04T09:00:00Z', '2027-01-04T10:00:00Z'),
		{
			...door,
			type: 'single_all_day_event',
			starts_at_date: '2027-01-04',
			ends_at_date: '2027-01-04',
		},
		{ ...door, type: 'holiday_calendar', region: 'us', observed: true },
	] as const) {
		mock.mockClear();
		reply({ id: 1 });
		await api.schedules.create(schedule);
		expect(sent()).toEqual({ schedule });
	}
});

test('gives dates to access through a group only, and asks for an end or null', async () => {
	const person = {
		assignee_type: 'User',
		assignee_id: 7,
		role_id: 'group_basic',
		notify: false,
	} as const;
	const until = '2027-01-05T17:00:00Z';
	const role = (applies_to_type: 'Place' | 'Group', dates: object) =>
		api.roleAssignments.create({
			...person,
			applies_to_type,
			applies_to_id: 1,
			...dates,
		});
	await expect(role('Place', { valid_until: until })).rejects.toThrow(
		'use a Group',
	);
	await expect(role('Group', {})).rejects.toThrow('Give valid_until');
	await expect(
		role('Group', { valid_from: until, valid_until: until }),
	).rejects.toThrow('before valid_until');
	await expect(
		api.groupLinks.create({ group_id: 1, name: 'A' } as never),
	).rejects.toThrow('valid_until');
	await expect(
		api.roleAssignments.update({ id: 9, role_id: 'a', notify: until } as never),
	).rejects.toThrow('there is no field notify');
	const guest = {
		resource_type: 'Guest',
		name: 'Ann',
		email: null,
		phone_number: '+14155550100',
	} as const;
	const invite = (invites_to_type: 'Place' | 'Group' | 'Team', more: object) =>
		api.invites.create({
			invites_to_type,
			invites_to_id: 1,
			invitee: guest,
			notify: true,
			...more,
		});
	const dated = { role_assignment: { role_id: 'a', valid_until: until } };
	await expect(invite('Place', dated)).rejects.toThrow('use a Group');
	await expect(invite('Place', {})).rejects.toThrow('Give role_assignment');
	await expect(invite('Team', dated)).rejects.toThrow('leave role_assignment');
	await expect(
		invite('Team', { invitee: { ...guest, phone_number: null } }),
	).rejects.toThrow('phone_number of a guest');
	expect(mock).not.toHaveBeenCalled();
	reply({ id: 1 });
	await role('Group', { valid_until: null });
	expect(sent()).toMatchObject({ role_assignment: { valid_until: null } });
	mock.mockClear();
	reply({ id: 1 });
	await invite('Group', dated);
	expect(sent()).toMatchObject({ invite: { invitee: guest, ...dated } });
});

test('asks for the most rows a list gives', async () => {
	for (const [list, limit] of [
		[api.roleAssignments.list, '250'],
		[api.locks.list, '250'],
		[api.users.list, '100'],
	] as const) {
		reply([]);
		await list({});
		const [address] = mock.mock.calls.at(-1)!;
		expect(new URL(String(address)).searchParams.get('limit')).toBe(limit);
	}
});

test('asks for the fields a type of card needs', async () => {
	await expect(api.cards.create({ type: 'third_party_hf' })).rejects.toThrow(
		'needs uid',
	);
	await expect(
		api.cards.create({ type: 'third_party_lf_hid_h10301', card_number: 7 }),
	).rejects.toThrow('needs facility_code');
	expect(mock).not.toHaveBeenCalled();
});

test('wraps the fields as Kisi wants them', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.locks.update({ id: 5678, name: 'Main door' })).toBeNull();
	expect(sent()).toEqual({ lock: { name: 'Main door' } });
	mock.mockClear();
	reply({ id: 1, type: 'third_party_hf' });
	await api.cards.create({ type: 'third_party_hf', uid: '04A2' });
	expect(sent()).toEqual({ card: { type: 'third_party_hf', uid: '04A2' } });
});

test('leaves codes and PINs out of replies, and keeps what tells cards apart', async () => {
	const card = {
		id: 1,
		type: 'third_party_lf_hid_h10301',
		card_number: 77,
		facility_code: 'private',
		uid: 'private',
		token: 'private',
		data_block_value: 'private',
		two_factor_pin: 'private',
	};
	reply([card]);
	const cards = await api.cards.list({});
	expect(JSON.stringify(cards)).not.toContain('private');
	expect(cards).toEqual([
		{ id: 1, type: 'third_party_lf_hid_h10301', card_number: 77 },
	]);
	reply([{ id: 2, assignee_id: 7, two_factor_pin: 'private' }]);
	expect(await api.cardAssignments.list({})).toEqual([
		{ id: 2, assignee_id: 7 },
	]);
	reply([{ id: 3, master_pin_code: 'private', virtual_card_uid: 'private' }]);
	expect(await api.wiegandConnections.list({ controller_id: 1 })).toEqual([
		{ id: 3 },
	]);
});

test('shows only the host of a webhook address and refuses the mark', async () => {
	reply({ id: 1, type: 'event_webhook', url: 'https://example.com/a?key=b' });
	expect(await api.integrations.get({ id: 1 })).toMatchObject({
		url: 'https://example.com/[set]',
	});
	await expect(
		api.integrations.update({ id: 1, url: 'https://example.com/[set]' }),
	).rejects.toThrow('[set]');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('keeps what decides about access out of plain changes', async () => {
	for (const call of [
		() =>
			api.locks.update({ id: 1, geofence_restriction_enabled: false } as never),
		() => api.locks.update({ id: 1, latitude: 1 } as never),
		() => api.groups.update({ id: 1, login_enabled: true } as never),
		() => api.users.update({ id: 1, access_enabled: true } as never),
	])
		await expect(call()).rejects.toThrow('there is no field');
	await expect(api.locks.update({ id: 1 })).rejects.toThrow('at least one');
	expect(mock).not.toHaveBeenCalled();
	const plain = Object.entries(endpointMeta)
		.filter(([, { riskLevel }]) => riskLevel === 'write')
		.map(([id]) => id);
	// Nothing below approval opens a door, gives access or touches a device.
	for (const id of plain)
		expect(id).toMatch(
			/^(places|floors|locks|groups|users|guests|teams|elevators|elevatorStops|terminals|cameras|reports)\./,
		);
	for (const id of Object.keys(endpointMeta))
		if (/unlock|lockDown|Lockdown|trigger|assign|setAccess/i.test(id))
			if (!/\.(list|get)$/.test(id))
				expect(endpointMeta[id as keyof typeof endpointMeta].riskLevel).toBe(
					'destructive',
				);
});

test('explains the codes of Kisi without repeating its words', async () => {
	for (const [status, code, words] of [
		[401, 'afc516', 'API key was not accepted'],
		[403, 'a3995f', 'proof that you are near it'],
		[422, '000422', 'a value was not accepted'],
		[403, 'fad001', 'locked down'],
	] as const) {
		reply({ code, error: 'private', message: 'private' }, status);
		const error = await api.locks.unlock({ id: 1 }).catch((e: Error) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status });
		expect(String(error)).toContain(words);
		expect(String(error)).toContain(code);
		expect(String(error)).not.toContain('private');
	}
});
