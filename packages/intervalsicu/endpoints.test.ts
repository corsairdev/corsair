// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.

import { intervalsicu, intervalsicuEndpointSchemas } from './index';

const plugin = intervalsicu();
const api = plugin.endpoints!;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof intervalsicuEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	body?: object;
	risk: string;

	multipart?: boolean;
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
	return method({ key: 'local-access' }, args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(intervalsicuEndpointSchemas).sort(),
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
		multipart,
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
				headers: {
					'Content-Type':
						accept === '*/*' ? 'application/octet-stream' : accept,
				},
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
			'https://intervals.icu' + path,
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
		if (multipart) {
			expect(init?.body).toBeInstanceOf(FormData);
			const file = (init?.body as FormData).get('file') as File;
			const source = (args as { file: { filename: string; base64: string } })
				.file;
			expect(file.name).toBe(source.filename);
			expect(Buffer.from(await file.arrayBuffer()).toString('base64')).toBe(
				source.base64,
			);
		} else
			expect(
				init?.body === undefined ? undefined : JSON.parse(String(init.body)),
			).toEqual(body);
	});
}
it('clears intervals only with a destructive full replacement', async () => {
	const name = 'activities.replaceIntervals';
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases[name].fixture));
	const args = { id: 'i1234', body: [] };
	await expect(invoke(name, args)).resolves.toEqual(cases[name].fixture);
	expect(plugin.endpointMeta?.[name]?.riskLevel).toBe('destructive');
	const [url, init] = fetcher.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://intervals.icu/api/v1/activity/i1234/intervals?all=true',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.body).toBe('[]');
	await expect(invoke('activities.updateIntervals', args)).rejects.toThrow(
		'body',
	);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
