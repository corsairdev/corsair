import { createHash } from 'node:crypto';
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
	return (
		url.origin +
		url.pathname.replace(/\/+$/, '').replace(/\/(ui(\/.*)?|v1|docs)$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const MISSING = 'there is no such record, or this key cannot see it';
const BLOCKED = 'the guardrail blocked this text';
// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/^(\{'error': ')?Content blocked/, BLOCKED],
	[/Enterprise/, 'this needs a LiteLLM Enterprise licence on the server'],
	[
		/Only proxy admin|not allowed to call this route|proxy_admin|Your role=/i,
		'the key you connected has no right to this, a proxy admin has',
	],
	[
		/Custom API key values are disabled/i,
		'this server does not take keys you choose yourself',
	],
	[
		/not connected to DB|No DB connected|DB not connected|prisma/i,
		'the server runs without a database, and this needs one',
	],
	[
		/STORE_MODEL_IN_DB/i,
		'the server is not set up to keep models in its database (STORE_MODEL_IN_DB)',
	],
	[/already in team/, 'one of these people is in the team already'],
	[/already exists/, 'there is one with this name or id already'],
	[/cannot be its own fallback/, 'a model cannot step in for itself'],
	[
		/^Invalid fallback models/,
		'one of the models that should step in is not on this server',
	],
	[/never set/, 'nobody is blocked on this server'],
	[
		/Model with id=/,
		'there is no such deployment in the database, or it is from the config file',
	],
	[
		/not found|do(es)? not exist|No keys found|No \w+ fallbacks configured/i,
		MISSING,
	],
	[
		/greater than|cannot be more|must be less|exceed/i,
		'the amount or limit is higher than allowed here',
	],
];

// The body of a failed reply can be anything: {error: {message}}, {detail: "..."}, {detail: {error}} or a list of fields.
function problem(_status: number, body: unknown): Problem {
	const { error, detail } = Object(body);
	const said = [Object(error).message, Object(detail).error, detail].find(
		(value) => typeof value === 'string',
	);
	return {
		text: SAYS.find(([says]) => says.test(said ?? ''))?.[1],
		fields: (Array.isArray(detail) ? detail : [])
			.map((issue) => Object(issue).loc)
			.map((path) =>
				Array.isArray(path) ? path.slice(1).join('.') : undefined,
			)
			.filter(Boolean),
	};
}

const HIDDEN = '[hidden]';
const HASH = /^[a-f0-9]{64}$/;
const SECRET =
	/(secret|password|passwd|api_?key|token|credentials?|authorization)$/i;
// Callback settings hold the keys of logging services.
const SEALED =
	/^(logging|callback_vars|callback_settings|credential_values|config|extra_headers|headers|environment_variables)$/;
const PARAMS = [
	'model',
	'custom_llm_provider',
	'litellm_credential_name',
	'rpm',
	'tpm',
	'max_budget',
	'budget_duration',
	'weight',
	'order',
	'timeout',
	'stream_timeout',
	'max_retries',
	'tags',
	'input_cost_per_token',
	'output_cost_per_token',
	'region_name',
	'prompt_id',
	'prompt_integration',
	'dotprompt_content',
	'guardrail',
	'mode',
	'default_on',
	'patterns',
	'blocked_words',
	'categories',
	'severity_threshold',
	'pii_entities_config',
	'presidio_language',
	'unreachable_fallback',
	'fail_on_error',
];
const LOG = [
	'request_id',
	'call_type',
	'api_key',
	'spend',
	'total_tokens',
	'prompt_tokens',
	'completion_tokens',
	'startTime',
	'endTime',
	'request_duration_ms',
	'model',
	'model_id',
	'model_group',
	'custom_llm_provider',
	'user',
	'end_user',
	'team_id',
	'cache_hit',
	'request_tags',
	'session_id',
	'status',
];

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: unknown, names: readonly string[]) {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(([name]) => names.includes(name)),
	);
}

/** Leaves the secrets out of a reply. Ids of keys are hashes and stay. */
// Replies have passed no schema yet, so anything can come in.
function clean(value: unknown, name = ''): unknown {
	if (Array.isArray(value)) return value.map((item) => clean(item, name));
	if (typeof value === 'string') {
		const secret =
			/^sk-(?!\.\.\.)\S{8,}$/.test(value) ||
			(SECRET.test(name) && !HASH.test(value));
		return value && secret ? HIDDEN : value;
	}
	if (typeof value !== 'object' || value === null) return value;
	if (SEALED.test(name))
		return Object.fromEntries(Object.keys(value).map((key) => [key, HIDDEN]));
	return Object.fromEntries(
		Object.entries(name === 'litellm_params' ? pick(value, PARAMS) : value).map(
			([key, item]) => [key, clean(item, key)],
		),
	);
}

/** One request of the log, without the texts and the many technical fields. */
// The log has passed no schema yet.
function entry(row: unknown) {
	const { metadata } = Object(row);
	return {
		...pick(row, LOG),
		key_alias: Object(metadata).user_api_key_alias,
		error_code: Object(Object(metadata).error_information).error_code,
	};
}

