import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { vlmrun } from './index';

const api = () =>
	createCorsair({ plugins: [vlmrun({ key: 'vlmrun-test-key' })] }).vlmrun.api;
const prediction = {
	id: 'pred_abc123',
	status: 'completed',
	domain: 'document.invoice',
	response: { invoice_number: 'INV-1042' },
	created_at: '2025-06-24T12:00:00Z',
	completed_at: '2025-06-24T12:00:03Z',
} as const;

afterEach(() => jest.restoreAllMocks());

it('retrieves the next prediction page using skip and limit', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([prediction]))
		.mockResolvedValueOnce(Response.json([]));
	const predictions = api().predictions;
	expect(await predictions.list({ skip: 0, limit: 1 })).toEqual([prediction]);
	expect(await predictions.list({ skip: 1, limit: 1 })).toEqual([]);
	expect(fetch.mock.calls.map(([url, req]) => [url, req?.method])).toEqual([
		['https://api.vlm.run/v1/predictions?skip=0&limit=1', 'GET'],
		['https://api.vlm.run/v1/predictions?skip=1&limit=1', 'GET'],
	]);
});

it('sends the documented async invoice form as JSON', async () => {
	const final = {
		...prediction,
		status: 'enqueued',
		response: null,
		completed_at: null,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(final));
	expect(
		await api().documents.generate({
			file_id: 'file_abc123',
			domain: 'document.invoice',
			batch: true,
		}),
	).toEqual(final);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.vlm.run/v1/document/generate',
		expect.objectContaining({
			method: 'POST',
			body: '{"file_id":"file_abc123","domain":"document.invoice","batch":true}',
		}),
	);
});

it('deletes a file using its file ID', async () => {
	const file = {
		id: 'file_abc123',
		filename: 'invoice.pdf',
		bytes: 1284,
		object: 'file',
		purpose: 'user_data',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(file));
	expect(await api().files.delete({ file_id: 'file_abc123' })).toEqual(file);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.vlm.run/v1/files/file_abc123',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('keeps the Gateway 402 and the reason for exhausted credits', async () => {
	const detail =
		'Access denied. Your credits are exhausted. Please move to Pay-As-You-Go to continue using the service.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ detail }, { status: 402 }));
	const error = await api()
		.gatewayModels.list({})
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 402,
		message: expect.stringContaining(detail),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
});

it('sends the account key to the Gateway host in Authorization', async () => {
	const data = {
		object: 'list',
		data: [{ id: 'qwen/qwen3.8-27b', object: 'model' }],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(data));
	expect(await api().gatewayModels.list({})).toEqual(data);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://gateway.vlm.run/openai/models',
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer vlmrun-test-key');
});

it('honors the default tenant proxy for both Agents and Gateway requests', async () => {
	const client = createCorsair({
		plugins: [
			vlmrun({
				key: 'vlmrun-test-key',
				baseUrl: 'https://proxy.example.test/vlm',
			}),
		],
	}).vlmrun.api;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(Response.json([]));
	await client.gatewayModels.list({});
	await client.predictions.list({});
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://proxy.example.test/vlm/openai/models',
		'https://proxy.example.test/vlm/v1/predictions',
	]);
});

it('rejects plain text from a JSON read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('upstream unavailable'));
	await expect(api().gatewayModels.list({})).rejects.toThrow(
		'Expected a valid JSON response',
	);
});

it.each([
	['null', Response.json(null), null],
	['plain text', new Response('upstream unavailable'), 'upstream unavailable'],
	['an empty body', new Response(null, { status: 201 }), ''],
])(
	'returns a billed generate that answered with %s raw instead of throwing (Y90)',
	async (_, answer, raw) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(answer);
		await expect(
			api().audio.generate({
				domain: 'audio.transcription',
				file_id: 'file_abc123',
			}),
		).resolves.toEqual({ success: true, raw });
	},
);

