// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { homeassistant, homeassistantEndpointSchemas } from './index';

const plugin = homeassistant({
	baseUrl: 'https://home.example.org:8123/lovelace/0?tab=1#view',
	key: 'test-only',
});
const api = createCorsair({ plugins: [plugin] }).homeassistant.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof homeassistantEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	body?: object;
	risk: string;

	code?: number;
	accept?: string;
	content?: string;
	expect?: unknown;
	raw?: string;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Keep the wire fixtures independent of the plugin route builder.
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(name: Operation, args: object): Promise<unknown> {
	const [group, action] = name.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(homeassistantEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});

for (const [
	name,
	{
		args,
		fixture,
		raw,
		method,
		path,
		query,
		body,
		code = 200,
		accept = 'application/json',
		content,
		risk,
		expect: expected,
	},
] of Object.entries(cases)) {
	it(name + ' matches the vendor request and approval level', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(code === 204 ? null : (raw ?? JSON.stringify(fixture)), {
				status: code,
				headers: { 'Content-Type': accept },
			}),
		);
		expect(docs.apiExamples[name]?.args).toEqual(args);
		const result = await invoke(name as Operation, args);
		expect(result).toEqual(expected !== undefined ? expected : fixture);
		expect(plugin.endpointMeta?.[name as Operation]?.riskLevel).toBe(risk);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		const address = new URL(String(url));
		expect(address.origin + address.pathname).toBe(
			'https://home.example.org:8123/api/' + path,
		);
		expect(Array.from(address.searchParams.entries())).toEqual(
			Object.entries(query),
		);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		expect(headers.get('Accept')).toBe(accept);
		expect(headers.get('Content-Type')).toBe(
			content ?? (body === undefined ? null : 'application/json'),
		);
		expect(headers.get('authorization')).toBe('Bearer test-only');
		expect(init?.body).toEqual(
			body === undefined ? undefined : JSON.stringify(body),
		);
	});
}
it('preserves customer attributes on read and replace while withholding media credentials', async () => {
	const attributes = {
		secret: 'your verification code is 123456',
		token: 'https://example.com/reset-password/{{token}}?token=abc',
		authorization: null,
		webhook_url: 'custom',
	};
	const row = { entity_id: 'camera.entry', state: 'idle', attributes };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				...row,
				attributes: {
					...attributes,
					access_token: 'sensitive',
					entity_picture: '/image',
				},
			}),
		)
		.mockResolvedValueOnce(Response.json(row));
	const result = await api.states.get({ entity_id: row.entity_id });
	expect(result).toEqual(row);
	await api.states.set({ ...row, attributes: result.attributes ?? {} });
	expect(JSON.parse(String(fetcher.mock.calls[1]![1]?.body))).toEqual({
		state: 'idle',
		attributes,
	});
});
it('returns service data when requested', async () => {
	const response = {
		changed_states: [],
		service_response: { 'weather.forecast_home': { forecast: [] } },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(
		await api.services.call({
			domain: 'weather',
			service: 'get_forecasts',
			data: { entity_id: 'weather.forecast_home', type: 'daily' },
			return_response: true,
		}),
	).toEqual(response);
	expect(String(fetcher.mock.calls[0]![0])).toContain('?return_response=');
});
it('never replays an ambiguous device action or exposes vendor errors', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(
			new Response('private', {
				status: 429,
				headers: { 'retry-after': '61' },
			}),
		)
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json([]));
	await expect(
		api.services.call({
			domain: 'lock',
			service: 'unlock',
			data: { entity_id: 'lock.front' },
		}),
	).rejects.toThrow('Check the outcome before retrying');
	expect(fetcher).toHaveBeenCalledTimes(1);
	await expect(api.states.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 61000,
		message: expect.not.stringContaining('private'),
	});
	await expect(api.states.list({})).rejects.toThrow('Invalid');
	expect(await api.states.list({})).toEqual([]);
	await expect(
		api.services.call({ domain: '..', service: 'start', data: {} }),
	).rejects.toThrow('domain');
});

it('rejects a logbook context with an entity before sending', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.history.logbook({ entity: ['light.kitchen'], context_id: 'abc' }),
	).rejects.toThrow('context_id');
	expect(fetcher).not.toHaveBeenCalled();
});
it('renews a rejected single action once and never replays a second 401', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 401 }));
	const { pack } = await import('./auth');
	const refresh = jest
		.fn()
		.mockResolvedValue(pack('https://ha.example.org', 'renewed'));
	const ctx = {
		key: pack('https://ha.example.org', 'initial'),
		_refreshAuth: refresh,
	};
	await expect(
		plugin.endpoints!.services.call(ctx as never, {
			domain: 'light',
			service: 'turn_on',
			data: { entity_id: 'light.kitchen' },
		}),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledTimes(2);
	expect(
		new Headers(fetcher.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer renewed');
});
