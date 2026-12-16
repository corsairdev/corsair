jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

import { logEventFromContext } from 'corsair/core';
import { ZodError } from 'zod';
import { LOVABLE_API_BASE, LOVABLE_API_VERSION } from './client';
import * as Analytics from './endpoints/analytics';
import * as Projects from './endpoints/projects';
import * as Security from './endpoints/security';
import * as Workspaces from './endpoints/workspaces';
import type { LovableContext } from './index';
import {
	API_KEY,
	analytics,
	breakdowns,
	findingPage,
	folderPage,
	groupPage,
	insightProjectPage,
	memberPage,
	piiPage,
	piiQuote,
	projectId,
	realtime,
	scanId,
	securityInsights,
	securityScan,
	userId,
	workspaceId,
	workspaceMember,
} from './test-fixtures';

// The endpoints read only `key` here; the logger that reads the rest of the
// context is mocked above, so a partial context is enough for these calls.
const ctx = { key: API_KEY } as LovableContext;
const logged = logEventFromContext as jest.MockedFunction<
	typeof logEventFromContext
>;

const range = {
	starts_at: '2026-04-01T00:00:00Z',
	ends_at: '2026-04-08T00:00:00+02:00',
};
const rangeQuery =
	'starts_at=2026-04-01T00%3A00%3A00Z&ends_at=2026-04-08T00%3A00%3A00%2B02%3A00';

function jsonResponse(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	logged.mockClear();
});

afterEach(() => {
	jest.restoreAllMocks();
});

function lastRequest() {
	const call = fetchMock.mock.calls.at(-1);
	if (!call) throw new Error('fetch was not called');
	const [url, init] = call as [string, RequestInit];
	const headers = new Headers(init.headers);
	expect(init.method).toBe('GET');
	expect(init.body).toBeUndefined();
	expect(headers.get('lovable-api-key')).toBe(API_KEY);
	expect(headers.get('lovable-version')).toBe(LOVABLE_API_VERSION);
	return String(url);
}

function loggedFields() {
	return JSON.stringify(logged.mock.calls.map((call) => call.slice(1)));
}

describe('Lovable workspace directory', () => {
	it('lists folders', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(folderPage));
		const result = await Workspaces.listFolders(ctx, {
			workspace_id: workspaceId,
			limit: 25,
			cursor: 'c1',
		});
		expect(result.data[0]?.parent_id).toBeNull();
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/folders?limit=25&cursor=c1`,
		);
	});

	it('lists groups', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(groupPage));
		const result = await Workspaces.listGroups(ctx, {
			workspace_id: workspaceId,
		});
		expect(result.data[0]?.member_count).toBe(4);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/groups`,
		);
	});

	it('lists members with repeated roles and keeps email out of the log', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(memberPage));
		const result = await Workspaces.listMembers(ctx, {
			workspace_id: workspaceId,
			query: 'jane.cooper@acme.com',
			role: ['workspace_admin', 'editor'],
			sort_by: 'joined_at',
			sort_order: 'asc',
			scim_managed: false,
			limit: 10,
		});
		expect(result.data[0]?.role).toBe('workspace_admin');
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/members?limit=10&query=jane.cooper%40acme.com&role=workspace_admin&role=editor&sort_by=joined_at&sort_order=asc&scim_managed=false`,
		);
		expect(loggedFields()).not.toContain('jane');
		expect(logged).toHaveBeenCalledWith(
			ctx,
			'lovable.workspaces.listMembers',
			{ workspaceId, count: 1 },
			'completed',
		);
	});

	it('accepts a role Lovable adds later', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				...memberPage,
				data: [{ ...memberPage.data[0], role: 'workspace_billing' }],
			}),
		);
		const result = await Workspaces.listMembers(ctx, {
			workspace_id: workspaceId,
		});
		expect(result.data[0]?.role).toBe('workspace_billing');
	});

	it('gets one member', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(workspaceMember));
		const result = await Workspaces.getMember(ctx, {
			workspace_id: workspaceId,
			user_id: userId,
		});
		expect(result.workspace_id).toBe(workspaceId);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/members/${userId}`,
		);
	});
});

describe('Lovable personal data and security scans', () => {
	it('lists PII labels and never logs the quote', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(piiPage));
		const result = await Projects.listPiiLabels(ctx, {
			project_id: projectId,
			limit: 5,
		});
		expect(result.data[0]?.quote).toBe(piiQuote);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/pii-labels?limit=5`,
		);
		expect(loggedFields()).not.toContain(piiQuote);
	});

	it('lists scans', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				data: [securityScan],
				pagination: { next_cursor: null, has_more: false },
			}),
		);
		const result = await Security.listScans(ctx, { project_id: projectId });
		expect(result.data[0]?.requested_scanners).toEqual(['rls', 'secrets']);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/security-scans`,
		);
	});

	it('gets a running scan with a null finish time', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ ...securityScan, status: 'running', finished_at: null }),
		);
		const result = await Security.getScan(ctx, {
			project_id: projectId,
			scan_id: scanId,
		});
		expect(result.finished_at).toBeNull();
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/security-scans/${scanId}`,
		);
	});

	it('lists scan findings', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(findingPage));
		const result = await Security.listScanFindings(ctx, {
			project_id: projectId,
			scan_id: scanId,
			cursor: 'c2',
		});
		expect(result.data[0]?.level).toBe('error');
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/security-scans/${scanId}/findings?cursor=c2`,
		);
	});
});

