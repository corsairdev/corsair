import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { elevenlabs } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what ElevenLabs receives, what
// usage goes back to Hub for a per-unit price, and which operations are refused
// before anything reaches ElevenLabs.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.elevenlabs.io/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

type ProviderReply = {
	// `unknown` because each test answers with its own JSON shape.
	json?: unknown;
	bytes?: Uint8Array;
	headers?: Record<string, string>;
};

function mockNetwork(
	reply: ProviderReply,
	// `unknown` because each test adds its own fields to Hub's credentials answer.
	hubExtra: Record<string, unknown> = {},
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			headers: new Headers(init?.headers),
		});
		if (url.startsWith(PROVIDER)) {
			if (reply.bytes) {
				return new Response(reply.bytes, {
					status: 200,
					headers: { 'content-type': 'audio/mpeg', ...reply.headers },
				});
			}
			return new Response('json' in reply ? JSON.stringify(reply.json) : '{}', {
				status: 200,
				headers: { 'content-type': 'application/json', ...reply.headers },
			});
		}
		// `unknown` because each Hub route answers its own JSON shape.
		let body: unknown = {};
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'el-hub-minted-key', expires_in: 300, ...hubExtra };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		}
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	return {
		toHub: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/credentials')),
		outcomes: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/usage/outcome')),
		toProvider: () => sent.filter((s) => s.url.startsWith(PROVIDER)),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'elevenlabs', 'default');
	const corsair = createCorsair({
		plugins: [elevenlabs({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB_URL,
			// A ck_dev_ key would otherwise start the dev tunnel, whose
			// background retries outlive the test.
			tunnel: false,
		},
	});
	return { corsair, testDb };
}

const AUDIO = new Uint8Array([73, 68, 51, 4]);
const SPEECH_HEADERS = {
	'request-id': 'req_1',
	'character-cost': '563',
	'history-item-id': 'hist_1',
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('elevenlabs on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to ElevenLabs', async () => {
		const net = mockNetwork({ bytes: AUDIO, headers: SPEECH_HEADERS });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.elevenlabs.api.textToSpeech.convert({
				voiceId: 'JBFqnCBsd6RMkjVDRZzb',
				text: 'Hello from Corsair.',
			});
			expect(result.characterCost).toBe(563);
			expect(result.contentBase64).toBe(Buffer.from(AUDIO).toString('base64'));
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'elevenlabs',
					operation: 'textToSpeech.convert',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('xi-api-key')).toBe('el-hub-minted-key');
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the ElevenLabs credits a call used when Hub prices it per unit', async () => {
		const net = mockNetwork(
			{ bytes: AUDIO, headers: SPEECH_HEADERS },
			{ usage_path: 'characterCost' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.elevenlabs.api.textToSpeech.convert({
				voiceId: 'JBFqnCBsd6RMkjVDRZzb',
				text: 'Hello from Corsair.',
			});
			expect(net.outcomes()).toHaveLength(1);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 563 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it.each([
		[
			'speechToText.convert',
			(c: Client) =>
				c.speechToText.convert({ sourceUrl: 'https://example.com/a.mp3' }),
		],
		[
			'forcedAlignment.create',
			(c: Client) =>
				c.forcedAlignment.create({ fileBase64: 'SUQz', text: 'Hi' }),
		],
	])(
		'treats a null body from %s as an error, not an empty result',
		async (_op, run) => {
			const net = mockNetwork({
				json: null,
				headers: { 'character-cost': '0' },
			});
			const { corsair, testDb } = await createClient();
			try {
				await expect(run(corsair.elevenlabs.api)).rejects.toThrow();
				expect(net.outcomes()[0]?.body).toEqual(
					expect.objectContaining({ outcome: 'failed' }),
				);
			} finally {
				testDb.cleanup();
			}
		},
	);

	it('reports seconds of audio for a transcription', async () => {
		const net = mockNetwork(
			{
				json: {
					language_code: 'eng',
					text: 'Hello from Corsair.',
					transcription_id: 'tr_1',
					audio_duration_secs: 1.39325,
				},
				headers: { 'character-cost': '0' },
			},
			{ usage_path: 'audio_duration_secs' },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.elevenlabs.api.speechToText.convert({
				sourceUrl: 'https://example.com/a.mp3',
			});
			expect(result.characterCost).toBe(0);
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({ operation: 'speechToText.convert' }),
			);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ usage: { units: 1.39325 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('keeps long speech in the result, since its history item is on Corsair’s account', async () => {
		const big = new Uint8Array(800_000);
		mockNetwork({ bytes: big, headers: SPEECH_HEADERS });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.elevenlabs.api.textToSpeech.convert({
				voiceId: 'v',
				text: 'A long read.',
			});
			expect(result.contentOmitted).toBeUndefined();
			expect(result.byteLength).toBe(800_000);
			expect(result.contentBase64).toBeDefined();
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses includeContent false before generating anything, and gives the charge back', async () => {
		const net = mockNetwork({ bytes: AUDIO, headers: SPEECH_HEADERS });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.elevenlabs.api.textToSpeech.convert({
					voiceId: 'v',
					text: 'Hi',
					includeContent: false,
				}),
			).rejects.toThrow(/includeContent false.*managed_pricing/);
			expect(net.toProvider()).toHaveLength(0);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses a webhook transcription, whose transcript would go to Corsair’s workspace', async () => {
		const net = mockNetwork({ json: {} });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.elevenlabs.api.speechToText.convert({
					sourceUrl: 'https://example.com/a.mp3',
					webhook: true,
				}),
			).rejects.toThrow(/webhook true.*managed_pricing/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses multichannel transcription, which has no single duration to bill by', async () => {
		const net = mockNetwork({ json: {} });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.elevenlabs.api.speechToText.convert({
					sourceUrl: 'https://example.com/a.mp3',
					useMultiChannel: true,
				}),
			).rejects.toThrow(/useMultiChannel.*managed_pricing/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it.each([
		['history.list', (c: Client) => c.history.list({})],
		['voices.list', (c: Client) => c.voices.list({})],
		['account.subscription', (c: Client) => c.account.subscription({})],
		['agents.conversationsList', (c: Client) => c.agents.conversationsList({})],
		[
			'speechToText.getTranscript',
			(c: Client) => c.speechToText.getTranscript({ transcriptionId: 't' }),
		],
		[
			'singleUseTokens.create',
			(c: Client) => c.singleUseTokens.create({ tokenType: 'tts_websocket' }),
		],
	])(
		'refuses %s, which reads or changes what the shared account stores',
		async (op, run) => {
			const net = mockNetwork({ json: {} });
			const { corsair, testDb } = await createClient();
			try {
				await expect(run(corsair.elevenlabs.api)).rejects.toThrow(
					new RegExp(
						`${op.replace('.', '\\.')} reads or changes.*managed_pricing`,
					),
				);
				expect(net.toProvider()).toHaveLength(0);
			} finally {
				testDb.cleanup();
			}
		},
	);

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			elevenlabs({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});

type Client = Awaited<
	ReturnType<typeof createClient>
>['corsair']['elevenlabs']['api'];
