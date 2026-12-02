import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import { gtFile, gtRequest, nextPage, segment } from '../client';
import type { GtmetrixContext } from '../context';
import {
	GtmetrixPageEntity,
	GtmetrixReportEntity,
	GtmetrixTagEntity,
	GtmetrixTestEntity,
} from '../schema/database';
import type {
	GtmetrixEndpointInputs,
	GtmetrixEndpointOutputs,
	GtmetrixOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

// `unknown` values: each operation's fields differ; they are validated first.
type Fields = Record<string, unknown>;
type Query = Record<string, unknown>;

type Route = {
	method: 'GET' | 'POST' | 'DELETE';
	/** Path under /api/2.0; `{name}` is filled from the input field `name`. */
	path: string;
	/** Query string from the remaining fields. */
	query?: (fields: Fields) => Query | undefined;
	/** JSON:API request body from the remaining fields. */
	body?: (fields: Fields) => unknown;
	/** The answer is a list page (adds `next_page`). */
	list?: boolean;
};

/** `page[number]`, `page[size]`, `sort` and `filter[...]` for list routes. */
function listQuery(fields: Fields): Query | undefined {
	const query: Query = {};
	const page: Query = {};
	if (fields.page !== undefined) page.number = fields.page;
	if (fields.pageSize !== undefined) page.size = fields.pageSize;
	if (Object.keys(page).length) query.page = page;
	if (fields.sort !== undefined) query.sort = fields.sort;
	if (fields.filter !== undefined) query.filter = fields.filter;
	return Object.keys(query).length ? query : undefined;
}

/** `{ data: { type, attributes } }` with only the fields that were given. */
function jsonApi(type: string) {
	return (fields: Fields) => ({
		data: {
			type,
			attributes: Object.fromEntries(
				Object.entries(fields).filter(([, value]) => value !== undefined),
			),
		},
	});
}

/** Every GTmetrix API 2.0 route, from https://gtmetrix.com/api/docs/2.0/. */
export const GTMETRIX_ROUTES = {
	'status.get': { method: 'GET', path: '/status' },
	'browsers.list': { method: 'GET', path: '/browsers', list: true },
	'browsers.get': { method: 'GET', path: '/browsers/{browserId}' },
	'locations.list': { method: 'GET', path: '/locations', list: true },
	'locations.get': { method: 'GET', path: '/locations/{locationId}' },
	'simulatedDevices.list': {
		method: 'GET',
		path: '/simulated-devices',
		list: true,
	},
	'simulatedDevices.get': {
		method: 'GET',
		path: '/simulated-devices/{deviceId}',
	},
	'tests.list': {
		method: 'GET',
		path: '/tests',
		query: listQuery,
		list: true,
	},
	'tests.get': { method: 'GET', path: '/tests/{testId}' },
	'tests.start': { method: 'POST', path: '/tests', body: jsonApi('test') },
	'reports.get': { method: 'GET', path: '/reports/{reportId}' },
	'reports.delete': { method: 'DELETE', path: '/reports/{reportId}' },
	'reports.retest': { method: 'POST', path: '/reports/{reportId}/retest' },
	'reports.resource': {
		method: 'GET',
		path: '/reports/{reportId}/resources/{resource}',
		query: (fields) => {
			const query: Query = {};
			if (fields.full) query.full = 1;
			if (fields.base64) query.base64 = 1;
			if (fields.frameId !== undefined) query.id = fields.frameId;
			return Object.keys(query).length ? query : undefined;
		},
	},
	'pages.list': {
		method: 'GET',
		path: '/pages',
		query: listQuery,
		list: true,
	},
	'pages.get': { method: 'GET', path: '/pages/{pageId}' },
	'pages.delete': { method: 'DELETE', path: '/pages/{pageId}' },
	'pages.retest': { method: 'POST', path: '/pages/{pageId}/retest' },
	'pages.latestReport': {
		method: 'GET',
		path: '/pages/{pageId}/latest-report',
	},
	'pages.reports': {
		method: 'GET',
		path: '/pages/{pageId}/reports',
		query: listQuery,
		list: true,
	},
	'pages.performanceMonitor': {
		method: 'POST',
		path: '/pages/{pageId}/performance_monitor',
		body: jsonApi('performance_monitor'),
	},
	'pages.attachTags': {
		method: 'POST',
		path: '/pages/{pageId}/attach_tags',
		body: (fields) => ({ page_tags: fields.tagIds }),
	},
	'pages.detachTags': {
		method: 'POST',
		path: '/pages/{pageId}/detach_tags',
		body: (fields) => ({ page_tags: fields.tagIds }),
	},
	'pages.alertEvents': {
		method: 'GET',
		path: '/pages/{pageId}/performance_alert_events',
		query: listQuery,
		list: true,
	},
	'pages.alertConditions': {
		method: 'GET',
		path: '/pages/{pageId}/performance_alert_conditions',
	},
	'pages.updateAlertConditions': {
		method: 'POST',
		path: '/pages/{pageId}/performance_alert_conditions',
		body: jsonApi('performance_alert_conditions'),
	},
	'pages.deleteAlertConditions': {
		method: 'DELETE',
		path: '/pages/{pageId}/performance_alert_conditions',
	},
	'pageTags.list': { method: 'GET', path: '/page_tags', list: true },
	'pageTags.create': {
		method: 'POST',
		path: '/page_tags',
		body: jsonApi('tag'),
	},
	'pageTags.get': { method: 'GET', path: '/page_tags/{tagId}' },
	'pageTags.update': {
		method: 'POST',
		path: '/page_tags/{tagId}',
		body: jsonApi('tag'),
	},
	'pageTags.delete': { method: 'DELETE', path: '/page_tags/{tagId}' },
	'pageTags.attachPages': {
		method: 'POST',
		path: '/page_tags/{tagId}/attach',
		body: (fields) => ({ page_ids: fields.pageIds }),
	},
	'pageTags.detachPages': {
		method: 'POST',
		path: '/page_tags/{tagId}/detach',
		body: (fields) => ({ page_ids: fields.pageIds }),
	},
} as const satisfies Record<GtmetrixOperationId, Route>;

/** Fills `{name}` placeholders and returns the fields left over. */
function fillPath(template: string, fields: Fields) {
	const rest: Fields = { ...fields };
	const path = template.replace(/\{(\w+)\}/g, (_match, name: string) => {
		const value = rest[name];
		delete rest[name];
		if (typeof value !== 'string' && typeof value !== 'number') {
			throw new Error(`Missing GTmetrix ${name}`);
		}
		return segment(value);
	});
	return { path, rest };
}

const TABLES = {
	test: { table: 'tests', schema: GtmetrixTestEntity },
	report: { table: 'reports', schema: GtmetrixReportEntity },
	page: { table: 'pages', schema: GtmetrixPageEntity },
	tag: { table: 'tags', schema: GtmetrixTagEntity },
} as const;

/** The JSON:API resources in an answer (one, a list, or wrapped list items). */
function resourcesOf(body: unknown): Record<string, unknown>[] {
	if (!body || typeof body !== 'object') return [];
	const data = (body as { data?: unknown }).data;
	const list = Array.isArray(data) ? data : data ? [data] : [];
	return list
		.map((item) =>
			item &&
			typeof item === 'object' &&
			!('type' in item) &&
			'data' in item &&
			(item as { data?: unknown }).data
				? (item as { data: unknown }).data
				: item,
		)
		.filter(
			(item): item is Record<string, unknown> =>
				!!item && typeof item === 'object' && !Array.isArray(item),
		);
}

/** Saves tests, reports, pages and tags by their JSON:API `type`. */
async function saveResources(ctx: GtmetrixContext, body: unknown) {
	if (!ctx.database) return;
	for (const item of resourcesOf(body)) {
		const target = TABLES[item.type as keyof typeof TABLES];
		if (!target || typeof item.id !== 'string' || !item.id) continue;
		const store = ctx.db[target.table];
		if (!store) continue;
		const attributes =
			item.attributes && typeof item.attributes === 'object'
				? item.attributes
				: {};
		const parsed = target.schema.safeParse({ ...attributes, id: item.id });
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data as never);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[gtmetrix] could not save a ${item.type} record`);
		}
	}
}

/** `/status` answers with the API key as `data.id`; it never leaves here. */
function withoutKey(body: unknown): unknown {
	if (!body || typeof body !== 'object') return body;
	const data = (body as { data?: unknown }).data;
	if (!data || typeof data !== 'object') return body;
	const { id: _key, ...rest } = data as Record<string, unknown>;
	return { ...(body as Record<string, unknown>), data: rest };
}

function gtmetrixOperation<Id extends GtmetrixOperationId>(
	id: Id,
): CorsairEndpoint<
	GtmetrixContext,
	GtmetrixEndpointInputs[Id],
	GtmetrixEndpointOutputs[Id]
> {
	const route: Route = GTMETRIX_ROUTES[id];
	return async (ctx, input) => {
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Fields;
		// Documented as `resource-summary`; the API serves it (and links to
		// it) as `resource-summary.json` and refuses the documented name.
		if (fields.resource === 'resource-summary') {
			fields.resource = 'resource-summary.json';
		}
		const { path, rest } = fillPath(route.path, fields);
		const query = route.query?.(rest);

		if (id === 'reports.resource') {
			const file = await gtFile(ctx.key, path, query);
			const result = toFileOutput(file.bytes, file.contentType, {
				filename: String(fields.resource),
			});
			await logEventFromContext(
				ctx,
				`gtmetrix.${id}`,
				{ resource: fields.resource, byteLength: result.byteLength },
				'completed',
			);
			return EndpointOutputSchemas[id].parse(
				result,
			) as GtmetrixEndpointOutputs[Id];
		}

		let body = await gtRequest(ctx.key, route.method, path, {
			query,
			body: route.body?.(rest),
		});
		if (id === 'status.get') body = withoutKey(body);
		if (route.list && body && typeof body === 'object') {
			body = { ...(body as object), next_page: nextPage(body) };
		}
		const result = EndpointOutputSchemas[id].parse(
			body,
		) as GtmetrixEndpointOutputs[Id];
		if (route.method !== 'DELETE') await saveResources(ctx, result);
		await logEventFromContext(
			ctx,
			`gtmetrix.${id}`,
			{ count: resourcesOf(result).length },
			'completed',
		);
		return result;
	};
}

export const statusGet = gtmetrixOperation('status.get');
export const browsersList = gtmetrixOperation('browsers.list');
export const browsersGet = gtmetrixOperation('browsers.get');
export const locationsList = gtmetrixOperation('locations.list');
export const locationsGet = gtmetrixOperation('locations.get');
export const simulatedDevicesList = gtmetrixOperation('simulatedDevices.list');
export const simulatedDevicesGet = gtmetrixOperation('simulatedDevices.get');
export const testsList = gtmetrixOperation('tests.list');
export const testsGet = gtmetrixOperation('tests.get');
export const testsStart = gtmetrixOperation('tests.start');
export const reportsGet = gtmetrixOperation('reports.get');
export const reportsDelete = gtmetrixOperation('reports.delete');
export const reportsRetest = gtmetrixOperation('reports.retest');
export const reportsResource = gtmetrixOperation('reports.resource');
export const pagesList = gtmetrixOperation('pages.list');
export const pagesGet = gtmetrixOperation('pages.get');
export const pagesDelete = gtmetrixOperation('pages.delete');
export const pagesRetest = gtmetrixOperation('pages.retest');
export const pagesLatestReport = gtmetrixOperation('pages.latestReport');
export const pagesReports = gtmetrixOperation('pages.reports');
export const pagesPerformanceMonitor = gtmetrixOperation(
	'pages.performanceMonitor',
);
export const pagesAttachTags = gtmetrixOperation('pages.attachTags');
export const pagesDetachTags = gtmetrixOperation('pages.detachTags');
export const pagesAlertEvents = gtmetrixOperation('pages.alertEvents');
export const pagesAlertConditions = gtmetrixOperation('pages.alertConditions');
export const pagesUpdateAlertConditions = gtmetrixOperation(
	'pages.updateAlertConditions',
);
export const pagesDeleteAlertConditions = gtmetrixOperation(
	'pages.deleteAlertConditions',
);
export const pageTagsList = gtmetrixOperation('pageTags.list');
export const pageTagsCreate = gtmetrixOperation('pageTags.create');
export const pageTagsGet = gtmetrixOperation('pageTags.get');
export const pageTagsUpdate = gtmetrixOperation('pageTags.update');
export const pageTagsDelete = gtmetrixOperation('pageTags.delete');
export const pageTagsAttachPages = gtmetrixOperation('pageTags.attachPages');
export const pageTagsDetachPages = gtmetrixOperation('pageTags.detachPages');
