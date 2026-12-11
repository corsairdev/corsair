import { ApiError } from 'corsair/http';
import { createFellowOperation } from './endpoints';
import { fellowEndpointMeta } from './endpoints/catalog';
import { fellowOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import type { FellowContext } from './index';

// Hand-written contract tests: literal methods, URLs, bodies and response
// bodies from Fellow's Developer API docs (developers.fellow.ai/reference and
// its guides: authentication, pagination, notes, webhooks, status codes), sent
// through the real client and core transport with only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let sent: Sent[] = [];

function answer(
	...replies: Array<{
		status: number;
		// `unknown` because each reply is a literal JSON body from the docs.
		body: unknown;
	}>
) {
	let i = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		const reply = replies[Math.min(i++, replies.length - 1)];
		return new Response(JSON.stringify(reply?.body), {
			status: reply?.status ?? 200,
			headers: { 'content-type': 'application/json' },
		});
	});
}

const KEY = 'fwk_3bQ9xLm2Rt7vNc4Hs8Pd1Ya6';

function ctx(
	key = KEY,
	subdomain: string | null = 'corsair-test',
	options: Record<string, string> = {},
): FellowContext {
	return {
		key,
		options,
		tenantId: 'acme',
		keys: {
			get_api_key: () => Promise.resolve(key),
			get_subdomain: () => Promise.resolve(subdomain),
		},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as FellowContext;
}

// `unknown` because each operation takes its own validated input.
function run(id: string, input: unknown, context = ctx()) {
	const endpoint = createFellowOperation(id as 'me.get') as unknown as (
		ctx: FellowContext,
		input: unknown,
	) => Promise<unknown>;
	return endpoint(context, input);
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

it('lists notes on the stored workspace with the key in X-API-KEY, as the notes guide sends it', async () => {
	// The notes guide's response, without the reference's `notes` wrapper.
	const page = {
		page_info: { cursor: null, page_size: 20 },
		data: [
			{
				id: 'G4GEKZe4t2',
				title: 'Weekly Team Standup',
				created_at: '2024-01-15T10:00:00Z',
				event_start: '2024-01-15T14:00:00Z',
				content_markdown:
					'# Project Updates\n\n* Review Q1 roadmap priorities\n...',
			},
		],
	};
	answer({ status: 200, body: page });
	const result = await run('notes.list', {
		include: { content_markdown: true, content_fellow_markdown: true },
	});
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe('https://corsair-test.fellow.app/api/v1/notes');
	expect(sent[0]?.headers['x-api-key']).toBe(KEY);
	expect(sent[0]?.headers.authorization).toBeUndefined();
	expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
		include: { content_markdown: true, content_fellow_markdown: true },
	});
	// Bare (guides) or wrapped (reference): the answer is always wrapped.
	expect(result).toEqual({ notes: page });
});

it('pages recordings with the cursor from page_info, wrapped as the reference documents', async () => {
	const page = {
		recordings: {
			page_info: { cursor: null, page_size: 10 },
			data: [],
		},
	};
	answer({ status: 200, body: page });
	const result = await run('recordings.list', {
		pagination: { cursor: 'eyJpZCI6MTU0fQ==', page_size: 10 },
	});
	expect(sent[0]?.url).toBe(
		'https://corsair-test.fellow.app/api/v1/recordings',
	);
	expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
		pagination: { cursor: 'eyJpZCI6MTU0fQ==', page_size: 10 },
	});
	expect(result).toEqual(page);
});

it('never asks for media links and drops one from an answer', async () => {
	// X6: `media_url` is a pre-signed link to the recording file. It is refused
	// wherever it appears, before anything is sent (X36: include and filters too).
	answer({ status: 200, body: {} });
	for (const input of [
		{ media_url: { expire_in: 3600 } },
		{ include: { transcript: true, media_url: true } },
		{ filters: { media_url: 'x' } },
	]) {
		await expect(run('recordings.list', input)).rejects.toThrow(
			/Invalid input for fellow recordings.list: media_url is not available/,
		);
	}
	expect(sent).toHaveLength(0);
	jest.restoreAllMocks();
	answer({
		status: 200,
		body: {
			recording: {
				id: 'uEOyq4Bg6Sp8YzVT',
				title: 'Engineering Sync',
				started_at: '2025-01-05T10:02:15Z',
				media_url: 'https://media.fellow.test/signed?sig=abc',
			},
		},
	});
	const result = await run('recordings.get', {
		recording_id: 'uEOyq4Bg6Sp8YzVT',
	});
	expect(JSON.stringify(result)).not.toContain('media_url');
	expect(sent[0]?.url).toBe(
		'https://corsair-test.fellow.app/api/v1/recording/uEOyq4Bg6Sp8YzVT',
	);
});

