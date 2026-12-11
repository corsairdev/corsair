import { ApiError } from 'corsair/http';
import { pumbleErrorMessage, pumbleStatusOf } from './client';
import { createPumbleOperation } from './endpoints';
import { pumbleEndpointMeta } from './endpoints/catalog';
import { PumbleManifestSchema, pumbleManifest } from './endpoints/manifest';
import { getPumbleInputSchema } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { PumbleContext } from './index';

// Pumble's own behaviour, seen live 2026-12-08 through the API Keys addon
// (pumble-api-keys.addons.marketplace.cake.com): the key in the ApiKey header,
// every upstream error as HTTP 403 with the real status in `code`, wrapped
// channel and message pages, and bodiless edits and deletes.

const KEY = 'pumble-test-key-7c41e9';
const CHANNEL = '68c90291898b4634d41a852c';
const MESSAGE = '68b2345c7518f59c33b81db9';
const USER = '6800b09c46b38741a2691ea1';

type Call = {
	url: URL;
	method: string;
	headers: Record<string, string>;
	// `unknown` because each call's JSON body differs.
	body: unknown;
};

let calls: Call[] = [];

/** Answers each fetch with the next reply in order (the last one repeats). */
function replies(
	...answers: Array<{
		status: number;
		// `unknown` because each case answers its own body.
		body?: unknown;
		contentType?: string;
		headers?: Record<string, string>;
	}>
) {
	let index = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: new URL(String(input)),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		const answer = answers[Math.min(index++, answers.length - 1)];
		const type = answer?.contentType ?? 'application/json';
		return new Response(
			answer?.body === undefined
				? null
				: typeof answer.body === 'string'
					? answer.body
					: JSON.stringify(answer.body),
			{
				status: answer?.status ?? 200,
				headers: {
					...(answer?.body === undefined ? {} : { 'content-type': type }),
					...answer?.headers,
				},
			},
		);
	});
}

