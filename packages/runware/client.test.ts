import { send } from './client';
import {
	runwareEndpointInputSchemas as inputs,
	runwareEndpointOutputSchemas as outputs,
} from './endpoints/types';

const options = JSON.stringify({ key: 'rw_long-key' });
const id = '3f1b6c0e-7a52-4c8d-9b1e-2d4f6a8c0e12';
const other = '9c220c4d-14f5-4bb8-ae7d-068ce5a815f7';
const MODELS = 'POST https://api.runware.ai/v1';
const APPS = 'https://api.serverless.runware.ai/v1';
const PAGES = 'GET https://runware.ai/docs/models';
// Any reply body a test needs.
const json = (body: unknown, status = 200) => Response.json(body, { status });

let replies: Record<string, () => Response> = {};
let calls: { at: string; init: RequestInit }[] = [];
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	calls = [];
	replies = {};
	mock.mockReset().mockImplementation(async (url, init) => {
		const at = `${init?.method} ${url}`;
		calls.push({ at, init: init ?? {} });
		const reply = replies[at];
		if (!reply) throw new Error(`offline ${at}`);
		return reply();
	});
});
afterAll(() => {
	mock.mockRestore();
});
const seen = () => calls.map(({ at }) => at);
const body = () => JSON.parse(String(calls.at(-1)?.init.body));
const header = (name: string) =>
	new Headers(calls.at(-1)?.init.headers).get(name);

const made = { taskType: 'imageInference', taskUUID: id };
test('sends work without waiting for it, under an id of its own', async () => {
	replies = { [MODELS]: () => json({ data: [made] }) };
	const args = {
		model: 'a:b@1',
		positivePrompt: 'x',
		seed: undefined,
		options: { scheduler: 'Euler' },
	};
	expect(await send(options, 'images.generate', args)).toEqual({
		data: [made],
	});
	expect(body()).toEqual([
		{
			taskType: 'imageInference',
			taskUUID: expect.stringMatching(/^[0-9a-f-]{36}$/),
			deliveryMethod: 'async',
			includeCost: true,
			model: 'a:b@1',
			positivePrompt: 'x',
			scheduler: 'Euler',
		},
	]);
	expect(header('Authorization')).toBe('Bearer rw_long-key');
	await send(options, 'images.generate', { ...args, taskUUID: id });
	expect(body()[0].taskUUID).toBe(id);
});
test('keeps trained and uploaded models private', async () => {
	replies = { [MODELS]: () => json({ data: [made] }) };
	await send(options, 'models.train', {
		model: 'a:b@1',
		inputs: {},
		importModel: { air: 'acme:1@1', name: 'Acme' },
	});
	expect(body()[0].importModel).toEqual({
		air: 'acme:1@1',
		name: 'Acme',
		private: true,
	});
	expect(body()[0]).not.toHaveProperty('deliveryMethod');
	await send(options, 'models.upload', { name: 'a' });
	expect(body()[0]).toEqual({
		taskType: 'modelUpload',
		format: 'safetensors',
		private: true,
		name: 'a',
	});
	for (const name of ['private', 'visibility'])
		expect(
			inputs['models.train'].safeParse({
				model: 'a',
				inputs: {},
				importModel: { air: 'acme:1@1', name: 'Acme', [name]: false },
			}).success,
		).toBe(false);
});
test.each([
	'webhookURL',
	'uploadEndpoint',
	'deliveryMethod',
	'taskType',
	'taskUUID',
	'numberResults',
	'apiKey',
	'steps',
	'inputs',
])('does not take %s among the other parameters', (name) => {
	const parse = (options: object) =>
		inputs['images.generate'].safeParse({ model: 'a', options });
	expect(parse({ [name]: 1 }).success).toBe(false);
	expect(parse({ scheduler: 'Euler' }).success).toBe(true);
});
test('names the task when it is not clear whether it was taken', async () => {
	const args = { model: 'a:b@1', taskUUID: id };
	await expect(send(options, 'images.generate', args)).rejects.toThrow(
		`Runware images.generate: no answer from the server. Check the outcome before retrying. Ask tasks.getResult for ${id} first.`,
	);
	replies = {
		[MODELS]: () =>
			json({ errors: [{ code: 'failedGeneration', taskUUID: id }] }, 502),
	};
	await expect(send(options, 'images.generate', args)).rejects.toThrow(
		`Ask tasks.getResult for ${id} first.`,
	);
	replies = {
		[MODELS]: () =>
			json(
				{
					errors: [
						{
							code: 'invalidValue',
							parameter: 'duration',
							min: 2,
							max: 45,
							allowedValues: ['auto', 'rw_long-key and more'],
							message: 'rw_long-key',
						},
					],
				},
				400,
			),
	};
	const error = await send(options, 'images.generate', args).catch(String);
	expect(error).toContain(
		'failed (400 invalidValue): the model does not take this value. It takes at least 2, at most 45, one of auto. Check duration.',
	);
	expect(error).not.toMatch(/rw_long-key|tasks\.getResult/);
	replies = { [`POST ${APPS}/apps/tagger/invoke-async`]: () => json({}, 502) };
	await expect(
		send(options, 'appTasks.start', {
			appId: 'tagger',
			payload: {},
			taskId: id,
		}),
	).rejects.toThrow(`Ask appTasks.get for ${id} first.`);
});
test.each([
	{},
	{ data: [] },
	{ data: [{ taskType: 'imageInference' }] },
	{ data: 'x' },
	[],
])('names the task when the answer is %j', async (reply) => {
	replies = {
		[MODELS]: () => json(reply),
		[`POST ${APPS}/apps/tagger/invoke-async`]: () => json(reply, 202),
	};
	for (const taskUUID of [id, undefined]) {
		const error = await send(options, 'images.generate', {
			model: 'a:b@1',
			taskUUID,
		}).catch(String);
		expect(error).toContain(
			`Check the outcome before retrying. Ask tasks.getResult for ${body()[0].taskUUID} first.`,
		);
	}
	for (const taskId of [id, undefined]) {
		const error = await send(options, 'appTasks.start', {
			appId: 'tagger',
			payload: {},
			taskId,
		}).catch(String);
		expect(error).toContain(`Ask appTasks.get for ${body().taskId} first.`);
	}
});
test('takes an error beside good news as a refusal', async () => {
	replies = {
		[MODELS]: () =>
			json({
				data: [],
				errors: [{ code: 'missingParameter', parameter: 'width' }],
			}),
	};
	await expect(
		send(options, 'images.generate', { model: 'a:b@1' }),
	).rejects.toThrow(
		'missingParameter, the model needs another parameter, see models.getSchema. Check width.',
	);
});

