import { ApiError, request } from 'corsair/http';
import { timelinesai } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = timelinesai({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('timelinesai endpoints', () => {
	it('lists accounts without phone numbers or emails', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: {
				whatsapp_accounts: [
					{
						id: '972501111111@s.whatsapp.net',
						phone: '+972540000001',
						status: 'active',
						owner_email: 'owner@example.com',
						account_name: 'Shop',
					},
				],
			},
		});
		const result = await calls().accounts.list(ctx(), {});
		expect(result).toEqual({
			accounts: [{ status: 'active', account_name: 'Shop' }],
		});
		expect(JSON.stringify(result)).not.toContain('97254');
		expect(JSON.stringify(result)).not.toContain('owner@');
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://app.timelines.ai/integrations/api',
			HEADERS: {
				Accept: 'application/json',
				Authorization: 'Bearer test-key',
			},
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({ method: 'GET', url: '/whatsapp_accounts' });
	});

	it('lists messages without text or phone numbers', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: {
				messages: [
					{
						uid: 'de919486-0c93-409d-ae66-c2bbb544faca',
						from_me: true,
						timestamp: '2023-06-18 15:19:23 +0300',
						text: 'secret hello',
						sender_phone: '+972540000001',
					},
				],
			},
		});
		const result = await calls().chats.messages(ctx(), { chat_id: '1000001' });
		expect(result).toEqual({
			messages: [
				{
					uid: 'de919486-0c93-409d-ae66-c2bbb544faca',
					from_me: true,
					timestamp: '2023-06-18 15:19:23 +0300',
				},
			],
		});
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/chats/1000001/messages',
		});
	});

	it('creates a webhook and does not echo the url', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: {
				id: 12,
				event_type: 'message:received:new',
				enabled: true,
				url: 'https://example.com/hooks/secret',
			},
		});
		const result = await calls().webhooks.create(ctx(), {
			event_type: 'message:received:new',
			url: 'https://example.com/hooks/timelines',
		});
		expect(result).toEqual({
			id: '12',
			event_type: 'message:received:new',
			enabled: true,
		});
		expect(JSON.stringify(result)).not.toContain('https://');
	});

	it('sends a phone message on the official path', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: { message_uid: 'msg-1' },
		});
		const result = await calls().messages.send(ctx(), {
			phone: '+14840000000',
			text: 'Hello',
		});
		expect(result).toEqual({ message_uid: 'msg-1' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/messages',
			body: { phone: '+14840000000', text: 'Hello' },
		});
	});

	it('pages chats past page 20 and returns has_more_pages', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: {
				has_more_pages: true,
				chats: [{ id: 1000001, name: 'Team', is_group: true, phone: '+1' }],
			},
		});
		await expect(calls().chats.list(ctx(), { page: 21 })).resolves.toEqual({
			chats: [{ id: '1000001', name: 'Team', is_group: true }],
			has_more_pages: true,
		});
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/chats',
			query: { page: '21' },
		});
	});

	it('pages messages with before_message', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: { has_more_pages: false, messages: [] },
		});
		await expect(
			calls().chats.messages(ctx(), {
				chat_id: '1000001',
				before_message: 'de919486-0c93-409d-ae66-c2bbb544faca',
			}),
		).resolves.toEqual({ messages: [], has_more_pages: false });
		expect(sent().options).toMatchObject({
			url: '/chats/1000001/messages',
			query: { before_message: 'de919486-0c93-409d-ae66-c2bbb544faca' },
		});
	});

	it('lists and reads files without uploader emails or download urls', async () => {
		const file = {
			uid: 'a1b2c3d4-e5f6-7890-abcd-ef0123456789',
			filename: 'menu.pdf',
			size: 2048,
			mimetype: 'application/pdf',
			uploaded_by_email: 'owner@example.com',
		};
		mockRequest.mockResolvedValue({ status: 'ok', data: [file] });
		await expect(calls().files.list(ctx(), {})).resolves.toEqual({
			files: [
				{
					uid: file.uid,
					filename: 'menu.pdf',
					size: 2048,
					mime_type: 'application/pdf',
				},
			],
		});
		expect(sent().options).toMatchObject({ method: 'GET', url: '/files' });
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: { ...file, temporary_download_url: 'https://files.example/x' },
		});
		const one = await calls().files.get(ctx(), { file_uid: file.uid });
		expect(one).toEqual({
			uid: file.uid,
			filename: 'menu.pdf',
			size: 2048,
			mime_type: 'application/pdf',
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			url: `/files/${file.uid}`,
		});
	});

	it('deletes a file and a webhook on a bodyless success', async () => {
		mockRequest.mockResolvedValue(undefined);
		await expect(
			calls().files.delete(ctx(), {
				file_uid: 'a1b2c3d4-e5f6-7890-abcd-ef0123456789',
			}),
		).resolves.toEqual({ ok: true });
		expect(sent().options).toMatchObject({
			method: 'DELETE',
			url: '/files/a1b2c3d4-e5f6-7890-abcd-ef0123456789',
		});
		await expect(
			calls().webhooks.delete(ctx(), { webhook_id: '12' }),
		).resolves.toEqual({ ok: true });
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'DELETE',
			url: '/webhooks/12',
		});
	});

	it('lists, reads and updates webhooks', async () => {
		const hook = {
			id: 12,
			event_type: 'message:received:new',
			enabled: false,
			url: 'https://example.com/hooks/secret',
		};
		const expected = {
			id: '12',
			event_type: 'message:received:new',
			enabled: false,
		};
		mockRequest.mockResolvedValue({ status: 'ok', data: [hook] });
		await expect(calls().webhooks.list(ctx(), {})).resolves.toEqual({
			webhooks: [expected],
		});
		mockRequest.mockResolvedValue({ status: 'ok', data: hook });
		await expect(
			calls().webhooks.get(ctx(), { webhook_id: '12' }),
		).resolves.toEqual(expected);
		await expect(
			calls().webhooks.update(ctx(), { webhook_id: '12', enabled: false }),
		).resolves.toEqual(expected);
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/webhooks',
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'GET',
			url: '/webhooks/12',
		});
		expect(mockRequest.mock.calls[2]?.[1]).toMatchObject({
			method: 'PUT',
			url: '/webhooks/12',
			body: { enabled: false },
		});
	});

	it('rejects malformed bodies instead of returning empty results', async () => {
		mockRequest.mockResolvedValue('<html>gateway</html>');
		await expect(calls().chats.list(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
		mockRequest.mockResolvedValue({});
		await expect(calls().webhooks.list(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
		mockRequest.mockResolvedValue({ status: 'ok', data: [{ uid: 7 }] });
		await expect(calls().files.list(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
		mockRequest.mockResolvedValue({ status: 'ok', data: {} });
		await expect(
			calls().messages.send(ctx(), { phone: '+14840000000', text: 'Hi' }),
		).rejects.toThrow('unexpected response');
	});

	it('marks both message sends destructive', () => {
		const meta = timelinesai().endpointMeta;
		expect(meta?.['chats.send']?.riskLevel).toBe('destructive');
		expect(meta?.['messages.send']?.riskLevel).toBe('destructive');
	});

	it('sends into an existing chat', async () => {
		mockRequest.mockResolvedValue({
			status: 'ok',
			data: { message_uid: 'msg-2' },
		});
		await expect(
			calls().chats.send(ctx(), { chat_id: '1000001', text: ' Hello ' }),
		).resolves.toEqual({ message_uid: 'msg-2' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/chats/1000001/messages',
			body: { text: 'Hello' },
		});
	});

	it('rejects a chat id with a slash', async () => {
		await expect(
			calls().chats.send(ctx(), { chat_id: '../x', text: 'Hi' }),
		).rejects.toThrow('chat_id is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('hides a vendor error status', async () => {
		mockRequest.mockResolvedValue({
			status: 'error',
			message: 'secret failure',
		});
		await expect(calls().accounts.list(ctx(), {})).rejects.toThrow(
			'TimelinesAI request failed',
		);
	});

	it('strips the key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://app.timelines.ai/integrations/api/whatsapp_accounts',
					headers: { Authorization: 'Bearer test-key' },
				},
				{
					url: 'https://app.timelines.ai/integrations/api/whatsapp_accounts',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.accounts.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('TimelinesAI HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
