// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { lichess, lichessEndpointSchemas } from './index';

const plugin = lichess({ key: 'provided' });
const api = createCorsair({ plugins: [plugin] }).lichess.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof lichessEndpointSchemas;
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
		Object.keys(lichessEndpointSchemas).sort(),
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
			lichessEndpointSchemas[name].input.safeParse(docs.apiExamples[name]?.args)
				.success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		// Validate representative official examples and compare the public projection.
		const parsed = lichessEndpointSchemas[name].output.safeParse({
			result: fixture,
		});
		if (!parsed.success)
			throw new Error(
				'Unexpected fields: ' +
					parsed.error.issues.map((i) => i.path.join('.')).join(', '),
			);
		await expect(invoke(name, args)).resolves.toEqual(parsed.data);
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://lichess.org/' + path);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(
			init?.body
				? Object.fromEntries(new URLSearchParams(String(init.body)))
				: undefined,
		).toEqual(body);
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer provided');
	});
	it(name + ' rejects a malformed response', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(null));
		await expect(invoke(name, args)).rejects.toThrow(
			/Invalid Lichess response/,
		);
	});
}
it.each([401, 403, 503])(
	'keeps HTTP %s and retry delay without logging private data or replaying',
	async (status) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('private', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '7' },
			}),
		);
		const op = 'relationships.follow';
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
	await expect(invoke('account.me', { unrecognized: true })).rejects.toThrow(
		/Invalid Lichess request/,
	);
	expect(wire).not.toHaveBeenCalled();
});

const examples = require('./examples.json') as Partial<
	Record<Operation, unknown[]>
>;
for (const name of Object.keys(examples) as Operation[])
	for (const result of examples[name] ?? []) {
		it(name + ' validates additional official Lichess examples', () =>
			expect(
				lichessEndpointSchemas[name].output.safeParse({ result }).success,
			).toBe(true),
		);
	}
it('accepts personal records that use runs and score instead of a rating', async () => {
	const profile = {
		id: 'alice',
		username: 'Alice',
		perfs: { storm: { runs: 1, score: 5 }, blitz: { rating: 1700 } },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(profile));
	await expect(api.players.get({ username: 'alice' })).resolves.toEqual({
		result: profile,
	});
});
it('reads CRLF-delimited results and never silently drops malformed lines', async () => {
	const row = JSON.stringify({
		username: 'Alice',
		rank: 1,
		rating: 1800,
		score: 2,
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(row + '\r\n' + row + '\n'))
		.mockResolvedValueOnce(new Response(row + '\n{invalid'));
	expect((await api.arenas.results({ id: '1234' })).result).toHaveLength(2);
	expect(new Headers(wire.mock.calls[0]?.[1]?.headers).get('accept')).toBe(
		'application/x-ndjson',
	);
	await expect(api.arenas.results({ id: '1234' })).rejects.toThrow(
		/Invalid Lichess response/,
	);
});
it('serializes requests and frees the queue after an error', async () => {
	let active = 0,
		peak = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		peak = Math.max(++active, peak);
		await new Promise((resolve) => setImmediate(resolve));
		active--;
		return Response.json(cases['account.me'].fixture);
	});
	await Promise.all([api.account.me({}), api.account.me({})]);
	expect(peak).toBe(1);
});
it('does not share a default token or allow actions without authorization', async () => {
	const client = createCorsair({ plugins: [plugin], multiTenancy: true });
	await expect(
		client.withTenant('north').lichess.api.account.me({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		createCorsair({ plugins: [lichess()] }).lichess.api.teams.leave({
			teamId: 'a',
		}),
	).rejects.toBeInstanceOf(AuthMissingError);
});
it('retains the published broadcast dates and simul times through the SDK', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['broadcasts.search'].fixture))
		.mockResolvedValueOnce(Response.json(cases['events.simuls'].fixture));
	const broadcasts = await api.broadcasts.search({ q: 'London' });
	expect(broadcasts.result.currentPageResults[0]).toMatchObject({
		tour: { dates: [1796185167242] },
		round: { id: 'SNOPNYlX', startsAt: 1796185167242 },
	});
	const simuls = await api.events.simuls({});
	expect(simuls.result.finished[0]).toMatchObject({
		estimatedStartAt: 1796170592013,
		startedAt: 1796170592013,
		finishedAt: 1796173091121,
	});
});

it('supports two-date tours and rounds without a known start time', async () => {
	const event = {
		tour: { id: 'event', name: 'Open', dates: [1796185167242, 1796285167242] },
		round: { id: 'round', name: 'Final', startsAfterPrevious: true },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			active: [],
			upcoming: [event],
			past: { currentPage: 1, maxPerPage: 24, currentPageResults: [] },
		}),
	);
	expect((await api.broadcasts.top({})).result.upcoming).toEqual([event]);
});

it('pauses calls across clients after a 429 without replaying the rejected write', async () => {
	jest.useFakeTimers({ now: Date.UTC(2025, 0, 1) });
	try {
		const other = createCorsair({ plugins: [lichess({ key: 'other' })] })
			.lichess.api;
		for (const [header, retryAfter, wait] of [
			[undefined, 60_000, 60_000],
			['7', 7_000, 60_000],
			['90', 90_000, 90_000],
			[new Date(Date.UTC(2025, 0, 1, 0, 5)).toUTCString(), 90_000, 90_000],
		] as const) {
			const mock = jest
				.spyOn(globalThis, 'fetch')
				.mockClear()
				.mockResolvedValueOnce(
					new Response('private', {
						status: 429,
						headers: header ? { 'Retry-After': header } : {},
					}),
				)
				.mockResolvedValueOnce(Response.json(cases['account.me'].fixture));
			const failure = invoke(
				'relationships.follow',
				cases['relationships.follow'].args,
			).catch((err: Error) => err);
			const queued = other.account.me({});
			await jest.advanceTimersByTimeAsync(0);
			const error = await failure;
			expect(error).toBeInstanceOf(ApiError);
			expect(error).toMatchObject({ status: 429, retryAfter });
			expect(JSON.stringify(error)).not.toMatch(/provided|private/);
			await jest.advanceTimersByTimeAsync(wait - 1);
			expect(mock).toHaveBeenCalledTimes(1);
			await jest.advanceTimersByTimeAsync(1);
			await queued;
			expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual([
				'POST',
				'GET',
			]);
		}
	} finally {
		jest.useRealTimers();
	}
});
