import { ApiError, request } from 'corsair/http';
import { pushbytechulus, pushbytechulusEndpointMeta } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key1', options: {} } as never;
}

function calls() {
	const plugin = pushbytechulus({ key: 'test-key1' });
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
	mockRequest.mockResolvedValue({ success: true });
});

describe('push by techulus endpoints', () => {
	it('sends a notification with the header key', async () => {
		const result = await calls().notifications.send(ctx(), {
			title: 'Hello',
			body: 'A short note',
		});
		expect(result).toEqual({ ok: true });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://push.techulus.com',
			HEADERS: { Accept: 'application/json', 'x-api-key': 'test-key1' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/api/v1/notify',
			body: { title: 'Hello', body: 'A short note' },
		});
	});

	it('sends an async notification', async () => {
		await calls().notifications.sendAsync(ctx(), {
			title: 'Hello',
			body: 'A short note',
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v1/notify-async',
		});
	});

	it('sends to a device group', async () => {
		await calls().notifications.sendToGroup(ctx(), {
			group_id: 'group1',
			title: 'Hello',
			body: 'A short note',
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v1/notify/group/group1',
		});
	});

	it('sends a webhook without the header key', async () => {
		await calls().notifications.webhook(ctx(), {
			title: 'Hello',
			body: 'A short note',
		});
		const { config, options } = sent();
		expect(config?.HEADERS).toEqual({ Accept: 'application/json' });
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/api/v1/notify/test-key1',
		});
	});

	it('invites a team member and does not echo the team key', async () => {
		const result = await calls().teams.invite(ctx(), {
			team: 'teamkey1',
			email: 'ada@example.com',
		});
		expect(result).toEqual({ ok: true });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/management/v1/teams/invite',
			body: { team: 'teamkey1', email: 'ada@example.com' },
		});
	});

	it('removes a team member', async () => {
		await calls().teams.remove(ctx(), {
			team: 'teamkey1',
			email: 'ada@example.com',
		});
		expect(sent().options).toMatchObject({
			method: 'DELETE',
			url: '/api/management/v1/teams/invite',
		});
	});

	it('rejects a group id with a slash', async () => {
		await expect(
			calls().notifications.sendToGroup(ctx(), {
				group_id: '../x',
				title: 'Hello',
				body: 'A short note',
			}),
		).rejects.toThrow('invalid group_id');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the path key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: 'https://push.techulus.com/api/v1/notify/test-key1',
				},
				{
					url: 'https://push.techulus.com/api/v1/notify/test-key1',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key1' },
				},
				'nope',
			),
		);
		const error = await calls()
			.notifications.webhook(ctx(), { title: 'Hello', body: 'A short note' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Push by Techulus HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key1');
	});

	it('rejects a key with control characters before sending it', async () => {
		await expect(
			calls().notifications.send(
				{ key: 'test-key\u0000', options: {} } as never,
				{ title: 'Hi', body: 'There' },
			),
		).rejects.toThrow('api_key');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('marks sends and invites as destructive', () => {
		for (const op of [
			'notifications.send',
			'notifications.sendAsync',
			'notifications.sendToGroup',
			'notifications.webhook',
			'teams.invite',
			'teams.remove',
		] as const) {
			expect(pushbytechulusEndpointMeta[op].riskLevel).toBe('destructive');
		}
	});
});
