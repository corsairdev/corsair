import { readFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { endpointSchemas, endpoints } from './endpoints';
import { ridewithgps } from './index';

// Each example comes from its endpoint page at https://ridewithgps.com/api/v1/doc.
// Bodies vary by operation and are checked by that operation's published schema.
type Case = {
	id: string;
	method: string;
	path: string;
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>;
	form: boolean;
	status: number;
	// Request and response shapes vary by operation and are checked at runtime.
	response: unknown;
	query: string[][];
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'Basic ' + Buffer.from('client:token').toString('base64');
const api = createCorsair({
	plugins: [ridewithgps({ key: 'client', authToken: 'token' })],
}).ridewithgps.api;
it('exercises every route', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)('$id follows the published request and response', async (c) => {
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
	const file = c.id.endsWith('.download');
	const reply = file
		? new Response('<gpx/>')
		: c.response === null
			? new Response(null, { status: c.status })
			: Response.json(c.response, { status: c.status });
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const result = await run({ key } as never, c.args as never);
	if (file)
		expect(result).toMatchObject({
			byteLength: 6,
			contentType: 'application/gpx+xml',
		});
	else if (c.status === 204) expect(result).toBeNull();
	else expect(result).toBeDefined();
	if (c.id.startsWith('clubMembers.') && c.id !== 'clubMembers.create')
		expect(JSON.stringify(result)).not.toContain('invite_url');
	if (result && c.id.startsWith('experiences.')) {
		expect(result).not.toHaveProperty('experience.guest_code');
		expect(result).not.toHaveProperty('experience.guide_code');
		if (c.id !== 'experiences.createCode')
			for (const field of [
				'codes.0.code',
				'code.code',
				'guests.0.code',
				'guest.code',
			])
				expect(result).not.toHaveProperty(field);
	}
	expect(spy).toHaveBeenCalledTimes(1);
	const [target, init] = spy.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toEqual('https://ridewithgps.com' + c.path);
	expect([...url.searchParams]).toEqual(c.query);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(key);
	expect(headers.get('Accept')).toBe(
		file ? 'application/gpx+xml' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		!c.form && c.args.body ? 'application/json' : null,
	);
	if (c.form) {
		// This request uses multipart encoding, while fetch types also allow other body and part formats.
		const form = init?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		// This request uses multipart encoding, while fetch types also allow other body and part formats.
		expect(await (form.get('file') as File).text()).toBe('<gpx/>');
		for (const [k, v] of Object.entries(c.args.body as object))
			if (k !== 'file')
				expect(form.getAll(k)).toEqual(Array.isArray(v) ? v : [String(v)]);
	} else
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
});
it('keeps application text intact and safely edits only the named fields', async () => {
	const description =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const route = { name: 'Evening', description };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ route }));
	const original = await api.routes.get({ id: 1 });
	await api.routes.editDetails({
		id: 1,
		body: {
			route: {
				name: original.route.name!,
				description: original.route.description,
			},
		},
	});
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({ route });
	await expect(
		api.routes.editDetails({
			id: 1,
			// Exercise runtime validation with a body outside the declared input type.
			body: { route: { ...route, visibility: 'public' } } as never,
		}),
	).rejects.toThrow();
	expect(fetch).toHaveBeenCalledTimes(2);
});
it('checks root keys and path segments and reports throttles without exposing the body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ routes: [] }))
		.mockResolvedValueOnce(
			Response.json(
				{ errors: ['private'] },
				{ status: 429, headers: { 'Retry-After': '95' } },
			),
		);
	await expect(api.routes.list({})).rejects.toThrow('Invalid or empty');
	await expect(api.routes.list({})).resolves.toEqual({ routes: [] });
	await expect(api.routes.get({ id: '..' })).rejects.toThrow();
	const failure = await api.routes.list({}).catch((e: Error) => e);
	expect(failure).toMatchObject({ status: 429, retryAfter: 95000 });
	expect(JSON.stringify(failure)).not.toContain('private');
	expect(fetch).toHaveBeenCalledTimes(3);
});
it('will not retry a failed send', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('network failure'));
	await expect(
		api.experiences.sendMessage({
			experience_id: 'x',
			body: { message: { content: 'Meet at noon' } },
		}),
	).rejects.toThrow('Check the outcome');
	expect(fetch).toHaveBeenCalledTimes(1);
});
it('encodes the documented guide PDF as a nested file field', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ guide_page: { id: 2 } }, { status: 201 }),
		);
	await api.experiences.createGuidePage({
		experience_id: 1,
		body: {
			guide_page: {
				title: 'Map',
				file: { filename: 'map.pdf', base64: 'JVBERg==' },
			},
		},
	});
	// This request uses multipart encoding, while fetch types also allow other body and part formats.
	const body = spy.mock.calls[0]?.[1]?.body as FormData;
	expect(body.get('guide_page[title]')).toBe('Map');
	// This request uses multipart encoding, while fetch types also allow other body and part formats.
	expect((body.get('guide_page[file]') as File).name).toBe('map.pdf');
	expect(new Headers(spy.mock.calls[0]?.[1]?.headers).has('content-type')).toBe(
		false,
	);
});
it.each(['fit', 'tcx', 'kml'] as const)(
	'downloads the requested %s representation',
	async (format) => {
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('track'));
		await api.trips.download({ id: 4, format });
		expect(String(spy.mock.calls[0]?.[0])).toBe(
			'https://ridewithgps.com/api/v1/trips/4.' + format,
		);
		expect(new Headers(spy.mock.calls[0]?.[1]?.headers).get('Accept')).toBe(
			{
				fit: 'application/vnd.ant.fit',
				tcx: 'application/tcx+xml',
				kml: 'application/vnd.google-earth.kml+xml',
			}[format],
		);
	},
);

it('encodes a null track description as an empty multipart field', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.routes.replaceTrack({ key } as never, {
			id: '123',
			body: {
				file: { filename: 'a.gpx', base64: 'PGdweC8+' },
				'route[description]': null,
			},
		}),
	).rejects.toMatchObject({ status: 403 });
	expect(
		// This request uses multipart encoding, while fetch types also allow other body and part formats.
		(spy.mock.calls[0]?.[1]?.body as FormData).get('route[description]'),
	).toBe('');
});
it('returns a full MiB without a host file sink for both GPS downloads', async () => {
	const bytes = Buffer.alloc(1024 * 1024, 65);
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(bytes));
	try {
		for (const download of [api.routes.download, api.trips.download]) {
			const file = await download({ id: 42, format: 'gpx' });
			expect(file.contentOmitted).toBeUndefined();
			expect(
				file.text ?? Buffer.from(file.contentBase64!, 'base64').toString(),
			).toEqual(bytes.toString());
		}
	} finally {
		spy.mockRestore();
	}
});
