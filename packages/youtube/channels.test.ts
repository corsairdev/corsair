import { makeYoutubeRequest } from './client';
import { getStatistics } from './endpoints/channels';

jest.mock('./client', () => ({ makeYoutubeRequest: jest.fn() }));

// Lives outside api.test.ts, which CI skips (it holds the live API tests).
describe('YouTube channels.getStatistics called directly', () => {
	it('refuses auditDetails without sending a request', async () => {
		await expect(
			getStatistics({ key: 'token' } as never, {
				mine: true,
				part: 'snippet,auditDetails',
			}),
		).rejects.toThrow('youtubepartner-channel-audit');
		expect(makeYoutubeRequest).not.toHaveBeenCalled();
	});
});
