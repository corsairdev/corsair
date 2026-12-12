import { ApiError, request } from 'corsair/http';
import { bugbug, bugbugEndpointMeta } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;
const TEST_ID = '123e4567-e89b-12d3-a456-426614174000';

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = bugbug({ key: 'test-key' });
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

describe('bugbug endpoints', () => {
	it('lists tests', async () => {
		mockRequest.mockResolvedValue({
			results: [{ id: TEST_ID, name: 'Login', notes: 'secret' }],
		});
		const result = await calls().tests.list(ctx(), {});
		expect(result).toEqual({ items: [{ id: TEST_ID, name: 'Login' }] });
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://api.bugbug.io',
			HEADERS: {
				Accept: 'application/json',
				Authorization: 'Token test-key',
			},
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({ method: 'GET', url: '/v2/tests/' });
	});

	it('lists suites', async () => {
		mockRequest.mockResolvedValue({
			results: [{ id: TEST_ID, name: 'Smoke' }],
		});
		await calls().suites.list(ctx(), {});
		expect(sent().options).toMatchObject({ method: 'GET', url: '/v2/suites/' });
	});

	it('starts a test run', async () => {
		mockRequest.mockResolvedValue({
			id: TEST_ID,
			status: 'queued',
			webappUrl: 'https://app.bugbug.io/run',
		});
		const result = await calls().runs.create(ctx(), { test_id: TEST_ID });
		expect(result).toEqual({ id: TEST_ID, status: 'queued' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/v2/testruns/',
			body: { testId: TEST_ID },
			mediaType: 'application/json',
		});
	});

	it('reads a test run', async () => {
		mockRequest.mockResolvedValue({
			id: TEST_ID,
			status: 'passed',
			finishedSteps: 2,
			totalSteps: 2,
			steps: [{ screenshot: 'nope' }],
		});
		const result = await calls().runs.get(ctx(), { run_id: TEST_ID });
		expect(result).toEqual({
			id: TEST_ID,
			status: 'passed',
			finished_steps: 2,
			total_steps: 2,
		});
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: `/v2/testruns/${TEST_ID}/`,
		});
	});

	it('rejects a test id that is not a uuid', async () => {
		await expect(
			calls().runs.create(ctx(), { test_id: '../etc' }),
		).rejects.toThrow('test_id is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://api.bugbug.io/v2/tests/?token=test-key',
				},
				{
					url: 'https://api.bugbug.io/v2/tests/',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.tests.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('BugBug HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});

	it('rejects a key with control characters before sending it', async () => {
		await expect(
			calls().tests.list({ key: 'test-key\u0000', options: {} } as never, {}),
		).rejects.toThrow('api_key');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('marks starting a cloud run as destructive', () => {
		expect(bugbugEndpointMeta['runs.create'].riskLevel).toBe('destructive');
	});
});
