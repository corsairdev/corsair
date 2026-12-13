import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { recruiterflow, recruiterflowEndpointSchemas } from './index';

const key = '123';
const options = { key: 'configured' };
const plugin = recruiterflow(options);
const { db, cleanup } = createTestDatabase();
const { recruiterflow: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'recruiterflow');
	await account.keys.issue_new_dek();
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof recruiterflowEndpointSchemas;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body: unknown;
	response: unknown;
	expected: unknown;
	risk: string;
};
const cases = require('./wire-cases.json') as Fixture[];
function call(c: Fixture) {
	const [group = '', name = ''] = c.id.split('.');
	const api = account.api as unknown as Record<
		string,
		Record<string, (input: unknown) => Promise<unknown>>
	>;
	const run = api[group]?.[name];
	if (!run) throw new Error('Unknown operation');
	return run(c.args);
}
function mock(body: unknown) {
	return Response.json(body);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(recruiterflowEndpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the exact request using the stored account',
	async (c) => {
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(mock(c.response));
		await expect(call(c)).resolves.toEqual(c.expected);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, opts] = spy.mock.calls[0] ?? [];
		expect(url).toBe('https://api.recruiterflow.com' + c.path);
		expect(opts).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(opts?.headers).toEqual({
			'RF-Api-Key': key,
			...(c.body === null ? {} : { 'Content-Type': 'application/json' }),
		});
		expect(opts?.body ? JSON.parse(String(opts.body)) : null).toEqual(c.body);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	},
);
it.each(cases)('$id rejects malformed success without replay', async (c) => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'private@example.com' }));
	await expect(call(c)).rejects.toThrow(/response/);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('runs the live smoke path with temporary encrypted storage', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(mock(cases[0]?.response));
	await expect(account.api.jobs.count({ only_open: 1 })).resolves.toEqual(
		cases[0]?.expected,
	);
	expect(spy).toHaveBeenCalledTimes(1);
});
it.each(['123', '!!!'])(
	'discards untrusted errors, keeps status and retry timing (%#)',
	async (secret) => {
		await account.keys.set_api_key(secret);
		try {
			const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						error: secret + ' private@example.com ' + 'a'.repeat(80000),
						name: 'Jane Doe',
						value: '',
					},
					{
						status: 429,
						statusText: 'Jane Doe',
						headers: { 'Retry-After': '7' },
					},
				),
			);
			const error = await account.api.jobs
				.count({ only_open: 1 })
				.catch((e: Error) => e);
			expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
			const message = String(error) + JSON.stringify(error);
			expect(message).not.toContain(secret);
			expect(message).not.toMatch(/private@|Jane Doe/);
			expect(spy).toHaveBeenCalledTimes(1);
		} finally {
			await account.keys.set_api_key(key);
		}
	},
);
it.each([200, 302, 503])(
	'fails closed on status %i with no body',
	async (status) => {
		const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(null, {
				status,
				headers: { Location: 'https://example.com' },
			}),
		);
		await expect(account.api.jobs.count({ only_open: 1 })).rejects.toThrow();
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it.each([true, false])(
	'isolates explicit and legacy accounts with storage %s',
	async (storage) => {
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const keys = storage ? { get_api_key: async () => null } : undefined;
		const resolve = (scope: object) =>
			build(
				{ tenantId: 'default', keys, ...scope } as unknown as Parameters<
					typeof build
				>[0],
				'endpoint',
			);
		await expect(resolve({ hasExplicitAccount: false })).resolves.toBe(
			'configured',
		);
		for (const scope of [
			{},
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'other' },
		])
			await expect(resolve(scope)).rejects.toBeInstanceOf(AuthMissingError);
	},
);
it('does not replay writes after an ambiguous service failure', async () => {
	const write = cases.find((c) => c.method === 'POST');
	if (!write) throw new Error('Missing write fixture');
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'private@example.com' }, { status: 503 }),
		);
	await expect(call(write)).rejects.toMatchObject({ status: 503 });
	expect(spy).toHaveBeenCalledTimes(1);
});
it('does not disclose note contents on an ambiguous write', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Private applicant details', RESULT: 'FAILED' }),
		);
	await expect(
		account.api.candidates.addNote({
			id: 1,
			created_by: 2,
			value: 'Private applicant details',
		}),
	).rejects.toThrow('Unexpected Recruiterflow candidates.addNote response');
	expect(spy).toHaveBeenCalledTimes(1);
});
