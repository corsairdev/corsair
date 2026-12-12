import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { threecx } from './index';
import { errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

const origin = 'https://pbx.example.com:5001';
const config = {
	key: 'unit-threecx-key',
	clientId: 'server-principal',
	baseUrl: origin,
};
const tokenResponse = (access_token = 'unit-access') =>
	Response.json({ access_token, expires_in: 3_600, token_type: 'Bearer' });
const api = (key = config.key) =>
	createCorsair({ plugins: [threecx({ ...config, key })] }).threecx.api;
const mockFetch = () => jest.mocked(fetch);

it.each(fixtures)('calls the published route for $name', async (row) => {
	const [group, op] = row.name.split('.');
	const binding = api() as unknown as Record<
		string,
		Record<string, (args: unknown) => Promise<unknown>>
	>;
	const call = binding[group!]?.[op!];
	expect(call).toBeDefined();
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(
			row.response === null
				? new Response(null, { status: 204 })
				: Response.json(row.response),
		);
	const response = await call!(row.args);
	if (row.response !== null) expect(response).toEqual(row.response);
	else expect(response).toMatchObject({ ok: true, status: 204 });
	const [url, request] = mockFetch().mock.lastCall!;
	const expectedPath = Object.entries(row.args).reduce(
		(path, [name, value]) =>
			name === 'deviceid'
				? path.replace(String(value), encodeURIComponent(String(value)))
				: path,
		row.path,
	);
	expect(new URL(String(url)).pathname).toBe(expectedPath);
	expect(request?.method).toBe(row.method);
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		'Bearer unit-access',
	);
	if ('body' in row.args)
		expect(JSON.parse(String(request?.body))).toEqual(row.args.body);
	else expect(request?.body).toBeUndefined();
});

