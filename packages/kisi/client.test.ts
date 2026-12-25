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

test('unlocks a door with and without a location', async () => {
	reply({ message: 'Unlocked!' });
	expect(await api.locks.unlock({ id: 5678 })).toEqual({
		message: 'Unlocked!',
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.kisi.io/locks/5678/unlock',
	);
	expect(sent()).toEqual({});
	mock.mockClear();
	reply({ message: 'Unlocked!' });
	const context = { location: { latitude: 40.7, longitude: -73.9 } };
	await api.locks.unlock({ id: 5678, context });
	expect(sent()).toEqual({ context });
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
		facility_code: 5,
		uid: 'private',
		token: 'private',
		data_block_value: 'private',
		two_factor_pin: 'private',
	};
	reply([card]);
	const cards = await api.cards.list({});
	expect(JSON.stringify(cards)).not.toContain('private');
	expect(cards).toEqual([
		{
			id: 1,
			type: 'third_party_lf_hid_h10301',
			card_number: 77,
			facility_code: 5,
		},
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

test('hides the query of a webhook address and refuses the mark', async () => {
	reply({ id: 1, type: 'event_webhook', url: 'https://example.com/a?key=b' });
	expect(await api.integrations.get({ id: 1 })).toMatchObject({
		url: 'https://example.com/a?key=[set]',
	});
	await expect(
		api.integrations.update({ id: 1, url: 'https://example.com/a?key=[set]' }),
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
		[403, 'a3995f', 'too far from the door'],
		[422, '000422', 'a value was not accepted'],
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