it('forwards the session token in a header and omits it from errors', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ detail: 'Invalid session token vault-test-token' },
				{ status: 403 },
			),
		);
	const error = await api()
		.chats.listMessages({
			session_id: 'chat_a1b2c3',
			session_token: 'vault-test-token',
		})
		.catch((error: unknown) => error);
	const [url, request] = fetch.mock.calls[0]!;
	expect(url).toBe(
		'https://api.vlm.run/v1/chat/messages?session_id=chat_a1b2c3',
	);
	expect(request?.method).toBe('GET');
	expect(new Headers(request?.headers).get('x-session-token')).toBe(
		'vault-test-token',
	);
	expect(error).toMatchObject({
		status: 403,
		message: expect.stringContaining('Invalid session token'),
	});
	expect(JSON.stringify(error)).not.toContain('vault-test-token');
});

it('sends a nullable transcription upload field as a file part', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			object: 'audio.transcription',
			model: 'nvidia/parakeet-tdt-0.6b-v3',
			text: 'After reading tons of productivity books, I came across so many rules.',
		}),
	);
	const audio = {
		base64: 'YQ==',
		filename: 'sample.wav',
		contentType: 'audio/wav',
	};
	const result = await api().transcriptions.create({
		model: 'nvidia/parakeet-tdt-0.6b-v3',
		file: audio,
	});
	expect(result).toHaveProperty('object', 'audio.transcription');
	const [url, request] = fetch.mock.calls[0]!;
	expect(url).toBe('https://gateway.vlm.run/openai/audio/transcriptions');
	expect(request?.method).toBe('POST');
	const form = request?.body as FormData;
	expect(form.get('model')).toBe('nvidia/parakeet-tdt-0.6b-v3');
	const file = form.get('file');
	expect(file).toBeInstanceOf(Blob);
	expect((file as File).name).toBe('sample.wav');
	expect((file as File).type).toBe('audio/wav');
	expect(await (file as Blob).text()).toBe('a');
});

it('preserves explicitly requested plain text transcriptions', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('example transcript'));
	await expect(
		api().transcriptions.create({
			model: 'nvidia/parakeet-tdt-0.6b-v3',
			url: 'https://example.com/sample.mp3',
			response_format: 'text',
		}),
	).resolves.toBe('example transcript');
});

it('keeps the binary artifact operation on the object download path', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array([1]), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	const client = api().artifacts;
	await expect(
		client.download({ session_id: 'chat_a1b2c3', object_id: '' }),
	).rejects.toThrow('Invalid input');
	expect(
		await client.download({
			session_id: 'chat_a1b2c3',
			object_id: 'img_a1b2c3',
		}),
	).toMatchObject({ contentType: 'image/png' });
	expect(fetch.mock.calls.map(([url]) => url)).toEqual([
		'https://api.vlm.run/v1/artifacts?session_id=chat_a1b2c3&object_id=img_a1b2c3',
	]);
});

it('returns file metadata without upstream signed links', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				id: 'file_abc123',
				bytes: 4,
				filename: 'report.pdf',
				url: 'https://example.test/?token=private',
			}),
		)
		.mockResolvedValueOnce(
			Response.json([
				{
					id: 'file_def456',
					bytes: 3,
					filename: 'invoice.pdf',
					public_url: 'https://example.test/?token=private',
				},
			]),
		);
	expect(await api().gatewayFiles.get({ file_id: 'file_abc123' })).toEqual({
		id: 'file_abc123',
		bytes: 4,
		filename: 'report.pdf',
	});
	expect(await api().files.list({})).toEqual([
		{ id: 'file_def456', bytes: 3, filename: 'invoice.pdf' },
	]);
});

it('returns a malformed Gateway chat answer raw instead of inviting a billed retry (Y90)', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			model: 'qwen/qwen3.8-27b',
			choices: 'wrong',
		}),
	);
	await expect(
		api().gatewayChat.create({
			model: 'qwen/qwen3.8-27b',
			messages: [{ role: 'user', content: 'Summarize this receipt.' }],
		}),
	).resolves.toEqual({
		success: true,
		raw: { model: 'qwen/qwen3.8-27b', choices: 'wrong' },
	});
});

it('requests file metadata with link generation explicitly disabled', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			file_id: 'file_abc123',
			public_url: 'https://example.com/signed-file',
		}),
	);
	const file = await api().files.get({ file_id: 'file_abc123' });
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/v1/files/file_abc123');
	expect(url.searchParams.get('generate_public_url')).toBe('false');
	expect(file).not.toHaveProperty('public_url');
});

