# @corsair-dev/vimeo

Manage Vimeo videos, folders, showcases, users, and app webhooks across 323 API operations.

## Install

```bash
pnpm add @corsair-dev/vimeo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apiApps.addWebhook` | `vimeo.api.apiApps.addWebhook` | `write` | Add a webhook for an app. |
| `apiApps.deleteWebhook` | `vimeo.api.apiApps.deleteWebhook` | `destructive` | This method deletes the specified webhook. |
| `apiApps.getWebhook` | `vimeo.api.apiApps.getWebhook` | `destructive` | This method returns the specified webhook. |
| `apiApps.listWebhooks` | `vimeo.api.apiApps.listWebhooks` | `destructive` | Get all webhooks for an app. |
| `apiApps.updateWebhook` | `vimeo.api.apiApps.updateWebhook` | `destructive` | This method updates the specified webhook. |
| `categories.checkForVideo` | `vimeo.api.categories.checkForVideo` | `read` | Get a specific video in a category. |
| `categories.checkIfUserSubscribed` | `vimeo.api.categories.checkIfUserSubscribed` | `read` | Check if the user follows a category. |
| `categories.get` | `vimeo.api.categories.get` | `read` | Get a specific category. |
| `categories.getVideo` | `vimeo.api.categories.getVideo` | `read` | Get all the categories to which a video belongs. |
| `categories.list` | `vimeo.api.categories.list` | `read` | This method returns every available category. |
| `categories.listChannels` | `vimeo.api.categories.listChannels` | `read` | Get all the channels in a category. |
| `categories.listGroups` | `vimeo.api.categories.listGroups` | `read` | Get all the groups in a category. |
| `categories.listSubscriptions` | `vimeo.api.categories.listSubscriptions` | `read` | Get all the categories that the user follows. |
| `categories.listVideos` | `vimeo.api.categories.listVideos` | `read` | Get all the videos in a category. |
| `categories.subscribe` | `vimeo.api.categories.subscribe` | `write` | Cause the user to follow a specific category. |
| `categories.suggestVideo` | `vimeo.api.categories.suggestVideo` | `write` | Set categories for a video. |
| `categories.unsubscribe` | `vimeo.api.categories.unsubscribe` | `destructive` | Cause the user to stop following a category. |
| `channels.addCategories` | `vimeo.api.channels.addCategories` | `write` | Add a channel to a list of categories. |
| `channels.addModerator` | `vimeo.api.channels.addModerator` | `write` | Add a specific moderator to a channel. |
| `channels.addModerators` | `vimeo.api.channels.addModerators` | `write` | Add a list of moderators to a channel. |
| `channels.addTag` | `vimeo.api.channels.addTag` | `write` | Add a specific tag to a channel. |
| `channels.addTags` | `vimeo.api.channels.addTags` | `write` | Add a list of tags to a channel. |
| `channels.addVideo` | `vimeo.api.channels.addVideo` | `write` | Add a specific video to a channel. |
| `channels.addVideos` | `vimeo.api.channels.addVideos` | `write` | Add a list of videos to a channel. |
| `channels.categorize` | `vimeo.api.channels.categorize` | `write` | Add a channel to a specific category. |
| `channels.checkIfChannelHasTag` | `vimeo.api.channels.checkIfChannelHasTag` | `read` | Check if a tag has been added to a channel. |
| `channels.checkIfUserSubscribed` | `vimeo.api.channels.checkIfUserSubscribed` | `read` | Check if a user follows a channel. |
| `channels.create` | `vimeo.api.channels.create` | `write` | This method creates a new channel. |
| `channels.delete` | `vimeo.api.channels.delete` | `destructive` | This method deletes the specified channel. |
| `channels.deleteCategory` | `vimeo.api.channels.deleteCategory` | `destructive` | Remove a channel from a category. |
| `channels.deletePrivacyUser` | `vimeo.api.channels.deletePrivacyUser` | `destructive` | Restrict a user from accessing a private channel. |
| `channels.deleteTag` | `vimeo.api.channels.deleteTag` | `destructive` | Remove a tag from a channel. |
| `channels.deleteVideo` | `vimeo.api.channels.deleteVideo` | `destructive` | Remove a specific video from a channel. |
| `channels.get` | `vimeo.api.channels.get` | `read` | Get a specific channel. |
| `channels.getAvailableVideo` | `vimeo.api.channels.getAvailableVideo` | `read` | Get all the channels to which the user can add or remove a specific video. |
| `channels.getModerator` | `vimeo.api.channels.getModerator` | `read` | Get a specific moderator of a channel. |
| `channels.getVideo` | `vimeo.api.channels.getVideo` | `read` | Get a specific video in a channel. |
| `channels.list` | `vimeo.api.channels.list` | `read` | This method returns all available channels. |
| `channels.listCategories` | `vimeo.api.channels.listCategories` | `read` | Get all the categories to which a channel belongs. |
| `channels.listModerators` | `vimeo.api.channels.listModerators` | `read` | Get all the moderators of a channel. |
| `channels.listPrivacyUsers` | `vimeo.api.channels.listPrivacyUsers` | `read` | Get all the users who can access a private channel. |
| `channels.listSubscribers` | `vimeo.api.channels.listSubscribers` | `read` | Get all the followers of a channel. |
| `channels.listSubscriptions` | `vimeo.api.channels.listSubscriptions` | `read` | Get all the channels to which a user subscribes. |
| `channels.listTags` | `vimeo.api.channels.listTags` | `read` | Get all the tags that have been added to a channel. |
| `channels.listVideos` | `vimeo.api.channels.listVideos` | `read` | Get all the videos in a channel. |
| `channels.removeModerator` | `vimeo.api.channels.removeModerator` | `destructive` | Remove a specific moderator from a channel. |
| `channels.removeModerators` | `vimeo.api.channels.removeModerators` | `destructive` | Remove a list of moderators from a channel. |
| `channels.removeVideos` | `vimeo.api.channels.removeVideos` | `destructive` | Remove a list of videos from a channel. |
| `channels.replaceModerators` | `vimeo.api.channels.replaceModerators` | `write` | Replace the moderators of a channel. |
| `channels.setPrivacyUser` | `vimeo.api.channels.setPrivacyUser` | `write` | Permit a specific user to access a private channel. |
| `channels.setPrivacyUsers` | `vimeo.api.channels.setPrivacyUsers` | `write` | Permit a list of users to access a private channel. |
| `channels.subscribe` | `vimeo.api.channels.subscribe` | `write` | Subscribe the user to a specific channel. |
| `channels.unsubscribe` | `vimeo.api.channels.unsubscribe` | `destructive` | Unsubscribe the user from a specific channel. |
| `channels.update` | `vimeo.api.channels.update` | `write` | This method edits the specified channel. |
| `embedPresets.addVideo` | `vimeo.api.embedPresets.addVideo` | `write` | Add an embed preset to a video. |
| `embedPresets.create` | `vimeo.api.embedPresets.create` | `write` | Create an embed preset. |
| `embedPresets.createCustomLogo` | `vimeo.api.embedPresets.createCustomLogo` | `write` | Add a custom user logo. |
| `embedPresets.createVideoCustomLogo` | `vimeo.api.embedPresets.createVideoCustomLogo` | `write` | Add a timeline event thumbnail to a video. |
| `embedPresets.delete` | `vimeo.api.embedPresets.delete` | `destructive` | Delete an embed preset. |
| `embedPresets.deleteCustomLogo` | `vimeo.api.embedPresets.deleteCustomLogo` | `destructive` | Delete a custom user logo. |
| `embedPresets.deleteFolder` | `vimeo.api.embedPresets.deleteFolder` | `destructive` | Remove an embed preset from a folder. |
| `embedPresets.deleteVideo` | `vimeo.api.embedPresets.deleteVideo` | `destructive` | Remove an embed preset from a video. |
| `embedPresets.get` | `vimeo.api.embedPresets.get` | `read` | Get a specific embed preset. |
| `embedPresets.getCustomLogo` | `vimeo.api.embedPresets.getCustomLogo` | `read` | Get a specific custom user logo. |
| `embedPresets.getVideo` | `vimeo.api.embedPresets.getVideo` | `read` | Check if an embed preset has been added to a video. |
| `embedPresets.getVideoCustomLogo` | `vimeo.api.embedPresets.getVideoCustomLogo` | `read` | Get a timeline event thumbnail. |
| `embedPresets.list` | `vimeo.api.embedPresets.list` | `read` | Get all the embed presets that a user has created. |
| `embedPresets.listCustomLogos` | `vimeo.api.embedPresets.listCustomLogos` | `read` | Get all the custom logos that belong to the user. |
| `embedPresets.listVideos` | `vimeo.api.embedPresets.listVideos` | `read` | Get all the videos that have a specific embed preset. |
| `embedPresets.update` | `vimeo.api.embedPresets.update` | `write` | Edit an embed preset. |
| `files.getPublic` | `vimeo.api.files.getPublic` | `read` | This method returns a single hosted file by its public ID. |
| `files.listPublicFilePages` | `vimeo.api.files.listPublicFilePages` | `read` | This method returns a page of a hosted PDF's rendered pages, with their dimensions. |
| `folders.addVideo` | `vimeo.api.folders.addVideo` | `write` | Add a video to a folder. |
| `folders.addVideos` | `vimeo.api.folders.addVideos` | `write` | Add a list of videos to a folder. |
| `folders.create` | `vimeo.api.folders.create` | `write` | This method creates a new folder for the authenticated user. |
| `folders.delete` | `vimeo.api.folders.delete` | `destructive` | This method deletes the specified folder and optionally also the videos that it contains. |
| `folders.get` | `vimeo.api.folders.get` | `read` | Get a specific folder. |
| `folders.getPrivateToMe` | `vimeo.api.folders.getPrivateToMe` | `read` | Get a user's private-to-me folder. |
| `folders.list` | `vimeo.api.folders.list` | `read` | Get all the folders that belong to the user. |
| `folders.listItems` | `vimeo.api.folders.listItems` | `read` | Get all the items in a folder. |
| `folders.listOwnItems` | `vimeo.api.folders.listOwnItems` | `read` | Get all the items in a folder. |
| `folders.listVideos` | `vimeo.api.folders.listVideos` | `read` | Get all the videos in a folder. |
| `folders.removeVideo` | `vimeo.api.folders.removeVideo` | `destructive` | Remove a video from a folder. |
| `folders.removeVideos` | `vimeo.api.folders.removeVideos` | `destructive` | Remove a list of videos from a folder. |
| `folders.update` | `vimeo.api.folders.update` | `write` | This method edits the specified folder. |
| `groups.addVideo` | `vimeo.api.groups.addVideo` | `write` | Add a video to a group. |
| `groups.checkIfUserJoined` | `vimeo.api.groups.checkIfUserJoined` | `read` | Check if a user has joined a group. |
| `groups.create` | `vimeo.api.groups.create` | `write` | This method creates a new group. |
| `groups.delete` | `vimeo.api.groups.delete` | `destructive` | This method deletes the specified group. |
| `groups.deleteVideo` | `vimeo.api.groups.deleteVideo` | `destructive` | Remove a video from a group. |
| `groups.get` | `vimeo.api.groups.get` | `read` | Get a specific group. |
| `groups.getAvailableVideo` | `vimeo.api.groups.getAvailableVideo` | `read` | Get all the groups to which the user can add or remove a specific video. |
| `groups.getUser` | `vimeo.api.groups.getUser` | `read` | Get all the groups that the user has joined. |
| `groups.getVideo` | `vimeo.api.groups.getVideo` | `read` | Get a specific video in a group. |
| `groups.join` | `vimeo.api.groups.join` | `write` | Add the user to a group. |
| `groups.leave` | `vimeo.api.groups.leave` | `destructive` | Remove the user from a group. |
| `groups.list` | `vimeo.api.groups.list` | `read` | This method returns every available group. |
| `groups.listMembers` | `vimeo.api.groups.listMembers` | `read` | Get all the members of a group. |
| `groups.listVideos` | `vimeo.api.groups.listVideos` | `read` | Get all the videos in a group. |
| `likes.checkIfUserLikedVideo` | `vimeo.api.likes.checkIfUserLikedVideo` | `read` | Check if the user has liked a video. |
| `likes.getVideo` | `vimeo.api.likes.getVideo` | `read` | Get all the users who have liked a video. |
| `likes.getVod` | `vimeo.api.likes.getVod` | `read` | Get all the users who have liked a video on an On Demand page. |
| `likes.likeVideo` | `vimeo.api.likes.likeVideo` | `write` | Cause the user to like a video. |
| `likes.list` | `vimeo.api.likes.list` | `read` | Get all the videos that the user has liked. |
| `likes.unlikeVideo` | `vimeo.api.likes.unlikeVideo` | `destructive` | Cause the user to unlike a video. |
| `onDemand.addGenre` | `vimeo.api.onDemand.addGenre` | `write` | Add a genre to an On Demand page. |
| `onDemand.addPoster` | `vimeo.api.onDemand.addPoster` | `write` | Add a poster to an On Demand page. |
| `onDemand.addRegion` | `vimeo.api.onDemand.addRegion` | `write` | Add a specific region to an On Demand page. |
| `onDemand.addVideo` | `vimeo.api.onDemand.addVideo` | `write` | Add a video to an On Demand page. |
| `onDemand.create` | `vimeo.api.onDemand.create` | `write` | Create an On Demand page. |
| `onDemand.createBackground` | `vimeo.api.onDemand.createBackground` | `write` | Add a background to an On Demand page. |
| `onDemand.createPromotion` | `vimeo.api.onDemand.createPromotion` | `write` | Add a promotion to an On Demand page. |
| `onDemand.deleteBackground` | `vimeo.api.onDemand.deleteBackground` | `destructive` | Delete a background on an On Demand page. |
| `onDemand.deleteDraft` | `vimeo.api.onDemand.deleteDraft` | `destructive` | Delete an On Demand page. |
| `onDemand.deleteGenre` | `vimeo.api.onDemand.deleteGenre` | `destructive` | Remove a genre from an On Demand page. |
| `onDemand.deleteManyRegions` | `vimeo.api.onDemand.deleteManyRegions` | `destructive` | Remove a list of regions from an On Demand page. |
| `onDemand.deletePromotion` | `vimeo.api.onDemand.deletePromotion` | `destructive` | Delete a promotion on an On Demand page. |
| `onDemand.deleteRegion` | `vimeo.api.onDemand.deleteRegion` | `destructive` | Remove a specific region from an On Demand page. |
| `onDemand.deleteVideo` | `vimeo.api.onDemand.deleteVideo` | `destructive` | Remove a video from an On Demand page. |
| `onDemand.get` | `vimeo.api.onDemand.get` | `read` | Get a specific On Demand page. |
| `onDemand.getBackground` | `vimeo.api.onDemand.getBackground` | `read` | Get a specific background on an On Demand page. |
| `onDemand.getGenre` | `vimeo.api.onDemand.getGenre` | `read` | Get a specific On Demand genre. |
| `onDemand.getGenreByOndemandId` | `vimeo.api.onDemand.getGenreByOndemandId` | `read` | Check whether an On Demand page belongs to a specific genre. |
| `onDemand.getGenresByOndemandId` | `vimeo.api.onDemand.getGenresByOndemandId` | `read` | Get all the genres of an On Demand page. |
| `onDemand.getPageByGenre` | `vimeo.api.onDemand.getPageByGenre` | `read` | Get a specific On Demand page in a genre. |
| `onDemand.getPageRegion` | `vimeo.api.onDemand.getPageRegion` | `read` | Get a specific region on an On Demand page. |
| `onDemand.getPoster` | `vimeo.api.onDemand.getPoster` | `read` | Get a specific poster on an On Demand page. |
| `onDemand.getPromotion` | `vimeo.api.onDemand.getPromotion` | `read` | Get a specific promotion on an On Demand page. |
| `onDemand.getRegion` | `vimeo.api.onDemand.getRegion` | `read` | Get a specific On Demand region. |
| `onDemand.getSeason` | `vimeo.api.onDemand.getSeason` | `read` | Get a specific season on an On Demand page. |
| `onDemand.getUser` | `vimeo.api.onDemand.getUser` | `read` | Get all the On Demand pages of the user. |
| `onDemand.getVideo` | `vimeo.api.onDemand.getVideo` | `read` | Get a specific video on an On Demand page. |
| `onDemand.listBackgrounds` | `vimeo.api.onDemand.listBackgrounds` | `read` | Get all the backgrounds on an On Demand page. |
| `onDemand.listGenres` | `vimeo.api.onDemand.listGenres` | `read` | Get all On Demand genres. |
| `onDemand.listPageRegions` | `vimeo.api.onDemand.listPageRegions` | `read` | Get all the regions on an On Demand page. |
| `onDemand.listPagesByGenre` | `vimeo.api.onDemand.listPagesByGenre` | `read` | Get all the On Demand pages in a genre. |
| `onDemand.listPosters` | `vimeo.api.onDemand.listPosters` | `read` | Get all the posters on an On Demand page. |
| `onDemand.listPromotionCodes` | `vimeo.api.onDemand.listPromotionCodes` | `read` | Get all the codes of a promotion on an On Demand page. |
| `onDemand.listPromotions` | `vimeo.api.onDemand.listPromotions` | `read` | Get all the promotions on an On Demand page. |
| `onDemand.listPurchases` | `vimeo.api.onDemand.listPurchases` | `read` | Get all of the user's On Demand purchases and rentals. |
| `onDemand.listRegions` | `vimeo.api.onDemand.listRegions` | `read` | Get all the On Demand regions. |
| `onDemand.listSeasons` | `vimeo.api.onDemand.listSeasons` | `read` | Get all the seasons on an On Demand page. |
| `onDemand.listSeasonVideos` | `vimeo.api.onDemand.listSeasonVideos` | `read` | Get all the videos in a season on an On Demand page. |
| `onDemand.listVideos` | `vimeo.api.onDemand.listVideos` | `read` | Get all the videos on an On Demand page. |
| `onDemand.setRegions` | `vimeo.api.onDemand.setRegions` | `write` | Add a list of regions to an On Demand page. |
| `onDemand.update` | `vimeo.api.onDemand.update` | `destructive` | Edit an On Demand page. |
| `onDemand.updateBackground` | `vimeo.api.onDemand.updateBackground` | `write` | Edit a background on an On Demand page. |
| `onDemand.updatePoster` | `vimeo.api.onDemand.updatePoster` | `write` | Edit a poster on an On Demand page. |
| `personProfiles.activatePicture` | `vimeo.api.personProfiles.activatePicture` | `write` | Activate a person profile thumbnail. |
| `personProfiles.create` | `vimeo.api.personProfiles.create` | `write` | Create a person profile. |
| `personProfiles.createPicture` | `vimeo.api.personProfiles.createPicture` | `write` | Add a thumbnail upload slot for a person profile. |
| `personProfiles.delete` | `vimeo.api.personProfiles.delete` | `destructive` | Delete a person profile. |
| `personProfiles.get` | `vimeo.api.personProfiles.get` | `read` | Get a person profile. |
| `personProfiles.list` | `vimeo.api.personProfiles.list` | `read` | Get all the person profiles of an account. |
| `personProfiles.listPictures` | `vimeo.api.personProfiles.listPictures` | `read` | Get all the thumbnails of a person profile. |
| `personProfiles.translateLocalizations` | `vimeo.api.personProfiles.translateLocalizations` | `destructive` | Translate a person profile into its live events. |
| `personProfiles.update` | `vimeo.api.personProfiles.update` | `write` | Edit a person profile. |
| `portfolios.addVideo` | `vimeo.api.portfolios.addVideo` | `write` | Add a video to a portfolio. |
| `portfolios.deleteVideo` | `vimeo.api.portfolios.deleteVideo` | `destructive` | Remove a video from a portfolio. |
| `portfolios.get` | `vimeo.api.portfolios.get` | `read` | Get a specific portfolio. |
| `portfolios.getVideo` | `vimeo.api.portfolios.getVideo` | `read` | Get a specific video in a portfolio. |
| `portfolios.list` | `vimeo.api.portfolios.list` | `read` | Get all the portfolios that belong to the user. |
| `portfolios.listVideos` | `vimeo.api.portfolios.listVideos` | `read` | Get all the videos in a portfolio. |
| `search.federatedUserItems` | `vimeo.api.search.federatedUserItems` | `read` | Get the federated search results of the user's items. |
| `showcases.addFolder` | `vimeo.api.showcases.addFolder` | `write` | Add folder contents to showcases. |
| `showcases.addVideo` | `vimeo.api.showcases.addVideo` | `write` | Add a specific video to a showcase. |
| `showcases.addVideosAndEvents` | `vimeo.api.showcases.addVideosAndEvents` | `write` | Add videos and events to showcases. |
| `showcases.copy` | `vimeo.api.showcases.copy` | `write` | This method creates a copy of the specified showcase. |
| `showcases.create` | `vimeo.api.showcases.create` | `write` | This method creates a new showcase for the specified user. |
| `showcases.createCustomThumb` | `vimeo.api.showcases.createCustomThumb` | `write` | Add a custom thumbnail to a showcase. |
| `showcases.createLogo` | `vimeo.api.showcases.createLogo` | `write` | Add a custom logo to a showcase. |
| `showcases.delete` | `vimeo.api.showcases.delete` | `destructive` | This method deletes the specified showcase. |
| `showcases.deleteCustomThumbnail` | `vimeo.api.showcases.deleteCustomThumbnail` | `destructive` | Delete a custom showcase thumbnail. |
| `showcases.deleteLogo` | `vimeo.api.showcases.deleteLogo` | `destructive` | Delete a custom showcase logo. |
| `showcases.get` | `vimeo.api.showcases.get` | `read` | Get a specific showcase. |
| `showcases.getAvailableVideo` | `vimeo.api.showcases.getAvailableVideo` | `read` | Get all the showcases to which the user can add or remove a specific video. |
| `showcases.getCustomThumbnail` | `vimeo.api.showcases.getCustomThumbnail` | `read` | Get a specific custom showcase thumbnail. |
| `showcases.getLogo` | `vimeo.api.showcases.getLogo` | `read` | Get a specific custom showcase logo. |
| `showcases.getVideo` | `vimeo.api.showcases.getVideo` | `read` | Get a specific video in a showcase. |
| `showcases.list` | `vimeo.api.showcases.list` | `read` | Get all the showcases that belong to the user. |
| `showcases.listAvailableShowcaseVideos` | `vimeo.api.showcases.listAvailableShowcaseVideos` | `read` | Get all the user's videos that can be added to or removed from a showcase. |
| `showcases.listCustomThumbs` | `vimeo.api.showcases.listCustomThumbs` | `read` | Get all the custom thumbnails of a showcase. |
| `showcases.listLogos` | `vimeo.api.showcases.listLogos` | `read` | Get all the custom logos of a showcase. |
| `showcases.listVideos` | `vimeo.api.showcases.listVideos` | `read` | Get all the videos in a showcase. |
| `showcases.removeVideo` | `vimeo.api.showcases.removeVideo` | `destructive` | Remove a video from a showcase. |
| `showcases.replaceCustomThumb` | `vimeo.api.showcases.replaceCustomThumb` | `write` | Replace a custom showcase thumbnail. |
| `showcases.replaceLogo` | `vimeo.api.showcases.replaceLogo` | `write` | Replace a custom showcase logo. |
| `showcases.replaceVideos` | `vimeo.api.showcases.replaceVideos` | `write` | Replace all the videos in a showcase. |
| `showcases.setVideoAsShowcaseFeatured` | `vimeo.api.showcases.setVideoAsShowcaseFeatured` | `write` | Set the featured video of a showcase. |
| `showcases.setVideoAsShowcaseThumbnail` | `vimeo.api.showcases.setVideoAsShowcaseThumbnail` | `write` | Create a thumbnail for a showcase from a showcase video. |
| `showcases.update` | `vimeo.api.showcases.update` | `write` | This method edits the specified showcase. |
| `tags.get` | `vimeo.api.tags.get` | `read` | This method returns the specified tag. |
| `teams.backfillCustomMetadata` | `vimeo.api.teams.backfillCustomMetadata` | `write` | Backfill a custom metadata value across a team's videos. |
| `teams.getByInvitationCode` | `vimeo.api.teams.getByInvitationCode` | `read` | Get membership information about a team. |
| `teams.getMember` | `vimeo.api.teams.getMember` | `read` | Get membership information about a team. |
| `teams.getRoleInformation` | `vimeo.api.teams.getRoleInformation` | `read` | Get information about the user's role on a team. |
| `teams.listCustomMetadataIncompleteVideos` | `vimeo.api.teams.listCustomMetadataIncompleteVideos` | `read` | List videos missing mandatory custom metadata. |
| `teams.listCustomMetadataSettings` | `vimeo.api.teams.listCustomMetadataSettings` | `read` | Get a team's custom metadata fields. |
| `teams.updateCustomMetadataFieldOptions` | `vimeo.api.teams.updateCustomMetadataFieldOptions` | `write` | Add, rename, or remove a custom metadata field's allowed values. |
| `teams.upsertCustomMetadataSettings` | `vimeo.api.teams.upsertCustomMetadataSettings` | `write` | Create, update, or delete a team's custom metadata fields. |
| `users.checkIfUserIsFollowing` | `vimeo.api.users.checkIfUserIsFollowing` | `read` | Check if the user is following another user. |
| `users.createPicture` | `vimeo.api.users.createPicture` | `write` | Add a picture to the user's account. |
| `users.deleteFromWatchHistory` | `vimeo.api.users.deleteFromWatchHistory` | `destructive` | Delete a specific video from the user's watch history. |
| `users.deletePicture` | `vimeo.api.users.deletePicture` | `destructive` | Delete a picture from the user's account. |
| `users.deleteWatchHistory` | `vimeo.api.users.deleteWatchHistory` | `destructive` | Delete the user's watch history. |
| `users.follow` | `vimeo.api.users.follow` | `write` | Follow a specific user. |
| `users.followMany` | `vimeo.api.users.followMany` | `write` | Follow a list of users. |
| `users.get` | `vimeo.api.users.get` | `read` | This method returns the authenticated user. |
| `users.getFeed` | `vimeo.api.users.getFeed` | `read` | Get all the videos in the user's feed. |
| `users.getFollowing` | `vimeo.api.users.getFollowing` | `read` | Get all the users who are followed by the user. |
| `users.getPicture` | `vimeo.api.users.getPicture` | `read` | Get a specific picture that belongs to the user. |
| `users.getWatchHistory` | `vimeo.api.users.getWatchHistory` | `read` | Get all the videos that a user has watched. |
| `users.listFollowers` | `vimeo.api.users.listFollowers` | `read` | Get all the followers of the user. |
| `users.listPictures` | `vimeo.api.users.listPictures` | `read` | Get all the pictures that belong to the user. |
| `users.search` | `vimeo.api.users.search` | `read` | This method returns user search results. |
| `users.unfollow` | `vimeo.api.users.unfollow` | `destructive` | This method causes the authenticated user to stop following another user. |
| `users.update` | `vimeo.api.users.update` | `write` | Edit the user's account. |
| `users.updatePicture` | `vimeo.api.users.updatePicture` | `write` | Edit a picture in the user's account. |
| `videos.addCredit` | `vimeo.api.videos.addCredit` | `destructive` | Credit a user in a video. |
| `videos.addOrRemoveMultipleAlbums` | `vimeo.api.videos.addOrRemoveMultipleAlbums` | `write` | Add or remove a video from a list of showcases. |
| `videos.addPrivacyDomain` | `vimeo.api.videos.addPrivacyDomain` | `write` | Add a domain to a video's allowlist. |
| `videos.addPrivacyUser` | `vimeo.api.videos.addPrivacyUser` | `write` | Permit a single user to access an unlisted video. |
| `videos.addPrivacyUsers` | `vimeo.api.videos.addPrivacyUsers` | `write` | Permit a list of users to access an unlisted video. |
| `videos.addTag` | `vimeo.api.videos.addTag` | `write` | Add a specific tag to a video. |
| `videos.addTags` | `vimeo.api.videos.addTags` | `write` | Add a list of tags to a video. |
| `videos.askAiQuestion` | `vimeo.api.videos.askAiQuestion` | `destructive` | Ask a question about a video. |
| `videos.availableUsers` | `vimeo.api.videos.availableUsers` | `read` | Get users who can be credited on a video. |
| `videos.checkForTag` | `vimeo.api.videos.checkForTag` | `read` | Check if a tag has been added to a video. |
| `videos.checkIfUserOwns` | `vimeo.api.videos.checkIfUserOwns` | `read` | Check if the user owns a video. |
| `videos.clipTrim` | `vimeo.api.videos.clipTrim` | `write` | Start a trim operation for a video. |
| `videos.copy` | `vimeo.api.videos.copy` | `write` | This method creates a copy of the specified video. |
| `videos.createAnimatedThumbset` | `vimeo.api.videos.createAnimatedThumbset` | `write` | Create a set of animated thumbnails for a video. |
| `videos.createAudioTrack` | `vimeo.api.videos.createAudioTrack` | `destructive` | Create an audio track for a video version. |
| `videos.createChapter` | `vimeo.api.videos.createChapter` | `write` | Add a chapter to a video. |
| `videos.createChapterThumbnailOrUploadLink` | `vimeo.api.videos.createChapterThumbnailOrUploadLink` | `write` | Generate an upload link or timecode-based thumbnail for a saved video chapter. |
| `videos.createComment` | `vimeo.api.videos.createComment` | `destructive` | Add a video comment to a video. |
| `videos.createCommentReply` | `vimeo.api.videos.createCommentReply` | `destructive` | Add a reply to a video comment. |
| `videos.createTextTrack` | `vimeo.api.videos.createTextTrack` | `write` | Add a text track to a video. |
| `videos.createThumbnail` | `vimeo.api.videos.createThumbnail` | `write` | Add a video thumbnail. |
| `videos.createUnsavedChapterThumbnailOrUploadLink` | `vimeo.api.videos.createUnsavedChapterThumbnailOrUploadLink` | `write` | Generate an upload link or timecode-based thumbnail for an unsaved video chapter. |
| `videos.createVersion` | `vimeo.api.videos.createVersion` | `destructive` | Add a version to a video. |
| `videos.delete` | `vimeo.api.videos.delete` | `destructive` | This method deletes the specified video. |
| `videos.deleteAnimatedThumbset` | `vimeo.api.videos.deleteAnimatedThumbset` | `destructive` | Delete a set of animated thumbnails for a video. |
| `videos.deleteAudioTrack` | `vimeo.api.videos.deleteAudioTrack` | `destructive` | Delete an audio track from a video version. |
| `videos.deleteChapter` | `vimeo.api.videos.deleteChapter` | `destructive` | This method deletes the specified chapter from a video. |
| `videos.deleteChapterThumbnail` | `vimeo.api.videos.deleteChapterThumbnail` | `destructive` | Delete a chapter thumbnail. |
| `videos.deleteComment` | `vimeo.api.videos.deleteComment` | `destructive` | Delete a video comment. |
| `videos.deleteCredit` | `vimeo.api.videos.deleteCredit` | `destructive` | Delete the credit for a user in a video. |
| `videos.deleteMany` | `vimeo.api.videos.deleteMany` | `destructive` | Delete a user's videos. |
| `videos.deleteManyFragments` | `vimeo.api.videos.deleteManyFragments` | `destructive` | Delete a video's fragments. |
| `videos.deletePrivacyDomain` | `vimeo.api.videos.deletePrivacyDomain` | `destructive` | Remove a domain from a video's allowlist. |
| `videos.deletePrivacyUser` | `vimeo.api.videos.deletePrivacyUser` | `destructive` | Restrict a user from viewing an unlisted video. |
| `videos.deleteTag` | `vimeo.api.videos.deleteTag` | `destructive` | Remove a tag from a video. |
| `videos.deleteTextTrack` | `vimeo.api.videos.deleteTextTrack` | `destructive` | This method deletes the specified text track from a video. |
| `videos.deleteThumbnail` | `vimeo.api.videos.deleteThumbnail` | `destructive` | Delete a video thumbnail. |
| `videos.deleteVersion` | `vimeo.api.videos.deleteVersion` | `destructive` | Delete a video version. |
| `videos.get` | `vimeo.api.videos.get` | `read` | Get a specific video. |
| `videos.getAiMetadata` | `vimeo.api.videos.getAiMetadata` | `read` | Get AI-generated video metadata. |
| `videos.getAiTranscribeStatus` | `vimeo.api.videos.getAiTranscribeStatus` | `read` | Get AI transcription status for a video. |
| `videos.getAiTranslateDubbingStatus` | `vimeo.api.videos.getAiTranslateDubbingStatus` | `read` | Get AI dubbing status for a video. |
| `videos.getAiTranslateSubtitlesStatus` | `vimeo.api.videos.getAiTranslateSubtitlesStatus` | `read` | Get AI subtitle translation status for a video. |
| `videos.getAllAnimatedThumbset` | `vimeo.api.videos.getAllAnimatedThumbset` | `read` | Get all the animated thumbnails of a video. |
| `videos.getAnimatedThumbset` | `vimeo.api.videos.getAnimatedThumbset` | `read` | Get a specific set of animated thumbnails. |
| `videos.getAnimatedThumbsetStatus` | `vimeo.api.videos.getAnimatedThumbsetStatus` | `read` | Get the status of a set of animated thumbnails. |
| `videos.getAudioTrack` | `vimeo.api.videos.getAudioTrack` | `read` | Get an audio track for a video version. |
| `videos.getChapter` | `vimeo.api.videos.getChapter` | `read` | Get a specific chapter. |
| `videos.getChapterThumbnail` | `vimeo.api.videos.getChapterThumbnail` | `read` | Get a single chapter thumbnail associated with a saved video chapter. |
| `videos.getComment` | `vimeo.api.videos.getComment` | `read` | Get a specific video comment. |
| `videos.getCredit` | `vimeo.api.videos.getCredit` | `read` | Get a specific credited user in a video. |
| `videos.getRelated` | `vimeo.api.videos.getRelated` | `read` | Get all the related videos of a video. |
| `videos.getTextTrack` | `vimeo.api.videos.getTextTrack` | `read` | Get a specific text track. |
| `videos.getThumbnail` | `vimeo.api.videos.getThumbnail` | `read` | Get a specific video thumbnail. |
| `videos.getTranscript` | `vimeo.api.videos.getTranscript` | `read` | Get transcript segments. |
| `videos.getTranscriptMetadata` | `vimeo.api.videos.getTranscriptMetadata` | `read` | Get the transcript metadata of a text track. |
| `videos.getUnsavedChapterThumbnail` | `vimeo.api.videos.getUnsavedChapterThumbnail` | `read` | Get a single chapter thumbnail associated with an unsaved video chapter. |
| `videos.getVersion` | `vimeo.api.videos.getVersion` | `read` | Get a specific video version. |
| `videos.getVersionThumbnail` | `vimeo.api.videos.getVersionThumbnail` | `read` | Get the thumbnail for a video version. |
| `videos.getWithTag` | `vimeo.api.videos.getWithTag` | `read` | Get all the videos with a specific tag. |
| `videos.listAiLanguages` | `vimeo.api.videos.listAiLanguages` | `read` | Get supported languages for AI features. |
| `videos.listAiQuestions` | `vimeo.api.videos.listAiQuestions` | `read` | Get suggested questions for a video. |
| `videos.listAlbums` | `vimeo.api.videos.listAlbums` | `read` | Get all the showcases that contain a video. |
| `videos.listAppearances` | `vimeo.api.videos.listAppearances` | `read` | Get all the videos in which the user appears. |
| `videos.listAudiotrackDownloads` | `vimeo.api.videos.listAudiotrackDownloads` | `read` | Get a list of downloadable file links for a video with an alternate audio track. |
| `videos.listAudioTracks` | `vimeo.api.videos.listAudioTracks` | `read` | Get all audio tracks for a video version. |
| `videos.listCcLicenses` | `vimeo.api.videos.listCcLicenses` | `read` | Get all Creative Commons licenses. |
| `videos.listChapters` | `vimeo.api.videos.listChapters` | `read` | Get all the chapters of a video. |
| `videos.listChapterThumbnails` | `vimeo.api.videos.listChapterThumbnails` | `read` | Get all the thumbnails associated with a saved video chapter. |
| `videos.listCommentReplies` | `vimeo.api.videos.listCommentReplies` | `read` | Get all the replies to a video comment. |
| `videos.listComments` | `vimeo.api.videos.listComments` | `read` | Get all the video comments on a video. |
| `videos.listContentRatings` | `vimeo.api.videos.listContentRatings` | `read` | Get all content ratings. |
| `videos.listCredits` | `vimeo.api.videos.listCredits` | `read` | Get all the credited users in a video. |
| `videos.listForUser` | `vimeo.api.videos.listForUser` | `read` | Get all the videos that the user has uploaded. |
| `videos.listFragments` | `vimeo.api.videos.listFragments` | `read` | Get all the fragments for a video. |
| `videos.listLanguages` | `vimeo.api.videos.listLanguages` | `read` | This method returns all available video languages. |
| `videos.listPrivacyDomains` | `vimeo.api.videos.listPrivacyDomains` | `read` | Get all the domains on a video's allowlist. |
| `videos.listPrivacyUsers` | `vimeo.api.videos.listPrivacyUsers` | `read` | Get the users who can access an unlisted video. |
| `videos.listReportingReasons` | `vimeo.api.videos.listReportingReasons` | `read` | Get the reasons that videos can be reported. |
| `videos.listReportReasons` | `vimeo.api.videos.listReportReasons` | `read` | Get the reasons that content can be reported. |
| `videos.listTags` | `vimeo.api.videos.listTags` | `read` | Get all the tags of a video. |
| `videos.listTextTracks` | `vimeo.api.videos.listTextTracks` | `read` | Get all the text tracks of a video. |
| `videos.listThumbnails` | `vimeo.api.videos.listThumbnails` | `read` | Get all the thumbnails of a video. |
| `videos.listVersions` | `vimeo.api.videos.listVersions` | `read` | Get all the versions of a video. |
| `videos.putFragments` | `vimeo.api.videos.putFragments` | `write` | Update a video's fragments. |
| `videos.search` | `vimeo.api.videos.search` | `read` | This method returns all the videos that match custom search criteria. |
| `videos.setChapterThumbnailActive` | `vimeo.api.videos.setChapterThumbnailActive` | `write` | Set a chapter thumbnail as active. |
| `videos.startAiTranscribe` | `vimeo.api.videos.startAiTranscribe` | `destructive` | Start AI transcription for a video. |
| `videos.startAiTranslateDubbing` | `vimeo.api.videos.startAiTranslateDubbing` | `destructive` | Start AI audio dubbing for a video. |
| `videos.startAiTranslateSubtitles` | `vimeo.api.videos.startAiTranslateSubtitles` | `destructive` | Start AI subtitle translation for a video. |
| `videos.update` | `vimeo.api.videos.update` | `write` | This method edits the specified video. |
| `videos.updateAiTexttrack` | `vimeo.api.videos.updateAiTexttrack` | `destructive` | Edit text track segments. |
| `videos.updateAudioTrack` | `vimeo.api.videos.updateAudioTrack` | `write` | Edit an audio track for a video version. |
| `videos.updateChapter` | `vimeo.api.videos.updateChapter` | `write` | This method edits the specified chapter of a video. |
| `videos.updateComment` | `vimeo.api.videos.updateComment` | `write` | Edit a video comment. |
| `videos.updateCredit` | `vimeo.api.videos.updateCredit` | `write` | Edit the credit for a user in a video. |
| `videos.updateCustomMetadata` | `vimeo.api.videos.updateCustomMetadata` | `write` | Set custom metadata values for a video. |
| `videos.updateTextTrack` | `vimeo.api.videos.updateTextTrack` | `write` | This method edits the specified text track of a video. |
| `videos.updateThumbnail` | `vimeo.api.videos.updateThumbnail` | `write` | Edit a video thumbnail. |
| `videos.updateVersion` | `vimeo.api.videos.updateVersion` | `write` | Edit a video version. |
| `videos.upload` | `vimeo.api.videos.upload` | `destructive` | This method begins the video upload process for the authenticated user. |
| `watchLaterQueue.addVideoToWatchLater` | `vimeo.api.watchLaterQueue.addVideoToWatchLater` | `write` | Add a video to the user's Watch Later queue. |
| `watchLaterQueue.check` | `vimeo.api.watchLaterQueue.check` | `read` | Check if the user has added a video to their Watch Later queue. |
| `watchLaterQueue.deleteVideoFromWatchLater` | `vimeo.api.watchLaterQueue.deleteVideoFromWatchLater` | `destructive` | Remove a video from the user's Watch Later queue. |
| `watchLaterQueue.get` | `vimeo.api.watchLaterQueue.get` | `read` | Get all the videos in the user's Watch Later queue. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vimeo

## License

Apache-2.0
