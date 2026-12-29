import { request } from 'corsair/http';
import { createFromText, update, upload } from './files';
import { GoogleDriveEndpointInputSchemas } from './types';
import { MULTIPART_MAX_BYTES, sendContent, UPLOAD_MAX_BYTES } from './upload';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

const UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3';
const API_BASE = 'https://www.googleapis.com/drive/v3';
const SHEET = 'application/vnd.google-apps.spreadsheet';
const DOC = 'application/vnd.google-apps.document';

// Test doubles record what the handlers sent; `unknown` is used where the test only compares or casts what was captured.
type Call = {
	base: string;
	method: string;
	url: string;
	query?: Record<string, unknown>;
	mediaType?: string;
	headers?: Record<string, string>;
	responseHeader?: string;
	body: unknown;
};

function calls(): Call[] {
	return mockRequest.mock.calls.map(([config, options]) => ({
		base: config.BASE,
		method: options.method,
		url: options.url,
		query: options.query,
		mediaType: options.mediaType,
		headers: options.headers,
		responseHeader: options.responseHeader,
		body: options.body,
	}));
}

type Part = { contentType: string; bytes: Uint8Array };

// Splits a multipart/related body back into its parts, so a test reads what
// Drive would.
async function parts(call: Call): Promise<Part[]> {
	const boundary = /boundary=(\S+)/.exec(call.mediaType ?? '')?.[1];
	if (!boundary || !(call.body instanceof Blob))
		throw new Error('not a multipart body');
	const raw = Buffer.from(await call.body.arrayBuffer());
	const out: Part[] = [];
	let at = raw.indexOf(`--${boundary}`);
	while (at !== -1) {
		const start = at + boundary.length + 2;
		if (raw.subarray(start, start + 2).toString() === '--') break;
		const next = raw.indexOf(`\r\n--${boundary}`, start);
		const section = raw.subarray(start + 2, next);
		const split = section.indexOf('\r\n\r\n');
		const header = section.subarray(0, split).toString();
		out.push({
			contentType: /Content-Type: (.+)/.exec(header)?.[1]?.trim() ?? '',
			bytes: new Uint8Array(section.subarray(split + 4)),
		});
		at = next + 2;
	}
	return out;
}

const json = (part: Part) =>
	JSON.parse(Buffer.from(part.bytes).toString('utf8'));
const text = (part: Part) => Buffer.from(part.bytes).toString('utf8');

function ctx() {
	const get = jest.fn(async () => ({}));
	return {
		get,
		ctx: {
			key: 'test-token',
			db: {},
			endpoints: { files: { get } },
			$getAccountId: async () => 'account-1',
		} as never,
	};
}

beforeEach(() => {
	jest.clearAllMocks();
});

describe('files.createFromText', () => {
	it('uploads CSV to the upload host so the new Sheet holds the rows', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'sheet-1', mimeType: SHEET });
		const { ctx: c, get } = ctx();
		const csv = 'name,score\nAda,3\nZoë,5\n';

		const result = await createFromText(c, {
			name: 'Scores',
			content: csv,
			mimeType: SHEET,
			parents: ['folder-1'],
		});

		expect(result.id).toBe('sheet-1');
		const [call] = calls();
		expect(call).toMatchObject({
			base: UPLOAD_BASE,
			method: 'POST',
			url: '/files',
			query: { uploadType: 'multipart', supportsAllDrives: true },
		});
		expect(call?.mediaType).toMatch(/^multipart\/related; boundary=/);
		const [metadata, media] = await parts(call!);
		expect(json(metadata!)).toEqual({
			name: 'Scores',
			mimeType: SHEET,
			parents: ['folder-1'],
		});
		// Drive converts from the media's type, so CSV goes as text/csv.
		expect(media?.contentType).toBe('text/csv');
		expect(text(media!)).toBe(csv);
		expect(get).toHaveBeenCalledWith({ fileId: 'sheet-1' });
	});

	it('makes a plain text file when no type is named', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'txt-1' });
		const { ctx: c } = ctx();

		await createFromText(c, { name: 'hello.txt', content: 'Hello' });

		const [metadata, media] = await parts(calls()[0]!);
		expect(json(metadata!)).toEqual({ name: 'hello.txt' });
		expect(media?.contentType).toBe('text/plain');
		expect(text(media!)).toBe('Hello');
	});

	it('keeps a JSON file whole and sends Markdown for a Doc when asked', async () => {
		mockRequest.mockResolvedValue({ id: 'f' });
		const { ctx: c } = ctx();
		const body = JSON.stringify({ rows: [1, 2, 3] });

		await createFromText(c, {
			name: 'data.json',
			content: body,
			mimeType: 'application/json',
		});
		await createFromText(c, {
			name: 'Plan',
			content: '# Plan\n\n- one',
			mimeType: DOC,
			contentType: 'text/markdown',
		});

		const [jsonCall, docCall] = calls();
		const [, jsonMedia] = await parts(jsonCall!);
		expect(jsonMedia?.contentType).toBe('application/json');
		expect(text(jsonMedia!)).toBe(body);
		const [, docMedia] = await parts(docCall!);
		expect(docMedia?.contentType).toBe('text/markdown');
	});

	it('refuses Slides from text before calling Drive', async () => {
		const { ctx: c } = ctx();

		await expect(
			createFromText(c, {
				name: 'Deck',
				content: 'slide one',
				mimeType: 'application/vnd.google-apps.presentation',
			}),
		).rejects.toThrow(/upload a \.pptx with files\.upload/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('keeps the content out of the logged event', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'f' });
		const logged: unknown[] = [];
		const c = {
			key: 'test-token',
			db: {},
			endpoints: { files: { get: async () => ({}) } },
			$getAccountId: async () => 'account-1',
			// Stands in for corsair_events: the row logEventFromContext writes.
			database: {
				db: {
					insertInto: () => ({
						values: (row: unknown) => {
							logged.push(row);
							return { execute: async () => undefined };
						},
					}),
				},
			},
		} as never;

		await createFromText(c, { name: 'secret.txt', content: 'top secret' });

		expect(logged).toHaveLength(1);
		expect(JSON.stringify(logged)).toContain('secret.txt');
		expect(JSON.stringify(logged)).not.toContain('top secret');
	});
});

