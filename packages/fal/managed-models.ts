import { FalAPIError } from './client';

export const refuse = (message: string): never => {
	throw new FalAPIError(`fal: ${message}`, 400);
};

// unknown: a model's input fields, checked one by one below.
export type Input = Record<string, unknown>;

function choice(
	input: Input,
	field: string,
	prices: Record<string, number>,
	fallback: string,
): number {
	const value = input[field] ?? fallback;
	const price =
		typeof value === 'string' && Object.hasOwn(prices, value)
			? prices[value]
			: undefined;
	if (price === undefined)
		return refuse(
			`on Corsair's key, ${field} is one of ${Object.keys(prices).join(', ')}.`,
		);
	return price;
}

/** A number, or one written as text ("5", "8s"), from `min` to `max`, rounded up. */
function amount(
	input: Input,
	field: string,
	max: number,
	fallback?: number,
	min = 1,
): number {
	const value = input[field] ?? fallback;
	const n =
		typeof value === 'string' && /^\d+(\.\d+)?s?$/.test(value)
			? Number.parseFloat(value)
			: value;
	if (typeof n !== 'number' || !(n >= min && n <= max))
		return refuse(
			`on Corsair's key, ${field} is a number from ${min} to ${max}.`,
		);
	return Math.ceil(n);
}

const images = (input: Input, max = 4) => amount(input, 'num_images', max, 1);

/** How many links a list field holds. */
function links(input: Input, field: string, max = 10): number {
	const value = input[field] ?? [];
	if (!Array.isArray(value) || value.length > max)
		return refuse(`on Corsair's key, ${field} is a list of up to ${max} URLs.`);
	return value.length;
}

const PRESETS = [
	'square_hd',
	'square',
	'portrait_4_3',
	'portrait_16_9',
	'landscape_4_3',
	'landscape_16_9',
];

/** The pixels of a custom image_size, or null for a named one. */
function customPixels(input: Input, named = PRESETS): number | null {
	const size = input.image_size ?? null;
	if (size === null || (typeof size === 'string' && named.includes(size)))
		return null;
	const { width, height } = (typeof size === 'object' ? size : {}) as {
		width?: unknown;
		height?: unknown;
	};
	if (
		typeof width !== 'number' ||
		typeof height !== 'number' ||
		!(width > 0 && height > 0)
	)
		return refuse(
			`image_size is one of ${named.join(', ')}, or { width, height }.`,
		);
	return width * height;
}

/** `price` an image, by resolution. */
const byResolution =
	(prices: Record<string, number>, fallback: string) => (input: Input) =>
		images(input) * choice(input, 'resolution', prices, fallback);

/** `price` a second of video, by resolution. */
const bySecond =
	(
		prices: Record<string, number>,
		fallback: string,
		maxSeconds: number,
		seconds?: number,
	) =>
	(input: Input) =>
		amount(input, 'duration', maxSeconds, seconds) *
		choice(input, 'resolution', prices, fallback);

const sound = (input: Input, on: number, off: number) =>
	input.generate_audio === false ? off : on;

const characters = (input: Input, ...fields: string[]) =>
	fields.reduce((sum, field) => sum + String(input[field] ?? '').length, 0);

// Nano Banana 3 is billed by tokens. Measured 2027-01-01: $0.057 at 1K, $0.115
// at 2K with high thinking, $0.153 at 4K. A character is at most one token.
const nanoBanana3 = (input: Input) =>
	images(input) *
		choice(input, 'resolution', { '1K': 0.1, '2K': 0.15, '4K': 0.22 }, '1K') +
	characters(input, 'prompt', 'system_prompt') * 0.000002 +
	links(input, 'image_urls') * 0.01;

// The $0.017 is a web search and high thinking, which the image may not use.
const nanoBanana2 = (input: Input) =>
	images(input) *
	(0.017 +
		choice(
			input,
			'resolution',
			{ '0.5K': 0.06, '1K': 0.08, '2K': 0.12, '4K': 0.16 },
			'1K',
		));

