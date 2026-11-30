import { ApiError } from 'corsair/http';
import { resolveBasetenTarget } from './auth';
import { deployedEndpoints, deployedRoute } from './endpoints/deployed';
import type { BasetenContext } from './index';
import { baseten, basetenEndpointsNested } from './index';

// Baseten specifics on top of the generic suites: the three hosts, the
// hand-written deployed-model calls and the Model APIs inference routes.

type Captured = {
	url: string;
	method: string;
	headers: Headers;
	body: unknown;
};
let calls: Captured[] = [];

function reply(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return new Response(
			body === undefined ? null : JSON.stringify(body),
			body === undefined
				? { status }
				: { status, headers: { 'content-type': 'application/json' } },
		);
	});
}

const KEY = 'baseten_live_like_key';

function ctx(): BasetenContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BasetenContext;
}

beforeEach(() => {
	calls = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe('hosts', () => {
	it('sends management routes to api.baseten.co', async () => {
		const target = await resolveBasetenTarget({ key: KEY });
		expect(target.base).toBe('https://api.baseten.co');
		expect(target.headers).toEqual({ Authorization: `Bearer ${KEY}` });
	});

	it('accepts the inference host and deployed model and chain hosts', async () => {
		for (const host of [
			'inference.baseten.co',
			'model-abcd1234.api.baseten.co',
			'chain-chn12345.api.baseten.co',
			'model-abcd1234-prod-us.api.baseten.co',
		]) {
			await expect(resolveBasetenTarget({ key: KEY }, host)).resolves.toEqual(
				expect.objectContaining({ base: `https://${host}` }),
			);
		}
	});

	it('refuses to send the key to any other host', async () => {
		for (const host of [
			'evil.example.com',
			'model-abcd1234.api.baseten.co.evil.com',
			'api.baseten.co@evil.com',
			'model-ABC.api.baseten.co',
		]) {
			await expect(resolveBasetenTarget({ key: KEY }, host)).rejects.toThrow(
				'non-Baseten host',
			);
		}
	});
});

describe('deployed routes', () => {
	it('defaults to the production environment', () => {
		expect(deployedRoute('model', 'abcd1234', {}, 'predict')).toEqual({
			host: 'model-abcd1234.api.baseten.co',
			path: '/production/predict',
			pathParameters: {},
		});
		expect(
			deployedRoute('model', 'abcd1234', { environment: 'production' }, 'wake')
				.path,
		).toBe('/production/wake');
	});

	it('routes to an environment, a deployment, development or a region', () => {
		expect(
			deployedRoute('model', 'abcd1234', { environment: 'staging' }, 'predict'),
		).toEqual({
			host: 'model-abcd1234.api.baseten.co',
			path: '/environments/{env_name}/predict',
			pathParameters: { env_name: 'staging' },
		});
		expect(
			deployedRoute(
				'chain',
				'chn12345',
				{ deploymentId: 'wxyz5678' },
				'run_remote',
			),
		).toEqual({
			host: 'chain-chn12345.api.baseten.co',
			path: '/deployment/{deployment_id}/run_remote',
			pathParameters: { deployment_id: 'wxyz5678' },
		});
		expect(
			deployedRoute('model', 'abcd1234', { development: true }, 'async_predict')
				.path,
		).toBe('/development/async_predict');
		expect(
			deployedRoute(
				'model',
				'abcd1234',
				{ regionalEnvironment: 'prod-us' },
				'predict',
			),
		).toEqual({
			host: 'model-abcd1234-prod-us.api.baseten.co',
			path: '/predict',
			pathParameters: {},
		});
	});
});

describe('deployed calls', () => {
	it('predict posts the raw input and returns the raw output', async () => {
		reply(200, { text: 'hi' });
		const out = await deployedEndpoints.predict(ctx(), {
			modelId: 'abcd1234',
			environment: 'staging',
			input: { prompt: 'Hello' },
		});
		expect(out).toEqual({ text: 'hi' });
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe(
			'https://model-abcd1234.api.baseten.co/environments/staging/predict',
		);
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(calls[0]?.body).toEqual({ prompt: 'Hello' });
	});

	it('predict keeps a non-object output (a list or a string)', async () => {
		reply(200, [0.1, 0.2]);
		await expect(
			deployedEndpoints.predict(ctx(), { modelId: 'abcd1234', input: 'x' }),
		).resolves.toEqual([0.1, 0.2]);
	});

	it('asyncPredict wraps the input and maps the options', async () => {
		reply(201, { request_id: 'req123' });
		const out = await deployedEndpoints.asyncPredict(ctx(), {
			modelId: 'abcd1234',
			deploymentId: 'wxyz5678',
			input: { prompt: 'Hello' },
			webhookEndpoint: 'https://example.com/hook',
			priority: 1,
			maxTimeInQueueSeconds: 60,
			inferenceRetryConfig: { max_attempts: 2 },
		});
		expect(out).toEqual({ request_id: 'req123' });
		expect(calls[0]?.url).toBe(
			'https://model-abcd1234.api.baseten.co/deployment/wxyz5678/async_predict',
		);
		expect(calls[0]?.body).toEqual({
			model_input: { prompt: 'Hello' },
			webhook_endpoint: 'https://example.com/hook',
			priority: 1,
			max_time_in_queue_seconds: 60,
			inference_retry_config: { max_attempts: 2 },
		});
	});

	it('runRemote and asyncRunRemote go to the chain host', async () => {
		reply(200, 'Hello Ada');
		await expect(
			deployedEndpoints.runRemote(ctx(), {
				chainId: 'chn12345',
				input: { names: ['Ada'] },
			}),
		).resolves.toBe('Hello Ada');
		expect(calls[0]?.url).toBe(
			'https://chain-chn12345.api.baseten.co/production/run_remote',
		);
		jest.restoreAllMocks();
		reply(201, { request_id: 'req9' });
		await deployedEndpoints.asyncRunRemote(ctx(), {
			chainId: 'chn12345',
			development: true,
			input: { names: ['Ada'] },
		});
		expect(calls[1]?.url).toBe(
			'https://chain-chn12345.api.baseten.co/development/async_run_remote',
		);
		expect(calls[1]?.body).toEqual({ model_input: { names: ['Ada'] } });
	});

	it('accepts a regional host label of exactly 63 characters', async () => {
		reply(202, undefined);
		await expect(
			deployedEndpoints.wake(ctx(), {
				modelId: 'abcd1234',
				regionalEnvironment: 'r'.repeat(48),
			}),
		).resolves.toEqual({ accepted: true });
	});

	it('reads and cancels an async request on the model or chain host', async () => {
		reply(200, {
			request_id: 'req123',
			model_id: 'abcd1234',
			deployment_id: 'wxyz5678',
			status: 'QUEUED',
			webhook_status: 'PENDING',
			created_at: '2026-12-01T00:00:00Z',
			status_at: '2026-12-01T00:00:01Z',
			errors: [],
		});
		const status = await deployedEndpoints.getAsyncRequest(ctx(), {
			modelId: 'abcd1234',
			requestId: 'req123',
		});
		expect(status.status).toBe('QUEUED');
		expect(calls[0]?.url).toBe(
			'https://model-abcd1234.api.baseten.co/async_request/req123',
		);
		jest.restoreAllMocks();
		reply(200, { request_id: 'req123', canceled: true, message: 'ok' });
		await deployedEndpoints.cancelAsyncRequest(ctx(), {
			chainId: 'chn12345',
			requestId: 'req123',
		});
		expect(calls[1]?.method).toBe('DELETE');
		expect(calls[1]?.url).toBe(
			'https://chain-chn12345.api.baseten.co/async_request/req123',
		);
	});

	it('reads the async queue status', async () => {
		reply(200, {
			model_id: 'abcd1234',
			deployment_id: 'wxyz5678',
			num_queued_requests: 2,
			num_in_progress_requests: 1,
		});
		const out = await deployedEndpoints.getAsyncQueueStatus(ctx(), {
			modelId: 'abcd1234',
		});
		expect(out.num_queued_requests).toBe(2);
		expect(calls[0]?.url).toBe(
			'https://model-abcd1234.api.baseten.co/production/async_queue_status',
		);
	});

	it('wake accepts a 202 with no body', async () => {
		reply(202, undefined);
		await expect(
			deployedEndpoints.wake(ctx(), {
				modelId: 'abcd1234',
				regionalEnvironment: 'prod-us',
			}),
		).resolves.toEqual({ accepted: true });
		expect(calls[0]?.url).toBe(
			'https://model-abcd1234-prod-us.api.baseten.co/wake',
		);
	});

	it('refuses two targets, bad ids and a missing model or chain', async () => {
		reply(200, {});
		await expect(
			deployedEndpoints.predict(ctx(), {
				modelId: 'abcd1234',
				environment: 'staging',
				deploymentId: 'wxyz5678',
				input: {},
			}),
		).rejects.toThrow('Pick one of');
		await expect(
			deployedEndpoints.predict(ctx(), {
				modelId: 'evil.com/x',
				input: {},
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			deployedEndpoints.getAsyncRequest(ctx(), { requestId: 'req1' }),
		).rejects.toThrow('modelId or chainId');
		// A misspelt target is refused, not dropped (which would call production).
		await expect(
			deployedEndpoints.asyncPredict(ctx(), {
				modelId: 'abcd1234',
				// @ts-expect-error misspelt on purpose
				deploymentID: 'wxyz5678',
				input: {},
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			deployedEndpoints.asyncPredict(ctx(), {
				modelId: 'abcd1234',
				input: {},
				webhookEndpoint: 'http://example.com/hook',
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			deployedEndpoints.runRemote(ctx(), {
				chainId: 'chn12345',
				// @ts-expect-error a chain takes its run_remote arguments as an object
				input: 'Ada',
			}),
		).rejects.toThrow('Invalid input');
		await expect(
			deployedEndpoints.wake(ctx(), {
				modelId: 'abcd1234',
				regionalEnvironment: 'r'.repeat(49),
			}),
		).rejects.toThrow('too long for a host name');
		expect(calls).toHaveLength(0);
	});

	it('keeps the status of a failed call and drops the key', async () => {
		reply(429, {
			error: `rate limited for ${KEY}`,
			error_code: 'rate_limited',
		});
		jest.useFakeTimers({ advanceTimers: true });
		const failure = deployedEndpoints
			.predict(ctx(), { modelId: 'abcd1234', input: {} })
			.catch((error: unknown) => error);
		await jest.runAllTimersAsync();
		const error = await failure;
		jest.useRealTimers();
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(JSON.stringify((error as ApiError).body)).not.toContain(KEY);
		expect((error as ApiError).message).not.toContain(KEY);
	});
});

describe('Model APIs inference', () => {
	it('sends chat completions to inference.baseten.co without stream', async () => {
		reply(200, {
			id: 'chatcmpl-1',
			object: 'chat.completion',
			created: 1,
			model: 'deepseek-ai/DeepSeek-V4.1-Flash',
			choices: [
				{
					index: 0,
					message: { role: 'assistant', content: 'Hello there' },
					finish_reason: 'stop',
				},
			],
		});
		const out = await basetenEndpointsNested.inference.chatCompletions(ctx(), {
			model: 'deepseek-ai/DeepSeek-V4.1-Flash',
			messages: [{ role: 'user', content: 'Hi' }],
			max_tokens: 8,
		});
		expect(out.choices?.[0]?.message?.content).toBe('Hello there');
		expect(calls[0]?.url).toBe(
			'https://inference.baseten.co/v1/chat/completions',
		);
		expect(calls[0]?.body).toEqual({
			model: 'deepseek-ai/DeepSeek-V4.1-Flash',
			messages: [{ role: 'user', content: 'Hi' }],
			max_tokens: 8,
		});
		// The plugin reads one JSON reply: `stream` is not an input.
		await expect(
			basetenEndpointsNested.inference.chatCompletions(ctx(), {
				model: 'm',
				messages: [{ role: 'user', content: 'Hi' }],
				// @ts-expect-error streaming is not part of the input
				stream: true,
			}),
		).rejects.toThrow('unknown field');
		await expect(
			basetenEndpointsNested.inference.responses(ctx(), {
				model: 'm',
				input: 'Hi',
				// @ts-expect-error streaming is not part of the input
				stream: true,
			}),
		).rejects.toThrow('unknown field');
		expect(calls).toHaveLength(1);
	});

	it('replays an assistant tool call with null content', async () => {
		reply(200, { id: 'c2', model: 'm', choices: [] });
		await basetenEndpointsNested.inference.chatCompletions(ctx(), {
			model: 'm',
			messages: [
				{ role: 'user', content: 'Weather in Paris?' },
				{
					role: 'assistant',
					content: null,
					tool_calls: [
						{
							id: 'call_1',
							type: 'function',
							function: { name: 'weather', arguments: '{"city":"Paris"}' },
						},
					],
				},
				{ role: 'tool', tool_call_id: 'call_1', content: '18C' },
			],
		});
		expect(calls[0]?.body).toMatchObject({
			messages: [{}, { role: 'assistant', content: null }, { role: 'tool' }],
		});
	});

	it('marks every inference call that runs a model as destructive', () => {
		const meta = baseten().endpointMeta ?? {};
		for (const id of [
			'inference.chatCompletions',
			'inference.responses',
			'inference.messages',
			'inference.predict',
			'inference.asyncPredict',
			'inference.runRemote',
			'inference.asyncRunRemote',
			'inference.wake',
		]) {
			expect(meta[id as keyof typeof meta]?.riskLevel).toBe('destructive');
		}
		expect(meta['inference.getAsyncRequest']?.riskLevel).toBe('read');
		expect(meta['deployments.deactivate']?.riskLevel).toBe('destructive');
		expect(meta['models.delete']?.riskLevel).toBe('destructive');
		expect(meta['secrets.list']?.riskLevel).toBe('read');
		expect(meta['serviceAccounts.update']?.riskLevel).toBe('destructive');
	});
});
