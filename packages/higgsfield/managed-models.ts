/** A video Higgsfield prices by the second of output, where its estimate quotes the rates and not the run's price. */
export type PerSecond = {
	/** The input fields that choose the rate. Their values, joined by "/", are the keys of `rates`. */
	by: ('resolution' | 'mode' | 'sound')[];
	/** US dollars a second. */
	rates: Record<string, string>;
	/** Every rate in the estimate's sentence with its label, as quotedRates reads it. Another list means another price. */
	quoted: string;
	/** Sent when the caller leaves them out, so the run is the one that was priced. From Higgsfield's model list. */
	defaults: { duration: number } & Partial<
		Record<'resolution' | 'mode' | 'sound', string>
	>;
};

export type ManagedModel = {
	/** What a run costs, in words, for whoever picks a model. */
	price: string;
	perSecond?: PerSecond;
};

/**
 * The input fields taken on Corsair's key. Left out are a source video, multiple shots and HDR, which change the price
 * in ways the input doesn't show, and drafts and trained references, which belong to one Higgsfield account.
 */
export const MANAGED_FIELDS: readonly string[] = [
	'prompt',
	'negative_prompt',
	'enhance_prompt',
	'prompt_extend',
	'prompt_extend_mode',
	'prompt_optimizer',
	'enable_thinking',
	'image_url',
	'image_urls',
	'end_image_url',
	'last_image_url',
	'first_frame_url',
	'last_frame_url',
	'image_weight',
	'audio_url',
	'audio_urls',
	'generate_audio',
	'sound',
	'duration',
	'resolution',
	'aspect_ratio',
	'mode',
	'quality',
	'rendering_speed',
	'fps',
	'bitrate_mode',
	'output_format',
	'camera_movement',
	'cfg_scale',
	'seed',
	'batch_size',
	'series_amount',
	'style_id',
	'style_strength',
	'colors',
	'background_color',
	'aigc_watermark',
];

const models = (
	prefix: string,
	names: string[],
	model: ManagedModel,
): Record<string, ManagedModel> =>
	Object.fromEntries(names.map((name) => [`${prefix}/${name}`, model]));

/** Models whose estimate is the run's price, whatever the input. */
const priced = (prefix: string, names: string[], price: string) =>
	models(prefix, names, { price });

/**
 * The rates in an estimate's sentence and what each is for, in order: "720p: $0.1257; 4K: $0.549" is
 * "720p 0.1257 4k 0.549". Wording can change without changing it. A rate, or what it is for, can't.
 */
export const quotedRates = (sentence: string) =>
	(
		sentence.match(
			/\d{3,4}p|\b\dk\b|\b(?:sound|mode)=\w+|\bHDR\b|\d+\.\d+/gi,
		) ?? []
	)
		.join(' ')
		.toLowerCase();

function bySecond(
	prefix: string,
	names: string[],
	by: PerSecond['by'],
	rates: PerSecond['rates'],
	defaults: PerSecond['defaults'],
	quoted = Object.entries(rates).flat().join(' '),
) {
	const price = Object.entries(rates)
		.map(([key, rate]) => {
			const values = key.split('/');
			const at = by.map((field, i) =>
				field === 'resolution' ? values[i] : `${field} ${values[i]}`,
			);
			return `$${rate}${at.length ? ` at ${at.join(', ')}` : ''}`;
		})
		.join('; ');
	return models(prefix, names, {
		price: `US dollars a second of video: ${price}.`,
		perSecond: { by, rates, defaults, quoted },
	});
}

const TEXT_AND_IMAGE = ['text-to-video', 'image-to-video'];
const ALL_INPUTS = [...TEXT_AND_IMAGE, 'reference-to-video'];
const IMAGE_AND_EDIT = ['text-to-image', 'edit'];
const KLING_O3 = {
	'std/off': '0.0683',
	'std/on': '0.0911',
	'pro/off': '0.0860',
	'pro/on': '0.1075',
};
const KLING_O3_QUOTED =
	'720p mode=std 0.0683 0.0911 1080p mode=pro 0.0860 0.1075 sound=off sound=on';

/**
 * What Corsair's key runs: every model that makes an image or a video from text, images or audio, at a price known
 * before it starts. Read from Higgsfield's estimates on 2027-01-01. Eleven models were also run that day, and each was
 * charged its estimate to within a tenth of a cent.
 */