// GPT Image is billed by tokens too. Measured 2027-01-01 at 1024 x 1024: $0.025
// low, $0.044 medium, $0.053 high, and $0.008 for an input image. Other sizes,
// qualities and formats can cost many times that, so they are left out.
function gptImage(input: Input): number {
	if (customPixels(input) !== null)
		return refuse(
			`on Corsair's key, image_size is one of ${PRESETS.join(', ')}.`,
		);
	choice(input, 'output_format', { png: 0, jpeg: 0, webp: 0 }, 'png');
	return (
		images(input) *
			choice(
				input,
				'quality',
				{ low: 0.04, medium: 0.06, high: 0.08 },
				'high',
			) +
		characters(input, 'prompt') * 0.000005
	);
}

function gptImageEdit(input: Input): number {
	// Left out, the size follows the input image, which nobody has read yet.
	if (input.image_size === undefined)
		return refuse(`on Corsair's key, pass image_size: ${PRESETS.join(', ')}.`);
	return gptImage(input) + links(input, 'image_urls', 5) * 0.03;
}

const fluxKlein = (input: Input) =>
	images(input) * ((customPixels(input) ?? 0) > 4_194_304 ? 0.036 : 0.014);

const qwenImage = (input: Input, unset: number) =>
	images(input, 6) *
	(input.image_size === undefined
		? unset
		: (customPixels(input) ?? 0) > 2_250_000
			? 0.024
			: 0.012);

function seedreamTier(input: Input): number {
	const named = [...PRESETS, 'auto_1K', 'auto_1.5K', 'auto_2K'];
	const pixels = customPixels(input, named);
	if (pixels === null)
		return input.image_size === 'auto_1K' || input.image_size === 'auto_1.5K'
			? 0.03
			: 0.0525;
	if (pixels > 8_294_400)
		return refuse('image_size is at most 8,294,400 pixels for Seedream.');
	return pixels > 4_624_220 ? 0.1185 : pixels > 2_601_123 ? 0.0525 : 0.03;
}

const KLING_45 = bySecond({ '480p': 0.066, '1080p': 0.246 }, '1080p', 45, 10);
const KLING_4 = bySecond(
	{ '720p': 0.157, '1080p': 0.235, '4k': 0.549 },
	'1080p',
	30,
	5,
);
const MUSE_VIDEO = bySecond({ '720p': 0.08 }, '720p', 30, 5);
const HAILUO = bySecond(
	{ '480P': 0.025, '768P': 0.04, '1080P': 0.08 },
	'768P',
	15,
	5,
);
const HAPPY_WAN = bySecond(
	{ '480p': 0.05, '720p': 0.1, '1080p': 0.2 },
	'1080p',
	45,
	5,
);
// fal bills a little over the seconds asked for: 3.17 to 3.42 for 3, 5.36 for 5
// (measured 2027-01-01). The prompt adds $1.50 a million tokens.
const omniFlash = (input: Input) =>
	(amount(input, 'duration', 15, 8) + 0.6) *
		choice(
			input,
			'resolution',
			{ '360p': 0.0273, '720p': 0.0819, '1080p': 0.1229, '4k': 0.2457 },
			'720p',
		) +
	characters(input, 'prompt') * 0.0000015 +
	0.005;
// By tokens: width x height x seconds x 24 / 1024, for the largest frame each
// resolution has. Without a length the model picks one, up to 30 seconds.
const SEEDANCE = bySecond({ '720p': 0.235, '1080p': 0.44 }, '720p', 30);

const veo =
	(prices: Record<string, [on: number, off: number]>) => (input: Input) =>
		amount(input, 'duration', 8, 8) *
		choice(
			input,
			'resolution',
			Object.fromEntries(
				Object.entries(prices).map(([size, [on, off]]) => [
					size,
					sound(input, on, off),
				]),
			),
			'720p',
		);
