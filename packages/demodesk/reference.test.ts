import { performance } from 'node:perf_hooks';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { DemodeskOperationId } from './index';
import { demodesk, demodeskEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));
const token = 'd0584dc4e31be4a0';
const key = 'unit-demodesk-key';
const api = (auth = key) =>
	createCorsair({ plugins: [demodesk({ key: auth })] }).demodesk.api;
const downloadUrl = 'https://media.example.com/clip.mp4?token=unit-download';

it.each(fixtures.routes)(
	'uses the published path and method for $name',
	async (row) => {
		const [groupName, verb] = row.name.split('.');
		// The provider fixtures name heterogeneous endpoints at runtime. Check the
		// group and function before passing the JSON data to its input validator.
		const group: unknown = Reflect.get(api(), groupName ?? '');
		if (!group || typeof group !== 'object')
			throw new Error(`Unknown Demodesk fixture group: ${groupName}`);
		const run: unknown = Reflect.get(group, verb ?? '');
		if (typeof run !== 'function')
			throw new Error(`Unknown Demodesk fixture operation: ${row.name}`);
		if (verb === 'download') {
			jest.mocked(fetch).mockResolvedValueOnce(
				Response.json({
					data: { downloadUrl, temporaryDirectUrl: downloadUrl },
				}),
			);
			jest.mocked(downloadPublicFile).mockResolvedValueOnce({
				bytes: new Uint8Array(1024 * 1024),
				contentType: 'video/mp4',
				url: downloadUrl,
			});
			expect(await run(row.args)).toMatchObject({
				byteLength: 1024 * 1024,
				contentType: 'video/mp4',
				contentBase64: expect.any(String),
			});
			expect(downloadPublicFile).toHaveBeenCalledWith(downloadUrl, {
				maxBytes: 25 * 1024 * 1024,
			});
		} else {
			jest
				.mocked(fetch)
				.mockResolvedValueOnce(
					row.response === null
						? new Response(null, { status: 204 })
						: Response.json(row.response),
				);
			expect(await run(row.args)).toEqual(
				row.response === null
					? { ok: true, status: 204 }
					: cleanVendorOutput(row.response, row.name === 'clips.share'),
			);
		}
		const [url, options] = jest.mocked(fetch).mock.lastCall!;
		expect(new URL(String(url)).pathname).toBe(row.path);
		expect(options?.method).toBe(row.method);
		expect(new Headers(options?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		if ('body' in row.args)
			expect(JSON.parse(String(options?.body))).toEqual(row.args.body);
		else expect(options?.body).toBeUndefined();
	},
);

it.each(fixtures.examples)(
	'accepts the published $name success example',
	({ name, response }) => {
		expect(
			demodeskEndpointSchemas[name as DemodeskOperationId].output.safeParse(
				cleanVendorOutput(response),
			).success,
		).toBe(true);
	},
);

it('fetches the next cursor and sends bracketed two-value filters', async () => {
	const filter = { status_in: ['ready' as const, 'failure' as const] };
	const client = api();
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({
				data: [{ recordingToken: token }],
				meta: { limit: 1, hasNext: true, nextCursor: 'second-page' },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ data: [], meta: { limit: 1, hasNext: false } }),
		);
	const page = await client.recordings.list({ filter, limit: 1 });
	expect(page).toMatchObject({
		data: [{ recordingToken: token }],
		meta: { nextCursor: 'second-page' },
	});
	await client.recordings.list({ filter, limit: 1, cursor: 'second-page' });
	const [url, options] = jest.mocked(fetch).mock.lastCall!;
	expect(String(url)).toBe(
		'https://demodesk.com/api/v2/recordings?filter%5Bstatus_in%5D%5B%5D=ready&filter%5Bstatus_in%5D%5B%5D=failure&cursor=second-page&limit=1',
	);
	expect(options?.method).toBe('GET');
});

it.each([
	{ bytes: new Uint8Array(0), contentType: 'video/mp4' },
	{
		bytes: new TextEncoder().encode('<html>Error</html>'),
		contentType: 'text/html; charset=utf-8',
	},
])(
	'rejects a download that is empty or an error page',
	async ({ bytes, contentType }) => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ data: { downloadUrl } }));
		jest
			.mocked(downloadPublicFile)
			.mockResolvedValueOnce({ bytes, contentType, url: downloadUrl });
		await expect(api().clips.download({ clipId: '101' })).rejects.toThrow(
			'did not return a media file',
		);
	},
);

it('creates a restricted group with the published JSON body', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ data: { id: '12', name: 'Sales DACH' } },
				{ status: 201 },
			),
		);
	await expect(
		api().groups.create({
			body: { name: 'Sales DACH', visibility: 'restricted' },
		}),
	).resolves.toMatchObject({ data: { id: '12', name: 'Sales DACH' } });
	const [url, options] = jest.mocked(fetch).mock.lastCall!;
	expect(String(url)).toBe('https://demodesk.com/api/v2/groups');
	expect(options?.method).toBe('POST');
	expect(JSON.parse(String(options?.body))).toEqual({
		name: 'Sales DACH',
		visibility: 'restricted',
	});
});

it('deletes a recording using its API token and acknowledges the empty 204', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api().recordings.delete({ token })).resolves.toEqual({
		ok: true,
		status: 204,
	});
	const [url, request] = jest.mocked(fetch).mock.lastCall!;
	expect(String(url)).toBe(
		'https://demodesk.com/api/v2/recordings/d0584dc4e31be4a0',
	);
	expect(request).toMatchObject({ method: 'DELETE', body: undefined });
});

