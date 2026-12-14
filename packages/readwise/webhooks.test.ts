import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { ReadwiseContext } from './index';
import { readwise } from './index';
import {
	matchReadwiseWebhook,
	ReadwiseHighlightCreatedSchema,
	readwiseWebhooksNested,
	secretsOf,
	verifyReadwiseSecret,
} from './webhooks';

// The two payloads from docs.readwise.io/readwise/docs/webhooks ("Webhook
// Payload Format"), each with the secret Readwise put in it. Readwise sends the
// webhook's secret in the body; there is no signature header.
const DOCUMENT_SECRET = 'lphrx901Iq3kzswFSth5ST';
const HIGHLIGHT_SECRET = '8mFG0SsX8Xe199sRG2A3';

const documentCreated = {
	id: '01kb5cap1wy21zp37bc2rjj',
	url: 'https://read.readwise.io/read/01kb5cap1wy21zp37bc2rjj',
	title: 'Our Black Friday sale ends soon! Subscribe now',
	author: 'The Verge',
	source: null,
	category: 'email',
	location: 'feed',
	tags: {
		media: { name: 'Media', type: 'generated', created: 1764338530643 },
	},
	site_name: 'The Verge',
	word_count: 174,
	reading_time: '1 min',
	created_at: '2025-11-28T14:02:02.213618+00:00',
	updated_at: '2025-11-28T14:02:10.648147+00:00',
	published_date: '2025-11-28',
	summary:
		'The Verge is offering a limited-time Black Friday discount on its subscription. For $4 a month or 40% off a yearly plan, you get ad-free podcasts, premium newsletters, and exclusive Q&As. The deal ends soon, so act fast.',
	image_url: null,
	content: null,
	source_url: 'mailto:reader-forwarded-email/90049694f7dbf92219bf18a1f6a',
	notes: '',
	parent_id: null,
	reading_progress: 0,
	first_opened_at: null,
	last_opened_at: null,
	saved_at: '2025-11-28T14:02:02.173000+00:00',
	last_moved_at: '2025-11-28T14:02:02.173000+00:00',
	event_type: 'reader.any_document.created',
	secret: DOCUMENT_SECRET,
};

const highlightCreated = {
	id: 954480,
	text: 'Most Amazing Highlight Ever',
	note: '',
	location: null,
	location_type: 'page',
	highlighted_at: '2025-11-27T18:55:56.719036Z',
	url: null,
	color: '',
	updated: '2025-11-27T18:55:56.867572Z',
	book_id: 8237,
	tags: [],
	event_type: 'readwise.highlight.created',
	secret: HIGHLIGHT_SECRET,
};

