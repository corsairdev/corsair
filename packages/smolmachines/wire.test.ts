import { createCorsair } from 'corsair/core';
import { smolmachines } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [smolmachines({ key })] }).smolmachines
	.api;

it('account.usage sends the documented GET request', async () => {
	const fixture = {
		tenantId: 'sample',
		from: '2026-01-01T00:00:00Z',
		to: '2026-01-01T00:00:00Z',
		cpuHours: 0,
		diskGbHours: 0,
		egressGb: 0,
		machineCount: 1,
		memoryGbHours: 0,
		totalUptimeSeconds: 0,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.usage({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/usage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.usage rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.usage({})).rejects.toThrow(/response/);
});

it('account.get sends the documented GET request', async () => {
	const fixture = {
		tenantId: 'sample',
		status: 'active',
		effectiveMaxCpus: 4,
		effectiveMaxDiskGb: 20,
		effectiveMaxMemoryMb: 4096,
		effectiveMaxMachines: 8,
		periodUsage: {
			tenantId: 'sample',
			from: '2026-01-01T00:00:00Z',
			to: '2026-01-01T00:00:00Z',
			cpuHours: 0,
			diskGbHours: 0,
			egressGb: 0,
			machineCount: 1,
			memoryGbHours: 0,
			totalUptimeSeconds: 0,
		},
		periodCost: {
			cpuMicros: 0,
			memoryMicros: 0,
			execMicros: 0,
			totalMicros: 0,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});

it('account.plans sends the documented GET request', async () => {
	const fixture = { available: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.plans({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/account/plans',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.plans rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.plans({})).rejects.toThrow(/response/);
});

it('machines.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'm_123',
			name: 'sample',
			state: 'running',
			resources: { cpus: 1, memoryMb: 1024 },
			ephemeral: true,
			createdAt: '2026-01-01T00:00:00Z',
			updatedAt: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.list({ name: 'sample' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ name: 'sample' });
	expect(init?.body).toBeUndefined();
});
it('machines.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.list({ name: 'sample' })).rejects.toThrow(
		/response/,
	);
});

it('machines.get sends the documented GET request', async () => {
	const fixture = {
		id: 'm_123',
		name: 'sample',
		state: 'running',
		resources: { cpus: 1, memoryMb: 1024 },
		ephemeral: true,
		createdAt: '2026-01-01T00:00:00Z',
		updatedAt: '2026-01-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.get({ id: 'm_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('machines.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.get({ id: 'm_123' })).rejects.toThrow(/response/);
});

it('machines.metrics sends the documented GET request', async () => {
	const fixture = {
		machineId: 'm_123',
		at: '2026-01-01T00:00:00Z',
		state: 'running',
		vcpus: 1,
		memoryLimitMb: 1024,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.metrics({ id: 'm_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/metrics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('machines.metrics rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.metrics({ id: 'm_123' })).rejects.toThrow(
		/response/,
	);
});

it('machines.usage sends the documented GET request', async () => {
	const fixture = {
		machineId: 'm_123',
		from: '2026-01-01T00:00:00Z',
		to: '2026-01-01T00:00:00Z',
		usage: {
			tenantId: 'sample',
			from: '2026-01-01T00:00:00Z',
			to: '2026-01-01T00:00:00Z',
			cpuHours: 0,
			diskGbHours: 0,
			egressGb: 0,
			machineCount: 1,
			memoryGbHours: 0,
			totalUptimeSeconds: 0,
		},
		cost: { cpuMicros: 0, memoryMicros: 0, execMicros: 0, totalMicros: 0 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.usage({ id: 'm_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/usage',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('machines.usage rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.usage({ id: 'm_123' })).rejects.toThrow(/response/);
});

it('machines.sessions sends the documented GET request', async () => {
	const fixture = [
		{
			machineId: 'm_123',
			id: 's_1',
			createdAt: '2026-01-01T00:00:00Z',
			status: 'active',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.sessions({ id: 'm_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/sessions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('machines.sessions rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.sessions({ id: 'm_123' })).rejects.toThrow(
		/response/,
	);
});

it('machines.deletion sends the documented GET request', async () => {
	const fixture = { machineId: 'm_123', executionGone: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.deletion({ id: 'm_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/deletion',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('machines.deletion rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.deletion({ id: 'm_123' })).rejects.toThrow(
		/response/,
	);
});

it('jobs.list sends the documented GET request', async () => {
	const fixture = {
		jobs: [
			{
				id: 'j_1',
				machineId: 'm_123',
				state: 'running',
				createdAt: '2026-01-01T00:00:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.jobs.list({ id: 'm_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/jobs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('jobs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.jobs.list({ id: 'm_123' })).rejects.toThrow(/response/);
});

it('jobs.get sends the documented GET request', async () => {
	const fixture = {
		id: 'j_1',
		machineId: 'm_123',
		state: 'running',
		createdAt: '2026-01-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.jobs.get({ id: 'm_123', job_id: 'j_1' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/jobs/j_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('jobs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.jobs.get({ id: 'm_123', job_id: 'j_1' })).rejects.toThrow(
		/response/,
	);
});

it('checkpoints.list sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'cp_1',
			machineId: 'm_123',
			status: 'ready',
			sizeBytes: 123,
			arch: 'arm64',
			createdAt: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.checkpoints.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/checkpoints',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('checkpoints.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.checkpoints.list({})).rejects.toThrow(/response/);
});

it('checkpoints.get sends the documented GET request', async () => {
	const fixture = {
		id: 'cp_1',
		machineId: 'm_123',
		status: 'ready',
		sizeBytes: 123,
		arch: 'arm64',
		createdAt: '2026-01-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.checkpoints.get({ id: 'cp_1' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/checkpoints/cp_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('checkpoints.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.checkpoints.get({ id: 'cp_1' })).rejects.toThrow(/response/);
});

it('machines.checkpoints sends the documented GET request', async () => {
	const fixture = [
		{
			id: 'cp_1',
			machineId: 'm_123',
			status: 'ready',
			sizeBytes: 123,
			arch: 'arm64',
			createdAt: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.machines.checkpoints({ id: 'm_123' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/machines/m_123/checkpoints',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('machines.checkpoints rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.machines.checkpoints({ id: 'm_123' })).rejects.toThrow(
		/response/,
	);
});

it('checkpoints.restoreStatus sends the documented GET request', async () => {
	const fixture = {
		checkpointId: 'cp_1',
		machineId: 'm_123',
		requestId: 'rq_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.checkpoints.restoreStatus({ id: 'cp_1', request_id: 'rq_1' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.smolmachines.com/v1/checkpoints/cp_1/restores/rq_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('checkpoints.restoreStatus rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.checkpoints.restoreStatus({ id: 'cp_1', request_id: 'rq_1' }),
	).rejects.toThrow(/response/);
});
