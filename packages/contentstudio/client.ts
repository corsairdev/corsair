import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MAX_REPLY = 32 * 1024 * 1024;

export function retryAfter(headers: Headers) {
	const value = headers.get('retry-after');
	if (!value) return;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Only a short fixed code goes into an error. Messages can repeat customer data.
function shortCode(value: Unchecked, key: string) {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value)) &&
		!String(value).includes(key)
		? ' (' + value + ')'
		: '';
}
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The account or its granted access does not allow this',
	404: 'Not found',
	409: 'Conflicts with the current record',
	422: 'Check the supplied values',
	429: 'Rate limit reached',
};

// The error body is untrusted JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object') return;
	if ('error' in value) {
		if (value.error && typeof value.error === 'object')
			return 'code' in value.error ? value.error.code : undefined;
		return value.error;
	}
	if ('error_code' in value) return value.error_code;
	return 'code' in value ? value.code : undefined;
}

// Which fields were refused. Their names come from the reference. The messages
// beside them can repeat customer data, so they stay out.
function refusedFields(value: Unchecked) {
	if (!value || typeof value !== 'object') return '';
	const inner = 'error' in value ? value.error : undefined;
	const all: Record<string, Unchecked> = {
		...value,
		...(inner && typeof inner === 'object' ? inner : {}),
	};
	const names = ['field_errors', 'fields', 'validation_result', 'errors']
		.map((name) => all[name])
		.filter(
			(group) => group && typeof group === 'object' && !Array.isArray(group),
		)
		// The filter above leaves objects only, which TypeScript can't carry over.
		.flatMap((group) => Object.keys(group as object))
		.filter((name) => /^[\w.]{1,80}$/.test(name));
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[/API_CREDIT_LIMIT_EXCEEDED/, 'The API requests of this month are used up'],
	[/API_ACCESS_NOT_ALLOWED/, 'The plan does not include the API'],
	[
		/WORKSPACE_(ACCESS_DENIED|LOCKED|INVITATION_PENDING)/,
		'This key cannot use the workspace',
	],
	[
		/REQUIRES_\w*(DELETE|REMOVAL)\w*/,
		'Something still uses this. Look at what would be lost, then confirm it in the request',
	],
	[
		/AUTOMATION_LOCKED/,
		'The automation is running now. Try again when it has finished',
	],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('status' in value && value.status === false) return true;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
// Every reply to a change that ContentStudio documents has the status true. Where it
// documents none, a blank answer is fine too. A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route) {
	// Anything but an object goes on to the schema of the reply.
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return true;
	if ('status' in value) return value.status === true;
	return Boolean(route.mayBeEmpty) && !Object.keys(value).length;
}
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

// Takes one documented credential out of a reply, through any lists on the way.
function drop(node: object, [head, ...rest]: string[]): void {
	if (!head) return;
	if (!rest.length) {
		Reflect.deleteProperty(node, head);
		return;
	}
	const children =
		head === '*' ? Object.values(node) : [Reflect.get(node, head)];
	for (const child of children)
		if (child && typeof child === 'object') drop(child, rest);
}

// A webhook address can hold a key in its login, path or query.
function maskUrl(value: Unchecked) {
	if (typeof value !== 'string' || !value) return value;
	try {
		const url = new URL(value);
		const bare = !url.username && !url.password && !url.search && !url.hash;
		return bare && url.pathname === '/' ? url.origin : url.origin + '/***';
	} catch {
		return '***';
	}
}
function mask(node: object, [head, ...rest]: string[]): void {
	if (!head) return;
	const names = head === '*' ? Object.keys(node) : [head];
	for (const name of names) {
		const child = Reflect.get(node, name);
		if (!rest.length) {
			if (child !== undefined) Reflect.set(node, name, maskUrl(child));
		} else if (child && typeof child === 'object') mask(child, rest);
	}
}

function toForm(fields: Unchecked) {
	const form = new FormData();
	// The body of these routes is an object of plain values and lists, checked by its schema.
	for (const [name, value] of Object.entries((fields ?? {}) as object))
		if (Array.isArray(value))
			for (const item of value) form.append(name + '[]', String(item));
		else if (value !== undefined) form.append(name, String(value));
	return form;
}
async function readBody(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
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
	return Buffer.concat(chunks);
}