// Deliveries Readwise sent to a test webhook on 2026-12-08 (batch X live run), one per
// event type, as received; only the secret is replaced.
const LIVE_SECRET = 'liveTestSecret0123456789abcdefgh';
const liveDeliveries = {
	'readwise.highlight.created': {
		id: 1080748005,
		text: 'corsair-plugin-test: webhook highlight',
		note: '',
		location: 1,
		location_type: 'order',
		highlighted_at: '2026-12-08T20:15:46.649755Z',
		created_at: '2026-12-08T20:15:46.649755Z',
		url: null,
		color: '',
		updated: '2026-12-08T20:15:46.649766Z',
		book_id: 65835468,
		external_id: null,
		tags: [],
		end_location: null,
		readwise_url: 'https://readwise.io/open/1080748005',
		event_type: 'readwise.highlight.created',
		secret: LIVE_SECRET,
	},
	'reader.document.tags_updated': {
		id: '01m9bmrp5r0ejm4p35y5wyf4mq',
		url: 'https://read.readwise.io/read/01m9bmrp5r0ejm4p35y5wyf4mq',
		title: 'corsair-plugin-test webhooks',
		author: '',
		source: 'corsair-plugin-test',
		category: 'article',
		location: 'new',
		tags: {
			'corsair-plugin-test': {
				name: 'corsair-plugin-test',
				type: 'public_api',
				created: 1796760959434,
			},
		},
		site_name: null,
		word_count: 3,
		reading_time: '1 min',
		listening_time: null,
		created_at: '2026-12-08T20:15:50.980467+00:00',
		updated_at: '2026-12-08T20:15:59.438406+00:00',
		published_date: null,
		summary: '',
		image_url: '',
		content: null,
		source_url: 'https://corsair.dev/#corsair-plugin-test-webhooks',
		notes: '',
		parent_id: null,
		highlight_offset: null,
		highlight_location: null,
		reading_progress: 0,
		first_opened_at: null,
		last_opened_at: null,
		saved_at: '2026-12-08T20:15:50.968000+00:00',
		last_moved_at: '2026-12-08T20:15:50.968000+00:00',
		event_type: 'reader.document.tags_updated',
		secret: LIVE_SECRET,
	},
	'reader.document.moved_to_later': {
		id: '01m9bmrp5r0ejm4p35y5wyf4mq',
		url: 'https://read.readwise.io/read/01m9bmrp5r0ejm4p35y5wyf4mq',
		title: 'corsair-plugin-test webhooks',
		author: '',
		source: 'corsair-plugin-test',
		category: 'article',
		location: 'later',
		tags: {
			'corsair-plugin-test': {
				name: 'corsair-plugin-test',
				type: 'public_api',
				created: 1796760959434,
			},
		},
		site_name: null,
		word_count: 3,
		reading_time: '1 min',
		listening_time: null,
		created_at: '2026-12-08T20:15:50.980467+00:00',
		updated_at: '2026-12-08T20:16:02.597406+00:00',
		published_date: null,
		summary: '',
		image_url: '',
		content: null,
		source_url: 'https://corsair.dev/#corsair-plugin-test-webhooks',
		notes: '',
		parent_id: null,
		highlight_offset: null,
		highlight_location: null,
		reading_progress: 0,
		first_opened_at: null,
		last_opened_at: null,
		saved_at: '2026-12-08T20:15:50.968000+00:00',
		last_moved_at: '2026-12-08T20:16:02.590000+00:00',
		event_type: 'reader.document.moved_to_later',
		secret: LIVE_SECRET,
	},
	'reader.document.moved_to_inbox': {
		id: '01m9bmrp5r0ejm4p35y5wyf4mq',
		url: 'https://read.readwise.io/read/01m9bmrp5r0ejm4p35y5wyf4mq',
		title: 'corsair-plugin-test webhooks',
		author: '',
		source: 'corsair-plugin-test',
		category: 'article',
		location: 'new',
		tags: {
			'corsair-plugin-test': {
				name: 'corsair-plugin-test',
				type: 'public_api',
				created: 1796760959434,
			},
		},
		site_name: null,
		word_count: 3,
		reading_time: '1 min',
		listening_time: null,
		created_at: '2026-12-08T20:15:50.980467+00:00',
		updated_at: '2026-12-08T20:16:05.752383+00:00',
		published_date: null,
		summary: '',
		image_url: '',
		content: null,
		source_url: 'https://corsair.dev/#corsair-plugin-test-webhooks',
		notes: '',
		parent_id: null,
		highlight_offset: null,
		highlight_location: null,
		reading_progress: 0,
		first_opened_at: null,
		last_opened_at: null,
		saved_at: '2026-12-08T20:15:50.968000+00:00',
		last_moved_at: '2026-12-08T20:16:05.748000+00:00',
		event_type: 'reader.document.moved_to_inbox',
		secret: LIVE_SECRET,
	},
	'reader.document.finished': {
		id: '01m9bmrp5r0ejm4p35y5wyf4mq',
		url: 'https://read.readwise.io/read/01m9bmrp5r0ejm4p35y5wyf4mq',
		title: 'corsair-plugin-test webhooks',
		author: '',
		source: 'corsair-plugin-test',
		category: 'article',
		location: 'new',
		tags: {
			'corsair-plugin-test': {
				name: 'corsair-plugin-test',
				type: 'public_api',
				created: 1796760959434,
			},
		},
		site_name: null,
		word_count: 3,
		reading_time: '1 min',
		listening_time: null,
		created_at: '2026-12-08T20:15:50.980467+00:00',
		updated_at: '2026-12-08T20:16:08.938628+00:00',
		published_date: null,
		summary: '',
		image_url: '',
		content: null,
		source_url: 'https://corsair.dev/#corsair-plugin-test-webhooks',
		notes: '',
		parent_id: null,
		highlight_offset: null,
		highlight_location: null,
		reading_progress: 1.0,
		first_opened_at: null,
		last_opened_at: null,
		saved_at: '2026-12-08T20:15:50.968000+00:00',
		last_moved_at: '2026-12-08T20:16:05.748000+00:00',
		event_type: 'reader.document.finished',
		secret: LIVE_SECRET,
	},
	'reader.document.archived': {
		id: '01m9bmrp5r0ejm4p35y5wyf4mq',
		url: 'https://read.readwise.io/read/01m9bmrp5r0ejm4p35y5wyf4mq',
		title: 'corsair-plugin-test webhooks',
		author: '',
		source: 'corsair-plugin-test',
		category: 'article',
		location: 'archive',
		tags: {
			'corsair-plugin-test': {
				name: 'corsair-plugin-test',
				type: 'public_api',
				created: 1796760959434,
			},
		},
		site_name: null,
		word_count: 3,
		reading_time: '1 min',
		listening_time: null,
		created_at: '2026-12-08T20:15:50.980467+00:00',
		updated_at: '2026-12-08T20:16:12.079640+00:00',
		published_date: null,
		summary: '',
		image_url: '',
		content: null,
		source_url: 'https://corsair.dev/#corsair-plugin-test-webhooks',
		notes: '',
		parent_id: null,
		highlight_offset: null,
		highlight_location: null,
		reading_progress: 1.0,
		first_opened_at: null,
		last_opened_at: null,
		saved_at: '2026-12-08T20:15:50.968000+00:00',
		last_moved_at: '2026-12-08T20:16:12.073000+00:00',
		event_type: 'reader.document.archived',
		secret: LIVE_SECRET,
	},
};

