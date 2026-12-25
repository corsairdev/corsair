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

/** The server answers 401 for a missing right as well. The key is good then, and connecting again would not help. */
const RIGHTS =
	/Only proxy admin|not allowed to call this route|Your role=|Enterprise/i;

// The body of a failed reply can be anything: {error: {message}}, {detail: "..."}, {detail: {error}} or a list of fields.
function problem(status: number, body: unknown): Problem {
	const { error, detail } = Object(body);
	const said = [Object(error).message, Object(detail).error, detail].find(
		(value) => typeof value === 'string',
	);
	return {
		...(status === 401 && RIGHTS.test(said ?? '') && { status: 403 }),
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
const EXAMPLE = 'sk-made-up-value-0123456789abcdef';
const HASH = /^[a-f0-9]{64}$/;
const SECRET =
	/(secret|password|passwd|_key|apikey|token|credentials?|authorization|webhook(_url)?|redis_url|database_url|connection_string|dsn)$/i;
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

// Stands before a value to hide while a text is read. It is in no normal text.
const MARK = '\uE000';
/** Leaves logins, keys and the path of an address out of a text such as an error message. */
const plain = (value: string) =>
	value
		.replace(/(:\/\/)[^\s/?#]*@/g, `$1${HIDDEN}@`)
		// Names first and values after, so that an address inside another one is read as well.
		.replace(/[?&]([\w-]+)=/g, (part, name) =>
			/key|secret|token|password|sig|auth/i.test(name) ? part + MARK : part,
		)
		.replace(/\uE000[^&\s"']+/g, HIDDEN)
		.replaceAll(MARK, '')
		.replace(/\b(Bearer\s+)\S+/gi, `$1${HIDDEN}`)
		.replace(/\bsk-(?!\.\.\.)[\w-]{8,}/g, HIDDEN);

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
		return value && SECRET.test(name) && !HASH.test(value)
			? HIDDEN
			: plain(value);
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
		case 'models.block':
		case 'models.unblock':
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

const UUID = /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const NO_TEAM =
	'all-team-models is for the key of a team. LiteLLM lets a key without a team use every model then, so nothing was saved. Give team_id as well, or name the models.';
/** Reads one deployment by its id, before it is deleted. */
const DEPLOYMENT: Route = {
	method: 'GET',
	path: '/v2/model/info',
	query: ['modelId'],
	riskLevel: 'read',
	description: '',
};

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	if (args.key === EXAMPLE)
		throw new Error(
			'This is the value from the example in the docs, which everybody can read. Take one from a random generator.',
		);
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
	/** Refuses a new limit when others can have the same budget: the server would change it for all of them. */
	// The record has passed no schema yet.
	const own = (record: unknown, use: string) => {
		const { litellm_budget_table: table, budget_id = Object(table).budget_id } =
			Object(record);
		// The server numbers a budget it makes for one record. One with a name was made to be shared.
		if (budget_id && !UUID.test(budget_id))
			throw new Error(
				`This one uses a budget that others can have too, so nothing was changed. Change it for everybody with budgets.update${use}.`,
			);
	};
	/** Reads the team again. Somebody else can have taken away its other models in the same moment, and an empty list means every model. */
	const refill = async (
		team_id: unknown,
		models: readonly unknown[],
		done: string,
	) => {
		const { team_info } = Object(
			await call('teams.get', { team_id }).catch(() => undefined),
		);
		const { models: left } = Object(team_info);
		if (!Array.isArray(left))
			throw new Error(
				'The team could not be read after this, so it is not known whether it has a list of models left. LiteLLM reads an empty one as every model. Check the outcome before retrying.',
			);
		if (left.length) return;
		try {
			// Adding to an empty list would put every model of the server in it.
			const { team_id: filled } = Object(
				await call('teams.update', { team_id, models }),
			);
			if (filled !== team_id) throw new Error('no answer that says so');
		} catch {
			throw new Error(
				'The team has an empty list of models now, which LiteLLM reads as every model, and it is not known whether it could be filled again. Give it a list with teams.update, or use teams.block.',
			);
		}
		throw new Error(
			`Somebody else took away the other models of this team in the same moment. LiteLLM reads an empty list as every model, so ${done} Look at teams.get before you go on.`,
		);
	};
	// What has to be looked at once the change is made.
	let after: (() => Promise<void>) | undefined;
	const everything = (models: unknown) =>
		Array.isArray(models) && models.includes('all-team-models');
	switch (id) {
		case 'keys.update':
			if (
				everything(args.models) &&
				!Object(Object(await call('keys.get', { key: args.key })).info).team_id
			)
				throw new Error(NO_TEAM);
			break;
		case 'customers.update': {
			if (args.max_budget === undefined) break;
			const customer = Object(
				await call('customers.get', { end_user_id: args.user_id }),
			);
			if (customer.user_id !== args.user_id)
				throw new Error(
					'The customer could not be read, so nothing was changed.',
				);
			own(customer, ', or give this customer another budget_id');
			break;
		}
		case 'tags.update': {
			if (args.max_budget === undefined && args.budget_duration === undefined)
				break;
			const tag = Object(await call('tags.get', { names: [args.name] }))[
				String(args.name)
			];
			if (!tag)
				throw new Error('The tag could not be read, so nothing was changed.');
			own(tag, '');
			break;
		}
		case 'models.delete': {
			const { data } = Object(
				await run(id, DEPLOYMENT, target, { modelId: args.id }, problem),
			);
			if (!Array.isArray(data))
				throw new Error(
					'The deployment could not be read, so nothing was deleted.',
				);
			if (!data.length)
				throw new Error(
					'There is no such deployment, or this server has not loaded it yet, so nothing was deleted.',
				);
			const info = Object(Object(data[0]).model_info);
			if (!info.team_id) break;
			const { team_info } = Object(
				await call('teams.get', { team_id: info.team_id }),
			);
			const { models } = Object(team_info);
			if (
				!Array.isArray(models) ||
				(models.length > 0 &&
					models.every((name) => name === info.team_public_model_name))
			)
				throw new Error(
					'This is the only model of a team. Without it the list of the team is empty, and LiteLLM reads that as every model. Nothing was deleted. Give the team another model first with teams.addModels, or block it.',
				);
			if (models.length)
				after = () =>
					refill(
						info.team_id,
						[info.team_public_model_name],
						'the name of this one is back in the list. The deployment itself is deleted.',
					);
			break;
		}
		case 'keys.create':
		case 'keys.createServiceAccount':
			if (everything(args.models) && !args.team_id) throw new Error(NO_TEAM);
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
			const back = models.filter((name) => gone.includes(name));
			if (!back.length)
				throw new Error(
					'The team has none of these models in its list, so nothing was changed.',
				);
			after = () =>
				refill(
					args.team_id,
					back,
					'the ones this call took away are back in the list.',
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
				(reply) => {
					const { response_text: text } = Object(reply);
					return typeof text === 'string' ? { blocked: false, text } : reply;
				},
				(error) => {
					if (error instanceof ApiError && error.message.includes(BLOCKED))
						return { blocked: true };
					throw error;
				},
			);
	}
	const reply = await call(id, prepare(id, args));
	await after?.();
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
			// Without a type the key of a proxy admin would control the whole proxy.
			return { ...args, key_type: 'llm_api', send_invite_email: false };
		case 'spend.getDaily':
		case 'spend.getDailyByTeam':
		case 'spend.getDailyByCustomer':
		case 'spend.getDailyByTag':
			return { ...args, page_size: args.page_size ?? 1000 };
		case 'prompts.getVersion':
			return {
				prompt_id: `${args.prompt_id}.v${args.version}`,
				environment: args.environment,
			};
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
			const { prompt_id, environment, dotprompt_content } = args;
			return {
				prompt_id,
				litellm_params: {
					prompt_id,
					prompt_integration: 'dotprompt',
					dotprompt_content,
				},
				prompt_info: { prompt_type: 'db', environment },
			};
		}
	}
	return args;
}
