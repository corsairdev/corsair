import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** The body of a refusal can be anything. */
function problem(status: number, body: unknown, id: string): Problem {
	const { error, msg } = Object(body);
	// Vast.ai answers 404 to a wrong key and 403 to an empty one.
	if (
		error === 'auth_error' &&
		/^(invalid user key|this action requires login)/i.test(String(msg))
	)
		throw new ApiError(
			{ method: 'GET', url: id },
			{
				url: id,
				ok: false,
				status: 401,
				statusText: 'Request failed',
				body: undefined,
			},
			`Vast.ai ${id} failed (401): the API key was not accepted.`,
		);
	const field =
		/^(\w+)(?:: | is not a valid search key)/.exec(String(msg))?.[1] ??
		undefined;
	return {
		text:
			status === 403
				? 'the API key does not allow this, or the account cannot do it'
				: undefined,
		// Vast.ai writes its codes as words with underscores; other text stays out.
		code: /^[a-z]+(_[a-z]+)+$/.test(String(error)) ? error : undefined,
		fields: field ? [field] : undefined,
	};
}

/** Vast.ai takes these as JSON in the address. */
const AS_JSON = ['select_filters', 'select_cols', 'order_by'];

function prepare(id: Id, args: Loose): Loose {
	const sent: Loose = Object.fromEntries(
		Object.entries(args).map(([name, value]) => [
			name,
			AS_JSON.includes(name) && value !== undefined && typeof value !== 'string'
				? JSON.stringify(value)
				: value,
		]),
	);
	const asText = (...names: string[]) => {
		for (const name of names)
			if (sent[name] !== undefined) sent[name] = String(sent[name]);
	};
	if (id === 'instances.changeBid') sent.client_id = 'me';
	// Vast.ai prices 8 GB and rents 10 when no size is given; the price is for what is rented.
	if (id === 'offers.search') sent.allocated_storage ??= 10;
	if (id === 'files.copy') asText('src_id', 'dst_id');
	if (id === 'files.cancelCopy') asText('dst_id');
	if (id === 'files.copyCloud') asText('instance_id', 'selected');
	if (id === 'instances.getLogs') {
		asText('tail');
		// Vast.ai knows only the word true.
		sent.daemon_logs = args.daemon_logs === true ? 'true' : undefined;
	}
	// The command line tool of Vast.ai sends Unix seconds here.
	if (id === 'machines.scheduleMaintenance')
		sent.sdate = Math.floor(Date.parse(String(args.sdate)) / 1000);
	return sent;
}

const HIDDEN = '[set]';
const NAME = /^[A-Za-z_][\w.-]*$/;
const PORT = /^\d{1,5}(:\d{1,5})?(\/(tcp|udp))?$/;
/** Options of Vast.ai that stand alone and say nothing private. */
const FLAGS = ['--ssh', '--direct', '--jupyter', '--jupyter-lab'];

/** One variable: ['HF_TOKEN', '…'], or a port as ['-p 80:80', '1'] or '-p 80:80'. */
// Replies have passed no schema yet.
function noValue(one: unknown): unknown {
	const name = String(Array.isArray(one) ? one[0] : one);
	if (name.startsWith('-p ') && PORT.test(name.slice(3))) return one;
	return Array.isArray(one) && NAME.test(name) ? [name, HIDDEN] : HIDDEN;
}

const WORD = /(?:\\[^]|"(?:\\[^]|[^"\\])*"|'[^']*'|[^\s"'\\])+/y;
/** The words of a command line without their quotes. One that never closes is null. */
function words(text: string) {
	const found: (string | null)[] = [];
	for (let at = 0; at < text.length; ) {
		if (/\s/.test(text[at]!)) {
			at++;
			continue;
		}
		WORD.lastIndex = at;
		const word = WORD.exec(text)?.[0];
		if (!word) return [...found, null];
		found.push(
			word.replace(
				/\\([^])|"((?:\\[^]|[^"\\])*)"|'([^']*)'/g,
				(_, one = '', double = '', single = '') =>
					one + double.replace(/\\([^])/g, '$1') + single,
			),
		);
		at += word.length;
	}
	return found;
}

