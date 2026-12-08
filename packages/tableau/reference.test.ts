import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { tableau } from './index';

// Tableau Authentication Methods and Projects Methods, API 3.30.
const siteId = '9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d';
const projectId = '1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e';
const mockPat = 'test-only-pat';
const sessionToken = 'test-only-session';
const createdProject = {
	parentProjectId: 'afe6f0b8-cb10-11e7-9fd4-db8b61369aa5',
	name: 'Update-Project-Name',
	description: 'This is the new description after the project update',
	contentPermissions: 'ManagedByOwner',
	owner: { id: 'abc12e4e-5d6d-7c8c-9b0b-1a2a3f4f5e90' },
};

let testNumber = 0;
function connect() {
	const tokenName = `reference-pat-${++testNumber}`;
	const corsair = createCorsair({
		plugins: [
			tableau({
				key: mockPat,
				instanceUrl: 'https://tableau.example.test',
				tokenName,
				siteContentUrl: 'sandbox',
			}),
		],
	});
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	fetchMock.mockResolvedValueOnce(
		Response.json({
			credentials: {
				token: sessionToken,
				site: { id: siteId, contentUrl: 'sandbox' },
				user: { id: 'abc12e4e-5d6d-7c8c-9b0b-1a2a3f4f5e90' },
			},
		}),
	);
	return { api: corsair.tableau.api, fetchMock, tokenName };
}

afterEach(() => jest.restoreAllMocks());

it('uses the PAT name and secret only to acquire a site session', async () => {
	const { api, fetchMock, tokenName } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ projects: { project: [] } }));
	await api.projects.list({});
	const [signInUrl, signIn] = fetchMock.mock.calls[0] ?? [];
	expect(signInUrl).toBe('https://tableau.example.test/api/3.30/auth/signin');
	expect(signIn?.method).toBe('POST');
	expect(signIn?.redirect).toBe('error');
	expect(JSON.parse(String(signIn?.body))).toEqual({
		credentials: {
			personalAccessTokenName: tokenName,
			personalAccessTokenSecret: mockPat,
			site: { contentUrl: 'sandbox' },
		},
	});
	const [url, read] = fetchMock.mock.calls[1] ?? [];
	expect(url).toBe(
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects',
	);
	expect(read?.method).toBe('GET');
	expect(new Headers(read?.headers).get('X-Tableau-Auth')).toBe(sessionToken);
	expect(read?.body).toBeUndefined();
});

it('follows classic page numbers using the same signed-in session', async () => {
	const { api, fetchMock } = connect();
	const first = {
		pagination: { pageNumber: '1', pageSize: '1', totalAvailable: '2' },
		projects: {
			project: [
				{
					id: 'fae56e51-fbee-4eab-a9af-d8283cc0ed77',
					name: 'TestNestProject',
					description: '',
					contentPermissions: 'LockedToProject',
				},
			],
		},
	};
	const second = {
		pagination: { pageNumber: '2', pageSize: '1', totalAvailable: '2' },
		projects: { project: [{ id: projectId, name: createdProject.name }] },
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.projects.list({ pageSize: 1, pageNumber: 1 });
	expect(page).toEqual(first);
	await expect(
		api.projects.list({
			pageSize: 1,
			pageNumber: Number(page.pagination?.pageNumber) + 1,
		}),
	).resolves.toEqual(second);
	expect(
		fetchMock.mock.calls.map(([url, init]) => [url, init?.method]),
	).toEqual([
		['https://tableau.example.test/api/3.30/auth/signin', 'POST'],
		[
			'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects?pageSize=1&pageNumber=1',
			'GET',
		],
		[
			'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects?pageSize=1&pageNumber=2',
			'GET',
		],
	]);
});

it('sends the documented JSON project request and preserves the response', async () => {
	const { api, fetchMock } = connect();
	const response = {
		project: {
			id: projectId,
			...createdProject,
			controllingPermissionsProjectId: projectId,
		},
	};
	fetchMock.mockResolvedValueOnce(Response.json(response, { status: 201 }));
	await expect(
		api.projects.create({ project: createdProject }),
	).resolves.toEqual(response);
	const [url, init] = fetchMock.mock.calls[1] ?? [];
	expect(url).toBe(
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects',
	);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		project: {
			parentProjectId: 'afe6f0b8-cb10-11e7-9fd4-db8b61369aa5',
			name: 'Update-Project-Name',
			description: 'This is the new description after the project update',
			contentPermissions: 'ManagedByOwner',
			owner: { id: 'abc12e4e-5d6d-7c8c-9b0b-1a2a3f4f5e90' },
		},
	});
});

