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
const SECRET =
	/(secret|password|passwd|api_?key|token|credentials?|authorization)$/i;

/** Leaves secrets out of a reply. */
// Replies have passed no schema yet, so anything can come in.
function clean(value: unknown, name = ''): unknown {
	if (Array.isArray(value)) return value.map((item) => clean(item, name));
	if (typeof value === 'string')
		return value && name !== 'version_token' && SECRET.test(name)
			? HIDDEN
			: value.replace(/(:\/\/)[^\s/@:]+:[^\s/@]+@/g, `$1${HIDDEN}@`);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => key !== 'auth_settings' && key !== 'optins')
			.map(([key, item]) => [key, clean(item, key)]),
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
			return clean(await exported(args.flow_id));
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
				const { password, load_from_db } = Object(field);
				if (
					password ||
					load_from_db ||
					SECRET.test(name) ||
					secret(own, safe, name)
				)
					throw new Error(
						`${name} holds a secret or comes from a global variable, so it can only be changed in Langflow. Nothing was changed.`,
					);
				Object(field).value = values[name];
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
			if (Object.keys(tweaks).length) {
				// The server skips a name it does not know, and runs the flow as it was.
				const known = components(await exported(args.flow_id));
				for (const [component, values] of Object.entries(tweaks))
					for (const name of Object.keys(values)) {
						const own = known.find((item) => item.id === component);
						if (
							!own ||
							!isSetting([
								name,
								Object.hasOwn(own.fields, name) ? own.fields[name] : undefined,
							])
						)
							throw new Error(
								`The flow has no setting ${name} in ${component}, so it was not started. flows.get shows them.`,
							);
					}
			}
			return answer(
				await call(id, {
					...args,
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
			const project = Object(await call(id, args));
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
			for (const { id: at, fields } of components(args))
				for (const [name, field] of Object.entries(fields)) {
					const { password, load_from_db, value } = Object(field);
					if (
						typeof value === 'string' &&
						value &&
						!load_from_db &&
						isSetting([name, field]) &&
						(password || SECRET.test(name))
					)
						throw new Error(
							`${name} in ${at} holds a secret, which can only be set in Langflow. Nothing was saved. flows.export gives a flow without its secrets.`,
						);
				}
			return head(await call(id, args));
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
