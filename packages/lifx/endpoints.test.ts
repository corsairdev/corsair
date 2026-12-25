// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { lifx, lifxEndpointSchemas } from './index';
import { smoke } from './smoke';

const plugin = lifx({ key: 'local-access' });
const api = createCorsair({ plugins: [plugin] }).lifx.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof lifxEndpointSchemas;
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
		Object.keys(lifxEndpointSchemas).sort(),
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
			'https://api.lifx.com/v1/' + path,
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
		expect(headers.get('Authorization')).toBe('Bearer local-access');
		expect(
			init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		).toEqual(body);
	});
}

it('reads through the stored account', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['lights.list'].fixture));
	expect(await smoke('stored-test')).toEqual(cases['lights.list'].fixture);
});
it('keeps default keys out of other tenants and rejects header injection', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	for (const client of [
		createCorsair({ plugins: [plugin], multiTenancy: true }).withTenant(
			'other',
		),
		createCorsair({ plugins: [lifx({ key: 'bad\r\nheader' })] }),
	]) {
		await expect(client.lifx.api.lights.list({})).rejects.toThrow();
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
	await expect(api.lights.list({})).rejects.toThrow('request failed (429)');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('reads strip, tile, and switch responses and empty lists', async () => {
	for (const example of [
		[
			{
				id: 'd073d528d80f',
				uuid: '021e0518-e5bc-4432-a42a-73f4a7d0ddbd',
				label: 'MyZ',
				connected: true,
				power: 'on',
				color: { hue: 0, saturation: 1, kelvin: 3500 },
				brightness: 0.29999237048905164,
				zones: {
					count: 8,
					zones: [
						{ brightness: 0.3, hue: 0, kelvin: 3500, saturation: 1, zone: 0 },
						{ brightness: 0.3, hue: 60, kelvin: 3500, saturation: 1, zone: 1 },
						{ brightness: 0.3, hue: 40, kelvin: 3500, saturation: 1, zone: 2 },
						{ brightness: 0.3, hue: 127, kelvin: 3500, saturation: 1, zone: 3 },
						{ brightness: 0.3, hue: 294, kelvin: 3500, saturation: 1, zone: 4 },
						{
							brightness: 0.3,
							hue: 238.99,
							kelvin: 3500,
							saturation: 1,
							zone: 5,
						},
						{ brightness: 0.3, hue: 271, kelvin: 3500, saturation: 1, zone: 6 },
						{ brightness: 0.3, hue: 271, kelvin: 3500, saturation: 1, zone: 7 },
					],
				},
				effect: 'OFF',
				group: { id: 'f2b54076395411e9a0757200055bf1c0', name: 'Kitchen' },
				location: { id: 'f2c1aa82395411e9a0757200055bf1c0', name: 'Home' },
				product: {
					name: 'LIFX Z',
					identifier: 'lifx_z2',
					company: 'LIFX',
					capabilities: {
						has_color: true,
						has_variable_color_temp: true,
						has_ir: false,
						has_chain: false,
						has_multizone: true,
						min_kelvin: 2500,
						max_kelvin: 9000,
					},
					product_id: 32,
					vendor_id: 1,
				},
				last_seen: '2019-02-25T23:40:56Z',
				seconds_since_seen: 0,
			},
		],
		[
			{
				id: 'd073d5fb93d8',
				uuid: '02507649-8240-4b67-8cee-4def40e5989e',
				label: 'MyTile',
				connected: true,
				power: 'on',
				color: { hue: 38.83726253147174, saturation: 1, kelvin: 3500 },
				brightness: 0.09999237048905166,
				effect: 'OFF',
				chain: {
					count: 2,
					children: [
						{ height: 8, index: 0, user_x: 0, user_y: 0, width: 8 },
						{ height: 8, index: 1, user_x: 1, user_y: 0, width: 8 },
					],
				},
				group: { id: 'f2b54076395411e9a0757200055bf1c0', name: 'Kitchen' },
				location: { id: 'f2c1aa82395411e9a0757200055bf1c0', name: 'Home' },
				product: {
					name: 'LIFX Tile',
					identifier: 'lifx_tile',
					company: 'LIFX',
					capabilities: {
						has_color: true,
						has_variable_color_temp: true,
						has_ir: false,
						has_chain: true,
						has_multizone: false,
						min_kelvin: 2500,
						max_kelvin: 9000,
					},
					product_id: 55,
					vendor_id: 1,
				},
				last_seen: '2019-02-25T23:41:19Z',
				seconds_since_seen: 0,
			},
		],
		[
			{
				id: 'd073d5699f4c',
				uuid: '02313715-809b-44b5-a616-41f580666fbc',
				label: 'Study Switch',
				connected: false,
				power: 'off',
				color: { hue: 0, saturation: 0, kelvin: 3500 },
				brightness: 1,
				effect: 'OFF',
				group: { id: '967711832d4d9805334fb09ff00ee06f', name: 'Study' },
				location: { id: 'ca197c26da03453302e10378c966b9bf', name: 'Home' },
				relays: {
					count: 4,
					relays: [
						{ index: 0, label: 'Button 1', power: 'off', mode: 'Controllable' },
						{ index: 1, label: 'Button 2', power: 'off', mode: 'Controllable' },
						{ index: 2, label: 'Button 3', power: 'off', mode: 'Controllable' },
						{ index: 3, label: 'Button 4', power: 'off', mode: 'Controllable' },
					],
				},
				product: {
					name: 'LIFX Switch',
					identifier: 'lifx_switch',
					company: 'LIFX',
					vendor_id: 1,
					product_id: 89,
					capabilities: {
						has_color: false,
						has_variable_color_temp: false,
						has_ir: false,
						has_hev: false,
						has_chain: false,
						has_relays: true,
						has_buttons: true,
						relay_count: 3,
						button_count: 3,
						has_matrix: false,
						has_multizone: false,
					},
				},
				last_seen: '',
				seconds_since_seen: 0,
			},
		],
		[],
	]) {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(example));
		const result = await api.lights.list({});
		expect(result).toEqual(example);
		const light = result[0];
		if (light?.product?.capabilities?.has_multizone)
			expect(light.zones?.zones?.[1]?.hue).toBe(60);
		if (light?.product?.capabilities?.has_chain)
			expect(light.chain?.children?.[1]?.user_x).toBe(1);
		if (light?.product?.capabilities?.has_relays)
			expect(light.relays?.relays?.[0]?.label).toBe('Button 1');
	}
});
it('accepts fast mode without a body and encodes combined labels', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(
		await api.lights.setState({
			selector: 'label:A/B,label:Office Lamp',
			power: 'off',
			fast: true,
		}),
	).toEqual({ accepted: true });
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://api.lifx.com/v1/lights/label%3AA%2FB%2Clabel%3AOffice%20Lamp/state',
	);
});
it('rejects missing targets, invalid selectors and oversized batches locally', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(invoke('lights.togglePower', {})).rejects.toThrow(
		'Invalid Lifx input',
	);
	await expect(api.lights.togglePower({ selector: '..' })).rejects.toThrow();
	await expect(
		api.lights.setStates({
			states: Array.from({ length: 51 }, () => ({
				selector: 'all',
				brightness: 1,
			})),
		}),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it('does not replay a toggle after an invalid response', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lights.togglePower({ selector: 'label:Lamp' }),
	).rejects.toThrow('Check the outcome');
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it.each(['all|1|2|3|4', 'all|1-4', 'location:Kitchen|1|5|9'])(
	'encodes documented selector %s',
	async (selector) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json([]));
		await api.lights.list({ selector });
		expect(fetcher.mock.calls[0]?.[0]).toBe(
			'https://api.lifx.com/v1/lights/' + encodeURIComponent(selector),
		);
	},
);
it('rejects invalid relay ranges without sending a request', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	for (const selector of ['all|', 'id:lamp|4-2', 'location:Kitchen|256'])
		await expect(api.lights.togglePower({ selector })).rejects.toThrow(
			'Invalid Lifx input',
		);
	expect(fetcher).not.toHaveBeenCalled();
});
it('warns about switch relays for each of the fifteen writes', () => {
	const writes = Object.values(plugin.endpointMeta ?? {}).filter(
		(op) => op.riskLevel === 'write',
	);
	expect(writes).toHaveLength(15);
	for (const op of writes) expect(op.description).toContain('relay');
	expect(plugin.endpointMeta?.['lights.clean']?.riskLevel).toBe('destructive');
});
it.each([
	{ product: { capabilities: { has_multizone: 'true' } } },
	{ zones: { zones: [{ zone: '0' }] } },
	{ relays: { relays: [{ index: 0, mode: false }] } },
	{ chain: { children: [{ index: 0, width: '8' }] } },
])('checks optional device detail types in %j', async (invalid) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([{ id: 'd073d528d80f', ...invalid }]));
	await expect(api.lights.list({})).rejects.toThrow('Invalid Lifx response');
});
