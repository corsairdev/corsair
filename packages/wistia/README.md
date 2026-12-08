# @corsair-dev/wistia

Manage Wistia media, folders, captions, channels, and webinars across 163 Data API operations.

## Install

```bash
pnpm add @corsair-dev/wistia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `wistia.api.account.get` | `read` | Retrieves a summary of the Wistia account including account name, description, URL and counts of records. |
| `account.getCreditBalance` | `wistia.api.account.getCreditBalance` | `read` | Retrieves the current account's available credit balance and expected next recurring credit grant time. |
| `account.getTokenDetails` | `wistia.api.account.getTokenDetails` | `read` | Retrieves a summary of the token used to make the API request. |
| `account.getUsage` | `wistia.api.account.getUsage` | `read` | Retrieves plan, usage, and limit information for the current account. |
| `account.listTranscriptSettings` | `wistia.api.account.listTranscriptSettings` | `read` | Get Transcript Settings. |
| `account.updateTranscriptSettings` | `wistia.api.account.updateTranscriptSettings` | `write` | Update Transcript Settings. |
| `allowedDomains.create` | `wistia.api.allowedDomains.create` | `write` | Create Allowed Domain. |
| `allowedDomains.delete` | `wistia.api.allowedDomains.delete` | `destructive` | Delete Allowed Domain. |
| `allowedDomains.get` | `wistia.api.allowedDomains.get` | `read` | Returns the details of an allowed domain. |
| `allowedDomains.list` | `wistia.api.allowedDomains.list` | `read` | List Allowed Domains. |
| `backgroundJobStatus.get` | `wistia.api.backgroundJobStatus.get` | `read` | Show Background Job Status. |
| `brands.apply` | `wistia.api.brands.apply` | `write` | Applies a brand to a media, folder, or channel, so that resource is styled by the brand's colors, fonts, logos, and layout. |
| `brands.create` | `wistia.api.brands.create` | `write` | Create Brand in Wistia. |
| `brands.delete` | `wistia.api.brands.delete` | `destructive` | Delete Brand in Wistia. |
| `brands.get` | `wistia.api.brands.get` | `read` | Returns the brand with the given id. |
| `brands.list` | `wistia.api.brands.list` | `read` | Lists the brands belonging to the account. |
| `brands.update` | `wistia.api.brands.update` | `write` | Update Brand in Wistia. |
| `bulkActions.submit` | `wistia.api.bulkActions.submit` | `destructive` | Submits a batch of up to 1000 create, update, delete, move, add_tags, archive, and generate actions to be processed asynchronously. |
| `bulkPurchases.submit` | `wistia.api.bulkPurchases.submit` | `destructive` | Create Bulk Purchase. |
| `captions.create` | `wistia.api.captions.create` | `write` | Adds captions to a specified media by providing an SRT file or its contents directly. |
| `captions.deleteMany` | `wistia.api.captions.deleteMany` | `destructive` | Removes the captions file from a media for the specified language. |
| `captions.editText` | `wistia.api.captions.editText` | `write` | Applies targeted find-and-replace corrections to a media's transcript for the specified language, preserving the timings of unchanged words. |
| `captions.findMatches` | `wistia.api.captions.findMatches` | `read` | Find Caption Matches. |
| `captions.get` | `wistia.api.captions.get` | `read` | Returns a media's captions in the specified language. |
| `captions.list` | `wistia.api.captions.list` | `read` | Lists captions belonging to the account. |
| `captions.listByMedia` | `wistia.api.captions.listByMedia` | `read` | List Captions by Media. |
| `captions.purchase` | `wistia.api.captions.purchase` | `destructive` | This method is for purchasing English captions for a media. |
| `captions.update` | `wistia.api.captions.update` | `write` | This method is for replacing the captions on a video or audio media for the specified language. |
| `channelCollaborators.create` | `wistia.api.channelCollaborators.create` | `destructive` | Create Channel Collaborator. |
| `channelCollaborators.delete` | `wistia.api.channelCollaborators.delete` | `destructive` | Delete Channel Collaborator. |
| `channelCollaborators.list` | `wistia.api.channelCollaborators.list` | `read` | List Channel Collaborators. |
| `channelEpisodes.create` | `wistia.api.channelEpisodes.create` | `destructive` | Create Channel Episode. |
| `channelEpisodes.delete` | `wistia.api.channelEpisodes.delete` | `destructive` | Delete Channel Episode. |
| `channelEpisodes.get` | `wistia.api.channelEpisodes.get` | `read` | Show Channel Episode. |
| `channelEpisodes.list` | `wistia.api.channelEpisodes.list` | `read` | List Channel Episodes. |
| `channelEpisodes.listByChannel` | `wistia.api.channelEpisodes.listByChannel` | `read` | List Channel Episodes by Channel. |
| `channelEpisodes.publish` | `wistia.api.channelEpisodes.publish` | `destructive` | Publish Channel Episode. |
| `channelEpisodes.unpublish` | `wistia.api.channelEpisodes.unpublish` | `write` | Un-publish Channel Episode. |
| `channelEpisodes.update` | `wistia.api.channelEpisodes.update` | `write` | Update Channel Episode. |
| `channels.create` | `wistia.api.channels.create` | `destructive` | Create Channel in Wistia. |
| `channels.delete` | `wistia.api.channels.delete` | `destructive` | Delete Channel in Wistia. |
| `channels.get` | `wistia.api.channels.get` | `read` | Returns the Channel associated with the hashedId. |
| `channels.list` | `wistia.api.channels.list` | `read` | Lists all Channels belonging to an account. |
| `channels.listCustomizations` | `wistia.api.channels.listCustomizations` | `read` | Show Channel Customizations. |
| `channels.update` | `wistia.api.channels.update` | `destructive` | Update Channel in Wistia. |
| `contacts.invite` | `wistia.api.contacts.invite` | `destructive` | Invites one or more people to the account by email. |
| `customizations.create` | `wistia.api.customizations.create` | `write` | Create Customizations. |
| `customizations.deleteAll` | `wistia.api.customizations.deleteAll` | `destructive` | Delete Customizations. |
| `customizations.getAccess` | `wistia.api.customizations.getAccess` | `read` | Show Access Customizations. |
| `customizations.getAccessibility` | `wistia.api.customizations.getAccessibility` | `read` | Show Accessibility Customizations. |
| `customizations.getAppearance` | `wistia.api.customizations.getAppearance` | `read` | Show Appearance Customizations. |
| `customizations.getEngagement` | `wistia.api.customizations.getEngagement` | `read` | Show Engagement Customizations. |
| `customizations.getLeadCapture` | `wistia.api.customizations.getLeadCapture` | `read` | Show Lead Capture Customizations. |
| `customizations.getPlayback` | `wistia.api.customizations.getPlayback` | `read` | Show Playback Customizations. |
| `customizations.getRelatedMedia` | `wistia.api.customizations.getRelatedMedia` | `read` | Show Related Media Customizations. |
| `customizations.getSharing` | `wistia.api.customizations.getSharing` | `read` | Show Sharing Customizations. |
| `customizations.getThumbnail` | `wistia.api.customizations.getThumbnail` | `read` | Show Thumbnail Customizations. |
| `customizations.list` | `wistia.api.customizations.list` | `read` | Fetches explicitly defined customizations for the video. |
| `customizations.listChapters` | `wistia.api.customizations.listChapters` | `read` | Show Chapters Customizations. |
| `customizations.update` | `wistia.api.customizations.update` | `write` | Update Customizations. |
| `customizations.updateAccess` | `wistia.api.customizations.updateAccess` | `write` | Update Access Customizations. |
| `customizations.updateAccessibility` | `wistia.api.customizations.updateAccessibility` | `write` | Update Accessibility Customizations. |
| `customizations.updateAppearance` | `wistia.api.customizations.updateAppearance` | `write` | Update Appearance Customizations. |
| `customizations.updateChapters` | `wistia.api.customizations.updateChapters` | `write` | Update Chapters Customizations. |
| `customizations.updateEngagement` | `wistia.api.customizations.updateEngagement` | `write` | Update Engagement Customizations. |
| `customizations.updateLeadCapture` | `wistia.api.customizations.updateLeadCapture` | `write` | Update Lead Capture Customizations. |
| `customizations.updatePlayback` | `wistia.api.customizations.updatePlayback` | `write` | Update Playback Customizations. |
| `customizations.updateRelatedMedia` | `wistia.api.customizations.updateRelatedMedia` | `write` | Update Related Media Customizations. |
| `customizations.updateSharing` | `wistia.api.customizations.updateSharing` | `write` | Update Sharing Customizations. |
| `customizations.updateThumbnail` | `wistia.api.customizations.updateThumbnail` | `write` | Update Thumbnail Customizations. |
| `customMetadataFieldDefinitions.archive` | `wistia.api.customMetadataFieldDefinitions.archive` | `destructive` | Archive Custom Metadata Field Definition. |
| `customMetadataFieldDefinitions.create` | `wistia.api.customMetadataFieldDefinitions.create` | `write` | Create Custom Metadata Field Definition. |
| `customMetadataFieldDefinitions.get` | `wistia.api.customMetadataFieldDefinitions.get` | `read` | Show Custom Metadata Field Definition. |
| `customMetadataFieldDefinitions.list` | `wistia.api.customMetadataFieldDefinitions.list` | `read` | List Custom Metadata Field Definitions. |
| `customMetadataFieldDefinitions.restore` | `wistia.api.customMetadataFieldDefinitions.restore` | `write` | Restore Custom Metadata Field Definition. |
| `customMetadataFieldDefinitions.update` | `wistia.api.customMetadataFieldDefinitions.update` | `write` | Update Custom Metadata Field Definition. |
| `customMetadataFieldValues.clear` | `wistia.api.customMetadataFieldValues.clear` | `destructive` | Clear Custom Metadata Field Value. |
| `customMetadataFieldValues.get` | `wistia.api.customMetadataFieldValues.get` | `read` | Show Custom Metadata Field Value. |
| `customMetadataFieldValues.list` | `wistia.api.customMetadataFieldValues.list` | `read` | List Custom Metadata Field Values. |
| `customMetadataFieldValues.set` | `wistia.api.customMetadataFieldValues.set` | `write` | Set Custom Metadata Field Value. |
| `deletedMedia.list` | `wistia.api.deletedMedia.list` | `read` | Lists media that has been soft-deleted and is still inside the account's restore window. |
| `deletedMedia.restore` | `wistia.api.deletedMedia.restore` | `write` | Restore Deleted Media. |
| `expiringAccessTokens.create` | `wistia.api.expiringAccessTokens.create` | `destructive` | Create Expiring Access Token. |
| `extendedAudioDescriptions.deleteMedia` | `wistia.api.extendedAudioDescriptions.deleteMedia` | `destructive` | Delete Media Extended Audio Description. |
| `extendedAudioDescriptions.getMedia` | `wistia.api.extendedAudioDescriptions.getMedia` | `read` | Show Media Extended Audio Description. |
| `extendedAudioDescriptions.getOrderStatus` | `wistia.api.extendedAudioDescriptions.getOrderStatus` | `read` | Returns the current status of an extended audio description order. |
| `extendedAudioDescriptions.listMedia` | `wistia.api.extendedAudioDescriptions.listMedia` | `read` | List Media Extended Audio Descriptions. |
| `extendedAudioDescriptions.order` | `wistia.api.extendedAudioDescriptions.order` | `destructive` | Order Extended Audio Description. |
| `folders.copy` | `wistia.api.folders.copy` | `write` | This copies a folder (previously called project) and all its media and subfolders asynchronously in a background job. |
| `folders.create` | `wistia.api.folders.create` | `write` | Creates a new folder (previously called project). |
| `folders.delete` | `wistia.api.folders.delete` | `destructive` | Deletes a folder (previously called project) and the media inside it. |
| `folders.get` | `wistia.api.folders.get` | `read` | Retrieves a single folder (previously called project). |
| `folders.list` | `wistia.api.folders.list` | `read` | Lists folders (previously called projects) belonging to the account. |
| `folders.update` | `wistia.api.folders.update` | `write` | Update Folder in Wistia. |
| `folderSharings.create` | `wistia.api.folderSharings.create` | `destructive` | Create Folder Sharing. |
| `folderSharings.delete` | `wistia.api.folderSharings.delete` | `destructive` | Delete Folder Sharing. |
| `folderSharings.get` | `wistia.api.folderSharings.get` | `read` | Retrieves the details of a specific sharing object for a given folder. |
| `folderSharings.list` | `wistia.api.folderSharings.list` | `read` | List Folder Sharings. |
| `folderSharings.update` | `wistia.api.folderSharings.update` | `write` | Update Folder Sharing. |
| `localizations.create` | `wistia.api.localizations.create` | `destructive` | Creates a new localization. |
| `localizations.delete` | `wistia.api.localizations.delete` | `destructive` | Deletes a localization. |
| `localizations.get` | `wistia.api.localizations.get` | `read` | Obtain detailed information about a localization. |
| `localizations.list` | `wistia.api.localizations.list` | `read` | Lists all the localizations for a media. |
| `media.archiveMany` | `wistia.api.media.archiveMany` | `destructive` | This method accepts a list of up to 100 medias to archive per request. |
| `media.copy` | `wistia.api.media.copy` | `write` | This endpoint copies a media and its assets to a destination folder (defaults to source media). |
| `media.copyMany` | `wistia.api.media.copyMany` | `write` | This method accepts a list of medias to copy to a destination folder. |
| `media.delete` | `wistia.api.media.delete` | `destructive` | Delete Media in Wistia. |
| `media.get` | `wistia.api.media.get` | `read` | Fetches a single media by its hashed id. |
| `media.getStats` | `wistia.api.media.getStats` | `read` | Show Media Aggregated Stats. |
| `media.importFromUrl` | `wistia.api.media.importFromUrl` | `write` | Import Media from URL. |
| `media.list` | `wistia.api.media.list` | `read` | Lists the media belonging to the account. |
| `media.moveMany` | `wistia.api.media.moveMany` | `write` | Moves up to 100 media to a folder and optional subfolder. |
| `media.restoreMany` | `wistia.api.media.restoreMany` | `write` | Restores archived medias to your account. |
| `media.swap` | `wistia.api.media.swap` | `write` | Swap one media with another media. |
| `media.translate` | `wistia.api.media.translate` | `destructive` | Translates the transcript for a media. |
| `media.update` | `wistia.api.media.update` | `write` | Updates the attributes on a media. |
| `recordingRooms.create` | `wistia.api.recordingRooms.create` | `write` | Create Recording Room. |
| `recordingRooms.delete` | `wistia.api.recordingRooms.delete` | `destructive` | Delete Recording Room. |
| `recordingRooms.list` | `wistia.api.recordingRooms.list` | `read` | List Recording Rooms. |
| `recordingRooms.update` | `wistia.api.recordingRooms.update` | `write` | Update Recording Room. |
| `resourceUrLs.resolve` | `wistia.api.resourceUrLs.resolve` | `read` | Resolve Resource URLs. |
| `reviewBundles.create` | `wistia.api.reviewBundles.create` | `write` | Create Review Bundle. |
| `reviewBundles.delete` | `wistia.api.reviewBundles.delete` | `destructive` | Delete Review Bundle. |
| `reviewBundles.list` | `wistia.api.reviewBundles.list` | `read` | Lists review bundles belonging to an account. |
| `search.find` | `wistia.api.search.find` | `read` | Searches media, folders, subfolders, channels, channel episodes, and webinars with filters, sorting, and paging, ranking every type in one list. |
| `series.copy` | `wistia.api.series.copy` | `write` | Duplicates a series, copying its settings (registration, branding, email, speakers, and schedule) into a new series. |
| `series.create` | `wistia.api.series.create` | `write` | Creates a new webinar series. |
| `series.createWebinar` | `wistia.api.series.createWebinar` | `write` | Create Webinar in Series. |
| `series.deleteMany` | `wistia.api.series.deleteMany` | `destructive` | Deletes an existing webinar series and all of its webinars. |
| `series.get` | `wistia.api.series.get` | `read` | Returns the webinar series associated with the hashed id. |
| `series.list` | `wistia.api.series.list` | `read` | Lists webinar series belonging to the account. |
| `series.update` | `wistia.api.series.update` | `write` | Updates an existing webinar series. |
| `shareLinks.deleteForMedia` | `wistia.api.shareLinks.deleteForMedia` | `destructive` | Deletes the share link for a media, revoking the URL. |
| `shareLinks.getForMedia` | `wistia.api.shareLinks.getForMedia` | `write` | Fetches the share link for a single media. |
| `shareLinks.resolve` | `wistia.api.shareLinks.resolve` | `read` | Resolves a share link URL segment — the part after `/s/` in a share link like `https://example.wistia.com/s/summer-sale` — to the share link and the media it points to, including the media's hashed ID. |
| `shareLinks.updateForMedia` | `wistia.api.shareLinks.updateForMedia` | `write` | Updates the share link for a single media. |
| `speakers.assignToMedia` | `wistia.api.speakers.assignToMedia` | `write` | Assign Speaker to Media. |
| `speakers.create` | `wistia.api.speakers.create` | `write` | Adds a reusable speaker profile to the account's speaker library. |
| `speakers.delete` | `wistia.api.speakers.delete` | `destructive` | Deletes a speaker profile from the account's speaker library. |
| `speakers.list` | `wistia.api.speakers.list` | `read` | Lists reusable speaker profiles belonging to the account. |
| `speakers.removeFromMedia` | `wistia.api.speakers.removeFromMedia` | `destructive` | Remove Speaker from Media. |
| `speakers.update` | `wistia.api.speakers.update` | `write` | Changes a speaker profile's name or title. |
| `subfolders.create` | `wistia.api.subfolders.create` | `write` | Creates a new subfolder within a folder. |
| `subfolders.delete` | `wistia.api.subfolders.delete` | `destructive` | Deletes one subfolder and moves its media to the folder's root level. |
| `subfolders.deleteMany` | `wistia.api.subfolders.deleteMany` | `destructive` | Bulk Delete Subfolders. |
| `subfolders.get` | `wistia.api.subfolders.get` | `read` | Retrieves detailed information about a specific subfolder, including all media contained within it. |
| `subfolders.list` | `wistia.api.subfolders.list` | `read` | Lists subfolders in a specific folder. |
| `subfolders.update` | `wistia.api.subfolders.update` | `write` | Updates a subfolder's name and/or description. |
| `taggings.createMany` | `wistia.api.taggings.createMany` | `write` | This method accepts a list of medias to tag. |
| `tags.create` | `wistia.api.tags.create` | `write` | Create Tags in Wistia. |
| `tags.delete` | `wistia.api.tags.delete` | `destructive` | Delete Tag in Wistia. |
| `tags.list` | `wistia.api.tags.list` | `read` | Lists tags belonging to the account. |
| `trims.createMedia` | `wistia.api.trims.createMedia` | `write` | Create Media from Trims. |
| `webinarCollaborators.create` | `wistia.api.webinarCollaborators.create` | `destructive` | Create Webinar Collaborator. |
| `webinarCollaborators.delete` | `wistia.api.webinarCollaborators.delete` | `destructive` | Delete Webinar Collaborator. |
| `webinarCollaborators.list` | `wistia.api.webinarCollaborators.list` | `read` | List Webinar Collaborators. |
| `webinarRegistrations.create` | `wistia.api.webinarRegistrations.create` | `destructive` | Create Webinar Registration. |
| `webinarRegistrations.list` | `wistia.api.webinarRegistrations.list` | `read` | List Webinar Registrations. |
| `webinars.create` | `wistia.api.webinars.create` | `write` | Creates a new webinar. |
| `webinars.delete` | `wistia.api.webinars.delete` | `destructive` | Deletes an existing webinar. |
| `webinars.get` | `wistia.api.webinars.get` | `read` | Returns the webinar associated with the hashed id. |
| `webinars.list` | `wistia.api.webinars.list` | `read` | Lists webinars belonging to the account. |
| `webinars.update` | `wistia.api.webinars.update` | `write` | Updates an existing webinar. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wistia

## License

Apache-2.0
