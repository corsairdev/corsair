import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mattermostEndpointMeta } from './endpoints/catalog';
import {
	MattermostManifestSchema,
	mattermostManifest,
} from './endpoints/manifest';
import { getMattermostOutputSchema } from './endpoints/openapi-schema';
import type { MattermostContext, MattermostOperationId } from './index';
import {
	createMattermostOperation,
	MattermostMembershipError,
	mattermost,
} from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-mattermost-connection';
const ctx = {
	key: JSON.stringify(['https://chat.example.com', key]),
} as MattermostContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a wire fixture for every operation and gates irreversible changes', () => {
	expect(
		MattermostManifestSchema.parse(mattermostManifest).operations.map(
			(op) => op.id,
		),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(mattermostEndpointMeta['channels.setChannelMembers'].riskLevel).toBe(
		'destructive',
	);
	expect(mattermostEndpointMeta['preferences.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(
		mattermostManifest.operations
			.filter((op) => op.method === 'DELETE')
			.every(
				(op) =>
					String(
						mattermostEndpointMeta[op.id as MattermostOperationId].riskLevel,
					) === 'destructive',
			),
	).toBe(true);
	expect(
		mattermostManifest.operations
			.filter((op) => op.method !== 'GET')
			.every(
				(op) =>
					String(
						mattermostEndpointMeta[op.id as MattermostOperationId].riskLevel,
					) !== 'read',
			),
	).toBe(true);
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const file =
			mattermostManifest.operations.find((op) => op.id === id)?.response ===
			'file';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				file
					? new Response(
							id === 'channels.setChannelMembers'
								? '{"added":[]}\n'
								: 'meeting notes',
							{ status },
						)
					: response(result, status),
			);
		const output = await createMattermostOperation(id as MattermostOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
		if (media === 'application/json') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else if (
			media === 'application/x-www-form-urlencoded' &&
			body &&
			typeof body === 'object'
		) {
			expect(headers.get('Content-Type')).toBe(media);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(
				Object.fromEntries(
					Object.entries(body).map(([name, value]) => [name, String(value)]),
				),
			);
		} else if (media === 'text/plain') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(init?.body).toBe(body);
		} else if (media === 'multipart/form-data') {
			expect(init?.body).toBeInstanceOf(FormData);
		} else if (media === 'application/octet-stream') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(init?.body).toBeInstanceOf(Uint8Array);
		} else expect(init?.body).toBeUndefined();
		expect(getMattermostOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it('scrubs credential echoes and handles blank and punctuation-only values', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
	] as const) {
		collectEcho(value, {}, name, echoes);
	}
	expect(scrubText('Bad input: --..', echoes)).toBe('Bad input: [REDACTED]');
});

it('uses the stored credential and uses the default option when storage is empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'mattermost', 'default');
		const corsair = createCorsair({
			plugins: [mattermost({ key, serverUrl: 'https://chat.example.com' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.mattermost.api.users.get({ user_id: 'me' });
		await corsair.mattermost.keys.issue_new_dek();
		await corsair.mattermost.keys.set_api_key('stored-mattermost-connection');
		await corsair.mattermost.api.users.get({ user_id: 'me' });
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-mattermost-connection']);
	} finally {
		db.cleanup();
	}
});

it.each(examples)(
	'$id parses its documented success response',
	({ id, body }) => {
		expect(getMattermostOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

const channel = 'hawos4dqtby53pd64o4a4cmeoo';
const post = 'axdygg1957njfe5pu38saikdho';
it('follows the documented zero-based public channel pages', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response([
				{
					id: channel,
					name: 'town-square',
					display_name: 'Town Square',
					type: 'O',
				},
			]),
		)
		.mockResolvedValueOnce(response([]));
	const endpoint = createMattermostOperation('channels.listPublic');
	const team = 'kwoknj9nwpypzgzy78wkw516qe';
	expect(
		await endpoint(ctx, { team_id: team, page: 0, per_page: 1 }),
	).toMatchObject([{ id: channel }]);
	await endpoint(ctx, { team_id: team, page: 1, per_page: 1 });
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://chat.example.com/api/v4/teams/kwoknj9nwpypzgzy78wkw516qe/channels?page=0&per_page=1',
		'https://chat.example.com/api/v4/teams/kwoknj9nwpypzgzy78wkw516qe/channels?page=1&per_page=1',
	]);
});

it('posts a message with the documented JSON fields', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				id: post,
				channel_id: channel,
				message: 'The meeting starts at 10 a.m.',
			},
			201,
		),
	);
	await createMattermostOperation('posts.create')(ctx, {
		channel_id: channel,
		message: 'The meeting starts at 10 a.m.',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://chat.example.com/api/v4/posts');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		channel_id: channel,
		message: 'The meeting starts at 10 a.m.',
	});
});

