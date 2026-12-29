import { upload, uploadMultipart } from './endpoints/videos';

const SESSION =
	'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&upload_id=AB%2Fc';
const details = { title: 'My talk', privacyStatus: 'private' as const };
const mp4 = {
	base64: Buffer.from('video bytes').toString('base64'),
	contentType: 'video/mp4',
};

type Sent = { url: string; init: RequestInit };

describe('videos.upload', () => {
	const sent: Sent[] = [];
	const realFetch = global.fetch;
	let location: string | null = SESSION;
	const saved = jest.fn();
	const ctx = {
		key: 'tok',
		db: { videos: { upsertByEntityId: saved } },
		$getAccountId: async () => undefined,
	} as never;

	beforeEach(() => {
		sent.length = 0;
		location = SESSION;
		saved.mockReset();
		jest.spyOn(console, 'warn').mockImplementation(() => undefined);
		global.fetch = jest.fn(
			async (url: string | URL, init: RequestInit = {}) => {
				sent.push({ url: String(url), init });
				return init.method === 'POST'
					? new Response('', {
							status: 200,
							headers: location ? { Location: location } : {},
						})
					: Response.json({ id: 'vid1', snippet: { title: 'My talk' } });
			},
		) as never;
	});
	afterAll(() => {
		global.fetch = realFetch;
	});
	const header = (at: number, name: string) =>
		new Headers(sent[at]!.init.headers).get(name);

	it('opens a session with the details, then sends the video itself', async () => {
		const video = await upload(ctx, { ...details, tags: ['a'], file: mp4 });
		expect(video).toMatchObject({ id: 'vid1' });
		expect(sent).toHaveLength(2);
		expect(sent[0]!.url).toContain('/upload/youtube/v3/videos?');
		expect(sent[0]!.url).toContain('uploadType=resumable');
		expect(header(0, 'x-upload-content-type')).toBe('video/mp4');
		expect(header(0, 'x-upload-content-length')).toBe('11');
		expect(JSON.parse(String(sent[0]!.init.body))).toEqual({
			snippet: { title: 'My talk', tags: ['a'], categoryId: '22' },
			status: { privacyStatus: 'private' },
		});
		expect(sent[1]!.init.method).toBe('PUT');
		expect(new URL(sent[1]!.url).searchParams.get('upload_id')).toBe('AB/c');
		expect(await (sent[1]!.init.body as Blob).text()).toBe('video bytes');
		expect(header(1, 'content-type')).toBe('video/mp4');
		expect(saved).toHaveBeenCalledWith(
			'vid1',
			expect.objectContaining({ id: 'vid1' }),
		);
	});

	it('sends the schedule and the AI label with the video', async () => {
		const publishAt = new Date(Date.now() + 86_400_000).toISOString();
		await upload(ctx, {
			...details,
			file: mp4,
			publishAt,
			containsSyntheticMedia: true,
		});
		expect(JSON.parse(String(sent[0]!.init.body)).status).toEqual({
			privacyStatus: 'private',
			publishAt,
			containsSyntheticMedia: true,
		});
	});

	it('sends the other settings in the parts YouTube keeps them in', async () => {
		await upload(ctx, {
			...details,
			file: mp4,
			selfDeclaredMadeForKids: false,
			license: 'creativeCommon',
			defaultLanguage: 'en',
			hasPaidProductPlacement: true,
			notifySubscribers: false,
		});
		const query = new URL(sent[0]!.url).searchParams;
		expect(query.get('part')).toBe(
			'snippet,status,paidProductPlacementDetails',
		);
		expect(query.get('notifySubscribers')).toBe('false');
		expect(JSON.parse(String(sent[0]!.init.body))).toEqual({
			snippet: { title: 'My talk', categoryId: '22', defaultLanguage: 'en' },
			status: {
				privacyStatus: 'private',
				selfDeclaredMadeForKids: false,
				license: 'creativeCommon',
			},
			paidProductPlacementDetails: { hasPaidProductPlacement: true },
		});
	});

	it('uploadMultipart sends the video too, and answers it as { video }', async () => {
		expect(await uploadMultipart(ctx, { ...details, file: mp4 })).toMatchObject(
			{ video: { id: 'vid1' } },
		);
		expect(await (sent[1]!.init.body as Blob).text()).toBe('video bytes');
	});

	it.each([
		[{}, 'Give the video as file'],
		[
			{ videoFilePath: { s3_key: 'folder/clip.mp4' } },
			'Give the video as file',
		],
		[{ file: 'data:text/html;base64,PGh0bWw+' }, 'returned a web page'],
		[
			{
				file: {
					base64: Buffer.from('<!DOCTYPE html><p>Sign in').toString('base64'),
					contentType: 'video/mp4',
				},
			},
			'returned a web page',
		],
		[
			{
				file: {
					base64: Buffer.from('%PDF-1.7').toString('base64'),
					contentType: 'application/octet-stream',
				},
			},
			'an image or a PDF, not a video',
		],
		[{ file: 'data:image/png;base64,YWJj' }, 'returned image/png, not a video'],
	])(
		'refuses %j before asking YouTube for anything',
		async (input, message) => {
			await expect(upload(ctx, { ...details, ...input })).rejects.toThrow(
				message,
			);
			expect(sent).toEqual([]);
		},
	);

	it('sends neither the video nor the token to another host', async () => {
		location = 'https://evil.example/upload';
		await expect(upload(ctx, { ...details, file: mp4 })).rejects.toThrow(
			'unexpected host',
		);
		expect(sent).toHaveLength(1);
	});
});
