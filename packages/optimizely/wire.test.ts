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
	'$id sends the expected request and handles the documented reply or refusal',
	async (c) => {
		const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
		const run =
			// The fixture selects a handler dynamically, so its input type is known only at runtime.
			(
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
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const pending = run({ key } as never, c.args as never);
		if (c.unconfirmed) {
			await expect(pending).rejects.toMatchObject({ status: 429 });
			const fixture = successFor(c.id);
			spy.mockClear().mockResolvedValueOnce(
				Response.json(fixture, {
					status: c.id.endsWith('.create') ? 201 : 200,
				}),
			);
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			await expect(run({ key } as never, c.args as never)).resolves.toEqual(
				fixture,
			);
		} else {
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
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			get({ key } as never, { experiment_id: 123 }),
		).resolves.toBeNull();
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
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
	// The test supplies only the credential and callbacks this handler reads from the bound context.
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
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			endpoints.attributes.archive({ key } as never, { attribute_id: 1 }),
		).rejects.toThrow(code === '403' ? 'refused' : 'Check the outcome');
	}
});

// The v2 Swagger response schemas publish field examples, not full
// responses. Combine the examples with synthetic IDs and a reserved URL.
// https://api.optimizely.com/v2/swagger.json
function successFor(id: string) {
	if (id === 'environments.datafile')
		return { projectId: '123', revision: '4', version: '4', experiments: [] };
	const rows = {
		environments: {
			id: 42,
			project_id: 123,
			name: 'Staging',
			key: 'staging',
			priority: 3,
			archived: false,
			description: 'For testing purposes before deploying to Production',
		},
		features: {
			id: 42,
			project_id: 123,
			name: 'the checkout feature',
			key: 'new_checkout_page',
			variables: [],
		},
		webhooks: {
			id: 42,
			project_id: 123,
			name: 'Changes',
			description: 'Webhook description',
			url: 'https://example.org/hook',
			active: true,
		},
	};
	const row = id.startsWith('environments.')
		? rows.environments
		: id.startsWith('webhooks.')
			? rows.webhooks
			: rows.features;
	return id.endsWith('.list') ? [row] : row;
}
it('returns the complete CSV even without an external file sink', async () => {
	const text = 'a,b\n'.repeat(262144);
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(text, {
			headers: { 'content-type': 'text/csv; charset=utf-8' },
		}),
	);
	// Only the credential is used by this direct export handler.
	const result = await endpoints.experiments.exportResults({ key } as never, {
		experiment_id: 1,
	});
	expect(result?.text).toBe(text);
});
it.each([
	['text/html', 'login'],
	['text/csv', '  <html>Login</html>'],
	['application/json', '{}'],
	['text/csv', '{"error":true}'],
	['text/csv', ''],
	['text/csv', '   '],
])('rejects invalid CSV from %s', async (mime, data) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(data, { headers: { 'Content-Type': mime } }),
		);
	// Only the credential is used by this direct export handler.
	await expect(
		endpoints.experiments.exportResults({ key } as never, { experiment_id: 1 }),
	).rejects.toThrow('CSV');
});
it('exposes a typed Classic results link', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: '/v1/experiments/123/results' },
		}),
	);
	// Only the credential is used by this direct results handler.
	const result = await endpoints.experiments.results({ key } as never, {
		experiment_id: 123,
	});
	const link: string | undefined = result?.classicResultsUrl;
	expect(link).toBe('https://api.optimizely.com/v1/experiments/123/results');
});
