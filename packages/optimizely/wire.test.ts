import { readFileSync } from 'node:fs';
import { endpointSchemas, endpoints } from './endpoints';

type Case = {
	id: string;
	method: string;
	url: string;
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>;
	unconfirmed?: boolean;
	// Request and response shapes vary by operation and are checked at runtime.
	raw?: unknown;
	csv?: boolean;
	// Request and response shapes vary by operation and are checked at runtime.
	response: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'mock-access';
it('covers all operations', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the expected request and decodes the response',
	async (c) => {
		const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
		const run = (
			endpoints[group] as Record<
				string,
				// Each operation validates the decoded reply with its own response schema.
				(ctx: never, args: never) => Promise<unknown>
			>
		)[action]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				c.unconfirmed
					? new Response(null, { status: 429 })
					: c.csv
						? new Response('a,b\n1,2')
						: c.response === null
							? new Response(null, { status: 204 })
							: Response.json(c.raw ?? c.response),
			);
		const pending = run({ key } as never, c.args as never);
		if (c.unconfirmed)
			await expect(pending).rejects.toMatchObject({ status: 429 });
		else {
			const result = await pending;
			if (c.csv)
				expect(result).toMatchObject({
					contentType: 'text/csv',
					filename: c.id.replace('.', '-') + '.csv',
					byteLength: 7,
				});
			else expect(result).toEqual(c.response);
		}
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, init] = spy.mock.calls[0]!;
		expect(String(url)).toBe(c.url);
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer ' + key);
		expect(headers.get('Accept')).toBe(
			c.id.endsWith('.exportResults') ? 'text/csv' : 'application/json',
		);
		const body = c.id.endsWith('.updateDescription')
			? { description: c.args.description }
			: c.args.body;
		expect(headers.get('Content-Type')).toBe(body ? 'application/json' : null);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
	},
);
it('distinguishes missing and pending results from a malformed listing and preserves Classic redirects', async () => {
	const get = endpoints.experiments.results;
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { location: '/v1/experiments/123/results' },
			}),
		);
	for (let i = 0; i < 2; i++)
		await expect(
			get({ key } as never, { experiment_id: 123 }),
		).resolves.toBeNull();
	await expect(
		get({ key } as never, { experiment_id: 123 }),
	).resolves.toMatchObject({
		classicResultsUrl: 'https://api.optimizely.com/v1/experiments/123/results',
	});
	expect(spy).toHaveBeenCalledTimes(3);
	expect(endpointSchemas['projects.list'].output.safeParse({}).success).toBe(
		false,
	);
});
it('keeps repeated search filters and wire booleans and rejects an archive on a simple edit', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]));
	await endpoints.search.query({ key } as never, {
		query: 'a',
		project_id: [1, 2],
		archived: false,
	});
	const params = new URL(String(spy.mock.calls[0]![0])).searchParams;
	expect(params.getAll('project_id')).toEqual(['1', '2']);
	expect(params.get('archived')).toBe('false');
	expect(
		endpointSchemas['attributes.updateDescription'].input.safeParse({
			attribute_id: 1,
			description: 'new',
			archived: true,
		}).success,
	).toBe(false);
});
it('distinguishes explicit refusal and uncertain change failures', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const code of ['403', '504']) {
		spy.mockResolvedValueOnce(
			Response.json({ code, message: 'secret', uuid: 'demo' }),
		);
		await expect(
			endpoints.attributes.archive({ key } as never, { attribute_id: 1 }),
		).rejects.toThrow(code === '403' ? 'refused' : 'Check the outcome');
	}
});
