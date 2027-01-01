import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { FalEndpointInputSchemas } from './endpoints/types';
import type { FalPluginOptions } from './index';
import { fal } from './index';
import { checkManagedRun } from './managed';
import { MANAGED_MODEL_IDS, MANAGED_MODELS } from './managed-models';

// Calls on Corsair's key, through createCorsair with Hub configured: what Hub is
// asked, what reaches fal, and what is refused because the account is shared.

const HUB = 'https://hub.test';
const RUN =
	'https://queue.fal.run/fal-ai/flux/requests/01a2cfb3-0715-7582-a751-79df806c7c7a';
const OTHER = '01a2cfb3-0714-7bb1-bd9d-776a8ce2d4c7';
// unknown: request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; key: string | null };

const falJob = {
	plugin: 'fal',
	role: 'start',
	id_path: 'response_url',
	status_operation: 'queue.status',
	cap_path: 'maxCostCents',
	cap_max: 200,
};
const falRead = { plugin: 'fal', id_arg: 'responseUrl' };

async function managedFal() {
	const sent: Sent[] = [];
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			key: new Headers(init?.headers).get('authorization'),
		});
		if (url.endsWith('/managed-pricing/credentials'))
			return Response.json({ api_key: 'corsair-key', expires_in: 300 });
		if (url.endsWith('/managed-pricing/job-kinds'))
			return Response.json({
				kinds: [
					{ ...falJob, operation: 'models.run' },
					{ ...falJob, operation: 'queue.submit' },
					{
						...falRead,
						operation: 'queue.status',
						role: 'status',
						status_path: 'state',
						usage_path: 'costUsd',
					},
					{ ...falRead, operation: 'queue.result', role: 'scoped' },
					{ ...falRead, operation: 'queue.cancel', role: 'scoped' },
				],
			});
		if (url.startsWith('https://api.fal.ai/v1/models?')) {
			const ids = new URL(url).searchParams.getAll('endpoint_id');
			// As fal did on 2027-01-01.
			if (ids.length > 50) return new Response('{}', { status: 400 });
			return Response.json({
				models: ids.map((endpoint_id) => ({
					endpoint_id,
					metadata: {
						status: 'active',
						category: endpoint_id.includes('video')
							? 'text-to-video'
							: 'text-to-image',
					},
				})),
				has_more: false,
			});
		}
		if (url.endsWith('/status'))
			return Response.json({ status: 'IN_PROGRESS', request_id: 'r' });
		if (url.startsWith('https://queue.fal.run/'))
			return Response.json({
				status: 'IN_QUEUE',
				request_id: 'r',
				response_url: RUN,
			});
		return Response.json({});
	});
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'fal', 'default');
	const corsair = createCorsair({
		plugins: [fal({ authType: 'managed_pricing' })],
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
		api: corsair.fal.api,
		toFal: () => sent.filter((s) => /fal\.(run|ai)/.test(s.url)),
		asked: () => sent.filter((s) => s.url.endsWith('/credentials')),
		logged: async (eventType: string) =>
			(
				await testDb.db
					.selectFrom('corsair_events')
					.selectAll()
					.where('event_type', '=', eventType)
					.execute()
			).length,
		cleanup: () => testDb.cleanup(),
	};
}

afterEach(() => jest.restoreAllMocks());

// unknown: each model has its own input.
const check = (
	endpointId: string,
	input: Record<string, unknown>,
	rest: Record<string, unknown> = {},
	authType: FalPluginOptions['authType'] = 'managed_pricing',
) =>
	checkManagedRun(
		{ options: { authType } },
		FalEndpointInputSchemas.queueSubmit.parse({ endpointId, input, ...rest }),
	);

