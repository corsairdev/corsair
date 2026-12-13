import { createCorsair } from 'corsair/core';
import { exceptionless } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [exceptionless({ key })] }).exceptionless
	.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			name: 'Example',
			organization_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			event_count: 5,
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.list({ page: 1, limit: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.list({ page: 1, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('projects.get sends the documented GET request', async () => {
	const fixture = {
		id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
		name: 'Example',
		organization_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		event_count: 5,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.get({ id: 'bbbbbbbbbbbbbbbbbbbbbbbb' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/projects/bbbbbbbbbbbbbbbbbbbbbbbb',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('projects.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.get({ id: 'bbbbbbbbbbbbbbbbbbbbbbbb' }),
	).rejects.toThrow(/response/);
});

it('organizations.projects sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			name: 'Example',
			organization_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			event_count: 5,
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.organizations.projects({
			organizationId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			page: 1,
			limit: 10,
			filter: 'example',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/organizations/aaaaaaaaaaaaaaaaaaaaaaaa/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
		filter: 'example',
	});
	expect(init?.body).toBeUndefined();
});
it('organizations.projects rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.projects({
			organizationId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			page: 1,
			limit: 10,
			filter: 'example',
		}),
	).rejects.toThrow(/response/);
});

it('organizations.list sends the documented GET request', async () => {
	const fixture = [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Sample' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.organizations.list({ filter: 'example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/organizations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ filter: 'example' });
	expect(init?.body).toBeUndefined();
});
it('organizations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.organizations.list({ filter: 'example' })).rejects.toThrow(
		/response/,
	);
});

it('organizations.get sends the documented GET request', async () => {
	const fixture = { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Sample' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.organizations.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/organizations/aaaaaaaaaaaaaaaaaaaaaaaa',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('organizations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});

it('stacks.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'cccccccccccccccccccccccc',
			project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			type: 'error',
			title: 'Timeout',
			status: 'open',
			total_occurrences: 4,
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.stacks.list({ page: 1, limit: 10 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/stacks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('stacks.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.stacks.list({ page: 1, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('stacks.get sends the documented GET request', async () => {
	const fixture = {
		id: 'cccccccccccccccccccccccc',
		project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
		type: 'error',
		title: 'Timeout',
		status: 'open',
		total_occurrences: 4,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.stacks.get({ id: 'cccccccccccccccccccccccc' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/stacks/cccccccccccccccccccccccc',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('stacks.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.stacks.get({ id: 'cccccccccccccccccccccccc' }),
	).rejects.toThrow(/response/);
});

it('projects.stacks sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'cccccccccccccccccccccccc',
			project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			type: 'error',
			title: 'Timeout',
			status: 'open',
			total_occurrences: 4,
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.stacks({
			projectId: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			page: 1,
			limit: 10,
			filter: 'type:error',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/projects/bbbbbbbbbbbbbbbbbbbbbbbb/stacks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
		filter: 'type:error',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.stacks rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.stacks({
			projectId: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			page: 1,
			limit: 10,
			filter: 'type:error',
		}),
	).rejects.toThrow(/response/);
});

it('events.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'dddddddddddddddddddddddd',
			stack_id: 'cccccccccccccccccccccccc',
			project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			type: 'error',
			date: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.events.list({ page: 1, limit: 10 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('events.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.events.list({ page: 1, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('events.get sends the documented GET request', async () => {
	const fixture = {
		id: 'dddddddddddddddddddddddd',
		stack_id: 'cccccccccccccccccccccccc',
		project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
		type: 'error',
		date: '2026-01-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.events.get({ id: 'dddddddddddddddddddddddd' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/events/dddddddddddddddddddddddd',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('events.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.events.get({ id: 'dddddddddddddddddddddddd' }),
	).rejects.toThrow(/response/);
});

it('projects.events sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'dddddddddddddddddddddddd',
			stack_id: 'cccccccccccccccccccccccc',
			project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			type: 'error',
			date: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.events({
			projectId: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			page: 1,
			limit: 10,
			filter: 'type:error',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/projects/bbbbbbbbbbbbbbbbbbbbbbbb/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
		filter: 'type:error',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.events rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.events({
			projectId: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			page: 1,
			limit: 10,
			filter: 'type:error',
		}),
	).rejects.toThrow(/response/);
});

it('stacks.events sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'dddddddddddddddddddddddd',
			stack_id: 'cccccccccccccccccccccccc',
			project_id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			type: 'error',
			date: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.stacks.events({
			stackId: 'cccccccccccccccccccccccc',
			page: 1,
			limit: 10,
			filter: 'type:error',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.exceptionless.io/api/v2/stacks/cccccccccccccccccccccccc/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		limit: '10',
		filter: 'type:error',
	});
	expect(init?.body).toBeUndefined();
});
it('stacks.events rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.stacks.events({
			stackId: 'cccccccccccccccccccccccc',
			page: 1,
			limit: 10,
			filter: 'type:error',
		}),
	).rejects.toThrow(/response/);
});
