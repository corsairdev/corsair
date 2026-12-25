import { ApiError } from 'corsair/http';
import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	if (url.hostname.replace(/\.$/, '') === 'app.phoenix.arize.com')
		throw new Error(
			'Phoenix Cloud has closed. Give the address of your own server.',
		);
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(
				/\/(v1|graphql|projects|datasets|prompts|evaluators|decisions|playground|settings|profile|login|dashboards)(\/.*)?$/,
				'',
			)
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/Only admin/i,
		'this needs the user key of an administrator, and a system key does not count',
	],
	[
		/already exists with a successful result/,
		'this example has a run that worked, and that cannot be replaced',
	],
	[
		/still_bound|still bound/,
		'a project or dataset still has this evaluator. Take it out there first',
	],
	[
		/used by .*evaluator/i,
		'an evaluator uses this. Change or delete the evaluator first',
	],
	[/already (exists|taken|in use)/i, 'there is one with this name already'],
	[
		/cannot be deleted|Cannot delete the default/,
		'Phoenix does not let this one be deleted',
	],
	[/is reserved/, 'the name note is only for the notes operations'],
	[/attached to a session/, 'a trace that belongs to a chat cannot be moved'],
	[/out of bounds/, 'the span found no document at this position'],
	[
		/run the clear again/i,
		'something else uses some of the traces. A part is deleted already, and the same call deletes the rest',
	],
	[
		/holds an evaluator's traces/,
		'this project holds the traces of an evaluator. projectEvaluators.delete takes the evaluator and its traces away',
	],
	[
		/concurrent|retry the delete/i,
		'something else changed this at the same time, so nothing was deleted. Try again',
	],
	[
		/filter|^invalid syntax/i,
		'the filter could not be read. Write it as in the filter bar of Phoenix',
	],
	[/must be of the same type/i, 'give either all by session_id or all by id'],
	[/insufficient storage/i, 'the server has no space left'],
	[
		/not found|do(es)? not exist/i,
		'there is no such record, or this key cannot see it',
	],
];

// The body of a failed reply can be anything: plain text, {code, detail, errors: [{field}]} or {detail: [{loc}]}.
function problem(status: number, body: unknown, id: string): Problem {
	const { code, detail, errors } = Object(body);
	const said =
		typeof body === 'string' ? body : typeof detail === 'string' ? detail : '';
	// Phoenix breaks on these when the example or the run is unknown.
	const unknown =
		status === 500 && /^experimentRuns\.(create|evaluate)$/.test(id);
	const list = [errors, detail].find(Array.isArray) ?? [];
	return {
		code,
		text: unknown
			? 'the server had a fault, as it has when it does not know the id'
			: SAYS.find(([says]) => says.test(said))?.[1],
		fields: list
			.map((issue) => {
				const { field, loc } = Object(issue);
				return Array.isArray(loc)
					? loc.slice(1).join('.')
					: String(field ?? '').replace(/^(body|query|path)\.?/, '');
			})
			.filter(Boolean),
	};
}

const FAMILY: Record<string, string> = {
	ANTHROPIC: 'anthropic',
	GOOGLE: 'google',
	AWS: 'aws',
};
/** A version of a prompt, in the form that Phoenix stores. */
function version(args: Loose) {
	const {
		model_provider,
		model_name,
		template_format,
		custom_provider_id,
		version_description,
		messages,
	} = args;
	const family = FAMILY[String(model_provider)] ?? 'openai';
	const { settings = {}, tools, tool_choice, response_schema } = args;
	return {
		description: version_description,
		model_provider,
		model_name,
		template_format,
		custom_provider_id,
		template_type: 'CHAT',
		template: { type: 'chat', messages },
		invocation_parameters: { type: family, [family]: settings },
		tools: Array.isArray(tools)
			? {
					type: 'tools',
					tools: tools.map((tool) => ({ type: 'function', function: tool })),
					tool_choice: tool_choice && { type: tool_choice },
				}
			: undefined,
		response_format: response_schema && {
			type: 'json_schema',
			json_schema: response_schema,
		},
	};
}