test('gives what failed in a task as its result, and no other error', async () => {
	const failed = {
		errors: [{ code: 'timeoutProvider', taskUUID: id, message: 'too slow' }],
	};
	replies = { [MODELS]: () => json(failed) };
	expect(await send(options, 'tasks.getResult', { taskUUID: id })).toEqual(
		failed,
	);
	for (const [reply, words] of [
		[
			{ errors: [{ code: 'invalidApiKey' }] },
			'(invalidApiKey): the API key was not accepted',
		],
		[
			{ data: [], errors: [{ code: 'x', taskUUID: other }] },
			'the answer has no result',
		],
		[{}, 'the answer has no result'],
	] as const) {
		replies = { [MODELS]: () => json(reply) };
		await expect(
			send(options, 'tasks.getResult', { taskUUID: id }),
		).rejects.toThrow(words);
	}
});
test('hides keys and webhook addresses in what was sent', async () => {
	replies = {
		[MODELS]: () =>
			json({
				data: [
					{
						taskUUID: id,
						request: [
							{ taskType: 'authentication', apiKey: 'k' },
							{
								model: 'a',
								webhookURL: 'https://h.example/?token=t',
								uploadEndpoint: 'https://b.example/?sig=s',
							},
						],
						response: { data: [] },
					},
				],
			}),
	};
	expect(await send(options, 'tasks.getDetails', { taskUUID: id })).toEqual({
		data: [
			{
				taskUUID: id,
				request: [
					{ taskType: 'authentication', apiKey: '[set]' },
					{ model: 'a', webhookURL: '[set]', uploadEndpoint: '[set]' },
				],
				response: { data: [] },
			},
		],
	});
});
test('stores a file as a data URI', async () => {
	replies = { [MODELS]: () => json({ data: [{ mediaUUID: id }] }) };
	await send(options, 'media.upload', {
		file: { base64: 'SGVsbG8=', filename: 'a.png', contentType: 'image/png' },
	});
	expect(body()).toEqual([
		{
			taskType: 'mediaStorage',
			operation: 'upload',
			media: 'data:image/png;base64,SGVsbG8=',
		},
	]);
});