it('treats a 204 from the literal project delete route as success', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.projects.delete({ projectId })).resolves.toEqual({
		success: true,
	});
	const [url, init] = fetchMock.mock.calls[1] ?? [];
	expect(url).toBe(
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects/1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it('maps Tableau 404005 to the not-found handler and keeps its reason', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: '404005',
					summary: 'Project not found',
					detail: 'The project is not found on this site.',
				},
			},
			{ status: 404 },
		),
	);
	const error = await api.projects
		.delete({ projectId })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as ApiError)).toBe(true);
	expect(error).toMatchObject({
		status: 404,
		message: 'Tableau 404 (404005): Project not found',
	});
	expect(fetchMock.mock.calls[1]?.[0]).toBe(
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects/1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e',
	);
	expect(fetchMock.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it('renews an expired session once and sends the new token', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: '401002', summary: 'Unauthorized Access' } },
			{ status: 401 },
		),
	);
	fetchMock.mockResolvedValueOnce(
		Response.json({
			credentials: { token: 'renewed-session', site: { id: siteId } },
		}),
	);
	fetchMock.mockResolvedValueOnce(Response.json({ projects: { project: [] } }));
	await expect(api.projects.list({})).resolves.toEqual({
		projects: { project: [] },
	});
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://tableau.example.test/api/3.30/auth/signin',
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects',
		'https://tableau.example.test/api/3.30/auth/signin',
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/projects',
	]);
	expect(
		new Headers(fetchMock.mock.calls[3]?.[1]?.headers).get('X-Tableau-Auth'),
	).toBe('renewed-session');
});

it('uses Tableau collections query names on both list routes', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ pageNumber: 2, pageSize: 25, items: [] }),
	);
	fetchMock.mockResolvedValueOnce(
		Response.json({ pageNumber: 2, pageSize: 25, items: [] }),
	);
	await api.collections.list({
		pageNumber: 2,
		pageSize: 25,
		sort: 'name:desc',
	});
	await api.collections.items.list({
		luid: projectId,
		pageNumber: 2,
		pageSize: 25,
		sort: 'position:asc',
	});
	expect(fetchMock.mock.calls.slice(1).map(([url]) => url)).toEqual([
		'https://tableau.example.test/api/-/collections?pageNumber=2&pageSize=25&sort=name%3Adesc',
		'https://tableau.example.test/api/-/collections/1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e/items?pageNumber=2&pageSize=25&sort=position%3Aasc',
	]);
});

it('preserves grouped content and pagination in Tableau search results', async () => {
	const { api, fetchMock } = connect();
	const item = {
		content: { workbook: [{ name: 'Superstore' }] },
		uri: '/workbooks/1',
	};
	const response = { hits: { items: [item], total: 1, pageIndex: 0 } };
	fetchMock.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.content.search({ terms: 'sales', order_by: 'hitsTotal:asc' }),
	).resolves.toEqual(response);
	expect(fetchMock.mock.calls[1]?.[0]).toBe(
		'https://tableau.example.test/api/-/search?order_by=hitsTotal%3Aasc&terms=sales',
	);
});

it('looks up both requested Pulse subscription LUIDs', async () => {
	const { api, fetchMock } = connect();
	const first = { id: projectId, metric_id: siteId };
	const second = { id: siteId, metric_id: projectId };
	fetchMock.mockResolvedValueOnce(Response.json({ subscription: first }));
	fetchMock.mockResolvedValueOnce(Response.json({ subscription: second }));
	await expect(
		api.pulse.subscriptions.getMany({ subscriptionIds: [projectId, siteId] }),
	).resolves.toEqual({
		subscriptions: [first, second],
	});
	expect(fetchMock.mock.calls.slice(1).map(([url]) => url)).toEqual([
		'https://tableau.example.test/api/-/pulse/subscriptions/1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e',
		'https://tableau.example.test/api/-/pulse/subscriptions/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d',
	]);
});

it('uses vf_ query keys on a view CSV export', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		new Response('Region,Sales\nWest,12\n', {
			headers: { 'Content-Type': 'text/csv' },
		}),
	);
	await api.views.downloadCsv({
		viewId: projectId,
		viewFilters: { Region: 'West' },
	});
	expect(fetchMock.mock.calls[1]?.[0]).toBe(
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/views/1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e/data?vf_Region=West',
	);
});

it('never forwards a Tableau session header to another origin', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.redirect('https://another-tableau-host.test/projects', 307),
	);
	await expect(api.projects.list({})).rejects.toThrow(
		/unsafe or repeated redirect/,
	);
	expect(fetchMock).toHaveBeenCalledTimes(2);
	expect(fetchMock.mock.calls[1]?.[1]?.redirect).toBe('manual');
});

