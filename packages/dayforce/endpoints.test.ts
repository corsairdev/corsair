import { createCorsair } from 'corsair/core';
import { dayforceEndpointsNested } from './endpoints/catalog';
import { dayforceOperations } from './endpoints/manifest';
import type { DayforceContext } from './index';
import { dayforce } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

let counter = 0;
function context(
	tenantId = 'default',
	options: DayforceContext['options'] = {},
	keys: Record<string, () => Promise<string>> = {},
): DayforceContext {
	return {
		key: `mock-password-${++counter}`,
		tenantId,
		options: { companyId: 'DemoCompany', username: 'MockUser', ...options },
		keys,
		db: {},
	} as unknown as DayforceContext;
}

function respond(
	body: unknown,
	status = 200,
	headers?: Record<string, string>,
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers,
	});
}

function identity(token = 'mock-token') {
	return respond({ access_token: token, expires_in: 1_800 });
}

function endpointFor(id: string) {
	const [group, operation] = id.split('.');
	const endpoints = dayforceEndpointsNested as unknown as Record<
		string,
		Record<
			string,
			(ctx: DayforceContext, input: Record<string, unknown>) => Promise<unknown>
		>
	>;
	if (!group || !operation || !endpoints[group]?.[operation])
		throw new Error('Missing endpoint');
	return endpoints[group][operation];
}

afterEach(() => jest.restoreAllMocks());

it.each(dayforceOperations.map((value) => [value.id, value] as const))(
	'%s sends the documented method, route and bearer token',
	async (id, operation) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(identity())
			.mockResolvedValueOnce(
				respond({
					Data: id.endsWith('.list')
						? [{ XRefCode: 'MOCK' }]
						: { XRefCode: 'MOCK' },
				}),
			);
		const input = docs.apiExamples[id]?.args ?? {};
		await expect(endpointFor(id)(context(), input)).resolves.toHaveProperty(
			'Data',
		);
		expect(mock).toHaveBeenCalledTimes(2);
		const [rawUrl, init] = mock.mock.calls[1] ?? [];
		const url = new URL(String(rawUrl));
		expect(url.pathname).toBe(
			'/api/DemoCompany/V1' +
				operation.path.replace('{xrefCode}', String(input.xrefCode)),
		);
		expect(init?.method).toBe(operation.method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer mock-token',
		);
	},
);

it('exchanges the three credentials and forwards employee filters through the normal client', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(respond({ Data: [{ XRefCode: 'EMP-1' }] }));
	const corsair = createCorsair({
		plugins: [
			dayforce({
				key: 'synthetic+/password',
				companyId: 'DemoCompany',
				username: 'Mock User',
				environment: 'test',
			}),
		],
	});
	const result = await corsair.dayforce.api.employees.list({
		FilterUpdatedStartDate: '2026-12-01T00:00:00',
		FilterUpdatedEndDate: '2026-12-02T00:00:00',
	});
	expect(result).toEqual({ Data: [{ XRefCode: 'EMP-1' }] });
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://dfidtst.np.dayforcehcm.com/connect/token',
	);
	const form = new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body));
	expect(Object.fromEntries(form)).toEqual({
		grant_type: 'password',
		companyId: 'DemoCompany',
		username: 'Mock User',
		password: 'synthetic+/password',
		client_id: 'Dayforce.HCMAnywhere.Client',
	});
	const url = new URL(String(mock.mock.calls[1]?.[0]));
	expect(url.origin).toBe('https://test.dayforcehcm.com');
	expect(url.searchParams.get('FilterUpdatedStartDate')).toBe(
		'2026-12-01T00:00:00',
	);
	expect(url.searchParams.get('FilterUpdatedEndDate')).toBe(
		'2026-12-02T00:00:00',
	);
});

