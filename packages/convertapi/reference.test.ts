import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	CONVERTAPI_INLINE_MAX_BYTES,
	CONVERTAPI_RATE_LIMIT_CONFIG,
	resolveConvertapiBase,
} from './client';
import {
	convertapiOperationFor,
	getConvertapiInputSchema,
} from './endpoints/openapi-schema';
import { conversionTimeoutMs, isUsableFile } from './endpoints/operations';
import { errorHandlers } from './error-handlers';
import { convertapi } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'convertapi_test_token';
const api = createCorsair({ plugins: [convertapi({ key: KEY })] }).convertapi
	.api;
const BASE = 'https://v2.convertapi.com';
// File IDs from https://www.convertapi.com/llms.txt.
const UPLOADED = '25811safe8e61dd3f51ef00ee5f58b92';
const STORED = [
	'dfaca13bc861c529d00d22cfacf71c63',
	'd57646acef91155eb7a57376e9cf8d55',
	'4c78541c67d66045dfe5378dc8852ae5',
];
// A small DOCX header ("PK" zip), base64.
const CONTENT = 'UEsDBBQ=';

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	check?: (body: unknown) => void | Promise<void>,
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
				`Bearer ${KEY}`,
			);
			await check?.(init?.body);
			return response;
		});
}

/** The form's parts: text as text, a file as `{file, name, text}`. */
async function partsOf(body: unknown) {
	expect(body).toBeInstanceOf(FormData);
	// `unknown` because a part is text or a file, narrowed below.
	const parts: Record<string, unknown> = {};
	for (const [name, value] of (body as FormData).entries()) {
		parts[name] =
			typeof value === 'string'
				? value
				: { file: true, name: value.name, text: await value.text() };
	}
	return parts;
}

async function failure(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

function noFetch() {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('no request expected');
	});
}

// llms.txt "Response Format": by default (StoreFile false, the spec's default) the file
// comes back inline; Corsair sends no StoreFile unless the caller sets it.
it('converts a DOCX sent as content and returns the file inline by default', async () => {
	const inline = {
		ConversionCost: 2,
		Files: [
			{
				FileName: 'my_file.pdf',
				FileSize: 523672,
				FileData: '--Base64 encoded file content--',
			},
		],
	};
	expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json(inline),
		async (body) => {
			expect(await partsOf(body)).toEqual({
				File: { file: true, name: 'my_file.doc', text: 'PK\u0003\u0004\u0014' },
			});
		},
	);
	await expect(
		api.docx.toPdf({ File: { base64: CONTENT, filename: 'my_file.doc' } }),
	).resolves.toEqual(inline);
});

// llms.txt "Response Format": with StoreFile true a result is a Url and a FileId.
it('stores the result when StoreFile is true', async () => {
	const stored = {
		ConversionCost: 4,
		Files: [
			{
				FileName: 'result.jpg',
				FileSize: 526012,
				FileId: STORED[1],
				Url: `${BASE}/d/${STORED[1]}/result.jpg`,
			},
		],
	};
	expectCall(
		'POST',
		`${BASE}/convert/pdf/to/jpg`,
		Response.json(stored),
		async (body) => {
			expect(await partsOf(body)).toEqual({
				File: { file: true, name: 'my_file.pdf', text: 'PK\u0003\u0004\u0014' },
				StoreFile: 'true',
			});
		},
	);
	await expect(
		api.pdf.toJpg({
			File: { base64: CONTENT, filename: 'my_file.pdf' },
			StoreFile: true,
		}),
	).resolves.toEqual(stored);
});

// llms.txt "Response Format": with StoreFile false the file comes back inline.
it('sends an explicit StoreFile false', async () => {
	const inline = {
		ConversionCost: 2,
		Files: [
			{
				FileName: 'my_file.pdf',
				FileSize: 523672,
				FileData: '--Base64 encoded file content--',
			},
		],
	};
	expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json(inline),
		async (body) => {
			expect((await partsOf(body)).StoreFile).toBe('false');
		},
	);
	await expect(
		api.docx.toPdf({
			File: { base64: CONTENT, filename: 'my_file.doc' },
			StoreFile: false,
		}),
	).resolves.toEqual(inline);
});

