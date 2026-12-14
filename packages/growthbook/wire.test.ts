import { createCorsair } from 'corsair/core';
import { growthbook } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [growthbook({ key })] }).growthbook.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		limit: 10,
		offset: 0,
		count: 1,
		total: 1,
		hasMore: false,
		nextOffset: null,
		projects: [
			{
				id: 'prj_example',
				name: 'Checkout',
				dateCreated: '2026-01-01T00:00:00Z',
				dateUpdated: '2026-01-01T00:00:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.list({ limit: 10, offset: 0 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v1/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('projects.get sends the documented GET request', async () => {
	const fixture = {
		project: {
			id: 'prj_example',
			name: 'Checkout',
			dateCreated: '2026-01-01T00:00:00Z',
			dateUpdated: '2026-01-01T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.get({ id: 'prj_example' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v1/projects/prj_example',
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
	await expect(api.projects.get({ id: 'prj_example' })).rejects.toThrow(
		/response/,
	);
});

it('environments.list sends the documented GET request', async () => {
	const fixture = {
		environments: [
			{
				id: 'production',
				projects: ['prj_example'],
				isProduction: true,
				defaultState: false,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.environments.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v1/environments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('environments.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.environments.list({})).rejects.toThrow(/response/);
});

it('features.keys sends the documented GET request', async () => {
	const fixture = ['checkout.cart'];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.features.keys({ projectId: 'prj_example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v2/feature-keys',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		projectId: 'prj_example',
	});
	expect(init?.body).toBeUndefined();
});
it('features.keys rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.features.keys({ projectId: 'prj_example' })).rejects.toThrow(
		/response/,
	);
});

it('features.list sends the documented GET request', async () => {
	const fixture = {
		limit: 10,
		offset: 0,
		count: 1,
		total: 1,
		hasMore: false,
		nextOffset: null,
		features: [
			{
				id: 'checkout.cart',
				project: 'prj_example',
				valueType: 'boolean',
				tags: ['cart'],
				archived: false,
				environments: { production: { enabled: true } },
				revision: { version: 1, date: '2026-01-01T00:00:00Z' },
				dateCreated: '2026-01-01T00:00:00Z',
				dateUpdated: '2026-01-01T00:00:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.features.list({
			limit: 10,
			offset: 0,
			projectId: 'prj_example',
			archived: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v2/features',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		projectId: 'prj_example',
		archived: 'false',
	});
	expect(init?.body).toBeUndefined();
});
it('features.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.features.list({
			limit: 10,
			offset: 0,
			projectId: 'prj_example',
			archived: false,
		}),
	).rejects.toThrow(/response/);
});

it('features.get sends the documented GET request', async () => {
	const fixture = {
		feature: {
			id: 'checkout.cart',
			project: 'prj_example',
			valueType: 'boolean',
			tags: ['cart'],
			archived: false,
			environments: { production: { enabled: true } },
			revision: { version: 1, date: '2026-01-01T00:00:00Z' },
			dateCreated: '2026-01-01T00:00:00Z',
			dateUpdated: '2026-01-01T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.features.get({ id: 'checkout.cart' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v2/features/checkout.cart',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('features.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.features.get({ id: 'checkout.cart' })).rejects.toThrow(
		/response/,
	);
});

it('experiments.list sends the documented GET request', async () => {
	const fixture = {
		limit: 10,
		offset: 0,
		count: 1,
		total: 1,
		hasMore: false,
		nextOffset: null,
		experiments: [
			{
				id: 'exp_example',
				name: 'Checkout flow',
				trackingKey: 'checkout',
				project: 'prj_example',
				tags: ['cart'],
				archived: false,
				status: 'stopped',
				type: 'standard',
				linkedFeatures: ['checkout.cart'],
				resultSummary: { status: 'won', winner: 'B' },
				dateCreated: '2026-01-01T00:00:00Z',
				dateUpdated: '2026-01-01T00:00:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.experiments.list({
			limit: 10,
			offset: 0,
			projectId: 'prj_example',
			status: 'stopped',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v1/experiments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		projectId: 'prj_example',
		status: 'stopped',
	});
	expect(init?.body).toBeUndefined();
});
it('experiments.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.experiments.list({
			limit: 10,
			offset: 0,
			projectId: 'prj_example',
			status: 'stopped',
		}),
	).rejects.toThrow(/response/);
});

it('experiments.get sends the documented GET request', async () => {
	const fixture = {
		experiment: {
			id: 'exp_example',
			name: 'Checkout flow',
			trackingKey: 'checkout',
			project: 'prj_example',
			tags: ['cart'],
			archived: false,
			status: 'stopped',
			type: 'standard',
			linkedFeatures: ['checkout.cart'],
			resultSummary: { status: 'won', winner: 'B' },
			dateCreated: '2026-01-01T00:00:00Z',
			dateUpdated: '2026-01-01T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.experiments.get({ id: 'exp_example' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.growthbook.io/api/v1/experiments/exp_example',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('experiments.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.experiments.get({ id: 'exp_example' })).rejects.toThrow(
		/response/,
	);
});
