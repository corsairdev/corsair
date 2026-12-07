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
| `apiApps.getWebhook` | `vimeo.api.apiApps.getWebhook` | `read` | This method returns the specified webhook. |
| `apiApps.getWebhooks` | `vimeo.api.apiApps.getWebhooks` | `read` | Get all webhooks for an app. |
| `apiApps.updateWebhook` | `vimeo.api.apiApps.updateWebhook` | `write` | This method updates the specified webhook. |
| `categories.checkCategoryForVideo` | `vimeo.api.categories.checkCategoryForVideo` | `read` | Get a specific video in a category. |
| `categories.checkIfUserSubscribedToCategory` | `vimeo.api.categories.checkIfUserSubscribedToCategory` | `read` | Check if the user follows a category. |
| `categories.getCategories` | `vimeo.api.categories.getCategories` | `read` | This method returns every available category. |
| `categories.getCategory` | `vimeo.api.categories.getCategory` | `read` | Get a specific category. |
| `categories.getCategoryChannels` | `vimeo.api.categories.getCategoryChannels` | `read` | Get all the channels in a category. |
| `categories.getCategoryGroups` | `vimeo.api.categories.getCategoryGroups` | `read` | Get all the groups in a category. |
| `categories.getCategorySubscriptions` | `vimeo.api.categories.getCategorySubscriptions` | `read` | Get all the categories that the user follows. |
| `categories.getCategoryVideos` | `vimeo.api.categories.getCategoryVideos` | `read` | Get all the videos in a category. |
| `categories.getVideoCategories` | `vimeo.api.categories.getVideoCategories` | `read` | Get all the categories to which a video belongs. |
| `categories.subscribeToCategory` | `vimeo.api.categories.subscribeToCategory` | `write` | Cause the user to follow a specific category. |
| `categories.suggestVideoCategory` | `vimeo.api.categories.suggestVideoCategory` | `write` | Set categories for a video. |
| `categories.unsubscribeFromCategory` | `vimeo.api.categories.unsubscribeFromCategory` | `destructive` | Cause the user to stop following a category. |
| `channels.addChannelCategories` | `vimeo.api.channels.addChannelCategories` | `write` | Add a channel to a list of categories. |
| `channels.addChannelModerator` | `vimeo.api.channels.addChannelModerator` | `write` | Add a specific moderator to a channel. |
| `channels.addChannelModerators` | `vimeo.api.channels.addChannelModerators` | `write` | Add a list of moderators to a channel. |
| `channels.addChannelTag` | `vimeo.api.channels.addChannelTag` | `write` | Add a specific tag to a channel. |
| `channels.addTagsToChannel` | `vimeo.api.channels.addTagsToChannel` | `write` | Add a list of tags to a channel. |
| `channels.addVideosToChannel` | `vimeo.api.channels.addVideosToChannel` | `write` | Add a list of videos to a channel. |
| `channels.addVideoToChannel` | `vimeo.api.channels.addVideoToChannel` | `write` | Add a specific video to a channel. |
| `channels.categorizeChannel` | `vimeo.api.channels.categorizeChannel` | `write` | Add a channel to a specific category. |
| `channels.checkIfChannelHasTag` | `vimeo.api.channels.checkIfChannelHasTag` | `read` | Check if a tag has been added to a channel. |
| `channels.checkIfUserSubscribedToChannel` | `vimeo.api.channels.checkIfUserSubscribedToChannel` | `read` | Check if a user follows a channel. |
| `channels.createChannel` | `vimeo.api.channels.createChannel` | `write` | This method creates a new channel. |
| `channels.deleteChannel` | `vimeo.api.channels.deleteChannel` | `destructive` | This method deletes the specified channel. |
| `channels.deleteChannelCategory` | `vimeo.api.channels.deleteChannelCategory` | `destructive` | Remove a channel from a category. |
| `channels.deleteChannelPrivacyUser` | `vimeo.api.channels.deleteChannelPrivacyUser` | `destructive` | Restrict a user from accessing a private channel. |
| `channels.deleteTagFromChannel` | `vimeo.api.channels.deleteTagFromChannel` | `destructive` | Remove a tag from a channel. |
| `channels.deleteVideoFromChannel` | `vimeo.api.channels.deleteVideoFromChannel` | `destructive` | Remove a specific video from a channel. |
| `channels.editChannel` | `vimeo.api.channels.editChannel` | `write` | This method edits the specified channel. |
| `channels.getAvailableVideoChannels` | `vimeo.api.channels.getAvailableVideoChannels` | `read` | Get all the channels to which the user can add or remove a specific video. |
| `channels.getChannel` | `vimeo.api.channels.getChannel` | `read` | Get a specific channel. |
| `channels.getChannelCategories` | `vimeo.api.channels.getChannelCategories` | `read` | Get all the categories to which a channel belongs. |
| `channels.getChannelModerator` | `vimeo.api.channels.getChannelModerator` | `read` | Get a specific moderator of a channel. |
| `channels.getChannelModerators` | `vimeo.api.channels.getChannelModerators` | `read` | Get all the moderators of a channel. |
| `channels.getChannelPrivacyUsers` | `vimeo.api.channels.getChannelPrivacyUsers` | `read` | Get all the users who can access a private channel. |
| `channels.getChannels` | `vimeo.api.channels.getChannels` | `read` | This method returns all available channels. |
| `channels.getChannelSubscribers` | `vimeo.api.channels.getChannelSubscribers` | `read` | Get all the followers of a channel. |
| `channels.getChannelSubscriptions` | `vimeo.api.channels.getChannelSubscriptions` | `read` | Get all the channels to which a user subscribes. |
| `channels.getChannelTags` | `vimeo.api.channels.getChannelTags` | `read` | Get all the tags that have been added to a channel. |
| `channels.getChannelVideo` | `vimeo.api.channels.getChannelVideo` | `read` | Get a specific video in a channel. |
| `channels.getChannelVideos` | `vimeo.api.channels.getChannelVideos` | `read` | Get all the videos in a channel. |
| `channels.removeChannelModerator` | `vimeo.api.channels.removeChannelModerator` | `destructive` | Remove a specific moderator from a channel. |
| `channels.removeChannelModerators` | `vimeo.api.channels.removeChannelModerators` | `destructive` | Remove a list of moderators from a channel. |
| `channels.removeVideosFromChannel` | `vimeo.api.channels.removeVideosFromChannel` | `destructive` | Remove a list of videos from a channel. |
| `channels.replaceChannelModerators` | `vimeo.api.channels.replaceChannelModerators` | `write` | Replace the moderators of a channel. |
| `channels.setChannelPrivacyUser` | `vimeo.api.channels.setChannelPrivacyUser` | `write` | Permit a specific user to access a private channel. |
| `channels.setChannelPrivacyUsers` | `vimeo.api.channels.setChannelPrivacyUsers` | `write` | Permit a list of users to access a private channel. |
| `channels.subscribeToChannel` | `vimeo.api.channels.subscribeToChannel` | `write` | Subscribe the user to a specific channel. |
| `channels.unsubscribeFromChannel` | `vimeo.api.channels.unsubscribeFromChannel` | `destructive` | Unsubscribe the user from a specific channel. |
| `embedPresets.addVideoEmbedPreset` | `vimeo.api.embedPresets.addVideoEmbedPreset` | `write` | Add an embed preset to a video. |
| `embedPresets.createCustomLogo` | `vimeo.api.embedPresets.createCustomLogo` | `write` | Add a custom user logo. |
| `embedPresets.createEmbedPresets` | `vimeo.api.embedPresets.createEmbedPresets` | `write` | Create an embed preset. |
| `embedPresets.createVideoCustomLogo` | `vimeo.api.embedPresets.createVideoCustomLogo` | `write` | Add a timeline event thumbnail to a video. |
| `embedPresets.deleteCustomLogo` | `vimeo.api.embedPresets.deleteCustomLogo` | `destructive` | Delete a custom user logo. |
| `embedPresets.deleteEmbedPreset` | `vimeo.api.embedPresets.deleteEmbedPreset` | `destructive` | Delete an embed preset. |
| `embedPresets.deleteFolderEmbedPreset` | `vimeo.api.embedPresets.deleteFolderEmbedPreset` | `destructive` | Remove an embed preset from a folder. |
| `embedPresets.deleteVideoEmbedPreset` | `vimeo.api.embedPresets.deleteVideoEmbedPreset` | `destructive` | Remove an embed preset from a video. |
| `embedPresets.editEmbedPreset` | `vimeo.api.embedPresets.editEmbedPreset` | `write` | Edit an embed preset. |
| `embedPresets.getCustomLogo` | `vimeo.api.embedPresets.getCustomLogo` | `read` | Get a specific custom user logo. |
| `embedPresets.getCustomLogos` | `vimeo.api.embedPresets.getCustomLogos` | `read` | Get all the custom logos that belong to the user. |
| `embedPresets.getEmbedPreset` | `vimeo.api.embedPresets.getEmbedPreset` | `read` | Get a specific embed preset. |
| `embedPresets.getEmbedPresets` | `vimeo.api.embedPresets.getEmbedPresets` | `read` | Get all the embed presets that a user has created. |
| `embedPresets.getEmbedPresetVideos` | `vimeo.api.embedPresets.getEmbedPresetVideos` | `read` | Get all the videos that have a specific embed preset. |
| `embedPresets.getVideoCustomLogo` | `vimeo.api.embedPresets.getVideoCustomLogo` | `read` | Get a timeline event thumbnail. |
| `embedPresets.getVideoEmbedPreset` | `vimeo.api.embedPresets.getVideoEmbedPreset` | `read` | Check if an embed preset has been added to a video. |
| `files.getPublicFile` | `vimeo.api.files.getPublicFile` | `read` | This method returns a single hosted file by its public ID. |
| `files.getPublicFilePages` | `vimeo.api.files.getPublicFilePages` | `read` | This method returns a page of a hosted PDF's rendered pages, with their dimensions. |
| `folders.addVideosToProject` | `vimeo.api.folders.addVideosToProject` | `write` | Add a list of videos to a folder. |
| `folders.addVideoToProject` | `vimeo.api.folders.addVideoToProject` | `write` | Add a video to a folder. |
| `folders.createProject` | `vimeo.api.folders.createProject` | `write` | This method creates a new folder for the authenticated user. |
| `folders.deleteProject` | `vimeo.api.folders.deleteProject` | `destructive` | This method deletes the specified folder and optionally also the videos that it contains. |
| `folders.editProject` | `vimeo.api.folders.editProject` | `write` | This method edits the specified folder. |
| `folders.getFolderItems` | `vimeo.api.folders.getFolderItems` | `read` | Get all the items in a folder. |
| `folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems` | `vimeo.api.folders.getFolderItemsForUsersByUserIdProjectsByProjectIdItems` | `read` | Get all the items in a folder. |
| `folders.getPrivateToMeFolder` | `vimeo.api.folders.getPrivateToMeFolder` | `read` | Get a user's private-to-me folder. |
| `folders.getProject` | `vimeo.api.folders.getProject` | `read` | Get a specific folder. |
| `folders.getProjects` | `vimeo.api.folders.getProjects` | `read` | Get all the folders that belong to the user. |
| `folders.getProjectVideos` | `vimeo.api.folders.getProjectVideos` | `read` | Get all the videos in a folder. |
| `folders.removeVideoFromProject` | `vimeo.api.folders.removeVideoFromProject` | `destructive` | Remove a video from a folder. |
| `folders.removeVideosFromProject` | `vimeo.api.folders.removeVideosFromProject` | `destructive` | Remove a list of videos from a folder. |
| `groups.addVideoToGroup` | `vimeo.api.groups.addVideoToGroup` | `write` | Add a video to a group. |
| `groups.checkIfUserJoinedGroup` | `vimeo.api.groups.checkIfUserJoinedGroup` | `read` | Check if a user has joined a group. |
| `groups.createGroup` | `vimeo.api.groups.createGroup` | `write` | This method creates a new group. |
| `groups.deleteGroup` | `vimeo.api.groups.deleteGroup` | `destructive` | This method deletes the specified group. |
| `groups.deleteVideoFromGroup` | `vimeo.api.groups.deleteVideoFromGroup` | `destructive` | Remove a video from a group. |
| `groups.getAvailableVideoGroups` | `vimeo.api.groups.getAvailableVideoGroups` | `read` | Get all the groups to which the user can add or remove a specific video. |
| `groups.getGroup` | `vimeo.api.groups.getGroup` | `read` | Get a specific group. |
| `groups.getGroupMembers` | `vimeo.api.groups.getGroupMembers` | `read` | Get all the members of a group. |
| `groups.getGroups` | `vimeo.api.groups.getGroups` | `read` | This method returns every available group. |
| `groups.getGroupVideo` | `vimeo.api.groups.getGroupVideo` | `read` | Get a specific video in a group. |
| `groups.getGroupVideos` | `vimeo.api.groups.getGroupVideos` | `read` | Get all the videos in a group. |
| `groups.getUserGroups` | `vimeo.api.groups.getUserGroups` | `read` | Get all the groups that the user has joined. |
| `groups.joinGroup` | `vimeo.api.groups.joinGroup` | `write` | Add the user to a group. |
| `groups.leaveGroup` | `vimeo.api.groups.leaveGroup` | `destructive` | Remove the user from a group. |
| `likes.checkIfUserLikedVideo` | `vimeo.api.likes.checkIfUserLikedVideo` | `read` | Check if the user has liked a video. |
| `likes.getLikes` | `vimeo.api.likes.getLikes` | `read` | Get all the videos that the user has liked. |
| `likes.getVideoLikes` | `vimeo.api.likes.getVideoLikes` | `read` | Get all the users who have liked a video. |
| `likes.getVodLikes` | `vimeo.api.likes.getVodLikes` | `read` | Get all the users who have liked a video on an On Demand page. |
| `likes.likeVideo` | `vimeo.api.likes.likeVideo` | `write` | Cause the user to like a video. |
| `likes.unlikeVideo` | `vimeo.api.likes.unlikeVideo` | `destructive` | Cause the user to unlike a video. |
| `onDemand.addVideoToVod` | `vimeo.api.onDemand.addVideoToVod` | `write` | Add a video to an On Demand page. |
| `onDemand.addVodGenre` | `vimeo.api.onDemand.addVodGenre` | `write` | Add a genre to an On Demand page. |
| `onDemand.addVodPoster` | `vimeo.api.onDemand.addVodPoster` | `write` | Add a poster to an On Demand page. |
| `onDemand.addVodRegion` | `vimeo.api.onDemand.addVodRegion` | `write` | Add a specific region to an On Demand page. |
| `onDemand.createVod` | `vimeo.api.onDemand.createVod` | `write` | Create an On Demand page. |
| `onDemand.createVodBackground` | `vimeo.api.onDemand.createVodBackground` | `write` | Add a background to an On Demand page. |
| `onDemand.createVodPromotion` | `vimeo.api.onDemand.createVodPromotion` | `write` | Add a promotion to an On Demand page. |
| `onDemand.deleteVideoFromVod` | `vimeo.api.onDemand.deleteVideoFromVod` | `destructive` | Remove a video from an On Demand page. |
| `onDemand.deleteVodBackground` | `vimeo.api.onDemand.deleteVodBackground` | `destructive` | Delete a background on an On Demand page. |
| `onDemand.deleteVodDraft` | `vimeo.api.onDemand.deleteVodDraft` | `destructive` | Delete an On Demand page. |
| `onDemand.deleteVodGenre` | `vimeo.api.onDemand.deleteVodGenre` | `destructive` | Remove a genre from an On Demand page. |
| `onDemand.deleteVodPromotion` | `vimeo.api.onDemand.deleteVodPromotion` | `destructive` | Delete a promotion on an On Demand page. |
| `onDemand.deleteVodRegion` | `vimeo.api.onDemand.deleteVodRegion` | `destructive` | Remove a specific region from an On Demand page. |
| `onDemand.deleteVodRegions` | `vimeo.api.onDemand.deleteVodRegions` | `destructive` | Remove a list of regions from an On Demand page. |
| `onDemand.editVod` | `vimeo.api.onDemand.editVod` | `write` | Edit an On Demand page. |
| `onDemand.editVodBackground` | `vimeo.api.onDemand.editVodBackground` | `write` | Edit a background on an On Demand page. |
| `onDemand.editVodPoster` | `vimeo.api.onDemand.editVodPoster` | `write` | Edit a poster on an On Demand page. |
| `onDemand.getGenreVod` | `vimeo.api.onDemand.getGenreVod` | `read` | Get a specific On Demand page in a genre. |
| `onDemand.getGenreVods` | `vimeo.api.onDemand.getGenreVods` | `read` | Get all the On Demand pages in a genre. |
| `onDemand.getRegion` | `vimeo.api.onDemand.getRegion` | `read` | Get a specific On Demand region. |
| `onDemand.getRegions` | `vimeo.api.onDemand.getRegions` | `read` | Get all the On Demand regions. |
| `onDemand.getUserVods` | `vimeo.api.onDemand.getUserVods` | `read` | Get all the On Demand pages of the user. |
| `onDemand.getVod` | `vimeo.api.onDemand.getVod` | `read` | Get a specific On Demand page. |
| `onDemand.getVodBackground` | `vimeo.api.onDemand.getVodBackground` | `read` | Get a specific background on an On Demand page. |
| `onDemand.getVodBackgrounds` | `vimeo.api.onDemand.getVodBackgrounds` | `read` | Get all the backgrounds on an On Demand page. |
| `onDemand.getVodGenre` | `vimeo.api.onDemand.getVodGenre` | `read` | Get a specific On Demand genre. |
| `onDemand.getVodGenreByOndemandId` | `vimeo.api.onDemand.getVodGenreByOndemandId` | `read` | Check whether an On Demand page belongs to a specific genre. |
| `onDemand.getVodGenres` | `vimeo.api.onDemand.getVodGenres` | `read` | Get all On Demand genres. |
| `onDemand.getVodGenresByOndemandId` | `vimeo.api.onDemand.getVodGenresByOndemandId` | `read` | Get all the genres of an On Demand page. |
| `onDemand.getVodPoster` | `vimeo.api.onDemand.getVodPoster` | `read` | Get a specific poster on an On Demand page. |
| `onDemand.getVodPosters` | `vimeo.api.onDemand.getVodPosters` | `read` | Get all the posters on an On Demand page. |
| `onDemand.getVodPromotion` | `vimeo.api.onDemand.getVodPromotion` | `read` | Get a specific promotion on an On Demand page. |
| `onDemand.getVodPromotionCodes` | `vimeo.api.onDemand.getVodPromotionCodes` | `read` | Get all the codes of a promotion on an On Demand page. |
| `onDemand.getVodPromotions` | `vimeo.api.onDemand.getVodPromotions` | `read` | Get all the promotions on an On Demand page. |
| `onDemand.getVodPurchases` | `vimeo.api.onDemand.getVodPurchases` | `read` | Get all of the user's On Demand purchases and rentals. |
| `onDemand.getVodRegion` | `vimeo.api.onDemand.getVodRegion` | `read` | Get a specific region on an On Demand page. |
| `onDemand.getVodRegions` | `vimeo.api.onDemand.getVodRegions` | `read` | Get all the regions on an On Demand page. |
| `onDemand.getVodSeason` | `vimeo.api.onDemand.getVodSeason` | `read` | Get a specific season on an On Demand page. |
| `onDemand.getVodSeasons` | `vimeo.api.onDemand.getVodSeasons` | `read` | Get all the seasons on an On Demand page. |
| `onDemand.getVodSeasonVideos` | `vimeo.api.onDemand.getVodSeasonVideos` | `read` | Get all the videos in a season on an On Demand page. |
| `onDemand.getVodVideo` | `vimeo.api.onDemand.getVodVideo` | `read` | Get a specific video on an On Demand page. |
| `onDemand.getVodVideos` | `vimeo.api.onDemand.getVodVideos` | `read` | Get all the videos on an On Demand page. |
| `onDemand.setVodRegions` | `vimeo.api.onDemand.setVodRegions` | `write` | Add a list of regions to an On Demand page. |
| `personProfiles.activatePersonProfilePicture` | `vimeo.api.personProfiles.activatePersonProfilePicture` | `write` | Activate a person profile thumbnail. |
| `personProfiles.createPersonProfile` | `vimeo.api.personProfiles.createPersonProfile` | `write` | Create a person profile. |
| `personProfiles.createPersonProfilePicture` | `vimeo.api.personProfiles.createPersonProfilePicture` | `write` | Add a thumbnail upload slot for a person profile. |
| `personProfiles.deletePersonProfile` | `vimeo.api.personProfiles.deletePersonProfile` | `destructive` | Delete a person profile. |
| `personProfiles.editPersonProfile` | `vimeo.api.personProfiles.editPersonProfile` | `write` | Edit a person profile. |
| `personProfiles.getPersonProfile` | `vimeo.api.personProfiles.getPersonProfile` | `read` | Get a person profile. |
| `personProfiles.getPersonProfilePictures` | `vimeo.api.personProfiles.getPersonProfilePictures` | `read` | Get all the thumbnails of a person profile. |
| `personProfiles.getPersonProfiles` | `vimeo.api.personProfiles.getPersonProfiles` | `read` | Get all the person profiles of an account. |
| `personProfiles.translatePersonProfileLocalizations` | `vimeo.api.personProfiles.translatePersonProfileLocalizations` | `destructive` | Translate a person profile into its live events. |
| `portfolios.addVideoToPortfolio` | `vimeo.api.portfolios.addVideoToPortfolio` | `write` | Add a video to a portfolio. |
| `portfolios.deleteVideoFromPortfolio` | `vimeo.api.portfolios.deleteVideoFromPortfolio` | `destructive` | Remove a video from a portfolio. |
| `portfolios.getPortfolio` | `vimeo.api.portfolios.getPortfolio` | `read` | Get a specific portfolio. |
| `portfolios.getPortfolios` | `vimeo.api.portfolios.getPortfolios` | `read` | Get all the portfolios that belong to the user. |
| `portfolios.getPortfolioVideo` | `vimeo.api.portfolios.getPortfolioVideo` | `read` | Get a specific video in a portfolio. |
| `portfolios.getPortfolioVideos` | `vimeo.api.portfolios.getPortfolioVideos` | `read` | Get all the videos in a portfolio. |
| `search.federatedSearchUserItems` | `vimeo.api.search.federatedSearchUserItems` | `read` | Get the federated search results of the user's items. |
| `showcases.addFolderToShowcases` | `vimeo.api.showcases.addFolderToShowcases` | `write` | Add folder contents to showcases. |
| `showcases.addVideoToShowcase` | `vimeo.api.showcases.addVideoToShowcase` | `write` | Add a specific video to a showcase. |
| `showcases.copyShowcase` | `vimeo.api.showcases.copyShowcase` | `write` | This method creates a copy of the specified showcase. |
| `showcases.createShowcase` | `vimeo.api.showcases.createShowcase` | `write` | This method creates a new showcase for the specified user. |
| `showcases.createShowcaseCustomThumb` | `vimeo.api.showcases.createShowcaseCustomThumb` | `write` | Add a custom thumbnail to a showcase. |
| `showcases.createShowcaseLogo` | `vimeo.api.showcases.createShowcaseLogo` | `write` | Add a custom logo to a showcase. |
| `showcases.deleteShowcase` | `vimeo.api.showcases.deleteShowcase` | `destructive` | This method deletes the specified showcase. |
| `showcases.deleteShowcaseCustomThumbnail` | `vimeo.api.showcases.deleteShowcaseCustomThumbnail` | `destructive` | Delete a custom showcase thumbnail. |
| `showcases.deleteShowcaseLogo` | `vimeo.api.showcases.deleteShowcaseLogo` | `destructive` | Delete a custom showcase logo. |
| `showcases.editShowcase` | `vimeo.api.showcases.editShowcase` | `write` | This method edits the specified showcase. |
| `showcases.getAvailableShowcaseVideos` | `vimeo.api.showcases.getAvailableShowcaseVideos` | `read` | Get all the user's videos that can be added to or removed from a showcase. |
| `showcases.getAvailableVideoShowcases` | `vimeo.api.showcases.getAvailableVideoShowcases` | `read` | Get all the showcases to which the user can add or remove a specific video. |
| `showcases.getShowcase` | `vimeo.api.showcases.getShowcase` | `read` | Get a specific showcase. |
| `showcases.getShowcaseCustomThumbnail` | `vimeo.api.showcases.getShowcaseCustomThumbnail` | `read` | Get a specific custom showcase thumbnail. |
| `showcases.getShowcaseCustomThumbs` | `vimeo.api.showcases.getShowcaseCustomThumbs` | `read` | Get all the custom thumbnails of a showcase. |
| `showcases.getShowcaseLogo` | `vimeo.api.showcases.getShowcaseLogo` | `read` | Get a specific custom showcase logo. |
| `showcases.getShowcaseLogos` | `vimeo.api.showcases.getShowcaseLogos` | `read` | Get all the custom logos of a showcase. |
| `showcases.getShowcases` | `vimeo.api.showcases.getShowcases` | `read` | Get all the showcases that belong to the user. |
| `showcases.getShowcaseVideo` | `vimeo.api.showcases.getShowcaseVideo` | `read` | Get a specific video in a showcase. |
| `showcases.getShowcaseVideos` | `vimeo.api.showcases.getShowcaseVideos` | `read` | Get all the videos in a showcase. |
| `showcases.removeVideoFromShowcase` | `vimeo.api.showcases.removeVideoFromShowcase` | `destructive` | Remove a video from a showcase. |
| `showcases.replaceShowcaseCustomThumb` | `vimeo.api.showcases.replaceShowcaseCustomThumb` | `write` | Replace a custom showcase thumbnail. |
| `showcases.replaceShowcaseLogo` | `vimeo.api.showcases.replaceShowcaseLogo` | `write` | Replace a custom showcase logo. |
| `showcases.replaceVideosInShowcase` | `vimeo.api.showcases.replaceVideosInShowcase` | `write` | Replace all the videos in a showcase. |
| `showcases.setVideoAsShowcaseFeatured` | `vimeo.api.showcases.setVideoAsShowcaseFeatured` | `write` | Set the featured video of a showcase. |
| `showcases.setVideoAsShowcaseThumbnail` | `vimeo.api.showcases.setVideoAsShowcaseThumbnail` | `write` | Create a thumbnail for a showcase from a showcase video. |
| `showcases.updateShowcases` | `vimeo.api.showcases.updateShowcases` | `write` | Add videos and events to showcases. |
| `tags.getTag` | `vimeo.api.tags.getTag` | `read` | This method returns the specified tag. |
| `teams.backfillTeamCustomMetadata` | `vimeo.api.teams.backfillTeamCustomMetadata` | `write` | Backfill a custom metadata value across a team's videos. |
| `teams.getTeamCustomMetadataIncompleteVideos` | `vimeo.api.teams.getTeamCustomMetadataIncompleteVideos` | `read` | List videos missing mandatory custom metadata. |
| `teams.getTeamCustomMetadataSettings` | `vimeo.api.teams.getTeamCustomMetadataSettings` | `read` | Get a team's custom metadata fields. |
| `teams.getTeamInformation` | `vimeo.api.teams.getTeamInformation` | `read` | Get membership information about a team. |
| `teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId` | `vimeo.api.teams.getTeamInformationForUsersByUserIdTeamUsersByTeamUserId` | `read` | Get membership information about a team. |
| `teams.getTeamRoleInformation` | `vimeo.api.teams.getTeamRoleInformation` | `read` | Get information about the user's role on a team. |
| `teams.updateCustomMetadataFieldOptions` | `vimeo.api.teams.updateCustomMetadataFieldOptions` | `write` | Add, rename, or remove a custom metadata field's allowed values. |
| `teams.upsertCustomMetadataSettings` | `vimeo.api.teams.upsertCustomMetadataSettings` | `write` | Create, update, or delete a team's custom metadata fields. |
| `users.checkIfUserIsFollowing` | `vimeo.api.users.checkIfUserIsFollowing` | `read` | Check if the user is following another user. |
| `users.createPicture` | `vimeo.api.users.createPicture` | `write` | Add a picture to the user's account. |
| `users.deleteFromWatchHistory` | `vimeo.api.users.deleteFromWatchHistory` | `destructive` | Delete a specific video from the user's watch history. |
| `users.deletePicture` | `vimeo.api.users.deletePicture` | `destructive` | Delete a picture from the user's account. |
| `users.deleteWatchHistory` | `vimeo.api.users.deleteWatchHistory` | `destructive` | Delete the user's watch history. |
| `users.editPicture` | `vimeo.api.users.editPicture` | `write` | Edit a picture in the user's account. |
| `users.editUser` | `vimeo.api.users.editUser` | `write` | Edit the user's account. |
| `users.followUser` | `vimeo.api.users.followUser` | `write` | Follow a specific user. |
| `users.followUsers` | `vimeo.api.users.followUsers` | `write` | Follow a list of users. |
| `users.getFeed` | `vimeo.api.users.getFeed` | `read` | Get all the videos in the user's feed. |
| `users.getFollowers` | `vimeo.api.users.getFollowers` | `read` | Get all the followers of the user. |
| `users.getPicture` | `vimeo.api.users.getPicture` | `read` | Get a specific picture that belongs to the user. |
| `users.getPictures` | `vimeo.api.users.getPictures` | `read` | Get all the pictures that belong to the user. |
| `users.getUser` | `vimeo.api.users.getUser` | `read` | This method returns the authenticated user. |
| `users.getUserFollowing` | `vimeo.api.users.getUserFollowing` | `read` | Get all the users who are followed by the user. |
| `users.getWatchHistory` | `vimeo.api.users.getWatchHistory` | `read` | Get all the videos that a user has watched. |
| `users.searchUsers` | `vimeo.api.users.searchUsers` | `read` | This method returns user search results. |
| `users.unfollowUser` | `vimeo.api.users.unfollowUser` | `destructive` | This method causes the authenticated user to stop following another user. |
| `videos.addOrRemoveMultipleAlbums` | `vimeo.api.videos.addOrRemoveMultipleAlbums` | `write` | Add or remove a video from a list of showcases. |
| `videos.addVideoCredit` | `vimeo.api.videos.addVideoCredit` | `write` | Credit a user in a video. |
| `videos.addVideoPrivacyDomain` | `vimeo.api.videos.addVideoPrivacyDomain` | `write` | Add a domain to a video's allowlist. |
| `videos.addVideoPrivacyUser` | `vimeo.api.videos.addVideoPrivacyUser` | `write` | Permit a single user to access an unlisted video. |
| `videos.addVideoPrivacyUsers` | `vimeo.api.videos.addVideoPrivacyUsers` | `write` | Permit a list of users to access an unlisted video. |
| `videos.addVideoTag` | `vimeo.api.videos.addVideoTag` | `write` | Add a specific tag to a video. |
| `videos.addVideoTags` | `vimeo.api.videos.addVideoTags` | `write` | Add a list of tags to a video. |
| `videos.askAiQuestion` | `vimeo.api.videos.askAiQuestion` | `destructive` | Ask a question about a video. |
| `videos.availableUsers` | `vimeo.api.videos.availableUsers` | `read` | Get users who can be credited on a video. |
| `videos.checkIfUserOwnsVideo` | `vimeo.api.videos.checkIfUserOwnsVideo` | `read` | Check if the user owns a video. |
| `videos.checkVideoForTag` | `vimeo.api.videos.checkVideoForTag` | `read` | Check if a tag has been added to a video. |
| `videos.clipTrim` | `vimeo.api.videos.clipTrim` | `write` | Start a trim operation for a video. |
| `videos.copyVideo` | `vimeo.api.videos.copyVideo` | `write` | This method creates a copy of the specified video. |
| `videos.createAnimatedThumbset` | `vimeo.api.videos.createAnimatedThumbset` | `write` | Create a set of animated thumbnails for a video. |
| `videos.createAudioTrack` | `vimeo.api.videos.createAudioTrack` | `write` | Create an audio track for a video version. |
| `videos.createChapter` | `vimeo.api.videos.createChapter` | `write` | Add a chapter to a video. |
| `videos.createChapterThumbnailOrUploadLink` | `vimeo.api.videos.createChapterThumbnailOrUploadLink` | `write` | Generate an upload link or timecode-based thumbnail for a saved video chapter. |
| `videos.createComment` | `vimeo.api.videos.createComment` | `write` | Add a video comment to a video. |
| `videos.createCommentReply` | `vimeo.api.videos.createCommentReply` | `write` | Add a reply to a video comment. |
| `videos.createTextTrack` | `vimeo.api.videos.createTextTrack` | `write` | Add a text track to a video. |
| `videos.createUnsavedChapterThumbnailOrUploadLink` | `vimeo.api.videos.createUnsavedChapterThumbnailOrUploadLink` | `write` | Generate an upload link or timecode-based thumbnail for an unsaved video chapter. |
| `videos.createVideoThumbnail` | `vimeo.api.videos.createVideoThumbnail` | `write` | Add a video thumbnail. |
| `videos.createVideoVersion` | `vimeo.api.videos.createVideoVersion` | `write` | Add a version to a video. |
| `videos.deleteAnimatedThumbset` | `vimeo.api.videos.deleteAnimatedThumbset` | `destructive` | Delete a set of animated thumbnails for a video. |
| `videos.deleteAudioTrack` | `vimeo.api.videos.deleteAudioTrack` | `destructive` | Delete an audio track from a video version. |
| `videos.deleteChapter` | `vimeo.api.videos.deleteChapter` | `destructive` | This method deletes the specified chapter from a video. |
| `videos.deleteChapterThumbnail` | `vimeo.api.videos.deleteChapterThumbnail` | `destructive` | Delete a chapter thumbnail. |
| `videos.deleteComment` | `vimeo.api.videos.deleteComment` | `destructive` | Delete a video comment. |
| `videos.deleteFragments` | `vimeo.api.videos.deleteFragments` | `destructive` | Delete a video's fragments. |
| `videos.deleteTextTrack` | `vimeo.api.videos.deleteTextTrack` | `destructive` | This method deletes the specified text track from a video. |
| `videos.deleteVideo` | `vimeo.api.videos.deleteVideo` | `destructive` | This method deletes the specified video. |
| `videos.deleteVideoCredit` | `vimeo.api.videos.deleteVideoCredit` | `destructive` | Delete the credit for a user in a video. |
| `videos.deleteVideoPrivacyDomain` | `vimeo.api.videos.deleteVideoPrivacyDomain` | `destructive` | Remove a domain from a video's allowlist. |
| `videos.deleteVideoPrivacyUser` | `vimeo.api.videos.deleteVideoPrivacyUser` | `destructive` | Restrict a user from viewing an unlisted video. |
| `videos.deleteVideos` | `vimeo.api.videos.deleteVideos` | `destructive` | Delete a user's videos. |
| `videos.deleteVideoTag` | `vimeo.api.videos.deleteVideoTag` | `destructive` | Remove a tag from a video. |
| `videos.deleteVideoThumbnail` | `vimeo.api.videos.deleteVideoThumbnail` | `destructive` | Delete a video thumbnail. |
| `videos.deleteVideoVersion` | `vimeo.api.videos.deleteVideoVersion` | `destructive` | Delete a video version. |
| `videos.editAiTexttrack` | `vimeo.api.videos.editAiTexttrack` | `destructive` | Edit text track segments. |
| `videos.editAudioTrack` | `vimeo.api.videos.editAudioTrack` | `write` | Edit an audio track for a video version. |
| `videos.editChapter` | `vimeo.api.videos.editChapter` | `write` | This method edits the specified chapter of a video. |
| `videos.editComment` | `vimeo.api.videos.editComment` | `write` | Edit a video comment. |
| `videos.editTextTrack` | `vimeo.api.videos.editTextTrack` | `write` | This method edits the specified text track of a video. |
| `videos.editVideo` | `vimeo.api.videos.editVideo` | `write` | This method edits the specified video. |
| `videos.editVideoCredit` | `vimeo.api.videos.editVideoCredit` | `write` | Edit the credit for a user in a video. |
| `videos.editVideoThumbnail` | `vimeo.api.videos.editVideoThumbnail` | `write` | Edit a video thumbnail. |
| `videos.editVideoVersion` | `vimeo.api.videos.editVideoVersion` | `write` | Edit a video version. |
| `videos.getAiLanguages` | `vimeo.api.videos.getAiLanguages` | `read` | Get supported languages for AI features. |
| `videos.getAiMetadata` | `vimeo.api.videos.getAiMetadata` | `read` | Get AI-generated video metadata. |
| `videos.getAiQuestions` | `vimeo.api.videos.getAiQuestions` | `read` | Get suggested questions for a video. |
| `videos.getAiTranscribeStatus` | `vimeo.api.videos.getAiTranscribeStatus` | `read` | Get AI transcription status for a video. |
| `videos.getAiTranslateDubbingStatus` | `vimeo.api.videos.getAiTranslateDubbingStatus` | `read` | Get AI dubbing status for a video. |
| `videos.getAiTranslateSubtitlesStatus` | `vimeo.api.videos.getAiTranslateSubtitlesStatus` | `read` | Get AI subtitle translation status for a video. |
| `videos.getAllAnimatedThumbset` | `vimeo.api.videos.getAllAnimatedThumbset` | `read` | Get all the animated thumbnails of a video. |
| `videos.getAnimatedThumbset` | `vimeo.api.videos.getAnimatedThumbset` | `read` | Get a specific set of animated thumbnails. |
| `videos.getAnimatedThumbsetStatus` | `vimeo.api.videos.getAnimatedThumbsetStatus` | `read` | Get the status of a set of animated thumbnails. |
| `videos.getAppearances` | `vimeo.api.videos.getAppearances` | `read` | Get all the videos in which the user appears. |
| `videos.getAudioTrack` | `vimeo.api.videos.getAudioTrack` | `read` | Get an audio track for a video version. |
| `videos.getAudiotrackDownloads` | `vimeo.api.videos.getAudiotrackDownloads` | `read` | Get a list of downloadable file links for a video with an alternate audio track. |
| `videos.getAudioTracks` | `vimeo.api.videos.getAudioTracks` | `read` | Get all audio tracks for a video version. |
| `videos.getCcLicenses` | `vimeo.api.videos.getCcLicenses` | `read` | Get all Creative Commons licenses. |
| `videos.getChapter` | `vimeo.api.videos.getChapter` | `read` | Get a specific chapter. |
| `videos.getChapters` | `vimeo.api.videos.getChapters` | `read` | Get all the chapters of a video. |
| `videos.getChapterThumbnail` | `vimeo.api.videos.getChapterThumbnail` | `read` | Get a single chapter thumbnail associated with a saved video chapter. |
| `videos.getChapterThumbnails` | `vimeo.api.videos.getChapterThumbnails` | `read` | Get all the thumbnails associated with a saved video chapter. |
| `videos.getComment` | `vimeo.api.videos.getComment` | `read` | Get a specific video comment. |
| `videos.getCommentReplies` | `vimeo.api.videos.getCommentReplies` | `read` | Get all the replies to a video comment. |
| `videos.getComments` | `vimeo.api.videos.getComments` | `read` | Get all the video comments on a video. |
| `videos.getContentRatings` | `vimeo.api.videos.getContentRatings` | `read` | Get all content ratings. |
| `videos.getFragments` | `vimeo.api.videos.getFragments` | `read` | Get all the fragments for a video. |
| `videos.getLanguages` | `vimeo.api.videos.getLanguages` | `read` | This method returns all available video languages. |
| `videos.getRelatedVideos` | `vimeo.api.videos.getRelatedVideos` | `read` | Get all the related videos of a video. |
| `videos.getReportReasons` | `vimeo.api.videos.getReportReasons` | `read` | Get the reasons that content can be reported. |
| `videos.getTextTrack` | `vimeo.api.videos.getTextTrack` | `read` | Get a specific text track. |
| `videos.getTextTracks` | `vimeo.api.videos.getTextTracks` | `read` | Get all the text tracks of a video. |
| `videos.getTranscript` | `vimeo.api.videos.getTranscript` | `read` | Get transcript segments. |
| `videos.getTranscriptMetadata` | `vimeo.api.videos.getTranscriptMetadata` | `read` | Get the transcript metadata of a text track. |
| `videos.getUnsavedChapterThumbnail` | `vimeo.api.videos.getUnsavedChapterThumbnail` | `read` | Get a single chapter thumbnail associated with an unsaved video chapter. |
| `videos.getVersionThumbnail` | `vimeo.api.videos.getVersionThumbnail` | `read` | Get the thumbnail for a video version. |
| `videos.getVideo` | `vimeo.api.videos.getVideo` | `read` | Get a specific video. |
| `videos.getVideoAlbums` | `vimeo.api.videos.getVideoAlbums` | `read` | Get all the showcases that contain a video. |
| `videos.getVideoCredit` | `vimeo.api.videos.getVideoCredit` | `read` | Get a specific credited user in a video. |
| `videos.getVideoCredits` | `vimeo.api.videos.getVideoCredits` | `read` | Get all the credited users in a video. |
| `videos.getVideoPrivacyDomains` | `vimeo.api.videos.getVideoPrivacyDomains` | `read` | Get all the domains on a video's allowlist. |
| `videos.getVideoPrivacyUsers` | `vimeo.api.videos.getVideoPrivacyUsers` | `read` | Get the users who can access an unlisted video. |
| `videos.getVideoReportingReasons` | `vimeo.api.videos.getVideoReportingReasons` | `read` | Get the reasons that videos can be reported. |
| `videos.getVideos` | `vimeo.api.videos.getVideos` | `read` | Get all the videos that the user has uploaded. |
| `videos.getVideosWithTag` | `vimeo.api.videos.getVideosWithTag` | `read` | Get all the videos with a specific tag. |
| `videos.getVideoTags` | `vimeo.api.videos.getVideoTags` | `read` | Get all the tags of a video. |
| `videos.getVideoThumbnail` | `vimeo.api.videos.getVideoThumbnail` | `read` | Get a specific video thumbnail. |
| `videos.getVideoThumbnails` | `vimeo.api.videos.getVideoThumbnails` | `read` | Get all the thumbnails of a video. |
| `videos.getVideoVersion` | `vimeo.api.videos.getVideoVersion` | `read` | Get a specific video version. |
| `videos.getVideoVersions` | `vimeo.api.videos.getVideoVersions` | `read` | Get all the versions of a video. |
| `videos.putFragments` | `vimeo.api.videos.putFragments` | `write` | Update a video's fragments. |
| `videos.searchVideos` | `vimeo.api.videos.searchVideos` | `read` | This method returns all the videos that match custom search criteria. |
| `videos.setChapterThumbnailActive` | `vimeo.api.videos.setChapterThumbnailActive` | `write` | Set a chapter thumbnail as active. |
| `videos.startAiTranscribe` | `vimeo.api.videos.startAiTranscribe` | `destructive` | Start AI transcription for a video. |
| `videos.startAiTranslateDubbing` | `vimeo.api.videos.startAiTranslateDubbing` | `destructive` | Start AI audio dubbing for a video. |
| `videos.startAiTranslateSubtitles` | `vimeo.api.videos.startAiTranslateSubtitles` | `destructive` | Start AI subtitle translation for a video. |
| `videos.updateVideoCustomMetadata` | `vimeo.api.videos.updateVideoCustomMetadata` | `write` | Set custom metadata values for a video. |
| `videos.uploadVideo` | `vimeo.api.videos.uploadVideo` | `write` | This method begins the video upload process for the authenticated user. |
| `watchLaterQueue.addVideoToWatchLater` | `vimeo.api.watchLaterQueue.addVideoToWatchLater` | `write` | Add a video to the user's Watch Later queue. |
| `watchLaterQueue.checkWatchLaterQueue` | `vimeo.api.watchLaterQueue.checkWatchLaterQueue` | `read` | Check if the user has added a video to their Watch Later queue. |
| `watchLaterQueue.deleteVideoFromWatchLater` | `vimeo.api.watchLaterQueue.deleteVideoFromWatchLater` | `destructive` | Remove a video from the user's Watch Later queue. |
| `watchLaterQueue.getWatchLaterQueue` | `vimeo.api.watchLaterQueue.getWatchLaterQueue` | `read` | Get all the videos in the user's Watch Later queue. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vimeo

## License

Apache-2.0
