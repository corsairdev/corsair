import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
const credentials = z.object({
	token: z.string().regex(/^[!-~]+$/),
	shopId: z.string().nullish(),
	userAgent: z
		.string()
		.regex(/^[ -~]+\/[^ ]+ \([ -~]+\)$/)
		.optional(),
});
const caution = ' Check the shop before retrying.';
const media = 'application/vnd.api+json';
// Check the untrusted JSON value before indexing any returned field.
function record(v: unknown): v is Record<string, unknown> {
	return !!v && typeof v === 'object' && !Array.isArray(v);
}
// The product password is a store access credential. Variables and notes belong to the merchant.
// Single and collection documents both need sanitizing before output validation.
function sanitize(result: unknown) {
	if (!record(result)) return result;
	const resources = [
		...(Array.isArray(result.data) ? result.data : [result.data]),
		...(Array.isArray(result.included) ? result.included : []),
	];
	for (const item of resources)
		if (record(item) && item.type === 'products' && record(item.attributes))
			Reflect.deleteProperty(item.attributes, 'password');
	return result;
}
// Shared JSON:API inputs can omit IDs or provide arrays of strings or numbers.
function relationship(type: string, ids: unknown) {
	if (!Array.isArray(ids)) return undefined;
	return { data: ids.map((id) => ({ type, id: String(id) })) };
}
// Each operation has its own validated body and relationship keys.
function content(id: Id, args: Record<string, unknown>) {
	const { resource: type, idKey } = routes[id];
	if (id.endsWith('.reorder')) return relationship(type, args.ids);
	const attributes =
		type === 'app_config' ? { variables: args.variables } : args.attributes;
	const categories = relationship('categories', args.categoryIds);
	const products = relationship('products', args.productIds);
	return {
		data: {
			type,
			...(idKey ? { id: args[idKey] } : {}),
			attributes,
			...(categories || products
				? { relationships: { categories, products } }
				: {}),
		},
	};
}
// Error bodies can be absent or contain vendor-specific JSON.
function failure(id: Id, res: Response, body: unknown) {
	const detail =
		record(body) && Array.isArray(body.errors) ? body.errors[0] : undefined;
	const code =
		record(detail) &&
		typeof detail.code === 'string' &&
		/^[a-z][a-z0-9_-]{0,48}$/i.test(detail.code)
			? detail.code
			: undefined;
	const after = res.headers.get('retry-after');
	const ms =
		after === null
			? NaN
			: /^\d+$/.test(after)
				? Number(after) * 1000
				: Date.parse(after) - Date.now();
	const reason =
		res.status === 401
			? 'Reconnect the shop.'
			: res.status === 403
				? 'Check app permissions and shop plan.'
				: res.status === 429
					? 'Rate limited.'
					: (code ?? 'Check request parameters.');
	return new ApiError(
		{ url: id, method: routes[id].method },
		{
			url: id,
			status: res.status,
			statusText: 'Big Cartel request refused',
			ok: false,
			body: undefined,
		},
		'Big Cartel ' +
			id +
			' (' +
			res.status +
			') ' +
			reason +
			(routes[id].riskLevel !== 'read' && res.status >= 500 ? caution : ''),
		{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
	);
}
export async function send(
	key: z.input<typeof credentials>,
	id: Id,
	// The transport accepts the union of all endpoint-specific field sets.
	args: Record<string, unknown>,
) {
	const auth = credentials.safeParse(key);
	if (!auth.success)
		throw new Error(
			'Invalid Big Cartel token or User-Agent. Include app/version and (contact URL or email).',
		);
	const { token, shopId, userAgent } = auth.data;
	const { path, method } = routes[id];
	if (path.includes('{account-id}') && (!shopId || !/^\d+$/.test(shopId)))
		throw new AuthMissingError('bigcartel', 'shop_id');
	const url = new URL(
		'https://api.bigcartel.com' +
			path.replace(/\{([^}]+)\}/g, (_, name: string) =>
				encodeURIComponent(String(name === 'account-id' ? shopId : args[name])),
			),
	);
	if (record(args.filter))
		for (const [name, value] of Object.entries(args.filter))
			if (value !== undefined)
				url.searchParams.set(
					'filter[' + name + ']',
					Array.isArray(value) ? value.join(',') : String(value),
				);
	for (const name of ['search', 'search_type', 'sort', 'offset', 'limit'])
		if (args[name] !== undefined)
			url.searchParams.set(
				['limit', 'offset'].includes(name) ? 'page[' + name + ']' : name,
				String(args[name]),
			);
	const change = method !== 'GET';
	const body =
		method === 'POST' || method === 'PATCH'
			? JSON.stringify(content(id, args))
			: undefined;
	const res = await fetch(url.toString(), {
		method,
		headers: {
			Accept: media,
			'User-Agent':
				userAgent ??
				'Corsair/1.0 (https://github.com/corsairdev/corsair/issues)',
			Authorization: 'Bearer ' + token,
			...(body ? { 'Content-Type': media } : {}),
		},
		body,
		signal: AbortSignal.timeout(30000),
		redirect: 'manual',
	}).catch(() => {
		throw new Error(
			'Big Cartel connection interrupted.' + (change ? caution : ''),
		);
	});
	const raw = await res.text().catch(() => {
		throw new Error(
			'Incomplete Big Cartel response.' + (change ? caution : ''),
		);
	});
	if (!raw.trim() && change && res.ok) {
		const location = res.headers.get('location');
		const resource = location
			?.split(/[?#]/)[0]
			?.split('/')
			.filter(Boolean)
			.pop();
		return res.status === 201 && resource
			? { data: { id: resource, type: routes[id].resource } }
			: null;
	}
	// A response has no trusted shape before parsing by the operation schema.
	let value: unknown;
	try {
		value = JSON.parse(raw);
	} catch {
		if (!res.ok) throw failure(id, res, null);
		throw new Error('Invalid Big Cartel response.' + (change ? caution : ''));
	}
	if (!res.ok) throw failure(id, res, value);
	return sanitize(value);
}
