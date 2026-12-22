// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError, resolveFileInput } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { togetherai } from './index';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, resolveFileInput: jest.fn(actual.resolveFileInput) };
});

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};

const multipart = new Set<string>([
	'files.upload',
	'audio.transcribe',
	'audio.translate',
]);
const binaryDownloads = new Set<string>([
	'files.download',
	'audio.synthesizeSpeech',
]);
const binaryUploads = new Set<string>([]);
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = togetherai({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).togetherai.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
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
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(
			binaryDownloads.has(c.id)
				? new Response('test', {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			(c.id === 'chat.complete'
				? 'https://api-inference.together.ai'
				: 'https://api.together.ai') + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (
				name === 'idempotencyKey' ||
				name === 'body' ||
				value == null ||
				pathNames.has(name)
			)
				continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		if (c.args.idempotencyKey)
			expect(new Headers(init?.headers).get('idempotency-key')).toBe(
				c.args.idempotencyKey,
			);
		if (multipart.has(c.id)) {
			const form = init?.body;
			if (!(form instanceof FormData))
				throw new Error('Missing multipart body');
			const expected = c.args.body as Record<string, unknown>;
			for (const [name, input] of Object.entries(expected)) {
				const values = form.getAll(name);
				const items = Array.isArray(input) ? input : [input];
				expect(values).toHaveLength(items.length);
				for (const [idx, v] of values.entries()) {
					const item = items[idx];
					if (typeof v === 'string')
						expect(v).toBe(
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					else if (item && typeof item === 'object' && 'base64' in item)
						expect(Buffer.from(await v.arrayBuffer()).toString('base64')).toBe(
							item.base64,
						);
					else
						expect({
							fileName: v.name,
							contentType: v.type,
							contentBase64: Buffer.from(await v.arrayBuffer()).toString(
								'base64',
							),
						}).toEqual(item);
				}
			}
		} else if (binaryUploads.has(c.id)) {
			expect(Buffer.isBuffer(init?.body)).toBe(true);
			expect(String(init?.body)).toBe('test');
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.args.body,
			);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(
			new Response(binaryDownloads.has(c.id) ? '' : 'invalid JSON'),
		);
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));

			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'account.getIdentity') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			type: 'project_api_key',
			organization: { id: 'org' },
			project: { id: 'project' },
		}),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'togetherai');
		const { togetherai: account } = createCorsair({
			plugins: [togetherai()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.account.getIdentity({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('omits API key metadata from identity results', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			type: 'project_api_key',
			api_key: { name: key },
			organization: { id: 'example' },
		}),
	);
	expect(await api.account.getIdentity({})).toEqual({
		type: 'project_api_key',
		organization: { id: 'example' },
	});
});

it('continues an assistant tool call with no text', async () => {
	const c = cases.find((c) => c.id === 'chat.complete')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	const messages = [
		{
			role: 'assistant' as const,
			tool_calls: [
				{
					id: 'call',
					type: 'function',
					function: { name: 'weather', arguments: '{}' },
				},
			],
		},
	];
	await api.chat.complete({ body: { model: 'model', messages } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).messages).toEqual(
		messages,
	);
});
it.each(['projects.createRollout', 'projects.previewRolloutDefaults'] as const)(
	'requires both deployments and exactly one strategy for %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		for (const body of [
			1,
			{},
			{ sourceDeploymentId: 'a', targetDeploymentId: 'b' },
			{
				sourceDeploymentId: 'a',
				targetDeploymentId: 'b',
				canary: {},
				rolling: {},
			},
		])
			await expect(call(id, { ...c.args, body })).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	},
);
it.each(['audio.translate', 'audio.transcribe'] as const)(
	'allows an audio URL for %s',
	(id) => {
		expect(
			endpointSchemas[id].input.safeParse({
				body: { file: 'https://example.org/audio.wav' },
			}).success,
		).toBe(true);
	},
);

it('keeps charged results even without incidental metadata', () => {
	expect(
		endpointSchemas['completions.create'].output.safeParse({
			choices: [],
			usage: null,
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['rerank.rank'].output.safeParse({
			results: [{ index: 0, relevance_score: 0.8 }],
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['images.create'].output.safeParse({
			data: [{ url: 'https://example.org/photo.png' }],
		}).success,
	).toBe(true);
});
it('returns inline images as files and removes remote URL signatures', async () => {
	const c = cases.find((c) => c.id === 'images.create')!;
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ b64_json: 'dGVzdA==' }] }),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		data: [
			{
				file: {
					contentType: 'image/png',
					byteLength: 4,
					contentBase64: 'dGVzdA==',
				},
			},
		],
	});
	expect(JSON.stringify(result)).not.toContain('b64_json');
	mock.mockResolvedValueOnce(
		Response.json({
			type: 'project_api_key',
			upload: { remoteUrl: 'https://example.org/file?signature=' + key },
		}),
	);
	expect(await api.account.getIdentity({})).toMatchObject({
		upload: { remoteUrl: 'https://example.org/file' },
	});
});

