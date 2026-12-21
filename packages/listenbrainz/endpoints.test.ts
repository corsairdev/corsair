// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { listenbrainz, listenbrainzEndpointSchemas } from './index';

const plugin = listenbrainz({ key: 'provided' });
const api = createCorsair({ plugins: [plugin] }).listenbrainz.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof listenbrainzEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	body?: object;
	risk: string;

	code: number;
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
		Object.keys(listenbrainzEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});
for (const name of Object.keys(cases) as Operation[]) {
	const { method, path, query, fixture, args, body, risk, code, raw } =
		cases[name];
	it(name + ' matches the HTTP contract and approval level', async () => {
		const reply =
			code === 204
				? new Response(null, { status: code })
				: raw !== undefined
					? new Response(raw, { status: code })
					: Response.json(fixture, { status: code });
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
		expect(
			listenbrainzEndpointSchemas[name].input.safeParse(
				docs.apiExamples[name]?.args,
			).success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		await expect(invoke(name, args)).resolves.toEqual({
			result: cases[name].expect ?? fixture,
		});
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.listenbrainz.org/1/' + path,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Token provided');
	});
	it(name + ' rejects a malformed response', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(null));
		await expect(invoke(name, args)).rejects.toThrow(
			/Invalid ListenBrainz response/,
		);
	});
}
it.each([401, 403, 429, 503])(
	'keeps HTTP %s and retry delay without logging private data or replaying',
	async (status) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('private', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '7' },
			}),
		);
		const op = 'listens.updateImport';
		const failure = await invoke(op, cases[op].args).catch(
			(error: unknown) => error,
		);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(failure)).not.toMatch(/provided|private/);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed requests before sending', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke('account.verify', { unrecognized: true }),
	).rejects.toThrow(/Invalid ListenBrainz request/);
	expect(wire).not.toHaveBeenCalled();
});

it('rejects a refused token even when ListenBrainz returns HTTP 200', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ code: 200, message: 'private', valid: false }),
		);
	await expect(api.account.verify({})).rejects.toMatchObject({ status: 401 });
});
it('strips provider messages and tokens before returning an identity', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 200,
			message: 'private',
			valid: true,
			user_name: 'rob',
			token: 'provided',
		}),
	);
	expect(await api.account.verify({})).toEqual({
		result: { code: 200, user_name: 'rob', valid: true },
	});
});
it('preserves rate limits and explicit 204s on precomputed statistics only', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, {
				status: 204,
				headers: { 'X-RateLimit-Remaining': '4', 'X-RateLimit-Reset-In': '10' },
			}),
		)
		.mockResolvedValueOnce(
			new Response(null, {
				status: 429,
				headers: { 'X-RateLimit-Reset-In': '4' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.charts.artists({})).toEqual({
		result: { status: 204 },
		remaining: 4,
		resetIn: 10,
	});
	await expect(api.charts.artists({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 4000,
	});
	await expect(api.account.verify({})).rejects.toThrow(
		/Invalid ListenBrainz response/,
	);
});
it('blocks account actions without a credential and rejects conflicting cursors', async () => {
	const app = createCorsair({ plugins: [plugin], multiTenancy: true });
	await expect(
		app.withTenant('north').listenbrainz.api.account.verify({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		api.listens.list({ user: 'rob', min_ts: 3, max_ts: 6 }),
	).rejects.toThrow(/Invalid ListenBrainz request/);
});

it.each(['Sun Nov  6 08:49:37 2033', 'Sun, 06 Nov 2033 08:49:37 GMT'])(
	'uses GMT for HTTP retry date %s',
	async (header) => {
		jest.spyOn(Date, 'now').mockReturnValue(Date.UTC(2033, 10, 6, 8, 49, 0));
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': header } }),
			);
		await expect(api.charts.artists({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 37_000,
		});
	},
);
