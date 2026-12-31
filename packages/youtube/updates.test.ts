import { makeYoutubeRequest, YoutubeAPIError } from './client';
import * as Channels from './endpoints/channels';
import { markSpam } from './endpoints/comments';
import { update as updateItem } from './endpoints/playlist-items';
import { update as updatePlaylist } from './endpoints/playlists';
import { youtube as search } from './endpoints/search';
import { reportAbuse } from './endpoints/video-actions';

jest.mock('./client', () => ({
	...jest.requireActual('./client'),
	makeYoutubeRequest: jest.fn(),
}));
jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const request = makeYoutubeRequest as jest.MockedFunction<
	typeof makeYoutubeRequest
>;
const saved = jest.fn();
// never: the endpoints read only the key and these stores of the full context.
const ctx = {
	key: 'tok',
	db: { channels: { upsertByEntityId: saved } },
} as never;

/** What the last request sent. */
const sent = () => {
	const [path, , options] = request.mock.calls.at(-1)!;
	return { path, query: options?.query, body: options?.body };
};

beforeEach(() => {
	request.mockReset();
	saved.mockReset();
	request.mockResolvedValue({ id: 'x1' });
});

describe('playlists.update', () => {
	it('keeps the description and the translations when the title changes', async () => {
		request.mockResolvedValueOnce({
			items: [
				{
					snippet: {
						title: 'Old',
						description: 'About',
						defaultLanguage: 'en',
					},
					localizations: {
						en: { title: 'Old', description: 'About' },
						de: { title: 'Alt', description: 'Info' },
					},
				},
			],
		});
		await updatePlaylist(ctx, { id: 'PL1', snippet: { title: 'New' } });
		expect(sent()).toEqual({
			path: '/playlists',
			query: { part: 'snippet,status,localizations' },
			body: {
				id: 'PL1',
				snippet: { title: 'New', description: 'About', defaultLanguage: 'en' },
				localizations: {
					en: { title: 'New', description: 'About' },
					de: { title: 'Alt', description: 'Info' },
				},
			},
		});
	});

	it('sends no translations for a playlist without them', async () => {
		request.mockResolvedValueOnce({
			items: [{ snippet: { title: 'Old', description: 'About' } }],
		});
		await updatePlaylist(ctx, {
			id: 'PL1',
			snippet: {},
			status: { privacyStatus: 'public' },
		});
		expect(sent().query).toEqual({ part: 'snippet,status' });
		expect(sent().body).toEqual({
			id: 'PL1',
			snippet: { title: 'Old', description: 'About' },
			status: { privacyStatus: 'public' },
		});
	});
});

describe('playlistItems.update', () => {
	const resourceId = { kind: 'youtube#video', videoId: 'vid1' };
	const item = {
		items: [
			{
				snippet: { position: 4, resourceId },
				contentDetails: { note: 'Mine' },
			},
		],
	};

	it('keeps the position when only the note changes', async () => {
		request.mockResolvedValueOnce(item);
		await updateItem(ctx, {
			id: 'i1',
			snippet: { playlistId: 'PL1' },
			contentDetails: { note: 'New' },
		});
		expect(sent()).toMatchObject({
			query: { part: 'snippet,contentDetails' },
			body: {
				snippet: { playlistId: 'PL1', resourceId, position: 4 },
				contentDetails: { note: 'New' },
			},
		});
	});

	it('leaves the note alone when only the position changes', async () => {
		request.mockResolvedValueOnce(item);
		await updateItem(ctx, {
			id: 'i1',
			snippet: { playlistId: 'PL1', position: 0 },
		});
		expect(sent().query).toEqual({ part: 'snippet' });
		expect(sent().body).toEqual({
			id: 'i1',
			snippet: { playlistId: 'PL1', resourceId, position: 0 },
		});
	});

	const refused = new YoutubeAPIError(
		'Bad Request',
		400,
		undefined,
		'manualSortRequired',
	);

	it('goes without a position on a playlist that sorts itself', async () => {
		request.mockResolvedValueOnce(item).mockRejectedValueOnce(refused);
		await updateItem(ctx, {
			id: 'i1',
			snippet: { playlistId: 'PL1' },
			contentDetails: { note: 'New' },
		});
		expect(request).toHaveBeenCalledTimes(3);
		expect(sent().body).toMatchObject({ snippet: { position: undefined } });
	});

	it('passes the refusal on when the caller asked for a position', async () => {
		request.mockResolvedValueOnce(item).mockRejectedValueOnce(refused);
		await expect(
			updateItem(ctx, {
				id: 'i1',
				snippet: { playlistId: 'PL1', position: 2 },
			}),
		).rejects.toBe(refused);
		expect(request).toHaveBeenCalledTimes(2);
	});
});

