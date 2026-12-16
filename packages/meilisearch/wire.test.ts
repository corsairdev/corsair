import { createCorsair } from 'corsair/core';
import { meilisearch } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [meilisearch({ key })] }).meilisearch.api;

it('projects.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [
			{
				id: 5,
				name: 'Example',
				projectUid: 'sample',
				teamId: 3,
				resourceId: 2,
				msVersion: '1.14',
				readOnly: false,
				status: 'available',
				paused: false,
				createdAt: '2026-02-01T00:00:00Z',
				resource: {
					id: 2,
					name: 'Small',
					plan: 'grow_plan',
					regionId: 1,
					productionReady: true,
				},
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.list({
			offset: 0,
			limit: 10,
			teamId: 3,
			includeTerminated: false,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		teamId: '3',
		includeTerminated: 'false',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.list({
			offset: 0,
			limit: 10,
			teamId: 3,
			includeTerminated: false,
		}),
	).rejects.toThrow(/response/);
});

it('projects.get sends the documented GET request', async () => {
	const fixture = {
		id: 5,
		name: 'Example',
		projectUid: 'sample',
		teamId: 3,
		resourceId: 2,
		msVersion: '1.14',
		readOnly: false,
		status: 'available',
		paused: false,
		createdAt: '2026-02-01T00:00:00Z',
		resource: {
			id: 2,
			name: 'Small',
			plan: 'grow_plan',
			regionId: 1,
			productionReady: true,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.get({ id: 5 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects/5',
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
	await expect(api.projects.get({ id: 5 })).rejects.toThrow(/response/);
});

it('organizations.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [{ id: 1, name: 'Example', identifier: 'demo', isAdmin: false }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.organizations.list({ offset: 0, limit: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/organizations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('organizations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.list({ offset: 0, limit: 10 }),
	).rejects.toThrow(/response/);
});

it('organizations.get sends the documented GET request', async () => {
	const fixture = {
		id: 1,
		name: 'Example',
		identifier: 'demo',
		isAdmin: false,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.organizations.get({ id: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/organizations/1',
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
	await expect(api.organizations.get({ id: 1 })).rejects.toThrow(/response/);
});

it('teams.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [{ id: 3, name: 'Search', organizationId: 1, isAdmin: false }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.list({ offset: 0, limit: 10, organizationId: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/teams',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		organizationId: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('teams.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.list({ offset: 0, limit: 10, organizationId: 1 }),
	).rejects.toThrow(/response/);
});

it('teams.get sends the documented GET request', async () => {
	const fixture = { id: 3, name: 'Search', organizationId: 1, isAdmin: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.get({ id: 3 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/teams/3',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.get({ id: 3 })).rejects.toThrow(/response/);
});

it('versions.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [{ name: 'v1', tag: 'v1', latest: true }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.versions.list({ offset: 0, limit: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/meilisearch-versions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('versions.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.versions.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('regions.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [
			{
				id: 1,
				name: 'Ireland',
				awsRegion: 'eu-west-1',
				countryCode: 'IE',
				greenLabel: true,
				regionUrl: 'example.com',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.regions.list({ offset: 0, limit: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/regions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('regions.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.regions.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('resources.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [
			{
				id: 2,
				name: 'Small',
				plan: 'grow_plan',
				regionId: 1,
				productionReady: true,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.resources.list({
			offset: 0,
			limit: 10,
			regionId: 1,
			plan: 'grow_plan',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/resources',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		regionId: '1',
		plan: 'grow_plan',
	});
	expect(init?.body).toBeUndefined();
});
it('resources.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.resources.list({
			offset: 0,
			limit: 10,
			regionId: 1,
			plan: 'grow_plan',
		}),
	).rejects.toThrow(/response/);
});

it('addons.list sends the documented GET request', async () => {
	const fixture = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [
			{
				key: 'search_rules',
				name: 'Rules',
				pricingModel: 'flat',
				enabled: true,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.addons.list({ offset: 0, limit: 10, projectId: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects/5/addons',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('addons.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.addons.list({ offset: 0, limit: 10, projectId: 5 }),
	).rejects.toThrow(/response/);
});

it('addons.get sends the documented GET request', async () => {
	const fixture = {
		key: 'search_rules',
		name: 'Rules',
		pricingModel: 'flat',
		enabled: true,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.addons.get({ projectId: 5, key: 'search_rules' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects/5/addons/search_rules',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('addons.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.addons.get({ projectId: 5, key: 'search_rules' }),
	).rejects.toThrow(/response/);
});

it('projects.cost sends the documented GET request', async () => {
	const fixture = {
		projectId: 5,
		from: '2026-01-01',
		to: '2026-01-03',
		currency: 'USD',
		total: 1.25,
		items: [
			{
				kind: 'storage',
				quantity: 1,
				unit: 'GB-month',
				unitPrice: 1.25,
				amount: 1.25,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.cost({
			projectId: 5,
			from: '2026-01-01',
			to: '2026-01-03',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects/5/cost',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		from: '2026-01-01',
		to: '2026-01-03',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.cost rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.cost({ projectId: 5, from: '2026-01-01', to: '2026-01-03' }),
	).rejects.toThrow(/response/);
});

it('projects.usage sends the documented GET request', async () => {
	const fixture = {
		projectId: 5,
		from: '2026-01-01',
		to: '2026-01-03',
		days: [
			{
				date: '2026-01-01',
				runtime: [],
				documents: 12,
				storageGb: null,
				bandwidthBytes: null,
				searches: 0,
				chatTokens: null,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.projects.usage({
			projectId: 5,
			from: '2026-01-01',
			to: '2026-01-03',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects/5/usage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		from: '2026-01-01',
		to: '2026-01-03',
	});
	expect(init?.body).toBeUndefined();
});
it('projects.usage rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.projects.usage({ projectId: 5, from: '2026-01-01', to: '2026-01-03' }),
	).rejects.toThrow(/response/);
});

it('projects.ruleQuota sends the documented GET request', async () => {
	const fixture = { activeRules: 1, activeRulesLimit: 5, addonEnabled: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.projects.ruleQuota({ projectId: 5 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meilisearch.com/api/v2/projects/5/search-rules/quota',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('projects.ruleQuota rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.projects.ruleQuota({ projectId: 5 })).rejects.toThrow(
		/response/,
	);
});
