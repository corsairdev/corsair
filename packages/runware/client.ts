import { randomUUID } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import { runwareEndpointOutputSchemas as outputs } from './endpoints/types';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const MODELS = 'https://api.runware.ai';
const SERVERLESS = 'https://api.serverless.runware.ai';
const SITE = 'https://runware.ai';
const MB = 1024 * 1024;
const HIDDEN = '[set]';

/** What the Models API calls each operation. The rest is the Serverless API. */
const TASKS: Partial<Record<Id, Loose>> = {
	'images.generate': { taskType: 'imageInference' },
	'videos.generate': { taskType: 'videoInference' },
	'audio.generate': { taskType: 'audioInference' },
	'text.generate': { taskType: 'textInference' },
	'worlds.generate': { taskType: 'worldInference' },
	'models3d.generate': { taskType: '3dInference' },
	'media.upscale': { taskType: 'upscale' },
	'media.removeBackground': { taskType: 'removeBackground' },
	'media.caption': { taskType: 'caption' },
	'media.process': { taskType: 'tools' },
	'images.mask': { taskType: 'imageMasking' },
	'images.preprocess': { taskType: 'controlNetPreprocess' },
	'images.vectorize': { taskType: 'vectorize' },
	'prompts.enhance': { taskType: 'promptEnhance' },
	'models.train': { taskType: 'training' },
	'tasks.getResult': { taskType: 'getResponse' },
	'tasks.getDetails': { taskType: 'getTaskDetails' },
	'models.search': { taskType: 'modelSearch' },
	'models.upload': {
		taskType: 'modelUpload',
		format: 'safetensors',
		private: true,
	},
	'media.upload': { taskType: 'mediaStorage', operation: 'upload' },
	'media.delete': { taskType: 'mediaStorage', operation: 'delete' },
	'account.getDetails': {
		taskType: 'accountManagement',
		operation: 'getDetails',
	},
	'account.getUsage': {
		taskType: 'accountManagement',
		operation: 'getUsageActivity',
	},
	'account.getPerformance': {
		taskType: 'accountManagement',
		operation: 'getUsagePerformance',
	},
	'account.getErrors': {
		taskType: 'accountManagement',
		operation: 'getUsageErrors',
	},
};

/** The codes of https://runware.ai/docs/models-api/errors and https://runware.ai/docs/serverless/errors */
const REASONS: Record<string, string> = {
	invalidApiKey: 'the API key was not accepted',
	missingParameter: 'the model needs another parameter, see models.getSchema',
	unsupportedParameter:
		'the model does not take this parameter, see models.getSchema',
	invalidType: 'a value has the wrong type, see models.getSchema',
	invalidValue: 'the model does not take this value',
	conflictParameters: 'the model does not take these parameters together',
	unreachableMedia: 'Runware could not download a file',
	invalidMedia: 'the model does not take this file',
	rejectedContent: 'moderation refused the prompt or a file',
	rejectedRequest: 'the maker of the model refused the request',
	unavailableProvider: 'the maker of the model does not answer now',
	failedGeneration: 'the model could not finish the task',
	timedOutTask: 'the task took too long',
	serviceOverloaded: 'the model is busy. The task was not started',
	taskNotFound:
		'there is no such task. In its first seconds a task may not be found yet, so ask again before you send it again',
	conflictTaskUUID:
		'there is a task with this taskUUID already, see tasks.getResult',
	'scope-forbidden':
		'the API key lacks the Serverless permission. Make a key with it in the Runware console',
	'limited-key-forbidden': 'the API key is limited to a part of the account',
	'environment-paused': 'the environment is paused, as its budget is used up',
	'environment-cap-reached':
		'the environment is at its limit of workers or GPUs',
	'insufficient-credit': 'there is not enough credit for this',
	'capacity-unavailable': 'there are no free GPUs of this type now',
	'volume-in-use': 'an app uses this volume, see volumes.listReferences',
	'volume-rollback-confirmation-required':
		'older versions of apps need this volume. confirmRollbackLoss deletes it anyway',
	'volume-removal-path-is-folder':
		'a path is a folder. recursive removes it with its files',
	'precondition-failed':
		'someone else changed it at the same moment. Nothing was changed, so read it again first',
	'task-not-cancelable': 'the task has started or ended',
};

// Replies have passed no schema here.
const list = (value: unknown): Loose[] =>
	(Array.isArray(value) ? value : []).map((one) => Object(one));

/** Whether a word from a reply is the key, holds it, is a part of it, or looks like one. */
const secret = (word: string, key: string) =>
	word.includes(key) ||
	(word.length > 3 && key.includes(word)) ||
	/^(?=.*\d)(?=.*[a-z])\w{20,}$/i.test(word);

