import { execute } from './endpoints/execute';
import { googleappsscript } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('lists Apps Script versions across two pages', async () => {
	const first = {
		versions: [{ scriptId: 'script-1', versionNumber: 1 }],
		nextPageToken: 'page-two',
	};
	const second = { versions: [{ scriptId: 'script-1', versionNumber: 2 }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const output = await execute('versions.list', ctx, {
		scriptId: 'script-1',
		pageSize: 1,
	});
	expect(output).toEqual(first);
	expect(
		await execute('versions.list', ctx, {
			scriptId: 'script-1',
			pageSize: 1,
			pageToken: output?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://script.googleapis.com/v1/projects/script-1/versions?pageSize=1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://script.googleapis.com/v1/projects/script-1/versions?pageSize=1&pageToken=page-two',
	);
});

it('preserves Google service-disabled reason without the project details', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'SERVICE_DISABLED'),
	);
	await expect(
		execute('projects.get', ctx, { scriptId: 'script-1' }),
	).rejects.toMatchObject({
		name: 'ApiError',
		status: 403,
		body: undefined,
		request: { method: 'GET', url: '/' },
		message:
			'Google API request failed with HTTP 403: PERMISSION_DENIED: SERVICE_DISABLED: The service is temporarily unavailable.',
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://script.googleapis.com/v1/projects/script-1',
	);
});

it('creates a standalone project with the documented title field', async () => {
	const response = { title: 'My Script', scriptId: 'script-1' };
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('projects.create', ctx, { body: { title: 'My Script' } }),
	).toEqual(response);
	expectRequest(http, 0, 'POST', 'https://script.googleapis.com/v1/projects', {
		title: 'My Script',
	});
});

it('deletes a deployment without a request body', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({}));
	expect(
		await execute('deployments.delete', ctx, {
			scriptId: 'script-1',
			deploymentId: 'deployment-1',
		}),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://script.googleapis.com/v1/projects/script-1/deployments/deployment-1',
	);
});

it('refreshes an expired bearer token and requests the project scope', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ scriptId: 'script-1' }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute(
			'projects.get',
			{ ...ctx, _refreshAuth: refresh },
			{ scriptId: 'script-1' },
		),
	).toEqual({ scriptId: 'script-1' });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://script.googleapis.com/v1/projects/script-1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://script.googleapis.com/v1/projects/script-1',
		undefined,
		'renewed-token',
	);
	expect(googleappsscript().oauthConfig?.scopes).toContain(
		'https://www.googleapis.com/auth/script.projects',
	);
});

it('rejects content replacement that omits the project manifest', async () => {
	const http = mockHttp();
	await expect(
		execute('projects.updateContent', ctx, {
			scriptId: 'script-1',
			body: { files: [{ name: 'Code', type: 'SERVER_JS', source: '' }] },
		}),
	).rejects.toThrow('requires an appsscript JSON manifest');
	expect(http).not.toHaveBeenCalled();
});

it('keeps the Apps Script status and excludes source excerpts from update errors', async () => {
	mockHttp().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 400,
					status: 'INVALID_ARGUMENT',
					message: 'Unexpected identifier SourceDiagnosticLabel on line 1.',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		execute('projects.updateContent', ctx, {
			scriptId: 'script-1',
			body: {
				files: [
					{
						name: 'Code',
						type: 'SERVER_JS',
						source: 'const label = "ready" SourceDiagnosticLabel;',
					},
					{
						name: 'appsscript',
						type: 'JSON',
						source: '{"timeZone":"UTC","runtimeVersion":"V8"}',
					},
				],
			},
		}),
	).rejects.toMatchObject({
		status: 400,
		message: 'Google API request failed with HTTP 400: INVALID_ARGUMENT',
		body: undefined,
	});
});