const SERIES = {
	metric: 'apps_request_volume',
	unit: 'requests',
	step_s: 300,
	window: { from: 1, to: 2 },
	t: [1, 2],
};
const PAGE = {
	info: {
		summary: 'Fast',
		'x-pricing': { currency: 'USD' },
		'x-modes': [{ id: 'text' }],
	},
	components: {
		schemas: {
			RequestBody: {
				items: {
					type: 'object',
					required: ['taskType', 'model', 'positivePrompt'],
					properties: {
						taskType: { const: 'imageInference' },
						webhookURL: {},
						model: { title: 'Model', type: 'string' },
						positivePrompt: { type: 'string' },
						title: { title: 'Title', type: 'string' },
					},
				},
			},
		},
	},
};
test('gives the schema of a model without the key and without what the plugin sets', async () => {
	replies = {
		[`${PAGES}/index.json`]: () =>
			json([
				{ id: 'flash-5', air: 'a:b@1', name: 'Flash', status: 'live' },
				{ id: '../x', air: 'bad' },
			]),
		[`${PAGES}/flash-5/schema.json`]: () => json(PAGE),
	};
	expect(await send(options, 'models.getSchema', { model: 'a:b@1' })).toEqual({
		model: 'a:b@1',
		name: 'Flash',
		summary: 'Fast',
		status: 'live',
		operation: 'images.generate',
		pricing: { currency: 'USD' },
		modes: [{ id: 'text' }],
		parameters: {
			type: 'object',
			required: ['model', 'positivePrompt'],
			properties: {
				model: { type: 'string' },
				positivePrompt: { type: 'string' },
				title: { type: 'string' },
			},
		},
	});
	expect(
		calls.some(({ init }) => new Headers(init.headers).has('Authorization')),
	).toBe(false);
	for (const model of ['civitai:1@2', 'bad', 'undefined'])
		await expect(send(options, 'models.getSchema', { model })).rejects.toThrow(
			'give its architecture',
		);
});

const DEFAULTS = `${APPS}/environment-defaults`;
test('keeps the other defaults, which Runware replaces as a whole', async () => {
	const now = {
		maxConcurrentWorkers: 5,
		maxConcurrentGpus: null,
		unauthenticatedAccess: 'deny',
	};
	replies = {
		[`GET ${DEFAULTS}`]: () => json(now),
		[`PUT ${DEFAULTS}`]: () => json(now),
	};
	await send(options, 'environmentDefaults.update', {
		maxConcurrentGpus: 8,
		maxConcurrentWorkers: undefined,
	});
	expect(body()).toEqual({ ...now, maxConcurrentGpus: 8 });
	await send(options, 'environmentDefaults.update', {
		maxConcurrentWorkers: null,
	});
	expect(body()).toEqual({ ...now, maxConcurrentWorkers: null });
	await send(options, 'environmentDefaults.setUnauthenticatedAccess', {
		unauthenticatedAccess: 'allow',
	});
	expect(body()).toEqual({ ...now, unauthenticatedAccess: 'allow' });
	calls = [];
	replies[`GET ${DEFAULTS}`] = () => json({});
	await expect(
		send(options, 'environmentDefaults.update', { maxConcurrentGpus: 8 }),
	).rejects.toThrow('Nothing was changed.');
	expect(seen()).toEqual([`GET ${DEFAULTS}`]);
});
test('keeps the other values of a connector', async () => {
	const at = `${APPS}/oidc-connectors/main`;
	const now = {
		id,
		name: 'main',
		kind: 'gcp',
		audience: 'x',
		gcp: { workloadIdentityProvider: 'p' },
		createdAt: 'now',
	};
	const read = (value: object) => () =>
		Response.json(value, { headers: { ETag: '"v7"' } });
	replies = { [`GET ${at}`]: read(now), [`PUT ${at}`]: () => json(now) };
	const change = () =>
		send(options, 'connectors.update', {
			connectorName: 'main',
			audience: 'y',
		});
	await change();
	expect(body()).toEqual({ audience: 'y', gcp: now.gcp });
	expect(header('If-Match')).toBe('"v7"');
	expect(header('Authorization')).toBe('Bearer rw_long-key');
	replies[`PUT ${at}`] = () =>
		json(
			{
				type: 'https://runware.ai/docs/serverless/errors#precondition-failed',
				status: 412,
			},
			412,
		);
	await expect(change()).rejects.toThrow(
		'failed (412 precondition-failed): someone else changed it at the same moment. Nothing was changed',
	);
	calls = [];
	for (const reply of [read({ name: 'other', kind: 'gcp' }), () => json(now)]) {
		replies[`GET ${at}`] = reply;
		await expect(change()).rejects.toThrow(
			'could not be read. Nothing was changed.',
		);
	}
	expect(seen()).toEqual([`GET ${at}`, `GET ${at}`]);
});

