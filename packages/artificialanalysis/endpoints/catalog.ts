// Generated with endpoints/operation-types.ts from Artificialanalysis's OpenAPI spec:
// one entry per operation in artificialanalysis-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { artificialanalysisSchemaEntry } from './openapi-schema';
import { createArtificialanalysisOperation as op } from './operations';

export const artificialanalysisEndpointsNested = {
	imageEditing: {
		listModels: op('imageEditing.listModels'),
		listModelsFree: op('imageEditing.listModelsFree'),
	},
	imageToVideo: {
		listModels: op('imageToVideo.listModels'),
		listModelsFree: op('imageToVideo.listModelsFree'),
	},
	imageToVideoWithAudio: {
		listModels: op('imageToVideoWithAudio.listModels'),
		listModelsFree: op('imageToVideoWithAudio.listModelsFree'),
	},
	instrumentalMusic: {
		listModels: op('instrumentalMusic.listModels'),
		listModelsFree: op('instrumentalMusic.listModelsFree'),
	},
	language: {
		getModel: op('language.getModel'),
		getPerformance: op('language.getPerformance'),
		listCodingAgents: op('language.listCodingAgents'),
		listDecisionIndex: op('language.listDecisionIndex'),
		listModels: op('language.listModels'),
		listModelsFree: op('language.listModelsFree'),
	},
	providers: {
		get: op('providers.get'),
		getPerformance: op('providers.getPerformance'),
		list: op('providers.list'),
		listMeasurements: op('providers.listMeasurements'),
	},
	speechToSpeech: {
		listModels: op('speechToSpeech.listModels'),
		listModelsFree: op('speechToSpeech.listModelsFree'),
	},
	speechToText: {
		listModels: op('speechToText.listModels'),
		listModelsFree: op('speechToText.listModelsFree'),
	},
	textToImage: {
		listModels: op('textToImage.listModels'),
		listModelsFree: op('textToImage.listModelsFree'),
	},
	textToSpeech: {
		listModels: op('textToSpeech.listModels'),
		listModelsFree: op('textToSpeech.listModelsFree'),
	},
	textToVideo: {
		listModels: op('textToVideo.listModels'),
		listModelsFree: op('textToVideo.listModelsFree'),
	},
	textToVideoWithAudio: {
		listModels: op('textToVideoWithAudio.listModels'),
		listModelsFree: op('textToVideoWithAudio.listModelsFree'),
	},
	vocalMusic: {
		listModels: op('vocalMusic.listModels'),
		listModelsFree: op('vocalMusic.listModelsFree'),
	},
} as const;

