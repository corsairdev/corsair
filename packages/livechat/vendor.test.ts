// Literal wire tests for Text (LiveChat) v3.6 (rule 1, Y13): every method is a
// POST to api.livechatinc.com/v3.6/<api>/action/<method> with a JSON body, as
// the docs' curl examples show; answers and errors from the specs' examples.
import type { ApiError } from 'corsair/http';
import { createLiveChatOperation } from './endpoints';
import { liveChatEndpointMeta } from './endpoints/catalog';
import type { LiveChatContext } from './index';
import { livechat } from './index';

const ACCOUNT = 'e5a8e7e4-3b6b-4f4c-8f9a-8b2a1c2d3e4f';
const PAT = 'dal:mock-livechat-personal-access-token';

function context(key = `pat:${ACCOUNT}:${PAT}`): LiveChatContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as LiveChatContext;
}

type Sent = { url: string; init: RequestInit };

/** Queues answers on top of jest-setup.ts's reject-by-default fetch; returns what was sent. */
function reply(
	...answers: {
		status?: number;
		body?: unknown;
		headers?: Record<string, string>;
	}[]
): Sent[] {
	const sent: Sent[] = [];
	const spy = jest.mocked(globalThis.fetch);
	for (const answer of answers) {
		spy.mockImplementationOnce(async (input, init) => {
			sent.push({ url: String(input), init: init ?? {} });
			return new Response(
				answer.body === undefined ? null : JSON.stringify(answer.body),
				{
					status: answer.status ?? 200,
					headers: { 'content-type': 'application/json', ...answer.headers },
				},
			);
		});
	}
	return sent;
}

const header = (sent: Sent | undefined, name: string) =>
	(sent?.init.headers as Record<string, string> | undefined)?.[name];

describe('wire', () => {
	it('lists chats with a POST, the PAT as Basic auth and the filters in the body', async () => {
		const sent = reply({
			body: {
				chats_summary: [],
				found_chats: 0,
				next_page_id: 'MTUxNzM5ODEzMTQ5Ng==',
			},
		});
		await createLiveChatOperation('agent.listChats')(context(), {
			filters: { active: true },
			limit: 10,
		} as never);
		expect(sent[0]?.url).toBe(
			'https://api.livechatinc.com/v3.6/agent/action/list_chats',
		);
		expect(sent[0]?.init.method).toBe('POST');
		expect(header(sent[0], 'Authorization')).toBe(
			`Basic ${Buffer.from(`${ACCOUNT}:${PAT}`).toString('base64')}`,
		);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			filters: { active: true },
			limit: 10,
		});
	});

	it('sends an OAuth token as Bearer when no account ID is stored', async () => {
		const sent = reply({ body: [] });
		await createLiveChatOperation('configuration.listGroups')(
			context('us-south1:oauth-token'),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://api.livechatinc.com/v3.6/configuration/action/list_groups',
		);
		expect(header(sent[0], 'Authorization')).toBe(
			'Bearer us-south1:oauth-token',
		);
	});

	it('sends a message event to a chat, and never replays it on a 503', async () => {
		const sent = reply({
			status: 503,
			body: {
				error: { type: 'service_unavailable', message: 'Try again later' },
			},
			headers: { 'retry-after': '0' },
		});
		await expect(
			createLiveChatOperation('agent.sendEvent')(context(), {
				chat_id: 'PJ0MRSHTDG',
				event: {
					type: 'message',
					text: 'Your order shipped today.',
					visibility: 'all',
				},
			} as never),
		).rejects.toMatchObject({ status: 503 });
		expect(sent).toHaveLength(1);
		expect(JSON.parse(String(sent[0]?.init.body))).toEqual({
			chat_id: 'PJ0MRSHTDG',
			event: {
				type: 'message',
				text: 'Your order shipped today.',
				visibility: 'all',
			},
		});
	});

	it('runs a report and retries it on a 503 (a POST read)', async () => {
		const sent = reply(
			{
				status: 503,
				body: { error: { type: 'internal', message: 'Internal error' } },
				headers: { 'retry-after': '0' },
			},
			{ body: { total: 0, records: {} } },
		);
		await createLiveChatOperation('reports.chatsTotalChats')(
			context(),
			{} as never,
		);
		expect(sent).toHaveLength(2);
		expect(sent[1]?.url).toBe(
			'https://api.livechatinc.com/v3.6/reports/chats/total_chats',
		);
	});
});

