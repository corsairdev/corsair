import { ApiError } from 'corsair/http';
import { createTransloaditOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { TransloaditContext } from './index';

const assembly = '23c96d084c744219a2ce156772ec3211';
function context(authKey: string) {
	return {
		key: JSON.stringify({ authKey, authSecret: 'fixture-secret' }),
		options: {},
		$getAccountId: async () => 'fixture',
	} as TransloaditContext;
}
function reply(status: number, body: unknown) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}
const granted = {
	access_token: 'fixture-api2-token',
	expires_in: 900,
	token_type: 'Bearer',
	scope: 'assemblies:read templates:read',
};
function call(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	authorization?: string,
) {
	const request = fetch.mock.calls[index];
	expect(String(request?.[0])).toBe(url);
	expect(request?.[1]?.method).toBe(method);
	expect(new Headers(request?.[1]?.headers).get('authorization')).toBe(
		authorization ?? null,
	);
	return request?.[1]?.body;
}
afterEach(() => jest.restoreAllMocks());

it('obtains and caches an api2 bearer token using the documented client credentials', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, granted))
		.mockResolvedValueOnce(reply(200, { ok: 'TEMPLATES_FOUND', items: [] }))
		.mockResolvedValueOnce(reply(200, { ok: 'TEMPLATES_FOUND', items: [] }));
	const ctx = context('fixture-list-key');
	const list = createTransloaditOperation('templates.list');
	await list(ctx, {});
	await list(ctx, {});
	const basic = Buffer.from('fixture-list-key:fixture-secret').toString(
		'base64',
	);
	expect(
		call(
			fetch,
			0,
			'POST',
			'https://api2.transloadit.com/token',
			`Basic ${basic}`,
		),
	).toBe('grant_type=client_credentials&aud=api2');
	call(
		fetch,
		1,
		'GET',
		'https://api2.transloadit.com/templates',
		'Bearer fixture-api2-token',
	);
	call(
		fetch,
		2,
		'GET',
		'https://api2.transloadit.com/templates',
		'Bearer fixture-api2-token',
	);
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('paginates using Transloadit’s JSON-encoded page and pagesize query', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, granted))
		.mockResolvedValueOnce(
			reply(200, {
				ok: 'TEMPLATES_FOUND',
				count: 2,
				items: [{ id: assembly, name: 'media-workflow' }],
			}),
		)
		.mockResolvedValueOnce(
			reply(200, { ok: 'TEMPLATES_FOUND', count: 2, items: [] }),
		);
	const ctx = context('fixture-pagination-key');
	const list = createTransloaditOperation('templates.list');
	await expect(
		list(ctx, { params: { page: 1, pagesize: 1 } }),
	).resolves.toMatchObject({ count: 2 });
	await expect(
		list(ctx, { params: { page: 2, pagesize: 1 } }),
	).resolves.toMatchObject({ items: [] });
	call(
		fetch,
		1,
		'GET',
		'https://api2.transloadit.com/templates?params=%7B%22page%22%3A1%2C%22pagesize%22%3A1%7D',
		'Bearer fixture-api2-token',
	);
	call(
		fetch,
		2,
		'GET',
		'https://api2.transloadit.com/templates?params=%7B%22page%22%3A2%2C%22pagesize%22%3A1%7D',
		'Bearer fixture-api2-token',
	);
});

it('creates an Assembly using the documented multipart params field', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, granted))
		.mockResolvedValueOnce(
			reply(200, { ok: 'ASSEMBLY_EXECUTING', assembly_id: assembly }),
		);
	await expect(
		createTransloaditOperation('assemblies.create')(
			context('fixture-create-key'),
			{
				params: { template_id: assembly },
			},
		),
	).resolves.toMatchObject({ ok: 'ASSEMBLY_EXECUTING', assembly_id: assembly });
	const body = call(
		fetch,
		1,
		'POST',
		'https://api2.transloadit.com/assemblies',
		'Bearer fixture-api2-token',
	);
	expect(body).toBeInstanceOf(FormData);
	expect(JSON.parse(String((body as FormData).get('params')))).toEqual({
		template_id: assembly,
	});
});

it('cancels the known Assembly without leaking a bearer token to the capability endpoint', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(200, { ok: 'ASSEMBLY_CANCELED', assembly_id: assembly }),
		);
	await expect(
		createTransloaditOperation('assemblies.cancel')(
			context('fixture-cancel-key'),
			{ assemblyId: assembly },
		),
	).resolves.toMatchObject({ ok: 'ASSEMBLY_CANCELED' });
	call(
		fetch,
		0,
		'DELETE',
		'https://api2.transloadit.com/assemblies/23c96d084c744219a2ce156772ec3211',
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps the documented Assembly-not-found reason', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(404, {
				error: 'ASSEMBLY_NOT_FOUND',
				message: 'Assembly not found',
			}),
		);
	const error = await createTransloaditOperation('assemblies.get')(
		context('fixture-error-key'),
		{ assemblyId: assembly },
	).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 404,
		message: 'Transloadit 404: Assembly not found',
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
	call(
		fetch,
		0,
		'GET',
		'https://api2.transloadit.com/assemblies/23c96d084c744219a2ce156772ec3211',
	);
});

it('redacts a bearer token echoed by the provider', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, granted))
		.mockResolvedValueOnce(
			reply(401, {
				error: 'INVALID_TOKEN',
				message: 'Invalid token fixture-api2-token',
			}),
		);
	const error = await createTransloaditOperation('templates.list')(
		context('fixture-redaction-key'),
		{},
	).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error.message).not.toContain('fixture-api2-token');
	expect(JSON.stringify(error.body)).not.toContain('fixture-api2-token');
});
