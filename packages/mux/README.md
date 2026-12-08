# @corsair-dev/mux

Manage Mux video assets, live streams, uploads, analytics, AI jobs, and webhooks across 142 operations.

## Install

```bash
pnpm add @corsair-dev/mux
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analyzeStructure.createJob` | `mux.api.analyzeStructure.createJob` | `destructive` | Create an 'analyze-structure' job. |
| `analyzeStructure.getJob` | `mux.api.analyzeStructure.getJob` | `read` | Get an 'analyze-structure' job. |
| `annotations.create` | `mux.api.annotations.create` | `write` | Creates a new annotation. |
| `annotations.delete` | `mux.api.annotations.delete` | `destructive` | Deletes an annotation. |
| `annotations.get` | `mux.api.annotations.get` | `read` | Returns the details of a specific annotation. |
| `annotations.list` | `mux.api.annotations.list` | `read` | Returns a list of annotations. |
| `annotations.update` | `mux.api.annotations.update` | `write` | Updates an existing annotation. |
| `askQuestions.createJob` | `mux.api.askQuestions.createJob` | `destructive` | Create an 'ask-questions' job. |
| `askQuestions.getJob` | `mux.api.askQuestions.getJob` | `read` | Get an 'ask-questions' job. |
| `assets.create` | `mux.api.assets.create` | `destructive` | Create a new Mux Video asset. |
| `assets.createPlaybackId` | `mux.api.assets.createPlaybackId` | `write` | Create a playback ID. |
| `assets.createStaticRendition` | `mux.api.assets.createStaticRendition` | `destructive` | Create a static rendition for an asset. |
| `assets.createTrack` | `mux.api.assets.createTrack` | `destructive` | Create an asset track. |
| `assets.delete` | `mux.api.assets.delete` | `destructive` | Deletes a video asset and all its data. |
| `assets.deleteManyShots` | `mux.api.assets.deleteManyShots` | `destructive` | Deletes detected shot boundaries and shot preview images on the asset. |
| `assets.deletePlaybackId` | `mux.api.assets.deletePlaybackId` | `destructive` | Delete a playback ID. |
| `assets.deleteStaticRendition` | `mux.api.assets.deleteStaticRendition` | `destructive` | Delete a single static rendition for an asset. |
| `assets.deleteThumbnailTime` | `mux.api.assets.deleteThumbnailTime` | `destructive` | Unset the thumbnail time for an asset. |
| `assets.deleteTrack` | `mux.api.assets.deleteTrack` | `destructive` | Delete an asset track. |
| `assets.generateShots` | `mux.api.assets.generateShots` | `destructive` | Generate shot boundaries and shot preview images. |
| `assets.generateTrackSubtitles` | `mux.api.assets.generateTrackSubtitles` | `destructive` | Generate track subtitles. |
| `assets.get` | `mux.api.assets.get` | `read` | Retrieves the details of an asset that has previously been created. |
| `assets.getInputInfo` | `mux.api.assets.getInputInfo` | `read` | Retrieve asset input info. |
| `assets.getPlaybackId` | `mux.api.assets.getPlaybackId` | `read` | Retrieve a playback ID. |
| `assets.list` | `mux.api.assets.list` | `read` | List all Mux assets. |
| `assets.listShots` | `mux.api.assets.listShots` | `read` | Retrieves the shot manifest URL containing shot boundaries and shot preview image URLs. |
| `assets.update` | `mux.api.assets.update` | `write` | Updates the details of an existing Asset with the provided Asset ID. |
| `assets.updateMasterAccess` | `mux.api.assets.updateMasterAccess` | `write` | Update master access. |
| `assets.updateTrack` | `mux.api.assets.updateTrack` | `write` | Update an asset track. |
| `deliveryUsage.list` | `mux.api.deliveryUsage.list` | `read` | Returns a list of delivery usage records and their associated Asset IDs or Live Stream IDs. |
| `dimensions.list` | `mux.api.dimensions.list` | `read` | List all available dimensions. |
| `dimensions.listElements` | `mux.api.dimensions.listElements` | `read` | Lists elements for a trace dimension. |
| `dimensions.listValues` | `mux.api.dimensions.listValues` | `read` | Lists the values for a specific dimension. |
| `directives.create` | `mux.api.directives.create` | `write` | Creates a new directive that defines which Robots workflows should run against Mux assets, and under what resource conditions. |
| `directives.delete` | `mux.api.directives.delete` | `destructive` | Deletes a directive. |
| `directives.get` | `mux.api.directives.get` | `read` | Returns a v1 directive. |
| `directives.getRun` | `mux.api.directives.getRun` | `read` | Retrieves the status, node states, and outcome of a specific directive run. |
| `directives.list` | `mux.api.directives.list` | `read` | Returns active v0 and v1 directive summaries, newest first. |
| `directives.listRuns` | `mux.api.directives.listRuns` | `read` | Returns a paginated list of runs for a directive, newest first. |
| `directives.run` | `mux.api.directives.run` | `destructive` | Trigger a directive run. |
| `directUploads.cancel` | `mux.api.directUploads.cancel` | `destructive` | Cancel a direct upload. |
| `directUploads.create` | `mux.api.directUploads.create` | `destructive` | Create a new direct upload URL. |
| `directUploads.get` | `mux.api.directUploads.get` | `read` | Retrieve a single direct upload's info. |
| `directUploads.list` | `mux.api.directUploads.list` | `read` | Lists direct uploads in the current environment. |
| `drmConfigurations.get` | `mux.api.drmConfigurations.get` | `read` | Retrieve a DRM Configuration. |
| `drmConfigurations.list` | `mux.api.drmConfigurations.list` | `read` | List DRM Configurations. |
| `editCaptions.createJob` | `mux.api.editCaptions.createJob` | `destructive` | Create an 'edit-captions' job. |
| `editCaptions.getJob` | `mux.api.editCaptions.getJob` | `read` | Get an 'edit-captions' job. |
| `engagement.getHeatmapAsset` | `mux.api.engagement.getHeatmapAsset` | `read` | Get Engagement Heatmap for an Asset. |
| `engagement.getHeatmapPlaybackId` | `mux.api.engagement.getHeatmapPlaybackId` | `read` | Get Engagement Heatmap for a Playback ID. |
| `engagement.getHeatmapVideo` | `mux.api.engagement.getHeatmapVideo` | `read` | Get Engagement Heatmap for a Video. |
| `engagement.getHotspotsAsset` | `mux.api.engagement.getHotspotsAsset` | `read` | Get Engagement Hotspots for an Asset. |
| `engagement.getHotspotsPlaybackId` | `mux.api.engagement.getHotspotsPlaybackId` | `read` | Get Engagement Hotspots for a Playback ID. |
| `engagement.getHotspotsVideo` | `mux.api.engagement.getHotspotsVideo` | `read` | Get Engagement Hotspots for a Video. |
| `errors.list` | `mux.api.errors.list` | `read` | Returns a list of errors. |
| `exports.listViews` | `mux.api.exports.listViews` | `read` | List available property view exports. |
| `findBestThumbnails.createJob` | `mux.api.findBestThumbnails.createJob` | `destructive` | Create a 'find-best-thumbnails' job. |
| `findBestThumbnails.getJob` | `mux.api.findBestThumbnails.getJob` | `read` | Get a 'find-best-thumbnails' job. |
| `findKeyMoments.createJob` | `mux.api.findKeyMoments.createJob` | `destructive` | Create a 'find-key-moments' job. |
| `findKeyMoments.getJob` | `mux.api.findKeyMoments.getJob` | `read` | Get a 'find-key-moments' job. |
| `generateChapters.createJob` | `mux.api.generateChapters.createJob` | `destructive` | Create a 'generate-chapters' job. |
| `generateChapters.getJob` | `mux.api.generateChapters.getJob` | `read` | Get a 'generate-chapters' job. |
| `generateContextualText.createJob` | `mux.api.generateContextualText.createJob` | `destructive` | Create a 'generate-contextual-text' job. |
| `generateContextualText.getJob` | `mux.api.generateContextualText.getJob` | `read` | Get a 'generate-contextual-text' job. |
| `generateEngagementInsights.createJob` | `mux.api.generateEngagementInsights.createJob` | `destructive` | Create a 'generate-engagement-insights' job. |
| `generateEngagementInsights.getJob` | `mux.api.generateEngagementInsights.getJob` | `read` | Get a 'generate-engagement-insights' job. |
| `generatePremiumCaptions.createJob` | `mux.api.generatePremiumCaptions.createJob` | `destructive` | Create a 'generate-premium-captions' job. |
| `generatePremiumCaptions.getJob` | `mux.api.generatePremiumCaptions.getJob` | `read` | Get a 'generate-premium-captions' job. |
| `incidents.get` | `mux.api.incidents.get` | `read` | Returns the details of an incident. |
| `incidents.list` | `mux.api.incidents.list` | `read` | Returns a list of incidents. |
| `incidents.listRelated` | `mux.api.incidents.listRelated` | `read` | List Related Incidents. |
| `jobs.cancel` | `mux.api.jobs.cancel` | `destructive` | Cancels a job that is currently pending or processing. |
| `jobs.list` | `mux.api.jobs.list` | `read` | Returns a paginated list of Robots jobs, with optional filters for workflow, status, and asset_id. |
| `liveStreams.create` | `mux.api.liveStreams.create` | `destructive` | Create a live stream. |
| `liveStreams.createPlaybackId` | `mux.api.liveStreams.createPlaybackId` | `write` | Create a live stream playback ID. |
| `liveStreams.createSimulcastTarget` | `mux.api.liveStreams.createSimulcastTarget` | `destructive` | Create a live stream simulcast target. |
| `liveStreams.delete` | `mux.api.liveStreams.delete` | `destructive` | Delete a live stream. |
| `liveStreams.deleteManyNewAssetSettingsStaticRenditions` | `mux.api.liveStreams.deleteManyNewAssetSettingsStaticRenditions` | `destructive` | Delete a live stream's static renditions setting for new assets. |
| `liveStreams.deletePlaybackId` | `mux.api.liveStreams.deletePlaybackId` | `destructive` | Delete a live stream playback ID. |
| `liveStreams.deleteSimulcastTarget` | `mux.api.liveStreams.deleteSimulcastTarget` | `destructive` | Delete a live stream simulcast target. |
| `liveStreams.disable` | `mux.api.liveStreams.disable` | `destructive` | Disable a live stream. |
| `liveStreams.enable` | `mux.api.liveStreams.enable` | `destructive` | Enable a live stream. |
| `liveStreams.get` | `mux.api.liveStreams.get` | `destructive` | Retrieve a live stream. |
| `liveStreams.getPlaybackId` | `mux.api.liveStreams.getPlaybackId` | `read` | Retrieve a live stream playback ID. |
| `liveStreams.getSimulcastTarget` | `mux.api.liveStreams.getSimulcastTarget` | `destructive` | Retrieve a live stream simulcast target. |
| `liveStreams.list` | `mux.api.liveStreams.list` | `destructive` | Lists the live streams that currently exist in the current environment. |
| `liveStreams.resetStreamKey` | `mux.api.liveStreams.resetStreamKey` | `destructive` | Reset a live stream's stream key. |
| `liveStreams.signalComplete` | `mux.api.liveStreams.signalComplete` | `destructive` | Signal a live stream is finished. |
| `liveStreams.update` | `mux.api.liveStreams.update` | `destructive` | Update a live stream. |
| `liveStreams.updateEmbeddedSubtitles` | `mux.api.liveStreams.updateEmbeddedSubtitles` | `destructive` | Update a live stream's embedded subtitles. |
| `liveStreams.updateGeneratedSubtitles` | `mux.api.liveStreams.updateGeneratedSubtitles` | `destructive` | Update a live stream's generated subtitles. |
| `liveStreams.updateNewAssetSettingsStaticRenditions` | `mux.api.liveStreams.updateNewAssetSettingsStaticRenditions` | `destructive` | Update live stream static renditions for new assets. |
| `metrics.getTimeseriesData` | `mux.api.metrics.getTimeseriesData` | `read` | Get metric timeseries data. |
| `metrics.listAllMetricValues` | `mux.api.metrics.listAllMetricValues` | `read` | List all metric values. |
| `metrics.listBreakdownValues` | `mux.api.metrics.listBreakdownValues` | `read` | List breakdown values. |
| `metrics.listInsights` | `mux.api.metrics.listInsights` | `read` | Returns a list of insights for a metric. |
| `metrics.listOverallValues` | `mux.api.metrics.listOverallValues` | `read` | Returns the overall value for a specific metric, as well as the total view count and watch time. |
| `moderate.createJob` | `mux.api.moderate.createJob` | `destructive` | Create a 'moderate' job. |
| `moderate.getJob` | `mux.api.moderate.getJob` | `read` | Get a 'moderate' job. |
| `monitoring.getBreakdown` | `mux.api.monitoring.getBreakdown` | `read` | Get Monitoring Breakdown. |
| `monitoring.listBreakdownTimeseries` | `mux.api.monitoring.listBreakdownTimeseries` | `read` | Get Monitoring Breakdown Timeseries. |
| `monitoring.listDimensions` | `mux.api.monitoring.listDimensions` | `read` | List Monitoring Dimensions. |
| `monitoring.listHistogramTimeseries` | `mux.api.monitoring.listHistogramTimeseries` | `read` | Get Monitoring Histogram Timeseries. |
| `monitoring.listMetrics` | `mux.api.monitoring.listMetrics` | `read` | List Monitoring Metrics. |
| `monitoring.listTimeseries` | `mux.api.monitoring.listTimeseries` | `read` | Get Monitoring Timeseries. |
| `playbackIds.resolve` | `mux.api.playbackIds.resolve` | `read` | Retrieve an asset or live stream ID. |
| `playbackRestrictions.create` | `mux.api.playbackRestrictions.create` | `write` | Create a Playback Restriction. |
| `playbackRestrictions.delete` | `mux.api.playbackRestrictions.delete` | `destructive` | Delete a Playback Restriction. |
| `playbackRestrictions.get` | `mux.api.playbackRestrictions.get` | `read` | Retrieve a Playback Restriction. |
| `playbackRestrictions.list` | `mux.api.playbackRestrictions.list` | `read` | List Playback Restrictions. |
| `playbackRestrictions.updateReferrerDomainRestriction` | `mux.api.playbackRestrictions.updateReferrerDomainRestriction` | `write` | Update the Referrer Playback Restriction. |
| `playbackRestrictions.updateUserAgentRestriction` | `mux.api.playbackRestrictions.updateUserAgentRestriction` | `write` | Update the User Agent Restriction. |
| `signingKeys.create` | `mux.api.signingKeys.create` | `destructive` | Create a signing key. |
| `signingKeys.delete` | `mux.api.signingKeys.delete` | `destructive` | Delete a signing key. |
| `signingKeys.get` | `mux.api.signingKeys.get` | `read` | Retrieve a signing key. |
| `signingKeys.list` | `mux.api.signingKeys.list` | `read` | Returns a list of signing keys. |
| `subviewMetrics.listSubviewBreakdownTimeseries` | `mux.api.subviewMetrics.listSubviewBreakdownTimeseries` | `read` | Get Subview Breakdown Timeseries. |
| `subviewMetrics.listSubviewBreakdownValues` | `mux.api.subviewMetrics.listSubviewBreakdownValues` | `read` | List Subview Breakdown Values. |
| `subviewMetrics.listSubviewComparisonValues` | `mux.api.subviewMetrics.listSubviewComparisonValues` | `read` | List Subview Comparison Values. |
| `subviewMetrics.listSubviewDimensions` | `mux.api.subviewMetrics.listSubviewDimensions` | `read` | List Subview Dimensions. |
| `subviewMetrics.listSubviewDimensionValues` | `mux.api.subviewMetrics.listSubviewDimensionValues` | `read` | List Subview Dimension Values. |
| `subviewMetrics.listSubviewOverallValues` | `mux.api.subviewMetrics.listSubviewOverallValues` | `read` | Get Subview Overall Values. |
| `summarize.createJob` | `mux.api.summarize.createJob` | `destructive` | Create a 'summarize' job. |
| `summarize.getJob` | `mux.api.summarize.getJob` | `read` | Get a 'summarize' job. |
| `transcriptionVocabularies.create` | `mux.api.transcriptionVocabularies.create` | `write` | Create a Transcription Vocabulary. |
| `transcriptionVocabularies.delete` | `mux.api.transcriptionVocabularies.delete` | `destructive` | Delete a Transcription Vocabulary. |
| `transcriptionVocabularies.get` | `mux.api.transcriptionVocabularies.get` | `read` | Retrieve a Transcription Vocabulary. |
| `transcriptionVocabularies.list` | `mux.api.transcriptionVocabularies.list` | `read` | List Transcription Vocabularies. |
| `transcriptionVocabularies.update` | `mux.api.transcriptionVocabularies.update` | `write` | Update a Transcription Vocabulary. |
| `translateAudio.createJob` | `mux.api.translateAudio.createJob` | `destructive` | Create a 'translate-audio' job. |
| `translateAudio.getJob` | `mux.api.translateAudio.getJob` | `read` | Get a 'translate-audio' job. |
| `translateCaptions.createJob` | `mux.api.translateCaptions.createJob` | `destructive` | Create a 'translate-captions' job. |
| `translateCaptions.getJob` | `mux.api.translateCaptions.getJob` | `read` | Get a 'translate-captions' job. |
| `usageExports.list` | `mux.api.usageExports.list` | `read` | List usage export CSVs. |
| `utilities.getWhoami` | `mux.api.utilities.getWhoami` | `read` | Retrieve information about your current access token. |
| `videoViews.get` | `mux.api.videoViews.get` | `read` | Returns the details of a video view. |
| `videoViews.list` | `mux.api.videoViews.list` | `read` | Returns a list of video views which match the filters and have a `view_end` within the specified timeframe. |
| `webhooks.create` | `mux.api.webhooks.create` | `destructive` | Creates a new webhook for the current environment. |
| `webhooks.delete` | `mux.api.webhooks.delete` | `destructive` | Deletes an existing webhook. |
| `webhooks.get` | `mux.api.webhooks.get` | `read` | Retrieves the details of a webhook that has previously been created. |
| `webhooks.list` | `mux.api.webhooks.list` | `read` | Returns a list of webhooks configured for the current environment, sorted by creation time with the most recently created first. |
| `webhooks.update` | `mux.api.webhooks.update` | `write` | Updates the address and/or enabled status of an existing webhook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 197 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mux

## License

Apache-2.0