// llms.txt "Use Uploaded File in Conversion" and "Query Parameters Only": a File ID or a
// URL is sent as text and ConvertAPI fetches the file itself; nothing is downloaded here.
it('sends a File ID or a URL as text, not as a download', async () => {
	const fetchSpy = expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json({ ConversionCost: 1, Files: [] }),
		async (body) => {
			expect(await partsOf(body)).toEqual({ File: UPLOADED });
		},
	);
	await api.docx.toPdf({ File: UPLOADED });
	expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json({ ConversionCost: 1, Files: [] }),
		async (body) => {
			expect((await partsOf(body)).File).toBe('http://example.com/myfile.docx');
		},
	);
	await api.docx.toPdf({ File: { url: 'http://example.com/myfile.docx' } });
	expect(fetchSpy).toHaveBeenCalledTimes(2);
});

// llms.txt "Conversion Workflows", step 2, and "multipart/form-data": a list of files goes
// out as indexed parts, Files[0], Files[1], ...
it('zips stored results by File ID with indexed parts', async () => {
	expectCall(
		'POST',
		`${BASE}/convert/file/to/zip`,
		Response.json({ ConversionCost: 1, Files: [] }),
		async (body) => {
			expect(await partsOf(body)).toEqual({
				'Files[0]': STORED[0],
				'Files[1]': STORED[1],
				'Files[2]': STORED[2],
			});
		},
	);
	await api.files.toZip({ Files: STORED });
});

it('merges PDFs sent as content, each in its own indexed part', async () => {
	expectCall(
		'POST',
		`${BASE}/convert/pdf/to/merge`,
		Response.json({ ConversionCost: 1, Files: [] }),
		async (body) => {
			const parts = await partsOf(body);
			expect(parts['Files[0]']).toMatchObject({ file: true, name: 'a.pdf' });
			expect(parts['Files[1]']).toBe(UPLOADED);
			expect(parts.Files).toBeUndefined();
		},
	);
	await api.pdf.merge({
		Files: [{ base64: CONTENT, filename: 'a.pdf' }, UPLOADED],
	});
});

// llms.txt "Upload (multipart/form-data)": `file` part, and the documented answer.
it('uploads a file and reads its File ID', async () => {
	const uploaded = {
		FileId: UPLOADED,
		FileName: 'my_file.doc',
		FileExt: 'doc',
	};
	expectCall(
		'POST',
		`${BASE}/upload`,
		Response.json(uploaded),
		async (body) => {
			expect(await partsOf(body)).toEqual({
				file: { file: true, name: 'my_file.doc', text: 'PK\u0003\u0004\u0014' },
			});
		},
	);
	await expect(
		api.files.upload({ file: { base64: CONTENT, filename: 'my_file.doc' } }),
	).resolves.toEqual(uploaded);
});

// llms.txt "Upload from Remote URL": the URL goes in the query, ConvertAPI fetches it.
it('stores a remote file by URL', async () => {
	expectCall(
		'POST',
		`${BASE}/upload?url=http%3A%2F%2Fexample.com%2Ffile.doc&filename=my_file.doc`,
		Response.json({
			FileId: UPLOADED,
			FileName: 'my_file.doc',
			FileExt: 'doc',
		}),
	);
	await expect(
		api.files.upload({
			url: 'http://example.com/file.doc',
			filename: 'my_file.doc',
		}),
	).resolves.toMatchObject({ FileId: UPLOADED });
});

// llms.txt "Download Uploaded File" and "Delete Uploaded File".
it('downloads and deletes a stored file', async () => {
	expectCall(
		'GET',
		`${BASE}/d/${UPLOADED}`,
		new Response(new Uint8Array([37, 80, 68, 70]), {
			headers: { 'Content-Type': 'application/pdf' },
		}),
	);
	await expect(api.files.download({ fileId: UPLOADED })).resolves.toMatchObject(
		{ contentType: 'application/pdf', byteLength: 4 },
	);
	expectCall('DELETE', `${BASE}/d/${UPLOADED}`, new Response(null));
	await expect(api.files.delete({ fileId: UPLOADED })).resolves.toEqual({
		success: true,
	});
});

// llms.txt "User Info Endpoint": the documented answer. The account's secret and API key,
// which GET /user also returns, never leave the plugin.
it('reads the account without its secret or API key', async () => {
	const user = {
		Active: true,
		FullName: 'Name Surname',
		Email: 'user@example.com',
		ConversionsTotal: 5000,
		ConversionsConsumed: 1642,
	};
	expectCall(
		'GET',
		`${BASE}/user`,
		Response.json({ ...user, Secret: 'legacy-secret', ApiKey: 98765 }),
	);
	const account = await api.account.get({});
	expect(account).toEqual(user);
	expect(JSON.stringify(account)).not.toMatch(/legacy-secret|98765/);
});

