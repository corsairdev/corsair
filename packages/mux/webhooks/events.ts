// Event types from Mux's webhook specification.
export const muxEventTypes = {
	videoAssetCreated: 'video.asset.created',
	videoAssetReady: 'video.asset.ready',
	videoAssetErrored: 'video.asset.errored',
	videoAssetUpdated: 'video.asset.updated',
	videoAssetDeleted: 'video.asset.deleted',
	videoAssetLiveStreamCompleted: 'video.asset.live_stream_completed',
	videoAssetStaticRenditionsReady: 'video.asset.static_renditions.ready',
	videoAssetStaticRenditionsPreparing:
		'video.asset.static_renditions.preparing',
	videoAssetStaticRenditionsDeleted: 'video.asset.static_renditions.deleted',
	videoAssetStaticRenditionsErrored: 'video.asset.static_renditions.errored',
	videoAssetMasterReady: 'video.asset.master.ready',
	videoAssetMasterPreparing: 'video.asset.master.preparing',
	videoAssetMasterDeleted: 'video.asset.master.deleted',
	videoAssetMasterErrored: 'video.asset.master.errored',
	videoAssetTrackCreated: 'video.asset.track.created',
	videoAssetTrackReady: 'video.asset.track.ready',
	videoAssetTrackErrored: 'video.asset.track.errored',
	videoAssetTrackSkipped: 'video.asset.track.skipped',
	videoAssetTrackDeleted: 'video.asset.track.deleted',
	videoAssetShotsCreated: 'video.asset.shots.created',
	videoAssetShotsReady: 'video.asset.shots.ready',
	videoAssetShotsSkipped: 'video.asset.shots.skipped',
	videoAssetShotsErrored: 'video.asset.shots.errored',
	videoAssetShotsDeleted: 'video.asset.shots.deleted',
	videoAssetStaticRenditionCreated: 'video.asset.static_rendition.created',
	videoAssetStaticRenditionReady: 'video.asset.static_rendition.ready',
	videoAssetStaticRenditionErrored: 'video.asset.static_rendition.errored',
	videoAssetStaticRenditionDeleted: 'video.asset.static_rendition.deleted',
	videoAssetStaticRenditionSkipped: 'video.asset.static_rendition.skipped',
	videoAssetWarning: 'video.asset.warning',
	videoAssetNonStandardInputDetected: 'video.asset.non_standard_input_detected',
	videoUploadAssetCreated: 'video.upload.asset_created',
	videoUploadCancelled: 'video.upload.cancelled',
	videoUploadCreated: 'video.upload.created',
	videoUploadErrored: 'video.upload.errored',
	videoLiveStreamCreated: 'video.live_stream.created',
	videoLiveStreamConnected: 'video.live_stream.connected',
	videoLiveStreamRecording: 'video.live_stream.recording',
	videoLiveStreamActive: 'video.live_stream.active',
	videoLiveStreamDisconnected: 'video.live_stream.disconnected',
	videoLiveStreamIdle: 'video.live_stream.idle',
	videoLiveStreamUpdated: 'video.live_stream.updated',
	videoLiveStreamEnabled: 'video.live_stream.enabled',
	videoLiveStreamDisabled: 'video.live_stream.disabled',
	videoLiveStreamDeleted: 'video.live_stream.deleted',
	videoLiveStreamWarning: 'video.live_stream.warning',
	videoLiveStreamSimulcastTargetCreated:
		'video.live_stream.simulcast_target.created',
	videoLiveStreamSimulcastTargetIdle: 'video.live_stream.simulcast_target.idle',
	videoLiveStreamSimulcastTargetStarting:
		'video.live_stream.simulcast_target.starting',
	videoLiveStreamSimulcastTargetBroadcasting:
		'video.live_stream.simulcast_target.broadcasting',
	videoLiveStreamSimulcastTargetErrored:
		'video.live_stream.simulcast_target.errored',
	videoLiveStreamSimulcastTargetDeleted:
		'video.live_stream.simulcast_target.deleted',
	videoLiveStreamSimulcastTargetUpdated:
		'video.live_stream.simulcast_target.updated',
	videoDeliveryHighTraffic: 'video.delivery.high_traffic',
	robotsDirectiveRunCompleted: 'robots.directive_run.completed',
	robotsDirectiveRunCreated: 'robots.directive_run.created',
	robotsDirectiveRunErrored: 'robots.directive_run.errored',
	robotsDirectiveRunPartial: 'robots.directive_run.partial',
	robotsJobAnalyzeStructureCancelled: 'robots.job.analyze_structure.cancelled',
	robotsJobAnalyzeStructureCompleted: 'robots.job.analyze_structure.completed',
	robotsJobAnalyzeStructureErrored: 'robots.job.analyze_structure.errored',
	robotsJobAnalyzeStructurePending: 'robots.job.analyze_structure.pending',
	robotsJobAnalyzeStructureProcessing:
		'robots.job.analyze_structure.processing',
	robotsJobAskQuestionsCancelled: 'robots.job.ask_questions.cancelled',
	robotsJobAskQuestionsCompleted: 'robots.job.ask_questions.completed',
	robotsJobAskQuestionsErrored: 'robots.job.ask_questions.errored',
	robotsJobAskQuestionsPending: 'robots.job.ask_questions.pending',
	robotsJobAskQuestionsProcessing: 'robots.job.ask_questions.processing',
	robotsJobEditCaptionsCancelled: 'robots.job.edit_captions.cancelled',
	robotsJobEditCaptionsCompleted: 'robots.job.edit_captions.completed',
	robotsJobEditCaptionsErrored: 'robots.job.edit_captions.errored',
	robotsJobEditCaptionsPending: 'robots.job.edit_captions.pending',
	robotsJobEditCaptionsProcessing: 'robots.job.edit_captions.processing',
	robotsJobFindBestThumbnailsCancelled:
		'robots.job.find_best_thumbnails.cancelled',
	robotsJobFindBestThumbnailsCompleted:
		'robots.job.find_best_thumbnails.completed',
	robotsJobFindBestThumbnailsErrored: 'robots.job.find_best_thumbnails.errored',
	robotsJobFindBestThumbnailsPending: 'robots.job.find_best_thumbnails.pending',
	robotsJobFindBestThumbnailsProcessing:
		'robots.job.find_best_thumbnails.processing',
	robotsJobFindKeyMomentsCancelled: 'robots.job.find_key_moments.cancelled',
	robotsJobFindKeyMomentsCompleted: 'robots.job.find_key_moments.completed',
	robotsJobFindKeyMomentsErrored: 'robots.job.find_key_moments.errored',
	robotsJobFindKeyMomentsPending: 'robots.job.find_key_moments.pending',
	robotsJobFindKeyMomentsProcessing: 'robots.job.find_key_moments.processing',
	robotsJobFindScenesCancelled: 'robots.job.find_scenes.cancelled',
	robotsJobFindScenesCompleted: 'robots.job.find_scenes.completed',
	robotsJobFindScenesErrored: 'robots.job.find_scenes.errored',
	robotsJobFindScenesPending: 'robots.job.find_scenes.pending',
	robotsJobFindScenesProcessing: 'robots.job.find_scenes.processing',
	robotsJobGenerateChaptersCancelled: 'robots.job.generate_chapters.cancelled',
	robotsJobGenerateChaptersCompleted: 'robots.job.generate_chapters.completed',
	robotsJobGenerateChaptersErrored: 'robots.job.generate_chapters.errored',
	robotsJobGenerateChaptersPending: 'robots.job.generate_chapters.pending',
	robotsJobGenerateChaptersProcessing:
		'robots.job.generate_chapters.processing',
	robotsJobGenerateContextualTextCancelled:
		'robots.job.generate_contextual_text.cancelled',
	robotsJobGenerateContextualTextCompleted:
		'robots.job.generate_contextual_text.completed',
	robotsJobGenerateContextualTextErrored:
		'robots.job.generate_contextual_text.errored',
	robotsJobGenerateContextualTextPending:
		'robots.job.generate_contextual_text.pending',
	robotsJobGenerateContextualTextProcessing:
		'robots.job.generate_contextual_text.processing',
	robotsJobGenerateEngagementInsightsCancelled:
		'robots.job.generate_engagement_insights.cancelled',
	robotsJobGenerateEngagementInsightsCompleted:
		'robots.job.generate_engagement_insights.completed',
	robotsJobGenerateEngagementInsightsErrored:
		'robots.job.generate_engagement_insights.errored',
	robotsJobGenerateEngagementInsightsPending:
		'robots.job.generate_engagement_insights.pending',
	robotsJobGenerateEngagementInsightsProcessing:
		'robots.job.generate_engagement_insights.processing',
	robotsJobGeneratePremiumCaptionsCancelled:
		'robots.job.generate_premium_captions.cancelled',
	robotsJobGeneratePremiumCaptionsCompleted:
		'robots.job.generate_premium_captions.completed',
	robotsJobGeneratePremiumCaptionsErrored:
		'robots.job.generate_premium_captions.errored',
	robotsJobGeneratePremiumCaptionsPending:
		'robots.job.generate_premium_captions.pending',
	robotsJobGeneratePremiumCaptionsProcessing:
		'robots.job.generate_premium_captions.processing',
	robotsJobModerateCancelled: 'robots.job.moderate.cancelled',
	robotsJobModerateCompleted: 'robots.job.moderate.completed',
	robotsJobModerateErrored: 'robots.job.moderate.errored',
	robotsJobModeratePending: 'robots.job.moderate.pending',
	robotsJobModerateProcessing: 'robots.job.moderate.processing',
	robotsJobSummarizeCancelled: 'robots.job.summarize.cancelled',
	robotsJobSummarizeCompleted: 'robots.job.summarize.completed',
	robotsJobSummarizeErrored: 'robots.job.summarize.errored',
	robotsJobSummarizePending: 'robots.job.summarize.pending',
	robotsJobSummarizeProcessing: 'robots.job.summarize.processing',
	robotsJobTranslateAudioCancelled: 'robots.job.translate_audio.cancelled',
	robotsJobTranslateAudioCompleted: 'robots.job.translate_audio.completed',
	robotsJobTranslateAudioErrored: 'robots.job.translate_audio.errored',
	robotsJobTranslateAudioPending: 'robots.job.translate_audio.pending',
	robotsJobTranslateAudioProcessing: 'robots.job.translate_audio.processing',
	robotsJobTranslateCaptionsCancelled:
		'robots.job.translate_captions.cancelled',
	robotsJobTranslateCaptionsCompleted:
		'robots.job.translate_captions.completed',
	robotsJobTranslateCaptionsErrored: 'robots.job.translate_captions.errored',
	robotsJobTranslateCaptionsPending: 'robots.job.translate_captions.pending',
	robotsJobTranslateCaptionsProcessing:
		'robots.job.translate_captions.processing',
	robotsV1DirectiveRunCompleted: 'robots.v1.directive_run.completed',
	robotsV1DirectiveRunCreated: 'robots.v1.directive_run.created',
	robotsV1DirectiveRunErrored: 'robots.v1.directive_run.errored',
	robotsV1DirectiveRunPartial: 'robots.v1.directive_run.partial',
	robotsV1JobAnalyzeStructureCancelled:
		'robots.v1.job.analyze_structure.cancelled',
	robotsV1JobAnalyzeStructureCompleted:
		'robots.v1.job.analyze_structure.completed',
	robotsV1JobAnalyzeStructureErrored: 'robots.v1.job.analyze_structure.errored',
	robotsV1JobAnalyzeStructurePending: 'robots.v1.job.analyze_structure.pending',
	robotsV1JobAnalyzeStructureProcessing:
		'robots.v1.job.analyze_structure.processing',
	robotsV1JobAskQuestionsCancelled: 'robots.v1.job.ask_questions.cancelled',
	robotsV1JobAskQuestionsCompleted: 'robots.v1.job.ask_questions.completed',
	robotsV1JobAskQuestionsErrored: 'robots.v1.job.ask_questions.errored',
	robotsV1JobAskQuestionsPending: 'robots.v1.job.ask_questions.pending',
	robotsV1JobAskQuestionsProcessing: 'robots.v1.job.ask_questions.processing',
	robotsV1JobEditCaptionsCancelled: 'robots.v1.job.edit_captions.cancelled',
	robotsV1JobEditCaptionsCompleted: 'robots.v1.job.edit_captions.completed',
	robotsV1JobEditCaptionsErrored: 'robots.v1.job.edit_captions.errored',
	robotsV1JobEditCaptionsPending: 'robots.v1.job.edit_captions.pending',
	robotsV1JobEditCaptionsProcessing: 'robots.v1.job.edit_captions.processing',
	robotsV1JobFindBestThumbnailsCancelled:
		'robots.v1.job.find_best_thumbnails.cancelled',
	robotsV1JobFindBestThumbnailsCompleted:
		'robots.v1.job.find_best_thumbnails.completed',
	robotsV1JobFindBestThumbnailsErrored:
		'robots.v1.job.find_best_thumbnails.errored',
	robotsV1JobFindBestThumbnailsPending:
		'robots.v1.job.find_best_thumbnails.pending',
	robotsV1JobFindBestThumbnailsProcessing:
		'robots.v1.job.find_best_thumbnails.processing',
	robotsV1JobFindKeyMomentsCancelled:
		'robots.v1.job.find_key_moments.cancelled',
	robotsV1JobFindKeyMomentsCompleted:
		'robots.v1.job.find_key_moments.completed',
	robotsV1JobFindKeyMomentsErrored: 'robots.v1.job.find_key_moments.errored',
	robotsV1JobFindKeyMomentsPending: 'robots.v1.job.find_key_moments.pending',
	robotsV1JobFindKeyMomentsProcessing:
		'robots.v1.job.find_key_moments.processing',
	robotsV1JobGenerateChaptersCancelled:
		'robots.v1.job.generate_chapters.cancelled',
	robotsV1JobGenerateChaptersCompleted:
		'robots.v1.job.generate_chapters.completed',
	robotsV1JobGenerateChaptersErrored: 'robots.v1.job.generate_chapters.errored',
	robotsV1JobGenerateChaptersPending: 'robots.v1.job.generate_chapters.pending',
	robotsV1JobGenerateChaptersProcessing:
		'robots.v1.job.generate_chapters.processing',
	robotsV1JobGenerateContextualTextCancelled:
		'robots.v1.job.generate_contextual_text.cancelled',
	robotsV1JobGenerateContextualTextCompleted:
		'robots.v1.job.generate_contextual_text.completed',
	robotsV1JobGenerateContextualTextErrored:
		'robots.v1.job.generate_contextual_text.errored',
	robotsV1JobGenerateContextualTextPending:
		'robots.v1.job.generate_contextual_text.pending',
	robotsV1JobGenerateContextualTextProcessing:
		'robots.v1.job.generate_contextual_text.processing',
	robotsV1JobGenerateEngagementInsightsCancelled:
		'robots.v1.job.generate_engagement_insights.cancelled',
	robotsV1JobGenerateEngagementInsightsCompleted:
		'robots.v1.job.generate_engagement_insights.completed',
	robotsV1JobGenerateEngagementInsightsErrored:
		'robots.v1.job.generate_engagement_insights.errored',
	robotsV1JobGenerateEngagementInsightsPending:
		'robots.v1.job.generate_engagement_insights.pending',
	robotsV1JobGenerateEngagementInsightsProcessing:
		'robots.v1.job.generate_engagement_insights.processing',
	robotsV1JobGeneratePremiumCaptionsCancelled:
		'robots.v1.job.generate_premium_captions.cancelled',
	robotsV1JobGeneratePremiumCaptionsCompleted:
		'robots.v1.job.generate_premium_captions.completed',
	robotsV1JobGeneratePremiumCaptionsErrored:
		'robots.v1.job.generate_premium_captions.errored',
	robotsV1JobGeneratePremiumCaptionsPending:
		'robots.v1.job.generate_premium_captions.pending',
	robotsV1JobGeneratePremiumCaptionsProcessing:
		'robots.v1.job.generate_premium_captions.processing',
	robotsV1JobModerateCancelled: 'robots.v1.job.moderate.cancelled',
	robotsV1JobModerateCompleted: 'robots.v1.job.moderate.completed',
	robotsV1JobModerateErrored: 'robots.v1.job.moderate.errored',
	robotsV1JobModeratePending: 'robots.v1.job.moderate.pending',
	robotsV1JobModerateProcessing: 'robots.v1.job.moderate.processing',
	robotsV1JobSummarizeCancelled: 'robots.v1.job.summarize.cancelled',
	robotsV1JobSummarizeCompleted: 'robots.v1.job.summarize.completed',
	robotsV1JobSummarizeErrored: 'robots.v1.job.summarize.errored',
	robotsV1JobSummarizePending: 'robots.v1.job.summarize.pending',
	robotsV1JobSummarizeProcessing: 'robots.v1.job.summarize.processing',
	robotsV1JobTranslateAudioCancelled: 'robots.v1.job.translate_audio.cancelled',
	robotsV1JobTranslateAudioCompleted: 'robots.v1.job.translate_audio.completed',
	robotsV1JobTranslateAudioErrored: 'robots.v1.job.translate_audio.errored',
	robotsV1JobTranslateAudioPending: 'robots.v1.job.translate_audio.pending',
	robotsV1JobTranslateAudioProcessing:
		'robots.v1.job.translate_audio.processing',
	robotsV1JobTranslateCaptionsCancelled:
		'robots.v1.job.translate_captions.cancelled',
	robotsV1JobTranslateCaptionsCompleted:
		'robots.v1.job.translate_captions.completed',
	robotsV1JobTranslateCaptionsErrored:
		'robots.v1.job.translate_captions.errored',
	robotsV1JobTranslateCaptionsPending:
		'robots.v1.job.translate_captions.pending',
	robotsV1JobTranslateCaptionsProcessing:
		'robots.v1.job.translate_captions.processing',
} as const;
