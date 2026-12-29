// A reply may be a primitive, a resource or a collection. Only follow documented resource relations.
function clean(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(clean);
	if (!value || typeof value !== 'object') return value;
	// Related record types have distinct schemas. Narrow only fields that need credential handling.
	const row = { ...value } as Record<string, unknown>;
	for (const k of ['auth_token', 'access_code', 'security_key'])
		Reflect.deleteProperty(row, k);
	if (typeof row.webhook_url === 'string') {
		try {
			const u = new URL(row.webhook_url);
			if (u.password) {
				u.password = '***';
				row.webhook_url = u.href;
			}
		} catch {
			Reflect.deleteProperty(row, 'webhook_url');
		}
	}
	for (const k of [
		'role_attributes',
		'roles',
		'role',
		'users',
		'accounts',
		'players',
		'videos',
		'chapters_attributes',
		'video_attributes',
		'organization',
		'organizations',
		'player',
		'video',
		'chapters',
		'teams',
	])
		if (Object.hasOwn(row, k)) row[k] = clean(row[k]);
	return row;
}

// Each operation validates the arguments before the client encodes path and query parameters.
import type { Call } from './endpoints/operation';
import { failure, read, send } from './transport';

function segment(v: string) {
	if (!v || v === '.' || v === '..' || /[\/\\\u0000-\u001f\u007f]/.test(v))
		throw new Error('Invalid Vidyard path segment');
	return encodeURIComponent(v);
}
export async function request(key: string, c: Call) {
	if (!key || /[^!-~]/.test(key)) throw new Error('Invalid Vidyard credential');
	const args = { ...c.args };
	const route = c.path.replace(/:(\w+)/g, (_, field: string) => {
		const v = String(args[field]);
		Reflect.deleteProperty(args, field);
		return segment(v);
	});
	const url = new URL('https://api.vidyard.com/dashboard/v1' + route);
	const headers = new Headers({ accept: 'application/json' });
	let body: RequestInit['body'];
	url.searchParams.set('auth_token', key);

	if (c.id === 'videos.editDetails') args.sync = false;
	if (c.method === 'GET' || c.method === 'DELETE') {
		for (const [k, v] of Object.entries(args)) {
			if (Array.isArray(v)) {
				for (const value of v) url.searchParams.append(k + '[]', String(value));
			} else if (v !== undefined) url.searchParams.set(k, String(v));
		}
	} else if (Object.keys(args).length) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(
			c.mode === 'array'
				? args.players
				: c.id === 'thumbnails.select'
					? args.thumbnails
					: args,
		);
	}

	const r = await send(c, url, headers, body);

	if (r.status === 302) {
		await r.body?.cancel().catch(() => {});
		return { status: 'complete' };
	}
	const text = await read(c, r);
	if (typeof text !== 'string') throw failure(c, r);
	if (!text && c.method !== 'GET') return null;
	// The endpoint validates the resource-specific JSON after credential fields are removed.
	let result: unknown;
	try {
		result = JSON.parse(text);
	} catch {
		throw failure(c, r);
	}
	return clean(result);
}
