import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { GtmetrixContext } from './context';
import {
	browsersGet,
	browsersList,
	locationsGet,
	locationsList,
	pagesAlertConditions,
	pagesAlertEvents,
	pagesAttachTags,
	pagesDelete,
	pagesDeleteAlertConditions,
	pagesDetachTags,
	pagesGet,
	pagesLatestReport,
	pagesList,
	pagesPerformanceMonitor,
	pagesReports,
	pagesRetest,
	pagesUpdateAlertConditions,
	pageTagsAttachPages,
	pageTagsCreate,
	pageTagsDelete,
	pageTagsDetachPages,
	pageTagsGet,
	pageTagsList,
	pageTagsUpdate,
	reportsDelete,
	reportsGet,
	reportsResource,
	reportsRetest,
	simulatedDevicesGet,
	simulatedDevicesList,
	statusGet,
	testsGet,
	testsList,
	testsStart,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GtmetrixSchema } from './schema';
export type { GtmetrixContext };
export type {
	GtmetrixEndpointInputs,
	GtmetrixEndpointOutputs,
	GtmetrixOperationId,
} from './endpoints/types';
export { GtmetrixSchema } from './schema';

const gtmetrixEndpointsNested = {
	status: {
		get: statusGet,
	},
	browsers: {
		list: browsersList,
		get: browsersGet,
	},
	locations: {
		list: locationsList,
		get: locationsGet,
	},
	simulatedDevices: {
		list: simulatedDevicesList,
		get: simulatedDevicesGet,
	},
	tests: {
		list: testsList,
		get: testsGet,
		start: testsStart,
	},
	reports: {
		get: reportsGet,
		delete: reportsDelete,
		retest: reportsRetest,
		resource: reportsResource,
	},
	pages: {
		list: pagesList,
		get: pagesGet,
		delete: pagesDelete,
		retest: pagesRetest,
		latestReport: pagesLatestReport,
		reports: pagesReports,
		performanceMonitor: pagesPerformanceMonitor,
		attachTags: pagesAttachTags,
		detachTags: pagesDetachTags,
		alertEvents: pagesAlertEvents,
		alertConditions: pagesAlertConditions,
		updateAlertConditions: pagesUpdateAlertConditions,
		deleteAlertConditions: pagesDeleteAlertConditions,
	},
	pageTags: {
		list: pageTagsList,
		create: pageTagsCreate,
		get: pageTagsGet,
		update: pageTagsUpdate,
		delete: pageTagsDelete,
		attachPages: pageTagsAttachPages,
		detachPages: pageTagsDetachPages,
	},
} as const;
const gtmetrixWebhooksNested = {} as const;
export const gtmetrixEndpointSchemas = {
	'status.get': {
		input: EndpointInputSchemas['status.get'],
		output: EndpointOutputSchemas['status.get'],
	},
	'browsers.list': {
		input: EndpointInputSchemas['browsers.list'],
		output: EndpointOutputSchemas['browsers.list'],
	},
	'browsers.get': {
		input: EndpointInputSchemas['browsers.get'],
		output: EndpointOutputSchemas['browsers.get'],
	},
	'locations.list': {
		input: EndpointInputSchemas['locations.list'],
		output: EndpointOutputSchemas['locations.list'],
	},
	'locations.get': {
		input: EndpointInputSchemas['locations.get'],
		output: EndpointOutputSchemas['locations.get'],
	},
	'simulatedDevices.list': {
		input: EndpointInputSchemas['simulatedDevices.list'],
		output: EndpointOutputSchemas['simulatedDevices.list'],
	},
	'simulatedDevices.get': {
		input: EndpointInputSchemas['simulatedDevices.get'],
		output: EndpointOutputSchemas['simulatedDevices.get'],
	},
	'tests.list': {
		input: EndpointInputSchemas['tests.list'],
		output: EndpointOutputSchemas['tests.list'],
	},
	'tests.get': {
		input: EndpointInputSchemas['tests.get'],
		output: EndpointOutputSchemas['tests.get'],
	},
	'tests.start': {
		input: EndpointInputSchemas['tests.start'],
		output: EndpointOutputSchemas['tests.start'],
	},
	'reports.get': {
		input: EndpointInputSchemas['reports.get'],
		output: EndpointOutputSchemas['reports.get'],
	},
	'reports.delete': {
		input: EndpointInputSchemas['reports.delete'],
		output: EndpointOutputSchemas['reports.delete'],
	},
	'reports.retest': {
		input: EndpointInputSchemas['reports.retest'],
		output: EndpointOutputSchemas['reports.retest'],
	},
	'reports.resource': {
		input: EndpointInputSchemas['reports.resource'],
		output: EndpointOutputSchemas['reports.resource'],
	},
	'pages.list': {
		input: EndpointInputSchemas['pages.list'],
		output: EndpointOutputSchemas['pages.list'],
	},
	'pages.get': {
		input: EndpointInputSchemas['pages.get'],
		output: EndpointOutputSchemas['pages.get'],
	},
	'pages.delete': {
		input: EndpointInputSchemas['pages.delete'],
		output: EndpointOutputSchemas['pages.delete'],
	},
	'pages.retest': {
		input: EndpointInputSchemas['pages.retest'],
		output: EndpointOutputSchemas['pages.retest'],
	},
	'pages.latestReport': {
		input: EndpointInputSchemas['pages.latestReport'],
		output: EndpointOutputSchemas['pages.latestReport'],
	},
	'pages.reports': {
		input: EndpointInputSchemas['pages.reports'],
		output: EndpointOutputSchemas['pages.reports'],
	},
	'pages.performanceMonitor': {
		input: EndpointInputSchemas['pages.performanceMonitor'],
		output: EndpointOutputSchemas['pages.performanceMonitor'],
	},
	'pages.attachTags': {
		input: EndpointInputSchemas['pages.attachTags'],
		output: EndpointOutputSchemas['pages.attachTags'],
	},
	'pages.detachTags': {
		input: EndpointInputSchemas['pages.detachTags'],
		output: EndpointOutputSchemas['pages.detachTags'],
	},
	'pages.alertEvents': {
		input: EndpointInputSchemas['pages.alertEvents'],
		output: EndpointOutputSchemas['pages.alertEvents'],
	},
	'pages.alertConditions': {
		input: EndpointInputSchemas['pages.alertConditions'],
		output: EndpointOutputSchemas['pages.alertConditions'],
	},
	'pages.updateAlertConditions': {
		input: EndpointInputSchemas['pages.updateAlertConditions'],
		output: EndpointOutputSchemas['pages.updateAlertConditions'],
	},
	'pages.deleteAlertConditions': {
		input: EndpointInputSchemas['pages.deleteAlertConditions'],
		output: EndpointOutputSchemas['pages.deleteAlertConditions'],
	},
	'pageTags.list': {
		input: EndpointInputSchemas['pageTags.list'],
		output: EndpointOutputSchemas['pageTags.list'],
	},
	'pageTags.create': {
		input: EndpointInputSchemas['pageTags.create'],
		output: EndpointOutputSchemas['pageTags.create'],
	},
	'pageTags.get': {
		input: EndpointInputSchemas['pageTags.get'],
		output: EndpointOutputSchemas['pageTags.get'],
	},
	'pageTags.update': {
		input: EndpointInputSchemas['pageTags.update'],
		output: EndpointOutputSchemas['pageTags.update'],
	},
	'pageTags.delete': {
		input: EndpointInputSchemas['pageTags.delete'],
		output: EndpointOutputSchemas['pageTags.delete'],
	},
	'pageTags.attachPages': {
		input: EndpointInputSchemas['pageTags.attachPages'],
		output: EndpointOutputSchemas['pageTags.attachPages'],
	},
	'pageTags.detachPages': {
		input: EndpointInputSchemas['pageTags.detachPages'],
		output: EndpointOutputSchemas['pageTags.detachPages'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof gtmetrixEndpointsNested
>;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const gtmetrixEndpointMeta = {
	'status.get': read(
		"Get the account's API credit balance, next refill and plan access. The API key GTmetrix returns as the record id is removed.",
	),
	'browsers.list': read(
		'List the browsers tests can run in, with the features each supports (Lighthouse, video, throttling, custom DNS).',
	),
	'browsers.get': read('Get one browser and the test features it supports.'),
	'locations.list': read(
		'List test locations with their region, browsers and whether this account can use them.',
	),
	'locations.get': read('Get one test location.'),
	'simulatedDevices.list': read(
		'List the phones and tablets a test can simulate (viewport, pixel ratio, user agent).',
	),
	'simulatedDevices.get': read('Get one simulated device.'),
	'tests.list': read(
		'List tests from the last 24 hours, with paging, sorting and filters (state, source, created, browser, location).',
	),
	'tests.get': read(
		'Poll a test. While it runs this returns its state; once complete GTmetrix redirects to the report, which is returned instead.',
	),
	'tests.start': write(
		'Start a page test. Spends API credits: 1 for Lighthouse, 0.7 legacy, 1.1 both, 0.6 metrics only, plus video and retention add-ons.',
	),
	'reports.get': read(
		'Get a report: grade, scores, Core Web Vitals, timings, page size, and links to its files.',
	),
	'reports.delete': destructive('Delete a report permanently.'),
	'reports.retest': write(
		"Run a new test with a report's settings. Spends API credits like tests.start.",
	),
	'reports.resource': read(
		"Download a report file: screenshot, HAR, filmstrip, video, Lighthouse JSON, resource summary or PDF. report.pdf spends 0.2 credits (0.3 full). analysis-options includes the test's cookies and HTTP auth.",
	),
	'pages.list': read(
		'List pages (URLs with at least one report), with paging, sorting and filters (url, monitored, page_tag).',
	),
	'pages.get': read(
		'Get a page: URL, latest report, report count, monitoring frequency and tags.',
	),
	'pages.delete': destructive('Delete a page and its reports permanently.'),
	'pages.retest': write(
		"Run a new test with a page's settings. Spends API credits like tests.start.",
	),
	'pages.latestReport': read("Get a page's latest report."),
	'pages.reports': read(
		"List a page's reports, with paging, sorting and filters.",
	),
	'pages.performanceMonitor': write(
		"Set a page's monitoring frequency (hourly, daily, weekly, monthly) or turn it off. Scheduled tests use the account's monitoring allowance.",
	),
	'pages.attachTags': write('Attach page tags to a page.'),
	'pages.detachTags': write('Detach page tags from a page.'),
	'pages.alertEvents': read(
		'List the performance alerts a page has triggered, newest first.',
	),
	'pages.alertConditions': read(
		"Get a page's performance alert conditions and recipients.",
	),
	'pages.updateAlertConditions': write(
		"Replace a page's performance alert conditions (up to 10) and, for Team organizations, the recipients.",
	),
	'pages.deleteAlertConditions': destructive(
		"Remove all of a page's performance alert conditions.",
	),
	'pageTags.list': read('List the page tags on this account.'),
	'pageTags.create': write('Create a page tag (name, description, colour).'),
	'pageTags.get': read('Get one page tag.'),
	'pageTags.update': write("Change a page tag's name, description or colour."),
	'pageTags.delete': destructive(
		'Delete a page tag; it is detached from every page.',
	),
	'pageTags.attachPages': write('Attach a page tag to pages.'),
	'pageTags.detachPages': write('Detach a page tag from pages.'),
} as const satisfies RequiredPluginEndpointMeta<typeof gtmetrixEndpointsNested>;
const defaultAuthType = 'api_key' as const satisfies AuthTypes;
export const gtmetrixAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type GtmetrixPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalGtmetrixPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gtmetrixEndpointsNested>;
};
export type GtmetrixKeyBuilderContext =
	KeyBuilderContext<GtmetrixPluginOptions>;
export type BaseGtmetrixPlugin<T extends GtmetrixPluginOptions> = CorsairPlugin<
	'gtmetrix',
	typeof GtmetrixSchema,
	typeof gtmetrixEndpointsNested,
	typeof gtmetrixWebhooksNested,
	T,
	typeof defaultAuthType
>;
export type InternalGtmetrixPlugin = BaseGtmetrixPlugin<GtmetrixPluginOptions>;
export type ExternalGtmetrixPlugin<T extends GtmetrixPluginOptions> =
	BaseGtmetrixPlugin<T>;
export function gtmetrix<const T extends GtmetrixPluginOptions>(
	incomingOptions: GtmetrixPluginOptions & T = {} as GtmetrixPluginOptions & T,
): ExternalGtmetrixPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'gtmetrix',
		authConfig: gtmetrixAuthConfig,
		schema: GtmetrixSchema,
		options,
		hooks: options.hooks,
		endpoints: gtmetrixEndpointsNested,
		webhooks: gtmetrixWebhooksNested,
		endpointMeta: gtmetrixEndpointMeta,
		endpointSchemas: gtmetrixEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: GtmetrixKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('gtmetrix', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('gtmetrix', 'api_key');
			return '';
		},
	} satisfies InternalGtmetrixPlugin;
}
