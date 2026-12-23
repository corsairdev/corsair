import { readFileSync } from 'node:fs';
import { send } from './client';
import { endpointSchemas, endpoints } from './endpoints';
import models from './endpoints/models.json';
import { routes } from './endpoints/routes';
import { schema, scrub } from './endpoints/types';

const key = JSON.stringify({ token: 'mock-access', region: 'eu_west_1' });
const fields: Record<string, Record<string, string>> = models;
const wire: [string, string, string, string, string, string][] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
// Keys depend on the selected route and its validated input schema.
const examples: Record<string, unknown> = JSON.parse(
	readFileSync(__dirname + '/examples.json', 'utf8'),
);
// Swagger publishes field examples, not complete resources. Exercise requests
// independently against a refusal so no successful vendor reply is assumed.
function probe(code: string): unknown {
	if (code.startsWith('@'))
		return Object.fromEntries(
			Object.entries(fields[code.slice(1)]!)
				.filter(([, t]) => t.startsWith('!'))
				.map(([k, t]) => [k, probe(t.slice(1))]),
		);
	if (code.startsWith('[')) return [];
	if (code.startsWith('{') || code === 'object') return {};
	if (code === 'integer' || code === 'number') return 1;
	if (code === 'boolean') return false;
	return 'sample';
}
it('covers all operations', () =>
	expect(wire.map((x) => x[0]).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
afterEach(() => jest.restoreAllMocks());
it.each(wire)(
	'%s sends the specified verb, path and media types',
	async (id, method, path, accept, content) => {
		const route = routes[id]!;
		// Keys depend on the selected route and its validated input schema.
		const args: Record<string, unknown> = {};
		for (const [name, [where, type, , choices]] of Object.entries(
			route.parameters,
		)) {
			args[name] =
				where === 'query' && type.startsWith('[')
					? ['alpha', 'beta']
					: ((type === 'string' ? choices?.[0] : undefined) ??
						(where === 'query' || type === 'integer' ? probe(type) : 'sample'));
		}
		if (route.body) args.body = probe(route.body);
		const [group, action] = id.split('.') as [keyof typeof endpoints, string];
		const run = (
			endpoints[group] as Record<
				string,
				// Each operation validates the decoded reply with its own response schema.
				(ctx: never, args: never) => Promise<unknown>
			>
		)[action]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 429 }));
		await expect(run({ key } as never, args as never)).rejects.toMatchObject({
			status: 429,
		});
		const [url, init] = spy.mock.calls[0]!;
		const parsed = new URL(String(url));
		expect(parsed.origin + parsed.pathname).toBe(
			'https://api.mypurecloud.ie' +
				path.replace(/\{([^}]+)\}/g, (_, n: string) =>
					encodeURIComponent(String(args[n])),
				),
		);
		expect(init?.method).toBe(method);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer mock-access');
		expect(h.get('Accept')).toBe(accept);
		expect(h.get('Content-Type')).toBe(
			content ||
				(path.includes('/scim/')
					? 'application/scim+json'
					: 'application/json'),
		);
		const expected = new URLSearchParams();
		for (const [name, [where, type]] of Object.entries(route.parameters)) {
			if (where === 'query')
				expected.append(
					name,
					type.startsWith('[') ? 'alpha,beta' : String(args[name]),
				);
			if (where === 'header') expect(h.get(name)).toBe(String(args[name]));
		}
		expect(parsed.search.slice(1)).toBe(expected.toString());
	},
);
it.each(Object.entries(examples))(
	'accepts published Swagger properties for %s',
	(name, sample) => {
		for (const [prop, value] of Object.entries(
			// Keys depend on the selected route and its validated input schema.
			sample as Record<string, unknown>,
		)) {
			const code = fields[name]![prop]!.replace(/^!/, '');
			expect(schema(code).safeParse(value).error?.issues).toBeUndefined();
		}
	},
);
it('rejects missing list envelopes and path traversal', () => {
	expect(endpointSchemas['users.list']!.output.safeParse({}).success).toBe(
		false,
	);
	expect(
		endpointSchemas['users.get']!.input.safeParse({ userId: '..' }).success,
	).toBe(false);
});
it('keeps customer properties while masking nested integration secrets', () => {
	const data = {
		entities: [
			{
				webhookHeaders: { foo: 'hidden' },
				outboundNotificationWebhookUrl: 'https://host.test/path',
				outboundNotificationWebhookSignatureSecretToken: 'hidden',
				custom: { secret: 'keep' },
			},
		],
	};
	scrub('@OpenIntegrationEntityListing', data);
	expect(data.entities).toEqual([
		{
			outboundNotificationWebhookUrl: 'https://host.test',
			custom: { secret: 'keep' },
		},
	]);
});
it('returns the audit download address without forwarding authorization', async () => {
	const url = 'https://files.test/log';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { location: url } }),
		);
	await expect(
		send(key, 'audit.getAuditsQueryTransactionIdResults', {
			transactionId: 'tx',
			allowRedirect: true,
		}),
	).resolves.toEqual({ downloadUrl: url });
	expect(spy).toHaveBeenCalledTimes(1);
});
it('preserves quoted versions in SCIM conditional requests', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await send(key, 'scim.deleteScimUser', {
		userId: 'u',
		'If-Match': 'W/"123"',
	});
	expect(new Headers(spy.mock.calls[0]![1]?.headers).get('If-Match')).toBe(
		'W/"123"',
	);
});
it('flags ambiguous mutations without including vendor errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 504, code: 'timeout', message: 'private' }),
		)
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(
			send(key, 'routing.postRoutingSkills', { body: { name: 'demo' } }),
		).rejects.toThrow(/^(?!.*private).*Check the outcome/);
});

it('accepts array search nodes and empty command objects but rejects missing lists', () => {
	expect(
		schema('@JsonSearchResponse').safeParse({ results: [{ id: 1 }] }).success,
	).toBe(true);
	expect(schema('@JsonSearchResponse').safeParse({ results: [] }).success).toBe(
		true,
	);
	expect(
		endpointSchemas['groups.postGroupMembers']!.output.safeParse({}).success,
	).toBe(true);
	expect(endpointSchemas['users.list']!.output.safeParse({}).success).toBe(
		false,
	);
});
it('returns the download location and preserves customer map keys', async () => {
	const url = 'https://files.test/content';
	const data = { status: 500, code: 'example', message: 'not an error' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { location: url } }),
		)
		.mockResolvedValueOnce(Response.json(data));
	await expect(
		endpoints.downloads.getDownload({ key } as never, { downloadId: 'abc' }),
	).resolves.toEqual({ url });
	await expect(
		endpoints.architect.getFlowsDatatableRow({ key } as never, {
			datatableId: 'a',
			rowId: 'b',
		}),
	).resolves.toEqual(data);
	expect(spy).toHaveBeenCalledTimes(2);
});
