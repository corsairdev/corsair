import { createCorsair } from 'corsair';
import { zohomeetingRegionFromApiDomain } from './client';
import { errorHandlers } from './error-handlers';
import { zohomeeting } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = () =>
	createCorsair({ plugins: [zohomeeting({ key: 'fixture-access-token' })] })
		.zohomeeting.api;

afterEach(() => jest.restoreAllMocks());

const account = { organizationName: 'Zylker', zsoid: '53758574' };

test('advances the meeting index while the result count has more meetings', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				session: [
					{ meetingKey: 123456789, topic: 'Monthly Marketing Meeting' },
				],
				count: 34,
			}),
		)
		.mockResolvedValueOnce(Response.json({ session: [], count: 34 }));
	const meetings = api().meetings;
	const first = await meetings.list({
		...account,
		listtype: 'all',
		index: 0,
		count: 1,
	});
	expect(first.count).toBe(34);
	await meetings.list({
		...account,
		listtype: 'all',
		index: first.session?.length ?? 0,
		count: 1,
	});
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		[
			'https://meeting.zoho.com/api/v2/53758574/sessions.json?index=0&count=1&listtype=all',
			'GET',
		],
		[
			'https://meeting.zoho.com/api/v2/53758574/sessions.json?index=1&count=1&listtype=all',
			'GET',
		],
	]);
});

test('keeps the attendee report error reason', async () => {
	const result = {
		error: {
			errorCode: 4000,
			message: 'The meeting key is invalid.',
			key: 'INVALID_MEETING_KEY',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result, { status: 400 }));
	const error = await api()
		.reports.listAttendees({
			...account,
			webinarKey: '123456789',
			index: 0,
			count: 1,
		})
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 400,
		message: expect.stringContaining(result.error.message),
	});
	expect(
		error instanceof Error && errorHandlers.BAD_REQUEST_ERROR.match(error),
	).toBe(true);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://meeting.zoho.com/meeting/api/v2/53758574/report/attendees?webinarKey=123456789&index=0&count=1',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('sends the documented session envelope and organization header', async () => {
	const session = {
		topic: 'Monthly Marketing Meeting',
		agenda: 'Points to get noted during meeting.',
		presenter: 123456789,
		startTime: 'Jun 19, 2020 07:00 PM',
		duration: 3600000,
		timezone: 'Asia/Calcutta',
		participants: [{ email: 'dummy@email.com' }],
	};
	const reply = {
		session: {
			...session,
			meetingKey: 123456789,
			startTime: 'Jun 19, 2020 07:00 PM IST',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(reply, { status: 201 }));
	await expect(api().meetings.create({ ...account, session })).resolves.toEqual(
		reply,
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://meeting.zoho.com/api/v2/53758574/sessions.json',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-zsource')).toBe(
		'Zylker',
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		session,
	});
});

test('accepts the documented 204 response after deleting a meeting', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api().meetings.delete({ ...account, meetingKey: '123456789' }),
	).resolves.toEqual({ success: true });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://meeting.zoho.com/api/v2/53758574/sessions/123456789.json',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(fetch.mock.calls[0]?.[1]?.body).toBeUndefined();
});

test('uses the EU token endpoint and Meeting API host', async () => {
	const plugin = zohomeeting({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	expect(zohomeetingRegionFromApiDomain('https://meeting.zohocloud.ca')).toBe(
		'ca',
	);
	expect(plugin.oauthConfig?.authParams).toMatchObject({
		access_type: 'offline',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ userDetails: { zsoid: 53758574 } }));
	await createCorsair({ plugins: [plugin] }).zohomeeting.api.users.me({
		organizationName: 'Zylker',
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://meeting.zoho.eu/api/v2/user.json',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('redacts the organization header and addresses that appear only in provider errors', async () => {
	const reason = 'Cannot access Private Tenant for visitor@example.invalid';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ error: { errorCode: 4000, message: reason } },
				{ status: 400 },
			),
		);
	const rejection = await api()
		.users.me({ organizationName: 'Private Tenant' })
		.catch((error: Error) => error);
	expect(rejection).toMatchObject({
		status: 400,
		message: expect.stringContaining('Cannot access'),
	});
	expect((rejection as Error).message).not.toMatch(
		/Private Tenant|visitor@example\.invalid/,
	);
	expect(JSON.stringify(rejection)).not.toMatch(
		/Private Tenant|visitor@example\.invalid/,
	);
});

test('rejects a provider error inside a successful HTTP reply on a bodyless delete', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			error: {
				errorCode: 4000,
				message: 'The meeting key is invalid.',
				key: 'INVALID_MEETING_KEY',
			},
		}),
	);
	await expect(
		api().meetings.delete({ ...account, meetingKey: '123456789' }),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('The meeting key is invalid.'),
	});
});

test('rejects a JSON error returned by the recording download route', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ error: 'Recording unavailable' }));
	await expect(
		api().recordings.download({
			organizationName: account.organizationName,
			recordingId: 'rec-sample',
			service: 'meeting',
		}),
	).rejects.toThrow(/without a file/);
});

test('exposes the snake-case instant SDK session ID', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ session: { sys_id: '10007', topic: 'Instant session' } }),
		);
	const started = await api().sdkSessions.start({
		organizationName: account.organizationName,
		orgId: account.zsoid,
		session: { conferenceType: 'audio' },
	});
	expect(started.session?.sys_id).toBe('10007');
});