it('rejects multiple artifact IDs and missing file-based skill metadata', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api().artifacts.download({
			session_id: 'session_123',
			execution_id: 'exec_123',
			object_id: 'obj_123',
		}),
	).rejects.toThrow('Supply exactly one');
	await expect(api().skills.create({ file_id: 'file_abc123' })).rejects.toThrow(
		'Required with file_id',
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('omits a chat media token and keyed media URLs while retaining ordinary image URLs', async () => {
	const client = createCorsair({
		plugins: [vlmrun({ key: 'mock-vlmrun-key' })],
	}).vlmrun.api;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			created_at: '2026-12-01T12:00:00Z',
			updated_at: '2026-12-01T12:00:00Z',
			media_token: 'mock-session-media',
			messages: [
				{
					role: 'user',
					content: [
						{
							type: 'image_url',
							image_url: {
								url: '/media/one?media_token=mock-session-media',
							},
						},
						{
							type: 'image_url',
							image_url: { url: 'https://example.com/two.png' },
						},
					],
				},
			],
		}),
	);
	const result = await client.chats.listMessages({
		session_id: 'test-session',
	});
	expect(result).not.toHaveProperty('media_token');
	expect(JSON.stringify(result)).not.toContain('mock-session-media');
	expect(JSON.stringify(result)).toContain('https://example.com/two.png');
});

it('keeps the schema vocabulary and vendor validation reason', async () => {
	const client = createCorsair({
		plugins: [vlmrun({ key: 'mock-vlmrun-key' })],
	}).vlmrun.api;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: [
					{ loc: ['body', 'name'], msg: 'Field required', type: 'missing' },
					{
						loc: ['body', 'json_schema', 'properties', 'type'],
						msg: 'Input should be a valid dictionary. The type of value must be one of string, number',
						type: 'value_error',
					},
				],
			},
			{ status: 422 },
		),
	);
	await expect(
		client.skills.create({
			prompt: 'Extract invoice fields.',
			json_schema: {
				type: 'object',
				properties: {
					name: { type: 'string' },
					total: { type: 'number' },
					type: { type: 'string' },
					value: { type: 'string' },
				},
				required: ['name', 'total', 'type', 'value'],
			},
		}),
	).rejects.toHaveProperty(
		'message',
		'VlmRun 422: name: Field required; json_schema.properties.type: Input should be a valid dictionary. The type of value must be one of string, number',
	);
});

it('lists artifacts from an execution with the documented pagination query', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			items: [],
			limit: 20,
			offset: 40,
		}),
	);
	const client = createCorsair({
		plugins: [vlmrun({ key: 'mock-vlmrun-key' })],
	}).vlmrun.api;
	await expect(
		client.artifacts.list({
			execution_id: 'exec_example',
			limit: 20,
			offset: 40,
		}),
	).resolves.toEqual({ items: [], limit: 20, offset: 40 });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://api.vlm.run/v1/artifacts?execution_id=exec_example&limit=20&offset=40',
	);
});

it('redacts a gateway JSON Schema label and preserves its field path', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message:
						"Invalid schema customerLedger: missing 'customerLedger_total' in required",
				},
			},
			{ status: 422 },
		),
	);
	const client = createCorsair({
		plugins: [vlmrun({ key: 'mock-vlmrun-key' })],
	}).vlmrun.api;
	await expect(
		client.gatewayChat.create({
			model: 'vlmrun-orion-1',
			messages: [{ role: 'user', content: 'Read the balance.' }],
			response_format: {
				type: 'json_schema',
				json_schema: {
					name: 'customerLedger',
					schema: {
						type: 'object',
						properties: { customerLedger_total: { type: 'number' } },
					},
				},
			},
		}),
	).rejects.toHaveProperty(
		'message',
		"VlmRun 422: Invalid schema [REDACTED]: missing 'customerLedger_total' in required",
	);
});