it('deletes a post and preserves the server acknowledgement', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ status: 'OK' }));
	expect(
		await createMattermostOperation('posts.delete')(ctx, { post_id: post }),
	).toMatchObject({ status: 'OK' });
	expect(fetch).toHaveBeenCalledWith(
		'https://chat.example.com/api/v4/posts/axdygg1957njfe5pu38saikdho',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('uploads the channel and binary content as the official SDK encodes it', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				file_infos: [{ id: '6zgxxr6s11gun6huzn677cua8c', name: 'meeting.txt' }],
			},
			201,
		),
	);
	await createMattermostOperation('files.upload')(ctx, {
		channel_id: channel,
		files: {
			base64: 'bWVldGluZyBub3Rlcwo=',
			filename: 'meeting.txt',
			contentType: 'text/plain',
		},
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://chat.example.com/api/v4/files');
	expect(init?.method).toBe('POST');
	const form = init?.body as FormData;
	expect(form.get('channel_id')).toBe(channel);
	expect((form.get('files') as File).name).toBe('meeting.txt');
	expect(await (form.get('files') as File).text()).toBe('meeting notes\n');
});

it('maps an authorization error from the vendor and drops echoed request data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				id: 'api.context.session_expired.app_error',
				message: 'Invalid or expired session, please login again.',
				status_code: 401,
			},
			401,
		),
	);
	await expect(
		createMattermostOperation('users.get')(ctx, { user_id: 'me' }),
	).rejects.toMatchObject({
		status: 401,
		message:
			'Mattermost HTTP 401: api.context.session_expired.app_error: Invalid or expired session, please login again.',
	});
});

it('uses the configured default server when only the key is stored and isolates named tenants', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'mattermost', 'default');
		const corsair = createCorsair({
			plugins: [mattermost({ key, serverUrl: 'https://chat.example.com/mm' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		const defaults = corsair.withTenant('default').mattermost;
		await defaults.keys.issue_new_dek();
		await defaults.keys.set_api_key('mock-default-token');
		await defaults.api.users.get({ user_id: 'me' });
		const named = corsair.withTenant('harbor').mattermost;
		await named.keys.issue_new_dek();
		await named.keys.set_api_key('mock-other-token');
		await named.keys.set_server_url('https://harbor.example.com');
		await named.api.users.get({ user_id: 'me' });
		expect(
			fetch.mock.calls.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			[
				'https://chat.example.com/mm/api/v4/users/me',
				'Bearer mock-default-token',
			],
			['https://harbor.example.com/api/v4/users/me', 'Bearer mock-other-token'],
		]);
	} finally {
		db.cleanup();
	}
});

it('masks numeric and punctuation-only credentials while retaining unrelated values', () => {
	const echoes: Echo[] = [];
	collectEcho(862451, {}, 'PIN', echoes);
	collectEcho('--..', {}, 'password', echoes);
	expect(
		scrubText('Invalid PIN 862451 and --.. with 130000 remaining', echoes),
	).toBe('Invalid PIN [REDACTED] and [REDACTED] with 130000 remaining');
	expect(maskOutput({ diagnostic: 862451, count: 130000 }, '862451')).toEqual({
		diagnostic: '[REDACTED]',
		count: 130000,
	});
	expect(scrubText('x'.repeat(80_000) + ' private@example.com', echoes)).toBe(
		'[REDACTED]',
	);
});

it('keeps the streamed membership response open across configured batch delays', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	const result = '{"added":["member-1"]}\n{"added":["member-2"]}\n';
	try {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(result, {
				headers: { 'Content-Type': 'application/x-ndjson' },
			}),
		);
		await expect(
			createMattermostOperation('channels.setChannelMembers')(ctx, {
				channel_id: 'hawos4dqtby53pd64o4a4cmeoo',
				members: ['member-1', 'member-2', 'member-3', 'member-4'],
				batch_size: 1,
				batch_delay_ms: 10_000,
			}),
		).resolves.toMatchObject({
			filename: 'membership-updates.ndjson',
			byteLength: Buffer.byteLength(result),
		});
		expect(timeout).not.toHaveBeenCalled();
	} finally {
		timeout.mockRestore();
	}
});

