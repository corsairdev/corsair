import { makeSentryRequest } from '../client';
import {
	alertWorkflowsGet,
	alertWorkflowsList,
	deploysList,
	ownershipGet,
} from './triage';
import { SentryEndpointInputSchemas } from './types';

jest.mock('../client', () => ({ makeSentryRequest: jest.fn() }));
const request = jest.mocked(makeSentryRequest);
const ctx = { key: 'key', $getAccountId: async () => null } as never;
beforeEach(() => request.mockReset());
it('loads the deploy page for a URL-encoded version', async () => {
	request.mockResolvedValue([]);
	expect(
		await deploysList(ctx, {
			organizationSlug: 'org',
			version: 'web@1/2',
			cursor: 'next',
		}),
	).toEqual([]);
	expect(request).toHaveBeenCalledWith(
		'organizations/org/releases/web%401%2F2/deploys/',
		'key',
		{ query: { cursor: 'next' } },
	);
});
it('reads project ownership settings', async () => {
	request.mockResolvedValue({ raw: null });
	expect(
		await ownershipGet(ctx, { organizationSlug: 'org', projectSlug: 'web' }),
	).toEqual({ raw: null });
	expect(request).toHaveBeenCalledWith('projects/org/web/ownership/', 'key');
});
it('passes alert filters and pagination', async () => {
	request.mockResolvedValue([]);
	expect(
		await alertWorkflowsList(ctx, {
			organizationSlug: 'org',
			project: [123, 456],
			perPage: 10,
			cursor: 'next',
		}),
	).toEqual([]);
	expect(request).toHaveBeenCalledWith('organizations/org/workflows/', 'key', {
		query: expect.objectContaining({
			project: [123, 456],
			per_page: 10,
			cursor: 'next',
		}),
	});
});
it('reads a workflow by id', async () => {
	request.mockResolvedValue({ id: '42' });
	expect(
		await alertWorkflowsGet(ctx, { organizationSlug: 'org', workflowId: '42' }),
	).toEqual({ id: '42' });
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
