import { ApiError } from 'corsair/http';
import { makePagerdutyRequest } from './client';
import { errorHandlers } from './error-handlers';

/** The rule that core picks: the first that matches, in this order. */
const rule = async (error: Error) => {
	const context = {
		pluginId: 'pagerduty',
		operation: 'incidents.create',
		input: {},
		originalError: error,
	};
	const [name, picked] = Object.entries(errorHandlers).find(
		([key, { match }]) => key === 'DEFAULT' || match(error, context),
	)!;
	return { name, ...(await picked.handler(error, context)) };
};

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
			refused(
				'No user "jo"@example.com or <al@example.com>',
				'key secret-key',
				'x'.repeat(999),
			),
		);
		const { message } = await failure();
		expect(message).toContain(
			'; No user [email] or [email] key [redacted]; xxx',
		);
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

	it.each([
		[400, 'Conference connection is required', 'DEFAULT'],
		[400, 'Try 429 instead', 'DEFAULT'],
		[403, 'User is unauthorized', 'PERMISSION_ERROR'],
		[404, 'Access forbidden', 'NOT_FOUND_ERROR'],
	])(
		'is judged by its status %i, not by "%s", and not sent again',
		async (status, detail, name) => {
			jest.spyOn(console, 'warn').mockImplementation(() => {});
			jest.spyOn(console, 'error').mockImplementation(() => {});
			refuse(status, refused(detail));
			expect(await rule(await failure())).toMatchObject({
				name,
				maxRetries: 0,
			});
		},
	);

	it('is told apart from a call that got no answer', async () => {
		jest.spyOn(console, 'warn').mockImplementation(() => {});
		expect((await rule(new Error('fetch failed'))).name).toBe('NETWORK_ERROR');
	});

	it('is read quickly, however long it is', async () => {
		refuse(400, refused('x'.repeat(2_000_000)));
		const start = Date.now();
		await failure();
		expect(Date.now() - start).toBeLessThan(1000);
	});
});
