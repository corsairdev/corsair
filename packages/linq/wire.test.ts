import { createCorsair } from 'corsair/core';
import { linqEndpointInputSchemas, linqEndpointMeta } from './endpoints';
import { linq } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [linq({ key, permissions: { mode: 'open' } })],
}).linq.api;

it('chats.create sends the documented POST request', async () => {
	const fixture = {
		chat: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			display_name: 'example',
			service: 'iMessage',
			is_group: true,
			handles: [],
			message: {
				id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
				parts: [],
				created_at: '2026-08-02T00:00:00Z',
				sent_at: '2026-08-02T00:00:00Z',
				delivery_status: 'pending',
				is_read: true,
			},
			health_status: {
				status: 'HEALTHY',
				doc_url: 'https://example.com/hook',
				updated_at: '2026-08-02T00:00:00Z',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = linqEndpointInputSchemas['chats.create'].parse({
		body: {
			from: '+12025550121',
			to: ['+12025550120'],
			message: { parts: [{ type: 'text', value: 'Hello' }] },
		},
	});
	expect(await api.chats.create(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		from: '+12025550121',
		to: ['+12025550120'],
		message: { parts: [{ type: 'text', value: 'Hello' }] },
	});
});

it('chats.list sends the documented GET request', async () => {
	const fixture = { chats: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['chats.list'].parse({ limit: 1 });
	expect(await api.chats.list(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.get sends the documented GET request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		display_name: 'example',
		handles: [],
		is_archived: true,
		is_group: true,
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
		health_status: {
			status: 'HEALTHY',
			doc_url: 'https://example.com/hook',
			updated_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['chats.get'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.update sends the documented PUT request', async () => {
	const fixture = { status: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['chats.update'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { display_name: 'example' },
	});
	expect(await api.chats.update(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ display_name: 'example' });
});

it('chats.addParticipant sends the documented POST request', async () => {
	const fixture = { status: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['chats.addParticipant'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { handle: '+12025550120' },
	});
	expect(await api.chats.addParticipant(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.addParticipant'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/participants',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ handle: '+12025550120' });
});

it('chats.removeParticipant sends the documented DELETE request', async () => {
	const fixture = { status: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['chats.removeParticipant'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { handle: '+12025550120' },
	});
	expect(await api.chats.removeParticipant(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.removeParticipant'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/participants',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ handle: '+12025550120' });
});

it('chats.leave sends the documented POST request', async () => {
	const fixture = { status: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['chats.leave'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.leave(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.leave'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/leave',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.startTyping sends the documented POST request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['chats.startTyping'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.startTyping(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.startTyping'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/typing',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.stopTyping sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['chats.stopTyping'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.stopTyping(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.stopTyping'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/typing',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.setChatBackground sends the documented POST request', async () => {
	const fixture = { status: 202 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	const input = linqEndpointInputSchemas['chats.setChatBackground'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { type: 'color', variant: 'custom', shades: ['#344455', '#223344'] },
	});
	expect(await api.chats.setChatBackground(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.setChatBackground'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/background',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		type: 'color',
		variant: 'custom',
		shades: ['#344455', '#223344'],
	});
});

it('chats.removeChatBackground sends the documented DELETE request', async () => {
	const fixture = { status: 202 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	const input = linqEndpointInputSchemas['chats.removeChatBackground'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.removeChatBackground(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.removeChatBackground'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/background',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.markChatAsRead sends the documented POST request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['chats.markChatAsRead'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.markChatAsRead(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.markChatAsRead'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/read',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('chats.shareContactWithChat sends the documented POST request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['chats.shareContactWithChat'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.chats.shareContactWithChat(input)).toEqual(fixture);
	expect(linqEndpointMeta['chats.shareContactWithChat'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/share_contact_card',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('messages.send sends the documented POST request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		created_new_chat: true,
		from: '+12025550120',
		from_selection: {
			reason: 'reused_active_chat',
			reused_existing_chat: true,
		},
		is_group: true,
		service: 'iMessage',
		handles: [],
		message: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			parts: [],
			created_at: '2026-08-02T00:00:00Z',
			sent_at: '2026-08-02T00:00:00Z',
			delivery_status: 'pending',
			is_read: true,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['messages.send'].parse({
		'Idempotency-Key': 'request-1234',
		body: {
			to: ['+12025550120'],
			message: { parts: [{ type: 'text', value: 'Order ready' }] },
		},
	});
	expect(await api.messages.send(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.send'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'request-1234',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		to: ['+12025550120'],
		message: { parts: [{ type: 'text', value: 'Order ready' }] },
	});
});

it('messages.sendMessageToChat sends the documented POST request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		message: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			parts: [],
			created_at: '2026-08-02T00:00:00Z',
			sent_at: '2026-08-02T00:00:00Z',
			delivery_status: 'pending',
			is_read: true,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['messages.sendMessageToChat'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { message: { parts: [{ type: 'text', value: 'Hello' }] } },
	});
	expect(await api.messages.sendMessageToChat(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.sendMessageToChat'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/messages',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		message: { parts: [{ type: 'text', value: 'Hello' }] },
	});
});

it('messages.list sends the documented GET request', async () => {
	const fixture = { messages: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['messages.list'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		limit: 1,
	});
	expect(await api.messages.list(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/messages',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('messages.getMessageThread sends the documented GET request', async () => {
	const fixture = { messages: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['messages.getMessageThread'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		limit: 1,
	});
	expect(await api.messages.getMessageThread(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.getMessageThread'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/thread',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('messages.sendVoiceMemoToChat sends the documented POST request', async () => {
	const fixture = {
		voice_memo: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			from: '+12025550120',
			to: [],
			status: 'example',
			voice_memo: {
				id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
				url: 'https://example.com/hook',
				filename: 'example',
				mime_type: 'example',
				size_bytes: 1,
			},
			created_at: '2026-08-02T00:00:00Z',
			chat: {
				id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
				handles: [],
				is_group: true,
				service: 'iMessage',
				is_active: true,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['messages.sendVoiceMemoToChat'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { voice_memo_url: 'https://example.com/hook' },
	});
	expect(await api.messages.sendVoiceMemoToChat(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.sendVoiceMemoToChat'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/voicememo',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		voice_memo_url: 'https://example.com/hook',
	});
});

it('messages.get sends the documented GET request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		is_from_me: true,
		is_delivered: true,
		is_read: true,
		delivery_status: 'pending',
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['messages.get'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.messages.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('messages.edit sends the documented PATCH request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		is_from_me: true,
		is_delivered: true,
		is_read: true,
		delivery_status: 'pending',
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['messages.edit'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { text: 'example' },
	});
	expect(await api.messages.edit(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.edit'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ text: 'example' });
});

it('messages.delete sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['messages.delete'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.messages.delete(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('messages.updateIMessageAppCard sends the documented POST request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		message: {
			id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			parts: [],
			created_at: '2026-08-02T00:00:00Z',
			sent_at: '2026-08-02T00:00:00Z',
			delivery_status: 'pending',
			is_read: true,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas[
		'messages.updateIMessageAppCard'
	].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { url: 'data:text/plain,ready', layout: { caption: 'Ready' } },
	});
	expect(await api.messages.updateIMessageAppCard(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.updateIMessageAppCard'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/update',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'data:text/plain,ready',
		layout: { caption: 'Ready' },
	});
});

it('polls.create sends the documented POST request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		message_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
		reactions: [],
		poll: { options: [], total_voters: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['polls.create'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { poll: { options: [{ text: 'Tomorrow' }, { text: 'Tomorrow' }] } },
	});
	expect(await api.polls.create(input)).toEqual(fixture);
	expect(linqEndpointMeta['polls.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/polls',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		poll: { options: [{ text: 'Tomorrow' }, { text: 'Tomorrow' }] },
	});
});

it('polls.addPollOptions sends the documented POST request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		message_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
		reactions: [],
		poll: { options: [], total_voters: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['polls.addPollOptions'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { options: [{ text: 'Tomorrow' }] },
	});
	expect(await api.polls.addPollOptions(input)).toEqual(fixture);
	expect(linqEndpointMeta['polls.addPollOptions'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/poll/options',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		options: [{ text: 'Tomorrow' }],
	});
});

it('polls.castPollVote sends the documented POST request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		message_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
		reactions: [],
		poll: { options: [], total_voters: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['polls.castPollVote'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: {
			option_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			operation: 'add',
		},
	});
	expect(await api.polls.castPollVote(input)).toEqual(fixture);
	expect(linqEndpointMeta['polls.castPollVote'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/poll/votes',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		option_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		operation: 'add',
	});
});

it('polls.get sends the documented GET request', async () => {
	const fixture = {
		chat_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		message_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
		reactions: [],
		poll: { options: [], total_voters: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['polls.get'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.polls.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['polls.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/poll',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('messages.sendReaction sends the documented POST request', async () => {
	const fixture = { status: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas['messages.sendReaction'].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { operation: 'add', type: 'love' },
	});
	expect(await api.messages.sendReaction(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.sendReaction'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/reactions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		operation: 'add',
		type: 'love',
	});
});

it('messages.updateStickerPlacement sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas[
		'messages.updateStickerPlacement'
	].parse({
		messageId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		reactionId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { placement: { x: 0.1, y: 0.2 } },
	});
	expect(await api.messages.updateStickerPlacement(input)).toEqual(fixture);
	expect(linqEndpointMeta['messages.updateStickerPlacement'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/messages/e85fe415-70f1-4aab-84b7-387ffa301ffa/reactions/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		placement: { x: 0.1, y: 0.2 },
	});
});

it('attachments.requestUpload sends the documented POST request', async () => {
	const fixture = {
		attachment_id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		upload_url: 'https://example.com/hook',
		download_url: 'https://example.com/hook',
		http_method: 'PUT',
		expires_at: '2026-08-02T00:00:00Z',
		required_headers: {},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['attachments.requestUpload'].parse({
		body: { filename: 'example', content_type: 'image/jpeg', size_bytes: 1 },
	});
	expect(await api.attachments.requestUpload(input)).toEqual(fixture);
	expect(linqEndpointMeta['attachments.requestUpload'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/attachments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		filename: 'example',
		content_type: 'image/jpeg',
		size_bytes: 1,
	});
});

it('attachments.get sends the documented GET request', async () => {
	const fixture = {
		id: 'example',
		filename: 'example',
		content_type: 'image/jpeg',
		size_bytes: 1,
		status: 'pending',
		created_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['attachments.get'].parse({
		attachmentId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.attachments.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['attachments.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/attachments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('attachments.delete sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['attachments.delete'].parse({
		attachmentId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.attachments.delete(input)).toEqual(fixture);
	expect(linqEndpointMeta['attachments.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/attachments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.list sends the documented GET request', async () => {
	const fixture = { phone_numbers: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['phoneNumbers.list'].parse({});
	expect(await api.phoneNumbers.list(input)).toEqual(fixture);
	expect(linqEndpointMeta['phoneNumbers.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/phone_numbers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.getAvailableNumber sends the documented GET request', async () => {
	const fixture = {
		phone_number: '+12025550120',
		vcf_url: 'https://example.com/hook',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'phoneNumbers.getAvailableNumber'
	].parse({});
	expect(await api.phoneNumbers.getAvailableNumber(input)).toEqual(fixture);
	expect(linqEndpointMeta['phoneNumbers.getAvailableNumber'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/available_number',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.update sends the documented PUT request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		phone_number: '+12025550120',
		forwarding_number: 'example',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['phoneNumbers.update'].parse({
		phoneNumberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { forwarding_number: '+12025550121' },
	});
	expect(await api.phoneNumbers.update(input)).toEqual(fixture);
	expect(linqEndpointMeta['phoneNumbers.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/phone_numbers/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		forwarding_number: '+12025550121',
	});
});

it('phoneNumbers.startReputationAudit sends the documented POST request', async () => {
	const fixture = { audit_id: 'example', status: 'pending' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas[
		'phoneNumbers.startReputationAudit'
	].parse({ phoneNumber: '+12025550120' });
	expect(await api.phoneNumbers.startReputationAudit(input)).toEqual(fixture);
	expect(linqEndpointMeta['phoneNumbers.startReputationAudit'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/phone_numbers/%2B12025550120/reputation_audit',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('phoneNumbers.getReputationAudit sends the documented GET request', async () => {
	const fixture = { audit_id: 'example', status: 'pending' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'phoneNumbers.getReputationAudit'
	].parse({ phoneNumber: '+12025550120', auditId: 'example' });
	expect(await api.phoneNumbers.getReputationAudit(input)).toEqual(fixture);
	expect(linqEndpointMeta['phoneNumbers.getReputationAudit'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/phone_numbers/%2B12025550120/reputation_audit/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('blockedHandles.list sends the documented GET request', async () => {
	const fixture = { blocked_handles: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['blockedHandles.list'].parse({});
	expect(await api.blockedHandles.list(input)).toEqual(fixture);
	expect(linqEndpointMeta['blockedHandles.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/blocked_handles',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('blockedHandles.blockHandle sends the documented POST request', async () => {
	const fixture = {
		blocked_handle: {
			handle: '+12025550120',
			blocked_at: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = linqEndpointInputSchemas['blockedHandles.blockHandle'].parse({
		body: { handle: '+12025550120' },
	});
	expect(await api.blockedHandles.blockHandle(input)).toEqual(fixture);
	expect(linqEndpointMeta['blockedHandles.blockHandle'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/blocked_handles',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ handle: '+12025550120' });
});

it('blockedHandles.unblockHandle sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas['blockedHandles.unblockHandle'].parse({
		body: { handle: '+12025550120' },
	});
	expect(await api.blockedHandles.unblockHandle(input)).toEqual(fixture);
	expect(linqEndpointMeta['blockedHandles.unblockHandle'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/blocked_handles',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ handle: '+12025550120' });
});

it('paymentRequests.create sends the documented POST request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		object: 'example',
		status: 'requested',
		mode: 'payment',
		amount: 1,
		currency: 'example',
		checkout_url: 'https://example.com/hook',
		created_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = linqEndpointInputSchemas['paymentRequests.create'].parse({
		'Idempotency-Key': 'request-1234',
		body: { mode: 'payment', amount: 1500, currency: 'usd' },
	});
	expect(await api.paymentRequests.create(input)).toEqual(fixture);
	expect(linqEndpointMeta['paymentRequests.create'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payment_requests',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'request-1234',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		mode: 'payment',
		amount: 1500,
		currency: 'usd',
	});
});

it('paymentRequests.list sends the documented GET request', async () => {
	const fixture = { object: 'list', data: [], has_more: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['paymentRequests.list'].parse({
		limit: 1,
	});
	expect(await api.paymentRequests.list(input)).toEqual(fixture);
	expect(linqEndpointMeta['paymentRequests.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payment_requests',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('paymentRequests.get sends the documented GET request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		object: 'example',
		status: 'requested',
		mode: 'payment',
		amount: 1,
		currency: 'example',
		checkout_url: 'https://example.com/hook',
		created_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['paymentRequests.get'].parse({
		paymentRequestId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.paymentRequests.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['paymentRequests.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payment_requests/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('paymentRequests.cancel sends the documented POST request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		object: 'example',
		status: 'requested',
		mode: 'payment',
		amount: 1,
		currency: 'example',
		checkout_url: 'https://example.com/hook',
		created_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['paymentRequests.cancel'].parse({
		paymentRequestId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.paymentRequests.cancel(input)).toEqual(fixture);
	expect(linqEndpointMeta['paymentRequests.cancel'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payment_requests/e85fe415-70f1-4aab-84b7-387ffa301ffa/cancel',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('payments.getPaymentProvider sends the documented GET request', async () => {
	const fixture = { status: 'onboarding' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['payments.getPaymentProvider'].parse({
		provider: 'example',
	});
	expect(await api.payments.getPaymentProvider(input)).toEqual(fixture);
	expect(linqEndpointMeta['payments.getPaymentProvider'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payments/providers/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('experiences.list sends the documented GET request', async () => {
	const fixture = { experiences: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['experiences.list'].parse({});
	expect(await api.experiences.list(input)).toEqual(fixture);
	expect(linqEndpointMeta['experiences.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/experiences',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('experiences.get sends the documented GET request', async () => {
	const fixture = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['experiences.get'].parse({
		experience: 'example',
	});
	expect(await api.experiences.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['experiences.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/experiences/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('paymentHandles.getPaymentHandleConnection sends the documented GET request', async () => {
	const fixture = { status: 'not_connected' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'paymentHandles.getPaymentHandleConnection'
	].parse({ handle: '+12025550120' });
	expect(await api.paymentHandles.getPaymentHandleConnection(input)).toEqual(
		fixture,
	);
	expect(
		linqEndpointMeta['paymentHandles.getPaymentHandleConnection'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payments/handles/%2B12025550120/connection',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('paymentHandles.revokePaymentHandleConnection sends the documented DELETE request', async () => {
	const fixture = { status: 'not_connected' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'paymentHandles.revokePaymentHandleConnection'
	].parse({ handle: '+12025550120' });
	expect(await api.paymentHandles.revokePaymentHandleConnection(input)).toEqual(
		fixture,
	);
	expect(
		linqEndpointMeta['paymentHandles.revokePaymentHandleConnection'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payments/handles/%2B12025550120/connection',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('payments.create sends the documented POST request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['payments.create'].parse({
		body: { handle: '+12025550120', amount_cents: 1500, currency: 'usd' },
	});
	expect(await api.payments.create(input)).toEqual(fixture);
	expect(linqEndpointMeta['payments.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		handle: '+12025550120',
		amount_cents: 1500,
		currency: 'usd',
	});
});

it('payments.get sends the documented GET request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['payments.get'].parse({
		paymentId: 'example',
	});
	expect(await api.payments.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['payments.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payments/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('payments.cancel sends the documented POST request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['payments.cancel'].parse({
		paymentId: 'example',
	});
	expect(await api.payments.cancel(input)).toEqual(fixture);
	expect(linqEndpointMeta['payments.cancel'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/payments/example/cancel',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.listWebhookEvents sends the documented GET request', async () => {
	const fixture = {
		events: [],
		doc_url: 'https://docs.linqapp.com/channel/imessage/guides/webhooks/events',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['webhooks.listWebhookEvents'].parse(
		{},
	);
	expect(await api.webhooks.listWebhookEvents(input)).toEqual(fixture);
	expect(linqEndpointMeta['webhooks.listWebhookEvents'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/webhook-events',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.createWebhookSubscription sends the documented POST request', async () => {
	const fixture = {
		id: 'example',
		target_url: 'https://example.com/hook',
		subscribed_events: [],
		routing_key_header: 'X-Key',
		routing_id_header: 'X-Id',
		is_active: true,
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ ...fixture, signing_secret: 'private' }, { status: 201 }),
		);
	const input = linqEndpointInputSchemas[
		'webhooks.createWebhookSubscription'
	].parse({
		body: {
			target_url: 'https://example.com/hooks?version=2026-02-03',
			subscribed_events: ['message.received'],
		},
	});
	expect(await api.webhooks.createWebhookSubscription(input)).toEqual(fixture);
	expect(linqEndpointMeta['webhooks.createWebhookSubscription'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/webhook-subscriptions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		target_url: 'https://example.com/hooks?version=2026-02-03',
		subscribed_events: ['message.received'],
	});
});

it('webhooks.listWebhookSubscriptions sends the documented GET request', async () => {
	const fixture = {
		subscriptions: [
			{
				id: 'example',
				target_url: 'https://example.com/hook',
				subscribed_events: [],
				routing_key_header: 'X-Key',
				routing_id_header: 'X-Id',
				is_active: true,
				created_at: '2026-08-02T00:00:00Z',
				updated_at: '2026-08-02T00:00:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'webhooks.listWebhookSubscriptions'
	].parse({});
	expect(await api.webhooks.listWebhookSubscriptions(input)).toEqual(fixture);
	expect(linqEndpointMeta['webhooks.listWebhookSubscriptions'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/webhook-subscriptions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.getWebhookSubscription sends the documented GET request', async () => {
	const fixture = {
		id: 'example',
		target_url: 'https://example.com/hook',
		subscribed_events: [],
		routing_key_header: 'X-Key',
		routing_id_header: 'X-Id',
		is_active: true,
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'webhooks.getWebhookSubscription'
	].parse({ subscriptionId: 'example' });
	expect(await api.webhooks.getWebhookSubscription(input)).toEqual(fixture);
	expect(linqEndpointMeta['webhooks.getWebhookSubscription'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/webhook-subscriptions/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.updateWebhookSubscription sends the documented PUT request', async () => {
	const fixture = {
		id: 'example',
		target_url: 'https://example.com/hook',
		subscribed_events: [],
		routing_key_header: 'X-Key',
		routing_id_header: 'X-Id',
		is_active: true,
		created_at: '2026-08-02T00:00:00Z',
		updated_at: '2026-08-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'webhooks.updateWebhookSubscription'
	].parse({
		subscriptionId: 'example',
		body: { target_url: 'https://example.com/hook' },
	});
	expect(await api.webhooks.updateWebhookSubscription(input)).toEqual(fixture);
	expect(linqEndpointMeta['webhooks.updateWebhookSubscription'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/webhook-subscriptions/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		target_url: 'https://example.com/hook',
	});
});

it('webhooks.deleteWebhookSubscription sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = linqEndpointInputSchemas[
		'webhooks.deleteWebhookSubscription'
	].parse({ subscriptionId: 'example' });
	expect(await api.webhooks.deleteWebhookSubscription(input)).toEqual(fixture);
	expect(linqEndpointMeta['webhooks.deleteWebhookSubscription'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/webhook-subscriptions/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('calls.listCallVoice sends the documented GET request', async () => {
	const fixture = { call_voice: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['calls.listCallVoice'].parse({
		phoneNumber: '+12025550120',
		limit: 1,
	});
	expect(await api.calls.listCallVoice(input)).toEqual(fixture);
	expect(linqEndpointMeta['calls.listCallVoice'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/phone-numbers/%2B12025550120/call-voice',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('calls.getCallVoice sends the documented GET request', async () => {
	const fixture = {
		id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		from: '+12025550120',
		to: '+12025550120',
		direction: 'inbound',
		status: 'completed',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['calls.getCallVoice'].parse({
		callVoiceId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.calls.getCallVoice(input)).toEqual(fixture);
	expect(linqEndpointMeta['calls.getCallVoice'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/call-voice/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('capabilities.checkImessageCapability sends the documented POST request', async () => {
	const fixture = { address: 'example', available: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'capabilities.checkImessageCapability'
	].parse({ body: { address: '+12025550120' } });
	expect(await api.capabilities.checkImessageCapability(input)).toEqual(
		fixture,
	);
	expect(
		linqEndpointMeta['capabilities.checkImessageCapability'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/capability/check_imessage',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ address: '+12025550120' });
});

it('capabilities.checkRcsCapability sends the documented POST request', async () => {
	const fixture = { address: 'example', available: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas[
		'capabilities.checkRcsCapability'
	].parse({ body: { address: '+12025550120' } });
	expect(await api.capabilities.checkRcsCapability(input)).toEqual(fixture);
	expect(linqEndpointMeta['capabilities.checkRcsCapability'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/capability/check_rcs',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ address: '+12025550120' });
});

it('contactCard.get sends the documented GET request', async () => {
	const fixture = { contact_cards: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['contactCard.get'].parse({});
	expect(await api.contactCard.get(input)).toEqual(fixture);
	expect(linqEndpointMeta['contactCard.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/contact_card',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('contactCard.setup sends the documented POST request', async () => {
	const fixture = {
		phone_number: '+12025550120',
		first_name: 'example',
		is_active: true,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['contactCard.setup'].parse({
		body: { phone_number: '+12025550120', first_name: 'example' },
	});
	expect(await api.contactCard.setup(input)).toEqual(fixture);
	expect(linqEndpointMeta['contactCard.setup'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/contact_card',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		phone_number: '+12025550120',
		first_name: 'example',
	});
});

it('contactCard.update sends the documented PATCH request', async () => {
	const fixture = {
		phone_number: '+12025550120',
		first_name: 'example',
		is_active: true,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['contactCard.update'].parse({
		phone_number: '+12025550120',
		body: { first_name: 'example' },
	});
	expect(await api.contactCard.update(input)).toEqual(fixture);
	expect(linqEndpointMeta['contactCard.update'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/contact_card',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ phone_number: ['+12025550120'] });
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ first_name: 'example' });
});

it('location.requestChatLocation sends the documented POST request', async () => {
	const fixture = { success: true, message: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['location.requestChatLocation'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.location.requestChatLocation(input)).toEqual(fixture);
	expect(linqEndpointMeta['location.requestChatLocation'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/location/request',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('location.getChat sends the documented GET request', async () => {
	const fixture = {
		success: true,
		data: { type: 'FeatureCollection', features: [] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = linqEndpointInputSchemas['location.getChat'].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.location.getChat(input)).toEqual(fixture);
	expect(linqEndpointMeta['location.getChat'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/location',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('location.stopChatLocationSharing sends the documented DELETE request', async () => {
	const fixture = { success: true, message: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = linqEndpointInputSchemas[
		'location.stopChatLocationSharing'
	].parse({
		chatId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { handle: '+12025550120' },
	});
	expect(await api.location.stopChatLocationSharing(input)).toEqual(fixture);
	expect(linqEndpointMeta['location.stopChatLocationSharing'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.linqapp.com/api/partner/v3/chats/e85fe415-70f1-4aab-84b7-387ffa301ffa/location',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ handle: '+12025550120' });
});

it('supports repeated recipient filters without concatenating addresses', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 404 }));
	const to = ['+12025550123', '+12025550124'];
	await expect(
		api.phoneNumbers.getAvailableNumber({ to }),
	).rejects.toMatchObject({ status: 404 });
	expect(
		new URL(String(wire.mock.calls[0]?.[0])).searchParams.getAll('to'),
	).toEqual(to);
});
it('rejects an empty or mixed message before sending', () => {
	for (const message of [
		{},
		{ parts: [] },
		{
			parts: [{ type: 'text', value: 'Hello' }],
			experience: { name: 'app', action: 'launch' },
		},
	])
		expect(
			linqEndpointInputSchemas['messages.send'].safeParse({
				body: { to: ['+12025550120'], message },
			}).success,
		).toBe(false);
});

it('accepts background changes with a non-null empty 202 stream', async () => {
	const chatId = 'e85fe415-70f1-4aab-84b7-387ffa301ffa';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('', { status: 202 }))
		.mockResolvedValueOnce(new Response('', { status: 202 }));
	expect(
		await api.chats.setChatBackground({
			chatId,
			body: {
				type: 'color',
				variant: 'custom',
				shades: ['#112233', '#ddeeff'],
			},
		}),
	).toEqual({ status: 202 });
	expect(await api.chats.removeChatBackground({ chatId })).toEqual({
		status: 202,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('returns a failed audit job with its ID and no diagnostic text', async () => {
	const request = { phoneNumber: '+12025550120', auditId: 'audit_1' };
	const result = { audit_id: 'audit_1', status: 'error' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ ...result, error: 'sensitive ' + key }),
		)
		.mockResolvedValueOnce(Response.json({ error: 'sensitive ' + key }));
	expect(await api.phoneNumbers.getReputationAudit(request)).toEqual(result);
	await expect(api.phoneNumbers.getReputationAudit(request)).rejects.toThrow(
		/response/,
	);
	expect(wire).toHaveBeenCalledTimes(2);
});
const referenceId = 'e85fe415-70f1-4aab-84b7-387ffa301ffa';
const text = { type: 'text', value: 'hello' };
const layout = { caption: 'Ready' };
const appCard = {
	type: 'imessage_app',
	app: { name: 'Test', team_id: 'AB12345678', bundle_id: 'example.test' },
	layout,
};
// Fixtures intentionally include unsupported combinations of decorations and sources.
type TestPart = {
	type: string;
	value?: string;
	inline_stickers?: { range: number[]; url?: string; attachment_id?: string }[];
	text_decorations?: { range: number[]; style?: string; animation?: string }[];
	attachment_id?: string;
	app?: typeof appCard.app;
	layout?: typeof layout;
	url?: string;
};
const content = (...parts: TestPart[]) =>
	linqEndpointInputSchemas['messages.send'].safeParse({
		body: { to: ['+12025550120'], message: { parts } },
	}).success;
it('requires exactly one style or animation for each decoration', () => {
	const check = (choice: Record<string, string>) =>
		content({ ...text, text_decorations: [{ range: [0, 1], ...choice }] });
	expect(check({})).toBe(false);
	expect(check({ style: 'bold', animation: 'bloom' })).toBe(false);
	expect(check({ style: 'bold' })).toBe(true);
	expect(check({ animation: 'bloom' })).toBe(true);
});
it('requires exactly one source for each sticker', () => {
	const check = (choice: Record<string, string>) =>
		content({ ...text, inline_stickers: [{ range: [0, 1], ...choice }] });
	const url = 'https://example.com/image.png';
	expect(check({})).toBe(false);
	expect(check({ url, attachment_id: referenceId })).toBe(false);
	expect(check({ url })).toBe(true);
	expect(check({ attachment_id: referenceId })).toBe(true);
});
it('keeps links and app cards standalone and separates adjacent text parts', () => {
	const link = { type: 'link', value: 'https://example.com' };
	const clip = { type: 'app_clip', value: 'https://example.com' };
	for (const part of [link, clip, appCard]) {
		expect(content(part)).toBe(true);
		expect(content(part, text)).toBe(false);
		expect(content(text, part)).toBe(false);
	}
	expect(content(text, text)).toBe(false);
	expect(
		content(text, { type: 'media', attachment_id: referenceId }, text),
	).toBe(true);
});
it('applies separate data and HTTPS limits for new cards', () => {
	const valid = (url: string) => content({ ...appCard, url });
	expect(valid('data:text/plain,'.padEnd(16384, 'a'))).toBe(true);
	expect(valid('data:text/plain,'.padEnd(16385, 'a'))).toBe(false);
	expect(valid('https://example.com/'.padEnd(2048, 'a'))).toBe(true);
	expect(valid('https://example.com/'.padEnd(2049, 'a'))).toBe(false);
	expect(valid('http://example.com')).toBe(false);
});
it('requires a single app-card update source and limits update URLs to 2048', () => {
	const valid = (body: {
		url?: string;
		experience?: { name: string; action: string };
	}) =>
		linqEndpointInputSchemas['messages.updateIMessageAppCard'].safeParse({
			messageId: referenceId,
			body: { layout, ...body },
		}).success;
	const experience = { name: 'calendar', action: 'invite' };
	const url = 'https://example.com';
	expect(valid({})).toBe(false);
	expect(valid({ url, experience })).toBe(false);
	expect(valid({ experience })).toBe(true);
	expect(valid({ url })).toBe(true);
	expect(valid({ url: 'data:text/plain,'.padEnd(2048, 'a') })).toBe(true);
	expect(valid({ url: 'data:text/plain,'.padEnd(2049, 'a') })).toBe(false);
});
it('requires one attachment or HTTPS audio URL for voice memos', () => {
	const valid = (body: {
		force_notify?: boolean;
		attachment_id?: string;
		voice_memo_url?: string;
	}) =>
		linqEndpointInputSchemas['messages.sendVoiceMemoToChat'].safeParse({
			chatId: referenceId,
			body,
		}).success;
	const voice_memo_url = 'https://example.com/test.m4a';
	expect(valid({ force_notify: false })).toBe(false);
	expect(valid({ voice_memo_url: 'http://example.com/test.m4a' })).toBe(false);
	expect(valid({ voice_memo_url, attachment_id: referenceId })).toBe(false);
	expect(valid({ voice_memo_url })).toBe(true);
	expect(valid({ attachment_id: referenceId })).toBe(true);
});
it('checks the distinct payment and message header limits', () => {
	const valid = (length: number) =>
		linqEndpointInputSchemas['paymentRequests.create'].safeParse({
			'Idempotency-Key': 'k'.repeat(length),
			body: { mode: 'payment', amount: 1500, currency: 'usd' },
		}).success;
	const send = (length: number) =>
		linqEndpointInputSchemas['messages.send'].safeParse({
			'Idempotency-Key': 'k'.repeat(length),
			body: { to: ['+12025550120'], message: { parts: [text] } },
		}).success;
	expect(valid(200)).toBe(true);
	expect(valid(201)).toBe(false);
	expect(send(255)).toBe(true);
	expect(send(256)).toBe(false);
});
