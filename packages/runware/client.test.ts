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

const made = { taskType: 'imageInference' };
// Names the task that was sent, as Runware does.
const taken = () => json({ data: [{ ...made, taskUUID: body()[0].taskUUID }] });
test('sends work without waiting for it, under an id of its own', async () => {
	replies = { [MODELS]: taken };
	const args = {
		model: 'a:b@1',
		positivePrompt: 'x',
		seed: undefined,
		options: { scheduler: 'Euler' },
	};
	expect(await send(options, 'images.generate', args)).toEqual({
		data: [{ ...made, taskUUID: body()[0].taskUUID }],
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
	replies = { [MODELS]: taken };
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
	replies = {
		[MODELS]: () => json({ data: [{ status: 'validated', air: 'acme:1@1' }] }),
	};
	await send(options, 'models.upload', { name: 'a', air: 'acme:1@1' });
	expect(body()[0]).toEqual({
		taskType: 'modelUpload',
		format: 'safetensors',
		private: true,
		name: 'a',
		air: 'acme:1@1',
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
							allowedValues: [
								'auto',
								'rw_long-key',
								'rw_long-key and more',
								'xrw_long-keyx',
								'long-key',
								'aB3dE5gH7jK9mN1pQ3sT',
								'a',
							],
							message: 'rw_long-key',
						},
					],
				},
				400,
			),
	};
	const error = await send(options, 'images.generate', args).catch(String);
	expect(error).toContain(
		'failed (400 invalidValue): the model does not take this value. It takes at least 2, at most 45, one of auto, a. Check duration.',
	);
	expect(error).not.toMatch(/long-key|aB3dE5|tasks\.getResult/);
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
	{
		data: [{ taskType: 'imageInference', taskUUID: other }],
		id: other,
		status: 'pending',
	},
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
	expect(
		await send(options, 'tasks.getResult', { taskUUID: id.toUpperCase() }),
	).toEqual(failed);
	for (const [reply, words] of [
		[
			{ errors: [{ code: 'invalidApiKey' }] },
			'(invalidApiKey): the API key was not accepted',
		],
		[
			{ data: [], errors: [{ code: 'x', taskUUID: other }] },
			'the answer has no result',
		],
		[
			{ data: [{ taskUUID: other, status: 'success', cost: 1 }] },
			'the answer has no result',
		],
		[{}, 'the answer has no result'],
		[
			{ errors: [{ code: 'taskNotFound' }] },
			'so ask again before you send it again',
		],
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
test('hides them deeper in what was sent, and signed addresses', async () => {
	const inputs = {
		webhookURL: 'https://h.example/t',
		image: 'https://b.example/a.jpg?X-Sig=s',
		list: [{ apiKey: 'k' }, 'https://b.example/b.jpg'],
		text: 'What is this?',
	};
	replies = {
		[MODELS]: () => json({ data: [{ taskUUID: id, request: [{ inputs }] }] }),
	};
	expect(await send(options, 'tasks.getDetails', { taskUUID: id })).toEqual({
		data: [
			{
				taskUUID: id,
				request: [
					{
						inputs: {
							webhookURL: '[set]',
							image: 'https://b.example/a.jpg?[set]',
							list: [{ apiKey: '[set]' }, 'https://b.example/b.jpg'],
							text: 'What is this?',
						},
					},
				],
			},
		],
	});
});
test.each([
	[
		'media.upload',
		{
			file: { base64: 'SGVsbG8=', filename: 'a.png', contentType: 'image/png' },
		},
		[{ mediaUUID: id }],
		[[], [{}], [{ mediaUUID: '' }]],
	],
	[
		'media.delete',
		{ mediaUUID: id },
		[{ mediaUUID: id.toUpperCase() }],
		[[], [{}], [{ mediaUUID: other }]],
	],
	[
		'models.upload',
		{ name: 'a', air: 'acme:1@1' },
		[{ status: 'validated' }],
		[[], [{}], [{ air: 'acme:2@1' }]],
	],
	[
		'models.upload',
		{ name: 'a' },
		[{ status: 'validated', air: 'acme:7@1' }],
		[[], [{}]],
	],
] as const)(
	'%s is done only when the answer names it',
	async (operation, args, good, bad) => {
		for (const data of bad) {
			replies = { [MODELS]: () => json({ data }) };
			await expect(send(options, operation, args)).rejects.toThrow(
				'does not show whether it was done. Check the outcome before retrying.',
			);
		}
		replies = { [MODELS]: () => json({ data: good }) };
		expect(await send(options, operation, args)).toEqual({ data: good });
	},
);
test('copies a secret only when every environment has it', async () => {
	const args = { secretName: 'HF', targetEnvironments: ['a', 'b'] };
	const at = `POST ${APPS}/secrets/HF/copy`;
	const both = { data: [{ environment: 'a' }, { environment: 'b' }] };
	replies = { [at]: () => json(both, 201) };
	expect(await send(options, 'secrets.copy', args)).toEqual(both);
	for (const data of [[], [{}], [{ environment: 'a' }]]) {
		replies = { [at]: () => json({ data }, 201) };
		await expect(send(options, 'secrets.copy', args)).rejects.toThrow(
			'Check the outcome before retrying.',
		);
	}
});
// From https://runware.ai/docs/models/anthropic-claude-haiku-4-5/examples.json and its siblings.
test.each([
	{
		text: 'Cork.',
		finishReason: 'stop',
		reasoningContent: ['First, the uses.'],
		thoughtSignature: 's',
	},
	{ text: 'Cork.', reasoningContent: 'First, the uses.' },
	{
		imageURL: 'https://im.runware.ai/a.jpg',
		NSFWContent: null,
		seed: null,
		progress: '50%',
	},
	{
		outputs: { files: [{ url: 'https://im.runware.ai/a.glb' }] },
		detections: [{ x_min: 1 }],
	},
])('gives a paid result whatever its side fields are: %j', async (more) => {
	const reply = {
		data: [
			{
				taskType: 'textInference',
				taskUUID: id,
				status: 'success',
				cost: 0.001,
				...more,
			},
		],
	};
	replies = { [MODELS]: () => json(reply) };
	const raw = await send(options, 'tasks.getResult', { taskUUID: id });
	expect(outputs['tasks.getResult'].parse(raw)).toEqual(reply);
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
		kind: 'aws',
		audience: 'x',
		aws: { roleArn: 'r' },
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
	expect(body()).toEqual({ audience: 'y', aws: now.aws });
	await send(options, 'connectors.update', {
		connectorName: 'main',
		aws: { roleArn: 'q' },
	});
	expect(body()).toEqual({ audience: 'x', aws: { roleArn: 'q' } });
	expect(header('If-Match')).toBe('"v7"');
	expect(header('Authorization')).toBe('Bearer rw_long-key');
	replies[`GET ${at}`] = read({
		...now,
		kind: 'gcp',
		aws: undefined,
		gcp: { workloadIdentityProvider: 'p', serviceAccountEmail: 's' },
	});
	await send(options, 'connectors.update', {
		connectorName: 'main',
		gcp: { workloadIdentityProvider: 'q' },
	});
	// Runware makes the audience from the provider and refuses the old one.
	expect(body()).toEqual({
		gcp: { workloadIdentityProvider: 'q', serviceAccountEmail: 's' },
	});
	await send(options, 'connectors.update', {
		connectorName: 'main',
		gcp: { serviceAccountEmail: 't' },
	});
	expect(body()).toEqual({
		gcp: { workloadIdentityProvider: 'p', serviceAccountEmail: 't' },
	});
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
	const task = () =>
		json(
			{
				id: body().taskId,
				status: 'pending',
				appId: 'tagger',
				endpointPath: 'v1/chat',
			},
			202,
		);
	replies = { [at]: task, [`${at}/v1/chat?environment=staging`]: task };
	await send(options, 'appTasks.start', {
		appId: 'tagger',
		endpointPath: 'v1/chat',
		environment: 'staging',
		payload: { a: 1 },
		taskId: id,
	});
	expect(body()).toEqual({ payload: { a: 1 }, taskId: id });
	await send(options, 'appTasks.start', {
		appId: 'tagger',
		payload: {},
		taskId: id.toUpperCase(),
	});
	expect(body().taskId).toBe(id);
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
	for (const strange of [{ ...task, id: other }, {}]) {
		replies = { [`GET ${APPS}/apps/tagger/tasks/${id}`]: () => json(strange) };
		await expect(
			send(options, 'appTasks.get', { appId: 'tagger', taskId: id }),
		).rejects.toThrow('the answer is about another task');
	}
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
test('shows the value of one variable, and only the names in the list', async () => {
	const at = `GET ${APPS}/apps/tagger/environment-variables`;
	const [a, b] = [
		{ key: 'A', value: 'one' },
		{ key: 'TOKEN', value: 'hidden' },
	];
	replies = { [at]: () => json({ data: [a, b] }) };
	expect(
		await send(options, 'environmentVariables.list', { appId: 'tagger' }),
	).toEqual({ data: [{ key: 'A' }, { key: 'TOKEN' }] });
	// Not a list, so it must not look like an app without variables.
	for (const odd of [{ data: b }, { data: null }, {}]) {
		replies = { [at]: () => json(odd) };
		await expect(
			send(options, 'environmentVariables.list', { appId: 'tagger' }),
		).rejects.toThrow('the answer has no list');
		replies = { [MODELS]: () => json(odd) };
		await expect(
			send(options, 'tasks.getDetails', { taskUUID: id }),
		).rejects.toThrow('the answer has no list');
	}
	const pages = {
		[`${at}?environment=staging&limit=100`]: () =>
			json({ data: [a], nextCursor: 'n' }),
		[`${at}?environment=staging&limit=100&cursor=n`]: () => json({ data: [b] }),
	};
	replies = pages;
	calls = [];
	const ask = (variableName: string) =>
		send(options, 'environmentVariables.getValue', {
			appId: 'tagger',
			environment: 'staging',
			variableName,
		});
	expect(await ask('TOKEN')).toEqual(b);
	expect(seen()).toEqual(Object.keys(pages));
	await expect(ask('token')).rejects.toThrow(
		'the app has no variable with this name',
	);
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
test('asks for what decides about money or files', () => {
	const ok = (name: keyof typeof inputs, args: object) =>
		inputs[name].safeParse(args).success;
	const monthlyBudget = { amount: '500.00', currency: 'USD' };
	expect(ok('environments.create', { name: 'a', monthlyBudget })).toBe(false);
	expect(
		ok('environments.create', {
			name: 'a',
			monthlyBudget,
			pauseAtBudget: true,
		}),
	).toBe(true);
	expect(
		ok('environments.update', { environmentName: 'a', monthlyBudget }),
	).toBe(false);
	expect(
		ok('environments.update', { environmentName: 'a', monthlyBudget: null }),
	).toBe(true);
	const train = {
		model: 'runware:z-image@style-lora-training',
		inputs: {},
		importModel: { air: 'acme:1@1', name: 'Acme' },
	};
	expect(ok('models.train', train)).toBe(false);
	expect(ok('models.train', { ...train, trainingSteps: 100 })).toBe(true);
	expect(
		ok('models.train', { ...train, model: 'exactly:illustrative@training' }),
	).toBe(true);
	const remove = (path: string) =>
		ok('volumes.removeFiles', {
			volumeName: 'a',
			environment: 'production',
			paths: [path],
			recursive: true,
		});
	expect(['old/model.bin', 'old', '.cache'].map(remove)).toEqual([
		true,
		true,
		true,
	]);
	expect(
		['/', '.', './', '*', '/*', '..', 'a/../..', ' '].filter(remove),
	).toEqual([]);
	const connector = (more: object) =>
		ok('connectors.create', { name: 'main', ...more });
	expect(
		[{ kind: 'aws' }, { kind: 'gcp' }, { kind: 'generic' }].filter(connector),
	).toEqual([]);
	expect(connector({ kind: 'generic', audience: 'x' })).toBe(true);
});
