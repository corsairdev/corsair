// Generated from Mux's OpenAPI spec (https://www.mux.com/api-spec.json,
// fetched 2026-12-08); mux-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type MuxJsonValue =
	| null
	| boolean
	| number
	| string
	| MuxJsonValue[]
	| { [key: string]: MuxJsonValue | undefined };

export const MUX_OPERATION_IDS = [
	'analyzeStructure.createJob',
	'analyzeStructure.getJob',
	'annotations.create',
	'annotations.delete',
	'annotations.get',
	'annotations.list',
	'annotations.update',
	'askQuestions.createJob',
	'askQuestions.getJob',
	'assets.create',
	'assets.createPlaybackId',
	'assets.createStaticRendition',
	'assets.createTrack',
	'assets.delete',
	'assets.deleteManyShots',
	'assets.deletePlaybackId',
	'assets.deleteStaticRendition',
	'assets.deleteThumbnailTime',
	'assets.deleteTrack',
	'assets.generateShots',
	'assets.generateTrackSubtitles',
	'assets.get',
	'assets.getInputInfo',
	'assets.getPlaybackId',
	'assets.list',
	'assets.listShots',
	'assets.update',
	'assets.updateMasterAccess',
	'assets.updateTrack',
	'deliveryUsage.list',
	'dimensions.list',
	'dimensions.listElements',
	'dimensions.listValues',
	'directUploads.cancel',
	'directUploads.create',
	'directUploads.get',
	'directUploads.list',
	'directives.create',
	'directives.delete',
	'directives.get',
	'directives.getRun',
	'directives.list',
	'directives.listRuns',
	'directives.run',
	'drmConfigurations.get',
	'drmConfigurations.list',
	'editCaptions.createJob',
	'editCaptions.getJob',
	'engagement.getHeatmapAsset',
	'engagement.getHeatmapPlaybackId',
	'engagement.getHeatmapVideo',
	'engagement.getHotspotsAsset',
	'engagement.getHotspotsPlaybackId',
	'engagement.getHotspotsVideo',
	'errors.list',
	'exports.listViews',
	'findBestThumbnails.createJob',
	'findBestThumbnails.getJob',
	'findKeyMoments.createJob',
	'findKeyMoments.getJob',
	'generateChapters.createJob',
	'generateChapters.getJob',
	'generateContextualText.createJob',
	'generateContextualText.getJob',
	'generateEngagementInsights.createJob',
	'generateEngagementInsights.getJob',
	'generatePremiumCaptions.createJob',
	'generatePremiumCaptions.getJob',
	'incidents.get',
	'incidents.list',
	'incidents.listRelated',
	'jobs.cancel',
	'jobs.list',
	'liveStreams.create',
	'liveStreams.createPlaybackId',
	'liveStreams.createSimulcastTarget',
	'liveStreams.delete',
	'liveStreams.deleteManyNewAssetSettingsStaticRenditions',
	'liveStreams.deletePlaybackId',
	'liveStreams.deleteSimulcastTarget',
	'liveStreams.disable',
	'liveStreams.enable',
	'liveStreams.get',
	'liveStreams.getPlaybackId',
	'liveStreams.getSimulcastTarget',
	'liveStreams.list',
	'liveStreams.resetStreamKey',
	'liveStreams.signalComplete',
	'liveStreams.update',
	'liveStreams.updateEmbeddedSubtitles',
	'liveStreams.updateGeneratedSubtitles',
	'liveStreams.updateNewAssetSettingsStaticRenditions',
	'metrics.getTimeseriesData',
	'metrics.listAllMetricValues',
	'metrics.listBreakdownValues',
	'metrics.listInsights',
	'metrics.listOverallValues',
	'moderate.createJob',
	'moderate.getJob',
	'monitoring.getBreakdown',
	'monitoring.listBreakdownTimeseries',
	'monitoring.listDimensions',
	'monitoring.listHistogramTimeseries',
	'monitoring.listMetrics',
	'monitoring.listTimeseries',
	'playbackIds.resolve',
	'playbackRestrictions.create',
	'playbackRestrictions.delete',
	'playbackRestrictions.get',
	'playbackRestrictions.list',
	'playbackRestrictions.updateReferrerDomainRestriction',
	'playbackRestrictions.updateUserAgentRestriction',
	'signingKeys.create',
	'signingKeys.delete',
	'signingKeys.get',
	'signingKeys.list',
	'subviewMetrics.listSubviewBreakdownTimeseries',
	'subviewMetrics.listSubviewBreakdownValues',
	'subviewMetrics.listSubviewComparisonValues',
	'subviewMetrics.listSubviewDimensionValues',
	'subviewMetrics.listSubviewDimensions',
	'subviewMetrics.listSubviewOverallValues',
	'summarize.createJob',
	'summarize.getJob',
	'transcriptionVocabularies.create',
	'transcriptionVocabularies.delete',
	'transcriptionVocabularies.get',
	'transcriptionVocabularies.list',
	'transcriptionVocabularies.update',
	'translateAudio.createJob',
	'translateAudio.getJob',
	'translateCaptions.createJob',
	'translateCaptions.getJob',
	'usageExports.list',
	'utilities.getWhoami',
	'videoViews.get',
	'videoViews.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type MuxOperationId = (typeof MUX_OPERATION_IDS)[number];

/** Optional action taken automatically when exceeds_threshold is true. When omitted, the job only reports scores and takes no action. Note: in a directive run that targets the same asset with other workflows, deleting playback IDs can break sibling workflows that need a playback ID. */
export type MuxActionOnFlaggedInput = {
	/** Action to take when exceeds_threshold is true. "delete_playback_ids" deletes every playback ID on the asset, making it unplayable while preserving the underlying asset so it can be re-published or reviewed. */
	action: 'delete_playback_ids';
};

export type MuxAnalyzeStructureDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/analyze-structure. */
	workflow: 'analyze-structure';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxAnalyzeStructureDirectiveBindingParametersInput;
};

/** Parameters for analyze-structure, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxAnalyzeStructureDirectiveBindingParametersInput = {
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for generated text. Auto-detected from available evidence when omitted. Transcript cues and verbatim quotes remain in their source language. */
	output_language_code?: string;
	output_steering?: MuxAnalyzeStructureOutputSteeringInput;
	/** When true, writes the generated title to asset.meta.title after analysis. Defaults to false. Best-effort: a metadata-write failure does not fail the analysis. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean;
	/** When true, replaces or creates the asset's chapters track after analysis. Defaults to false. Best-effort: a chapters-write failure does not fail the analysis. Check outputs.asset_updates.chapters for the outcome. */
	update_asset_chapters?: boolean;
};

/** Best-effort guidance that moves scene and chapter density together. */
export type MuxAnalyzeStructureGranularityInput =
	| 'coarse'
	| 'balanced'
	| 'fine';

export type MuxAnalyzeStructureJobParametersInput = {
	/** The Mux asset ID of the video to analyze. */
	asset_id: string;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for generated text. Auto-detected from available evidence when omitted. Transcript cues and verbatim quotes remain in their source language. */
	output_language_code?: string;
	output_steering?: MuxAnalyzeStructureOutputSteeringInput;
	/** When true, writes the generated title to asset.meta.title after analysis. Defaults to false. Best-effort: a metadata-write failure does not fail the analysis. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean;
	/** When true, replaces or creates the asset's chapters track after analysis. Defaults to false. Best-effort: a chapters-write failure does not fail the analysis. Check outputs.asset_updates.chapters for the outcome. */
	update_asset_chapters?: boolean;
};

/** Curated controls that restrict Analyze Structure execution or guide its generated metadata without exposing raw prompt editing. The scope start is inclusive, the end is exclusive, and returned timestamps remain absolute. */
export type MuxAnalyzeStructureOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput;
	/** Intended audience used as best-effort guidance without changing the output schema. */
	audience?: string;
	brand_terms?: MuxOutputSteeringBrandTermsInput;
	topic_taxonomy?: MuxOutputSteeringTaxonomyInput;
	granularity?: MuxAnalyzeStructureGranularityInput;
};

export type MuxAskQuestionsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/ask-questions. */
	workflow: 'ask-questions';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters: MuxAskQuestionsDirectiveBindingParametersInput;
};

/** Parameters for ask-questions, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxAskQuestionsDirectiveBindingParametersInput = {
	/** One or more questions to ask about the video, up to 50. Each question can either select from answer_options (defaults to yes/no) or, by setting free_form_reply: true, receive a free-form prose answer. */
	questions: Array<{
		/** The question to ask about the video content. Maximum 600 characters. */
		question: string;
		/** Allowed answer values for this question. Defaults to ["yes", "no"] when omitted and free_form_reply is not true. Mutually exclusive with free_form_reply. Each option is a short label of at most 150 characters. */
		answer_options?: Array<string>;
		/** When true, the model replies with free-form prose instead of selecting from answer_options. Mutually exclusive with answer_options. Treat the answer as untrusted model output. */
		free_form_reply?: boolean;
	}>;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** Max character length for free-form answers, between 1 and 1000. Ignored unless at least one question sets free_form_reply: true. */
	max_free_form_answer_length?: number;
	output_steering?: MuxAskQuestionsOutputSteeringInput;
};

export type MuxAskQuestionsJobParametersInput = {
	/** The Mux asset ID of the video to analyze. */
	asset_id: string;
	/** One or more questions to ask about the video, up to 50. Each question can either select from answer_options (defaults to yes/no) or, by setting free_form_reply: true, receive a free-form prose answer. */
	questions: Array<{
		/** The question to ask about the video content. Maximum 600 characters. */
		question: string;
		/** Allowed answer values for this question. Defaults to ["yes", "no"] when omitted and free_form_reply is not true. Mutually exclusive with free_form_reply. Each option is a short label of at most 150 characters. */
		answer_options?: Array<string>;
		/** When true, the model replies with free-form prose instead of selecting from answer_options. Mutually exclusive with answer_options. Treat the answer as untrusted model output. */
		free_form_reply?: boolean;
	}>;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** Max character length for free-form answers, between 1 and 1000. Ignored unless at least one question sets free_form_reply: true. */
	max_free_form_answer_length?: number;
	output_steering?: MuxAskQuestionsOutputSteeringInput;
};

/** Curated controls that optionally restrict question answering to an asset time range. */
export type MuxAskQuestionsOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput & MuxJsonValue;
};

/** A Mux Robots directive to apply to the asset. */
export type MuxAssetDirectiveInput = {
	/** The Mux Robots directive identifier. */
	id: string;
};

export type MuxAssetGeneratedSubtitleSettingsInput = {
	/** A name for this subtitle track. */
	name?: string;
	/** Arbitrary metadata set for the subtitle track. Max 255 characters. */
	passthrough?: string;
	/** The language of the audio from which subtitles are generated. Selecting a language of "auto" will allow language detection to set the language code automatically. */
	language_code?:
		| 'en'
		| 'es'
		| 'it'
		| 'pt'
		| 'de'
		| 'fr'
		| 'pl'
		| 'ru'
		| 'nl'
		| 'ca'
		| 'tr'
		| 'sv'
		| 'uk'
		| 'no'
		| 'fi'
		| 'sk'
		| 'el'
		| 'cs'
		| 'hr'
		| 'da'
		| 'ro'
		| 'bg'
		| 'auto';
};

/** Customer provided metadata about this asset. Note: This metadata may be publicly available via the video player. Do not include PII or sensitive information. */
export type MuxAssetMetadataInput = {
	/** The asset title. Max 512 code points. */
	title?: string;
	/** This is an identifier you provide to keep track of the creator of the asset. Max 128 code points. */
	creator_id?: string;
	/** This is an identifier you provide to link the asset to your own data. Max 128 code points. */
	external_id?: string;
};

export type MuxAssetOptionsInput = {
	/** Deprecated. Use `inputs` instead, which accepts an identical type. */
	input?: Array<MuxInputSettingsInput>;
	/** An array of objects that each describe an input file to be used to create the asset. As a shortcut, input can also be a string URL for a file when only one input file is used. See `input[].url` for requirements. */
	inputs?: Array<MuxInputSettingsInput>;
	/** Deprecated. Use `playback_policies` instead, which accepts an identical type. */
	playback_policy?: Array<MuxPlaybackPolicyInput>;
	/** An array of playback policy names that you want applied to this asset and available through `playback_ids`. Options include: * `"public"` (anyone with the playback URL can stream the asset). * `"signed"` (an additional access token is required to play the asset). If no `playback_policies` are… */
	playback_policies?: Array<MuxPlaybackPolicyInput>;
	/** An array of playback policy objects that you want applied to this asset and available through `playback_ids`. `advanced_playback_policies` must be used instead of `playback_policies` when creating a DRM playback ID. */
	advanced_playback_policies?: Array<MuxCreatePlaybackIDRequestInput>;
	/** You can set this field to anything you want. It will be included in the asset details and related webhooks. If you're looking for more structured metadata, such as `title` or `external_id`, you can use the `meta` object instead. **Max: 255 characters**. */
	passthrough?: string;
	/** Deprecated. See the [Static Renditions API](https://www.mux.com/docs/guides/enable-static-mp4-renditions) for the updated API. Specify what level of support for mp4 playback. You may not enable both `mp4_support` and `static_renditions`. * The `capped-1080p` option produces a single MP4 file,… */
	mp4_support?:
		| 'none'
		| 'standard'
		| 'capped-1080p'
		| 'audio-only'
		| 'audio-only,capped-1080p';
	/** Normalize the audio track loudness level. This parameter is only applicable to on-demand (not live) assets. */
	normalize_audio?: boolean;
	/** Specify what level (if any) of support for master access. Master access can be enabled temporarily for your asset to be downloaded. See the [Download your videos guide](https://docs.mux.com/guides/enable-static-mp4-renditions) for more information. */
	master_access?: 'none' | 'temporary';
	/** Marks the asset as a test asset when the value is set to true. A Test asset can help evaluate the Mux Video APIs without incurring any cost. There is no limit on number of test assets created. Test asset are watermarked with the Mux logo, limited to 10 seconds, deleted after 24 hrs. */
	test?: boolean;
	/** Max resolution tier can be used to control the maximum `resolution_tier` your asset is encoded, stored, and streamed at. If not set, this defaults to `1080p`. */
	max_resolution_tier?: '1080p' | '1440p' | '2160p';
	/** This field is deprecated. Please use `video_quality` instead. The encoding tier informs the cost, quality, and available platform features for the asset. The default encoding tier for an account can be set in the Mux Dashboard. [See the video quality guide for more… */
	encoding_tier?: 'smart' | 'baseline' | 'premium';
	/** The video quality controls the cost, quality, and available platform features for the asset. The default video quality for an account can be set in the Mux Dashboard. This field replaces the deprecated `encoding_tier` value. [See the video quality guide for more… */
	video_quality?: 'basic' | 'plus' | 'premium';
	/** An array of static renditions to create for this asset. You may not enable both `static_renditions` and the deprecated `mp4_support`. */
	static_renditions?: Array<MuxCreateStaticRenditionRequestInput>;
	meta?: MuxAssetMetadataInput;
	/** If the created asset is a clip, this controls whether overlays are copied from the source asset. */
	copy_overlays?: boolean;
	/** An array of Mux Robots directives to apply to the asset. */
	directives?: Array<MuxAssetDirectiveInput>;
	/** Whether to perform shot detection on this asset. Shots are only generated for video assets and will not be generated for audio-only assets. */
	generate_shots?: boolean;
};

/** Best-effort guidance for how coarse or fine chapter boundaries should be. */
export type MuxChapterGranularityInput = 'coarse' | 'balanced' | 'fine';

/** Best-effort style guidance for generated chapter titles. */
export type MuxChapterStyleInput =
	| 'descriptive'
	| 'punchy'
	| 'educational'
	| 'seo'
	| 'platform_neutral';

export type MuxCreatePlaybackIDRequestInput = {
	policy?: MuxPlaybackPolicyInput;
	/** The DRM configuration used by this playback ID. Must only be set when `policy` is set to `drm`. */
	drm_configuration_id?: string;
};

export type MuxCreateSimulcastTargetRequestInput = {
	/** Arbitrary user-supplied metadata set by you when creating a simulcast target. */
	passthrough?: string;
	/** Stream Key represents a stream identifier on the third party live streaming service to send the parent live stream to. Only used for RTMP(s) simulcast destinations. */
	stream_key?: string;
	/** The RTMP(s) or SRT endpoint for a simulcast destination. * For RTMP(s) destinations, this should include the application name for the third party live streaming service, for example: `rtmp://live.example.com/app`. * For SRT destinations, this should be a fully formed SRT connection string, for… */
	url: string;
};

export type MuxCreateStaticRenditionRequestInput = {
	resolution:
		| 'highest'
		| 'audio-only'
		| '2160p'
		| '1440p'
		| '1080p'
		| '720p'
		| '540p'
		| '480p'
		| '360p'
		| '270p';
	/** Arbitrary user-supplied metadata set for the static rendition. Max 255 characters. */
	passthrough?: string;
};

export type MuxDirectiveBindingInput =
	| MuxAnalyzeStructureDirectiveBindingInput
	| MuxSummarizeDirectiveBindingInput
	| MuxModerateDirectiveBindingInput
	| MuxGenerateChaptersDirectiveBindingInput
	| MuxGenerateContextualTextDirectiveBindingInput
	| MuxEditCaptionsDirectiveBindingInput
	| MuxTranslateCaptionsDirectiveBindingInput
	| MuxTranslateAudioDirectiveBindingInput
	| MuxAskQuestionsDirectiveBindingInput
	| MuxFindKeyMomentsDirectiveBindingInput
	| MuxGenerateEngagementInsightsDirectiveBindingInput
	| MuxGeneratePremiumCaptionsDirectiveBindingInput
	| MuxFindBestThumbnailsDirectiveBindingInput;

export type MuxDirectiveBindingsInput = Array<MuxDirectiveBindingInput>;

export type MuxDirectiveResourceInput =
	| MuxDirectiveTrackResourceInput
	| MuxDirectiveShotsResourceInput;

export type MuxDirectiveResourcesInput = Array<MuxDirectiveResourceInput>;

export type MuxDirectiveShotsResourceInput = {
	/** Customer-chosen resource identifier, unique within resources. Binding `inputs` entries reference this handle. */
	reference_id: string;
	/** The asset's shot-detection output. */
	type: 'video.asset.shots';
	source?: MuxDirectiveSourceInput;
};

/** How the resource is materialized. Defaults to an external source. */
export type MuxDirectiveSourceInput =
	| MuxDirectiveSourceExternalInput
	| MuxDirectiveSourceRequiredInput
	| MuxDirectiveSourceWorkflowInput
	| MuxDirectiveSourceMuxApiInput;

/** Ingest a text subtitle track or audio track from a URL. */
export type MuxDirectiveSourceCreateTrackInput = {
	via: 'mux_api';
	action: 'create_track';
	parameters: MuxDirectiveSourceCreateTrackParametersInput;
};

/** Parameters for the create_track engine action. */
export type MuxDirectiveSourceCreateTrackParametersInput = {
	/** Publicly reachable URL of the track file to ingest. */
	url: string;
	/** BCP 47 language code of the track (e.g. "en"). */
	language_code: string;
	/** The kind of track to create. "text" tracks are ingested as subtitles. */
	type: 'text' | 'audio';
};

/** Wait for an externally produced resource to become ready. */
export type MuxDirectiveSourceExternalInput = {
	via: 'external';
};

/** Generate the asset shot-detection output. */
export type MuxDirectiveSourceGenerateShotsInput = {
	via: 'mux_api';
	action: 'generate_shots';
	parameters?: MuxDirectiveSourceGenerateShotsParametersInput;
};

/** Parameters for the generate_shots engine action. */
export type MuxDirectiveSourceGenerateShotsParametersInput = {
	/** How shot images are derived. Defaults to "create_storyboards". */
	image_source?: 'create_storyboards' | 'use_shot_midpoint';
};

/** Generate subtitles from the asset audio. */
export type MuxDirectiveSourceGenerateSubtitlesInput = {
	via: 'mux_api';
	action: 'generate_subtitles';
	parameters?: MuxDirectiveSourceGenerateSubtitlesParametersInput;
};

/** Parameters for the generate_subtitles engine action. */
export type MuxDirectiveSourceGenerateSubtitlesParametersInput = {
	/** BCP 47 language code for the generated subtitles (e.g. "en"). Defaults to "auto", which detects the language from the audio. */
	language_code?: string;
	/** BCP 47 language code of the audio track to transcribe. When omitted, the first audio track on the asset is used. */
	source_audio_language_code?: string;
};

export type MuxDirectiveSourceMuxApiInput =
	| MuxDirectiveSourceGenerateSubtitlesInput
	| MuxDirectiveSourceCreateTrackInput
	| MuxDirectiveSourceGenerateShotsInput;

/** Require the resource to be ready when the run starts. */
export type MuxDirectiveSourceRequiredInput = {
	via: 'required';
};

/** Wait for the declared producer binding and its resource. */
export type MuxDirectiveSourceWorkflowInput = {
	via: 'workflow';
	/** The reference_id of the workflow binding in this directive that produces the resource. */
	binding: string;
};

/** Mux asset lifecycle subject. Live streams are not supported. */
export type MuxDirectiveSubjectInput = {
	type: 'video.asset';
};

export type MuxDirectiveTrackResourceInput = {
	/** Customer-chosen resource identifier, unique within resources. Binding `inputs` entries reference this handle. */
	reference_id: string;
	/** A caption or audio track on the asset. */
	type: 'video.asset.track';
	/** Match subtitle text tracks or audio tracks. Other text track types are not eligible. */
	kind: 'subtitles' | 'audio';
	source?: MuxDirectiveSourceInput;
	/** BCP 47 language code the track must match (e.g. "en"). When omitted, any language of the declared kind matches. */
	language_code?: string;
};

export type MuxEditCaptionsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/edit-captions. */
	workflow: 'edit-captions';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxEditCaptionsDirectiveBindingParametersInput;
};

/** Parameters for edit-captions, excluding engine-supplied asset_id and source track_id where applicable. The engine selects the first ready subtitle in asset track order, or the single ready legacy text transcript on an audio-only asset. */
export type MuxEditCaptionsDirectiveBindingParametersInput = {
	/** Optional LLM-driven profanity detection and censorship rules applied to the selected caption track. */
	auto_censor_profanity?: {
		/** How profanity is detected. Currently only `llm` is supported, which uses an LLM to identify profanity in cue text. */
		detection_method?: 'llm';
		/** Replacement strategy for detected profanity: blank inserts bracketed underscores, remove drops the match, and mask replaces characters with question marks. Defaults to "blank". */
		mode?: 'blank' | 'remove' | 'mask';
		/** Additional words or short phrases that should always be censored even if the model does not detect them. */
		always_censor?: Array<string>;
		/** Words or short phrases that should never be censored even if the model flags them. */
		never_censor?: Array<string>;
	};
	/** Optional static word or phrase replacements applied directly to cue text. */
	replacements?: Array<{
		/** Exact word or phrase to replace in cue text. */
		find: string;
		/** Replacement text to insert when a match is found. Use an empty string to delete the match. */
		replace: string;
		/** When true, `find` is matched only with exact case. Defaults to false (case-insensitive matching), so "gonna" also matches "Gonna" and "GONNA". */
		case_sensitive?: boolean;
	}>;
	/** Optional replacements for bracketed speaker labels at the start of caption cues. Values omit the surrounding square brackets, and matching spoken text is not changed. */
	speaker_replacements?: Array<MuxEditCaptionsSpeakerReplacementInput>;
	/** Whether to upload the edited VTT back to the Mux asset as a text track. Defaults to true. */
	upload_to_mux?: boolean;
	replace_existing_tracks?: MuxEditCaptionsReplaceExistingTracksInput;
	/** Name for the edited Mux text track. Defaults to the source track's name. Required and must differ from the source's name when `replace_existing_tracks` is `fail`. Mux requires text track names to be unique on an asset. */
	track_name?: string;
};

export type MuxEditCaptionsJobParametersInput = {
	/** The Mux asset ID whose existing text track should be edited. */
	asset_id: string;
	/** Mux text track ID of the source captions. Must identify a ready subtitle track, or the single ready legacy text transcript without subtitle metadata on an audio-only asset. A missing or unready source is rejected. */
	track_id: string;
	/** Optional LLM-driven profanity detection and censorship rules applied to the selected caption track. */
	auto_censor_profanity?: {
		/** How profanity is detected. Currently only `llm` is supported, which uses an LLM to identify profanity in cue text. */
		detection_method?: 'llm';
		/** Replacement strategy for detected profanity: blank inserts bracketed underscores, remove drops the match, and mask replaces characters with question marks. Defaults to "blank". */
		mode?: 'blank' | 'remove' | 'mask';
		/** Additional words or short phrases that should always be censored even if the model does not detect them. */
		always_censor?: Array<string>;
		/** Words or short phrases that should never be censored even if the model flags them. */
		never_censor?: Array<string>;
	};
	/** Optional static word or phrase replacements applied directly to cue text. */
	replacements?: Array<{
		/** Exact word or phrase to replace in cue text. */
		find: string;
		/** Replacement text to insert when a match is found. Use an empty string to delete the match. */
		replace: string;
		/** When true, `find` is matched only with exact case. Defaults to false (case-insensitive matching), so "gonna" also matches "Gonna" and "GONNA". */
		case_sensitive?: boolean;
	}>;
	/** Optional replacements for bracketed speaker labels at the start of caption cues. Values omit the surrounding square brackets, and matching spoken text is not changed. */
	speaker_replacements?: Array<MuxEditCaptionsSpeakerReplacementInput>;
	/** Whether to upload the edited VTT back to the Mux asset as a text track. Defaults to true. */
	upload_to_mux?: boolean;
	replace_existing_tracks?: MuxEditCaptionsReplaceExistingTracksInput;
	/** Name for the edited Mux text track. Defaults to the source track's name. Required and must differ from the source's name when `replace_existing_tracks` is `fail`. Mux requires text track names to be unique on an asset. */
	track_name?: string;
};

/** What to do with the source track. Defaults to `replace`: the source is deleted and the edited track takes its place under the same name, language and closed-captions setting; no other track is touched, and the source is restored if the edited track can't be added. `fail` deletes nothing and adds… */
export type MuxEditCaptionsReplaceExistingTracksInput = 'replace' | 'fail';

export type MuxEditCaptionsSpeakerReplacementInput = {
	/** Existing speaker label without the surrounding square brackets. Must match the label in the track exactly, including case. */
	find: string;
	/** New speaker label without the surrounding square brackets. */
	replace: string;
};

export type MuxFindBestThumbnailsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/find-best-thumbnails. */
	workflow: 'find-best-thumbnails';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxFindBestThumbnailsDirectiveBindingParametersInput;
};

/** Parameters for find-best-thumbnails, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxFindBestThumbnailsDirectiveBindingParametersInput = {
	/** Maximum number of candidate thumbnails to return (1-5). Defaults to 5. */
	max_thumbnails?: number;
	output_steering?: MuxFindBestThumbnailsOutputSteeringInput;
	/** When true, the highest-scoring thumbnail's timestamp is written to the Mux asset's thumbnail_time once the job completes, making that frame the asset's default poster image. The new thumbnail will appear for some clients sooner than others, depending on local cache settings. Defaults to false. */
	update_asset_thumbnail?: boolean;
};

export type MuxFindBestThumbnailsJobParametersInput = {
	/** The Mux asset ID of the video to find thumbnails for. */
	asset_id: string;
	/** Maximum number of candidate thumbnails to return (1-5). Defaults to 5. */
	max_thumbnails?: number;
	output_steering?: MuxFindBestThumbnailsOutputSteeringInput;
	/** When true, the highest-scoring thumbnail's timestamp is written to the Mux asset's thumbnail_time once the job completes, making that frame the asset's default poster image. The new thumbnail will appear for some clients sooner than others, depending on local cache settings. Defaults to false. */
	update_asset_thumbnail?: boolean;
};

/** Curated output_steering controls for execution scope, thumbnail scoring strategy, explicit user intent, audience, campaign style, and scoring priorities. Scope is enforced; other controls guide model behavior but do not guarantee exact output. */
export type MuxFindBestThumbnailsOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput & MuxJsonValue;
	selection_strategy?: MuxFindBestThumbnailsSelectionStrategyInput;
	/** Open-ended description of what the user is explicitly looking for in candidate thumbnails. Best-effort guidance only. */
	looking_for?: string;
	/** Intended audience used as best-effort scoring guidance. Does not change the output schema. */
	audience?: string;
	/** Short description of the campaign/channel thumbnail style to prefer when supported by the frame. */
	campaign_style?: string;
	/** Rubric criteria to emphasize in close calls. Best-effort guidance only. */
	scoring_priorities?: Array<MuxFindBestThumbnailsScoringPriorityInput>;
};

export type MuxFindBestThumbnailsScoringPriorityInput =
	| 'focus'
	| 'face_or_action'
	| 'composition'
	| 'contrast_color'
	| 'brand_fit';

/** Best-effort guidance for what kind of thumbnail candidate should score highest. */
export type MuxFindBestThumbnailsSelectionStrategyInput =
	| 'face_or_action'
	| 'clean_composition'
	| 'high_contrast'
	| 'brand_safe'
	| 'campaign_thumbnail';

export type MuxFindKeyMomentsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/find-key-moments. */
	workflow: 'find-key-moments';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxFindKeyMomentsDirectiveBindingParametersInput;
};

/** Parameters for find-key-moments, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxFindKeyMomentsDirectiveBindingParametersInput = {
	/** Maximum number of key moments to extract. When omitted, defaults to 10 for assets up to one hour and 25 for longer assets. */
	max_moments?: number;
	/** Controls whether video assets are analyzed using Mux shots. When true, shots are generated or reused and visual evidence drives selection. When false or omitted, selection uses transcript evidence and the asset must have a caption track. Not supported for audio-only assets. */
	use_shots?: boolean;
	output_steering?: MuxFindKeyMomentsOutputSteeringInput;
	target_duration?: MuxFindKeyMomentsTargetDurationInput;
};

export type MuxFindKeyMomentsJobParametersInput = {
	/** The Mux asset ID of the video to analyze. */
	asset_id: string;
	/** Maximum number of key moments to extract. When omitted, defaults to 10 for assets up to one hour and 25 for longer assets. */
	max_moments?: number;
	/** Controls whether video assets are analyzed using Mux shots. When true, shots are generated or reused and visual evidence drives selection. When false or omitted, selection uses transcript evidence and the asset must have a caption track. Not supported for audio-only assets. */
	use_shots?: boolean;
	output_steering?: MuxFindKeyMomentsOutputSteeringInput;
	target_duration?: MuxFindKeyMomentsTargetDurationInput;
};

/** Curated output_steering controls for execution scope, selection strategy, title style, audience, taxonomy, and rubric tie-breakers. Scope is enforced; other controls guide model behavior but do not guarantee exact output. */
export type MuxFindKeyMomentsOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput & MuxJsonValue;
	selection_strategy?: MuxKeyMomentsSelectionStrategyInput;
	title_style?: MuxKeyMomentsTitleStyleInput;
	/** Intended audience used as best-effort model guidance. Does not change the output schema. */
	audience?: string;
	brand_terms?: MuxOutputSteeringBrandTermsInput;
	topic_taxonomy?: MuxOutputSteeringTaxonomyInput & MuxJsonValue;
	/** Rubric dimensions to use as tie-breakers after applying selection strategy. Best-effort guidance only. */
	rubric_priorities?: Array<MuxKeyMomentsRubricPriorityInput>;
};

/** Preferred highlight duration range in seconds. Best-effort guidance, with millisecond precision. */
export type MuxFindKeyMomentsTargetDurationInput = {
	/** Preferred minimum highlight duration in seconds, with millisecond precision. */
	min: number;
	/** Preferred maximum highlight duration in seconds, with millisecond precision. */
	max: number;
};

export type MuxGenerateChaptersDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-chapters. */
	workflow: 'generate-chapters';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxGenerateChaptersDirectiveBindingParametersInput;
};

/** Parameters for generate-chapters, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGenerateChaptersDirectiveBindingParametersInput = {
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for the output chapter titles. Auto-detected from the transcript if omitted. */
	output_language_code?: string;
	output_steering?: MuxGenerateChaptersOutputSteeringInput;
	/** When true, the generated chapters are written back to the Mux asset as a chapters text track once the job completes, making them deliverable with the asset. Overwrites existing chapters: an asset holds a single chapters track, so any chapters track already on the asset is deleted and replaced —… */
	update_asset_chapters?: boolean;
};

export type MuxGenerateChaptersJobParametersInput = {
	/** The Mux asset ID of the video to generate chapters for. */
	asset_id: string;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for the output chapter titles. Auto-detected from the transcript if omitted. */
	output_language_code?: string;
	output_steering?: MuxGenerateChaptersOutputSteeringInput;
	/** When true, the generated chapters are written back to the Mux asset as a chapters text track once the job completes, making them deliverable with the asset. Overwrites existing chapters: an asset holds a single chapters track, so any chapters track already on the asset is deleted and replaced —… */
	update_asset_chapters?: boolean;
};