/** Options as in a command line. Only ports, plain flags and names of variables show. */
function options(text: string, depth = 0): string {
	// Options in options in options are nobody's command line.
	if (depth > 3) return HIDDEN;
	const shown: string[] = [];
	const parts = words(text);
	for (let at = 0; at < parts.length; at++) {
		const part = parts[at] ?? '';
		// The value is in the same word, as in -eA=1 and --env=A=1, or in the next one.
		const [, option = '', joined = ''] =
			/^(-e|-p|--env|--publish|--disk)(?:=?([^]+))?$/.exec(part) ?? [];
		if (!option) {
			shown.push(FLAGS.includes(part) ? part : HIDDEN);
			continue;
		}
		const value = joined || (parts[++at] ?? '');
		const [, name = ''] = /^([^=]*)=/.exec(value) ?? [];
		if (option === '-p' || option === '--publish')
			shown.push(`${option} ${PORT.test(value) ? value : HIDDEN}`);
		else if (option === '--disk')
			shown.push(`${option} ${/^\d+$/.test(value) ? value : HIDDEN}`);
		// The options of the container inside the options of the worker.
		else if (/^-[ep]/.test(value))
			shown.push(`${option} '${options(value, depth + 1)}'`);
		else shown.push(`${option} ${NAME.test(name) ? `${name}=` : ''}${HIDDEN}`);
	}
	return shown
		.filter((one, at) => one !== HIDDEN || shown[at - 1] !== HIDDEN)
		.join(' ');
}

/** Any reply: only the named fields change. */
// Replies have passed no schema yet.
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => {
			if (!inner) return [name, inner];
			// Each of these opens an endpoint or the notebook of an instance.
			if (/(^|_)api_key$/.test(name) || name === 'jupyter_token')
				return [name, HIDDEN];
			// The mark Vast.ai uses itself: sent back, it keeps the saved password.
			if (name === 'docker_login_pass') return [name, '********'];
			// Names and ports stay readable; values are often tokens.
			if (name === 'extra_env')
				return [name, Array.isArray(inner) ? inner.map(noValue) : HIDDEN];
			if (name === 'env' || name === 'launch_args')
				return [name, typeof inner === 'string' ? options(inner) : HIDDEN];
			// The path of such an address is often the only thing that protects it.
			if (name === 'webhook_url')
				return [
					name,
					String(inner).replace(
						/^(https?:\/\/)(?:[^/@]*@)?([^/?#]+).*$/,
						`$1$2/${HIDDEN}`,
					),
				];
			return [name, shown(inner)];
		}),
	);
}

// The reply is checked by the operation's output schema after this returns.
function closed(id: Id, reply: unknown): unknown {
	const value = shown(reply);
	if (id === 'envVars.list') {
		const { secrets, ...rest } = Object(value);
		// Not a list of names: the output schema refuses it.
		if (!secrets || typeof secrets !== 'object' || Array.isArray(secrets))
			return value;
		return {
			...rest,
			secrets: Object.fromEntries(
				Object.keys(secrets).map((name) => [name, HIDDEN]),
			),
		};
	}
	// One deployment of a reply that has passed no schema yet.
	const noEnv = (one: unknown) =>
		Object(one).env ? { ...Object(one), env: HIDDEN } : one;
	if (id === 'deployments.get') {
		const { deployment, ...rest } = Object(value);
		return { ...rest, deployment: noEnv(deployment) };
	}
	if (id === 'deployments.list') {
		const { deployments, ...rest } = Object(value);
		return {
			...rest,
			deployments: Array.isArray(deployments)
				? deployments.map(noEnv)
				: deployments,
		};
	}
	return value;
}

/** One call with this key. The webhook setup uses routes that are no operations. */
export function call(resolved: string, id: string, route: Route, args: Loose) {
	const { key } = JSON.parse(resolved);
	return run(
		id,
		route,
		{
			base: '',
			headers: { Authorization: `Bearer ${key}` },
			query: id === 'machines.list' ? { owner: 'me' } : undefined,
			secrets: [key],
		},
		args,
		problem,
	);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const reply = await call(resolved, id, routes[id], prepare(id, args));
	// The serverless engine reports an unknown ID with a good status.
	if (typeof Object(reply).error_msg === 'string')
		throw new Error(
			`Vast.ai ${id}: there is no such record, or this key cannot see it.`,
		);
	// Some answers are one sentence, with or without the quotes of JSON.
	if (typeof reply === 'string') return reply.replace(/^"(.*)"$/s, '$1');
	return closed(id, reply);
}