it('keeps the vendor problem reason for empty sent text and empty secret fields', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'invalid_field',
					message: 'The note is not valid.',
					requestId: 'unit-request',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api().clips.update({ clipId: '101', body: { note: '' } }),
	).rejects.toThrow('Demodesk HTTP 400: invalid_field. The note is not valid.');
	expect(
		errorRedactor([''], { note: '', token: '', url: ' ' })(
			'The note is not valid.',
		),
	).toBe('The note is not valid.');
});

it('preserves the transcript’s documented plaintext and bodyless statuses', async () => {
	const transcript =
		"Host User:\nThanks for joining.\nLet's review the agenda.\nCustomer Contact:\nSounds good, let's start.\n";
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			new Response(transcript, { headers: { 'Content-Type': 'text/plain' } }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api().transcripts.get({ token, format: 'plaintext' }),
	).resolves.toBe(transcript);
	await expect(api().transcripts.get({ token })).resolves.toEqual({
		ok: true,
		status: 204,
	});
});

it.each(['87654', '!!!'])(
	'masks a punctuation or numeric credential echoed in an error',
	async (auth) => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json(
					{ error: { code: 'unauthorized', message: `Invalid key ${auth}` } },
					{ status: 401 },
				),
			);
		await expect(api(auth).users.me({})).rejects.toThrow(
			'Demodesk HTTP 401: unauthorized. Invalid key [REDACTED]',
		);
	},
);

it('preserves a numeric field that equals the credential', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			data: [
				{
					durationMs: 87654,
					recordingToken: token,
					temporaryDirectUrl: downloadUrl,
				},
			],
		}),
	);
	await expect(api('87654').recordings.list({})).resolves.toEqual({
		data: [{ durationMs: 87654, recordingToken: token }],
	});
});

it('fails when a read promising a body returns empty 200', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(''));
	await expect(api().users.me({})).rejects.toThrow(
		'Demodesk returned an empty response',
	);
});

it('scans 80,000 characters without an email separator within budget', () => {
	const text = 'a'.repeat(80_000);
	const start = performance.now();
	expect(errorRedactor([key], {})(text)).toBe(text);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10_000 : 100);
});

it('preserves the downloader reason without exposing a signed URL', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ data: { downloadUrl } }));
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(
			new Error(
				'Could not download the file (403). Its URL must be publicly reachable.',
			),
		);
	await expect(api().clips.download({ clipId: '101' })).rejects.toThrow(
		'Could not download the file (403).',
	);
});

it('uses the stored key first and falls back to the default option for an empty store', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'demodesk', 'default');
		const app = createCorsair({
			plugins: [demodesk({ key })],
			database: db,
			kek: Buffer.alloc(32, 9).toString('base64'),
		});
		await app.keys.demodesk.issue_new_dek();
		await app.demodesk.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ data: {} }))
			.mockResolvedValueOnce(Response.json({ data: {} }));
		await app.demodesk.api.users.me({});
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'Authorization',
			),
		).toBe(`Bearer ${key}`);
		await app.demodesk.keys.set_api_key('unit-stored-demodesk');
		await app.demodesk.api.users.me({});
		expect(
			new Headers(jest.mocked(fetch).mock.lastCall?.[1]?.headers).get(
				'Authorization',
			),
		).toBe('Bearer unit-stored-demodesk');
	} finally {
		cleanup();
	}
});

it('preserves contact details in a successful plaintext transcript', async () => {
	const transcript = 'Contact alice@example.test or +12025550123.';
	jest.mocked(fetch).mockResolvedValueOnce(
		new Response(transcript, {
			headers: { 'Content-Type': 'text/plain; charset=utf-8' },
		}),
	);
	const app = createCorsair({ plugins: [demodesk({ key: 'unit-api-key' })] });
	await expect(
		app.demodesk.api.transcripts.get({
			token: 'unit-recording',
			format: 'plaintext',
		}),
	).resolves.toBe(transcript);
});

it('retrieves an externally shared ready clip link through the approval-gated operation', async () => {
	const app = createCorsair({ plugins: [demodesk({ key: 'unit-api-key' })] });
	const ready = {
		data: {
			renderStatus: 'ready',
			externalAccess: true,
			shareUrl: 'https://example.com/shared/clip',
		},
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(ready))
		.mockResolvedValueOnce(Response.json(ready))
		.mockResolvedValueOnce(
			Response.json({ data: { ...ready.data, renderStatus: 'failed' } }),
		);
	const clip = await app.demodesk.api.clips.get({ clipId: '23' });
	expect(clip.data).not.toHaveProperty('shareUrl');
	await expect(
		app.demodesk.api.clips.getShareLink({ clipId: '23' }),
	).resolves.toEqual({
		renderStatus: 'ready',
		shareUrl: ready.data.shareUrl,
	});
	await expect(
		app.demodesk.api.clips.getShareLink({ clipId: '23' }),
	).resolves.toEqual({
		renderStatus: 'failed',
		shareUrl: null,
	});
	expect(String(jest.mocked(fetch).mock.lastCall?.[0])).toBe(
		'https://demodesk.com/api/v2/recording_clips/23',
	);
	expect(demodesk().endpointMeta?.['clips.getShareLink']?.riskLevel).toBe(
		'destructive',
	);
	expect(demodesk().endpointMeta?.['transcripts.getMany']?.riskLevel).toBe(
		'read',
	);
});