/** Curated output_steering controls for chapter style, granularity, audience, and brand terminology. These controls guide model behavior but do not guarantee exact output. */
export type MuxGenerateChaptersOutputSteeringInput = {
	chapter_style?: MuxChapterStyleInput;
	chapter_granularity?: MuxChapterGranularityInput;
	/** Intended audience used as best-effort model guidance. Does not change the output schema. */
	audience?: string;
	brand_terms?: MuxOutputSteeringBrandTermsInput;
};

/** One deliverable, such as a social post, blog post, or newsletter entry. Every variant produces each artifact. The channel sets conventions and a default cap, max_length sets the hard cap, and format controls Markdown. */
export type MuxGenerateContextualTextArtifactInput = {
	key: MuxGenerateContextualTextKeyInput;
	/** Optional guidance specific to this artifact, such as the deliverable to write. Applies in every variant. */
	instructions?: string;
	channel?: MuxGenerateContextualTextChannelInput;
	max_length?: MuxGenerateContextualTextMaxLengthInput;
	format?: MuxGenerateContextualTextFormatInput;
};

/** The deliverables to create. Every variant produces each artifact. Supports 1-5 artifacts with unique keys. */
export type MuxGenerateContextualTextArtifactsInput =
	Array<MuxGenerateContextualTextArtifactInput>;

/** Best-effort guidance for whether and how the text should invite the reader to engage further. */
export type MuxGenerateContextualTextCallToActionInput =
	| 'none'
	| 'soft'
	| 'direct';

/** Publishing channel whose conventions guide the result and set its default length: 300 words for generic and linkedin, 250 words for facebook and youtube, 100 words for tiktok, 1,500 characters for instagram, and 280 characters for x. generic has no platform conventions; its style follows the… */
export type MuxGenerateContextualTextChannelInput =
	| 'generic'
	| 'x'
	| 'linkedin'
	| 'facebook'
	| 'instagram'
	| 'tiktok'
	| 'youtube';

export type MuxGenerateContextualTextCharacterMaxLengthInput = {
	unit: 'characters';
	value: number;
};

export type MuxGenerateContextualTextDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-contextual-text. */
	workflow: 'generate-contextual-text';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters: MuxGenerateContextualTextDirectiveBindingParametersInput;
};

/** Parameters for generate-contextual-text, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGenerateContextualTextDirectiveBindingParametersInput = {
	/** When true for a video asset, generate or reuse Mux shots and attach a bounded sample of shot frames as additional visual evidence. Video assets always include a storyboard; the transcript remains authoritative. Not supported for audio-only assets. */
	use_shots?: boolean;
	output_steering?: MuxGenerateContextualTextOutputSteeringInput;
	variants: MuxGenerateContextualTextVariantsInput;
	artifacts: MuxGenerateContextualTextArtifactsInput;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for generated text. Defaults to the selected transcript track's language when available. */
	output_language_code?: string;
};

/** Whether the text may use Markdown syntax. plain contains no Markdown. */
export type MuxGenerateContextualTextFormatInput = 'plain' | 'markdown';

export type MuxGenerateContextualTextJobParametersInput = {
	/** The Mux asset ID whose transcript grounds the generated text. */
	asset_id: string;
	/** When true for a video asset, generate or reuse Mux shots and attach a bounded sample of shot frames as additional visual evidence. Video assets always include a storyboard; the transcript remains authoritative. Not supported for audio-only assets. */
	use_shots?: boolean;
	output_steering?: MuxGenerateContextualTextOutputSteeringInput;
	variants: MuxGenerateContextualTextVariantsInput;
	artifacts: MuxGenerateContextualTextArtifactsInput;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for generated text. Defaults to the selected transcript track's language when available. */
	output_language_code?: string;
};

/** Customer-chosen lowercase snake_case identifier used to correlate requested and returned content. */
export type MuxGenerateContextualTextKeyInput = string;

/** Hard output cap in characters or words. Defaults to the channel's cap. Text aims for about 85% of the cap regardless of the source's length, so set the length you want rather than relying on the default. x is always capped at 280 characters, even with a word cap. */
export type MuxGenerateContextualTextMaxLengthInput =
	| MuxGenerateContextualTextCharacterMaxLengthInput
	| MuxGenerateContextualTextWordMaxLengthInput;

/** Curated controls that apply to every generated artifact in every variant. Scope bounds execution; the other fields are best-effort writing guidance. To vary voice or audience between variants, use variant instructions. */
export type MuxGenerateContextualTextOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput & MuxJsonValue;
	/** The intended reader, used as best-effort guidance for framing, vocabulary, and assumed context. */
	audience?: string;
	voice?: MuxGenerateContextualTextVoiceInput;
	call_to_action?: MuxGenerateContextualTextCallToActionInput;
	brand_terms?: MuxOutputSteeringBrandTermsInput & MuxJsonValue;
};

/** A named version of the complete artifact set: every variant produces every artifact, so 2 variants and 2 artifacts produce 4 pieces of text. The key is an identifier only and does not steer generation; use instructions to give the variant an angle. */
export type MuxGenerateContextualTextVariantInput = {
	key: MuxGenerateContextualTextKeyInput;
	/** Optional bounded guidance that gives this variant a deliberate angle, such as a voice, audience, or focus (for example, "Playful voice for a Gen Z audience"). Applies to every artifact in the variant. Omit it to request another independent take on the same brief. */
	instructions?: string;
};

/** Named versions of the complete artifact set. Every variant produces every artifact. Supports 1-5 variants with unique keys. */
export type MuxGenerateContextualTextVariantsInput =
	Array<MuxGenerateContextualTextVariantInput>;

/** Best-effort writing voice for every generated artifact in every variant. To give variants different voices, describe the voice in each variant's instructions instead. */
export type MuxGenerateContextualTextVoiceInput =
	| 'conversational'
	| 'editorial'
	| 'playful'
	| 'professional';

export type MuxGenerateContextualTextWordMaxLengthInput = {
	unit: 'words';
	value: number;
};

export type MuxGenerateEngagementInsightsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-engagement-insights. */
	workflow: 'generate-engagement-insights';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxGenerateEngagementInsightsDirectiveBindingParametersInput;
};

/** Parameters for generate-engagement-insights, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGenerateEngagementInsightsDirectiveBindingParametersInput =
	Record<string, MuxJsonValue>;

export type MuxGenerateEngagementInsightsJobParametersInput = {
	/** The Mux asset ID of the video to analyze engagement for. */
	asset_id: string;
};

export type MuxGeneratePremiumCaptionsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-premium-captions. */
	workflow: 'generate-premium-captions';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxGeneratePremiumCaptionsDirectiveBindingParametersInput;
};

/** Parameters for generate-premium-captions, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGeneratePremiumCaptionsDirectiveBindingParametersInput = {
	/** BCP 47 language code of the audio (e.g. "en", "es"). A best-effort hint that biases transcription toward this language — it is not verified against the audio and does not guarantee the output language. When supplied, language detection is skipped and the captions are labeled with this code. The… */
	language_code?: string;
	replace_existing_tracks?: MuxGeneratePremiumCaptionsReplaceExistingTracksInput;
	/** Custom name for the uploaded Mux text track. Defaults to "{Language} (Generated)", e.g. "English (Generated)". Mux requires text track names to be unique on an asset. */
	track_name?: string;
	/** When true, speaker labels are identified and added to each caption cue. Useful for interviews, podcasts, and multi-speaker content. */
	include_speakers?: boolean;
	/** When true, word-level timestamps are exported as a JSON file accessible via temporary_words_url in the job outputs. The URL expires 7 days after the job completes. Billed at a higher unit rate. */
	include_words?: boolean;
	/** Whether to upload the generated SRT to the Mux asset as a new text track. Defaults to true. When false, no track is created and `replace_existing_tracks` must be `fail`; the generated SRT remains available via `temporary_srt_url`. */
	upload_to_mux?: boolean;
	phrases?: MuxGeneratePremiumCaptionsPhrasesInput;
};

export type MuxGeneratePremiumCaptionsJobParametersInput = {
	/** The Mux asset ID of the video to caption. */
	asset_id: string;
	/** BCP 47 language code of the audio (e.g. "en", "es"). A best-effort hint that biases transcription toward this language — it is not verified against the audio and does not guarantee the output language. When supplied, language detection is skipped and the captions are labeled with this code. The… */
	language_code?: string;
	replace_existing_tracks?: MuxGeneratePremiumCaptionsReplaceExistingTracksInput;
	/** Custom name for the uploaded Mux text track. Defaults to "{Language} (Generated)", e.g. "English (Generated)". Mux requires text track names to be unique on an asset. */
	track_name?: string;
	/** When true, speaker labels are identified and added to each caption cue. Useful for interviews, podcasts, and multi-speaker content. */
	include_speakers?: boolean;
	/** When true, word-level timestamps are exported as a JSON file accessible via temporary_words_url in the job outputs. The URL expires 7 days after the job completes. Billed at a higher unit rate. */
	include_words?: boolean;
	/** Whether to upload the generated SRT to the Mux asset as a new text track. Defaults to true. When false, no track is created and `replace_existing_tracks` must be `fail`; the generated SRT remains available via `temporary_srt_url`. */
	upload_to_mux?: boolean;
	phrases?: MuxGeneratePremiumCaptionsPhrasesInput;
};

/** Best-effort list of words or short phrases (proper nouns, product names, jargon) likely to appear in the audio, used to bias recognition toward correct spellings. Does not guarantee exact output. Each phrase may contain at most 49 characters and 5 words, and must not contain the characters <, >,… */
export type MuxGeneratePremiumCaptionsPhrasesInput = Array<string>;

/** What to do when the asset already has a text track in the same language as, or with the same name as, the new caption track. Defaults to `fail`, which rejects the request before any work is billed. `replace_all` deletes every such track first. `replace_generated` deletes only Mux Video… */
export type MuxGeneratePremiumCaptionsReplaceExistingTracksInput =
	| 'fail'
	| 'replace_all'
	| 'replace_generated';

/** An array of objects that each describe an input file to be used to create the asset. As a shortcut, `input` can also be a string URL for a file when only one input file is used. See `input[].url` for requirements. */
export type MuxInputSettingsInput = {
	/** The URL of the file that Mux should download and use. * For the main input file, this should be the URL to the muxed file for Mux to download, for example an MP4, MOV, MKV, or TS file. Mux supports most audio/video file formats and codecs, but for fastest processing, you should [use standard… */
	url?: string;
	/** An object that describes how the image file referenced in URL should be placed over the video (i.e. watermarking). Ensure that the URL is active and persists the entire lifespan of the video object. */
	overlay_settings?: {
		/** Where the vertical positioning of the overlay/watermark should begin from. Defaults to `"top"` */
		vertical_align?: 'top' | 'middle' | 'bottom';
		/** The distance from the vertical_align starting point and the image's closest edge. Can be expressed as a percent ("10%") or as a pixel value ("100px"). Negative values will move the overlay offscreen. In the case of 'middle', a positive value will shift the overlay towards the bottom and and a… */
		vertical_margin?: string;
		/** Where the horizontal positioning of the overlay/watermark should begin from. */
		horizontal_align?: 'left' | 'center' | 'right';
		/** The distance from the horizontal_align starting point and the image's closest edge. Can be expressed as a percent ("10%") or as a pixel value ("100px"). Negative values will move the overlay offscreen. In the case of 'center', a positive value will shift the image towards the right and and a… */
		horizontal_margin?: string;
		/** How wide the overlay should appear. Can be expressed as a percent ("10%") or as a pixel value ("100px"). If both width and height are left blank the width will be the true pixels of the image, applied as if the video has been scaled to fit a 1920x1080 frame. If height is supplied with no width,… */
		width?: string;
		/** How tall the overlay should appear. Can be expressed as a percent ("10%") or as a pixel value ("100px"). If both width and height are left blank the height will be the true pixels of the image, applied as if the video has been scaled to fit a 1920x1080 frame. If width is supplied with no height,… */
		height?: string;
		/** How opaque the overlay should appear, expressed as a percent. (Default 100%) */
		opacity?: string;
	};
	/** Generate subtitle tracks using automatic speech recognition with this configuration. Subtitles are generated using the audio of the input they are nested within. For direct uploads, this first input should omit the url parameter, as the main input file is provided via the direct upload. Note… */
	generated_subtitles?: Array<MuxAssetGeneratedSubtitleSettingsInput>;
	/** The time offset in seconds from the beginning of the video indicating the clip's starting marker. The default value is 0 when not included. This parameter is only applicable for creating clips when `input.url` has `mux://assets/{asset_id}` format. */
	start_time?: number;
	/** The time offset in seconds from the beginning of the video, indicating the clip's ending marker. The default value is the duration of the video when not included. This parameter is only applicable for creating clips when `input.url` has `mux://assets/{asset_id}` format. */
	end_time?: number;
	/** This parameter is required for `text` type tracks. */
	type?: 'video' | 'audio' | 'text';
	/** Type of text track. Use `subtitles` for subtitles and closed captions, or `chapters` for a chapters track. For more information on Subtitles / Closed Captions, [see this blog post](https://mux.com/blog/subtitles-captions-webvtt-hls-and-those-magic-flags/). This parameter is required for `text`… */
	text_type?: 'subtitles' | 'chapters';
	/** The language code value must be a valid [BCP 47](https://tools.ietf.org/html/bcp47) specification compliant value. For example, `en` for English or `en-US` for the US version of English. This parameter is required for `text` and `audio` track types. */
	language_code?: string;
	/** The name of the track containing a human-readable description. This value must be unique within each group of `text` or `audio` track types. The HLS manifest will associate a subtitle text track with this value. For example, the value should be "English" for a subtitle text track with… */
	name?: string;
	/** Indicates the track provides Subtitles for the Deaf or Hard-of-hearing (SDH). This optional parameter should be used for tracks with `type` of `text` and `text_type` set to `subtitles`. */
	closed_captions?: boolean;
	/** This optional parameter should be used for tracks with `type` of `text` and `text_type` set to `subtitles`. */
	passthrough?: string;
};

/** Current job status. */
export type MuxJobStatusInput =
	| 'pending'
	| 'processing'
	| 'completed'
	| 'errored'
	| 'cancelled';

export type MuxKeyMomentsRubricPriorityInput =
	| 'clarity_in_isolation'
	| 'emotional_intensity'
	| 'novelty'
	| 'soundbite_quality';

/** Best-effort guidance for what qualifies as a strong standalone key moment. */
export type MuxKeyMomentsSelectionStrategyInput =
	| 'standalone_hooks'
	| 'educational_takeaways'
	| 'story_beats'
	| 'product_moments'
	| 'speaker_highlights';

/** Best-effort title style guidance for generated moment titles. */
export type MuxKeyMomentsTitleStyleInput =
	| 'descriptive'
	| 'punchy'
	| 'educational'
	| 'social';

export type MuxLiveStreamEmbeddedSubtitleRequestInput = {
	/** A name for this live stream closed caption track. */
	name?: string;
	/** Arbitrary user-supplied metadata set for the live stream closed caption track. Max 255 characters. */
	passthrough?: string;
	/** The language of the closed caption stream. Value must be BCP 47 compliant. */
	language_code?: string;
	/** CEA-608 caption channel to read data from. */
	language_channel?: 'cc1' | 'cc2' | 'cc3' | 'cc4';
};

export type MuxLiveStreamGeneratedSubtitleRequestInput = {
	/** A name for this live stream subtitle track. */
	name?: string;
	/** Arbitrary metadata set for the live stream subtitle track. Max 255 characters. */
	passthrough?: string;
	/** The language of the audio from which subtitles are generated. */
	language_code?: 'en' | 'en-US' | 'es' | 'fr' | 'de' | 'pt' | 'it';
	/** Unique identifiers for existing Transcription Vocabularies to use while generating subtitles for the live stream. If the Transcription Vocabularies provided collectively have more than 1000 phrases, only the first 1000 phrases will be included. */
	transcription_vocabulary_ids?: Array<string>;
};

/** Customer provided metadata about this live stream. Note: This metadata may be publicly available via the video player. Do not include PII or sensitive information. */
export type MuxLiveStreamMetadataInput = {
	/** The live stream title. Max 512 code points. */
	title?: string;
};

/** `idle` indicates that there is no active broadcast. `active` indicates that there is an active broadcast and `disabled` status indicates that no future RTMP streams can be published. */
export type MuxLiveStreamStatusInput = 'active' | 'idle' | 'disabled';

/** The time in seconds a live stream may be continuously active before being disconnected. Defaults to 12 hours. */
export type MuxMaxContinuousDurationInput = number;

export type MuxModerateDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/moderate. */
	workflow: 'moderate';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxModerateDirectiveBindingParametersInput;
};

/** Parameters for moderate, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxModerateDirectiveBindingParametersInput = {
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** Score thresholds that determine whether content is flagged. When combined with sampling_interval or max_samples, the exceeds_threshold flag reflects whether any category's highest observed score exceeds its configured threshold. Defaults to {sexual: 0.7, violence: 0.8}. */
	thresholds?: {
		/** Score threshold for sexual content. Content scoring above this value triggers exceeds_threshold. */
		sexual?: number;
		/** Score threshold for violent content. Content scoring above this value triggers exceeds_threshold. */
		violence?: number;
	};
	/** Interval, in seconds, between sampled thumbnails. Minimum 5 seconds. When max_samples is also set, the actual sampling density is the more restrictive of the two constraints. */
	sampling_interval?: number;
	/** Maximum number of thumbnails to sample. Acts as a cap — if sampling_interval produces fewer samples than this limit, the interval is respected; otherwise samples are evenly distributed with first and last frames pinned. */
	max_samples?: number;
	output_steering?: MuxModerateOutputSteeringInput;
	on_flagged?: MuxActionOnFlaggedInput;
	/** Whether to moderate the asset's caption transcript in addition to sampled thumbnails. Applies to video assets with a ready caption track; audio-only assets are always moderated on their transcript. Set to false to moderate thumbnails only. */
	include_transcript?: boolean;
};

export type MuxModerateJobParametersInput = {
	/** The Mux asset ID of the video to moderate. */
	asset_id: string;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** Score thresholds that determine whether content is flagged. When combined with sampling_interval or max_samples, the exceeds_threshold flag reflects whether any category's highest observed score exceeds its configured threshold. Defaults to {sexual: 0.7, violence: 0.8}. */
	thresholds?: {
		/** Score threshold for sexual content. Content scoring above this value triggers exceeds_threshold. */
		sexual?: number;
		/** Score threshold for violent content. Content scoring above this value triggers exceeds_threshold. */
		violence?: number;
	};
	/** Interval, in seconds, between sampled thumbnails. Minimum 5 seconds. When max_samples is also set, the actual sampling density is the more restrictive of the two constraints. */
	sampling_interval?: number;
	/** Maximum number of thumbnails to sample. Acts as a cap — if sampling_interval produces fewer samples than this limit, the interval is respected; otherwise samples are evenly distributed with first and last frames pinned. */
	max_samples?: number;
	output_steering?: MuxModerateOutputSteeringInput;
	on_flagged?: MuxActionOnFlaggedInput;
	/** Whether to moderate the asset's caption transcript in addition to sampled thumbnails. Applies to video assets with a ready caption track; audio-only assets are always moderated on their transcript. Set to false to moderate thumbnails only. */
	include_transcript?: boolean;
};

/** Curated controls that optionally restrict moderation to an asset time range. */
export type MuxModerateOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput & MuxJsonValue;
};

/** Preferred brand or domain terms to use when supported by the source content. The combined length of all terms must be 240 characters or fewer. */
export type MuxOutputSteeringBrandTermsInput = Array<string>;

/** Optional media execution window in seconds on the original asset timeline. At least one of start_time and end_time is required, and start_time must be less than end_time. An end_time past the end of the media is clamped to it, and a window that starts at or after the end of the media is… */
export type MuxOutputSteeringScopeInput = {
	/** Start of the execution window in seconds from the beginning of the media. When omitted, the window starts at the beginning. */
	start_time?: number;
	/** End of the execution window in seconds from the beginning of the media. When omitted, the window extends to the end. */
	end_time?: number;
};

/** Controlled vocabulary used as best-effort guidance for generated labels and concepts. */
export type MuxOutputSteeringTaxonomyInput = {
	/** Optional customer-facing name for the taxonomy. */
	name?: string;
	/** Controlled vocabulary values used as best-effort model guidance. */
	values: Array<MuxOutputSteeringTaxonomyValueInput>;
	/** When false, the model should prefer values from the taxonomy. When true, non-taxonomy values may be used when no taxonomy value applies. */
	allow_other: boolean;
};

export type MuxOutputSteeringTaxonomyValueInput = {
	/** Canonical taxonomy value to prefer when supported by the source content. */
	label: string;
	/** Short explanation of when this value applies. */
	description?: string;
	/** Accepted alternate names that should normalize to the canonical label. */
	aliases?: Array<string>;
};

/** * `public` playback IDs are accessible by constructing an HLS URL like `https://stream.mux.com/${PLAYBACK_ID}` * `signed` playback IDs should be used with tokens `https://stream.mux.com/${PLAYBACK_ID}?token={TOKEN}`. See [Secure video playback](https://docs.mux.com/guides/secure-video-playback)… */
export type MuxPlaybackPolicyInput = 'public' | 'signed' | 'drm';

/** A list of domains allowed to play your videos. */
export type MuxReferrerDomainRestrictionRequestInput = {
	/** List of domains allowed to play videos. Possible values are * `[]` Empty Array indicates deny video playback requests for all domains * `["*"]` A Single Wildcard `*` entry means allow video playback requests from any domain * `["*.example.com", "foo.com"]` A list of up to 10 domains or valid… */
	allowed_domains: Array<string>;
	/** A boolean to determine whether to allow or deny HTTP requests without `Referer` HTTP request header. Playback requests coming from non-web/native applications like iOS, Android or smart TVs will not have a `Referer` HTTP header. Set this value to `true` to allow these playback requests. */
	allow_no_referrer?: boolean;
};

export type MuxSummarizeDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/summarize. */
	workflow: 'summarize';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters?: MuxSummarizeDirectiveBindingParametersInput;
};

/** Parameters for summarize, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxSummarizeDirectiveBindingParametersInput = {
	/** Tone for the generated summary. "neutral" for straightforward analysis, "playful" for witty and conversational, "professional" for executive-level reporting. */
	tone?: 'neutral' | 'playful' | 'professional';
	output_steering?: MuxSummarizeOutputSteeringInput;
	/** Maximum title length in words. */
	title_length?: number;
	/** Maximum description length in words. */
	description_length?: number;
	/** Maximum number of tags to include in the generated output. Defaults to 10. */
	tag_count?: number;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for the generated summary output (e.g. "en", "fr", "ja"). Auto-detected from the transcript if omitted. */
	output_language_code?: string;
	/** When true, the generated title is written to the Mux asset's metadata (asset.meta.title) once the summary completes. Defaults to false. Best-effort: a metadata-write failure does not fail the summary. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean;
};

export type MuxSummarizeJobParametersInput = {
	/** The Mux asset ID of the video to summarize. */
	asset_id: string;
	/** Tone for the generated summary. "neutral" for straightforward analysis, "playful" for witty and conversational, "professional" for executive-level reporting. */
	tone?: 'neutral' | 'playful' | 'professional';
	output_steering?: MuxSummarizeOutputSteeringInput;
	/** Maximum title length in words. */
	title_length?: number;
	/** Maximum description length in words. */
	description_length?: number;
	/** Maximum number of tags to include in the generated output. Defaults to 10. */
	tag_count?: number;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string;
	/** BCP 47 language code for the generated summary output (e.g. "en", "fr", "ja"). Auto-detected from the transcript if omitted. */
	output_language_code?: string;
	/** When true, the generated title is written to the Mux asset's metadata (asset.meta.title) once the summary completes. Defaults to false. Best-effort: a metadata-write failure does not fail the summary. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean;
};

/** Curated output_steering controls for execution scope, summary style, audience, brand terminology, and tag taxonomy. Scope is enforced; other controls guide model behavior but do not guarantee exact output. */
export type MuxSummarizeOutputSteeringInput = {
	scope?: MuxOutputSteeringScopeInput & MuxJsonValue;
	tag_taxonomy?: MuxSummaryTagTaxonomyInput;
	summary_style?: MuxSummaryStyleInput;
	/** Intended audience used as best-effort model guidance. Does not change the output schema. */
	audience?: string;
	brand_terms?: MuxOutputSteeringBrandTermsInput;
};

/** Best-effort style guidance for the generated title and description. */
export type MuxSummaryStyleInput = 'concise' | 'detailed' | 'editorial';

/** Controlled vocabulary for tag generation. This steers tags and may be deterministically filtered after generation. Supports up to 50 values and 2000 serialized characters. */
export type MuxSummaryTagTaxonomyInput = {
	/** Optional customer-facing name for the taxonomy, up to 100 characters. */
	name?: string;
	/** Controlled vocabulary values for generated tags. Supports 1-50 values. */
	values: Array<{
		/** Canonical tag value to prefer in generated tags, up to 100 characters. */
		label: string;
		/** Short explanation of when this tag applies, up to 300 characters. */
		description?: string;
		/** Accepted alternate names that should normalize to the canonical label. Up to 10 aliases, each up to 100 characters. */
		aliases?: Array<string>;
	}>;
	/** When false, generated tags are filtered to taxonomy labels and aliases. When true, unmatched tags may remain. */
	allow_other: boolean;
};

/** A phrase or word belonging to a Transcription Vocabulary. */
export type MuxTranscriptionVocabularyPhraseInput = string;

/** Optional subtitle attachment settings. Omitting this object or its upload_to_mux disables caption upload; the dub's WebVTT download remains available when retrieval succeeds. */
export type MuxTranslateAudioCaptionsInput = {
	/** Whether to attach the dub's translated WebVTT as a subtitle track. Defaults to false, independently of the audio upload_to_mux. Caption conflicts and other attachment failures omit caption_track_id without failing the completed dub. */
	upload_to_mux?: boolean;
	/** Name for the dubbed subtitle track. Defaults to {Language} (dub), e.g. Spanish (dub). Independent of the audio track_name. */
	track_name?: string;
	replace_existing_tracks?: MuxTranslateAudioCaptionsReplaceExistingTracksInput;
};

/** Subtitle conflict policy. Defaults to fail. Conflicts under this policy prevent subtitle attachment and omit caption_track_id without failing the dubbing job. replace_generated deletes only Mux-generated subtitles; uploaded tracks, including earlier Robots outputs, block it. replace_all deletes… */
export type MuxTranslateAudioCaptionsReplaceExistingTracksInput =
	| 'fail'
	| 'replace_all'
	| 'replace_generated';

export type MuxTranslateAudioDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/translate-audio. */
	workflow: 'translate-audio';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters: MuxTranslateAudioDirectiveBindingParametersInput;
};

/** Parameters for translate-audio, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxTranslateAudioDirectiveBindingParametersInput = {
	/** Name for the dubbed Mux audio track. Defaults to "{Language} (Auto-dubbed)", e.g. "Spanish (Auto-dubbed)". Mux requires audio track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string;
	/** Whether to automatically upload the translated audio track to the Mux asset. Defaults to true. Must be false for audio-only assets, clips, and assets created from live streams, because Mux cannot add audio tracks to them; the job then returns downloadable audio instead. To keep a clip's dub on… */
	upload_to_mux?: boolean;
	replace_existing_tracks?: MuxTranslateAudioReplaceExistingTracksInput;
	captions?: MuxTranslateAudioCaptionsInput;
	/** BCP 47 language tag for the target audio (e.g. "es", "ur", "yue"). See [supported languages](https://www.mux.com/docs/guides/robots-supported-languages#translate-audio). Known ISO 639-3 aliases are accepted. Region and script subtags are retained on Mux tracks, but dubbing uses the base language. */
	output_language_code: string;
};

export type MuxTranslateAudioJobParametersInput = {
	/** The Mux asset ID of the video to translate. */
	asset_id: string;
	/** Name for the dubbed Mux audio track. Defaults to "{Language} (Auto-dubbed)", e.g. "Spanish (Auto-dubbed)". Mux requires audio track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string;
	/** Whether to automatically upload the translated audio track to the Mux asset. Defaults to true. Must be false for audio-only assets, clips, and assets created from live streams, because Mux cannot add audio tracks to them; the job then returns downloadable audio instead. To keep a clip's dub on… */
	upload_to_mux?: boolean;
	replace_existing_tracks?: MuxTranslateAudioReplaceExistingTracksInput;
	captions?: MuxTranslateAudioCaptionsInput;
	/** BCP 47 language tag for the target audio (e.g. "es", "ur", "yue"). See [supported languages](https://www.mux.com/docs/guides/robots-supported-languages#translate-audio). Known ISO 639-3 aliases are accepted. Region and script subtags are retained on Mux tracks, but dubbing uses the base language. */
	output_language_code: string;
};

/** What to do when the asset already has an audio track in the same language as, or with the same name as, the new dubbed track. Defaults to `fail`, which rejects the request before any dubbing is billed. `replace_all` deletes every such track first. Audio tracks are never auto-generated by Mux… */
export type MuxTranslateAudioReplaceExistingTracksInput =
	| 'fail'
	| 'replace_all'
	| 'replace_generated';

export type MuxTranslateCaptionsDirectiveBindingInput = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id: string;
	/** Workflow identifier used by POST /robots/v1/jobs/translate-captions. */
	workflow: 'translate-captions';
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string>;
	parameters: MuxTranslateCaptionsDirectiveBindingParametersInput;
};

/** Parameters for translate-captions, excluding engine-supplied asset_id and source track_id where applicable. The engine selects the first eligible ready subtitle in asset track order, or the single ready legacy text transcript on an audio-only asset, whose language differs from… */
export type MuxTranslateCaptionsDirectiveBindingParametersInput = {
	/** Name for the translated Mux text track. Defaults to "{Language} (Auto-translated)", e.g. "Spanish (Auto-translated)". Mux requires text track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string;
	/** Whether to upload the translated VTT and attach it as a text track on the Mux asset. Defaults to true. */
	upload_to_mux?: boolean;
	never_translate?: MuxTranslateCaptionsNeverTranslateTermsInput;
	replace_existing_tracks?: MuxTranslateCaptionsReplaceExistingTracksInput;
	/** BCP 47 language code for the translated output (e.g. "es", "ja"). Unless replace_existing_tracks allows replacement, the asset must not already have a text track for this language. */
	output_language_code: string;
};

export type MuxTranslateCaptionsJobParametersInput = {
	/** The Mux asset ID of the video whose captions will be translated. */
	asset_id: string;
	/** Mux text track ID of the source captions. Must identify a ready subtitle track, or the single ready legacy text transcript without subtitle metadata on an audio-only asset. A missing or unready source is rejected. */
	track_id: string;
	/** Name for the translated Mux text track. Defaults to "{Language} (Auto-translated)", e.g. "Spanish (Auto-translated)". Mux requires text track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string;
	/** Whether to upload the translated VTT and attach it as a text track on the Mux asset. Defaults to true. */
	upload_to_mux?: boolean;
	never_translate?: MuxTranslateCaptionsNeverTranslateTermsInput;
	replace_existing_tracks?: MuxTranslateCaptionsReplaceExistingTracksInput;
	/** BCP 47 language code for the translated output (e.g. "es", "ja"). Unless replace_existing_tracks allows replacement, the asset must not already have a text track for this language. */
	output_language_code: string;
};

/** Best-effort list of terms (brand names, proper nouns) to preserve verbatim in the translated captions. Does not guarantee exact output. Terms must not contain '<' or '>', invisible characters, or characters altered by Unicode normalization. */
export type MuxTranslateCaptionsNeverTranslateTermsInput = Array<string>;

/** What to do when the asset already has a text track in the same language as, or with the same name as, the translated track. Defaults to `fail`, which rejects the request before any translation is billed. `replace_all` deletes every such track first. `replace_generated` deletes only Mux Video… */
export type MuxTranslateCaptionsReplaceExistingTracksInput =
	| 'fail'
	| 'replace_all'
	| 'replace_generated';

/** Updates the new asset settings to use to generate a new asset for this live stream. Only the `mp4_support`, `master_access`, and `video_quality` settings may be updated. */
export type MuxUpdateLiveStreamNewAssetSettingsInput = {
	/** Deprecated. See the [Static Renditions API](https://www.mux.com/docs/guides/enable-static-mp4-renditions#during-live-stream-creation) for the updated API. Specify what level of support for mp4 playback should be added to new assets generated from this live stream. * The `none` option disables… */
	mp4_support?:
		| 'none'
		| 'standard'
		| 'capped-1080p'
		| 'audio-only'
		| 'audio-only,capped-1080p';
	/** Add or remove access to the master version of the video. */
	master_access?: 'temporary' | 'none';
	/** The video quality controls the cost, quality, and available platform features for the asset. [See the video quality guide for more details.](https://docs.mux.com/guides/use-video-quality-levels) */
	video_quality?: 'plus' | 'premium';
	meta?: MuxAssetMetadataInput;
};

