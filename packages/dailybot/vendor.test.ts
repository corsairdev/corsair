// Literal requests and responses for Dailybot's public API: routes, bodies and fields from
// the API reference pages on dailybot.com/developers (each page's "Endpoints in this group"
// tables), and its Authentication, Errors and Rate limits pages. The agent routes were
// also called live with a self-registered agent key (see the PR); the payloads below are
// the documented shapes, trimmed to the fields each test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createDailybotOperation } from './endpoints';
import { dailybotOperations } from './endpoints/manifest';
import type { DailybotContext } from './index';
import { dailybot } from './index';

const KEY = 'dbk_live_6f2a9c1e7b3d4a8f0e5c2b9d';
const ORG_UUID = 'ba2371a9-81c7-4132-b9c4-a338561ec3a0';
const CHECKIN_UUID = '3f8b2c1d-7e6a-4b9f-a0d2-5c4e8f1a7b63';
const TEAM_UUID = 'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f';
const USER_UUID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, JSON body, headers]). */
function respond(replies: Array<[number, unknown, Record<string, string>?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [200, undefined];
		if (body === undefined) return new Response(null, { status, headers });
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof dailybot>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function keysOf(
	stored: Partial<Record<'api_key' | 'webhook_signature', string>>,
	tenantId?: string,
) {
	const get = (name: keyof typeof stored) => async () => stored[name] ?? null;
	return {
		...(tenantId ? { tenantId } : {}),
		keys: {
			get_api_key: get('api_key'),
			get_webhook_signature: get('webhook_signature'),
		},
	};
}

function context(key = KEY): DailybotContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as DailybotContext;
}

describe('Dailybot keys', () => {
	it('sends the key as X-API-KEY, with no prefix, to api.dailybot.com', async () => {
		respond([[200, { uuid: ORG_UUID, name: 'Acme Corp', plan: 'growth' }]]);
		const org = await createDailybotOperation('organization.get')(
			context(),
			{},
		);
		expect(sent[0]?.url).toBe('https://api.dailybot.com/v1/organization/');
		expect(sent[0]?.headers.get('x-api-key')).toBe(KEY);
		expect(sent[0]?.headers.get('authorization')).toBeNull();
		expect(org).toMatchObject({ uuid: ORG_UUID, plan: 'growth' });
	});

	it('applies the key and webhookSecret options to the default tenant only (X19)', async () => {
		const build = keyBuilderOf(
			dailybot({ key: KEY, webhookSecret: 'ZGVmYXVsdC1zZWNyZXQ' }),
		);
		await expect(build(keysOf({}), 'endpoint')).resolves.toBe(KEY);
		await expect(build(keysOf({}), 'webhook')).resolves.toBe(
			'ZGVmYXVsdC1zZWNyZXQ',
		);
		await expect(
			build(
				keysOf(
					{ api_key: 'dbk_acme_1b2c3d', webhook_signature: 'YWNtZQ' },
					'acme',
				),
				'endpoint',
			),
		).resolves.toBe('dbk_acme_1b2c3d');
		await expect(
			build(keysOf({ webhook_signature: 'YWNtZQ' }, 'acme'), 'webhook'),
		).resolves.toBe('YWNtZQ');
		// A named tenant with nothing stored is asked to connect, never handed the option.
		await expect(build(keysOf({}, 'acme'), 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(build(keysOf({}, 'acme'), 'webhook')).resolves.toBe('');
	});
});

describe('Dailybot requests', () => {
	it('lists check-ins with the documented filters and reads the page envelope', async () => {
		respond([
			[
				200,
				{
					count: 31,
					next: 'https://api.dailybot.com/v1/checkins/?page=2&page_size=30',
					previous: null,
					results: [
						{ uuid: CHECKIN_UUID, name: 'Daily standup', is_active: true },
					],
				},
			],
		]);
		const page = await createDailybotOperation('checkins.list')(context(), {
			search: 'standup',
			include_summary: false,
			page_size: 30,
		} as never);
		const url = new URL(sent[0]?.url ?? '');
		expect(`${url.origin}${url.pathname}`).toBe(
			'https://api.dailybot.com/v1/checkins/',
		);
		expect(url.searchParams.get('search')).toBe('standup');
		expect(url.searchParams.get('include_summary')).toBe('false');
		expect(url.searchParams.get('page_size')).toBe('30');
		expect(page).toMatchObject({
			count: 31,
			results: [{ name: 'Daily standup' }],
		});
	});

	it('sends a message with an interactive callback button as JSON', async () => {
		respond([
			[200, { bot_message_id: '$db/ae007b43-dde2-4fa9-bce3-71fb0975a249' }],
		]);
		const args = {
			message: 'Deploy billing-api 2.4.0 to production?',
			target_users: [USER_UUID],
			buttons: [
				{
					label: 'Approve',
					button_type: 'interactive',
					value: 'approve',
					callback_url:
						'https://approvals.acme.example/v1/decisions/req_9812?tenantId=acme',
				},
			],
		};
		const sentMessage = await createDailybotOperation('messages.send')(
			context(),
			args as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.dailybot.com/v1/send-message/');
		expect(sent[0]?.headers.get('content-type')).toContain('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual(args);
		expect(sentMessage).toMatchObject({
			bot_message_id: expect.stringMatching(/^\$db\//),
		});
	});

	it('takes a pending invitation id as an integer', async () => {
		respond([
			[200, { id: 4821, email: 'sam@acme.example', status: 'pending' }],
		]);
		await createDailybotOperation('invitations.get')(context(), { id: 4821 });
		expect(sent[0]?.url).toBe(
			'https://api.dailybot.com/v1/pending-invitations/4821/',
		);
		await expect(
			createDailybotOperation('invitations.get')(context(), {
				id: 'abc',
			} as never),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(1);
	});

	it('removes a team member by both path values and reads the empty 204', async () => {
		respond([[204, undefined]]);
		await createDailybotOperation('teamMembers.remove')(context(), {
			team_uuid: TEAM_UUID,
			user_uuid: USER_UUID,
		});
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			`https://api.dailybot.com/v1/teams/${TEAM_UUID}/member/${USER_UUID}/`,
		);
	});

	it('deregisters an agent webhook with the agent name in the DELETE body', async () => {
		respond([[204, undefined]]);
		await createDailybotOperation('agentWebhooks.deregister')(context(), {
			agent_name: 'release-bot',
		});
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe('https://api.dailybot.com/v1/agent-webhook/');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			agent_name: 'release-bot',
		});
	});

	it('posts an agent report', async () => {
		respond([
			[
				201,
				{
					uuid: 'f0e1d2c3-b4a5-4697-8879-6a5b4c3d2e1f',
					agent_name: 'release-bot',
				},
			],
		]);
		const report = await createDailybotOperation('agentReports.create')(
			context(),
			{
				agent_name: 'release-bot',
				content: 'Released billing-api 2.4.0 to production.',
				is_milestone: true,
			} as never,
		);
		expect(sent[0]?.url).toBe('https://api.dailybot.com/v1/agent-reports/');
		expect(JSON.parse(String(sent[0]?.body))).toMatchObject({
			agent_name: 'release-bot',
			is_milestone: true,
		});
		expect(report).toMatchObject({ agent_name: 'release-bot' });
	});

	it('encodes path values so an id cannot reach another route', async () => {
		respond([[200, { uuid: CHECKIN_UUID, name: 'Daily standup' }]]);
		await createDailybotOperation('checkins.get')(context(), {
			uuid: '../../me',
		} as never);
		expect(sent[0]?.url).toBe(
			'https://api.dailybot.com/v1/checkins/..%2F..%2Fme/',
		);
	});
});

describe('Dailybot errors', () => {
	it("keeps the errors page's plan_upgrade_required detail and drops the key", async () => {
		respond([
			[
				403,
				{
					detail: 'This endpoint requires a paid Dailybot plan.',
					code: 'plan_upgrade_required',
					upgrade_url: 'https://app.dailybot.com/billing/',
				},
			],
		]);
		const error = await createDailybotOperation('teams.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).message).toContain(
			'requires a paid Dailybot plan',
		);
		expect((error as ApiError).body).toMatchObject({
			code: 'plan_upgrade_required',
		});
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('names the failing field in a validation 400 (seen live)', async () => {
		respond([
			[
				400,
				{
					sender_type: 'System messages cannot be sent through the public API.',
				},
			],
		]);
		const error = await createDailybotOperation('agentMessages.send')(
			context(),
			{
				agent_name: 'release-bot',
				content: 'Deploy of billing-api 2.4.0 finished.',
				sender_type: 'human',
			} as never,
		).catch((caught: unknown) => caught);
		expect((error as ApiError).message).toBe(
			'Dailybot 400: sender_type: System messages cannot be sent through the public API.',
		);
	});

	it('refuses sender_type system before sending (the public API answers 400)', async () => {
		respond([[200, {}]]);
		await expect(
			createDailybotOperation('agentMessages.send')(context(), {
				agent_name: 'release-bot',
				content: 'Deploy of billing-api 2.4.0 finished.',
				sender_type: 'system',
			} as never),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it('retries a 429 after Retry-After, then succeeds', async () => {
		respond([
			[
				429,
				{ detail: 'Request was throttled.', code: 'throttled' },
				{ 'retry-after': '1' },
			],
			[200, { uuid: ORG_UUID, name: 'Acme Corp' }],
		]);
		const org = await createDailybotOperation('organization.get')(
			context(),
			{},
		);
		expect(sent).toHaveLength(2);
		expect(org).toMatchObject({ name: 'Acme Corp' });
	}, 10_000);
});

describe('Dailybot operations', () => {
	const plugin = dailybot();
	const meta = plugin.endpointMeta as Record<
		string,
		{ riskLevel: string; irreversible?: boolean; description: string }
	>;

	it('needs approval for what reaches people, changes access, runs automations or exposes a secret', () => {
		for (const id of [
			'messages.send',
			'conversations.open',
			'emails.send',
			'agentEmails.send',
			'kudos.give',
			'kudos.boost',
			'invitations.create',
			'teamMembers.add',
			'checkins.create',
			'checkins.updateConfig',
			'checkinResponses.create',
			'checkinResponses.replace',
			'checkinResponses.update',
			'formResponses.create',
			'forms.updateConfig',
			'workflows.create',
			'workflows.update',
			'workflows.trigger',
			'webhookSubscriptions.create',
			'agentWebhooks.register',
			// A live claim link makes whoever opens it an admin (rule 15).
			'agentClaim.getLink',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'messages.send',
			'emails.send',
			'kudos.give',
			'invitations.create',
			'workflows.trigger',
			'workflows.delete',
			'labels.delete',
			'formResponses.delete',
		]) {
			expect([id, meta[id]?.irreversible]).toEqual([id, true]);
		}
		// Archived check-ins and forms come back; a removed member can be added again.
		for (const id of [
			'checkins.archive',
			'forms.archive',
			'teamMembers.remove',
		]) {
			expect([id, meta[id]?.riskLevel, meta[id]?.irreversible]).toEqual([
				id,
				'destructive',
				undefined,
			]);
		}
		expect(meta['agentClaim.getLink']?.description).toContain(
			'Treat it as a secret',
		);
		expect(meta['emails.send']?.description).toContain('20 a day');
	});

	it('reads lists and the agent inbox, and writes reports and labels', () => {
		for (const id of [
			'checkins.list',
			'checkins.listPending',
			'me.get',
			'organization.get',
			'agentHealth.get',
			'agentMessages.list',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'read']);
		}
		for (const id of [
			'agentReports.create',
			'agentMessages.markRead',
			'labels.create',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'write']);
		}
		expect(meta['agentReports.create']?.description).toContain('any plan');
	});

	it('leaves out the Beta Plan routes, the commands platform and the sign-in routes', () => {
		expect(Object.keys(meta)).toHaveLength(111);
		const routes = dailybotOperations.map((operation) => operation.path);
		for (const left of [
			/^\/v1\/plan\//,
			/^\/v1\/platform\//,
			/oauth/,
			/^\/v1\/followups\//,
			/^\/v1\/agent\/register\//,
			/update-metadata/,
		]) {
			expect([
				String(left),
				routes.filter((route) => left.test(route)),
			]).toEqual([String(left), []]);
		}
	});
});