export const MANAGED_MODELS: Record<string, ManagedModel> = {
	// Images
	...priced(
		'higgsfield-ai/soul/v2',
		['standard', 'image-to-image'],
		'From $0.004 an image.',
	),
	...priced('higgsfield-ai/soul', ['standard'], 'From $0.094 an image.'),
	...priced('z-image', ['turbo'], '$0.015 an image, $0.03 with prompt_extend.'),
	...priced(
		'alibaba/qwen-image-3',
		IMAGE_AND_EDIT,
		'$0.04 an image at 1k, $0.075 at 2k.',
	),
	...priced(
		'bytedance/seedream/v5.0/pro',
		IMAGE_AND_EDIT,
		'$0.054 an image at 1k, $0.108 at 2k.',
	),
	...priced(
		'ideogram',
		['v4.0'],
		'$0.03 an image at TURBO, $0.06 at DEFAULT, $0.10 at QUALITY.',
	),
	...priced(
		'kling-image/v4.0',
		[...IMAGE_AND_EDIT, 'text-to-image/series', 'edit/series'],
		'$0.063 an image at 2k, $0.094 at 4k, $0.157 at 8k.',
	),
	...priced('meta/muse-image-2.0', IMAGE_AND_EDIT, '$0.02 an image.'),
	...priced(
		'recraft/v4.1',
		['text-to-image', 'utility/text-to-image'],
		'$0.035 an image.',
	),
	...priced(
		'recraft/v4.1',
		['pro/text-to-image', 'utility/pro/text-to-image'],
		'$0.21 an image.',
	),
	...priced(
		'xai',
		['grok-imagine-image-2.0'],
		'From $0.04 an image, and $0.01 for each input image.',
	),

	// Videos whose estimate is the price of the run
	...priced(
		'alibaba/happy-horse',
		ALL_INPUTS,
		'$0.14 a second at 720p, $0.28 at 1080p.',
	),
	...priced(
		'alibaba/happy-horse/v1.1',
		ALL_INPUTS,
		'$0.14 a second at 720p, $0.18 at 1080p.',
	),
	...priced('kling-video/v4.0-flash', TEXT_AND_IMAGE, '$0.094 a second.'),
	...priced(
		'lightricks/ltx-2.5',
		['text-to-video/fast', 'image-to-video/fast'],
		'From $0.09 a second.',
	),
	...priced(
		'lightricks/ltx-2.5',
		['text-to-video/pro', 'image-to-video/pro'],
		'From $0.12 a second.',
	),
	...priced(
		'meta/muse-video-2.0',
		['text-to-video', 'reference-to-video'],
		'$0.08 a second.',
	),
	...priced(
		'minimax/h3-lite',
		TEXT_AND_IMAGE,
		'$0.025 a second at 480P, $0.04 at 768P.',
	),
	...priced(
		'minimax/h3-highspeed',
		TEXT_AND_IMAGE,
		'$0.04 a second at 480P, $0.06 at 768P.',
	),
	...priced(
		'minimax/hailuo-2.3/standard',
		TEXT_AND_IMAGE,
		'$0.28 for 6 seconds, $0.56 for 10.',
	),
	...priced('sand/magi-2', ['text-to-video'], 'From $0.04 a second.'),
	...priced(
		'xai/grok-imagine-video/v1.5',
		['reference-to-video'],
		'From $0.08 a second.',
	),

	// Videos whose estimate is a rate
	...bySecond(
		'alibaba/wan-3.0',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '480p': '0.0375', '720p': '0.0750', '1080p': '0.1500' },
		{ duration: 5, resolution: '1080p' },
	),
	...bySecond(
		'alibaba/wan-3.0',
		['reference-to-video'],
		['resolution'],
		{ '480p': '0.0375', '720p': '0.0750', '1080p': '0.1500' },
		{ duration: 5, resolution: '1080p' },
		'480p 0.0375 720p 0.0750 1080p 0.1500 480p 0.0747 720p 0.1493 1080p 0.3011',
	),
	...bySecond(
		'alibaba/wan-3.0-prime',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '480p': '0.0510', '720p': '0.1050', '1080p': '0.2100' },
		{ duration: 5, resolution: '1080p' },
	),
	...bySecond(
		'alibaba/wan-3.0-prime',
		['reference-to-video'],
		['resolution'],
		{ '480p': '0.0510', '720p': '0.1050', '1080p': '0.2100' },
		{ duration: 5, resolution: '1080p' },
		'480p 0.0510 720p 0.1050 1080p 0.2100 480p 0.1013 720p 0.2084 1080p 0.4341',
	),
	...bySecond(
		'alibaba/happy-wan',
		ALL_INPUTS,
		['resolution'],
		{ '480p': '0.05', '720p': '0.10', '1080p': '0.20' },
		{ duration: 5, resolution: '1080p' },
	),
	...bySecond(
		'alibaba/happy-wan-prime',
		ALL_INPUTS,
		['resolution'],
		{ '480p': '0.068', '720p': '0.14', '1080p': '0.28', '4k': '0.459' },
		{ duration: 5, resolution: '1080p' },
		'480p 720p 1080p 0.0408 0.084 0.168 0.068 0.14 0.28 4k 0.279 0.459 0.531 hdr',
	),
	...bySecond(
		'bytedance/seedance-2.0',
		TEXT_AND_IMAGE,
		['resolution'],
		{
			'480p': '0.0804',
			'720p': '0.1735',
			'1080p': '0.4293',
			'4k': '0.8907',
		},
		{ duration: 5, resolution: '720p' },
	),
	...bySecond(
		'bytedance/seedance-2.0',
		['reference-to-video'],
		['resolution'],
		{
			'480p': '0.0804',
			'720p': '0.1735',
			'1080p': '0.4293',
			'4k': '0.8907',
		},
		{ duration: 5, resolution: '720p' },
		'480p 0.0804 720p 0.1735 1080p 0.4293 4k 0.8907 480p 0.0991 720p 0.2128 1080p 0.5183 4k 1.0669',
	),
	...bySecond(
		'bytedance/seedance-2.5',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '480p': '0.1177', '720p': '0.2647', '1080p': '0.6518' },
		{ duration: 5, resolution: '720p' },
		'480p 0.1177 720p 0.2647 1080p 0.6518 4k 1.1052',
	),
	...bySecond(
		'bytedance/seedance-2.5',
		['reference-to-video'],
		['resolution'],
		{ '480p': '0.1177', '720p': '0.2647', '1080p': '0.6518' },
		{ duration: 5, resolution: '720p' },
		'480p 0.1177 720p 0.2647 1080p 0.6518 4k 1.1052 480p 0.1387 720p 0.3264 1080p 0.7858 4k 1.2309',
	),
	...bySecond(
		'bytedance/seedance-2.6',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '720p': '0.2647', '1080p': '0.6518' },
		{ duration: 5, resolution: '720p' },
		'720p 0.2647 1080p 0.6518 4k 1.1052',
	),
	...bySecond(
		'bytedance/seedance-2.6',
		['reference-to-video'],
		['resolution'],
		{ '720p': '0.2647', '1080p': '0.6518' },
		{ duration: 5, resolution: '720p' },
		'720p 0.2647 1080p 0.6518 4k 1.1052 720p 0.3264 1080p 0.7858 4k 1.2309',
	),
	...bySecond(
		'bytedance/seedance-2.6/flash',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '720p': '0.12', '1080p': '0.24' },
		{ duration: 5, resolution: '720p' },
	),
	...bySecond(
		'bytedance/seedance-2.6/flash',
		['reference-to-video'],
		['resolution'],
		{ '720p': '0.12', '1080p': '0.24' },
		{ duration: 5, resolution: '720p' },
		'720p 0.12 1080p 0.24 720p 0.12 1080p 0.24',
	),
	...bySecond(
		'kling-video/v4.5-preview',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '1080p': '0.197' },
		{ duration: 10, resolution: '1080p' },
		'480p 0.049 1080p 0.197 480p 0.049 0.197 1080p 0.197',
	),
	...bySecond(
		'kling-video/v4.0',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '720p': '0.1257', '1080p': '0.1879', '4k': '0.549' },
		{ duration: 10, resolution: '1080p' },
		'720p 0.1257 1080p 0.1879 4k 0.549 hdr 0.047 1080p 0.078 4k',
	),
	...bySecond(
		'kling-video/v4.0',
		['reference-to-video'],
		['resolution'],
		{ '720p': '0.1257', '1080p': '0.1879', '4k': '0.549' },
		{ duration: 10, resolution: '1080p' },
		'720p 0.1257 0.1544 1080p 0.1879 0.2336 4k 0.549 0.329 hdr 0.047 1080p 0.078 4k',
	),
	...bySecond(
		'kling-video/v4.0-flash',
		['reference-to-video'],
		[],
		{ '': '0.094' },
		{ duration: 10 },
		'720p 0.094 0.063',
	),
	...bySecond(
		'kling-video/v3.0/std',
		TEXT_AND_IMAGE,
		['sound'],
		{ off: '0.0714', on: '0.1071' },
		{ duration: 5, sound: 'on' },
		'720p sound=off 0.0714 sound=on 0.1071',
	),
	...bySecond(
		'kling-video/v3.0/pro',
		TEXT_AND_IMAGE,
		['sound'],
		{ off: '0.0962', on: '0.1443' },
		{ duration: 5, sound: 'on' },
		'1080p sound=off 0.0962 sound=on 0.1443',
	),
	...bySecond(
		'kling-video/v3.0/4k',
		TEXT_AND_IMAGE,
		[],
		{ '': '0.3151' },
		{ duration: 5 },
		'4k 0.3151',
	),
	...bySecond(
		'kling-video/v3.0-turbo',
		TEXT_AND_IMAGE,
		['resolution'],
		{ '720p': '0.0839', '1080p': '0.1049' },
		{ duration: 5, resolution: '720p' },
	),
	...bySecond(
		'kling-video/o3',
		['first-last-frame'],
		['mode', 'sound'],
		KLING_O3,
		{ duration: 5, mode: 'pro', sound: 'off' },
		KLING_O3_QUOTED,
	),
	...bySecond(
		'kling-video/o3',
		['image-reference'],
		['mode', 'sound'],
		KLING_O3,
		{ duration: 5, mode: 'std', sound: 'off' },
		KLING_O3_QUOTED,
	),
	...bySecond(
		'kling-video/omni',
		['first-last-frame', 'image-reference'],
		['mode'],
		{ std: '0.0632', pro: '0.0837' },
		{ duration: 5, mode: 'pro' },
		'720p 0.0632 1080p 0.0837',
	),
	...bySecond(
		'kling-video/v2.6/pro',
		TEXT_AND_IMAGE,
		['sound'],
		{ off: '0.0666', on: '0.1332' },
		{ duration: 5, sound: 'on' },
		'1080p sound=off 0.0666 sound=on 0.1332',
	),
	...bySecond(
		'kling-video/v2.5-turbo/pro',
		TEXT_AND_IMAGE,
		[],
		{ '': '0.0525' },
		{ duration: 5 },
		'1080p 0.0525',
	),
	...bySecond(
		'kling-video/v2.5-turbo/standard',
		['image-to-video'],
		[],
		{ '': '0.0315' },
		{ duration: 5 },
		'720p 0.0315',
	),
	...bySecond(
		'pixverse/v7',
		TEXT_AND_IMAGE,
		['resolution'],
		{
			'480p': '0.078125',
			'720p': '0.15625',
			'1080p': '0.296875',
			'2K': '0.53125',
		},
		{ duration: 5, resolution: '720p' },
		'0.078125 480p 0.15625 720p 0.296875 1080p 0.53125 2k 720p 0.78125',
	),
	...bySecond(
		'wan/v2.7',
		ALL_INPUTS,
		['resolution'],
		{ '720p': '0.0750', '1080p': '0.1125' },
		{ duration: 5, resolution: '720p' },
	),
	...bySecond(
		'wan/v2.6',
		['text-to-video'],
		['resolution'],
		{ '720p': '0.0752', '1080p': '0.1129' },
		{ duration: 5, resolution: '720p' },
	),
	...bySecond(
		'wan/v2.6',
		['image-to-video'],
		['resolution'],
		{ '480p': '0.0752', '720p': '0.0752', '1080p': '0.1129' },
		{ duration: 5, resolution: '720p' },
	),
};

/** The model at this path if Corsair's key runs it. */
export const managedModel = (
	path: string | null | undefined,
): ManagedModel | undefined =>
	path && Object.hasOwn(MANAGED_MODELS, path)
		? MANAGED_MODELS[path]
		: undefined;
