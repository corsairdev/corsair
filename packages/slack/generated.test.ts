import { request } from 'corsair/http';
import { slackGeneratedEndpointMeta } from './endpoints/generated/catalog';
import { slackOperation, slackOperationIds } from './endpoints/manifest';
import { inputSchema, outputSchema } from './endpoints/openapi-schema';
import { createSlackOperation } from './endpoints/operations';
import type { SlackContext } from './index';
import { slack } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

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

const lastCall = () => {
	const [config, options] = mockRequest.mock.calls.at(-1) ?? [];
	return {
		token: config?.TOKEN as string,
		method: options?.url as string,
		form: new URLSearchParams(options?.body as string),
		mediaType: options?.mediaType as string,
	};
};

describe('generated Slack operations', () => {
	beforeEach(() => {
		mockRequest.mockReset();
		mockRequest.mockResolvedValue({ ok: true });
	});

	it('builds every operation, with schemas and meta', () => {
		expect(slackOperationIds.length).toBeGreaterThanOrEqual(95);
		for (const id of slackOperationIds) {
			const operation = slackOperation(id);
			expect(operation.id).toBe(id);
			expect(operation.method).toMatch(/^[a-zA-Z]+(\.[a-zA-Z]+)+$/);
			expect(['user', 'bot', 'both']).toContain(operation.token);
			expect(() => inputSchema(id)).not.toThrow();
			expect(() => outputSchema(id)).not.toThrow();
			expect(
				slackGeneratedEndpointMeta[
					id as keyof typeof slackGeneratedEndpointMeta
				],
			).toBeDefined();
		}
	});

	it('calls each Slack method from one operation only (hand-written included)', () => {
		const methods = slackOperationIds.map((id) => slackOperation(id).method);
		expect(new Set(methods).size).toBe(methods.length);
		for (const covered of [
			'chat.postMessage',
			'conversations.history',
			'search.messages',
			'users.info',
		]) {
			expect(methods).not.toContain(covered);
		}
	});

	it('merges into the plugin tree beside the hand-written operations', () => {
		const endpoints = slack({}).endpoints!;
		expect(typeof endpoints.messages.schedule).toBe('function');
		expect(typeof endpoints.messages.post).toBe('function');
		expect(typeof endpoints.reminders.add).toBe('function');
		expect(typeof endpoints.channels.getHistory).toBe('function');
		expect(typeof endpoints.channels.markRead).toBe('function');
	});

	it('sends form fields to the Web API method, arrays as JSON', async () => {
		await createSlackOperation('canvases.accessSet')(ctxWith(null), {
			canvas_id: 'F1',
			access_level: 'read',
			user_ids: ['U1', 'U2'],
		});
		const call = lastCall();
		expect(call.method).toBe('canvases.access.set');
		expect(call.mediaType).toBe('application/x-www-form-urlencoded');
		expect(call.form.get('canvas_id')).toBe('F1');
		expect(call.form.get('user_ids')).toBe('["U1","U2"]');
	});

	it('joins id lists Slack reads as comma-separated, keeps JSON for structured arrays', async () => {
		await createSlackOperation('userGroups.setUsers')(ctxWith(null), {
			usergroup: 'S1',
			users: ['U1', 'U2'],
		});
		expect(lastCall().form.get('users')).toBe('U1,U2');
		await createSlackOperation('userGroups.setUsers')(ctxWith(null), {
			usergroup: 'S1',
			users: '["U3","U4"]',
		});
		expect(lastCall().form.get('users')).toBe('U3,U4');
		await createSlackOperation('userGroups.setUsers')(ctxWith(null), {
			usergroup: 'S1',
			users: 'U5,U6',
		});
		expect(lastCall().form.get('users')).toBe('U5,U6');
		await createSlackOperation('canvases.edit')(ctxWith(null), {
			canvas_id: 'F1',
			changes: [{ operation: 'insert_at_end' }],
		});
		expect(lastCall().form.get('changes')).toBe(
			'[{"operation":"insert_at_end"}]',
		);
	});

	it('schedules as the bot by default, never sending as_user', async () => {
		await createSlackOperation('messages.schedule')(ctxWith('xoxp-user'), {
			channel: 'C1',
			post_at: 1900000000,
			text: 'later',
		});
		expect(lastCall().token).toBe('xoxb-bot');
		expect(lastCall().method).toBe('chat.scheduleMessage');
		expect(lastCall().form.has('as_user')).toBe(false);
	});

	it('schedules, lists and deletes as the person with as_user: true', async () => {
		const ctx = ctxWith('xoxp-user');
		await createSlackOperation('messages.schedule')(ctx, {
			channel: 'C1',
			post_at: 1900000000,
			text: 'later',
			as_user: true,
		});
		expect(lastCall().token).toBe('xoxp-user');
		expect(lastCall().form.has('as_user')).toBe(false);
		await createSlackOperation('messages.listScheduled')(ctx, {
			as_user: true,
		});
		expect(lastCall().token).toBe('xoxp-user');
		await createSlackOperation('messages.deleteScheduled')(ctx, {
			channel: 'C1',
			scheduled_message_id: 'Q1',
			as_user: true,
		});
		expect(lastCall().token).toBe('xoxp-user');
	});

	it('lists scheduled messages as the bot by default (same token that scheduled)', async () => {
		await createSlackOperation('messages.listScheduled')(
			ctxWith('xoxp-user'),
			{},
		);
		expect(lastCall().token).toBe('xoxb-bot');
	});

	it('reads with the person token when the connection has one', async () => {
		await createSlackOperation('pins.list')(ctxWith('xoxp-user'), {
			channel: 'D1',
		});
		expect(lastCall().token).toBe('xoxp-user');
		await createSlackOperation('pins.list')(ctxWith(null), { channel: 'C1' });
		expect(lastCall().token).toBe('xoxb-bot');
		await createSlackOperation('pins.list')(ctxWith('xoxp-user'), {
			channel: 'C1',
			as_user: false,
		});
		expect(lastCall().token).toBe('xoxb-bot');
	});

	it('runs user-only methods with the person token', async () => {
		await createSlackOperation('reminders.add')(ctxWith('xoxp-user'), {
			text: 'stand up',
			time: 'in 15 minutes',
		});
		expect(lastCall().token).toBe('xoxp-user');
		expect(lastCall().method).toBe('reminders.add');
	});

	it('fails a user-only method clearly when there is no user token', async () => {
		await expect(
			createSlackOperation('dnd.endSnooze')(ctxWith(null), {}),
		).rejects.toThrow(
			'slack.dnd.endSnooze acts as the person, and this Slack connection has no user token',
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('falls back to the bot when a read chose the person token but only the bot has the scope', async () => {
		mockRequest
			.mockResolvedValueOnce({
				ok: false,
				error: 'missing_scope',
				needed: 'team.billing:read',
			})
			.mockResolvedValueOnce({ ok: true, plan: 'free' });
		const result = await createSlackOperation('team.billingInfo')(
			ctxWith('xoxp-user'),
			{},
		);
		expect(result.plan).toBe('free');
		expect(mockRequest.mock.calls.map(([config]) => config.TOKEN)).toEqual([
			'xoxp-user',
			'xoxb-bot',
		]);
	});

	it('does not fall back when the caller asked for the person', async () => {
		mockRequest.mockResolvedValue({ ok: false, error: 'missing_scope' });
		await expect(
			createSlackOperation('team.billingInfo')(ctxWith('xoxp-user'), {
				as_user: true,
			}),
		).rejects.toThrow('missing_scope');
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('takes numbers for whole-number arguments Slack documents as strings', async () => {
		await createSlackOperation('dnd.setSnooze')(ctxWith('xoxp-user'), {
			num_minutes: 5,
		});
		expect(lastCall().form.get('num_minutes')).toBe('5');
	});

	it('does not drop retired reminder reads into the catalog', () => {
		expect(slackOperationIds).toContain('reminders.add');
		expect(slackOperationIds).not.toContain('reminders.list');
		expect(slackOperationIds).not.toContain('reminders.delete');
	});

	it('refuses unknown fields without quoting them', async () => {
		await expect(
			createSlackOperation('reminders.add')(ctxWith('xoxp-user'), {
				text: 'x',
				time: '1',
				secret_note: 'do not echo me',
			} as never),
		).rejects.toThrow(/1 unknown field; reminders\.add takes/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('adds which permission is missing to a missing_scope error', async () => {
		mockRequest.mockResolvedValue({
			ok: false,
			error: 'missing_scope',
			needed: 'reminders:write',
		});
		await expect(
			createSlackOperation('reminders.add')(ctxWith('xoxp-user'), {
				text: 'x',
				time: '1',
			}),
		).rejects.toThrow(
			'missing_scope (needs reminders:write). slack.reminders.add calls reminders.add; reconnect Slack',
		);
	});
});
