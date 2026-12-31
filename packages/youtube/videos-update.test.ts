import {
	YoutubeEndpointInputSchemas,
	YoutubeEndpointOutputSchemas,
} from './endpoints/types';
import { update, upload } from './endpoints/videos';

const SOON = new Date(Date.now() + 86_400_000).toISOString();
const LATER = new Date(Date.now() + 172_800_000).toISOString();
const PAST = new Date(Date.now() - 60_000).toISOString();

// unknown: the stub stores any field, so a test sees one the plugin adds or drops.
type Part = Record<string, unknown>;
type Stored = { id: string; snippet: Part; status: Part };

const scheduled = (): Stored => ({
	id: 'vid1',
	snippet: {
		title: 'Old title',
		description: 'Old description',
		tags: ['a', 'b'],
		categoryId: '27',
		defaultLanguage: 'en',
		channelId: 'UC1',
	},
	status: {
		uploadStatus: 'processed',
		privacyStatus: 'private',
		publishAt: SOON,
		license: 'creativeCommon',
		embeddable: true,
		publicStatsViewable: true,
		selfDeclaredMadeForKids: false,
	},
});

describe('videos.update', () => {
	const realFetch = global.fetch;
	const saved = jest.fn();
	// never: the endpoints read only these fields of the full plugin context.
	const ctx = {
		key: 'tok',
		db: { videos: { upsertByEntityId: saved } },
		$getAccountId: async () => undefined,
	} as never;
	let video: Stored | undefined;
	let puts: { parts: string[]; body: Partial<Stored> }[] = [];

	beforeEach(() => {
		video = scheduled();
		puts = [];
		saved.mockReset();
		jest.spyOn(console, 'warn').mockImplementation(() => undefined);
		// never: fetch has overloads this stub doesn't need.
		// Google's documented rule: a part that is sent replaces the stored one, and
		// what it leaves out goes back to its default, apart from a few kept fields.
		global.fetch = jest.fn(
			async (url: string | URL, init: RequestInit = {}) => {
				if (init.method !== 'PUT') {
					return Response.json({ items: video ? [video] : [] });
				}
				const parts = new URL(String(url)).searchParams.get('part')!.split(',');
				const body = JSON.parse(String(init.body)) as Partial<Stored>;
				puts.push({ parts, body });
				const was = video!;
				if (parts.includes('snippet')) {
					was.snippet = {
						channelId: 'UC1',
						defaultLanguage: was.snippet.defaultLanguage,
						...body.snippet,
					};
				}
				if (parts.includes('status')) {
					was.status = {
						uploadStatus: 'processed',
						privacyStatus: was.status.privacyStatus,
						selfDeclaredMadeForKids: was.status.selfDeclaredMadeForKids,
						license: 'youtube',
						embeddable: false,
						publicStatsViewable: false,
						...body.status,
					};
				}
				return Response.json({
					id: was.id,
					...(parts.includes('snippet') && { snippet: was.snippet }),
					...(parts.includes('status') && { status: was.status }),
				});
			},
		) as never;
	});
	afterAll(() => {
		global.fetch = realFetch;
	});

	it('schedules a private video and marks it, and keeps its other settings', async () => {
		const before = scheduled();
		video!.status.publishAt = undefined;
		await update(ctx, {
			video_id: 'vid1',
			publishAt: LATER,
			containsSyntheticMedia: true,
		});
		expect(puts[0]!.parts).toEqual(['status']);
		expect(video).toEqual({
			...before,
			status: {
				...before.status,
				publishAt: LATER,
				containsSyntheticMedia: true,
			},
		});
	});

	it('changes only the title of a scheduled video', async () => {
		const before = scheduled();
		await update(ctx, { video_id: 'vid1', title: 'New title' });
		expect(puts[0]!.parts).toEqual(['snippet']);
		expect(video).toEqual({
			...before,
			snippet: { ...before.snippet, title: 'New title' },
		});
	});

	it('keeps the schedule when only the AI label changes', async () => {
		await update(ctx, { video_id: 'vid1', containsSyntheticMedia: true });
		expect(video!.status).toMatchObject({
			publishAt: SOON,
			embeddable: true,
			containsSyntheticMedia: true,
		});
	});

	it('cancels a schedule with null, and the video stays private', async () => {
		await update(ctx, { video_id: 'vid1', publishAt: null });
		expect(video!.status.publishAt ?? undefined).toBeUndefined();
		expect(puts[0]!.body.status).not.toHaveProperty('publishAt');
		expect(video!.status.privacyStatus).toBe('private');
	});

	it.each(['public', 'unlisted'])(
		'drops the schedule when the video becomes %s',
		async (privacy_status) => {
			await update(ctx, { video_id: 'vid1', privacy_status });
			expect(puts[0]!.body.status).toMatchObject({
				privacyStatus: privacy_status,
			});
			expect(puts[0]!.body.status).not.toHaveProperty('publishAt');
		},
	);

	it('does not send a schedule that has passed, which would publish the video', async () => {
		video!.status.publishAt = PAST;
		await update(ctx, { video_id: 'vid1', containsSyntheticMedia: false });
		expect(puts[0]!.body.status).not.toHaveProperty('publishAt');
		expect(puts[0]!.body.status).toMatchObject({
			containsSyntheticMedia: false,
		});
	});

	it('saves the whole video, not only the part that was sent', async () => {
		await update(ctx, { video_id: 'vid1', publishAt: LATER });
		expect(saved).toHaveBeenCalledWith(
			'vid1',
			expect.objectContaining({ title: 'Old title', privacyStatus: 'private' }),
		);
	});

	it.each([
		['a time in the past', { publishAt: PAST }, 'private', 'in the past'],
		['a public video', { publishAt: SOON }, 'public', 'has to be private'],
		[
			'a schedule together with public',
			{ publishAt: SOON, privacy_status: 'public' },
			'private',
			'has to be private',
		],
		['no change at all', {}, 'private', 'at least one field'],
	])('refuses %s and sends no change', async (_, input, privacy, message) => {
		video!.status.privacyStatus = privacy;
		// The 4xx gives the owner's approval back.
		await expect(
			update(ctx, { video_id: 'vid1', ...input }),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining(message),
		});
		expect(puts).toEqual([]);
	});

	it('says so when the video is not there', async () => {
		video = undefined;
		await expect(
			update(ctx, { video_id: 'gone', title: 'x' }),
		).rejects.toMatchObject({ status: 404 });
		expect(puts).toEqual([]);
	});

	it.each([
		['public', SOON, 'has to be private'],
		['private', PAST, 'in the past'],
	] as const)(
		'upload refuses a schedule on a %s video at %s before reading the file',
		async (privacyStatus, publishAt, message) => {
			await expect(
				upload(ctx, {
					title: 't',
					privacyStatus,
					publishAt,
					file: 'https://example.com/v.mp4',
				}),
			).rejects.toMatchObject({
				status: 400,
				message: expect.stringContaining(message),
			});
			expect(global.fetch).not.toHaveBeenCalled();
		},
	);

	it('checks the time again after the file has loaded', async () => {
		const publishAt = new Date(Date.now() + 30_000).toISOString();
		// The first check is in time. The file then takes a minute to load.
		const now = jest
			.spyOn(Date, 'now')
			.mockReturnValueOnce(Date.now())
			.mockReturnValue(Date.parse(publishAt) + 30_000);
		await expect(
			upload(ctx, {
				title: 't',
				privacyStatus: 'private',
				publishAt,
				file: { base64: 'dmlkZW8=', contentType: 'video/mp4' },
			}),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('in the past'),
		});
		now.mockRestore();
		expect(global.fetch).not.toHaveBeenCalled();
	});

	it('changes the other settings one by one', async () => {
		await update(ctx, {
			video_id: 'vid1',
			selfDeclaredMadeForKids: true,
			embeddable: false,
			hasPaidProductPlacement: true,
		});
		expect(puts[0]!.parts).toEqual(['status', 'paidProductPlacementDetails']);
		expect(puts[0]!.body).toMatchObject({
			status: {
				privacyStatus: 'private',
				publishAt: SOON,
				license: 'creativeCommon',
				selfDeclaredMadeForKids: true,
				embeddable: false,
			},
			paidProductPlacementDetails: { hasPaidProductPlacement: true },
		});
	});

	it('answers with the settings it changed', () => {
		const status = { license: 'youtube', selfDeclaredMadeForKids: true };
		expect(
			YoutubeEndpointOutputSchemas.videosUpdate.parse({ id: 'vid1', status })
				.status,
		).toEqual(status);
	});

	it('takes a time only with its time zone', () => {
		const time = (publishAt: string | null) =>
			YoutubeEndpointInputSchemas.videosUpdate.safeParse({
				video_id: 'vid1',
				publishAt,
			}).success;
		expect(time('2027-01-15T18:00:00Z')).toBe(true);
		expect(time('2027-01-15T19:00:00+01:00')).toBe(true);
		expect(time(null)).toBe(true);
		expect(time('2027-01-15T18:00:00')).toBe(false);
		expect(time('tomorrow')).toBe(false);
	});
});
