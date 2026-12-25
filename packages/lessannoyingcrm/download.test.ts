import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { lessannoyingcrm } from './index';

// Only the download is replaced. It has its own tests in the SDK and would open a real connection.
jest.mock('corsair/http', () => ({
	...jest.requireActual<object>('corsair/http'),
	downloadPublicFile: jest.fn(),
}));
const download = jest.mocked(downloadPublicFile);
it('returns the file behind the link, and keeps the key away from it', async () => {
	const fetched = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			FileId: '1',
			FileName: 'plan.pdf',
			FileUrl: 'https://files.example.com/a.pdf?sig=1',
		}),
	);
	const bytes = new Uint8Array(900_000).fill(7);
	download.mockResolvedValueOnce({
		bytes,
		contentType: 'application/pdf',
		url: 'https://files.example.com/a.pdf',
	});
	const app = createCorsair({ plugins: [lessannoyingcrm({ key: 'fixture' })] });
	const file = await app.lessannoyingcrm.api.files.download({ FileId: '1' });
	expect(file).toMatchObject({
		byteLength: 900_000,
		contentType: 'application/pdf',
		filename: 'plan.pdf',
	});
	expect(file).not.toHaveProperty('contentOmitted');
	expect(download.mock.calls).toEqual([
		[
			'https://files.example.com/a.pdf?sig=1',
			{ maxBytes: 50 * 1024 * 1024, httpsOnly: true },
		],
	]);
	expect(fetched).toHaveBeenCalledTimes(1);
});