const VEO_LITE = veo({ '720p': [0.05, 0.03], '1080p': [0.08, 0.05] });
const VEO_FAST = veo({
	'720p': [0.15, 0.1],
	'1080p': [0.15, 0.1],
	'4k': [0.35, 0.3],
});

type ManagedModel = {
	/** What fal charges, in words, for whoever picks a model. */
	price: string;
	/** The input fields the model takes here. One that could change the price unseen is left out. */
	fields: string[];
	/** The most a run with this input can cost, in US dollars. */
	maxCost: (input: Input) => number;
};

/** A model and its version that starts from images: the same price and fields, and the images. */
const pair = (
	[id, withImages]: [id: string, withImages: string],
	model: ManagedModel,
	imageFields: string[],
	maxCost = model.maxCost,
): Record<string, ManagedModel> => ({
	[id]: model,
	[withImages]: {
		...model,
		fields: [...model.fields, ...imageFields],
		maxCost,
	},
});

const IMAGE = ['prompt', 'seed', 'output_format', 'sync_mode'];
const SIZED = [...IMAGE, 'image_size', 'num_images', 'enable_safety_checker'];
const EXPANDED = [...SIZED, 'enable_prompt_expansion'];
const BANANA = [
	...IMAGE,
	'resolution',
	'num_images',
	'aspect_ratio',
	'system_prompt',
	'thinking_level',
	'safety_tolerance',
];
const FLUX = [
	'prompt',
	'output_format',
	'sync_mode',
	'resolution',
	'aspect_ratio',
	'safety_tolerance',
	'bounding_boxes',
	'enable_prompt_expansion',
];
const GPT_IMAGE = [
	'prompt',
	'output_format',
	'sync_mode',
	'image_size',
	'num_images',
	'enable_safety_checker',
	'quality',
	'reasoning_effort',
	'background',
	'output_compression',
];
const CLIP = ['prompt', 'duration', 'resolution', 'aspect_ratio'];
const VIDEO = [...CLIP, 'seed', 'enable_safety_checker'];
const VEO = [
	...VIDEO,
	'generate_audio',
	'negative_prompt',
	'auto_fix',
	'safety_tolerance',
];
const FRAMES = ['start_image_url', 'end_image_url'];
const FIRST_FRAME = ['image_url', 'end_image_url'];

const ELEVEN_V4 = [
	'text',
	'voice',
	'language_code',
	'stability',
	'similarity_boost',
	'apply_text_normalization',
	'timestamps',
	'seed',
	'output_format',
	'enable_safety_checker',
];

const GPT_IMAGE_MODEL: ManagedModel = {
	price: 'By tokens: about $0.03 an image at low, $0.05 at medium or high',
	fields: GPT_IMAGE,
	maxCost: gptImage,
};

/**
 * The models Corsair's key runs, the newest of each family fal has. Each run is
 * paid for by Corsair first, so a model is here only if its input says what it
 * can cost. Prices are fal's own, read 2027-01-01
 * (https://fal.ai/models/<id>/llms.txt).
 */