/** Rules that control what user agents are allowed to play your videos. Please see [Using User-Agent HTTP header for validation](https://docs.mux.com/guides/secure-video-playback#using-user-agent-http-header-for-validation) for more details on this feature. */
export type MuxUserAgentRestrictionRequestInput = {
	/** Whether or not to allow views without a `User-Agent` HTTP request header. */
	allow_no_user_agent?: boolean;
	/** Whether or not to allow high risk user agents. The high risk user agents are defined by Mux. */
	allow_high_risk_user_agent?: boolean;
};

/** The Robots workflow for this binding. */
export type MuxWorkflowNameInput =
	| 'analyze-structure'
	| 'summarize'
	| 'generate-contextual-text'
	| 'moderate'
	| 'generate-chapters'
	| 'edit-captions'
	| 'translate-captions'
	| 'translate-audio'
	| 'ask-questions'
	| 'find-key-moments'
	| 'generate-engagement-insights'
	| 'generate-premium-captions'
	| 'find-best-thumbnails';

export type MuxAbridgedVideoView = {
	id?: string | null;
	viewer_os_family?: string | null;
	viewer_application_name?: string | null;
	video_title?: string | null;
	total_row_count?: number | null;
	player_error_message?: string | null;
	player_error_code?: string | null;
	error_type_id?: number | null;
	country_code?: string | null;
	view_start?: string | null;
	view_end?: string | null;
	viewer_experience_score?: number | null;
	watch_time?: number | null;
	playback_failure?: boolean | null;
};

/** Optional action taken automatically when exceeds_threshold is true. When omitted, the job only reports scores and takes no action. Note: in a directive run that targets the same asset with other workflows, deleting playback IDs can break sibling workflows that need a playback ID. */
export type MuxActionOnFlagged = {
	/** Action to take when exceeds_threshold is true. "delete_playback_ids" deletes every playback ID on the asset, making it unplayable while preserving the underlying asset so it can be re-published or reviewed. */
	action?: string | null;
};

/** Best-effort outcomes for attempted asset updates. Omitted when no update was attempted, including when only chapters were requested but none were generated. */
export type MuxAnalyzeStructureAssetUpdateOutcomes = {
	title?: MuxAnalyzeStructureTitleAssetUpdate | null;
	chapters?: MuxAnalyzeStructureChaptersAssetUpdate | null;
};

export type MuxAnalyzeStructureChapter = {
	/** Chapter start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Chapter end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
	/** Concise chapter title. */
	title?: string | null;
};

/** Present when a chapters update was attempted. Omitted when no chapters were generated; any existing chapters track is left unchanged. When status is `failed` and replaced_track_ids is nonempty, deletion succeeded but replacement creation failed, leaving the asset without a chapters track. */
export type MuxAnalyzeStructureChaptersAssetUpdate = {
	/** Outcome of the requested chapters track update. */
	status?: string | null;
	/** ID of the newly created chapters track. */
	track_id?: string | null;
	replaced_track_ids?: MuxReplacedTrackIds | null;
};

export type MuxAnalyzeStructureConcept = string;

export type MuxAnalyzeStructureCue = {
	/** Cue start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Cue end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
	/** Transcript text for this cue. */
	text?: string | null;
};

export type MuxAnalyzeStructureDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/analyze-structure. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxAnalyzeStructureDirectiveBindingParameters | null;
};

/** Parameters for analyze-structure, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxAnalyzeStructureDirectiveBindingParameters = {
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for generated text. Auto-detected from available evidence when omitted. Transcript cues and verbatim quotes remain in their source language. */
	output_language_code?: string | null;
	output_steering?: MuxAnalyzeStructureOutputSteering | null;
	/** When true, writes the generated title to asset.meta.title after analysis. Defaults to false. Best-effort: a metadata-write failure does not fail the analysis. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean | null;
	/** When true, replaces or creates the asset's chapters track after analysis. Defaults to false. Best-effort: a chapters-write failure does not fail the analysis. Check outputs.asset_updates.chapters for the outcome. */
	update_asset_chapters?: boolean | null;
};

/** Best-effort guidance that moves scene and chapter density together. */
export type MuxAnalyzeStructureGranularity = string;

export type MuxAnalyzeStructureJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxAnalyzeStructureJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: MuxAnalyzeStructureJobOutputs | null;
};

/** Workflow results. Present when status is 'completed'. */
export type MuxAnalyzeStructureJobOutputs = {
	/** Generated title for the analyzed media. */
	title?: string | null;
	/** Generated summary of the analyzed media. */
	summary?: string | null;
	/** Generated tags. Always present and empty when no tag qualifies. */
	tags?: Array<string> | null;
	/** Generated chapters in timeline order. Chapters are generated only when the analyzed range is at least 60 seconds long and has at least two coverage segments. Always present, and may be empty even when those conditions are met. */
	chapters?: Array<MuxAnalyzeStructureChapter> | null;
	/** Generated scenes in timeline order. Always present and empty for audio-only media. */
	scenes?: Array<MuxAnalyzeStructureScene> | null;
	/** Generated key moments in timeline order. Always present and empty when no moment qualifies. */
	key_moments?: Array<MuxAnalyzeStructureKeyMoment> | null;
	asset_updates?: MuxAnalyzeStructureAssetUpdateOutcomes | null;
};

export type MuxAnalyzeStructureJobParameters = {
	/** The Mux asset ID of the video to analyze. */
	asset_id?: string | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for generated text. Auto-detected from available evidence when omitted. Transcript cues and verbatim quotes remain in their source language. */
	output_language_code?: string | null;
	output_steering?: MuxAnalyzeStructureOutputSteering | null;
	/** When true, writes the generated title to asset.meta.title after analysis. Defaults to false. Best-effort: a metadata-write failure does not fail the analysis. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean | null;
	/** When true, replaces or creates the asset's chapters track after analysis. Defaults to false. Best-effort: a chapters-write failure does not fail the analysis. Check outputs.asset_updates.chapters for the outcome. */
	update_asset_chapters?: boolean | null;
};

export type MuxAnalyzeStructureJobResponse = {
	data?: MuxAnalyzeStructureJob | null;
};

export type MuxAnalyzeStructureKeyMoment = {
	/** Key moment start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Key moment end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
	/** Overall evidence-grounded quality score from 0.0 to 1.0. */
	overall_score?: number | null;
	/** Short title for the key moment. */
	title?: string | null;
	/** Transcript cues overlapping this key moment. Empty when no usable transcript evidence is available. */
	cues?: Array<MuxAnalyzeStructureCue> | null;
	quotable_segment?: MuxAnalyzeStructureQuotableSegment | null;
	/** Summary of what is said during the moment. */
	audible_narrative?: string | null;
	/** Evidence-grounded concepts from the audible content. */
	notable_audible_concepts?: Array<MuxAnalyzeStructureConcept> | null;
	/** Summary of what visually happens during the moment. */
	visual_narrative?: string | null;
	/** Scored concepts from the visual content. */
	notable_visual_concepts?: Array<MuxAnalyzeStructureVisualConcept> | null;
};

/** Curated controls that restrict Analyze Structure execution or guide its generated metadata without exposing raw prompt editing. The scope start is inclusive, the end is exclusive, and returned timestamps remain absolute. */
export type MuxAnalyzeStructureOutputSteering = {
	scope?: MuxOutputSteeringScope | null;
	/** Intended audience used as best-effort guidance without changing the output schema. */
	audience?: string | null;
	brand_terms?: MuxOutputSteeringBrandTerms | null;
	topic_taxonomy?: MuxOutputSteeringTaxonomy | null;
	granularity?: MuxAnalyzeStructureGranularity | null;
};

/** Best short verbatim quote from the moment when one is supported. */
export type MuxAnalyzeStructureQuotableSegment = {
	/** Quote start time in seconds on the original asset timeline. Fractional seconds are supported. */
	time?: number | null;
	/** Verbatim transcript quote selected from the key moment. */
	text?: string | null;
};

export type MuxAnalyzeStructureScene = {
	/** Scene start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Scene end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
	/** Short human-readable title for the scene. */
	title?: string | null;
	/** Transcript cues overlapping this scene. Empty when no usable transcript evidence is available. */
	cues?: Array<MuxAnalyzeStructureCue> | null;
	/** Summary of what is said during the scene, when transcript evidence supports one. */
	audible_narrative?: string | null;
	/** Summary of what visually happens during the scene. */
	visual_narrative?: string | null;
	/** Combined audible and visual takeaway when both evidence types are meaningfully present. */
	blended_narrative?: string | null;
	/** Evidence-grounded concepts from the audible content. */
	notable_audible_concepts?: Array<MuxAnalyzeStructureConcept> | null;
	/** Scored concepts from the visual content. */
	notable_visual_concepts?: Array<MuxAnalyzeStructureVisualConcept> | null;
	/** Optional ordered shot or beat breakdown within the scene. */
	shots?: Array<MuxAnalyzeStructureShot> | null;
	/** Number of source shots or visual beats grouped into the scene. */
	shot_count?: number | null;
};

export type MuxAnalyzeStructureShot = {
	/** Shot or beat start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Shot or beat end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
	/** Short description of what happens during this shot or beat. */
	visual_description?: string | null;
};

/** Present when a title update was requested. */
export type MuxAnalyzeStructureTitleAssetUpdate = {
	/** Outcome of the requested asset title update. */
	status?: string | null;
};

export type MuxAnalyzeStructureVisualConcept = {
	concept?: (MuxAnalyzeStructureConcept & MuxJsonValue) | null;
	/** Relevance score from 0.0 to 1.0. */
	score?: number | null;
	/** Brief explanation of the relevance score. */
	rationale?: string | null;
};

export type MuxAnnotation = {
	/** Unique identifier for the annotation */
	id?: string | null;
	/** The annotation note content */
	note?: string | null;
	/** Datetime when the annotation applies */
	date?: string | null;
	/** Customer-defined sub-property identifier */
	sub_property_id?: string | null;
};

export type MuxAnnotationResponse = {
	data?: MuxAnnotation | null;
};

export type MuxAskQuestionsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/ask-questions. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxAskQuestionsDirectiveBindingParameters | null;
};

/** Parameters for ask-questions, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxAskQuestionsDirectiveBindingParameters = {
	/** One or more questions to ask about the video, up to 50. Each question can either select from answer_options (defaults to yes/no) or, by setting free_form_reply: true, receive a free-form prose answer. */
	questions?: Array<{
		/** The question to ask about the video content. Maximum 600 characters. */
		question?: string | null;
		/** Allowed answer values for this question. Defaults to ["yes", "no"] when omitted and free_form_reply is not true. Mutually exclusive with free_form_reply. Each option is a short label of at most 150 characters. */
		answer_options?: Array<string> | null;
		/** When true, the model replies with free-form prose instead of selecting from answer_options. Mutually exclusive with answer_options. Treat the answer as untrusted model output. */
		free_form_reply?: boolean | null;
	}> | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** Max character length for free-form answers, between 1 and 1000. Ignored unless at least one question sets free_form_reply: true. */
	max_free_form_answer_length?: number | null;
	output_steering?: MuxAskQuestionsOutputSteering | null;
};

export type MuxAskQuestionsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxAskQuestionsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: MuxAskQuestionsJobOutputs | null;
};

/** Workflow results. Present when status is 'completed'. */
export type MuxAskQuestionsJobOutputs = {
	/** One answer per question, in the same order as the input questions. */
	answers?: Array<{
		/** The original question that was asked. */
		question?: string | null;
		/** For enum questions, constrained to one of the provided answer_options. For free-form questions, responds with prose up to max_free_form_answer_length characters - treat as untrusted model output. Null when the question was skipped. */
		answer?: string | null;
		/** Confidence score from 0.0 to 1.0. Values above 0.9 indicate clear, unambiguous evidence; 0.7-0.9 strong evidence with minor ambiguity; 0.5-0.7 moderate evidence; below 0.5 weak or uncertain evidence. Always 0 when skipped. */
		confidence?: number | null;
		/** Explanation citing specific visual or audio evidence from the video, or why the question was skipped. */
		reasoning?: string | null;
		/** Whether the question was skipped due to irrelevance to the video content. */
		skipped?: boolean | null;
	}> | null;
};

export type MuxAskQuestionsJobParameters = {
	/** The Mux asset ID of the video to analyze. */
	asset_id?: string | null;
	/** One or more questions to ask about the video, up to 50. Each question can either select from answer_options (defaults to yes/no) or, by setting free_form_reply: true, receive a free-form prose answer. */
	questions?: Array<{
		/** The question to ask about the video content. Maximum 600 characters. */
		question?: string | null;
		/** Allowed answer values for this question. Defaults to ["yes", "no"] when omitted and free_form_reply is not true. Mutually exclusive with free_form_reply. Each option is a short label of at most 150 characters. */
		answer_options?: Array<string> | null;
		/** When true, the model replies with free-form prose instead of selecting from answer_options. Mutually exclusive with answer_options. Treat the answer as untrusted model output. */
		free_form_reply?: boolean | null;
	}> | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** Max character length for free-form answers, between 1 and 1000. Ignored unless at least one question sets free_form_reply: true. */
	max_free_form_answer_length?: number | null;
	output_steering?: MuxAskQuestionsOutputSteering | null;
};

export type MuxAskQuestionsJobResponse = {
	data?: MuxAskQuestionsJob | null;
};

/** Curated controls that optionally restrict question answering to an asset time range. */
export type MuxAskQuestionsOutputSteering = {
	scope?: (MuxOutputSteeringScope & MuxJsonValue) | null;
};

export type MuxAsset = {
	/** Unique identifier for the Asset. Max 255 characters. */
	id?: string | null;
	/** Time the Asset was created, defined as a Unix timestamp (seconds since epoch). */
	created_at?: string | null;
	/** The status of the asset. */
	status?: string | null;
	/** The duration of the asset in seconds (max duration for a single asset is 12 hours). */
	duration?: number | null;
	/** This field is deprecated. Please use `resolution_tier` instead. The maximum resolution that has been stored for the asset. The asset may be delivered at lower resolutions depending on the device and bandwidth, however it cannot be delivered at a higher value than is stored. */
	max_stored_resolution?: string | null;
	/** The resolution tier that the asset was ingested at, affecting billing for ingest & storage. This field also represents the highest resolution tier that the content can be delivered at, however the actual resolution may be lower depending on the device, bandwidth, and exact resolution of the… */
	resolution_tier?: string | null;
	/** Max resolution tier can be used to control the maximum `resolution_tier` your asset is encoded, stored, and streamed at. If not set, this defaults to `1080p`. */
	max_resolution_tier?: string | null;
	/** This field is deprecated. Please use `video_quality` instead. The encoding tier informs the cost, quality, and available platform features for the asset. The default encoding tier for an account can be set in the Mux Dashboard. [See the video quality guide for more… */
	encoding_tier?: string | null;
	/** The video quality controls the cost, quality, and available platform features for the asset. The default video quality for an account can be set in the Mux Dashboard. This field replaces the deprecated `encoding_tier` value. [See the video quality guide for more… */
	video_quality?: string | null;
	/** The maximum frame rate that has been stored for the asset. The asset may be delivered at lower frame rates depending on the device and bandwidth, however it cannot be delivered at a higher value than is stored. This field may return -1 if the frame rate of the input cannot be reliably determined. */
	max_stored_frame_rate?: number | null;
	/** The aspect ratio of the asset in the form of `width:height`, for example `16:9`. */
	aspect_ratio?: string | null;
	/** An array of Playback ID objects. Use these to create HLS playback URLs. See [Play your videos](https://docs.mux.com/guides/play-your-videos) for more details. */
	playback_ids?: Array<MuxPlaybackID> | null;
	/** The individual media tracks that make up an asset. */
	tracks?: Array<MuxTrack> | null;
	/** Object that describes any errors that happened when processing this asset. */
	errors?: {
		/** The type of error that occurred for this asset. */
		type?: string | null;
		/** Error messages with more details. */
		messages?: Array<string> | null;
	} | null;
	/** Unique identifier for the Direct Upload. This is an optional parameter added when the asset is created from a direct upload. */
	upload_id?: string | null;
	/** Indicates whether the live stream that created this asset is currently `active` and not in `idle` state. This is an optional parameter added when the asset is created from a live stream. */
	is_live?: boolean | null;
	/** You can set this field to anything you want. It will be included in the asset details and related webhooks. If you're looking for more structured metadata, such as `title` or `external_id` , you can use the `meta` object instead. **Max: 255 characters**. */
	passthrough?: string | null;
	/** Unique identifier for the live stream. This is an optional parameter added when the asset is created from a live stream. */
	live_stream_id?: string | null;
	/** An object containing the current status of Master Access and the link to the Master MP4 file when ready. This object does not exist if `master_access` is set to `none` and when the temporary URL expires. */
	master?: {
		status?: string | null;
		/** The temporary URL to the master version of the video, as an MP4 file. This URL will expire after 24 hours. */
		url?: string | null;
	} | null;
	master_access?: string | null;
	/** Deprecated. The level of MP4 support requested through the legacy `mp4_support` option, or `none` if it was not used. Renditions created this way appear in the `static_renditions` object alongside renditions created with the [Static Renditions… */
	mp4_support?: string | null;
	/** Asset Identifier of the video used as the source for creating the clip. */
	source_asset_id?: string | null;
	/** Normalize the audio track loudness level. This parameter is only applicable to on-demand (not live) assets. */
	normalize_audio?: boolean | null;
	/** An object containing the current status of any static renditions (MP4s) for this asset. The object does not exist if no static renditions have been requested. See [Download your videos](https://docs.mux.com/guides/enable-static-mp4-renditions) for more information. This object is populated by… */
	static_renditions?: {
		/** Indicates the aggregate status of MP4 renditions created with the deprecated `mp4_support` option. This field is only meaningful when `mp4_support` is enabled on the asset. For renditions created with the Static Renditions API, use the per-rendition `files[].status` field instead. */
		status?: string | null;
		/** Array of file objects. */
		files?: Array<MuxStaticRendition> | null;
	} | null;
	/** An array of individual live stream recording sessions. A recording session is created on each encoder connection during the live stream. Additionally any time slate media is inserted during brief interruptions in the live stream media or times when the live streaming software disconnects, a… */
	recording_times?: Array<{
		/** The time at which the recording for the live stream started. The time value is Unix epoch time represented in ISO 8601 format. */
		started_at?: string | null;
		/** The duration of the live stream recorded. The time value is in seconds. */
		duration?: number | null;
		/** The type of media represented by the recording session, either `content` for normal stream content or `slate` for slate media inserted during stream interruptions. */
		type?: string | null;
	}> | null;
	/** An object containing one or more reasons the input file is non-standard. See [the guide on minimizing processing time](https://docs.mux.com/guides/minimize-processing-time) for more information on what a standard input is defined as. This object only exists on on-demand assets that have… */
	non_standard_input_reasons?: {
		/** The video codec used on the input file. For example, the input file encoded with `av1` video codec is non-standard and the value of this parameter is `av1`. */
		video_codec?: string | null;
		/** The audio codec used on the input file. Non-AAC audio codecs are non-standard. */
		audio_codec?: string | null;
		/** The video key frame Interval (also called as Group of Picture or GOP) of the input file is `high`. This parameter is present when the gop is greater than 20 seconds. */
		video_gop_size?: string | null;
		/** The video frame rate of the input file. Video with average frames per second (fps) less than 5 or greater than 120 is non-standard. A `-1` frame rate value indicates Mux could not determine the frame rate of the video track. */
		video_frame_rate?: string | null;
		/** The video resolution of the input file. Video resolution higher than 2048 pixels on any one dimension (height or width) is considered non-standard, The resolution value is presented as `width` x `height` in pixels. */
		video_resolution?: string | null;
		/** The video bitrate of the input file is `high`. This parameter is present when the average bitrate of any key frame interval (also known as Group of Pictures or GOP) is higher than what's considered standard which typically is 16 Mbps. */
		video_bitrate?: string | null;
		/** The video pixel aspect ratio of the input file. */
		pixel_aspect_ratio?: string | null;
		/** Video Edit List reason indicates that the input file's video track contains a complex Edit Decision List. */
		video_edit_list?: string | null;
		/** Audio Edit List reason indicates that the input file's audio track contains a complex Edit Decision List. */
		audio_edit_list?: string | null;
		/** A catch-all reason when the input file in created with non-standard encoding parameters. */
		unexpected_media_file_parameters?: string | null;
		/** The video pixel format, as a string, returned by libav. Considered non-standard if not one of yuv420p or yuvj420p. HEVC inputs additionally permit yuv420p10le. */
		unsupported_pixel_format?: string | null;
	} | null;
	/** True means this live stream is a test asset. A test asset can help evaluate the Mux Video APIs without incurring any cost. There is no limit on number of test assets created. Test assets are watermarked with the Mux logo, limited to 10 seconds, and deleted after 24 hrs. */
	test?: boolean | null;
	/** The type of ingest used to create the asset. */
	ingest_type?: string | null;
	meta?: MuxAssetMetadata | null;
	progress?: MuxAssetProgress | null;
	/** The Mux Robots directives applied to the asset. */
	directives?: Array<MuxAssetDirective> | null;
	/** Whether to perform shot detection on this asset. Shots are only generated for video assets and will not be generated for audio-only assets. */
	generate_shots?: boolean | null;
	shots?: MuxAssetShots | null;
	/** The media time within the asset used when a thumbnail without an explicit time is requested. */
	thumbnail_time?: number | null;
};

/** A Mux Robots directive to apply to the asset. */
export type MuxAssetDirective = {
	/** The Mux Robots directive identifier. */
	id?: string | null;
};

export type MuxAssetGeneratedSubtitleSettings = {
	/** A name for this subtitle track. */
	name?: string | null;
	/** Arbitrary metadata set for the subtitle track. Max 255 characters. */
	passthrough?: string | null;
	/** The language of the audio from which subtitles are generated. Selecting a language of "auto" will allow language detection to set the language code automatically. */
	language_code?: string | null;
};

/** Customer provided metadata about this asset. Note: This metadata may be publicly available via the video player. Do not include PII or sensitive information. */
export type MuxAssetMetadata = {
	/** The asset title. Max 512 code points. */
	title?: string | null;
	/** This is an identifier you provide to keep track of the creator of the asset. Max 128 code points. */
	creator_id?: string | null;
	/** This is an identifier you provide to link the asset to your own data. Max 128 code points. */
	external_id?: string | null;
};

export type MuxAssetOptions = {
	/** Deprecated. Use `inputs` instead, which accepts an identical type. */
	input?: Array<MuxInputSettings> | null;
	/** An array of objects that each describe an input file to be used to create the asset. As a shortcut, input can also be a string URL for a file when only one input file is used. See `input[].url` for requirements. */
	inputs?: Array<MuxInputSettings> | null;
	/** Deprecated. Use `playback_policies` instead, which accepts an identical type. */
	playback_policy?: Array<MuxPlaybackPolicy> | null;
	/** An array of playback policy names that you want applied to this asset and available through `playback_ids`. Options include: * `"public"` (anyone with the playback URL can stream the asset). * `"signed"` (an additional access token is required to play the asset). If no `playback_policies` are… */
	playback_policies?: Array<MuxPlaybackPolicy> | null;
	/** An array of playback policy objects that you want applied to this asset and available through `playback_ids`. `advanced_playback_policies` must be used instead of `playback_policies` when creating a DRM playback ID. */
	advanced_playback_policies?: Array<MuxCreatePlaybackIDRequest> | null;
	/** You can set this field to anything you want. It will be included in the asset details and related webhooks. If you're looking for more structured metadata, such as `title` or `external_id`, you can use the `meta` object instead. **Max: 255 characters**. */
	passthrough?: string | null;
	/** Deprecated. See the [Static Renditions API](https://www.mux.com/docs/guides/enable-static-mp4-renditions) for the updated API. Specify what level of support for mp4 playback. You may not enable both `mp4_support` and `static_renditions`. * The `capped-1080p` option produces a single MP4 file,… */
	mp4_support?: string | null;
	/** Normalize the audio track loudness level. This parameter is only applicable to on-demand (not live) assets. */
	normalize_audio?: boolean | null;
	/** Specify what level (if any) of support for master access. Master access can be enabled temporarily for your asset to be downloaded. See the [Download your videos guide](https://docs.mux.com/guides/enable-static-mp4-renditions) for more information. */
	master_access?: string | null;
	/** Marks the asset as a test asset when the value is set to true. A Test asset can help evaluate the Mux Video APIs without incurring any cost. There is no limit on number of test assets created. Test asset are watermarked with the Mux logo, limited to 10 seconds, deleted after 24 hrs. */
	test?: boolean | null;
	/** Max resolution tier can be used to control the maximum `resolution_tier` your asset is encoded, stored, and streamed at. If not set, this defaults to `1080p`. */
	max_resolution_tier?: string | null;
	/** This field is deprecated. Please use `video_quality` instead. The encoding tier informs the cost, quality, and available platform features for the asset. The default encoding tier for an account can be set in the Mux Dashboard. [See the video quality guide for more… */
	encoding_tier?: string | null;
	/** The video quality controls the cost, quality, and available platform features for the asset. The default video quality for an account can be set in the Mux Dashboard. This field replaces the deprecated `encoding_tier` value. [See the video quality guide for more… */
	video_quality?: string | null;
	/** An array of static renditions to create for this asset. You may not enable both `static_renditions` and the deprecated `mp4_support`. */
	static_renditions?: Array<MuxCreateStaticRenditionRequest> | null;
	meta?: MuxAssetMetadata | null;
	/** If the created asset is a clip, this controls whether overlays are copied from the source asset. */
	copy_overlays?: boolean | null;
	/** An array of Mux Robots directives to apply to the asset. */
	directives?: Array<MuxAssetDirective> | null;
	/** Whether to perform shot detection on this asset. Shots are only generated for video assets and will not be generated for audio-only assets. */
	generate_shots?: boolean | null;
};

/** Detailed state information about the asset ingest process. */
export type MuxAssetProgress = {
	/** The detailed state of the asset ingest process. This field is useful for relaying more granular processing information to end users when a [non-standard input is encountered](https://www.mux.com/docs/guides/minimize-processing-time#non-standard-input). - `ingesting`: Asset is being ingested… */
	state?: string | null;
	/** Represents the estimated completion percentage. Returns `0 - 100` when in `ingesting`, `transcoding`, `optimizing`, or `completed` state, and `-1` when in `live` or `errored` state. */
	progress?: number | null;
};

export type MuxAssetResponse = {
	data?: MuxAsset | null;
};

/** The results of generating shots on the video */
export type MuxAssetShots = {
	/** The status of the shot detection process */
	status?: string | null;
	/** Time the shot detection process was created, defined as a Unix timestamp (seconds since epoch). */
	created_at?: string | null;
	/** A URL to a JSON manifest describing the shot changes detected in the video along with shot preview images for each shot. This field is only present when `status` is `completed`. */
	shots_manifest_url?: string | null;
	/** An object describing any errors encountered during the shot detection process. This field is only present when `status` is `errored`. */
	errors?: {
		/** The type of error that occurred */
		type?: string | null;
		/** A list of error messages describing the errors that occurred in more detail */
		messages?: Array<string> | null;
	} | null;
};

export type MuxBreakdownValue = {
	views?: number | null;
	value?: number | null;
	total_watch_time?: number | null;
	total_playing_time?: number | null;
	negative_impact?: number | null;
	field?: string | null;
};

export type MuxCancelJobResponse = {
	data?: MuxJobSummary | null;
};

/** Best-effort guidance for how coarse or fine chapter boundaries should be. */
export type MuxChapterGranularity = string;

/** Best-effort style guidance for generated chapter titles. */
export type MuxChapterStyle = string;

export type MuxCreatePlaybackIDRequest = {
	policy?: MuxPlaybackPolicy | null;
	/** The DRM configuration used by this playback ID. Must only be set when `policy` is set to `drm`. */
	drm_configuration_id?: string | null;
};

export type MuxCreatePlaybackIDResponse = {
	data?: MuxPlaybackID | null;
};

export type MuxCreateStaticRenditionRequest = {
	resolution?: string | null;
	/** Arbitrary user-supplied metadata set for the static rendition. Max 255 characters. */
	passthrough?: string | null;
};

export type MuxCreateStaticRenditionResponse = {
	data?: MuxStaticRendition | null;
};

export type MuxCreateTrackResponse = {
	data?: MuxTrack | null;
};

export type MuxDRMConfiguration = {
	/** Unique identifier for the DRM Configuration. Max 255 characters. */
	id?: string | null;
};

export type MuxDRMConfigurationResponse = {
	data?: MuxDRMConfiguration | null;
};

export type MuxDeliveryReport = {
	/** Unique identifier for the live stream that created the asset. */
	live_stream_id?: string | null;
	/** Unique identifier for the asset. */
	asset_id?: string | null;
	/** The `passthrough` value for the asset. */
	passthrough?: string | null;
	/** Time at which the asset was created. Measured in seconds since the Unix epoch. */
	created_at?: string | null;
	/** If exists, time at which the asset was deleted. Measured in seconds since the Unix epoch. */
	deleted_at?: string | null;
	/** The state of the asset. */
	asset_state?: string | null;
	/** The duration of the asset in seconds. */
	asset_duration?: number | null;
	/** The resolution tier that the asset was ingested at, affecting billing for ingest & storage */
	asset_resolution_tier?: string | null;
	/** This field is deprecated. Please use `asset_video_quality` instead. The encoding tier that the asset was ingested at. [See the video quality guide for more details.](https://docs.mux.com/guides/use-video-quality-levels) */
	asset_encoding_tier?: string | null;
	/** The video quality that the asset was ingested at. This field replaces `asset_encoding_tier`. [See the video quality guide for more details.](https://docs.mux.com/guides/use-video-quality-levels) */
	asset_video_quality?: string | null;
	/** Total number of delivered seconds during this time window. */
	delivered_seconds?: number | null;
	/** Seconds delivered broken into resolution tiers. Each tier will only be displayed if there was content delivered in the tier. */
	delivered_seconds_by_resolution?: {
		/** Total number of delivered seconds during this time window that had a resolution larger than the 1440p tier (over 4,194,304 pixels total). */
		tier_2160p?: number | null;
		/** Total number of delivered seconds during this time window that had a resolution larger than the 1080p tier but less than or equal to the 2160p tier (over 2,073,600 and <= 4,194,304 pixels total). */
		tier_1440p?: number | null;
		/** Total number of delivered seconds during this time window that had a resolution larger than the 720p tier but less than or equal to the 1440p tier (over 921,600 and <= 2,073,600 pixels total). */
		tier_1080p?: number | null;
		/** Total number of delivered seconds during this time window that had a resolution within the 720p tier (up to 921,600 pixels total, based on typical 1280x720). */
		tier_720p?: number | null;
		/** Total number of delivered seconds during this time window that had a resolution of audio only. */
		tier_audio_only?: number | null;
	} | null;
};

export type MuxDimensionValue = {
	value?: string | null;
	total_count?: number | null;
};

export type MuxDirective = MuxDirectiveConfig & {
	resources?: MuxDirectiveResources | null;
	/** Opaque directive identifier (drv_...). */
	id?: string | null;
	_links?: MuxDirectiveLinks | null;
	/** Creation Unix timestamp in seconds. */
	created_at?: number | null;
	/** Last update Unix timestamp in seconds. */
	updated_at?: number | null;
};

export type MuxDirectiveBinding =
	| MuxAnalyzeStructureDirectiveBinding
	| MuxSummarizeDirectiveBinding
	| MuxModerateDirectiveBinding
	| MuxGenerateChaptersDirectiveBinding
	| MuxGenerateContextualTextDirectiveBinding
	| MuxEditCaptionsDirectiveBinding
	| MuxTranslateCaptionsDirectiveBinding
	| MuxTranslateAudioDirectiveBinding
	| MuxAskQuestionsDirectiveBinding
	| MuxFindKeyMomentsDirectiveBinding
	| MuxGenerateEngagementInsightsDirectiveBinding
	| MuxGeneratePremiumCaptionsDirectiveBinding
	| MuxFindBestThumbnailsDirectiveBinding;

export type MuxDirectiveBindings = Array<MuxDirectiveBinding>;

export type MuxDirectiveConfig = {
	/** Human-readable directive name. */
	name?: string | null;
	subject?: MuxDirectiveSubject | null;
	resources?: (MuxDirectiveResources & MuxJsonValue) | null;
	bindings?: MuxDirectiveBindings | null;
};

export type MuxDirectiveLinks = {
	self?: MuxDirectiveSelfLink | null;
};

export type MuxDirectiveListResponse = {
	data?: Array<MuxDirectiveSummary> | null;
	total_row_count?: number | null;
};

export type MuxDirectiveNodeDispatched = {
	/** Declared binding reference_id from directive.bindings[]. */
	reference_id?: string | null;
	status?: string | null;
	/** Workflow job ID (rjob_...). */
	job_id?: string | null;
	workflow?: MuxWorkflowName | null;
};

