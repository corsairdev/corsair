import { createCorsair } from 'corsair/core';
import { blooioEndpointMeta } from './endpoints';
import { blooio } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [blooio({ key, permissions: { mode: 'open' } })],
}).blooio.api;
const readonly = createCorsair({
	plugins: [blooio({ key, permissions: { mode: 'readonly' } })],
}).blooio.api;
it('account.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.get>[0] = {};
	const expected = { data: { id: 'item_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['account.get'].riskLevel).toBe('read');
	expect(await api.account.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/me');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.getContactCard sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.getContactCard>[0] = {
		number: '+12025550123',
	};
	const expected = { data: { id: 'item_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['account.getContactCard'].riskLevel).toBe('read');
	expect(await api.account.getContactCard(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/me/numbers/%2B12025550123/contact-card',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.getPriority sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.getPriority>[0] = {};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['account.getPriority'].riskLevel).toBe('read');
	expect(await api.account.getPriority(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/me/priority',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.listNumbers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.listNumbers>[0] = {};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['account.listNumbers'].riskLevel).toBe('read');
	expect(await api.account.listNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/me/numbers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.requestCallForwarding sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.account.requestCallForwarding>[0] = {
		number: '+12025550123',
		body: { forward_to: '+12025550123' },
	};
	const expected = { data: { status: 'open' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['account.requestCallForwarding'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.account.requestCallForwarding(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.account.requestCallForwarding(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/me/numbers/%2B12025550123/call-forwarding',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('account.updateContactCard sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.account.updateContactCard>[0] = {
		number: '+12025550123',
		body: { first_name: 'Example' },
	};
	const expected = { data: { id: 'item_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['account.updateContactCard'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.account.updateContactCard(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.account.updateContactCard(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/me/numbers/%2B12025550123/contact-card',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('callerIds.confirm sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.callerIds.confirm>[0] = {
		phone: '+12025550123',
		body: { code: '123456' },
	};
	const expected = {
		data: { phone_number: '+12025550123', verified_at: 1, attestation: 'B' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['callerIds.confirm'].riskLevel).toBe('destructive');
	await expect(readonly.callerIds.confirm(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.callerIds.confirm(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/caller-ids/%2B12025550123/verify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('callerIds.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.callerIds.create>[0] = {
		body: { phone_number: '+12025550123' },
	};
	const expected = {
		data: {
			phone_number: '+12025550123',
			verification_method: 'sms',
			status: 'pending',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['callerIds.create'].riskLevel).toBe('destructive');
	await expect(readonly.callerIds.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.callerIds.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/caller-ids',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('callerIds.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.callerIds.delete>[0] = {
		phone: '+12025550123',
	};
	const expected = { data: { phone_number: '+12025550123', deleted: true } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['callerIds.delete'].riskLevel).toBe('destructive');
	await expect(readonly.callerIds.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.callerIds.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/caller-ids/%2B12025550123',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('callerIds.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.callerIds.list>[0] = {};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['callerIds.list'].riskLevel).toBe('read');
	expect(await api.callerIds.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/caller-ids',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('calls.answer sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.answer>[0] = {
		callId: 'callId_1',
		body: { handler: { type: 'agent' } },
	};
	const expected = {
		data: {
			call_id: 'call_1',
			channel_id: 'channel_1',
			direction: 'inbound',
			from: '+12025550123',
			to: '+12025550123',
			contact_id: 'contact_1',
			contact: {
				contact_id: 'contact_1',
				identifier: '+12025550123',
				name: 'Example',
			},
			status: 'queued',
			handler: { type: 'stream' },
			answered_by_user_id: 'answered_by_user_1',
			hangup_cause: 'hangup_cause_1',
			error: { code: '123456', message: 'message_1' },
			created_at: 1,
			answered_at: 1,
			ended_at: 1,
			is_recorded: false,
			caller_id: { number: '+12025550123', kind: 'line', attestation: 'A' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.answer'].riskLevel).toBe('destructive');
	await expect(readonly.calls.answer(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.answer(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1/answer',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.deleteCallRecording sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.deleteCallRecording>[0] = {
		callId: 'callId_1',
	};
	const expected = {
		data: {
			call_id: 'call_1',
			status: 'deleted',
			started_at: 1,
			ended_at: 1,
			duration_ms: 1,
			error: { code: '123456', message: 'message_1' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.deleteCallRecording'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.calls.deleteCallRecording(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.deleteCallRecording(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1/recording',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('calls.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.get>[0] = { callId: 'callId_1' };
	const expected = {
		data: {
			call_id: 'call_1',
			channel_id: 'channel_1',
			direction: 'inbound',
			from: '+12025550123',
			to: '+12025550123',
			contact_id: 'contact_1',
			contact: {
				contact_id: 'contact_1',
				identifier: '+12025550123',
				name: 'Example',
			},
			status: 'queued',
			handler: { type: 'stream' },
			answered_by_user_id: 'answered_by_user_1',
			hangup_cause: 'hangup_cause_1',
			error: { code: '123456', message: 'message_1' },
			created_at: 1,
			answered_at: 1,
			ended_at: 1,
			is_recorded: false,
			caller_id: { number: '+12025550123', kind: 'line', attestation: 'A' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.get'].riskLevel).toBe('read');
	expect(await api.calls.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('calls.getCallTranscript sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.getCallTranscript>[0] = {
		callId: 'callId_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.getCallTranscript'].riskLevel).toBe('read');
	expect(await api.calls.getCallTranscript(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1/transcript',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('calls.hangup sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.hangup>[0] = { callId: 'callId_1' };
	const expected = {
		data: {
			call_id: 'call_1',
			channel_id: 'channel_1',
			direction: 'inbound',
			from: '+12025550123',
			to: '+12025550123',
			contact_id: 'contact_1',
			contact: {
				contact_id: 'contact_1',
				identifier: '+12025550123',
				name: 'Example',
			},
			status: 'queued',
			handler: { type: 'stream' },
			answered_by_user_id: 'answered_by_user_1',
			hangup_cause: 'hangup_cause_1',
			error: { code: '123456', message: 'message_1' },
			created_at: 1,
			answered_at: 1,
			ended_at: 1,
			is_recorded: false,
			caller_id: { number: '+12025550123', kind: 'line', attestation: 'A' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.hangup'].riskLevel).toBe('destructive');
	await expect(readonly.calls.hangup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.hangup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1/hangup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('calls.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.list'].riskLevel).toBe('read');
	expect(await api.calls.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/calls');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('calls.place sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.place>[0] = {
		body: {
			to: '+12025550123',
			from: '+12025550124',
			handler: { type: 'agent' },
		},
	};
	const expected = {
		data: {
			call_id: 'call_1',
			channel_id: 'channel_1',
			direction: 'inbound',
			from: '+12025550123',
			to: '+12025550123',
			contact_id: 'contact_1',
			contact: {
				contact_id: 'contact_1',
				identifier: '+12025550123',
				name: 'Example',
			},
			status: 'queued',
			handler: { type: 'stream' },
			answered_by_user_id: 'answered_by_user_1',
			hangup_cause: 'hangup_cause_1',
			error: { code: '123456', message: 'message_1' },
			created_at: 1,
			answered_at: 1,
			ended_at: 1,
			is_recorded: false,
			caller_id: { number: '+12025550123', kind: 'line', attestation: 'A' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.place'].riskLevel).toBe('destructive');
	await expect(readonly.calls.place(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.place(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/calls');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.sendCallDtmf sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.sendCallDtmf>[0] = {
		callId: 'callId_1',
		body: { digits: '123' },
	};
	const expected = {
		data: {
			call_id: 'call_1',
			channel_id: 'channel_1',
			direction: 'inbound',
			from: '+12025550123',
			to: '+12025550123',
			contact_id: 'contact_1',
			contact: {
				contact_id: 'contact_1',
				identifier: '+12025550123',
				name: 'Example',
			},
			status: 'queued',
			handler: { type: 'stream' },
			answered_by_user_id: 'answered_by_user_1',
			hangup_cause: 'hangup_cause_1',
			error: { code: '123456', message: 'message_1' },
			created_at: 1,
			answered_at: 1,
			ended_at: 1,
			is_recorded: false,
			caller_id: { number: '+12025550123', kind: 'line', attestation: 'A' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.sendCallDtmf'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.calls.sendCallDtmf(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.sendCallDtmf(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1/dtmf',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.transfer sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.transfer>[0] = {
		callId: 'callId_1',
		body: { to: '+12025550123' },
	};
	const expected = {
		data: {
			call_id: 'call_1',
			channel_id: 'channel_1',
			direction: 'inbound',
			from: '+12025550123',
			to: '+12025550123',
			contact_id: 'contact_1',
			contact: {
				contact_id: 'contact_1',
				identifier: '+12025550123',
				name: 'Example',
			},
			status: 'queued',
			handler: { type: 'stream' },
			answered_by_user_id: 'answered_by_user_1',
			hangup_cause: 'hangup_cause_1',
			error: { code: '123456', message: 'message_1' },
			created_at: 1,
			answered_at: 1,
			ended_at: 1,
			is_recorded: false,
			caller_id: { number: '+12025550123', kind: 'line', attestation: 'A' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['calls.transfer'].riskLevel).toBe('destructive');
	await expect(readonly.calls.transfer(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.transfer(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/calls/callId_1/transfer',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.get>[0] = { channel: 'channel_1' };
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.get'].riskLevel).toBe('read');
	expect(await api.channels.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.getBlooioPurchase sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getBlooioPurchase>[0] = {
		purchaseId: 'purchaseId_1',
	};
	const expected = { data: { status: 'pending' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.getBlooioPurchase'].riskLevel).toBe(
		'read',
	);
	expect(await api.channels.getBlooioPurchase(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/blooio/purchases/purchaseId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.getCapabilities sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getCapabilities>[0] = {
		channel: 'channel_1',
	};
	const expected = { data: { type: 'blooio' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.getCapabilities'].riskLevel).toBe('read');
	expect(await api.channels.getCapabilities(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/capabilities',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.getHealth sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getHealth>[0] = {
		channel: 'channel_1',
	};
	const expected = {
		data: {
			channel_id: 'channel_1',
			address: 'address_1',
			window: { start: 1, end: 1, days: 1 },
			computed_at: 1,
			has_activity: false,
			safety: {
				tier: 'new',
				action: 'none',
				reasons: { id: 'item_1' },
				limits_disabled: false,
				evaluated_at: 1,
			},
			replies: {
				new_conversations: 1,
				first_replies: 1,
				first_reply_rate: 1,
				unanswered_conversations: 1,
				unanswered_rate: 1,
			},
			delivery: {
				resolved: 1,
				imessage: 1,
				reached: 1,
				failed: 1,
				imessage_share: 1,
				failure_rate: 1,
			},
			risk: { score: 1, level: 'low', factors: {} },
			daily: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.getHealth'].riskLevel).toBe('read');
	expect(await api.channels.getHealth(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/health',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.getLocationContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getLocationContact>[0] = {
		channel: 'channel_1',
		handle: 'handle_1',
	};
	const expected = { data: { status: 'live' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.getLocationContact'].riskLevel).toBe(
		'read',
	);
	expect(await api.channels.getLocationContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/location/contacts/handle_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.getSettings sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.getSettings>[0] = {
		channel: 'channel_1',
	};
	const expected = { data: { type: 'blooio' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.getSettings'].riskLevel).toBe('read');
	expect(await api.channels.getSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/settings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.list'].riskLevel).toBe('read');
	expect(await api.channels.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/channels');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('channels.listAvailableBlooioNumbers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.listAvailableBlooioNumbers>[0] = {
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(
		blooioEndpointMeta['channels.listAvailableBlooioNumbers'].riskLevel,
	).toBe('read');
	expect(await api.channels.listAvailableBlooioNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/blooio/available',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('channels.listChannelLocationContacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.channels.listChannelLocationContacts>[0] = {
		channel: 'channel_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(
		blooioEndpointMeta['channels.listChannelLocationContacts'].riskLevel,
	).toBe('read');
	expect(await api.channels.listChannelLocationContacts(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/location/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.purchaseBlooioNumbers sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.purchaseBlooioNumbers>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: { plan: 'shared_nc' },
	};
	const expected = { data: { status: 'provisioning' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.purchaseBlooioNumbers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.purchaseBlooioNumbers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.purchaseBlooioNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/blooio/purchases',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.refreshChannelLocationContacts sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.channels.refreshChannelLocationContacts
	>[0] = { channel: 'channel_1' };
	const expected = { data: { success: false } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(
		blooioEndpointMeta['channels.refreshChannelLocationContacts'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.channels.refreshChannelLocationContacts(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.refreshChannelLocationContacts(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/location/contacts/refresh',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.removeBlooioNumber sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.removeBlooioNumber>[0] = {
		channel: 'channel_1',
		body: { reasons: ['reasons_1'] },
	};
	const expected = { data: { phone_number: '+12025550123' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.removeBlooioNumber'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.removeBlooioNumber(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.removeBlooioNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.sendMessage>[0] = {
		channel: 'channel_1',
		'Idempotency-Key': 'example-request-42',
		body: { to: '+12025550123', text: 'Your order is ready.', dry_run: true },
	};
	const expected = { dry_run: true, would_send: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.sendMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.updateProfile sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.channels.updateProfile>[0] = {
		channel: 'channel_1',
		body: { display_name: 'Support' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.updateProfile'].riskLevel).toBe('write');
	await expect(readonly.channels.updateProfile(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateProfile(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/profile',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('channels.updateSettings sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.channels.updateSettings>[0] = {
		channel: 'channel_1',
		body: { auto_mark_read: false },
	};
	const expected = { data: { type: 'blooio' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['channels.updateSettings'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.channels.updateSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.channels.updateSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/channels/channel_1/settings',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.addReaction sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.addReaction>[0] = {
		chatId: 'chatId_1',
		messageId: 'messageId_1',
		body: { reaction: '+love' },
	};
	const expected = { data: { message_id: 'message_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.addReaction'].riskLevel).toBe('destructive');
	await expect(readonly.chats.addReaction(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.addReaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages/messageId_1/reactions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.chats.create>[0] = {
		body: { channel_id: 'channel_1', to: '+12025550123' },
	};
	const expected = { id: 'example_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.create'].riskLevel).toBe('write');
	await expect(readonly.chats.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/chats');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.get>[0] = { chatId: 'chatId_1' };
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.get'].riskLevel).toBe('read');
	expect(await api.chats.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.getBackground sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.getBackground>[0] = {
		chatId: 'chatId_1',
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.getBackground'].riskLevel).toBe('read');
	expect(await api.chats.getBackground(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/background',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.getFocus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.getFocus>[0] = { chatId: 'chatId_1' };
	const expected = { data: { status: 'none' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.getFocus'].riskLevel).toBe('read');
	expect(await api.chats.getFocus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/focus',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.getMessage sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.getMessage>[0] = {
		chatId: 'chatId_1',
		messageId: 'messageId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.getMessage'].riskLevel).toBe('read');
	expect(await api.chats.getMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages/messageId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.getMessageStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.getMessageStatus>[0] = {
		chatId: 'chatId_1',
		messageId: 'messageId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.getMessageStatus'].riskLevel).toBe('read');
	expect(await api.chats.getMessageStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages/messageId_1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.getPollResults sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.getPollResults>[0] = {
		chatId: 'chatId_1',
		pollId: 'pollId_1',
	};
	const expected = { data: { poll_id: 'poll_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.getPollResults'].riskLevel).toBe('read');
	expect(await api.chats.getPollResults(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/polls/pollId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.list'].riskLevel).toBe('read');
	expect(await api.chats.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/chats');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('chats.listMessageEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.listMessageEvents>[0] = {
		chatId: 'chatId_1',
		messageId: 'messageId_1',
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.listMessageEvents'].riskLevel).toBe('read');
	expect(await api.chats.listMessageEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages/messageId_1/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('chats.listMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chats.listMessages>[0] = {
		chatId: 'chatId_1',
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.listMessages'].riskLevel).toBe('read');
	expect(await api.chats.listMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('chats.markChatRead sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.markChatRead>[0] = {
		chatId: 'chatId_1',
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.markChatRead'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.chats.markChatRead(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.markChatRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/read',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.notifyMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.notifyMessage>[0] = {
		chatId: 'chatId_1',
		messageId: 'messageId_1',
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.notifyMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.chats.notifyMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.notifyMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages/messageId_1/notify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.removeChatBackground sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.removeChatBackground>[0] = {
		chatId: 'chatId_1',
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.removeChatBackground'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.chats.removeChatBackground(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.removeChatBackground(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/background',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.sendMessage>[0] = {
		chatId: 'chatId_1',
		'Idempotency-Key': 'example-request-42',
		body: { text: 'Your order is ready.', dry_run: true },
	};
	const expected = { dry_run: true, would_send: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.sendMessage'].riskLevel).toBe('destructive');
	await expect(readonly.chats.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.sendPoll sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.sendPoll>[0] = {
		chatId: 'chatId_1',
		body: { title: 'Meet when?', options: ['Monday', 'Friday'] },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.sendPoll'].riskLevel).toBe('destructive');
	await expect(readonly.chats.sendPoll(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.sendPoll(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/polls',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.setTyping sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.setTyping>[0] = {
		chatId: 'chatId_1',
		body: { state: 'started' },
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.setTyping'].riskLevel).toBe('destructive');
	await expect(readonly.chats.setTyping(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.setTyping(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/typing',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.shareContactCard sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.shareContactCard>[0] = {
		chatId: 'chatId_1',
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.shareContactCard'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.chats.shareContactCard(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.shareContactCard(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/contact-card',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.stopTyping sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.stopTyping>[0] = {
		chatId: 'chatId_1',
	};
	const expected = { data: { chat_id: 'chat_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.stopTyping'].riskLevel).toBe('destructive');
	await expect(readonly.chats.stopTyping(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.stopTyping(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/typing',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('chats.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.chats.update>[0] = {
		chatId: 'chatId_1',
		body: { state: 'open' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.update'].riskLevel).toBe('write');
	await expect(readonly.chats.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chats.votePoll sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.chats.votePoll>[0] = {
		chatId: 'chatId_1',
		pollId: 'pollId_1',
		body: { option_index: 0 },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['chats.votePoll'].riskLevel).toBe('destructive');
	await expect(readonly.chats.votePoll(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chats.votePoll(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/chats/chatId_1/polls/pollId_1/vote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.addContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.addContactTags>[0] = {
		contactId: 'contactId_1',
		body: { tags: ['support'] },
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.addContactTags'].riskLevel).toBe('write');
	await expect(readonly.contacts.addContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.addContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/tags',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.attachContactIdentity sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.attachContactIdentity>[0] = {
		contactId: 'contactId_1',
		body: { identifier: '+12025550123' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.attachContactIdentity'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.contacts.attachContactIdentity(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.attachContactIdentity(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/identities',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.create>[0] = {
		body: { name: 'Robin', identifier: '+12025550123' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.create'].riskLevel).toBe('write');
	await expect(readonly.contacts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/contacts');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.delete>[0] = {
		contactId: 'contactId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.delete'].riskLevel).toBe('destructive');
	await expect(readonly.contacts.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.detachContactIdentity sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.detachContactIdentity>[0] = {
		contactId: 'contactId_1',
		identityId: 'identityId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.detachContactIdentity'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contacts.detachContactIdentity(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.detachContactIdentity(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/identities/identityId_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.get>[0] = {
		contactId: 'contactId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.get'].riskLevel).toBe('read');
	expect(await api.contacts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.getCapabilities sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getCapabilities>[0] = {
		contactId: 'contactId_1',
	};
	const expected = { data: { contact_id: 'contact_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.getCapabilities'].riskLevel).toBe('read');
	expect(await api.contacts.getCapabilities(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/capabilities',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.getTimeline sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getTimeline>[0] = {
		contactId: 'contactId_1',
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.getTimeline'].riskLevel).toBe('read');
	expect(await api.contacts.getTimeline(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/timeline',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('contacts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.list'].riskLevel).toBe('read');
	expect(await api.contacts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/contacts');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('contacts.listIdentities sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.listIdentities>[0] = {
		contactId: 'contactId_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.listIdentities'].riskLevel).toBe('read');
	expect(await api.contacts.listIdentities(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/identities',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.listTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.listTags>[0] = {
		contactId: 'contactId_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.listTags'].riskLevel).toBe('read');
	expect(await api.contacts.listTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.merge sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.merge>[0] = {
		contactId: 'contactId_1',
		body: { source_contact_id: 'source_contact_1' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.merge'].riskLevel).toBe('destructive');
	await expect(readonly.contacts.merge(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.merge(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/merge',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.removeContactTag sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.removeContactTag>[0] = {
		contactId: 'contactId_1',
		tag: 'tag_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.removeContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contacts.removeContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.removeContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/tags/tag_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('contacts.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.contacts.update>[0] = {
		contactId: 'contactId_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.update'].riskLevel).toBe('write');
	await expect(readonly.contacts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.updateContactIdentity sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.contacts.updateContactIdentity>[0] = {
		contactId: 'contactId_1',
		identityId: 'identityId_1',
		body: { identifier: '+12025550123' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['contacts.updateContactIdentity'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.contacts.updateContactIdentity(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.updateContactIdentity(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/contacts/contactId_1/identities/identityId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('events.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.events.get>[0] = { eventId: 'eventId_1' };
	const expected = { data: { data: { id: 'item_1' } } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['events.get'].riskLevel).toBe('read');
	expect(await api.events.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/events/eventId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('events.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.events.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['events.list'].riskLevel).toBe('read');
	expect(await api.events.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/events');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('groups.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.groups.create>[0] = {
		body: {
			channel_id: 'ch_example',
			members: ['+12025550123', '+12025550124'],
		},
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.create'].riskLevel).toBe('destructive');
	await expect(readonly.groups.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/groups');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('groups.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.groups.delete>[0] = {
		groupId: 'groupId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.delete'].riskLevel).toBe('destructive');
	await expect(readonly.groups.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/groups/groupId_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('groups.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.get>[0] = { groupId: 'groupId_1' };
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.get'].riskLevel).toBe('read');
	expect(await api.groups.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/groups/groupId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('groups.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.list'].riskLevel).toBe('read');
	expect(await api.groups.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/groups');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('groups.listGroupMembers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.listGroupMembers>[0] = {
		groupId: 'groupId_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.listGroupMembers'].riskLevel).toBe('read');
	expect(await api.groups.listGroupMembers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/groups/groupId_1/members',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('groups.removeGroupIcon sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.groups.removeGroupIcon>[0] = {
		groupId: 'groupId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.removeGroupIcon'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.groups.removeGroupIcon(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.removeGroupIcon(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/groups/groupId_1/icon',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('groups.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.groups.update>[0] = {
		groupId: 'groupId_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['groups.update'].riskLevel).toBe('destructive');
	await expect(readonly.groups.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/groups/groupId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('location.getLocationContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.location.getLocationContact>[0] = {
		handle: 'handle_1',
	};
	const expected = { data: { id: 'item_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['location.getLocationContact'].riskLevel).toBe(
		'read',
	);
	expect(await api.location.getLocationContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/location/contacts/handle_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('location.listLocationContacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.location.listLocationContacts>[0] = {};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['location.listLocationContacts'].riskLevel).toBe(
		'read',
	);
	expect(await api.location.listLocationContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/location/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('location.refreshLocationContacts sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.location.refreshLocationContacts>[0] = {};
	const expected = { data: { id: 'item_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['location.refreshLocationContacts'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.location.refreshLocationContacts(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.location.refreshLocationContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/location/contacts/refresh',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('messages.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.send>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: { to: '+12025550123', text: 'Your order is ready.', dry_run: true },
	};
	const expected = { dry_run: true, would_send: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['messages.send'].riskLevel).toBe('destructive');
	await expect(readonly.messages.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/messages');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('numbers.buy sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.buy>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: { phone_numbers: ['+12025550123'], products: ['sms'] },
	};
	const expected = {
		data: {
			purchase_id: 'purchase_1',
			status: 'provisioning',
			phone_numbers: [],
			products: [],
			created_at: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.buy'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.buy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.buy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/numbers');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('numbers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.get>[0] = {
		number: '+12025550123',
	};
	const expected = {
		data: {
			number: '+12025550123',
			products: [],
			status: 'active',
			channels: [],
			created_at: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.get'].riskLevel).toBe('read');
	expect(await api.numbers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/numbers/%2B12025550123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('numbers.getNumberPurchase sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.getNumberPurchase>[0] = {
		purchaseId: 'purchaseId_1',
	};
	const expected = {
		data: {
			purchase_id: 'purchase_1',
			status: 'provisioning',
			phone_numbers: [],
			products: [],
			created_at: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.getNumberPurchase'].riskLevel).toBe(
		'read',
	);
	expect(await api.numbers.getNumberPurchase(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/numbers/purchases/purchaseId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('numbers.listNumberPurchases sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.listNumberPurchases>[0] = {
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.listNumberPurchases'].riskLevel).toBe(
		'read',
	);
	expect(await api.numbers.listNumberPurchases(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/numbers/purchases',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('numbers.listOrg sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.listOrg>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.listOrg'].riskLevel).toBe('read');
	expect(await api.numbers.listOrg(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/numbers');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('numbers.release sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.release>[0] = {
		number: '+12025550123',
	};
	const expected = { data: { number: '+12025550123', channel_ids: [] } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.release'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.release(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.release(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/numbers/%2B12025550123',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('numbers.searchAvailable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.searchAvailable>[0] = {
		products: 'sms,voice',
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.searchAvailable'].riskLevel).toBe('read');
	expect(await api.numbers.searchAvailable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/numbers/available',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ products: ['sms,voice'], limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('numbers.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.numbers.update>[0] = {
		number: '+12025550123',
		body: { products: ['sms'] },
	};
	const expected = {
		data: {
			number: '+12025550123',
			products: [],
			status: 'active',
			channels: [],
			created_at: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['numbers.update'].riskLevel).toBe('write');
	await expect(readonly.numbers.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/numbers/%2B12025550123',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('phoneNumbers.batchLookup sends POST with read permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.batchLookup>[0] = {
		body: { numbers: ['+12025550123'] },
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['phoneNumbers.batchLookup'].riskLevel).toBe('read');
	expect(await api.phoneNumbers.batchLookup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/phone-numbers/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('phoneNumbers.lookup sends GET with read permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.lookup>[0] = {
		number: '+12025550123',
		enrich: ['carrier', 'caller_name'],
	};
	const expected = { data: { input: 'input_1', valid: false } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['phoneNumbers.lookup'].riskLevel).toBe('read');
	expect(await api.phoneNumbers.lookup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/phone-numbers/lookup',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ number: ['+12025550123'], enrich: ['carrier,caller_name'] });
	expect(init?.body).toBeUndefined();
});
it('phoneNumbers.lookupPhoneNumberPost sends POST with read permissions', async () => {
	const args: Parameters<typeof api.phoneNumbers.lookupPhoneNumberPost>[0] = {
		body: { number: '+12025550123' },
	};
	const expected = { data: { input: 'input_1', valid: false } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(
		blooioEndpointMeta['phoneNumbers.lookupPhoneNumberPost'].riskLevel,
	).toBe('read');
	expect(await api.phoneNumbers.lookupPhoneNumberPost(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/phone-numbers/lookup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('priorities.createPriority sends POST with write permissions', async () => {
	const args: Parameters<typeof api.priorities.createPriority>[0] = {
		body: { name: 'Default', channels: ['ch_example'] },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['priorities.createPriority'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.priorities.createPriority(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.priorities.createPriority(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/priorities',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('priorities.deletePriority sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.priorities.deletePriority>[0] = {
		priorityId: 'priorityId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['priorities.deletePriority'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.priorities.deletePriority(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.priorities.deletePriority(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/priorities/priorityId_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('priorities.getPriority sends GET with read permissions', async () => {
	const args: Parameters<typeof api.priorities.getPriority>[0] = {
		priorityId: 'priorityId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['priorities.getPriority'].riskLevel).toBe('read');
	expect(await api.priorities.getPriority(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/priorities/priorityId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('priorities.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.priorities.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['priorities.list'].riskLevel).toBe('read');
	expect(await api.priorities.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/priorities',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('priorities.updatePriority sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.priorities.updatePriority>[0] = {
		priorityId: 'priorityId_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['priorities.updatePriority'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.priorities.updatePriority(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.priorities.updatePriority(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/priorities/priorityId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tickets.addTicketComment sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tickets.addTicketComment>[0] = {
		ticketId: 'ticketId_1',
		body: { content: 'Example' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.addTicketComment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tickets.addTicketComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tickets.addTicketComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/tickets/ticketId_1/comments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tickets.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tickets.create>[0] = {
		body: { type: 'support', content: 'Example' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.create'].riskLevel).toBe('destructive');
	await expect(readonly.tickets.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tickets.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/tickets');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tickets.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tickets.get>[0] = {
		ticketId: 'ticketId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.get'].riskLevel).toBe('read');
	expect(await api.tickets.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/tickets/ticketId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tickets.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tickets.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.list'].riskLevel).toBe('read');
	expect(await api.tickets.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/tickets');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('tickets.listTicketComments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tickets.listTicketComments>[0] = {
		ticketId: 'ticketId_1',
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.listTicketComments'].riskLevel).toBe(
		'read',
	);
	expect(await api.tickets.listTicketComments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/tickets/ticketId_1/comments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tickets.retryTicketReply sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tickets.retryTicketReply>[0] = {
		ticketId: 'ticketId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.retryTicketReply'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tickets.retryTicketReply(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tickets.retryTicketReply(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/tickets/ticketId_1/reply-retry',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tickets.submitTicketResolution sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tickets.submitTicketResolution>[0] = {
		ticketId: 'ticketId_1',
		body: { answered: false },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.submitTicketResolution'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tickets.submitTicketResolution(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tickets.submitTicketResolution(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/tickets/ticketId_1/resolution',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tickets.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.tickets.update>[0] = {
		ticketId: 'ticketId_1',
		body: { status: 'open' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['tickets.update'].riskLevel).toBe('destructive');
	await expect(readonly.tickets.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tickets.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/tickets/ticketId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webhooks.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.create>[0] = {
		body: { url: 'https://example.com/hooks/blooio' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.create'].riskLevel).toBe('destructive');
	await expect(readonly.webhooks.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/webhooks');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webhooks.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.delete>[0] = {
		webhookId: 'webhookId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.delete'].riskLevel).toBe('destructive');
	await expect(readonly.webhooks.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/webhooks/webhookId_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('webhooks.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.get>[0] = {
		webhookId: 'webhookId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.get'].riskLevel).toBe('read');
	expect(await api.webhooks.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/webhooks/webhookId_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('webhooks.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.list>[0] = { limit: 10 };
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.list'].riskLevel).toBe('read');
	expect(await api.webhooks.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.blooio.com/v4/webhooks');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('webhooks.listDeliveries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.listDeliveries>[0] = {
		webhookId: 'webhookId_1',
		limit: 10,
	};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.listDeliveries'].riskLevel).toBe('read');
	expect(await api.webhooks.listDeliveries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/webhooks/webhookId_1/deliveries',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('webhooks.listVersions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.listVersions>[0] = {};
	const expected = { data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.listVersions'].riskLevel).toBe('read');
	expect(await api.webhooks.listVersions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/webhooks/versions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('webhooks.replayDelivery sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.replayDelivery>[0] = {
		webhookId: 'webhookId_1',
		deliveryId: 'deliveryId_1',
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.replayDelivery'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.webhooks.replayDelivery(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.replayDelivery(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/webhooks/webhookId_1/deliveries/deliveryId_1/replay',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('webhooks.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.update>[0] = {
		webhookId: 'webhookId_1',
		body: { url: 'https://example.com/hooks/blooio' },
	};
	const expected = { data: { id: 'example_1' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(blooioEndpointMeta['webhooks.update'].riskLevel).toBe('destructive');
	await expect(readonly.webhooks.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.blooio.com/v4/webhooks/webhookId_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('quotes multiple area codes and follows inventory cursors without losing characters', async () => {
	const next = 'page+&/?=';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [], next_cursor: next }))
		.mockResolvedValueOnce(Response.json({ data: [] }));
	const page = await api.channels.listAvailableBlooioNumbers({
		type: 'dedicated',
		area_codes: '202,415',
		limit: 10,
	});
	expect(page.next_cursor).toBe(next);
	await api.channels.listAvailableBlooioNumbers({
		limit: 10,
		cursor: page.next_cursor!,
	});
	const query = (idx: number) =>
		new URL(String(wire.mock.calls[idx]![0])).searchParams;
	expect(query(0).get('area_codes')).toBe('202,415');
	expect(query(1).get('cursor')).toBe(next);
});
it('retains single area code quotes and rejects competing input forms', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	const args = { type: 'inbound' as const, area_code: '202' };
	await api.channels.listAvailableBlooioNumbers(args);
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.get('area_code'),
	).toBe('202');
	await expect(
		api.channels.listAvailableBlooioNumbers({ ...args, area_codes: '415,202' }),
	).rejects.toThrow(/input/);
	expect(wire).toHaveBeenCalledTimes(1);
});
