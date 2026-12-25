import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { seam } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [seam({ key: 'fixture-key', permissions: { mode: 'open' } })],
}).seam;
const reply = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const sent = () => JSON.parse(String(mock.mock.calls[0]![1]?.body));
const id = '0f3c6f1e-6d1b-4e57-9d0b-2b1f0c9d7a11';

test('hands on a pending and a failed action as they are', async () => {
	const pending = {
		action_attempt_id: 'a1',
		action_type: 'UNLOCK_DOOR',
		status: 'pending',
		result: null,
		error: null,
	};
	reply({ ok: true, action_attempt: pending });
	expect(await api.locks.unlock({ device_id: id })).toEqual({
		ok: true,
		action_attempt: pending,
	});
	expect(sent()).toEqual({ device_id: id });
	const failed = {
		...pending,
		status: 'error',
		error: { type: 'device_offline', message: 'The lock is offline.' },
	};
	reply({ ok: true, action_attempt: failed });
	expect(await api.actionAttempts.get({ action_attempt_id: id })).toEqual({
		ok: true,
		action_attempt: failed,
	});
});

test('sends lists in the address by repeating the name', async () => {
	reply({ ok: true });
	await api.spaces.removeDevices({ space_id: id, device_ids: ['d1', 'd2'] });
	const [address, init] = mock.mock.calls[0]!;
	expect(init?.method).toBe('DELETE');
	expect(new URL(String(address)).searchParams.getAll('device_ids')).toEqual([
		'd1',
		'd2',
	]);
	await expect(
		api.spaces.removeDevices({ space_id: id, device_ids: [] }),
	).rejects.toThrow('device_ids');
	expect(mock).toHaveBeenCalledTimes(1);
});

test('asks for records without a value with an empty one, as Seam writes null', async () => {
	reply({ ok: true, client_sessions: [] });
	await api.clientSessions.list({ user_identity_id: null });
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://connect.getseam.com/client_sessions/list?user_identity_id=',
	);
	await expect(api.accessCodes.get({})).rejects.toThrow('access_code_id');
	await expect(api.devices.get({})).rejects.toThrow('Give device_id or name');
	const temperature_setting = {
		heating_set_point_celsius: 25,
		heating_set_point_fahrenheit: 25,
	};
	await expect(
		api.poolSchedules.create({
			device_id: id,
			starts_at: '2027-06-01T10:00:00Z',
			ends_at: '2027-06-01T12:00:00Z',
			temperature_setting,
		}),
	).rejects.toThrow('not both');
	reply({ ok: true });
	await api.devices.update({ device_id: id, custom_metadata: { room: null } });
	reply({ ok: true });
	await api.systemUsers.update({
		acs_user_id: id,
		access_schedule: { ends_at: '2027-06-01T12:00:00Z' },
	});
});

test('shows tokens and links only where they are asked for', async () => {
	const session = { client_session_id: 's1', token: 'private' };
	reply({ ok: true, client_session: session });
	expect(await api.clientSessions.get({ client_session_id: id })).toEqual({
		ok: true,
		client_session: { client_session_id: 's1' },
	});
	reply({ ok: true, client_session: session });
	expect(
		await api.clientSessions.create({ user_identity_id: id }),
	).toMatchObject({ client_session: { token: 'private' } });

	const method = {
		access_method_id: 'm1',
		mode: 'mobile_key',
		instant_key_url: 'https://ik.example/private',
		client_session_token: 'private',
	};
	reply({
		ok: true,
		access_methods: [method],
		pagination: { has_next_page: false },
	});
	expect(JSON.stringify(await api.accessMethods.list({}))).not.toContain(
		'private',
	);
	reply({ ok: true, access_method: method });
	expect(await api.accessMethods.get({ access_method_id: id })).toEqual({
		ok: true,
		access_method: {
			access_method_id: 'm1',
			mode: 'mobile_key',
			instant_key_url: 'https://ik.example/private',
		},
	});
	const related = { client_sessions: [session], access_methods: [method] };
	reply({ ok: true, batch: related });
	expect(
		JSON.stringify(
			await api.accessGrants.getRelated({ access_grant_ids: [id] }),
		),
	).not.toContain('private');
});

