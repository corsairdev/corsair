import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	let target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	// Some analytics cover the whole workspace when no account is named.
	if (
		route.path.startsWith('/analytics/{account_id}') &&
		args.account_id === undefined
	)
		target = route.path.replace('/{account_id}', '');
	const { key, workspaceId } = JSON.parse(saved) as {
		key: string;
		workspaceId?: string;
	};
	const base = 'https://app.publer.com/api/v1';
	const workspace =
		args.workspace_id ??
		(id.startsWith('users.') ||
		id === 'workspaces.list' ||
		id === 'workspaces.get'
			? undefined
			: workspaceId);
	if (
		workspace === undefined &&
		!id.startsWith('users.') &&
		!id.startsWith('workspaces.')
	)
		throw new Error(
			'Name a workspace: pass workspace_id, or save one with the connection. workspaces.list shows the IDs.',
		);
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		if (Array.isArray(value)) {
			for (const item of value)
				url.searchParams.append(name + '[]', String(item));
		} else url.searchParams.append(name, String(value));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body = await payload(route, args);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer-API ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});
		if (workspace !== undefined)
			headers.set('Publer-Workspace-Id', String(workspace));
		if (typeof body === 'string')
			headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : info.badKey ? 401 : res.status;
				const secrets = [key, authorization, authorization.split(' ').at(-1)];
				// Error bodies vary: a code can be text, a number or missing.
				const word = (value: unknown) => {
					const text = String(value ?? '');
					return /^[A-Za-z0-9_.:[\]-]{1,96}$/.test(text) &&
						!secrets.includes(text)
						? text
						: '';
				};
				const code = word(info.code);
				const field = word(info.field);
				const detail = [code, field && 'field ' + field]
					.filter(Boolean)
					.join(', ');
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							402: 'payment required',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							413: 'request too large',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'Publer ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						'',
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();
			if ('noReply' in route) {
				// The vendor documents no reply here. Blank, true or a record without an error is a finished change; false, 0 or a word isn't.
				const said =
					data && typeof data === 'object'
						? (data as {
								error?: object | string | boolean;
								errors?: object;
								success?: boolean;
							})
						: undefined;
				const failed =
					said &&
					(said.error ||
						said.success === false ||
						(Array.isArray(said.errors) ? said.errors.length : said.errors));
				if (failed || (!said && data !== true && data !== null)) {
					accepted = false;
					throw new Error();
				}
				return null;
			}

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Publer accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Publer ' +
					id +
					(e instanceof Error && e.message === 'Response too large'
						? ' response too large.'
						: ' request failed or response unreadable.') +
					warning,
			);
		}
	};
	return run();
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}
// Publer answers {errors:[sentence]}, or {error:sentence} for its rate limit. The sentences can quote a post, so only their kind is passed on.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as { errors?: string[]; error?: string; code?: string })
			: undefined;
	const said = [...(Array.isArray(v?.errors) ? v.errors : []), v?.error]
		.filter((t) => typeof t === 'string')
		.join(' ');
	const code =
		v?.code ??
		(/upgrade to business/i.test(said)
			? 'business_plan_needed'
			: /not granted or revoked/i.test(said)
				? 'key_scope_missing'
				: /workspace/i.test(said)
					? 'check_the_workspace'
					: /backdated|future date/i.test(said)
						? 'time_is_past'
						: /type is not valid/i.test(said)
							? 'post_type_not_valid'
							: undefined);
	// A wrong key gets a 403 with this sentence, a missing scope a 403 with another one.
	return {
		failed: Boolean(said),
		badKey: /^invalid api key/i.test(said),
		code,
		field: undefined,
		status: 400,
	};
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Posts go out in one bulk envelope, and its state decides what happens to them.
async function payload(
	route: (typeof routes)[Id],
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	if ('bulk' in route)
		return JSON.stringify({ bulk: { state: route.bulk, posts: args.posts } });
	if ('ideas' in route)
		return JSON.stringify({
			bulk: {
				state: 'draft_' + String(args.visibility),
				posts: (args.ideas as object[]).map((idea) => ({
					networks: { default: idea },
				})),
			},
		});
	if ('form' in route) {
		const form = new FormData();
		for (const name of route.form as readonly string[]) {
			const value = args[name];
			if (value === undefined) continue;
			if (name === 'file') {
				const file = await resolveFileInput(value as FileInput, {
					maxBytes: 200 * 1024 * 1024,
					httpsOnly: true,
					fallbackName: 'upload',
				});
				form.append('file', file.file);
			} else form.append(name, String(value));
		}
		return form;
	}
	// The reference shows the new time at the top of the body, the guide inside post. Publer reads the one it knows.
	if ('both' in route)
		return JSON.stringify({ ...(args.body as object), post: args.body });
	return args.body === undefined ? undefined : JSON.stringify(args.body);
}
