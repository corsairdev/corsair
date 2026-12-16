import { createCorsair } from 'corsair/core';
import { unleash } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [unleash({ key, instance: 'demo' })] })
	.unleash.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		version: 1,
		projects: [{ name: 'Search', id: 'search', featureCount: 5 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.list({ archived: false })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ archived: 'false' });
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.list({ archived: false })).rejects.toThrow(
		/response/,
	);
});

it('projects.overview sends the documented GET request', async () => {
	const fixture = {
		version: 1,
		name: 'Search',
		environments: [{ environment: 'production' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.overview({ projectId: 'search' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/projects/search/overview',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('projects.overview rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.overview({ projectId: 'search' })).rejects.toThrow(
		/response/,
	);
});

it('environments.list sends the documented GET request', async () => {
	const fixture = {
		version: 1,
		environments: [{ name: 'production', type: 'production', enabled: true }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.environments.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/environments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('environments.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.environments.list({})).rejects.toThrow(/response/);
});

it('environments.get sends the documented GET request', async () => {
	const fixture = { name: 'production', type: 'production', enabled: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.environments.get({ name: 'production' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/environments/production',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('environments.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.environments.get({ name: 'production' })).rejects.toThrow(
		/response/,
	);
});

it('projects.environments sends the documented GET request', async () => {
	const fixture = {
		version: 1,
		environments: [{ name: 'production', type: 'production', enabled: true }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.environments({ projectId: 'search' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/environments/project/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('projects.environments rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.environments({ projectId: 'search' }),
	).rejects.toThrow(/response/);
});

it('flags.search sends the documented GET request', async () => {
	const fixture = {
		features: [{ name: 'fast-search', project: 'search', type: 'release' }],
		total: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.flags.search({
			query: 'fast',
			project: 'IS:search',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/search/features',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'fast',
		project: 'IS:search',
		limit: '10',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('flags.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flags.search({
			query: 'fast',
			project: 'IS:search',
			limit: 10,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('flags.types sends the documented GET request', async () => {
	const fixture = {
		version: 1,
		types: [{ id: 'release', name: 'Release', lifetimeDays: 40 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.flags.types({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/feature-types',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('flags.types rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.flags.types({})).rejects.toThrow(/response/);
});

it('flags.tags sends the documented GET request', async () => {
	const fixture = { version: 1, tags: [{ type: 'simple', value: 'search' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.flags.tags({ featureName: 'fast-search' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/features/fast-search/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('flags.tags rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.flags.tags({ featureName: 'fast-search' })).rejects.toThrow(
		/response/,
	);
});

it('flags.environment sends the documented GET request', async () => {
	const fixture = { name: 'production', type: 'production', enabled: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.flags.environment({
			projectId: 'search',
			featureName: 'fast-search',
			environment: 'production',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/projects/search/features/fast-search/environments/production',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('flags.environment rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flags.environment({
			projectId: 'search',
			featureName: 'fast-search',
			environment: 'production',
		}),
	).rejects.toThrow(/response/);
});

it('flags.variants sends the documented GET request', async () => {
	const fixture = { version: 1, variants: [{ name: 'blue', weight: 500 }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.flags.variants({
			projectId: 'search',
			featureName: 'fast-search',
			environment: 'production',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.app.unleash-hosted.com/api/admin/projects/search/features/fast-search/environments/production/variants',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('flags.variants rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flags.variants({
			projectId: 'search',
			featureName: 'fast-search',
			environment: 'production',
		}),
	).rejects.toThrow(/response/);
});