test('hides webhook secrets and leaves custom metadata alone', async () => {
	const webhook = {
		webhook_id: 'w1',
		url: 'https://example.com/a?key=b',
		secret: 'private',
	};
	reply({ ok: true, webhook });
	expect(await api.webhooks.get({ webhook_id: 'w1' })).toEqual({
		ok: true,
		webhook: { webhook_id: 'w1', url: 'https://example.com/[set]' },
	});
	reply({ ok: true, webhook });
	expect(
		await api.webhooks.create({ url: webhook.url, event_types: ['a.b'] }),
	).toMatchObject({ webhook: { secret: 'private' } });
	await expect(
		api.webhooks.create({
			url: 'https://example.com/[set]',
			event_types: ['lock.unlocked'],
		}),
	).rejects.toThrow('[set]');
	const custom_metadata = { token: 'theirs', url: 'https://a.example?b=c' };
	reply({ ok: true, device: { device_id: 'd1', custom_metadata } });
	expect(await api.devices.get({ device_id: id })).toMatchObject({
		device: { custom_metadata },
	});
});

test('keeps what decides about access and devices behind approval', async () => {
	await expect(
		api.devices.update({ device_id: id, is_managed: false } as never),
	).rejects.toThrow('there is no field is_managed');
	await expect(
		api.accessCodes.update({ access_code_id: id, is_managed: false } as never),
	).rejects.toThrow('there is no field is_managed');
	await expect(
		api.webhooks.create({ url: 'https://example.com/a' } as never),
	).rejects.toThrow('event_types');
	await expect(
		api.thermostats.setAlertRange({ device_id: id, upper_limit_celsius: 30 }),
	).rejects.toThrow('Give lower_limit_celsius');
	await expect(
		api.thermostats.setMode({
			device_id: id,
			hvac_mode_setting: 'heat',
			heating_set_point_celsius: 20,
			heating_set_point_fahrenheit: 80,
		}),
	).rejects.toThrow('not both');
	const grant = {
		requested_access_methods: [{ mode: 'code' as const }],
		device_ids: [id],
	};
	await expect(api.accessGrants.create(grant)).rejects.toThrow(
		'Give user_identity_id or user_identity',
	);
	await expect(
		api.accessGrants.create({
			...grant,
			device_ids: undefined,
			user_identity_id: id,
		}),
	).rejects.toThrow('Give device_ids');
	await expect(
		api.accessMethods.delete({ access_grant_id: id } as never),
	).rejects.toThrow('access_method_id');
	await expect(
		api.systemUsers.revokeAll({ user_identity_id: id }),
	).rejects.toThrow('acs_system_id with user_identity_id');
	await expect(
		api.thermostats.setMode({ device_id: id, hvac_mode_setting: 'heat' }),
	).rejects.toThrow('heating_set_point_celsius');
	await expect(api.events.list({})).rejects.toThrow('since or between');
	expect(mock).not.toHaveBeenCalled();
	// Nothing below approval opens a door, gives access or sets a real device.
	expect(
		Object.entries(endpointMeta)
			.filter(([, { riskLevel }]) => riskLevel === 'write')
			.map(([name]) => name)
			.filter((name) => !name.startsWith('sandbox.'))
			.sort(),
	).toEqual([
		'connectWebviews.create',
		'connectWebviews.reconnect',
		'connectedAccounts.sync',
		'dailyPrograms.create',
		'devices.update',
		'encoders.scan',
		'noiseThresholds.create',
		'noiseThresholds.update',
		'spaces.create',
		'thermostats.createPreset',
		'thermostats.setAlertRange',
		'userIdentities.create',
		'userIdentities.update',
	]);
});

test('says what was wrong without repeating the words of Seam', async () => {
	// The exact answer to a missing or wrong key on GET /workspaces/get.
	reply(
		{
			error: {
				type: 'unauthorized',
				message: 'No authentication methods succeeded',
				request_id: 'r1',
			},
			ok: false,
		},
		401,
	);
	const refused = await api.workspace.get({}).catch((e: Error) => e);
	expect(refused).toBeInstanceOf(ApiError);
	expect(refused).toMatchObject({ status: 401 });
	expect(String(refused)).toContain('API key was not accepted');
	reply(
		{
			error: {
				type: 'invalid_input',
				message: 'private',
				validation_errors: { _errors: [], ends_at: { _errors: ['private'] } },
			},
			ok: false,
		},
		400,
	);
	const wrong = await api.accessCodes
		.create({ device_id: id, ends_at: '2020-01-01T00:00:00Z' })
		.catch((e: Error) => e);
	expect(wrong).toMatchObject({ status: 400 });
	expect(String(wrong)).toContain('invalid_input');
	expect(String(wrong)).toContain('ends_at');
	expect(String(wrong)).not.toContain('private');
});
