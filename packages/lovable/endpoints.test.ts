jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

import { ZodError } from 'zod';
import { LOVABLE_API_BASE, LOVABLE_API_VERSION } from './client';
import * as Deployments from './endpoints/deployments';
import * as Identity from './endpoints/identity';
import * as Projects from './endpoints/projects';
import { LovableEndpointOutputSchemas as Outputs } from './endpoints/types';
import * as Workspaces from './endpoints/workspaces';
import type { LovableContext } from './index';
import {
	API_KEY,
	collaborator,
	deploymentId,
	deploymentRunning,
	project,
	projectId,
	projectPage,
	token,
	workspace,
	workspaceId,
	workspacePage,
} from './test-fixtures';

// The endpoints read only `key` here; the logger that reads the rest of the
// context is mocked above, so a partial context is enough for these calls.
const ctx = { key: API_KEY } as LovableContext;

function jsonResponse(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

function lastCall() {
	const call = fetchMock.mock.calls.at(-1);
	if (!call) throw new Error('fetch was not called');
	const [url, init] = call as [string, RequestInit];
	return { url: String(url), init, headers: new Headers(init.headers) };
}

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	jest.restoreAllMocks();
});

function expectAuth() {
	const { headers } = lastCall();
	expect(headers.get('lovable-api-key')).toBe(API_KEY);
	expect(headers.get('lovable-version')).toBe(LOVABLE_API_VERSION);
	expect(headers.get('authorization')).toBeNull();
}

