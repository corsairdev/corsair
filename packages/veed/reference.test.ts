import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { veed } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const key = 'vp_unit-veed';
const jobId = '11111111-1111-4111-8111-111111111111';
const api = () => createCorsair({ plugins: [veed({ key })] }).veed.api;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;
beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	jest.mocked(downloadPublicFile).mockReset();
});
afterEach(() => jest.restoreAllMocks());

it.each(fixtures)(
	'$op uses the documented VEED request and masks temporary media links',
	async ({ op, method, url, status, args, answer, expected }) => {
		fetchMock.mockResolvedValueOnce(Response.json(answer, { status }));
		const [group = '', action = ''] = op.split('.');
		const client = api() as unknown as Record<
			string,
			Record<string, (value: unknown) => Promise<unknown>>
		>;
		await expect(client[group]![action]!(args)).resolves.toEqual(expected);
		const [request, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(request)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
		expect(headers.get('X-Veed-Store-IO')).toBe('0');
		expect(
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		).toEqual('body' in args ? args.body : undefined);
	},
);

it('sends the caller’s retention and expiration settings', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json({ data: { status: 'PROCESSING', job_id: jobId } }),
	);
	await api().fabric.get({
		job_id: jobId,
		storeIO: true,
		mediaExpirationSeconds: 30,
	});
	const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers);
	expect(headers.get('X-Veed-Store-IO')).toBe('1');
	expect(headers.get('X-Veed-Media-Expiration-Seconds')).toBe('30');
});

it('keeps the VEED error reason for empty and punctuation-only prompts and masks echoed secrets', async () => {
	for (const prompt of ['', ' ', '-']) {
		fetchMock.mockResolvedValueOnce(
			Response.json(
				{
					error: {
						message: 'Provide a valid prompt.',
						code: 'input_validation',
						details: [
							{ field: 'prompt', message: `Key ${key} failed.`, value: key },
						],
					},
				},
				{ status: 422 },
			),
		);
		await expect(
			api().fabricH3.submit({
				body: {
					prompt,
					image_url: 'https://example.com/input.png',
					audio_url: 'https://example.com/input.mp3',
				},
			}),
		).rejects.toMatchObject({
			status: 422,
			message:
				'VEED HTTP 422: Provide a valid prompt. (input_validation) prompt: Key [REDACTED] failed.',
		});
	}
});

it('downloads the selected file without returning a signed URL or omitting bytes for SDK callers', async () => {
	const url = 'https://example.com/output.webm?token=temporary-output';
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: {
				status: 'COMPLETED',
				job_id: jobId,
				result: {
					files: [
						{ url: 'https://example.com/first.webm' },
						{ url, file_name: 'output.webm', content_type: 'video/webm' },
					],
				},
			},
		}),
	);
	const bytes = Buffer.alloc(700001);
	jest
		.mocked(downloadPublicFile)
		.mockResolvedValueOnce({ url, bytes, contentType: 'video/webm' });
	const result = await api().media.download({
		model: 'video-background-removal',
		job_id: jobId,
		fileIndex: 1,
	});
	expect(result).toMatchObject({
		filename: 'output.webm',
		byteLength: 700001,
		contentType: 'video/webm',
		contentBase64: bytes.toString('base64'),
	});
	expect(downloadPublicFile).toHaveBeenCalledWith(url, {
		maxBytes: 25 * 1024 * 1024,
		timeoutMs: 60_000,
	});
	expect(JSON.stringify(result)).not.toContain('temporary-output');
});

it('keeps an expired signed URL out of the download error', async () => {
	const url = 'https://example.com/output.mp4?signature=temporary-value';
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: { status: 'COMPLETED', result: { video: { url } } },
		}),
	);
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(new Error(`Could not download ${url} (410)`));
	await expect(
		api().media.download({ model: 'fabric-1.0', job_id: jobId }),
	).rejects.toThrow(/^The VEED result file has expired\.$/);
});

it('uses the default option with an empty key store and prefers an encrypted API key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'veed', 'default');
		const client = createCorsair({
			plugins: [veed({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await client.keys.veed.issue_new_dek();
		await client.veed.keys.issue_new_dek();
		fetchMock.mockImplementation(async () =>
			Response.json({ data: { status: 'PROCESSING', job_id: jobId } }),
		);
		await client.veed.api.fabric.get({ job_id: jobId });
		await client.veed.keys.set_api_key('vp_unit-stored');
		await client.veed.api.fabric.get({ job_id: jobId });
		expect(
			fetchMock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual(['Bearer vp_unit-veed', 'Bearer vp_unit-stored']);
	} finally {
		db.cleanup();
	}
});

it('treats the documented null loudness target as omitted for both clean audio modes', async () => {
	fetchMock.mockImplementation(async () =>
		Response.json(
			{ data: { job_id: jobId, status: 'PROCESSING' } },
			{ status: 202 },
		),
	);
	await api().cleanAudio.submit({
		body: { audio_url: 'https://example.com/audio.mp3', target_lufs: null },
	});
	await api().cleanAudioVideo.submit({
		body: { video_url: 'https://example.com/video.mp4', target_lufs: null },
	});
	for (const [, init] of fetchMock.mock.calls)
		expect(JSON.parse(String(init?.body))).not.toHaveProperty('target_lufs');
});