describe('Lovable Security Center', () => {
	it('gets workspace insights filtered by priority', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(securityInsights));
		const result = await Security.getInsights(ctx, {
			workspace_id: workspaceId,
			review_priority: ['needs_review', 'review_recommended'],
		});
		expect(result.summary.risk.needs_review).toBe(2);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/security-center/insights?review_priority=needs_review&review_priority=review_recommended`,
		);
	});

	it('lists insight projects with every filter', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(insightProjectPage));
		const result = await Security.listInsightProjects(ctx, {
			workspace_id: workspaceId,
			limit: 20,
			query: 'landing',
			sort_by: 'relevance',
			sort_order: 'desc',
			activity_group: ['last_14_days'],
			is_published: true,
			visibility: ['workspace_edit'],
			has_pii: true,
			has_connectors: false,
			publish_audience: ['public'],
			review_priority: ['needs_review', 'unscored'],
			finding_type_id: ['public_app_security_errors'],
			folder_id: ['fld_01'],
			is_in_folder: true,
		});
		expect(result.total).toBe(1);
		expect(result.data[0]?.matched_reason?.values?.error_count).toBe(2);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/security-center/insights/projects?limit=20&query=landing&sort_by=relevance&sort_order=desc&activity_group=last_14_days&is_published=true&visibility=workspace_edit&has_pii=true&has_connectors=false&publish_audience=public&review_priority=needs_review&review_priority=unscored&finding_type_id=public_app_security_errors&folder_id=fld_01&is_in_folder=true`,
		);
	});

	it('accepts null owners, reasons, and activity timestamps', async () => {
		const [row] = insightProjectPage.data;
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				...insightProjectPage,
				activity_as_of: null,
				applied_finding: null,
				data: [
					{
						...row,
						owner: null,
						matched_reason: null,
						review_priority: null,
						activity_group: null,
					},
				],
			}),
		);
		const result = await Security.listInsightProjects(ctx, {
			workspace_id: workspaceId,
		});
		expect(result.data[0]?.owner).toBeNull();
		expect(result.activity_as_of).toBeNull();
	});
});

describe('Lovable analytics', () => {
	it('gets project analytics with hourly buckets', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(analytics));
		const result = await Analytics.getProject(ctx, {
			project_id: projectId,
			...range,
			granularity: 'hourly',
		});
		expect(result.time_series.bounce_rate.total).toBe(0.41);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/analytics?${rangeQuery}&granularity=hourly`,
		);
	});

	it('gets project breakdowns', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(breakdowns));
		const result = await Analytics.getProjectBreakdowns(ctx, {
			project_id: projectId,
			...range,
		});
		expect(result.sources[0]?.label).toBe('Direct');
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/analytics/breakdowns?${rangeQuery}`,
		);
	});

	it('gets realtime visitors', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(realtime));
		const result = await Analytics.getProjectRealtime(ctx, {
			project_id: projectId,
		});
		expect(result.current_visitors).toBe(2);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/analytics/realtime`,
		);
	});

	it('gets workspace analytics', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(analytics));
		const result = await Analytics.getWorkspace(ctx, {
			workspace_id: workspaceId,
			...range,
		});
		expect(result.time_series.visitors.data).toHaveLength(1);
		expect(lastRequest()).toBe(
			`${LOVABLE_API_BASE}/v1/workspaces/${workspaceId}/analytics?${rangeQuery}`,
		);
	});
});

describe('Lovable input checks on the new operations', () => {
	it('rejects invalid input before calling Lovable', async () => {
		// Each `as` below forces a value the schema must refuse past the
		// compile-time type, which is the point of the case.
		const rejected = [
			Workspaces.listFolders(ctx, { workspace_id: '..' }),
			Workspaces.listGroups(ctx, { workspace_id: workspaceId, limit: 101 }),
			Workspaces.listMembers(ctx, {
				workspace_id: workspaceId,
				sort_order: 'asc',
			}),
			Workspaces.listMembers(ctx, {
				workspace_id: workspaceId,
				sort_by: 'relevance',
			}),
			Workspaces.listMembers(ctx, {
				workspace_id: workspaceId,
				role: ['root' as 'owner'],
			}),
			Workspaces.getMember(ctx, { workspace_id: workspaceId, user_id: '.' }),
			Projects.listPiiLabels(ctx, { project_id: '' }),
			Security.getScan(ctx, { project_id: projectId, scan_id: '..' }),
			Security.getInsights(ctx, {
				workspace_id: workspaceId,
				review_priority: [],
			}),
			Security.listInsightProjects(ctx, {
				workspace_id: workspaceId,
				is_in_folder: false,
				folder_id: ['fld_01'],
			}),
			Security.listInsightProjects(ctx, {
				workspace_id: workspaceId,
				is_published: false,
				publish_audience: ['public'],
			}),
			Analytics.getProject(ctx, {
				project_id: projectId,
				starts_at: '2026-04-01',
				ends_at: range.ends_at,
			}),
			Analytics.getProject(ctx, {
				project_id: projectId,
				...range,
				granularity: 'weekly' as 'daily',
			}),
			Analytics.getWorkspace(ctx, {
				workspace_id: workspaceId,
				starts_at: range.starts_at,
			} as Parameters<typeof Analytics.getWorkspace>[1]),
		];
		for (const pending of rejected) {
			await expect(pending).rejects.toBeInstanceOf(ZodError);
		}
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('counts the search limit in code points', async () => {
		fetchMock.mockResolvedValue(jsonResponse(memberPage));
		await Workspaces.listMembers(ctx, {
			workspace_id: workspaceId,
			query: '\u{20000}'.repeat(1000),
		});
		await expect(
			Workspaces.listMembers(ctx, {
				workspace_id: workspaceId,
				query: 'a'.repeat(1001),
			}),
		).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('rejects a scan body without an id', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ status: 'completed' }));
		await expect(
			Security.getScan(ctx, { project_id: projectId, scan_id: scanId }),
		).rejects.toBeInstanceOf(ZodError);
	});
});