it('uses stored routing and credentials for each tenant', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity('token-a'))
		.mockResolvedValueOnce(respond({ Data: [] }))
		.mockResolvedValueOnce(identity('token-b'))
		.mockResolvedValueOnce(respond({ Data: [] }))
		.mockResolvedValueOnce(respond({ Data: [] }));
	const a = context(
		'default',
		{ environment: 'production' },
		{
			get_company_id: async () => 'TenantA',
			get_username: async () => 'UserA',
			get_environment: async () => 'test',
		},
	);
	const b = {
		...context(
			'other',
			{},
			{
				get_company_id: async () => 'TenantB',
				get_username: async () => 'UserB',
			},
		),
		key: a.key,
	};
	await dayforceEndpointsNested.employees.list(a, {});
	await dayforceEndpointsNested.employees.list(b, {});
	await dayforceEndpointsNested.employees.list(a, {});
	expect(new URL(String(mock.mock.calls[1]?.[0])).href).toBe(
		'https://test.dayforcehcm.com/api/TenantA/V1/Employees',
	);
	expect(new URL(String(mock.mock.calls[3]?.[0])).href).toBe(
		'https://www.dayforcehcm.com/api/TenantB/V1/Employees',
	);
	expect(
		new Headers(mock.mock.calls[4]?.[1]?.headers).get('authorization'),
	).toBe('Bearer token-a');
	expect(
		new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body)).get('username'),
	).toBe('UserA');
	await expect(
		dayforceEndpointsNested.employees.list(context('other'), {}),
	).rejects.toThrow('Configure a valid');
	expect(mock).toHaveBeenCalledTimes(5);
});

it('follows a regional redirect with the original method, body and validation flag', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(
			respond(undefined, 302, {
				Location:
					'https://us-example.dayforcehcm.com/58/api/DemoCompany/V1/Departments/DEP?isValidateOnly=true',
			}),
		)
		.mockResolvedValueOnce(respond(undefined, 204));
	await expect(
		dayforceEndpointsNested.departments.update(context(), {
			xrefCode: 'DEP',
			isValidateOnly: true,
			data: { ShortName: 'Support' },
		}),
	).resolves.toEqual({});
	expect(mock.mock.calls[2]?.[1]?.method).toBe('PATCH');
	expect(mock.mock.calls[2]?.[1]?.body).toBe(
		JSON.stringify({ ShortName: 'Support' }),
	);
	expect(
		new Headers(mock.mock.calls[2]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-token');
});

it.each([
	'https://bad.example/api/DemoCompany/V1/Employees',
	'https://other.dayforcehcm.com/api/OtherCompany/V1/Employees',
	'http://other.dayforcehcm.com/api/DemoCompany/V1/Employees',
])(
	'refuses to forward a bearer token to an invalid redirect',
	async (Location) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(identity())
			.mockResolvedValueOnce(respond(undefined, 302, { Location }));
		await expect(
			dayforceEndpointsNested.employees.list(context(), {}),
		).rejects.toThrow('untrusted regional redirect');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('refreshes an expired bearer once for reads and avoids replaying writes', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity('old'))
		.mockResolvedValueOnce(respond({}, 401))
		.mockResolvedValueOnce(identity('new'))
		.mockResolvedValueOnce(respond({ Data: [] }))
		.mockResolvedValueOnce(respond({}, 401));
	const ctx = context();
	await expect(
		dayforceEndpointsNested.employees.list(ctx, {}),
	).resolves.toEqual({ Data: [] });
	expect(
		new Headers(mock.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('Bearer new');
	await expect(
		dayforceEndpointsNested.departments.create(ctx, {
			data: { XRefCode: 'DEPT', ShortName: 'Support' },
		}),
	).rejects.toThrow('HTTP 401');
	expect(mock).toHaveBeenCalledTimes(5);
});

it('sends comma-separated expansions and strips sensitive response fields without touching numbers', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(
			respond({
				Data: {
					XRefCode: 'EMP-1',
					Count: 23,
					SSN: 'synthetic-private',
					Password: 23,
				},
			}),
		);
	const result = await dayforceEndpointsNested.employees.get(
		{ ...context(), key: '23' },
		{
			xrefCode: 'EMP-1',
			expand: ['Contacts', 'EmploymentStatuses'],
		},
	);
	expect(result).toEqual({ Data: { XRefCode: 'EMP-1', Count: 23 } });
	expect(
		new URL(String(mock.mock.calls[1]?.[0])).searchParams.get('expand'),
	).toBe('Contacts,EmploymentStatuses');
});

it('fails on empty reads and vendor process errors without returning echoed text', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(respond(undefined))
		.mockResolvedValueOnce(
			respond({
				processResults: [{ level: 'ERROR', message: 'x'.repeat(80_000) }],
			}),
		);
	const ctx = context();
	await expect(dayforceEndpointsNested.employees.list(ctx, {})).rejects.toThrow(
		'without a valid JSON body',
	);
	const start = performance.now();
	try {
		await dayforceEndpointsNested.departments.create(ctx, {
			data: { XRefCode: 'DEPT' },
		});
		throw new Error('unexpected success');
	} catch (error) {
		expect(String(error)).toContain('rejected the request during validation');
		expect(JSON.stringify(error)).not.toContain('x'.repeat(100));
		expect(JSON.stringify(error)).not.toContain(ctx.key);
	}
	expect(performance.now() - start).toBeLessThan(100);
});

