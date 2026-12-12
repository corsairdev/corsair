import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import {
	MAX_RESPONSE_BYTES,
	responseBytes,
	scrubOutput,
	send,
} from '../client';
import type { SiteleafContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';
type Result = 'json' | 'page' | 'sse';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_]{1,32}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

function pagination(
	response: Response,
	requestPath: string,
): { nextPage?: number; lastPage?: number } {
	const result: { nextPage?: number; lastPage?: number } = {};
	for (const match of (response.headers.get('Link') ?? '').matchAll(
		/<([^>]+)>;\s*rel="(next|last)"/g,
	)) {
		const url = URL.parse(match[1] ?? '');
		if (
			!url ||
			url.origin !== 'https://api.siteleaf.com' ||
			url.pathname !== requestPath ||
			url.username ||
			url.password
		)
			continue;
		const page = Number(url.searchParams.get('page'));
		if (!Number.isSafeInteger(page) || page < 1) continue;
		if (match[2] === 'next') result.nextPage = page;
		if (match[2] === 'last') result.lastPage = page;
	}
	return result;
}

type JobEvent = z.output<typeof jobEvent>;
const jobEvent = z.looseObject({ status: z.string() });
const jobStates = new Set([
	'complete',
	'completed',
	'error',
	'failed',
	'canceled',
	'cancelled',
]);

function eventFrame(frame: string): JobEvent | undefined {
	const data = frame
		.split(/\r?\n/)
		.filter((line) => line.startsWith('data:'))
		.map((line) => line.slice(5))
		.join('\n');
	if (!data) return undefined;
	return jobEvent.parse(JSON.parse(data));
}

async function readEvents(response: Response) {
	if (!response.body) return undefined;
	const reader = response.body.getReader();
	const decoder = new TextDecoder();
	const events: JobEvent[] = [];
	const pending: string[] = [];
	let overlap = '';
	let bytes = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			bytes += value?.byteLength ?? 0;
			if (bytes > MAX_RESPONSE_BYTES)
				throw new Error('Siteleaf response exceeds the 25 MiB limit');
			const text = overlap + decoder.decode(value, { stream: !done });
			let start = 0;
			for (const match of text.matchAll(/\r?\n\r?\n/g)) {
				pending.push(text.slice(start, match.index));
				start = match.index + match[0].length;
				const event = eventFrame(pending.join(''));
				pending.length = 0;
				if (!event) continue;
				events.push(event);
				if (jobStates.has(event.status)) return { events };
			}
			// Keep only the longest possible incomplete separator for the next scan.
			const end = done ? text.length : Math.max(start, text.length - 3);
			if (end > start) pending.push(text.slice(start, end));
			overlap = text.slice(end);
			if (done) {
				const event = eventFrame(pending.join(''));
				if (event) events.push(event);
				return events.length ? { events } : undefined;
			}
		}
	} catch (error) {
		if (events.length) return { events, partial: true };
		throw error;
	} finally {
		void reader.cancel().catch(() => undefined);
	}
}

