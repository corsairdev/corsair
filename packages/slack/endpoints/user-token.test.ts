import { makeSlackRequest, SlackAPIError } from '../client';
import type { SlackContext } from '../index';
import { getHistory, getReplies, list, listMine } from './channels';
import { search } from './messages';

jest.mock('../client', () => ({
	...jest.requireActual('../client'),
	makeSlackRequest: jest.fn().mockResolvedValue({ ok: true }),
}));

const mocked = makeSlackRequest as jest.Mock;

type Keys = {
	get_access_token?: () => Promise<string | null>;
	get_user_token?: () => Promise<string | null>;
};

// The endpoints read only key, keys, db and endpoints; a full SlackContext
// carries the whole plugin runtime, so the stand-in is cast once, here.
const ctxOf = (key: string, keys?: Keys): SlackContext =>
	({ key, keys, db: {}, endpoints: {} }) as unknown as SlackContext;

const connected = (user: string | null) =>
	ctxOf('xoxb-bot', {
		get_access_token: async () => 'xoxb-bot',
		get_user_token: async () => user,
	});

const tokenUsed = () => mocked.mock.calls.at(-1)?.[1];

describe('slack user token', () => {
	beforeEach(() => mocked.mockClear());

	it.each([
		['search', () => search(connected('xoxp-u'), { query: 'x' })],
		['history', () => getHistory(connected('xoxp-u'), { channel: 'D1' })],
		[
			'replies',
			() => getReplies(connected('xoxp-u'), { channel: 'D1', ts: '1' }),
		],
		['users.conversations', () => listMine(connected('xoxp-u'), {})],
		// The same token as history, so a DM it lists is one history can read.
		['conversations.list', () => list(connected('xoxp-u'), { types: 'im' })],
	])('%s uses the user token when present', async (_n, run) => {
		await run();
		expect(tokenUsed()).toBe('xoxp-u');
	});

	it('conversations.list keeps the bot token when the connection has no user token', async () => {
		await list(connected(null), { types: 'im' });
		expect(tokenUsed()).toBe('xoxb-bot');
	});

	it('conversations.list falls back to the bot when the user token lacks the scope', async () => {
		mocked.mockRejectedValueOnce(
			new SlackAPIError('missing_scope', 'missing_scope'),
		);
		await list(connected('xoxp-u'), { types: 'public_channel' });
		expect(mocked.mock.calls.map((c) => c[1])).toEqual(['xoxp-u', 'xoxb-bot']);
	});

	it('conversations.list does not retry other errors as the bot', async () => {
		mocked.mockRejectedValueOnce(
			new SlackAPIError('ratelimited', 'ratelimited'),
		);
		await expect(list(connected('xoxp-u'), { types: 'im' })).rejects.toThrow(
			'ratelimited',
		);
		expect(mocked).toHaveBeenCalledTimes(1);
	});

	it('keeps the bot token when the connection has no user token', async () => {
		await search(connected(null), { query: 'x' });
		expect(tokenUsed()).toBe('xoxb-bot');
	});

	it('keeps the bot token without a key manager', async () => {
		await search(ctxOf('xoxb-bot'), { query: 'x' });
		expect(tokenUsed()).toBe('xoxb-bot');
	});

	it('keeps a key the caller chose over the stored user token', async () => {
		const ctx = ctxOf('xoxb-other', {
			get_access_token: async () => 'xoxb-bot',
			get_user_token: async () => 'xoxp-u',
		});
		await search(ctx, { query: 'x' });
		expect(tokenUsed()).toBe('xoxb-other');
	});

	it('falls back when the keystore throws', async () => {
		const ctx = ctxOf('xoxb-bot', {
			get_access_token: async () => 'xoxb-bot',
			get_user_token: async () => {
				throw new Error('boom');
			},
		});
		await getHistory(ctx, { channel: 'C1' });
		expect(tokenUsed()).toBe('xoxb-bot');
	});

	it('rejects listMine input its schema does not allow', async () => {
		// A wrong type on purpose: the schema, not TypeScript, must refuse it at runtime.
		await expect(
			listMine(connected('xoxp-u'), { limit: 'many' as unknown as number }),
		).rejects.toThrow();
	});

	it('saves the channels listMine returns, as list does', async () => {
		mocked.mockResolvedValueOnce({
			ok: true,
			channels: [{ id: 'C1', name: 'internal' }],
		});
		const upsertByEntityId = jest.fn().mockResolvedValue(undefined);
		const ctx = {
			...connected('xoxp-u'),
			db: {
				channels: {
					upsertByEntityId,
					findByEntityId: jest.fn().mockResolvedValue(null),
				},
			},
		} as unknown as SlackContext;
		await listMine(ctx, {});
		expect(upsertByEntityId).toHaveBeenCalledTimes(1);
		expect(upsertByEntityId).toHaveBeenCalledWith('C1', {
			id: 'C1',
			name: 'internal',
		});
	});

	it('merges a sparser row onto the stored one instead of replacing it', async () => {
		mocked.mockResolvedValueOnce({
			ok: true,
			channels: [{ id: 'C1', name: 'internal' }],
		});
		const upsertByEntityId = jest.fn().mockResolvedValue(undefined);
		const findByEntityId = jest.fn().mockResolvedValue({
			data: { id: 'C1', name: 'old', topic: { value: 'hi' }, num_members: 4 },
		});
		const ctx = {
			...connected('xoxp-u'),
			db: { channels: { upsertByEntityId, findByEntityId } },
		} as unknown as SlackContext;
		await listMine(ctx, {});
		expect(upsertByEntityId).toHaveBeenCalledWith('C1', {
			id: 'C1',
			name: 'internal',
			topic: { value: 'hi' },
			num_members: 4,
		});
	});
});