/** Limits the reply names. Only numbers and short words are repeated. */
function limits({ min, max, allowedValues }: Loose, key: string) {
	// Any part of a reply.
	const number = (value: unknown) => typeof value === 'number';
	const words = (Array.isArray(allowedValues) ? allowedValues : [])
		.filter((one) => number(one) || /^[\w.:+-]{1,24}$/.test(String(one)))
		.filter((one) => !secret(String(one), key))
		.slice(0, 20);
	const said = [
		number(min) ? `at least ${min}` : '',
		number(max) ? `at most ${max}` : '',
		words.length ? `one of ${words.join(', ')}` : '',
	].filter(Boolean);
	return said.length ? `. It takes ${said.join(', ')}` : '';
}

// The body of a failed reply can be anything.
function problem(status: number, body: unknown, key: string): Problem {
	const { errors, type } = Object(body);
	const all = list(errors);
	const first = all[0] ?? {};
	const code =
		typeof type === 'string' ? type.split('#')[1] : (first.code as string);
	const reason =
		REASONS[code ?? ''] ??
		(status === 401 ? 'the API key was not accepted' : undefined);
	return {
		code,
		text: reason && reason + limits(first, key),
		fields: all.flatMap(({ parameter, parameters, pointer }) =>
			typeof pointer === 'string'
				? [pointer.replace(/^\//, '').replace(/\//g, '.')]
				: [parameter, ...(Array.isArray(parameters) ? parameters : [])],
		),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { key } = JSON.parse(resolved);
	const headers = { Authorization: `Bearer ${key}` };
	// The body of a failed reply can be anything.
	const explain = (status: number, body: unknown) => problem(status, body, key);
	const call = (
		base: string,
		route: Route,
		values: Loose,
		more: Partial<Target> = {},
	) =>
		run(id, route, { base, headers, secrets: [key], ...more }, values, explain);
	const task = TASKS[id];
	if (task) {
		const { given, own } = await fill(id, args);
		const reply = await known(own, 'tasks.getResult', async () => {
			const answer = await call(
				MODELS,
				{ ...routes[id], body: 'json', whole: true },
				{ body: [{ ...given, ...task }] },
			);
			return own
				? fits(
						id,
						answer,
						own,
						list(Object(answer).data).map((one) => one.taskUUID),
					)
				: stored(id, answer, args);
		});
		if (id === 'tasks.getResult') return result(reply, args.taskUUID, key);
		return id === 'tasks.getDetails' ? masked(reply) : reply;
	}
	const route: Route = routes[id];
	const ask = (
		values: Loose = args,
		changed: Partial<Route> = {},
		more?: Partial<Target>,
	) => call(SERVERLESS, { ...route, ...changed }, values, more);
	/** The record as it is now, for a change that replaces all of it. */
	const current = async (version?: Target['version']) => {
		const { appId: _, ...rest } = args;
		return Object(
			await ask(
				rest,
				{ method: 'GET', body: undefined, riskLevel: 'read' },
				{ version },
			),
		) as Loose;
	};

	switch (id) {
		case 'models.getSchema':
			return schema(id, String(args.model), (path) =>
				// The pages are public, so the key stays out.
				run(
					id,
					{ ...route, path },
					{ base: SITE, headers: {}, secrets: [key] },
					{},
					explain,
				),
			);
		case 'environmentDefaults.update':
		case 'environmentDefaults.setUnauthenticatedAccess': {
			const { maxConcurrentWorkers, maxConcurrentGpus, unauthenticatedAccess } =
				await current();
			// Without it the limits would be saved as no limit at all.
			if (unauthenticatedAccess !== 'deny' && unauthenticatedAccess !== 'allow')
				throw new Error(
					`Runware ${id}: the defaults could not be read. Nothing was changed.`,
				);
			return ask({
				maxConcurrentWorkers,
				maxConcurrentGpus,
				unauthenticatedAccess,
				...present(args),
			});
		}
		case 'connectors.update': {
			let etag: string | null = null;
			const { name, kind, audience, aws, gcp } = await current((read) => {
				etag = read;
			});
			if (name !== args.connectorName || !kind || !etag)
				throw new Error(
					`Runware ${id}: the connector could not be read. Nothing was changed.`,
				);
			// Refused when someone else changed the connector after it was read.
			return ask(
				{
					// Runware makes the one of gcp from the provider and refuses any other.
					audience: kind === 'gcp' ? undefined : audience,
					...present(args),
					aws: args.aws
						? { ...Object(aws), ...present(Object(args.aws)) }
						: aws,
					gcp: args.gcp
						? { ...Object(gcp), ...present(Object(args.gcp)) }
						: gcp,
				},
				{},
				{ headers: { ...headers, 'If-Match': etag } },
			);
		}
		case 'appTasks.start': {
			const { endpointPath, ...rest } = args;
			const taskId = String(rest.taskId ?? randomUUID()).toLowerCase();
			// The schema allows only plain characters, so the slashes are its own.
			const path = endpointPath ? `${route.path}/${endpointPath}` : route.path;
			return known(taskId, 'appTasks.get', async () => {
				const answer = await ask({ ...rest, taskId }, { path });
				return fits(id, answer, taskId, [Object(answer).id]);
			});
		}
		case 'appTasks.get': {
			const reply = await ask();
			if (!same(Object(reply).id, args.taskId))
				throw new Error(`Runware ${id}: the answer is about another task.`);
			return reply;
		}
		case 'environmentVariables.list':
			return names(await ask());
		case 'environmentVariables.getValue': {
			const { variableName, ...rest } = args;
			// Sent back as it came, whatever the server uses for it.
			let cursor: unknown;
			do {
				const { data, nextCursor }: Loose = Object(
					await ask(
						{ ...rest, limit: 100, cursor },
						{ query: ['environment', 'limit', 'cursor'], riskLevel: 'read' },
					),
				);
				const found = list(data).find((one) => one.key === variableName);
				if (found) return found;
				if (nextCursor === cursor) break;
				cursor = nextCursor;
			} while (cursor);
			throw new Error(`Runware ${id}: the app has no variable with this name.`);
		}
		case 'secrets.copy': {
			const reply = await ask();
			const copies = list(Object(reply).data).map((one) => one.environment);
			// The input schema for this field is a list of texts.
			const targets = args.targetEnvironments as string[];
			if (!targets.every((name) => copies.includes(name))) throw unclear(id);
			return reply;
		}
		case 'volumes.removeFiles':
			return ask({ ...args, removalId: args.removalId ?? randomUUID() });
		default: {
			const reply = await ask();
			return id.startsWith('apps.') ? quiet(reply) : reply;
		}
	}
}

/** The parameters of one task for the Models API. `own` is set for work that is paid. */
async function fill(
	id: Id,
	args: Loose,
): Promise<{ given: Loose; own?: unknown }> {
	if (id === 'media.delete') return { given: { media: args.mediaUUID } };
	if (id === 'media.upload') {
		// The input schema for this field is FileInputSchema.
		const { bytes, contentType } = await resolveFileInput(
			args.file as FileInput,
			{
				maxBytes: 50 * MB,
				httpsOnly: true,
			},
		);
		return {
			given: {
				media: `data:${contentType};base64,${Buffer.from(bytes).toString('base64')}`,
			},
		};
	}
	if (routes[id].riskLevel === 'read' || id === 'models.upload')
		return { given: args };
	const { options, importModel, ...rest } = args;
	const taskUUID = args.taskUUID ?? randomUUID();
	return {
		own: taskUUID,
		given: {
			...Object(options),
			...present(rest),
			taskUUID,
			includeCost: true,
			...(id === 'models.train'
				? { importModel: { ...Object(importModel), private: true } }
				: { deliveryMethod: 'async' }),
		},
	};
}

/** An odd answer must not look like an empty list. */
const listless = (id: Id) =>
	new Error(`Runware ${id}: the answer has no list.`);
const unclear = (id: Id) =>
	new Error(
		`Runware ${id}: the answer does not show whether it was done. Check the outcome before retrying.`,
	);
// Ids from replies, which have passed no schema.
const same = (one: unknown, other: unknown) =>
	String(one).toLowerCase() === String(other).toLowerCase();
/** Files and models are stored only when the reply names them. */
// The reply has passed no schema.
function stored(id: Id, reply: unknown, { mediaUUID, air }: Loose) {
	const [first, ...more] = list(Object(reply).data);
	const done =
		id === 'media.upload'
			? first?.mediaUUID && !more.length
			: id === 'media.delete'
				? same(first?.mediaUUID, mediaUUID) && !more.length
				: id === 'models.upload'
					? // Without an air of your own the reply may name the one it was given.
						first &&
						(first.air && air
							? same(first.air, air)
							: first.air || first.status)
					: true;
	if (!done) throw unclear(id);
	return reply;
}
/** Paid work whose answer can't be read has to be looked up, so it is checked while its id is known. */
function fits(id: Id, reply: unknown, own: unknown, named: unknown[]) {
	if (
		!named.length ||
		!named.every((one) => same(one, own)) ||
		!outputs[id].safeParse(reply).success
	)
		throw unclear(id);
	return reply;
}

/** When it is not clear whether paid work was taken, the error says how to find out. */
async function known(
	own: unknown,
	where: string,
	work: () => Promise<unknown>,
) {
	try {
		return await work();
	} catch (error) {
		const { status, message } = Object(error);
		if (own && error instanceof Error && (!status || status >= 500))
			error.message = `${message} Ask ${where} for ${own} first.`;
		throw error;
	}
}

/** What failed in a task is its result. Any other error is about the request itself. */
// The reply has passed no schema.
function result(reply: unknown, taskUUID: unknown, key: string) {
	const { data, errors } = Object(reply);
	const failed = list(errors);
	const strange = [...failed, ...list(data).filter((one) => one.taskUUID)].some(
		(one) => !same(one.taskUUID, taskUUID),
	);
	if (strange || (!failed.length && !Array.isArray(data))) {
		const { code, text } = problem(200, reply, key);
		const word = String(code ?? '');
		const safe =
			/^[\w-]{1,64}$/.test(word) && !secret(word, key) ? ` (${code})` : '';
		throw new Error(
			`Runware tasks.getResult failed${safe}: ${text ?? 'the answer has no result'}.`,
		);
	}
	return reply;
}

/** A task can have been sent with a key in it, or with an address that lets anyone post. */
// The reply has passed no schema.
function masked(reply: unknown) {
	const { data } = Object(reply);
	if (!Array.isArray(data)) throw listless('tasks.getDetails');
	return {
		...Object(reply),
		data: list(data).map((one) => ({
			...one,
			request: list(one.request).map(unmarked),
		})),
	};
}

// Any part of what was sent.
function unmarked(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(unmarked);
	// The query of an address can be a signature that opens the file.
	if (typeof value === 'string' && /^https?:\/\/[^\s?]+\?\S+$/i.test(value))
		return `${value.split('?')[0]}?${HIDDEN}`;
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			['apiKey', 'webhookURL', 'uploadEndpoint'].includes(name)
				? HIDDEN
				: unmarked(inner),
		]),
	);
}

