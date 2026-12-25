import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { strFromU8, unzipSync } from 'fflate';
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
		url.pathname
			.replace(/\/+$/, '')
			.replace(
				/\/(api(\/v\d)?|flows?|components|all|folder|playground|settings|login|admin|files|docs)(\/.*)?$/,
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
		/Flow must be unlocked|is locked|locked flow/i,
		'the flow is locked. Unlock it with flows.update first',
	],
	[
		/IDs already exist/,
		'these flows are on this server already. A project file brings its flows back only where they are gone',
	],
	[
		/INVALID_DECISION/,
		'action_id is not in allowed_decisions of this question. runs.listPending shows them',
	],
	[
		/HITL_REQUIRES_BACKGROUND/,
		'this flow can stop to ask a person. Use runs.start',
	],
	[/is not in the file/, 'the file has no such column'],
	[
		/dataset of this evaluation was deleted/,
		'its dataset is deleted. Give it another one with evaluations.update',
	],
	[/unique|already exists|unavailable/i, 'there is one with this name already'],
	[
		/No flows found|not found|does not exist/i,
		'there is no such record, or this key cannot see it',
	],
	[
		/flow_version|changed by someone else/,
		'somebody changed the flow in the meantime. Read it again and repeat',
	],
	[/already finished/, 'the run has finished already'],
	[
		/not suspended|not resumable/i,
		'the run does not wait for an answer, or this question is answered',
	],
	[/requires config\.model/, 'an llm_judge scorer needs a model in its config'],
	[/Unknown config/, 'a scorer has a setting that its type does not know'],
	[/in the past|already passed/, 'run_at is in the past'],
	[
		/own user account/,
		'the key you connected belongs to this person, so this is not possible',
	],
	[
		/superuser|administrator/i,
		'the key you connected has no right to this, a superuser has',
	],
];

// The body of a failed reply can be anything: {detail: "..."}, {detail: {code, message}} or a list of fields.
function problem(_status: number, body: unknown): Problem {
	const { detail } = Object(body);
	const { code, message } = Object(detail);
	const list = Array.isArray(detail) ? detail : [];
	const said = [message, detail, Object(list[0]).msg].find(
		(value) => typeof value === 'string',
	);
	return {
		code,
		text: SAYS.find(([says]) => says.test(`${code ?? ''} ${said ?? ''}`))?.[1],
		fields: list
			.map((issue) => Object(issue).loc)
			.map((path) =>
				Array.isArray(path) ? path.slice(1).join('.') : undefined,
			)
			.filter(Boolean),
	};
}