describe('files.upload', () => {
	it('takes the file as input and sends its exact bytes', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'pdf-1' });
		const { ctx: c } = ctx();
		const pdf = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x00, 0xff, 0xfe, 0x80]);

		await upload(c, {
			file: {
				base64: pdf.toString('base64'),
				filename: 'offer.pdf',
				contentType: 'application/pdf',
			},
			parents: ['folder-1'],
		});

		const [call] = calls();
		expect(call).toMatchObject({ base: UPLOAD_BASE, method: 'POST' });
		const [metadata, media] = await parts(call!);
		// The name defaults to the file's own.
		expect(json(metadata!)).toEqual({
			name: 'offer.pdf',
			parents: ['folder-1'],
		});
		expect(media?.contentType).toBe('application/pdf');
		expect(Buffer.from(media!.bytes).equals(pdf)).toBe(true);
	});

	it('converts on upload when mimeType names a Google type', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'sheet-2' });
		const { ctx: c } = ctx();

		await upload(c, {
			file: {
				base64: Buffer.from('a,b\n1,2\n').toString('base64'),
				filename: 'rows.csv',
				contentType: 'text/csv',
			},
			name: 'Rows',
			mimeType: SHEET,
		});

		const [metadata, media] = await parts(calls()[0]!);
		expect(json(metadata!)).toEqual({ name: 'Rows', mimeType: SHEET });
		expect(media?.contentType).toBe('text/csv');
	});

	it('requires a file', () => {
		expect(
			GoogleDriveEndpointInputSchemas.filesUpload.safeParse({ name: 'x' })
				.success,
		).toBe(false);
	});
});