// The reply has passed no schema yet.
function show(id: Id, reply: unknown): unknown {
	const { data, credentials } = Object(reply);
	switch (id) {
		case 'spend.listRequests':
			return clean(
				Array.isArray(data)
					? { ...(reply as Loose), data: data.map(entry) }
					: reply,
			);
		case 'models.create':
		case 'models.update':
			// The server gives the saved form back, with every setting encrypted.
			return pick(reply, [
				'model_id',
				'model_name',
				'blocked',
				'created_at',
				'updated_at',
			]);
		case 'credentials.list':
			return Array.isArray(credentials)
				? {
						credentials: credentials.map((item) => ({
							...pick(item, ['credential_name', 'display_name', 'source']),
							credential_info: pick(Object(item).credential_info, [
								'custom_llm_provider',
								'description',
							]),
						})),
					}
				: reply;
	}
	return clean(reply);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	if (JSON.stringify(args).includes(HIDDEN))
		throw new Error(
			`${HIDDEN} stands for a value this plugin does not show, so it cannot be saved.`,
		);
	const target = {
		base: server(baseUrl),
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key, args.key].filter(
			(value) => typeof value === 'string' && !HASH.test(value),
		),
	};
	const call = (name: Id, sent: Loose) => {
		const route: Route = table[name];
		return run(id, route, target, sent, problem);
	};
	/** Refuses to create over a record that is there. */
	const unused = async (name: Id, look: Loose, words: string) => {
		const found = await call(name, look).then(
			() => true,
			(error) => {
				// An unknown prompt is a 400 here, so the words count as well.
				if (
					error instanceof ApiError &&
					(error.status === 404 || error.message.includes(MISSING))
				)
					return false;
				throw error;
			},
		);
		if (found) throw new Error(words);
	};
	switch (id) {
		case 'keys.create':
		case 'keys.createServiceAccount':
			// The server answers as if it had made the key, but changes nothing.
			await unused(
				'keys.get',
				{ key: createHash('sha256').update(String(args.key)).digest('hex') },
				'There is a key with this value already, so none was made. Choose another value.',
			);
			break;
		case 'prompts.create':
			await unused(
				'prompts.get',
				{ prompt_id: args.prompt_id },
				'There is a prompt with this id already, so nothing was saved. prompts.update adds a version to it.',
			);
			break;
		case 'users.update':
		case 'users.setRole':
			// The server adds a person when it knows none by this id. A wrong id fails here.
			if (
				Object(await call('users.get', { user_id: args.user_id })).user_id !==
				args.user_id
			)
				throw new Error('The user could not be read, so nothing was changed.');
			break;
		case 'teams.removeModels': {
			const { team_info } = Object(
				await call('teams.get', { team_id: args.team_id }),
			);
			const { models } = Object(team_info);
			const gone = Object(args.models) as string[];
			if (
				!Array.isArray(models) ||
				!models.some((name) => !gone.includes(name))
			)
				throw new Error(
					'The team would have no list of models left, and LiteLLM reads that as every model. Nothing was changed. Use teams.update to give it another list, or teams.block.',
				);
			break;
		}
		case 'guardrails.setFilterRules': {
			const { litellm_params } = Object(
				await call('guardrails.get', { guardrail_id: args.guardrail_id }),
			);
			if (Object(litellm_params).guardrail !== 'litellm_content_filter')
				throw new Error(
					'This guardrail does not look for patterns and words, so nothing was changed.',
				);
			break;
		}
		case 'guardrails.test':
			return call(id, args).then(
				(reply) => ({ blocked: false, text: Object(reply).response_text }),
				(error) => {
					if (error instanceof ApiError && error.message.includes(BLOCKED))
						return { blocked: true };
					throw error;
				},
			);
	}
	const reply = await call(id, prepare(id, args));
	if (reply === null && (id === 'budgets.update' || id === 'budgets.delete'))
		throw new Error(
			'There is no budget with this name, so nothing was changed.',
		);
	return show(id, reply);
}

/** UTC without a zone, the only form the request log understands. */
const utc = (time: unknown) =>
	new Date(String(time)).toISOString().slice(0, 19).replace('T', ' ');

function prepare(id: Id, args: Loose): Loose {
	switch (id) {
		case 'spend.listRequests':
			return {
				...args,
				start_date: utc(args.start_date),
				end_date: utc(args.end_date),
			};
		case 'keys.create':
		case 'keys.createServiceAccount':
			return { ...args, send_invite_email: false };
		case 'users.create':
			// Without this the server makes a key that nobody would see.
			return { ...args, auto_create_key: false, send_invite_email: false };
		case 'teams.addMembers':
			return {
				...args,
				member: (args.member as Loose[]).map((person) => ({
					...person,
					role: 'user',
				})),
			};
		case 'customers.unblock':
			return { ...args, blocked: false };
		case 'guardrails.createFilter': {
			const { guardrail_name, ...rules } = args;
			return {
				guardrail: {
					guardrail_name,
					litellm_params: { guardrail: 'litellm_content_filter', ...rules },
				},
			};
		}
		case 'guardrails.update':
		case 'guardrails.setFilterRules': {
			const { guardrail_id, guardrail_name, ...rules } = args;
			return {
				guardrail_id,
				guardrail_name,
				...(Object.keys(rules).length && { litellm_params: rules }),
			};
		}
		case 'prompts.create':
		case 'prompts.update': {
			const { prompt_id, dotprompt_content } = args;
			return {
				prompt_id,
				litellm_params: {
					prompt_id,
					prompt_integration: 'dotprompt',
					dotprompt_content,
				},
				prompt_info: { prompt_type: 'db' },
			};
		}
	}
	return args;
}