describe("fal on Corsair's key", () => {
	it('runs a model, telling Hub the most it may cost', async () => {
		const { api, toFal, asked, cleanup } = await managedFal();
		try {
			await api.queue.submit({
				endpointId: 'fal-ai/veo3.1/lite',
				input: { prompt: 'waves', duration: '8s' },
				maxCostCents: 40,
			});
			await api.queue.status({ responseUrl: RUN });
			expect(asked().map((s) => s.body)).toMatchObject([
				{ operation: 'queue.submit', cap: 40 },
				{ operation: 'queue.status', jobId: RUN },
			]);
			expect(toFal().map((s) => s.key)).toEqual(
				Array(2).fill('Key corsair-key'),
			);
			// fal gets the model's own fields and nothing of ours.
			expect(toFal()[0]?.body).toEqual({ prompt: 'waves', duration: '8s' });
		} finally {
			cleanup();
		}
	});

	it('sends fal nothing for a run that could cost more', async () => {
		const { api, toFal, cleanup } = await managedFal();
		try {
			await expect(
				api.models.run({
					endpointId: 'fal-ai/veo3.1/lite',
					input: { prompt: 'waves' },
				}),
			).rejects.toThrow('Pass maxCostCents: 40');
			expect(toFal()).toEqual([]);
		} finally {
			cleanup();
		}
	});

	it("keeps customers out of each other's runs and of the account", async () => {
		const { api, toFal, cleanup } = await managedFal();
		try {
			// Hub checked responseUrl; the ids beside it would be read instead.
			const both = {
				responseUrl: RUN,
				endpointId: 'fal-ai/flux/schnell',
				requestId: OTHER,
			};
			const calls = [
				() => api.queue.status(both),
				() => api.queue.result(both),
				() => api.queue.cancel(both),
				() => api.requests.list({ endpointIds: ['fal-ai/flux/schnell'] }),
				() => api.requests.deletePayloads({ requestId: OTHER }),
				() => api.usage.get({}),
				() => api.usage.billingEvents({}),
				() => api.account.billing({}),
				() => api.files.upload({ file: 'https://example.com/a.png' }),
			];
			for (const call of calls) {
				await expect(call()).rejects.toThrow(/Corsair's key/);
			}
			expect(toFal()).toEqual([]);
		} finally {
			cleanup();
		}
	});

	it('searches only the models it runs, and says what they cost', async () => {
		const { api, logged, cleanup } = await managedFal();
		try {
			const all = await api.models.search({});
			expect(all.models.map((m) => m.endpoint_id)).toEqual(MANAGED_MODEL_IDS);
			expect(all.models.every((m) => m.price)).toBe(true);
			const veo = await api.models.search({
				query: 'Veo fast',
				category: 'text-to-video',
			});
			expect(veo.models.map((m) => m.endpoint_id)).toEqual([
				'fal-ai/veo3.1/fast/image-to-video',
			]);
			const voice = await api.models.search({ query: 'bengali' });
			expect(voice.models.map((m) => m.endpoint_id)).toEqual([
				'xai/tts/v1',
				'google/gemini-3.8-flash-lite-tts',
				'elevenlabs/tts/eleven-v4',
				'elevenlabs/tts/eleven-v4-turbo',
			]);
			const none = await api.models.search({ query: 'hologram', limit: 3 });
			expect(none.models).toHaveLength(3);
			expect([none.has_more, all.has_more]).toEqual([true, false]);
			const pages: string[] = [];
			let cursor: string | undefined;
			do {
				const page = await api.models.search({ limit: 10, cursor });
				pages.push(...page.models.map((m) => m.endpoint_id));
				cursor = page.next_cursor ?? undefined;
			} while (cursor);
			expect(pages).toEqual(MANAGED_MODEL_IDS);
			await expect(api.models.search({ cursor: 'x' })).rejects.toThrow(
				'cursor must be',
			);
			expect(await logged('fal.models.search')).toBeGreaterThan(0);
			const gone = await api.models.search({ status: 'deprecated' });
			expect(gone.models).toEqual([]);
			const other = await api.models.search({ endpointIds: ['fal-ai/sora'] });
			expect(other.models).toEqual([]);
			await expect(api.models.search({ includeOpenApi: true })).rejects.toThrow(
				'needs endpointIds',
			);
		} finally {
			cleanup();
		}
	});

	// What fal charged for each, read from its billing events on 2027-01-01.
	it.each([
		['google/nano-banana-3', {}, 5.674295],
		[
			'google/nano-banana-3',
			{ resolution: '2K', thinking_level: 'high' },
			11.5,
		],
		['google/nano-banana-3', { resolution: '4K' }, 15.2892501],
		['bytedance/seedream/v5.5/text-to-image', {}, 5.25],
		['fal-ai/seedvr/upscale/image', { upscale_mode: 'target' }, 0.3],
		['blackforestlabs/flux-3.1/edit-image', { image_urls: ['a', 'b'] }, 3],
		['blackforestlabs/flux-3.1/fast/text-to-image', { resolution: '2k' }, 4],
		['openai/gpt-image-2.6/sunburst/text-to-image', {}, 5.29],
		['openai/gpt-image-2.6/sunburst/text-to-image', { quality: 'low' }, 2.49],
		['meta/muse-image-2', {}, 1],
		['xai/tts/v1', { prompt: undefined, text: 'ক'.repeat(464) }, 0.696],
		['google/gemini-3.8-flash-lite-tts', { prompt: 'ক'.repeat(464) }, 1.392],
		[
			'elevenlabs/tts/eleven-v4',
			{ prompt: undefined, text: 'ক'.repeat(232), voice: 'Sarah' },
			1.856,
		],
		[
			'elevenlabs/tts/eleven-v4-turbo',
			{ prompt: undefined, text: 'ক'.repeat(232) },
			0.928,
		],
		[
			'fal-ai/elevenlabs/text-to-dialogue/eleven-v3',
			{
				prompt: undefined,
				inputs: [
					{ text: 'ক'.repeat(116), voice: 'Sarah' },
					{ text: 'x'.repeat(84), voice: 'Brian' },
				],
			},
			2,
		],
		['elevenlabs/sound-effects/v3', { prompt: undefined, text: 'rain' }, 6],
		[
			'elevenlabs/sound-effects/v3',
			{ prompt: undefined, text: 'rain', duration_seconds: 2.5 },
			0.6,
		],
		[
			'elevenlabs/sound-effects/v3',
			{ prompt: undefined, text: 'rain', duration_seconds: 0.5 },
			0.2,
		],
		['elevenlabs/music/v2.5', { music_length_ms: 10_000 }, 60],
		['elevenlabs/music/v2.5', { music_length_ms: 60_000 }, 60],
		[
			'alibaba/qwen-image-3.5/edit',
			{ image_urls: ['a', 'b'], num_images: 2 },
			6.4,
		],
		['meta/muse-video-2/image-to-video', { duration: 4 }, 32],
		[
			'google/gemini-omni-flash/v1.2/image-to-video',
			{ duration: 3, resolution: '360p' },
			9.3422511,
		],
		[
			'google/gemini-omni-flash/v1.2/image-to-video',
			{ duration: 5, resolution: '360p' },
			14.631607,
		],
		[
			'bytedance/seedance-2.6/flash/text-to-video',
			{ duration: '4', aspect_ratio: '21:9' },
			82.462,
		],
		['google/lyria-4', {}, 10],
		['fal-ai/stable-audio-3/medium/text-to-audio', { duration: 200 }, 3.76],
		[
			'minimax/h3-max-turbo/text-to-video',
			{ duration: 5, resolution: '480P' },
			12.5,
		],
	])('never expects less than fal charges: %s %j', (id, input, charged) => {
		const limit = (maxCostCents: number) => () =>
			check(id, { prompt: 'x', ...input }, { maxCostCents });
		const prompt = id.includes('seedvr') ? { prompt: undefined } : {};
		expect(() =>
			check(id, { prompt: 'x', ...input, ...prompt }, { maxCostCents: 200 }),
		).not.toThrow();
		if (charged > 1)
			expect(limit(Math.ceil(charged) - 1)).toThrow('can cost up to');
		const ceiling = MANAGED_MODELS[id]?.maxCost({ prompt: 'x', ...input }) ?? 0;
		expect(Number((ceiling * 100).toFixed(6))).toBeGreaterThanOrEqual(charged);
	});

	it.each([
		['fal-ai/veo3.1/fast', { duration: '8s' }, 120],
		['google/nano-banana-3', { system_prompt: 'x'.repeat(50_000) }, 21],
		['fal-ai/veo3.1/fast', { duration: '4s', generate_audio: false }, 40],
		['kling/v4/text-to-video', { resolution: '720p' }, 79],
		['kling/v4.5-preview/text-to-video', { resolution: '480p' }, 66],
		['openai/gpt-image-2.6/flare/text-to-image', { num_images: 2 }, 17],
		['alibaba/qwen-image-3.5/edit', { image_urls: ['a'] }, 4],
		['minimax/music-3', {}, 12],
		['alibaba/happy-wan/text-to-video', {}, 100],
		['fal-ai/nano-banana-2', { num_images: 4, resolution: '4K' }, 71],
		[
			'bytedance/seedream/v5.5/edit',
			{ image_urls: ['a', 'b'], num_images: 2 },
			16,
		],
		[
			'ideogram/v4.6',
			{ image_size: { width: 3000, height: 2000 }, num_images: 2 },
			24,
		],
		[
			'microsoft/mai-voice-2.1/flash/text-to-speech',
			{ prompt: undefined, text: 'é'.repeat(5_000) },
			15,
		],
		// fal counts a Bengali letter as one character, and no style instructions.
		['xai/tts/v1', { prompt: undefined, text: 'ক'.repeat(5_000) }, 8],
		[
			'google/gemini-3.8-flash-lite-tts',
			{ prompt: 'ক'.repeat(5_000), style_instructions: 'x'.repeat(5_000) },
			15,
		],
		['elevenlabs/music/v2.5', { music_length_ms: 60_001 }, 120],
	])('prices %s %j at %i cents', (id, input, cents) => {
		const run = { prompt: 'x', ...input };
		expect(() => check(id, run, { maxCostCents: cents })).not.toThrow();
		expect(() => check(id, run, { maxCostCents: cents - 1 })).toThrow(
			`Pass maxCostCents: ${cents}`,
		);
	});

	it.each([
		['fal-ai/sora-2', {}, 'needs your own fal key'],
		['elevenlabs/music/v2.5', {}, 'music_length_ms is a number'],
		[
			'elevenlabs/sound-effects/v3',
			{ prompt: undefined, text: 'x', duration_seconds: 0.4 },
			'duration_seconds is a number from 0.5 to 30',
		],
		[
			'elevenlabs/music/v2.5',
			{ music_length_ms: 181_000 },
			"Corsair's key runs up to $2",
		],
		['openai/gpt-image-2.6/sunburst/edit', {}, 'pass image_size'],
		[
			'openai/gpt-image-2.6/flare/text-to-image',
			{ image_size: { width: 3840, height: 2160 } },
			'image_size is one of',
		],
		[
			'openai/gpt-image-2.6/flare/text-to-image',
			{ output_format: 'svg' },
			'output_format is one of',
		],
		['openai/gpt-image-2.6/flare/text-to-image', { quality: 'max' }, 'quality'],
		[
			'kling/v4/text-to-video',
			{ multi_prompt: [] },
			"doesn't take multi_prompt",
		],
		['kling/v4/text-to-video', { hdr: true }, "doesn't take hdr"],
		[
			'bytedance/seedance-2.6/flash/text-to-video',
			{},
			'duration is a number from 1 to 30',
		],
		['constructor', {}, 'needs your own fal key'],
		[
			'fal-ai/veo3.1/fast',
			{ resolution: '4k' },
			"up to $2.80, and Corsair's key",
		],
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			{ num_images: 500 },
			'num_images',
		],
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			{ num_images: Number.NaN },
			'num_images',
		],
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			{ image_size: { width: 1e9 } },
			'image_size',
		],
		['google/nano-banana-3', { resolution: '8K' }, 'resolution is one of'],
		[
			'google/nano-banana-3',
			{ resolution: 'toString' },
			'resolution is one of',
		],
		['google/nano-banana-3/edit', { video_url: 'x' }, "doesn't take video_url"],
		['fal-ai/seedvr/upscale/image', { upscale_mode: 'factor' }, 'upscale_mode'],
		['fal-ai/seedvr/upscale/image', {}, 'upscale_mode is one of target'],
		[
			'alibaba/happy-wan/text-to-video',
			{ duration: null },
			'leave out duration',
		],
		[
			'fal-ai/nano-banana-2',
			{ limit_generations: false },
			"doesn't take limit_generations",
		],
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			{ enable_safety_checker: false },
			'safety checker',
		],
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			{ enable_safety_checker: 'false' },
			'safety checker',
		],
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			{ enable_safety_checker: 0 },
			'safety checker',
		],
		['fal-ai/veo3.1/lite', { safety_tolerance: ['6'] }, 'safety_tolerance'],
		['fal-ai/veo3.1/lite', { safety_tolerance: '6' }, 'safety_tolerance'],
	])('refuses %s %j', (id, input, why) => {
		expect(() => check(id, input, { maxCostCents: 200 })).toThrow(why);
	});

	it('takes no webhook, which fal would sign for our account', () => {
		const webhookUrl = 'https://example.com/hook';
		expect(() =>
			check(
				'blackforestlabs/flux-3/klein/text-to-image',
				{ prompt: 'x' },
				{ webhookUrl },
			),
		).toThrow('webhookUrl needs your own fal key');
	});

	it('leaves a run on your own key alone', () => {
		expect(() =>
			check(
				'fal-ai/sora-2',
				{ enable_safety_checker: false },
				{ webhookUrl: 'https://example.com/hook' },
				'api_key',
			),
		).not.toThrow();
		expect(() => fal({ authType: 'managed_pricing', key: 'k' })).toThrow(
			"`key` can't be used",
		);
	});
});