describe('Lovable endpoints', () => {
	it('lists workspaces', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(workspacePage));
		const result = await Workspaces.list(ctx, { limit: 2, cursor: 'next' });
		expect(result.data[0]?.id).toBe(workspaceId);
		expect(Outputs.workspacesList.parse(workspacePage).data).toHaveLength(1);
		const { url } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/workspaces?limit=2&cursor=next`);
		expectAuth();
	});

	it('gets a workspace and keeps an unknown plan', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ ...workspace, plan: 'scale', extra: true }),
		);
		const result = await Workspaces.get(ctx, { workspace_id: 'ws/a b' });
		expect(result.plan).toBe('scale');
		expect(result).toMatchObject({ extra: true });
		expect(lastCall().url).toBe(`${LOVABLE_API_BASE}/v1/workspaces/ws%2Fa%20b`);
		expectAuth();
	});

	it('lists projects with repeated filters', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(projectPage));
		const result = await Projects.list(ctx, {
			workspace_id: ['workspace_a', 'workspace_b'],
			visibility: ['restricted', 'workspace_edit'],
			is_published: false,
			limit: 10,
		});
		expect(result.pagination.has_more).toBe(true);
		expect(lastCall().url).toBe(
			`${LOVABLE_API_BASE}/v1/projects?workspace_id=workspace_a&workspace_id=workspace_b&visibility=restricted&visibility=workspace_edit&is_published=false&limit=10`,
		);
		expectAuth();
	});

	it('gets a project and accepts a new visibility value', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ ...project, visibility: 'future_mode' }),
		);
		const result = await Projects.get(ctx, { project_id: projectId });
		expect(result.visibility).toBe('future_mode');
		expect(lastCall().url).toBe(`${LOVABLE_API_BASE}/v1/projects/${projectId}`);
		expectAuth();
	});

	it('patches only the fields that were set', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(project));
		await Projects.update(ctx, { project_id: projectId, name: 'Acme' });
		const { url, init } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/projects/${projectId}`);
		expect(init.method).toBe('PATCH');
		expect(init.body).toBe(JSON.stringify({ name: 'Acme' }));
		expectAuth();
	});

	it('deletes a project on 204', async () => {
		fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			Projects.remove(ctx, { project_id: projectId }),
		).resolves.toEqual({
			deleted: true,
		});
		const { url, init } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/projects/${projectId}`);
		expect(init.method).toBe('DELETE');
		expect(init.body).toBeUndefined();
		expectAuth();
	});

	it('creates an embed URL and does not require a bearer token', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				embed_url: 'https://preview.lovable.app/?__lovable_token=abc',
				expires_at: '2026-01-15T10:30:00Z',
			}),
		);
		const result = await Projects.createEmbedUrl(ctx, {
			project_id: projectId,
			parent_origin: 'https://acme.com',
		});
		expect(result.embed_url).toContain('__lovable_token=');
		const { url, init } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/projects/${projectId}/embed-url`);
		expect(init.method).toBe('POST');
		expect(init.body).toBe(
			JSON.stringify({ parent_origin: 'https://acme.com' }),
		);
		expectAuth();
	});

	it('lists collaborators', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				data: [collaborator],
				pagination: { next_cursor: null, has_more: false },
			}),
		);
		const result = await Projects.listCollaborators(ctx, {
			project_id: projectId,
			limit: 5,
		});
		expect(result.data[0]?.access_level).toBe('admin');
		expect(lastCall().url).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/collaborators?limit=5`,
		);
		expectAuth();
	});

	it('publishes with 202 and an empty body when audience is omitted', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(deploymentRunning, 202));
		const result = await Deployments.publish(ctx, { project_id: projectId });
		expect(result.status).toBe('running');
		const { url, init } = lastCall();
		expect(url).toBe(`${LOVABLE_API_BASE}/v1/projects/${projectId}/publish`);
		expect(init.method).toBe('POST');
		expect(init.body).toBe('{}');
		expectAuth();
	});

	it('reads a deployment', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				...deploymentRunning,
				status: 'completed',
				url: 'https://acme.lovable.app',
			}),
		);
		const result = await Deployments.get(ctx, {
			project_id: projectId,
			deployment_id: deploymentId,
		});
		expect(result.url).toBe('https://acme.lovable.app');
		expect(lastCall().url).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/publish/${deploymentId}`,
		);
		expectAuth();
	});

	it('updates publish settings for a custom audience', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({
				audience: 'custom',
				audience_targets: [{ type: 'group', id: 'grp_1' }],
			}),
		);
		await Deployments.update(ctx, {
			project_id: projectId,
			audience: 'custom',
			audience_targets: [{ type: 'group', id: 'grp_1' }],
		});
		const { init } = lastCall();
		expect(init.method).toBe('PATCH');
		expect(init.body).toBe(
			JSON.stringify({
				audience: 'custom',
				audience_targets: [{ type: 'group', id: 'grp_1' }],
			}),
		);
		expectAuth();
	});

	it('unpublishes on 204', async () => {
		fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(
			Deployments.unpublish(ctx, { project_id: projectId }),
		).resolves.toEqual({ unpublished: true });
		expect(lastCall().init.method).toBe('DELETE');
		expect(lastCall().url).toBe(
			`${LOVABLE_API_BASE}/v1/projects/${projectId}/publish`,
		);
		expectAuth();
	});

	it('reads the current token', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(token));
		const result = await Identity.get(ctx, {});
		expect(result.scopes).toEqual(['projects:read', 'workspaces:read']);
		expect(lastCall().url).toBe(`${LOVABLE_API_BASE}/v1/token`);
		expectAuth();
	});

	it('rejects invalid input before calling Lovable', async () => {
		// Each `as` below forces a value the schema must refuse past the
		// compile-time type, which is the point of the case.
		const rejected = [
			Projects.get(ctx, { project_id: '..' }),
			Deployments.unpublish(ctx, { project_id: '..' }),
			Deployments.get(ctx, { project_id: projectId, deployment_id: '.' }),
			Projects.list(ctx, { workspace_id: ['ws'], query: 'a'.repeat(1001) }),
			Projects.list(ctx, { workspace_id: [] }),
			Projects.list(ctx, { workspace_id: ['ws'], limit: 101 }),
			Projects.list(ctx, { workspace_id: ['ws'], limit: 0 }),
			Projects.list(ctx, {
				workspace_id: ['ws'],
				is_in_folder: false,
				folder_id: ['fold_1'],
			}),
			Projects.list(ctx, {
				workspace_id: ['ws'],
				is_published: false,
				publish_audience: ['public'],
			}),
			Projects.update(ctx, { project_id: projectId, name: '   ' }),
			Projects.update(ctx, { project_id: projectId, name: 'a'.repeat(101) }),
			Projects.update(ctx, {
				project_id: projectId,
				visibility: 'public' as 'workspace_edit',
			}),
			Projects.createEmbedUrl(ctx, {
				project_id: projectId,
				parent_origin: 'http://acme.com',
			}),
			Projects.createEmbedUrl(ctx, {
				project_id: projectId,
				parent_origin: 'https://acme.com/app',
			}),
			Projects.createEmbedUrl(ctx, {
				project_id: projectId,
				parent_origin: 'https://Acme.com',
			}),
			Deployments.publish(ctx, {
				project_id: projectId,
				audience: 'public',
				audience_targets: [{ type: 'group', id: 'grp_1' }],
			}),
			Deployments.update(ctx, {
				project_id: projectId,
				audience: 'nope' as 'public',
			}),
		];
		for (const pending of rejected) {
			await expect(pending).rejects.toBeInstanceOf(ZodError);
		}
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('rejects a project body that is missing id', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse({ name: 'Acme' }));
		await expect(
			Projects.get(ctx, { project_id: projectId }),
		).rejects.toBeInstanceOf(ZodError);
	});

	it('counts the project search limit in code points', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(projectPage));
		await Projects.list(ctx, {
			workspace_id: ['ws'],
			query: '\u{20000}'.repeat(600),
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('fails a delete whose 200 body is not JSON instead of reporting success', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response('<html>ok</html>', {
				status: 200,
				headers: { 'content-type': 'text/html' },
			}),
		);
		await expect(
			Projects.remove(ctx, { project_id: projectId }),
		).rejects.toThrow(/valid JSON/);
	});

	it('accepts a 100-character project name', async () => {
		fetchMock.mockResolvedValueOnce(jsonResponse(project));
		await Projects.update(ctx, {
			project_id: projectId,
			name: 'a'.repeat(100),
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