test('starts work at an endpoint, with its slashes', async () => {
	const at = `POST ${APPS}/apps/tagger/invoke-async`;
	const task = {
		id,
		status: 'pending',
		appId: 'tagger',
		endpointPath: 'v1/chat',
	};
	replies = {
		[at]: () => json(task, 202),
		[`${at}/v1/chat?environment=staging`]: () => json(task, 202),
	};
	await send(options, 'appTasks.start', {
		appId: 'tagger',
		endpointPath: 'v1/chat',
		environment: 'staging',
		payload: { a: 1 },
		taskId: id,
	});
	expect(body()).toEqual({ payload: { a: 1 }, taskId: id });
	await send(options, 'appTasks.start', { appId: 'tagger', payload: {} });
	expect(body().taskId).toMatch(/^[0-9a-f-]{36}$/);
	const parse = (endpointPath: string) =>
		inputs['appTasks.start'].safeParse({
			appId: 'tagger',
			payload: {},
			endpointPath,
		}).success;
	expect(['generate', 'v1/chat/completions', 'a.b'].map(parse)).toEqual([
		true,
		true,
		true,
	]);
	expect(
		[
			'../stop',
			'a/../b',
			'a/..',
			'.',
			'/a',
			'a/',
			'a//b',
			'a?b',
			'a%2Fb',
			'a#b',
			'{appId}',
		].filter(parse),
	).toEqual([]);
});
test('gives the failure of a finished task of an app', async () => {
	const task = {
		id,
		status: 'failed',
		appId: 'tagger',
		error: 'out of memory',
	};
	replies = { [`GET ${APPS}/apps/tagger/tasks/${id}`]: () => json(task) };
	expect(
		await send(options, 'appTasks.get', { appId: 'tagger', taskId: id }),
	).toEqual(task);
});
test('makes an id for a removal of files', async () => {
	replies = {
		[`POST ${APPS}/volumes/weights/files/remove`]: () =>
			json({ removalId: id }),
	};
	await send(options, 'volumes.removeFiles', {
		volumeName: 'weights',
		paths: ['a'],
	});
	expect(body()).toEqual({
		paths: ['a'],
		removalId: expect.stringMatching(/^[0-9a-f-]{36}$/),
	});
});
test('shows apps without the values of their variables', async () => {
	const app = {
		appId: 'tagger',
		environmentVariables: [{ key: 'TOKEN', value: 'hidden' }],
	};
	const clean = { appId: 'tagger', environmentVariables: [{ key: 'TOKEN' }] };
	replies = {
		[`GET ${APPS}/apps`]: () => json({ data: [app] }),
		[`POST ${APPS}/apps/tagger/stop`]: () => json(app, 202),
	};
	expect(await send(options, 'apps.list', {})).toEqual({ data: [clean] });
	expect(await send(options, 'apps.stop', { appId: 'tagger' })).toEqual(clean);
});
test('says what a key lacks', async () => {
	replies = {
		[`GET ${APPS}/apps`]: () =>
			json(
				{
					type: 'https://docs.runware.ai/serverless/errors#scope-forbidden',
					title: 'Forbidden',
					status: 403,
				},
				403,
			),
	};
	await expect(send(options, 'apps.list', {})).rejects.toThrow(
		'failed (403 scope-forbidden): the API key lacks the Serverless permission.',
	);
	replies = {
		[`GET ${APPS}/apps`]: () =>
			json(
				{
					type: 'https://docs.runware.ai/serverless/errors#unprocessable-entity',
					errors: [
						{ pointer: '/configuration/gpuType', detail: 'rw_long-key' },
					],
				},
				422,
			),
	};
	await expect(send(options, 'apps.list', {})).rejects.toThrow(
		'failed (422 unprocessable-entity): a value was not accepted. Check configuration.gpuType.',
	);
});

test('reads a metric with buckets that have no samples', () => {
	for (const v of [[1, 2], [1, null], [null, null], []])
		expect(
			outputs['metrics.getSeries'].safeParse({ ...SERIES, series: [{ v }] })
				.data,
		).toMatchObject({ series: [{ v }] });
	expect(
		outputs['metrics.getSeries'].safeParse({ ...SERIES, series: [{ v: [{}] }] })
			.success,
	).toBe(false);
});
test('needs an environment for what cannot be undone, and an id to rename a volume', () => {
	const ok = (name: keyof typeof inputs, args: object) =>
		inputs[name].safeParse(args).success;
	expect(ok('apps.delete', { appId: 'tagger' })).toBe(false);
	expect(
		ok('apps.delete', { appId: 'tagger', environment: 'production' }),
	).toBe(true);
	expect(ok('volumes.update', { volumeName: 'a', name: 'b' })).toBe(false);
	expect(
		ok('volumes.update', { volumeName: 'a', name: 'b', volumeId: id }),
	).toBe(true);
	expect(ok('volumes.update', { volumeName: 'a', volumeId: id })).toBe(false);
	expect(ok('apps.update', { appId: 'tagger', environment: 'staging' })).toBe(
		false,
	);
	expect(ok('apps.update', { appId: 'tagger', regions: ['eu'] })).toBe(false);
	expect(
		ok('environments.create', { name: 'a', unauthenticatedAccess: 'allow' }),
	).toBe(false);
});
