import { generateKeyPairSync, verify } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { createOktaTokenResolver, resolveOktaTarget } from './auth';
import { createOktaOperation } from './endpoints';
import type { OktaContext } from './index';
import { matchOktaTenant, oktaWebhooks } from './webhooks';

const origin = 'https://integrator-123456.okta.com';
const auth = 'fixture-ssws';
const ctx = {
	key: auth,
	options: { instanceUrl: origin },
	$getAccountId: async () => 'fixture-account',
} as OktaContext;
const request = jest.spyOn(globalThis, 'fetch');
const json = (body: unknown, options?: ResponseInit) =>
	new Response(JSON.stringify(body), {
		...options,
		headers: { 'content-type': 'application/json', ...options?.headers },
	});

const profile = {
	firstName: 'Isaac',
	lastName: 'Brock',
	email: 'isaac.brock@example.com',
	login: 'isaac.brock@example.com',
	mobilePhone: '555-415-1337',
};

const staged = {
	id: '00ub0oNGTSWTBKOLGLNR',
	status: 'STAGED',
	created: '2013-07-02T21:36:25.344Z',
	activated: null,
	statusChanged: null,
	lastLogin: null,
	lastUpdated: '2013-07-02T21:36:25.344Z',
	passwordChanged: null,
	profile,
	credentials: { provider: { type: 'OKTA', name: 'OKTA' } },
	_links: {
		activate: {
			href: `${origin}/api/v1/users/00ub0oNGTSWTBKOLGLNR/lifecycle/activate`,
		},
		self: { href: `${origin}/api/v1/users/00ub0oNGTSWTBKOLGLNR` },
	},
};

const active = {
	id: '00u118oQYT4TBTemp0g4',
	status: 'ACTIVE',
	created: '2022-04-04T15:56:05.000Z',
	activated: null,
	statusChanged: null,
	lastLogin: '2022-05-04T19:50:52.000Z',
	lastUpdated: '2022-05-05T18:15:44.000Z',
	passwordChanged: '2022-04-04T16:00:22.000Z',
	type: { id: 'oty1162QAr8hJjTaq0g4' },
	profile: {
		firstName: 'Alice',
		lastName: 'Smith',
		mobilePhone: null,
		secondEmail: null,
		login: 'alice.smith@example.com',
		email: 'alice.smith@example.com',
	},
	credentials: { password: {}, provider: { type: 'OKTA', name: 'OKTA' } },
	_links: {
		self: {
			href: 'http://your-subdomain.okta.com/api/v1/users/00u118oQYT4TBGuay0g4',
		},
	},
};

afterEach(() => request.mockReset());

it('takes the opaque cursor from the next Link, then requests the next page', async () => {
	request
		.mockResolvedValueOnce(
			json([active], {
				headers: {
					link: '<https://integrator-123456.okta.com/api/v1/users?limit=1>; rel="self", <https://integrator-123456.okta.com/api/v1/users?after=00u118oQYT4TBTemp0g4&limit=1>; rel="next"',
				},
			}),
		)
		.mockResolvedValueOnce(
			json([], {
				headers: {
					link: '<https://integrator-123456.okta.com/api/v1/users?after=00u118oQYT4TBTemp0g4&limit=1>; rel="self"',
				},
			}),
		);
	const list = createOktaOperation('users.list');
	const first = await list(ctx, { limit: 1 });
	expect(first).toEqual({
		items: [active],
		nextCursor: '00u118oQYT4TBTemp0g4',
	});
	expect(
		await list(ctx, { limit: 1, after: first.nextCursor ?? undefined }),
	).toEqual({ items: [], nextCursor: null });
	expect(request).toHaveBeenNthCalledWith(
		1,
		'https://integrator-123456.okta.com/api/v1/users?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(request).toHaveBeenNthCalledWith(
		2,
		'https://integrator-123456.okta.com/api/v1/users?after=00u118oQYT4TBTemp0g4&limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps the documented error reason and strips sent identity data', async () => {
	request.mockResolvedValueOnce(
		json(
			{
				errorCode: 'E0000093',
				errorSummary: 'Target count limit exceeded',
				errorLink: 'E0000093',
				errorId: 'oaePVSLIYnIQsC0B-ptBIllVA',
				errorCauses: [
					{ errorSummary: 'The number of group targets is too large' },
				],
			},
			{ status: 400 },
		),
	);
	try {
		await createOktaOperation('users.create')(ctx, {
			activate: false,
			profile,
		});
		throw new Error('Expected Okta to refuse the request');
	} catch (error) {
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 400,
			message: expect.stringContaining('E0000093 Target count limit exceeded'),
		});
		expect(JSON.stringify(error)).not.toContain(profile.email);
		expect(JSON.stringify(error)).not.toContain(auth);
	}
});