describe('channels', () => {
	it('update keeps the settings that are not given, and the saved row', async () => {
		request.mockResolvedValueOnce({
			items: [
				{
					snippet: { title: 'My channel' },
					statistics: { videoCount: '6' },
					brandingSettings: {
						channel: {
							title: 'My channel',
							description: 'Old',
							keywords: 'a b',
							country: 'US',
							unsubscribedTrailer: 'vid9',
						},
					},
				},
			],
		});
		await Channels.channelUpdate(ctx, {
			id: 'UC1',
			brandingSettings: { channel: { description: 'New' } },
		});
		expect(sent()).toMatchObject({
			query: { part: 'brandingSettings' },
			body: {
				brandingSettings: {
					channel: {
						description: 'New',
						keywords: 'a b',
						country: 'US',
						unsubscribedTrailer: 'vid9',
					},
				},
			},
		});
		expect(saved).toHaveBeenCalledWith(
			'x1',
			expect.objectContaining({
				title: 'My channel',
				videoCount: '6',
				description: 'New',
			}),
		);
	});

	it.each([
		[{}],
		[
			{
				brandingSettings: { channel: { country: 'US' } },
				localizations: { de: {} },
			},
		],
	])('update refuses %j before it sends anything', async (input) => {
		await expect(
			Channels.channelUpdate(ctx, { id: 'UC1', ...input }),
		).rejects.toMatchObject({ status: 400 });
		expect(request).not.toHaveBeenCalled();
	});

	it.each([
		[{}, { mine: 'true' }],
		[{ forHandle: '@corsair' }, { forHandle: '@corsair' }],
	])('list reads %j', async (input, query) => {
		await Channels.list(ctx, input);
		expect(sent()).toMatchObject({ path: '/channels' });
		expect(sent().query).toEqual({
			part: 'snippet,statistics,contentDetails',
			...query,
		});
	});
});

describe('channelSections.update', () => {
	const section = {
		items: [
			{
				snippet: { type: 'multiplePlaylists', title: 'Best', position: 2 },
				contentDetails: { playlists: ['PL1', 'PL2'] },
			},
		],
	};

	it('keeps the title and the playlists when the section moves', async () => {
		request.mockResolvedValueOnce(section);
		await Channels.sectionsUpdate(ctx, { id: 's1', snippet: { position: 0 } });
		expect(sent()).toMatchObject({
			query: { part: 'snippet,contentDetails' },
			body: {
				snippet: { type: 'multiplePlaylists', title: 'Best', position: 0 },
				contentDetails: { playlists: ['PL1', 'PL2'] },
			},
		});
	});

	it('drops them when the section changes its type', async () => {
		request.mockResolvedValueOnce(section);
		await Channels.sectionsUpdate(ctx, {
			id: 's1',
			snippet: { type: 'recentUploads' },
		});
		expect(sent().query).toEqual({ part: 'snippet' });
		expect(sent().body).toEqual({
			id: 's1',
			snippet: { type: 'recentUploads' },
		});
	});
});

describe('search.youtube', () => {
	it.each([
		[{ q: 'cats' }, { q: 'cats' }],
		[
			{ channelId: 'UC1', order: 'date' as const },
			{ channelId: 'UC1', order: 'date' },
		],
		[
			{ q: 'cats', videoDuration: 'long' as const },
			{ q: 'cats', videoDuration: 'long', type: 'video' },
		],
		[{ forMine: true }, { forMine: true, type: 'video' }],
		[
			{ q: 'cats', forMine: false },
			{ q: 'cats', forMine: false },
		],
	])('sends %j', async (input, query) => {
		await search(ctx, input);
		expect(sent().query).toEqual({ part: 'snippet', ...query });
	});
});

it('reportAbuse sends the video id in the body', async () => {
	await reportAbuse(ctx, { videoId: 'vid1', reasonId: 'V' });
	expect(sent()).toEqual({
		path: '/videos/reportAbuse',
		query: undefined,
		body: { videoId: 'vid1', reasonId: 'V' },
	});
});

it('markSpam names the action that still works, and sends nothing', async () => {
	await expect(markSpam(ctx, { id: 'c1' })).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('comments.setModerationStatus'),
	});
	expect(request).not.toHaveBeenCalled();
});
