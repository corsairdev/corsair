import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { reasons } from './reasons';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
type Failure = { index?: number; code: number; reason: string; ref?: string };
const MAX_REPLY = 32 * 1024 * 1024;

const isRecord = (value: Unchecked): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/** Toodledo reports trouble as {"errorCode":605,"errorDesc":"…"}, alone or inside a list. */
function failure(value: Unchecked): Failure | undefined {
	if (!isRecord(value) || !Number.isInteger(Number(value.errorCode ?? NaN)))
		return;
	const code = Number(value.errorCode);
	return {
		code,
		// Its own list of reasons. The text in the answer could repeat what was sent.
		reason: reasons[code] ?? 'Request refused',
		...(value.ref === undefined ? {} : { ref: String(value.ref) }),
	};
}

// Dates count as noon GMT in Toodledo.
const DATE = /^\d{4}-\d\d-\d\d$/;
function plain(value: Unchecked): Unchecked {
	if (typeof value === 'boolean') return value ? 1 : 0;
	if (typeof value === 'string' && DATE.test(value))
		return Date.parse(value + 'T12:00:00Z') / 1000;
	return value;
}
const DATED = ['startdate', 'duedate', 'completed'];
/** Yes and no are 1 and 0. Only date fields turn a date into a number, so text stays as it is. */
const encode = (record: Fields) =>
	Object.fromEntries(
		Object.entries(record)
			.filter(([, value]) => value !== undefined)
			.map(([name, value]) => [
				name,
				typeof value === 'boolean' || DATED.includes(name)
					? plain(value)
					: value,
			]),
	);

async function readBody(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > MAX_REPLY) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

function retryAfter(headers: Headers) {
	const value = headers.get('retry-after');
	return value && /^\d+$/.test(value) ? Number(value) * 1000 : undefined;
}

export async function send(
	key: string,
	id: Id,
	args: Fields,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('toodledo', 'access_token');
	const route: Route = routes[id];
	// Every call can be a POST, which keeps the token out of the address.
	const form = new URLSearchParams({ access_token: key });
	for (const [name, value] of Object.entries(encode(args)))
		if (name === route.records && Array.isArray(value))
			form.set(
				name,
				JSON.stringify(value.map((v) => (isRecord(v) ? encode(v) : v))),
			);
		else form.set(name, Array.isArray(value) ? value.join(',') : String(value));
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	let text: string | undefined;
	try {
		response = await fetch('https://api.toodledo.com/3' + route.path, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
				'User-Agent': 'Corsair-Toodledo/0.1',
			},
			body: form.toString(),
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		text = await readBody(response);
	} catch {
		throw new Error('Toodledo ' + id + ' connection failed.' + warning);
	}
	if (text === undefined)
		throw new Error(
			'Toodledo ' +
				id +
				' reply is over 32 MB.' +
				(warning || ' Ask for fewer with num.'),
		);
	let value: Unchecked = null;
	let malformed = false;
	try {
		if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const failed =
		failure(value) ??
		(Array.isArray(value) && route.shape !== 'batch'
			? failure(value[0])
			: undefined);
	if (!response.ok || failed) {
		// Some refusals come with status 200, so the code decides.
		const status = response.ok
			? ({ 1: 401, 2: 401, 3: 429, 4: 503 }[failed!.code] ?? 400)
			: response.status;
		throw new ApiError(
			{ method: 'POST', url: id },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { code: failed?.code },
			},
			'Toodledo ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(failed
					? failed.reason + ' (' + failed.code + ')'
					: status >= 500
						? 'Service unavailable'
						: 'Request refused') +
				'.' +
				(status >= 500 && failed?.code !== 4 ? warning : ''),
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			warning
				? // Toodledo also refuses with status 200, so this can be either.
					'Toodledo answered ' +
						id +
						", but its reply couldn't be read. The change may not be saved." +
						warning
				: 'Toodledo ' + id + ' returned an unreadable reply.',
		);
	if (!Array.isArray(value)) return value;
	if (route.shape === 'page') {
		// The first entry counts the records. Outlines, lists and rows leave it out.
		const [first] = value;
		const counts =
			isRecord(first) && 'num' in first && !('id' in first) ? first : undefined;
		const items = counts ? value.slice(1) : value;
		return {
			items,
			count: items.length,
			...(counts ? { total: counts.total } : {}),
		};
	}
	if (route.shape === 'batch') {
		const sent = args[route.records ?? ''];
		// The answers come in the order of the records, so the place finds one without a ref.
		const placed = Array.isArray(sent) && sent.length === value.length;
		const refused = value.flatMap((v, index) => {
			const found = failure(v);
			return found ? [{ ...(placed ? { index } : {}), ...found }] : [];
		});
		if (!value.length)
			throw new Error(
				'Toodledo answered ' + id + ' without saying what was saved.' + warning,
			);
		const done = value.filter((v) => !failure(v));
		// Report what worked together with what did not. Only a batch in which
		// nothing worked is an error.
		if (!done.length && refused.length)
			throw new ApiError(
				{ method: 'POST', url: id },
				{
					status: 400,
					ok: false,
					statusText: 'Refused',
					url: id,
					// Which record failed and why, in Corsair's own words.
					body: { failed: refused },
				},
				'Toodledo ' +
					id +
					' failed. ' +
					refused
						.slice(0, 10)
						.map(
							(f) =>
								(f.index === undefined ? '' : 'Record ' + f.index + ': ') +
								f.reason +
								' (' +
								f.code +
								')',
						)
						.join('. ') +
					(refused.length > 10 ? '. ' + (refused.length - 10) + ' more' : '') +
					'.',
			);
		return { done, failed: refused };
	}
	return route.shape === 'one' ? value[0] : value;
}

type Caller = { key: string; _refreshAuth?: () => Promise<string> };
// A token is good for two hours or 100 calls. Core renews an expired one for
// reads. A refused call never ran, so a used-up or rejected token is renewed
// here and the call is sent once more.
export async function sendAuthorized(ctx: Caller, id: Id, args: Fields) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (!(error instanceof ApiError) || !ctx._refreshAuth) throw error;
		// Only its own code 3 says that the call was refused for this reason.
		const usedUp = error.status === 429 && error.body?.code === 3;
		const rejected = error.status === 401 && routes[id].riskLevel !== 'read';
		if (!usedUp && !rejected) throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}