it('rejects empty path reference codes before making a call', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		dayforceEndpointsNested.employees.get(context(), { xrefCode: '' }),
	).rejects.toThrow('Invalid input');
	expect(mock).not.toHaveBeenCalled();
});

it('retries a short Retry-After once for reads and never waits on a long one', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(respond({}, 429, { 'Retry-After': '0' }))
		.mockResolvedValueOnce(respond({ Data: [] }))
		.mockResolvedValueOnce(respond({}, 429, { 'Retry-After': '3600' }));
	const ctx = context();
	await expect(
		dayforceEndpointsNested.employees.list(ctx, {}),
	).resolves.toEqual({ Data: [] });
	await expect(dayforceEndpointsNested.employees.list(ctx, {})).rejects.toThrow(
		'HTTP 429',
	);
	expect(mock).toHaveBeenCalledTimes(4);
});

it('accepts an empty 200 write response and rejects undefined-only update data locally', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(respond(undefined));
	const ctx = context();
	await expect(
		dayforceEndpointsNested.departments.update(ctx, {
			xrefCode: 'DEP',
			isValidateOnly: true,
			data: { ShortName: 'Mock' },
		}),
	).resolves.toEqual({});
	await expect(
		dayforceEndpointsNested.departments.update(ctx, {
			xrefCode: 'DEP',
			data: { ShortName: undefined },
		}),
	).rejects.toThrow('require at least one field');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('accepts additional JSON fields on the documented employee data model', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(respond({ Data: { XRefCode: 'EMP-1' } }));
	await dayforceEndpointsNested.employees.create(context(), {
		isValidateOnly: true,
		data: { XRefCode: 'EMP-1', BirthDate: '1990-01-01' },
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		XRefCode: 'EMP-1',
		BirthDate: '1990-01-01',
	});
});

it('uses a trusted Paging.Next URL without changing its encoded filters or cursor', async () => {
	const query =
		'?FilterUpdatedStartDate=2026-12-01T00%3a00%3a00&cursor=synthetic%252Fcursor';
	const regional = `https://us-example.dayforcehcm.com/58/Api/DemoCompany/V1/Employees${query}`;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(identity())
		.mockResolvedValueOnce(
			respond({ Data: [{ XRefCode: 'EMP-1' }], Paging: { Next: regional } }),
		)
		.mockResolvedValueOnce(respond(undefined, 307, { Location: regional }))
		.mockResolvedValueOnce(
			respond({ Data: [{ XRefCode: 'EMP-2' }], Paging: { Next: '' } }),
		);
	const ctx = context('default', { environment: 'test' });
	const first = await dayforceEndpointsNested.employees.list(ctx, {
		FilterUpdatedStartDate: '2026-12-01T00:00:00',
	});
	expect(first.Paging?.Next).toBe(regional);
	await expect(
		dayforceEndpointsNested.employees.list(ctx, {
			nextPage: first.Paging?.Next ?? '',
		}),
	).resolves.toEqual({
		Data: [{ XRefCode: 'EMP-2' }],
		Paging: { Next: '' },
	});
	expect(String(fetch.mock.calls[2]?.[0])).toBe(
		`https://test.dayforcehcm.com/api/DemoCompany/V1/Employees${query}`,
	);
	expect(String(fetch.mock.calls[3]?.[0])).toBe(regional);
});

it.each([
	'https://other.example/api/DemoCompany/V1/Employees?cursor=test',
	'https://test.dayforcehcm.com/api/OtherCompany/V1/Employees?cursor=test',
	'https://test.dayforcehcm.com/api/DemoCompany/V1/OrgUnits?cursor=test',
	'https://test.dayforcehcm.com/api/DemoCompany/V1/Employees?cursor=one&cursor=two',
])(
	'rejects an unexpected Dayforce continuation before authentication',
	async (nextPage) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			dayforceEndpointsNested.employees.list(context(), { nextPage }),
		).rejects.toThrow('Dayforce continuation');
		expect(fetch).not.toHaveBeenCalled();
	},
);
