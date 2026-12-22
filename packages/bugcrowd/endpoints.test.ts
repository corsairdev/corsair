// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { bugcrowd } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = bugcrowd({
	key,
	username: 'example-team',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).bugcrowd.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.bugcrowd.com' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Token example-team:' + key);
		expect(h.get('accept')).toBe('application/vnd.bugcrowd+json');
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));

			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'programs.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_username: async () => null,
			}),
		),
	).toEqual({ key: saved, username: 'example-team' });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'bugcrowd');
		const { bugcrowd: account } = createCorsair({
			plugins: [bugcrowd()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_username('example-team');
		const result = await account.api.programs.list({ 'page[limit]': 1 });
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('keeps comment bodies and supports zero-limit role pages', async () => {
	const data = [{ id: '1', type: 'comment', attributes: { body: 'Triaged' } }];
	mock.mockResolvedValueOnce(Response.json({ data }));
	expect(await api.submissions.listComments({ id: '1' })).toMatchObject({
		data,
	});
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await api.organizations.listProgramRoles({
		id: '1',
		'page[limit]': 0,
		'page[offset]': 2,
	});
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('page[limit]'),
	).toBe('0');
});

it('preserves claim ticket references and removes credential strings', async () => {
	const c = cases.find((c) => c.id === 'submissions.get')!;
	const claim_ticket = { data: { type: 'claim_ticket', id: 'claim' } };
	mock.mockResolvedValueOnce(
		Response.json({
			data: {
				type: 'submission',
				relationships: { claim_ticket },
				claim_ticket_token: key,
			},
		}),
	);
	expect(await call(c.id, c.args)).toEqual({
		data: { type: 'submission', relationships: { claim_ticket } },
	});
});
it('gates live engagement edits and accepts explicit clearing of priority and assignees', () => {
	for (const k of [
		'targetGroups.create',
		'targetGroups.update',
		'targetGroups.createTarget',
		'targetGroups.updateTarget',
		'targets.update',
		'claimTickets.create',
	] as const)
		expect(endpointMeta[k].riskLevel).toBe('destructive');
	const data = {
		type: 'submission',
		attributes: { severity: null },
		relationships: { assignees: { data: null } },
	};
	expect(
		endpointSchemas['submissions.update'].input.safeParse({
			id: '1',
			body: { data },
		}).success,
	).toBe(true);
});
it('returns the claim link once and sanitizes included tickets on reads', async () => {
	const ticket = {
		id: '1',
		type: 'claim_ticket',
		attributes: { claim_url: 'https://example.org/claim', token: key },
	};
	const c = cases.find((c) => c.id === 'claimTickets.create')!;
	mock.mockResolvedValueOnce(Response.json({ data: ticket }));
	expect(await call(c.id, c.args)).toEqual({
		data: {
			id: '1',
			type: 'claim_ticket',
			attributes: { claim_url: ticket.attributes.claim_url },
		},
	});
	mock.mockResolvedValueOnce(
		Response.json({
			data: { id: 's', type: 'submission', attributes: { token: 'custom' } },
			included: [ticket],
		}),
	);
	const result = await api.submissions.get({ id: 's' });
	expect(result).toMatchObject({ data: { attributes: { token: 'custom' } } });
	expect(result).toMatchObject({
		included: [{ id: '1', type: 'claim_ticket', attributes: {} }],
	});
	expect(JSON.stringify(result)).not.toContain(key);
	expect(JSON.stringify(result)).not.toContain(ticket.attributes.claim_url);
});
it('reads and saves the original remediation text including templates and examples', async () => {
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const data = {
		type: 'submission' as const,
		id: 's',
		attributes: { remediation_advice: text },
	};
	mock.mockResolvedValueOnce(Response.json({ data }));
	const result = await api.submissions.get({ id: 's' });
	expect(result).toMatchObject({ data });
	const attrs = result.data?.attributes as { remediation_advice: string };
	mock.mockResolvedValueOnce(Response.json({ data }));
	await api.submissions.update({
		id: 's',
		body: {
			data: {
				type: 'submission',
				attributes: { remediation_advice: attrs.remediation_advice },
			},
		},
	});
	expect(
		JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).data.attributes
			.remediation_advice,
	).toBe(text);
});
// Successful list shapes follow https://docs.bugcrowd.com/api/1.4.1/
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([
		'organizations.listMembers',
		'teams.list',
		'teams.listMembers',
	]);
	for (const id of [
		'organizations.listMembers',
		'organizations.listProgramRoles',
		'organizations.list',
		'teams.list',
		'teams.listMembers',
		'authorizationLogs.list',
		'disclosureRequests.list',
		'engagements.list',
		'engagements.listBriefs',
		'authenticationLogs.list',
		'programs.list',
		'submissions.listComments',
		'submissions.listActivities',
		'submissions.search',
		'submissions.list',
		'accessInvitations.list',
		'programs.listTargets',
		'engagements.listTargets',
		'targets.list',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['monetaryRewards.create', 'programs.list'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'monetaryRewards.create',
		);
	}
});
it('accepts textual priorities in target records', () => {
	expect(
		endpointSchemas['targets.list'].output.safeParse({
			data: [{ id: 't', type: 'target', attributes: { priority: 'high' } }],
		}).success,
	).toBe(true);
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'organizations.get')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, token_password: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'organizations.deleteProgramRole')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [bugcrowd({ key: invalid, username: 'example-team' })],
	}).bugcrowd;
	const error = await client.api.programs
		.list({ 'page[limit]': 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'programs.list')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			token_password: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'programs.list')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'organizations.get')!;
	const error = await call(c.id, {
		...c.args,
		['id']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('id');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
