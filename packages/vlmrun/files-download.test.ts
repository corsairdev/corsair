import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { vlmrun } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const api = () =>
	createCorsair({ plugins: [vlmrun({ key: 'vlmrun-test-key' })] }).vlmrun.api;
const download = jest.mocked(downloadPublicFile);

afterEach(() => {
	jest.restoreAllMocks();
	download.mockReset();
});

it.each([
	[
		'files',
		'public_url',
		'https://api.vlm.run/v1/files/file_abc123?generate_public_url=true',
	],
	['gatewayFiles', 'url', 'https://gateway.vlm.run/openai/files/file_abc123'],
] as const)(
	'returns %s bytes without exposing the signed URL',
	async (group, field, requestUrl) => {
		const signedUrl =
			'https://files.example.test/document.pdf?signature=mock-signature';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ [field]: signedUrl }));
		download.mockResolvedValueOnce({
			bytes: Uint8Array.from(Buffer.from('%PDF')),
			contentType: 'application/pdf',
			filename: 'document.pdf',
			url: signedUrl,
		});

		await expect(
			api()[group].download({ file_id: 'file_abc123' }),
		).resolves.toEqual({
			contentBase64: 'JVBERg==',
			contentType: 'application/pdf',
			byteLength: 4,
			filename: 'document.pdf',
		});
		expect(fetch).toHaveBeenCalledWith(
			requestUrl,
			expect.objectContaining({
				method: 'GET',
			}),
		);
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer vlmrun-test-key');
		expect(download).toHaveBeenCalledWith(signedUrl, {
			maxBytes: 25 * 1024 * 1024,
		});
	},
);

it('preserves a forbidden signed-file failure and rejects a missing URL', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ public_url: 'https://files.example.test/expired' }),
		)
		.mockResolvedValueOnce(Response.json({ public_url: null }));
	const client = api().files;
	download.mockRejectedValueOnce(
		new Error(
			'Could not download the file (403). Its URL must be publicly reachable.',
		),
	);
	await expect(client.download({ file_id: 'file_expired' })).rejects.toThrow(
		'Could not download the file (403)',
	);
	await expect(client.download({ file_id: 'file_missing' })).rejects.toThrow(
		'did not return a signed HTTPS URL',
	);
	expect(download).toHaveBeenCalledTimes(1);
});
