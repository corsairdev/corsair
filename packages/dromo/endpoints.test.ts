import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { dromo } from './index';

const key = 'dromo_secret_key';
const api = createCorsair({ plugins: [dromo({ key })] }).dromo.api;
const original = global.fetch;
afterEach(() => {
	global.fetch = original;
});

const schema = {
	id: '66d6300d-1414-4655-83b4-8c80fc527315',
	name: 'Contacts',
	fields: [{ key: 'first_name', type: 'string', label: 'First Name' }],
	settings: { importIdentifier: 'contacts' },
	hooks: { rowHooks: ['secret hook'] },
};

function respond(body: unknown, status = 200) {
	const fetchMock = jest.fn(
		async (_url: Parameters<typeof fetch>[0], _init?: RequestInit) =>
			status === 204
				? new Response(null, { status })
				: Response.json(body, { status, headers: { 'Retry-After': '0' } }),
	);
	global.fetch = fetchMock;
	return fetchMock;
}

function verify(
	mock: ReturnType<typeof respond>,
	path: string,
	method = 'GET',
) {
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://app.dromo.io/api/v1' + path);
	expect(new Headers(init?.headers).get('x-dromo-license-key')).toBe(key);
	expect(init?.method).toBe(method);
	return init;
}

it('lists schemas through createCorsair', async () => {
	const mock = respond([schema]);
	await expect(api.schemas.list({})).resolves.toEqual({
		schemas: [
			{
				id: schema.id,
				name: 'Contacts',
				fields: schema.fields,
			},
		],
	});
	verify(mock, '/schemas/');
});

it('creates a headless import', async () => {
	const mock = respond(
		{
			id: '94187d21-9820-420f-b08c-a80cbbf52604',
			status: 'AWAITING_UPLOAD',
			upload:
				'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com/file?X-Amz-Signature=example',
		},
		201,
	);
	await expect(
		api.imports.create({
			schema_id: '94187d21-9820-420f-b08c-a80cbbf52604',
			original_filename: 'data.csv',
		}),
	).resolves.toEqual({
		id: '94187d21-9820-420f-b08c-a80cbbf52604',
		status: 'AWAITING_UPLOAD',
		upload:
			'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com/file?X-Amz-Signature=example',
	});
	const init = verify(mock, '/headless/imports/', 'POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		schema_id: '94187d21-9820-420f-b08c-a80cbbf52604',
		original_filename: 'data.csv',
	});
});

it('uploads a file without the license key', async () => {
	const mock = respond({}, 200);
	await expect(
		api.imports.upload({
			upload_url:
				'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com/file?X-Amz-Signature=example',
			content_base64: 'ZGF0YQ==',
		}),
	).resolves.toEqual({ ok: true });
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com/file?X-Amz-Signature=example',
	);
	expect(init?.method).toBe('PUT');
	expect(new Headers(init?.headers).get('x-dromo-license-key')).toBeNull();
});

it('drops user emails from uploads', async () => {
	const mock = respond({
		data: [
			{
				id: '64b07421-f291-4449-a7d4-0f2e6ab912c4',
				raw_upload: { filename: 'my_file.csv' },
				upload_status: 'PENDING_UPLOAD',
				user: { email: 'jeff@dromo.io' },
			},
		],
	});
	await expect(api.uploads.list({})).resolves.toEqual({
		uploads: [
			{
				id: '64b07421-f291-4449-a7d4-0f2e6ab912c4',
				filename: 'my_file.csv',
				status: 'PENDING_UPLOAD',
			},
		],
	});
	verify(mock, '/uploads/');
});

it('removes the key from HTTP errors', async () => {
	respond({ message: key }, 401);
	const request = api.schemas.list({});
	await expect(request).rejects.toMatchObject({ status: 401 });
	try {
		await request;
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		expect(error.message).toContain('401');
		expect(JSON.stringify(error) + error.message).not.toContain(key);
	}
});