async function decode(
	response: Response,
	mode: Result,
	path: string,
): Promise<unknown> {
	if (mode === 'sse') return readEvents(response);
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const text = Buffer.from(bytes).toString('utf8');
	if (!text.trim()) return undefined;
	const data: unknown = JSON.parse(text);
	return mode === 'page' ? { data, ...pagination(response, path) } : data;
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (
		input: z.output<Input>,
	) => Request & { file?: z.output<typeof FileInputSchema> },
	mode: Result = 'json',
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		SiteleafContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Siteleaf input for ${id}. ${issueSummary(valid.error)}`,
			);
		const { file, ...request } = wire(valid.data);
		if (file) {
			const resolved = await resolveFileInput(file, {
				maxBytes: MAX_RESPONSE_BYTES,
			});
			const body = new FormData();
			body.set('file', resolved.file);
			request.body = body;
			request.filename = resolved.filename;
		}
		if (mode === 'sse') request.accept = 'text/event-stream';
		const response = await send({ key: ctx.key }, request);
		const colon = ctx.key.indexOf(':');
		const secrets = [
			ctx.key,
			ctx.key.slice(0, colon),
			ctx.key.slice(colon + 1),
			Buffer.from(ctx.key).toString('base64'),
		];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response, mode, request.path);
			data = scrubOutput(decoded, secrets);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Siteleaf response exceeds the 25 MiB limit'
						? error.message
						: 'The Siteleaf response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable) {
			result =
				id === 'sites.publish'
					? { ...accepted, responseVerified: false }
					: accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else {
			throw new Error(
				`Siteleaf ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const jsonObject = z.record(z.string(), z.json());
const defaults = z.array(
	z.strictObject({
		path: z.string().optional(),
		type: z.string().optional(),
		values: jsonObject,
	}),
);
const segment = z
	.string()
	.min(1)
	.regex(/^[a-zA-Z0-9_-]+$/);
const sourceName = z
	.string()
	.max(2048)
	.refine(
		(name) =>
			name
				.split('/')
				.every(
					(part) =>
						part.length > 0 &&
						part !== '.' &&
						part !== '..' &&
						!/[\\\u0000-\u001f]/.test(part),
				),
		'Use a relative source path without empty or traversal segments',
	);
function pathSegments(value: string) {
	return value.split('/').map(encodeURIComponent).join('/');
}

const operations = {
	'sites.list': operation(
		'sites.list',
		'read',
		'List your sites. Pass page and per_page to paginate. Continue with the nextPage value when present.',
		z.strictObject({
			sort: z
				.string()
				.regex(/^[a-z_]+-(?:asc|desc)$/i)
				.optional(),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.looseObject({
					cname: z.string().nullish(),
					created_at: z.string().nullish(),
					defaults: z.array(z.unknown()).nullish(),
					domain: z.string().nullish(),
					id: z.string().nullish(),
					jobs: z.record(z.string(), z.unknown()).nullish(),
					metadata: z.record(z.string(), z.unknown()).nullish(),
					timezone: z.string().nullish(),
					title: z.string().nullish(),
					updated_at: z.string().nullish(),
					user_id: z.string().nullish(),
					version: z.string().nullish(),
				}),
			),
			nextPage: z.number().int().optional(),
			lastPage: z.number().int().optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites`,
			query: { sort: input.sort, page: input.page, per_page: input.per_page },
		}),
		'page',
	),
	'sites.create': operation(
		'sites.create',
		'destructive',
		'Create a site. Creates a new site under the authenticated account.',
		z.strictObject({
			title: z.string(),
			domain: z.string().min(1),
			timezone: z.string().optional(),
			metadata: jsonObject.optional(),
			defaults: defaults.optional(),
			empty: z.boolean().optional(),
		}),
		z.looseObject({
			cname: z.string().nullish(),
			created_at: z.string().nullish(),
			defaults: z.array(z.unknown()).nullish(),
			domain: z.string().nullish(),
			id: z.string(),
			jobs: z
				.looseObject({
					preview: z.record(z.string(), z.unknown()).nullish(),
					publish: z.record(z.string(), z.unknown()).nullish(),
					sync: z.record(z.string(), z.unknown()).nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({ gems: z.array(z.string()).nullish() })
				.nullish(),
			timezone: z.string().nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.string().nullish(),
			version: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/v2/sites`,
			body: {
				title: input.title,
				domain: input.domain,
				timezone: input.timezone,
				metadata: input.metadata,
				defaults: input.defaults,
				empty: input.empty,
			},
		}),
		'json',
	),
	'sites.get': operation(
		'sites.get',
		'read',
		'Get a site.',
		z.strictObject({ site_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({
			cname: z.string().nullish(),
			created_at: z.string().nullish(),
			defaults: z.array(z.unknown()).nullish(),
			domain: z.string().nullish(),
			id: z.string(),
			jobs: z
				.looseObject({
					preview: z.record(z.string(), z.unknown()).nullish(),
					publish: z.record(z.string(), z.unknown()).nullish(),
					sync: z.record(z.string(), z.unknown()).nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({ gems: z.array(z.string()).nullish() })
				.nullish(),
			timezone: z.string().nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.string().nullish(),
			version: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}`,
			errorPath: '/v2/sites/:site_id',
		}),
		'json',
	),
	'sites.update': operation(
		'sites.update',
		'destructive',
		'Update a site.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			title: z.string().optional(),
			domain: z.string().min(1).optional(),
			timezone: z.string().optional(),
			metadata: jsonObject.optional(),
			defaults: defaults.optional(),
		}),
		z.looseObject({
			cname: z.string().nullish(),
			created_at: z.string().nullish(),
			defaults: z.array(z.unknown()).nullish(),
			domain: z.string().nullish(),
			id: z.string(),
			jobs: z
				.looseObject({
					preview: z.record(z.string(), z.unknown()).nullish(),
					publish: z.record(z.string(), z.unknown()).nullish(),
					sync: z.record(z.string(), z.unknown()).nullish(),
				})
				.nullish(),
			metadata: z
				.looseObject({ gems: z.array(z.string()).nullish() })
				.nullish(),
			timezone: z.string().nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
			user_id: z.string().nullish(),
			version: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}`,
			errorPath: '/v2/sites/:site_id',
			body: {
				title: input.title,
				domain: input.domain,
				timezone: input.timezone,
				metadata: input.metadata,
				defaults: input.defaults,
			},
		}),
		'json',
	),
	'sites.delete': operation(
		'sites.delete',
		'destructive',
		'Delete a site. Removes the selected resource.',
		z.strictObject({ site_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({ id: z.string(), deleted: z.boolean() }),
		(input) => ({
			method: 'DELETE',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}`,
			errorPath: '/v2/sites/:site_id',
		}),
		'json',
	),
	'sites.publish': operation(
		'sites.publish',
		'destructive',
		'Publish a site. Starts a publishing job and can make the site public. Use the returned job_id to read status.',
		z.strictObject({ site_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({ job_id: z.string() }),
		(input) => ({
			method: 'POST',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/publish`,
			errorPath: '/v2/sites/:site_id/publish',
		}),
		'json',
	),
	'sites.listTags': operation(
		'sites.listTags',
		'read',
		'List post tags.',
		z.strictObject({ site_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.array(z.string()),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/tags`,
			errorPath: '/v2/sites/:site_id/tags',
		}),
		'json',
	),
	'sites.listCategories': operation(
		'sites.listCategories',
		'read',
		'List post categories.',
		z.strictObject({ site_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.array(z.string()),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/categories`,
			errorPath: '/v2/sites/:site_id/categories',
		}),
		'json',
	),
	'pages.list': operation(
		'pages.list',
		'read',
		'List pages. Pass page and per_page to paginate. Continue with the nextPage value when present.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			q: z.string().optional(),
			sort: z
				.string()
				.regex(/^[a-z_]+-(?:asc|desc)$/i)
				.optional(),
			visibility: z.enum(['visible', 'hidden']).optional(),
			extensions: z.string().optional(),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					body: z.string().nullish(),
					filename: z.string().nullish(),
					path: z.string().nullish(),
					basename: z.string().nullish(),
					directory: z.string().nullish(),
					defaults: z.record(z.string(), z.unknown()).nullish(),
					metadata: z.record(z.string(), z.unknown()).nullish(),
					type: z.string().nullish(),
					date: z.string().nullish(),
					sha: z.string().nullish(),
					visibility: z.string().nullish(),
					permalink: z.unknown().nullish(),
					url: z.string().nullish(),
					site_id: z.string().nullish(),
					user_id: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			nextPage: z.number().int().optional(),
			lastPage: z.number().int().optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/pages`,
			errorPath: '/v2/sites/:site_id/pages',
			query: {
				q: input.q,
				sort: input.sort,
				visibility: input.visibility,
				extensions: input.extensions,
				page: input.page,
				per_page: input.per_page,
			},
		}),
		'page',
	),
	'pages.create': operation(
		'pages.create',
		'destructive',
		'Create a page.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			title: z.string(),
			body: z.string().optional(),
			path: sourceName.optional(),
			permalink: z.string().optional(),
			date: z.iso.datetime({ offset: true }).optional(),
			visibility: z.enum(['visible', 'hidden']).optional(),
			metadata: jsonObject.optional(),
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			filename: z.string().nullish(),
			path: z.string().nullish(),
			basename: z.string().nullish(),
			directory: z.string().nullish(),
			defaults: z.record(z.string(), z.unknown()).nullish(),
			metadata: z.looseObject({ layout: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			date: z.string().nullish(),
			sha: z.string().nullish(),
			visibility: z.string().nullish(),
			permalink: z.unknown().nullish(),
			url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/pages`,
			errorPath: '/v2/sites/:site_id/pages',
			body: {
				title: input.title,
				body: input.body,
				path: input.path,
				permalink: input.permalink,
				date: input.date,
				visibility: input.visibility,
				metadata: input.metadata,
			},
		}),
		'json',
	),
	'pages.get': operation(
		'pages.get',
		'read',
		'Get a page.',
		z.strictObject({ page_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			filename: z.string().nullish(),
			path: z.string().nullish(),
			basename: z.string().nullish(),
			directory: z.string().nullish(),
			defaults: z.record(z.string(), z.unknown()).nullish(),
			metadata: z.looseObject({ layout: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			date: z.string().nullish(),
			sha: z.string().nullish(),
			visibility: z.string().nullish(),
			permalink: z.unknown().nullish(),
			url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/pages/${encodeURIComponent(input.page_id)}`,
			errorPath: '/v2/pages/:page_id',
		}),
		'json',
	),
	'pages.update': operation(
		'pages.update',
		'destructive',
		'Update a page.',
		z.strictObject({
			page_id: z.string().regex(/^[a-f0-9]{24}$/i),
			title: z.string().optional(),
			body: z.string().optional(),
			path: sourceName.optional(),
			permalink: z.string().optional(),
			date: z.iso.datetime({ offset: true }).optional(),
			visibility: z.enum(['visible', 'hidden']).optional(),
			metadata: jsonObject.optional(),
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			filename: z.string().nullish(),
			path: z.string().nullish(),
			basename: z.string().nullish(),
			directory: z.string().nullish(),
			defaults: z.record(z.string(), z.unknown()).nullish(),
			metadata: z.looseObject({ layout: z.string().nullish() }).nullish(),
			type: z.string().nullish(),
			date: z.string().nullish(),
			sha: z.string().nullish(),
			visibility: z.string().nullish(),
			permalink: z.unknown().nullish(),
			url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/v2/pages/${encodeURIComponent(input.page_id)}`,
			errorPath: '/v2/pages/:page_id',
			body: {
				title: input.title,
				body: input.body,
				path: input.path,
				permalink: input.permalink,
				date: input.date,
				visibility: input.visibility,
				metadata: input.metadata,
			},
		}),
		'json',
	),
	'pages.delete': operation(
		'pages.delete',
		'destructive',
		'Delete a page. Removes the selected resource.',
		z.strictObject({ page_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({ id: z.string(), deleted: z.boolean() }),
		(input) => ({
			method: 'DELETE',
			path: `/v2/pages/${encodeURIComponent(input.page_id)}`,
			errorPath: '/v2/pages/:page_id',
		}),
		'json',
	),
	'documents.list': operation(
		'documents.list',
		'read',
		'List documents. Pass page and per_page to paginate. Continue with the nextPage value when present.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
			q: z.string().optional(),
			sort: z
				.string()
				.regex(/^[a-z_]+-(?:asc|desc)$/i)
				.optional(),
			visibility: z.enum(['visible', 'hidden', 'draft']).optional(),
			extensions: z.string().optional(),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					body: z.string().nullish(),
					filename: z.string().nullish(),
					path: z.string().nullish(),
					basename: z.string().nullish(),
					directory: z.string().nullish(),
					tags: z.array(z.unknown()).nullish(),
					categories: z.array(z.string()).nullish(),
					defaults: z.record(z.string(), z.unknown()).nullish(),
					metadata: z.record(z.string(), z.unknown()).nullish(),
					type: z.string().nullish(),
					date: z.unknown().nullish(),
					sha: z.string().nullish(),
					visibility: z.string().nullish(),
					permalink: z.unknown().nullish(),
					url: z.string().nullish(),
					site_id: z.string().nullish(),
					user_id: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			nextPage: z.number().int().optional(),
			lastPage: z.number().int().optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}/documents`,
			errorPath: '/v2/sites/:site_id/collections/:path/documents',
			query: {
				q: input.q,
				sort: input.sort,
				visibility: input.visibility,
				extensions: input.extensions,
				page: input.page,
				per_page: input.per_page,
			},
		}),
		'page',
	),
	'documents.create': operation(
		'documents.create',
		'destructive',
		'Create a document.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
			title: z.string(),
			body: z.string().optional(),
			new_path: sourceName.optional(),
			permalink: z.string().optional(),
			date: z.iso.datetime({ offset: true }).optional(),
			visibility: z.enum(['visible', 'hidden']).optional(),
			metadata: jsonObject.optional(),
			tags: z.array(z.string()).optional(),
			categories: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			filename: z.string().nullish(),
			path: z.string().nullish(),
			basename: z.string().nullish(),
			directory: z.string().nullish(),
			tags: z.array(z.unknown()).nullish(),
			categories: z.array(z.string()).nullish(),
			defaults: z.looseObject({ layout: z.string().nullish() }).nullish(),
			metadata: z.record(z.string(), z.unknown()).nullish(),
			type: z.string().nullish(),
			date: z.unknown().nullish(),
			sha: z.string().nullish(),
			visibility: z.string().nullish(),
			permalink: z.unknown().nullish(),
			url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}/documents`,
			errorPath: '/v2/sites/:site_id/collections/:path/documents',
			body: {
				title: input.title,
				body: input.body,
				path: input.new_path,
				permalink: input.permalink,
				date: input.date,
				visibility: input.visibility,
				metadata: input.metadata,
				tags: input.tags,
				categories: input.categories,
			},
		}),
		'json',
	),
	'documents.get': operation(
		'documents.get',
		'read',
		'Get a document.',
		z.strictObject({ document_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			filename: z.string().nullish(),
			path: z.string().nullish(),
			basename: z.string().nullish(),
			directory: z.string().nullish(),
			tags: z.array(z.unknown()).nullish(),
			categories: z.array(z.string()).nullish(),
			defaults: z.looseObject({ layout: z.string().nullish() }).nullish(),
			metadata: z.record(z.string(), z.unknown()).nullish(),
			type: z.string().nullish(),
			date: z.unknown().nullish(),
			sha: z.string().nullish(),
			visibility: z.string().nullish(),
			permalink: z.unknown().nullish(),
			url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/documents/${encodeURIComponent(input.document_id)}`,
			errorPath: '/v2/documents/:document_id',
		}),
		'json',
	),
	'documents.update': operation(
		'documents.update',
		'destructive',
		'Update a document.',
		z.strictObject({
			document_id: z.string().regex(/^[a-f0-9]{24}$/i),
			title: z.string().optional(),
			body: z.string().optional(),
			path: sourceName.optional(),
			permalink: z.string().optional(),
			date: z.iso.datetime({ offset: true }).optional(),
			visibility: z.enum(['visible', 'hidden']).optional(),
			metadata: jsonObject.optional(),
			tags: z.array(z.string()).optional(),
			categories: z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			filename: z.string().nullish(),
			path: z.string().nullish(),
			basename: z.string().nullish(),
			directory: z.string().nullish(),
			tags: z.array(z.unknown()).nullish(),
			categories: z.array(z.string()).nullish(),
			defaults: z.looseObject({ layout: z.string().nullish() }).nullish(),
			metadata: z.record(z.string(), z.unknown()).nullish(),
			type: z.string().nullish(),
			date: z.unknown().nullish(),
			sha: z.string().nullish(),
			visibility: z.string().nullish(),
			permalink: z.unknown().nullish(),
			url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/v2/documents/${encodeURIComponent(input.document_id)}`,
			errorPath: '/v2/documents/:document_id',
			body: {
				title: input.title,
				body: input.body,
				path: input.path,
				permalink: input.permalink,
				date: input.date,
				visibility: input.visibility,
				metadata: input.metadata,
				tags: input.tags,
				categories: input.categories,
			},
		}),
		'json',
	),
	'documents.delete': operation(
		'documents.delete',
		'destructive',
		'Delete a document. Removes the selected resource.',
		z.strictObject({ document_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({ id: z.string(), deleted: z.boolean() }),
		(input) => ({
			method: 'DELETE',
			path: `/v2/documents/${encodeURIComponent(input.document_id)}`,
			errorPath: '/v2/documents/:document_id',
		}),
		'json',
	),
	'collections.list': operation(
		'collections.list',
		'read',
		'List collections. Pass page and per_page to paginate. Continue with the nextPage value when present.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					directory: z.string().nullish(),
					path: z.string().nullish(),
					output: z.boolean().nullish(),
					permalink: z.unknown().nullish(),
					metadata: z.record(z.string(), z.unknown()).nullish(),
					site_id: z.string().nullish(),
					user_id: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			nextPage: z.number().int().optional(),
			lastPage: z.number().int().optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections`,
			errorPath: '/v2/sites/:site_id/collections',
			query: { page: input.page, per_page: input.per_page },
		}),
		'page',
	),
	'collections.create': operation(
		'collections.create',
		'destructive',
		'Create a collection.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			title: z.string(),
			path: sourceName.optional(),
			permalink: z.string().optional(),
			output: z.boolean().optional(),
			metadata: jsonObject.optional(),
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			directory: z.string().nullish(),
			path: z.string().nullish(),
			output: z.boolean().nullish(),
			permalink: z.unknown().nullish(),
			metadata: jsonObject.nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections`,
			errorPath: '/v2/sites/:site_id/collections',
			body: {
				title: input.title,
				path: input.path,
				permalink: input.permalink,
				output: input.output,
				metadata: input.metadata,
			},
		}),
		'json',
	),
	'collections.get': operation(
		'collections.get',
		'read',
		'Get a collection.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			directory: z.string().nullish(),
			path: z.string().nullish(),
			output: z.boolean().nullish(),
			permalink: z.unknown().nullish(),
			metadata: jsonObject.nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}`,
			errorPath: '/v2/sites/:site_id/collections/:path',
		}),
		'json',
	),
	'collections.update': operation(
		'collections.update',
		'destructive',
		'Update a collection.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
			title: z.string().optional(),
			new_path: sourceName.optional(),
			permalink: z.string().optional(),
			output: z.boolean().optional(),
			metadata: jsonObject.optional(),
		}),
		z.looseObject({
			id: z.string(),
			title: z.string().nullish(),
			directory: z.string().nullish(),
			path: z.string().nullish(),
			output: z.boolean().nullish(),
			permalink: z.unknown().nullish(),
			metadata: jsonObject.nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}`,
			errorPath: '/v2/sites/:site_id/collections/:path',
			body: {
				title: input.title,
				path: input.new_path,
				permalink: input.permalink,
				output: input.output,
				metadata: input.metadata,
			},
		}),
		'json',
	),
	'collections.delete': operation(
		'collections.delete',
		'destructive',
		'Delete a collection. Removes the selected resource.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
		}),
		z.looseObject({ id: z.string(), deleted: z.boolean() }),
		(input) => ({
			method: 'DELETE',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}`,
			errorPath: '/v2/sites/:site_id/collections/:path',
		}),
		'json',
	),
	'collections.listFiles': operation(
		'collections.listFiles',
		'read',
		'List collection files. Pass page and per_page to paginate. Continue with the nextPage value when present.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
			q: z.string().optional(),
			sort: z
				.string()
				.regex(/^[a-z_]+-(?:asc|desc)$/i)
				.optional(),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.looseObject({
					filename: z.string().nullish(),
					content_type: z.string().nullish(),
					directory: z.string().nullish(),
					basename: z.string().nullish(),
					url: z.string().nullish(),
					filesize: z.number().nullish(),
					sha: z.string().nullish(),
					download_url: z.string().nullish(),
					site_id: z.string().nullish(),
					user_id: z.string().nullish(),
					edited_by_id: z.unknown().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			nextPage: z.number().int().optional(),
			lastPage: z.number().int().optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}/files`,
			errorPath: '/v2/sites/:site_id/collections/:path/files',
			query: {
				q: input.q,
				sort: input.sort,
				page: input.page,
				per_page: input.per_page,
			},
		}),
		'page',
	),
	'collections.uploadFile': operation(
		'collections.uploadFile',
		'destructive',
		'Create a collection file.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			path: segment,
			file: FileInputSchema,
		}),
		z.looseObject({
			filename: z.string().nullish(),
			content_type: z.string().nullish(),
			directory: z.string().nullish(),
			basename: z.string().nullish(),
			url: z.string().nullish(),
			filesize: z.number().nullish(),
			sha: z.string().nullish(),
			download_url: z.string().nullish(),
			site_id: z.string().nullish(),
			user_id: z.string().nullish(),
			edited_by_id: z.unknown().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/collections/${encodeURIComponent(input.path)}/files`,
			errorPath: '/v2/sites/:site_id/collections/:path/files',
			file: input.file,
		}),
		'json',
	),
	'source.get': operation(
		'source.get',
		'read',
		'Get files. Returns a file or directory listing. Omit name to list the root source directory.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			name: sourceName.optional(),
		}),
		z.union([
			z.looseObject({
				name: z.string(),
				type: z.string().nullish(),
				sha: z.string().nullish(),
				url: z.string().nullish(),
				download_url: z.string().nullish(),
				user_id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
			z.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					sha: z.string().nullish(),
					download_url: z.string().nullish(),
					user_id: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		]),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/source${input.name ? `/${pathSegments(input.name)}` : ''}`,
			errorPath: '/v2/sites/:site_id/source/:name',
		}),
		'json',
	),
	'source.putFile': operation(
		'source.putFile',
		'destructive',
		'Create or replace a file. Uploads a multipart source file and replaces any file at the same path.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			name: sourceName,
			file: FileInputSchema,
		}),
		z.looseObject({
			name: z.string(),
			type: z.string().nullish(),
			sha: z.string().nullish(),
			url: z.string().nullish(),
			download_url: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/source/${pathSegments(input.name)}`,
			errorPath: '/v2/sites/:site_id/source/:name',
			file: input.file,
		}),
		'json',
	),
	'source.deleteFile': operation(
		'source.deleteFile',
		'destructive',
		'Delete a file. Removes the selected resource.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			name: sourceName,
		}),
		z.looseObject({
			name: z.string(),
			type: z.string().nullish(),
			sha: z.string().nullish(),
			url: z.string().nullish(),
			download_url: z.string().nullish(),
			user_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'DELETE',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/source/${pathSegments(input.name)}`,
			errorPath: '/v2/sites/:site_id/source/:name',
		}),
		'json',
	),
	'jobs.get': operation(
		'jobs.get',
		'read',
		'Read Siteleaf job events until the job finishes or the stream closes. If the wait expires after events arrive, return them with partial set to true.',
		z.strictObject({
			job_id: z.string().regex(/^[a-f0-9]{24}$/i),
			wait_seconds: z.int().min(1).max(300).optional(),
		}),
		z.object({
			events: z.array(jobEvent),
			partial: z.literal(true).optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/jobs/${encodeURIComponent(input.job_id)}`,
			errorPath: '/v2/jobs/:job_id',
			timeoutMs: (input.wait_seconds ?? 120) * 1000,
		}),
		'sse',
	),
	'jobs.cancel': operation(
		'jobs.cancel',
		'destructive',
		'Cancel a job. Stops an active publish, preview, or sync job.',
		z.strictObject({ job_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.object({ ok: z.literal(true), status: z.number() }),
		(input) => ({
			method: 'DELETE',
			path: `/v2/jobs/${encodeURIComponent(input.job_id)}`,
			errorPath: '/v2/jobs/:job_id',
		}),
		'json',
	),
	'users.list': operation(
		'users.list',
		'read',
		'List users. Pass page and per_page to paginate. Continue with the nextPage value when present.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).optional(),
		}),
		z.object({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					fullname: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					role: z.string().nullish(),
				}),
			),
			nextPage: z.number().int().optional(),
			lastPage: z.number().int().optional(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/users`,
			errorPath: '/v2/sites/:site_id/users',
			query: { page: input.page, per_page: input.per_page },
		}),
		'page',
	),
	'users.getMe': operation(
		'users.getMe',
		'read',
		'Get the currently authenticated user.',
		z.strictObject({}),
		z.looseObject({
			id: z.string(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			fullname: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			role: z.string().nullish(),
		}),
		() => ({ method: 'GET', path: `/v2/users/me` }),
		'json',
	),
	'roles.create': operation(
		'roles.create',
		'destructive',
		'Create a role. Changes account access to the site.',
		z.strictObject({
			site_id: z.string().regex(/^[a-f0-9]{24}$/i),
			user_id: z.string().regex(/^[a-f0-9]{24}$/i),
			kind: z.enum(['admin', 'publisher', 'writer']),
		}),
		z.looseObject({
			id: z.string(),
			kind: z.string().nullish(),
			user_id: z.string().nullish(),
			site_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'POST',
			path: `/v2/sites/${encodeURIComponent(input.site_id)}/roles`,
			errorPath: '/v2/sites/:site_id/roles',
			body: { user_id: input.user_id, kind: input.kind },
		}),
		'json',
	),
	'roles.get': operation(
		'roles.get',
		'read',
		'Get a role.',
		z.strictObject({ role_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({
			id: z.string(),
			kind: z.string().nullish(),
			user_id: z.string().nullish(),
			site_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'GET',
			path: `/v2/roles/${encodeURIComponent(input.role_id)}`,
			errorPath: '/v2/roles/:role_id',
		}),
		'json',
	),
	'roles.update': operation(
		'roles.update',
		'destructive',
		'Update a role. Changes account access to the site.',
		z.strictObject({
			role_id: z.string().regex(/^[a-f0-9]{24}$/i),
			kind: z.enum(['admin', 'publisher', 'writer']).optional(),
		}),
		z.looseObject({
			id: z.string(),
			kind: z.string().nullish(),
			user_id: z.string().nullish(),
			site_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(input) => ({
			method: 'PUT',
			path: `/v2/roles/${encodeURIComponent(input.role_id)}`,
			errorPath: '/v2/roles/:role_id',
			body: { kind: input.kind },
		}),
		'json',
	),
	'roles.delete': operation(
		'roles.delete',
		'destructive',
		'Delete a role. Changes account access to the site. Removes the selected resource.',
		z.strictObject({ role_id: z.string().regex(/^[a-f0-9]{24}$/i) }),
		z.looseObject({ id: z.string(), deleted: z.boolean() }),
		(input) => ({
			method: 'DELETE',
			path: `/v2/roles/${encodeURIComponent(input.role_id)}`,
			errorPath: '/v2/roles/:role_id',
		}),
		'json',
	),
} as const;
export const siteleafEndpoints = {
	sites: {
		list: operations['sites.list'].endpoint,
		create: operations['sites.create'].endpoint,
		get: operations['sites.get'].endpoint,
		update: operations['sites.update'].endpoint,
		delete: operations['sites.delete'].endpoint,
		publish: operations['sites.publish'].endpoint,
		listTags: operations['sites.listTags'].endpoint,
		listCategories: operations['sites.listCategories'].endpoint,
	},
	pages: {
		list: operations['pages.list'].endpoint,
		create: operations['pages.create'].endpoint,
		get: operations['pages.get'].endpoint,
		update: operations['pages.update'].endpoint,
		delete: operations['pages.delete'].endpoint,
	},
	documents: {
		list: operations['documents.list'].endpoint,
		create: operations['documents.create'].endpoint,
		get: operations['documents.get'].endpoint,
		update: operations['documents.update'].endpoint,
		delete: operations['documents.delete'].endpoint,
	},
	collections: {
		list: operations['collections.list'].endpoint,
		create: operations['collections.create'].endpoint,
		get: operations['collections.get'].endpoint,
		update: operations['collections.update'].endpoint,
		delete: operations['collections.delete'].endpoint,
		listFiles: operations['collections.listFiles'].endpoint,
		uploadFile: operations['collections.uploadFile'].endpoint,
	},
	source: {
		get: operations['source.get'].endpoint,
		putFile: operations['source.putFile'].endpoint,
		deleteFile: operations['source.deleteFile'].endpoint,
	},
	jobs: {
		get: operations['jobs.get'].endpoint,
		cancel: operations['jobs.cancel'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		getMe: operations['users.getMe'].endpoint,
	},
	roles: {
		create: operations['roles.create'].endpoint,
		get: operations['roles.get'].endpoint,
		update: operations['roles.update'].endpoint,
		delete: operations['roles.delete'].endpoint,
	},
};

type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const siteleafEndpointSchemas = selectOperations(
	({ input, output }) => ({ input, output }),
);
export const siteleafEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const siteleafEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const siteleafEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