export type MuxDirectiveNodeFailed = {
	/** Declared binding reference_id from directive.bindings[]. */
	reference_id?: string | null;
	status?: string | null;
	/** Human-readable diagnostic explaining why the binding didn't dispatch. */
	reason?: string | null;
};

export type MuxDirectiveNodeState =
	| MuxDirectiveNodeDispatched
	| MuxDirectiveNodeFailed
	| MuxDirectiveNodeWaitingForResources
	| MuxDirectiveNodeWaitingForSourceBindings;

/** Per-binding state in configuration order. Failed nodes retain their reason diagnostic. */
export type MuxDirectiveNodeStates = Array<MuxDirectiveNodeState>;

export type MuxDirectiveNodeWaitingForResources = {
	/** Declared binding reference_id from directive.bindings[]. */
	reference_id?: string | null;
	status?: string | null;
	workflow?: MuxWorkflowName | null;
};

export type MuxDirectiveNodeWaitingForSourceBindings = {
	/** Declared binding reference_id from directive.bindings[]. */
	reference_id?: string | null;
	status?: string | null;
	workflow?: MuxWorkflowName | null;
	/** reference_ids of producer bindings within this directive that must complete before this binding can dispatch. */
	source_bindings?: Array<string> | null;
};

export type MuxDirectiveResource =
	| MuxDirectiveTrackResource
	| MuxDirectiveShotsResource;

export type MuxDirectiveResources = Array<MuxDirectiveResource>;

export type MuxDirectiveResponse = {
	data?: MuxDirective | null;
};

export type MuxDirectiveRun = {
	/** Opaque run identifier (drvrun_...). */
	id?: string | null;
	/** Opaque parent directive identifier (drv_...). */
	directive_id?: string | null;
	/** Bare Mux asset ID targeted by the run. */
	subject_id?: string | null;
	status?: string | null;
	node_states?: MuxDirectiveNodeStates | null;
	/** Run start Unix timestamp in seconds. */
	started_at?: number | null;
	/** Terminal Unix timestamp in seconds, or null while in progress. */
	completed_at?: number | null;
};

export type MuxDirectiveRunListResponse = {
	data?: Array<MuxDirectiveRun> | null;
	total_row_count?: number | null;
};

export type MuxDirectiveRunResponse = {
	data?: MuxDirectiveRun | null;
};

export type MuxDirectiveSelfLink = {
	/** URL to the directive in its creation API version. */
	href?: string | null;
};

export type MuxDirectiveShotsResource = {
	/** Customer-chosen resource identifier, unique within resources. Binding `inputs` entries reference this handle. */
	reference_id?: string | null;
	/** The asset's shot-detection output. */
	type?: string | null;
	source?: MuxDirectiveSource | null;
};

/** How the resource is materialized. Defaults to an external source. */
export type MuxDirectiveSource =
	| MuxDirectiveSourceExternal
	| MuxDirectiveSourceRequired
	| MuxDirectiveSourceWorkflow
	| MuxDirectiveSourceMuxApi;

/** Ingest a text subtitle track or audio track from a URL. */
export type MuxDirectiveSourceCreateTrack = {
	via?: string | null;
	action?: string | null;
	parameters?: MuxDirectiveSourceCreateTrackParameters | null;
};

/** Parameters for the create_track engine action. */
export type MuxDirectiveSourceCreateTrackParameters = {
	/** Publicly reachable URL of the track file to ingest. */
	url?: string | null;
	/** BCP 47 language code of the track (e.g. "en"). */
	language_code?: string | null;
	/** The kind of track to create. "text" tracks are ingested as subtitles. */
	type?: string | null;
};

/** Wait for an externally produced resource to become ready. */
export type MuxDirectiveSourceExternal = {
	via?: string | null;
};

/** Generate the asset shot-detection output. */
export type MuxDirectiveSourceGenerateShots = {
	via?: string | null;
	action?: string | null;
	parameters?: MuxDirectiveSourceGenerateShotsParameters | null;
};

/** Parameters for the generate_shots engine action. */
export type MuxDirectiveSourceGenerateShotsParameters = {
	/** How shot images are derived. Defaults to "create_storyboards". */
	image_source?: string | null;
};

/** Generate subtitles from the asset audio. */
export type MuxDirectiveSourceGenerateSubtitles = {
	via?: string | null;
	action?: string | null;
	parameters?: MuxDirectiveSourceGenerateSubtitlesParameters | null;
};

/** Parameters for the generate_subtitles engine action. */
export type MuxDirectiveSourceGenerateSubtitlesParameters = {
	/** BCP 47 language code for the generated subtitles (e.g. "en"). Defaults to "auto", which detects the language from the audio. */
	language_code?: string | null;
	/** BCP 47 language code of the audio track to transcribe. When omitted, the first audio track on the asset is used. */
	source_audio_language_code?: string | null;
};

export type MuxDirectiveSourceMuxApi =
	| MuxDirectiveSourceGenerateSubtitles
	| MuxDirectiveSourceCreateTrack
	| MuxDirectiveSourceGenerateShots;

/** Require the resource to be ready when the run starts. */
export type MuxDirectiveSourceRequired = {
	via?: string | null;
};

/** Wait for the declared producer binding and its resource. */
export type MuxDirectiveSourceWorkflow = {
	via?: string | null;
	/** The reference_id of the workflow binding in this directive that produces the resource. */
	binding?: string | null;
};

/** Mux asset lifecycle subject. Live streams are not supported. */
export type MuxDirectiveSubject = {
	type?: string | null;
};

/** Directive summary. Follow the self link to retrieve its configuration through its creation API version. */
export type MuxDirectiveSummary = {
	/** Opaque directive identifier (drv_...). */
	id?: string | null;
	/** Human-readable directive name. */
	name?: string | null;
	/** Creation Unix timestamp in seconds. */
	created_at?: number | null;
	/** Last update Unix timestamp in seconds. */
	updated_at?: number | null;
	_links?: MuxDirectiveLinks | null;
};

export type MuxDirectiveTrackResource = {
	/** Customer-chosen resource identifier, unique within resources. Binding `inputs` entries reference this handle. */
	reference_id?: string | null;
	/** A caption or audio track on the asset. */
	type?: string | null;
	/** Match subtitle text tracks or audio tracks. Other text track types are not eligible. */
	kind?: string | null;
	source?: MuxDirectiveSource | null;
	/** BCP 47 language code the track must match (e.g. "en"). When omitted, any language of the declared kind matches. */
	language_code?: string | null;
};

export type MuxDisableLiveStreamResponse = {
	data?: Record<string, MuxJsonValue> | null;
};

export type MuxEditCaptionsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/edit-captions. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxEditCaptionsDirectiveBindingParameters | null;
};

/** Parameters for edit-captions, excluding engine-supplied asset_id and source track_id where applicable. The engine selects the first ready subtitle in asset track order, or the single ready legacy text transcript on an audio-only asset. */
export type MuxEditCaptionsDirectiveBindingParameters = {
	/** Optional LLM-driven profanity detection and censorship rules applied to the selected caption track. */
	auto_censor_profanity?: {
		/** How profanity is detected. Currently only `llm` is supported, which uses an LLM to identify profanity in cue text. */
		detection_method?: string | null;
		/** Replacement strategy for detected profanity: blank inserts bracketed underscores, remove drops the match, and mask replaces characters with question marks. Defaults to "blank". */
		mode?: string | null;
		/** Additional words or short phrases that should always be censored even if the model does not detect them. */
		always_censor?: Array<string> | null;
		/** Words or short phrases that should never be censored even if the model flags them. */
		never_censor?: Array<string> | null;
	} | null;
	/** Optional static word or phrase replacements applied directly to cue text. */
	replacements?: Array<{
		/** Exact word or phrase to replace in cue text. */
		find?: string | null;
		/** Replacement text to insert when a match is found. Use an empty string to delete the match. */
		replace?: string | null;
		/** When true, `find` is matched only with exact case. Defaults to false (case-insensitive matching), so "gonna" also matches "Gonna" and "GONNA". */
		case_sensitive?: boolean | null;
	}> | null;
	/** Optional replacements for bracketed speaker labels at the start of caption cues. Values omit the surrounding square brackets, and matching spoken text is not changed. */
	speaker_replacements?: Array<MuxEditCaptionsSpeakerReplacement> | null;
	/** Whether to upload the edited VTT back to the Mux asset as a text track. Defaults to true. */
	upload_to_mux?: boolean | null;
	replace_existing_tracks?: MuxEditCaptionsReplaceExistingTracks | null;
	/** Name for the edited Mux text track. Defaults to the source track's name. Required and must differ from the source's name when `replace_existing_tracks` is `fail`. Mux requires text track names to be unique on an asset. */
	track_name?: string | null;
};

export type MuxEditCaptionsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxEditCaptionsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxEditCaptionsJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxEditCaptionsJobOutputs = {
	/** Total count of cue text replacements applied across all edit operations. */
	total_replacement_count?: number | null;
	/** Temporary pre-signed URL for downloading the edited VTT file. Expires 7 days after the job completes. */
	temporary_vtt_url?: string | null;
	/** Mux text track ID of the newly created edited captions, distinct from the source parameters.track_id. Present when upload_to_mux is true and the upload succeeds. */
	track_id?: string | null;
	replaced_track_ids?: MuxReplacedTrackIds | null;
};

export type MuxEditCaptionsJobParameters = {
	/** The Mux asset ID whose existing text track should be edited. */
	asset_id?: string | null;
	/** Mux text track ID of the source captions. Must identify a ready subtitle track, or the single ready legacy text transcript without subtitle metadata on an audio-only asset. A missing or unready source is rejected. */
	track_id?: string | null;
	/** Optional LLM-driven profanity detection and censorship rules applied to the selected caption track. */
	auto_censor_profanity?: {
		/** How profanity is detected. Currently only `llm` is supported, which uses an LLM to identify profanity in cue text. */
		detection_method?: string | null;
		/** Replacement strategy for detected profanity: blank inserts bracketed underscores, remove drops the match, and mask replaces characters with question marks. Defaults to "blank". */
		mode?: string | null;
		/** Additional words or short phrases that should always be censored even if the model does not detect them. */
		always_censor?: Array<string> | null;
		/** Words or short phrases that should never be censored even if the model flags them. */
		never_censor?: Array<string> | null;
	} | null;
	/** Optional static word or phrase replacements applied directly to cue text. */
	replacements?: Array<{
		/** Exact word or phrase to replace in cue text. */
		find?: string | null;
		/** Replacement text to insert when a match is found. Use an empty string to delete the match. */
		replace?: string | null;
		/** When true, `find` is matched only with exact case. Defaults to false (case-insensitive matching), so "gonna" also matches "Gonna" and "GONNA". */
		case_sensitive?: boolean | null;
	}> | null;
	/** Optional replacements for bracketed speaker labels at the start of caption cues. Values omit the surrounding square brackets, and matching spoken text is not changed. */
	speaker_replacements?: Array<MuxEditCaptionsSpeakerReplacement> | null;
	/** Whether to upload the edited VTT back to the Mux asset as a text track. Defaults to true. */
	upload_to_mux?: boolean | null;
	replace_existing_tracks?: MuxEditCaptionsReplaceExistingTracks | null;
	/** Name for the edited Mux text track. Defaults to the source track's name. Required and must differ from the source's name when `replace_existing_tracks` is `fail`. Mux requires text track names to be unique on an asset. */
	track_name?: string | null;
};

export type MuxEditCaptionsJobResponse = {
	data?: MuxEditCaptionsJob | null;
};

/** What to do with the source track. Defaults to `replace`: the source is deleted and the edited track takes its place under the same name, language and closed-captions setting; no other track is touched, and the source is restored if the edited track can't be added. `fail` deletes nothing and adds… */
export type MuxEditCaptionsReplaceExistingTracks = string;

export type MuxEditCaptionsSpeakerReplacement = {
	/** Existing speaker label without the surrounding square brackets. Must match the label in the track exactly, including case. */
	find?: string | null;
	/** New speaker label without the surrounding square brackets. */
	replace?: string | null;
};

export type MuxEnableLiveStreamResponse = {
	data?: Record<string, MuxJsonValue> | null;
};

export type MuxEngagementHeatmap = {
	/** Per-bucket engagement values across the content timeline, ordered from the start to the end of the content. The number of buckets is dynamic (between 10 and 1000) and scales with the content duration. */
	heatmap?: Array<number> | null;
	/** The asset ID for which the heatmap was calculated. Omitted if the heatmap is associated with a video_id or playback_id. */
	asset_id?: string | null;
	/** The playback ID for which the heatmap was calculated. Omitted if the heatmap is associated with a video_id or asset_id. */
	playback_id?: string | null;
	/** The video ID for which the heatmap was calculated. Omitted if the heatmap is associated with a playback_id or asset_id. */
	video_id?: string | null;
};

export type MuxEngagementHotspots = {
	hotspots?: Array<MuxHotspot> | null;
	/** The asset ID for which the hotspots were calculated. Omitted if the hotspots are associated with a video_id or playback_id. */
	asset_id?: string | null;
	/** The playback ID for which the hotspots were calculated. Omitted if the hotspots are associated with a video_id or asset_id. */
	playback_id?: string | null;
	/** The video ID for which the hotspots were calculated. Omitted if the hotspots are associated with a playback_id or asset_id. */
	video_id?: string | null;
};

export type MuxError = {
	/** A unique identifier for this error. */
	id?: number | null;
	/** The percentage of views that experienced this error. */
	percentage?: number | null;
	/** Notes that are attached to this error. */
	notes?: string | null;
	/** The error message. */
	message?: string | null;
	/** The last time this error was seen (ISO 8601 timestamp). */
	last_seen?: string | null;
	/** Description of the error. */
	description?: string | null;
	/** The total number of views that experienced this error. */
	count?: number | null;
	/** The error code */
	code?: number | null;
	/** The string version of the error code */
	player_error_code?: string | null;
};

export type MuxExportDate = {
	export_date?: string | null;
	files?: Array<MuxExportFile> | null;
};

export type MuxExportFile = {
	version?: number | null;
	type?: string | null;
	path?: string | null;
};

/** Recorded asset thumbnail update outcome. Omitted when no outcome was recorded, including historical jobs. */
export type MuxFindBestThumbnailsAssetUpdateOutcomes = {
	thumbnail?: MuxFindBestThumbnailsThumbnailAssetUpdate | null;
};

export type MuxFindBestThumbnailsCandidate = {
	/** Per-category quality scores. */
	subscores?: {
		/** Sharpness and focus quality score (0-1). */
		focus?: number | null;
		/** Presence of faces or dynamic action score (0-1). */
		face_or_action?: number | null;
		/** Visual composition and framing quality score (0-1). */
		composition?: number | null;
		/** Color contrast and vibrancy score (0-1). */
		contrast_color?: number | null;
		/** Alignment with brand guidelines score (0-1). */
		brand_fit?: number | null;
	} | null;
	/** Overall quality score from 0 to 1. */
	overall?: number | null;
	/** AI-generated description of the frame content. */
	description?: string | null;
	/** Suggested alternative text for the candidate thumbnail image, suitable for use with the thumbnail URL in an accessible UI. */
	alt_text?: string | null;
	/** Absolute frame timestamp in seconds on the original asset timeline. Fractional seconds are supported. */
	time?: number | null;
};

export type MuxFindBestThumbnailsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/find-best-thumbnails. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxFindBestThumbnailsDirectiveBindingParameters | null;
};

/** Parameters for find-best-thumbnails, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxFindBestThumbnailsDirectiveBindingParameters = {
	/** Maximum number of candidate thumbnails to return (1-5). Defaults to 5. */
	max_thumbnails?: number | null;
	output_steering?: MuxFindBestThumbnailsOutputSteering | null;
	/** When true, the highest-scoring thumbnail's timestamp is written to the Mux asset's thumbnail_time once the job completes, making that frame the asset's default poster image. The new thumbnail will appear for some clients sooner than others, depending on local cache settings. Defaults to false. */
	update_asset_thumbnail?: boolean | null;
};

export type MuxFindBestThumbnailsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxFindBestThumbnailsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxFindBestThumbnailsJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxFindBestThumbnailsJobOutputs = {
	asset_updates?: MuxFindBestThumbnailsAssetUpdateOutcomes | null;
	/** Selected thumbnails, ordered best to worst by overall quality score. */
	best_thumbnails?: Array<MuxFindBestThumbnailsCandidate> | null;
};

export type MuxFindBestThumbnailsJobParameters = {
	/** The Mux asset ID of the video to find thumbnails for. */
	asset_id?: string | null;
	/** Maximum number of candidate thumbnails to return (1-5). Defaults to 5. */
	max_thumbnails?: number | null;
	output_steering?: MuxFindBestThumbnailsOutputSteering | null;
	/** When true, the highest-scoring thumbnail's timestamp is written to the Mux asset's thumbnail_time once the job completes, making that frame the asset's default poster image. The new thumbnail will appear for some clients sooner than others, depending on local cache settings. Defaults to false. */
	update_asset_thumbnail?: boolean | null;
};

export type MuxFindBestThumbnailsJobResponse = {
	data?: MuxFindBestThumbnailsJob | null;
};

/** Curated output_steering controls for execution scope, thumbnail scoring strategy, explicit user intent, audience, campaign style, and scoring priorities. Scope is enforced; other controls guide model behavior but do not guarantee exact output. */
export type MuxFindBestThumbnailsOutputSteering = {
	scope?: (MuxOutputSteeringScope & MuxJsonValue) | null;
	selection_strategy?: MuxFindBestThumbnailsSelectionStrategy | null;
	/** Open-ended description of what the user is explicitly looking for in candidate thumbnails. Best-effort guidance only. */
	looking_for?: string | null;
	/** Intended audience used as best-effort scoring guidance. Does not change the output schema. */
	audience?: string | null;
	/** Short description of the campaign/channel thumbnail style to prefer when supported by the frame. */
	campaign_style?: string | null;
	/** Rubric criteria to emphasize in close calls. Best-effort guidance only. */
	scoring_priorities?: Array<MuxFindBestThumbnailsScoringPriority> | null;
};

export type MuxFindBestThumbnailsScoringPriority = string;

/** Best-effort guidance for what kind of thumbnail candidate should score highest. */
export type MuxFindBestThumbnailsSelectionStrategy = string;

export type MuxFindBestThumbnailsThumbnailAssetUpdate = {
	/** Outcome of the requested asset thumbnail update. */
	status?: string | null;
};

export type MuxFindKeyMoments = {
	/** Contiguous transcript segments that comprise this moment. Empty when video selection identifies the moment without transcript evidence. */
	cues?: Array<MuxFindKeyMomentsCue> | null;
	/** Weighted quality score from 0.0 to 1.0 based on the audible and/or visual evidence available to the selected analysis mode. */
	overall_score?: number | null;
	/** Short catchy title for the moment (3-8 words). */
	title?: string | null;
	quotable_segment?: MuxFindKeyMomentsQuotableSegment | null;
	/** One-sentence summary of what is being said during the moment. Empty when no transcript evidence is available. */
	audible_narrative?: string | null;
	/** Multi-word descriptive phrases (2-5 words each) capturing key audible concepts. Empty when no transcript evidence is available. */
	notable_audible_concepts?: Array<string> | null;
	/** One-sentence summary of what is visually happening. Present for video assets only. */
	visual_narrative?: string | null;
	/** Scored visual concepts extracted from sampled frames. Present for video assets only. */
	notable_visual_concepts?: Array<{
		/** Multi-word visual concept (2-5 words). */
		concept?: string | null;
		/** Relevance score from 0.0 to 1.0 measuring how important the visual concept is to the moment's available evidence. */
		score?: number | null;
		/** Brief explanation of the relevance score. */
		rationale?: string | null;
	}> | null;
	/** Key moment start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Key moment end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
};

export type MuxFindKeyMomentsCue = {
	/** Transcript text for this cue. */
	text?: string | null;
	/** Cue start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Cue end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
};

export type MuxFindKeyMomentsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/find-key-moments. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxFindKeyMomentsDirectiveBindingParameters | null;
};

/** Parameters for find-key-moments, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxFindKeyMomentsDirectiveBindingParameters = {
	/** Maximum number of key moments to extract. When omitted, defaults to 10 for assets up to one hour and 25 for longer assets. */
	max_moments?: number | null;
	/** Controls whether video assets are analyzed using Mux shots. When true, shots are generated or reused and visual evidence drives selection. When false or omitted, selection uses transcript evidence and the asset must have a caption track. Not supported for audio-only assets. */
	use_shots?: boolean | null;
	output_steering?: MuxFindKeyMomentsOutputSteering | null;
	target_duration?: MuxFindKeyMomentsTargetDuration | null;
};

export type MuxFindKeyMomentsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxFindKeyMomentsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxFindKeyMomentsJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxFindKeyMomentsJobOutputs = {
	/** Extracted key moments, ordered by their absolute position on the original asset timeline. */
	moments?: Array<MuxFindKeyMoments> | null;
};

export type MuxFindKeyMomentsJobParameters = {
	/** The Mux asset ID of the video to analyze. */
	asset_id?: string | null;
	/** Maximum number of key moments to extract. When omitted, defaults to 10 for assets up to one hour and 25 for longer assets. */
	max_moments?: number | null;
	/** Controls whether video assets are analyzed using Mux shots. When true, shots are generated or reused and visual evidence drives selection. When false or omitted, selection uses transcript evidence and the asset must have a caption track. Not supported for audio-only assets. */
	use_shots?: boolean | null;
	output_steering?: MuxFindKeyMomentsOutputSteering | null;
	target_duration?: MuxFindKeyMomentsTargetDuration | null;
};

export type MuxFindKeyMomentsJobResponse = {
	data?: MuxFindKeyMomentsJob | null;
};

/** Curated output_steering controls for execution scope, selection strategy, title style, audience, taxonomy, and rubric tie-breakers. Scope is enforced; other controls guide model behavior but do not guarantee exact output. */
export type MuxFindKeyMomentsOutputSteering = {
	scope?: (MuxOutputSteeringScope & MuxJsonValue) | null;
	selection_strategy?: MuxKeyMomentsSelectionStrategy | null;
	title_style?: MuxKeyMomentsTitleStyle | null;
	/** Intended audience used as best-effort model guidance. Does not change the output schema. */
	audience?: string | null;
	brand_terms?: MuxOutputSteeringBrandTerms | null;
	topic_taxonomy?: (MuxOutputSteeringTaxonomy & MuxJsonValue) | null;
	/** Rubric dimensions to use as tie-breakers after applying selection strategy. Best-effort guidance only. */
	rubric_priorities?: Array<MuxKeyMomentsRubricPriority> | null;
};

/** Best short, verbatim quote from within this moment. Omitted when the selected video moment has no source-grounded transcript quote. */
export type MuxFindKeyMomentsQuotableSegment = {
	/** Verbatim transcript quote selected from within the key moment. */
	text?: string | null;
	/** Quote start timestamp in seconds on the original asset timeline. Fractional seconds are supported. */
	time?: number | null;
};

/** Preferred highlight duration range in seconds. Best-effort guidance, with millisecond precision. */
export type MuxFindKeyMomentsTargetDuration = {
	/** Preferred minimum highlight duration in seconds, with millisecond precision. */
	min?: number | null;
	/** Preferred maximum highlight duration in seconds, with millisecond precision. */
	max?: number | null;
};

export type MuxGenerateAssetShotsResponse = {
	data?: MuxAssetShots | null;
};

/** What happened when the generated chapters were written back to the Mux asset. Present only when update_asset_chapters was true. When status is `failed` and replaced_track_ids is nonempty, deletion succeeded but replacement creation failed, leaving the asset without a chapters track. */
export type MuxGenerateChaptersAssetUpdate = {
	status?: MuxGenerateChaptersAssetUpdateStatus | null;
	/** Mux text track ID of the chapters track created on the asset. Present when status is `created`. */
	track_id?: string | null;
	replaced_track_ids?: MuxReplacedTrackIds | null;
};

/** Recorded best-effort chapters track update outcome. A failed update does not fail the analysis job. Omitted when no outcome was recorded. */
export type MuxGenerateChaptersAssetUpdateOutcomes = {
	chapters?: MuxGenerateChaptersAssetUpdate | null;
};

/** Outcome of the chapters track write. `created` means the asset now carries these chapters. `failed` means the write was attempted and errored; the chapters in this response are still valid and can be applied manually. */
export type MuxGenerateChaptersAssetUpdateStatus = string;

export type MuxGenerateChaptersDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-chapters. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxGenerateChaptersDirectiveBindingParameters | null;
};

/** Parameters for generate-chapters, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGenerateChaptersDirectiveBindingParameters = {
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for the output chapter titles. Auto-detected from the transcript if omitted. */
	output_language_code?: string | null;
	output_steering?: MuxGenerateChaptersOutputSteering | null;
	/** When true, the generated chapters are written back to the Mux asset as a chapters text track once the job completes, making them deliverable with the asset. Overwrites existing chapters: an asset holds a single chapters track, so any chapters track already on the asset is deleted and replaced —… */
	update_asset_chapters?: boolean | null;
};

export type MuxGenerateChaptersJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxGenerateChaptersJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxGenerateChaptersJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxGenerateChaptersJobOutputs = {
	/** Generated chapters, ordered by start time. */
	chapters?: Array<{
		/** Chapter start time in seconds. The first chapter always starts at 0. */
		start_time?: number | null;
		/** Concise chapter title. */
		title?: string | null;
	}> | null;
	asset_updates?: MuxGenerateChaptersAssetUpdateOutcomes | null;
};

export type MuxGenerateChaptersJobParameters = {
	/** The Mux asset ID of the video to generate chapters for. */
	asset_id?: string | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for the output chapter titles. Auto-detected from the transcript if omitted. */
	output_language_code?: string | null;
	output_steering?: MuxGenerateChaptersOutputSteering | null;
	/** When true, the generated chapters are written back to the Mux asset as a chapters text track once the job completes, making them deliverable with the asset. Overwrites existing chapters: an asset holds a single chapters track, so any chapters track already on the asset is deleted and replaced —… */
	update_asset_chapters?: boolean | null;
};

export type MuxGenerateChaptersJobResponse = {
	data?: MuxGenerateChaptersJob | null;
};

/** Curated output_steering controls for chapter style, granularity, audience, and brand terminology. These controls guide model behavior but do not guarantee exact output. */
export type MuxGenerateChaptersOutputSteering = {
	chapter_style?: MuxChapterStyle | null;
	chapter_granularity?: MuxChapterGranularity | null;
	/** Intended audience used as best-effort model guidance. Does not change the output schema. */
	audience?: string | null;
	brand_terms?: MuxOutputSteeringBrandTerms | null;
};

/** One deliverable, such as a social post, blog post, or newsletter entry. Every variant produces each artifact. The channel sets conventions and a default cap, max_length sets the hard cap, and format controls Markdown. */
export type MuxGenerateContextualTextArtifact = {
	key?: MuxGenerateContextualTextKey | null;
	/** Optional guidance specific to this artifact, such as the deliverable to write. Applies in every variant. */
	instructions?: string | null;
	channel?: MuxGenerateContextualTextChannel | null;
	max_length?: MuxGenerateContextualTextMaxLength | null;
	format?: MuxGenerateContextualTextFormat | null;
};

/** The deliverables to create. Every variant produces each artifact. Supports 1-5 artifacts with unique keys. */
export type MuxGenerateContextualTextArtifacts =
	Array<MuxGenerateContextualTextArtifact>;

/** Best-effort guidance for whether and how the text should invite the reader to engage further. */
export type MuxGenerateContextualTextCallToAction = string;

/** Publishing channel whose conventions guide the result and set its default length: 300 words for generic and linkedin, 250 words for facebook and youtube, 100 words for tiktok, 1,500 characters for instagram, and 280 characters for x. generic has no platform conventions; its style follows the… */
export type MuxGenerateContextualTextChannel = string;

export type MuxGenerateContextualTextCharacterMaxLength = {
	unit?: string | null;
	value?: number | null;
};

export type MuxGenerateContextualTextDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-contextual-text. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxGenerateContextualTextDirectiveBindingParameters | null;
};

/** Parameters for generate-contextual-text, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGenerateContextualTextDirectiveBindingParameters = {
	/** When true for a video asset, generate or reuse Mux shots and attach a bounded sample of shot frames as additional visual evidence. Video assets always include a storyboard; the transcript remains authoritative. Not supported for audio-only assets. */
	use_shots?: boolean | null;
	output_steering?: MuxGenerateContextualTextOutputSteering | null;
	variants?: MuxGenerateContextualTextVariants | null;
	artifacts?: MuxGenerateContextualTextArtifacts | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for generated text. Defaults to the selected transcript track's language when available. */
	output_language_code?: string | null;
};

/** Whether the text may use Markdown syntax. plain contains no Markdown. */
export type MuxGenerateContextualTextFormat = string;

export type MuxGenerateContextualTextJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxGenerateContextualTextJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: MuxGenerateContextualTextJobOutputs | null;
};

/** Workflow results. Present when status is 'completed'. */
export type MuxGenerateContextualTextJobOutputs = {
	/** Generated versions of the complete artifact set, one per requested variant. */
	variants?: Array<MuxGeneratedTextVariant> | null;
};

export type MuxGenerateContextualTextJobParameters = {
	/** The Mux asset ID whose transcript grounds the generated text. */
	asset_id?: string | null;
	/** When true for a video asset, generate or reuse Mux shots and attach a bounded sample of shot frames as additional visual evidence. Video assets always include a storyboard; the transcript remains authoritative. Not supported for audio-only assets. */
	use_shots?: boolean | null;
	output_steering?: MuxGenerateContextualTextOutputSteering | null;
	variants?: MuxGenerateContextualTextVariants | null;
	artifacts?: MuxGenerateContextualTextArtifacts | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for generated text. Defaults to the selected transcript track's language when available. */
	output_language_code?: string | null;
};

export type MuxGenerateContextualTextJobResponse = {
	data?: MuxGenerateContextualTextJob | null;
};

/** Customer-chosen lowercase snake_case identifier used to correlate requested and returned content. */
export type MuxGenerateContextualTextKey = string;

/** Hard output cap in characters or words. Defaults to the channel's cap. Text aims for about 85% of the cap regardless of the source's length, so set the length you want rather than relying on the default. x is always capped at 280 characters, even with a word cap. */
export type MuxGenerateContextualTextMaxLength =
	| MuxGenerateContextualTextCharacterMaxLength
	| MuxGenerateContextualTextWordMaxLength;

/** Curated controls that apply to every generated artifact in every variant. Scope bounds execution; the other fields are best-effort writing guidance. To vary voice or audience between variants, use variant instructions. */
export type MuxGenerateContextualTextOutputSteering = {
	scope?: (MuxOutputSteeringScope & MuxJsonValue) | null;
	/** The intended reader, used as best-effort guidance for framing, vocabulary, and assumed context. */
	audience?: string | null;
	voice?: MuxGenerateContextualTextVoice | null;
	call_to_action?: MuxGenerateContextualTextCallToAction | null;
	brand_terms?: (MuxOutputSteeringBrandTerms & MuxJsonValue) | null;
};

/** A named version of the complete artifact set: every variant produces every artifact, so 2 variants and 2 artifacts produce 4 pieces of text. The key is an identifier only and does not steer generation; use instructions to give the variant an angle. */
export type MuxGenerateContextualTextVariant = {
	key?: MuxGenerateContextualTextKey | null;
	/** Optional bounded guidance that gives this variant a deliberate angle, such as a voice, audience, or focus (for example, "Playful voice for a Gen Z audience"). Applies to every artifact in the variant. Omit it to request another independent take on the same brief. */
	instructions?: string | null;
};

/** Named versions of the complete artifact set. Every variant produces every artifact. Supports 1-5 variants with unique keys. */
export type MuxGenerateContextualTextVariants =
	Array<MuxGenerateContextualTextVariant>;

/** Best-effort writing voice for every generated artifact in every variant. To give variants different voices, describe the voice in each variant's instructions instead. */
export type MuxGenerateContextualTextVoice = string;

export type MuxGenerateContextualTextWordMaxLength = {
	unit?: string | null;
	value?: number | null;
};

export type MuxGenerateEngagementInsightsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-engagement-insights. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxGenerateEngagementInsightsDirectiveBindingParameters | null;
};

/** Parameters for generate-engagement-insights, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGenerateEngagementInsightsDirectiveBindingParameters = Record<
	string,
	MuxJsonValue
>;

export type MuxGenerateEngagementInsightsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxGenerateEngagementInsightsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxGenerateEngagementInsightsJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxGenerateEngagementInsightsJobOutputs = {
	/** Per-moment engagement insights for identified hotspots. */
	moment_insights?: Array<MuxGenerateEngagementInsightsMomentInsight> | null;
	/** Overall engagement analysis across the video. */
	overall_insight?: {
		/** Summary of overall engagement patterns. */
		summary?: string | null;
		/** Key trends identified across the video. */
		trends?: Array<string> | null;
	} | null;
};

