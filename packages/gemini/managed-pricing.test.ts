import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gemini } from './index';

// Calls on Corsair's key, through createCorsair with Hub configured: what Hub is
// asked, what reaches Google, and what is refused because the project is shared.

const HUB = 'https://hub.test';
// unknown: request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; key: string | null };

async function managedGemini() {
	const sent: Sent[] = [];
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			key: new Headers(init?.headers).get('x-goog-api-key'),
		});
		if (url.endsWith('/managed-pricing/credentials'))
			return Response.json({ api_key: 'corsair-key', expires_in: 300 });
		if (url.endsWith('/managed-pricing/job-kinds'))
			return Response.json({
				kinds: [
					{
						plugin: 'gemini',
						operation: 'videos.generateVideos',
						role: 'start',
						id_path: 'interactionId',
						status_operation: 'videos.getVideosOperation',
						cap_path: 'durationSeconds',
						cap_max: 15,
					},
				],
			});
		if (url.endsWith('/decisions'))
			return Response.json({ answers: {}, usage: { total_input_tokens: 9 } });
		if (url.endsWith('/v1beta/interactions'))
			return Response.json({ id: 'v1_abc', status: 'in_progress' });
		return Response.json({});
	});
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'gemini', 'default');
	const corsair = createCorsair({
		plugins: [gemini({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		// A dev key would otherwise start the dev tunnel, which outlives the test.
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 's',
			apiUrl: HUB,
			tunnel: false,
		},
	});
	return {
		api: corsair.gemini.api,
		toGoogle: () => sent.filter((s) => s.url.includes('googleapis.com')),
		toHub: () => sent.filter((s) => s.url.endsWith('/credentials')),
		cleanup: () => testDb.cleanup(),
	};
}

afterEach(() => jest.restoreAllMocks());

describe('gemini on managed pricing', () => {
	it("runs a decision and a video on Corsair's key, asked for by operation", async () => {
		const { api, toGoogle, toHub, cleanup } = await managedGemini();
		try {
			await api.decisions.create({
				input: 'x',
				questions: { a: { type: 'noul', instructions: 'Is it?' } },
			});
			await api.videos.generateVideos({
				prompt: 'a marble',
				durationSeconds: 4,
			});
			await api.videos.generateVideos({ prompt: 'a marble' });
			expect(toHub().map((s) => s.body.operation)).toEqual([
				'decisions.create',
				'videos.generateVideos',
				'videos.generateVideos',
			]);
			// Hub holds credits for the seconds asked for.
			expect(toHub()[1]?.body.cap).toBe(4);
			expect(toGoogle().map((s) => s.key)).toEqual(
				Array(3).fill('corsair-key'),
			);
			expect(toGoogle()[2]?.body).toMatchObject({
				response_format: { duration: '10s' },
			});
		} finally {
			cleanup();
		}
	});

	it('takes public links, and keeps image prompts out of the project log', async () => {
		const { api, toGoogle, cleanup } = await managedGemini();
		try {
			const uri = 'https://storage.googleapis.com/public/spill.jpg';
			await api.decisions.create({
				input: [{ type: 'image', uri, mime_type: 'image/jpeg' }],
				questions: { a: { type: 'noul', instructions: 'Is it a spill?' } },
			});
			await api.images.generateImage({
				prompt: 'x',
				model: 'models/gemini-nano-banana-2.1',
			});
			expect(toGoogle()[0]?.body).toMatchObject({ input: [{ uri }] });
			expect(toGoogle()[1]?.body).toMatchObject({ store: false });
		} finally {
			cleanup();
		}
	});

	it('keeps customers out of what the shared project stores', async () => {
		const { api, toGoogle, cleanup } = await managedGemini();
		const prompt = 'x';
		try {
			for (const call of [
				() =>
					api.videos.generateVideos({ prompt, previousInteractionId: 'v1_x' }),
				() =>
					api.videos.generateVideos({ prompt, videoUri: 'https://g/files/x' }),
				() => api.videos.generateVideos({ prompt, resolution: '4k' }),
				...[
					'https://generativelanguage.googleapis.com/v1beta/files/x',
					'https://generativelanguage.mtls.googleapis.com/v1beta/files/x',
					'https://%67enerativelanguage.googleapis.com/v1beta/files/x',
					'https://GENERATIVELANGUAGE.googleapis.com./v1beta/files/x',
					'files/x',
					'x',
				].map(
					(uri) => () =>
						api.decisions.create({
							input: [{ type: 'document', uri }],
							questions: { a: { type: 'noul', instructions: 'Is it?' } },
						}),
				),
				() => api.videos.generateVideos({ prompt, model: 'gemini-9-video' }),
				() => api.images.generateImage({ prompt, model: 'gemini-3-pro-image' }),
				() =>
					api.decisions.create({
						model: 'gemini-4-carbon',
						input: 'x',
						questions: { a: { type: 'noul', instructions: 'Is it?' } },
					}),
				() => api.interactions.create({ model: 'm', input: 'x' }),
				() => api.interactions.get({ id: 'v1_x' }),
				() => api.interactions.delete({ id: 'v1_x' }),
				() => api.files.list({}),
				() => api.files.get({ name: 'files/x' }),
				() => api.files.delete({ name: 'files/x' }),
				() => api.files.upload({ file: { base64: 'aGk=' } }),
			]) {
				await expect(call()).rejects.toThrow('needs your own Gemini key');
			}
			expect(toGoogle()).toHaveLength(0);
		} finally {
			cleanup();
		}
	});

	it('refuses a key of your own beside it', () => {
		expect(() => gemini({ authType: 'managed_pricing', key: 'mine' })).toThrow(
			/managed_pricing/,
		);
	});
});
