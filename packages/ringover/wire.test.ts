import { createCorsair } from 'corsair/core';
import { ringoverEndpointMeta } from './endpoints';
import { ringover } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [ringover({ key, permissions: { mode: 'open' } })],
}).ringover.api;
const readonly = createCorsair({
	plugins: [ringover({ key, permissions: { mode: 'readonly' } })],
}).ringover.api;
it('blacklist.deleteBlacklistsNumbersPhonenumber sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.deleteBlacklistsNumbersPhonenumber
	>[0] = { phoneNumber: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['blacklist.deleteBlacklistsNumbersPhonenumber']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.blacklist.deleteBlacklistsNumbersPhonenumber(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.blacklist.deleteBlacklistsNumbersPhonenumber(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/blacklists/numbers/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber
	>[0] = { userId: 1, phoneNumber: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/blacklists/numbers/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.getBlacklistsNumbers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.blacklist.getBlacklistsNumbers>[0] = {};
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['blacklist.getBlacklistsNumbers'].riskLevel).toBe(
		'read',
	);
	expect(await api.blacklist.getBlacklistsNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/blacklists/numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.getBlacklistsNumbersPhonenumber sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.getBlacklistsNumbersPhonenumber
	>[0] = { phoneNumber: 1 };
	const expected = { number: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['blacklist.getBlacklistsNumbersPhonenumber'].riskLevel,
	).toBe('read');
	expect(await api.blacklist.getBlacklistsNumbersPhonenumber(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/blacklists/numbers/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.getUsersUseridBlacklistsNumbers sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.getUsersUseridBlacklistsNumbers
	>[0] = { userId: 1 };
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['blacklist.getUsersUseridBlacklistsNumbers'].riskLevel,
	).toBe('read');
	expect(await api.blacklist.getUsersUseridBlacklistsNumbers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/blacklists/numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.getUsersUseridBlacklistsNumbersPhonenumber sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.getUsersUseridBlacklistsNumbersPhonenumber
	>[0] = { userId: 1, phoneNumber: 1 };
	const expected = { number: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['blacklist.getUsersUseridBlacklistsNumbersPhonenumber']
			.riskLevel,
	).toBe('read');
	expect(
		await api.blacklist.getUsersUseridBlacklistsNumbersPhonenumber(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/blacklists/numbers/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment
	>[0] = { phoneNumber: 1, newComment: 'newcomment_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment'
		].riskLevel,
	).toBe('write');
	await expect(
		readonly.blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/blacklists/numbers/1/comment/newcomment_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment
	>[0] = { userId: 1, phoneNumber: 1, newComment: 'newcomment_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment'
		].riskLevel,
	).toBe('write');
	await expect(
		readonly.blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment(
			args,
		),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/blacklists/numbers/1/comment/newcomment_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('blacklist.postBlacklistsNumbers sends POST with write permissions', async () => {
	const args: Parameters<typeof api.blacklist.postBlacklistsNumbers>[0] = {
		body: { number: 1 },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['blacklist.postBlacklistsNumbers'].riskLevel,
	).toBe('write');
	await expect(
		readonly.blacklist.postBlacklistsNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.blacklist.postBlacklistsNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/blacklists/numbers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('blacklist.postUsersUseridBlacklistsNumbers sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.blacklist.postUsersUseridBlacklistsNumbers
	>[0] = { userId: 1, body: { number: 1 } };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['blacklist.postUsersUseridBlacklistsNumbers']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.blacklist.postUsersUseridBlacklistsNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.blacklist.postUsersUseridBlacklistsNumbers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/blacklists/numbers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('callbacks.postCallback sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.callbacks.postCallback>[0] = {
		body: { to_number: 1, device: 'ALL' },
	};
	const expected = { call_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['callbacks.postCallback'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.callbacks.postCallback(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.callbacks.postCallback(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/callback',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('callbacks.postIvrsIvridCallback sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.callbacks.postIvrsIvridCallback>[0] = {
		ivrId: 1,
		body: { from_number: 1 },
	};
	const expected = { call_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['callbacks.postIvrsIvridCallback'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.callbacks.postIvrsIvridCallback(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.callbacks.postIvrsIvridCallback(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/ivrs/1/callback',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.archiveCallLogs sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.archiveCallLogs>[0] = {
		body: { channel_ids: ['channels_1'], archive_cdr: false },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['calls.archiveCallLogs'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.calls.archiveCallLogs(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.archiveCallLogs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/log',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.deleteCallsCallid sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.deleteCallsCallid>[0] = {
		callId: 'callid_1',
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['calls.deleteCallsCallid'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.calls.deleteCallsCallid(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.deleteCallsCallid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls/callid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('calls.deleteCallsCallidChannelsChannelid sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.calls.deleteCallsCallidChannelsChannelid
	>[0] = { callId: 'callid_1', channelId: 'channelid_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['calls.deleteCallsCallidChannelsChannelid'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.calls.deleteCallsCallidChannelsChannelid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.deleteCallsCallidChannelsChannelid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls/callid_1/channels/channelid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('calls.getCalls sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.getCalls>[0] = {
		expand: ['summary', 'transcription'],
	};
	const expected = { user_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['calls.getCalls'].riskLevel).toBe('read');
	expect(await api.calls.getCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ expand: ['summary', 'transcription'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('calls.getCallsCallid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.getCallsCallid>[0] = {
		callId: 'callid_1',
	};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['calls.getCallsCallid'].riskLevel).toBe('read');
	expect(await api.calls.getCallsCallid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls/callid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('calls.getCallsCallidSurveys sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.getCallsCallidSurveys>[0] = {
		callId: 'callid_1',
	};
	const expected = { total_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['calls.getCallsCallidSurveys'].riskLevel).toBe(
		'read',
	);
	expect(await api.calls.getCallsCallidSurveys(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls/callid_1/surveys',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('calls.postCalls sends POST with read permissions', async () => {
	const args: Parameters<typeof api.calls.postCalls>[0] = {
		body: { filter: 'ALL' },
	};
	const expected = { user_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['calls.postCalls'].riskLevel).toBe('read');
	expect(await api.calls.postCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.postCallsCurrent sends POST with read permissions', async () => {
	const args: Parameters<typeof api.calls.postCallsCurrent>[0] = {
		body: { status: ['ANSWERED'] },
	};
	const expected = { user_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['calls.postCallsCurrent'].riskLevel).toBe('read');
	expect(await api.calls.postCallsCurrent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/calls/current',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.deleteCampaignsCallCampaignscalllistuuidGroups sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.deleteCampaignsCallCampaignscalllistuuidGroups
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { groups_deleted_from_queue: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.deleteCampaignsCallCampaignscalllistuuidGroups'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.deleteCampaignsCallCampaignscalllistuuidGroups(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.deleteCampaignsCallCampaignscalllistuuidGroups(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/groups',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1', to_numbers: [1] };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ to_numbers: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1', name: 'Example' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns(
			args,
		),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers/columns',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ name: ['Example'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.deleteCampaignsCallCampaignscalllistuuidTags sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.deleteCampaignsCallCampaignscalllistuuidTags
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.deleteCampaignsCallCampaignscalllistuuidTags'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.deleteCampaignsCallCampaignscalllistuuidTags(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.deleteCampaignsCallCampaignscalllistuuidTags(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/tags',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1', tagID: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/tags/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.deleteCampaignsCallCampaignscalllistuuidUsers sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.deleteCampaignsCallCampaignscalllistuuidUsers
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { Users_deleted_from_queue: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.deleteCampaignsCallCampaignscalllistuuidUsers'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.deleteCampaignsCallCampaignscalllistuuidUsers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.deleteCampaignsCallCampaignscalllistuuidUsers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/users',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCall sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.getCampaignsCall>[0] = {};
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['campaigns.getCampaignsCall'].riskLevel).toBe(
		'read',
	);
	expect(await api.campaigns.getCampaignsCall(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCallCampaignscalllistuuid sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.getCampaignsCallCampaignscalllistuuid
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['campaigns.getCampaignsCallCampaignscalllistuuid']
			.riskLevel,
	).toBe('read');
	expect(
		await api.campaigns.getCampaignsCallCampaignscalllistuuid(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCallCampaignscalllistuuidGroups sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.getCampaignsCallCampaignscalllistuuidGroups
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.getCampaignsCallCampaignscalllistuuidGroups'
		].riskLevel,
	).toBe('read');
	expect(
		await api.campaigns.getCampaignsCallCampaignscalllistuuidGroups(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCallCampaignscalllistuuidLogs sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.getCampaignsCallCampaignscalllistuuidLogs
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['campaigns.getCampaignsCallCampaignscalllistuuidLogs']
			.riskLevel,
	).toBe('read');
	expect(
		await api.campaigns.getCampaignsCallCampaignscalllistuuidLogs(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/logs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCallCampaignscalllistuuidNumbers sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.getCampaignsCallCampaignscalllistuuidNumbers
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.getCampaignsCallCampaignscalllistuuidNumbers'
		].riskLevel,
	).toBe('read');
	expect(
		await api.campaigns.getCampaignsCallCampaignscalllistuuidNumbers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCallCampaignscalllistuuidUsers sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.getCampaignsCallCampaignscalllistuuidUsers
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['campaigns.getCampaignsCallCampaignscalllistuuidUsers']
			.riskLevel,
	).toBe('read');
	expect(
		await api.campaigns.getCampaignsCallCampaignscalllistuuidUsers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/users',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.getCampaignsCallUser sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.getCampaignsCallUser>[0] = {};
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['campaigns.getCampaignsCallUser'].riskLevel).toBe(
		'read',
	);
	expect(await api.campaigns.getCampaignsCallUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/user',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		newMaxRetry: 'newmaxretry_1',
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry(
			args,
		),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/maxretry/newmaxretry_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		newname: 'newname_1',
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/name/newname_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidNumbers sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbers
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { to_numbers: [{ to_number: 1 }] },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidNumbers'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { old_name: 'old_name_1', new_name: 'new_name_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename(
			args,
		),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers/columns/rename',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { column1: { name: 'Example' } },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch(
			args,
		),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers/columns/switch',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidStart sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidStart
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { start_date: 'start_date_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidStart'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidStart(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidStart(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/start',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { start_date: 'start_date_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/start/edit',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.patchCampaignsCallCampaignscalllistuuidStop sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.patchCampaignsCallCampaignscalllistuuidStop
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.patchCampaignsCallCampaignscalllistuuidStop'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.patchCampaignsCallCampaignscalllistuuidStop(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.patchCampaignsCallCampaignscalllistuuidStop(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/stop',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.postCampaignsCallCampaignscalllistuuidGroups sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.postCampaignsCallCampaignscalllistuuidGroups
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { to_groups: [1] },
	};
	const expected = { groups_added_in_queue: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.postCampaignsCallCampaignscalllistuuidGroups'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.postCampaignsCallCampaignscalllistuuidGroups(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.postCampaignsCallCampaignscalllistuuidGroups(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/groups',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.postCampaignsCallCampaignscalllistuuidNumbers sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.postCampaignsCallCampaignscalllistuuidNumbers
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { to_numbers: [{ to_number: 1 }] },
	};
	const expected = { numbers_added_in_queue: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.postCampaignsCallCampaignscalllistuuidNumbers'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.postCampaignsCallCampaignscalllistuuidNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.postCampaignsCallCampaignscalllistuuidNumbers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { name: 'Example' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns(
			args,
		),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/numbers/columns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.postCampaignsCallCampaignscalllistuuidReset sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.postCampaignsCallCampaignscalllistuuidReset
	>[0] = { campaignscalllistuuid: 'campaignscalllistuuid_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.postCampaignsCallCampaignscalllistuuidReset'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.postCampaignsCallCampaignscalllistuuidReset(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.postCampaignsCallCampaignscalllistuuidReset(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/reset',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('campaigns.postCampaignsCallCampaignscalllistuuidUsers sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.postCampaignsCallCampaignscalllistuuidUsers
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { to_Users: [1] },
	};
	const expected = { Users_added_in_queue: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.postCampaignsCallCampaignscalllistuuidUsers'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.postCampaignsCallCampaignscalllistuuidUsers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.postCampaignsCallCampaignscalllistuuidUsers(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/users',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.putCampaignsCallCampaignscalllistuuidScript sends PUT with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.putCampaignsCallCampaignscalllistuuidScript
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { script_uuid: 'script_uuid_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'campaigns.putCampaignsCallCampaignscalllistuuidScript'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.putCampaignsCallCampaignscalllistuuidScript(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.putCampaignsCallCampaignscalllistuuidScript(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/script',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.putCampaignsCallCampaignscalllistuuidTags sends PUT with destructive permissions', async () => {
	const args: Parameters<
		typeof api.campaigns.putCampaignsCallCampaignscalllistuuidTags
	>[0] = {
		campaignscalllistuuid: 'campaignscalllistuuid_1',
		body: { tags: [1] },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['campaigns.putCampaignsCallCampaignscalllistuuidTags']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.campaigns.putCampaignsCallCampaignscalllistuuidTags(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.campaigns.putCampaignsCallCampaignscalllistuuidTags(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/campaigns/call/campaignscalllistuuid_1/tags',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.postChannelsChannelidEventsDtmf sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.channels.postChannelsChannelidEventsDtmf
	>[0] = { channelId: 'channelid_1', body: { dtmf: 'dtmf_1' } };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['channels.postChannelsChannelidEventsDtmf'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.postChannelsChannelidEventsDtmf(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.postChannelsChannelidEventsDtmf(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/channels/channelid_1/events/dtmf',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.postChannelsChannelidEventsHangup sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.channels.postChannelsChannelidEventsHangup
	>[0] = { channelId: 'channelid_1' };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['channels.postChannelsChannelidEventsHangup']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.postChannelsChannelidEventsHangup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.postChannelsChannelidEventsHangup(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/channels/channelid_1/events/hangup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('channels.postChannelsChannelidEventsHoldToggle sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.channels.postChannelsChannelidEventsHoldToggle
	>[0] = { channelId: 'channelid_1' };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['channels.postChannelsChannelidEventsHoldToggle']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.channels.postChannelsChannelidEventsHoldToggle(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.channels.postChannelsChannelidEventsHoldToggle(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/channels/channelid_1/events/hold/toggle',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('channels.postChannelsChannelidEventsMuteToggle sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.channels.postChannelsChannelidEventsMuteToggle
	>[0] = { channelId: 'channelid_1' };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['channels.postChannelsChannelidEventsMuteToggle']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.channels.postChannelsChannelidEventsMuteToggle(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.channels.postChannelsChannelidEventsMuteToggle(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/channels/channelid_1/events/mute/toggle',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('channels.postChannelsChannelidEventsRecordToggle sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.channels.postChannelsChannelidEventsRecordToggle
	>[0] = { channelId: 'channelid_1' };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['channels.postChannelsChannelidEventsRecordToggle']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.postChannelsChannelidEventsRecordToggle(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.channels.postChannelsChannelidEventsRecordToggle(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/channels/channelid_1/events/record/toggle',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('channels.postChannelsChannelidEventsTransfer sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.channels.postChannelsChannelidEventsTransfer
	>[0] = { channelId: 'channelid_1', body: { phone_number: 1 } };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['channels.postChannelsChannelidEventsTransfer']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.postChannelsChannelidEventsTransfer(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.postChannelsChannelidEventsTransfer(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/channels/channelid_1/events/transfer',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('conferences.getConferences sends GET with read permissions', async () => {
	const args: Parameters<typeof api.conferences.getConferences>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['conferences.getConferences'].riskLevel).toBe(
		'read',
	);
	expect(await api.conferences.getConferences(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conferences',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conferences.getConferencesConferenceid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.conferences.getConferencesConferenceid>[0] =
		{ conferenceId: 1 };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['conferences.getConferencesConferenceid'].riskLevel,
	).toBe('read');
	expect(await api.conferences.getConferencesConferenceid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conferences/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conferences.patchConferencesConferenceidPincodePincodeid sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.conferences.patchConferencesConferenceidPincodePincodeid
	>[0] = { conferenceId: 1, pincodeId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'conferences.patchConferencesConferenceidPincodePincodeid'
		].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.conferences.patchConferencesConferenceidPincodePincodeid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.conferences.patchConferencesConferenceidPincodePincodeid(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conferences/1/pincode/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.deleteContactsContactid sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.deleteContactsContactid>[0] = {
		contactId: 1,
	};
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['contacts.deleteContactsContactid'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.contacts.deleteContactsContactid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.deleteContactsContactid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.deleteContactsContactidNumbers sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.contacts.deleteContactsContactidNumbers
	>[0] = { contactId: 1 };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['contacts.deleteContactsContactidNumbers'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.contacts.deleteContactsContactidNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.deleteContactsContactidNumbers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/numbers',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.deleteContactsContactidNumbersNumber sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.contacts.deleteContactsContactidNumbersNumber
	>[0] = { contactId: 1, number: 1 };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['contacts.deleteContactsContactidNumbersNumber']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.contacts.deleteContactsContactidNumbersNumber(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.deleteContactsContactidNumbersNumber(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/numbers/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.getContacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getContacts>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['contacts.getContacts'].riskLevel).toBe('read');
	expect(await api.contacts.getContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.getContactsContactid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getContactsContactid>[0] = {
		contactId: 1,
	};
	const expected = { contact_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['contacts.getContactsContactid'].riskLevel).toBe(
		'read',
	);
	expect(await api.contacts.getContactsContactid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.patchContactsContactidCompanyCompany sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.contacts.patchContactsContactidCompanyCompany
	>[0] = { contactId: 1, company: 'company_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['contacts.patchContactsContactidCompanyCompany']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.contacts.patchContactsContactidCompanyCompany(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.patchContactsContactidCompanyCompany(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/company/company_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.patchContactsContactidFirstnameFirstname sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.contacts.patchContactsContactidFirstnameFirstname
	>[0] = { contactId: 1, firstname: 'firstname_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['contacts.patchContactsContactidFirstnameFirstname']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.contacts.patchContactsContactidFirstnameFirstname(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.contacts.patchContactsContactidFirstnameFirstname(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/firstname/firstname_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.patchContactsContactidLastnameLastname sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.contacts.patchContactsContactidLastnameLastname
	>[0] = { contactId: 1, lastname: 'lastname_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['contacts.patchContactsContactidLastnameLastname']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.contacts.patchContactsContactidLastnameLastname(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.contacts.patchContactsContactidLastnameLastname(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/lastname/lastname_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.patchContactsContactidSharedToggle sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.contacts.patchContactsContactidSharedToggle
	>[0] = { contactId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['contacts.patchContactsContactidSharedToggle']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.contacts.patchContactsContactidSharedToggle(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.patchContactsContactidSharedToggle(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/shared/toggle',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.postContacts sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.postContacts>[0] = {
		body: { pagination: 'pagination_1' },
	};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['contacts.postContacts'].riskLevel).toBe('write');
	await expect(readonly.contacts.postContacts(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.postContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.postContactsContactidNumbers sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.postContactsContactidNumbers>[0] =
		{ contactId: 1, body: [{ number: 1 }] };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['contacts.postContactsContactidNumbers'].riskLevel,
	).toBe('write');
	await expect(
		readonly.contacts.postContactsContactidNumbers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.postContactsContactidNumbers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/numbers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.putContactsContactid sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.contacts.putContactsContactid>[0] = {
		contactId: 1,
		body: { firstname: 'firstname_1' },
	};
	const expected = { firstname: 'firstname_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['contacts.putContactsContactid'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.contacts.putContactsContactid(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.putContactsContactid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.putContactsContactidNumbersNumber sends PUT with write permissions', async () => {
	const args: Parameters<
		typeof api.contacts.putContactsContactidNumbersNumber
	>[0] = { contactId: 1, number: 1, body: { number: 1 } };
	const expected = { status: 201 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		ringoverEndpointMeta['contacts.putContactsContactidNumbersNumber']
			.riskLevel,
	).toBe('write');
	await expect(
		readonly.contacts.putContactsContactidNumbersNumber(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.putContactsContactidNumbersNumber(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/contacts/1/numbers/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('conversations.conversationDeleteArchive sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.conversations.conversationDeleteArchive
	>[0] = { convId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.conversationDeleteArchive'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.conversations.conversationDeleteArchive(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.conversations.conversationDeleteArchive(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/archive',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conversations.conversationPostArchive sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.conversations.conversationPostArchive>[0] =
		{ convId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.conversationPostArchive'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.conversations.conversationPostArchive(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.conversations.conversationPostArchive(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/archive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conversations.conversationSetPurpose sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.conversations.conversationSetPurpose>[0] = {
		convId: 1,
		body: { purpose: 'purpose_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.conversationSetPurpose'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.conversations.conversationSetPurpose(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.conversations.conversationSetPurpose(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/purpose',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('conversations.getConversations sends GET with read permissions', async () => {
	const args: Parameters<typeof api.conversations.getConversations>[0] = {};
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['conversations.getConversations'].riskLevel).toBe(
		'read',
	);
	expect(await api.conversations.getConversations(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conversations.getConversationsConvid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.conversations.getConversationsConvid>[0] = {
		convId: 1,
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.getConversationsConvid'].riskLevel,
	).toBe('read');
	expect(await api.conversations.getConversationsConvid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conversations.getConversationsConvidMembers sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.conversations.getConversationsConvidMembers
	>[0] = { convId: 1 };
	const expected = { conversation_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.getConversationsConvidMembers']
			.riskLevel,
	).toBe('read');
	expect(await api.conversations.getConversationsConvidMembers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/members',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conversations.postConversationsConvidRenameNewname sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.conversations.postConversationsConvidRenameNewname
	>[0] = { convId: 1, newName: 'newname_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.postConversationsConvidRenameNewname']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.conversations.postConversationsConvidRenameNewname(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.conversations.postConversationsConvidRenameNewname(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/rename/newname_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('conversations.postConversationsConvidUnarchive sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.conversations.postConversationsConvidUnarchive
	>[0] = { convId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['conversations.postConversationsConvidUnarchive']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.conversations.postConversationsConvidUnarchive(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.conversations.postConversationsConvidUnarchive(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/unarchive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.deleteEmpowerCalls sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.empower.deleteEmpowerCalls>[0] = {
		body: { call_uuids: ['call_uuids_1'] },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['empower.deleteEmpowerCalls'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.empower.deleteEmpowerCalls(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.empower.deleteEmpowerCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/calls',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('empower.deleteEmpowerFlagFlagidCallCalluuid sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.empower.deleteEmpowerFlagFlagidCallCalluuid
	>[0] = { flag_id: 1, call_uuid: 'call_uuid_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['empower.deleteEmpowerFlagFlagidCallCalluuid']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.empower.deleteEmpowerFlagFlagidCallCalluuid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.empower.deleteEmpowerFlagFlagidCallCalluuid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/flag/1/call/call_uuid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getEmpowerCallCalluuid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.empower.getEmpowerCallCalluuid>[0] = {
		callUUID: 'calluuid_1',
	};
	const expected = { call_uuid: 'call_uuid_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['empower.getEmpowerCallCalluuid'].riskLevel).toBe(
		'read',
	);
	expect(await api.empower.getEmpowerCallCalluuid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/call/calluuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getEmpowerCallCalluuidMoments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.empower.getEmpowerCallCalluuidMoments>[0] =
		{ callUUID: 'calluuid_1' };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['empower.getEmpowerCallCalluuidMoments'].riskLevel,
	).toBe('read');
	expect(await api.empower.getEmpowerCallCalluuidMoments(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/call/calluuid_1/moments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getEmpowerCallCalluuidSummary sends GET with read permissions', async () => {
	const args: Parameters<typeof api.empower.getEmpowerCallCalluuidSummary>[0] =
		{ callUUID: 'calluuid_1' };
	const expected = { summary: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['empower.getEmpowerCallCalluuidSummary'].riskLevel,
	).toBe('read');
	expect(await api.empower.getEmpowerCallCalluuidSummary(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/call/calluuid_1/summary',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getEmpowerCalls sends GET with read permissions', async () => {
	const args: Parameters<typeof api.empower.getEmpowerCalls>[0] = {
		offset: 1,
		limit: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['empower.getEmpowerCalls'].riskLevel).toBe(
		'read',
	);
	expect(await api.empower.getEmpowerCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/calls',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'], limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getEmpowerFlags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.empower.getEmpowerFlags>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['empower.getEmpowerFlags'].riskLevel).toBe(
		'read',
	);
	expect(await api.empower.getEmpowerFlags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/flags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getEmpowerPlatformPlatformnameChannelChannelid sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.empower.getEmpowerPlatformPlatformnameChannelChannelid
	>[0] = { platformName: 'platformname_1', channelID: 1 };
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'empower.getEmpowerPlatformPlatformnameChannelChannelid'
		].riskLevel,
	).toBe('read');
	expect(
		await api.empower.getEmpowerPlatformPlatformnameChannelChannelid(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/platform/platformname_1/channel/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.getSummaryByDateOrUserID sends POST with read permissions', async () => {
	const args: Parameters<typeof api.empower.getSummaryByDateOrUserID>[0] = {
		body: {
			start_date: '2026-01-02T00:00:00Z',
			end_date: '2026-01-02T00:00:00Z',
			user_id: 1,
			limit: 1,
			offset: 1,
		},
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['empower.getSummaryByDateOrUserID'].riskLevel,
	).toBe('read');
	expect(await api.empower.getSummaryByDateOrUserID(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/call',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('empower.postEmpowerAnalytics sends POST with read permissions', async () => {
	const args: Parameters<typeof api.empower.postEmpowerAnalytics>[0] = {
		body: { type: 'type_1' },
	};
	const expected = { charts: {} } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['empower.postEmpowerAnalytics'].riskLevel).toBe(
		'read',
	);
	expect(await readonly.empower.postEmpowerAnalytics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/analytics',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('empower.postEmpowerChat sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.empower.postEmpowerChat>[0] = {
		body: {
			chat_history: [{ role: 'role_1', content: 'Example' }],
			call_id: 'call_1',
			message: 'message_1',
			transcription: ['transcription_1'],
			user_id: 1,
		},
	};
	const expected = { transcription: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['empower.postEmpowerChat'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.empower.postEmpowerChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.empower.postEmpowerChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/chat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('empower.postEmpowerFlagFlagidCallCalluuid sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.empower.postEmpowerFlagFlagidCallCalluuid
	>[0] = { flag_id: 1, call_uuid: 'call_uuid_1' };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['empower.postEmpowerFlagFlagidCallCalluuid'].riskLevel,
	).toBe('write');
	await expect(
		readonly.empower.postEmpowerFlagFlagidCallCalluuid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.empower.postEmpowerFlagFlagidCallCalluuid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/flag/1/call/call_uuid_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('empower.postEmpowerLogsCalls sends POST with read permissions', async () => {
	const args: Parameters<typeof api.empower.postEmpowerLogsCalls>[0] = {
		body: { number: 1 },
	};
	const expected = { total_calls: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['empower.postEmpowerLogsCalls'].riskLevel).toBe(
		'read',
	);
	expect(await api.empower.postEmpowerLogsCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/empower/logs/calls',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('groups.deleteGroupsGroupidUsers sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.groups.deleteGroupsGroupidUsers>[0] = {
		groupId: 1,
		body: [1],
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['groups.deleteGroupsGroupidUsers'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.groups.deleteGroupsGroupidUsers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.deleteGroupsGroupidUsers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/groups/1/users',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('groups.getGroups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.getGroups>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['groups.getGroups'].riskLevel).toBe('read');
	expect(await api.groups.getGroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('groups.getGroupsGroupid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.getGroupsGroupid>[0] = {
		groupId: 1,
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['groups.getGroupsGroupid'].riskLevel).toBe(
		'read',
	);
	expect(await api.groups.getGroupsGroupid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/groups/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('groups.patchGroupsGroupidIsjumperToggle sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.groups.patchGroupsGroupidIsjumperToggle
	>[0] = { groupId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['groups.patchGroupsGroupidIsjumperToggle'].riskLevel,
	).toBe('write');
	await expect(
		readonly.groups.patchGroupsGroupidIsjumperToggle(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.patchGroupsGroupidIsjumperToggle(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/groups/1/isjumper/toggle',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('groups.patchGroupsGroupidUsersUseridRingDurationRingduration sends PATCH with write permissions', async () => {
	const args: Parameters<
		typeof api.groups.patchGroupsGroupidUsersUseridRingDurationRingduration
	>[0] = { groupId: 1, userId: 1, ringDuration: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta[
			'groups.patchGroupsGroupidUsersUseridRingDurationRingduration'
		].riskLevel,
	).toBe('write');
	await expect(
		readonly.groups.patchGroupsGroupidUsersUseridRingDurationRingduration(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(
		await api.groups.patchGroupsGroupidUsersUseridRingDurationRingduration(
			args,
		),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/groups/1/users/1/ring_duration/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('groups.postGroupsGroupidUsers sends POST with write permissions', async () => {
	const args: Parameters<typeof api.groups.postGroupsGroupidUsers>[0] = {
		groupId: 1,
		body: [1],
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['groups.postGroupsGroupidUsers'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.groups.postGroupsGroupidUsers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.postGroupsGroupidUsers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/groups/1/users',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('ivrs.getIvrs sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ivrs.getIvrs>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['ivrs.getIvrs'].riskLevel).toBe('read');
	expect(await api.ivrs.getIvrs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/ivrs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('ivrs.getIvrsIvrid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ivrs.getIvrsIvrid>[0] = { ivrId: 1 };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['ivrs.getIvrsIvrid'].riskLevel).toBe('read');
	expect(await api.ivrs.getIvrsIvrid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/ivrs/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('ivrs.getIvrsIvridScenarios sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ivrs.getIvrsIvridScenarios>[0] = {
		ivrId: 1,
	};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['ivrs.getIvrsIvridScenarios'].riskLevel).toBe(
		'read',
	);
	expect(await api.ivrs.getIvrsIvridScenarios(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/ivrs/1/scenarios',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('ivrs.getIvrsIvridScenariosScenarioid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ivrs.getIvrsIvridScenariosScenarioid>[0] = {
		ivrId: 1,
		scenarioId: 1,
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['ivrs.getIvrsIvridScenariosScenarioid'].riskLevel,
	).toBe('read');
	expect(await api.ivrs.getIvrsIvridScenariosScenarioid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/ivrs/1/scenarios/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('ivrs.getScenarios sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ivrs.getScenarios>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['ivrs.getScenarios'].riskLevel).toBe('read');
	expect(await api.ivrs.getScenarios(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/scenarios',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('ivrs.getScenariosScenarioid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ivrs.getScenariosScenarioid>[0] = {
		scenarioId: 1,
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['ivrs.getScenariosScenarioid'].riskLevel).toBe(
		'read',
	);
	expect(await api.ivrs.getScenariosScenarioid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/scenarios/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('meets.createMeet sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.meets.createMeet>[0] = {
		body: { type: 'instant' },
	};
	const expected = { type: 'instant' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(ringoverEndpointMeta['meets.createMeet'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.meets.createMeet(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.meets.createMeet(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('meets.getMeetSession sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meets.getMeetSession>[0] = {
		event_sync_uuid: 'event_sync_uuid_1',
	};
	const expected = { event_sync_uuid: 'event_sync_uuid_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['meets.getMeetSession'].riskLevel).toBe('read');
	expect(await api.meets.getMeetSession(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets/sessions/event_sync_uuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('meets.listMeetCalendar sends POST with read permissions', async () => {
	const args: Parameters<typeof api.meets.listMeetCalendar>[0] = {
		body: { statuses: ['past'] },
	};
	const expected = { list: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['meets.listMeetCalendar'].riskLevel).toBe('read');
	expect(await api.meets.listMeetCalendar(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets/calendar',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('meets.listMeetEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meets.listMeetEvents>[0] = {
		offset: 1,
		limit: 1,
	};
	const expected = { list: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['meets.listMeetEvents'].riskLevel).toBe('read');
	expect(await api.meets.listMeetEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'], limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('meets.listMeetParticipants sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meets.listMeetParticipants>[0] = {
		event_uuid: 'event_uuid_1',
	};
	const expected = { participants: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['meets.listMeetParticipants'].riskLevel).toBe(
		'read',
	);
	expect(await api.meets.listMeetParticipants(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets/participants',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ event_uuid: ['event_uuid_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('meets.listMeetSessions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meets.listMeetSessions>[0] = {
		event_uuid: 'event_uuid_1',
	};
	const expected = { list: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['meets.listMeetSessions'].riskLevel).toBe('read');
	expect(await api.meets.listMeetSessions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets/event_uuid_1/sessions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('meets.listMeetsToday sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meets.listMeetsToday>[0] = {};
	const expected = { list: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['meets.listMeetsToday'].riskLevel).toBe('read');
	expect(await api.meets.listMeetsToday(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/meets/today',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('messages.conversationDeleteMessageArchive sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.messages.conversationDeleteMessageArchive
	>[0] = { convId: 1, messageId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['messages.conversationDeleteMessageArchive'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.messages.conversationDeleteMessageArchive(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.conversationDeleteMessageArchive(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/messages/1/archive',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('messages.conversationMessageUnarchive sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.conversationMessageUnarchive>[0] =
		{ convId: 1, messageId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['messages.conversationMessageUnarchive'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.messages.conversationMessageUnarchive(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.conversationMessageUnarchive(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/messages/1/unarchive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('messages.conversationPostMessageArchive sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.messages.conversationPostMessageArchive
	>[0] = { convId: 1, messageId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['messages.conversationPostMessageArchive'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.messages.conversationPostMessageArchive(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.conversationPostMessageArchive(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/messages/1/archive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('messages.getConversationsConvidMessages sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.messages.getConversationsConvidMessages
	>[0] = { convId: 1 };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['messages.getConversationsConvidMessages'].riskLevel,
	).toBe('read');
	expect(await api.messages.getConversationsConvidMessages(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/conversations/1/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.getNumbers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.getNumbers>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['numbers.getNumbers'].riskLevel).toBe('read');
	expect(await api.numbers.getNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.getNumbersNumber sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.getNumbersNumber>[0] = {
		number: 1,
	};
	const expected = { number: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['numbers.getNumbersNumber'].riskLevel).toBe(
		'read',
	);
	expect(await api.numbers.getNumbersNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/numbers/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.patchNumbersNumber sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.patchNumbersNumber>[0] = {
		number: 1,
		body: { user_id: 1 },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['numbers.patchNumbersNumber'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.numbers.patchNumbersNumber(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.patchNumbersNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/numbers/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('presences.getPresences sends GET with read permissions', async () => {
	const args: Parameters<typeof api.presences.getPresences>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['presences.getPresences'].riskLevel).toBe('read');
	expect(await api.presences.getPresences(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/presences',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('presences.getUsersUseridPresences sends GET with read permissions', async () => {
	const args: Parameters<typeof api.presences.getUsersUseridPresences>[0] = {
		userId: 1,
	};
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['presences.getUsersUseridPresences'].riskLevel,
	).toBe('read');
	expect(await api.presences.getUsersUseridPresences(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/presences',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('profiles.getProfiles sends GET with read permissions', async () => {
	const args: Parameters<typeof api.profiles.getProfiles>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['profiles.getProfiles'].riskLevel).toBe('read');
	expect(await api.profiles.getProfiles(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/profiles',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('profiles.getProfilesProfileid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.profiles.getProfilesProfileid>[0] = {
		profileId: 1,
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['profiles.getProfilesProfileid'].riskLevel).toBe(
		'read',
	);
	expect(await api.profiles.getProfilesProfileid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/profiles/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('sms.postPushSms sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.postPushSms>[0] = {
		body: {
			from_number: 'from_number_1',
			to_number: 'to_number_1',
			content: 'Example',
		},
	};
	const expected = { message_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 202 }));
	expect(ringoverEndpointMeta['sms.postPushSms'].riskLevel).toBe('destructive');
	await expect(readonly.sms.postPushSms(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.postPushSms(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/push/sms',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.postPushSmsV1 sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.postPushSmsV1>[0] = {
		body: {
			from_alphanum: 'from_alphanum_1',
			to_number: 1,
			content: 'Example',
		},
	};
	const expected = { mdr_uuid: 'mdr_uuid_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['sms.postPushSmsV1'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.postPushSmsV1(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.postPushSmsV1(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/push/sms/v1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.postSmsOptIn sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.postSmsOptIn>[0] = {
		body: { phone_number: '+12025550123' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['sms.postSmsOptIn'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.postSmsOptIn(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.postSmsOptIn(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/sms/opt-in',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.postSmsOptOut sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.postSmsOptOut>[0] = {
		body: { phone_number: '+12025550123' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['sms.postSmsOptOut'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.postSmsOptOut(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.postSmsOptOut(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/sms/opt-out',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('snoozes.getSnoozes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.snoozes.getSnoozes>[0] = {};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['snoozes.getSnoozes'].riskLevel).toBe('read');
	expect(await api.snoozes.getSnoozes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/snoozes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('tags.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tags.getTags>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['tags.getTags'].riskLevel).toBe('read');
	expect(await api.tags.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('tags.getTagsTagid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tags.getTagsTagid>[0] = { tagId: 1 };
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['tags.getTagsTagid'].riskLevel).toBe('read');
	expect(await api.tags.getTagsTagid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/tags/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('tags.postTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tags.postTags>[0] = {
		body: { name: 'Example' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['tags.postTags'].riskLevel).toBe('write');
	await expect(readonly.tags.postTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tags.postTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/tags',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('task.postPublicTasksTeam sends POST with read permissions', async () => {
	const args: Parameters<typeof api.task.postPublicTasksTeam>[0] = {
		body: { status: ['status_1'] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['task.postPublicTasksTeam'].riskLevel).toBe(
		'read',
	);
	expect(await api.task.postPublicTasksTeam(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/tasks/team',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('task.postPublicTasksTeamCreateBatch sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.task.postPublicTasksTeamCreateBatch>[0] = {
		body: {
			type: 'CALL',
			status: 'IN_PROGRESS',
			scheduled_date: '2026-01-02T00:00:00Z',
			numbers: ['numbers_1'],
		},
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['task.postPublicTasksTeamCreateBatch'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.task.postPublicTasksTeamCreateBatch(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.task.postPublicTasksTeamCreateBatch(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/tasks/team/create_batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('teams.getTeamPlansData sends GET with read permissions', async () => {
	const args: Parameters<typeof api.teams.getTeamPlansData>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['teams.getTeamPlansData'].riskLevel).toBe('read');
	expect(await api.teams.getTeamPlansData(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/teams/plans_data',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('teams.getTeams sends GET with read permissions', async () => {
	const args: Parameters<typeof api.teams.getTeams>[0] = {};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['teams.getTeams'].riskLevel).toBe('read');
	expect(await api.teams.getTeams(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/teams',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('transcriptions.getTranscriptions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.transcriptions.getTranscriptions>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['transcriptions.getTranscriptions'].riskLevel,
	).toBe('read');
	expect(await api.transcriptions.getTranscriptions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/transcriptions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('transcriptions.getTranscriptionsCallid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.transcriptions.getTranscriptionsCallid>[0] =
		{ callId: 'callid_1' };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['transcriptions.getTranscriptionsCallid'].riskLevel,
	).toBe('read');
	expect(await api.transcriptions.getTranscriptionsCallid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/transcriptions/callid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.deleteUsersUserid sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.users.deleteUsersUserid>[0] = { userId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['users.deleteUsersUserid'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.deleteUsersUserid(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.deleteUsersUserid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.getUsers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUsers>[0] = {};
	const expected = { list_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['users.getUsers'].riskLevel).toBe('read');
	expect(await api.users.getUsers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.getUsersUserid sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUsersUserid>[0] = { userId: 1 };
	const expected = { user_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['users.getUsersUserid'].riskLevel).toBe('read');
	expect(await api.users.getUsersUserid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.getUsersUseridPlannings sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUsersUseridPlannings>[0] = {
		userId: 1,
	};
	const expected = { team_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['users.getUsersUseridPlannings'].riskLevel).toBe(
		'read',
	);
	expect(await api.users.getUsersUseridPlannings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/plannings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.getUsersUseridSnoozeLog sends GET with read permissions', async () => {
	const args: Parameters<typeof api.users.getUsersUseridSnoozeLog>[0] = {
		userId: 1,
	};
	const expected = { user_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['users.getUsersUseridSnoozeLog'].riskLevel).toBe(
		'read',
	);
	expect(await api.users.getUsersUseridSnoozeLog(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/snooze/log',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.inviteUser sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.users.inviteUser>[0] = {
		body: { invited_by: 1 },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['users.inviteUser'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.users.inviteUser(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.inviteUser(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/invite',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('users.postUsersUseridProfilesProfileid sends POST with write permissions', async () => {
	const args: Parameters<typeof api.users.postUsersUseridProfilesProfileid>[0] =
		{ userId: 1, profileId: 1 };
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['users.postUsersUseridProfilesProfileid'].riskLevel,
	).toBe('write');
	await expect(
		readonly.users.postUsersUseridProfilesProfileid(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.postUsersUseridProfilesProfileid(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/profiles/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('users.putUsersUseridPlannings sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.users.putUsersUseridPlannings>[0] = {
		userId: 1,
		body: [{ day: 1 }],
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['users.putUsersUseridPlannings'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.users.putUsersUseridPlannings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.putUsersUseridPlannings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/plannings',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('users.putUsersUseridPlanningsDay sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.users.putUsersUseridPlanningsDay>[0] = {
		userId: 1,
		day: 'monday',
		body: [{ start: 1 }],
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['users.putUsersUseridPlanningsDay'].riskLevel,
	).toBe('write');
	await expect(
		readonly.users.putUsersUseridPlanningsDay(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.putUsersUseridPlanningsDay(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/plannings/monday',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('users.putUsersUseridSnooze sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.users.putUsersUseridSnooze>[0] = {
		userId: 1,
		body: { name: 'Example' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['users.putUsersUseridSnooze'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.users.putUsersUseridSnooze(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.users.putUsersUseridSnooze(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/users/1/snooze',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.createWhatsappTemplate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.createWhatsappTemplate>[0] = {
		body: { name: 'Example', account_uuid: 'account_uuid_1' },
	};
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['whatsapp.createWhatsappTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.createWhatsappTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.createWhatsappTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteWhatsappTemplate sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteWhatsappTemplate>[0] = {
		template_uuid: 'template_uuid_1',
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		ringoverEndpointMeta['whatsapp.deleteWhatsappTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.deleteWhatsappTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteWhatsappTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/templates/template_uuid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getWhatsappAccounts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getWhatsappAccounts>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['whatsapp.getWhatsappAccounts'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getWhatsappAccounts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/accounts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getWhatsappConversations sends POST with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getWhatsappConversations>[0] = {
		body: { limit_count: 1 },
	};
	const expected = { limit_offset_setted: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['whatsapp.getWhatsappConversations'].riskLevel,
	).toBe('read');
	expect(await api.whatsapp.getWhatsappConversations(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/conversations',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.getWhatsappMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getWhatsappMessages>[0] = {
		conversation_uuid: 'conversation_uuid_1',
	};
	const expected = { total_messages_count: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['whatsapp.getWhatsappMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getWhatsappMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/conversations/conversation_uuid_1/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getWhatsappTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getWhatsappTemplates>[0] = {
		account_uuid: 'account_uuid_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['whatsapp.getWhatsappTemplates'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getWhatsappTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/account_uuid_1/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.putWhatsappTemplate sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.putWhatsappTemplate>[0] = {
		template_uuid: 'template_uuid_1',
		body: { category: 'MARKETING', components: [{ type: 'HEADER' }] },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['whatsapp.putWhatsappTemplate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.putWhatsappTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.putWhatsappTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/templates/template_uuid_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendWhatsappMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendWhatsappMessage>[0] = {
		body: { conversation_uuid: 'conversation_uuid_1', data: 'data_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['whatsapp.sendWhatsappMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendWhatsappMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendWhatsappMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendWhatsappTemplate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendWhatsappTemplate>[0] = {
		body: { template_uuid: 'template_uuid_1', external_number: 1 },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(ringoverEndpointMeta['whatsapp.sendWhatsappTemplate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendWhatsappTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendWhatsappTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/whatsapp/templates/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.createWorkflowCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.createWorkflowCampaign>[0] = {
		body: {
			name: 'Example',
			template_uuid: 'template_uuid_1',
			version_uuid: 'version_uuid_1',
		},
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		ringoverEndpointMeta['workflow.createWorkflowCampaign'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workflow.createWorkflowCampaign(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.createWorkflowCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.createWorkflowTemplate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.createWorkflowTemplate>[0] = {
		body: { name: 'Example' },
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		ringoverEndpointMeta['workflow.createWorkflowTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workflow.createWorkflowTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.createWorkflowTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.deleteWorkflowCampaign sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.deleteWorkflowCampaign>[0] = {
		campaign_uuid: 'campaign_uuid_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		ringoverEndpointMeta['workflow.deleteWorkflowCampaign'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workflow.deleteWorkflowCampaign(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.deleteWorkflowCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.editWorkflowTemplateDraft sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.editWorkflowTemplateDraft>[0] = {
		template_uuid: 'template_uuid_1',
		body: {
			graph: {
				entry_node_id: 'entry_node_1',
				nodes: [{ id: 'example_1', type: 'CALL' }],
				edges: [
					{
						id: 'example_1',
						from: '+12025550123',
						to: '+12025550123',
						trigger: { type: 'DELAY_ELAPSED' },
					},
				],
			},
		},
	};
	const expected = { uuid: 'uuid_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['workflow.editWorkflowTemplateDraft'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workflow.editWorkflowTemplateDraft(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.editWorkflowTemplateDraft(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/templates/template_uuid_1/draft',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.getWorkflowCampaign sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflow.getWorkflowCampaign>[0] = {
		campaign_uuid: 'campaign_uuid_1',
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.getWorkflowCampaign'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflow.getWorkflowCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.getWorkflowLead sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflow.getWorkflowLead>[0] = {
		lead_uuid: 'lead_uuid_1',
	};
	const expected = { status: 'PENDING' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.getWorkflowLead'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflow.getWorkflowLead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/leads/lead_uuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.getWorkflowTemplate sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflow.getWorkflowTemplate>[0] = {
		template_uuid: 'template_uuid_1',
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.getWorkflowTemplate'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflow.getWorkflowTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/templates/template_uuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.importWorkflowLeads sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.importWorkflowLeads>[0] = {
		campaign_uuid: 'campaign_uuid_1',
		body: { leads: [{ phone_number: '+12025550123' }] },
	};
	const expected = { summary: { created: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.importWorkflowLeads'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workflow.importWorkflowLeads(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.importWorkflowLeads(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1/leads',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.listWorkflowCampaignSettingChanges sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.workflow.listWorkflowCampaignSettingChanges
	>[0] = { campaign_uuid: 'campaign_uuid_1', limit: 1 };
	const expected = { items: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['workflow.listWorkflowCampaignSettingChanges']
			.riskLevel,
	).toBe('read');
	expect(await api.workflow.listWorkflowCampaignSettingChanges(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1/setting-changes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.listWorkflowCampaigns sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflow.listWorkflowCampaigns>[0] = {
		limit: 1,
	};
	const expected = { items: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.listWorkflowCampaigns'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflow.listWorkflowCampaigns(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.listWorkflowLeads sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflow.listWorkflowLeads>[0] = {
		campaign_uuid: 'campaign_uuid_1',
		limit: 1,
	};
	const expected = { items: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.listWorkflowLeads'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflow.listWorkflowLeads(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1/leads',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.listWorkflowTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflow.listWorkflowTemplates>[0] = {
		limit: 1,
	};
	const expected = { items: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.listWorkflowTemplates'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflow.listWorkflowTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.patchWorkflowCampaign sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.patchWorkflowCampaign>[0] = {
		campaign_uuid: 'campaign_uuid_1',
		body: { name: 'Example' },
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.patchWorkflowCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workflow.patchWorkflowCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.patchWorkflowCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.patchWorkflowTemplate sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.patchWorkflowTemplate>[0] = {
		template_uuid: 'template_uuid_1',
		body: { name: 'Example' },
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(ringoverEndpointMeta['workflow.patchWorkflowTemplate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workflow.patchWorkflowTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.patchWorkflowTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/templates/template_uuid_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflow.publishWorkflowTemplate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.publishWorkflowTemplate>[0] = {
		template_uuid: 'template_uuid_1',
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['workflow.publishWorkflowTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workflow.publishWorkflowTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.publishWorkflowTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/templates/template_uuid_1/publish',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('workflow.setWorkflowCampaignStatus sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.workflow.setWorkflowCampaignStatus>[0] = {
		campaign_uuid: 'campaign_uuid_1',
		body: { status: 'STARTED' },
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		ringoverEndpointMeta['workflow.setWorkflowCampaignStatus'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workflow.setWorkflowCampaignStatus(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflow.setWorkflowCampaignStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://public-api.ringover.com/v2/workflow/campaigns/campaign_uuid_1/status',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});

it('distinguishes documented 204 call searches from an empty 200', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null));
	expect(await api.calls.getCalls({})).toEqual({ status: 204 });
	await expect(api.calls.getCalls({})).rejects.toThrow(/response/);
});
it('does not echo arbitrary template variable names in input errors', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		Reflect.apply(api.whatsapp.sendWhatsappTemplate, undefined, [
			{
				body: {
					template_uuid: 'fixture',
					external_number: 1,
					variables: { privateKey: 5 },
				},
			},
		]),
	).rejects.toThrow(/^Invalid Ringover whatsapp.sendWhatsappTemplate input$/);
	expect(wire).not.toHaveBeenCalled();
});

it('accepts transcripts from callers without a saved contact', async () => {
	const records = [{ id: 42, contact: null }];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(records));
	expect(await api.transcriptions.getTranscriptions({})).toEqual(records);
});

it('accepts a no-content campaign lookup', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(
		await api.campaigns.getCampaignsCallCampaignscalllistuuid({
			campaignscalllistuuid: 'campaign_1',
		}),
	).toEqual({ status: 201 });
});
