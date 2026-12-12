import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { meetgeek } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const key = 'unit-meetgeek-key';
const id = '7e0f1953-b2ce-45b8-97b2-03c09da3a602';
const signedUrl = 'https://media.meetgeek.ai/api/download?token=unit-media';
const api = (auth = key) =>
	createCorsair({ plugins: [meetgeek({ key: auth })] }).meetgeek.api;
const last = () => jest.mocked(fetch).mock.lastCall!;
const authorization = () =>
	new Headers(last()[1]?.headers).get('Authorization');

it.each(fixtures)('uses the published route for $name', async (row) => {
	const [group, op] = row.name.split('.');
	const bound = api() as unknown as Record<
		string,
		Record<string, (args: unknown) => Promise<unknown>>
	>;
	const run = bound[group!]?.[op!];
	expect(run).toBeDefined();
	if (row.name === 'meetings.downloadRecording') {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json({ download_link: signedUrl, expires_in: 14400 }),
			);
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			url: signedUrl,
			contentType: 'video/mp4',
			bytes: new Uint8Array(1024 * 1024),
		});
		expect(await run!(row.args)).toMatchObject({
			contentType: 'video/mp4',
			byteLength: 1024 * 1024,
			contentBase64: expect.any(String),
		});
		expect(downloadPublicFile).toHaveBeenCalledWith(signedUrl, {
			maxBytes: 25 * 1024 * 1024,
		});
	} else {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				row.response === null
					? new Response(null, { status: row.status })
					: Response.json(row.response, { status: row.status }),
			);
		expect(await run!(row.args)).toEqual(
			row.response === null
				? { ok: true, status: row.status }
				: cleanVendorOutput(row.response),
		);
	}
	const [url, request] = last();
	expect(new URL(String(url)).pathname).toBe(row.path);
	expect(request?.method).toBe(row.method);
	expect(authorization()).toBe(`Bearer ${key}`);
	if ('body' in row.args)
		expect(JSON.parse(String(request?.body))).toEqual(row.args.body);
	else expect(request?.body).toBeUndefined();
});

it('passes next_cursor to the next meetings page', async () => {
	const cursor = 'gASVSgAAAAAAAABdlCiMGDIwMj==';
	const client = api();
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({
				meetings: [{ meeting_id: id }],
				pagination: { next_cursor: cursor },
			}),
		)
		.mockResolvedValueOnce(Response.json({ meetings: [], pagination: {} }));
	const firstPage = await client.meetings.list({ limit: 20 });
	expect(firstPage.pagination?.next_cursor).toBe(cursor);
	expect(firstPage.meetings?.[0]?.meeting_id).toBe(id);
	await expect(
		client.meetings.list({ limit: 20, cursor }),
	).resolves.toMatchObject({ meetings: [] });
	expect(String(last()[0])).toBe(
		'https://api.meetgeek.ai/v1/meetings?limit=20&cursor=gASVSgAAAAAAAABdlCiMGDIwMj%3D%3D',
	);
});

it('submits the documented upload body and returns the accepted message', async () => {
	const body = {
		download_url:
			'https://my-bucket.s3.us-west-2.amazonaws.com/photos/2023-08-23/meeting.mp4',
		language_code: 'en-US',
		template_name: 'General meeting',
	};
	const result = {
		message: 'The recording has been validated and submitted for analysis',
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(result, { status: 202 }));
	await expect(api().recordings.submit({ body })).resolves.toEqual(result);
	expect(String(last()[0])).toBe('https://api.meetgeek.ai/v1/upload');
	expect(last()[1]?.method).toBe('POST');
	expect(JSON.parse(String(last()[1]?.body))).toEqual(body);
	expect(meetgeek().endpointMeta?.['recordings.submit']?.riskLevel).toBe(
		'destructive',
	);
});

it('deletes one meeting and acknowledges its empty 200', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(''));
	await expect(api().meetings.delete({ meetingId: id })).resolves.toEqual({
		ok: true,
		status: 200,
	});
	expect(String(last()[0])).toBe(`https://api.meetgeek.ai/v1/meetings/${id}`);
	expect(last()[1]?.method).toBe('DELETE');
});

it('keeps the documented meeting not found reason', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ message: 'meeting not found' }, { status: 404 }),
		);
	await expect(api().meetings.get({ meetingId: id })).rejects.toThrow(
		'MeetGeek HTTP 404: meeting not found',
	);
});

it('returns the quota error at once instead of retrying a possible daily cap', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ message: 'too many requests' }, { status: 429 }),
		);
	await expect(api().meetings.list({})).rejects.toMatchObject({ status: 429 });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps the error reason for empty normal and secret-shaped fields', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'invalid template', reason: 'Choose an enabled template' },
				{ status: 400 },
			),
		);
	await expect(
		api().recordings.submit({
			body: {
				download_url: 'https://example.com/video.mp4',
				template_name: '',
			},
		}),
	).rejects.toThrow('MeetGeek HTTP 400: invalid template');
	expect(errorRedactor([''], { token: '', name: '' })('invalid template')).toBe(
		'invalid template',
	);
});

it.each(['87654', '!!!'])(
	'masks a digit or punctuation only credential echo',
	async (value) => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json({ message: `Invalid key ${value}` }, { status: 401 }),
			);
		await expect(api(value).meetings.list({})).rejects.toThrow(
			'MeetGeek HTTP 401: Invalid key [REDACTED]',
		);
	},
);

it('leaves a numeric ID alone when it equals the key', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ view_access: [{ id: 87654, name: 'Marketing Team' }] }),
		);
	await expect(api('87654').teams.list({})).resolves.toEqual({
		view_access: [{ id: 87654, name: 'Marketing Team' }],
	});
});

it('scans 80,000 characters without an email separator within budget', () => {
	const text = 'a'.repeat(80_000);
	const start = performance.now();
	expect(errorRedactor([key], {})(text)).toBe(text);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('fails a bodyless 200 read while accepting the documented insights 204', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const client = api();
	await expect(client.meetings.list({})).rejects.toThrow(
		'MeetGeek returned an empty response',
	);
	await expect(client.meetings.getInsights({ meetingId: id })).resolves.toEqual(
		{ ok: true, status: 204 },
	);
});

it('prefers stored key and region while preserving the default fallback', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'meetgeek', 'default');
		const app = createCorsair({
			plugins: [meetgeek({ key, region: 'eu' })],
			database: db,
			kek: Buffer.alloc(32, 9).toString('base64'),
		});
		await app.keys.meetgeek.issue_new_dek();
		const keys = app.meetgeek.keys;
		await keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ meetings: [] }))
			.mockResolvedValueOnce(Response.json({ meetings: [] }))
			.mockResolvedValueOnce(Response.json({ meetings: [] }));
		await app.meetgeek.api.meetings.list({});
		expect(String(last()[0])).toBe('https://api-eu.meetgeek.ai/v1/meetings');
		expect(authorization()).toBe(`Bearer ${key}`);
		await keys.set_api_key('stored-meetgeek-key');
		await app.meetgeek.api.meetings.list({});
		expect(String(last()[0])).toBe('https://api-eu.meetgeek.ai/v1/meetings');
		expect(authorization()).toBe('Bearer stored-meetgeek-key');
		await keys.set_region('us');
		await app.meetgeek.api.meetings.list({});
		expect(String(last()[0])).toBe('https://api-us.meetgeek.ai/v1/meetings');
	} finally {
		cleanup();
	}
});
