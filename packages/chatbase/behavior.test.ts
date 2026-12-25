import { createCorsair } from 'corsair/core';
import type { Unchecked } from './client';
import { chatbase } from './index';

const api = createCorsair({
	plugins: [chatbase({ key: 'secret', permissions: { mode: 'open' } })],
}).chatbase.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sent = (n = 0) => {
	const [url, init] = mock.mock.calls[n]!;
	return { url: String(url), init, body: init?.body };
};
const agentId = 'agent-1';
const file = {
	base64: Buffer.from('We are open from 9 to 5.').toString('base64'),
	filename: 'hours.txt',
	contentType: 'text/plain',
};
const source = {
	id: 's1',
	type: 'file',
	name: 'Hours',
	size: 24,
	createdAt: '2026-12-01T09:00:00Z',
	status: 'untrained',
	metadata: null,
};

it('sends files to the upload host as a form', async () => {
	mock.mockImplementation(async () => Response.json(source, { status: 201 }));
	await api.sources.createFile({ agentId, name: 'Hours', file });
	expect(sent().url).toBe(
		'https://files.chatbase.co/api/v2/agents/agent-1/sources',
	);
	const form = sent().body as FormData;
	expect(form.get('name')).toBe('Hours');
	expect(await (form.get('file') as File).text()).toBe(
		'We are open from 9 to 5.',
	);
	expect(new Headers(sent().init?.headers).has('Content-Type')).toBe(false);
	await api.sources.updateFile({ agentId, sourceId: 's1', name: 'Times' });
	expect(sent(1).init?.method).toBe('PUT');
	expect([...(sent(1).body as FormData).keys()]).toEqual(['name']);
});

it('sends an icon and a picture under the names the older API uses', async () => {
	mock.mockImplementation(async () => Response.json({ message: 'ok' }));
	await api.agents.setIcon({ agentId, file });
	await api.agents.setProfilePicture({ agentId, file });
	expect(sent().url).toBe('https://www.chatbase.co/api/v1/upload-chatbot-icon');
	expect([...(sent().body as FormData).keys()]).toEqual([
		'chatbotId',
		'chatbotIconFile',
	]);
	expect((sent(1).body as FormData).get('chatbotId')).toBe(agentId);
	expect((sent(1).body as FormData).has('profilePictureFile')).toBe(true);
});

it('puts the files of a ticket reply in the body', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ id: 'm1', type: 'reply' }, { status: 201 }),
	);
	await api.tickets.reply({
		agentId,
		ticketNumber: 7,
		content: 'See the file.',
		authorEmail: 'sam@example.com',
		attachments: [file],
	});
	expect(JSON.parse(String(sent().body))).toEqual({
		type: 'reply',
		content: 'See the file.',
		authorEmail: 'sam@example.com',
		attachments: [{ name: 'hours.txt', type: 'text/plain', data: file.base64 }],
	});
});

it('has no way to stream, post an answer elsewhere or change a status by the side', async () => {
	const chat = { agentId, message: 'Hi', webhookUrl: 'https://example.org' };
	await expect(api.agents.chat(chat)).rejects.toThrow('webhookUrl');
	const create = { name: 'Bot', visibility: 'public' };
	await expect(api.agents.create(create)).rejects.toThrow('visibility');
	const update = { agentId, ticketNumber: 7, statusCategory: 'closed' };
	await expect(api.tickets.update(update)).rejects.toThrow('statusCategory');
	expect(mock).not.toHaveBeenCalled();
});

it('goes on after a tool call without a message', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: {
				id: 'm1',
				role: 'assistant',
				parts: [
					{
						type: 'tool-call',
						toolCallId: 'c1',
						toolName: 'lookup',
						input: {},
					},
				],
				metadata: { conversationId: 'c', finishReason: 'tool-calls' },
			},
		}),
	);
	const { data } = await api.agents.chat({ agentId, conversationId: 'c' });
	expect(data.parts?.[0]).toMatchObject({ toolCallId: 'c1' });
	expect(JSON.parse(String(sent().body))).toEqual({
		stream: false,
		conversationId: 'c',
	});
});

it('pages with the cursor from the reply', async () => {
	mock.mockImplementation(async () =>
		Response.json({
			data: [],
			pagination: { cursor: 'eyJ0Ijo9fQ==', hasMore: true },
		}),
	);
	const first = await api.leads.list({ agentId });
	await api.leads.list({ agentId, cursor: first.pagination!.cursor! });
	expect(new URL(sent(1).url).searchParams.get('cursor')).toBe('eyJ0Ijo9fQ==');
	const talk = { agentId, conversationId: 'c' };
	mock.mockResolvedValueOnce(
		Response.json({
			data: { id: 'c', messages: [] },
			pagination: { cursor: 'eyJ0Ijo9fQ==', hasMore: true, total: 40 },
		}),
	);
	const { pagination } = await api.conversations.get(talk);
	await api.conversations.listMessages({
		...talk,
		cursor: pagination!.cursor!,
	});
	const older = new URL(sent(3).url);
	expect(older.pathname).toMatch(/\/conversations\/c\/messages$/);
	expect(older.searchParams.get('cursor')).toBe('eyJ0Ijo9fQ==');
});

const refusesUnapproved = async (
	run: (careful: typeof api) => Promise<Unchecked>,
) => {
	const { api: careful } = createCorsair({
		plugins: [chatbase({ key: 'secret', permissions: { mode: 'cautious' } })],
	}).chatbase;
	mock.mockClear();
	await expect(run(careful)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
};

it('changes whose billing a contact reaches only in an operation that needs approval', async () => {
	const accounts = [{ label: 'Main', stripe_id: 'cus_1' }];
	for (const data of [
		{ stripe_accounts: accounts },
		{ external_id: 'user_7' },
	]) {
		await expect(
			api.contacts.update({
				agentId,
				contactId: 'con_1',
				data: data as object,
			}),
		).rejects.toThrow(Object.keys(data)[0]);
		await refusesUnapproved((careful) =>
			careful.contacts.setIdentity({ agentId, contactId: 'con_1', data }),
		);
	}
	const users = [{ external_id: 'user_7', stripe_accounts: accounts }];
	await expect(api.contacts.createMany({ agentId, users })).rejects.toThrow(
		'stripe_accounts',
	);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ message: 'Success', data: {} }));
	await api.contacts.setIdentity({
		agentId,
		contactId: 'con_1',
		data: { stripe_accounts: accounts },
	});
	expect(sent().init?.method).toBe('PATCH');
	expect(JSON.parse(String(sent().body))).toEqual({
		data: { stripe_accounts: accounts },
	});
});
