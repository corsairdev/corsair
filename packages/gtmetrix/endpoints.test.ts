import { ApiError, request } from 'corsair/http';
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

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});
const mockRequest = jest.mocked(request);
function context(): GtmetrixContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			resources: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as GtmetrixContext;
}
const calls = [
	{
		id: 'status.get',
		method: 'GET',
		path: '/api/2.0/status',
		sample: {},
		binary: false,
		fn: statusGet,
	},
	{
		id: 'browsers.list',
		method: 'GET',
		path: '/api/2.0/browsers',
		sample: {},
		binary: false,
		fn: browsersList,
	},
	{
		id: 'browsers.get',
		method: 'GET',
		path: '/api/2.0/browsers/abc',
		sample: { browserId: 'abc' },
		binary: false,
		fn: browsersGet,
	},
	{
		id: 'locations.list',
		method: 'GET',
		path: '/api/2.0/locations',
		sample: {},
		binary: false,
		fn: locationsList,
	},
	{
		id: 'locations.get',
		method: 'GET',
		path: '/api/2.0/locations/abc',
		sample: { locationId: 'abc' },
		binary: false,
		fn: locationsGet,
	},
	{
		id: 'simulatedDevices.list',
		method: 'GET',
		path: '/api/2.0/simulated-devices',
		sample: {},
		binary: false,
		fn: simulatedDevicesList,
	},
	{
		id: 'simulatedDevices.get',
		method: 'GET',
		path: '/api/2.0/simulated-devices/abc',
		sample: { simulatedDeviceId: 'abc' },
		binary: false,
		fn: simulatedDevicesGet,
	},
	{
		id: 'tests.list',
		method: 'GET',
		path: '/api/2.0/tests',
		sample: {},
		binary: false,
		fn: testsList,
	},
	{
		id: 'tests.get',
		method: 'GET',
		path: '/api/2.0/tests/abc',
		sample: { testId: 'abc' },
		binary: false,
		fn: testsGet,
	},
	{
		id: 'tests.start',
		method: 'POST',
		path: '/api/2.0/tests',
		sample: { url: 'https://example.com' },
		binary: false,
		fn: testsStart,
	},
	{
		id: 'reports.get',
		method: 'GET',
		path: '/api/2.0/reports/abc',
		sample: { reportId: 'abc' },
		binary: false,
		fn: reportsGet,
	},
	{
		id: 'reports.delete',
		method: 'DELETE',
		path: '/api/2.0/reports/abc',
		sample: { reportId: 'abc' },
		binary: false,
		fn: reportsDelete,
	},
	{
		id: 'reports.retest',
		method: 'POST',
		path: '/api/2.0/reports/abc/retest',
		sample: { reportId: 'abc' },
		binary: false,
		fn: reportsRetest,
	},
	{
		id: 'reports.resource',
		method: 'GET',
		path: '/api/2.0/reports/abc/resources/screenshot.jpg',
		sample: { reportId: 'abc', resourceName: 'screenshot.jpg' },
		binary: true,
		fn: reportsResource,
	},
	{
		id: 'pages.list',
		method: 'GET',
		path: '/api/2.0/pages',
		sample: {},
		binary: false,
		fn: pagesList,
	},
	{
		id: 'pages.get',
		method: 'GET',
		path: '/api/2.0/pages/abc',
		sample: { pageId: 'abc' },
		binary: false,
		fn: pagesGet,
	},
	{
		id: 'pages.delete',
		method: 'DELETE',
		path: '/api/2.0/pages/abc',
		sample: { pageId: 'abc' },
		binary: false,
		fn: pagesDelete,
	},
	{
		id: 'pages.retest',
		method: 'POST',
		path: '/api/2.0/pages/abc/retest',
		sample: { pageId: 'abc' },
		binary: false,
		fn: pagesRetest,
	},
	{
		id: 'pages.latestReport',
		method: 'GET',
		path: '/api/2.0/pages/abc/latest-report',
		sample: { pageId: 'abc' },
		binary: false,
		fn: pagesLatestReport,
	},
	{
		id: 'pages.reports',
		method: 'GET',
		path: '/api/2.0/pages/abc/reports',
		sample: { pageId: 'abc' },
		binary: false,
		fn: pagesReports,
	},
];
describe('gtmetrix endpoints', () => {
	beforeEach(() => jest.clearAllMocks());
	it('covers all 20 catalog operations', () => {
		expect(calls).toHaveLength(20);
	});
	it.each(calls)('$id calls $path and drops page urls', async (call) => {
		mockRequest.mockResolvedValue(
			call.binary
				? {
						bytes: new TextEncoder().encode('hidden@example.com'),
						contentType: 'image/jpeg',
					}
				: {
						data: {
							id: 'r1',
							type: 'test',
							attributes: {
								url: 'https://secret.example/page',
								email: 'hidden@example.com',
							},
						},
					},
		);
		const run = call.fn as unknown as (
			ctx: GtmetrixContext,
			input: unknown,
		) => Promise<{
			resources: { id: string; type?: string }[];
			byteLength?: number;
		}>;
		const result = await run(context(), call.sample);
		expect(JSON.stringify(result)).not.toContain('hidden@example.com');
		expect(JSON.stringify(result)).not.toContain('secret.example');
		expect(result.resources[0]?.id).toBe(call.binary ? 'abc' : 'r1');
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/vnd.api+json',
			Authorization: 'Basic c2tfdGVzdDo=',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: call.method,
			url: call.path,
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
		if (call.id === 'tests.start') {
			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
				body: {
					data: {
						type: 'test',
						attributes: { url: 'https://example.com' },
					},
				},
				mediaType: 'application/vnd.api+json',
			});
		}
		if (call.binary)
			expect(result.byteLength).toBe('hidden@example.com'.length);
	});
	it('strips the provider body from an HTTP 401', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/api/2.0/status' },
				{
					url: 'https://gtmetrix.com/api/2.0/status',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'secret' },
				},
				'unauthorized',
			),
		);
		await expect(statusGet(context(), {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
