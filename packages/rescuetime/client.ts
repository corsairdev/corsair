import { ApiError } from 'corsair/http';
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
	if ('kind' in args)
		target = target.replace(
			'offline_' + String(args.kind),
			'offline_' + offlineKind(args) + 's',
		);
	const { key } = JSON.parse(saved) as { key: string };
	const base = 'https://www.rescuetime.com';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	if ('json' in route) url.searchParams.append('format', 'json');
	if ('op' in route) url.searchParams.append('op', route.op);
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	// An option that decides how far a call goes is fixed by the operation, never by its input.
	const { kind: _kind, id: _id, ...given } = args;
	const sent =
		'offline' in route
			? { ['labeled_time_offline_' + offlineKind(args)]: given }
			: 'fixed' in route &&
					(args.body !== undefined || Object.keys(route.fixed).length)
				? { ...(args.body as object | undefined), ...route.fixed }
				: args.body;
	// The Resource API wants a JSON body on every POST, even when there is nothing to say.
	if (id === 'alerts.update') await checkAlert(saved, args);
	const body =
		sent !== undefined
			? JSON.stringify(sent)
			: method === 'POST' && route.path.startsWith('/api/resource/')
				? '{}'
				: undefined;
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

		if (body !== undefined) headers.set('Content-Type', 'application/json');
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
					'RescueTime ' +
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
			if (id.startsWith('devices.')) return withoutPushTokens(data);
			if (
				/^(?:extraWork|offlineTime|projectTimes)\./.test(id) &&
				data &&
				typeof data === 'object'
			)
				return Array.isArray(data) ? data.map(plainKey) : plainKey(data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'RescueTime accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'RescueTime ' +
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
// The two RescueTime APIs answer failures as {success:false}, {error,message} or {error,messages}. Their sentences can quote what was sent, so only a short code is passed on.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					success?: boolean;
					error?: string | boolean;
					errors?: object;
					messages?: string;
				})
			: undefined;
	const error =
		typeof v?.error === 'string'
			? v.error.replace(/^#\s*/, '').trim().replace(/ /g, '_').toLowerCase()
			: undefined;
	// The older API answers a wrong key with 400 and this text.
	return {
		failed:
			v?.success === false ||
			Boolean(v?.error) ||
			Boolean(v?.errors && Object.keys(v.errors).length),
		badKey: error === 'key_not_found',
		code: error,
		field: undefined,
		status: 400,
	};
}
// A device record can hold tokens that push to the phone.
function withoutPushTokens(data: unknown): unknown {
	if (Array.isArray(data)) return data.map(withoutPushTokens);
	if (!data || typeof data !== 'object') return data;
	return Object.fromEntries(
		Object.entries(data)
			.filter(([k]) => !/push.*token/i.test(k))
			.map(([k, v]) => [k, withoutPushTokens(v)]),
	);
}
// A list shows the key of an entry as it is, but RescueTime says a single record has it encoded.
// The name in the record tells which one this is, so nothing is guessed, and the key that comes back always fits the next call.
type Entry = { id?: string | number; name?: string };
function plainKey<T extends Entry>(entry: T): T {
	const { id, name } = entry;
	if (
		typeof id !== 'string' ||
		typeof name !== 'string' ||
		id.endsWith(',' + name)
	)
		return entry;
	for (const text of [id, id.replace(/\+/g, ' ')])
		try {
			const plain = decodeURIComponent(text);
			if (plain.endsWith(',' + name)) return { ...entry, id: plain };
		} catch {}
	return entry;
}
// Lowering the limit of an alert that blocks or emails makes it do so sooner, which needs the approval of alerts.updateBlocking.
type Alert = {
	id?: string | number;
	is_blocking?: number;
	via_email?: boolean;
	amount?: number;
	taxonomy_id?: number;
	taxon_id?: number;
	schedule_id?: number;
};
async function checkAlert(
	saved: string,
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	const { alert } = args.body as { alert: Alert };
	if (
		[alert.amount, alert.taxonomy_id, alert.taxon_id, alert.schedule_id].every(
			(v) => v === undefined,
		)
	)
		return;
	const alerts = (await send(saved, 'alerts.list', {})) as Alert[];
	const now = Array.isArray(alerts)
		? alerts.find((a) => String(a.id) === String(args.id))
		: undefined;
	if (!now)
		throw new Error(
			'RescueTime alerts.update: this alert is not in alerts.list, so it could not be checked. Nothing was changed.',
		);
	if (
		(now.is_blocking && alert.is_blocking !== 0) ||
		(now.via_email && alert.via_email !== false)
	)
		throw new Error(
			'RescueTime alerts.update: this alert blocks or sends email, so use alerts.updateBlocking. Nothing was changed.',
		);
}
const offlineKinds = {
	focus: 'focus_work',
	meeting: 'meeting',
	other: 'other_work',
} as const;
// Each operation has checked its own input before it gets here, so the field is read by name.
function offlineKind(
	// Every operation has its own fields, and its schema has checked them. This shared code knows them by name only.
	args: Record<string, unknown>,
) {
	return offlineKinds[args.kind as keyof typeof offlineKinds];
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
