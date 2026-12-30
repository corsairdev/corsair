import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { upload } from './endpoints/files';
import type { SlackContext } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
jest.mock('corsair/core', () => ({ logEventFromContext: jest.fn() }));

const mockRequest = request as jest.Mock;
const filesGet = jest.fn();

// A stub with only the fields upload reads; a full SlackContext needs the
// plugin runtime, so the cast goes through unknown.
const ctx = {
	key: 'xoxb-bot',
	db: {},
	endpoints: { files: { get: filesGet } },
} as unknown as SlackContext;

const UPLOAD_URL = 'https://files.slack.com/upload/v1/abc123';

// The three calls Slack's upload takes, answered in order.
function answerUpload() {
	mockRequest.mockImplementation(async (config, options) => {
		if (options.url === 'files.getUploadURLExternal')
			return { ok: true, upload_url: UPLOAD_URL, file_id: 'F123' };
		if (options.url === '/upload/v1/abc123') return 'OK - 5';
		if (options.url === 'files.completeUploadExternal')
			return { ok: true, files: [{ id: 'F123', title: 'report.json' }] };
		throw new Error(`unexpected call ${config.BASE} ${options.url}`);
	});
}

const form = (n: number) =>
	new URLSearchParams(mockRequest.mock.calls[n][1].body as string);

describe('files.upload', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		filesGet.mockResolvedValue({
			ok: true,
			file: { id: 'F123', name: 'report.json', size: 5 },
		});
		answerUpload();
	});

	it('uses the external upload flow, not the retired files.upload', async () => {
		const result = await upload(ctx, {
			file: { base64: 'aGVsbG8=', filename: 'report.json' },
			channels: 'D1',
			initial_comment: 'here it is',
		});

		const urls = mockRequest.mock.calls.map((c) => c[1].url);
		expect(urls).toEqual([
			'files.getUploadURLExternal',
			'/upload/v1/abc123',
			'files.completeUploadExternal',
		]);
		expect(urls).not.toContain('files.upload');

		expect(form(0).get('filename')).toBe('report.json');
		expect(form(0).get('length')).toBe('5');

		const sent = mockRequest.mock.calls[1];
		expect(sent[0].BASE).toBe('https://files.slack.com');
		expect(sent[0].TOKEN).toBeUndefined();
		const blob = sent[1].body as Blob;
		expect(Buffer.from(await blob.arrayBuffer()).toString()).toBe('hello');

		expect(JSON.parse(form(2).get('files') ?? '')).toEqual([
			{ id: 'F123', title: 'report.json' },
		]);
		expect(form(2).get('channel_id')).toBe('D1');
		expect(form(2).get('channels')).toBeNull();
		expect(form(2).get('initial_comment')).toBe('here it is');

		expect(filesGet).toHaveBeenCalledWith({ file: 'F123' });
		expect(result.file).toEqual({ id: 'F123', name: 'report.json', size: 5 });
	});

	it('uploads text content as a snippet and shares in several channels', async () => {
		await upload(ctx, {
			content: 'hello',
			filetype: 'json',
			channels: 'C1, C2',
		});
		expect(form(0).get('filename')).toBe('snippet.txt');
		expect(form(0).get('snippet_type')).toBe('json');
		expect(form(2).get('channels')).toBe('C1,C2');
		expect(form(2).get('channel_id')).toBeNull();
	});

	it('still returns the upload when reading the file back fails', async () => {
		filesGet.mockRejectedValue(new Error('missing_scope'));
		const result = await upload(ctx, { content: 'hello', title: 'Notes' });
		expect(result.ok).toBe(true);
		expect(result.file).toEqual({ id: 'F123', title: 'Notes' });
	});

	it('needs a file or content', async () => {
		await expect(upload(ctx, { channels: 'C1' })).rejects.toThrow(/needs file/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('refuses an upload URL outside slack.com', async () => {
		mockRequest.mockImplementationOnce(async () => ({
			ok: true,
			upload_url: 'https://evil.example/upload',
			file_id: 'F123',
		}));
		await expect(upload(ctx, { content: 'hello' })).rejects.toThrow(
			/outside slack.com/,
		);
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('stops on a reply missing the fields the upload needs', async () => {
		mockRequest.mockImplementationOnce(async () => ({ ok: true }));
		await expect(upload(ctx, { content: 'hello' })).rejects.toThrow(
			/unexpected shape/,
		);
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('drops the file bytes from a refused byte upload but keeps Retry-After', async () => {
		mockRequest.mockImplementation(async (_config, options) => {
			if (options.url === 'files.getUploadURLExternal')
				return { ok: true, upload_url: UPLOAD_URL, file_id: 'F123' };
			throw new ApiError(
				options,
				{
					url: UPLOAD_URL,
					ok: false,
					status: 429,
					statusText: 'Too Many Requests',
					body: '',
				},
				'failed',
				{ retryAfter: 30_000 },
			);
		});
		const error = await upload(ctx, { content: 'secret text' }).catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30_000);
		expect(error.message).toContain('HTTP 429');
		expect(error.request.body).toBeUndefined();
	});

	it("logs ids and sizes, not the person's text", async () => {
		await upload(ctx, {
			content: 'hello',
			channels: 'D1',
			initial_comment: 'call me at jane@example.com',
			title: 'Private notes',
			alt_txt: 'a photo',
		});
		const payload = JSON.stringify(
			(logEventFromContext as jest.Mock).mock.calls[0][2],
		);
		expect(payload).toContain('F123');
		expect(payload).not.toMatch(
			/jane@example\.com|Private notes|a photo|hello/,
		);
	});
});