/** People put keys in environment variables, so lists show only the names. */
// The reply has passed no schema.
function names(reply: unknown) {
	if (!Array.isArray(Object(reply).data))
		throw listless('environmentVariables.list');
	return {
		...Object(reply),
		data: list(Object(reply).data).map(({ value: _, ...rest }) => rest),
	};
}
// The reply has passed no schema.
function quiet(reply: unknown) {
	const one = Object(reply) as Loose;
	const clean = (app: Loose) =>
		Array.isArray(app.environmentVariables)
			? {
					...app,
					environmentVariables: list(app.environmentVariables).map(
						({ value: _, ...rest }) => rest,
					),
				}
			: app;
	return Array.isArray(one.data)
		? { ...one, data: list(one.data).map(clean) }
		: clean(one);
}

/** The schema of a model without what the plugin sets by itself. */
async function schema(
	id: Id,
	model: string,
	read: (path: string) => Promise<unknown>,
) {
	const index = list(await read('/docs/models/index.json'));
	const found = index.find((one) => [one.id, one.air].includes(model));
	if (!found || !/^[\w.-]+$/.test(String(found.id)))
		throw new Error(
			`Runware ${id}: there is no schema for this. For a community model, give its architecture from models.search.`,
		);
	const { info, components } = Object(
		await read(`/docs/models/${found.id}/schema.json`),
	);
	const { properties, required, ...rest } = Object(
		Object(components).schemas?.RequestBody?.items,
	);
	const type = Object(properties).taskType?.const;
	const skip = [
		'taskType',
		'taskUUID',
		'webhookURL',
		'uploadEndpoint',
		'deliveryMethod',
		'outputType',
		'includeCost',
	];
	if (!type) throw new Error(`Runware ${id}: the schema could not be read.`);
	return {
		model: found.air ?? model,
		name: found.name,
		summary: Object(info).summary,
		status: found.status,
		operation: Object.keys(TASKS).find(
			(name) => TASKS[name as Id]?.taskType === type,
		),
		pricing: Object(info)['x-pricing'],
		modes: Object(info)['x-modes'],
		parameters: slim({
			...rest,
			properties: Object.fromEntries(
				Object.entries(properties).filter(([name]) => !skip.includes(name)),
			),
			required: (Array.isArray(required) ? required : []).filter(
				(name) => !skip.includes(name),
			),
		}),
	};
}

/** Drops titles: they repeat the names. A parameter called title is an object and stays. */
// Any part of a JSON schema.
function slim(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(slim);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name, inner]) => name !== 'title' || typeof inner !== 'string')
			.map(([name, inner]) => [name, slim(inner)]),
	);
}

/** Without the values that were left out, so they do not replace others. */
const present = (values: Loose) =>
	Object.fromEntries(
		Object.entries(values).filter(([, value]) => value !== undefined),
	);