it('shares one sign-in across concurrent calls with the same PAT', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ projects: { project: [] } }));
	fetchMock.mockResolvedValueOnce(Response.json({ projects: { project: [] } }));
	await Promise.all([api.projects.list({}), api.projects.list({})]);
	expect(
		fetchMock.mock.calls.filter(([url]) =>
			String(url).endsWith('/auth/signin'),
		),
	).toHaveLength(1);
});

it('follows a same-origin Tableau redirect with its session header', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.redirect('https://tableau.example.test/projects', 307),
	);
	fetchMock.mockResolvedValueOnce(Response.json({ projects: { project: [] } }));
	await expect(api.projects.list({})).resolves.toEqual({
		projects: { project: [] },
	});
	expect(fetchMock.mock.calls[2]?.[0]).toBe(
		'https://tableau.example.test/projects',
	);
	expect(
		new Headers(fetchMock.mock.calls[2]?.[1]?.headers).get('X-Tableau-Auth'),
	).toBe(sessionToken);
});

it('redacts Tableau webhook destination echoes in both URL and XML form', async () => {
	const { api, fetchMock } = connect();
	const destinationUrl =
		'https://my-server/notifications?region=west&token=warehouse-mock';
	const escaped = destinationUrl.replaceAll('&', '&amp;');
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: '400000',
					summary: 'Destination rejected',
					detail: `Could not use ${destinationUrl} or ${escaped}`,
				},
			},
			{ status: 400 },
		),
	);
	const error = await api.webhooks
		.create({
			webhook: {
				name: 'Workbook updates',
				event: 'WorkbookCreated',
				destinationUrl,
			},
		})
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		message: 'Tableau 400 (400000): Destination rejected',
	});
	expect(JSON.stringify(error)).not.toContain('warehouse-mock');
});

it('keeps default-tenant Tableau connection settings out of a named tenant', async () => {
	const { resolveTableauConnection } = await import('./auth');
	await expect(
		resolveTableauConnection({
			tenantId: 'operations',
			options: {
				instanceUrl: 'https://10ax.online.tableau.com',
				tokenName: 'Central',
				siteContentUrl: 'Central',
				apiVersion: '3.28',
			},
			keys: {
				get_instance_url: async () => 'https://prod-ca-a.online.tableau.com',
				get_token_name: async () => 'Operations',
				get_site_content_url: async () => 'West',
				get_api_version: async () => '3.29',
			},
		}),
	).resolves.toEqual({
		base: 'https://prod-ca-a.online.tableau.com',
		tokenName: 'Operations',
		siteContentUrl: 'West',
		version: '3.29',
	});
});

it('renews an expired session while preserving crosstab filter arguments', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: '401002',
					summary: 'Invalid authentication credentials',
				},
			},
			{ status: 401 },
		),
	);
	fetchMock.mockResolvedValueOnce(
		Response.json({
			credentials: { token: 'test-renewed-session', site: { id: siteId } },
		}),
	);
	fetchMock.mockResolvedValueOnce(
		new Response(new Uint8Array([80, 75, 3, 4]), {
			headers: {
				'content-type':
					'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
			},
		}),
	);
	await api.views.downloadCrosstab({
		viewId: projectId,
		viewFilters: { RegionCode: '401002' },
	});
	expect(fetchMock.mock.calls[1]?.[0]).toBe(
		'https://tableau.example.test/api/3.30/sites/9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d/views/1f2f3e4e-5d6d-7c8c-9b0b-1a2a3f4f5e6e/crosstab/excel?vf_RegionCode=401002',
	);
	expect(fetchMock.mock.calls[3]?.[0]).toBe(fetchMock.mock.calls[1]?.[0]);
	expect(
		new Headers(fetchMock.mock.calls[3]?.[1]?.headers).get('X-Tableau-Auth'),
	).toBe('test-renewed-session');
});

it('keeps an upstream 503 retryable even when its error stream is unreadable', async () => {
	const { api, fetchMock } = connect();
	const broken = new ReadableStream({
		start(controller) {
			controller.error(new Error('connection closed'));
		},
	});
	fetchMock.mockResolvedValueOnce(
		new Response(broken, { status: 503, statusText: 'Service Unavailable' }),
	);
	fetchMock.mockResolvedValueOnce(Response.json({ projects: { project: [] } }));
	await expect(api.projects.list({})).resolves.toEqual({
		projects: { project: [] },
	});
	expect(fetchMock).toHaveBeenCalledTimes(3);
});
