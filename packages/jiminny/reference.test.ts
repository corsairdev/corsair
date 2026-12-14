import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jiminny } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));
const key = 'unit-jiminny-key';
const origin = 'https://app.jiminny.com/customer/api/v1';
const fileUrl =
	'https://s3.example.com/file.mp3?X-Amz-Signature=unit-signature';
const id = 'a3f66e54-04b2-4db6-b4e3-60b88e6e4384';
const make = (options: { key?: string; region?: 'us' | 'eu' } = {}) =>
	createCorsair({ plugins: [jiminny({ key, ...options })] }).jiminny.api;
const last = () => jest.mocked(fetch).mock.lastCall!;
const auth = () => new Headers(last()[1]?.headers).get('Authorization');

it.each(fixtures)('uses the documented route for $name', async (row) => {
	const [groupName, op] = row.name.split('.');
	// Published fixtures name heterogeneous endpoints. Check the function at
	// runtime before letting the endpoint validate its own input JSON.
	const group: unknown = Reflect.get(make(), groupName ?? '');
	if (!group || typeof group !== 'object')
		throw new Error(`Unknown Jiminny fixture group: ${groupName}`);
	const call: unknown = Reflect.get(group, op ?? '');
	if (typeof call !== 'function')
		throw new Error(`Unknown Jiminny fixture operation: ${row.name}`);
	if (
		row.name === 'reports.download' ||
		row.name === 'activities.downloadTrack'
	) {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json(
					row.name === 'reports.download'
						? { url: fileUrl }
						: { tracks: [{ id, file: { downloadUrl: fileUrl } }] },
				),
			);
		const mediaSize = 1024 * 1024;
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			url: fileUrl,
			bytes: new Uint8Array(mediaSize),
			contentType: 'audio/mp4',
		});
		expect(await call(row.args)).toMatchObject({
			byteLength: mediaSize,
			contentType: 'audio/mp4',
			contentBase64: expect.any(String),
		});
		expect(downloadPublicFile).toHaveBeenCalledWith(fileUrl, {
			maxBytes: 25 * 1024 * 1024,
		});
	} else {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				row.response === null ? new Response('') : Response.json(row.response),
			);
		expect(await call(row.args)).toEqual(
			row.response === null
				? { ok: true, status: 200 }
				: cleanVendorOutput(row.response),
		);
	}
	const [url, request] = last();
	expect(new URL(String(url)).pathname).toBe(row.path);
	expect(request?.method).toBe(row.method);
	expect(auth()).toBe(`Bearer ${key}`);
	if (row.name === 'activities.upload') {
		expect(request?.body).toBeInstanceOf(FormData);
	} else if ('body' in row.args) {
		expect(JSON.parse(String(request?.body))).toEqual(row.args.body);
	} else expect(request?.body).toBeUndefined();
});

it('uses caller page numbers and repeated report type keys', async () => {
	const client = make();
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ results: [{ uuid: id }] }))
		.mockResolvedValueOnce(Response.json({ results: [] }));
	const reportType = ['daily_digest', 'scorecard'];
	await expect(
		client.reports.list({ page: 1, reportType }),
	).resolves.toMatchObject({ results: [{ uuid: id }] });
	await expect(
		client.reports.list({ page: 2, reportType }),
	).resolves.toMatchObject({ results: [] });
	expect(String(last()[0])).toBe(
		`${origin}/automated-reports?page=2&reportType=daily_digest&reportType=scorecard`,
	);
});