/** Phoenix takes the parts of the examples as lists of the same length. */
function columns(examples: Loose[]) {
	const all = (part: string, none: unknown) =>
		examples.some((example) => example[part] !== undefined)
			? examples.map((example) => example[part] ?? none)
			: undefined;
	return {
		inputs: examples.map(({ input }) => input),
		outputs: examples.map(({ output }) => output ?? {}),
		metadata: all('metadata', {}),
		splits: all('splits', null),
		span_ids: all('span_id', null),
	};
}
/** The places of the verdicts that a version of a prompt has no tool for. Phoenix saves such an evaluator, and then every judgement fails. */
// Both come from replies or arguments of any shape.
function unanswered(version: unknown, outputs: unknown) {
	const { tools } = Object(Object(Object(version).data).tools);
	const able = (Array.isArray(tools) ? tools : [])
		.map((tool) => Object(Object(tool).function))
		.filter(({ parameters }) => Object(Object(parameters).properties).label)
		.map(({ name }) => name);
	return (Array.isArray(outputs) ? outputs : [])
		.map((output, place) => ({ name: Object(output).name, place: place + 1 }))
		.filter(({ name }) => !able.includes(name))
		.map(({ place }) => place);
}
// The arguments of all operations are one loose object here. The schema of each has checked these two.
const mapping = (value: unknown) =>
	value && { path_mapping: {}, literal_mapping: {}, ...(value as Loose) };
// The same goes for these.
const verdicts = (outputs: unknown) =>
	Array.isArray(outputs)
		? outputs.map((output) => ({ ...output, type: 'CATEGORICAL' }))
		: undefined;

