import { createCorsair } from 'corsair/core';
import { setFileSink } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import cases from './fixtures.json';
import { orshot, orshotEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-orshot-credential';
const client = () => createCorsair({ plugins: [orshot({ key })] }).orshot;

function getCall() {
	const call = jest.mocked(fetch).mock.lastCall;
	expect(call).toBeDefined();
	return call!;
}

it.each(cases)('sends the documented $method for $name', async (row) => {
	const [group, verb] = row.name.split('.');
	const api = client().api as unknown as Record<
		string,
		Record<string, (args: unknown) => Promise<unknown>>
	>;
	const operation = api[group!]?.[verb!];
	expect(operation).toBeDefined();
	const endpoint =
		orshotEndpointSchemas[row.name as keyof typeof orshotEndpointSchemas];
	expect(endpoint).toBeDefined();
	expect(endpoint.output.safeParse(row.answer).success).toBe(true);
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(row.answer));
	const value = await operation!(row.args);
	if (row.name === 'approvalFlows.duplicate') {
		expect(value).toMatchObject({
			unmatchedGrantees: ['[REDACTED]', 'group:legal'],
		});
	} else expect(value).toEqual(row.answer);
	const [url, init] = getCall();
	expect(String(url)).toBe(row.url);
	expect(init?.method).toBe(row.method);
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('authorization')).toBe(`Bearer ${key}`);
	if (row.args.body === undefined) expect(init?.body).toBeUndefined();
	else expect(JSON.parse(String(init?.body))).toEqual(row.args.body);
});

it('keeps page filters and cursors from the published template list contract', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 123, name: 'Social Post' }],
				pagination: { page: 1, totalPages: 2 },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 124, name: 'Product Banner' }],
				pagination: { page: 2, totalPages: 2 },
			}),
		);
	const api = client().api.templates;
	expect(
		await api.list({
			page: 1,
			limit: 10,
			search: 'banner',
			tags: 'social,marketing',
		}),
	).toHaveProperty('data.0.id', 123);
	expect(String(getCall()[0])).toBe(
		'https://api.orshot.com/v1/studio/templates/all?page=1&limit=10&search=banner&tags=social%2Cmarketing',
	);
	expect(
		await api.list({
			page: 2,
			limit: 10,
			search: 'banner',
			tags: 'social,marketing',
		}),
	).toHaveProperty('data.0.id', 124);
	expect(String(getCall()[0])).toBe(
		'https://api.orshot.com/v1/studio/templates/all?page=2&limit=10&search=banner&tags=social%2Cmarketing',
	);
});

it('queues async studio rendering with the literal callback and dimensions', async () => {
	const body = {
		templateId: 101,
		response: { mode: 'async' as const, type: 'url' as const, format: 'mp4' },
		webhook_url: 'https://acme.com/hooks/orshot?workspace_id=107',
		metadata: 'order-8412',
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ id: 1204, status: 'queued', finished: false },
				{ status: 202 },
			),
		);
	expect(await client().api.renders.create({ body })).toEqual({
		id: 1204,
		status: 'queued',
		finished: false,
	});
	const [url, init] = getCall();
	expect(String(url)).toBe('https://api.orshot.com/v1/studio/render');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(body);
});

it('reads a binary render as a file', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		new Response(Uint8Array.from([137, 80, 78, 71]), {
			headers: { 'Content-Type': 'image/png' },
		}),
	);
	const result = await client().api.renders.create({
		body: { templateId: 101, response: { type: 'binary', format: 'png' } },
	});
	expect(result).toMatchObject({
		contentType: 'image/png',
		contentBase64: 'iVBORw==',
	});
});

it('deletes a specified template, with no body and an empty success result', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await client().api.templates.delete({ templateId: 101 })).toEqual({
		ok: true,
		status: 204,
	});
	const [url, init] = getCall();
	expect(String(url)).toBe(
		'https://api.orshot.com/v1/studio/templates/101/delete',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it.each(['', '-'])(
	'preserves the 400 error and code with empty or punctuation-only metadata (%p)',
	async (metadata) => {
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					error: 'metadata is not a string.',
					code: 'invalid-metadata',
				},
				{ status: 400 },
			),
		);
		await expect(
			client().api.renders.create({ body: { templateId: 101, metadata } }),
		).rejects.toMatchObject({
			status: 400,
			message: 'Orshot HTTP 400: invalid-metadata metadata is not a string.',
		});
	},
);

it('redacts a punctuation credential and vendor-format token while preserving the support host', async () => {
	const app = createCorsair({ plugins: [orshot({ key: '!!!' })] });
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				error:
					'Bad key !!! and token ost_inactive_test_credential. See https://orshot.com/docs.',
			},
			{ status: 401 },
		),
	);
	await expect(app.orshot.api.templates.list({})).rejects.toMatchObject({
		status: 401,
		message:
			'Orshot HTTP 401: Bad key [REDACTED] and token [REDACTED]. See https://orshot.com/docs.',
	});
});