it('exchanges the service principal credentials as form data and reuses the token for OData pages', async () => {
	const bound = api();
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(
			Response.json({
				value: [
					{ Id: 38, Number: '211', AccessPassword: 'unit-misplaced-password' },
				],
			}),
		)
		.mockResolvedValueOnce(Response.json({ value: [] }));
	await expect(bound.users.list({ top: 1, skip: 0 })).resolves.toEqual({
		value: [{ Id: 38, Number: '211' }],
	});
	await expect(bound.users.list({ top: 1, skip: 1 })).resolves.toEqual({
		value: [],
	});
	const [authUrl, auth] = mockFetch().mock.calls[0]!;
	expect(String(authUrl)).toBe('https://pbx.example.com:5001/connect/token');
	expect(auth?.method).toBe('POST');
	expect(String(auth?.body)).toBe(
		'grant_type=client_credentials&client_id=server-principal&client_secret=unit-threecx-key',
	);
	expect(String(mockFetch().mock.calls[1]?.[0])).toBe(
		'https://pbx.example.com:5001/xapi/v1/Users?%24top=1&%24skip=0',
	);
	expect(String(mockFetch().mock.calls[2]?.[0])).toBe(
		'https://pbx.example.com:5001/xapi/v1/Users?%24top=1&%24skip=1',
	);
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('uses the documented call body and exact action route', async () => {
	const body = { destination: '211', timeout: 30 };
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(
			Response.json(
				{
					finalstatus: 'Accepted',
					result: { id: 42, dn: '211', callid: 1, legid: 2 },
				},
				{ status: 202 },
			),
		);
	await expect(
		api().calls.create({
			dnnumber: '211',
			deviceid: 'sip:211@pbx.example.com',
			body,
		}),
	).resolves.toMatchObject({
		result: { id: 42, dn: '211', callid: 1, legid: 2 },
	});
	const [url, request] = mockFetch().mock.lastCall!;
	expect(String(url)).toBe(
		'https://pbx.example.com:5001/callcontrol/211/devices/sip%3A211%40pbx.example.com/makecall',
	);
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual(body);
	expect(threecx().endpointMeta?.['calls.create']?.riskLevel).toBe(
		'destructive',
	);
});

it('batch deletes the documented IDs and checks its OData result', async () => {
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(Response.json({ value: [] }));
	await expect(
		api().users.deleteMany({ body: { Ids: [37, 38] } }),
	).resolves.toEqual({ value: [] });
	const [url, options] = mockFetch().mock.lastCall!;
	expect(String(url)).toBe(
		'https://pbx.example.com:5001/xapi/v1/Users/Pbx.BatchDelete',
	);
	expect(options?.method).toBe('POST');
	expect(options?.body).toBe('{"Ids":[37,38]}');
});

it('returns the 3CX version header and requests just the documented Id field', async () => {
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(
			Response.json(
				{ '@odata.context': `${origin}/xapi/v1/$metadata#Defs(Id)`, Id: 0 },
				{ headers: { 'X-3CX-Version': '20.0.10.1479' } },
			),
		);
	await expect(api().system.getVersion({})).resolves.toMatchObject({
		Id: 0,
		version: '20.0.10.1479',
	});
	expect(String(mockFetch().mock.lastCall?.[0])).toBe(
		'https://pbx.example.com:5001/xapi/v1/Defs?%24select=Id',
	);
});

it('retains the published OData error and does not scrub empty caller data', async () => {
	const message = 'WARNINGS.XAPI.ALREADY_IN_USE';
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(
			Response.json(
				{
					error: {
						code: '',
						message: `Number:\n${message}`,
						details: [{ code: '', target: 'Number', message }],
					},
				},
				{ status: 400 },
			),
		);
	await expect(
		api().users.create({
			body: { Number: '211', FirstName: '', AccessPassword: '' },
		}),
	).rejects.toThrow(`3CX HTTP 400: Number:\n${message}. Number ${message}`);
	expect(
		errorRedactor([''], { AccessPassword: '', FirstName: ' ' })(
			'Number: value is required',
		),
	).toBe('Number: value is required');
	expect(
		errorRedactor([], { guest: { FirstName: 'Al' } })('Guest Al is invalid'),
	).toBe('Guest [REDACTED] is invalid');
});

it.each(['87654', '!!!'])(
	'scrubs the credential while keeping useful error text',
	async (key) => {
		mockFetch().mockResolvedValueOnce(
			Response.json(
				{
					error: 'unauthorized',
					error_description: `Invalid credentials ${key}`,
				},
				{ status: 400 },
			),
		);
		await expect(api(key).system.getVersion({})).rejects.toThrow(
			'3CX HTTP 400: unauthorized. Invalid credentials [REDACTED]',
		);
	},
);

it('leaves numbers equal to the credential in the parsed reply', async () => {
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(Response.json({ Id: 87654 }));
	await expect(api('87654').system.getVersion({})).resolves.toMatchObject({
		Id: 87654,
	});
});

it('fails a bodyless read with a clear message', async () => {
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(new Response(''));
	await expect(api().system.getVersion({})).rejects.toThrow(
		'3CX returned an empty response',
	);
});

it('bounds the cost of scanning 80,000 characters without an email separator', () => {
	const text = 'a'.repeat(80_000);
	const started = performance.now();
	expect(errorRedactor(['unit-key'], {})(text)).toBe(text);
	expect(performance.now() - started).toBeLessThan(
		process.env.CI ? 10_000 : 100,
	);
});

it('prefers stored credentials and origin while keeping the default option fallback', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'threecx', 'default');
		const app = createCorsair({
			plugins: [threecx(config)],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
		});
		await app.keys.threecx.issue_new_dek();
		const keys = app.threecx.keys;
		await keys.issue_new_dek();
		const twoFetches = () =>
			mockFetch()
				.mockResolvedValueOnce(tokenResponse())
				.mockResolvedValueOnce(Response.json({ Id: 0 }));
		twoFetches();
		await app.threecx.api.system.getVersion({});
		expect(String(mockFetch().mock.calls[0]?.[1]?.body)).toContain(
			'client_secret=unit-threecx-key',
		);
		await keys.set_api_key('stored-api-key');
		twoFetches();
		await app.threecx.api.system.getVersion({});
		expect(String(mockFetch().mock.calls[2]?.[0])).toBe(
			'https://pbx.example.com:5001/connect/token',
		);
		expect(String(mockFetch().mock.calls[2]?.[1]?.body)).toContain(
			'client_secret=stored-api-key',
		);
		await keys.set_base_url('https://west.example.com');
		await expect(app.threecx.api.system.getVersion({})).rejects.toThrow();
		expect(fetch).toHaveBeenCalledTimes(4);
		await keys.set_client_id('stored-principal');
		twoFetches();
		await app.threecx.api.system.getVersion({});
		expect(String(mockFetch().mock.calls[4]?.[0])).toBe(
			'https://west.example.com/connect/token',
		);
		expect(String(mockFetch().mock.calls[4]?.[1]?.body)).toContain(
			'client_id=stored-principal',
		);
		expect(String(mockFetch().mock.calls[5]?.[0])).toBe(
			'https://west.example.com/xapi/v1/Defs?%24select=Id',
		);
	} finally {
		cleanup();
	}
});