export async function send(
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('contentstudio', 'api_key');
	const url = new URL(
		(route.host ?? 'https://api.contentstudio.io') +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (field === route.spread) {
			for (const [key, item] of Object.entries(value as object))
				url.searchParams.append(key, String(item));
			continue;
		}
		if (route.quoted?.includes(field)) {
			url.searchParams.set(name, '"' + String(value) + '"');
			continue;
		}
		if (route.json?.includes(field))
			url.searchParams.set(name, JSON.stringify(value));
		else if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv' || route.csv?.includes(field))
			url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	const headers = new Headers({
		'X-API-Key': key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Contentstudio/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else if (route.form) body = toForm(args.body);
	else {
		const content = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		if (content !== undefined) body = JSON.stringify(content);
		if (route.method !== 'GET') headers.set('Content-Type', 'application/json');
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(route.timeout ?? 60_000),
		});
	} catch {
		throw new Error('ContentStudio ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('ContentStudio ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'ContentStudio ' +
					id +
					' reply is over 32 MB, which is more than this can read.' +
					warning,
			);
		bytes = Buffer.alloc(0);
	}
	const text = route.binary && response.ok ? '' : bytes.toString('utf8');
	let value: Unchecked = null;
	let malformed = false;
	try {
		if (route.binary && response.ok) {
			if (!bytes.length) throw new Error('empty');
			value = {
				contentType:
					response.headers.get('content-type') ?? 'application/octet-stream',
				size: bytes.length,
				base64: bytes.toString('base64'),
			};
		} else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	// 207 has a result for each account or item. Some are done, whatever its status says.
	const mixed = response.status === 207 && value !== null;
	const refused = response.ok && !mixed && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused ? innerStatus(value) : response.status;
		// On a route that sends, 409 also stands for a delivery nobody is sure of.
		const unsure = status === 409 && Boolean(route.headers);
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'ContentStudio ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(hint(value) ??
					(unsure ? 'This may have been delivered already' : undefined) ??
					reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				refusedFields(value) +
				'.' +
				(status >= 500 || status === 408 || unsure ? warning : ''),
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'ContentStudio ' + id + ' returned an unreadable reply.'
				: 'ContentStudio accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !mixed && !saysDone(value, route))
		throw new Error(
			'ContentStudio answered ' +
				id +
				' in a way it does not document.' +
				warning,
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
	return value;
}

type Caller = { key: string };
// IDs come back as text or as numbers.
const accountId = z.union([z.string(), z.number()]).transform(String);
const accountPage = z.looseObject({
	data: z.array(z.looseObject({ id: accountId, platform: z.string() })),
	last_page: z.coerce.number().int().nullish(),
});
const categoryReply = z.looseObject({
	data: z.looseObject({ accounts: z.array(z.json()).nullish() }),
});
const videoPost = z.looseObject({
	accounts: z.array(z.union([z.string(), z.number()])).nullish(),
	content_category_id: z.union([z.string(), z.number()]).nullish(),
	scheduling: z.looseObject({ publish_type: z.string() }),
	youtube_options: z.json().optional(),
	tiktok_options: z.json().optional(),
});
// ContentStudio does not say who sees a video when nobody chose. Accounts are only
// numbers here, so this looks up which of them are on YouTube or TikTok.
async function checkVideos(ctx: Caller, id: Id, args: Fields) {
	const post = videoPost.parse(args.body);
	const open = (['youtube', 'tiktok'] as const).filter(
		(name) => post[(name + '_options') as 'youtube_options'] === undefined,
	);
	if (post.scheduling.publish_type === 'draft' || !open.length) return;
	const { workspace_id } = args;
	const chosen = new Set((post.accounts ?? []).map(String));
	if (post.content_category_id != null) {
		const found = categoryReply.parse(
			await sendAuthorized(ctx, 'categories.get', {
				workspace_id,
				category_id: post.content_category_id,
			}),
		);
		// The list holds IDs, or records with an ID.
		for (const account of found.data.accounts ?? [])
			chosen.add(
				account && typeof account === 'object' && !Array.isArray(account)
					? String(account.id ?? account._id)
					: String(account),
			);
	}
	for (let page = 1, last = 1; page <= last; page++) {
		const list = accountPage.parse(
			await sendAuthorized(ctx, 'accounts.list', {
				workspace_id,
				platform: open,
				page,
				per_page: 100,
			}),
		);
		last = list.last_page ?? 1;
		const video = list.data.find((a) => chosen.has(a.id));
		if (video)
			throw new Error(
				'Invalid ContentStudio ' +
					id +
					' input at body.' +
					(video.platform === 'tiktok'
						? 'tiktok_options.privacy_level'
						: 'youtube_options.privacy_status') +
					'. Say who can see the video. Nothing was posted.',
			);
	}
}
const reviewed = z.looseObject({
	approval: z.json().optional(),
	approval_workflow: z
		.looseObject({ workflow_id: accountId.optional() })
		.optional(),
});
const workflowReply = z.looseObject({
	data: z.looseObject({
		is_draft: z.boolean(),
		levels: z
			.array(z.looseObject({ members: z.array(z.json()).min(1) }))
			.min(1),
	}),
});
// ContentStudio saves a post also when its workflow can't be attached, and the post
// could go out without the review.
async function checkReview(ctx: Caller, id: Id, args: Fields) {
	const { approval, approval_workflow } = reviewed.parse(args.body);
	const workflow_id = approval_workflow?.workflow_id;
	if (workflow_id !== undefined) {
		const { workspace_id } = args;
		const found = workflowReply.safeParse(
			await sendAuthorized(ctx, 'approvalWorkflows.get', {
				workspace_id,
				workflow_id,
			}),
		);
		if (!found.success || found.data.data.is_draft)
			throw new Error(
				'Invalid ContentStudio ' +
					id +
					' input at body.approval_workflow.workflow_id. This workflow is a draft or has nobody who can approve. Nothing was posted.',
			);
	}
	return approval !== undefined || workflow_id !== undefined;
}
const savedPost = z.looseObject({
	data: z.looseObject({
		id: accountId.nullish(),
		warning: z.string().nullish(),
	}),
});
export async function sendAuthorized(
	ctx: Caller,
	id: Id,
	args: Fields,
	// The reply depends on the operation, which checks it.
): Promise<Unchecked> {
	if (id !== 'posts.create' && id !== 'posts.update')
		return send(ctx.key, id, args, routes[id]);
	const review = await checkReview(ctx, id, args);
	await checkVideos(ctx, id, args);
	const reply = await send(ctx.key, id, args, routes[id]);
	const post = savedPost.safeParse(reply).data?.data;
	if (review && post?.warning)
		throw new Error(
			'ContentStudio accepted ' +
				id +
				(/^[\w-]{1,64}$/.test(post.id ?? '') ? ' as post ' + post.id : '') +
				', but with a warning: the review was perhaps not attached, and the post can go out without it. Read the post with posts.get and send the review with posts.update. Check the outcome before retrying.',
		);
	return reply;
}