export const artificialanalysisEndpointSchemas = {
	'imageEditing.listModels': artificialanalysisSchemaEntry(
		'imageEditing.listModels',
	),
	'imageEditing.listModelsFree': artificialanalysisSchemaEntry(
		'imageEditing.listModelsFree',
	),
	'imageToVideo.listModels': artificialanalysisSchemaEntry(
		'imageToVideo.listModels',
	),
	'imageToVideo.listModelsFree': artificialanalysisSchemaEntry(
		'imageToVideo.listModelsFree',
	),
	'imageToVideoWithAudio.listModels': artificialanalysisSchemaEntry(
		'imageToVideoWithAudio.listModels',
	),
	'imageToVideoWithAudio.listModelsFree': artificialanalysisSchemaEntry(
		'imageToVideoWithAudio.listModelsFree',
	),
	'instrumentalMusic.listModels': artificialanalysisSchemaEntry(
		'instrumentalMusic.listModels',
	),
	'instrumentalMusic.listModelsFree': artificialanalysisSchemaEntry(
		'instrumentalMusic.listModelsFree',
	),
	'language.getModel': artificialanalysisSchemaEntry('language.getModel'),
	'language.getPerformance': artificialanalysisSchemaEntry(
		'language.getPerformance',
	),
	'language.listCodingAgents': artificialanalysisSchemaEntry(
		'language.listCodingAgents',
	),
	'language.listDecisionIndex': artificialanalysisSchemaEntry(
		'language.listDecisionIndex',
	),
	'language.listModels': artificialanalysisSchemaEntry('language.listModels'),
	'language.listModelsFree': artificialanalysisSchemaEntry(
		'language.listModelsFree',
	),
	'providers.get': artificialanalysisSchemaEntry('providers.get'),
	'providers.getPerformance': artificialanalysisSchemaEntry(
		'providers.getPerformance',
	),
	'providers.list': artificialanalysisSchemaEntry('providers.list'),
	'providers.listMeasurements': artificialanalysisSchemaEntry(
		'providers.listMeasurements',
	),
	'speechToSpeech.listModels': artificialanalysisSchemaEntry(
		'speechToSpeech.listModels',
	),
	'speechToSpeech.listModelsFree': artificialanalysisSchemaEntry(
		'speechToSpeech.listModelsFree',
	),
	'speechToText.listModels': artificialanalysisSchemaEntry(
		'speechToText.listModels',
	),
	'speechToText.listModelsFree': artificialanalysisSchemaEntry(
		'speechToText.listModelsFree',
	),
	'textToImage.listModels': artificialanalysisSchemaEntry(
		'textToImage.listModels',
	),
	'textToImage.listModelsFree': artificialanalysisSchemaEntry(
		'textToImage.listModelsFree',
	),
	'textToSpeech.listModels': artificialanalysisSchemaEntry(
		'textToSpeech.listModels',
	),
	'textToSpeech.listModelsFree': artificialanalysisSchemaEntry(
		'textToSpeech.listModelsFree',
	),
	'textToVideo.listModels': artificialanalysisSchemaEntry(
		'textToVideo.listModels',
	),
	'textToVideo.listModelsFree': artificialanalysisSchemaEntry(
		'textToVideo.listModelsFree',
	),
	'textToVideoWithAudio.listModels': artificialanalysisSchemaEntry(
		'textToVideoWithAudio.listModels',
	),
	'textToVideoWithAudio.listModelsFree': artificialanalysisSchemaEntry(
		'textToVideoWithAudio.listModelsFree',
	),
	'vocalMusic.listModels': artificialanalysisSchemaEntry(
		'vocalMusic.listModels',
	),
	'vocalMusic.listModelsFree': artificialanalysisSchemaEntry(
		'vocalMusic.listModelsFree',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof artificialanalysisEndpointsNested
>;

export const artificialanalysisEndpointMeta = {
	'imageEditing.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Image-Editing v2.1, the image editing benchmark. Each model includes identity, Elo and CI, plus rank, samples, pricing, release date, open_weights_url, and optional category breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/image-editing/models/free`](#getImageEditingArenaFree) instead. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.',
	},
	'imageEditing.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/image-editing/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.",
	},
	'imageToVideo.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Video-I2V-Silent v2.1, the image-to-video benchmark without audio. Each model includes identity, Elo and CI, plus rank, samples, pricing, release date, open_weights_url, and optional category breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/image-to-video/models/free`](#getImageToVideoArenaFree) instead. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.',
	},
	'imageToVideo.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/image-to-video/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.",
	},
	'imageToVideoWithAudio.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Video-I2V v2.1, the image-to-video benchmark for models that generate video with audio output. Each model includes identity, Elo and CI, plus rank, samples, pricing, release date, open_weights_url, and optional category breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/image-to-video-audio/models/free`](#getImageToVideoAudioArenaFree) instead. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.',
	},
	'imageToVideoWithAudio.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/image-to-video-audio/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.",
	},
	'instrumentalMusic.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Music-Instrumental v1.1, the instrumental music generation benchmark. Each model includes identity, Elo and CI, plus samples and optional genre breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/music/instrumental/models/free`](#getMusicInstrumentalArenaFree) instead.',
	},
	'instrumentalMusic.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/music/instrumental/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL.",
	},
	'language.getModel': {
		riskLevel: 'read',
		description:
			'Returns data for a single language model, identified by its `id` or `slug`. Includes all pro tier list fields plus detail-only fields: evaluation token counts and omniscience/personalitybench/openness breakdowns. Pro and Commercial only. Free tier requests return a `403` subscription error. The per-provider breakdown (`providers` array) is **Commercial only** and omitted from Pro responses. [Contact us](https://artificialanalysis.ai/data-api#contact) to discuss Commercial access.',
	},
	'language.getPerformance': {
		riskLevel: 'read',
		description:
			'Returns a time series of performance metrics for the specified model, broken down by API provider. Each provider endpoint that serves this model has its own data points within the requested window. - `series_v3`: Performance v3 for each period: end-to-end output speed, time to first token, time to first answer token and endpoint error rate, as means over the workloads measured ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Data starts on September 15, 2026. - `cache_hit_rate_series`: Performance v3 cache hit rate over time, one point per week, each the median over the two weeks before `week_end`. `window` sets how far back it goes; `interval` does not change it. - `series`: the older median metrics. An empty array from December 10, 2026. See [Deprecations](https://artificialanalysis.ai/data-api/docs#deprecations). Use `window` to control how far back the data goes and `interval` to control the granularity (e.g. `window=90d&interval=weekly` returns ~13 weekly data points per provider). **Commercial only.** Free and Pro tier requests return a `403` subscription error. [Contact us](https://artificialanalysis.ai/data-api#contact) to discuss Commercial access.',
	},
	'language.listCodingAgents': {
		riskLevel: 'read',
		description:
			"Returns every row of the [coding agents leaderboard](https://artificialanalysis.ai/agents/coding-agents): one row per agent, model and reasoning effort. Each row has its Artificial Analysis Coding Agent Index score, per-benchmark scores, cost, time and token usage per task, safety refusals and reward hacking audits. Rows come in index order and are paginated (`page`). `coding_agent_index` is on a 0-100 scale and is null until a row has a result on every index benchmark. Benchmark scores and rates are on a 0-1 scale. `cost_caveat` carries the note the leaderboard shows next to a row's costs. **Pro+ only.** Free tier requests return a `403` subscription error.",
	},
	'language.listDecisionIndex': {
		riskLevel: 'read',
		description:
			"Returns the Artificial Analysis Decision Index leaderboard: every contestant the public [Decision Index page](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index) shows, sorted by Decision Index descending. Rows are decision models on their host and, for comparison, language models on an API provider (`contestant_kind`). Each row carries the index, its headline metrics index and Brier score, each evaluation's Decision Score (or Symmetry Score) and headline metrics, each Decision Score evaluation's Brier score, and the index-weighted cost per task and time per task. For language model rows, `model_slug` joins to `/api/v2/language/models/{id_or_slug}`. Results are paginated (`page`). `decision_index` and `headline_metrics_index` are on a 0-100 scale; per-evaluation metrics and Brier scores are on a 0-1 scale. `decision_index_version` names the index version. **Pro+ only.**",
	},
	'language.listModels': {
		riskLevel: 'read',
		description:
			'Returns language model data including evaluations (headline indices, the six Capability Indexes, and per-benchmark scores), pricing, and performance metrics. Cyber Index scores come with `trusted_access`: `true` marks a security model that is not publicly available and has intentionally fewer safeguards. Detail-only fields (evaluation token counts, omniscience/personalitybench/openness breakdowns, providers) are available on `/api/v2/language/models/{id_or_slug}`. **Pro+ only.** Free integrations should use [`/api/v2/language/models/free`](#getLanguageModelsFree) instead.',
	},
	'language.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/language/models`. Returns the Free-shape language model response: the public subset of fields. Includes headline indices (Intelligence, Coding, Agentic), the six Capability Indexes, median performance, Performance v3 headline means, and input/output pricing. Excludes Pro-only fields such as the full evaluation set, token counts, blended pricing, performance percentiles, time per task and per-workload Performance v3 metrics, context window, parameters, modalities, licensing, and provider detail. Accepts any valid API key (Free, Pro, or Commercial). Pro and Commercial keys also receive the Free-shape body when calling this URL; the `tier` field reflects the caller's actual tier.",
	},
	'providers.get': {
		riskLevel: 'read',
		description:
			'Returns data for a single API provider, identified by its `id` or `slug`. Includes all fields from the providers list plus full performance percentile and quartile data for each model. **Commercial only.** Free and Pro tier requests return a `403` subscription error. [Contact us](https://artificialanalysis.ai/data-api#contact) to discuss Commercial access.',
	},
	'providers.getPerformance': {
		riskLevel: 'read',
		description:
			'Returns performance time series for each model offered by the specified provider, looking back from today by the specified window. - `series_v3`: Performance v3 for each period: end-to-end output speed, time to first token, time to first answer token and endpoint error rate, as means over the workloads measured ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Data starts on September 15, 2026. - `cache_hit_rate_series`: Performance v3 cache hit rate over time, one point per week, each the median over the two weeks before `week_end`. `window` sets how far back it goes; `interval` does not change it. - `series`: the older median metrics. An empty array from December 10, 2026. See [Deprecations](https://artificialanalysis.ai/data-api/docs#deprecations). This is the inverse of the model performance endpoint — here you pick a provider and see how each of their models has performed over time. **Commercial only.** Free and Pro tier requests return a `403` subscription error. [Contact us](https://artificialanalysis.ai/data-api#contact) to discuss Commercial access.',
	},
	'providers.list': {
		riskLevel: 'read',
		description:
			'Returns data for all API providers including the models they offer, pricing, median performance metrics, and per endpoint: Performance v3 headline metrics, cache hit rate, and Intelligence Index cost and time per task. **Commercial only.** Free and Pro tier requests return a `403` subscription error. [Contact us](https://artificialanalysis.ai/data-api#contact) to discuss Commercial access.',
	},
	'providers.listMeasurements': {
		riskLevel: 'read',
		description:
			'Returns measurement records for the specified provider, grouped by model. - `measurements_v3`: one record per Performance v3 run and workload, with median output speed, time to first token, time to first answer token and end-to-end time, plus sample counts. - `measurements`: the older per-request records. An empty array from December 10, 2026. See [Deprecations](https://artificialanalysis.ai/data-api/docs#deprecations). **Commercial tier only.** Your API key must have explicit grants for the requested provider. If you are interested in accessing this endpoint, please [contact us](https://artificialanalysis.ai/data-api#contact) to discuss Commercial access.',
	},
	'speechToSpeech.listModels': {
		riskLevel: 'read',
		description:
			'Returns data for speech-to-speech models including quality metrics (BBA and FDB scores). It also includes per-provider pricing and performance data. **Pro+ only.** Free integrations should use [`/api/v2/media/speech-to-speech/models/free`](#getSpeechToSpeechFree) instead.',
	},
	'speechToSpeech.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/speech-to-speech/models`. Returns the Free-shape response — model identity plus BBA and FDB scores, with Pro-only per-provider pricing and performance data omitted. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL.",
	},
	'speechToText.listModels': {
		riskLevel: 'read',
		description:
			'Returns speech-to-text model data including quality metrics (word error rates). Each model includes identity, the overall AA-WER Index, benchmark-specific WER breakdowns, open weights status, and per-provider data. **Pro+ only.** Free integrations should use [`/api/v2/media/speech-to-text/models/free`](#getSpeechToTextModelsFree) instead.',
	},
	'speechToText.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/speech-to-text/models`. Returns the Free-shape response — model identity plus the overall AA-WER Index, with Pro-only benchmark breakdowns, open-weights status, and per-provider data omitted. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL.",
	},
	'textToImage.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Image-T2I v2.1, the text-to-image benchmark. Each model includes identity, Elo and CI, plus rank, samples, pricing, release date, open_weights_url, and optional category breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/text-to-image/models/free`](#getTextToImageArenaFree) instead. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.',
	},
	'textToImage.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/text-to-image/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.",
	},
	'textToSpeech.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for text-to-speech models. Each model includes identity, Elo and CI, plus rank, samples, release date, and pricing. **Pro+ only.** Free integrations should use [`/api/v2/media/text-to-speech/models/free`](#getTextToSpeechArenaFree) instead.',
	},
	'textToSpeech.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/text-to-speech/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL.",
	},
	'textToVideo.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Video-T2V-Silent v2.1, the text-to-video benchmark without audio. Each model includes identity, Elo and CI, plus rank, samples, pricing, release date, open_weights_url, and optional category breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/text-to-video/models/free`](#getTextToVideoArenaFree) instead. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.',
	},
	'textToVideo.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/text-to-video/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.",
	},
	'textToVideoWithAudio.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Video-T2V v2.1, the text-to-video benchmark for models that generate video with audio output. Each model includes identity, Elo and CI, plus rank, samples, pricing, release date, open_weights_url, and optional category breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/text-to-video-audio/models/free`](#getTextToVideoAudioArenaFree) instead. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.',
	},
	'textToVideoWithAudio.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/text-to-video-audio/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL. Only models that hold a leaderboard rank are returned: current models with at least 500 arena appearances. Models below the threshold and superseded versions are omitted rather than returned with a null rank.",
	},
	'vocalMusic.listModels': {
		riskLevel: 'read',
		description:
			'Returns arena Elo rankings for AA-Music-Vocal v1.1, the music generation with vocals benchmark. Each model includes identity, Elo and CI, plus samples and optional genre breakdowns. **Pro+ only.** Free integrations should use [`/api/v2/media/music/with-vocals/models/free`](#getMusicWithVocalsArenaFree) instead.',
	},
	'vocalMusic.listModelsFree': {
		riskLevel: 'read',
		description:
			"Free-tier sibling of `/api/v2/media/music/with-vocals/models`. Returns the Free-shape arena response — model identity plus Elo and CI only. Accepts any valid API key (Free, Pro, or Commercial); Pro and Commercial keys also receive the Free-shape body (Pro-only fields omitted; the `tier` field reflects the caller's actual tier) when calling this URL.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof artificialanalysisEndpointsNested
>;
