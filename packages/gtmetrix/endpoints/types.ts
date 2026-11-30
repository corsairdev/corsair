import { z } from 'zod';
import { GtResourceEntity } from '../schema/database';

export const GtResultSchema = z.object({
	resources: z.array(GtResourceEntity),
	byteLength: z.number().int().nonnegative().optional(),
});
export type GtResult = z.infer<typeof GtResultSchema>;

export const StatusGetInputSchema = z.object({});

export const BrowsersListInputSchema = z.object({});

export const BrowsersGetInputSchema = z.object({
	browserId: z.string().min(1),
});

export const LocationsListInputSchema = z.object({});

export const LocationsGetInputSchema = z.object({
	locationId: z.string().min(1),
});

export const SimulatedDevicesListInputSchema = z.object({});

export const SimulatedDevicesGetInputSchema = z.object({
	simulatedDeviceId: z.string().min(1),
});

export const TestsListInputSchema = z.object({
	sort: z.string().min(1).optional(),
});

export const TestsGetInputSchema = z.object({
	testId: z.string().min(1),
});

export const TestsStartInputSchema = z.object({
	url: z.string().min(1),
	location: z.string().min(1).optional(),
	browser: z.string().min(1).optional(),
});

export const ReportsGetInputSchema = z.object({
	reportId: z.string().min(1),
});

export const ReportsDeleteInputSchema = z.object({
	reportId: z.string().min(1),
});

export const ReportsRetestInputSchema = z.object({
	reportId: z.string().min(1),
});

export const ReportsResourceInputSchema = z.object({
	reportId: z.string().min(1),
	resourceName: z.string().min(1),
});

export const PagesListInputSchema = z.object({});

export const PagesGetInputSchema = z.object({
	pageId: z.string().min(1),
});

export const PagesDeleteInputSchema = z.object({
	pageId: z.string().min(1),
});

export const PagesRetestInputSchema = z.object({
	pageId: z.string().min(1),
});

export const PagesLatestReportInputSchema = z.object({
	pageId: z.string().min(1),
});

export const PagesReportsInputSchema = z.object({
	pageId: z.string().min(1),
});

export const EndpointInputSchemas = {
	'status.get': StatusGetInputSchema,
	'browsers.list': BrowsersListInputSchema,
	'browsers.get': BrowsersGetInputSchema,
	'locations.list': LocationsListInputSchema,
	'locations.get': LocationsGetInputSchema,
	'simulatedDevices.list': SimulatedDevicesListInputSchema,
	'simulatedDevices.get': SimulatedDevicesGetInputSchema,
	'tests.list': TestsListInputSchema,
	'tests.get': TestsGetInputSchema,
	'tests.start': TestsStartInputSchema,
	'reports.get': ReportsGetInputSchema,
	'reports.delete': ReportsDeleteInputSchema,
	'reports.retest': ReportsRetestInputSchema,
	'reports.resource': ReportsResourceInputSchema,
	'pages.list': PagesListInputSchema,
	'pages.get': PagesGetInputSchema,
	'pages.delete': PagesDeleteInputSchema,
	'pages.retest': PagesRetestInputSchema,
	'pages.latestReport': PagesLatestReportInputSchema,
	'pages.reports': PagesReportsInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'status.get': GtResultSchema,
	'browsers.list': GtResultSchema,
	'browsers.get': GtResultSchema,
	'locations.list': GtResultSchema,
	'locations.get': GtResultSchema,
	'simulatedDevices.list': GtResultSchema,
	'simulatedDevices.get': GtResultSchema,
	'tests.list': GtResultSchema,
	'tests.get': GtResultSchema,
	'tests.start': GtResultSchema,
	'reports.get': GtResultSchema,
	'reports.delete': GtResultSchema,
	'reports.retest': GtResultSchema,
	'reports.resource': GtResultSchema,
	'pages.list': GtResultSchema,
	'pages.get': GtResultSchema,
	'pages.delete': GtResultSchema,
	'pages.retest': GtResultSchema,
	'pages.latestReport': GtResultSchema,
	'pages.reports': GtResultSchema,
} as const;