it('caps Retry-After and never replays a render after ambiguous failure', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Wait before retrying' },
				{ status: 429, headers: { 'Retry-After': '90' } },
			),
		)
		.mockResolvedValueOnce(
			Response.json({ error: 'Render interrupted' }, { status: 503 }),
		);
	const body = { templateId: 101 };
	await expect(client().api.renders.create({ body })).rejects.toMatchObject({
		status: 429,
		retryAfter: 90000,
	});
	await expect(client().api.renders.create({ body })).rejects.toMatchObject({
		status: 503,
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('uses the default option with database keys present and empty, then prefers stored keys', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'orshot', 'default');
		const app = createCorsair({
			plugins: [orshot({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 8).toString('base64'),
		});
		await app.keys.orshot.issue_new_dek();
		await app.orshot.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ data: [] }))
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await app.orshot.api.templates.list({});
		expect(new Headers(getCall()[1]?.headers).get('authorization')).toBe(
			`Bearer ${key}`,
		);
		await app.orshot.keys.set_api_key('unit-stored-orshot');
		await app.orshot.api.templates.list({});
		expect(new Headers(getCall()[1]?.headers).get('authorization')).toBe(
			'Bearer unit-stored-orshot',
		);
	} finally {
		db.cleanup();
	}
});

it('sends supported dimensions and custom template fields without rewriting them', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			data: { content: 'https://storage.orshot.com/render.png' },
		}),
	);
	const body = {
		templateId: 101,
		modifications: {
			headline_custom: 'Spring launch',
			subtitle_color: '#ffffff',
		},
		response: { type: 'url' as const, format: 'png', width: 1200, height: 630 },
	};
	await client().api.renders.create({ body });
	expect(JSON.parse(String(getCall()[1]?.body))).toEqual(body);
});

it('pages through real message objects and forwards the send idempotency key', async () => {
	const incoming = {
		id: 901,
		direction: 'in',
		text: 'Question',
		attachments: [],
	};
	const sent = { id: 902, direction: 'out', text: 'Response', attachments: [] };
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ data: [incoming], nextCursor: 'message-next' }),
		)
		.mockResolvedValueOnce(Response.json({ data: [sent] }));
	const api = client().api.messages;
	await expect(
		api.list({ id: '77', limit: 4, cursor: 'message-last' }),
	).resolves.toEqual({ data: [incoming], nextCursor: 'message-next' });
	const query = new URL(String(getCall()[0])).searchParams;
	expect(Object.fromEntries(query)).toEqual({
		cursor: 'message-last',
		limit: '4',
	});
	await expect(
		api.send({
			id: '77',
			'Idempotency-Key': 'retry-marker',
			body: { text: 'Response' },
		}),
	).resolves.toEqual({ data: [sent] });
	expect(new Headers(getCall()[1]?.headers).get('Idempotency-Key')).toBe(
		'retry-marker',
	);
});

it('hands large binary renders to the configured file sink', async () => {
	const media = new Uint8Array(710_000).fill(7);
	const sink = jest.fn(() => 'render-file');
	setFileSink(() => sink);
	try {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				new Response(media, { headers: { 'Content-Type': 'image/png' } }),
			);
		await expect(
			client().api.renders.create({
				body: { templateId: 101, response: { type: 'binary', format: 'png' } },
			}),
		).resolves.toMatchObject({
			fileId: 'render-file',
			byteLength: media.byteLength,
		});
		expect(sink).toHaveBeenCalledWith(
			expect.objectContaining({ bytes: Buffer.from(media) }),
		);
	} finally {
		setFileSink(() => undefined);
	}
});

it('redacts numeric and punctuation credentials without rewriting binary data', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(
		cleanVendorOutput(
			{
				content: 'data:image/png;base64,AA+1234567890=',
				signingSecret: 'secret',
			},
			[],
		),
	).toEqual({ content: 'data:image/png;base64,AA+1234567890=' });
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});

it('uses the numeric ID returned by an async Studio render to fetch carousel outputs', async () => {
	const result = {
		id: 1204,
		status: 'succeeded',
		result: {
			data: [
				{ page: 1, content: 'https://storage.orshot.com/page-1.png' },
				{ page: 3, content: 'https://storage.orshot.com/page-3.png' },
			],
		},
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ id: 1204, status: 'queued' }))
		.mockResolvedValueOnce(Response.json(result));
	await expect(
		client().api.renders.create({
			body: {
				templateId: 101,
				response: { type: 'url', mode: 'async', includePages: [1, 3] },
			},
		}),
	).resolves.toMatchObject({ id: 1204 });
	await expect(client().api.renderJobs.get({ id: 1204 })).resolves.toEqual(
		result,
	);
	expect(String(getCall()[0])).toBe(
		'https://api.orshot.com/v1/studio/render-jobs/1204',
	);
});
