import { createCorsair } from 'corsair';
import { baseten } from './index';

const key = 'test-key';
const { api } = createCorsair({
	encryptDataAtRest: false,
	plugins: [baseten({ key })],
}).baseten;

const model = {
	id: 'model:test',
	created_at: '2026-11-30T12:00:00Z',
	name: 'Model example',
	deployments_count: 1,
	production_deployment_id: 'deployment:test',
	development_deployment_id: null,
	instance_type_name: 'A10G',
	team_name: 'Example',
};

const deployment = {
	id: 'deployment:test',
	created_at: model.created_at,
	name: 'prod',
	model_id: model.id,
	is_production: true,
	is_development: false,
	status: 'SCALED_TO_ZERO',
	active_replica_count: 0,
	autoscaling_settings: null,
	instance_type_name: null,
	environment: null,
	request_backpressure_settings: { policy: null },
};

afterEach(() => jest.restoreAllMocks());

it('lists models with the bearer credential and exact name filter', async () => {
	const response = { models: [model] };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(api.models.list({ name: model.name })).resolves.toEqual(
		response,
	);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://api.baseten.co/v1/models?name=Model%20example',
	);
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
});

it('gets a model and encodes its ID', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(model));
	await expect(api.models.get({ modelId: model.id })).resolves.toEqual(model);
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://api.baseten.co/v1/models/model%3Atest',
	);
});

it('lists deployments with an optional exact name filter', async () => {
	const response = { deployments: [deployment] };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.deployments.list({ modelId: model.id, name: 'prod' }),
	).resolves.toEqual(response);
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://api.baseten.co/v1/models/model%3Atest/deployments?name=prod',
	);
});

it('gets a deployment under the selected model and preserves its status', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(deployment));
	await expect(
		api.deployments.get({ modelId: model.id, deploymentId: deployment.id }),
	).resolves.toEqual(deployment);
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://api.baseten.co/v1/models/model%3Atest/deployments/deployment%3Atest',
	);
});

it('paginates Model APIs and sends each team ID as a separate parameter', async () => {
	const response = {
		items: [
			{
				name: 'example',
				display_name: 'Example',
				description: 'Example model',
				release_date: '2026-11-01',
				invoke_url: 'https://inference.baseten.co',
				context_length: 8192,
				cost_per_million_input_tokens: '0.13',
				cost_per_million_cached_input_tokens: null,
				cost_per_million_output_tokens: 0.5,
				rate_limits: [],
				team_details: [],
			},
		],
		pagination: { has_more: true, cursor: 'next' },
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.modelApis.list({
			cursor: 'this/+',
			limit: 20,
			teamIds: ['team-a', 'team-b'],
			addedOnly: false,
		}),
	).resolves.toEqual(response);
	const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/v1/model_apis');
	expect(url.searchParams.getAll('team_ids')).toEqual(['team-a', 'team-b']);
	expect(url.searchParams.get('cursor')).toBe('this/+');
	expect(url.searchParams.get('limit')).toBe('20');
	expect(url.searchParams.get('added_only')).toBe('false');
});

it('does not send dot segments as resource IDs', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(api.deployments.list({ modelId: '..' })).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});

it('rejects malformed success envelopes', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ models: null }));
	await expect(api.models.list({})).rejects.toThrow('unexpected response');
});

it('retries a rate-limited read using the delay in the provider response', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ retry_after: 0, error: 'Limit exceeded' },
				{ status: 429 },
			),
		)
		.mockResolvedValueOnce(Response.json({ models: [] }));
	await expect(api.models.list({})).resolves.toEqual({ models: [] });
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('preserves the retry hint but redacts the request and provider error body', async () => {
	const { api: limited } = createCorsair({
		encryptDataAtRest: false,
		plugins: [
			baseten({
				key,
				errorHandlers: {
					RATE_LIMIT_ERROR: {
						match: () => true,
						handler: async () => ({ maxRetries: 0 }),
					},
				},
			}),
		],
	}).baseten;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ retry_after: 37, error: 'Echoed model: ' + model.id },
				{ status: 429 },
			),
		);
	await expect(limited.models.get({ modelId: model.id })).rejects.toMatchObject(
		{
			status: 429,
			retryAfter: 37000,
			body: undefined,
			request: { method: 'GET', url: '/models/{model_id}' },
		},
	);
});
