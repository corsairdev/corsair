// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { govee, goveeEndpointSchemas } from './index';
import { smoke } from './smoke';

const plugin = govee({ key: 'local-access' });
const api = createCorsair({ plugins: [plugin] }).govee.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof goveeEndpointSchemas;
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
		Object.keys(goveeEndpointSchemas).sort(),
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
			'https://openapi.api.govee.com/router/api/v1/' + path,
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
		expect(headers.get('Govee-API-Key')).toBe('local-access');
		expect(
			init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		).toEqual(body);
	});
}

it('reads through the stored account', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['devices.list'].fixture));
	expect(await smoke('stored-test')).toEqual(cases['devices.list'].fixture);
});
it('keeps default keys out of other tenants and rejects header injection', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	for (const client of [
		createCorsair({ plugins: [plugin], multiTenancy: true }).withTenant(
			'other',
		),
		createCorsair({ plugins: [govee({ key: 'bad\r\nheader' })] }),
	]) {
		await expect(client.govee.api.devices.list({})).rejects.toThrow();
	}
	expect(fetcher).not.toHaveBeenCalled();
});
it('reports throttling without exposing the response or replaying', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('sensitive', {
			status: 429,
			headers: { 'retry-after': '61' },
		}),
	);
	await expect(api.devices.list({})).rejects.toThrow('request failed (429)');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('accepts the documented sensor state and generates request identifiers', async () => {
	const sample = {
		requestId: '6efd6c77-a0ec-4a0c-8e35-e88f73ce76ea',
		msg: 'success',
		code: 200,
		payload: {
			sku: 'H5140',
			device: 'FD:C8:DC:1E:D5:51:65:24',
			capabilities: [
				{
					type: 'devices.capabilities.online',
					instance: 'online',
					state: { value: true },
				},
				{
					type: 'devices.capabilities.property',
					instance: 'carbonDioxideConcentration',
					state: { value: 1590 },
				},
				{
					type: 'devices.capabilities.property',
					instance: 'sensorTemperature',
					state: { value: 79.52 },
				},
				{
					type: 'devices.capabilities.property',
					instance: 'sensorHumidity',
					state: { value: 61.2 },
				},
			],
		},
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(sample));
	expect(
		await api.devices.getState({
			sku: sample.payload.sku,
			device: sample.payload.device,
		}),
	).toEqual(sample);
	expect(
		JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body)).requestId,
	).toMatch(/^[a-f0-9-]{36}$/);
});
it('accepts empty accounts and rejects missing data', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 200, data: [] }))
		.mockResolvedValueOnce(Response.json({ code: 200 }));
	expect((await api.devices.list({})).data).toEqual([]);
	await expect(api.devices.list({})).rejects.toThrow('Invalid Govee response');
});
it('does not replay a control when the vendor rejects it or the connection breaks', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 400, msg: 'sensitive' }))
		.mockRejectedValueOnce(new Error('sensitive'));
	const args = {
		sku: 'H6057',
		device: 'lamp',
		capability: {
			type: 'devices.capabilities.dynamic_scene',
			instance: 'lightScene',
			value: { paramId: 4280, id: 3853 },
		},
	};
	await expect(api.devices.control(args)).rejects.toThrow(
		'Govee rejected the request (400)',
	);
	await expect(api.devices.control(args)).rejects.toThrow('Check the outcome');
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('retries a throttled device list through the SDK', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json({ code: 200, data: [] }));
	expect((await api.devices.list({})).data).toEqual([]);
	expect(fetcher).toHaveBeenCalledTimes(2);
});