export type MuxGenerateEngagementInsightsJobParameters = {
	/** The Mux asset ID of the video to analyze engagement for. */
	asset_id?: string | null;
};

export type MuxGenerateEngagementInsightsJobResponse = {
	data?: MuxGenerateEngagementInsightsJob | null;
};

export type MuxGenerateEngagementInsightsMomentInsight = {
	/** Normalized engagement score (0-1). */
	engagement_score?: number | null;
	/** Primary insight explaining the engagement pattern. */
	insight?: string | null;
	/** Engagement insight start time in seconds on the original asset timeline. Fractional seconds are supported. */
	start_time?: number | null;
	/** Engagement insight end time in seconds on the original asset timeline. Fractional seconds are supported. */
	end_time?: number | null;
};

export type MuxGeneratePremiumCaptionsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/generate-premium-captions. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxGeneratePremiumCaptionsDirectiveBindingParameters | null;
};

/** Parameters for generate-premium-captions, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxGeneratePremiumCaptionsDirectiveBindingParameters = {
	/** BCP 47 language code of the audio (e.g. "en", "es"). A best-effort hint that biases transcription toward this language — it is not verified against the audio and does not guarantee the output language. When supplied, language detection is skipped and the captions are labeled with this code. The… */
	language_code?: string | null;
	replace_existing_tracks?: MuxGeneratePremiumCaptionsReplaceExistingTracks | null;
	/** Custom name for the uploaded Mux text track. Defaults to "{Language} (Generated)", e.g. "English (Generated)". Mux requires text track names to be unique on an asset. */
	track_name?: string | null;
	/** When true, speaker labels are identified and added to each caption cue. Useful for interviews, podcasts, and multi-speaker content. */
	include_speakers?: boolean | null;
	/** When true, word-level timestamps are exported as a JSON file accessible via temporary_words_url in the job outputs. The URL expires 7 days after the job completes. Billed at a higher unit rate. */
	include_words?: boolean | null;
	/** Whether to upload the generated SRT to the Mux asset as a new text track. Defaults to true. When false, no track is created and `replace_existing_tracks` must be `fail`; the generated SRT remains available via `temporary_srt_url`. */
	upload_to_mux?: boolean | null;
	phrases?: MuxGeneratePremiumCaptionsPhrases | null;
};

export type MuxGeneratePremiumCaptionsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxGeneratePremiumCaptionsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxGeneratePremiumCaptionsJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxGeneratePremiumCaptionsJobOutputs = {
	/** Mux text track ID of the newly uploaded caption track. Omitted when upload_to_mux is false. */
	track_id?: string | null;
	/** Resolved language code of the generated captions (may differ from the requested code when auto-detected). */
	language_code?: string | null;
	/** The transcription model's confidence in its automatic language detection, from 0 to 1. Always 1 when language_code was supplied in the request, since detection is skipped. */
	auto_language_confidence?: number | null;
	/** Temporary pre-signed URL to download the generated SRT file. Expires 7 days after the job completes. */
	temporary_srt_url?: string | null;
	/** Temporary pre-signed URL to download the word-level timestamp JSON. Present when include_words is true. Expires 7 days after the job completes. Download and store this file for long-term access. */
	temporary_words_url?: string | null;
	/** Language code reported by the transcription model. Only a genuine detection when language_code was omitted from the request; when a language_code hint was supplied, detection is skipped and this echoes the requested language. */
	detected_language_code?: string | null;
	replaced_track_ids?: MuxReplacedTrackIds | null;
};

export type MuxGeneratePremiumCaptionsJobParameters = {
	/** The Mux asset ID of the video to caption. */
	asset_id?: string | null;
	/** BCP 47 language code of the audio (e.g. "en", "es"). A best-effort hint that biases transcription toward this language — it is not verified against the audio and does not guarantee the output language. When supplied, language detection is skipped and the captions are labeled with this code. The… */
	language_code?: string | null;
	replace_existing_tracks?: MuxGeneratePremiumCaptionsReplaceExistingTracks | null;
	/** Custom name for the uploaded Mux text track. Defaults to "{Language} (Generated)", e.g. "English (Generated)". Mux requires text track names to be unique on an asset. */
	track_name?: string | null;
	/** When true, speaker labels are identified and added to each caption cue. Useful for interviews, podcasts, and multi-speaker content. */
	include_speakers?: boolean | null;
	/** When true, word-level timestamps are exported as a JSON file accessible via temporary_words_url in the job outputs. The URL expires 7 days after the job completes. Billed at a higher unit rate. */
	include_words?: boolean | null;
	/** Whether to upload the generated SRT to the Mux asset as a new text track. Defaults to true. When false, no track is created and `replace_existing_tracks` must be `fail`; the generated SRT remains available via `temporary_srt_url`. */
	upload_to_mux?: boolean | null;
	phrases?: MuxGeneratePremiumCaptionsPhrases | null;
};

export type MuxGeneratePremiumCaptionsJobResponse = {
	data?: MuxGeneratePremiumCaptionsJob | null;
};

/** Best-effort list of words or short phrases (proper nouns, product names, jargon) likely to appear in the audio, used to bias recognition toward correct spellings. Does not guarantee exact output. Each phrase may contain at most 49 characters and 5 words, and must not contain the characters <, >,… */
export type MuxGeneratePremiumCaptionsPhrases = Array<string>;

/** What to do when the asset already has a text track in the same language as, or with the same name as, the new caption track. Defaults to `fail`, which rejects the request before any work is billed. `replace_all` deletes every such track first. `replace_generated` deletes only Mux Video… */
export type MuxGeneratePremiumCaptionsReplaceExistingTracks = string;

export type MuxGenerateTrackSubtitlesResponse = {
	data?: Array<MuxTrack> | null;
};

export type MuxGeneratedTextArtifact = {
	key?: MuxGenerateContextualTextKey | null;
	/** Generated text for this artifact. */
	content?: string | null;
};

export type MuxGeneratedTextVariant = {
	key?: MuxGenerateContextualTextKey | null;
	/** Generated deliverables for this variant, one per requested artifact. */
	artifacts?: Array<MuxGeneratedTextArtifact> | null;
};

export type MuxGetAssetInputInfoResponse = {
	data?: Array<MuxInputInfo> | null;
};

export type MuxGetAssetOrLiveStreamIdResponse = {
	data?: {
		/** The Playback ID used to retrieve the corresponding asset or the live stream ID */
		id?: string | null;
		policy?: MuxPlaybackPolicy | null;
		/** Describes the Asset or LiveStream object associated with the playback ID. */
		object?: {
			/** The identifier of the object. */
			id?: string | null;
			/** Identifies the object type associated with the playback ID. */
			type?: string | null;
		} | null;
	} | null;
};

export type MuxGetAssetPlaybackIDResponse = {
	data?: MuxPlaybackID | null;
};

export type MuxGetAssetShotsResponse = {
	data?: MuxAssetShots | null;
};

