import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { gtBinary, gtRequest, segment, toPublicResult } from '../client';
import type { GtmetrixContext } from '../context';
import { GtResourceEntity } from '../schema/database';
import type { GtResult } from './types';
import {
	BrowsersGetInputSchema,
	BrowsersListInputSchema,
	GtResultSchema,
	LocationsGetInputSchema,
	LocationsListInputSchema,
	PagesDeleteInputSchema,
	PagesGetInputSchema,
	PagesLatestReportInputSchema,
	PagesListInputSchema,
	PagesReportsInputSchema,
	PagesRetestInputSchema,
	ReportsDeleteInputSchema,
	ReportsGetInputSchema,
	ReportsResourceInputSchema,
	ReportsRetestInputSchema,
	SimulatedDevicesGetInputSchema,
	SimulatedDevicesListInputSchema,
	StatusGetInputSchema,
	TestsGetInputSchema,
	TestsListInputSchema,
	TestsStartInputSchema,
} from './types';

async function persist(ctx: GtmetrixContext, event: string, result: GtResult) {
	const table = ctx.database ? ctx.db.resources : undefined;
	if (table) {
		for (const row of result.resources) {
			const parsedRow = GtResourceEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save GTmetrix resource');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`gtmetrix.${event}`,
		{ count: result.resources.length },
		'completed',
	);
	return result;
}

export const statusGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof StatusGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = StatusGetInputSchema.parse(input);
	let url = '/api/2.0/status';
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'status.get', result);
};

export const browsersList: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof BrowsersListInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = BrowsersListInputSchema.parse(input);
	let url = '/api/2.0/browsers';
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'browsers.list', result);
};

export const browsersGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof BrowsersGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = BrowsersGetInputSchema.parse(input);
	let url = '/api/2.0/browsers/{browserId}';
	url = url.replace('{browserId}', segment(String(parsed['browserId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'browsers.get', result);
};

export const locationsList: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof LocationsListInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = LocationsListInputSchema.parse(input);
	let url = '/api/2.0/locations';
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'locations.list', result);
};

export const locationsGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof LocationsGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = LocationsGetInputSchema.parse(input);
	let url = '/api/2.0/locations/{locationId}';
	url = url.replace('{locationId}', segment(String(parsed['locationId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'locations.get', result);
};

export const simulatedDevicesList: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof SimulatedDevicesListInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = SimulatedDevicesListInputSchema.parse(input);
	let url = '/api/2.0/simulated-devices';
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'simulatedDevices.list', result);
};

export const simulatedDevicesGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof SimulatedDevicesGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = SimulatedDevicesGetInputSchema.parse(input);
	let url = '/api/2.0/simulated-devices/{simulatedDeviceId}';
	url = url.replace(
		'{simulatedDeviceId}',
		segment(String(parsed['simulatedDeviceId'])),
	);
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'simulatedDevices.get', result);
};

export const testsList: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof TestsListInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = TestsListInputSchema.parse(input);
	let url = '/api/2.0/tests';
	const query = new URLSearchParams();
	if (parsed['sort'] !== undefined) query.set('sort', String(parsed['sort']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'tests.list', result);
};

export const testsGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof TestsGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = TestsGetInputSchema.parse(input);
	let url = '/api/2.0/tests/{testId}';
	url = url.replace('{testId}', segment(String(parsed['testId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'tests.get', result);
};

export const testsStart: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof TestsStartInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = TestsStartInputSchema.parse(input);
	let url = '/api/2.0/tests';
	const attributes: Record<string, string> = { url: parsed.url };
	if (parsed.location !== undefined) attributes.location = parsed.location;
	if (parsed.browser !== undefined) attributes.browser = parsed.browser;
	const result = GtResultSchema.parse(
		toPublicResult(
			await gtRequest(ctx.key, 'POST', url, {
				data: { type: 'test', attributes },
			}),
		),
	);
	return persist(ctx, 'tests.start', result);
};

export const reportsGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof ReportsGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = ReportsGetInputSchema.parse(input);
	let url = '/api/2.0/reports/{reportId}';
	url = url.replace('{reportId}', segment(String(parsed['reportId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'reports.get', result);
};

export const reportsDelete: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof ReportsDeleteInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = ReportsDeleteInputSchema.parse(input);
	let url = '/api/2.0/reports/{reportId}';
	url = url.replace('{reportId}', segment(String(parsed['reportId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'DELETE', url)),
	);
	return persist(ctx, 'reports.delete', result);
};

export const reportsRetest: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof ReportsRetestInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = ReportsRetestInputSchema.parse(input);
	let url = '/api/2.0/reports/{reportId}/retest';
	url = url.replace('{reportId}', segment(String(parsed['reportId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'POST', url)),
	);
	return persist(ctx, 'reports.retest', result);
};

export const reportsResource: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof ReportsResourceInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = ReportsResourceInputSchema.parse(input);
	let url = '/api/2.0/reports/{reportId}/resources/{resourceName}';
	url = url.replace('{reportId}', segment(String(parsed['reportId'])));
	url = url.replace('{resourceName}', segment(String(parsed['resourceName'])));
	const byteLength = await gtBinary(ctx.key, url);
	const result = GtResultSchema.parse({
		resources: [{ id: parsed.reportId, type: 'resource' }],
		byteLength,
	});
	return persist(ctx, 'reports.resource', result);
};

export const pagesList: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof PagesListInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = PagesListInputSchema.parse(input);
	let url = '/api/2.0/pages';
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'pages.list', result);
};

export const pagesGet: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof PagesGetInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = PagesGetInputSchema.parse(input);
	let url = '/api/2.0/pages/{pageId}';
	url = url.replace('{pageId}', segment(String(parsed['pageId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'pages.get', result);
};

export const pagesDelete: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof PagesDeleteInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = PagesDeleteInputSchema.parse(input);
	let url = '/api/2.0/pages/{pageId}';
	url = url.replace('{pageId}', segment(String(parsed['pageId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'DELETE', url)),
	);
	return persist(ctx, 'pages.delete', result);
};

export const pagesRetest: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof PagesRetestInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = PagesRetestInputSchema.parse(input);
	let url = '/api/2.0/pages/{pageId}/retest';
	url = url.replace('{pageId}', segment(String(parsed['pageId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'POST', url)),
	);
	return persist(ctx, 'pages.retest', result);
};

export const pagesLatestReport: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof PagesLatestReportInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = PagesLatestReportInputSchema.parse(input);
	let url = '/api/2.0/pages/{pageId}/latest-report';
	url = url.replace('{pageId}', segment(String(parsed['pageId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'pages.latestReport', result);
};

export const pagesReports: CorsairEndpoint<
	GtmetrixContext,
	z.infer<typeof PagesReportsInputSchema>,
	GtResult
> = async (ctx, input) => {
	const parsed = PagesReportsInputSchema.parse(input);
	let url = '/api/2.0/pages/{pageId}/reports';
	url = url.replace('{pageId}', segment(String(parsed['pageId'])));
	const result = GtResultSchema.parse(
		toPublicResult(await gtRequest(ctx.key, 'GET', url)),
	);
	return persist(ctx, 'pages.reports', result);
};
