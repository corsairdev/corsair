import { makeYoutubeRequest, YoutubeAPIError } from '../client';
import type { YoutubeContext } from '../index';
import { list } from './videos';

jest.mock('../client', () => ({
	...jest.requireActual('../client'),
	makeYoutubeRequest: jest.fn(),
}));

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockRequest = makeYoutubeRequest as jest.MockedFunction<
	typeof makeYoutubeRequest
>;

function makeCtx(): YoutubeContext {
	// Logging and HTTP are mocked. The handler only reads the key and optional video store.
	return { key: 'test-key', options: {}, db: {} } as unknown as YoutubeContext;
}

describe('youtube videos.list', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	const uploads = {
		items: [{ contentDetails: { relatedPlaylists: { uploads: 'UU123' } } }],
	};

	it('reads the uploads playlist, not search, and returns its page tokens', async () => {
		mockRequest
			.mockResolvedValueOnce(uploads)
			.mockResolvedValueOnce({
				items: [
					{ contentDetails: { videoId: 'vid1' } },
					{ contentDetails: { videoId: 'vid2' } },
				],
				nextPageToken: 'PAGE2',
				prevPageToken: 'PAGE0',
				pageInfo: { totalResults: 120, resultsPerPage: 2 },
			})
			.mockResolvedValueOnce({
				kind: 'youtube#videoListResponse',
				items: [{ id: 'vid1' }, { id: 'vid2' }],
				pageInfo: { totalResults: 2, resultsPerPage: 2 },
			});

		const result = await list(makeCtx(), {
			channelId: 'UC123',
			maxResults: 2,
			pageToken: 'PAGE1',
		});

		expect(
			mockRequest.mock.calls.map(([path, , o]) => [path, o?.query]),
		).toEqual([
			['/channels', { part: 'contentDetails', id: 'UC123' }],
			[
				'/playlistItems',
				{
					part: 'contentDetails',
					playlistId: 'UU123',
					maxResults: 2,
					pageToken: 'PAGE1',
				},
			],
			['/videos', { part: 'snippet', id: 'vid1,vid2' }],
		]);
		expect(result.items?.map((v) => v.id)).toEqual(['vid1', 'vid2']);
		expect(result.nextPageToken).toBe('PAGE2');
		expect(result.prevPageToken).toBe('PAGE0');
		expect(result.pageInfo).toEqual({ totalResults: 120, resultsPerPage: 2 });
	});

	it('keeps pagination on an empty page without requesting video details', async () => {
		mockRequest
			.mockResolvedValueOnce(uploads)
			.mockResolvedValueOnce({ items: [], prevPageToken: 'PAGE1' });
		const result = await list(makeCtx(), {
			channelId: 'UC123',
			pageToken: 'PAGE2',
		});
		expect(mockRequest).toHaveBeenCalledTimes(2);
		expect(result.items).toEqual([]);
		expect(result.prevPageToken).toBe('PAGE1');
		expect(result.nextPageToken).toBeUndefined();
	});

	it("lists the signed-in channel's videos when no channel is given", async () => {
		mockRequest.mockResolvedValueOnce(uploads).mockResolvedValueOnce({});
		await list(makeCtx(), {});
		expect(mockRequest.mock.calls[0]?.[2]?.query).toEqual({
			part: 'contentDetails',
			mine: true,
		});
	});

	it('answers an empty list for a channel that never uploaded', async () => {
		mockRequest
			.mockResolvedValueOnce(uploads)
			.mockRejectedValueOnce(new YoutubeAPIError('Not Found', 404));
		expect((await list(makeCtx(), { mine: true })).items).toEqual([]);
	});

	it('passes on any other failure', async () => {
		mockRequest
			.mockResolvedValueOnce(uploads)
			.mockRejectedValueOnce(new YoutubeAPIError('Quota exceeded', 403));
		await expect(list(makeCtx(), { mine: true })).rejects.toThrow('Quota');
	});

	it('says so when the channel does not exist', async () => {
		mockRequest.mockResolvedValueOnce({});
		await expect(
			list(makeCtx(), { channelId: 'UCgone' }),
		).rejects.toMatchObject({ status: 404 });
	});
});
