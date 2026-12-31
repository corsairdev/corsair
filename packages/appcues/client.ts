import { ApiError, toFileOutput } from 'corsair/http';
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
	const { key, apiSecret, accountId, region } = JSON.parse(saved) as {
		key: string;
		apiSecret: string;
		accountId: string;
		region?: string;
	};
	if (!/^[\w-]+$/.test(accountId))
		throw new Error('Use the account ID from the Appcues Studio account page.');
	const place = (region ?? 'us')
		.toLowerCase()
		.replace(
			/^https:\/\/api\.(?:(eu)\.)?appcues\.com(?:\/.*)?$/,
			(_, eu?: string) => eu ?? 'us',
		);
	if (place !== 'us' && place !== 'eu')
		throw new Error('The Appcues region is us or eu.');
	const base =
		'https://api.' +
		(place === 'eu' ? 'eu.' : '') +
		'appcues.com/v2/accounts/' +
		accountId;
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
	// Imports are one JSON object per line. Calls without input still send an empty JSON body.
	const lines = 'lines' in route;
	const body = lines
		? (args.rows as Ids[])
				.map((row) => JSON.stringify(textIds(id, row)))
				.join('\n')
		: args.body !== undefined
			? JSON.stringify(textIds(id, args.body as Ids))
			: method === 'POST'
				? ''
				: undefined;
	if (lines && Buffer.byteLength(body!) > 20_000_000)
		throw new Error(
			'Appcues takes up to 20 MB in one import. Split the rows over more calls.',
		);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization =
			'Basic ' + Buffer.from(key + ':' + apiSecret).toString('base64');
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});
		if ('file' in route)
			headers.set('Accept', 'application/zip, application/json');
		if (body !== undefined)
			headers.set(
				'Content-Type',
				lines ? 'application/ndjson' : 'application/json',
			);
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			if ('file' in route && res.ok) {
				const bytes = await readBytes(res);
				// A ZIP starts with PK. Anything else is an error page or an error object.
				if (bytes.subarray(0, 2).toString() !== 'PK') throw new Error();
				return toFileOutput(bytes, 'application/zip', {
					filename: 'screenshots.zip',
				});
			}
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data, id);

			if (!res.ok || info.failed) {
				// Hub tries a pasted key with this read. There, this refusal means a wrong key, account or region.
				const status = res.ok
					? info.status
					: info.refused && id === 'flows.list'
						? 401
						: res.status;
				const secrets = [
					key,
					authorization,
					authorization.split(' ').at(-1),
					apiSecret,
				];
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
					'Appcues ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(status === 401
							? '. Check the API key and secret, the account ID and the region.'
							: ''),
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
			// The secret part of an SDK key is shown once, by the call that creates it.
			if (id.startsWith('sdkKeys.') && id !== 'sdkKeys.create')
				return Array.isArray(data) ? data.map(withoutKey) : withoutKey(data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Appcues accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Appcues ' +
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
// Appcues matches user and group IDs as text, so a number would point at nobody.
// Only the ID fields of each call are listed: every other field of a row is the customer's own and stays as it is.
type Ids = Record<string, string | number | (string | number)[] | undefined>;
const idFields: Partial<Record<Id, readonly string[]>> = {
	'users.requestGdprDeletion': ['users'],
	'users.trackEvent': ['group_id'],
	'segments.addUsers': ['user_ids'],
	'segments.removeUsers': ['user_ids'],
	'groups.addUsers': ['user_ids'],
	'imports.profiles': ['user_id'],
	'imports.groups': ['group_id'],
	'imports.events': ['user_id', 'group_id'],
};
function textIds(id: Id, row: Ids): Ids {
	const ids = (idFields[id] ?? []).filter((k) => row[k] !== undefined);
	return {
		...row,
		...Object.fromEntries(
			ids.map((k) => {
				const v = row[k];
				return [k, Array.isArray(v) ? v.map(String) : String(v)];
			}),
		),
	};
}
// Any field may follow in a later version, so only the key is named.
function withoutKey(item: unknown) {
	if (!item || typeof item != 'object') return item;
	const { key: _, ...rest } = item as { key?: string };
	return rest;
}
// Appcues documents one error object. Its gateway answers a wrong account, region or key with another.
function errorInfo(data: unknown, id: Id) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					error?: true | { code?: number; message?: string };
					status?: number | string;
					title?: string;
				})
			: undefined;
	const refused =
		typeof v?.error === 'object' &&
		v.error?.code === 403 &&
		v.error.message === 'forbidden' &&
		v.status === 'failure';
	// Profiles hold the customer's own properties, which may use these names.
	const failed =
		!id.endsWith('.getProfile') &&
		v?.error === true &&
		typeof v.status === 'number' &&
		v.status >= 400;
	return {
		failed,
		refused,
		code:
			typeof v?.title === 'string'
				? v.title.replace(/ /g, '_').toLowerCase()
				: undefined,
		field: undefined,
		status: Number(v?.status) || 400,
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
	return (await readBytes(response)).toString('utf8');
}
async function readBytes(response: Response) {
	if (!response.body) return Buffer.alloc(0);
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
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
