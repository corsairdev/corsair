import { createCorsair } from 'corsair';
import { baseten } from './index';

const plugin = baseten({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).baseten;
afterEach(() => jest.restoreAllMocks());

it('reads the available deployment regions through the management host', async () => {
	const response = { regions: [{ slug: 'us', display_name: 'United States' }] };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(api.regions.list({})).resolves.toEqual(response);
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.baseten.co/v1/regions',
	);
});

it('activates a deployment as an explicit destructive operation', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	await expect(
		api.deployments.activate({ modelId: 'model', deploymentId: 'prod' }),
	).resolves.toEqual({ success: true });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.baseten.co/v1/models/model/deployments/prod/activate',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(plugin.endpointMeta?.['deployments.activate']?.riskLevel).toBe(
		'destructive',
	);
});

it('routes non-streaming chat completions to the inference host', async () => {
	const response = {
		id: 'test',
		object: 'chat.completion',
		created: 1,
		model: 'example',
		choices: [
			{
				index: 0,
				message: { role: 'assistant', content: 'Hello' },
				finish_reason: 'stop',
			},
		],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.inference.chatCompletions({
			body: {
				model: 'example',
				messages: [{ role: 'user', content: 'Hi' }],
				stream: false,
			},
		}),
	).resolves.toMatchObject(response);
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://inference.baseten.co/v1/chat/completions',
	);
	expect(plugin.endpointMeta?.['inference.chatCompletions']?.riskLevel).toBe(
		'destructive',
	);
});
