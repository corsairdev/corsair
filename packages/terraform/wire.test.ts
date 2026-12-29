import { createCorsair } from 'corsair/core';
import { terraform } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [terraform({ key })] }).terraform.api;

it('organizations.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{ type: 'organizations', id: 'example', attributes: { name: 'example' } },
		],
		meta: { pagination: { 'current-page': 1, 'next-page': null } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.organizations.list({ page: 1, pageSize: 20 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/organizations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('organizations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.list({ page: 1, pageSize: 20 }),
	).rejects.toThrow(/response/);
});

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{ type: 'projects', id: 'prj-example', attributes: { name: 'Demo' } },
		],
		meta: { pagination: { 'current-page': 1, 'next-page': null } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.list({
			organization: 'example',
			q: 'Demo',
			page: 1,
			pageSize: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/organizations/example/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'Demo',
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.list({
			organization: 'example',
			q: 'Demo',
			page: 1,
			pageSize: 20,
		}),
	).rejects.toThrow(/response/);
});

it('workspaces.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				type: 'workspaces',
				id: 'ws-example',
				attributes: { name: 'example', locked: false },
				relationships: {
					'current-run': { data: { type: 'runs', id: 'run-example' } },
					project: { data: { type: 'projects', id: 'prj-example' } },
				},
			},
		],
		meta: { pagination: { 'current-page': 1, 'next-page': null } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workspaces.list({
			organization: 'example',
			projectIdFilter: 'prj-example',
			nameSearch: 'example',
			runStatus: 'applied',
			page: 1,
			pageSize: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/organizations/example/workspaces',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'filter[project][id]': 'prj-example',
		'search[name]': 'example',
		'filter[current-run][status]': 'applied',
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('workspaces.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workspaces.list({
			organization: 'example',
			projectIdFilter: 'prj-example',
			nameSearch: 'example',
			runStatus: 'applied',
			page: 1,
			pageSize: 20,
		}),
	).rejects.toThrow(/response/);
});

it('runs.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				type: 'runs',
				id: 'run-example',
				attributes: { status: 'applied' },
				relationships: {
					plan: { data: { type: 'plans', id: 'plan-example' } },
					apply: { data: { type: 'applies', id: 'apply-example' } },
				},
			},
		],
		meta: { pagination: { 'current-page': 1, 'next-page': null } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.list({
			workspaceId: 'ws-example',
			statuses: 'applied,planned',
			page: 1,
			pageSize: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/workspaces/ws-example/runs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'filter[status]': 'applied,planned',
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('runs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.list({
			workspaceId: 'ws-example',
			statuses: 'applied,planned',
			page: 1,
			pageSize: 20,
		}),
	).rejects.toThrow(/response/);
});

it('runs.byOrganization sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				type: 'runs',
				id: 'run-example',
				attributes: { status: 'applied' },
				relationships: {
					plan: { data: { type: 'plans', id: 'plan-example' } },
					apply: { data: { type: 'applies', id: 'apply-example' } },
				},
			},
		],
		meta: { pagination: { 'current-page': 1, 'next-page': null } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.byOrganization({
			organization: 'example',
			operations: 'plan_and_apply',
			page: 1,
			pageSize: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/organizations/example/runs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'filter[operation]': 'plan_and_apply',
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('runs.byOrganization rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.byOrganization({
			organization: 'example',
			operations: 'plan_and_apply',
			page: 1,
			pageSize: 20,
		}),
	).rejects.toThrow(/response/);
});

it('organizations.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			type: 'organizations',
			id: 'example',
			attributes: { name: 'example' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.organizations.get({ organization: 'example' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/organizations/example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('organizations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.get({ organization: 'example' }),
	).rejects.toThrow(/response/);
});

it('projects.get sends the documented GET request', async () => {
	const fixture = {
		data: { type: 'projects', id: 'prj-example', attributes: { name: 'Demo' } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.get({ projectId: 'prj-example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/projects/prj-example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('projects.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.get({ projectId: 'prj-example' })).rejects.toThrow(
		/response/,
	);
});

it('workspaces.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			type: 'workspaces',
			id: 'ws-example',
			attributes: { name: 'example', locked: false },
			relationships: {
				'current-run': { data: { type: 'runs', id: 'run-example' } },
				project: { data: { type: 'projects', id: 'prj-example' } },
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.workspaces.get({ workspaceId: 'ws-example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/workspaces/ws-example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('workspaces.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workspaces.get({ workspaceId: 'ws-example' }),
	).rejects.toThrow(/response/);
});

it('runs.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			type: 'runs',
			id: 'run-example',
			attributes: { status: 'applied' },
			relationships: {
				plan: { data: { type: 'plans', id: 'plan-example' } },
				apply: { data: { type: 'applies', id: 'apply-example' } },
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.runs.get({ runId: 'run-example' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/runs/run-example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('runs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.runs.get({ runId: 'run-example' })).rejects.toThrow(
		/response/,
	);
});

it('plans.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			type: 'plans',
			id: 'plan-example',
			attributes: {
				status: 'finished',
				'resource-additions': 1,
				'has-changes': true,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.plans.get({ planId: 'plan-example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/plans/plan-example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('plans.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.plans.get({ planId: 'plan-example' })).rejects.toThrow(
		/response/,
	);
});

it('applies.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			type: 'applies',
			id: 'apply-example',
			attributes: { status: 'finished', 'resource-additions': 1 },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.applies.get({ applyId: 'apply-example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/applies/apply-example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('applies.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.applies.get({ applyId: 'apply-example' })).rejects.toThrow(
		/response/,
	);
});

it('workspaces.byName sends the documented GET request', async () => {
	const fixture = {
		data: {
			type: 'workspaces',
			id: 'ws-example',
			attributes: { name: 'example', locked: false },
			relationships: {
				'current-run': { data: { type: 'runs', id: 'run-example' } },
				project: { data: { type: 'projects', id: 'prj-example' } },
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.workspaces.byName({ organization: 'example', name: 'example' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.terraform.io/api/v2/organizations/example/workspaces/example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(new Headers(init?.headers).get('Accept')).toBe(
		'application/vnd.api+json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('workspaces.byName rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workspaces.byName({ organization: 'example', name: 'example' }),
	).rejects.toThrow(/response/);
});
