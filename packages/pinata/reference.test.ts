import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { pinata } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [pinata({ key: 'fixture-jwt' })] }).pinata
	.api;

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	body?: object,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				'Bearer fixture-jwt',
			);
			if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
			else expect(init?.body).toBeUndefined();
			return response;
		});
}

// https://docs.pinata.cloud/api-reference/endpoint/list-files
it('passes next_page_token from the first public-files response', async () => {
	const first = {
		data: {
			files: [
				{
					id: 'e5323ea7-8a02-4486-9b6f-63c788810aeb',
					name: 'e093dbd3-f276-4bb3-a43e-60437725f410.txt',
					cid: 'bafkreicnu2aqjkoglrlrd65giwo4l64pdajxffk6jtq2vb7yaiopc3yu7m',
					size: 36,
					number_of_files: 1,
					mime_type: 'text/plain',
					created_at: '2024-08-27T14:57:51.485934Z',
				},
			],
			next_page_token: 'MDE5MTk0NTctYzJjNi03NzBlLTkzOTEtOGM3MmM0ZjQxZjY0',
		},
	};
	const next = { data: { files: [] } };
	expectCall(
		'GET',
		'https://api.pinata.cloud/v3/files/public?limit=1',
		Response.json(first),
	);
	expectCall(
		'GET',
		'https://api.pinata.cloud/v3/files/public?limit=1&pageToken=MDE5MTk0NTctYzJjNi03NzBlLTkzOTEtOGM3MmM0ZjQxZjY0',
		Response.json(next),
	);
	const current = await api.files.list({ network: 'public', limit: 1 });
	expect(current).toEqual(first);
	await expect(
		api.files.list({
			network: 'public',
			limit: 1,
			pageToken: current.data?.next_page_token ?? undefined,
		}),
	).resolves.toEqual(next);
});

// https://docs.pinata.cloud/api-reference/endpoint/create-group
it('sends the group body as JSON to the private network', async () => {
	const args = { name: 'Test Group 3' };
	const body = {
		data: {
			id: '01919976-955f-7d06-bd59-72e80743fb95',
			name: 'Test Private Group',
			public: false,
			created_at: '2024-08-28T14:49:31.246596Z',
		},
	};
	expectCall(
		'POST',
		'https://api.pinata.cloud/v3/groups/private',
		Response.json(body),
		args,
	);
	await expect(
		api.groups.create({ network: 'private', ...args }),
	).resolves.toEqual(body);
});

// https://docs.pinata.cloud/api-reference/endpoint/delete-file-by-id
it('accepts the status-only file delete acknowledgment', async () => {
	expectCall(
		'DELETE',
		'https://api.pinata.cloud/v3/files/public/01919461-6d4c-7456-870d-0d1faeb90f46',
		new Response(null, { status: 204 }),
	);
	await expect(
		api.files.delete({
			network: 'public',
			id: '01919461-6d4c-7456-870d-0d1faeb90f46',
		}),
	).resolves.toEqual({ success: true });
});

it('maps the documented delete error and sends no duplicate delete', async () => {
	const fetchMock = expectCall(
		'DELETE',
		'https://api.pinata.cloud/v3/files/public/01919461-6d4c-7456-870d-0d1faeb90f46',
		Response.json({ data: null }, { status: 500 }),
	);
	const result = api.files.delete({
		network: 'public',
		id: '01919461-6d4c-7456-870d-0d1faeb90f46',
	});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({ status: 500 });
	await expect(result.catch(errorHandlers.SERVER_ERROR.match)).resolves.toBe(
		true,
	);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

// https://docs.pinata.cloud/api-reference/endpoint/get-upload-limits
it('sends the JWT as a bearer token to the uploads host', async () => {
	const result = { data: { folder_max_files: 30000 } };
	expectCall(
		'GET',
		'https://uploads.pinata.cloud/v3/files/limits',
		Response.json(result),
	);
	await expect(api.files.getUploadLimits({})).resolves.toEqual(result);
});

it('uses the documented query names for metadata and ungrouped files', async () => {
	const payload = { data: { files: [] } };
	expectCall(
		'GET',
		'https://api.pinata.cloud/v3/files/public?group=null&keyvalues%5Benv%5D=production',
		Response.json(payload),
	);
	await expect(
		api.files.list({
			network: 'public',
			group: 'null',
			metadata: { env: 'production' },
		}),
	).resolves.toEqual(payload);
});

it('defaults uploads to private and keeps the uploads host for a blank override', async () => {
	const own = createCorsair({
		plugins: [pinata({ key: 'fixture-jwt', baseUrl: ' ' })],
	}).pinata.api;
	const payload = { data: { id: 'file-1' } };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (url, init) => {
			expect(String(url)).toBe('https://uploads.pinata.cloud/v3/files');
			expect(init?.method).toBe('POST');
			expect(init?.body).toBeInstanceOf(FormData);
			expect((init?.body as FormData).get('network')).toBe('private');
			return Response.json(payload);
		});
	await expect(
		own.files.upload({ file: { base64: 'aGVsbG8=', filename: 'hello.txt' } }),
	).resolves.toEqual(payload);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('rejects a malformed returned API credential', async () => {
	expectCall(
		'POST',
		'https://api.pinata.cloud/v3/api_keys',
		Response.json({ JWT: 123 }),
		{ keyName: 'fixture' },
	);
	await expect(api.keys.create({ keyName: 'fixture' })).rejects.toThrow(
		/did not match its documented schema/,
	);
});

it('redacts upload metadata values echoed individually by Pinata', async () => {
	const value = 'private-customer-reference';
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: `Rejected metadata value ${value}` },
				{ status: 400 },
			),
		);
	const result = await api.files
		.upload({
			file: { base64: 'aGVsbG8=', filename: 'hello.txt' },
			keyvalues: { customer: value },
		})
		.catch((error: unknown) => error);
	expect(request).toHaveBeenCalledWith(
		'https://uploads.pinata.cloud/v3/files',
		expect.objectContaining({ method: 'POST', body: expect.any(FormData) }),
	);
	expect((request.mock.calls[0]?.[1]?.body as FormData).get('keyvalues')).toBe(
		JSON.stringify({ customer: value }),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 400,
		message: expect.stringContaining('Rejected metadata value [REDACTED]'),
	});
	expect(JSON.stringify(result)).not.toContain(value);
});