function ctx(): PumbleContext {
	return {
		key: KEY,
		options: {},
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		endpoints: {},
		$getAccountId: async () => 'test-account',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PumbleContext;
}

async function failure(run: () => Promise<unknown>): Promise<ApiError> {
	try {
		await run();
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

function handlerFor(error: Error): string {
	const entry = Object.entries(errorHandlers).find(([, h]) => h.match(error));
	return entry?.[0] ?? 'none';
}

const MESSAGE_BODY = {
	id: MESSAGE,
	workspaceId: '6800b09c46b38741a2691ea0',
	channelId: CHANNEL,
	author: USER,
	authorAppId: null,
	text: 'Release 2.4.0 is out.',
	timestamp: '2026-12-08T10:00:00.000Z',
	timestampMilli: 1796724000000,
	subtype: '',
	reactions: [{ user: USER, code: ':thumbsup:' }],
	linkPreviews: [],
	isFollowing: false,
	threadRootInfo: null,
	threadReplyInfo: null,
	files: [],
	deleted: false,
	edited: false,
	localId: 'b5e1c0a4',
	attachments: [],
	savedTimestampMilli: 0,
	blocks: null,
	meta: null,
	quote: null,
};

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('Pumble credential and host', () => {
	it('sends the key in ApiKey to the API Keys addon, with no Authorization', async () => {
		replies({ status: 200, body: [] });
		await createPumbleOperation('users.list')(ctx(), {});
		expect(calls[0]?.url.href).toBe(
			'https://pumble-api-keys.addons.marketplace.cake.com/listUsers',
		);
		expect(calls[0]?.headers.apikey).toBe(KEY);
		expect(calls[0]?.headers.authorization).toBeUndefined();
	});

	it('reports a wrong key (403 Invalid key, text) as a sign-in problem', async () => {
		replies({ status: 403, body: 'Invalid key', contentType: 'text/html' });
		const error = await failure(() =>
			createPumbleOperation('users.me')(ctx(), {}),
		);
		expect(error.status).toBe(403);
		expect(error.message).toBe('Pumble 403: Invalid key');
		expect(handlerFor(error)).toBe('AUTH_ERROR');
	});
});

describe('Pumble status in the error code', () => {
	it.each([
		[404100, 'Not found', 404, 'NOT_FOUND_ERROR'],
		[400000, 'Bad request', 400, 'BAD_REQUEST_ERROR'],
		[403000, 'You can not access this resource', 403, 'AUTH_ERROR'],
	])('maps 403 code %i (%s) to %i', async (code, message, status, handler) => {
		replies({
			status: 403,
			body: { message, localizedMessage: message, code },
		});
		const error = await failure(() =>
			createPumbleOperation('messages.get')(ctx(), {
				messageId: MESSAGE,
				channelId: CHANNEL,
			}),
		);
		expect(error.status).toBe(status);
		expect(error.message).toBe(`Pumble ${status}: ${message} (${code})`);
		expect(handlerFor(error)).toBe(handler);
	});

	it("maps the addon's own body check to a bad request", async () => {
		replies({
			status: 403,
			body: { error: 'Invalid request body: code & expiresAt are required' },
		});
		const error = await failure(() =>
			createPumbleOperation('users.setCustomStatus')(ctx(), {
				code: ':coffee:',
				expiresAt: 1796725800000,
			}),
		);
		expect(error.status).toBe(400);
		expect(handlerFor(error)).toBe('BAD_REQUEST_ERROR');
	});

	it('keeps any other 403 as it is', () => {
		expect(
			pumbleStatusOf(403, { error: 'Failed to fetch workspace users' }),
		).toBe(403);
		expect(pumbleStatusOf(403, 'Invalid key')).toBe(403);
		expect(pumbleStatusOf(403, { code: 'x' })).toBe(403);
		expect(pumbleStatusOf(403, { code: 12 })).toBe(403);
		expect(pumbleStatusOf(500, { code: 404100 })).toBe(500);
	});

	it('retries a rate limit that arrives as code 429000', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			replies(
				{
					status: 403,
					body: {
						message: 'Too many requests',
						localizedMessage: 'Too many requests',
						code: 429000,
					},
				},
				{ status: 200, body: [] },
			);
			const pending = createPumbleOperation('channels.list')(ctx(), {});
			await jest.advanceTimersByTimeAsync(1_000);
			await expect(pending).resolves.toEqual([]);
			expect(calls).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it('waits the Retry-After sent with code 429000', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			replies(
				{
					status: 403,
					body: { message: 'Too many requests', code: 429000 },
					headers: { 'retry-after': '3' },
				},
				{ status: 200, body: [] },
			);
			const pending = createPumbleOperation('channels.list')(ctx(), {});
			await jest.advanceTimersByTimeAsync(2_999);
			expect(calls).toHaveLength(1);
			await jest.advanceTimersByTimeAsync(1);
			await expect(pending).resolves.toEqual([]);
			expect(calls).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it('fails at once when code 429000 asks to wait past a minute', async () => {
		replies({
			status: 403,
			body: { message: 'Too many requests', code: 429000 },
			headers: { 'retry-after': '120' },
		});
		const error = await failure(() =>
			createPumbleOperation('channels.list')(ctx(), {}),
		);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(120_000);
		expect(calls).toHaveLength(1);
		expect(handlerFor(error)).toBe('RATE_LIMIT_ERROR');
	});

	it('names the code next to the reason', () => {
		expect(
			pumbleErrorMessage(404, 'Not Found', {
				message: 'Not found',
				code: 404100,
			}),
		).toBe('Pumble 404: Not found (404100)');
	});
});

describe('Pumble one-of inputs', () => {
	it.each([
		['messages.search', {}, 'text, from, in'],
		['messages.search', { in: [], text: '' }, 'text, from, in'],
		['messages.send', { text: 'hi' }, 'channelId, channel'],
		['messages.list', { limit: 5 }, 'channelId, channel'],
		['channels.get', {}, 'channelId, channel'],
		['messages.sendDirect', { text: 'hi' }, 'userId, email'],
		[
			'messages.sendGroupDirect',
			{ text: 'hi', userIds: [] },
			'userIds, emails',
		],
	] as const)(
		'refuses %s with none of them, before sending',
		async (id, input, names) => {
			replies({ status: 200, body: {} });
			await expect(createPumbleOperation(id)(ctx(), input)).rejects.toThrow(
				`Invalid input for pumble ${id}: input: send one of ${names}`,
			);
			expect(calls).toHaveLength(0);
		},
	);

	it('puts the rule in the published input schema', () => {
		const search = getPumbleInputSchema('messages.search');
		expect(search.safeParse({}).success).toBe(false);
		expect(search.safeParse({ in: [CHANNEL] }).success).toBe(true);
		const direct = getPumbleInputSchema('messages.sendDirect');
		expect(direct.safeParse({ text: 'hi' }).success).toBe(false);
		expect(direct.safeParse({ text: 'hi', userId: USER }).success).toBe(true);
	});

	it('takes a channel by name', async () => {
		replies({ status: 200, body: { id: MESSAGE, channelId: CHANNEL } });
		await expect(
			createPumbleOperation('messages.send')(ctx(), {
				channel: 'general',
				text: 'Release 2.4.0 is out.',
			}),
		).resolves.toEqual({ id: MESSAGE, channelId: CHANNEL });
		expect(calls[0]?.body).toEqual({
			channel: 'general',
			text: 'Release 2.4.0 is out.',
		});
	});

	it('searches with one filter', async () => {
		replies({
			status: 200,
			body: { content: [MESSAGE_BODY], totalElements: 1, hasMore: false },
		});
		const page = await createPumbleOperation('messages.search')(ctx(), {
			in: [CHANNEL],
		});
		expect(page.totalElements).toBe(1);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.body).toEqual({ in: [CHANNEL] });
	});
});

describe('Pumble answers as seen live', () => {
	it('reads a channel page of messages, hasMoreAfter null included', async () => {
		replies({
			status: 200,
			body: {
				hasMoreAfter: null,
				hasMoreBefore: false,
				messages: [MESSAGE_BODY],
			},
		});
		const page = await createPumbleOperation('messages.list')(ctx(), {
			channelId: CHANNEL,
			cursor: MESSAGE,
			strategy: 'BEFORE',
			limit: 2,
		});
		expect(page.messages?.[0]?.reactions?.[0]?.code).toBe(':thumbsup:');
		expect(page.hasMoreAfter).toBeNull();
		const query = calls[0]?.url.searchParams;
		expect(query?.get('cursor')).toBe(MESSAGE);
		expect(query?.get('strategy')).toBe('BEFORE');
	});

	it('reads a channel wrapped with its members and pins', async () => {
		replies({
			status: 200,
			body: {
				channel: {
					id: CHANNEL,
					workspaceId: '6800b09c46b38741a2691ea0',
					channelType: 'PUBLIC',
					name: 'general',
					description: '',
					addedById: null,
					desktopNotificationPreferences: null,
					mobileNotificationPreferences: null,
					managerIds: [USER],
				},
				pinnedMessages: [],
				users: [USER],
			},
		});
		const info = await createPumbleOperation('channels.get')(ctx(), {
			channel: 'general',
		});
		expect(info.channel?.id).toBe(CHANNEL);
		expect(info.users).toEqual([USER]);
		expect(calls[0]?.url.searchParams.get('channel')).toBe('general');
	});

	it('reads thread replies as a list', async () => {
		replies({
			status: 200,
			body: [
				{
					...MESSAGE_BODY,
					threadReplyInfo: {
						rootId: MESSAGE,
						replySentToChannel: false,
						rootText: 'Release 2.4.0 is out.',
					},
				},
			],
		});
		const replies_ = await createPumbleOperation('messages.listReplies')(
			ctx(),
			{
				rootMessageId: MESSAGE,
				channelId: CHANNEL,
			},
		);
		expect(replies_[0]?.threadReplyInfo?.rootId).toBe(MESSAGE);
	});

	it.each([
		[
			'messages.update',
			{ messageId: MESSAGE, channelId: CHANNEL, text: 'Edited.' },
		],
		['messages.delete', { messageId: MESSAGE, channelId: CHANNEL }],
		['scheduledMessages.delete', { scheduledMessageId: MESSAGE }],
		['users.setCustomStatus', { code: ':coffee:', expiresAt: 1796725800000 }],
	] as const)('takes the empty 200 of %s as success', async (id, input) => {
		replies({ status: 200 });
		await expect(createPumbleOperation(id)(ctx(), input)).resolves.toEqual({
			success: true,
		});
	});

	it('takes the reaction status', async () => {
		replies({ status: 200, body: { status: 'ok' } });
		await expect(
			createPumbleOperation('reactions.remove')(ctx(), {
				messageId: MESSAGE,
				reaction: ':thumbsup:',
			}),
		).resolves.toEqual({ status: 'ok' });
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url.searchParams.get('reaction')).toBe(':thumbsup:');
	});

	it.each([[undefined], [{}]])(
		'takes a channel add answered %p',
		async (body) => {
			replies({ status: 200, body });
			await expect(
				createPumbleOperation('channels.addUsers')(ctx(), {
					channelId: CHANNEL,
					userIds: [USER],
				}),
			).resolves.toEqual(body === undefined ? { success: true } : {});
		},
	);

	it('schedules with sendAt in epoch milliseconds and refuses a date string', async () => {
		replies({ status: 200, body: { id: MESSAGE, channelId: CHANNEL } });
		const create = createPumbleOperation('scheduledMessages.create');
		await expect(
			create(ctx(), {
				channelId: CHANNEL,
				text: 'Standup in 10 minutes.',
				// @ts-expect-error sendAt is a number of milliseconds
				sendAt: '2026-12-15T16:00:00Z',
			}),
		).rejects.toThrow('Invalid input for pumble scheduledMessages.create');
		expect(calls).toHaveLength(0);
		await create(ctx(), {
			channelId: CHANNEL,
			text: 'Standup in 10 minutes.',
			sendAt: 1797436800000,
		});
		expect(calls[0]?.body).toEqual({
			channelId: CHANNEL,
			text: 'Standup in 10 minutes.',
			sendAt: 1797436800000,
		});
	});

	it('requires expiresAt on a custom status', async () => {
		replies({ status: 200 });
		const setStatus = createPumbleOperation('users.setCustomStatus');
		await expect(
			// @ts-expect-error expiresAt is required
			setStatus(ctx(), { code: ':coffee:' }),
		).rejects.toThrow('Invalid input for pumble users.setCustomStatus');
		expect(calls).toHaveLength(0);
	});
});

describe('Pumble risk levels', () => {
	it('rates messages to people destructive and irreversible', () => {
		for (const id of [
			'messages.send',
			'messages.reply',
			'messages.sendDirect',
			'messages.sendGroupDirect',
		] as const) {
			expect(pumbleEndpointMeta[id]).toMatchObject({
				riskLevel: 'destructive',
				irreversible: true,
			});
		}
	});

	it('rates a channel creation destructive but not irreversible', () => {
		expect(pumbleEndpointMeta['channels.create']).toMatchObject({
			riskLevel: 'destructive',
		});
		expect(pumbleEndpointMeta['channels.create']).not.toHaveProperty(
			'irreversible',
			true,
		);
	});

	it('rates the POST search a read and a reaction removal undoable', () => {
		expect(pumbleEndpointMeta['messages.search'].riskLevel).toBe('read');
		expect(pumbleEndpointMeta['reactions.remove']).toMatchObject({
			riskLevel: 'destructive',
		});
		expect(pumbleEndpointMeta['reactions.remove']).not.toHaveProperty(
			'irreversible',
			true,
		);
	});
});

describe('Pumble manifest', () => {
	it('requires an output schema on every JSON route', () => {
		expect(PumbleManifestSchema.safeParse(pumbleManifest).success).toBe(true);
		const withoutOutput = {
			...pumbleManifest,
			operations: pumbleManifest.operations.map((operation) =>
				operation.id === 'users.me'
					? { ...operation, output: undefined }
					: operation,
			),
		};
		const parsed = PumbleManifestSchema.safeParse(withoutOutput);
		expect(parsed.success).toBe(false);
		expect(parsed.error?.issues[0]?.message).toBe(
			'a JSON response needs an output schema',
		);
	});
});
