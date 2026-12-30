import { createCorsair } from 'corsair/core';
import { clerkEndpointMeta } from './endpoints';
import { clerk } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [clerk({ key, permissions: { mode: 'open' } })],
}).clerk.api;

it('organizations.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'org_123',
			name: 'Demo',
			slug: 'demo',
			created_at: 123,
			updated_at: 123,
		}),
	);
	expect(await api.organizations.create({ name: 'Demo' })).toEqual({
		id: 'org_123',
		name: 'Demo',
		slug: 'demo',
		created_at: 123,
		updated_at: 123,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.clerk.com/v1/organizations');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Demo' });
	expect(clerkEndpointMeta['organizations.create'].riskLevel).toBe('write');
});

it('organizations.update sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'org_123',
			name: 'Demo',
			slug: 'demo',
			created_at: 123,
			updated_at: 123,
		}),
	);
	expect(
		await api.organizations.update({
			organization_id: 'org_123',
			name: 'Demo',
		}),
	).toEqual({
		id: 'org_123',
		name: 'Demo',
		slug: 'demo',
		created_at: 123,
		updated_at: 123,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.clerk.com/v1/organizations/org_123');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Demo' });
	expect(clerkEndpointMeta['organizations.update'].riskLevel).toBe('write');
});

it('organizations.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ object: 'organization', deleted: true, id: 'org_123' }),
		);
	expect(
		await api.organizations.delete({ organization_id: 'org_123' }),
	).toEqual({ object: 'organization', deleted: true, id: 'org_123' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.clerk.com/v1/organizations/org_123');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(clerkEndpointMeta['organizations.delete'].riskLevel).toBe(
		'destructive',
	);
});

it('memberships.create sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'orgmem_123',
			role: 'org:member',
			permissions: [],
			created_at: 123,
			updated_at: 123,
		}),
	);
	expect(
		await api.memberships.create({
			organization_id: 'org_123',
			user_id: 'user_1',
			role: 'org:member',
		}),
	).toEqual({
		id: 'orgmem_123',
		role: 'org:member',
		permissions: [],
		created_at: 123,
		updated_at: 123,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.clerk.com/v1/organizations/org_123/memberships',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		user_id: 'user_1',
		role: 'org:member',
	});
	expect(clerkEndpointMeta['memberships.create'].riskLevel).toBe('destructive');
});

it('memberships.update sends the validated PATCH and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'orgmem_123',
			role: 'org:member',
			permissions: [],
			created_at: 123,
			updated_at: 123,
		}),
	);
	expect(
		await api.memberships.update({
			organization_id: 'org_123',
			user_id: 'user_1',
			role: 'org:member',
		}),
	).toEqual({
		id: 'orgmem_123',
		role: 'org:member',
		permissions: [],
		created_at: 123,
		updated_at: 123,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.clerk.com/v1/organizations/org_123/memberships/user_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ role: 'org:member' });
	expect(clerkEndpointMeta['memberships.update'].riskLevel).toBe('destructive');
});

it('memberships.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'orgmem_123',
			role: 'org:member',
			permissions: [],
			created_at: 123,
			updated_at: 123,
		}),
	);
	expect(
		await api.memberships.delete({
			organization_id: 'org_123',
			user_id: 'user_1',
		}),
	).toEqual({
		id: 'orgmem_123',
		role: 'org:member',
		permissions: [],
		created_at: 123,
		updated_at: 123,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.clerk.com/v1/organizations/org_123/memberships/user_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(clerkEndpointMeta['memberships.delete'].riskLevel).toBe('destructive');
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [clerk({ key, permissions: { mode: 'readonly' } })],
	}).clerk.api;
	await expect(
		readonly.organizations.create({ name: 'Demo' }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const args = { ...({ name: 'Demo' } as const), unexpectedField: true };
	await expect(api.organizations.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(api.organizations.create({ name: 'Demo' })).rejects.toThrow(
		/response/,
	);
	await expect(api.organizations.create({ name: 'Demo' })).rejects.toThrow(
		/connection failed/,
	);
	expect(wire).toHaveBeenCalledTimes(2);
});