export type MuxGetEngagementHeatmapResponse = {
	data?: MuxEngagementHeatmap | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetEngagementHotspotsResponse = {
	data?: MuxEngagementHotspots | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetLiveStreamPlaybackIDResponse = {
	data?: MuxPlaybackID | null;
};

export type MuxGetMetricTimeseriesDataResponse = {
	data?: Array<Array<string | number | null>> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
	meta?: {
		granularity?: string | null;
		aggregation?: string | null;
	} | null;
};

export type MuxGetMonitoringBreakdownResponse = {
	data?: Array<MuxMonitoringBreakdownValue> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetMonitoringBreakdownTimeseriesResponse = {
	data?: Array<MuxMonitoringBreakdownTimeseriesValues> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetMonitoringHistogramTimeseriesResponse = {
	meta?: {
		bucket_unit?: string | null;
		buckets?: Array<MuxMonitoringHistogramTimeseriesBucket> | null;
	} | null;
	data?: Array<MuxMonitoringHistogramTimeseriesDatapoint> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetMonitoringTimeseriesResponse = {
	data?: Array<MuxMonitoringTimeseriesDatapoint> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetOverallValuesResponse = {
	data?: MuxOverallValues | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
	meta?: {
		granularity?: string | null;
		aggregation?: string | null;
	} | null;
};

export type MuxGetSubviewBreakdownTimeseriesResponse = {
	data?: Array<MuxSubviewBreakdownTimeseriesDatapoint> | null;
	meta?:
		| (MuxSubviewMetricsMeta & {
				group_by?: Array<string> | null;
				time_granularity?: string | null;
				complete_through?: string | null;
		  })
		| null;
	/** Number of time buckets in `data`. */
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxGetSubviewOverallValuesResponse = {
	data?: {
		metric_value?: number | null;
	} | null;
	meta?: MuxSubviewMetricsMeta | null;
	/** Always `null` for this endpoint — a single aggregate value has no row count. */
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxHotspot = {
	/** Start of the hotspot, in milliseconds from the beginning of the content. */
	start_ms?: number | null;
	/** End of the hotspot (exclusive), in milliseconds from the beginning of the content. */
	end_ms?: number | null;
	/** Engagement score for the hotspot, between 0 and 1. Higher scores indicate more engaging moments; lower scores indicate less engaging moments (cold spots). */
	score?: number | null;
};

export type MuxIncident = {
	threshold?: number | null;
	status?: string | null;
	started_at?: string | null;
	severity?: string | null;
	sample_size_unit?: string | null;
	sample_size?: number | null;
	resolved_at?: string | null;
	notifications?: Array<MuxIncidentNotification> | null;
	notification_rules?: Array<MuxIncidentNotificationRule> | null;
	measurement?: string | null;
	measured_value_on_close?: number | null;
	measured_value?: number | null;
	incident_key?: string | null;
	impact?: string | null;
	id?: string | null;
	error_description?: string | null;
	description?: string | null;
	breakdowns?: Array<MuxIncidentBreakdown> | null;
	affected_views_per_hour_on_open?: number | null;
	affected_views_per_hour?: number | null;
	affected_views?: number | null;
};

export type MuxIncidentBreakdown = {
	value?: string | null;
	name?: string | null;
	id?: string | null;
};

export type MuxIncidentNotification = {
	queued_at?: string | null;
	id?: number | null;
	attempted_at?: string | null;
};

export type MuxIncidentNotificationRule = {
	status?: string | null;
	rules?: Array<MuxNotificationRule> | null;
	property_id?: string | null;
	id?: string | null;
	action?: string | null;
};

export type MuxIncidentResponse = {
	data?: MuxIncident | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxInputFile = {
	container_format?: string | null;
	tracks?: Array<MuxInputTrack> | null;
};

export type MuxInputInfo = {
	settings?: MuxInputSettings | null;
	file?: MuxInputFile | null;
};

/** An array of objects that each describe an input file to be used to create the asset. As a shortcut, `input` can also be a string URL for a file when only one input file is used. See `input[].url` for requirements. */
export type MuxInputSettings = {
	/** The URL of the file that Mux should download and use. * For the main input file, this should be the URL to the muxed file for Mux to download, for example an MP4, MOV, MKV, or TS file. Mux supports most audio/video file formats and codecs, but for fastest processing, you should [use standard… */
	url?: string | null;
	/** An object that describes how the image file referenced in URL should be placed over the video (i.e. watermarking). Ensure that the URL is active and persists the entire lifespan of the video object. */
	overlay_settings?: {
		/** Where the vertical positioning of the overlay/watermark should begin from. Defaults to `"top"` */
		vertical_align?: string | null;
		/** The distance from the vertical_align starting point and the image's closest edge. Can be expressed as a percent ("10%") or as a pixel value ("100px"). Negative values will move the overlay offscreen. In the case of 'middle', a positive value will shift the overlay towards the bottom and and a… */
		vertical_margin?: string | null;
		/** Where the horizontal positioning of the overlay/watermark should begin from. */
		horizontal_align?: string | null;
		/** The distance from the horizontal_align starting point and the image's closest edge. Can be expressed as a percent ("10%") or as a pixel value ("100px"). Negative values will move the overlay offscreen. In the case of 'center', a positive value will shift the image towards the right and and a… */
		horizontal_margin?: string | null;
		/** How wide the overlay should appear. Can be expressed as a percent ("10%") or as a pixel value ("100px"). If both width and height are left blank the width will be the true pixels of the image, applied as if the video has been scaled to fit a 1920x1080 frame. If height is supplied with no width,… */
		width?: string | null;
		/** How tall the overlay should appear. Can be expressed as a percent ("10%") or as a pixel value ("100px"). If both width and height are left blank the height will be the true pixels of the image, applied as if the video has been scaled to fit a 1920x1080 frame. If width is supplied with no height,… */
		height?: string | null;
		/** How opaque the overlay should appear, expressed as a percent. (Default 100%) */
		opacity?: string | null;
	} | null;
	/** Generate subtitle tracks using automatic speech recognition with this configuration. Subtitles are generated using the audio of the input they are nested within. For direct uploads, this first input should omit the url parameter, as the main input file is provided via the direct upload. Note… */
	generated_subtitles?: Array<MuxAssetGeneratedSubtitleSettings> | null;
	/** The time offset in seconds from the beginning of the video indicating the clip's starting marker. The default value is 0 when not included. This parameter is only applicable for creating clips when `input.url` has `mux://assets/{asset_id}` format. */
	start_time?: number | null;
	/** The time offset in seconds from the beginning of the video, indicating the clip's ending marker. The default value is the duration of the video when not included. This parameter is only applicable for creating clips when `input.url` has `mux://assets/{asset_id}` format. */
	end_time?: number | null;
	/** This parameter is required for `text` type tracks. */
	type?: string | null;
	/** Type of text track. Use `subtitles` for subtitles and closed captions, or `chapters` for a chapters track. For more information on Subtitles / Closed Captions, [see this blog post](https://mux.com/blog/subtitles-captions-webvtt-hls-and-those-magic-flags/). This parameter is required for `text`… */
	text_type?: string | null;
	/** The language code value must be a valid [BCP 47](https://tools.ietf.org/html/bcp47) specification compliant value. For example, `en` for English or `en-US` for the US version of English. This parameter is required for `text` and `audio` track types. */
	language_code?: string | null;
	/** The name of the track containing a human-readable description. This value must be unique within each group of `text` or `audio` track types. The HLS manifest will associate a subtitle text track with this value. For example, the value should be "English" for a subtitle text track with… */
	name?: string | null;
	/** Indicates the track provides Subtitles for the Deaf or Hard-of-hearing (SDH). This optional parameter should be used for tracks with `type` of `text` and `text_type` set to `subtitles`. */
	closed_captions?: boolean | null;
	/** This optional parameter should be used for tracks with `type` of `text` and `text_type` set to `subtitles`. */
	passthrough?: string | null;
};

export type MuxInputTrack = {
	type?: string | null;
	duration?: number | null;
	encoding?: string | null;
	width?: number | null;
	height?: number | null;
	frame_rate?: number | null;
	sample_rate?: number | null;
	sample_size?: number | null;
	channels?: number | null;
};

export type MuxInsight = {
	total_watch_time?: number | null;
	total_playing_time?: number | null;
	total_views?: number | null;
	negative_impact_score?: number | null;
	metric?: number | null;
	filter_value?: string | null;
	filter_column?: string | null;
};

/** The directive run that dispatched this job. Absent for jobs created via direct API POST. */
export type MuxJobDirectiveContext = {
	/** ID of the directive that dispatched this job. */
	id?: string | null;
	/** ID of the specific directive run that dispatched this job. */
	run_id?: string | null;
};

export type MuxJobError = {
	/** Stable public error category identifier. New types may be added, so handle unknown values. */
	type?: string | null;
	/** Identifies the specific condition that failed, when it has a public code. Absent for other failures. New codes may be added, so handle unknown values. */
	code?: string | null;
	/** Human-readable public error message. */
	message?: string | null;
	/** Whether retrying this job may resolve the error. */
	retryable?: boolean | null;
};

/** Current job status. */
export type MuxJobStatus = string;

export type MuxJobSummary = {
	/** Unique job identifier. */
	id?: string | null;
	workflow?: (MuxWorkflowName & MuxJsonValue) | null;
	status?: MuxJobStatus | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	/** Hypermedia links for this job. */
	_links?: {
		self?: {
			/** URL to this resource. */
			href?: string | null;
		} | null;
	} | null;
};

export type MuxKeyMomentsRubricPriority = string;

/** Best-effort guidance for what qualifies as a strong standalone key moment. */
export type MuxKeyMomentsSelectionStrategy = string;

/** Best-effort title style guidance for generated moment titles. */
export type MuxKeyMomentsTitleStyle = string;

export type MuxListAllMetricValuesResponse = {
	data?: Array<MuxScore> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListAnnotationsResponse = {
	data?: Array<MuxAnnotation> | null;
	/** Total number of annotations available */
	total_row_count?: number | null;
	/** Start and end unix timestamps for the data range */
	timeframe?: Array<number> | null;
};

export type MuxListAssetsResponse = {
	/** If there are more pages of data, this field will contain a string that can be used with the `cursor` querystring parameter to fetch the next page of data. */
	next_cursor?: string | null;
	data?: Array<MuxAsset> | null;
};

export type MuxListBreakdownValuesResponse = {
	data?: Array<MuxBreakdownValue> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
	meta?: {
		granularity?: string | null;
		aggregation?: string | null;
	} | null;
};

export type MuxListDRMConfigurationsResponse = {
	/** Mux returns an empty object when the environment has no DRM configuration. */
	data?: Array<MuxDRMConfiguration> | Record<string, never> | null;
};

export type MuxListDeliveryUsageResponse = {
	data?: Array<MuxDeliveryReport> | null;
	timeframe?: Array<number> | null;
	/** Number of assets returned in this response. Default value is 100. */
	limit?: number | null;
	/** Offset by this many pages, of the size of `limit`. */
	page?: number | null;
};

export type MuxListDimensionValuesResponse = {
	data?: Array<MuxDimensionValue> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListDimensionsResponse = {
	data?: {
		basic?: Array<string> | null;
		advanced?: Array<string> | null;
	} | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListErrorsResponse = {
	data?: Array<MuxError> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListIncidentsResponse = {
	data?: Array<MuxIncident> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListInsightsResponse = {
	data?: Array<MuxInsight> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
	meta?: {
		granularity?: string | null;
		aggregation?: string | null;
	} | null;
};

export type MuxListJobsResponse = {
	data?: Array<MuxJobSummary> | null;
	/** Total number of jobs matching the query filters */
	total_row_count?: number | null;
};

export type MuxListLiveStreamsResponse = {
	data?: Array<MuxLiveStream> | null;
};

export type MuxListMonitoringDimensionsResponse = {
	data?: Array<{
		name?: string | null;
		display_name?: string | null;
	}> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListMonitoringMetricsResponse = {
	data?: Array<{
		name?: string | null;
		display_name?: string | null;
	}> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListPlaybackRestrictionsResponse = {
	data?: Array<MuxPlaybackRestriction> | null;
};

export type MuxListRelatedIncidentsResponse = {
	data?: Array<MuxIncident> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListSigningKeysResponse = {
	data?: Array<MuxSigningKey> | null;
};

export type MuxListSubviewBreakdownValuesResponse = {
	data?: Array<MuxSubviewBreakdownValue> | null;
	meta?:
		| (MuxSubviewMetricsMeta & {
				group_by?: Array<string> | null;
		  })
		| null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListSubviewComparisonValuesResponse = {
	data?: Array<MuxSubviewComparisonGroup> | null;
	meta?:
		| (MuxSubviewMetricsMeta & {
				dimension?: string | null;
				group_by?: Array<string> | null;
		  })
		| null;
	/** Number of dimension-value groups in `data`. */
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListSubviewDimensionValuesResponse = {
	data?: Array<MuxSubviewDimensionValue> | null;
	meta?:
		| (MuxSubviewMetricsMeta & {
				dimension_name?: string | null;
		  })
		| null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListSubviewDimensionsResponse = {
	data?: {
		view?: Array<string> | null;
		subview?: Array<string> | null;
	} | null;
	/** Always `null` for this endpoint, matching `GET /data/v1/dimensions`, which also never computes a row count. */
	total_row_count?: number | null;
};

export type MuxListTranscriptionVocabulariesResponse = {
	data?: Array<MuxTranscriptionVocabulary> | null;
};

export type MuxListUploadsResponse = {
	data?: Array<MuxUpload> | null;
};

export type MuxListUsageExportsResponse = {
	data?: Array<MuxUsageExport> | null;
	meta?: MuxUsageExportsMeta | null;
};

export type MuxListVideoViewExportsResponse = {
	data?: Array<MuxExportDate> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListVideoViewsResponse = {
	data?: Array<MuxAbridgedVideoView> | null;
	total_row_count?: number | null;
	timeframe?: Array<number> | null;
};

export type MuxListWebhooksResponse = {
	data?: Array<MuxWebhook> | null;
	/** Total number of webhooks in the environment (not the number of items on this page). */
	total_row_count?: number | null;
	/** The current page number. */
	page?: number | null;
	/** The maximum number of items per page. */
	limit?: number | null;
};

export type MuxLiveStream = {
	/** Unique identifier for the Live Stream. Max 255 characters. */
	id?: string | null;
	/** Time the Live Stream was created, defined as a Unix timestamp (seconds since epoch). */
	created_at?: string | null;
	/** Unique key used for streaming to a Mux RTMP endpoint. This should be considered as sensitive as credentials, anyone with this stream key can begin streaming. Max 64 characters. */
	stream_key?: string | null;
	/** The Asset that is currently being created if there is an active broadcast. */
	active_asset_id?: string | null;
	/** An array of strings with the most recent Asset IDs that were created from this Live Stream. The most recently generated Asset ID is the last entry in the list. */
	recent_asset_ids?: Array<string> | null;
	status?: MuxLiveStreamStatus | null;
	/** An array of Playback ID objects. Use these to create HLS playback URLs. See [Play your videos](https://docs.mux.com/guides/play-your-videos) for more details. */
	playback_ids?: Array<MuxPlaybackID> | null;
	new_asset_settings?: MuxAssetOptions | null;
	/** Arbitrary user-supplied metadata set for the asset. Max 255 characters. */
	passthrough?: string | null;
	/** The live stream only processes the audio track if the value is set to true. Mux drops the video track if broadcasted. */
	audio_only?: boolean | null;
	/** Describes the embedded closed caption configuration of the incoming live stream. */
	embedded_subtitles?: Array<MuxLiveStreamEmbeddedSubtitleSettings> | null;
	/** Configure the incoming live stream to include subtitles created with automatic speech recognition. Each Asset created from a live stream with `generated_subtitles` configured will automatically receive two text tracks. The first of these will have a `text_source` value of `generated_live`, and… */
	generated_subtitles?: Array<MuxLiveStreamGeneratedSubtitleSettings> | null;
	/** When live streaming software disconnects from Mux, either intentionally or due to a drop in the network, the Reconnect Window is the time in seconds that Mux should wait for the streaming software to reconnect before considering the live stream finished and completing the recorded asset.… */
	reconnect_window?: number | null;
	/** By default, Standard Latency live streams do not have slate media inserted while waiting for live streaming software to reconnect to Mux. Setting this to true enables slate insertion on a Standard Latency stream. */
	use_slate_for_standard_latency?: boolean | null;
	/** The URL of the image file that Mux should download and use as slate media during interruptions of the live stream media. This file will be downloaded each time a new recorded asset is created from the live stream. If this is not set, the default slate media will be used. */
	reconnect_slate_url?: string | null;
	/** This field is deprecated. Please use `latency_mode` instead. Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Set this if you want lower latency for your live stream. See the [Reduce live stream latency… */
	reduced_latency?: boolean | null;
	/** This field is deprecated. Please use `latency_mode` instead. Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Setting this option will enable compatibility with the LL-HLS specification for low-latency streaming. This typically has lower… */
	low_latency?: boolean | null;
	/** Each Simulcast Target contains configuration details to broadcast (or "restream") a live stream to a third-party streaming service. [See the Stream live to 3rd party platforms guide](https://docs.mux.com/guides/stream-live-to-3rd-party-platforms). */
	simulcast_targets?: Array<MuxSimulcastTarget> | null;
	/** Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Set this as an alternative to setting low latency or reduced latency flags. */
	latency_mode?: string | null;
	/** True means this live stream is a test live stream. Test live streams can be used to help evaluate the Mux Video APIs for free. There is no limit on the number of test live streams, but they are watermarked with the Mux logo, and limited to 5 minutes. The test live stream is disabled after the… */
	test?: boolean | null;
	max_continuous_duration?: MuxMaxContinuousDuration | null;
	/** Unique key used for encrypting a stream to a Mux SRT endpoint. Max 64 characters. */
	srt_passphrase?: string | null;
	/** The protocol used for the active ingest stream. This is only set when the live stream is active. */
	active_ingest_protocol?: string | null;
	meta?: MuxLiveStreamMetadata | null;
};

export type MuxLiveStreamEmbeddedSubtitleSettings = {
	/** A name for this live stream closed caption track. */
	name?: string | null;
	/** Arbitrary user-supplied metadata set for the live stream closed caption track. Max 255 characters. */
	passthrough?: string | null;
	/** The language of the closed caption stream. Value must be BCP 47 compliant. */
	language_code?: string | null;
	/** CEA-608 caption channel to read data from. */
	language_channel?: string | null;
};

export type MuxLiveStreamGeneratedSubtitleSettings = {
	/** A name for this live stream subtitle track. */
	name?: string | null;
	/** Arbitrary metadata set for the live stream subtitle track. Max 255 characters. */
	passthrough?: string | null;
	/** The language of the audio from which subtitles are generated. */
	language_code?: string | null;
	/** Unique identifiers for existing Transcription Vocabularies to use while generating subtitles for the live stream. If the Transcription Vocabularies provided collectively have more than 1000 phrases, only the first 1000 phrases will be included. */
	transcription_vocabulary_ids?: Array<string> | null;
};

/** Customer provided metadata about this live stream. Note: This metadata may be publicly available via the video player. Do not include PII or sensitive information. */
export type MuxLiveStreamMetadata = {
	/** The live stream title. Max 512 code points. */
	title?: string | null;
};

export type MuxLiveStreamResponse = {
	data?: MuxLiveStream | null;
};

/** `idle` indicates that there is no active broadcast. `active` indicates that there is an active broadcast and `disabled` status indicates that no future RTMP streams can be published. */
export type MuxLiveStreamStatus = string;

/** The time in seconds a live stream may be continuously active before being disconnected. Defaults to 12 hours. */
export type MuxMaxContinuousDuration = number;

export type MuxMetric = {
	value?: number | null;
	type?: string | null;
	name?: string | null;
	metric?: string | null;
	measurement?: string | null;
};

export type MuxModerateDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/moderate. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxModerateDirectiveBindingParameters | null;
};

/** Parameters for moderate, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxModerateDirectiveBindingParameters = {
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** Score thresholds that determine whether content is flagged. When combined with sampling_interval or max_samples, the exceeds_threshold flag reflects whether any category's highest observed score exceeds its configured threshold. Defaults to {sexual: 0.7, violence: 0.8}. */
	thresholds?: {
		/** Score threshold for sexual content. Content scoring above this value triggers exceeds_threshold. */
		sexual?: number | null;
		/** Score threshold for violent content. Content scoring above this value triggers exceeds_threshold. */
		violence?: number | null;
	} | null;
	/** Interval, in seconds, between sampled thumbnails. Minimum 5 seconds. When max_samples is also set, the actual sampling density is the more restrictive of the two constraints. */
	sampling_interval?: number | null;
	/** Maximum number of thumbnails to sample. Acts as a cap — if sampling_interval produces fewer samples than this limit, the interval is respected; otherwise samples are evenly distributed with first and last frames pinned. */
	max_samples?: number | null;
	output_steering?: MuxModerateOutputSteering | null;
	on_flagged?: MuxActionOnFlagged | null;
	/** Whether to moderate the asset's caption transcript in addition to sampled thumbnails. Applies to video assets with a ready caption track; audio-only assets are always moderated on their transcript. Set to false to moderate thumbnails only. */
	include_transcript?: boolean | null;
};

export type MuxModerateJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxModerateJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxModerateJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxModerateJobOutputs = {
	/** Per-thumbnail moderation scores. Empty for audio-only assets. */
	thumbnail_scores?: Array<{
		/** Time in seconds of the thumbnail within the video. */
		time?: number | null;
		/** Sexual content score from 0.0 to 1.0. */
		sexual?: number | null;
		/** Violence content score from 0.0 to 1.0. */
		violence?: number | null;
	}> | null;
	/** Highest scores across every moderated thumbnail and transcript window for each category. */
	max_scores?: {
		sexual?: number | null;
		violence?: number | null;
	} | null;
	/** True if any category's max score exceeds its configured threshold. */
	exceeds_threshold?: boolean | null;
	/** Present only when on_flagged was set and exceeds_threshold was true. Records the action taken and which playback IDs were deleted. */
	flagged_action?: {
		action?: string | null;
		/** Playback IDs that were deleted from the asset because it exceeded the threshold. */
		deleted_playback_ids?: Array<string> | null;
	} | null;
	/** Per-window transcript moderation scores. Empty when transcript moderation was skipped. */
	transcript_scores?: Array<{
		/** Time in seconds where the moderated transcript window starts. */
		start_time?: number | null;
		/** Time in seconds where the moderated transcript window ends. */
		end_time?: number | null;
		/** Sexual content score from 0.0 to 1.0. */
		sexual?: number | null;
		/** Violence content score from 0.0 to 1.0. */
		violence?: number | null;
	}> | null;
	/** Outcome of thumbnail moderation. */
	thumbnail_moderation?: {
		/** "completed" if at least one thumbnail was moderated, "skipped" if nothing could be moderated on this surface (see skip_reason), "failed" if every thumbnail errored so this surface contributed no scores. */
		status?: string | null;
		/** Present only when status is "skipped". Machine-readable reason nothing was moderated. */
		skip_reason?: string | null;
		/** Present only when status is "skipped". Human-readable explanation of skip_reason. */
		skip_message?: string | null;
	} | null;
	/** Outcome of transcript moderation. */
	transcript_moderation?: {
		/** "completed" if at least one transcript window was moderated, "skipped" if nothing could be moderated on this surface (see skip_reason), "failed" if every transcript window errored so this surface contributed no scores. */
		status?: string | null;
		/** Present only when status is "skipped". Machine-readable reason nothing was moderated. */
		skip_reason?: string | null;
		/** Present only when status is "skipped". Human-readable explanation of skip_reason. */
		skip_message?: string | null;
	} | null;
};

export type MuxModerateJobParameters = {
	/** The Mux asset ID of the video to moderate. */
	asset_id?: string | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** Score thresholds that determine whether content is flagged. When combined with sampling_interval or max_samples, the exceeds_threshold flag reflects whether any category's highest observed score exceeds its configured threshold. Defaults to {sexual: 0.7, violence: 0.8}. */
	thresholds?: {
		/** Score threshold for sexual content. Content scoring above this value triggers exceeds_threshold. */
		sexual?: number | null;
		/** Score threshold for violent content. Content scoring above this value triggers exceeds_threshold. */
		violence?: number | null;
	} | null;
	/** Interval, in seconds, between sampled thumbnails. Minimum 5 seconds. When max_samples is also set, the actual sampling density is the more restrictive of the two constraints. */
	sampling_interval?: number | null;
	/** Maximum number of thumbnails to sample. Acts as a cap — if sampling_interval produces fewer samples than this limit, the interval is respected; otherwise samples are evenly distributed with first and last frames pinned. */
	max_samples?: number | null;
	output_steering?: MuxModerateOutputSteering | null;
	on_flagged?: MuxActionOnFlagged | null;
	/** Whether to moderate the asset's caption transcript in addition to sampled thumbnails. Applies to video assets with a ready caption track; audio-only assets are always moderated on their transcript. Set to false to moderate thumbnails only. */
	include_transcript?: boolean | null;
};

export type MuxModerateJobResponse = {
	data?: MuxModerateJob | null;
};

/** Curated controls that optionally restrict moderation to an asset time range. */
export type MuxModerateOutputSteering = {
	scope?: (MuxOutputSteeringScope & MuxJsonValue) | null;
};

export type MuxMonitoringBreakdownTimeseriesDatapoint = {
	value?: string | null;
	metric_value?: number | null;
	concurrent_viewers?: number | null;
	starting_up_viewers?: number | null;
};

export type MuxMonitoringBreakdownTimeseriesValues = {
	values?: Array<MuxMonitoringBreakdownTimeseriesDatapoint> | null;
	date?: string | null;
};

export type MuxMonitoringBreakdownValue = {
	value?: string | null;
	negative_impact?: number | null;
	metric_value?: number | null;
	display_value?: string | null;
	concurrent_viewers?: number | null;
	starting_up_viewers?: number | null;
};

export type MuxMonitoringHistogramTimeseriesBucket = {
	start?: number | null;
	end?: number | null;
};

export type MuxMonitoringHistogramTimeseriesBucketValues = {
	percentage?: number | null;
	count?: number | null;
};

export type MuxMonitoringHistogramTimeseriesDatapoint = {
	timestamp?: string | null;
	sum?: number | null;
	p95?: number | null;
	median?: number | null;
	max_percentage?: number | null;
	bucket_values?: Array<MuxMonitoringHistogramTimeseriesBucketValues> | null;
	average?: number | null;
};

export type MuxMonitoringTimeseriesDatapoint = {
	value?: number | null;
	date?: string | null;
	concurrent_viewers?: number | null;
};

export type MuxNotificationRule = {
	value?: string | null;
	name?: string | null;
	id?: string | null;
};

/** Preferred brand or domain terms to use when supported by the source content. The combined length of all terms must be 240 characters or fewer. */
export type MuxOutputSteeringBrandTerms = Array<string>;

/** Optional media execution window in seconds on the original asset timeline. At least one of start_time and end_time is required, and start_time must be less than end_time. An end_time past the end of the media is clamped to it, and a window that starts at or after the end of the media is… */
export type MuxOutputSteeringScope = {
	/** Start of the execution window in seconds from the beginning of the media. When omitted, the window starts at the beginning. */
	start_time?: number | null;
	/** End of the execution window in seconds from the beginning of the media. When omitted, the window extends to the end. */
	end_time?: number | null;
};

/** Controlled vocabulary used as best-effort guidance for generated labels and concepts. */
export type MuxOutputSteeringTaxonomy = {
	/** Optional customer-facing name for the taxonomy. */
	name?: string | null;
	/** Controlled vocabulary values used as best-effort model guidance. */
	values?: Array<MuxOutputSteeringTaxonomyValue> | null;
	/** When false, the model should prefer values from the taxonomy. When true, non-taxonomy values may be used when no taxonomy value applies. */
	allow_other?: boolean | null;
};

export type MuxOutputSteeringTaxonomyValue = {
	/** Canonical taxonomy value to prefer when supported by the source content. */
	label?: string | null;
	/** Short explanation of when this value applies. */
	description?: string | null;
	/** Accepted alternate names that should normalize to the canonical label. */
	aliases?: Array<string> | null;
};

export type MuxOverallValues = {
	value?: number | null;
	total_watch_time?: number | null;
	total_views?: number | null;
	total_playing_time?: number | null;
};

export type MuxPlaybackID = {
	/** Unique identifier for the PlaybackID */
	id?: string | null;
	policy?: MuxPlaybackPolicy | null;
	/** The DRM configuration used by this playback ID. Must only be set when `policy` is set to `drm`. */
	drm_configuration_id?: string | null;
};

/** * `public` playback IDs are accessible by constructing an HLS URL like `https://stream.mux.com/${PLAYBACK_ID}` * `signed` playback IDs should be used with tokens `https://stream.mux.com/${PLAYBACK_ID}?token={TOKEN}`. See [Secure video playback](https://docs.mux.com/guides/secure-video-playback)… */
export type MuxPlaybackPolicy = string;

export type MuxPlaybackRestriction = {
	/** Unique identifier for the Playback Restriction. Max 255 characters. */
	id?: string | null;
	/** Time the Playback Restriction was created, defined as a Unix timestamp (seconds since epoch). */
	created_at?: string | null;
	/** Time the Playback Restriction was last updated, defined as a Unix timestamp (seconds since epoch). */
	updated_at?: string | null;
	referrer?: MuxReferrerDomainRestrictionSettings | null;
	user_agent?: MuxUserAgentRestrictionSettings | null;
};

export type MuxPlaybackRestrictionResponse = {
	data?: MuxPlaybackRestriction | null;
};

/** A list of domains allowed to play your videos. */
export type MuxReferrerDomainRestrictionSettings = {
	/** List of domains allowed to play videos. Possible values are * `[]` Empty Array indicates deny video playback requests for all domains * `["*"]` A Single Wildcard `*` entry means allow video playback requests from any domain * `["*.example.com", "foo.com"]` A list of up to 10 domains or valid… */
	allowed_domains?: Array<string> | null;
	/** A boolean to determine whether to allow or deny HTTP requests without `Referer` HTTP request header. Playback requests coming from non-web/native applications like iOS, Android or smart TVs will not have a `Referer` HTTP header. Set this value to `true` to allow these playback requests. */
	allow_no_referrer?: boolean | null;
};

/** IDs of tracks deleted during replacement. Omitted when no deletions were recorded; historical jobs may lack this information. */
export type MuxReplacedTrackIds = Array<string>;

/** Related Mux resources linked to this job. */
export type MuxResources = {
	/** Mux assets associated with this job. */
	assets?: Array<MuxSlimlineAsset> | null;
};

export type MuxScore = {
	watch_time?: number | null;
	view_count?: number | null;
	unique_viewers?: number | null;
	started_views?: number | null;
	total_playing_time?: number | null;
	name?: string | null;
	ended_views?: number | null;
	value?: number | null;
	type?: string | null;
	metric?: string | null;
	items?: Array<MuxMetric> | null;
};

export type MuxSignalLiveStreamCompleteResponse = {
	data?: Record<string, MuxJsonValue> | null;
};

export type MuxSigningKey = {
	/** Unique identifier for the Signing Key. */
	id?: string | null;
	/** Time at which the object was created. Measured in seconds since the Unix epoch. */
	created_at?: string | null;
	/** A Base64 encoded private key that can be used with the RS256 algorithm when creating a [JWT](https://jwt.io/). **Note that this value is only returned once when creating a URL signing key.** */
	private_key?: string | null;
};

export type MuxSigningKeyResponse = {
	data?: MuxSigningKey | null;
};

export type MuxSimulcastTarget = {
	/** ID of the Simulcast Target */
	id?: string | null;
	/** Arbitrary user-supplied metadata set when creating a simulcast target. */
	passthrough?: string | null;
	/** The current status of the simulcast target. See Statuses below for detailed description. * `idle`: Default status. When the parent live stream is in disconnected status, simulcast targets will be idle state. * `starting`: The simulcast target transitions into this state when the parent live… */
	status?: string | null;
	/** Stream Key represents a stream identifier on the third party live streaming service to send the parent live stream to. Only used for RTMP(s) simulcast destinations. */
	stream_key?: string | null;
	/** The RTMP(s) or SRT endpoint for a simulcast destination. * For RTMP(s) destinations, this should include the application name for the third party live streaming service, for example: `rtmp://live.example.com/app`. * For SRT destinations, this should be a fully formed SRT connection string, for… */
	url?: string | null;
	/** The severity of the error encountered by the simulcast target. This field is only set when the simulcast target is in the `errored` status. See the values of severities below and their descriptions. * `normal`: The simulcast target encountered an error either while attempting to connect to the… */
	error_severity?: string | null;
};

export type MuxSimulcastTargetResponse = {
	data?: MuxSimulcastTarget | null;
};

export type MuxSlimlineAsset = {
	/** Mux asset ID. */
	id?: string | null;
	/** Mux asset metadata, if available. */
	meta?: {
		/** Asset title from Mux metadata. */
		title?: string | null;
		/** Creator identifier from Mux metadata. */
		creator_id?: string | null;
		/** External identifier from Mux metadata. */
		external_id?: string | null;
	} | null;
	/** Passthrough string from the Mux asset. */
	passthrough?: string | null;
	/** Hypermedia links for the asset. */
	_links?: {
		self?: {
			/** URL to the Mux asset resource. */
			href?: string | null;
		} | null;
	} | null;
};

export type MuxStaticRendition = {
	/** Name of the static rendition file */
	name?: string | null;
	/** Extension of the static rendition file */
	ext?: string | null;
	/** The height of the static rendition's file in pixels */
	height?: number | null;
	/** The width of the static rendition's file in pixels */
	width?: number | null;
	/** The bitrate in bits per second */
	bitrate?: number | null;
	/** The file size in bytes */
	filesize?: string | null;
	/** Indicates the static rendition type of this specific MP4 version of this asset. Only present for static renditions created with the Static Renditions API. Not set for renditions created with the deprecated `mp4_support` option. */
	type?: string | null;
	/** Indicates the status of this specific MP4 version of this asset. Only present for static renditions created with the Static Renditions API. Not set for renditions created with the deprecated `mp4_support` option. For `mp4_support` renditions, see the top-level `static_renditions.status` field on… */
	status?: string | null;
	/** Indicates the resolution tier of this specific MP4 version of this asset. Only present for static renditions created with the Static Renditions API. Not set for renditions created with the deprecated `mp4_support` option. */
	resolution_tier?: string | null;
	/** Indicates the resolution of this specific MP4 version of this asset. Only present for static renditions created with the Static Renditions API. Not set for renditions created with the deprecated `mp4_support` option. */
	resolution?: string | null;
	/** The ID of this static rendition, used in managing this static rendition. Only present for static renditions created with the Static Renditions API. Not set for renditions created with the deprecated `mp4_support` option. */
	id?: string | null;
	/** Arbitrary user-supplied metadata set for the static rendition. Max 255 characters. */
	passthrough?: string | null;
};

export type MuxSubviewBreakdownTimeseriesDatapoint = {
	date?: string | null;
	status?: string | null;
	values?: Array<MuxSubviewBreakdownValue> | null;
};

export type MuxSubviewBreakdownValue = {
	breakdown_value?: string | null;
	metric_value?: number | null;
};

export type MuxSubviewComparisonGroup = {
	dimension_value?: string | null;
	values?: Array<MuxSubviewBreakdownValue> | null;
};

export type MuxSubviewDimensionValue = {
	value?: string | null;
	playing_time?: number | null;
};

export type MuxSubviewMetricsMeta = {
	subview_type?: string | null;
	metric?: string | null;
	unit?: string | null;
};

/** Recorded asset title update outcome. Omitted when no outcome was recorded, including historical jobs. */
export type MuxSummarizeAssetUpdateOutcomes = {
	title?: MuxSummarizeTitleAssetUpdate | null;
};

export type MuxSummarizeDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/summarize. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxSummarizeDirectiveBindingParameters | null;
};

/** Parameters for summarize, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxSummarizeDirectiveBindingParameters = {
	/** Tone for the generated summary. "neutral" for straightforward analysis, "playful" for witty and conversational, "professional" for executive-level reporting. */
	tone?: string | null;
	output_steering?: MuxSummarizeOutputSteering | null;
	/** Maximum title length in words. */
	title_length?: number | null;
	/** Maximum description length in words. */
	description_length?: number | null;
	/** Maximum number of tags to include in the generated output. Defaults to 10. */
	tag_count?: number | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for the generated summary output (e.g. "en", "fr", "ja"). Auto-detected from the transcript if omitted. */
	output_language_code?: string | null;
	/** When true, the generated title is written to the Mux asset's metadata (asset.meta.title) once the summary completes. Defaults to false. Best-effort: a metadata-write failure does not fail the summary. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean | null;
};

export type MuxSummarizeJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxSummarizeJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxSummarizeJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxSummarizeJobOutputs = {
	/** Generated title capturing the essence of the video. */
	title?: string | null;
	/** Generated description of the video content (typically 2-4 sentences). */
	description?: string | null;
	/** Generated keyword tags for the video. */
	tags?: Array<string> | null;
	asset_updates?: MuxSummarizeAssetUpdateOutcomes | null;
};

export type MuxSummarizeJobParameters = {
	/** The Mux asset ID of the video to summarize. */
	asset_id?: string | null;
	/** Tone for the generated summary. "neutral" for straightforward analysis, "playful" for witty and conversational, "professional" for executive-level reporting. */
	tone?: string | null;
	output_steering?: MuxSummarizeOutputSteering | null;
	/** Maximum title length in words. */
	title_length?: number | null;
	/** Maximum description length in words. */
	description_length?: number | null;
	/** Maximum number of tags to include in the generated output. Defaults to 10. */
	tag_count?: number | null;
	/** BCP 47 language code of the caption source. An explicit language must match a ready source exactly, including case; for example, en does not match en-US. Translation target exclusion and track replacement instead compare base languages case-insensitively. When omitted, automatic selection… */
	language_code?: string | null;
	/** BCP 47 language code for the generated summary output (e.g. "en", "fr", "ja"). Auto-detected from the transcript if omitted. */
	output_language_code?: string | null;
	/** When true, the generated title is written to the Mux asset's metadata (asset.meta.title) once the summary completes. Defaults to false. Best-effort: a metadata-write failure does not fail the summary. Check outputs.asset_updates.title for the outcome. */
	update_asset_meta?: boolean | null;
};

export type MuxSummarizeJobResponse = {
	data?: MuxSummarizeJob | null;
};

/** Curated output_steering controls for execution scope, summary style, audience, brand terminology, and tag taxonomy. Scope is enforced; other controls guide model behavior but do not guarantee exact output. */
export type MuxSummarizeOutputSteering = {
	scope?: (MuxOutputSteeringScope & MuxJsonValue) | null;
	tag_taxonomy?: MuxSummaryTagTaxonomy | null;
	summary_style?: MuxSummaryStyle | null;
	/** Intended audience used as best-effort model guidance. Does not change the output schema. */
	audience?: string | null;
	brand_terms?: MuxOutputSteeringBrandTerms | null;
};

export type MuxSummarizeTitleAssetUpdate = {
	/** Outcome of the requested asset title update. */
	status?: string | null;
};

/** Best-effort style guidance for the generated title and description. */
export type MuxSummaryStyle = string;

/** Controlled vocabulary for tag generation. This steers tags and may be deterministically filtered after generation. Supports up to 50 values and 2000 serialized characters. */
export type MuxSummaryTagTaxonomy = {
	/** Optional customer-facing name for the taxonomy, up to 100 characters. */
	name?: string | null;
	/** Controlled vocabulary values for generated tags. Supports 1-50 values. */
	values?: Array<{
		/** Canonical tag value to prefer in generated tags, up to 100 characters. */
		label?: string | null;
		/** Short explanation of when this tag applies, up to 300 characters. */
		description?: string | null;
		/** Accepted alternate names that should normalize to the canonical label. Up to 10 aliases, each up to 100 characters. */
		aliases?: Array<string> | null;
	}> | null;
	/** When false, generated tags are filtered to taxonomy labels and aliases. When true, unmatched tags may remain. */
	allow_other?: boolean | null;
};

export type MuxTrack = {
	/** Unique identifier for the Track */
	id?: string | null;
	/** The type of track */
	type?: string | null;
	/** The duration in seconds of the track media. This parameter is not set for `text` type tracks. This field is optional and may not be set. The top level `duration` field of an asset will always be set. */
	duration?: number | null;
	/** The maximum width in pixels available for the track. Only set for the `video` type track. */
	max_width?: number | null;
	/** The maximum height in pixels available for the track. Only set for the `video` type track. */
	max_height?: number | null;
	/** The maximum frame rate available for the track. Only set for the `video` type track. This field may return `-1` if the frame rate of the input cannot be reliably determined. */
	max_frame_rate?: number | null;
	/** The maximum number of audio channels the track supports. Only set for the `audio` type track. */
	max_channels?: number | null;
	/** This parameter is only set for `text` type tracks. */
	text_type?: string | null;
	/** The source of the text contained in a Track of type `text`. Valid `text_source` values are listed below. * `uploaded`: Tracks uploaded to Mux as caption or subtitle files using the Create Asset Track API. * `embedded`: Tracks extracted from an embedded stream of CEA-608 closed captions. *… */
	text_source?: string | null;
	/** The language code value represents [BCP 47](https://tools.ietf.org/html/bcp47) specification compliant value, or 'auto'. For example, `en` for English or `en-US` for the US version of English. This parameter is only set for `text` and `audio` track types. During automatic language detection for… */
	language_code?: string | null;
	/** The name of the track containing a human-readable description. The HLS manifest will associate a subtitle `text` or `audio` track with this value. For example, the value should be "English" for a subtitle text track for the `language_code` value of `en-US`. This parameter is only set for `text`… */
	name?: string | null;
	/** Indicates the track provides Subtitles for the Deaf or Hard-of-hearing (SDH). This parameter is only set tracks where `type` is `text` and `text_type` is `subtitles`. */
	closed_captions?: boolean | null;
	/** Arbitrary user-supplied metadata set for the track either when creating the asset or track. This parameter is only set for `text` type tracks. Max 255 characters. */
	passthrough?: string | null;
	/** The status of the track. `skipped` means the track was not created because the asset doesn't support it, for example generated subtitles on an asset with no audio. */
	status?: string | null;
	/** For an audio track, indicates that this is the primary audio track, ingested from the main input for this asset. The primary audio track cannot be deleted. */
	primary?: boolean | null;
	/** The confidence value (0-1) of the determined language. This value only is available when automatic language detection is utilized in generated subtitles. */
	auto_language_confidence?: number | null;
};

export type MuxTranscriptionVocabulary = {
	/** Unique identifier for the Transcription Vocabulary */
	id?: string | null;
	/** The user-supplied name of the Transcription Vocabulary. */
	name?: string | null;
	/** Phrases, individual words, or proper names to include in the Transcription Vocabulary. When the Transcription Vocabulary is attached to a live stream's `generated_subtitles` configuration, the probability of successful speech recognition for these words or phrases is boosted. */
	phrases?: Array<MuxTranscriptionVocabularyPhrase> | null;
	/** Arbitrary user-supplied metadata set for the Transcription Vocabulary. Max 255 characters. */
	passthrough?: string | null;
	/** Time the Transcription Vocabulary was created, defined as a Unix timestamp (seconds since epoch). */
	created_at?: string | null;
	/** Time the Transcription Vocabulary was updated, defined as a Unix timestamp (seconds since epoch). */
	updated_at?: string | null;
};

/** A phrase or word belonging to a Transcription Vocabulary. */
export type MuxTranscriptionVocabularyPhrase = string;

export type MuxTranscriptionVocabularyResponse = {
	data?: MuxTranscriptionVocabulary | null;
};

/** Optional subtitle attachment settings. Omitting this object or its upload_to_mux disables caption upload; the dub's WebVTT download remains available when retrieval succeeds. */
export type MuxTranslateAudioCaptions = {
	/** Whether to attach the dub's translated WebVTT as a subtitle track. Defaults to false, independently of the audio upload_to_mux. Caption conflicts and other attachment failures omit caption_track_id without failing the completed dub. */
	upload_to_mux?: boolean | null;
	/** Name for the dubbed subtitle track. Defaults to {Language} (dub), e.g. Spanish (dub). Independent of the audio track_name. */
	track_name?: string | null;
	replace_existing_tracks?: MuxTranslateAudioCaptionsReplaceExistingTracks | null;
};

/** Subtitle conflict policy. Defaults to fail. Conflicts under this policy prevent subtitle attachment and omit caption_track_id without failing the dubbing job. replace_generated deletes only Mux-generated subtitles; uploaded tracks, including earlier Robots outputs, block it. replace_all deletes… */
export type MuxTranslateAudioCaptionsReplaceExistingTracks = string;

export type MuxTranslateAudioDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/translate-audio. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxTranslateAudioDirectiveBindingParameters | null;
};

/** Parameters for translate-audio, excluding engine-supplied asset_id and source track_id where applicable. */
export type MuxTranslateAudioDirectiveBindingParameters = {
	/** Name for the dubbed Mux audio track. Defaults to "{Language} (Auto-dubbed)", e.g. "Spanish (Auto-dubbed)". Mux requires audio track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string | null;
	/** Whether to automatically upload the translated audio track to the Mux asset. Defaults to true. Must be false for audio-only assets, clips, and assets created from live streams, because Mux cannot add audio tracks to them; the job then returns downloadable audio instead. To keep a clip's dub on… */
	upload_to_mux?: boolean | null;
	replace_existing_tracks?: MuxTranslateAudioReplaceExistingTracks | null;
	captions?: MuxTranslateAudioCaptions | null;
	/** BCP 47 language tag for the target audio (e.g. "es", "ur", "yue"). See [supported languages](https://www.mux.com/docs/guides/robots-supported-languages#translate-audio). Known ISO 639-3 aliases are accepted. Region and script subtags are retained on Mux tracks, but dubbing uses the base language. */
	output_language_code?: string | null;
};

export type MuxTranslateAudioJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxTranslateAudioJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxTranslateAudioJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxTranslateAudioJobOutputs = {
	/** Temporary pre-signed URL to download the dubbed audio with the FLAC output format. Expires 7 days after the job completes. */
	temporary_audio_url?: string | null;
	/** Temporary download URL for the dub's translated WebVTT, available independently of asset uploads when retrieval succeeds. Expires after 7 days. This is the dubbing translation, not a separate caption translation. */
	temporary_vtt_url?: string | null;
	/** Mux subtitle track ID when caption upload succeeded. Omitted when caption upload was not requested or failed. Mux has accepted the track, which may still be preparing. */
	caption_track_id?: string | null;
	replaced_caption_track_ids?: (MuxReplacedTrackIds & MuxJsonValue) | null;
	/** Mux audio track ID, present when upload_to_mux is true. */
	track_id?: string | null;
	replaced_track_ids?: MuxReplacedTrackIds | null;
};

export type MuxTranslateAudioJobParameters = {
	/** The Mux asset ID of the video to translate. */
	asset_id?: string | null;
	/** Name for the dubbed Mux audio track. Defaults to "{Language} (Auto-dubbed)", e.g. "Spanish (Auto-dubbed)". Mux requires audio track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string | null;
	/** Whether to automatically upload the translated audio track to the Mux asset. Defaults to true. Must be false for audio-only assets, clips, and assets created from live streams, because Mux cannot add audio tracks to them; the job then returns downloadable audio instead. To keep a clip's dub on… */
	upload_to_mux?: boolean | null;
	replace_existing_tracks?: MuxTranslateAudioReplaceExistingTracks | null;
	captions?: MuxTranslateAudioCaptions | null;
	/** BCP 47 language tag for the target audio (e.g. "es", "ur", "yue"). See [supported languages](https://www.mux.com/docs/guides/robots-supported-languages#translate-audio). Known ISO 639-3 aliases are accepted. Region and script subtags are retained on Mux tracks, but dubbing uses the base language. */
	output_language_code?: string | null;
};

export type MuxTranslateAudioJobResponse = {
	data?: MuxTranslateAudioJob | null;
};

/** What to do when the asset already has an audio track in the same language as, or with the same name as, the new dubbed track. Defaults to `fail`, which rejects the request before any dubbing is billed. `replace_all` deletes every such track first. Audio tracks are never auto-generated by Mux… */
export type MuxTranslateAudioReplaceExistingTracks = string;

export type MuxTranslateCaptionsDirectiveBinding = {
	/** Binding identifier, unique within the directive. Producer references point to this identifier. */
	reference_id?: string | null;
	/** Workflow identifier used by POST /robots/v1/jobs/translate-captions. */
	workflow?: string | null;
	/** Resource reference IDs that must become ready before dispatch. */
	inputs?: Array<string> | null;
	parameters?: MuxTranslateCaptionsDirectiveBindingParameters | null;
};

/** Parameters for translate-captions, excluding engine-supplied asset_id and source track_id where applicable. The engine selects the first eligible ready subtitle in asset track order, or the single ready legacy text transcript on an audio-only asset, whose language differs from… */
export type MuxTranslateCaptionsDirectiveBindingParameters = {
	/** Name for the translated Mux text track. Defaults to "{Language} (Auto-translated)", e.g. "Spanish (Auto-translated)". Mux requires text track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string | null;
	/** Whether to upload the translated VTT and attach it as a text track on the Mux asset. Defaults to true. */
	upload_to_mux?: boolean | null;
	never_translate?: MuxTranslateCaptionsNeverTranslateTerms | null;
	replace_existing_tracks?: MuxTranslateCaptionsReplaceExistingTracks | null;
	/** BCP 47 language code for the translated output (e.g. "es", "ja"). Unless replace_existing_tracks allows replacement, the asset must not already have a text track for this language. */
	output_language_code?: string | null;
};

export type MuxTranslateCaptionsJob = {
	/** Unique job identifier. */
	id?: string | null;
	/** Arbitrary string supplied at creation, returned as-is. */
	passthrough?: string | null;
	/** Number of Mux AI units consumed by this job. */
	units_consumed?: number | null;
	directive?: MuxJobDirectiveContext | null;
	/** Unix timestamp (seconds) when the job was created. */
	created_at?: number | null;
	/** Unix timestamp (seconds) of the job's last state transition (e.g. when it started processing or reached a terminal state). */
	updated_at?: number | null;
	workflow?: string | null;
	parameters?: MuxTranslateCaptionsJobParameters | null;
	status?: MuxJobStatus | null;
	/** Error details. Present when status is 'errored'. */
	errors?: Array<MuxJobError> | null;
	resources?: MuxResources | null;
	outputs?: (MuxTranslateCaptionsJobOutputs & MuxJsonValue) | null;
};

/** Workflow results. Present when status is completed. */
export type MuxTranslateCaptionsJobOutputs = {
	/** Temporary pre-signed URL to download the translated VTT file, including when upload_to_mux is false. Expires 7 days after the job completes. */
	temporary_vtt_url?: string | null;
	/** Present when never_translate terms were supplied. False when at least one term was not preserved verbatim in the translated captions. Preservation is best-effort: verified, not guaranteed. */
	never_translate_terms_preserved?: boolean | null;
	/** Mux text track ID of the newly created translated captions, distinct from the source parameters.track_id. Present when upload_to_mux is true. */
	track_id?: string | null;
	replaced_track_ids?: MuxReplacedTrackIds | null;
};

export type MuxTranslateCaptionsJobParameters = {
	/** The Mux asset ID of the video whose captions will be translated. */
	asset_id?: string | null;
	/** Mux text track ID of the source captions. Must identify a ready subtitle track, or the single ready legacy text transcript without subtitle metadata on an audio-only asset. A missing or unready source is rejected. */
	track_id?: string | null;
	/** Name for the translated Mux text track. Defaults to "{Language} (Auto-translated)", e.g. "Spanish (Auto-translated)". Mux requires text track names to be unique on an asset, and an existing track with this name is handled according to `replace_existing_tracks`. */
	track_name?: string | null;
	/** Whether to upload the translated VTT and attach it as a text track on the Mux asset. Defaults to true. */
	upload_to_mux?: boolean | null;
	never_translate?: MuxTranslateCaptionsNeverTranslateTerms | null;
	replace_existing_tracks?: MuxTranslateCaptionsReplaceExistingTracks | null;
	/** BCP 47 language code for the translated output (e.g. "es", "ja"). Unless replace_existing_tracks allows replacement, the asset must not already have a text track for this language. */
	output_language_code?: string | null;
};

export type MuxTranslateCaptionsJobResponse = {
	data?: MuxTranslateCaptionsJob | null;
};

/** Best-effort list of terms (brand names, proper nouns) to preserve verbatim in the translated captions. Does not guarantee exact output. Terms must not contain '<' or '>', invisible characters, or characters altered by Unicode normalization. */
export type MuxTranslateCaptionsNeverTranslateTerms = Array<string>;

/** What to do when the asset already has a text track in the same language as, or with the same name as, the translated track. Defaults to `fail`, which rejects the request before any translation is billed. `replace_all` deletes every such track first. `replace_generated` deletes only Mux Video… */
export type MuxTranslateCaptionsReplaceExistingTracks = string;

export type MuxUpdateAssetTrackResponse = {
	data?: MuxTrack | null;
};

export type MuxUpload = {
	/** Unique identifier for the Direct Upload. */
	id?: string | null;
	/** Max time in seconds for the signed upload URL to be valid. If a successful upload has not occurred before the timeout limit, the direct upload is marked `timed_out` */
	timeout?: number | null;
	status?: string | null;
	new_asset_settings?: MuxAssetOptions | null;
	/** Only set once the upload is in the `asset_created` state. */
	asset_id?: string | null;
	/** Only set if an error occurred during asset creation. */
	error?: {
		/** Label for the specific error */
		type?: string | null;
		/** Human readable error message */
		message?: string | null;
	} | null;
	/** If the upload URL will be used in a browser, you must specify the origin in order for the signed URL to have the correct CORS headers. */
	cors_origin?: string | null;
	/** The URL to upload the associated source media to. */
	url?: string | null;
	/** Indicates if this is a test Direct Upload, in which case the Asset that gets created will be a `test` Asset. */
	test?: boolean | null;
};

export type MuxUploadResponse = {
	data?: MuxUpload | null;
};

export type MuxUsageExport = {
	/** The calendar date this CSV covers, in `YYYY-MM-DD` format. */
	date?: string | null;
	/** Uncompressed size of the CSV file in bytes. May be `null` if the size is unavailable. */
	file_size?: number | null;
	/** A pre-signed URL to download the CSV. Valid until `download_url_expires_at`. */
	download_url?: string | null;
	/** Unix timestamp (seconds since epoch) at which `download_url` expires. */
	download_url_expires_at?: number | null;
};

export type MuxUsageExportsMeta = {
	/** Current page number (1-based). */
	page?: number | null;
	/** Total number of pages. */
	pages?: number | null;
	/** Maximum number of items per page. */
	limit?: number | null;
	/** Total number of available export files matching the query. */
	total?: number | null;
};

/** Rules that control what user agents are allowed to play your videos. Please see [Using User-Agent HTTP header for validation](https://docs.mux.com/guides/secure-video-playback#using-user-agent-http-header-for-validation) for more details on this feature. */
export type MuxUserAgentRestrictionSettings = {
	/** Whether or not to allow views without a `User-Agent` HTTP request header. */
	allow_no_user_agent?: boolean | null;
	/** Whether or not to allow high risk user agents. The high risk user agents are defined by Mux. */
	allow_high_risk_user_agent?: boolean | null;
};

export type MuxVideoView = {
	view_total_upscaling?: string | null;
	preroll_ad_asset_hostname?: string | null;
	player_source_domain?: string | null;
	region?: string | null;
	viewer_user_agent?: string | null;
	preroll_requested?: boolean | null;
	page_type?: string | null;
	startup_score?: string | null;
	view_seek_duration?: number | null;
	country_name?: string | null;
	player_source_height?: number | null;
	longitude?: string | null;
	buffering_count?: number | null;
	video_duration?: number | null;
	player_source_type?: string | null;
	city?: string | null;
	view_id?: string | null;
	platform_description?: string | null;
	video_startup_preroll_request_time?: number | null;
	viewer_device_name?: string | null;
	video_series?: string | null;
	viewer_application_name?: string | null;
	updated_at?: string | null;
	view_total_content_playback_time?: number | null;
	cdn?: string | null;
	player_instance_id?: string | null;
	video_language?: string | null;
	player_source_width?: number | null;
	player_error_message?: string | null;
	player_mux_plugin_version?: string | null;
	watched?: boolean | null;
	playback_score?: string | null;
	page_url?: string | null;
	metro?: string | null;
	view_max_request_latency?: number | null;
	requests_for_first_preroll?: number | null;
	view_total_downscaling?: string | null;
	latitude?: string | null;
	player_source_host_name?: string | null;
	inserted_at?: string | null;
	view_end?: string | null;
	mux_embed_version?: string | null;
	player_language?: string | null;
	page_load_time?: number | null;
	viewer_device_category?: string | null;
	video_startup_preroll_load_time?: number | null;
	player_version?: string | null;
	watch_time?: number | null;
	player_source_stream_type?: string | null;
	preroll_ad_tag_hostname?: string | null;
	viewer_device_manufacturer?: string | null;
	rebuffering_score?: string | null;
	experiment_name?: string | null;
	viewer_os_version?: string | null;
	player_preload?: boolean | null;
	buffering_duration?: number | null;
	player_view_count?: number | null;
	player_software?: string | null;
	player_load_time?: number | null;
	platform_summary?: string | null;
	video_encoding_variant?: string | null;
	player_width?: number | null;
	view_seek_count?: number | null;
	viewer_experience_score?: string | null;
	view_error_id?: number | null;
	video_variant_name?: string | null;
	preroll_played?: boolean | null;
	viewer_application_engine?: string | null;
	viewer_os_architecture?: string | null;
	player_error_code?: string | null;
	buffering_rate?: string | null;
	events?: Array<MuxVideoViewEvent> | null;
	player_name?: string | null;
	view_start?: string | null;
	view_average_request_throughput?: number | null;
	video_producer?: string | null;
	error_type_id?: number | null;
	mux_viewer_id?: string | null;
	video_id?: string | null;
	continent_code?: string | null;
	session_id?: string | null;
	exit_before_video_start?: boolean | null;
	video_content_type?: string | null;
	viewer_os_family?: string | null;
	player_poster?: string | null;
	view_average_request_latency?: number | null;
	video_variant_id?: string | null;
	player_source_duration?: number | null;
	player_source_url?: string | null;
	mux_api_version?: string | null;
	video_title?: string | null;
	id?: string | null;
	short_time?: string | null;
	rebuffer_percentage?: string | null;
	time_to_first_frame?: number | null;
	viewer_user_id?: string | null;
	video_stream_type?: string | null;
	player_startup_time?: number | null;
	viewer_application_version?: string | null;
	view_max_downscale_percentage?: string | null;
	view_max_upscale_percentage?: string | null;
	country_code?: string | null;
	used_fullscreen?: boolean | null;
	isp?: string | null;
	property_id?: number | null;
	player_autoplay?: boolean | null;
	player_height?: number | null;
	asn?: number | null;
	asn_name?: string | null;
	quality_score?: string | null;
	player_software_version?: string | null;
	player_mux_plugin_name?: string | null;
	sub_property_id?: string | null;
	player_remote_played?: boolean | null;
	view_max_playhead_position?: string | null;
	view_playing_time?: string | null;
	view_session_id?: string | null;
	viewer_connection_type?: string | null;
	viewer_device_model?: string | null;
	weighted_average_bitrate?: number | null;
	custom_1?: string | null;
	custom_2?: string | null;
	custom_3?: string | null;
	custom_4?: string | null;
	custom_5?: string | null;
	custom_6?: string | null;
	custom_7?: string | null;
	custom_8?: string | null;
	custom_9?: string | null;
	custom_10?: string | null;
	live_stream_latency?: number | null;
	asset_id?: string | null;
	environment_id?: string | null;
	live_stream_id?: string | null;
	mux_embed?: string | null;
	playback_id?: string | null;
	player_error_context?: string | null;
	view_drm_type?: string | null;
	view_dropped_frame_count?: number | null;
	view_has_ad?: boolean | null;
	video_startup_failure?: boolean | null;
	ad_attempt_count?: number | null;
	ad_break_count?: number | null;
	ad_break_error_count?: number | null;
	ad_break_error_percentage?: string | null;
	ad_error_count?: number | null;
	ad_error_percentage?: string | null;
	ad_impression_count?: number | null;
	ad_startup_error_count?: number | null;
	ad_startup_error_percentage?: string | null;
	ad_exit_before_start_count?: number | null;
	ad_exit_before_start_percentage?: string | null;
	rendition_change_count?: number | null;
	rendition_upshift_count?: number | null;
	rendition_downshift_count?: number | null;
	long_resume?: boolean | null;
	long_rebuffering?: boolean | null;
	playback_failure_error_type_id?: number | null;
	playback_business_exception_error_type_id?: number | null;
	video_startup_business_exception_error_type_id?: number | null;
	playback_failure?: boolean | null;
	ad_playback_failure_error_type_id?: number | null;
	view_content_startup_time?: number | null;
	ad_preroll_startup_time?: number | null;
	view_dropped?: boolean | null;
	client_application_name?: string | null;
	client_application_version?: string | null;
	video_affiliate?: string | null;
	viewer_plan?: string | null;
	viewer_plan_status?: string | null;
	viewer_plan_category?: string | null;
	view_drm_level?: string | null;
	video_brand?: string | null;
	used_pip?: boolean | null;
	time_shift_enabled?: boolean | null;
	used_captions?: boolean | null;
	video_codec?: string | null;
	audio_codec?: string | null;
	video_dynamic_range_type?: string | null;
	video_source_height_initial?: number | null;
	video_source_width_initial?: number | null;
	video_source_bitrate_initial?: number | null;
	video_codec_initial?: string | null;
	audio_codec_initial?: string | null;
	video_source_fps_initial?: number | null;
	video_dynamic_range_type_initial?: string | null;
	video_source_fps?: number | null;
	video_source_bitrate?: number | null;
	video_source_height?: number | null;
	video_source_width?: number | null;
	view_cdn_edge_pop?: string | null;
	view_cdn_origin?: string | null;
	video_creator_id?: string | null;
	video_cdn_trace?: Array<string> | null;
};

export type MuxVideoViewEvent = {
	viewer_time?: number | null;
	playback_time?: number | null;
	name?: string | null;
	event_time?: number | null;
	details?: Record<string, MuxJsonValue> | null;
};

export type MuxVideoViewResponse = {
	data?: MuxVideoView | null;
	timeframe?: Array<number> | null;
	total_row_count?: number | null;
};

export type MuxWebhook = {
	/** Unique identifier for the webhook. */
	id?: string | null;
	/** The URL where Mux sends webhook notifications. */
	address?: string | null;
	/** Whether Mux attempts to deliver notifications to this webhook. */
	enabled?: boolean | null;
	/** Time at which the webhook was created, as an ISO 8601 UTC datetime. */
	created_at?: string | null;
	/** Secret used to verify that webhook payloads were sent by Mux. **Note that this value is only returned once when creating a webhook.** */
	signing_secret?: string | null;
};

export type MuxWebhookResponse = {
	data?: MuxWebhook | null;
};

export type MuxWhoAmIResponse = {
	data?: {
		permissions?: Array<string> | null;
		organization_name?: string | null;
		organization_id?: string | null;
		environment_type?: string | null;
		environment_name?: string | null;
		environment_id?: string | null;
		access_token_name?: string | null;
	} | null;
};

/** The Robots workflow for this binding. */
export type MuxWorkflowName = string;

export type MuxOperationInputs = {
	'analyzeStructure.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxAnalyzeStructureJobParametersInput;
	};
	'analyzeStructure.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'annotations.create': {
		/** The annotation note content */
		note: string;
		/** Datetime when the annotation applies (Unix timestamp) */
		date: number;
		/** Customer-defined sub-property identifier */
		sub_property_id?: string;
	};
	'annotations.delete': {
		/** The annotation ID */
		ANNOTATION_ID: string;
	};
	'annotations.get': {
		/** The annotation ID */
		ANNOTATION_ID: string;
	};
	'annotations.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'annotations.update': {
		/** The annotation ID */
		ANNOTATION_ID: string;
		/** The annotation note content */
		note: string;
		/** Datetime when the annotation applies (Unix timestamp) */
		date: number;
		/** Customer-defined sub-property identifier */
		sub_property_id?: string;
	};
	'askQuestions.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxAskQuestionsJobParametersInput;
	};
	'askQuestions.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'assets.create': {
		/** Deprecated. Use `inputs` instead, which accepts an identical type. */
		input?: Array<MuxInputSettingsInput>;
		/** An array of objects that each describe an input file to be used to create the asset. As a shortcut, input can also be a string URL for a file when only one input file is used. See `input[].url` for requirements. */
		inputs: Array<MuxInputSettingsInput>;
		/** Deprecated. Use `playback_policies` instead, which accepts an identical type. */
		playback_policy?: Array<MuxPlaybackPolicyInput>;
		/** An array of playback policy names that you want applied to this asset and available through `playback_ids`. Options include: * `"public"` (anyone with the playback URL can stream the asset). * `"signed"` (an additional access token is required to play the asset). If no `playback_policies` are… */
		playback_policies?: Array<MuxPlaybackPolicyInput>;
		/** An array of playback policy objects that you want applied to this asset and available through `playback_ids`. `advanced_playback_policies` must be used instead of `playback_policies` when creating a DRM playback ID. */
		advanced_playback_policies?: Array<MuxCreatePlaybackIDRequestInput>;
		/** You can set this field to anything you want. It will be included in the asset details and related webhooks. If you're looking for more structured metadata, such as `title` or `external_id`, you can use the `meta` object instead. **Max: 255 characters**. */
		passthrough?: string;
		/** Deprecated. See the [Static Renditions API](https://www.mux.com/docs/guides/enable-static-mp4-renditions) for the updated API. Specify what level of support for mp4 playback. You may not enable both `mp4_support` and `static_renditions`. * The `capped-1080p` option produces a single MP4 file,… */
		mp4_support?:
			| 'none'
			| 'standard'
			| 'capped-1080p'
			| 'audio-only'
			| 'audio-only,capped-1080p';
		/** Normalize the audio track loudness level. This parameter is only applicable to on-demand (not live) assets. */
		normalize_audio?: boolean;
		/** Specify what level (if any) of support for master access. Master access can be enabled temporarily for your asset to be downloaded. See the [Download your videos guide](https://docs.mux.com/guides/enable-static-mp4-renditions) for more information. */
		master_access?: 'none' | 'temporary';
		/** Marks the asset as a test asset when the value is set to true. A Test asset can help evaluate the Mux Video APIs without incurring any cost. There is no limit on number of test assets created. Test asset are watermarked with the Mux logo, limited to 10 seconds, deleted after 24 hrs. */
		test?: boolean;
		/** Max resolution tier can be used to control the maximum `resolution_tier` your asset is encoded, stored, and streamed at. If not set, this defaults to `1080p`. */
		max_resolution_tier?: '1080p' | '1440p' | '2160p';
		/** This field is deprecated. Please use `video_quality` instead. The encoding tier informs the cost, quality, and available platform features for the asset. The default encoding tier for an account can be set in the Mux Dashboard. [See the video quality guide for more… */
		encoding_tier?: 'smart' | 'baseline' | 'premium';
		/** The video quality controls the cost, quality, and available platform features for the asset. The default video quality for an account can be set in the Mux Dashboard. This field replaces the deprecated `encoding_tier` value. [See the video quality guide for more… */
		video_quality?: 'basic' | 'plus' | 'premium';
		/** An array of static renditions to create for this asset. You may not enable both `static_renditions` and the deprecated `mp4_support`. */
		static_renditions?: Array<MuxCreateStaticRenditionRequestInput>;
		meta?: MuxAssetMetadataInput;
		/** If the created asset is a clip, this controls whether overlays are copied from the source asset. */
		copy_overlays?: boolean;
		/** An array of Mux Robots directives to apply to the asset. */
		directives?: Array<MuxAssetDirectiveInput>;
		/** Whether to perform shot detection on this asset. Shots are only generated for video assets and will not be generated for audio-only assets. */
		generate_shots?: boolean;
	};
	'assets.createPlaybackId': {
		/** The asset ID. */
		ASSET_ID: string;
		policy?: MuxPlaybackPolicyInput;
		/** The DRM configuration used by this playback ID. Must only be set when `policy` is set to `drm`. */
		drm_configuration_id?: string;
	};
	'assets.createStaticRendition': {
		/** The asset ID. */
		ASSET_ID: string;
		resolution:
			| 'highest'
			| 'audio-only'
			| '2160p'
			| '1440p'
			| '1080p'
			| '720p'
			| '540p'
			| '480p'
			| '360p'
			| '270p';
		/** Arbitrary user-supplied metadata set for the static rendition. Max 255 characters. */
		passthrough?: string;
	};
	'assets.createTrack': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The URL of the file that Mux should download and use. * For `audio` tracks, the URL is the location of the audio file for Mux to download, for example an M4A, WAV, or MP3 file. Mux supports most audio file formats and codecs, but for fastest processing, you should [use standard inputs wherever… */
		url: string;
		type: 'text' | 'audio';
		/** The type of text track. Required when `type` is `text`. Use `subtitles` for subtitles and closed captions, or `chapters` for a chapters track. */
		text_type?: 'subtitles' | 'chapters';
		/** The language code of this track. The value must be a valid BCP 47 specification compliant value. For example, en for English or en-US for the US version of English. */
		language_code: string;
		/** The name of the track containing a human-readable description. This value must be unique within each group of `text` or `audio` track types. The HLS manifest will associate the `text` or `audio` track with this value. For example, set the value to "English" for subtitles text track with… */
		name?: string;
		/** Indicates the track provides Subtitles for the Deaf or Hard-of-hearing (SDH). */
		closed_captions?: boolean;
		/** Arbitrary user-supplied metadata set for the track either when creating the asset or track. */
		passthrough?: string;
	};
	'assets.delete': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.deleteManyShots': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.deletePlaybackId': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The asset or live stream's playback ID. */
		PLAYBACK_ID: string;
	};
	'assets.deleteStaticRendition': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The static rendition ID. */
		STATIC_RENDITION_ID: string;
	};
	'assets.deleteThumbnailTime': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.deleteTrack': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The ID of the track for an asset. */
		TRACK_ID: string;
	};
	'assets.generateShots': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.generateTrackSubtitles': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The ID of the track for an asset. */
		TRACK_ID: string;
		/** Generate subtitle tracks using automatic speech recognition with this configuration. */
		generated_subtitles: Array<MuxAssetGeneratedSubtitleSettingsInput>;
	};
	'assets.get': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.getInputInfo': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.getPlaybackId': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The asset or live stream's playback ID. */
		PLAYBACK_ID: string;
	};
	'assets.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** This parameter is used to request pages beyond the first. You can find the cursor value in the `next_cursor` field of paginated responses. */
		cursor?: string;
		/** Filter response to return all the assets for this live stream only */
		live_stream_id?: string;
		/** Filter response to return an asset created from this direct upload only */
		upload_id?: string;
	};
	'assets.listShots': {
		/** The asset ID. */
		ASSET_ID: string;
	};
	'assets.update': {
		/** The asset ID. */
		ASSET_ID: string;
		/** You can set this field to anything you want. It will be included in the asset details and related webhooks. If you're looking for more structured metadata, such as `title` or `external_id` , you can use the `meta` object instead. **Max: 255 characters**. In order to clear this value, the field… */
		passthrough?: string;
		meta?: MuxAssetMetadataInput;
		/** The media time within the asset used when a thumbnail without an explicit time is requested. */
		thumbnail_time?: number;
	};
	'assets.updateMasterAccess': {
		/** The asset ID. */
		ASSET_ID: string;
		/** Add or remove access to the master version of the video. */
		master_access: 'temporary' | 'none';
	};
	'assets.updateTrack': {
		/** The asset ID. */
		ASSET_ID: string;
		/** The ID of the track for an asset. */
		TRACK_ID: string;
		/** The language code of this track. The value must be a valid BCP 47 specification compliant value. For example, en for English or en-US for the US version of English. */
		language_code?: string;
		/** The name of the track containing a human-readable description. This value must be unique within each group of `text` or `audio` track types. The HLS manifest will associate the `text` or `audio` track with this value. For example, set the value to "English" for subtitles text track with… */
		name?: string;
		/** Indicates the track provides Subtitles for the Deaf or Hard-of-hearing (SDH). */
		closed_captions?: boolean;
		/** Arbitrary user-supplied metadata set for the track either when creating the asset or track. */
		passthrough?: string;
	};
	'deliveryUsage.list': {
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Number of items to include in the response */
		limit?: number;
		/** Filter response to return delivery usage for this asset only. You cannot specify both the `asset_id` and `live_stream_id` parameters together. */
		asset_id?: string;
		/** Filter response to return delivery usage for assets for this live stream. You cannot specify both the `asset_id` and `live_stream_id` parameters together. */
		live_stream_id?: string;
		/** Time window to get delivery usage information. timeframe[0] indicates the start time, timeframe[1] indicates the end time in seconds since the Unix epoch. Default time window is 1 hour representing usage from 13th to 12th hour from when the request is made. */
		'timeframe[]'?: Array<string>;
	};
	'dimensions.list': Record<string, never>;
	'dimensions.listElements': {
		/** ID of the Dimension */
		DIMENSION_ID: string;
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Value to order the results by */
		order_by?: 'negative_impact' | 'value' | 'views' | 'field';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'dimensions.listValues': {
		/** ID of the Dimension */
		DIMENSION_ID: string;
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'directUploads.cancel': {
		/** ID of the Upload */
		UPLOAD_ID: string;
	};
	'directUploads.create': {
		/** Max time in seconds for the signed upload URL to be valid. If a successful upload has not occurred before the timeout limit, the direct upload is marked `timed_out` */
		timeout?: number;
		/** If the upload URL will be used in a browser, you must specify the origin in order for the signed URL to have the correct CORS headers. */
		cors_origin: string;
		new_asset_settings?: MuxAssetOptionsInput;
		/** Indicates if this is a test Direct Upload, in which case the Asset that gets created will be a `test` Asset. */
		test?: boolean;
	};
	'directUploads.get': {
		/** ID of the Upload */
		UPLOAD_ID: string;
	};
	'directUploads.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
	};
	'directives.create': {
		/** Human-readable directive name. */
		name: string;
		subject: MuxDirectiveSubjectInput;
		resources?: MuxDirectiveResourcesInput & MuxJsonValue;
		bindings: MuxDirectiveBindingsInput;
	};
	'directives.delete': {
		/** Directive ID returned by directive creation or listing (drv_...). */
		DIRECTIVE_ID: string;
	};
	'directives.get': {
		/** Directive ID returned by directive creation or listing (drv_...). */
		DIRECTIVE_ID: string;
	};
	'directives.getRun': {
		/** Directive ID returned by directive creation or listing (drv_...). */
		DIRECTIVE_ID: string;
		/** Run ID returned by directive run creation or listing (drvrun_...). */
		RUN_ID: string;
	};
	'directives.list': {
		/** Maximum number of results to return (default 25, max 100). */
		limit?: number;
		/** Page number, 1-indexed (default 1). */
		page?: number;
	};
	'directives.listRuns': {
		/** Directive ID returned by directive creation or listing (drv_...). */
		DIRECTIVE_ID: string;
		/** Maximum number of results to return (default 25, max 100). */
		limit?: number;
		/** Page number, 1-indexed (default 1). */
		page?: number;
	};
	'directives.run': {
		/** Directive ID returned by directive creation or listing (drv_...). */
		DIRECTIVE_ID: string;
		/** The bare Mux asset ID to run the directive against, as returned by the Mux Video API. */
		asset_id: string;
	};
	'drmConfigurations.get': {
		/** The DRM Configuration ID. */
		DRM_CONFIGURATION_ID: string;
	};
	'drmConfigurations.list': {
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Number of items to include in the response */
		limit?: number;
	};
	'editCaptions.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxEditCaptionsJobParametersInput;
	};
	'editCaptions.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'engagement.getHeatmapAsset': {
		/** ID of the Asset */
		ASSET_ID: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'engagement.getHeatmapPlaybackId': {
		/** A Playback ID for the asset. */
		PLAYBACK_ID: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'engagement.getHeatmapVideo': {
		/** ID of the Video, as provided in the `video_id` metadata field when configuring the player. */
		VIDEO_ID: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'engagement.getHotspotsAsset': {
		/** ID of the Asset */
		ASSET_ID: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Maximum number of hotspots to return. If omitted, all hotspots are returned. */
		limit?: number;
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'engagement.getHotspotsPlaybackId': {
		/** A Playback ID for the asset. */
		PLAYBACK_ID: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Maximum number of hotspots to return. If omitted, all hotspots are returned. */
		limit?: number;
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'engagement.getHotspotsVideo': {
		/** ID of the Video, as provided in the `video_id` metadata field when configuring the player. */
		VIDEO_ID: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Maximum number of hotspots to return. If omitted, all hotspots are returned. */
		limit?: number;
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'errors.list': {
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'exports.listViews': Record<string, never>;
	'findBestThumbnails.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxFindBestThumbnailsJobParametersInput;
	};
	'findBestThumbnails.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'findKeyMoments.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxFindKeyMomentsJobParametersInput;
	};
	'findKeyMoments.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'generateChapters.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxGenerateChaptersJobParametersInput;
	};
	'generateChapters.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'generateContextualText.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxGenerateContextualTextJobParametersInput;
	};
	'generateContextualText.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'generateEngagementInsights.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxGenerateEngagementInsightsJobParametersInput;
	};
	'generateEngagementInsights.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'generatePremiumCaptions.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxGeneratePremiumCaptionsJobParametersInput;
	};
	'generatePremiumCaptions.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'incidents.get': {
		/** ID of the Incident */
		INCIDENT_ID: string;
	};
	'incidents.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Value to order the results by */
		order_by?: 'negative_impact' | 'value' | 'views' | 'field';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Status to filter incidents by */
		status?: 'open' | 'closed' | 'expired';
		/** Severity to filter incidents by */
		severity?: 'warning' | 'alert';
	};
	'incidents.listRelated': {
		/** ID of the Incident */
		INCIDENT_ID: string;
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Value to order the results by */
		order_by?: 'negative_impact' | 'value' | 'views' | 'field';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'jobs.cancel': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'jobs.list': {
		/** Filter by workflow name */
		workflow?: MuxWorkflowNameInput & MuxJsonValue;
		/** Filter by job status */
		status?: MuxJobStatusInput & MuxJsonValue;
		/** Filter by Mux asset ID */
		asset_id?: string;
		/** Maximum number of jobs to return (default 25, max 100) */
		limit?: number;
		/** Page number (default 1) */
		page?: number;
	};
	'liveStreams.create': {
		/** Deprecated. Use `playback_policies` instead, which accepts an identical type. */
		playback_policy?: Array<MuxPlaybackPolicyInput>;
		/** An array of playback policy names that you want applied to this live stream and available through `playback_ids`. Options include: * `"public"` (anyone with the playback URL can stream the live stream). * `"signed"` (an additional access token is required to play the live stream). If no… */
		playback_policies?: Array<MuxPlaybackPolicyInput>;
		/** An array of playback policy objects that you want applied on this live stream and available through `playback_ids`. `advanced_playback_policies` must be used instead of `playback_policies` when creating a DRM playback ID. */
		advanced_playback_policies?: Array<MuxCreatePlaybackIDRequestInput>;
		new_asset_settings?: MuxAssetOptionsInput;
		/** When live streaming software disconnects from Mux, either intentionally or due to a drop in the network, the Reconnect Window is the time in seconds that Mux should wait for the streaming software to reconnect before considering the live stream finished and completing the recorded asset.… */
		reconnect_window?: number;
		/** By default, Standard Latency live streams do not have slate media inserted while waiting for live streaming software to reconnect to Mux. Setting this to true enables slate insertion on a Standard Latency stream. */
		use_slate_for_standard_latency?: boolean;
		/** The URL of the image file that Mux should download and use as slate media during interruptions of the live stream media. This file will be downloaded each time a new recorded asset is created from the live stream. If this is not set, the default slate media will be used. */
		reconnect_slate_url?: string;
		passthrough?: string;
		/** Force the live stream to only process the audio track when the value is set to true. Mux drops the video track if broadcasted. */
		audio_only?: boolean;
		/** Describe the embedded closed caption contents of the incoming live stream. */
		embedded_subtitles?: Array<MuxLiveStreamEmbeddedSubtitleRequestInput>;
		/** Configure the incoming live stream to include subtitles created with automatic speech recognition. Each Asset created from a live stream with `generated_subtitles` configured will automatically receive two text tracks. The first of these will have a `text_source` value of `generated_live`, and… */
		generated_subtitles?: Array<MuxLiveStreamGeneratedSubtitleRequestInput>;
		/** This field is deprecated. Please use `latency_mode` instead. Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Set this if you want lower latency for your live stream. Read more here:… */
		reduced_latency?: boolean;
		/** This field is deprecated. Please use `latency_mode` instead. Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Setting this option will enable compatibility with the LL-HLS specification for low-latency streaming. This typically has lower… */
		low_latency?: boolean;
		/** Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Set this as an alternative to setting low latency or reduced latency flags. */
		latency_mode?: 'low' | 'reduced' | 'standard';
		/** Marks the live stream as a test live stream when the value is set to true. A test live stream can help evaluate the Mux Video APIs without incurring any cost. There is no limit on number of test live streams created. Test live streams are watermarked with the Mux logo and limited to 5 minutes.… */
		test?: boolean;
		simulcast_targets?: Array<MuxCreateSimulcastTargetRequestInput>;
		max_continuous_duration?: MuxMaxContinuousDurationInput;
		meta?: MuxLiveStreamMetadataInput;
	};
	'liveStreams.createPlaybackId': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		policy?: MuxPlaybackPolicyInput;
		/** The DRM configuration used by this playback ID. Must only be set when `policy` is set to `drm`. */
		drm_configuration_id?: string;
	};
	'liveStreams.createSimulcastTarget': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** Arbitrary user-supplied metadata set by you when creating a simulcast target. */
		passthrough?: string;
		/** Stream Key represents a stream identifier on the third party live streaming service to send the parent live stream to. Only used for RTMP(s) simulcast destinations. */
		stream_key?: string;
		/** The RTMP(s) or SRT endpoint for a simulcast destination. * For RTMP(s) destinations, this should include the application name for the third party live streaming service, for example: `rtmp://live.example.com/app`. * For SRT destinations, this should be a fully formed SRT connection string, for… */
		url: string;
	};
	'liveStreams.delete': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.deleteManyNewAssetSettingsStaticRenditions': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.deletePlaybackId': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** The asset or live stream's playback ID. */
		PLAYBACK_ID: string;
	};
	'liveStreams.deleteSimulcastTarget': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** The ID of the simulcast target. */
		SIMULCAST_TARGET_ID: string;
	};
	'liveStreams.disable': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.enable': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.get': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.getPlaybackId': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** The asset or live stream's playback ID. */
		PLAYBACK_ID: string;
	};
	'liveStreams.getSimulcastTarget': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** The ID of the simulcast target. */
		SIMULCAST_TARGET_ID: string;
	};
	'liveStreams.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Filter response to return live stream for this stream key only */
		stream_key?: string;
		/** Filter response to return live streams with the specified status only */
		status?: MuxLiveStreamStatusInput;
	};
	'liveStreams.resetStreamKey': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.signalComplete': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
	};
	'liveStreams.update': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** Arbitrary user-supplied metadata set for the live stream. Max 255 characters. In order to clear this value, the field should be included with an empty-string value. */
		passthrough?: string;
		/** Latency is the time from when the streamer transmits a frame of video to when you see it in the player. Set this as an alternative to setting low latency or reduced latency flags. */
		latency_mode?: 'low' | 'reduced' | 'standard';
		/** When live streaming software disconnects from Mux, either intentionally or due to a drop in the network, the Reconnect Window is the time in seconds that Mux should wait for the streaming software to reconnect before considering the live stream finished and completing the recorded asset. If not… */
		reconnect_window?: number;
		/** By default, Standard Latency live streams do not have slate media inserted while waiting for live streaming software to reconnect to Mux. Setting this to true enables slate insertion on a Standard Latency stream. */
		use_slate_for_standard_latency?: boolean;
		/** The URL of the image file that Mux should download and use as slate media during interruptions of the live stream media. This file will be downloaded each time a new recorded asset is created from the live stream. Set this to a blank string to clear the value so that the default slate media will… */
		reconnect_slate_url?: string;
		max_continuous_duration?: MuxMaxContinuousDurationInput;
		new_asset_settings?: MuxUpdateLiveStreamNewAssetSettingsInput;
		meta?: MuxLiveStreamMetadataInput;
	};
	'liveStreams.updateEmbeddedSubtitles': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** Describe the embedded closed caption contents of the incoming live stream. */
		embedded_subtitles?: Array<MuxLiveStreamEmbeddedSubtitleRequestInput>;
	};
	'liveStreams.updateGeneratedSubtitles': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		/** Update automated speech recognition subtitle configuration for a live stream. At most one subtitle track is allowed. */
		generated_subtitles?: Array<MuxLiveStreamGeneratedSubtitleRequestInput>;
	};
	'liveStreams.updateNewAssetSettingsStaticRenditions': {
		/** The live stream ID */
		LIVE_STREAM_ID: string;
		static_renditions: Array<MuxCreateStaticRenditionRequestInput>;
	};
	'metrics.getTimeseriesData': {
		/** ID of the Metric */
		METRIC_ID:
			| 'aggregate_startup_time'
			| 'downscale_percentage'
			| 'exits_before_video_start'
			| 'live_stream_latency'
			| 'max_downscale_percentage'
			| 'max_request_latency'
			| 'max_upscale_percentage'
			| 'page_load_time'
			| 'playback_failure_percentage'
			| 'playback_success_score'
			| 'player_startup_time'
			| 'playing_time'
			| 'rebuffer_count'
			| 'rebuffer_duration'
			| 'rebuffer_frequency'
			| 'rebuffer_percentage'
			| 'request_latency'
			| 'request_throughput'
			| 'rebuffer_score'
			| 'requests_for_first_preroll'
			| 'seek_latency'
			| 'startup_time_score'
			| 'unique_viewers'
			| 'upscale_percentage'
			| 'video_quality_score'
			| 'video_startup_preroll_load_time'
			| 'video_startup_preroll_request_time'
			| 'video_startup_time'
			| 'viewer_experience_score'
			| 'views'
			| 'weighted_average_bitrate'
			| 'video_startup_failure_percentage'
			| 'ad_attempt_count'
			| 'ad_break_count'
			| 'ad_break_error_count'
			| 'ad_break_error_percentage'
			| 'ad_error_count'
			| 'ad_error_percentage'
			| 'ad_exit_before_start_count'
			| 'ad_exit_before_start_percentage'
			| 'ad_impression_count'
			| 'ad_startup_error_count'
			| 'ad_startup_error_percentage'
			| 'playback_business_exception_percentage'
			| 'video_startup_business_exception_percentage'
			| 'view_content_startup_time'
			| 'ad_preroll_startup_time'
			| 'view_dropped_percentage'
			| 'rendition_change_count'
			| 'rendition_upshift_count'
			| 'rendition_downshift_count';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Measurement for the provided metric. If omitted, the default for the metric will be used. The default measurement for each metric is: "sum" : `ad_attempt_count`, `ad_break_count`, `ad_break_error_count`, `ad_error_count`, `ad_impression_count`, `playing_time` "median" :… */
		measurement?: '95th' | 'median' | 'avg' | 'count' | 'sum';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Time granularity to group results by. If this value is omitted, a default granularity is chosen based on the timeframe. For timeframes of less than 90 minutes, the default granularity is `minute`. Between 90 minutes and 6 hours, the default granularity is `ten_minutes`. Between 6 hours and 15… */
		group_by?: 'minute' | 'ten_minutes' | 'hour' | 'day';
	};
	'metrics.listAllMetricValues': {
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Dimension the specified value belongs to */
		dimension?:
			| 'asn'
			| 'asset_id'
			| 'browser'
			| 'browser_version'
			| 'cdn'
			| 'continent_code'
			| 'country'
			| 'custom_1'
			| 'custom_2'
			| 'custom_3'
			| 'custom_4'
			| 'custom_5'
			| 'custom_6'
			| 'custom_7'
			| 'custom_8'
			| 'custom_9'
			| 'custom_10'
			| 'exit_before_video_start'
			| 'experiment_name'
			| 'live_stream_id'
			| 'operating_system'
			| 'operating_system_version'
			| 'page_type'
			| 'page_url'
			| 'playback_failure'
			| 'playback_business_exception'
			| 'playback_id'
			| 'player_autoplay'
			| 'player_error_code'
			| 'player_mux_plugin_name'
			| 'player_mux_plugin_version'
			| 'player_name'
			| 'player_preload'
			| 'player_remote_played'
			| 'player_software'
			| 'player_software_version'
			| 'player_version'
			| 'preroll_ad_asset_hostname'
			| 'preroll_ad_tag_hostname'
			| 'preroll_played'
			| 'preroll_requested'
			| 'region'
			| 'source_hostname'
			| 'source_type'
			| 'stream_type'
			| 'sub_property_id'
			| 'video_content_type'
			| 'video_encoding_variant'
			| 'video_id'
			| 'video_series'
			| 'video_startup_failure'
			| 'video_startup_business_exception'
			| 'video_title'
			| 'view_drm_type'
			| 'view_has_ad'
			| 'view_session_id'
			| 'viewer_connection_type'
			| 'viewer_device_category'
			| 'viewer_device_manufacturer'
			| 'viewer_device_model'
			| 'viewer_device_name'
			| 'viewer_user_id'
			| 'ad_playback_failure'
			| 'content_playback_failure'
			| 'view_dropped'
			| 'client_application_name'
			| 'client_application_version'
			| 'video_affiliate'
			| 'viewer_plan'
			| 'viewer_plan_status'
			| 'viewer_plan_category'
			| 'view_drm_level'
			| 'video_brand'
			| 'used_pip'
			| 'time_shift_enabled'
			| 'used_captions'
			| 'video_codec'
			| 'audio_codec'
			| 'video_dynamic_range_type'
			| 'view_cdn_edge_pop'
			| 'view_cdn_origin'
			| 'video_creator_id'
			| 'video_cdn_trace';
		/** Value to show all available metrics for */
		value?: string;
	};
	'metrics.listBreakdownValues': {
		/** ID of the Metric */
		METRIC_ID:
			| 'aggregate_startup_time'
			| 'downscale_percentage'
			| 'exits_before_video_start'
			| 'live_stream_latency'
			| 'max_downscale_percentage'
			| 'max_request_latency'
			| 'max_upscale_percentage'
			| 'page_load_time'
			| 'playback_failure_percentage'
			| 'playback_success_score'
			| 'player_startup_time'
			| 'playing_time'
			| 'rebuffer_count'
			| 'rebuffer_duration'
			| 'rebuffer_frequency'
			| 'rebuffer_percentage'
			| 'request_latency'
			| 'request_throughput'
			| 'rebuffer_score'
			| 'requests_for_first_preroll'
			| 'seek_latency'
			| 'startup_time_score'
			| 'unique_viewers'
			| 'upscale_percentage'
			| 'video_quality_score'
			| 'video_startup_preroll_load_time'
			| 'video_startup_preroll_request_time'
			| 'video_startup_time'
			| 'viewer_experience_score'
			| 'views'
			| 'weighted_average_bitrate'
			| 'video_startup_failure_percentage'
			| 'ad_attempt_count'
			| 'ad_break_count'
			| 'ad_break_error_count'
			| 'ad_break_error_percentage'
			| 'ad_error_count'
			| 'ad_error_percentage'
			| 'ad_exit_before_start_count'
			| 'ad_exit_before_start_percentage'
			| 'ad_impression_count'
			| 'ad_startup_error_count'
			| 'ad_startup_error_percentage'
			| 'playback_business_exception_percentage'
			| 'video_startup_business_exception_percentage'
			| 'view_content_startup_time'
			| 'ad_preroll_startup_time'
			| 'view_dropped_percentage'
			| 'rendition_change_count'
			| 'rendition_upshift_count'
			| 'rendition_downshift_count';
		/** Breakdown value to group the results by */
		group_by:
			| 'asn'
			| 'asset_id'
			| 'browser'
			| 'browser_version'
			| 'cdn'
			| 'continent_code'
			| 'country'
			| 'custom_1'
			| 'custom_2'
			| 'custom_3'
			| 'custom_4'
			| 'custom_5'
			| 'custom_6'
			| 'custom_7'
			| 'custom_8'
			| 'custom_9'
			| 'custom_10'
			| 'exit_before_video_start'
			| 'experiment_name'
			| 'live_stream_id'
			| 'operating_system'
			| 'operating_system_version'
			| 'page_type'
			| 'page_url'
			| 'playback_failure'
			| 'playback_business_exception'
			| 'playback_id'
			| 'player_autoplay'
			| 'player_error_code'
			| 'player_mux_plugin_name'
			| 'player_mux_plugin_version'
			| 'player_name'
			| 'player_preload'
			| 'player_remote_played'
			| 'player_software'
			| 'player_software_version'
			| 'player_version'
			| 'preroll_ad_asset_hostname'
			| 'preroll_ad_tag_hostname'
			| 'preroll_played'
			| 'preroll_requested'
			| 'region'
			| 'source_hostname'
			| 'source_type'
			| 'stream_type'
			| 'sub_property_id'
			| 'video_content_type'
			| 'video_encoding_variant'
			| 'video_id'
			| 'video_series'
			| 'video_startup_business_exception'
			| 'video_startup_failure'
			| 'video_title'
			| 'view_drm_type'
			| 'view_has_ad'
			| 'view_session_id'
			| 'viewer_connection_type'
			| 'viewer_device_category'
			| 'viewer_device_manufacturer'
			| 'viewer_device_model'
			| 'viewer_device_name'
			| 'viewer_user_id'
			| 'ad_playback_failure'
			| 'content_playback_failure'
			| 'view_dropped'
			| 'client_application_name'
			| 'client_application_version'
			| 'video_affiliate'
			| 'viewer_plan'
			| 'viewer_plan_status'
			| 'viewer_plan_category'
			| 'view_drm_level'
			| 'video_brand'
			| 'used_pip'
			| 'time_shift_enabled'
			| 'used_captions'
			| 'video_codec'
			| 'audio_codec'
			| 'video_dynamic_range_type'
			| 'view_cdn_edge_pop'
			| 'view_cdn_origin'
			| 'video_creator_id'
			| 'video_cdn_trace'
			| 'video_source_height_initial'
			| 'video_source_width_initial'
			| 'video_source_bitrate_initial'
			| 'video_codec_initial'
			| 'audio_codec_initial'
			| 'video_source_fps_initial'
			| 'video_dynamic_range_type_initial'
			| 'video_source_fps'
			| 'video_source_bitrate'
			| 'video_source_height'
			| 'video_source_width';
		/** Measurement for the provided metric. If omitted, the default for the metric will be used. The default measurement for each metric is: "sum" : `ad_attempt_count`, `ad_break_count`, `ad_break_error_count`, `ad_error_count`, `ad_impression_count`, `playing_time` "median" :… */
		measurement?: '95th' | 'median' | 'avg' | 'count' | 'sum';
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Value to order the results by */
		order_by?: 'negative_impact' | 'value' | 'views' | 'field';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'metrics.listInsights': {
		/** ID of the Metric */
		METRIC_ID:
			| 'aggregate_startup_time'
			| 'downscale_percentage'
			| 'exits_before_video_start'
			| 'live_stream_latency'
			| 'max_downscale_percentage'
			| 'max_request_latency'
			| 'max_upscale_percentage'
			| 'page_load_time'
			| 'playback_failure_percentage'
			| 'playback_success_score'
			| 'player_startup_time'
			| 'playing_time'
			| 'rebuffer_count'
			| 'rebuffer_duration'
			| 'rebuffer_frequency'
			| 'rebuffer_percentage'
			| 'request_latency'
			| 'request_throughput'
			| 'rebuffer_score'
			| 'requests_for_first_preroll'
			| 'seek_latency'
			| 'startup_time_score'
			| 'unique_viewers'
			| 'upscale_percentage'
			| 'video_quality_score'
			| 'video_startup_preroll_load_time'
			| 'video_startup_preroll_request_time'
			| 'video_startup_time'
			| 'viewer_experience_score'
			| 'views'
			| 'weighted_average_bitrate'
			| 'video_startup_failure_percentage'
			| 'ad_attempt_count'
			| 'ad_break_count'
			| 'ad_break_error_count'
			| 'ad_break_error_percentage'
			| 'ad_error_count'
			| 'ad_error_percentage'
			| 'ad_exit_before_start_count'
			| 'ad_exit_before_start_percentage'
			| 'ad_impression_count'
			| 'ad_startup_error_count'
			| 'ad_startup_error_percentage'
			| 'playback_business_exception_percentage'
			| 'video_startup_business_exception_percentage'
			| 'view_content_startup_time'
			| 'ad_preroll_startup_time'
			| 'view_dropped_percentage'
			| 'rendition_change_count'
			| 'rendition_upshift_count'
			| 'rendition_downshift_count';
		/** Measurement for the provided metric. If omitted, the default for the metric will be used. The default measurement for each metric is: "sum" : `ad_attempt_count`, `ad_break_count`, `ad_break_error_count`, `ad_error_count`, `ad_impression_count`, `playing_time` "median" :… */
		measurement?: '95th' | 'median' | 'avg' | 'count' | 'sum';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
	};
	'metrics.listOverallValues': {
		/** ID of the Metric */
		METRIC_ID:
			| 'aggregate_startup_time'
			| 'downscale_percentage'
			| 'exits_before_video_start'
			| 'live_stream_latency'
			| 'max_downscale_percentage'
			| 'max_request_latency'
			| 'max_upscale_percentage'
			| 'page_load_time'
			| 'playback_failure_percentage'
			| 'playback_success_score'
			| 'player_startup_time'
			| 'playing_time'
			| 'rebuffer_count'
			| 'rebuffer_duration'
			| 'rebuffer_frequency'
			| 'rebuffer_percentage'
			| 'request_latency'
			| 'request_throughput'
			| 'rebuffer_score'
			| 'requests_for_first_preroll'
			| 'seek_latency'
			| 'startup_time_score'
			| 'unique_viewers'
			| 'upscale_percentage'
			| 'video_quality_score'
			| 'video_startup_preroll_load_time'
			| 'video_startup_preroll_request_time'
			| 'video_startup_time'
			| 'viewer_experience_score'
			| 'views'
			| 'weighted_average_bitrate'
			| 'video_startup_failure_percentage'
			| 'ad_attempt_count'
			| 'ad_break_count'
			| 'ad_break_error_count'
			| 'ad_break_error_percentage'
			| 'ad_error_count'
			| 'ad_error_percentage'
			| 'ad_exit_before_start_count'
			| 'ad_exit_before_start_percentage'
			| 'ad_impression_count'
			| 'ad_startup_error_count'
			| 'ad_startup_error_percentage'
			| 'playback_business_exception_percentage'
			| 'video_startup_business_exception_percentage'
			| 'view_content_startup_time'
			| 'ad_preroll_startup_time'
			| 'view_dropped_percentage'
			| 'rendition_change_count'
			| 'rendition_upshift_count'
			| 'rendition_downshift_count';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Measurement for the provided metric. If omitted, the default for the metric will be used. The default measurement for each metric is: "sum" : `ad_attempt_count`, `ad_break_count`, `ad_break_error_count`, `ad_error_count`, `ad_impression_count`, `playing_time` "median" :… */
		measurement?: '95th' | 'median' | 'avg' | 'count' | 'sum';
	};
	'moderate.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxModerateJobParametersInput;
	};
	'moderate.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'monitoring.getBreakdown': {
		/** ID of the Monitoring Metric */
		MONITORING_METRIC_ID:
			| 'current-concurrent-viewers'
			| 'current-rebuffering-percentage'
			| 'exits-before-video-start'
			| 'playback-failure-percentage'
			| 'current-average-bitrate'
			| 'video-startup-failure-percentage';
		/** Dimension the specified value belongs to */
		dimension?:
			| 'asn'
			| 'cdn'
			| 'country'
			| 'operating_system'
			| 'player_name'
			| 'region'
			| 'stream_type'
			| 'sub_property_id'
			| 'video_series'
			| 'video_title'
			| 'view_has_ad';
		/** Timestamp to limit results by. This value must be provided as a unix timestamp. Defaults to the current unix timestamp. */
		timestamp?: number;
		/** Limit the results to rows that match conditions from provided key:value pairs. Must be provided as an array query string parameter. To exclude rows that match a certain condition, prepend a `!` character to the dimension. Possible filter names are the same as returned by the List Monitoring… */
		'filters[]'?: Array<string>;
		/** Value to order the results by */
		order_by?: 'negative_impact' | 'value' | 'views' | 'field';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'monitoring.listBreakdownTimeseries': {
		/** ID of the Monitoring Metric */
		MONITORING_METRIC_ID:
			| 'current-concurrent-viewers'
			| 'current-rebuffering-percentage'
			| 'exits-before-video-start'
			| 'playback-failure-percentage'
			| 'current-average-bitrate'
			| 'video-startup-failure-percentage';
		/** Dimension the specified value belongs to */
		dimension?:
			| 'asn'
			| 'cdn'
			| 'country'
			| 'operating_system'
			| 'player_name'
			| 'region'
			| 'stream_type'
			| 'sub_property_id'
			| 'video_series'
			| 'video_title'
			| 'view_has_ad';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). The default for this is the last 60 seconds of available data. Timeframes larger than 10 minutes are not allowed, and must be within the last 24 hours. */
		'timeframe[]'?: Array<string>;
		/** Limit the results to rows that match conditions from provided key:value pairs. Must be provided as an array query string parameter. To exclude rows that match a certain condition, prepend a `!` character to the dimension. Possible filter names are the same as returned by the List Monitoring… */
		'filters[]'?: Array<string>;
		/** Number of items to include in each timestamp's `value` list. The default is 10, and the maximum is 100. */
		limit?: number;
		/** Value to order the results by */
		order_by?: 'negative_impact' | 'value' | 'views' | 'field';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
	};
	'monitoring.listDimensions': Record<string, never>;
	'monitoring.listHistogramTimeseries': {
		/** ID of the Monitoring Histogram Metric */
		MONITORING_HISTOGRAM_METRIC_ID: 'video-startup-time';
		/** Limit the results to rows that match conditions from provided key:value pairs. Must be provided as an array query string parameter. To exclude rows that match a certain condition, prepend a `!` character to the dimension. Possible filter names are the same as returned by the List Monitoring… */
		'filters[]'?: Array<string>;
	};
	'monitoring.listMetrics': Record<string, never>;
	'monitoring.listTimeseries': {
		/** ID of the Monitoring Metric */
		MONITORING_METRIC_ID:
			| 'current-concurrent-viewers'
			| 'current-rebuffering-percentage'
			| 'exits-before-video-start'
			| 'playback-failure-percentage'
			| 'current-average-bitrate'
			| 'video-startup-failure-percentage';
		/** Limit the results to rows that match conditions from provided key:value pairs. Must be provided as an array query string parameter. To exclude rows that match a certain condition, prepend a `!` character to the dimension. Possible filter names are the same as returned by the List Monitoring… */
		'filters[]'?: Array<string>;
		/** Timestamp to use as the start of the timeseries data. This value must be provided as a unix timestamp. Defaults to 30 minutes ago. */
		timestamp?: number;
	};
	'playbackIds.resolve': {
		/** The asset or live stream's playback ID. */
		PLAYBACK_ID: string;
	};
	'playbackRestrictions.create': {
		referrer: MuxReferrerDomainRestrictionRequestInput;
		user_agent: MuxUserAgentRestrictionRequestInput;
	};
	'playbackRestrictions.delete': {
		/** ID of the Playback Restriction. */
		PLAYBACK_RESTRICTION_ID: string;
	};
	'playbackRestrictions.get': {
		/** ID of the Playback Restriction. */
		PLAYBACK_RESTRICTION_ID: string;
	};
	'playbackRestrictions.list': {
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Number of items to include in the response */
		limit?: number;
	};
	'playbackRestrictions.updateReferrerDomainRestriction': {
		/** ID of the Playback Restriction. */
		PLAYBACK_RESTRICTION_ID: string;
		/** List of domains allowed to play videos. Possible values are * `[]` Empty Array indicates deny video playback requests for all domains * `["*"]` A Single Wildcard `*` entry means allow video playback requests from any domain * `["*.example.com", "foo.com"]` A list of up to 10 domains or valid… */
		allowed_domains: Array<string>;
		/** A boolean to determine whether to allow or deny HTTP requests without `Referer` HTTP request header. Playback requests coming from non-web/native applications like iOS, Android or smart TVs will not have a `Referer` HTTP header. Set this value to `true` to allow these playback requests. */
		allow_no_referrer?: boolean;
	};
	'playbackRestrictions.updateUserAgentRestriction': {
		/** ID of the Playback Restriction. */
		PLAYBACK_RESTRICTION_ID: string;
		/** Whether or not to allow views without a `User-Agent` HTTP request header. */
		allow_no_user_agent: boolean;
		/** Whether or not to allow high risk user agents. The high risk user agents are defined by Mux. */
		allow_high_risk_user_agent: boolean;
	};
	'signingKeys.create': Record<string, never>;
	'signingKeys.delete': {
		/** The ID of the signing key. */
		SIGNING_KEY_ID: string;
	};
	'signingKeys.get': {
		/** The ID of the signing key. */
		SIGNING_KEY_ID: string;
	};
	'signingKeys.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
	};
	'subviewMetrics.listSubviewBreakdownTimeseries': {
		/** ID of the metric to compute over subviews. Additional metrics may be added over time. */
		METRIC_ID: 'playing_time';
		/** The subview type to query. */
		SUBVIEW_TYPE: 'rendition' | 'playback_mode';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. The set of filterable dimensions is distinct from the main Data API's dimensions, and depends on the subview type — see the List Subview Dimensions endpoint for the valid names. *… */
		'filters[]'?: Array<string>;
		/** Subview attributes to group the results by. Must be provided as an array query string parameter. Currently only supported for the `rendition` subview type, as any combination of the 6 enum values below. If omitted, defaults to grouping by every attribute available for the subview type. */
		'group_by[]'?: Array<
			| 'video_source_bitrate'
			| 'video_source_width'
			| 'video_source_height'
			| 'video_source_fps'
			| 'video_source_codec'
			| 'video_source_rendition_name'
		>;
		/** Time bucket size for the timeseries. */
		time_granularity?: 'hour' | 'day';
		/** Number of breakdown rows to include per selected dimension value. */
		breakdown_value_limit?: number;
	};
	'subviewMetrics.listSubviewBreakdownValues': {
		/** ID of the metric to compute over subviews. Additional metrics may be added over time. */
		METRIC_ID: 'playing_time';
		/** The subview type to query. */
		SUBVIEW_TYPE: 'rendition' | 'playback_mode';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. The set of filterable dimensions is distinct from the main Data API's dimensions, and depends on the subview type — see the List Subview Dimensions endpoint for the valid names. *… */
		'filters[]'?: Array<string>;
		/** Subview attributes to group the results by. Must be provided as an array query string parameter. Currently only supported for the `rendition` subview type, as any combination of the 6 enum values below. If omitted, defaults to grouping by every attribute available for the subview type. */
		'group_by[]'?: Array<
			| 'video_source_bitrate'
			| 'video_source_width'
			| 'video_source_height'
			| 'video_source_fps'
			| 'video_source_codec'
			| 'video_source_rendition_name'
		>;
		/** Number of breakdown rows to include in the response. */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
	};
	'subviewMetrics.listSubviewComparisonValues': {
		/** ID of the metric to compute over subviews. Additional metrics may be added over time. */
		METRIC_ID: 'playing_time';
		/** The subview type to query. */
		SUBVIEW_TYPE: 'rendition' | 'playback_mode';
		/** Name of the dimension to compare across. See the List Subview Dimensions endpoint for the valid values for a given subview type. */
		dimension: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. The set of filterable dimensions is distinct from the main Data API's dimensions, and depends on the subview type — see the List Subview Dimensions endpoint for the valid names. *… */
		'filters[]'?: Array<string>;
		/** The dimension values to compare, up to 4. Must be provided as an array query string parameter. Use `__empty__` to select subviews where the dimension has no value. Example: `values[]=US&values[]=FR` */
		'values[]': Array<string>;
		/** Subview attributes to group the results by. Must be provided as an array query string parameter. Currently only supported for the `rendition` subview type, as any combination of the 6 enum values below. If omitted, defaults to grouping by every attribute available for the subview type. */
		'group_by[]'?: Array<
			| 'video_source_bitrate'
			| 'video_source_width'
			| 'video_source_height'
			| 'video_source_fps'
			| 'video_source_codec'
			| 'video_source_rendition_name'
		>;
		/** Number of breakdown rows to include per selected dimension value. */
		breakdown_value_limit?: number;
	};
	'subviewMetrics.listSubviewDimensionValues': {
		/** The subview type to query. */
		SUBVIEW_TYPE: 'rendition' | 'playback_mode';
		/** Name of the dimension. See the List Subview Dimensions endpoint for the valid values for a given subview type. */
		DIMENSION_NAME: string;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. The set of filterable dimensions is distinct from the main Data API's dimensions, and depends on the subview type — see the List Subview Dimensions endpoint for the valid names. *… */
		'filters[]'?: Array<string>;
		/** Number of items to include in the response. */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Value to order the results by. */
		order_by?: 'playing_time' | 'value';
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Only return dimension values containing this substring. */
		query?: string;
	};
	'subviewMetrics.listSubviewDimensions': {
		/** The subview type to query. */
		SUBVIEW_TYPE: 'rendition' | 'playback_mode';
	};
	'subviewMetrics.listSubviewOverallValues': {
		/** ID of the metric to compute over subviews. Additional metrics may be added over time. */
		METRIC_ID: 'playing_time';
		/** The subview type to query. */
		SUBVIEW_TYPE: 'rendition' | 'playback_mode';
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. The set of filterable dimensions is distinct from the main Data API's dimensions, and depends on the subview type — see the List Subview Dimensions endpoint for the valid names. *… */
		'filters[]'?: Array<string>;
	};
	'summarize.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxSummarizeJobParametersInput;
	};
	'summarize.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'transcriptionVocabularies.create': {
		/** The user-supplied name of the Transcription Vocabulary. */
		name?: string;
		/** Phrases, individual words, or proper names to include in the Transcription Vocabulary. When the Transcription Vocabulary is attached to a live stream's `generated_subtitles`, the probability of successful speech recognition for these words or phrases is boosted. */
		phrases: Array<MuxTranscriptionVocabularyPhraseInput>;
		/** Arbitrary user-supplied metadata set for the Transcription Vocabulary. Max 255 characters. */
		passthrough?: string;
	};
	'transcriptionVocabularies.delete': {
		/** The ID of the Transcription Vocabulary. */
		TRANSCRIPTION_VOCABULARY_ID: string;
	};
	'transcriptionVocabularies.get': {
		/** The ID of the Transcription Vocabulary. */
		TRANSCRIPTION_VOCABULARY_ID: string;
	};
	'transcriptionVocabularies.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
	};
	'transcriptionVocabularies.update': {
		/** The ID of the Transcription Vocabulary. */
		TRANSCRIPTION_VOCABULARY_ID: string;
		/** The user-supplied name of the Transcription Vocabulary. */
		name?: string;
		/** Phrases, individual words, or proper names to include in the Transcription Vocabulary. When the Transcription Vocabulary is attached to a live stream's `generated_subtitles`, the probability of successful speech recognition for these words or phrases is boosted. */
		phrases: Array<MuxTranscriptionVocabularyPhraseInput>;
		/** Arbitrary user-supplied metadata set for the Transcription Vocabulary. Max 255 characters. */
		passthrough?: string;
	};
	'translateAudio.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxTranslateAudioJobParametersInput;
	};
	'translateAudio.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'translateCaptions.createJob': {
		/** Arbitrary string stored with the job and returned in responses. Useful for correlating jobs with your own systems. */
		passthrough?: string;
		parameters: MuxTranslateCaptionsJobParametersInput;
	};
	'translateCaptions.getJob': {
		/** Robots job ID returned by job creation or listing (rjob_...). */
		JOB_ID: string;
	};
	'usageExports.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
		/** Lifetime in seconds for the pre-signed download URL. */
		download_url_ttl?: number;
	};
	'utilities.getWhoami': Record<string, never>;
	'videoViews.get': {
		/** ID of the Video View */
		VIDEO_VIEW_ID: string;
	};
	'videoViews.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
		/** Viewer ID to filter results by. This value may be provided by the integration, or may be created by Mux. */
		viewer_id?: string;
		/** Filter video views by the provided error ID (as returned in the error_type_id field in the list video views endpoint). If you provide any as the error ID, this will filter the results to those with any error. */
		error_id?: number;
		/** Sort order. */
		order_direction?: 'asc' | 'desc';
		/** Filter results using key:value pairs. Must be provided as an array query string parameter. **Basic filtering:** * `filters[]=dimension:value` - Include rows where dimension equals value * `filters[]=!dimension:value` - Exclude rows where dimension equals value **For trace dimensions (like… */
		'filters[]'?: Array<string>;
		/** Limit the results to rows that match inequality conditions from provided metric comparison clauses. Must be provided as an array query string parameter. Possible filterable metrics are the same as the set of metric ids, with the exceptions of `exits_before_video_start`, `unique_viewers`,… */
		'metric_filters[]'?: Array<string>;
		/** Timeframe window to limit results by. Must be provided as an array query string parameter (e.g. timeframe[]=). Accepted formats are... * array of epoch timestamps e.g. `timeframe[]=1498867200&timeframe[]=1498953600` * duration string e.g. `timeframe[]=24:hours or timeframe[]=7:days` */
		'timeframe[]'?: Array<string>;
	};
	'webhooks.create': {
		/** The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks. */
		address: string;
	};
	'webhooks.delete': {
		/** The ID of the webhook. */
		WEBHOOK_ID: string;
	};
	'webhooks.get': {
		/** The ID of the webhook. */
		WEBHOOK_ID: string;
	};
	'webhooks.list': {
		/** Number of items to include in the response */
		limit?: number;
		/** Offset by this many pages, of the size of `limit` */
		page?: number;
	};
	'webhooks.update': {
		/** The ID of the webhook. */
		WEBHOOK_ID: string;
		/** The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks. */
		address?: string;
		/** Whether Mux attempts to deliver notifications to this webhook. */
		enabled?: boolean;
	};
};

