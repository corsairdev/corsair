import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { validateSharefileOrigin } from './client';
import { sharefileEndpointsNested } from './endpoints/catalog';
import { sharefileOperations } from './endpoints/manifest';
import type { SharefileContext } from './index';
import { sharefile } from './index';

const origin = 'https://mycompany.sf-api.com';
const token = 'sharefile-mock-bearer';
const folder = 'fohxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
const file = 'fixxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
const api = createCorsair({
	plugins: [sharefile({ key: token, apiOrigin: origin })],
}).sharefile.api;

function mock(body: unknown, status = 200) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);
}

it('lists a folder with encoded OData filters and returns its continuation', async () => {
	const item = {
		Name: 'Example.pdf',
		FileName: 'Example.pdf',
		Id: file,
		FileSizeBytes: 256,
		'odata.metadata': `${origin}/sf/v3/$metadata#Items/ShareFile.Api.Models.File@Element`,
	};
	const next = `${origin}/sf/v3/Items(${folder})/Children?$skip=20`;
	const fetchMock = mock({ value: [item], 'odata.nextLink': next });
	await expect(
		api.itemChildren.list({
			id: folder,
			$top: 20,
			$filter: "startswith(Name,'Example') eq true",
		}),
	).resolves.toMatchObject({ value: [{ Id: file }], 'odata.nextLink': next });
	const [target, request] = fetchMock.mock.calls[0] ?? [];
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		`${origin}/sf/v3/Items(${folder})/Children`,
	);
	expect(url.searchParams.get('$filter')).toBe(
		"startswith(Name,'Example') eq true",
	);
	expect(url.searchParams.get('$top')).toBe('20');
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
});

it('creates a folder with JSON and no path parameter in the body', async () => {
	const body = {
		Name: 'Folder Name',
		Description: 'Description',
		Zone: { Id: 'ZoneId' },
		ExpirationDate: '9999-12-31T23:59:59.9999999Z',
	};
	const fetchMock = mock({ Name: body.Name, Id: folder }, 201);
	await expect(
		api.folders.create({ parentid: 'home', overwrite: false, ...body }),
	).resolves.toMatchObject({ Id: folder, Name: 'Folder Name' });
	expect(fetchMock).toHaveBeenCalledWith(
		`${origin}/sf/v3/Items(home)/Folder?overwrite=false`,
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify(body),
			redirect: 'manual',
		}),
	);
});

it('sends the array body for bulk deletion and the enabling flag separately', async () => {
	const fetchMock = mock({ Id: 'async-bulk-delete' }, 202);
	await expect(
		api.items.deleteMany({
			parentid: folder,
			deletePermanently: true,
			ids: ['id1', 'id2'],
		}),
	).resolves.toMatchObject({ Id: 'async-bulk-delete' });
	expect(fetchMock).toHaveBeenCalledWith(
		`${origin}/sf/v3/Items(${folder})/BulkDelete?deletePermanently=true`,
		expect.objectContaining({ method: 'POST', body: '["id1","id2"]' }),
	);
});

it('registers a ShareFile subscription with a context and an event array', async () => {
	const body = {
		SubscriptionContext: { ResourceType: 'Folder', ResourceId: 'fo123' },
		WebhookUrl: 'https://webhook.com',
		Events: [{ ResourceType: 'File', OperationName: 'Upload' }],
	};
	const fetchMock = mock(
		{ ...body, Id: 'w123', SignatureKey: 'signing-key-string' },
		201,
	);
	const result = await api.webhookSubscriptions.create(body);
	expect(result).toMatchObject({ Id: 'w123' });
	expect(JSON.stringify(result)).not.toContain('signing-key-string');
	expect(fetchMock).toHaveBeenCalledWith(
		`${origin}/sf/v3/WebhookSubscriptions`,
		expect.objectContaining({ method: 'POST', body: JSON.stringify(body) }),
	);
});

it.each(['', '  ', '!'])(
	'keeps an OData error reason with %j in a query field',
	async (filter) => {
		mock(
			{
				code: 'BadRequest',
				message: {
					lang: 'en-US',
					value: 'The specified resource could not be found.',
				},
			},
			400,
		);
		const error = await api.itemChildren
			.list({ id: folder, $filter: filter })
			.catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'The specified resource could not be found.',
		);
		expect((error as ApiError).body).toMatchObject({
			code: 'BadRequest',
			message: {
				lang: 'en-US',
				value: 'The specified resource could not be found.',
			},
		});
	},
);

it('rejects path punctuation, extra nested fields and non-ShareFile origins before any network call', async () => {
	await expect(api.items.get({ id: 'home)/Children' })).rejects.toThrow(
		/input/,
	);
	await expect(
		api.folders.create({
			parentid: 'home',
			Name: 'Folder Name',
			Zone: { Id: 'ZoneId', ...{ unsupported: true } },
		}),
	).rejects.toThrow(/unknown field/);
	for (const host of [
		'https://attacker.example',
		'https://mycompany.sf-api.com.invalid',
		'http://mycompany.sf-api.com',
		'https://mycompany.sf-api.com@external.example',
	]) {
		expect(() => validateSharefileOrigin(host)).toThrow(
			/ShareFile API HTTPS origin/,
		);
	}
});

it('does not follow a signed redirect or expose credentials attached to the location', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: {
				location: 'https://storage.example.test/download?token=mock-secret',
			},
		}),
	);
	await expect(
		api.items.getByPath({ path: '/shared/Example.pdf' }),
	).rejects.toThrow(/302/);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
type Endpoint = (
	ctx: SharefileContext,
	args: Record<string, unknown>,
) => Promise<unknown>;
function find(id: string): Endpoint {
	let current: unknown = sharefileEndpointsNested;
	for (const part of id.split('.'))
		current = (current as Record<string, unknown>)[part];
	if (typeof current !== 'function') throw new Error(`Missing operation ${id}`);
	return current as Endpoint;
}

it.each(
	sharefileOperations.map((operation) => [operation.id, operation] as const),
)('uses the documented verb and route for %s', async (id, operation) => {
	const args = docs.apiExamples[id]?.args ?? {};
	const reply =
		operation.response === 'empty' ? mock(undefined, 204) : mock({});
	const ctx = {
		key: token,
		options: { apiOrigin: origin },
		endpoints: {},
	} as SharefileContext;
	await find(id)(ctx, args);
	const [target, request] = reply.mock.calls[0] ?? [];
	const url = new URL(String(target));
	const path = operation.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	expect(url.origin + url.pathname).toBe(origin + path);
	expect(request?.method).toBe(operation.method);
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Bearer ${token}`,
	);
	if (operation.bodyField)
		expect(JSON.parse(String(request?.body))).toEqual(
			args[operation.bodyField],
		);
});