it('creates a staged user with the documented profile body', async () => {
	request.mockResolvedValueOnce(json(staged));
	expect(
		await createOktaOperation('users.create')(ctx, {
			activate: false,
			profile,
		}),
	).toEqual(staged);
	expect(request).toHaveBeenCalledWith(
		'https://integrator-123456.okta.com/api/v1/users?activate=false',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual({
		profile,
	});
});

it('uses DELETE on the user resource and accepts the documented 204', async () => {
	request.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await createOktaOperation('users.delete')(ctx, {
			id: '00ub0oNGTSWTBKOLGLNR',
		}),
	).toEqual({ success: true });
	expect(request).toHaveBeenCalledWith(
		'https://integrator-123456.okta.com/api/v1/users/00ub0oNGTSWTBKOLGLNR',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the account-resolved SSWS token in Authorization', async () => {
	request.mockResolvedValueOnce(json(active));
	await createOktaOperation('users.get')(ctx, { id: '00u118oQYT4TBTemp0g4' });
	expect(request).toHaveBeenCalledWith(
		'https://integrator-123456.okta.com/api/v1/users/00u118oQYT4TBTemp0g4',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(request.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('SSWS fixture-ssws');
});

it('signs and caches the documented service app assertion exchange', async () => {
	const keys = generateKeyPairSync('rsa', { modulusLength: 2048 });
	const privateKey = keys.privateKey
		.export({ type: 'pkcs8', format: 'pem' })
		.toString();
	const options = {
		instanceUrl: origin,
		clientId: 'fixture-client',
		keyId: 'fixture-kid',
		privateKey,
	};
	request
		.mockResolvedValueOnce(
			json({
				token_type: 'Bearer',
				expires_in: 3600,
				access_token: 'fixture-bearer',
				scope: 'okta.users.read',
			}),
		)
		.mockResolvedValueOnce(json(active));
	const token = createOktaTokenResolver();
	const values = await Promise.all([
		token('default', options, undefined, ['ssf.read', 'ssf.manage']),
		token('default', options, undefined, ['ssf.read', 'ssf.manage']),
	]);
	expect(values[0]).toBe(values[1]);
	expect(
		(await resolveOktaTarget({ key: values[0], options: {} })).headers
			.Authorization,
	).toBe('Bearer fixture-bearer');
	expect(request).toHaveBeenCalledTimes(1);
	expect(request).toHaveBeenCalledWith(
		'https://integrator-123456.okta.com/oauth2/v1/token',
		expect.objectContaining({
			method: 'POST',
			headers: {
				accept: 'application/json',
				'content-type': 'application/x-www-form-urlencoded',
			},
			redirect: 'error',
		}),
	);
	const params = new URLSearchParams(String(request.mock.calls[0]?.[1]?.body));
	expect(params.get('scope')).toBe('ssf.manage ssf.read');
	expect(params.get('grant_type')).toBe('client_credentials');
	expect(params.get('client_assertion_type')).toBe(
		'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
	);
	const [header, claim, signature] = (
		params.get('client_assertion') ?? ''
	).split('.');
	expect(JSON.parse(Buffer.from(header ?? '', 'base64url').toString())).toEqual(
		{ typ: 'JWT', alg: 'RS256', kid: 'fixture-kid' },
	);
	expect(
		JSON.parse(Buffer.from(claim ?? '', 'base64url').toString()),
	).toMatchObject({
		aud: 'https://integrator-123456.okta.com/oauth2/v1/token',
		iss: 'fixture-client',
		sub: 'fixture-client',
	});
	expect(
		verify(
			'RSA-SHA256',
			Buffer.from(`${header}.${claim}`),
			keys.publicKey,
			Buffer.from(signature ?? '', 'base64url'),
		),
	).toBe(true);
	await createOktaOperation('users.get')(
		{ ...ctx, key: values[0] },
		{ id: '00u118oQYT4TBTemp0g4' },
	);
	expect(
		new Headers(request.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer fixture-bearer');
	request
		.mockResolvedValueOnce(json({ errorCode: 'E0000011' }, { status: 401 }))
		.mockResolvedValueOnce(
			json({
				token_type: 'Bearer',
				expires_in: 3600,
				access_token: 'fixture-renewed',
			}),
		);
	await expect(
		createOktaOperation('users.get')(
			{ ...ctx, options, key: values[0] },
			{ id: active.id },
		),
	).rejects.toMatchObject({ status: 401 });
	expect(request).toHaveBeenCalledTimes(3);
	const renewed = await token('default', options, undefined, [
		'ssf.read',
		'ssf.manage',
	]);
	expect(
		(await resolveOktaTarget({ key: renewed, options })).headers.Authorization,
	).toBe('Bearer fixture-renewed');
});

const hookId = 'who7hphp39JoHLni81d7';
const hookBody = {
	eventType: 'com.okta.event_hook',
	eventTypeVersion: '1.0',
	cloudEventsVersion: '0.1',
	source: `${origin}/api/v1/eventHooks/${hookId}`,
	eventId: '85b60edb-4263-4e13-993b-818e26201052',
	data: {
		events: [
			{
				uuid: 'f1d0b993-cc19-11ed-a688-db22c99ef6c4',
				published: '2023-03-26T21:05:32.159Z',
				eventType: 'user.session.start',
				version: '0',
				displayMessage: 'User login to Okta',
				severity: 'INFO',
				outcome: { result: 'SUCCESS', reason: null },
			},
		],
	},
};
const webhookCtx = { ...ctx, key: 'Basic fixture-auth' };

it('routes and verifies the documented event hook envelope and preserves its fields', async () => {
	const headers = { Authorization: 'Basic fixture-auth' };
	expect(matchOktaTenant({ headers, body: hookBody })).toEqual({
		linkType: 'event_hook_id',
		externalId: hookId,
	});
	expect(
		await oktaWebhooks.eventHooks.delivery.handler(webhookCtx, {
			headers,
			payload: hookBody,
		}),
	).toEqual({ success: true, statusCode: 204, data: hookBody });
	expect(
		await oktaWebhooks.eventHooks.delivery.handler(webhookCtx, {
			headers: {},
			payload: hookBody,
		}),
	).toMatchObject({ success: false, statusCode: 401 });
});

it('echoes the provider challenge only with the matching tenant authorization', async () => {
	const headers = {
		authorization: 'Basic fixture-auth',
		'X-Okta-Verification-Challenge': 'challenge-value',
	};
	const query = { oktaHookId: hookId };
	expect(matchOktaTenant({ headers, body: undefined, query })).toEqual({
		linkType: 'event_hook_id',
		externalId: hookId,
	});
	expect(
		await oktaWebhooks.eventHooks.challenge.handler(webhookCtx, {
			headers,
			query,
			payload: undefined,
		}),
	).toEqual({
		success: true,
		statusCode: 200,
		returnToSender: { verification: 'challenge-value' },
	});
	expect(
		await oktaWebhooks.eventHooks.challenge.handler(webhookCtx, {
			headers: { ...headers, authorization: 'Basic other-tenant' },
			query,
			payload: undefined,
		}),
	).toMatchObject({ success: false, statusCode: 401 });
});

it('pins a stored SSWS credential to the origin resolved by its key builder', async () => {
	const key = await createOktaTokenResolver()(
		'fixture-tenant',
		{},
		{
			get_instance_url: async () => 'https://integrator-123456.okta.com',
			get_api_key: async () => 'fixture-stored',
		},
	);
	const target = await resolveOktaTarget({
		key,
		options: {},
		keys: {
			get_instance_url: async () => 'https://another.okta.com',
		},
	});
	expect(target.base).toBe('https://integrator-123456.okta.com');
	expect(target.headers.Authorization).toBe('SSWS fixture-stored');
});

it('accepts Hub-verified delivery and challenge when core provides no key', async () => {
	const context = { ...ctx, key: '' };
	await expect(
		oktaWebhooks.eventHooks.delivery.handler(context, {
			headers: {},
			payload: hookBody,
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, statusCode: 200, data: hookBody });
	await expect(
		oktaWebhooks.eventHooks.challenge.handler(context, {
			headers: { 'X-Okta-Verification-Challenge': 'challenge-value' },
			query: { oktaHookId: hookId },
			payload: undefined,
			hubVerified: true,
		}),
	).resolves.toEqual({
		success: true,
		statusCode: 200,
		returnToSender: { verification: 'challenge-value' },
	});
});

it('uses the account origin and credential for named tenants', async () => {
	const token = await createOktaTokenResolver()(
		'west',
		{ instanceUrl: origin, key: 'default-ssws' },
		{
			get_instance_url: async () => 'https://west.okta.com',
			get_api_key: async () => 'west-ssws',
		},
	);
	const target = await resolveOktaTarget({ key: token, options: {} });
	expect(target.base).toBe('https://west.okta.com');
	expect(target.headers.Authorization).toBe('SSWS west-ssws');
});

it('waits for the Okta reset on a paginated 429 before retrying', async () => {
	jest.useFakeTimers({ now: 1_800_000_000_000 });
	try {
		request
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						errorCode: 'E0000047',
						errorSummary:
							'API call exceeded rate limit due to too many requests.',
					}),
					{ status: 429, headers: { 'X-Rate-Limit-Reset': '1800000003' } },
				),
			)
			.mockResolvedValueOnce(json([active]));
		const pending = createOktaOperation('users.list')(ctx, { limit: 1 });
		await jest.advanceTimersByTimeAsync(2_999);
		expect(request).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(pending).resolves.toMatchObject({ items: [active] });
		expect(request).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});

it('sends an unauthenticated discovery request without minting a token', async () => {
	request.mockResolvedValueOnce(json({}));
	const unreadable = jest.fn(async () => {
		throw new Error('Cannot decrypt credential');
	});
	const token = await createOktaTokenResolver()(
		'default',
		{ instanceUrl: origin },
		{ get_instance_url: unreadable, get_api_key: unreadable },
		null,
	);
	expect(unreadable).not.toHaveBeenCalled();
	await createOktaOperation('wellKnown.oktaOrganization.get')(
		{ ...ctx, key: token },
		{},
	);
	expect(request).toHaveBeenCalledTimes(1);
	expect(
		new Headers(request.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});

it('uses the disaster recovery host only for its OAuth routes', async () => {
	const status = createOktaOperation('disasterRecovery.status.get');
	await expect(status(ctx, {})).rejects.toThrow(/requires a scoped OAuth/);
	expect(request).not.toHaveBeenCalled();
	request.mockResolvedValueOnce(json({ status: [] }));
	await expect(
		status({ ...ctx, key: 'Bearer fixture-edr' }, {}),
	).resolves.toEqual({ status: [] });
	expect(request).toHaveBeenCalledWith(
		'https://drapp.integrator-123456.okta.com/api/v1/dr/status',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('rejects a next link with an empty cursor', async () => {
	request.mockResolvedValueOnce(
		json([active], {
			headers: {
				link: `<${origin}/api/v1/users?after=>; rel="next"`,
			},
		}),
	);
	await expect(createOktaOperation('users.list')(ctx, {})).rejects.toThrow(
		/invalid cursor/,
	);
});

it('does not retry a 429 for an exhausted daily quota on either transport', async () => {
	const exhausted = () =>
		json(
			{ errorCode: 'E0000047', errorSummary: 'Daily limit reached' },
			{
				status: 429,
				headers: {
					'X-Rate-Limit-Reset': '1800000000',
					'X-Rate-Limit-Remaining': '0',
					'X-Rate-Limit-Limit': '50',
				},
			},
		);
	request.mockResolvedValueOnce(exhausted()).mockResolvedValueOnce(exhausted());
	await expect(
		createOktaOperation('users.get')(ctx, { id: active.id }),
	).rejects.toMatchObject({ status: 429 });
	await expect(
		createOktaOperation('users.list')(ctx, {}),
	).rejects.toMatchObject({
		status: 429,
		rateLimitReset: 1_800_000_000_000,
		rateLimitRemaining: 0,
		rateLimitLimit: 50,
	});
	expect(request).toHaveBeenCalledTimes(2);
});

it('honors an HTTP-date Retry-After for a paginated call', async () => {
	jest.useFakeTimers({ now: 1_800_000_000_000 });
	try {
		const retryAt = new Date(Date.now() + 3_000).toUTCString();
		request
			.mockResolvedValueOnce(
				json(
					{ errorCode: 'E0000047' },
					{ status: 429, headers: { 'Retry-After': retryAt } },
				),
			)
			.mockResolvedValueOnce(json([active]));
		const pending = createOktaOperation('users.list')(ctx, {});
		await jest.advanceTimersByTimeAsync(2_999);
		expect(request).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(pending).resolves.toMatchObject({ items: [active] });
	} finally {
		jest.useRealTimers();
	}
});

it('strips nested read-only agent fields while preserving custom values', async () => {
	request.mockResolvedValueOnce(json({}));
	await createOktaOperation('agentPools.updates.update')(ctx, {
		poolId: '0op123456',
		updateId: '0ou123456',
		agents: [{ id: '0oa123456', customField: 'northwind' }],
	} as unknown as Parameters<
		ReturnType<typeof createOktaOperation<'agentPools.updates.update'>>
	>[1]);
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toMatchObject({
		agents: [{ customField: 'northwind' }],
	});
	expect(
		JSON.parse(String(request.mock.calls[0]?.[1]?.body)).agents[0],
	).not.toHaveProperty('id');
});

it('requires SSWS for a route the spec does not authorize with OAuth', async () => {
	await expect(
		createOktaTokenResolver()(
			'default',
			{
				instanceUrl: origin,
				key: 'Bearer mock-token',
			},
			undefined,
			false,
		),
	).rejects.toThrow(/requires an Okta SSWS token/);
});
