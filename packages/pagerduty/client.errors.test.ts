import { ApiError } from 'corsair/http';
import { makePagerdutyRequest } from './client';
import { errorHandlers } from './error-handlers';

const refuse = (status: number, body: unknown) =>
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);

const failure = async (): Promise<ApiError> => {
	const error = await makePagerdutyRequest('incidents', 'secret-key', {
		method: 'POST',
		body: {},
	}).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error('expected an ApiError');
	return error;
};

const refused = (...errors: unknown[]) => ({
	error: { message: 'Arguments Caused Error', code: 2001, errors },
});

afterEach(() => jest.restoreAllMocks());

describe('a call PagerDuty refuses', () => {
	it('says what is wrong, and stays an ApiError with its status and body', async () => {
		const body = refused('Assignee cannot be empty', 'Service is disabled');
		refuse(400, body);
		const error = await failure();
		expect(error.message).toBe(
			'Bad Request: Arguments Caused Error; Assignee cannot be empty; Service is disabled',
		);
		expect(error.status).toBe(400);
		expect(error.body).toEqual(body);
	});

	it('hides the key and email addresses, and keeps it short', async () => {
		refuse(
			400,
			refused('No user jo@example.com', 'key secret-key', 'x'.repeat(999)),
		);
		const { message } = await failure();
		expect(message).toContain('; No user [email]; key [redacted]; xxx');
		expect(message.length).toBeLessThan(400);
	});

	it.each([
		[{ error: { message: 'Not Found', code: 2100 } }, 'Not Found'],
		[refused(), 'Arguments Caused Error'],
		[refused({ odd: true }, 7), 'Arguments Caused Error'],
		[{ error: 'nope' }, 'nope'],
		[null, 'Bad Request'],
	])('keeps the message when nothing is listed: %j', async (body, ending) => {
		refuse(400, body);
		const { message } = await failure();
		expect(message.endsWith(ending)).toBe(true);
	});

	it('is not sent again because of a word in the details', async () => {
		refuse(400, refused('Conference connection is required'));
		const error = await failure();
		const context = {
			pluginId: 'pagerduty',
			operation: 'incidents.create',
			input: {},
			originalError: error,
		};
		expect(errorHandlers.NETWORK_ERROR.match(error, context)).toBe(false);
		expect(
			errorHandlers.NETWORK_ERROR.match(new Error('fetch failed'), context),
		).toBe(true);
	});
});
