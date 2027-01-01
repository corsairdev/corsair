import type { FalContext } from '.';
import { FalAPIError } from './client';
import type { QueueSubmitInput } from './endpoints/types';
import { DEFAULT_MAX_COST_CENTS, MAX_COST_CENTS } from './limits';

export const isManaged = (ctx: Pick<FalContext, 'options'>): boolean =>
	ctx.options?.authType === 'managed_pricing';

const refuse = (message: string): never => {
	throw new FalAPIError(`fal: ${message}`, 400);
};

/**
 * Refuses what can't be offered on Corsair's shared fal account: its requests,
 * usage and balance are every customer's together.
 */
export function ownKeyOnly(
	ctx: Pick<FalContext, 'options'>,
	what: string,
): void {
	if (isManaged(ctx))
		refuse(
			`${what} needs your own fal key. Corsair's key runs models and follows their runs.`,
		);
}

/**
 * On Corsair's key a run is named by its responseUrl alone, the value Corsair
 * checked against the caller's own runs. An endpointId and requestId beside it
 * would be read instead, and could be someone else's.
 */
export function checkManagedRef(
	ctx: Pick<FalContext, 'options'>,
	ref: { endpointId?: string; requestId?: string; responseUrl?: string },
): void {
	if (!isManaged(ctx)) return;
	if (!ref.responseUrl || ref.endpointId || ref.requestId)
		refuse(
			"on Corsair's key, pass only the responseUrl that models.run or queue.submit returned.",
		);
}

// unknown: a model's input fields, checked one by one below.
type Input = Record<string, unknown>;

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

