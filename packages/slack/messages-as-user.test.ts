import { request } from 'corsair/http';
import { deleteMessage, postMessage, update } from './endpoints/messages';
import type { SlackContext } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
jest.mock('corsair/core', () => ({ logEventFromContext: jest.fn() }));

const mockRequest = request as jest.Mock;

const ctxWith = (user: string | null) =>
	({
		key: 'xoxb-bot',
		keys: {
			get_access_token: async () => 'xoxb-bot',
			get_user_token: async () => user,
		},
		db: {},
	}) as unknown as SlackContext;

const tokenUsed = () => JSON.stringify(mockRequest.mock.calls[0]);

describe('messages acting as the user', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		mockRequest.mockResolvedValue({ ok: true });
	});

	it('posts with the bot token by default', async () => {
		await postMessage(ctxWith('xoxp-user'), { channel: 'C1', text: 'hi' });
		expect(tokenUsed()).toContain('xoxb-bot');
		expect(tokenUsed()).not.toContain('xoxp-user');
	});

	it.each([
		[
			'post',
			() =>
				postMessage(ctxWith('xoxp-user'), {
					channel: 'D1',
					text: 'hi',
					as_user: true,
				}),
		],
		[
			'update',
			() =>
				update(ctxWith('xoxp-user'), {
					channel: 'D1',
					ts: '1',
					text: 'hi',
					as_user: true,
				}),
		],
		[
			'delete',
			() =>
				deleteMessage(ctxWith('xoxp-user'), {
					channel: 'D1',
					ts: '1',
					as_user: true,
				}),
		],
	])('%s uses the user token when as_user is true', async (_n, run) => {
		await run();
		expect(tokenUsed()).toContain('xoxp-user');
		expect(tokenUsed()).not.toContain('xoxb-bot');
	});

	it('fails instead of falling back to the bot when there is no user token', async () => {
		await expect(
			postMessage(ctxWith(null), { channel: 'D1', text: 'hi', as_user: true }),
		).rejects.toThrow('has no user token');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it("never sends Slack's retired as_user field", async () => {
		await postMessage(ctxWith('xoxp-user'), {
			channel: 'D1',
			text: 'hi',
			as_user: true,
		});
		await deleteMessage(ctxWith('xoxp-user'), {
			channel: 'D1',
			ts: '1',
			as_user: true,
		});
		for (const call of mockRequest.mock.calls) {
			expect(JSON.stringify(call[1])).not.toContain('as_user');
		}
	});

	it('says when a chosen key, not a missing sign-in, blocks acting as the user', async () => {
		const ctx = {
			key: 'xoxb-chosen',
			keys: {
				get_access_token: async () => 'xoxb-bot',
				get_user_token: async () => 'xoxp-user',
			},
			db: {},
		} as unknown as SlackContext;
		await expect(
			postMessage(ctx, { channel: 'D1', text: 'hi', as_user: true }),
		).rejects.toThrow('key chosen by the caller');
	});

	it('says when the stored user token could not be read', async () => {
		const ctx = {
			key: 'xoxb-bot',
			keys: {
				get_access_token: async () => 'xoxb-bot',
				get_user_token: async () => {
					throw new Error('vault down');
				},
			},
			db: {},
		} as unknown as SlackContext;
		await expect(
			postMessage(ctx, { channel: 'D1', text: 'hi', as_user: true }),
		).rejects.toThrow('could not be read');
	});
});