it('sends Blob bytes through the documented resumable upload endpoint', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ name: 'meeting.txt' }));
	const contents = new Blob(['meeting notes\n'], { type: 'text/plain' });
	await createMattermostOperation('uploads.uploadBytes')(ctx, {
		upload_id: 'hawos4dqtby53pd64o4a4cmeoo',
		file: contents,
	});
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://chat.example.com/api/v4/uploads/hawos4dqtby53pd64o4a4cmeoo',
	);
	expect(Buffer.from(request?.body as Uint8Array).toString()).toBe(
		'meeting notes\n',
	);
});

it('requiring selected channels does not remove the rest of the schedule contract', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createMattermostOperation('scheduledRecaps.create')(ctx, {
			data: {
				channel_mode: 'specific',
				channel_ids: ['hawos4dqtby53pd64o4a4cmeoo'],
			},
		} as never),
	).rejects.toThrow('Invalid Mattermost input for scheduledRecaps.create');
	expect(fetch).not.toHaveBeenCalled();
});

it('exposes sanitized partial membership progress on a terminal stream error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"added":["member-1"]}\n{"error":"vendor echoed mock-mattermost-connection"}\n',
				{ headers: { 'Content-Type': 'application/x-ndjson' } },
			),
		);
	const result = createMattermostOperation('channels.setChannelMembers')(ctx, {
		channel_id: 'hawos4dqtby53pd64o4a4cmeoo',
		members: ['member-1', 'member-2'],
	});
	await expect(result).rejects.toBeInstanceOf(MattermostMembershipError);
	await expect(result).rejects.toMatchObject({
		message: 'Mattermost did not complete the membership update',
		partialProgress: { filename: 'membership-updates.ndjson', byteLength: 23 },
	});
});

it('requires a replacement schedule and rejects enabled on scheduled recap updates', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const update = createMattermostOperation('scheduledRecaps.update');
	const partial = { title: 'Recap', channel_mode: 'all_unreads' };
	const id = { scheduled_recap_id: 'hawos4dqtby53pd64o4a4cmeoo' };
	await expect(update(ctx, { ...id, data: partial } as never)).rejects.toThrow(
		'Invalid Mattermost input',
	);
	await expect(
		update(ctx, {
			...id,
			data: {
				...partial,
				days_of_week: 62,
				time_of_day: '09:00',
				timezone: 'UTC',
				time_period: 'last_24h',
				agent_id: 'hawos4dqtby53pd64o4a4cmeoo',
				enabled: false,
			},
		} as never),
	).rejects.toThrow('Invalid Mattermost input');
	expect(fetch).not.toHaveBeenCalled();
});

it('accepts a successful no-op membership reconciliation with explicit administrators', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(
		createMattermostOperation('channels.setChannelMembers')(ctx, {
			channel_id: 'hawos4dqtby53pd64o4a4cmeoo',
			members: ['member-1'],
			channel_admins: ['member-1'],
		}),
	).resolves.toMatchObject({
		filename: 'membership-updates.ndjson',
		byteLength: 0,
	});
});

it('preserves completed membership batches when the transport is interrupted', async () => {
	const record = '{"added":["member-1"]}\n';
	let sent = false;
	const stream = new ReadableStream<Uint8Array>({
		pull(controller) {
			if (sent) controller.error(new Error('Incomplete response'));
			else {
				controller.enqueue(new TextEncoder().encode(record));
				sent = true;
			}
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(
		createMattermostOperation('channels.setChannelMembers')(ctx, {
			channel_id: 'hawos4dqtby53pd64o4a4cmeoo',
			members: ['member-1', 'member-2'],
		}),
	).rejects.toMatchObject({
		name: 'MattermostMembershipError',
		partialProgress: { byteLength: Buffer.byteLength(record) },
	});
});

it('retains a deadline for a rejected membership response body', async () => {
	jest.useFakeTimers();
	try {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(async (_url, init) => {
				const body = new ReadableStream<Uint8Array>({
					start(controller) {
						init?.signal?.addEventListener('abort', () =>
							controller.error(new Error('aborted')),
						);
					},
				});
				return new Response(body, { status: 403 });
			});
		const result = createMattermostOperation('channels.setChannelMembers')(
			ctx,
			{
				channel_id: 'hawos4dqtby53pd64o4a4cmeoo',
				members: ['member-1'],
			},
		);
		const failure = expect(result).rejects.toMatchObject({ status: 403 });
		await jest.advanceTimersByTimeAsync(21_000);
		await failure;
	} finally {
		jest.useRealTimers();
	}
});