function deliver(
	body: unknown,
	options: {
		webhookSecret?: string | readonly string[];
		hubVerified?: boolean;
	} = {},
) {
	return processWebhook(
		createCorsair({
			plugins: [
				readwise({
					...(options.webhookSecret !== undefined
						? { webhookSecret: options.webhookSecret }
						: {}),
				}),
			],
		}),
		{ 'content-type': 'application/json' },
		JSON.stringify(body),
		undefined,
		{
			plugin: 'readwise',
			...(options.hubVerified ? { hubVerified: true } : {}),
		},
	);
}

function ctxWith(secrets: string): ReadwiseContext {
	// `unknown` because a test context fills only the fields handlers read.
	return { key: secrets, options: {} } as unknown as ReadwiseContext;
}

describe('secrets', () => {
	it('reads several secrets written with commas or spaces', () => {
		expect(secretsOf('aaa, bbb\nccc  ddd')).toEqual([
			'aaa',
			'bbb',
			'ccc',
			'ddd',
		]);
		expect(secretsOf('')).toEqual([]);
		expect(secretsOf(undefined)).toEqual([]);
	});

	it('accepts only a secret the tenant stored, never an empty one', () => {
		expect(verifyReadwiseSecret(DOCUMENT_SECRET, DOCUMENT_SECRET)).toBe(true);
		expect(
			verifyReadwiseSecret(
				HIGHLIGHT_SECRET,
				`${DOCUMENT_SECRET},${HIGHLIGHT_SECRET}`,
			),
		).toBe(true);
		expect(verifyReadwiseSecret(`${DOCUMENT_SECRET}x`, DOCUMENT_SECRET)).toBe(
			false,
		);
		expect(verifyReadwiseSecret(DOCUMENT_SECRET, '')).toBe(false);
		expect(verifyReadwiseSecret(DOCUMENT_SECRET, undefined)).toBe(false);
	});
});

