import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { deepgramOperations } from './endpoints/manifest';
import {
	billedSpeechCharacters,
	managedPricingRefusal,
} from './endpoints/operations';
import { deepgram } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what Deepgram receives, what
// usage goes back to Hub for a per-unit price, and which operations are refused
// before anything reaches Deepgram.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.deepgram.com/';

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: unknown; headers: Headers };

type ProviderReply = {
	// `unknown` because each test answers with its own JSON shape.
	json?: unknown;
	bytes?: Uint8Array;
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
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : raw,
			headers: new Headers(init?.headers),
		});
		if (url.startsWith(PROVIDER)) {
			if (reply.bytes) {
				return new Response(reply.bytes, {
					status: 200,
					headers: { 'content-type': 'audio/mpeg' },
				});
			}
			return new Response(JSON.stringify(reply.json ?? {}), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			});
		}
		// `unknown` because each Hub route answers its own JSON shape.
		let body: unknown = {};
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'dg-hub-minted-key', expires_in: 300, ...hubExtra };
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
	await createIntegrationAndAccount(testDb.db, 'deepgram', 'default');
	const corsair = createCorsair({
		plugins: [deepgram({ authType: 'managed_pricing' })],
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

const TRANSCRIPT = {
	metadata: {
		request_id: 'req_1',
		sha256: 'abc',
		created: '2026-12-12T00:00:00Z',
		duration: 25.933313,
		channels: 1,
		models: ['nova-3'],
		model_info: {},
	},
	results: {
		channels: [
			{
				alternatives: [{ transcript: 'Hello from Corsair.', confidence: 0.99 }],
			},
		],
	},
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('deepgram on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to Deepgram', async () => {
		const net = mockNetwork({ json: TRANSCRIPT });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.deepgram.api.media.transcribe({
				url: 'https://example.com/a.mp3',
				model: 'nova-3',
			});
			// A sync answer is the full transcript; only a callback gets { request_id }.
			expect('metadata' in result && result.metadata?.duration).toBe(25.933313);
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'deepgram',
					operation: 'media.transcribe',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Token dg-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports seconds of audio when Hub prices transcription per unit', async () => {
		const net = mockNetwork(
			{ json: TRANSCRIPT },
			{ usage_path: 'metadata.duration' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.deepgram.api.media.transcribe({
				url: 'https://example.com/a.mp3',
			});
			expect(net.outcomes()).toHaveLength(1);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 25.933313 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the characters of text-to-speech, counted as code points', async () => {
		const net = mockNetwork(
			{ bytes: new Uint8Array([73, 68, 51]) },
			{ usage_path: 'characters' },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.deepgram.api.audio.generateLegacy({
				text: 'Héllo 👋',
				model: 'aura-2-thalia-en',
			});
			expect(result.characters).toBe(7);
			expect(result.contentBase64).toBe('SUQz');
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({ operation: 'audio.generateLegacy' }),
			);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ usage: { units: 7 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses a callback transcription before Deepgram sees it, and gives the charge back', async () => {
		const net = mockNetwork({ json: { request_id: 'r' } });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.deepgram.api.media.transcribe({
					url: 'https://example.com/a.mp3',
					callback: 'https://example.com/cb',
				}),
			).rejects.toThrow(/callback.*managed_pricing/);
			expect(net.toProvider()).toHaveLength(0);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses multichannel transcription, which bills per channel', async () => {
		const net = mockNetwork({ json: TRANSCRIPT });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.deepgram.api.media.transcribe({
					url: 'https://example.com/a.mp3',
					multichannel: true,
				}),
			).rejects.toThrow(/multichannel.*managed_pricing/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses project routes, which read Corsair’s project', async () => {
		const net = mockNetwork({ json: {} });
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.deepgram.api.keys.list({ project_id: 'p1' }),
			).rejects.toThrow(/keys\.list reads or changes the Deepgram project/);
			await expect(corsair.deepgram.api.projects.list({})).rejects.toThrow(
				/managed_pricing/,
			);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			deepgram({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});

describe('which operations run under managed pricing', () => {
	const allowed = deepgramOperations
		.filter((op) => managedPricingRefusal(op, {}) === undefined)
		.map((op) => op.id)
		.sort();

	it('allows only transcription, speech, text analysis and the public model list', () => {
		expect(allowed).toEqual([
			'audio.generate',
			'audio.generateLegacy',
			'media.transcribe',
			'models.get',
			'models.list',
			'models.listForAgents',
			'text.analyze',
		]);
	});
});

describe('billed speech characters', () => {
	it('counts plain text as code points', () => {
		expect(billedSpeechCharacters('Héllo 👋')).toBe(7);
	});

	it('bills a pronunciation override as its word only', () => {
		expect(
			billedSpeechCharacters(
				'Hello, \\{"word": "Mr.", "pronounce": "ˈmɪstɚ"\\} Bond.',
			),
		).toBe('Hello, Mr. Bond.'.length);
	});

	it('leaves pause markers out', () => {
		expect(
			billedSpeechCharacters(
				'Your number is 4 7 2. \\{pause:1s\\} Anything else?{pause:{duration_ms:500}}',
			),
		).toBe('Your number is 4 7 2.  Anything else?'.length);
	});

	it('reads unclosed or invalid markers in one pass', () => {
		const unclosed = '\\{'.repeat(200_000);
		const invalid = `${'\\{x'.repeat(100_000)}\\}`;
		const started = Date.now();
		expect(billedSpeechCharacters(unclosed)).toBe(400_000);
		expect(billedSpeechCharacters(invalid)).toBe(300_002);
		expect(Date.now() - started).toBeLessThan(1_000);
	});

	it('counts braces that are not a documented control as text', () => {
		expect(billedSpeechCharacters('a \\{not json\\} b')).toBe(16);
	});
});
