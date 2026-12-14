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
