import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { skyvern } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const download = jest.mocked(downloadPublicFile);

afterEach(() => {
	jest.restoreAllMocks();
	download.mockReset();
});

it('downloads the selected artifact using a signed link from the authorized run', async () => {
	const url = 'https://files.example.test/result.mp4?signature=mock-signature';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				artifact_id: 'art_other',
				signed_url: 'https://files.example.test/other',
			},
			{ artifact_id: 'art_recording', signed_url: url },
		]),
	);
	download.mockResolvedValueOnce({
		bytes: Uint8Array.of(1, 2, 3),
		contentType: 'video/mp4',
		filename: 'result.mp4',
		url,
	});
	const client = createCorsair({
		plugins: [skyvern({ key: 'synthetic-test-key' })],
	}).skyvern.api;

	await expect(
		client.artifacts.download({ run_id: 'wr_1', artifact_id: 'art_recording' }),
	).resolves.toEqual({
		contentBase64: 'AQID',
		byteLength: 3,
		contentType: 'video/mp4',
		filename: 'result.mp4',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/runs/wr_1/artifacts',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-api-key')).toBe(
		'synthetic-test-key',
	);
	expect(download).toHaveBeenCalledWith(url, { maxBytes: 25 * 1024 * 1024 });
});

it('does not download an artifact absent from the requested run', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json([]));
	const client = createCorsair({
		plugins: [skyvern({ key: 'synthetic-test-key' })],
	}).skyvern.api;

	await expect(
		client.artifacts.download({ run_id: 'wr_1', artifact_id: 'art_other' }),
	).rejects.toThrow('Skyvern did not list this artifact in the requested run');
	expect(download).not.toHaveBeenCalled();
});

it('uses authenticated content for a run artifact stored without a signed URL', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ artifact_id: 'art_local', signed_url: null }]),
		)
		.mockResolvedValueOnce(
			new Response(new Uint8Array([42, 43]), {
				headers: { 'content-type': 'application/octet-stream' },
			}),
		);
	const client = createCorsair({
		plugins: [skyvern({ key: 'synthetic-test-key' })],
	}).skyvern.api;
	await expect(
		client.artifacts.download({ run_id: 'wr_1', artifact_id: 'art_local' }),
	).resolves.toMatchObject({ contentBase64: 'Kis=' });
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://api.skyvern.com/v1/artifacts/art_local/content',
	);
	expect(new Headers(fetch.mock.calls[1]?.[1]?.headers).get('x-api-key')).toBe(
		'synthetic-test-key',
	);
	expect(download).not.toHaveBeenCalled();
});

it.each([
	'Could not download the file (403). Its URL must be publicly reachable.',
	'The file is larger than the 25 MB limit.',
	'Could not resolve files.example.test.',
])('preserves the signed download failure: %s', async (message) => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				artifact_id: 'art_1',
				signed_url:
					'https://files.example.test/download?signature=mock-signature',
			},
		]),
	);
	download.mockRejectedValueOnce(new Error(message));
	const client = createCorsair({
		plugins: [skyvern({ key: 'synthetic-test-key' })],
	}).skyvern.api;
	await expect(
		client.artifacts.download({ run_id: 'wr_1', artifact_id: 'art_1' }),
	).rejects.toHaveProperty('message', message);
});