it('accepts the body IDs and role assignment in the PBX examples', async () => {
	const client = api();
	const body = {
		Id: 120,
		Groups: [{ GroupId: 95, Rights: { RoleName: 'managers' as const } }],
	};
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(Response.json({ Id: 95 }, { status: 201 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await client.groups.create({ body: { Id: 0, Name: 'Support' } });
	await client.groups.update({ Id: 95, body: { Id: 95, Name: 'Help Desk' } });
	await client.users.update({ Id: 120, body });
	expect(JSON.parse(String(mockFetch().mock.calls[1]?.[1]?.body))).toEqual({
		Id: 0,
		Name: 'Support',
	});
	expect(JSON.parse(String(mockFetch().mock.calls[2]?.[1]?.body))).toEqual({
		Id: 95,
		Name: 'Help Desk',
	});
	expect(JSON.parse(String(mockFetch().mock.calls[3]?.[1]?.body))).toEqual(
		body,
	);
	await expect(client.users.update({ Id: 121, body })).rejects.toThrow(
		'body Id must match',
	);
	expect(fetch).toHaveBeenCalledTimes(4);
});

it('keeps user-supplied record keys out of validation errors', async () => {
	const result = api().participants.attachData({
		dnnumber: '211',
		id: 5,
		body: { attacheddata: { 'private@example.test': 'source' } },
	});
	await expect(result).rejects.toThrow('body.attacheddata');
	await expect(result).rejects.not.toThrow('private@example.test');
	expect(fetch).not.toHaveBeenCalled();
});

it('warns when a write response is malformed', async () => {
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockResolvedValueOnce(Response.json({ value: 'unexpected' }));
	await expect(
		api().users.deleteMany({ body: { Ids: [37] } }),
	).resolves.toMatchObject({
		status: 200,
		warning: expect.stringContaining('result could not be verified'),
	});
});

it('reports an uncertain write when its response is lost', async () => {
	mockFetch()
		.mockResolvedValueOnce(tokenResponse())
		.mockRejectedValueOnce(new Error('Connection closed'));
	await expect(api().users.deleteMany({ body: { Ids: [37] } })).rejects.toThrow(
		'The operation may have run. Check the PBX before retrying.',
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('refreshes a token before retrying a throttled write when it has expired', async () => {
	const now = jest.spyOn(Date, 'now').mockReturnValue(1_000_000);
	try {
		mockFetch()
			.mockResolvedValueOnce(tokenResponse('unit-old-bearer'))
			.mockImplementationOnce(async () => {
				now.mockReturnValue(4_602_000);
				return new Response(null, {
					status: 429,
					headers: { 'Retry-After': '0' },
				});
			})
			.mockResolvedValueOnce(tokenResponse('unit-new-bearer'))
			.mockResolvedValueOnce(Response.json({ value: [] }));
		await expect(
			api().users.deleteMany({ body: { Ids: [37] } }),
		).resolves.toEqual({ value: [] });
		expect(
			new Headers(mockFetch().mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer unit-old-bearer');
		expect(
			new Headers(mockFetch().mock.calls[3]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer unit-new-bearer');
	} finally {
		now.mockRestore();
	}
});
