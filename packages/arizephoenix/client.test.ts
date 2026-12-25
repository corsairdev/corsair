import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	arizephoenixEndpointSchemas,
	arizephoenixEndpointInputSchemas as inputs,
} from './index';

const options = JSON.stringify({
	baseUrl: 'https://phoenix.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: String(url).replace('https://phoenix.example.org/v1/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		return replies.shift() ?? json({ data: {} });
	});
});
afterEach(() => jest.restoreAllMocks());
const paths = () => calls.map(({ method, url }) => `${method} ${url}`);

test.each([
	['https://phoenix.example.org', 'https://phoenix.example.org'],
	['phoenix.example.org/', 'https://phoenix.example.org'],
	[
		'https://phoenix.example.org/projects/UHJvamVjdDox/spans',
		'https://phoenix.example.org',
	],
	['https://example.org/phoenix/v1', 'https://example.org/phoenix'],
	['https://example.org/support', 'https://example.org/support'],
	['https://example.org/support/projects', 'https://example.org/support'],
	['http://localhost:6006', 'http://localhost:6006'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://phoenix.example.org',
	'https://user:pass@phoenix.example.org',
	'https://phoenix.example.org\\@evil.example',
	'ftp://phoenix.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	'https://app.phoenix.arize.com/s/my-space',
	'app.phoenix.arize.com.',
])('sends no key to %s, which has closed', async (baseUrl) => {
	const error = await failure(
		send(JSON.stringify({ baseUrl, key: 'fixture' }), 'account.get', {}),
	);
	expect(error.message).toContain('Phoenix Cloud has closed');
	expect(calls).toEqual([]);
});

test('takes no key as right where sign-in is off', async () => {
	replies = [json({ data: { auth_method: 'ANONYMOUS' } })];
	expect((await failure(send(options, 'account.get', {}))).message).toContain(
		'PHOENIX_ENABLE_AUTH',
	);
});

test('asks for 100 records where Phoenix would give 10, 50 or all', async () => {
	for (const id of [
		'annotations.listOfSpans',
		'experimentRuns.list',
	] as const) {
		await send(options, id, { project: 'p', experiment_id: 'X' });
		await send(options, id, { project: 'p', experiment_id: 'X', limit: 5 });
	}
	expect(
		calls.map(({ url }) =>
			new URL(url, 'https://a.example').searchParams.get('limit'),
		),
	).toEqual(['100', '5', '100', '5']);
	await send(options, 'datasets.listExamples', { dataset_id: 'D' });
	expect(calls[4]?.url).not.toContain('limit');
});

test('names the key of the next page in every list that has one', () => {
	const lists = Object.entries(arizephoenixEndpointSchemas).filter(
		([, { input }]) => 'cursor' in input.shape,
	);
	expect(lists.length).toBeGreaterThan(25);
	for (const [id, { output }] of lists)
		expect([id, 'shape' in output && 'next_cursor' in output.shape]).toEqual([
			id,
			true,
		]);
});

test.each([
	[
		'prompts.setTag',
		{
			version_id: 'V',
			name: 'correctness-judge-evaluator-1a2b3c4d',
			description: 'x',
		},
	],
	[
		'prompts.removeTag',
		{ version_id: 'V', tag: 'correctness-judge-evaluator-1a2b3c4d' },
	],
] as const)(
	'%s leaves the tag of an evaluator alone unless it is asked to',
	async (id, args) => {
		expect((await failure(send(options, id, { ...args }))).message).toContain(
			'evaluators.updateLlm',
		);
		expect(calls).toEqual([]);
		await send(options, id, { ...args, change_evaluator: true });
		expect(JSON.stringify(calls)).not.toContain('change_evaluator');
		expect(calls).toHaveLength(1);
	},
);

test('takes an ordinary tag', async () => {
	await send(options, 'prompts.setTag', {
		version_id: 'V',
		name: 'evaluator-production',
	});
	expect(calls[0]?.body).toEqual({ name: 'evaluator-production' });
});

test.each([
	['annotations.addToSpans', { span_id: 'a' }],
	['annotations.addToTraces', { trace_id: 'a' }],
	['annotations.addToSessions', { session_id: 'a' }],
	['annotations.addToDocuments', { span_id: 'a', document_position: 0 }],
] as const)('%s needs something in the verdict', (id, target) => {
	const check = (result: object) =>
		inputs[id].safeParse({
			annotations: [
				{ ...target, name: 'tone', annotator_kind: 'AGENT', result },
			],
		}).success;
	expect([check({}), check({ score: 0 })]).toEqual([false, true]);
});

test('needs something in the verdict on a run', () => {
	const check = (result: object) =>
		inputs['experimentRuns.evaluate'].safeParse({
			run_id: 'RXhwOjE=',
			name: 'tone',
			annotator_kind: 'AGENT',
			start_time: '2026-12-24T12:00:00Z',
			end_time: '2026-12-24T12:00:01Z',
			result,
		}).success;
	expect([check({}), check({ explanation: 'Too short' })]).toEqual([
		false,
		true,
	]);
});

test('offers no field that Phoenix refuses or that moves an example out of its splits', () => {
	const document = {
		span_id: 'a',
		document_position: 0,
		name: 'tone',
		annotator_kind: 'AGENT',
		result: { score: 1 },
	};
	const add = (more: object) =>
		inputs['annotations.addToDocuments'].safeParse({
			annotations: [{ ...document, ...more }],
		}).success;
	expect([add({}), add({ identifier: 'r7' })]).toEqual([true, false]);
	const put = (more: object) =>
		inputs['datasets.addExamples'].safeParse({
			dataset_id: 'RGF0YXNldDox',
			examples: [{ input: { q: 1 }, ...more }],
		}).success;
	expect([put({}), put({ splits: ['train'] })]).toEqual([true, false]);
	const judge = (evaluation_target: string) =>
		inputs['projectEvaluators.create'].safeParse({
			project: 'p',
			name: 'live',
			evaluator_id: 'TExNOjE=',
			evaluation_target,
			sampling_rate: 0.1,
			enabled: false,
			evaluation_delay_seconds: 60,
		}).success;
	expect([judge('TRACE'), judge('SPAN')]).toEqual([true, false]);
});

test('takes the ids that a customer gave the examples', () => {
	expect(
		inputs['datasets.deleteExamples'].safeParse({
			dataset_id: 'RGF0YXNldDox',
			example_ids: ['q-001'],
		}).success,
	).toBe(true);
	expect(
		inputs['datasetSplits.update'].safeParse({
			dataset_id: 'RGF0YXNldDox',
			split_id: 'RGF0YToy',
			add_example_ids: ['q-001'],
		}).success,
	).toBe(true);
});

test.each([
	[
		409,
		'Some traces are in use by another operation; run the clear again to finish.',
		'the same call deletes the rest',
	],
	[
		409,
		"This project holds an evaluator's traces; delete the evaluator instead",
		'projectEvaluators.delete',
	],
	[
		409,
		'Project evaluators were modified concurrently; retry the delete operation',
		'nothing was deleted',
	],
])('explains a refused delete: %i %s', async (status, detail, words) => {
	replies = [json({ detail }, status)];
	expect(
		(await failure(send(options, 'projects.delete', { project: 'support' })))
			.message,
	).toContain(words);
});

test('tells Corsair that the key is wrong', async () => {
	replies = [new Response('Invalid token', { status: 401 })];
	expect(await failure(send(options, 'account.get', {}))).toMatchObject({
		status: 401,
		message: expect.stringContaining(
			'(401): the credentials were not accepted.',
		),
	});
});

test.each([
	[
		403,
		'Only admin or system users can perform this action. private',
		'the user key of an administrator',
	],
	[404, 'Project with name private not found', 'no such record'],
	[
		409,
		{ code: 'conflict', detail: 'private already exists' },
		'one with this name already',
	],
	[422, { detail: [{ loc: ['body', 'name'], msg: 'private' }] }, 'Check name.'],
	[
		422,
		{ detail: 'private', errors: [{ field: 'body.description' }] },
		'Check description.',
	],
	[400, 'private words', 'the request was not accepted'],
])('explains a %i', async (status, body, words) => {
	replies = [
		typeof body === 'string'
			? new Response(body, { status })
			: json(body, status),
	];
	const error = await failure(
		send(options, 'projects.create', { name: 'support' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test.each([
	['annotations.addToSpans', 'span_annotations'],
	['annotations.addToTraces', 'trace_annotations'],
	['annotations.addToSessions', 'session_annotations'],
	['annotations.addToDocuments', 'document_annotations'],
] as const)('%s waits until the verdicts are saved', async (id, path) => {
	const annotations = [
		{ name: 'correctness', annotator_kind: 'CODE', result: { score: 0 } },
	];
	await send(options, id, { annotations });
	expect(calls).toEqual([
		{ method: 'POST', url: `${path}?sync=true`, body: { data: annotations } },
	]);
});

test('sends the examples of a dataset as lists of the same length', async () => {
	await send(options, 'datasets.create', {
		name: 'refunds',
		examples: [
			{ input: { q: 1 }, output: { a: 1 }, span_id: '67f6740bbe1ddc3f' },
			{ input: { q: 2 }, metadata: { n: 0 } },
		],
	});
	expect(calls).toEqual([
		{
			method: 'POST',
			url: 'datasets/upload?sync=true',
			body: {
				action: 'create',
				name: 'refunds',
				inputs: [{ q: 1 }, { q: 2 }],
				outputs: [{ a: 1 }, {}],
				metadata: [{}, { n: 0 }],
				span_ids: ['67f6740bbe1ddc3f', null],
			},
		},
	]);
});

test('adds examples only to a dataset that exists', async () => {
	const args = { dataset_id: 'RGF0YXNldDox', examples: [{ input: { q: 1 } }] };
	replies = [json({ data: { id: 'RGF0YXNldDox', name: 'refunds' } })];
	await send(options, 'datasets.addExamples', args);
	expect(calls[1]?.body).toEqual({
		action: 'append',
		name: 'refunds',
		inputs: [{ q: 1 }],
		outputs: [{}],
	});
	for (const reply of [
		new Response('Dataset not found', { status: 404 }),
		json({ data: {} }),
	]) {
		calls = [];
		replies = [reply];
		await failure(send(options, 'datasets.addExamples', args));
		expect(calls).toHaveLength(1);
	}
});

test('says when the examples went to another dataset', async () => {
	replies = [
		json({ data: { id: 'RGF0YXNldDox', name: 'refunds' } }),
		json({ data: { dataset_id: 'RGF0YXNldDoy' } }),
	];
	const error = await failure(
		send(options, 'datasets.addExamples', {
			dataset_id: 'RGF0YXNldDox',
			examples: [{ input: { q: 1 } }],
		}),
	);
	expect(error.message).toContain('to another one');
});

test('knows a dataset by an id with padding', async () => {
	replies = [
		json({ data: { id: 'RGF0YXNldDox', name: 'refunds' } }),
		json({ data: { dataset_id: 'RGF0YXNldDox' } }),
	];
	expect(
		await send(options, 'datasets.addExamples', {
			dataset_id: 'RGF0YXNldDox=',
			examples: [{ input: { q: 1 } }],
		}),
	).toEqual({ data: { dataset_id: 'RGF0YXNldDox' } });
});

test('exports a dataset without examples as an empty file', async () => {
	for (const id of [
		'datasets.exportJsonl',
		'datasets.exportFineTuning',
	] as const) {
		replies = [new Response('')];
		expect(
			await send(options, id, { dataset_id: 'RGF0YXNldDox' }),
		).toMatchObject({ byteLength: 0 });
	}
	replies = [new Response('')];
	expect(
		(
			await failure(
				send(options, 'datasets.exportCsv', { dataset_id: 'RGF0YXNldDox' }),
			)
		).message,
	).toContain('empty');
});

test('reads runs with an output of any shape', () => {
	const { output } = arizephoenixEndpointSchemas['experimentRuns.listUnjudged'];
	for (const value of [{ a: [1] }, ['a'], true, 1, 'a', null])
		expect(
			output.safeParse({ data: [{ experiment_run: { output: value } }] })
				.success,
		).toBe(true);
});

const path_mapping = { question: '$.attributes.input.value' };
const mapped = { path_mapping, literal_mapping: {} };
test.each<[Id, object, string, object]>([
	[
		'notes.addToSpan',
		{ span_id: 'fc1044115595e9a5', note: 'Look here' },
		'POST span_notes',
		{ data: { span_id: 'fc1044115595e9a5', note: 'Look here' } },
	],
	[
		'notes.addToTrace',
		{ trace_id: 'c954', note: 'x', identifier: 'r7' },
		'POST trace_notes',
		{ data: { trace_id: 'c954', note: 'x', identifier: 'r7' } },
	],
	[
		'notes.addToSession',
		{ session_id: 'visitor', note: 'x' },
		'POST session_notes',
		{ data: { session_id: 'visitor', note: 'x' } },
	],
	[
		'traces.transfer',
		{ trace_ids: ['baf9'], to_project: 'archive' },
		'POST traces/transfer',
		{ trace_identifiers: ['baf9'], destination_project_identifier: 'archive' },
	],
	[
		'sessions.deleteMany',
		{ session_ids: ['b'] },
		'POST sessions/delete',
		{ session_identifiers: ['b'] },
	],
	[
		'annotationConfigs.create',
		{ name: 'quality', type: 'FREEFORM' },
		'POST annotation_configs',
		{ name: 'quality', type: 'FREEFORM' },
	],
	[
		'experimentRuns.evaluate',
		{ run_id: 'R', name: 'correctness', result: { score: 1 } },
		'POST experiment_evaluations',
		{ experiment_run_id: 'R', name: 'correctness', result: { score: 1 } },
	],
	[
		'projectEvaluators.create',
		{ project: 'support', name: 'live', input_mapping: { path_mapping } },
		'POST projects/support/evaluators',
		{ name: 'live', input_mapping: mapped },
	],
	[
		'projectEvaluators.update',
		{ project_evaluator_id: 'E', input_mapping: { path_mapping } },
		'PATCH project_evaluators/E',
		{ input_mapping: mapped },
	],
	[
		'datasetEvaluators.create',
		{ dataset_id: 'D', name: 'exact', input_mapping: { path_mapping } },
		'POST datasets/D/evaluators',
		{ name: 'exact', input_mapping: mapped },
	],
	[
		'datasetEvaluators.update',
		{ dataset_evaluator_id: 'E', description: 'n' },
		'PATCH dataset_evaluators/E',
		{ description: 'n' },
	],
])('%s sends what Phoenix expects', async (id, args, path, body) => {
	await send(options, id, { ...args });
	expect(paths()).toEqual([path]);
	expect(calls[0]?.body).toEqual(body);
});

const kind = {
	id: 'Q2F0OjE=',
	name: 'tone',
	type: 'CATEGORICAL',
	description: 'How it sounds',
	optimization_direction: 'NONE',
	values: [{ label: 'kind', score: 1 }],
};
test('changes a kind of verdict and keeps the rest of it', async () => {
	replies = [json({ data: kind })];
	await send(options, 'annotationConfigs.update', {
		config: 'tone',
		description: 'New',
	});
	const { id: _, ...rest } = kind;
	expect(paths()).toEqual([
		'GET annotation_configs/tone',
		'PUT annotation_configs/Q2F0OjE%3D',
	]);
	expect(calls[1]?.body).toEqual({ ...rest, description: 'New' });
});
test('keeps the description that nobody meant to change', async () => {
	replies = [json({ data: kind })];
	await send(options, 'annotationConfigs.update', {
		config: 'tone',
		name: 'voice',
		description: undefined,
	});
	expect(calls[1]?.body).toMatchObject({
		name: 'voice',
		description: 'How it sounds',
	});
});
test.each([
	[kind, { lower_bound: 0 }],
	[
		{ id: 'Q29uOjE=', name: 'score', type: 'CONTINUOUS' },
		{ values: [{ label: 'a' }] },
	],
	[{}, { description: 'New' }],
])('changes nothing in %j with %j', async (data, changes) => {
	replies = [json({ data })];
	const error = await failure(
		send(options, 'annotationConfigs.update', { config: 'tone', ...changes }),
	);
	expect(error.message).toContain('nothing was changed');
	expect(calls).toHaveLength(1);
});

const tool = {
	name: 'correctness',
	parameters: {
		type: 'object',
		properties: { label: { type: 'string', enum: ['yes', 'no'] } },
	},
};
const draft = {
	name: 'judge',
	model_provider: 'ANTHROPIC',
	model_name: 'claude-sonnet-5-5',
	template_format: 'MUSTACHE',
	messages: [{ role: 'user', content: 'Judge {{output}}' }],
	settings: { max_tokens: 1024 },
	tools: [tool],
	tool_choice: 'one_or_more',
};
const missing = () => new Response('Prompt not found', { status: 404 });

test.each([
	['ANTHROPIC', 'anthropic'],
	['GOOGLE', 'google'],
	['AWS', 'aws'],
	['OPENAI', 'openai'],
	['DEEPSEEK', 'openai'],
])(
	'saves the settings of %s where Phoenix looks for them',
	async (model_provider, type) => {
		replies = [missing()];
		await send(options, 'prompts.create', { ...draft, model_provider });
		expect(calls[1]).toMatchObject({
			url: 'prompts',
			body: {
				prompt: { name: 'judge' },
				version: {
					template: { type: 'chat', messages: draft.messages },
					invocation_parameters: { type, [type]: { max_tokens: 1024 } },
					tools: {
						type: 'tools',
						tools: [{ type: 'function', function: tool }],
						tool_choice: { type: 'one_or_more' },
					},
				},
			},
		});
	},
);

test('makes no prompt when the name is taken or cannot be checked', async () => {
	replies = [json({ data: { id: 'x' } })];
	expect(
		(await failure(send(options, 'prompts.create', draft))).message,
	).toContain('nothing was saved');
	replies = [new Response('Only admin', { status: 403 })];
	expect(await failure(send(options, 'prompts.create', draft))).toMatchObject({
		status: 403,
	});
	expect(paths().filter((path) => path.startsWith('POST'))).toEqual([]);
});

test('says when somebody made the prompt in between', async () => {
	replies = [missing(), json({ data: { id: 'V', version_number: 2 } }, 201)];
	expect(
		(await failure(send(options, 'prompts.create', draft))).message,
	).toContain('as version 2');
	replies = [missing(), json({ data: { id: 'V', version_number: 1 } }, 201)];
	expect(await send(options, 'prompts.create', draft)).toMatchObject({
		data: { version_number: 1 },
	});
});

const outputs = [
	{
		name: 'correctness',
		optimization_direction: 'MAXIMIZE',
		values: [
			{ label: 'yes', score: 1 },
			{ label: 'no', score: 0 },
		],
	},
];
const prompt = (tools?: object) =>
	json({ data: { id: 'P', tools: tools && { type: 'tools', tools } } });
const able = () => prompt([{ type: 'function', function: tool }]);
const saved = () =>
	json({
		data: {
			prompt: { resolved_prompt_version_id: 'P' },
			output_configs: outputs,
		},
	});

test('makes an evaluator whose prompt can answer', async () => {
	replies = [able()];
	await send(options, 'evaluators.createLlm', {
		name: 'judge',
		prompt_version_id: 'P',
		outputs,
	});
	expect(paths()).toEqual(['GET prompt_versions/P', 'POST evaluators']);
	expect(calls[1]?.body).toEqual({
		name: 'judge',
		type: 'llm',
		prompt: { selector: { type: 'version', prompt_version_id: 'P' } },
		output_configs: [{ ...outputs[0], type: 'CATEGORICAL' }],
	});
});
test('adds a version to a prompt with the same fields as a new one', async () => {
	replies = [new Response('', { status: 404 })];
	await send(options, 'prompts.create', { ...draft, model_provider: 'OPENAI' });
	const { name: _, ...rest } = draft;
	await send(options, 'prompts.createVersion', {
		...rest,
		prompt: 'answer',
		model_provider: 'OPENAI',
	});
	expect(calls[2]).toMatchObject({
		method: 'POST',
		url: 'prompts/answer/versions',
	});
	expect(Object(calls[2]?.body).version).toEqual(
		Object(calls[1]?.body).version,
	);
	expect(Object(calls[2]?.body).version).toMatchObject({
		model_provider: 'OPENAI',
	});
});
test.each([
	['no tools', () => prompt()],
	[
		'a tool with another name',
		() => prompt([{ type: 'function', function: { ...tool, name: 'tone' } }]),
	],
	[
		'a tool without a label',
		() => prompt([{ type: 'function', function: { name: 'correctness' } }]),
	],
])('saves no evaluator when its prompt has %s', async (_, reply) => {
	replies = [reply()];
	const create = await failure(
		send(options, 'evaluators.createLlm', {
			name: 'judge',
			prompt_version_id: 'P',
			outputs,
		}),
	);
	expect(create.message).toContain('Nothing was saved');
	for (const change of [{ prompt_version_id: 'P' }, { outputs }]) {
		replies = [saved(), reply()];
		await failure(
			send(options, 'evaluators.updateLlm', { evaluator_id: 'E', ...change }),
		);
	}
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});
test('changes only what is given in an evaluator', async () => {
	await send(options, 'evaluators.updateLlm', {
		evaluator_id: 'E',
		description: 'New',
	});
	replies = [saved(), able()];
	await send(options, 'evaluators.updateLlm', { evaluator_id: 'E', outputs });
	expect(paths()).toEqual([
		'PATCH evaluators/E',
		'GET evaluators/E',
		'GET prompt_versions/P',
		'PATCH evaluators/E',
	]);
	expect(calls[0]?.body).toEqual({ type: 'llm', description: 'New' });
	expect(calls[3]?.body).not.toHaveProperty('prompt');
});

test('explains the fault of Phoenix on an unknown example', async () => {
	replies = [new Response('Internal Server Error', { status: 500 })];
	const error = await failure(
		send(options, 'experimentRuns.create', {
			experiment_id: 'X',
			example_id: 'Y',
			output: 'a',
		}),
	);
	expect(error.message).toContain('does not know the id');
	expect(calls[0]?.body).toMatchObject({
		dataset_example_id: 'Y',
		output: 'a',
	});
});

test('sends no password back in an error', async () => {
	replies = [
		json(
			{
				detail: [{ loc: ['body', 'user', 'password'], msg: 'made-up-pass-1' }],
			},
			422,
		),
	];
	const user = {
		email: 'sam@example.com',
		username: 'sam',
		role: 'MEMBER',
		password: 'made-up-pass-1',
	};
	const error = await failure(
		send(options, 'users.create', { ...user, send_welcome_email: false }),
	);
	expect(JSON.stringify([error.message, error])).not.toContain(
		'made-up-pass-1',
	);
	expect(calls[0]?.body).toEqual({
		user: { ...user, auth_method: 'LOCAL' },
		send_welcome_email: false,
	});
});

test('asks about the welcome email, and needs a filter with a time zone', () => {
	const user = {
		email: 'sam@example.com',
		username: 'sam',
		role: 'MEMBER',
		password: 'made-up-pass-1',
	};
	expect(inputs['users.create'].safeParse(user).success).toBe(false);
	const range = {
		project: 'default',
		name: 'tone',
		end_time: '2026-12-21T00:00:00Z',
	};
	const check = (start_time: string) =>
		inputs['annotations.deleteOfSpans'].safeParse({ ...range, start_time })
			.success;
	expect(
		[
			'2026-12-20T00:00:00Z',
			'2026-12-20T00:00:00',
			'2026-02-30T00:00:00Z',
			'2026-12-22T00:00:00Z',
			'1970-01-01T00:00:00Z',
		].map(check),
	).toEqual([true, false, false, false, false]);
	expect(
		inputs['traces.deleteRange'].safeParse({
			project: 'default',
			start_time: '1970-01-01T00:00:00Z',
			end_time: '2100-01-01T00:00:00Z',
		}).success,
	).toBe(false);
});

// From the pages of Phoenix 23.3.0, as far as these operations take the fields.
const examples: [Id, object][] = [
	[
		'annotations.addToSpans',
		{
			annotations: [
				{
					span_id: '49b2b80dd2fbc9d2',
					name: 'correctness',
					annotator_kind: 'LLM',
					result: {
						label: 'correct',
						score: 1,
						explanation: 'The answer matches the reference output.',
					},
				},
			],
		},
	],
	[
		'datasets.create',
		{
			name: 'qa-from-traces',
			examples: [
				{
					input: { question: 'What is Phoenix?' },
					output: { answer: 'An open-source observability tool.' },
					metadata: {},
					span_id: '67f6740bbe1ddc3f',
				},
			],
		},
	],
	[
		'prompts.create',
		{
			...draft,
			name: 'docs-assistant',
			settings: { temperature: 0.2, max_tokens: 1024 },
			tools: [
				{
					name: 'cites-policy',
					parameters: {
						type: 'object',
						properties: {
							label: { type: 'string', enum: ['yes', 'no'] },
							explanation: { type: 'string' },
						},
						required: ['label', 'explanation'],
					},
				},
			],
		},
	],
	[
		'evaluators.createLlm',
		{
			name: 'cites-policy',
			prompt_version_id: 'UHJvbXB0VmVyc2lvbjox',
			outputs: [{ ...outputs[0], name: 'cites-policy' }],
		},
	],
	[
		'projectEvaluators.create',
		{
			project: 'support-agent',
			evaluator_id: 'TExNRXZhbHVhdG9yOjE=',
			name: 'cites-policy',
			enabled: true,
			evaluation_target: 'SPAN',
			sampling_rate: 0.25,
			filter_condition: "span_kind == 'AGENT'",
		},
	],
];
test('takes the examples of the vendor', () => {
	expect(examples.length).toBeGreaterThan(4);
	for (const [id, body] of examples)
		expect([id, inputs[id].safeParse(body).error?.issues]).toEqual([
			id,
			undefined,
		]);
});

test('knows the whole verdict in every list, and the output of a run', () => {
	for (const id of [
		'annotations.listOfSpans',
		'annotations.listOfTraces',
		'annotations.listOfSessions',
	] as const)
		for (const result of [
			{ label: true },
			{ score: true },
			{ explanation: true },
		])
			expect(
				arizephoenixEndpointSchemas[id].output.safeParse({ data: [{ result }] })
					.success,
			).toBe(false);
	expect(
		Object.keys(
			arizephoenixEndpointSchemas['experimentRuns.list'].output.shape.data
				.element.shape,
		),
	).toContain('output');
});
