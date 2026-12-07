import { makeSentryRequest } from '../client';
import type { SentryContext } from '../index';
import {
	alertWorkflowsGet,
	alertWorkflowsList,
	deploysList,
	ownershipGet,
} from './triage';
import { SentryEndpointInputSchemas } from './types';

jest.mock('../client', () => ({
	...jest.requireActual('../client'),
	makeSentryRequest: jest.fn(),
}));
const request = jest.mocked(makeSentryRequest);
// These handlers only use the key and event logger. A database-free context skips event persistence.
const ctx = {
	key: 'key',
	$getAccountId: async () => 'test-account',
} as SentryContext;
beforeEach(() => request.mockReset());
afterEach(() => jest.restoreAllMocks());
it('loads the deploy page for a URL-encoded version', async () => {
	const fetchPage = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('[]', {
			headers: {
				link: '<https://sentry.io/>; rel="previous"; results="true"; cursor="prev", <https://sentry.io/>; rel="next"; results="true"; cursor="after"',
			},
		}),
	);
	expect(
		await deploysList(ctx, {
			organizationSlug: 'org',
			version: 'web@1/2',
			cursor: 'next',
		}),
	).toEqual({ items: [], nextCursor: 'after', hasMore: true });
	expect(fetchPage.mock.calls[0]?.[0].toString()).toBe(
		'https://sentry.io/api/0/organizations/org/releases/web%401%2F2/deploys/?cursor=next',
	);
});
it('reads project ownership settings', async () => {
	const expected = {
		raw: null,
		fallthrough: false,
		dateCreated: null,
		lastUpdated: null,
		isActive: true,
		autoAssignment: 'Off',
		codeownersAutoSync: null,
	};
	request.mockResolvedValue(expected);
	expect(
		await ownershipGet(ctx, { organizationSlug: 'org', projectSlug: 'web' }),
	).toEqual(expected);
	expect(request).toHaveBeenCalledWith('projects/org/web/ownership/', 'key');
});
it('passes alert filters and pagination', async () => {
	const fetchPage = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('[]', {
			headers: {
				link: '<https://sentry.io/>; rel="next"; results="false"; cursor="unused"',
			},
		}),
	);
	expect(
		await alertWorkflowsList(ctx, {
			organizationSlug: 'org',
			project: [123, 456],
			perPage: 10,
			cursor: 'next',
		}),
	).toEqual({ items: [], nextCursor: null, hasMore: false });
	const url = new URL(String(fetchPage.mock.calls[0]?.[0]));
	expect(url.searchParams.getAll('project')).toEqual(['123', '456']);
	expect(url.searchParams.get('per_page')).toBe('10');
	expect(url.searchParams.get('cursor')).toBe('next');
});
it('reads a workflow by id', async () => {
	const expected = {
		id: '42',
		name: 'Alerts',
		type: 'alert',
		organizationId: '1',
		createdBy: null,
		dateCreated: '2026-01-01',
		dateUpdated: '2026-01-01',
		triggers: null,
		actionFilters: [],
		environment: null,
		config: {},
		detectorIds: [],
		enabled: true,
		lastTriggered: null,
		owner: null,
	};
	request.mockResolvedValue(expected);
	expect(
		await alertWorkflowsGet(ctx, { organizationSlug: 'org', workflowId: '42' }),
	).toEqual(expected);
	expect(request).toHaveBeenCalledWith(
		'organizations/org/workflows/42/',
		'key',
	);
	expect(
		SentryEndpointInputSchemas.alertWorkflowsGet.safeParse({
			organizationSlug: 'org',
			workflowId: 'bad',
		}).success,
	).toBe(false);
});

it('retries the same page after a rate limit and handles a missing Link header', async () => {
	const fetchPage = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json([]));
	const result = await alertWorkflowsList(ctx, {
		organizationSlug: 'org',
		cursor: 'next',
	});
	expect(fetchPage).toHaveBeenCalledTimes(2);
	expect(String(fetchPage.mock.calls[0]?.[0])).toBe(
		String(fetchPage.mock.calls[1]?.[0]),
	);
	expect(result).toEqual({ items: [], nextCursor: null, hasMore: false });
});

it('rejects invalid inputs before transport and rejects malformed get replies', async () => {
	const fetchPage = jest.spyOn(globalThis, 'fetch');
	await expect(
		alertWorkflowsList(ctx, { organizationSlug: 'org', perPage: 0 }),
	).rejects.toThrow();
	expect(fetchPage).not.toHaveBeenCalled();
	await expect(
		alertWorkflowsGet(ctx, { organizationSlug: 'org', workflowId: 'bad' }),
	).rejects.toThrow();
	expect(request).not.toHaveBeenCalled();
	request.mockResolvedValue({});
	await expect(
		ownershipGet(ctx, { organizationSlug: 'org', projectSlug: 'web' }),
	).rejects.toThrow();
	await expect(
		alertWorkflowsGet(ctx, { organizationSlug: 'org', workflowId: '42' }),
	).rejects.toThrow();
});