it.each([
	'rl.forwardBackward',
	'rl.customForwardBackward',
	'rl.optimStep',
	'rl.weightsSync',
	'rl.sample',
	'rl.createInferenceCheckpoint',
	'rl.createTrainingCheckpoint',
] as const)('requires a retry key before submitting %s', async (id) => {
	const c = cases.find((v) => v.id === id)!;
	await expect(
		call(id, { ...c.args, idempotencyKey: undefined }),
	).rejects.toThrow('idempotencyKey');
	expect(mock).not.toHaveBeenCalled();
});
it('keeps user messages intact and sends structured inference options to the chat host', async () => {
	const c = cases.find((v) => v.id === 'chat.complete')!;
	const body = {
		model: 'example',
		messages: [
			{
				role: 'user',
				content:
					'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
			},
		],
		reasoning_effort: 'medium',
		stop: ['END'],
		top_p: 0.9,
	};
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { body });
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://api-inference.together.ai/v1/chat/completions',
	);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(body);
});

// Successful list shapes follow https://docs.together.ai/openapi.yaml
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'projects.listEndpoints',
		'projects.listRollouts',
		'projects.listAbExperiments',
		'projects.listShadowExperiments',
		'projects.listTargets',
		'projects.listEndpointEvents',
		'projects.listModels',
		'projects.listPlacementProfiles',
		'projects.listModelRevisions',
		'public.listEndpoints',
		'public.listInferenceInstanceTypes',
		'supportedModels.list',
		'voices.list',
		'files.list',
		'fineTunes.list',
		'fineTunes.listJobEvents',
		'fineTunes.listCheckpoints',
		'fineTunes.listSupportedModels',
		'shaping.listJobs',
		'compute.listClusters',
		'compute.listRegions',
		'compute.listVolumes',
		'batches.list',
		'rl.listModelResources',
		'rl.listTrainingSessions',
		'rl.listSupportedModels',
		'rl.listCheckpoints',
		'compute.listAddons',
		'compute.listPassiveHealthCheckAlerts',
		'projects.list',
		'organizations.listEndpoints',
		'organizations.listModels',
		'projects.listDeployments',
		'projects.listAdapters',
		'projects.listModelFiles',
		'projects.listRemoteModelUploads',
		'projects.listRemoteModelUploadEvents',
		'deployments.listVolumes',
		'compute.listRemediations',
		'deployments.list',
		'deployments.listRevisions',
		'deployments.listLogs',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['chat.complete', 'account.getIdentity'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'chat.complete',
		);
	}
});
// https://docs.together.ai/docs/gpu-clusters-automation
it.each([
	'compute.getCluster',
	'compute.listClusters',
	'compute.createCluster',
	'compute.updateCluster',
] as const)('omits the administrative kubeconfig from %s', async (id) => {
	const c = cases.find((v) => v.id === id)!;
	for (const include of [false, true]) {
		const data = JSON.parse(JSON.stringify(c.response));
		for (const cluster of data.clusters ?? [data])
			if (include) cluster.kube_config = key;
		mock.mockResolvedValueOnce(Response.json(data));
		const result = await call(id, c.args);
		expect(result).toEqual(c.response);
		expect(JSON.stringify(result)).not.toContain('kube_config');
	}
});
it.each(['', '%%%', 'QQ==junk', 'TQ==TQ=='])(
	'rejects invalid inline image bytes (%s)',
	async (b64_json) => {
		const c = cases.find((v) => v.id === 'images.create')!;
		mock.mockResolvedValueOnce(Response.json({ data: [{ b64_json }] }));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
	},
);
// https://docs.together.ai/reference/audio-transcriptions
it.each(['audio.translate', 'audio.transcribe'] as const)(
	'forwards an HTTPS audio URL directly for %s',
	async (id) => {
		const file = 'https://example.org/track.wav';
		mock.mockResolvedValueOnce(Response.json({ text: 'done' }));
		await call(id, { body: { file } });
		expect(mock).toHaveBeenCalledTimes(1);
		expect((mock.mock.calls[0]?.[1]?.body as FormData).get('file')).toBe(file);
	},
);
it.each(['audio.translate', 'audio.transcribe'] as const)(
	'keeps the file name and type given with an audio URL for %s',
	async (id) => {
		const url = 'https://example.org/download?id=7';
		const file = new File(['RIFF'], 'track.wav', { type: 'audio/wav' });
		jest.mocked(resolveFileInput).mockResolvedValueOnce({
			bytes: new Uint8Array(4),
			filename: 'track.wav',
			contentType: 'audio/wav',
			file,
		});
		mock.mockResolvedValueOnce(Response.json({ text: 'done' }));
		const input = { url, filename: 'track.wav', contentType: 'audio/wav' };
		await call(id, { body: { file: input } });
		expect(resolveFileInput).toHaveBeenLastCalledWith(
			input,
			expect.objectContaining({ maxBytes: 80_000_000 }),
		);
		const sent = (mock.mock.calls[0]?.[1]?.body as FormData).get('file');
		expect(sent).toMatchObject({ name: 'track.wav', type: 'audio/wav' });

		// An empty name is left out, so the link's own name is used.
		jest.mocked(resolveFileInput).mockResolvedValueOnce({
			bytes: new Uint8Array(4),
			filename: 'track.wav',
			contentType: 'audio/wav',
			file,
		});
		mock.mockResolvedValueOnce(Response.json({ text: 'done' }));
		await call(id, { body: { file: { ...input, filename: '' } } });
		expect(jest.mocked(resolveFileInput).mock.lastCall?.[0]).toMatchObject({
			url,
			filename: undefined,
		});
		mock.mockClear();

		// A login in the link is refused whether or not a name comes with it.
		const secret = 'https://user:pass@example.org/track.wav';
		for (const file of [{ url: secret }, { ...input, url: secret }])
			await expect(call(id, { body: { file } })).rejects.toThrow(
				'must not include credentials',
			);

		// Nothing to keep, so Together AI fetches the link itself.
		mock.mockResolvedValueOnce(Response.json({ text: 'done' }));
		await call(id, { body: { file: { url } } });
		expect((mock.mock.calls[0]?.[1]?.body as FormData).get('file')).toBe(url);
	},
);
// https://docs.together.ai/openapi.yaml — canary rollout with a metric gate
it('requires the metric name and exactly one gate for canary rollouts', () => {
	const schema = endpointSchemas['projects.createRollout'].input;
	const c = cases.find((v) => v.id === 'projects.createRollout')!;
	const gate = {
		name: 'router_latency',
		stat: 'METRIC_STAT_TYPE_PERCENTILE',
		percentile: 95,
		thresholdCheck: { value: 30000, operator: 'THRESHOLD_OPERATOR_LT' },
		window: '300s',
	};
	const request = (metric: object) => ({
		...c.args,
		body: {
			sourceDeploymentId: 'dep_source123',
			targetDeploymentId: 'dep_target456',
			canary: {
				steps: [{ traffic: 25 }, { traffic: 50 }, { traffic: 100 }],
				stepInterval: '300s',
			},
			metrics: [metric],
		},
	});
	expect(schema.safeParse(request(gate)).success).toBe(true);
	expect(
		schema.safeParse(request({ thresholdCheck: gate.thresholdCheck })).success,
	).toBe(false);
	expect(
		schema.safeParse(
			request({
				...gate,
				regressionCheck: { direction: 'REGRESSION_DIRECTION_HIGHER_IS_WORSE' },
			}),
		).success,
	).toBe(false);
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'projects.listEndpoints')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_key: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each(['123', '!!!'])(
	'keeps %s credentials out of errors',
	async (secret) => {
		const client = createCorsair({
			plugins: [togetherai({ key: secret })],
		}).togetherai;
		mock.mockResolvedValueOnce(new Response(secret, { status: 403 }));
		const e = await client.api.account
			.getIdentity({})
			.catch((failure: unknown) => failure);
		expect(e).toBeInstanceOf(ApiError);
		expect(String(e)).not.toContain(secret);
	},
);

it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'deployments.getRevision')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, revisionIdentifier: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [togetherai({ key: invalid })],
	}).togetherai;
	const error = await client.api.account
		.getIdentity({})
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'account.getIdentity')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			api_key: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'account.getIdentity')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'projects.listEndpoints')!;
	const error = await call(c.id, {
		...c.args,
		['projectId']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('projectId');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