it('uploads the documented file and associated properties as multipart without hand-setting the boundary', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ activityId: id }, { status: 201 }));
	const body = {
		file: {
			base64: 'Y2FsbCBhdWRpbw==',
			contentType: 'audio/mp4',
			filename: 'call.m4a',
		},
		hostUserEmail: 'organizer@example.com',
		language: 'en_GB',
		title: 'Discovery call',
		skipFullAnalysis: true,
	};
	await expect(make().activities.upload({ body })).resolves.toEqual({
		activityId: id,
	});
	const [url, request] = last();
	expect(String(url)).toBe(`${origin}/uploadActivity`);
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).has('Content-Type')).toBe(false);
	const form = request?.body as FormData;
	const file = form.get('file') as File;
	expect(file.name).toBe('call.m4a');
	expect(file.type).toBe('audio/mp4');
	await expect(file.text()).resolves.toBe('call audio');
	expect(form.get('hostUserEmail')).toBe('organizer@example.com');
	expect(form.get('language')).toBe('en_GB');
	expect(form.get('title')).toBe('Discovery call');
	expect(form.get('skipFullAnalysis')).toBe('true');
});

it('deletes a webhook through the documented query parameter and empty response', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(''));
	await expect(make().webhooks.delete({ id })).resolves.toEqual({
		ok: true,
		status: 200,
	});
	expect(String(last()[0])).toBe(`${origin}/webhooks?id=${id}`);
	expect(last()[1]?.method).toBe('DELETE');
});

it('keeps the documented authorization error body', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(['Not allowed'], { status: 403 }));
	await expect(make().organizations.get({})).rejects.toThrow(
		'Jiminny HTTP 403: Not allowed',
	);
});

it('keeps vendor details when normal and secret-shaped request values are empty', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ errors: { title: 'The title is required.' } },
				{ status: 422 },
			),
		);
	await expect(
		make().activities.import({
			body: {
				title: '',
				recordingUrl: 'https://example.com/file.mp3',
				hostUserEmail: 'organizer@example.com',
				language: 'en_GB',
			},
		}),
	).rejects.toThrow('Jiminny HTTP 422: title The title is required.');
	expect(
		errorRedactor([''], { api_token: '', title: '' })('The title is required.'),
	).toBe('The title is required.');
});

it.each(['87654', '!!!'])(
	'redacts digit and punctuation credentials from the error',
	async (value) => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json({ message: `Invalid key ${value}` }, { status: 401 }),
			);
		await expect(make({ key: value }).organizations.get({})).rejects.toThrow(
			'Jiminny HTTP 401: Invalid key [REDACTED]',
		);
	},
);

it('keeps numeric fields that happen to equal a credential', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json({ duration: 87654 }));
	await expect(
		make({ key: '87654' }).activities.get({ activityId: id }),
	).resolves.toEqual({ duration: 87654 });
});

it('fails empty documented reads but allows a documented summary 204', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const client = make();
	await expect(client.organizations.get({})).rejects.toThrow(
		'Jiminny returned an empty response',
	);
	await expect(client.summaries.get({ activityId: id })).resolves.toEqual({
		ok: true,
		status: 204,
	});
});

it('bounds redaction time for 80,000 characters without an email separator', () => {
	const text = 'a'.repeat(80_000);
	const start = performance.now();
	expect(errorRedactor([key], {})(text)).toBe(text);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('handles default options with an empty store, then prefers stored key and region', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'jiminny', 'default');
		const app = createCorsair({
			plugins: [jiminny({ key, region: 'eu' })],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.jiminny.issue_new_dek();
		const keys = app.jiminny.keys;
		await keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({}))
			.mockResolvedValueOnce(Response.json({}))
			.mockResolvedValueOnce(Response.json({}));
		await app.jiminny.api.organizations.get({});
		expect(auth()).toBe(`Bearer ${key}`);
		expect(String(last()[0])).toBe('https://app.jiminny.eu/customer/api/v1/me');
		await keys.set_api_key('stored-jiminny-key');
		await app.jiminny.api.organizations.get({});
		expect(auth()).toBe('Bearer stored-jiminny-key');
		expect(String(last()[0])).toBe('https://app.jiminny.eu/customer/api/v1/me');
		await keys.set_region('us');
		await app.jiminny.api.organizations.get({});
		expect(String(last()[0])).toBe(
			'https://app.jiminny.com/customer/api/v1/me',
		);
	} finally {
		cleanup();
	}
});