// llms.txt "Usage Statistics" request; the row has the field names a live call returned
// (2026-12-08): `CreateAt`, not the spec's `CreatedAt`.
it('lists conversion statistics between two dates', async () => {
	const row = {
		Result: true,
		CreateAt: '2026-12-08T21:30:12',
		ExecutionTime: 1200,
		Converter: 'docx/to/pdf',
		SourceFormat: 'docx',
		DestinationFormat: 'pdf',
	};
	expectCall(
		'GET',
		`${BASE}/user/statistic?startDate=2024-01-01&endDate=2024-02-01`,
		Response.json([row]),
	);
	await expect(
		api.account.listStatistics({
			startDate: '2024-01-01',
			endDate: '2024-02-01',
		}),
	).resolves.toEqual([row]);
});

it('checks whether a conversion is supported', async () => {
	expectCall(
		'GET',
		`${BASE}/info/canconvert/docx/to/pdf`,
		Response.json({ Message: 'Supported' }),
	);
	await expect(
		api.info.canConvert({ from: 'docx', to: 'pdf' }),
	).resolves.toEqual({ Message: 'Supported' });
});

it('refuses a conversion without its file or with a Timeout under 10, before any request', async () => {
	const fetchSpy = noFetch();
	await expect(
		api.docx.toPdf({} as Parameters<typeof api.docx.toPdf>[0]),
	).rejects.toThrow(/Invalid input for convertapi docx\.toPdf: File/);
	await expect(api.docx.toPdf({ File: UPLOADED, Timeout: 5 })).rejects.toThrow(
		/Invalid input for convertapi docx\.toPdf: Timeout/,
	);
	expect(fetchSpy).not.toHaveBeenCalled();
});

// https://www.convertapi.com/docs/response-codes: {Code, Message}; ConvertAPI's client
// libraries also print InvalidParameters (parameter name -> messages).
it('reports Message, Code and InvalidParameters', async () => {
	expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json(
			{
				Code: 4000,
				Message: 'Parameter validation error.',
				InvalidParameters: { PageRange: ['Page range is not valid.'] },
			},
			{ status: 400 },
		),
	);
	const error = await failure(
		api.docx.toPdf({ File: UPLOADED, PageRange: 'one-two' }),
	);
	expect(error.message).toBe(
		'ConvertAPI 400: Parameter validation error. (code 4000) PageRange: Page range is not valid.',
	);
	expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json(
			{ Code: 4011, Message: 'Invalid or missing API credentials.' },
			{ status: 401 },
		),
	);
	const auth = await failure(api.docx.toPdf({ File: UPLOADED }));
	expect(auth.message).toBe(
		'ConvertAPI 401: Invalid or missing API credentials. (code 4011)',
	);
	expect(errorHandlers.AUTH_ERROR.match(auth)).toBe(true);
});

// Code 4030 is an account out of conversions: not a bad key, and not retried.
it('treats a 403 with code 4030 as out of conversions, not a bad key', async () => {
	const fetchSpy = expectCall(
		'POST',
		`${BASE}/convert/docx/to/pdf`,
		Response.json(
			{ Code: 4030, Message: 'No conversions remaining.' },
			{ status: 403 },
		),
	);
	const error = await failure(api.docx.toPdf({ File: UPLOADED }));
	expect(error.message).toBe(
		'ConvertAPI 403: No conversions remaining. (code 4030)',
	);
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
	expect(fetchSpy).toHaveBeenCalledTimes(1);
});

// llms.txt "Throttle and Fallback": a 503 means no conversion capacity was free; nothing
// ran, so it is retried after Retry-After.
it('retries a capacity 503 after Retry-After', async () => {
	const fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () =>
			Response.json(
				{ Code: 5032, Message: 'No conversion capacity is free.' },
				{ status: 503, headers: { 'Retry-After': '1' } },
			),
		)
		.mockImplementationOnce(async () =>
			Response.json({ ConversionCost: 1, Files: [] }),
		);
	await expect(api.docx.toPdf({ File: UPLOADED })).resolves.toEqual({
		ConversionCost: 1,
		Files: [],
	});
	expect(fetchSpy).toHaveBeenCalledTimes(2);
	expect(
		errorHandlers.RATE_LIMIT_ERROR.match(
			new ApiError(
				{ method: 'POST', url: '/convert/docx/to/pdf' },
				{
					url: `${BASE}/convert/docx/to/pdf`,
					ok: false,
					status: 503,
					statusText: 'Service Unavailable',
					body: { Code: 503 },
				},
				'ConvertAPI 503',
			),
		),
	).toBe(true);
});