const HIDDEN = '[hidden]';
/** Whether a name is one of a secret, by the rule Langflow leaves values out of an export. */
function named(name: string) {
	const text = name
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.replace(/[^a-zA-Z0-9]+/g, '_')
		.toLowerCase();
	// Looked for step by step: one pattern for all of it is slow on a long name.
	const [, api] = /(?:^|_)api_(.*)/.exec(text) ?? [];
	return (
		/(^|_)(access_key|api_?key|authorization|connection_string|cookie|credentials?|database_ur[il]|dsn|passwd|password|private_key|secret|subscription_key)(_|$)/.test(
			text,
		) ||
		(/(secret|password|apikey|token)$/.test(text) &&
			text !== 'version_token') ||
		/(^|_)key(_|$)/.test(api ?? '')
	);
}
// A login in front of the host, also with a slash or an @ in its password. A number after the colon is a port.
const LOGIN =
	/(:\/\/)(?:[^\s/?#:"'<>]*:(?!\d{1,5}(?:[/?#"'<>\s]|$))[^\s"'<>]*@|[^\s/?#"'<>]*@)/g;
const KEYS =
	/\b(?:sk-|gh[opsu]_|github_pat_|glpat-|hf_|xox[abps]-)[\w-]{8,}|\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g;

// Stands before a value to hide while a text is read. It is in no normal text.
const MARK = '\uE000';
/** Hides logins, keys and secret parts of addresses in a text. */
const hide = (text: string) =>
	text
		// Only up to the last @ of a word, so that a long one without a login is not searched again and again.
		.replace(/[^\s"'<>]+/g, (word) => {
			const end = word.lastIndexOf('@') + 1;
			return (
				word.slice(0, end).replace(LOGIN, `$1${HIDDEN}@`) + word.slice(end)
			);
		})
		// Names first and values after, so that an address inside another one is read as well.
		.replace(/[?&#;]([\w.-]+)=/g, (part, name) =>
			named(name) ? part + MARK : part,
		)
		.replace(/\uE000[^&#\s"'<>]+/g, HIDDEN)
		.replaceAll(MARK, '')
		.replace(/\b(Bearer )[^\s"']{6,}/g, `$1${HIDDEN}`)
		.replace(KEYS, HIDDEN);

/** The name a value goes by: that of its row in a table, such as {key: 'Authorization', value: ...}, or its own. */
// Tables have the columns their component gives them.
function label(row: object, column: string, name: string) {
	if (column !== 'value') return column;
	const { key, name: title, header } = Object(row);
	return (
		[key, title, header].find((value) => typeof value === 'string') ?? name
	);
}

/** Leaves secrets out of a reply. With `code`, code and any text with spaces in it stay as they are. */
// Replies have passed no schema yet, so anything can come in.
function clean(value: unknown, name = '', code = false): unknown {
	if (Array.isArray(value)) return value.map((item) => clean(item, name, code));
	if (typeof value === 'string') {
		// This one says which setting takes the key, and is not a key.
		if (name === 'api_key_param' && named(value)) return value;
		if (value && named(name)) return HIDDEN;
		return code && /\s/.test(value) ? value : hide(value);
	}
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => key !== 'auth_settings' && key !== 'optins')
			.map(([key, item]) => {
				const name = label(value, key, key);
				// Some servers give code as a list of lines.
				const kept =
					code &&
					key === 'value' &&
					(Object(value).type === 'code' || CODE.test(name));
				return [key, kept ? item : clean(item, name, code)];
			}),
	);
}

/** Whether something to be saved holds a secret. The name of a global variable is none. */
// The value is whatever the caller gives.
function sealed(value: unknown, name: string): boolean {
	if (typeof value === 'string') {
		const text = value.trim();
		if (!text || (name === 'api_key_param' && named(text))) return false;
		return named(name) || (!/\s/.test(text) && hide(text) !== text);
	}
	if (Array.isArray(value)) return value.some((item) => sealed(item, name));
	const { __load_from_db_fields: bound } = Object(value);
	return Object.entries(Object(value)).some(
		([key, item]) =>
			Object(bound)[key] !== true &&
			sealed(item, label(Object(value), key, name)),
	);
}

/** The settings of a flow without what is inside it. */
// The reply has passed no schema yet.
function head(flow: unknown) {
	const { data: _, a2a_card_overrides: __, ...rest } = Object(flow);
	return clean(rest);
}

type Component = { id: string; type: string; name?: string; fields: Loose };
/** The components of a flow. Notes on the canvas have no settings and are left out. */
// A flow is whatever its author and the server's version put there.
function components(flow: unknown): Component[] {
	const { nodes } = Object(Object(flow).data);
	if (!Array.isArray(nodes)) throw new Error('The flow could not be read.');
	return nodes.flatMap((node) => {
		const { type, node: inner } = Object(Object(node).data);
		const { template, display_name } = Object(inner);
		return typeof template === 'object' && template
			? [
					{
						id: String(Object(node).id),
						type,
						name: display_name,
						fields: template,
					},
				]
			: [];
	});
}
// Settings differ per component.
const setting = (component: Component | undefined, name: string): unknown =>
	Object.hasOwn(component?.fields ?? {}, name)
		? Object(component?.fields[name]).value
		: undefined;
const isSetting = ([name, field]: [string, unknown]) =>
	name !== 'code' &&
	!name.startsWith('_') &&
	typeof field === 'object' &&
	field !== null;
/** Settings that hold code, or decide what code may do. The server refuses them for one run and takes them in a saved flow. */
const CODE =
	/^(allow_dangerous_code|function_code|python_code|tool_code|filter_instruction|global_imports)$/;
/** Why a setting cannot get this value, if there is a reason. */
// A setting and its value are whatever the author of the flow and the caller put there.
function unfit(name: string, field: unknown, value: unknown) {
	const { type, password, load_from_db, load_from_db_keys } = Object(field);
	if (type === 'code' || type === 'mcp' || CODE.test(name))
		return `${name} holds code or a program that the server runs, so it can only be changed in Langflow.`;
	if (
		password ||
		load_from_db ||
		Object.keys(Object(load_from_db_keys)).length ||
		named(name)
	)
		return `${name} holds a secret or comes from a global variable, so it can only be changed in Langflow.`;
	if (JSON.stringify(value)?.includes('load_from_db'))
		return `${name} cannot name a global variable here.`;
	if (
		typeof value === 'object' &&
		value &&
		!Array.isArray(value) &&
		!['dict', 'NestedDict', 'table'].includes(type)
	)
		return `${name} takes no object.`;
	if (sealed(value, name))
		return `The value for ${name} holds a login or a key. Keep it in a global variable in Langflow.`;
}
/** The server reads some columns of a table as names of global variables, unless a row says that they are not. */
// A setting is whatever the author of the flow put there.
function literal(field: unknown, value: unknown) {
	const { type, table_schema } = Object(field);
	const columns = (Array.isArray(table_schema) ? table_schema : [])
		.filter(
			(column) =>
				Object(column).load_from_db && typeof Object(column).name === 'string',
		)
		.map(({ name }) => [name, false]);
	return type === 'table' && Array.isArray(value) && columns.length
		? value.map((row) =>
				typeof row === 'object' && row
					? { ...row, __load_from_db_fields: Object.fromEntries(columns) }
					: row,
			)
		: value;
}

/** Refuses a flow with a secret in it, also inside its groups. */
// A flow is whatever the caller gives.
function checkSecrets(flow: unknown) {
	for (const { id: at, fields } of components(flow))
		for (const [name, field] of Object.entries(fields).filter(isSetting)) {
			const { password, load_from_db, value } = Object(field);
			const text = typeof value === 'string' ? value.trim() : '';
			if (
				load_from_db
					? hide(text) !== text
					: (password && text) || sealed(value, name)
			)
				throw new Error(
					`${name} in ${at} holds a secret, which can only be set in Langflow. Nothing was saved. flows.export gives a flow without its secrets.`,
				);
		}
	for (const node of Object(Object(flow).data).nodes) {
		const { flow: group } = Object(Object(Object(node).data).node);
		if (Array.isArray(Object(Object(group).data).nodes)) checkSecrets(group);
	}
}

const KEPT = [
	'id',
	'name',
	'description',
	'icon',
	'icon_bg_color',
	'gradient',
	'data',
	'is_component',
	'endpoint_name',
	'tags',
	'locked',
	'flow_type',
	'action_name',
	'action_description',
];
const SHARED = [
	'access_type',
	'mcp_enabled',
	'webhook',
	'a2a_enabled',
	'a2a_card_overrides',
];
const MB = 1024 * 1024;

/** Reads a project file here, so that what is checked is what the server gets. */
async function project(input: unknown, sharing: boolean) {
	// The input schema of the field is FileInputSchema.
	const { bytes, filename } = await resolveFileInput(input as FileInput, {
		maxBytes: 25 * MB,
		httpsOnly: true,
	});
	const data = new Uint8Array(bytes);
	let file: Loose;
	try {
		if (data[0] === 0x50 && data[1] === 0x4b) {
			let left = 100 * MB;
			const parts = unzipSync(data, {
				filter: ({ name, originalSize }) => {
					if (!/\.json$/i.test(name)) return false;
					left -= originalSize;
					if (left < 0) throw new Error('too large');
					return true;
				},
			});
			file = {
				folder_name: filename?.replace(/\.zip$/i, '') || 'Imported Project',
				flows: Object.values(parts).map((part) => JSON.parse(strFromU8(part))),
			};
		} else file = Object(JSON.parse(strFromU8(data)));
	} catch {
		throw new Error(
			'The file could not be read as a project from projects.export. Nothing was imported.',
		);
	}
	const { folder_name, folder_description, flows } = file;
	if (typeof folder_name !== 'string' || !Array.isArray(flows) || !flows.length)
		throw new Error(
			'The file has no project with flows in it. Nothing was imported.',
		);
	for (const flow of flows) {
		if (Object(flow).data) checkSecrets(flow);
		const { access_type, mcp_enabled, webhook, a2a_enabled } = Object(flow);
		if (
			!sharing &&
			((access_type ?? 'PRIVATE') !== 'PRIVATE' ||
				mcp_enabled ||
				webhook ||
				a2a_enabled)
		)
			throw new Error(
				'A flow in the file is public, a tool for MCP clients, an agent for others, or started by a webhook. Nothing was imported. With keep_sharing it comes back that way.',
			);
	}
	const names = sharing ? [...KEPT, ...SHARED] : KEPT;
	const text = JSON.stringify({
		folder_name,
		folder_description:
			typeof folder_description === 'string' ? folder_description : '',
		flows: flows.map((flow) =>
			Object.fromEntries(
				Object.entries(Object(flow)).filter(([name]) => names.includes(name)),
			),
		),
	});
	return {
		base64: Buffer.from(text).toString('base64'),
		filename: 'project.json',
		contentType: 'application/json',
	};
}

/** The server takes the secrets out of an exported flow, so a value that differs there holds one. */
const secret = (own: Component, safe: Component | undefined, name: string) =>
	JSON.stringify(setting(own, name)) !== JSON.stringify(setting(safe, name));

// Both replies have passed no schema yet.
function outline(flow: unknown, exported: unknown) {
	const safe = components(exported);
	const { edges } = Object(Object(exported).data);
	return {
		...(head(flow) as Loose),
		components: components(flow).map((own) => {
			const twin = safe.find(({ id }) => id === own.id);
			const names = Object.entries(own.fields)
				.filter(isSetting)
				.map(([name]) => name);
			const hidden = names.filter((name) => secret(own, twin, name));
			return {
				id: own.id,
				type: own.type,
				name: own.name,
				values: Object.fromEntries(
					names
						.filter((name) => !hidden.includes(name))
						.map((name) => [name, clean(setting(twin, name))]),
				),
				hidden,
			};
		}),
		connections: (Array.isArray(edges) ? edges : []).map((edge) => ({
			from: Object(edge).source,
			output: Object(Object(Object(edge).data).sourceHandle).name,
			to: Object(edge).target,
			setting: Object(Object(Object(edge).data).targetHandle).fieldName,
		})),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	if (JSON.stringify(args).includes(HIDDEN))
		throw new Error(
			`${HIDDEN} stands for a value this plugin does not show, so it cannot be saved.`,
		);
	const base = server(baseUrl);
	const headers: Record<string, string> = { 'x-api-key': key };
	// The body of the last failure, which has passed no schema.
	let failure: unknown;
	const call = async (
		name: Id,
		sent: Loose,
		more: {
			headers?: Record<string, string>;
			query?: Record<string, string>;
			route?: Partial<Route>;
		} = {},
	) => {
		const route: Route = { ...table[name], ...more.route };
		const target = {
			base,
			headers: { ...headers, ...more.headers },
			query: more.query,
			secrets: [key, args.password].filter(
				(value) => typeof value === 'string',
			),
		};
		try {
			return await run(id, route, target, sent, (status, body) => {
				failure = Object(body).detail;
				return problem(status, body);
			});
		} catch (error) {
			// The server answers 403 to a wrong key, and to a right one that may not do this.
			if (
				error instanceof ApiError &&
				error.status === 403 &&
				/^(Invalid API key|No authentication credentials provided|API key (has )?expired)/.test(
					String(failure),
				)
			)
				throw new ApiError(
					{ method: route.method, url: id },
					{
						url: id,
						ok: false,
						status: 401,
						statusText: 'Request failed',
						body: undefined,
					},
					`Langflow ${id} failed (401): the API key was not accepted.`,
				);
			throw error;
		}
	};
	const exported = (flow_id: unknown) =>
		call(
			'flows.export',
			{ body: [flow_id] },
			{ route: { body: 'json', whole: true } },
		);

	switch (id) {
		case 'flows.list': {
			const query = {
				header_flows: 'true',
				remove_example_flows: 'true',
				get_all: String(!args.folder_id),
			};
			if (args.folder_id) {
				const page = Object(await call(id, args, { query }));
				return {
					...page,
					items: Array.isArray(page.items) ? page.items.map(head) : page.items,
				};
			}
			// Without a project the server pages through the default one only. This asks for all flows and pages here.
			const {
				page = 1,
				size = 50,
				...filter
			} = args as { page?: number; size?: number };
			const all = await call(id, filter, { query });
			if (!Array.isArray(all)) return all;
			return {
				items: all.slice((page - 1) * size, page * size).map(head),
				total: all.length,
				page,
				size,
				pages: Math.ceil(all.length / size),
			};
		}
		case 'flows.get':
			return outline(await call(id, args), await exported(args.flow_id));
		case 'flows.export':
			// Its code comes back as it is: the server has taken the secrets out.
			return clean(await exported(args.flow_id), '', true);
		case 'flows.updateComponent': {
			const { flow_id, component_id, values } = args as {
				flow_id: string;
				component_id: string;
				values: Loose;
			};
			if (!Object.keys(values).length)
				throw new Error('values is empty, so there is nothing to change.');
			const flow = Object(await call('flows.get', { flow_id }));
			const own = components(flow).find((item) => item.id === component_id);
			if (!own)
				throw new Error(
					'The flow has no component with this id, so nothing was changed. flows.get shows them.',
				);
			const safe = components(await exported(flow_id)).find(
				(item) => item.id === component_id,
			);
			for (const name of Object.keys(values)) {
				const field = Object.hasOwn(own.fields, name)
					? own.fields[name]
					: undefined;
				if (!isSetting([name, field]))
					throw new Error(
						`The component has no setting ${name} that can be changed here, so nothing was changed. flows.get shows them.`,
					);
				const reason =
					unfit(name, field, values[name]) ??
					(secret(own, safe, name)
						? `${name} holds a secret, so it can only be changed in Langflow.`
						: undefined);
				if (reason) throw new Error(`${reason} Nothing was changed.`);
				Object(field).value = literal(field, values[name]);
			}
			const { version_token } = flow;
			if (typeof version_token !== 'string')
				throw new Error(
					'The server did not tell the version of the flow, so a change by somebody else could be lost. Nothing was changed.',
				);
			return head(
				await call(
					id,
					{ flow_id, data: flow.data },
					// The server then refuses the change when somebody else was faster.
					{ headers: { 'If-Match': `"${version_token}"` } },
				),
			);
		}
		case 'runs.run':
		case 'runs.start': {
			const tweaks = Object(args.tweaks) as Record<string, Loose>;
			const plainly: Record<string, Loose> = {};
			if (Object.keys(tweaks).length) {
				// The server skips a name it does not know, and runs the flow as it was.
				const known = components(await exported(args.flow_id));
				for (const [component, values] of Object.entries(tweaks))
					for (const [name, value] of Object.entries(values)) {
						const own = known.find((item) => item.id === component);
						const field = Object.hasOwn(own?.fields ?? {}, name)
							? own?.fields[name]
							: undefined;
						if (!isSetting([name, field]))
							throw new Error(
								`The flow has no setting ${name} in ${component}, so it was not started. flows.get shows them.`,
							);
						const reason = unfit(name, field, value);
						if (reason) throw new Error(`${reason} The flow was not started.`);
						plainly[component] = {
							...plainly[component],
							[name]: literal(field, value),
						};
					}
			}
			return answer(
				await call(id, {
					...args,
					...(args.tweaks ? { tweaks: plainly } : {}),
					mode: id === 'runs.run' ? 'sync' : 'background',
				}),
			);
		}
		case 'runs.resume': {
			const { args: edited, message, action_id, ...rest } = args;
			const values = edited ? { args: edited } : { message };
			return call(id, { ...rest, decision: { action_id, values } });
		}
		case 'runs.get':
			return call(id, args).then(answer, (error) => {
				const { code, error_detail } = Object(failure);
				// The run failed, and the question about it did not.
				if (
					error instanceof ApiError &&
					(code === 'JOB_FAILED' || code === 'EXECUTION_TIMEOUT')
				) {
					const { text } = Object(error_detail);
					return {
						job_id: args.job_id,
						status: code === 'JOB_FAILED' ? 'failed' : 'timed_out',
						error: typeof text === 'string' ? clean(text.trim()) : undefined,
					};
				}
				throw error;
			});
		case 'triggers.updateSchedule': {
			const { kind, node_id } = Object(
				await call('triggers.get', { trigger_id: args.trigger_id }),
			);
			if (kind !== 'schedule' || node_id)
				throw new Error(
					'Only a schedule from triggers.createSchedule can be changed here. This one is set in the flow itself. Nothing was changed.',
				);
			ahead(args.config);
			break;
		}
		case 'triggers.createSchedule':
			ahead(args.config);
			return clean(await call(id, { ...args, kind: 'schedule' }));
		case 'projects.get': {
			// Without a page the server gives every flow with all that is in it.
			const project = Object(await call(id, { page: 1, size: 50, ...args }));
			const { flows } = project;
			const { items } = Object(flows);
			return clean({
				...project,
				flows: Array.isArray(items)
					? { ...flows, items: items.map(head) }
					: flows,
			});
		}
		case 'messages.list':
		case 'sessions.rename': {
			const messages = await call(id, args);
			// The server gives the list of files as text here, and as a list everywhere else.
			return Array.isArray(messages)
				? messages.map((message) =>
						clean({ ...message, files: list(Object(message).files) }),
					)
				: messages;
		}
		case 'messages.delete':
			return call(id, { body: args.message_ids }, { route: { whole: true } });
		case 'flows.create':
			checkSecrets(args);
			return head(await call(id, args));
		case 'projects.import': {
			const made = await call(id, {
				file: await project(args.file, args.keep_sharing === true),
			});
			return Array.isArray(made) ? made.map(head) : made;
		}
		case 'flows.update':
		case 'flows.setAccess':
		case 'flows.setMcp':
			return head(await call(id, args));
	}
	const reply = await call(id, args);
	// A file goes out as it is.
	const { reply: kind }: Route = table[id];
	return kind === 'file' ? reply : clean(reply);
}

/** The server takes a time in the past, calls the schedule active and never runs it. */
// Schedules have passed the input schema.
function ahead(config: unknown) {
	if (!config) return;
	const { cron, interval_minutes, run_at, timezone } = Object(config);
	if (
		[cron, interval_minutes, run_at].filter((value) => value !== undefined)
			.length !== 1
	)
		throw new Error(
			'Give one of cron, interval_minutes and run_at. Nothing was saved.',
		);
	if (!run_at) return;
	let now: string;
	try {
		now = new Date().toLocaleString('sv-SE', { timeZone: timezone });
	} catch {
		throw new Error(
			'There is no time zone with this name. Write it like Europe/Berlin.',
		);
	}
	if (run_at <= now.slice(0, 16).replace(' ', 'T'))
		throw new Error(
			'run_at is in the past, so this would never run. Nothing was saved.',
		);
}

// The value has passed no schema yet.
function list(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return [];
	}
}

/** What a run gave, without what was sent in. */
// The reply has passed no schema yet.
function answer(reply: unknown) {
	const { globals: _, inputs: __, links: ___, ...rest } = Object(reply);
	return clean(rest);
}
