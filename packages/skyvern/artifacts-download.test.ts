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
	).rejects.toThrow('Skyvern returned no signed HTTPS URL for this artifact');
	expect(download).not.toHaveBeenCalled();
});
