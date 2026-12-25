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
/** One variable: ['HF_TOKEN', '…'], or a port as ['-p 80:80', '1'] or '-p 80:80'. */
function noValue(one: unknown): unknown {
	if (Array.isArray(one))
		return String(one[0]).startsWith('-') ? one : [one[0], HIDDEN];
	return /^-p /.test(String(one)) ? one : HIDDEN;
}

const PART = /(?:\\.|"(?:\\.|[^"\\])*"|'[^']*'|[^\s"'\\])+|["'\\][^]*/g;
const SECRET = /^(--?[\w-]*(?:login|token|pass|secret|key)[\w-]*)(=|$)/i;
/** Options as in a command line: names and ports stay, values and sign-ins go. */
function options(text: string): string {
	let hide = false;
	return text.replace(PART, (part) => {
		if (hide) {
			hide = false;
			return HIDDEN;
		}
		// A quote that never closes can hold anything.
		if (/^["'\\]/.test(part) && !/^(["'])[^]*\1$/.test(part)) return HIDDEN;
		const option = SECRET.exec(part);
		if (option) {
			hide = !option[2];
			return hide ? part : `${option[1]}=${HIDDEN}`;
		}
		const named = /^((?:--env=|-e)?["']?[A-Za-z_][\w.-]*)=/.exec(part);
		if (named) return `${named[1]!.replace(/["']/, '')}=${HIDDEN}`;
		// The options of the container inside the options of the worker.
		const inner = /^(--env=)?(["'])([^]*)\2$/.exec(part);
		return inner
			? `${inner[1] ?? ''}${inner[2]}${options(inner[3]!)}${inner[2]}`
			: part;
	});
}

/** Any reply: only the named fields change. */
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => {
			if (!inner) return [name, inner];
			// Each of these opens an endpoint or the notebook of an instance.
			if (name === 'api_key' || name === 'jupyter_token') return [name, HIDDEN];
			// The mark Vast.ai uses itself: sent back, it keeps the saved password.
			if (name === 'docker_login_pass') return [name, '********'];
			// Names and ports stay readable; values are often tokens.
			if (name === 'extra_env')
				return [name, Array.isArray(inner) ? inner.map(noValue) : HIDDEN];
			if (
				(name === 'env' || name === 'launch_args') &&
				typeof inner === 'string'
			)
				return [name, options(inner)];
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

function closed(id: Id, reply: unknown): unknown {
	const value = shown(reply);
	if (id === 'envVars.list') {
		const { secrets, ...rest } = Object(value);
		return {
			...rest,
			secrets: Object.fromEntries(
				Object.keys(Object(secrets)).map((name) => [name, HIDDEN]),
			),
		};
	}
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
