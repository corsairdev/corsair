// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { languagetool, languagetoolEndpointSchemas } from './index';
import { smoke } from './smoke';

const plugin = languagetool({
	username: 'writer@example.org',
	key: 'test+access&word',
});
const api = createCorsair({ plugins: [plugin] }).languagetool.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof languagetoolEndpointSchemas;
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
		Object.keys(languagetoolEndpointSchemas).sort(),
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
			'https://api.languagetoolplus.com/v2/' + path,
		);
		expect(Array.from(address.searchParams.entries()).sort()).toEqual(
			Object.entries(query).sort(),
		);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		expect(headers.get('Accept')).toBe(accept);
		expect(headers.get('Content-Type')).toBe(
			content ?? (body === undefined ? null : 'application/json'),
		);
		expect(headers.has('Authorization')).toBe(false);
		expect(
			init?.body === undefined
				? undefined
				: Object.fromEntries(new URLSearchParams(String(init.body))),
		).toEqual(body);
	});
}
it('uses encrypted account credentials to list words', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ words: [] }));
	expect(await smoke('stored+key', 'account@example.org')).toEqual({
		words: [],
	});
	const url = new URL(String(fetcher.mock.calls[0]?.[0]));
	expect(url.searchParams.get('apiKey')).toBe('stored+key');
	expect(url.searchParams.get('username')).toBe('account@example.org');
});
it('sends the documented markup sample as JSON in the data field', async () => {
	const data = {
		annotation: [
			{ text: 'A ' },
			{ markup: '<b>' },
			{ text: 'test' },
			{ markup: '</b>' },
		],
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ matches: [] }));
	expect(
		await api.text.check({
			language: 'auto',
			data,
			preferredVariants: 'en-US,de-DE',
		}),
	).toEqual({ matches: [] });
	const params = new URLSearchParams(String(fetcher.mock.calls[0]?.[1]?.body));
	expect(params.get('data')).toBe(JSON.stringify(data));
	expect(params.has('text')).toBe(false);
});
it('rejects ambiguous or missing input before using quota', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(api.text.check({ language: 'auto' })).rejects.toThrow(
		'Invalid LanguageTool input',
	);
	await expect(
		api.text.check({
			language: 'auto',
			text: 'test',
			data: { annotation: [{ text: 'a' }] },
		}),
	).rejects.toThrow('Invalid LanguageTool input');
	expect(fetcher).not.toHaveBeenCalled();
});
it('does not expose credentials in errors or replay after throttling', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('writer@example.org', {
				status: 429,
				headers: { 'retry-after': '61' },
			}),
		)
		.mockRejectedValueOnce(new Error('test+access&word'));
	await expect(api.dictionary.list({})).rejects.toMatchObject({
		status: 429,
		message: 'LanguageTool request failed (429).',
		url: '/',
	});
	await expect(api.dictionary.list({})).rejects.toThrow(
		'No valid response from LanguageTool.',
	);
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('does not reuse default credentials for other tenants', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		createCorsair({ plugins: [plugin], multiTenancy: true })
			.withTenant('another')
			.languagetool.api.dictionary.list({}),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it('preserves false results for idempotent changes and warns on uncertain ones', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ added: false }))
		.mockResolvedValueOnce(Response.json({ deleted: false }))
		.mockResolvedValueOnce(Response.json({}));
	expect(await api.dictionary.add({ word: 'Corsair' })).toEqual({
		added: false,
	});
	expect(await api.dictionary.remove({ word: 'Corsair' })).toEqual({
		deleted: false,
	});
	await expect(api.dictionary.remove({ word: 'Corsair' })).rejects.toThrow(
		'Check the outcome',
	);
});
it.each(['two words', 'two\twords', 'trailing\n'])(
	'refuses whitespace in additions before sending %j',
	async (word) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(api.dictionary.add({ word })).rejects.toThrow(
			'Invalid LanguageTool input',
		);
		expect(fetcher).not.toHaveBeenCalled();
	},
);
it('discards error streams and retries only a throttled read', async () => {
	const cancel = jest.fn();
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(new ReadableStream({ cancel }), {
				status: 429,
				headers: { 'retry-after': '0' },
			}),
		)
		.mockResolvedValueOnce(Response.json({ words: [] }));
	expect(await api.dictionary.list({})).toEqual({ words: [] });
	expect(fetcher).toHaveBeenCalledTimes(2);
	expect(cancel).toHaveBeenCalledTimes(1);
});