it('creates a webhook with the body the webhooks guide sends and returns its secret once', async () => {
	const created = {
		webhook: {
			id: 'k3G7QAe51FCsPW92',
			url: 'https://example.com/webhooks/fellow',
			description: 'Production webhook for AI notes',
			status: 'active',
			enabled_events: ['ai_note.shared_to_channel', 'ai_note.generated'],
			secret: 'whsec_xyz789abc123def456',
			created_at: '2025-01-05T10:30:00Z',
			updated_at: '2025-01-05T10:30:00Z',
		},
	};
	answer({ status: 200, body: created });
	const body = {
		url: 'https://example.com/webhooks/fellow',
		enabled_events: ['ai_note.shared_to_channel', 'ai_note.generated'],
		description: 'Production webhook for AI notes',
		status: 'active',
	};
	const result = await run('webhooks.create', body);
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe('https://corsair-test.fellow.app/api/v1/webhook');
	expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual(body);
	expect(result).toEqual(created);
	// Only the documented events: a typo never reaches Fellow.
	await expect(
		run('webhooks.create', { ...body, enabled_events: ['foo.bar'] }),
	).rejects.toThrow(/Invalid input/);
	expect(sent).toHaveLength(1);
});

it('lists webhooks with page_size, cursor and the JSON filters text in the query string', async () => {
	const page = {
		webhooks: {
			page_info: { cursor: 'eyJpZCI6MTIzfQ==', page_size: 20 },
			data: [
				{
					id: 'k3G7QAe51FCsPW92',
					url: 'https://example.com/webhooks/fellow',
					description: 'Production webhook',
					status: 'active',
					enabled_events: ['ai_note.generated'],
					created_at: '2025-01-05T10:30:00Z',
					updated_at: '2025-01-05T10:30:00Z',
				},
			],
		},
	};
	answer({ status: 200, body: page });
	const filters =
		'{"status":"active","created_at_start":"2025-01-01T00:00:00Z"}';
	const result = await run('webhooks.list', {
		page_size: 20,
		cursor: 'eyJpZCI6MTIzfQ==',
		filters,
	});
	const url = new URL(sent[0]?.url ?? '');
	expect(sent[0]?.method).toBe('GET');
	expect(url.pathname).toBe('/api/v1/webhooks');
	expect(url.searchParams.get('filters')).toBe(filters);
	expect(url.searchParams.get('page_size')).toBe('20');
	expect(url.searchParams.get('cursor')).toBe('eyJpZCI6MTIzfQ==');
	expect(result).toEqual(page);
});

it('deletes a webhook and returns the documented confirmation', async () => {
	answer({
		status: 200,
		body: { webhook_id: 'k3G7QAe51FCsPW92', deleted: true },
	});
	await expect(
		run('webhooks.delete', { webhook_id: 'k3G7QAe51FCsPW92' }),
	).resolves.toEqual({ webhook_id: 'k3G7QAe51FCsPW92', deleted: true });
	expect(sent[0]?.method).toBe('DELETE');
	expect(sent[0]?.url).toBe(
		'https://corsair-test.fellow.app/api/v1/webhook/k3G7QAe51FCsPW92',
	);
});

it('appends Fellow Markdown to an agenda with a JSON body', async () => {
	answer({
		status: 200,
		body: {
			agenda: {
				note_id: 'uEOyq4Bg6Sp8YzVT',
				content_fellow_markdown: '- ( ) Review Q1 goals',
			},
		},
	});
	await run('notes.appendToAgenda', {
		note_id: 'uEOyq4Bg6Sp8YzVT',
		content_fellow_markdown: '- ( ) Review Q1 goals',
	}).catch(() => undefined);
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe(
		'https://corsair-test.fellow.app/api/v1/note/uEOyq4Bg6Sp8YzVT/agenda/append',
	);
	expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
		content_fellow_markdown: '- ( ) Review Q1 goals',
	});
});

