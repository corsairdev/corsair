import { createCorsair } from 'corsair/core';
import { activepieces } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [activepieces({ key })] }).activepieces
	.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{ id: 'aaaaaaaaaaaaaaaaaaaaa', displayName: 'Example', type: 'TEAM' },
		],
		next: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.list({ limit: 10 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ limit: '10' });
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.list({ limit: 10 })).rejects.toThrow(/response/);
});

it('flows.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'bbbbbbbbbbbbbbbbbbbbb',
				projectId: 'aaaaaaaaaaaaaaaaaaaaa',
				status: 'ENABLED',
				version: {
					id: 'ddddddddddddddddddddd',
					displayName: 'Sync',
					state: 'LOCKED',
				},
			},
		],
		next: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.flows.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			versionState: 'LOCKED',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		versionState: 'LOCKED',
	});
	expect(init?.body).toBeUndefined();
});
it('flows.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flows.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			versionState: 'LOCKED',
		}),
	).rejects.toThrow(/response/);
});

it('flows.get sends the documented GET request', async () => {
	const fixture = {
		id: 'bbbbbbbbbbbbbbbbbbbbb',
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		status: 'ENABLED',
		version: {
			id: 'ddddddddddddddddddddd',
			displayName: 'Sync',
			state: 'LOCKED',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.flows.get({
			id: 'bbbbbbbbbbbbbbbbbbbbb',
			versionId: 'ddddddddddddddddddddd',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/flows/bbbbbbbbbbbbbbbbbbbbb',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		versionId: 'ddddddddddddddddddddd',
	});
	expect(init?.body).toBeUndefined();
});
it('flows.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flows.get({
			id: 'bbbbbbbbbbbbbbbbbbbbb',
			versionId: 'ddddddddddddddddddddd',
		}),
	).rejects.toThrow(/response/);
});

it('runs.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'ccccccccccccccccccccc',
				projectId: 'aaaaaaaaaaaaaaaaaaaaa',
				flowId: 'bbbbbbbbbbbbbbbbbbbbb',
				flowVersionId: 'ddddddddddddddddddddd',
				status: 'FAILED',
				environment: 'PRODUCTION',
				failedStep: { name: 'step_1', displayName: 'Lookup' },
			},
		],
		next: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			includeArchived: false,
			failedStepName: 'step_1',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/flow-runs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		includeArchived: 'false',
		failedStepName: 'step_1',
	});
	expect(init?.body).toBeUndefined();
});
it('runs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			includeArchived: false,
			failedStepName: 'step_1',
		}),
	).rejects.toThrow(/response/);
});

it('runs.get sends the documented GET request', async () => {
	const fixture = {
		id: 'ccccccccccccccccccccc',
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		flowId: 'bbbbbbbbbbbbbbbbbbbbb',
		flowVersionId: 'ddddddddddddddddddddd',
		status: 'FAILED',
		environment: 'PRODUCTION',
		failedStep: { name: 'step_1', displayName: 'Lookup' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.runs.get({ id: 'ccccccccccccccccccccc' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/flow-runs/ccccccccccccccccccccc',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('runs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.runs.get({ id: 'ccccccccccccccccccccc' })).rejects.toThrow(
		/response/,
	);
});

it('connections.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'ccccccccccccccccccccc',
				displayName: 'Analytics',
				scope: 'PROJECT',
				pieceName: 'analytics',
				pieceVersion: '1.0.0',
				status: 'ACTIVE',
			},
		],
		next: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.connections.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			scope: 'PROJECT',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/app-connections',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		scope: 'PROJECT',
	});
	expect(init?.body).toBeUndefined();
});
it('connections.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.connections.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			scope: 'PROJECT',
		}),
	).rejects.toThrow(/response/);
});

it('connections.get sends the documented GET request', async () => {
	const fixture = {
		id: 'ccccccccccccccccccccc',
		displayName: 'Analytics',
		scope: 'PROJECT',
		pieceName: 'analytics',
		pieceVersion: '1.0.0',
		status: 'ACTIVE',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.connections.get({ id: 'ccccccccccccccccccccc' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/app-connections/ccccccccccccccccccccc',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('connections.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.connections.get({ id: 'ccccccccccccccccccccc' }),
	).rejects.toThrow(/response/);
});

it('tables.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				projectId: 'aaaaaaaaaaaaaaaaaaaaa',
				id: 'ccccccccccccccccccccc',
				name: 'Orders',
			},
		],
		next: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tables.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			cursor: 'next+/',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/tables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		cursor: 'next+/',
	});
	expect(init?.body).toBeUndefined();
});
it('tables.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tables.list({
			limit: 10,
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			cursor: 'next+/',
		}),
	).rejects.toThrow(/response/);
});

it('tables.get sends the documented GET request', async () => {
	const fixture = {
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		id: 'ccccccccccccccccccccc',
		name: 'Orders',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.tables.get({ id: 'ccccccccccccccccccccc' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/tables/ccccccccccccccccccccc',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tables.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.tables.get({ id: 'ccccccccccccccccccccc' })).rejects.toThrow(
		/response/,
	);
});

it('runs.countByStatus sends the documented GET request', async () => {
	const fixture = { data: [{ status: 'FAILED', count: 3 }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.runs.countByStatus({
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			createdAfter: '2026-01-01T00:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.activepieces.com/api/v1/flow-runs/count-by-status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		projectId: 'aaaaaaaaaaaaaaaaaaaaa',
		createdAfter: '2026-01-01T00:00:00Z',
	});
	expect(init?.body).toBeUndefined();
});
it('runs.countByStatus rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.runs.countByStatus({
			projectId: 'aaaaaaaaaaaaaaaaaaaaa',
			createdAfter: '2026-01-01T00:00:00Z',
		}),
	).rejects.toThrow(/response/);
});
