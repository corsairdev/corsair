import { createCorsair } from 'corsair/core';
import { clerk } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [clerk({ key })] }).clerk.api;

it('organizations.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'org_123',
				name: 'Example',
				slug: 'example',
				members_count: 1,
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
		total_count: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organizations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		include_members_count: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('organizations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		}),
	).rejects.toThrow(/response/);
});

it('organizations.get sends the documented GET request', async () => {
	const fixture = {
		id: 'org_123',
		name: 'Example',
		slug: 'example',
		members_count: 1,
		created_at: 1700000000000,
		updated_at: 1700000000000,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.organizations.get({
			organization_id: 'org_123',
			include_members_count: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organizations/org_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		include_members_count: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('organizations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.organizations.get({
			organization_id: 'org_123',
			include_members_count: true,
		}),
	).rejects.toThrow(/response/);
});

it('memberships.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'orgmem_123',
				role: 'org:member',
				permissions: ['org:reports:view'],
				public_user_data: { user_id: 'user_123' },
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
		total_count: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.memberships.list({
			organization_id: 'org_123',
			limit: 10,
			offset: 0,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organizations/org_123/memberships',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('memberships.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.memberships.list({ organization_id: 'org_123', limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('roles.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'role_123',
				key: 'org:member',
				name: 'Member',
				description: null,
				created_at: 1700000000000,
				updated_at: 1700000000000,
				permissions: [
					{
						id: 'perm_123',
						key: 'org:reports:view',
						name: 'View reports',
						type: 'custom',
						created_at: 1700000000000,
						updated_at: 1700000000000,
					},
				],
			},
		],
		total_count: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.roles.list({ limit: 10, offset: 0, query: 'Member' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organization_roles',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		query: 'Member',
	});
	expect(init?.body).toBeUndefined();
});
it('roles.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.roles.list({ limit: 10, offset: 0, query: 'Member' }),
	).rejects.toThrow(/response/);
});

it('roles.get sends the documented GET request', async () => {
	const fixture = {
		id: 'role_123',
		key: 'org:member',
		name: 'Member',
		description: null,
		created_at: 1700000000000,
		updated_at: 1700000000000,
		permissions: [
			{
				id: 'perm_123',
				key: 'org:reports:view',
				name: 'View reports',
				type: 'custom',
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.roles.get({ organization_role_id: 'role_123' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organization_roles/role_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('roles.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.roles.get({ organization_role_id: 'role_123' }),
	).rejects.toThrow(/response/);
});

it('permissions.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'perm_123',
				key: 'org:reports:view',
				name: 'View reports',
				type: 'custom',
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
		total_count: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.permissions.list({ limit: 10, offset: 0, query: 'View reports' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organization_permissions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		query: 'View reports',
	});
	expect(init?.body).toBeUndefined();
});
it('permissions.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.permissions.list({ limit: 10, offset: 0, query: 'View reports' }),
	).rejects.toThrow(/response/);
});

it('permissions.get sends the documented GET request', async () => {
	const fixture = {
		id: 'perm_123',
		key: 'org:reports:view',
		name: 'View reports',
		type: 'custom',
		created_at: 1700000000000,
		updated_at: 1700000000000,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.permissions.get({ permission_id: 'perm_123' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/organization_permissions/perm_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('permissions.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.permissions.get({ permission_id: 'perm_123' }),
	).rejects.toThrow(/response/);
});

it('roleSets.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'rset_123',
				key: 'role_set:default',
				name: 'Default',
				type: 'initial',
				roles: [
					{
						id: 'role_123',
						key: 'org:member',
						name: 'Member',
						description: null,
						created_at: 1700000000000,
						updated_at: 1700000000000,
					},
				],
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
		total_count: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.roleSets.list({ limit: 10, offset: 0, query: 'Default' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.clerk.com/v1/role_sets');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '10',
		offset: '0',
		query: 'Default',
	});
	expect(init?.body).toBeUndefined();
});
it('roleSets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.roleSets.list({ limit: 10, offset: 0, query: 'Default' }),
	).rejects.toThrow(/response/);
});

it('roleSets.get sends the documented GET request', async () => {
	const fixture = {
		id: 'rset_123',
		key: 'role_set:default',
		name: 'Default',
		type: 'initial',
		roles: [
			{
				id: 'role_123',
				key: 'org:member',
				name: 'Member',
				description: null,
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
		created_at: 1700000000000,
		updated_at: 1700000000000,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.roleSets.get({ role_set_key_or_id: 'rset_123' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.clerk.com/v1/role_sets/rset_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('roleSets.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.roleSets.get({ role_set_key_or_id: 'rset_123' }),
	).rejects.toThrow(/response/);
});