it('scrubs a sent password and File ID from an error, at any length', async () => {
	expectCall(
		'POST',
		`${BASE}/convert/pdf/to/unprotect`,
		Response.json(
			{
				Code: 5007,
				Message: `Cannot decrypt the PDF ${UPLOADED} with password x9`,
			},
			{ status: 500 },
		),
	);
	const error = await failure(
		api.pdf.unprotect({ File: UPLOADED, Password: 'x9' }),
	);
	expect(error.message).toBe(
		'ConvertAPI 500: Cannot decrypt the PDF [REDACTED] with password [REDACTED] (code 5007)',
	);
	expect(JSON.stringify(error.body)).not.toMatch(/x9|25811safe/);
});

// Each conversion runs for up to its Timeout (seconds); the client outwaits it by 30 s.
it('waits for a conversion as long as its Timeout', () => {
	const docx = convertapiOperationFor('docx.toPdf');
	expect(conversionTimeoutMs(docx, {})).toBe(930_000);
	expect(conversionTimeoutMs(docx, { Timeout: 60 })).toBe(90_000);
	expect(
		conversionTimeoutMs(convertapiOperationFor('info.canConvert'), {}),
	).toBeUndefined();
});

// Rule 17: `file` converters sit with the `files` storage routes, `image` with `images`.
it('groups converters with the storage and image routes of the same noun', async () => {
	expect(Object.keys(api)).not.toContain('file');
	expect(Object.keys(api)).not.toContain('image');
	expectCall(
		'POST',
		`${BASE}/convert/image/to/moderate`,
		Response.json({ ConversionCost: 1, Files: [] }),
		async (body) => {
			expect(await partsOf(body)).toEqual({ File: UPLOADED });
		},
	);
	await api.images.moderate({ File: UPLOADED });
});

// https://www.convertapi.com/docs/servers-location: one host per data center (rule 13, X19).
it("sends a named tenant to its stored region, not the plugin's", async () => {
	const get_region = async () => 'eu';
	await expect(
		resolveConvertapiBase({
			key: KEY,
			tenantId: 'acme',
			options: { region: 'us', baseUrl: 'https://proxy.example.com' },
			keys: { get_region },
		}),
	).resolves.toBe('https://eu-v2.convertapi.com');
	await expect(
		resolveConvertapiBase({
			key: KEY,
			tenantId: 'acme',
			options: { region: 'us' },
			keys: { get_region: async () => null },
		}),
	).resolves.toBe(BASE);
	await expect(
		resolveConvertapiBase({
			key: KEY,
			tenantId: 'default',
			options: { region: 'jp' },
			keys: { get_region },
		}),
	).resolves.toBe('https://jp-v2.convertapi.com');
	await expect(
		resolveConvertapiBase({
			key: KEY,
			tenantId: 'acme',
			options: {},
			keys: { get_region: async () => 'mars' },
		}),
	).rejects.toThrow(
		'ConvertAPI region must be one of eu, uk, us, ca, as, jp, au, or empty for the nearest data center',
	);
});

it('converts through the host of the region the plugin option names', async () => {
	const regional = createCorsair({
		plugins: [convertapi({ key: KEY, region: 'eu' })],
	}).convertapi.api;
	expectCall(
		'POST',
		'https://eu-v2.convertapi.com/convert/docx/to/pdf',
		Response.json({ ConversionCost: 1, Files: [] }),
	);
	await regional.docx.toPdf({ File: UPLOADED });
});