export const MANAGED_MODELS: Record<string, ManagedModel> = {
	// Images
	...pair(
		['google/nano-banana-3', 'google/nano-banana-3/edit'],
		{
			price: 'By tokens: about $0.06 an image at 1K, $0.12 at 2K, $0.16 at 4K',
			fields: [...BANANA, 'background'],
			maxCost: nanoBanana3,
		},
		['image_urls', 'mask_url'],
	),
	...pair(
		['fal-ai/nano-banana-2', 'fal-ai/nano-banana-2/edit'],
		{
			price: '$0.06 an image at 0.5K, $0.08 at 1K, $0.12 at 2K, $0.16 at 4K',
			fields: [...BANANA, 'enable_web_search', 'enable_image_search'],
			maxCost: nanoBanana2,
		},
		['image_urls'],
	),
	...pair(
		[
			'openai/gpt-image-2.6/sunburst/text-to-image',
			'openai/gpt-image-2.6/sunburst/edit',
		],
		GPT_IMAGE_MODEL,
		['image_urls', 'mask_url'],
		gptImageEdit,
	),
	...pair(
		[
			'openai/gpt-image-2.6/flare/text-to-image',
			'openai/gpt-image-2.6/flare/edit',
		],
		GPT_IMAGE_MODEL,
		['image_urls', 'mask_url'],
		gptImageEdit,
	),
	...pair(
		[
			'blackforestlabs/flux-3.1/text-to-image',
			'blackforestlabs/flux-3.1/edit-image',
		],
		{
			price: '$0.03 an image at 1k, $0.06 at 2k, $0.28 at 4k',
			fields: FLUX,
			maxCost: byResolution({ '1k': 0.03, '2k': 0.06, '4k': 0.28 }, '1k'),
		},
		['image_urls'],
	),
	...pair(
		[
			'blackforestlabs/flux-3.1/fast/text-to-image',
			'blackforestlabs/flux-3.1/fast/edit-image',
		],
		{
			price: '$0.015 an image at 1k, $0.04 at 2k, $0.11 at 4k',
			fields: FLUX,
			maxCost: byResolution({ '1k': 0.015, '2k': 0.04, '4k': 0.11 }, '1k'),
		},
		['image_urls'],
	),
	...pair(
		[
			'blackforestlabs/flux-3/klein/text-to-image',
			'blackforestlabs/flux-3/klein/edit-image',
		],
		{
			price: '$0.009 an image at 1K, $0.014 at 2K, $0.036 at 4K',
			fields: [...EXPANDED, 'bounding_boxes'],
			maxCost: fluxKlein,
		},
		['image_urls'],
	),
	...pair(
		['meta/muse-image-2', 'meta/muse-image-2/edit'],
		{
			price: '$0.01 an image',
			fields: [
				'prompt',
				'output_format',
				'sync_mode',
				'image_size',
				'aspect_ratio',
				'num_images',
			],
			maxCost: (input) => images(input, 10) * 0.01,
		},
		['image_urls'],
	),
	...pair(
		['bytedance/seedream/v5.5/text-to-image', 'bytedance/seedream/v5.5/edit'],
		{
			price:
				'$0.03 an image up to 1.5K, $0.0525 at 2K, $0.1185 at 4K; an edit adds $0.012 for each input image',
			fields: [...SIZED, 'background', 'watermark'],
			maxCost: (input) => images(input, 6) * seedreamTier(input),
		},
		['image_urls'],
		(input) =>
			images(input, 6) *
			(seedreamTier(input) + links(input, 'image_urls') * 0.012),
	),
	...pair(
		['alibaba/qwen-image-3.5/text-to-image', 'alibaba/qwen-image-3.5/edit'],
		{
			price:
				'$0.012 an image at 1K, $0.024 at 2K; an edit adds $0.008 for each input image',
			fields: [
				...EXPANDED,
				'background',
				'enable_thinking',
				'prompt_expansion_mode',
			],
			maxCost: (input) => qwenImage(input, 0.012),
		},
		['image_urls', 'consistent_edit'],
		(input) =>
			qwenImage(input, 0.024) +
			images(input, 6) * links(input, 'image_urls') * 0.008,
	),
	'ideogram/v4.6': {
		price:
			'$0.008 to $0.10 an image by quality ($0.06 at medium), double above 2K',
		fields: [...EXPANDED, 'quality', 'background'],
		maxCost: (input) =>
			images(input, 8) *
			((customPixels(input, ['auto', ...PRESETS]) ?? 0) > 4_194_304 ? 2 : 1) *
			choice(
				input,
				'quality',
				{ very_low: 0.008, low: 0.03, medium: 0.06, high: 0.1 },
				'medium',
			),
	},
	'bria/rmbg-3': {
		price: '$0.018 an image. Removes the background',
		fields: ['image_url', 'sync_mode'],
		maxCost: () => 0.018,
	},
	'fal-ai/seedvr/upscale/image': {
		price: "$0.001 a megapixel. Needs upscale_mode: 'target'",
		fields: [
			'image_url',
			'upscale_mode',
			'target_resolution',
			'noise_scale',
			'seed',
			'output_format',
			'sync_mode',
			'enable_safety_checker',
		],
		// By factor, which fal takes when not told, the cost depends on the size of
		// an image nobody has read yet.
		maxCost: (input) =>
			choice(input, 'upscale_mode', { target: 0.05 }, 'factor'),
	},

	// Video
	...pair(
		['kling/v4.5-preview/text-to-video', 'kling/v4.5-preview/image-to-video'],
		{
			price: '$0.066 a second at 480p, $0.246 at 1080p (the default)',
			fields: [...CLIP, 'enable_safety_checker'],
			maxCost: KLING_45,
		},
		FRAMES,
	),
	...pair(
		['kling/v4/text-to-video', 'kling/v4/image-to-video'],
		{
			price:
				'$0.157 a second at 720p, $0.235 at 1080p (the default), $0.549 at 4k',
			fields: CLIP,
			maxCost: KLING_4,
		},
		FRAMES,
	),
	...pair(
		['meta/muse-video-2/text-to-video', 'meta/muse-video-2/image-to-video'],
		{
			price: '$0.08 a second',
			fields: CLIP,
			maxCost: MUSE_VIDEO,
		},
		['image_url'],
	),
	...pair(
		[
			'google/gemini-omni-flash/v1.2/text-to-video',
			'google/gemini-omni-flash/v1.2/image-to-video',
		],
		{
			price:
				'$0.027 a second at 360p, $0.082 at 720p, $0.123 at 1080p, $0.246 at 4k',
			fields: CLIP,
			maxCost: omniFlash,
		},
		FIRST_FRAME,
	),
	...pair(
		['fal-ai/veo3.1/lite', 'fal-ai/veo3.1/lite/image-to-video'],
		{
			price: '$0.05 a second at 720p, $0.08 at 1080p; less without audio',
			fields: VEO,
			maxCost: VEO_LITE,
		},
		['image_url'],
	),
	...pair(
		['fal-ai/veo3.1/fast', 'fal-ai/veo3.1/fast/image-to-video'],
		{
			price: '$0.15 a second, $0.35 at 4k; $0.05 a second less without audio',
			fields: VEO,
			maxCost: VEO_FAST,
		},
		['image_url'],
	),
	...pair(
		[
			'bytedance/seedance-2.6/flash/text-to-video',
			'bytedance/seedance-2.6/flash/image-to-video',
		],
		{
			price: 'By tokens: about $0.20 a second at 720p, $0.41 at 1080p',
			fields: [
				...CLIP,
				'generate_audio',
				'codec',
				'bitrate_mode',
				'output_format',
				'return_last_frame',
			],
			maxCost: SEEDANCE,
		},
		FIRST_FRAME,
	),
	...pair(
		[
			'minimax/h3-max-turbo/text-to-video',
			'minimax/h3-max-turbo/image-to-video',
		],
		{
			price: '$0.025 a second at 480P, $0.04 at 768P, $0.08 at 1080P',
			fields: [...VIDEO, 'generate_audio', 'prompt_expansion_mode'],
			maxCost: HAILUO,
		},
		FIRST_FRAME,
	),
	...pair(
		['alibaba/happy-wan/text-to-video', 'alibaba/happy-wan/image-to-video'],
		{
			price:
				'$0.05 a second at 480p, $0.10 at 720p, $0.20 at 1080p (the default)',
			fields: [...VIDEO, 'audio'],
			maxCost: HAPPY_WAN,
		},
		FRAMES,
	),

	// Speech and music
	'microsoft/mai-voice-2.1/flash/text-to-speech': {
		price: '$0.015 for 1,000 characters',
		fields: [
			'text',
			'voice',
			'style',
			'output_format',
			'enable_safety_checker',
		],
		// Bytes, since some scripts count a character as two.
		maxCost: (input) =>
			(Buffer.byteLength(String(input.text ?? '')) / 1000) * 0.015,
	},
	'xai/tts/v1': {
		price:
			'$0.015 for 1,000 characters. Speaks 16 languages: Arabic, Bengali, Chinese, English, French, German, Hindi, Indonesian, Italian, Japanese, Korean, Portuguese, Russian, Spanish, Turkish and Vietnamese',
		fields: [
			'text',
			'voice',
			'language',
			'output_format',
			'enable_safety_checker',
		],
		maxCost: (input) => characters(input, 'text') * 0.000015,
	},
	'google/gemini-3.8-flash-lite-tts': {
		price:
			'$0.03 for 1,000 characters. Takes the language from the text, such as Bengali, and style_instructions for the delivery',
		fields: ['prompt', 'voice', 'style_instructions', 'enable_safety_checker'],
		maxCost: (input) => characters(input, 'prompt') * 0.00003,
	},
	'elevenlabs/tts/eleven-v4': {
		price:
			'$0.08 for 1,000 characters. Takes audio tags such as [whispering]. language_code sets the language, such as bn for Bengali',
		fields: ELEVEN_V4,
		maxCost: (input) => characters(input, 'text') * 0.00008,
	},
	'elevenlabs/tts/eleven-v4-turbo': {
		price:
			'$0.04 for 1,000 characters. Takes audio tags such as [whispering]. language_code sets the language, such as bn for Bengali',
		fields: ELEVEN_V4,
		maxCost: (input) => characters(input, 'text') * 0.00004,
	},
	'fal-ai/elevenlabs/text-to-dialogue/eleven-v3': {
		price:
			'$0.10 for 1,000 characters. Several voices in one file: inputs is a list of { text, voice }',
		fields: [
			'inputs',
			'stability',
			'use_speaker_boost',
			'language_code',
			'seed',
			'enable_safety_checker',
		],
		// The names and voices around the texts make this a little more than the bill.
		maxCost: (input) => JSON.stringify(input.inputs ?? []).length * 0.0001,
	},
	'elevenlabs/sound-effects/v3': {
		price: '$0.002 a second, 30 seconds unless you pass duration_seconds',
		fields: [
			'text',
			'duration_seconds',
			'loop',
			'prompt_influence',
			'output_format',
			'enable_safety_checker',
		],
		maxCost: (input) => amount(input, 'duration_seconds', 30, 30, 0.5) * 0.002,
	},
	'elevenlabs/music/v2.5': {
		price:
			'$0.60 for each minute or part of one. Pass music_length_ms, and maxCostCents 60 for the first minute',
		fields: [
			'prompt',
			'music_length_ms',
			'force_instrumental',
			'output_format',
			'enable_safety_checker',
		],
		maxCost: (input) =>
			Math.ceil(amount(input, 'music_length_ms', 600_000) / 60_000) * 0.6,
	},
	'google/lyria-4': {
		price: '$0.10 a track',
		fields: ['prompt', 'output_format', 'enable_safety_checker'],
		maxCost: () => 0.1,
	},
	'minimax/music-3': {
		price: '$0.002 a second. A song from your own lyrics',
		fields: [
			'prompt',
			'lyrics',
			'duration',
			'seed',
			'guidance_scale',
			'num_inference_steps',
			'enable_safety_checker',
		],
		maxCost: (input) => amount(input, 'duration', 300, 60) * 0.002,
	},
	'fal-ai/stable-audio-3/medium/text-to-audio': {
		price: '$0.038 a track or sound effect',
		fields: [
			...IMAGE,
			'duration',
			'negative_prompt',
			'num_inference_steps',
			'guidance_scale',
			'bitrate',
			'enable_safety_checker',
		],
		maxCost: () => 0.0376,
	},
};

export const MANAGED_MODEL_IDS = Object.keys(MANAGED_MODELS);
