import { ApiError, request } from 'corsair/http';
import { planly } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;
const TEAM = '874d98cd-34e4-4865-85f4-e9f16172a26f';

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = planly({ key: 'test-key' });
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

describe('planly endpoints', () => {
	it('lists teams with a bearer token and drops pictures', async () => {
		mockRequest.mockResolvedValue({
			data: [{ id: TEAM, name: 'My team', picture: 'secret', role: 1 }],
			error: null,
		});
		const result = await calls().teams.list(ctx(), {});
		expect(result).toEqual({ items: [{ id: TEAM, name: 'My team', role: 1 }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://app.planly.com',
			HEADERS: {
				Accept: 'application/json',
				Authorization: 'Bearer test-key',
			},
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({ method: 'POST', url: '/api/teams/list' });
		expect(options?.body).toBeUndefined();
	});

	it('reads credits by team id', async () => {
		mockRequest.mockResolvedValue({ data: 12, error: null });
		const result = await calls().credits.get(ctx(), { team_id: TEAM });
		expect(result).toEqual({ credits: 12 });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/api/v2/ai/credits',
			query: { teamId: TEAM },
		});
	});

	it('returns a media id and drops the signed upload url', async () => {
		mockRequest.mockResolvedValue({
			mediaId: '8deb9b93-38ad-448b-ac4b-3bfbc7307214',
			uploadUrl: 'https://s3.example/file?X-Amz-Credential=AKIAEXAMPLE',
			error: null,
		});
		const result = await calls().media.start(ctx(), {
			team_id: TEAM,
			content_length: 1024,
			content_type: 'image/png',
		});
		expect(result).toEqual({
			media_id: '8deb9b93-38ad-448b-ac4b-3bfbc7307214',
		});
		expect(JSON.stringify(result)).not.toContain('AKIA');
		expect(JSON.stringify(result)).not.toContain('uploadUrl');
	});

	it('lists members without email addresses', async () => {
		mockRequest.mockResolvedValue([
			{ id: TEAM, fullname: 'Someone', email: 'person@example.com', role: 1 },
		]);
		const result = await calls().teams.users(ctx(), { id: TEAM });
		expect(result).toEqual({ users: [{ id: TEAM, name: 'Someone', role: 1 }] });
	});

	it('deletes a team with the id query', async () => {
		mockRequest.mockResolvedValue({ data: true, error: null });
		await calls().teams.delete(ctx(), { id: TEAM });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v2/team/delete',
			query: { id: TEAM },
		});
	});

	it('pages media with a cursor and returns the next cursor', async () => {
		mockRequest.mockResolvedValue({
			data: {
				next: 'WyJuZXh0Il0=',
				totalNumberOfRows: 18,
				rows: [
					{
						id: '868e0307-ea7b-4760-8bc0-89b807bbae16',
						mimeType: 'image/png',
						contentUri: 'https://cdn.example/file.png',
					},
				],
			},
			error: null,
		});
		const result = await calls().media.list(ctx(), {
			team_id: TEAM,
			page_size: 1,
			cursor: 'WyJwcmV2Il0=',
		});
		expect(result).toEqual({
			items: [
				{ id: '868e0307-ea7b-4760-8bc0-89b807bbae16', mime_type: 'image/png' },
			],
			next: 'WyJuZXh0Il0=',
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v2/media/list',
			body: {
				teamId: TEAM,
				pagination: { cursor: 'WyJwcmV2Il0=', pageSize: 1 },
			},
		});
	});

	it('lists schedule groups and schedules without a next cursor on the last page', async () => {
		mockRequest.mockResolvedValue({
			data: { rows: [{ id: TEAM, status: 1 }], next: null },
			error: null,
		});
		await expect(
			calls().groups.list(ctx(), { team_id: TEAM }),
		).resolves.toEqual({ items: [{ id: TEAM }] });
		expect(sent().options).toMatchObject({
			url: '/api/v2/schedule-groups/list',
			body: { teamId: TEAM },
		});
		await expect(
			calls().schedules.list(ctx(), { team_id: TEAM }),
		).resolves.toEqual({ items: [{ id: TEAM, status: 1 }] });
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			url: '/api/v2/schedules/list',
		});
	});

	it('keeps an empty page', async () => {
		mockRequest.mockResolvedValue({ data: { rows: [] }, error: null });
		await expect(calls().media.list(ctx(), { team_id: TEAM })).resolves.toEqual(
			{ items: [] },
		);
	});

	it('completes a prompt', async () => {
		mockRequest.mockResolvedValue({
			data: { id: 'cmpl-1', choices: [{ text: 'A caption' }] },
		});
		await expect(
			calls().prompts.complete(ctx(), {
				team_id: TEAM,
				prompt: 'Write a short caption',
				n: 1,
			}),
		).resolves.toEqual({ texts: ['A caption'] });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v2/ai/complete',
			body: { teamId: TEAM, prompt: 'Write a short caption', n: 1 },
		});
	});

	it('lists channels by team_id', async () => {
		mockRequest.mockResolvedValue({
			data: [
				{
					id: TEAM,
					name: 'handle',
					social_network: 'tiktok_business',
					url: 'https://www.tiktok.com/@handle',
				},
			],
			error: null,
		});
		await expect(
			calls().channels.list(ctx(), { team_id: TEAM }),
		).resolves.toEqual({
			items: [{ id: TEAM, name: 'handle', network: 'tiktok_business' }],
		});
		expect(sent().options).toMatchObject({
			url: '/api/v2/channels/list',
			body: { team_id: TEAM },
		});
	});

	it('imports media from an https url', async () => {
		mockRequest.mockResolvedValue({ data: { id: TEAM }, error: null });
		await expect(
			calls().media.import(ctx(), {
				team_id: TEAM,
				url: 'https://example.com/photo.png',
			}),
		).resolves.toEqual({ media_id: TEAM });
		expect(sent().options).toMatchObject({
			url: '/api/v2/media/import-from-url',
			body: { teamId: TEAM, url: 'https://example.com/photo.png' },
		});
	});

	it('deletes media only on a confirmed response', async () => {
		mockRequest.mockResolvedValue({ data: true, error: null });
		await expect(calls().media.delete(ctx(), { ids: [TEAM] })).resolves.toEqual(
			{ ok: true },
		);
		expect(sent().options).toMatchObject({
			url: '/api/v2/media/delete',
			body: { ids: [TEAM] },
		});
		mockRequest.mockResolvedValue(undefined);
		await expect(calls().media.delete(ctx(), { ids: [TEAM] })).rejects.toThrow(
			'unexpected response',
		);
	});

	it('creates and renames a team', async () => {
		mockRequest.mockResolvedValue({ data: { teamId: TEAM }, error: null });
		await expect(
			calls().teams.create(ctx(), { name: 'New Team' }),
		).resolves.toEqual({ team_id: TEAM });
		expect(sent().options).toMatchObject({
			url: '/api/v2/team/create',
			body: { name: 'New Team' },
		});
		mockRequest.mockResolvedValue({ data: null, error: null });
		await expect(
			calls().teams.edit(ctx(), { team_id: TEAM, name: 'Updated Name' }),
		).resolves.toEqual({ ok: true });
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			url: '/api/v2/team/edit',
			body: { teamId: TEAM, name: 'Updated Name' },
		});
	});

	it('rejects malformed bodies instead of returning empty results', async () => {
		mockRequest.mockResolvedValue(undefined);
		await expect(calls().teams.list(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
		mockRequest.mockResolvedValue({ data: [{ name: 'no id' }], error: null });
		await expect(calls().teams.list(ctx(), {})).rejects.toThrow(
			'unexpected response',
		);
		mockRequest.mockResolvedValue({ data: null, error: null });
		await expect(calls().credits.get(ctx(), { team_id: TEAM })).rejects.toThrow(
			'unexpected response',
		);
	});

	it('marks prompt completion destructive', () => {
		expect(planly().endpointMeta?.['prompts.complete']?.riskLevel).toBe(
			'destructive',
		);
	});

	it('rejects an id that is not a uuid', async () => {
		await expect(calls().teams.get(ctx(), { id: '../x' })).rejects.toThrow(
			'id is invalid',
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('hides a vendor error message', async () => {
		mockRequest.mockResolvedValue({
			data: null,
			error: 'secret planly failure',
		});
		await expect(calls().teams.list(ctx(), {})).rejects.toThrow(
			'Planly request failed',
		);
	});

	it('strips the key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: 'https://app.planly.com/api/teams/list',
					headers: { Authorization: 'Bearer test-key' },
				},
				{
					url: 'https://app.planly.com/api/teams/list',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { error: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.teams.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Planly HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
