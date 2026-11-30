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
	pagesDelete,
	pagesGet,
	pagesLatestReport,
	pagesList,
	pagesReports,
	pagesRetest,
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
		'Get the GTmetrix account status. Page URLs and report files are not stored.',
	),
	'browsers.list': read(
		'List GTmetrix browsers. Page URLs and report files are not stored.',
	),
	'browsers.get': read(
		'Get one GTmetrix browser. Page URLs and report files are not stored.',
	),
	'locations.list': read(
		'List GTmetrix test locations. Page URLs and report files are not stored.',
	),
	'locations.get': read(
		'Get one GTmetrix test location. Page URLs and report files are not stored.',
	),
	'simulatedDevices.list': read(
		'List GTmetrix simulated devices. Page URLs and report files are not stored.',
	),
	'simulatedDevices.get': read(
		'Get one GTmetrix simulated device. Page URLs and report files are not stored.',
	),
	'tests.list': read(
		'List recent GTmetrix tests. Page URLs and report files are not stored.',
	),
	'tests.get': read(
		'Get one GTmetrix test. Page URLs and report files are not stored.',
	),
	'tests.start': write(
		'Start a GTmetrix test. The page URL is sent to the API and is not stored.',
	),
	'reports.get': read(
		'Get one GTmetrix report. Page URLs and report files are not stored.',
	),
	'reports.delete': destructive('Delete a GTmetrix report.'),
	'reports.retest': write(
		'Retest a GTmetrix report. Page URLs and report files are not stored.',
	),
	'reports.resource': read(
		'Fetch a GTmetrix report file and discard the bytes. Page URLs and report files are not stored.',
	),
	'pages.list': read(
		'List GTmetrix pages. Page URLs and report files are not stored.',
	),
	'pages.get': read(
		'Get one GTmetrix page. Page URLs and report files are not stored.',
	),
	'pages.delete': destructive('Delete a GTmetrix page.'),
	'pages.retest': write(
		'Retest a GTmetrix page. Page URLs and report files are not stored.',
	),
	'pages.latestReport': read(
		'Get the latest report for a GTmetrix page. Page URLs and report files are not stored.',
	),
	'pages.reports': read(
		'List reports for a GTmetrix page. Page URLs and report files are not stored.',
	),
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
