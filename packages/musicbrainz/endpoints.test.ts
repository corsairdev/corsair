import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { musicbrainz, musicbrainzEndpointSchemas } from './index';

const plugin = musicbrainz();
const api = createCorsair({ plugins: [plugin] }).musicbrainz.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof musicbrainzEndpointSchemas;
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
function invoke(name: Operation, args: object) {
	const [group, action] = name.split('.');
	const tree = api as unknown as Record<
		string,
		Record<string, (args: object) => Promise<unknown>>
	>;
	const fn = group && action && tree[group]?.[action];
	if (!fn) throw new Error('Missing fixture endpoint');
	return fn(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(musicbrainzEndpointSchemas).sort(),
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
			musicbrainzEndpointSchemas[name].input.safeParse(
				docs.apiExamples[name]?.args,
			).success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		const check = musicbrainzEndpointSchemas[name].output.safeParse({
			result: fixture,
		});
		if (!check.success)
			throw new Error(
				check.error.issues.map((issue) => issue.path.join('.')).join(','),
			);
		await expect(invoke(name, args)).resolves.toEqual({ result: fixture });
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://musicbrainz.org/ws/2/' + path,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
		const headers = new Headers(init?.headers);
		expect(headers.has('authorization')).toBe(false);
		expect(headers.get('user-agent')).toContain('https://corsair.dev');
	});
	it(name + ' rejects a malformed response', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(null));
		await expect(invoke(name, args)).rejects.toThrow(
			/Invalid MusicBrainz response/,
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
		const op = 'areas.get';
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
	await expect(invoke('areas.get', { unrecognized: true })).rejects.toThrow(
		/Invalid MusicBrainz request/,
	);
	expect(wire).not.toHaveBeenCalled();
});

// All offline fetches are mocked. Advance the clock between calls instead of waiting on the real service budget.
let now = 0;
beforeEach(() => {
	jest.spyOn(Date, 'now').mockImplementation(() => {
		now += 1200;
		return now;
	});
});
it('paces consecutive requests from separate clients through the same queue', async () => {
	const next = createCorsair({ plugins: [musicbrainz()] }).musicbrainz.api;
	jest.mocked(Date.now).mockReturnValue(now + 5000);
	const wait = jest.spyOn(globalThis, 'setTimeout');
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(cases['genres.list'].fixture),
		);
	await Promise.all([api.genres.list({}), next.genres.list({})]);
	expect(wait.mock.calls.some(([, ms]) => ms === 1100)).toBe(true);
	now += 10000;
});
it('encodes include options and type filters without mutating the origin', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['artists.get'].fixture));
	await api.artists.get({
		mbid: '5b11f4ce-a62d-471e-81fc-a69a8278c7da',
		inc: ['release-groups', 'aliases'],
		type: ['album', 'ep'],
	});
	const query = new URL(String(wire.mock.calls[0]![0])).searchParams;
	expect(query.get('inc')).toBe('release-groups aliases');
	expect(query.get('type')).toBe('album|ep');
});
it('sends multiple resources as repeated URL parameters, never direct requests', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['urls.lookupMany'].fixture));
	const resource = ['https://www.madonna.com/', 'https://www.ladygaga.com/'];
	await api.urls.lookupMany({ resource });
	const url = new URL(String(wire.mock.calls[0]![0]));
	expect(url.hostname).toBe('musicbrainz.org');
	expect(url.searchParams.getAll('resource')).toEqual(resource);
	await expect(
		api.urls.byResource({ resource: 'https://user:private@example.org/' }),
	).rejects.toThrow(/Invalid MusicBrainz request/);
});
const additional = require('./examples.json') as Partial<
	Record<Operation, unknown>
>;
for (const name of Object.keys(additional) as Operation[])
	it(name + ' accepts the additional example from MusicBrainz', () => {
		const result = musicbrainzEndpointSchemas[name].output.safeParse({
			result: additional[name],
		});
		if (!result.success)
			throw new Error(
				result.error.issues.map((issue) => issue.path.join('.')).join(','),
			);
		expect(result.success).toBe(true);
	});