describe('answers and errors', () => {
	it("drops a webhook's secret_key from the list (Y84)", async () => {
		reply({
			body: [
				{
					id: 'pqi8oasdjahuakndw9nsad9na',
					url: 'https://example.com/livechat',
					description: 'Chat events',
					action: 'incoming_chat',
					secret_key: 'laudla991lamda0pnoaa0',
					owner_client_id: 'asXdesldiAJSq9padj',
				},
			],
		});
		const result = await createLiveChatOperation('configuration.listWebhooks')(
			context(),
			{
				owner_client_id: 'asXdesldiAJSq9padj',
			} as never,
		);
		expect(JSON.stringify(result)).not.toContain('laudla991lamda0pnoaa0');
		expect(JSON.stringify(result)).toContain('incoming_chat');
	});

	it("keeps Text's error message and type, and scrubs the text the call sent", async () => {
		reply({
			status: 422,
			body: {
				error: {
					type: 'validation',
					message:
						'Chat PJ0MRSHTDG is not active; cannot send "Your order shipped"',
				},
			},
		});
		const error = (await createLiveChatOperation('agent.sendEvent')(context(), {
			chat_id: 'PJ0MRSHTDG',
			event: { type: 'message', text: 'Your order shipped', visibility: 'all' },
		} as never).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe(
			'LiveChat 422: Chat [REDACTED] is not active; cannot send "[REDACTED]" (validation)',
		);
		expect(JSON.stringify(error)).not.toContain(PAT);
	});

	it('answers an empty 2xx read as no data (Y105), and survives an empty string (Y91)', async () => {
		reply({ status: 200 });
		await expect(
			createLiveChatOperation('configuration.listTags')(context(), {} as never),
		).resolves.toEqual({ noData: true, status: 200 });
		reply({
			status: 400,
			body: { error: { type: 'validation', message: 'Invalid name' } },
		});
		const error = (await createLiveChatOperation('configuration.createTag')(
			context(),
			{
				name: '',
				group_ids: [0],
			} as never,
		).catch((caught) => caught)) as ApiError;
		expect(error.message).toBe('LiveChat 400: Invalid name (validation)');
	});

	it('refuses an unknown key before any request (Y36)', async () => {
		await expect(
			createLiveChatOperation('agent.getChat')(context(), {
				chat_id: 'PJ0MRSHTDG',
				thread: 'x',
			} as never),
		).rejects.toThrow(/unknown field thread; this operation takes /);
	});
});

describe('plugin', () => {
	it('rates sends, bans, credentials, webhooks and deletes destructive, lists and reports read', () => {
		const meta = liveChatEndpointMeta;
		for (const id of [
			'agent.sendEvent',
			'agent.banCustomer',
			'configuration.resetBotSecret',
			'configuration.registerWebhook',
			'configuration.deleteAgent',
			'configuration.createAgent',
			'configuration.publishProperty',
			'configuration.requestAgentUnsuspension',
		]) {
			expect(meta[id as keyof typeof meta].riskLevel).toBe('destructive');
		}
		for (const id of [
			'agent.listChats',
			'agent.getCustomer',
			'reports.agentsPerformance',
		]) {
			expect(meta[id as keyof typeof meta].riskLevel).toBe('read');
		}
	});

	it('uses the key and accountId options for the default tenant only (X54)', async () => {
		const keyBuilder = livechat({ key: PAT, accountId: ACCOUNT })
			.keyBuilder as (ctx: unknown, source: string) => Promise<string>;
		await expect(keyBuilder({ tenantId: 'default' }, 'endpoint')).resolves.toBe(
			`pat:${ACCOUNT}:${PAT}`,
		);
		await expect(
			keyBuilder(
				{
					tenantId: 'acme',
					keys: {
						get_api_key: async () => 'acme-pat',
						get_account_id: async () => 'acme-account',
					},
				},
				'endpoint',
			),
		).resolves.toBe('pat:acme-account:acme-pat');
		await expect(
			keyBuilder(
				{ tenantId: 'acme', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toThrow();
	});
});

describe('review 7', () => {
	it('marks publishing a property irreversible, and refuses a file event (no upload_file yet)', async () => {
		expect(liveChatEndpointMeta['configuration.publishProperty']).toMatchObject(
			{
				riskLevel: 'destructive',
				irreversible: true,
			},
		);
		await expect(
			createLiveChatOperation('agent.sendEvent')(context(), {
				chat_id: 'PJ0MRSHTDG',
				event: { type: 'file', url: 'https://cdn.text.com/file.png' },
			} as never),
		).rejects.toThrow(/Invalid input for livechat agent\.sendEvent/);
	});
});