export type MuxOperationOutputs = {
	'analyzeStructure.createJob': MuxAnalyzeStructureJobResponse;
	'analyzeStructure.getJob': MuxAnalyzeStructureJobResponse;
	'annotations.create': MuxAnnotationResponse;
	'annotations.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'annotations.get': MuxAnnotationResponse;
	'annotations.list': MuxListAnnotationsResponse;
	'annotations.update': MuxAnnotationResponse;
	'askQuestions.createJob': MuxAskQuestionsJobResponse;
	'askQuestions.getJob': MuxAskQuestionsJobResponse;
	'assets.create': MuxAssetResponse;
	'assets.createPlaybackId': MuxCreatePlaybackIDResponse;
	'assets.createStaticRendition': MuxCreateStaticRenditionResponse;
	'assets.createTrack': MuxCreateTrackResponse;
	'assets.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'assets.deleteManyShots': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'assets.deletePlaybackId': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'assets.deleteStaticRendition': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'assets.deleteThumbnailTime': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'assets.deleteTrack': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'assets.generateShots': MuxGenerateAssetShotsResponse;
	'assets.generateTrackSubtitles': MuxGenerateTrackSubtitlesResponse;
	'assets.get': MuxAssetResponse;
	'assets.getInputInfo': MuxGetAssetInputInfoResponse;
	'assets.getPlaybackId': MuxGetAssetPlaybackIDResponse;
	'assets.list': MuxListAssetsResponse;
	'assets.listShots': MuxGetAssetShotsResponse;
	'assets.update': MuxAssetResponse;
	'assets.updateMasterAccess': MuxAssetResponse;
	'assets.updateTrack': MuxUpdateAssetTrackResponse;
	'deliveryUsage.list': MuxListDeliveryUsageResponse;
	'dimensions.list': MuxListDimensionsResponse;
	'dimensions.listElements': MuxListDimensionValuesResponse;
	'dimensions.listValues': MuxListDimensionValuesResponse;
	'directUploads.cancel': MuxUploadResponse;
	'directUploads.create': MuxUploadResponse;
	'directUploads.get': MuxUploadResponse;
	'directUploads.list': MuxListUploadsResponse;
	'directives.create': MuxDirectiveResponse;
	'directives.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'directives.get': MuxDirectiveResponse;
	'directives.getRun': MuxDirectiveRunResponse;
	'directives.list': MuxDirectiveListResponse;
	'directives.listRuns': MuxDirectiveRunListResponse;
	'directives.run': MuxDirectiveRunResponse;
	'drmConfigurations.get': MuxDRMConfigurationResponse;
	'drmConfigurations.list': MuxListDRMConfigurationsResponse;
	'editCaptions.createJob': MuxEditCaptionsJobResponse;
	'editCaptions.getJob': MuxEditCaptionsJobResponse;
	'engagement.getHeatmapAsset': MuxGetEngagementHeatmapResponse;
	'engagement.getHeatmapPlaybackId': MuxGetEngagementHeatmapResponse;
	'engagement.getHeatmapVideo': MuxGetEngagementHeatmapResponse;
	'engagement.getHotspotsAsset': MuxGetEngagementHotspotsResponse;
	'engagement.getHotspotsPlaybackId': MuxGetEngagementHotspotsResponse;
	'engagement.getHotspotsVideo': MuxGetEngagementHotspotsResponse;
	'errors.list': MuxListErrorsResponse;
	'exports.listViews': MuxListVideoViewExportsResponse;
	'findBestThumbnails.createJob': MuxFindBestThumbnailsJobResponse;
	'findBestThumbnails.getJob': MuxFindBestThumbnailsJobResponse;
	'findKeyMoments.createJob': MuxFindKeyMomentsJobResponse;
	'findKeyMoments.getJob': MuxFindKeyMomentsJobResponse;
	'generateChapters.createJob': MuxGenerateChaptersJobResponse;
	'generateChapters.getJob': MuxGenerateChaptersJobResponse;
	'generateContextualText.createJob': MuxGenerateContextualTextJobResponse;
	'generateContextualText.getJob': MuxGenerateContextualTextJobResponse;
	'generateEngagementInsights.createJob': MuxGenerateEngagementInsightsJobResponse;
	'generateEngagementInsights.getJob': MuxGenerateEngagementInsightsJobResponse;
	'generatePremiumCaptions.createJob': MuxGeneratePremiumCaptionsJobResponse;
	'generatePremiumCaptions.getJob': MuxGeneratePremiumCaptionsJobResponse;
	'incidents.get': MuxIncidentResponse;
	'incidents.list': MuxListIncidentsResponse;
	'incidents.listRelated': MuxListRelatedIncidentsResponse;
	'jobs.cancel': MuxCancelJobResponse;
	'jobs.list': MuxListJobsResponse;
	'liveStreams.create': MuxLiveStreamResponse;
	'liveStreams.createPlaybackId': MuxCreatePlaybackIDResponse;
	'liveStreams.createSimulcastTarget': MuxSimulcastTargetResponse;
	'liveStreams.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'liveStreams.deleteManyNewAssetSettingsStaticRenditions': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'liveStreams.deletePlaybackId': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'liveStreams.deleteSimulcastTarget': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'liveStreams.disable': MuxDisableLiveStreamResponse;
	'liveStreams.enable': MuxEnableLiveStreamResponse;
	'liveStreams.get': MuxLiveStreamResponse;
	'liveStreams.getPlaybackId': MuxGetLiveStreamPlaybackIDResponse;
	'liveStreams.getSimulcastTarget': MuxSimulcastTargetResponse;
	'liveStreams.list': MuxListLiveStreamsResponse;
	'liveStreams.resetStreamKey': MuxLiveStreamResponse;
	'liveStreams.signalComplete': MuxSignalLiveStreamCompleteResponse;
	'liveStreams.update': MuxLiveStreamResponse;
	'liveStreams.updateEmbeddedSubtitles': MuxLiveStreamResponse;
	'liveStreams.updateGeneratedSubtitles': MuxLiveStreamResponse;
	'liveStreams.updateNewAssetSettingsStaticRenditions': MuxLiveStreamResponse;
	'metrics.getTimeseriesData': MuxGetMetricTimeseriesDataResponse;
	'metrics.listAllMetricValues': MuxListAllMetricValuesResponse;
	'metrics.listBreakdownValues': MuxListBreakdownValuesResponse;
	'metrics.listInsights': MuxListInsightsResponse;
	'metrics.listOverallValues': MuxGetOverallValuesResponse;
	'moderate.createJob': MuxModerateJobResponse;
	'moderate.getJob': MuxModerateJobResponse;
	'monitoring.getBreakdown': MuxGetMonitoringBreakdownResponse;
	'monitoring.listBreakdownTimeseries': MuxGetMonitoringBreakdownTimeseriesResponse;
	'monitoring.listDimensions': MuxListMonitoringDimensionsResponse;
	'monitoring.listHistogramTimeseries': MuxGetMonitoringHistogramTimeseriesResponse;
	'monitoring.listMetrics': MuxListMonitoringMetricsResponse;
	'monitoring.listTimeseries': MuxGetMonitoringTimeseriesResponse;
	'playbackIds.resolve': MuxGetAssetOrLiveStreamIdResponse;
	'playbackRestrictions.create': MuxPlaybackRestrictionResponse;
	'playbackRestrictions.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'playbackRestrictions.get': MuxPlaybackRestrictionResponse;
	'playbackRestrictions.list': MuxListPlaybackRestrictionsResponse;
	'playbackRestrictions.updateReferrerDomainRestriction': MuxPlaybackRestrictionResponse;
	'playbackRestrictions.updateUserAgentRestriction': MuxPlaybackRestrictionResponse;
	'signingKeys.create': MuxSigningKeyResponse;
	'signingKeys.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'signingKeys.get': MuxSigningKeyResponse;
	'signingKeys.list': MuxListSigningKeysResponse;
	'subviewMetrics.listSubviewBreakdownTimeseries': MuxGetSubviewBreakdownTimeseriesResponse;
	'subviewMetrics.listSubviewBreakdownValues': MuxListSubviewBreakdownValuesResponse;
	'subviewMetrics.listSubviewComparisonValues': MuxListSubviewComparisonValuesResponse;
	'subviewMetrics.listSubviewDimensionValues': MuxListSubviewDimensionValuesResponse;
	'subviewMetrics.listSubviewDimensions': MuxListSubviewDimensionsResponse;
	'subviewMetrics.listSubviewOverallValues': MuxGetSubviewOverallValuesResponse;
	'summarize.createJob': MuxSummarizeJobResponse;
	'summarize.getJob': MuxSummarizeJobResponse;
	'transcriptionVocabularies.create': MuxTranscriptionVocabularyResponse;
	'transcriptionVocabularies.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'transcriptionVocabularies.get': MuxTranscriptionVocabularyResponse;
	'transcriptionVocabularies.list': MuxListTranscriptionVocabulariesResponse;
	'transcriptionVocabularies.update': MuxTranscriptionVocabularyResponse;
	'translateAudio.createJob': MuxTranslateAudioJobResponse;
	'translateAudio.getJob': MuxTranslateAudioJobResponse;
	'translateCaptions.createJob': MuxTranslateCaptionsJobResponse;
	'translateCaptions.getJob': MuxTranslateCaptionsJobResponse;
	'usageExports.list': MuxListUsageExportsResponse;
	'utilities.getWhoami': MuxWhoAmIResponse;
	'videoViews.get': MuxVideoViewResponse;
	'videoViews.list': MuxListVideoViewsResponse;
	'webhooks.create': MuxWebhookResponse;
	'webhooks.delete': {
		/** Mux accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': MuxWebhookResponse;
	'webhooks.list': MuxListWebhooksResponse;
	'webhooks.update': MuxWebhookResponse;
};
