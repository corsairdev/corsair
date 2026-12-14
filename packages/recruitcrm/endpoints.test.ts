import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { recruitcrm, recruitcrmEndpointSchemas } from './index';

const key = '123';
const options = { authType: 'api_key' as const, key: 'configured' };
const plugin = recruitcrm(options);
const { db, cleanup } = createTestDatabase();
const { recruitcrm: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'recruitcrm');
	await account.keys.issue_new_dek();
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Schemas = typeof recruitcrmEndpointSchemas;
type Fixture = {
	[K in keyof Schemas]: {
		id: K;
		args: import('zod').input<Schemas[K]['input']>;
	};
}[keyof Schemas] & {
	method: string;
	path: string;
	body: unknown;
	response: unknown;
	expected: unknown;
	risk: string;
};
const cases: Fixture[] = require('./wire-cases.json');
function call(test: Fixture, api = account.api) {
	switch (test.id) {
		case 'jobs.list':
			return api.jobs.list(test.args);
		case 'jobs.search':
			return api.jobs.search(test.args);
		case 'candidates.create':
			return api.candidates.create(test.args);
		case 'candidates.apply':
			return api.candidates.apply(test.args);
		default:
			throw new Error('Unknown fixture operation');
	}
}
function mock(body: unknown) {
	return Response.json(body);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(recruitcrmEndpointSchemas).sort(),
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
		expect(url).toBe('https://api.recruitcrm.io' + c.path);
		expect(opts).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(opts?.headers).toEqual({
			Authorization: 'Bearer ' + key,
			Accept: 'application/json',
			'Content-Type': 'application/json',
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
	await expect(account.api.jobs.list({ page: 1 })).resolves.toEqual(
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
				.list({ page: 1 })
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
		await expect(account.api.jobs.list({ page: 1 })).rejects.toThrow();
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it.each([true, false])(
	'isolates explicit and legacy accounts with storage %s',
	async (storage) => {
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const resolve = (scope: {
			tenantId?: string;
			hasExplicitAccount?: boolean;
		}) => {
			const ctx = {
				authType: 'api_key' as const,
				options: plugin.options!,
				tenantId: 'default',
				...scope,
			};
			if (storage)
				return build(
					{ ...ctx, keys: { ...account.keys, get_api_key: async () => null } },
					'endpoint',
				);
			// @ts-expect-error Older runtimes can omit storage despite the current SDK type.
			return build(ctx, 'endpoint');
		};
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
it('uses only the page number from a pagination link', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				current_page: 1,
				per_page: 25,
				data: [],
				next_page_url: 'https://example.com/?page=2',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ current_page: 2, per_page: 25, data: [] }),
		);
	const first = await account.api.jobs.list({});
	await account.api.jobs.list({ page: first.nextPage });
	expect(spy.mock.calls[1]?.[0]).toBe(
		'https://api.recruitcrm.io/v1/jobs?page=2',
	);
});
it('rejects unsafe slugs before transport', async () => {
	await expect(
		account.api.candidates.apply({
			candidate_slug: '../jobs',
			job_slug: 'job95',
			updated_by: 3,
		}),
	).rejects.toThrow('candidate_slug');
});
it('keeps candidate details out of thrown errors and never repeats the submission', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ email: 'alex@example.com', name: 'Alex Example' },
				{ status: 422, statusText: 'Alex Example' },
			),
		);
	const error = await account.api.candidates
		.create({
			first_name: 'Alex',
			last_name: 'Example',
			email: 'alex@example.com',
		})
		.catch((e: Error) => e);
	expect(error).toMatchObject({ status: 422 });
	expect(JSON.stringify(error) + String(error)).not.toMatch(
		/alex|example.com/i,
	);
	expect(spy).toHaveBeenCalledTimes(1);
});

it('keeps closed jobs alongside open jobs and sends a zero status filter', async () => {
	const closed = {
		id: 42,
		slug: 'closed',
		name: 'Designer',
		job_status: { id: 0, label: 'Closed' },
	};
	const open = {
		id: 43,
		slug: 'open',
		name: 'Engineer',
		job_status: { id: 1, label: 'Open' },
	};
	const page = { current_page: 1, per_page: 25 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(mock({ ...page, data: [open, closed] }))
		.mockResolvedValueOnce(mock({ ...page, data: [closed] }));
	await expect(account.api.jobs.list({})).resolves.toMatchObject({
		data: [open, closed],
	});
	await expect(
		account.api.jobs.search({ job_status: 0 }),
	).resolves.toMatchObject({ data: [closed] });
	expect(wire.mock.calls[1]?.[0]).toBe(
		'https://api.recruitcrm.io/v1/jobs/search?job_status=0',
	);
});
it('keeps page and record IDs positive and rejects negative job statuses', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		mock({
			current_page: 1,
			per_page: 25,
			data: [{ id: 0, slug: 'sample', name: 'Designer' }],
		}),
	);
	await expect(account.api.jobs.list({ page: 0 })).rejects.toThrow();
	await expect(account.api.jobs.search({ job_status: -1 })).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	await expect(account.api.jobs.list({})).rejects.toThrow(
		'Unexpected Recruit CRM',
	);
});