/** Leaves out what was not given, so that it does not clear a stored value. */
const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
// Phoenix ties an evaluator to its version of a prompt with a tag of this form.
const OWNED = /-evaluator-[0-9a-f]{8}$/;

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: server(baseUrl),
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key, args.password].filter((value) => typeof value === 'string'),
	};
	const call = (name: Id, sent: Loose, query?: Record<string, string>) =>
		run(id, table[name], { ...target, query }, sent, problem);
	// Without this, Phoenix answers before it has saved anything and an unknown id goes unnoticed.
	const now = { sync: 'true' };

	// Left out, Phoenix gives 10, 50 or all, depending on the list.
	const { query }: Route = table[id];
	if (query?.includes('limit') && args.limit === undefined)
		args = { ...args, limit: 100 };

	switch (id) {
		case 'account.get': {
			const reply = await call(id, args);
			if (Object(Object(reply).data).auth_method === 'ANONYMOUS')
				throw new Error(
					'Sign-in is turned off on this Phoenix server, so anyone who can reach it can read and change everything, and no key is checked. Turn it on with PHOENIX_ENABLE_AUTH and make a key.',
				);
			return reply;
		}
		case 'prompts.setTag':
		case 'prompts.removeTag': {
			const { change_evaluator, ...rest } = args;
			if (!change_evaluator && OWNED.test(String(args.tag ?? args.name)))
				throw new Error(
					'Phoenix made this tag for an evaluator, and moving or removing it changes what the evaluator asks. Nothing was changed. Use evaluators.updateLlm, or give change_evaluator: true.',
				);
			return call(id, rest);
		}
		case 'traces.transfer':
			return call(id, {
				trace_identifiers: args.trace_ids,
				destination_project_identifier: args.to_project,
			});
		case 'sessions.deleteMany':
			return call(id, { session_identifiers: args.session_ids });
		case 'annotations.addToSpans':
		case 'annotations.addToTraces':
		case 'annotations.addToSessions':
		case 'annotations.addToDocuments':
			return call(id, { data: args.annotations }, now);
		case 'notes.addToSpan':
		case 'notes.addToTrace':
		case 'notes.addToSession':
			return call(id, { data: args });
		case 'annotationConfigs.update': {
			// The server replaces the whole record.
			const { data } = Object(
				await call('annotationConfigs.get', { config: args.config }),
			);
			const { id: config, ...old } = Object(data);
			if (typeof config !== 'string')
				throw new Error(
					'The kind of verdict could not be read, so nothing was changed.',
				);
			const { config: _, ...changes } = args;
			const labels = old.type === 'CATEGORICAL';
			if (
				labels
					? changes.lower_bound !== undefined ||
						changes.upper_bound !== undefined
					: changes.values
			)
				throw new Error(
					`One of type ${labels ? 'CATEGORICAL takes no lower_bound and upper_bound' : 'CONTINUOUS or FREEFORM takes no values'}, so nothing was changed.`,
				);
			return call(id, { config, ...old, ...given(changes) });
		}
		case 'datasets.create': {
			const { examples, ...rest } = args as { examples: Loose[] };
			return call(id, { ...rest, action: 'create', ...columns(examples) }, now);
		}
		case 'datasets.addExamples': {
			// The server adds by name, and makes a new dataset when there is none.
			const { data } = Object(
				await call('datasets.get', { dataset_id: args.dataset_id }),
			);
			const { id: dataset, name } = Object(data);
			if (typeof name !== 'string')
				throw new Error('The dataset could not be read, so nothing was added.');
			const reply = await call(
				id,
				{ name, action: 'append', ...columns(args.examples as Loose[]) },
				now,
			);
			const { dataset_id } = Object(Object(reply).data);
			// Somebody can rename or delete the dataset in between.
			if (typeof dataset_id === 'string' && dataset_id !== dataset)
				throw new Error(
					'Somebody renamed or deleted the dataset meanwhile, so Phoenix added the examples to another one with the old name. Look at datasets.list before you try again.',
				);
			return reply;
		}
		case 'experimentRuns.create': {
			const { example_id, ...rest } = args;
			return call(id, { ...rest, dataset_example_id: example_id });
		}
		case 'experimentRuns.evaluate': {
			const { run_id, ...rest } = args;
			return call(id, { ...rest, experiment_run_id: run_id });
		}
		case 'prompts.create': {
			const { name, description, metadata } = args;
			// The server adds a version to a prompt that has this name, and apps would use it at once.
			const taken = await call('prompts.getLatest', { prompt: name }).then(
				() => true,
				(error) => {
					if (error instanceof ApiError && error.status === 404) return false;
					throw error;
				},
			);
			if (taken)
				throw new Error(
					'There is a prompt with this name already, so nothing was saved. prompts.createVersion adds a version to it.',
				);
			const reply = await call(id, {
				prompt: { name, description, metadata },
				version: version(args),
			});
			const { version_number } = Object(Object(reply).data);
			if (typeof version_number === 'number' && version_number !== 1)
				throw new Error(
					`Somebody made a prompt with this name meanwhile, so Phoenix added yours to it as version ${version_number}. Apps that read its newest version use yours now. Look at prompts.listVersions.`,
				);
			return reply;
		}
		case 'prompts.createVersion':
			return call(id, { prompt: args.prompt, version: version(args) });
		case 'evaluators.createLlm':
		case 'evaluators.updateLlm': {
			const { prompt_version_id, outputs, ...rest } = args;
			if (prompt_version_id || outputs) {
				const { prompt, output_configs } =
					prompt_version_id && outputs
						? { prompt: undefined, output_configs: undefined }
						: Object(
								Object(
									await call('evaluators.get', {
										evaluator_id: args.evaluator_id,
									}),
								).data,
							);
				const version_id =
					prompt_version_id ?? Object(prompt).resolved_prompt_version_id;
				const missing = unanswered(
					await call('prompts.getVersion', { version_id }),
					outputs ?? output_configs,
				);
				if (missing.length)
					throw new Error(
						`The prompt has no tool with a label parameter for output ${missing.join(', ')}, so it could not judge. Nothing was saved. Add the tool with prompts.createVersion.`,
					);
			}
			return call(id, {
				...rest,
				type: 'llm',
				prompt: prompt_version_id && {
					selector: { type: 'version', prompt_version_id },
				},
				output_configs: verdicts(outputs),
			});
		}
		case 'projectEvaluators.create':
		case 'projectEvaluators.update':
		case 'datasetEvaluators.create':
		case 'datasetEvaluators.update':
			return call(id, { ...args, input_mapping: mapping(args.input_mapping) });
		case 'users.create': {
			const { send_welcome_email, ...user } = args;
			return call(id, {
				user: { ...user, auth_method: 'LOCAL' },
				send_welcome_email,
			});
		}
	}
	return call(id, args);
}
