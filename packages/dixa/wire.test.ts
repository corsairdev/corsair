import { createCorsair } from 'corsair/core';
import { dixa } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [dixa({ key })] }).dixa.api;

it('teams.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{ id: '005e7108-c85c-41d1-a945-4a8dc58c4399', name: 'Customer support' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.teams.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://dev.dixa.io/v1/teams');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.list({})).rejects.toThrow(/response/);
});

it('teams.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			name: 'Customer support',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.get({ teamId: '005e7108-c85c-41d1-a945-4a8dc58c4399' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/teams/005e7108-c85c-41d1-a945-4a8dc58c4399',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.get({ teamId: '005e7108-c85c-41d1-a945-4a8dc58c4399' }),
	).rejects.toThrow(/response/);
});

it('teams.members sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: '93b885ad-fe0d-3089-8df6-34904fd59f71', name: 'Agent One' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.members({ teamId: '005e7108-c85c-41d1-a945-4a8dc58c4399' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/teams/005e7108-c85c-41d1-a945-4a8dc58c4399/agents',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('teams.members rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.members({ teamId: '005e7108-c85c-41d1-a945-4a8dc58c4399' }),
	).rejects.toThrow(/response/);
});

it('teams.presence sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				userId: '93b885ad-fe0d-3089-8df6-34904fd59f71',
				requestTime: '2026-07-01T12:00:00Z',
				connectionStatus: 'Online',
				activeChannels: ['Email'],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.presence({
			teamId: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			pageLimit: 10,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/teams/005e7108-c85c-41d1-a945-4a8dc58c4399/presence',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ pageLimit: '10' });
	expect(init?.body).toBeUndefined();
});
it('teams.presence rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.presence({
			teamId: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			pageLimit: 10,
		}),
	).rejects.toThrow(/response/);
});

it('agents.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '93b885ad-fe0d-3089-8df6-34904fd59f71',
				displayName: 'Agent One',
				createdAt: '2026-01-01T12:00:00Z',
				roles: ['Agent'],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.agents.list({ pageLimit: 10 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://dev.dixa.io/v1/agents');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ pageLimit: '10' });
	expect(init?.body).toBeUndefined();
});
it('agents.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.agents.list({ pageLimit: 10 })).rejects.toThrow(/response/);
});

it('agents.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '93b885ad-fe0d-3089-8df6-34904fd59f71',
			displayName: 'Agent One',
			createdAt: '2026-01-01T12:00:00Z',
			roles: ['Agent'],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.agents.get({ agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/agents/93b885ad-fe0d-3089-8df6-34904fd59f71',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('agents.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.agents.get({ agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71' }),
	).rejects.toThrow(/response/);
});

it('agents.teams sends the documented GET request', async () => {
	const fixture = { data: [{ id: '005e7108-c85c-41d1-a945-4a8dc58c4399' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.agents.teams({ agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/agents/93b885ad-fe0d-3089-8df6-34904fd59f71/teams',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('agents.teams rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.agents.teams({ agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71' }),
	).rejects.toThrow(/response/);
});

it('agents.presence sends the documented GET request', async () => {
	const fixture = {
		data: {
			userId: '93b885ad-fe0d-3089-8df6-34904fd59f71',
			requestTime: '2026-07-01T12:00:00Z',
			connectionStatus: 'Online',
			activeChannels: ['Email'],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.agents.presence({
			agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/agents/93b885ad-fe0d-3089-8df6-34904fd59f71/presence',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('agents.presence rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.agents.presence({ agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71' }),
	).rejects.toThrow(/response/);
});

it('queues.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '0bf82493-ae46-4c49-aa29-0422136269be',
				name: 'Help',
				isDefault: true,
				organizationId: '005e7108-c85c-41d1-a945-4a8dc58c4399',
				slaCalculationMethod: 'AbandonedIgnored',
				priority: 1,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.queues.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://dev.dixa.io/v1/queues');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('queues.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.queues.list({})).rejects.toThrow(/response/);
});

it('queues.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '0bf82493-ae46-4c49-aa29-0422136269be',
			name: 'Help',
			isDefault: true,
			organizationId: '005e7108-c85c-41d1-a945-4a8dc58c4399',
			slaCalculationMethod: 'AbandonedIgnored',
			priority: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.queues.get({ queueId: '0bf82493-ae46-4c49-aa29-0422136269be' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/queues/0bf82493-ae46-4c49-aa29-0422136269be',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('queues.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.queues.get({ queueId: '0bf82493-ae46-4c49-aa29-0422136269be' }),
	).rejects.toThrow(/response/);
});

it('queues.members sends the documented GET request', async () => {
	const fixture = {
		data: [{ agentId: '93b885ad-fe0d-3089-8df6-34904fd59f71', priority: 1 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.queues.members({
			queueId: '0bf82493-ae46-4c49-aa29-0422136269be',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/queues/0bf82493-ae46-4c49-aa29-0422136269be/members',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('queues.members rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.queues.members({ queueId: '0bf82493-ae46-4c49-aa29-0422136269be' }),
	).rejects.toThrow(/response/);
});

it('hours.list sends the documented GET request', async () => {
	const fixture = {
		data: {
			schedules: [
				{ id: '99b461a6-89c1-4d4b-8b71-34ba9f812ecc', name: 'Weekdays' },
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.hours.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/business-hours/schedules',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('hours.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.hours.list({})).rejects.toThrow(/response/);
});

it('hours.status sends the documented GET request', async () => {
	const fixture = { data: { isOpen: true, timestamp: '2026-07-01T12:00:00Z' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.hours.status({
			scheduleId: '99b461a6-89c1-4d4b-8b71-34ba9f812ecc',
			timestamp: '2026-07-01T12:00:00Z',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://dev.dixa.io/v1/business-hours/schedules/99b461a6-89c1-4d4b-8b71-34ba9f812ecc/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		timestamp: '2026-07-01T12:00:00Z',
	});
	expect(init?.body).toBeUndefined();
});
it('hours.status rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.hours.status({
			scheduleId: '99b461a6-89c1-4d4b-8b71-34ba9f812ecc',
			timestamp: '2026-07-01T12:00:00Z',
		}),
	).rejects.toThrow(/response/);
});