describe('deliveries', () => {
	it('routes the documented document payload with its secret', async () => {
		const result = await deliver(documentCreated, {
			webhookSecret: DOCUMENT_SECRET,
		});
		expect(result).toMatchObject({
			plugin: 'readwise',
			action: 'documents.anyCreated',
		});
		expect(result.response).toEqual({ success: true });
	});

	it('routes the documented highlight payload with its secret', async () => {
		const result = await deliver(highlightCreated, {
			webhookSecret: HIGHLIGHT_SECRET,
		});
		expect(result).toMatchObject({ action: 'highlights.created' });
		expect(result.response).toEqual({ success: true });
	});

	it('accepts two webhooks of one tenant, each with its own secret (X13)', async () => {
		const both = [DOCUMENT_SECRET, HIGHLIGHT_SECRET];
		const document = await deliver(documentCreated, { webhookSecret: both });
		const highlight = await deliver(highlightCreated, { webhookSecret: both });
		expect(document.response).toEqual({ success: true });
		expect(highlight.response).toEqual({ success: true });
		// A third webhook's secret, not stored by this tenant, is refused.
		const other = await deliver(
			{ ...highlightCreated, secret: 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' },
			{ webhookSecret: both },
		);
		expect(other.response).toEqual({
			success: false,
			error: 'Invalid Readwise webhook secret',
			statusCode: 401,
		});
	});

	it('refuses a delivery whose secret is wrong, or when none is stored', async () => {
		const wrong = await deliver(documentCreated, {
			webhookSecret: HIGHLIGHT_SECRET,
		});
		expect(wrong.response).toEqual({
			success: false,
			error: 'Invalid Readwise webhook secret',
			statusCode: 401,
		});
		const none = await deliver(documentCreated, { webhookSecret: '' });
		expect(none.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it('skips its own check for a Hub-verified delivery', async () => {
		const result = await deliver(documentCreated, {
			webhookSecret: '',
			hubVerified: true,
		});
		expect(result.response).toEqual({ success: true });
	});

	it('takes a Hub retry (plugin named, no headers, hubVerified) with no secret stored, and 401s it without hubVerified', async () => {
		for (const [body, action] of [
			[documentCreated, 'documents.anyCreated'],
			[highlightCreated, 'highlights.created'],
		] as const) {
			const retry = (hubVerified: boolean) =>
				processWebhook(
					createCorsair({ plugins: [readwise()] }),
					{},
					JSON.stringify(body),
					undefined,
					{ plugin: 'readwise', ...(hubVerified ? { hubVerified } : {}) },
				);
			await expect(retry(true)).resolves.toMatchObject({
				plugin: 'readwise',
				action,
				response: { success: true },
			});
			await expect(retry(false)).resolves.toMatchObject({
				action,
				response: { success: false, statusCode: 401 },
			});
		}
	});

	it('hands the payload on without the secret', async () => {
		const result = await readwiseWebhooksNested.highlights.created.handler(
			ctxWith(HIGHLIGHT_SECRET),
			{
				payload: highlightCreated,
				headers: {},
				rawBody: JSON.stringify(highlightCreated),
			},
		);
		expect(result.success).toBe(true);
		const { secret: _secret, ...withoutSecret } = highlightCreated;
		expect(result.data).toEqual(withoutSecret);
		expect(JSON.stringify(result.data)).not.toContain(HIGHLIGHT_SECRET);
	});

	it('refuses a body that names another event than the handler', async () => {
		const result = await readwiseWebhooksNested.documents.archived.handler(
			ctxWith(DOCUMENT_SECRET),
			{
				payload: documentCreated,
				headers: {},
				rawBody: JSON.stringify(documentCreated),
			},
		);
		expect(result).toMatchObject({ success: false, statusCode: 400 });
	});
});

describe('live deliveries', () => {
	const actions: Record<keyof typeof liveDeliveries, string> = {
		'readwise.highlight.created': 'highlights.created',
		'reader.document.tags_updated': 'documents.tagsUpdated',
		'reader.document.moved_to_later': 'documents.movedToLater',
		'reader.document.moved_to_inbox': 'documents.movedToInbox',
		'reader.document.finished': 'documents.finished',
		'reader.document.archived': 'documents.archived',
	};

	it.each(Object.keys(liveDeliveries) as Array<keyof typeof liveDeliveries>)(
		'routes and verifies the %s Readwise sent',
		async (event) => {
			const body = liveDeliveries[event];
			const result = await deliver(body, { webhookSecret: LIVE_SECRET });
			expect(result).toMatchObject({ action: actions[event] });
			expect(result.response).toEqual({ success: true });
			const wrong = await deliver(body, { webhookSecret: DOCUMENT_SECRET });
			expect(wrong.response).toMatchObject({ success: false, statusCode: 401 });
		},
	);
});

describe('Test Endpoint', () => {
	// What the Test Endpoint button sent live: POST, content-length 0, no content type.
	const headers = {
		'content-length': '0',
		'user-agent': 'python-requests/2.31.0',
	};

	it('answers the empty test request with success when the plugin is named', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [readwise({ webhookSecret: LIVE_SECRET })] }),
			headers,
			'',
			{ tenantId: 'default' },
			{ plugin: 'readwise' },
		);
		expect(result).toMatchObject({
			plugin: 'readwise',
			action: 'endpoint.tested',
		});
		expect(result.response).toEqual({ success: true });
	});

	it('leaves an empty body unclaimed when no plugin is named', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [readwise({ webhookSecret: LIVE_SECRET })] }),
			headers,
			'',
		);
		expect(result.plugin).toBeNull();
	});

	it('hands the handler an empty object, and refuses a body', async () => {
		const handler = readwiseWebhooksNested.endpoint.tested.handler;
		await expect(
			handler(ctxWith(LIVE_SECRET), { payload: {}, headers, rawBody: '' }),
		).resolves.toEqual({ success: true, data: {} });
		// A framework that parsed the empty body to {} reaches processWebhook as '{}'.
		await expect(
			handler(ctxWith(LIVE_SECRET), { payload: {}, headers, rawBody: '{}' }),
		).resolves.toEqual({ success: true, data: {} });
		await expect(
			handler(ctxWith(LIVE_SECRET), {
				payload: highlightCreated,
				headers,
				rawBody: JSON.stringify(highlightCreated),
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});
});

describe('schemas', () => {
	it("keeps each event's own field types", () => {
		const { secret: _secret, ...data } = highlightCreated;
		const parsed = ReadwiseHighlightCreatedSchema.parse(data);
		// Type-checked: a highlight's id is a number and its text a string.
		const id: number = parsed.id;
		const text: string = parsed.text;
		expect([typeof id, typeof text]).toEqual(['number', 'string']);
	});
});

describe('matching', () => {
	it('recognises a Readwise body: a documented event_type and a secret', () => {
		expect(
			matchReadwiseWebhook({
				headers: {},
				body: JSON.stringify(documentCreated),
			}),
		).toBe(true);
		expect(matchReadwiseWebhook({ headers: {}, body: highlightCreated })).toBe(
			true,
		);
		const { secret: _secret, ...unsigned } = documentCreated;
		expect(matchReadwiseWebhook({ headers: {}, body: unsigned })).toBe(false);
		expect(
			matchReadwiseWebhook({
				headers: {},
				body: { ...documentCreated, event_type: 'reader.document.deleted' },
			}),
		).toBe(false);
		expect(matchReadwiseWebhook({ headers: {}, body: 'not json' })).toBe(false);
	});
});
