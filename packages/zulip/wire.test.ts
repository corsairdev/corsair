import { createCorsair } from 'corsair/core';
import { zulipEndpointMeta } from './endpoints';
import { zulip } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [
		zulip({
			key,
			baseUrl: 'https://realm.example.org',
			secret: 'second',
			permissions: { mode: 'open' },
		}),
	],
}).zulip.api;
const readonly = createCorsair({
	plugins: [
		zulip({
			key,
			baseUrl: 'https://realm.example.org',
			secret: 'second',
			permissions: { mode: 'readonly' },
		}),
	],
}).zulip.api;
it('bots.getBotStorage sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bots.getBotStorage>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['bots.getBotStorage'].riskLevel).toBe('read');
	expect(await api.bots.getBotStorage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/bot_storage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('bots.removeBotStorage sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bots.removeBotStorage>[0] = {
		body: { keys: ['keys_1'] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['bots.removeBotStorage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bots.removeBotStorage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bots.removeBotStorage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/bot_storage',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		keys: '["keys_1"]',
	});
});
it('bots.updateBotStorage sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.bots.updateBotStorage>[0] = {
		body: { storage: {} },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['bots.updateBotStorage'].riskLevel).toBe('write');
	await expect(readonly.bots.updateBotStorage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bots.updateBotStorage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/bot_storage',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		storage: '{}',
	});
});
it('channels.addDefaultStream sends POST with write permissions', async () => {
	const args: Parameters<typeof api.channels.addDefaultStream>[0] = {
		body: { stream_id: 1 },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.addDefaultStream'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.channels.addDefaultStream(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.addDefaultStream(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/default_streams',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		stream_id: '1',
	});
});
it('channels.archiveStream sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.archiveStream>[0] = {
		stream_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.archiveStream'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.archiveStream(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.archiveStream(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/streams/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.createBigBlueButtonVideoCall sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.createBigBlueButtonVideoCall>[0] =
		{ meeting_name: 'meeting_name_1' };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['channels.createBigBlueButtonVideoCall'].riskLevel,
	).toBe('read');
	expect(await api.channels.createBigBlueButtonVideoCall(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/calls/bigbluebutton/create',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ meeting_name: ['meeting_name_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.createChannel sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.createChannel>[0] = {
		body: { name: 'Example', subscribers: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.createChannel'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.createChannel(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.createChannel(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/channels/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
		subscribers: '[1]',
	});
});
it('channels.createChannelFolder sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.createChannelFolder>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		channel_folder_id: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.createChannelFolder'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.createChannelFolder(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.createChannelFolder(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/channel_folders/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('channels.createConstructorGroupsVideoCall sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.channels.createConstructorGroupsVideoCall
	>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['channels.createConstructorGroupsVideoCall'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.createConstructorGroupsVideoCall(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.createConstructorGroupsVideoCall(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/calls/constructorgroups/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.createGoogleMeetVideoCall sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.createGoogleMeetVideoCall>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['channels.createGoogleMeetVideoCall'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.createGoogleMeetVideoCall(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.createGoogleMeetVideoCall(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/calls/google_meet/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.createNextcloudTalkVideoCall sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.createNextcloudTalkVideoCall>[0] =
		{ body: { room_name: 'room_name_1' } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['channels.createNextcloudTalkVideoCall'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.createNextcloudTalkVideoCall(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.createNextcloudTalkVideoCall(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/calls/nextcloud_talk/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		room_name: 'room_name_1',
	});
});
it('channels.createWebexVideoCall sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.createWebexVideoCall>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.createWebexVideoCall'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.createWebexVideoCall(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.createWebexVideoCall(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/calls/webex/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.deleteTopic sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.deleteTopic>[0] = {
		stream_id: 1,
		body: { topic_name: 'topic_name_1' },
	};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		complete: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.deleteTopic'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.deleteTopic(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.deleteTopic(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/streams/1/delete_topic',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		topic_name: 'topic_name_1',
	});
});
it('channels.getChannelFolders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getChannelFolders>[0] = {
		include_archived: false,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getChannelFolders'].riskLevel).toBe(
		'read',
	);
	expect(await api.channels.getChannelFolders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/channel_folders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ include_archived: ['false'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getStreamById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getStreamById>[0] = {
		stream_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getStreamById'].riskLevel).toBe('read');
	expect(await api.channels.getStreamById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/streams/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getStreamId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getStreamId>[0] = {
		stream: 'stream_1',
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getStreamId'].riskLevel).toBe('read');
	expect(await api.channels.getStreamId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/get_stream_id',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ stream: ['stream_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getStreamTopics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getStreamTopics>[0] = {
		stream_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getStreamTopics'].riskLevel).toBe('read');
	expect(await api.channels.getStreamTopics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/1/topics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getStreams sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getStreams>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getStreams'].riskLevel).toBe('read');
	expect(await api.channels.getStreams(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/streams',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getSubscribers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getSubscribers>[0] = {
		stream_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getSubscribers'].riskLevel).toBe('read');
	expect(await api.channels.getSubscribers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/streams/1/members',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getSubscriptionStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getSubscriptionStatus>[0] = {
		user_id: 1,
		stream_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getSubscriptionStatus'].riskLevel).toBe(
		'read',
	);
	expect(await api.channels.getSubscriptionStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1/subscriptions/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getSubscriptions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getSubscriptions>[0] = {};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		subscriptions: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getSubscriptions'].riskLevel).toBe('read');
	expect(await api.channels.getSubscriptions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/subscriptions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.getUserChannels sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getUserChannels>[0] = {
		user_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.getUserChannels'].riskLevel).toBe('read');
	expect(await api.channels.getUserChannels(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1/channels',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('channels.muteTopic sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.channels.muteTopic>[0] = {
		body: { topic: 'topic_1', op: 'add' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.muteTopic'].riskLevel).toBe('write');
	await expect(readonly.channels.muteTopic(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.muteTopic(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/subscriptions/muted_topics',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		topic: 'topic_1',
		op: 'add',
	});
});
it('channels.patchChannelFolders sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.patchChannelFolders>[0] = {
		body: { order: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.patchChannelFolders'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.patchChannelFolders(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.patchChannelFolders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/channel_folders',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		order: '[1]',
	});
});
it('channels.removeDefaultStream sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.removeDefaultStream>[0] = {
		body: { stream_id: 1 },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.removeDefaultStream'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.removeDefaultStream(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.removeDefaultStream(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/default_streams',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		stream_id: '1',
	});
});
it('channels.subscribe sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.subscribe>[0] = {
		body: { subscriptions: [{ name: 'Example' }] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.subscribe'].riskLevel).toBe('destructive');
	await expect(readonly.channels.subscribe(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.subscribe(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/subscriptions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		subscriptions: '[{"name":"Example"}]',
	});
});
it('channels.unsubscribe sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.unsubscribe>[0] = {
		body: { subscriptions: ['subscriptions_1'] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.unsubscribe'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.unsubscribe(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.unsubscribe(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/subscriptions',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		subscriptions: '["subscriptions_1"]',
	});
});
it('channels.updateChannelFolder sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.updateChannelFolder>[0] = {
		channel_folder_id: 1,
		body: { name: 'Example' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.updateChannelFolder'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.updateChannelFolder(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateChannelFolder(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/channel_folders/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('channels.updateStream sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.updateStream>[0] = {
		stream_id: 1,
		body: { description: 'Example' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.updateStream'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.updateStream(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateStream(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/streams/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		description: 'Example',
	});
});
it('channels.updateSubscriptionProperty sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.channels.updateSubscriptionProperty>[0] = {
		stream_id: 1,
		body: { property: 'color', value: false },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['channels.updateSubscriptionProperty'].riskLevel,
	).toBe('write');
	await expect(
		readonly.channels.updateSubscriptionProperty(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateSubscriptionProperty(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/subscriptions/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		property: 'color',
		value: 'false',
	});
});
it('channels.updateSubscriptionSettings sends POST with write permissions', async () => {
	const args: Parameters<typeof api.channels.updateSubscriptionSettings>[0] = {
		body: {
			subscription_data: [{ stream_id: 1, property: 'color', value: false }],
		},
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['channels.updateSubscriptionSettings'].riskLevel,
	).toBe('write');
	await expect(
		readonly.channels.updateSubscriptionSettings(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateSubscriptionSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/subscriptions/properties',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		subscription_data: '[{"stream_id":1,"property":"color","value":false}]',
	});
});
it('channels.updateUserTopic sends POST with write permissions', async () => {
	const args: Parameters<typeof api.channels.updateUserTopic>[0] = {
		body: { stream_id: 1, topic: 'topic_1', visibility_policy: 0 },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['channels.updateUserTopic'].riskLevel).toBe('write');
	await expect(readonly.channels.updateUserTopic(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateUserTopic(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_topics',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		stream_id: '1',
		topic: 'topic_1',
		visibility_policy: '0',
	});
});
it('drafts.createDrafts sends POST with write permissions', async () => {
	const args: Parameters<typeof api.drafts.createDrafts>[0] = {
		body: {
			drafts: [
				{ type: 'stream', to: [1], topic: 'Planning', content: 'Hello' },
			],
		},
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.createDrafts'].riskLevel).toBe('write');
	await expect(readonly.drafts.createDrafts(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.createDrafts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/drafts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		drafts: '[{"type":"stream","to":[1],"topic":"Planning","content":"Hello"}]',
	});
});
it('drafts.createSavedSnippet sends POST with write permissions', async () => {
	const args: Parameters<typeof api.drafts.createSavedSnippet>[0] = {
		body: { title: 'title_1', content: 'Example' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.createSavedSnippet'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.drafts.createSavedSnippet(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.createSavedSnippet(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/saved_snippets',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		title: 'title_1',
		content: 'Example',
	});
});
it('drafts.deleteDraft sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.deleteDraft>[0] = { draft_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.deleteDraft'].riskLevel).toBe('destructive');
	await expect(readonly.drafts.deleteDraft(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.deleteDraft(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/drafts/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.deleteSavedSnippet sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.deleteSavedSnippet>[0] = {
		saved_snippet_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.deleteSavedSnippet'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.drafts.deleteSavedSnippet(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.deleteSavedSnippet(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/saved_snippets/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.editDraft sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.drafts.editDraft>[0] = {
		draft_id: 1,
		body: {
			draft: { type: '', to: [1], topic: 'topic_1', content: 'Example' },
		},
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.editDraft'].riskLevel).toBe('write');
	await expect(readonly.drafts.editDraft(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.editDraft(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/drafts/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		draft: '{"type":"","to":[1],"topic":"topic_1","content":"Example"}',
	});
});
it('drafts.editSavedSnippet sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.drafts.editSavedSnippet>[0] = {
		saved_snippet_id: 1,
		body: { title: 'title_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.editSavedSnippet'].riskLevel).toBe('write');
	await expect(readonly.drafts.editSavedSnippet(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.editSavedSnippet(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/saved_snippets/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		title: 'title_1',
	});
});
it('drafts.getDrafts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.getDrafts>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.getDrafts'].riskLevel).toBe('read');
	expect(await api.drafts.getDrafts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/drafts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.getSavedSnippets sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.getSavedSnippets>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['drafts.getSavedSnippets'].riskLevel).toBe('read');
	expect(await api.drafts.getSavedSnippets(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/saved_snippets',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('invites.createInviteLink sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.invites.createInviteLink>[0] = {
		body: { invite_expires_in_minutes: 1 },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['invites.createInviteLink'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.invites.createInviteLink(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.invites.createInviteLink(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/invites/multiuse',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		invite_expires_in_minutes: '1',
	});
});
it('invites.getInvites sends GET with read permissions', async () => {
	const args: Parameters<typeof api.invites.getInvites>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['invites.getInvites'].riskLevel).toBe('read');
	expect(await api.invites.getInvites(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/invites',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('invites.resendEmailInvite sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.invites.resendEmailInvite>[0] = {
		invite_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['invites.resendEmailInvite'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.invites.resendEmailInvite(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.invites.resendEmailInvite(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/invites/1/resend',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('invites.revokeEmailInvite sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.invites.revokeEmailInvite>[0] = {
		invite_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['invites.revokeEmailInvite'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.invites.revokeEmailInvite(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.invites.revokeEmailInvite(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/invites/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('invites.revokeInviteLink sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.invites.revokeInviteLink>[0] = {
		invite_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['invites.revokeInviteLink'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.invites.revokeInviteLink(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.invites.revokeInviteLink(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/invites/multiuse/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('invites.sendInvites sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.invites.sendInvites>[0] = {
		body: { invitee_emails: 'member@example.com', stream_ids: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['invites.sendInvites'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.invites.sendInvites(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.invites.sendInvites(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/invites',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		invitee_emails: 'member@example.com',
		stream_ids: '[1]',
	});
});
it('messages.addReaction sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.addReaction>[0] = {
		message_id: 1,
		body: { emoji_name: 'emoji_name_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.addReaction'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.addReaction(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.addReaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1/reactions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		emoji_name: 'emoji_name_1',
	});
});
it('messages.checkMessagesMatchNarrow sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.checkMessagesMatchNarrow>[0] = {
		msg_ids: 'msgs_1',
		narrow: 'narrow_1',
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.checkMessagesMatchNarrow'].riskLevel).toBe(
		'read',
	);
	expect(await api.messages.checkMessagesMatchNarrow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/matches_narrow',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ msg_ids: ['msgs_1'], narrow: ['narrow_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.checkThumbnailStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.checkThumbnailStatus>[0] = {
		realm_id_str: 1,
		filename: 'filename_1',
	};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		has_thumbnail: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.checkThumbnailStatus'].riskLevel).toBe(
		'read',
	);
	expect(await api.messages.checkThumbnailStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/thumbnail/status/1/filename_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.deleteMessage sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.deleteMessage>[0] = {
		message_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.deleteMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.deleteMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.deleteMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getMessage sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getMessage>[0] = { message_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.getMessage'].riskLevel).toBe('read');
	expect(await api.messages.getMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getMessageHistory sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getMessageHistory>[0] = {
		message_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.getMessageHistory'].riskLevel).toBe(
		'read',
	);
	expect(await api.messages.getMessageHistory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getMessages>[0] = {
		anchor: 'newest',
		num_before: 10,
		num_after: 0,
	};
	const expected = { result: 'result_1', msg: 'msg_1', messages: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.getMessages'].riskLevel).toBe('read');
	expect(await api.messages.getMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ anchor: ['newest'], num_before: ['10'], num_after: ['0'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getReadReceipts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getReadReceipts>[0] = {
		message_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.getReadReceipts'].riskLevel).toBe('read');
	expect(await api.messages.getReadReceipts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1/read_receipts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.markAllAsRead sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.markAllAsRead>[0] = {};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		complete: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.markAllAsRead'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.markAllAsRead(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.markAllAsRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/mark_all_as_read',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.markStreamAsRead sends POST with write permissions', async () => {
	const args: Parameters<typeof api.messages.markStreamAsRead>[0] = {
		body: { stream_id: 1 },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.markStreamAsRead'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.messages.markStreamAsRead(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.markStreamAsRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/mark_stream_as_read',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		stream_id: '1',
	});
});
it('messages.markTopicAsRead sends POST with write permissions', async () => {
	const args: Parameters<typeof api.messages.markTopicAsRead>[0] = {
		body: { stream_id: 1, topic_name: 'topic_name_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.markTopicAsRead'].riskLevel).toBe('write');
	await expect(readonly.messages.markTopicAsRead(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.markTopicAsRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/mark_topic_as_read',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		stream_id: '1',
		topic_name: 'topic_name_1',
	});
});
it('messages.removeReaction sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.removeReaction>[0] = {
		message_id: 1,
		body: { emoji_name: 'emoji_name_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.removeReaction'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.removeReaction(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.removeReaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1/reactions',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		emoji_name: 'emoji_name_1',
	});
});
it('messages.renderMessage sends POST with read permissions', async () => {
	const args: Parameters<typeof api.messages.renderMessage>[0] = {
		body: { content: 'Example' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.renderMessage'].riskLevel).toBe('read');
	expect(await api.messages.renderMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/render',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		content: 'Example',
	});
});
it('messages.reportMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.reportMessage>[0] = {
		message_id: 1,
		body: { report_type: 'report_type_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.reportMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.reportMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.reportMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1/report',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		report_type: 'report_type_1',
	});
});
it('messages.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.sendMessage>[0] = {
		body: { type: 'direct', to: [1], content: 'Hello' },
	};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		id: 1,
		message_url: 'https://example.com/updates',
		message_link: 'message_link_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.sendMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		type: 'direct',
		to: '[1]',
		content: 'Hello',
	});
});
it('messages.updateMessage sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.updateMessage>[0] = {
		message_id: 1,
		body: { topic: 'topic_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.updateMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.updateMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.updateMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		topic: 'topic_1',
	});
});
it('messages.updateMessageFlags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.messages.updateMessageFlags>[0] = {
		body: { messages: [1], op: 'add', flag: 'flag_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['messages.updateMessageFlags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.messages.updateMessageFlags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.updateMessageFlags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/flags',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		messages: '[1]',
		op: 'add',
		flag: 'flag_1',
	});
});
it('messages.updateMessageFlagsForNarrow sends POST with write permissions', async () => {
	const args: Parameters<typeof api.messages.updateMessageFlagsForNarrow>[0] = {
		body: {
			anchor: 'anchor_1',
			num_before: 1,
			num_after: 1,
			narrow: [{ operator: 'operator_1', operand: 'operand_1' }],
			op: 'add',
			flag: 'flag_1',
		},
	};
	const expected = {
		result: 'result_1',
		msg: 'msg_1',
		processed_count: 1,
		updated_count: 1,
		first_processed_id: 1,
		last_processed_id: 1,
		found_oldest: false,
		found_newest: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['messages.updateMessageFlagsForNarrow'].riskLevel,
	).toBe('write');
	await expect(
		readonly.messages.updateMessageFlagsForNarrow(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.updateMessageFlagsForNarrow(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/flags/narrow',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		anchor: 'anchor_1',
		num_before: '1',
		num_after: '1',
		narrow: '[{"operator":"operator_1","operand":"operand_1"}]',
		op: 'add',
		flag: 'flag_1',
	});
});
it('navigationViews.addNavigationView sends POST with write permissions', async () => {
	const args: Parameters<typeof api.navigationViews.addNavigationView>[0] = {
		body: { fragment: 'fragment_1', is_pinned: false },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['navigationViews.addNavigationView'].riskLevel).toBe(
		'write',
	);
	await expect(
		readonly.navigationViews.addNavigationView(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.navigationViews.addNavigationView(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/navigation_views',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		fragment: 'fragment_1',
		is_pinned: 'false',
	});
});
it('navigationViews.editNavigationView sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.navigationViews.editNavigationView>[0] = {
		fragment: 'fragment_1',
		body: { name: 'Example' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['navigationViews.editNavigationView'].riskLevel,
	).toBe('write');
	await expect(
		readonly.navigationViews.editNavigationView(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.navigationViews.editNavigationView(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/navigation_views/fragment_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('navigationViews.getNavigationViews sends GET with read permissions', async () => {
	const args: Parameters<typeof api.navigationViews.getNavigationViews>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['navigationViews.getNavigationViews'].riskLevel,
	).toBe('read');
	expect(await api.navigationViews.getNavigationViews(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/navigation_views',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('navigationViews.removeNavigationView sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.navigationViews.removeNavigationView>[0] = {
		fragment: 'fragment_1',
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['navigationViews.removeNavigationView'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.navigationViews.removeNavigationView(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.navigationViews.removeNavigationView(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/navigation_views/fragment_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('realTimeEvents.deleteQueue sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.realTimeEvents.deleteQueue>[0] = {
		body: { queue_id: 'queue_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['realTimeEvents.deleteQueue'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.realTimeEvents.deleteQueue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.realTimeEvents.deleteQueue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/events',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		queue_id: 'queue_1',
	});
});
it('realTimeEvents.getEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.realTimeEvents.getEvents>[0] = {
		queue_id: 'queue_1',
		dont_block: true,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['realTimeEvents.getEvents'].riskLevel).toBe('read');
	expect(await api.realTimeEvents.getEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ queue_id: ['queue_1'], dont_block: ['true'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('realTimeEvents.registerQueue sends POST with write permissions', async () => {
	const args: Parameters<typeof api.realTimeEvents.registerQueue>[0] = {
		body: { apply_markdown: false },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['realTimeEvents.registerQueue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.realTimeEvents.registerQueue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.realTimeEvents.registerQueue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/register',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		apply_markdown: 'false',
	});
});
it('reminders.createMessageReminder sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.reminders.createMessageReminder>[0] = {
		body: { message_id: 1 },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['reminders.createMessageReminder'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.reminders.createMessageReminder(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.reminders.createMessageReminder(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/reminders',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		message_id: '1',
	});
});
it('reminders.deleteReminder sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.reminders.deleteReminder>[0] = {
		reminder_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['reminders.deleteReminder'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.reminders.deleteReminder(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.reminders.deleteReminder(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/reminders/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('reminders.getReminders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.reminders.getReminders>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['reminders.getReminders'].riskLevel).toBe('read');
	expect(await api.reminders.getReminders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/reminders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduledMessages.createScheduledMessage sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.scheduledMessages.createScheduledMessage
	>[0] = {
		body: {
			type: 'direct',
			to: 1,
			content: 'Example',
			scheduled_delivery_timestamp: 1,
		},
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['scheduledMessages.createScheduledMessage'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.scheduledMessages.createScheduledMessage(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduledMessages.createScheduledMessage(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/scheduled_messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		type: 'direct',
		to: '1',
		content: 'Example',
		scheduled_delivery_timestamp: '1',
	});
});
it('scheduledMessages.deleteScheduledMessage sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.scheduledMessages.deleteScheduledMessage
	>[0] = { scheduled_message_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['scheduledMessages.deleteScheduledMessage'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.scheduledMessages.deleteScheduledMessage(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduledMessages.deleteScheduledMessage(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/scheduled_messages/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduledMessages.getScheduledMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.scheduledMessages.getScheduledMessages>[0] =
		{};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['scheduledMessages.getScheduledMessages'].riskLevel,
	).toBe('read');
	expect(await api.scheduledMessages.getScheduledMessages(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/scheduled_messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduledMessages.updateScheduledMessage sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.scheduledMessages.updateScheduledMessage
	>[0] = { scheduled_message_id: 1, body: { type: 'direct' } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['scheduledMessages.updateScheduledMessage'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.scheduledMessages.updateScheduledMessage(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduledMessages.updateScheduledMessage(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/scheduled_messages/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		type: 'direct',
	});
});
it('serverAndOrganizations.addCodePlayground sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.addCodePlayground
	>[0] = {
		body: {
			name: 'Example',
			pygments_language: 'pygments_language_1',
			url_template: 'https://example.com/updates',
		},
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.addCodePlayground'].riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.addCodePlayground(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.addCodePlayground(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/playgrounds',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
		pygments_language: 'pygments_language_1',
		url_template: 'https://example.com/updates',
	});
});
it('serverAndOrganizations.addLinkifier sends POST with write permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.addLinkifier>[0] = {
		body: { pattern: 'pattern_1', url_template: 'https://example.com/updates' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.addLinkifier'].riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.addLinkifier(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.addLinkifier(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/filters',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		pattern: 'pattern_1',
		url_template: 'https://example.com/updates',
	});
});
it('serverAndOrganizations.addRealmDomain sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.addRealmDomain>[0] =
		{ body: { domain: 'domain_1', allow_subdomains: false } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.addRealmDomain'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.addRealmDomain(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.addRealmDomain(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/domains',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		domain: 'domain_1',
		allow_subdomains: 'false',
	});
});
it('serverAndOrganizations.createCustomProfileField sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.createCustomProfileField
	>[0] = { body: { field_type: 1 } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.createCustomProfileField']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.createCustomProfileField(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.serverAndOrganizations.createCustomProfileField(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/profile_fields',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		field_type: '1',
	});
});
it('serverAndOrganizations.deactivateCustomEmoji sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.deactivateCustomEmoji
	>[0] = { emoji_name: 'emoji_name_1' };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.deactivateCustomEmoji'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.deactivateCustomEmoji(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.deactivateCustomEmoji(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/emoji/emoji_name_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.deleteCustomProfileField sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.deleteCustomProfileField
	>[0] = { field_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.deleteCustomProfileField']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.deleteCustomProfileField(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.serverAndOrganizations.deleteCustomProfileField(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/profile_fields/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.deleteRealmDomain sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.deleteRealmDomain
	>[0] = { domain: 'domain_1' };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.deleteRealmDomain'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.deleteRealmDomain(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.deleteRealmDomain(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/domains/domain_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.deleteRealmExport sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.deleteRealmExport
	>[0] = { export_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.deleteRealmExport'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.deleteRealmExport(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.deleteRealmExport(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/export/realm/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getCustomEmoji sends GET with read permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.getCustomEmoji>[0] =
		{};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getCustomEmoji'].riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getCustomEmoji(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/emoji',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getCustomProfileFields sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.getCustomProfileFields
	>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getCustomProfileFields']
			.riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getCustomProfileFields(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/profile_fields',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getLinkifiers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.getLinkifiers>[0] =
		{};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getLinkifiers'].riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getLinkifiers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/linkifiers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getPresence sends GET with read permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.getPresence>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getPresence'].riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getPresence(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/presence',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getRealmDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.getRealmDomains>[0] =
		{};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getRealmDomains'].riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getRealmDomains(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/domains',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getRealmExportConsents sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.getRealmExportConsents
	>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getRealmExportConsents']
			.riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getRealmExportConsents(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/export/realm/consents',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getRealmExports sends GET with read permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.getRealmExports>[0] =
		{};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getRealmExports'].riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getRealmExports(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/export/realm',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.getServerSettings sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.getServerSettings
	>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.getServerSettings'].riskLevel,
	).toBe('read');
	expect(await api.serverAndOrganizations.getServerSettings(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/server_settings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.patchRealmDomain sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.patchRealmDomain
	>[0] = { domain: 'domain_1', body: { allow_subdomains: false } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.patchRealmDomain'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.patchRealmDomain(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.patchRealmDomain(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/domains/domain_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		allow_subdomains: 'false',
	});
});
it('serverAndOrganizations.removeCodePlayground sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.removeCodePlayground
	>[0] = { playground_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.removeCodePlayground'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.removeCodePlayground(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.removeCodePlayground(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/playgrounds/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.removeLinkifier sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.removeLinkifier>[0] =
		{ filter_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.removeLinkifier'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.removeLinkifier(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.removeLinkifier(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/filters/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('serverAndOrganizations.reorderCustomProfileFields sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.reorderCustomProfileFields
	>[0] = { body: { order: [1] } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.reorderCustomProfileFields']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.reorderCustomProfileFields(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.serverAndOrganizations.reorderCustomProfileFields(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/profile_fields',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		order: '[1]',
	});
});
it('serverAndOrganizations.reorderLinkifiers sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.reorderLinkifiers
	>[0] = { body: { ordered_linkifier_ids: [1] } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.reorderLinkifiers'].riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.reorderLinkifiers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.reorderLinkifiers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/linkifiers',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		ordered_linkifier_ids: '[1]',
	});
});
it('serverAndOrganizations.testWelcomeBotCustomMessage sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.testWelcomeBotCustomMessage
	>[0] = {
		body: { welcome_message_custom_text: 'welcome_message_custom_text_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.testWelcomeBotCustomMessage']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.serverAndOrganizations.testWelcomeBotCustomMessage(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.serverAndOrganizations.testWelcomeBotCustomMessage(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/test_welcome_bot_custom_message',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		welcome_message_custom_text: 'welcome_message_custom_text_1',
	});
});
it('serverAndOrganizations.updateCustomProfileField sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.updateCustomProfileField
	>[0] = { field_id: 1, body: { name: 'Example' } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.updateCustomProfileField']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.updateCustomProfileField(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.serverAndOrganizations.updateCustomProfileField(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/profile_fields/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('serverAndOrganizations.updateLinkifier sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.serverAndOrganizations.updateLinkifier>[0] =
		{
			filter_id: 1,
			body: {
				pattern: 'pattern_1',
				url_template: 'https://example.com/updates',
			},
		};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.updateLinkifier'].riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.updateLinkifier(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.serverAndOrganizations.updateLinkifier(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/filters/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		pattern: 'pattern_1',
		url_template: 'https://example.com/updates',
	});
});
it('serverAndOrganizations.updateRealmUserSettingsDefaults sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.serverAndOrganizations.updateRealmUserSettingsDefaults
	>[0] = { body: { starred_message_counts: false } };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['serverAndOrganizations.updateRealmUserSettingsDefaults']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.serverAndOrganizations.updateRealmUserSettingsDefaults(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.serverAndOrganizations.updateRealmUserSettingsDefaults(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/realm/user_settings_defaults',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		starred_message_counts: 'false',
	});
});
it('users.addAlertWords sends POST with write permissions', async () => {
	const args: Parameters<typeof api.users.addAlertWords>[0] = {
		body: { alert_words: ['alert_words_1'] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.addAlertWords'].riskLevel).toBe('write');
	await expect(readonly.users.addAlertWords(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.addAlertWords(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/alert_words',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		alert_words: '["alert_words_1"]',
	});
});
it('users.createUserGroup sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.createUserGroup>[0] = {
		body: { name: 'Example', description: 'Example', members: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1', group_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.createUserGroup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.createUserGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.createUserGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
		description: 'Example',
		members: '[1]',
	});
});
it('users.deactivateUser sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.deactivateUser>[0] = {
		user_id: 1,
		body: {
			deactivation_notification_comment: 'deactivation_notification_comment_1',
		},
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.deactivateUser'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.deactivateUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.deactivateUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		deactivation_notification_comment: 'deactivation_notification_comment_1',
	});
});
it('users.deactivateUserGroup sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.deactivateUserGroup>[0] = {
		user_group_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.deactivateUserGroup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.deactivateUserGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.deactivateUserGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1/deactivate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.deleteAvatar sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.deleteAvatar>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.deleteAvatar'].riskLevel).toBe('destructive');
	await expect(readonly.users.deleteAvatar(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.deleteAvatar(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/avatar',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getAlertWords sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getAlertWords>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getAlertWords'].riskLevel).toBe('read');
	expect(await api.users.getAlertWords(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/alert_words',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getAttachments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getAttachments>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getAttachments'].riskLevel).toBe('read');
	expect(await api.users.getAttachments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/attachments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getIsUserGroupMember sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getIsUserGroupMember>[0] = {
		user_group_id: 1,
		user_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getIsUserGroupMember'].riskLevel).toBe(
		'read',
	);
	expect(await api.users.getIsUserGroupMember(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1/members/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getOwnUser sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getOwnUser>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getOwnUser'].riskLevel).toBe('read');
	expect(await api.users.getOwnUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUser sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUser>[0] = { user_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUser'].riskLevel).toBe('read');
	expect(await api.users.getUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUserByEmail sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUserByEmail>[0] = {
		email: 'member@example.com',
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUserByEmail'].riskLevel).toBe('read');
	expect(await api.users.getUserByEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/member%40example.com',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUserGroupMembers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUserGroupMembers>[0] = {
		user_group_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUserGroupMembers'].riskLevel).toBe('read');
	expect(await api.users.getUserGroupMembers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1/members',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUserGroupSubgroups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUserGroupSubgroups>[0] = {
		user_group_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUserGroupSubgroups'].riskLevel).toBe(
		'read',
	);
	expect(await api.users.getUserGroupSubgroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1/subgroups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUserGroups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUserGroups>[0] = {
		include_deactivated_groups: false,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUserGroups'].riskLevel).toBe('read');
	expect(await api.users.getUserGroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ include_deactivated_groups: ['false'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUserPresence sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUserPresence>[0] = {
		user_id_or_email: 'member@example.com',
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUserPresence'].riskLevel).toBe('read');
	expect(await api.users.getUserPresence(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/member%40example.com/presence',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUserStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUserStatus>[0] = { user_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUserStatus'].riskLevel).toBe('read');
	expect(await api.users.getUserStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.getUsers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUsers>[0] = {};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.getUsers'].riskLevel).toBe('read');
	expect(await api.users.getUsers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.muteUser sends POST with write permissions', async () => {
	const args: Parameters<typeof api.users.muteUser>[0] = { muted_user_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.muteUser'].riskLevel).toBe('write');
	await expect(readonly.users.muteUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.muteUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/muted_users/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.reactivateUser sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.reactivateUser>[0] = { user_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.reactivateUser'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.reactivateUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.reactivateUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1/reactivate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.removeAlertWords sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.removeAlertWords>[0] = {
		body: { alert_words: ['alert_words_1'] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.removeAlertWords'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.removeAlertWords(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.removeAlertWords(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/alert_words',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		alert_words: '["alert_words_1"]',
	});
});
it('users.removeAttachment sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.removeAttachment>[0] = {
		attachment_id: 1,
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.removeAttachment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.removeAttachment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.removeAttachment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/attachments/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.removeProfileData sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.removeProfileData>[0] = {
		body: { data: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.removeProfileData'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.removeProfileData(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.removeProfileData(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/profile_data',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		data: '[1]',
	});
});
it('users.setTypingStatus sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.setTypingStatus>[0] = {
		body: { op: 'start' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.setTypingStatus'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.setTypingStatus(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.setTypingStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/typing',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		op: 'start',
	});
});
it('users.setTypingStatusForMessageEdit sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.setTypingStatusForMessageEdit>[0] = {
		message_id: 1,
		body: { op: 'start' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		zulipEndpointMeta['users.setTypingStatusForMessageEdit'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.users.setTypingStatusForMessageEdit(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.setTypingStatusForMessageEdit(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/messages/1/typing',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		op: 'start',
	});
});
it('users.unmuteUser sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.unmuteUser>[0] = { muted_user_id: 1 };
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.unmuteUser'].riskLevel).toBe('destructive');
	await expect(readonly.users.unmuteUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.unmuteUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/muted_users/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('users.updatePresence sends POST with write permissions', async () => {
	const args: Parameters<typeof api.users.updatePresence>[0] = {
		body: { status: 'idle' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updatePresence'].riskLevel).toBe('write');
	await expect(readonly.users.updatePresence(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updatePresence(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/presence',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		status: 'idle',
	});
});
it('users.updateProfileData sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.users.updateProfileData>[0] = {
		body: { data: [{ id: 1, value: 'value_1' }] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateProfileData'].riskLevel).toBe('write');
	await expect(readonly.users.updateProfileData(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateProfileData(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/profile_data',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		data: '[{"id":1,"value":"value_1"}]',
	});
});
it('users.updateSettings sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.users.updateSettings>[0] = {
		body: { target_users: { user_ids: [1] } },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateSettings'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.updateSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/settings',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		target_users: '{"user_ids":[1]}',
	});
});
it('users.updateStatus sends POST with write permissions', async () => {
	const args: Parameters<typeof api.users.updateStatus>[0] = {
		body: { status_text: 'status_text_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateStatus'].riskLevel).toBe('write');
	await expect(readonly.users.updateStatus(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/me/status',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		status_text: 'status_text_1',
	});
});
it('users.updateStatusForUser sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.updateStatusForUser>[0] = {
		user_id: 1,
		body: { status_text: 'status_text_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateStatusForUser'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.updateStatusForUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateStatusForUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1/status',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		status_text: 'status_text_1',
	});
});
it('users.updateUser sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.users.updateUser>[0] = {
		user_id: 1,
		body: { full_name: 'full_name_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateUser'].riskLevel).toBe('write');
	await expect(readonly.users.updateUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		full_name: 'full_name_1',
	});
});
it('users.updateUserByEmail sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.users.updateUserByEmail>[0] = {
		email: 'member@example.com',
		body: { full_name: 'full_name_1' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateUserByEmail'].riskLevel).toBe('write');
	await expect(readonly.users.updateUserByEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateUserByEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/users/member%40example.com',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		full_name: 'full_name_1',
	});
});
it('users.updateUserGroup sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.users.updateUserGroup>[0] = {
		user_group_id: 1,
		body: { name: 'Example' },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateUserGroup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.updateUserGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateUserGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('users.updateUserGroupMembers sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.updateUserGroupMembers>[0] = {
		user_group_id: 1,
		body: { delete: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateUserGroupMembers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.updateUserGroupMembers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateUserGroupMembers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1/members',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		delete: '[1]',
	});
});
it('users.updateUserGroupSubgroups sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.updateUserGroupSubgroups>[0] = {
		user_group_id: 1,
		body: { delete: [1] },
	};
	const expected = { result: 'result_1', msg: 'msg_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(zulipEndpointMeta['users.updateUserGroupSubgroups'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.updateUserGroupSubgroups(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.updateUserGroupSubgroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://realm.example.org/api/v1/user_groups/1/subgroups',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		delete: '[1]',
	});
});

it('removes bot tokens and configuration from queue registration and bot events', async () => {
	const services = [
		{ base_url: 'https://example.org', interface: 1 },
		{ service_name: 'fixture' },
	];
	const rawBot = {
		user_id: 12,
		services: [
			{ ...services[0], token: 'private' },
			{ ...services[1], config_data: { secret: 'private' } },
		],
	};
	const bot = { user_id: 12, services };
	const events = ['add', 'update'].map((op) => ({
		type: 'realm_bot',
		op,
		bot: rawBot,
	}));
	const result = { result: 'success', msg: '' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...result, realm_bots: [rawBot] }))
		.mockResolvedValueOnce(Response.json({ ...result, events }));
	expect(
		await api.realTimeEvents.registerQueue({ body: { apply_markdown: false } }),
	).toEqual({ ...result, realm_bots: [bot] });
	expect(
		await api.realTimeEvents.getEvents({
			queue_id: 'queue_1',
			dont_block: true,
		}),
	).toEqual({ ...result, events: events.map((event) => ({ ...event, bot })) });
});

it('accepts message IDs without links', async () => {
	const sent = { result: 'success', msg: '', id: 42 };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(sent));
	expect(
		await api.messages.sendMessage({
			body: { type: 'direct', to: [1], content: 'Hello' },
		}),
	).toEqual(sent);
});

it('accepts legacy settings updates on existing queues', async () => {
	const page = {
		result: 'success',
		msg: '',
		events: [
			{
				id: 1,
				type: 'update_display_settings',
				setting: 'timezone',
				value: 'UTC',
			},
			{
				id: 2,
				type: 'update_global_notifications',
				setting: 'enable_sounds',
				value: true,
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
	expect(
		await api.realTimeEvents.getEvents({ queue_id: 'queue', dont_block: true }),
	).toEqual(page);
});
