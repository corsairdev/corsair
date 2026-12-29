// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// Credential tests supply partial account contexts to exercise missing getters and keys.
jest.mock('node:timers/promises', () => ({ setTimeout: async () => {} }));

import { createCorsair } from 'corsair/core';
import { cratesio } from './index';

const transport = jest.spyOn(globalThis, 'fetch');
const key = 'test-only-credential';
const {
	cratesio: { api },
} = createCorsair({ plugins: [cratesio({ key })] });
const publicOnly = createCorsair({ plugins: [cratesio()] }).cratesio.api;
const reply = (value: unknown) =>
	new Response(JSON.stringify(value), {
		headers: { 'Content-Type': 'application/json' },
	});
beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected request'));
});
afterAll(() => transport.mockRestore());

it('versions.yank uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply({ ok: true }));
	expect(
		await api.versions.yank({ name: 'example', version: '1.0.0' }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crates/example/1.0.0/yank');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('versions.unyank uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply({ ok: true }));
	expect(
		await api.versions.unyank({ name: 'example', version: '1.0.0' }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crates/example/1.0.0/unyank');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('owners.add uses a scoped authenticated PUT', async () => {
	transport.mockResolvedValueOnce(reply({ ok: true, msg: 'Done' }));
	expect(
		await api.owners.add({ name: 'example', owners: ['example-user'] }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crates/example/owners');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PUT', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ owners: ['example-user'] });
});

it('owners.remove uses a scoped authenticated DELETE', async () => {
	transport.mockResolvedValueOnce(reply({ ok: true, msg: 'Done' }));
	expect(
		await api.owners.remove({ name: 'example', owners: ['example-user'] }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crates/example/owners');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'DELETE', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ owners: ['example-user'] });
});

it('invitations.forCrate uses a scoped authenticated GET', async () => {
	transport.mockResolvedValueOnce(
		reply({
			crate_owner_invitations: [
				{
					id: 7,
					state: 'pending',
					invitee_id: 2,
					inviter_id: 3,
					crate_id: 4,
					crate_name: 'example',
					created_at: '2026-01-01',
					expires_at: '2026-02-01',
				},
			],
			meta: { next_page: null },
			users: [],
		}),
	);
	expect(
		await api.invitations.forCrate({ crate_name: 'example' }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain(
		'/api/v1/crate_owner_invitations?crate_name=example',
	);
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'GET', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
});

it('invitations.received uses a scoped authenticated GET', async () => {
	transport.mockResolvedValueOnce(
		reply({
			crate_owner_invitations: [
				{
					id: 7,
					state: 'pending',
					invitee_id: 2,
					inviter_id: 3,
					crate_id: 4,
					crate_name: 'example',
					created_at: '2026-01-01',
					expires_at: '2026-02-01',
				},
			],
			meta: { next_page: null },
			users: [],
		}),
	);
	expect(await api.invitations.received({ invitee_id: 2 })).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crate_owner_invitations?invitee_id=2');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'GET', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
});

it('invitations.accept uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(
		reply({
			crate_owner_invitation: {
				id: 7,
				state: 'accepted',
				invitee_id: 2,
				inviter_id: 3,
				crate_id: 4,
				crate_name: 'example',
				created_at: '2026-01-01',
				expires_at: '2026-02-01',
			},
		}),
	);
	expect(await api.invitations.accept({ id: 7 })).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crate_owner_invitations/7');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		crate_owner_invitation: { state: 'accepted' },
	});
});

it('invitations.decline uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(
		reply({
			crate_owner_invitation: {
				id: 7,
				state: 'declined',
				invitee_id: 2,
				inviter_id: 3,
				crate_id: 4,
				crate_name: 'example',
				created_at: '2026-01-01',
				expires_at: '2026-02-01',
			},
		}),
	);
	expect(await api.invitations.decline({ id: 7 })).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crate_owner_invitations/7');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		crate_owner_invitation: { state: 'declined' },
	});
});

it('invitations.revoke uses a scoped authenticated PATCH', async () => {
	transport.mockResolvedValueOnce(
		reply({
			crate_owner_invitation: {
				id: 7,
				state: 'revoked',
				invitee_id: 2,
				inviter_id: 3,
				crate_id: 4,
				crate_name: 'example',
				created_at: '2026-01-01',
				expires_at: '2026-02-01',
			},
		}),
	);
	expect(await api.invitations.revoke({ id: 7 })).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/api/v1/crate_owner_invitations/7');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'PATCH', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		crate_owner_invitation: { state: 'revoked' },
	});
});

it('never tries an anonymous mutation', async () => {
	await expect(
		publicOnly.versions.unyank({ name: 'example', version: '1.0.0' }),
	).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});
it('stops on a rejected request without following redirects or exposing provider text', async () => {
	transport.mockResolvedValueOnce(
		new Response(key, {
			status: 307,
			headers: { Location: 'https://example.invalid' },
		}),
	);
	await expect(
		api.versions.unyank({ name: 'example', version: '1.0.0' }),
	).rejects.toMatchObject({ status: 307 });
	expect(transport).toHaveBeenCalledTimes(1);
});
it('never uses a constructor credential for another tenant or selected account', async () => {
	const build = cratesio({ key }).keyBuilder!;
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => null },
	};
	const resolve = (ctx: unknown) =>
		build(ctx as Parameters<typeof build>[0], 'endpoint');
	expect(await resolve(base)).toBe(key);
	expect(await resolve({ ...base, tenantId: 'another' })).toBe('');
	expect(await resolve({ ...base, hasExplicitAccount: true })).toBe('');
	expect(
		await resolve({ ...base, keys: { get_api_key: async () => 'stored' } }),
	).toBe('stored');
});