it('preserves the language and model in a multipart transcription error', async () => {
	const message =
		'Language en is not supported by whisper-tiny. Contact support@vlm.run.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: { message } }, { status: 400 }),
		);
	const client = createCorsair({
		plugins: [vlmrun({ key: 'mock-vlmrun-key' })],
	}).vlmrun.api;
	await expect(
		client.transcriptions.create({
			file: {
				base64: 'SUQz',
				filename: 'sample.mp3',
				contentType: 'audio/mpeg',
			},
			model: 'whisper-tiny',
			language: 'en',
		}),
	).rejects.toHaveProperty('message', `VlmRun 400: ${message}`);
});

it('preserves caller JSON Schema enum and const values in the complete error', async () => {
	const message =
		'Status must be paid or due and the title must be active-account.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ detail: message }, { status: 422 }));
	const client = createCorsair({
		plugins: [vlmrun({ key: 'mock-vlmrun-key' })],
	}).vlmrun.api;
	await expect(
		client.skills.create({
			prompt: 'Extract account state',
			json_schema: {
				type: 'object',
				properties: {
					status: { enum: ['paid', 'due'] },
					account: { const: { title: 'active-account' } },
				},
			},
		}),
	).rejects.toHaveProperty('message', `VlmRun 422: ${message}`);
});

describe('error scrub of sent values', () => {
	const vendorError = (message: string, status = 422) =>
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ error: { message } }, { status }));

	it.each(['', ' ', '-'])(
		'leaves the vendor reason whole when %j is sent under a secret-named and a normal field (Y91, Y106)',
		async (blank) => {
			const message = 'Invalid skill: (x) - add a value, then retry.';
			vendorError(message);
			await expect(
				api().skills.create({
					name: blank,
					description: blank,
					prompt: 'Extract the totals.',
				} as never),
			).rejects.toHaveProperty('message', `VlmRun 422: ${message}`);
			vendorError(message);
			await expect(
				api().agentChat.create({
					messages: [{ role: 'user', content: 'Read the balance.' }],
					session_token: blank,
					id: blank,
				} as never),
			).rejects.toHaveProperty('message', `VlmRun 422: ${message}`);
		},
	);

	it('keeps the support address when a skill is named "support" (Y97)', async () => {
		vendorError('Skill support exists already. Contact support@vlm.run.', 409);
		await expect(
			api().skills.create({
				name: 'support',
				prompt: 'Extract the totals.',
			} as never),
		).rejects.toHaveProperty(
			'message',
			'VlmRun 409: Skill [REDACTED] exists already. Contact support@vlm.run.',
		);
	});

	it('keeps only the vendor address and hosts inside an overlapping sent value (Y117)', async () => {
		vendorError(
			'Skill Private Client support@vlm.run and bob@notvlm.run refused; see https://docs.vlm.run/errors and https://app.vlm.run/skills/acme-prod.',
		);
		await expect(
			api().skills.create({
				name: 'Private Client support@vlm.run',
				description: 'bob@notvlm.run',
				prompt: 'acme-prod',
			} as never),
		).rejects.toHaveProperty(
			'message',
			'VlmRun 422: Skill [REDACTED] support@vlm.run and [REDACTED] refused; see https://docs.vlm.run/errors and https://app.vlm.run/skills/[REDACTED].',
		);
	});

	it('keeps the vendor docs URL when the caller sent the bare domain', async () => {
		vendorError('Unknown source vlm.run; see https://docs.vlm.run/skills.');
		await expect(
			api().skills.create({
				name: 'vlm.run',
				prompt: 'Extract the totals.',
			} as never),
		).rejects.toHaveProperty(
			'message',
			'VlmRun 422: Unknown source vlm.run; see https://docs.vlm.run/skills.',
		);
	});

	it('masks other addresses at the vendor domain and look-alike hosts', async () => {
		vendorError('Ask jane@vlm.run or open vlm.run.evil.net.');
		await expect(
			api().skills.create({
				name: 'vlm.run.evil.net',
				prompt: 'Extract the totals.',
			} as never),
		).rejects.toHaveProperty(
			'message',
			'VlmRun 422: Ask [REDACTED] or open [REDACTED].',
		);
	});
});