it('keeps Fellow validation errors: the message and each location', async () => {
	answer({
		status: 422,
		body: {
			message: 'Request could not be completed due to validation errors.',
			errors: [{ location: 'url', message: 'Field required' }],
		},
	});
	const error = await run('webhooks.create', {
		url: 'https://example.com/webhooks/fellow',
		enabled_events: ['ai_note.generated'],
	}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).message).toBe(
		'Fellow 422: Request could not be completed due to validation errors. (url: Field required)',
	);
	// The URL the caller sent stays out of the error.
	expect(JSON.stringify((error as ApiError).request)).not.toContain(
		'example.com',
	);
});

it("sends a named tenant's call to its stored workspace, not the factory option", async () => {
	answer({
		status: 200,
		body: {
			user: { id: 'u1', email: 'a@b.test', full_name: 'A' },
			workspace: { id: 'w1', name: 'Globex', subdomain: 'globex' },
		},
	});
	await run('me.get', {}, ctx(KEY, 'globex', { subdomain: 'acme' }));
	expect(sent[0]?.url).toBe('https://globex.fellow.app/api/v1/me');
});

it('refuses a subdomain that is not a Fellow host before sending the key', async () => {
	answer({ status: 200, body: {} });
	await expect(run('me.get', {}, ctx(KEY, 'attacker.test'))).rejects.toThrow(
		'Fellow workspace subdomain',
	);
	expect(sent).toHaveLength(0);
});

describe('risk', () => {
	const risk = (id: string) =>
		fellowEndpointMeta[id as keyof typeof fellowEndpointMeta]?.riskLevel;

	it('reads the POST list routes, and changes nothing with them', () => {
		for (const id of [
			'notes.list',
			'recordings.list',
			'uploads.list',
			'actionItems.list',
		]) {
			expect([id, risk(id)]).toEqual([id, 'read']);
		}
	});

	it('asks before anything people see, data leaving Fellow, or deletes', () => {
		for (const id of [
			// Agenda writes: attendees see them; mentions and assignees notify.
			'notes.replaceAgenda',
			'notes.prependToAgenda',
			'notes.appendToAgenda',
			'notes.findAndReplaceInAgenda',
			// A new meeting in the workspace; `media_auth` carries a credential.
			'recordings.upload',
			// Meeting notes and transcripts go to the webhook's URL.
			'webhooks.create',
			'webhooks.update',
			'notes.delete',
			'recordings.delete',
			'webhooks.delete',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('marks every operation whose input carries a credential as destructive (X45)', () => {
		const CREDENTIAL = /password|token|secret|notify|publish|email/i;
		// `unknown` because the input schemas are raw JSON Schema.
		const names = (schema: unknown, depth = 0): string[] => {
			if (depth > 8 || typeof schema !== 'object' || schema === null) return [];
			const found: string[] = [];
			for (const [key, value] of Object.entries(schema)) {
				if (key === 'properties' && typeof value === 'object' && value) {
					found.push(...Object.keys(value));
				}
				found.push(...names(value, depth + 1));
			}
			return found;
		};
		for (const operation of fellowOperations) {
			const hits = names(operation.input).filter((name) =>
				CREDENTIAL.test(name),
			);
			if (hits.length === 0) continue;
			// Filters by attendee email only read; anything else asks first.
			if (hits.every((name) => name === 'event_attendees')) continue;
			expect([operation.id, hits, risk(operation.id)]).toEqual([
				operation.id,
				hits,
				'destructive',
			]);
		}
	});

	it('retries a 5xx for a list sent as POST, never for an agenda write', async () => {
		const failed = (url: string) =>
			new ApiError(
				{ method: 'POST', url },
				{
					url: `https://corsair-test.fellow.app/api/v1${url}`,
					ok: false,
					status: 503,
					statusText: 'Service Unavailable',
					body: {},
				},
				'Fellow 503',
			);
		await expect(
			errorHandlers.SERVER_ERROR.handler(failed('/notes')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				failed('/note/{note_id}/agenda/append'),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
