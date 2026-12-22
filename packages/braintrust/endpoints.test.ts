import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { braintrustEndpointMeta, braintrustEndpoints } from './endpoints';
import type { BraintrustContext } from './index';
import { braintrust } from './index';
import cases from './wire-cases.json';

const plugin = braintrust({ key: 'configured' });
function resolve(
	tenantId: string,
	flag: boolean | undefined,
	saved: string | null | undefined,
) {
	// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
	const builder = plugin.keyBuilder;
	if (!builder) throw Error('Missing key builder');
	return builder(
		{
			tenantId,
			...(flag === undefined ? {} : { hasExplicitAccount: flag }),
			keys:
				saved === undefined ? undefined : { get_api_key: async () => saved },
		} as unknown as Parameters<typeof builder>[0],
		'endpoint',
	);
}
it.each([null, undefined, ''])(
	'isolates selected and legacy accounts with storage case %#',
	async (saved) => {
		await expect(resolve('default', false, saved)).resolves.toBe('configured');
		for (const [tenant, flag] of [
			['default', true],
			['default', undefined],
			['another', false],
		] as const) {
			await expect(resolve(tenant, flag, saved)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			await expect(resolve(tenant, flag, 'stored')).resolves.toBe('stored');
		}
		await expect(resolve('default', false, 'stored')).resolves.toBe('stored');
	},
);
const ctx = { key: 'bound' } as BraintrustContext;
it.each(Object.entries(cases))(
	'%s sends documented arguments once',
	async (name, fixture) => {
		const [group, action] = name.split('.');
		// Fixture names select different signatures at runtime. The cases check the wire request and result.
		const endpoints = braintrustEndpoints as unknown as Record<
			string,
			Record<
				string,
				(ctx: BraintrustContext, args: unknown) => Promise<unknown>
			>
		>;
		const call = endpoints[group ?? '']?.[action ?? ''];
		if (!call) throw Error('Missing operation');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture.reply));
		await expect(call(ctx, fixture.input)).resolves.toEqual(fixture.reply);
		expect(mock).toHaveBeenCalledTimes(1);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe('https://api.braintrust.dev' + fixture.path);
		expect(init).toMatchObject({
			method: fixture.method,
			redirect: 'error',
			headers: {
				Authorization: 'Bearer bound',
				'Content-Type': 'application/json',
				Accept: 'application/json',
			},
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			'body' in fixture ? fixture.body : undefined,
		);
		expect(
			braintrustEndpointMeta[name as keyof typeof braintrustEndpointMeta]
				.riskLevel,
		).toBe(fixture.risk);
		await expect(
			call(ctx, { ...fixture.input, unexpected: '' }),
		).rejects.toThrow('Invalid');
		expect(mock).toHaveBeenCalledTimes(1);
		mock.mockResolvedValueOnce(new Response(''));
		await expect(call(ctx, fixture.input)).rejects.toThrow('Invalid');
		mock.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(call(ctx, fixture.input)).rejects.toThrow('Invalid');
		mock.mockRejectedValueOnce(new Error('private'));
		await expect(call(ctx, fixture.input)).rejects.toThrow('request failed');
		expect(mock).toHaveBeenCalledTimes(4);
	},
);
it.each(['123456', '!?%'])(
	'drops large error echoes and retains Retry-After %#',
	async (key) => {
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('x'.repeat(80000) + key, {
				status: 429,
				headers: { 'Retry-After': '4' },
			}),
		);
		const error = await braintrustEndpoints.projects
			.list(
				{ ...ctx, key },
				{
					limit: 5,
					ids: [
						'12345678-1234-4123-8123-123456789012',
						'22345678-1234-4123-8123-123456789012',
					],
				},
			)
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('runs the smoke read through a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'braintrust');
		const account = createCorsair({
			plugins: [braintrust()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).braintrust;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				objects: [
					{
						id: '12345678-1234-4123-8123-123456789012',
						name: 'Sample',
						org_id: '22345678-1234-4123-8123-123456789012',
					},
				],
			}),
		);
		await account.api.projects.list({
			limit: 5,
			ids: [
				'12345678-1234-4123-8123-123456789012',
				'22345678-1234-4123-8123-123456789012',
			],
		});
		expect(mock).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				headers: expect.objectContaining({ Authorization: 'Bearer stored' }),
			}),
		);
	} finally {
		cleanup();
	}
});

it('rejects opposing cursors and unspecified experiment visibility', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const id = cases['projects.get'].input.id;
	await expect(
		braintrustEndpoints.projects.list(ctx, {
			starting_after: id,
			ending_before: id,
		}),
	).rejects.toThrow();
	await expect(
		braintrustEndpoints.experiments.create(ctx, {
			project_id: id,
			name: 'Test',
		} as never),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it.each(['projects', 'datasets', 'experiments'] as const)(
	'allows description-only edits to %s but refuses empty patches',
	async (resource) => {
		const fixture = cases[`${resource}.update`];
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture.reply));
		const { id } = fixture.input;
		const { update } = braintrustEndpoints[resource];
		await expect(update(ctx, { id })).rejects.toThrow('Invalid');
		await update(ctx, { id, description: 'New summary' });
		expect(wire).toHaveBeenCalledTimes(1);
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual({
			description: 'New summary',
		});
	},
);