describe('large files', () => {
	it('opens a resumable session above 5 MB and puts the bytes to it', async () => {
		mockRequest
			.mockResolvedValueOnce(
				'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&upload_id=abc123',
			)
			.mockResolvedValueOnce({ id: 'big-1' });
		const bytes = new Uint8Array(MULTIPART_MAX_BYTES + 10).fill(7);

		const result = await sendContent<{ id: string }>(
			{ key: 'test-token' },
			{
				method: 'POST',
				path: '/files',
				metadata: { name: 'big.bin' },
				media: { bytes, contentType: 'application/octet-stream' },
				query: { supportsAllDrives: true },
			},
		);

		expect(result.id).toBe('big-1');
		const [start, put] = calls();
		expect(start).toMatchObject({
			base: UPLOAD_BASE,
			method: 'POST',
			url: '/files',
			query: { uploadType: 'resumable', supportsAllDrives: true },
			body: { name: 'big.bin' },
			responseHeader: 'Location',
			headers: {
				'X-Upload-Content-Type': 'application/octet-stream',
				'X-Upload-Content-Length': String(bytes.byteLength),
			},
		});
		expect(put).toMatchObject({
			base: 'https://www.googleapis.com',
			method: 'PUT',
			url: '/upload/drive/v3/files',
			query: { uploadType: 'resumable', upload_id: 'abc123' },
		});
		expect((put!.body as Blob).type).toBe('application/octet-stream');
		const sent = new Uint8Array(await (put!.body as Blob).arrayBuffer());
		expect(sent.byteLength).toBe(bytes.byteLength);
		expect(sent[sent.byteLength - 1]).toBe(7);
	});

	it('puts a large JSON file through the real serializer as its own bytes, not "{}"', async () => {
		const actual = jest.requireActual('corsair/http') as {
			request: typeof request;
		};
		const json = new TextEncoder().encode(
			JSON.stringify({ rows: 'x'.repeat(MULTIPART_MAX_BYTES + 100) }),
		);
		const sent: { body: unknown; type: string | null }[] = [];
		const realFetch = globalThis.fetch;
		globalThis.fetch = (async (_url: unknown, init: RequestInit) => {
			sent.push({
				body: init.body,
				type: new Headers(init.headers).get('content-type'),
			});
			return new Response(JSON.stringify({ id: 'json-1' }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			});
		}) as typeof fetch;
		try {
			mockRequest
				.mockResolvedValueOnce(
					'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&upload_id=j1',
				)
				.mockImplementationOnce((config, options) =>
					actual.request(config, options),
				);
			const result = await sendContent<{ id: string }>(
				{ key: 'test-token' },
				{
					method: 'POST',
					path: '/files',
					metadata: { name: 'big.json' },
					media: { bytes: json, contentType: 'application/json' },
				},
			);
			expect(result.id).toBe('json-1');
			expect(sent).toHaveLength(1);
			expect(sent[0]!.type).toBe('application/json');
			const body = new Uint8Array(
				await new Response(sent[0]!.body as Blob).arrayBuffer(),
			);
			expect(body.byteLength).toBe(json.byteLength);
		} finally {
			globalThis.fetch = realFetch;
		}
	});

	it('never sends the bytes to a session on another host', async () => {
		mockRequest.mockResolvedValueOnce(
			'https://uploads.example.com/files?upload_id=abc',
		);

		await expect(
			sendContent(
				{ key: 'test-token' },
				{
					method: 'POST',
					path: '/files',
					metadata: { name: 'big.bin' },
					media: {
						bytes: new Uint8Array(MULTIPART_MAX_BYTES + 1),
						contentType: 'application/octet-stream',
					},
				},
			),
		).rejects.toThrow(/unexpected host/);
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('refuses a file over 25 MB before calling Drive', async () => {
		await expect(
			sendContent(
				{ key: 'test-token' },
				{
					method: 'POST',
					path: '/files',
					metadata: { name: 'huge.bin' },
					media: {
						bytes: new Uint8Array(UPLOAD_MAX_BYTES + 1),
						contentType: 'application/octet-stream',
					},
				},
			),
		).rejects.toThrow(/up to 26214400 bytes/);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

describe('files.update', () => {
	it("replaces a Sheet's content with CSV through the upload host", async () => {
		mockRequest
			.mockResolvedValueOnce({ name: 'Scores', mimeType: SHEET })
			.mockResolvedValueOnce({ id: 'sheet-1' });
		const { ctx: c } = ctx();

		await update(c, {
			fileId: 'sheet-1',
			content: 'name,score\nAda,4\n',
			name: 'Scores v2',
		});

		const [meta, patch] = calls();
		expect(meta).toMatchObject({ base: API_BASE, method: 'GET' });
		expect(patch).toMatchObject({
			base: UPLOAD_BASE,
			method: 'PATCH',
			url: '/files/sheet-1',
			query: { uploadType: 'multipart' },
		});
		const [metadata, media] = await parts(patch!);
		// Only what was given changes.
		expect(json(metadata!)).toEqual({ name: 'Scores v2' });
		expect(media?.contentType).toBe('text/csv');
		expect(text(media!)).toBe('name,score\nAda,4\n');
	});

	it('drops the text saved from the old content when it replaces the content, and only then', async () => {
		const dropped: string[] = [];
		const withSavedText = (c: object) =>
			({
				...c,
				db: {
					fileContents: {
						deleteByEntityId: async (id: string) => void dropped.push(id),
					},
				},
			}) as never;
		mockRequest
			.mockResolvedValueOnce({ name: 'Notes', mimeType: 'text/plain' })
			.mockResolvedValueOnce({ id: 'doc-1' })
			.mockResolvedValueOnce({ id: 'doc-1' });

		await update(withSavedText(ctx().ctx as object), {
			fileId: 'doc-1',
			content: 'new text',
		});
		expect(dropped).toEqual(['doc-1']);
		await update(withSavedText(ctx().ctx as object), {
			fileId: 'doc-1',
			name: 'Renamed',
		});
		expect(dropped).toEqual(['doc-1']);
	});

	it('stays a metadata-only PATCH when no content is given', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'f-1' });
		const { ctx: c } = ctx();

		await update(c, { fileId: 'f-1', name: 'Renamed' });

		const [call] = calls();
		expect(call).toMatchObject({
			base: API_BASE,
			method: 'PATCH',
			url: '/files/f-1',
			mediaType: 'application/json',
		});
		expect(call?.body).toMatchObject({ name: 'Renamed' });
	});

	it('refuses content and file together', async () => {
		const { ctx: c } = ctx();

		await expect(
			update(c, {
				fileId: 'f-1',
				content: 'a',
				file: { base64: 'YQ==' },
			}),
		).rejects.toThrow(/not both/);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