describe('review round 1 (#3209)', () => {
	it('retries a 503 only when ConvertAPI names its capacity code', () => {
		const retry = CONVERTAPI_RATE_LIMIT_CONFIG.isRateLimitError;
		expect(retry?.(503, { Code: 503 })).toBe(true);
		expect(retry?.(503, { Code: 5032 })).toBe(true);
		expect(retry?.(503, {})).toBe(false);
		expect(retry?.(503, '<html>Bad gateway</html>')).toBe(false);
		expect(retry?.(500, { Code: 5032 })).toBe(false);
	});

	it('leaves a 503 without a capacity code to the server-error handlers', () => {
		const gateway = new ApiError(
			{ method: 'GET', url: '/user' },
			{
				url: `${BASE}/user`,
				ok: false,
				status: 503,
				statusText: 'Service Unavailable',
				body: 'upstream unavailable',
			},
			'ConvertAPI 503',
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(gateway)).toBe(false);
	});

	it('sends a conversion once when a 503 has no capacity code', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () => new Response('upstream unavailable', { status: 503 }),
			);
		const error = await failure(api.docx.toPdf({ File: UPLOADED }));
		expect(error.status).toBe(503);
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	});

	it('keeps the ApiError when a validation entry has a location it cannot print', async () => {
		expectCall(
			'POST',
			`${BASE}/convert/docx/to/pdf`,
			Response.json(
				{
					detail: [{ msg: 'File is invalid', loc: ['body', { toString: 1 }] }],
				},
				{ status: 400 },
			),
		);
		const error = await failure(api.docx.toPdf({ File: UPLOADED }));
		expect(error.status).toBe(400);
		expect(error.message).toContain('File is invalid');
	});

	it('scrubs a one-character header value sent with a remote upload', async () => {
		expectCall(
			'POST',
			`${BASE}/upload?url=http%3A%2F%2Fexample.com%2Ffile.doc&headername=X-Auth&headervalue=Q`,
			Response.json(
				{ Code: 4000, Message: 'Header X-Auth value Q was refused' },
				{ status: 400 },
			),
		);
		const error = await failure(
			api.files.upload({
				url: 'http://example.com/file.doc',
				headername: 'X-Auth',
				headervalue: 'Q',
			}),
		);
		expect(error.message).not.toMatch(/\bQ\b/);
		expect(JSON.stringify(error.body)).not.toMatch(/\bQ\b/);
	});

	it.each(['html.toJpg', 'html.toPdf', 'html.toPng', 'html.toTxt'])(
		'%s takes exactly one of File and Url',
		(id) => {
			const schema = getConvertapiInputSchema(id);
			expect(schema.safeParse({}).success).toBe(false);
			expect(
				schema.safeParse({ File: UPLOADED, Url: 'https://corsair.dev' })
					.success,
			).toBe(false);
			expect(schema.safeParse({ File: UPLOADED }).success).toBe(true);
			expect(schema.safeParse({ Url: 'https://corsair.dev' }).success).toBe(
				true,
			);
		},
	);

	it('downloads a stored HTML file under either media type', async () => {
		const page = new TextEncoder().encode('<!doctype html><p>Converted</p>');
		expectCall(
			'GET',
			`${BASE}/d/${UPLOADED}`,
			new Response(page, { headers: { 'Content-Type': 'text/html' } }),
		);
		await expect(
			api.files.download({ fileId: UPLOADED }),
		).resolves.toMatchObject({
			contentType: 'text/html',
			byteLength: page.byteLength,
		});
		expectCall(
			'GET',
			`${BASE}/d/${UPLOADED}`,
			new Response(page, {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		);
		await expect(
			api.files.download({ fileId: UPLOADED }),
		).resolves.toMatchObject({ byteLength: page.byteLength });
		// An empty body with no type is still no file.
		expect(
			isUsableFile(
				convertapiOperationFor('files.download'),
				new Uint8Array(),
				null,
			),
		).toBe(false);
	});

	it('keeps an inline download far under the runtime string limit', () => {
		// base64 is 4 characters per 3 bytes; 64-bit Node caps a string at 2^29 - 24.
		expect((CONVERTAPI_INLINE_MAX_BYTES * 4) / 3).toBeLessThan(
			(2 ** 29 - 24) / 2,
		);
	});

	it('returns a stored file over 700 KB inline when no host keeps files', async () => {
		const big = new Uint8Array(800_000).fill(65);
		big.set([37, 80, 68, 70]);
		expectCall(
			'GET',
			`${BASE}/d/${UPLOADED}`,
			new Response(big, { headers: { 'Content-Type': 'application/pdf' } }),
		);
		const file = await api.files.download({ fileId: UPLOADED });
		expect(file).toMatchObject({ byteLength: 800_000 });
		expect(file).not.toHaveProperty('contentOmitted');
		expect(file).toHaveProperty('contentBase64');
	});
});
