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
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key, region } = JSON.parse(saved) as { key: string; region?: string };
	const base = 'https://' + hostOf(region) + '.surveysparrow.com';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	if (id === 'channels.update') await checkMode(saved, args);
	const body = await payload(route, args);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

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
				const status = res.ok ? info.status : res.status;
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
					'SurveySparrow ' +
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
			if (
				id.startsWith('webhooks.') ||
				id === 'auditLogs.listSubscriptions' ||
				id === 'auditLogs.subscribe'
			)
				return maskHooks(data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'SurveySparrow accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'SurveySparrow ' +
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
// SurveySparrow answers a failure with error, message or errors. Only a short code is passed on, since the sentences can quote what was sent.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					error?: string | { code?: string; message?: string };
					errors?: object;
					success?: boolean;
					code?: string | number;
				})
			: undefined;
	const code =
		typeof v?.error === 'string' ? v.error : (v?.error?.code ?? v?.code);
	// A success holds data, so an error beside it belongs to the record.
	const said = v?.error || (v?.errors && Object.keys(v.errors).length > 0);
	return {
		failed: v?.success === false || (Boolean(said) && !('data' in v!)),
		code,
		field: undefined,
		status: 400,
	};
}
const hosts: Record<string, string> = {
	us: 'api',
	eu: 'eu-api',
	uk: 'eu-ln-api',
	ap: 'ap-api',
	sydney: 'ap-sy-app',
	'ap-sy': 'ap-sy-app',
	me: 'me-api',
	ca: 'ca-api',
};
function hostOf(region: string | undefined) {
	const word = (region ?? 'us').trim().toLowerCase();
	const pasted =
		/^https:\/\/((?:[a-z-]+-)?api|ap-sy-app)\.surveysparrow\.com(?:\/.*)?$/.exec(
			word,
		)?.[1];
	const host =
		pasted && (pasted === 'ap-sy-api' || Object.values(hosts).includes(pasted))
			? pasted
			: Object.hasOwn(hosts, word)
				? hosts[word]
				: undefined;
	if (!host)
		throw new Error(
			'The SurveySparrow region is us, eu, uk, ap, sydney, me or ca.',
		);
	return host;
}
// A saved address can carry a password or a token, and headers often do, so those values are masked.
function masked(value: string) {
	// A password, a query value or a part of the path can be a secret, so only the host is shown.
	try {
		const { origin, href } = new URL(value);
		return origin === 'null'
			? '***'
			: href === origin + '/'
				? origin
				: origin + '/***';
	} catch {
		return '***';
	}
}
type Hook = {
	url?: string;
	headers?: { key?: string; value?: string }[] | Record<string, string> | null;
};
function maskHook(hook: Hook | undefined) {
	if (!hook || typeof hook !== 'object') return;
	if (typeof hook.url === 'string') hook.url = masked(hook.url);
	if (Array.isArray(hook.headers))
		for (const h of hook.headers) {
			if (h?.value) h.value = '***';
		}
	else if (hook.headers)
		for (const k of Object.keys(hook.headers)) hook.headers[k] = '***';
}
// The reply is unknown until the schema of its operation has read it.
function maskHooks(data: unknown) {
	const v = data as Hook & { data?: Hook | Hook[]; events?: Hook[] };
	for (const part of [v, v.data, v.events])
		for (const hook of Array.isArray(part) ? part : [part]) maskHook(hook);
	return data;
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

// SurveySparrow takes a missing mode as BLAST, which can send the survey of a recurring channel at once.
async function checkMode(
	saved: string,
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	const body = args.body as { mode?: string; survey_id: number };
	if (body.mode) return;
	const reply = (await send(saved, 'channels.get', {
		id: args.id,
		survey_id: body.survey_id,
	})) as { data?: { type?: string } } | null;
	if (reply?.data?.type !== 'LINK' && reply?.data?.type !== 'OFFLINE')
		throw new Error(
			'SurveySparrow channels.update: send the mode of the channel. Only a link or offline channel has none. Nothing was changed.',
		);
}
async function payload(
	route: (typeof routes)[Id],
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	if ('form' in route) {
		const form = new FormData();
		for (const name of route.form as readonly string[]) {
			const value = args[name];
			if (value == null) continue;
			if (name === 'file' || name === 'attachments')
				for (const item of (Array.isArray(value)
					? value
					: [value]) as FileInput[]) {
					const file = await resolveFileInput(item, {
						maxBytes: 15 * 1024 * 1024,
						httpsOnly: true,
						fallbackName: 'attachment',
					});
					form.append(name, file.file);
				}
			else
				form.append(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
		}
		if ('plus' in route)
			for (const [name, value] of Object.entries(route.plus))
				form.append(name, String(value));
		return form;
	}
	if (args.body === undefined) return undefined;
	// Imported responses stay quiet: each one says that no workflow starts.
	if ('quiet' in route) {
		const { responses, ...rest } = args.body as { responses: object[] };
		return JSON.stringify({
			...rest,
			responses: responses.map((r) => ({ ...r, trigger_workflow: false })),
		});
	}
	return JSON.stringify(
		'fixed' in route ? { ...(args.body as object), ...route.fixed } : args.body,
	);
}
