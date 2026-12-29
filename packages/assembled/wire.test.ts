import { createCorsair } from 'corsair/core';
import { assembled } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [assembled({ key })] }).assembled.api;

it('teams.list sends the documented GET request', async () => {
	const fixture = {
		teams: {
			'005e7108-c85c-41d1-a945-4a8dc58c4399': {
				id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				name: 'Support',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/teams',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.list({})).rejects.toThrow(/response/);
});

it('queues.list sends the documented GET request', async () => {
	const fixture = {
		queues: {
			'005e7108-c85c-41d1-a945-4a8dc58c4399': {
				id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				name: 'Support',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.queues.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/queues',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('queues.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.queues.list({})).rejects.toThrow(/response/);
});

it('sites.list sends the documented GET request', async () => {
	const fixture = {
		sites: {
			'005e7108-c85c-41d1-a945-4a8dc58c4399': {
				id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				name: 'Support',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.sites.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/sites',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('sites.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.sites.list({})).rejects.toThrow(/response/);
});

it('skills.list sends the documented GET request', async () => {
	const fixture = {
		skills: {
			'005e7108-c85c-41d1-a945-4a8dc58c4399': {
				id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				name: 'Support',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.skills.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/skills',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('skills.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.skills.list({})).rejects.toThrow(/response/);
});

it('roles.list sends the documented GET request', async () => {
	const fixture = {
		roles: {
			'005e7108-c85c-41d1-a945-4a8dc58c4399': {
				id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				name: 'Support',
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.roles.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/roles',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('roles.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.roles.list({})).rejects.toThrow(/response/);
});

it('people.list sends the documented GET request', async () => {
	const fixture = {
		people: {
			'8ce1939e-cc6c-48e8-b0ef-a2326b562082': {
				id: '8ce1939e-cc6c-48e8-b0ef-a2326b562082',
				first_name: 'Alex',
				staffable: true,
				teams: ['005e7108-c85c-41d1-a945-4a8dc58c4399'],
				agent_id: '03537627-0a90-4718-a99d-11eb677bbe71',
			},
		},
		total: 1,
		limit: 20,
		offset: 0,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.people.list({
			team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			limit: 20,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/people',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
		limit: '20',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('people.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.people.list({
			team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			limit: 20,
			offset: 0,
		}),
	).rejects.toThrow(/response/);
});

it('people.get sends the documented GET request', async () => {
	const fixture = {
		id: '8ce1939e-cc6c-48e8-b0ef-a2326b562082',
		first_name: 'Alex',
		staffable: true,
		teams: ['005e7108-c85c-41d1-a945-4a8dc58c4399'],
		agent_id: '03537627-0a90-4718-a99d-11eb677bbe71',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.people.get({ id: '8ce1939e-cc6c-48e8-b0ef-a2326b562082' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/people/8ce1939e-cc6c-48e8-b0ef-a2326b562082',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('people.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.people.get({ id: '8ce1939e-cc6c-48e8-b0ef-a2326b562082' }),
	).rejects.toThrow(/response/);
});

it('activities.types sends the documented GET request', async () => {
	const fixture = {
		activity_types: {
			'005e7108-c85c-41d1-a945-4a8dc58c4399': {
				id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				name: 'Shift',
				productive: true,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.activities.types({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/activity_types',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('activities.types rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.activities.types({})).rejects.toThrow(/response/);
});

it('activities.list sends the documented GET request', async () => {
	const fixture = {
		activities: {
			'shift-1': {
				id: '8ce1939e-cc6c-48e8-b0ef-a2326b562082',
				agent_id: '03537627-0a90-4718-a99d-11eb677bbe71',
				type_id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				id_with_timestamps: 'shift-1',
				start_time: 1710000000,
				end_time: 1710003600,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.activities.list({
			start_time: 1710000000,
			end_time: 1710086400,
			team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.assembledhq.com/v0/activities',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('API-Version')).toBe('2025-04-15');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(key + ':').toString('base64'),
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		start_time: '1710000000',
		end_time: '1710086400',
		team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
	});
	expect(init?.body).toBeUndefined();
});
it('activities.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.activities.list({
			start_time: 1710000000,
			end_time: 1710086400,
			team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
		}),
	).rejects.toThrow(/response/);
});