/** A number, or one written as text ("5", "8s"), from 1 to `max`. */
function amount(
	input: Input,
	field: string,
	max: number,
	fallback: number,
): number {
	const value = input[field] ?? fallback;
	const n =
		typeof value === 'string' && /^\d+(\.\d+)?s?$/.test(value)
			? Number.parseFloat(value)
			: value;
	if (typeof n !== 'number' || !(n >= 1 && n <= max))
		return refuse(`on Corsair's key, ${field} is a number from 1 to ${max}.`);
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

const megapixels = (input: Input) =>
	Math.ceil((customPixels(input) ?? 1_000_000) / 1_000_000);

const sound = (input: Input, on: number, off: number) =>
	input.generate_audio === false ? off : on;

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

// Nano Banana 3 is billed by tokens. Measured 2027-01-01: $0.057 at 1K, $0.115
// at 2K with high thinking, $0.153 at 4K. A character is at most one token.
const nanoBanana3 = (input: Input) =>
	images(input) *
		choice(input, 'resolution', { '1K': 0.1, '2K': 0.15, '4K': 0.22 }, '1K') +
	(String(input.prompt ?? '').length +
		String(input.system_prompt ?? '').length) *
		0.000002 +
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

const hailuo = (input: Input) =>
	amount(input, 'duration', 15, 5) *
	choice(
		input,
		'resolution',
		{ '480P': 0.025, '768P': 0.04, '1080P': 0.08 },
		'768P',
	);

const happyWan = (input: Input) =>
	amount(input, 'duration', 45, 5) *
	choice(
		input,
		'resolution',
		{ '480p': 0.05, '720p': 0.1, '1080p': 0.2 },
		'1080p',
	);

const veoLite = (input: Input) =>
	amount(input, 'duration', 8, 8) *
	choice(
		input,
		'resolution',
		{ '720p': sound(input, 0.05, 0.03), '1080p': sound(input, 0.08, 0.05) },
		'720p',
	);

const veoFast = (input: Input) =>
	amount(input, 'duration', 8, 8) *
	choice(
		input,
		'resolution',
		{
			'720p': sound(input, 0.15, 0.1),
			'1080p': sound(input, 0.15, 0.1),
			'4k': sound(input, 0.35, 0.3),
		},
		'720p',
	);

const kling = (input: Input) =>
	amount(input, 'duration', 15, 5) * sound(input, 0.126, 0.084);

type ManagedModel = {
	/** What fal charges, in words, for whoever picks a model. */
	price: string;
	/** The input fields the model takes here. One that could change the price unseen is left out. */
	fields: string[];
	/** The most a run with this input can cost, in US dollars. */
	maxCost: (input: Input) => number;
};

const IMAGE = ['prompt', 'seed', 'output_format', 'sync_mode'];
const SIZED = [...IMAGE, 'image_size', 'num_images', 'enable_safety_checker'];
const FAST_IMAGE = [...SIZED, 'num_inference_steps', 'acceleration'];
const SEEDREAM = [...SIZED, 'background', 'watermark'];
const BANANA = [
	...IMAGE,
	'resolution',
	'num_images',
	'aspect_ratio',
	'system_prompt',
	'thinking_level',
	'safety_tolerance',
];
const BANANA_2 = [...BANANA, 'enable_web_search', 'enable_image_search'];
const VIDEO = [
	'prompt',
	'seed',
	'duration',
	'resolution',
	'aspect_ratio',
	'enable_safety_checker',
];
const HAILUO = [...VIDEO, 'generate_audio', 'prompt_expansion_mode'];
const VEO = [
	...VIDEO,
	'generate_audio',
	'negative_prompt',
	'auto_fix',
	'safety_tolerance',
];
const KLING = [...VIDEO, 'generate_audio', 'negative_prompt', 'cfg_scale'];

const NANO_BANANA_3 =
	'By tokens: about $0.06 an image at 1K, $0.12 at 2K, $0.16 at 4K';
const NANO_BANANA_2 =
	'$0.06 an image at 0.5K, $0.08 at 1K, $0.12 at 2K, $0.16 at 4K';
const SEEDREAM_PRICE =
	'$0.03 an image up to 1.5K, $0.0525 at 2K, $0.1185 at 4K';
const HAILUO_PRICE = '$0.025 a second at 480P, $0.04 at 768P, $0.08 at 1080P';
const HAPPY_WAN_PRICE =
	'$0.05 a second at 480p, $0.10 at 720p, $0.20 at 1080p (the default)';
const VEO_LITE_PRICE =
	'$0.05 a second at 720p, $0.08 at 1080p; less without audio';
const VEO_FAST_PRICE =
	'$0.15 a second, $0.35 at 4k; $0.05 a second less without audio';
const KLING_PRICE = '$0.126 a second, $0.084 without audio';

/**
 * The models Corsair's key runs. Each run is paid for by Corsair first, so a
 * model is here only if its input says what it can cost. Prices are fal's own,
 * read 2027-01-01 (https://fal.ai/models/<id>/llms.txt).
 */
export const MANAGED_MODELS: Record<string, ManagedModel> = {
	'google/nano-banana-3': {
		price: NANO_BANANA_3,
		fields: [...BANANA, 'background'],
		maxCost: nanoBanana3,
	},
	'google/nano-banana-3/edit': {
		price: NANO_BANANA_3,
		fields: [...BANANA, 'background', 'image_urls', 'mask_url'],
		maxCost: nanoBanana3,
	},
	'fal-ai/nano-banana-2': {
		price: NANO_BANANA_2,
		fields: BANANA_2,
		maxCost: nanoBanana2,
	},
	'fal-ai/nano-banana-2/edit': {
		price: NANO_BANANA_2,
		fields: [...BANANA_2, 'image_urls'],
		maxCost: nanoBanana2,
	},
	'fal-ai/flux/schnell': {
		price: '$0.003 a megapixel',
		fields: [...FAST_IMAGE, 'guidance_scale'],
		maxCost: (input) => images(input) * megapixels(input) * 0.003,
	},
	'fal-ai/z-image/turbo': {
		price: '$0.005 a megapixel',
		fields: FAST_IMAGE,
		maxCost: (input) => images(input) * megapixels(input) * 0.005,
	},
	'fal-ai/flux-2-pro': {
		price: '$0.03 for the first megapixel, $0.015 for each one after',
		fields: [
			...IMAGE,
			'image_size',
			'enable_safety_checker',
			'safety_tolerance',
		],
		maxCost: (input) => 0.03 + (megapixels(input) - 1) * 0.015,
	},
	'bytedance/seedream/v5.5/text-to-image': {
		price: SEEDREAM_PRICE,
		fields: SEEDREAM,
		maxCost: (input) => images(input, 6) * seedreamTier(input),
	},
	'bytedance/seedream/v5.5/edit': {
		price: `${SEEDREAM_PRICE}, plus $0.012 for each input image`,
		fields: [...SEEDREAM, 'image_urls'],
		maxCost: (input) =>
			images(input, 6) *
			(seedreamTier(input) + links(input, 'image_urls') * 0.012),
	},
	'ideogram/v4.6': {
		price:
			'$0.008 to $0.10 an image by quality ($0.06 at medium), double above 2K',
		fields: [...SIZED, 'quality', 'background', 'enable_prompt_expansion'],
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
	'fal-ai/bria/background/remove': {
		price: '$0.018 an image, $0.03 with a prompt',
		fields: ['image_url', 'prompt', 'sync_mode'],
		maxCost: (input) => (input.prompt ? 0.03 : 0.018),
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
	'minimax/h3-max-turbo/text-to-video': {
		price: HAILUO_PRICE,
		fields: HAILUO,
		maxCost: hailuo,
	},
	'minimax/h3-max-turbo/image-to-video': {
		price: HAILUO_PRICE,
		fields: [...HAILUO, 'image_url', 'end_image_url'],
		maxCost: hailuo,
	},
	'alibaba/happy-wan/text-to-video': {
		price: HAPPY_WAN_PRICE,
		fields: [...VIDEO, 'audio'],
		maxCost: happyWan,
	},
	'alibaba/happy-wan/image-to-video': {
		price: HAPPY_WAN_PRICE,
		fields: [...VIDEO, 'audio', 'start_image_url', 'end_image_url'],
		maxCost: happyWan,
	},
	'fal-ai/veo3.1/lite': {
		price: VEO_LITE_PRICE,
		fields: VEO,
		maxCost: veoLite,
	},
	'fal-ai/veo3.1/lite/image-to-video': {
		price: VEO_LITE_PRICE,
		fields: [...VEO, 'image_url'],
		maxCost: veoLite,
	},
	'fal-ai/veo3.1/fast': {
		price: VEO_FAST_PRICE,
		fields: VEO,
		maxCost: veoFast,
	},
	'fal-ai/veo3.1/fast/image-to-video': {
		price: VEO_FAST_PRICE,
		fields: [...VEO, 'image_url'],
		maxCost: veoFast,
	},
	'fal-ai/kling-video/v3/standard/text-to-video': {
		price: KLING_PRICE,
		fields: KLING,
		maxCost: kling,
	},
	'fal-ai/kling-video/v3/standard/image-to-video': {
		price: KLING_PRICE,
		fields: [...KLING, 'start_image_url', 'end_image_url'],
		maxCost: kling,
	},
	'fal-ai/minimax/speech-2.8-turbo': {
		price: '$0.06 for 1,000 characters',
		fields: [
			'prompt',
			'voice_setting',
			'audio_setting',
			'language_boost',
			'pronunciation_dict',
			'normalization_setting',
			'voice_modify',
			'output_format',
			'enable_safety_checker',
		],
		// Bytes, since some scripts count a character as two.
		maxCost: (input) =>
			(Buffer.byteLength(String(input.prompt ?? '')) / 1000) * 0.06,
	},
	'fal-ai/stable-audio-25/text-to-audio': {
		price: '$0.20 a track',
		fields: [
			...IMAGE,
			'seconds_total',
			'num_inference_steps',
			'guidance_scale',
			'enable_safety_checker',
		],
		maxCost: () => 0.2,
	},
};

export const MANAGED_MODEL_IDS = Object.keys(MANAGED_MODELS);

/**
 * Lets a run start on Corsair's key only if it is known to cost no more than
 * `maxCostCents`, the credits Corsair holds for it. What fal really charges is
 * settled afterwards, so an estimate above it costs the caller nothing.
 */
export function checkManagedRun(
	ctx: Pick<FalContext, 'options'>,
	run: QueueSubmitInput,
): void {
	if (!isManaged(ctx)) return;
	// fal would sign a delivery for Corsair's account, which the caller can't check.
	if (run.webhookUrl) ownKeyOnly(ctx, 'webhookUrl');
	if (run.hint) ownKeyOnly(ctx, 'hint');

	const id = run.endpointId.trim().replace(/^\/+|\/+$/g, '');
	const model = Object.hasOwn(MANAGED_MODELS, id)
		? MANAGED_MODELS[id]
		: undefined;
	if (!model)
		return refuse(
			"this model needs your own fal key. models.search lists the ones Corsair's key runs, with what each costs.",
		);

	// unknown: each model has its own fields.
	const input: Input = run.input;
	// null can mean "you choose", which for a video's length has no price.
	const empty = Object.keys(input).filter((field) => input[field] === null);
	if (empty.length)
		refuse(
			`on Corsair's key, leave out ${empty.join(', ')} instead of passing null.`,
		);
	const extra = Object.keys(input).filter(
		(field) => input[field] !== undefined && !model.fields.includes(field),
	);
	if (extra.length)
		refuse(
			`on Corsair's key, this model doesn't take ${extra.join(', ')}. It takes ${model.fields.join(', ')}.`,
		);
	// fal reads "false" and 0 as false too, so only true passes.
	if ((input.enable_safety_checker ?? true) !== true)
		refuse("the safety checker stays on with Corsair's key.");
	if (input.safety_tolerance != null && !(Number(input.safety_tolerance) <= 4))
		refuse("safety_tolerance is at most 4 on Corsair's key.");

	const cents = Math.ceil(Number((model.maxCost(input) * 100).toFixed(6)));
	if (cents > MAX_COST_CENTS)
		refuse(
			`this run can cost up to $${(cents / 100).toFixed(2)}, and Corsair's key runs up to $${MAX_COST_CENTS / 100}. Make it shorter or smaller, or use your own fal key. Nothing ran.`,
		);
	const limit = run.maxCostCents ?? DEFAULT_MAX_COST_CENTS;
	if (cents > limit)
		refuse(
			`this run can cost up to ${cents} cents and maxCostCents is ${limit}. Pass maxCostCents: ${cents} to run it. Nothing ran.`,
		);
}
