import { ApiError } from 'corsair/http';
import {
	OutlookAPIError,
	UnfinishedDraftError,
	UploadPieceError,
} from './client';
import { errorHandlers } from './error-handlers';

type Match = typeof errorHandlers.RATE_LIMIT_ERROR.match;
const throttled = (error: Error) =>
	errorHandlers.RATE_LIMIT_ERROR.match(error, {} as Parameters<Match>[1]);
const api = (status: number, message: string) =>
	new ApiError(
		{ method: 'PUT', url: 'https://x.test' },
		{
			url: 'https://x.test',
			ok: false,
			status,
			statusText: '',
			body: undefined,
		},
		message,
	);

describe('which Outlook errors count as throttling', () => {
	it('goes by the status when there is one, not by digits in the message', () => {
		expect(throttled(api(429, 'slow down'))).toBe(true);
		expect(
			throttled(api(500, 'Uploading an attachment failed at byte 4290000')),
		).toBe(false);
	});

	it('never replays a call that left a draft behind, whatever its id holds', () => {
		expect(throttled(new UnfinishedDraftError('AAMk-429-x'))).toBe(false);
	});

	it('never replays the whole call for a piece that already had its retries', () => {
		expect(
			throttled(new UploadPieceError('failed at byte 0: HTTP 429', 429, 5)),
		).toBe(false);
	});

	it('still reads the message of an error with no status', () => {
		expect(throttled(new OutlookAPIError('ApplicationThrottled'))).toBe(true);
		expect(throttled(new OutlookAPIError('HTTP 429'))).toBe(true);
		expect(throttled(new OutlookAPIError('not found'))).toBe(false);
	});
});
