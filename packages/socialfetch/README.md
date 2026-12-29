# @corsair-dev/socialfetch

Social Fetch plugin for Corsair: public data from TikTok, Instagram, YouTube, X, LinkedIn, Reddit and 80 more platforms, with monitors, saved searches and signed webhooks.

## Install

```bash
pnpm add @corsair-dev/socialfetch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `socialfetch.api.account.getBalance` | `read` | Get remaining credit balance before running large batches of metered tools. |
| `account.whoami` | `socialfetch.api.account.whoami` | `read` | Get the authenticated API account for this session. |
| `airbnb.getListing` | `socialfetch.api.airbnb.getListing` | `read` | Get an Airbnb listing by id. Cost: 1 credit. |
| `airbnb.getListingAvailability` | `socialfetch.api.airbnb.getListingAvailability` | `read` | Get an Airbnb listing's availability calendar day by day, with minimum and maximum stays. Cost: 1 credit. |
| `airbnb.listListingReviews` | `socialfetch.api.airbnb.listListingReviews` | `read` | List guest reviews for an Airbnb listing. Cost: 1 credit. |
| `airbnb.searchStays` | `socialfetch.api.airbnb.searchStays` | `read` | Search Airbnb stays in a place for your dates and guests. Cost: 1 credit. |
| `amazon.getShop` | `socialfetch.api.amazon.getShop` | `read` | Get a creator Amazon Shop storefront by URL. Cost: 1 credit. |
| `appleAppStore.getApp` | `socialfetch.api.appleAppStore.getApp` | `read` | Get an Apple App Store app by app id or bundle id. Cost: 1 credit. |
| `appleAppStore.getAppDetails` | `socialfetch.api.appleAppStore.getAppDetails` | `read` | Get Apple App Store app details like rating histogram and version history. Cost: 1 credit. |
| `appleAppStore.getApps` | `socialfetch.api.appleAppStore.getApps` | `read` | Get up to 200 Apple App Store apps in one request. Cost: 1 credit per app reference; up to 200 app references per request; max 200 credits; an app reference that isn't found is still charged. |
| `appleAppStore.getDeveloper` | `socialfetch.api.appleAppStore.getDeveloper` | `read` | Get an App Store developer and every app they publish. Cost: 1 credit. |
| `appleAppStore.listCharts` | `socialfetch.api.appleAppStore.listCharts` | `read` | List Apple App Store charts with full app records. Cost: 1 credit. |
| `appleAppStore.listInAppPurchases` | `socialfetch.api.appleAppStore.listInAppPurchases` | `read` | List in-app purchases and subscriptions an Apple App Store app sells. Cost: 1 credit. |
| `appleAppStore.listReviews` | `socialfetch.api.appleAppStore.listReviews` | `read` | List customer reviews for an Apple App Store app with developer replies. Cost: 1 credit. |
| `appleAppStore.searchApps` | `socialfetch.api.appleAppStore.searchApps` | `read` | Search the App Store for apps by keyword in any storefront, up to 200 results. Cost: 1 credit. |
| `appleMusic.getAlbum` | `socialfetch.api.appleMusic.getAlbum` | `read` | Get an Apple Music album by id or album URL. Cost: 1 credit. |
| `appleMusic.getArtist` | `socialfetch.api.appleMusic.getArtist` | `read` | Get an Apple Music artist by id or artist URL. Cost: 1 credit. |
| `appleMusic.getTrack` | `socialfetch.api.appleMusic.getTrack` | `read` | Get an Apple Music track by id or track URL. Cost: 1 credit. |
| `appleMusic.search` | `socialfetch.api.appleMusic.search` | `read` | Search the Apple Music catalog by keyword. Cost: 1 credit. |
| `behance.getFreelanceBrief` | `socialfetch.api.behance.getFreelanceBrief` | `read` | Get a Behance freelance brief by id. Cost: 1 credit. |
| `behance.getProfile` | `socialfetch.api.behance.getProfile` | `read` | Get a Behance person or team profile by username. Cost: 1 credit. |
| `behance.getProject` | `socialfetch.api.behance.getProject` | `read` | Get a Behance project's id, name, URL, owners, covers, colour and downloadable source files. Cost: 1 credit. |
| `behance.getTag` | `socialfetch.api.behance.getTag` | `read` | Get a Behance tag and the projects carrying downloadable source files under it. Cost: 1 credit. |
| `behance.listFeatured` | `socialfetch.api.behance.listFeatured` | `read` | List the current featured Behance projects with their covers and publish dates. Cost: 1 credit. |
| `behance.listFreelanceBriefs` | `socialfetch.api.behance.listFreelanceBriefs` | `read` | List current Behance freelance briefs, one page at a time. Cost: 1 credit. |
| `behance.listProfileProjects` | `socialfetch.api.behance.listProfileProjects` | `read` | List a Behance profile's most recent projects. Cost: 1 credit. |
| `behance.listProjectsRecent` | `socialfetch.api.behance.listProjectsRecent` | `read` | List recently published Behance projects, one page at a time. Cost: 1 credit. |
| `behance.listTags` | `socialfetch.api.behance.listTags` | `read` | List Behance tags, one page at a time. Cost: 1 credit. |
| `bing.checkRank` | `socialfetch.api.bing.checkRank` | `read` | Check where a site ranks in Bing's web results for a keyword, up to 100 results deep. Cost: 1 credit. |
| `bing.searchVideos` | `socialfetch.api.bing.searchVideos` | `read` | Search Bing Videos by keyword, market and time. Cost: 1 credit. |
| `bing.searchWeb` | `socialfetch.api.bing.searchWeb` | `read` | Search Bing web results by keyword, market and time. Cost: 1 credit. |
| `bing.suggestSearches` | `socialfetch.api.bing.suggestSearches` | `read` | List Bing's search suggestions for the start of a query, in any market. Cost: 1 credit. |
| `bluesky.getPost` | `socialfetch.api.bluesky.getPost` | `read` | Get a single Bluesky post by URL. Cost: 1 credit. |
| `bluesky.getProfile` | `socialfetch.api.bluesky.getProfile` | `read` | Get a Bluesky profile for a creator or account. Cost: 1 credit. |
| `bluesky.getProfilePosts` | `socialfetch.api.bluesky.getProfilePosts` | `read` | List posts from a Bluesky profile by handle. Cost: 1 credit. |
| `bluesky.searchPosts` | `socialfetch.api.bluesky.searchPosts` | `read` | Search Bluesky posts by text, with filters for language, author, date, link and tag. Cost: 1 credit. |
| `booking.getProperty` | `socialfetch.api.booking.getProperty` | `read` | Get a Booking.com property's details. Cost: 1 credit. |
| `booking.listPropertyReviews` | `socialfetch.api.booking.listPropertyReviews` | `read` | List guest reviews for a Booking.com property. Cost: 1 credit. |
| `booking.searchProperties` | `socialfetch.api.booking.searchProperties` | `read` | Search Booking.com properties for a destination and stay. Cost: 1 credit. |
| `composites.getComments` | `socialfetch.api.composites.getComments` | `read` | List every comment under a TikTok, Instagram, YouTube, Reddit, X or Facebook post from its URL, with replies when includeReplies=true, in one shape, page by page with a cursor. Each page bills at its platform endpoint's rate; dryRun=true returns the quote for 0 credits. Cost: Each page of comments or replies bills at its platform endpoint's credit rate; a dry run (dryRun=true) returns the quote for 0 credits; never more than the quote; failed pages are refunded; see meta.creditsCharged for the total. |
| `composites.getCreatorCard` | `socialfetch.api.composites.getCreatorCard` | `read` | Get one creator's accounts across TikTok, Instagram, YouTube, X, Threads, Twitch and more from a handle or profile link on one, each with its profile basics and how it was found: only accounts the creator links themselves, or the same handle linking back. 10 credits a card, nothing when the creator isn't found; dryRun=true returns the quote for 0 credits. Cost: 10 credits for a card, whatever it finds; nothing when the creator isn't found; a dry run (dryRun=true) returns the quote for 0 credits; see meta.creditsCharged for the total. |
| `composites.getProfileEverywhere` | `socialfetch.api.composites.getProfileEverywhere` | `read` | Look up one handle on TikTok, Instagram and YouTube in one call. dryRun=true returns the quote for 0 credits; failed lookups are refunded, and the receipt lists each call. Cost: Each platform looked up bills at its own endpoint's credit rate; a dry run (dryRun=true) returns the quote for 0 credits; never more than the quote; failed lookups are refunded; see meta.creditsCharged for the total. |
| `composites.searchBrandMentions` | `socialfetch.api.composites.searchBrandMentions` | `read` | Find a brand's public mentions on Reddit, X, YouTube, TikTok and Threads over the last 1 to 30 days, each with author, date, text, link, engagement and free AI labels (question, complaint, purchase intent, sponsored, sentiment), plus a summary: mentions per platform, the sentiment split and the top complaints and questions. Instagram is searched only when asked for: its search has no date filter, so recent mentions are often missing. Cost: 4 credits for each platform searched (20 for the 5 searched by default); a platform whose search fails costs nothing; AI labels are free; a dry run (dryRun=true) returns the quote for 0 credits; see meta.creditsCharged for the total. |
| `composites.searchCreators` | `socialfetch.api.composites.searchCreators` | `read` | Find creators on TikTok, Instagram and YouTube by topic, country, followers and views, each with a fit score, median views, engagement and the contact email they publish, page by page with a cursor. 5 credits a call that searches, 10 per creator, 15 more with an email; dryRun=true returns the quote for 0 credits. Cost: 5 credits for each call that searches, even one that finds nobody; 10 credits for each creator returned; 15 more for each creator returned with a public contact email; a dry run (dryRun=true) returns the quote for 0 credits; never more than the quote; creators not found are refunded; see meta.creditsCharged for the total. |
| `composites.vetCreator` | `socialfetch.api.composites.vetCreator` | `read` | Vet a TikTok, Instagram or YouTube creator from their public profile and recent posts: engagement, authenticity signals with their rules, posting cadence, sponsored-post share and brand-safety keyword matches. 25 credits a vet, nothing when the creator isn't found or is private. Nothing is charged if the creator has no public posts. dryRun=true returns the quote for 0 credits. Cost: 25 credits for a vet; nothing when the creator isn't found or is private; nothing is charged if the creator has no public posts; a dry run (dryRun=true) returns the quote for 0 credits; see meta.creditsCharged for the total. |
| `cosmos.getCollection` | `socialfetch.api.cosmos.getCollection` | `read` | Get a Cosmos collection by URL. Cost: 1 credit. |
| `cosmos.getPost` | `socialfetch.api.cosmos.getPost` | `read` | Get a Cosmos post by URL. Cost: 1 credit. |
| `cosmos.getProfile` | `socialfetch.api.cosmos.getProfile` | `read` | Get a Cosmos profile by handle. Cost: 1 credit. |
| `cosmos.listCollectionPosts` | `socialfetch.api.cosmos.listCollectionPosts` | `read` | List the latest posts in a Cosmos collection by its URL. Cost: 1 credit. |
| `cosmos.listProfileCollections` | `socialfetch.api.cosmos.listProfileCollections` | `read` | List a Cosmos profile's public collections with their covers and sizes. Cost: 1 credit. |
| `cosmos.listProfilePosts` | `socialfetch.api.cosmos.listProfilePosts` | `read` | List a Cosmos profile's latest public posts with their media and sources. Cost: 1 credit. |
| `cosmos.searchPosts` | `socialfetch.api.cosmos.searchPosts` | `read` | Search Cosmos posts by meaning, with their media and sources. Cost: 1 credit. |
| `dailymotion.getPlaylist` | `socialfetch.api.dailymotion.getPlaylist` | `read` | Get a Dailymotion playlist and a page of its videos. Cost: 1 credit. |
| `dailymotion.getShortsFeed` | `socialfetch.api.dailymotion.getShortsFeed` | `read` | List a feed of Dailymotion's short videos for a country. Cost: 1 credit. |
| `dailymotion.getUser` | `socialfetch.api.dailymotion.getUser` | `read` | Get a Dailymotion user profile. Cost: 1 credit. |
| `dailymotion.getVideo` | `socialfetch.api.dailymotion.getVideo` | `read` | Get a Dailymotion video by id. Cost: 1 credit. |
| `dailymotion.getVideoSubtitles` | `socialfetch.api.dailymotion.getVideoSubtitles` | `read` | List the subtitle tracks (languages) of a Dailymotion video. Cost: 1 credit. |
| `dailymotion.getVideoTranscript` | `socialfetch.api.dailymotion.getVideoTranscript` | `read` | Get the timecoded transcript of a Dailymotion video, where one exists. Cost: 1 credit. |
| `dailymotion.listCategoryVideos` | `socialfetch.api.dailymotion.listCategoryVideos` | `read` | List the videos of a Dailymotion category, in Dailymotion's order. Cost: 1 credit. |
| `dailymotion.listChannels` | `socialfetch.api.dailymotion.listChannels` | `read` | List the 17 Dailymotion categories (Dailymotion also calls them channels). Cost: 1 credit. |
| `dailymotion.listCommentReplies` | `socialfetch.api.dailymotion.listCommentReplies` | `read` | List the replies to one comment on a Dailymotion video. Cost: 1 credit. |
| `dailymotion.listHashtagVideos` | `socialfetch.api.dailymotion.listHashtagVideos` | `read` | List the newest Dailymotion videos that use a hashtag. Cost: 1 credit. |
| `dailymotion.listRelatedVideos` | `socialfetch.api.dailymotion.listRelatedVideos` | `read` | List the videos Dailymotion relates to a video. Cost: 1 credit. |
| `dailymotion.listUserFollowers` | `socialfetch.api.dailymotion.listUserFollowers` | `read` | List the followers of a Dailymotion user. Cost: 1 credit. |
| `dailymotion.listUserFollowing` | `socialfetch.api.dailymotion.listUserFollowing` | `read` | List the accounts a Dailymotion user follows. Cost: 1 credit. |
| `dailymotion.listUserPlaylists` | `socialfetch.api.dailymotion.listUserPlaylists` | `read` | List a Dailymotion user's playlists. Cost: 1 credit. |
| `dailymotion.listUserVideos` | `socialfetch.api.dailymotion.listUserVideos` | `read` | List a Dailymotion user's videos, with a time window to go past the 1,000-video limit. Cost: 1 credit. |
| `dailymotion.listVideoComments` | `socialfetch.api.dailymotion.listVideoComments` | `read` | List the comments on a Dailymotion video, each with its first replies. Cost: 1 credit. |
| `dailymotion.searchUsers` | `socialfetch.api.dailymotion.searchUsers` | `read` | Search Dailymotion users by name, optionally only partners or verified users. Cost: 1 credit. |
| `dailymotion.searchVideos` | `socialfetch.api.dailymotion.searchVideos` | `read` | Search Dailymotion videos by term, category, language, country, tag, duration and time window. Cost: 1 credit. |
| `deezer.getAlbum` | `socialfetch.api.deezer.getAlbum` | `read` | Get a Deezer album by id. Cost: 1 credit. |
| `deezer.getAlbumByUpc` | `socialfetch.api.deezer.getAlbumByUpc` | `read` | Get a Deezer album from its UPC or EAN barcode, with the same fields as the album lookup. Cost: 1 credit. |
| `deezer.getAlbums` | `socialfetch.api.deezer.getAlbums` | `read` | Get up to 200 Deezer albums in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged. |
| `deezer.getArtist` | `socialfetch.api.deezer.getArtist` | `read` | Get a Deezer artist by id. Cost: 1 credit. |
| `deezer.getArtistMix` | `socialfetch.api.deezer.getArtistMix` | `read` | Get a Deezer mix of tracks by an artist and similar artists. Cost: 1 credit. |
| `deezer.getArtists` | `socialfetch.api.deezer.getArtists` | `read` | Get up to 200 Deezer artists in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged. |
| `deezer.getCharts` | `socialfetch.api.deezer.getCharts` | `read` | Get a Deezer chart of tracks, albums, artists, playlists or podcasts, with a country for the tracks chart. Cost: 1 credit. |
| `deezer.getEpisode` | `socialfetch.api.deezer.getEpisode` | `read` | Get a Deezer podcast episode with the publisher's own audio link. Cost: 1 credit. |
| `deezer.getEvent` | `socialfetch.api.deezer.getEvent` | `read` | Get one upcoming Deezer concert or festival with venue and artists. Cost: 1 credit. |
| `deezer.getOembed` | `socialfetch.api.deezer.getOembed` | `read` | Get the embed code and thumbnail for a Deezer track, album, playlist, podcast or episode page URL. Cost: 1 credit. |
| `deezer.getPages` | `socialfetch.api.deezer.getPages` | `read` | Get one of Deezer's editorial pages (home, charts, moods, genres, radios, podcasts or a channel) as sections of items. Cost: 1 credit. |
| `deezer.getPlaylist` | `socialfetch.api.deezer.getPlaylist` | `read` | Get a Deezer playlist's details. Cost: 1 credit. |
| `deezer.getPlaylists` | `socialfetch.api.deezer.getPlaylists` | `read` | Get up to 200 public Deezer playlists in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged. |
| `deezer.getShow` | `socialfetch.api.deezer.getShow` | `read` | Get a Deezer podcast show by id. Cost: 1 credit. |
| `deezer.getStation` | `socialfetch.api.deezer.getStation` | `read` | Get an internet radio station on Deezer with the station's own stream links by bit rate. Cost: 1 credit. |
| `deezer.getTrack` | `socialfetch.api.deezer.getTrack` | `read` | Get a Deezer track by id. Cost: 1 credit. |
| `deezer.getTrackByIsrc` | `socialfetch.api.deezer.getTrackByIsrc` | `read` | Get a Deezer track from its ISRC recording code, with the same fields as the track lookup. Cost: 1 credit. |
| `deezer.getTrackLyrics` | `socialfetch.api.deezer.getTrackLyrics` | `read` | Get a Deezer track's lyrics, or none when Deezer shows no lyrics. Lyrics Deezer withholds from signed-out visitors are unavailable and cost no credits. Cost: 1 credit. |
| `deezer.getTracks` | `socialfetch.api.deezer.getTracks` | `read` | Get up to 200 Deezer tracks in one request; ids that match nothing are listed. Cost: 1 credit per id; up to 200 ids per request; max 200 credits; an id Deezer does not know is still charged. |
| `deezer.getUser` | `socialfetch.api.deezer.getUser` | `read` | Get a Deezer account's public profile. Cost: 1 credit. |
| `deezer.listArtistAlbums` | `socialfetch.api.deezer.listArtistAlbums` | `read` | List a Deezer artist's releases or appearances. Cost: 1 credit. |
| `deezer.listArtistEvents` | `socialfetch.api.deezer.listArtistEvents` | `read` | List upcoming Deezer artist concerts and festivals. Cost: 1 credit. |
| `deezer.listArtistPlaylists` | `socialfetch.api.deezer.listArtistPlaylists` | `read` | List the playlists that feature a Deezer artist, up to 100. Cost: 1 credit. |
| `deezer.listArtistTopTracks` | `socialfetch.api.deezer.listArtistTopTracks` | `read` | List a Deezer artist's most played tracks, up to 100. Cost: 1 credit. |
| `deezer.listEvents` | `socialfetch.api.deezer.listEvents` | `read` | Search upcoming Deezer concerts and festivals by place or act. Cost: 1 credit. |
| `deezer.listGenreArtists` | `socialfetch.api.deezer.listGenreArtists` | `read` | List the artists Deezer features in a genre, up to 50. Cost: 1 credit. |
| `deezer.listGenres` | `socialfetch.api.deezer.listGenres` | `read` | List every Deezer genre, named in the language you ask for. Cost: 1 credit. |
| `deezer.listPlaylistTracks` | `socialfetch.api.deezer.listPlaylistTracks` | `read` | List a Deezer playlist's tracks in order with the date each was added, up to 1,000 per page. Cost: 1 credit. |
| `deezer.listRadios` | `socialfetch.api.deezer.listRadios` | `read` | List Deezer's genre and mood radios, or those of one genre. Cost: 1 credit. |
| `deezer.listRadioTracks` | `socialfetch.api.deezer.listRadioTracks` | `read` | Get about 25 tracks from a Deezer radio. Cost: 1 credit. |
| `deezer.listRelatedArtists` | `socialfetch.api.deezer.listRelatedArtists` | `read` | List up to 40 artists Deezer relates to an artist. Cost: 1 credit. |
| `deezer.listShowEpisodes` | `socialfetch.api.deezer.listShowEpisodes` | `read` | List the episodes of a Deezer podcast show, newest first, with paging. Cost: 1 credit. |
| `deezer.listUserConnections` | `socialfetch.api.deezer.listUserConnections` | `read` | List the accounts that follow a Deezer account, or that it follows. Cost: 1 credit. |
| `deezer.listUserLibrary` | `socialfetch.api.deezer.listUserLibrary` | `read` | List a Deezer account's favourite albums, artists or tracks. Cost: 1 credit. |
| `deezer.listUserPlaylists` | `socialfetch.api.deezer.listUserPlaylists` | `read` | List a Deezer account's public playlists. Cost: 1 credit. |
| `deezer.search` | `socialfetch.api.deezer.search` | `read` | Search Deezer for tracks, artists, albums, playlists, podcasts, episodes, radio stations and accounts. Cost: 1 credit. |
| `devTo.getArticle` | `socialfetch.api.devTo.getArticle` | `read` | Get a Dev.to post with its full Markdown and HTML body. Cost: 1 credit. |
| `devTo.getArticleDetails` | `socialfetch.api.devTo.getArticleDetails` | `read` | Get Dev.to post details: series parts, comment ids and comment reactions. Cost: 1 credit. |
| `devTo.getComment` | `socialfetch.api.devTo.getComment` | `read` | Get one Dev.to comment with its replies. Cost: 1 credit. |
| `devTo.getOrganization` | `socialfetch.api.devTo.getOrganization` | `read` | Get a Dev.to organization by username. Cost: 1 credit. |
| `devTo.getPodcastEpisode` | `socialfetch.api.devTo.getPodcastEpisode` | `read` | Get a Dev.to podcast episode's audio, publish date and show notes. Cost: 1 credit. |
| `devTo.getTag` | `socialfetch.api.devTo.getTag` | `read` | Get a Dev.to tag with its guidelines and about text. Cost: 1 credit. |
| `devTo.getTrend` | `socialfetch.api.devTo.getTrend` | `read` | Get a trending Dev.to topic with its top posts. Cost: 1 credit. |
| `devTo.getUser` | `socialfetch.api.devTo.getUser` | `read` | Get a Dev.to user's name, bio, links and join date. Cost: 1 credit. |
| `devTo.getUserProfile` | `socialfetch.api.devTo.getUserProfile` | `read` | Get a Dev.to user profile. Cost: 1 credit. |
| `devTo.listArticleComments` | `socialfetch.api.devTo.listArticleComments` | `read` | List the comments and replies on a Dev.to post or podcast episode. Cost: 1 credit. |
| `devTo.listArticles` | `socialfetch.api.devTo.listArticles` | `read` | List Dev.to posts: the feed, a tag, a user, a series, or the top posts of a period. Cost: 1 credit. |
| `devTo.listCommunities` | `socialfetch.api.devTo.listCommunities` | `read` | List the communities that run on Dev.to. Cost: 1 credit. |
| `devTo.listEvents` | `socialfetch.api.devTo.listEvents` | `read` | List Dev.to challenges, live streams and other events. Cost: 1 credit. |
| `devTo.listFeed` | `socialfetch.api.devTo.listFeed` | `read` | List the public Dev.to home feed, with the top comments under each post. Cost: 1 credit. |
| `devTo.listOrganizationMembers` | `socialfetch.api.devTo.listOrganizationMembers` | `read` | List the members of a Dev.to organization. Cost: 1 credit. |
| `devTo.listOrganizations` | `socialfetch.api.devTo.listOrganizations` | `read` | List Dev.to organizations. Cost: 1 credit. |
| `devTo.listPodcastEpisodes` | `socialfetch.api.devTo.listPodcastEpisodes` | `read` | List the episodes of a podcast hosted on Dev.to. Cost: 1 credit. |
| `devTo.listTags` | `socialfetch.api.devTo.listTags` | `read` | List Dev.to tags, most used first. Cost: 1 credit. |
| `devTo.listTrends` | `socialfetch.api.devTo.listTrends` | `read` | List the topics trending on Dev.to. Cost: 1 credit. |
| `devTo.listVideos` | `socialfetch.api.devTo.listVideos` | `read` | List Dev.to posts that carry a video. Cost: 1 credit. |
| `devTo.searchArticles` | `socialfetch.api.devTo.searchArticles` | `read` | Search Dev.to posts by keyword. Cost: 1 credit. |
| `discord.getAnnouncement` | `socialfetch.api.discord.getAnnouncement` | `read` | Get one public Discord announcement post by channel and message id. Cost: 1 credit. |
| `discord.getApplication` | `socialfetch.api.discord.getApplication` | `read` | Get a public Discord application record, with its app-directory detail when the application is discoverable. Cost: 1 credit. |
| `discord.getGame` | `socialfetch.api.discord.getGame` | `read` | Get a Discord game page by application id. Cost: 1 credit. |
| `discord.getInvite` | `socialfetch.api.discord.getInvite` | `read` | Get a Discord invite's live member and online counts, the server behind it, its boosts, tag, traits and games. Cost: 1 credit. |
| `discord.getServer` | `socialfetch.api.discord.getServer` | `read` | Get a Discord server's public page. Cost: 1 credit. |
| `discord.getServerWidget` | `socialfetch.api.discord.getServerWidget` | `read` | Get a Discord server's public widget. Cost: 1 credit. |
| `discord.getTemplate` | `socialfetch.api.discord.getTemplate` | `read` | Get a Discord guild template by code. Cost: 1 credit. |
| `discord.listAnnouncementIndex` | `socialfetch.api.discord.listAnnouncementIndex` | `read` | List public announcement channel and post ids from the public Discord catalogue. Cost: 1 credit. |
| `discord.listAnnouncements` | `socialfetch.api.discord.listAnnouncements` | `read` | List the latest public posts of a Discord announcement channel. Cost: 1 credit. |
| `discord.listApplicationCollections` | `socialfetch.api.discord.listApplicationCollections` | `read` | List Discord's curated app-directory collections and the applications in each. Cost: 1 credit. |
| `discord.listApplicationIndex` | `socialfetch.api.discord.listApplicationIndex` | `read` | List application ids from the public Discord app-directory catalogue. Cost: 1 credit. |
| `discord.listGameIndex` | `socialfetch.api.discord.listGameIndex` | `read` | List game ids and slugs from the public Discord game catalogue. Cost: 1 credit. |
| `discord.listServerIndex` | `socialfetch.api.discord.listServerIndex` | `read` | List Discord server ids and slugs from the public directory. Cost: 1 credit. |
| `discord.listServers` | `socialfetch.api.discord.listServers` | `read` | List the public Discord server directory by category, with the largest servers first on the first page. Cost: 1 credit. |
| `discord.listSimilarApplications` | `socialfetch.api.discord.listSimilarApplications` | `read` | List the applications Discord's app directory shows as similar to one application, paged. Cost: 1 credit. |
| `discord.listTrendingGames` | `socialfetch.api.discord.listTrendingGames` | `read` | List Discord's ten weekly trending games, by week and optional category, with their official servers. Cost: 1 credit. |
| `discord.searchServers` | `socialfetch.api.discord.searchServers` | `read` | Search the public Discord server directory by relevance, with an optional category filter. Cost: 1 credit. |
| `douyin.getProfile` | `socialfetch.api.douyin.getProfile` | `read` | Get a Douyin profile by user id or link. Cost: 1 credit; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free. |
| `douyin.getTrending` | `socialfetch.api.douyin.getTrending` | `read` | Get Douyin's hot search board: about 50 trending phrases with heat scores, plus the rising list. Cost: 1 credit. |
| `douyin.getVideo` | `socialfetch.api.douyin.getVideo` | `read` | Get a Douyin video or photo post by URL. Cost: 1 credit; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free. |
| `douyin.listProfileVideos` | `socialfetch.api.douyin.listProfileVideos` | `read` | List the videos Douyin shows signed-out visitors on a creator's page. The list can lag the creator's newest posts by days. Cost: 2 credits; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free. |
| `douyin.listVideoComments` | `socialfetch.api.douyin.listVideoComments` | `read` | List a Douyin video's comments, paged with a cursor. Cost: 1 credit; a not-found answer is still charged, except a v.douyin.com short link that leads nowhere, which is free. |
| `dribbble.getBrief` | `socialfetch.api.dribbble.getBrief` | `read` | Get a Dribbble project brief by id. Cost: 1 credit. |
| `dribbble.getCollection` | `socialfetch.api.dribbble.getCollection` | `read` | Get Dribbble collection details and a page of its shots with likes and views. Cost: 1 credit. |
| `dribbble.getJob` | `socialfetch.api.dribbble.getJob` | `read` | Get a Dribbble job listing by id. Cost: 1 credit. |
| `dribbble.getProfile` | `socialfetch.api.dribbble.getProfile` | `read` | Get a Dribbble profile by handle. Cost: 1 credit. |
| `dribbble.getProfileReviews` | `socialfetch.api.dribbble.getProfileReviews` | `read` | List ratings and reviews for a Dribbble profile. Cost: 1 credit. |
| `dribbble.getService` | `socialfetch.api.dribbble.getService` | `read` | Get a Dribbble service by id. Cost: 1 credit. |
| `dribbble.getStory` | `socialfetch.api.dribbble.getStory` | `read` | Get a Dribbble story by slug. Cost: 1 credit. |
| `dribbble.listProfileArticles` | `socialfetch.api.dribbble.listProfileArticles` | `read` | List articles published by a Dribbble profile. Cost: 1 credit. |
| `dribbble.listProfileCollections` | `socialfetch.api.dribbble.listProfileCollections` | `read` | List Dribbble profile collections with shot and designer counts and cover images. Cost: 1 credit. |
| `dribbble.listProfileMembers` | `socialfetch.api.dribbble.listProfileMembers` | `read` | List members of a Dribbble team. Cost: 1 credit. |
| `dribbble.listProfileServices` | `socialfetch.api.dribbble.listProfileServices` | `read` | List services offered by a Dribbble profile. Cost: 1 credit. |
| `dribbble.listProfileShots` | `socialfetch.api.dribbble.listProfileShots` | `read` | List shots from a Dribbble profile, newest or popular. Cost: 1 credit. |
| `dribbble.listStories` | `socialfetch.api.dribbble.listStories` | `read` | List Dribbble stories. Cost: 1 credit. |
| `dribbble.searchBriefs` | `socialfetch.api.dribbble.searchBriefs` | `read` | Search Dribbble project briefs by keyword and filters. Cost: 1 credit. |
| `dribbble.searchDesigners` | `socialfetch.api.dribbble.searchDesigners` | `read` | Search Dribbble designers by keyword and filters. Cost: 1 credit. |
| `dribbble.searchJobs` | `socialfetch.api.dribbble.searchJobs` | `read` | Search Dribbble jobs by query, location and employment type. Cost: 1 credit. |
| `dribbble.searchServices` | `socialfetch.api.dribbble.searchServices` | `read` | Search Dribbble services by keyword and filters. Cost: 1 credit. |
| `duckDuckGo.checkRank` | `socialfetch.api.duckDuckGo.checkRank` | `read` | Check where a site ranks in DuckDuckGo's web results for a keyword, up to 200 results deep. Cost: 1 credit. |
| `duckDuckGo.getInstantAnswer` | `socialfetch.api.duckDuckGo.getInstantAnswer` | `read` | Get DuckDuckGo's instant answer for a topic. Cost: 1 credit. |
| `duckDuckGo.searchImages` | `socialfetch.api.duckDuckGo.searchImages` | `read` | Search DuckDuckGo Images by keyword and region, filtered by size, colour, type, layout, licence and date, with each image's size and source page. Cost: 1 credit. |
| `duckDuckGo.searchNews` | `socialfetch.api.duckDuckGo.searchNews` | `read` | Search DuckDuckGo News by keyword, region and time. Cost: 1 credit. |
| `duckDuckGo.searchVideos` | `socialfetch.api.duckDuckGo.searchVideos` | `read` | Search DuckDuckGo Videos by keyword and region. Cost: 1 credit. |
| `duckDuckGo.searchWeb` | `socialfetch.api.duckDuckGo.searchWeb` | `read` | Search DuckDuckGo's web results by keyword, region and time, with sponsored results apart and cursor paging. Cost: 1 credit. |
| `duckDuckGo.suggestSearches` | `socialfetch.api.duckDuckGo.suggestSearches` | `read` | List DuckDuckGo's search suggestions for the start of a query, in any region. Cost: 1 credit. |
| `economy.getConsumerSpend` | `socialfetch.api.economy.getConsumerSpend` | `read` | Get household spending for up to 10 European countries by category (food, housing, transport and more) and year, in euro, per person or as a share, with the publisher's credit line. Cost: 1 credit. |
| `economy.getGovernmentSpend` | `socialfetch.api.economy.getGovernmentSpend` | `read` | Get US federal spending summed by state, county or country for a date window, filtered by award type, industry (NAICS), product or service (PSC) and keyword. Cost: 1 credit. |
| `economy.getImports` | `socialfetch.api.economy.getImports` | `read` | Get a US importer's sea shipments by company name. Cost: 1 credit. |
| `economy.getTourismSpend` | `socialfetch.api.economy.getTourismSpend` | `read` | Get what residents of up to 10 European countries spend on trips by category (transport, accommodation, restaurants and more) and year, filtered by purpose, destination and trip length. Cost: 1 credit. |
| `economy.searchGovernmentContracts` | `socialfetch.api.economy.searchGovernmentContracts` | `read` | Search US federal contract awards by recipient, keyword, NAICS, PSC or state. Cost: 1 credit. |
| `etsy.getListing` | `socialfetch.api.etsy.getListing` | `read` | Get an Etsy listing by id or URL. Cost: 1 credit. |
| `etsy.listSearchSuggestions` | `socialfetch.api.etsy.listSearchSuggestions` | `read` | Get the searches Etsy's search box suggests for a partial query, best first. Cost: 1 credit. |
| `etsy.listShopListings` | `socialfetch.api.etsy.listShopListings` | `read` | List an Etsy shop's active listings. Cost: 1 credit. |
| `etsy.listSimilarListings` | `socialfetch.api.etsy.listSimilarListings` | `read` | List similar listings Etsy recommends beside a listing. Cost: 1 credit. |
| `facebook.getAdLibraryAd` | `socialfetch.api.facebook.getAdLibraryAd` | `read` | Get a single Facebook Ad Library ad by archive id or public Ad Library URL. Cost: 3 credits. |
| `facebook.getAlbumPhotos` | `socialfetch.api.facebook.getAlbumPhotos` | `read` | List the photos in a public Facebook album. Cost: 1 credit. |
| `facebook.getEvent` | `socialfetch.api.facebook.getEvent` | `read` | Get a Facebook event by URL or event id. Cost: 1 credit. |
| `facebook.getGroup` | `socialfetch.api.facebook.getGroup` | `read` | Get a Facebook group by URL or group id. Cost: 1 credit. |
| `facebook.getMarketplaceItem` | `socialfetch.api.facebook.getMarketplaceItem` | `read` | Get details for a Facebook Marketplace listing by item URL. Cost: 1 credit. |
| `facebook.getPageReviews` | `socialfetch.api.facebook.getPageReviews` | `read` | List the reviews (recommendations) on a Facebook Page, with its overall rating. Cost: 1 credit. |
| `facebook.getPost` | `socialfetch.api.facebook.getPost` | `read` | Get a Facebook post or Reel by URL. Cost: 1 credit. |
| `facebook.getPostCommentReplies` | `socialfetch.api.facebook.getPostCommentReplies` | `read` | List replies to a Facebook comment. Cost: 1 credit. |
| `facebook.getPostComments` | `socialfetch.api.facebook.getPostComments` | `read` | List comments on a Facebook post or Reel by URL. Cost: 1 credit. |
| `facebook.getPostTranscript` | `socialfetch.api.facebook.getPostTranscript` | `read` | Get the transcript for a Facebook post or Reel by URL. Cost: 5 credits; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 605 credits. |
| `facebook.getProfile` | `socialfetch.api.facebook.getProfile` | `read` | Get a Facebook profile or Page by URL or username, with a person's city, hometown, work and education. Cost: 1 credit. |
| `facebook.getProfileAlbums` | `socialfetch.api.facebook.getProfileAlbums` | `read` | List the photo albums on a Facebook profile or Page, with each album's title, cover and item count. Cost: 1 credit; +2 credits for includeLatestPhotoAt; max 3 credits. |
| `facebook.getProfileEvents` | `socialfetch.api.facebook.getProfileEvents` | `read` | List events hosted by a Facebook profile or Page. Cost: 1 credit. |
| `facebook.getProfilePhotos` | `socialfetch.api.facebook.getProfilePhotos` | `read` | List photos from a Facebook profile or Page, optionally with the date each was posted. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; +1 credit for the photos' posted dates (includeDates), charged only when dates are returned; max 50 credits. |
| `facebook.getProfilePosts` | `socialfetch.api.facebook.getProfilePosts` | `read` | List posts from a Facebook profile or Page. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; max 49 credits. |
| `facebook.getProfileReels` | `socialfetch.api.facebook.getProfileReels` | `read` | List Reels from a Facebook profile or Page. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; max 49 credits. |
| `facebook.listCityEvents` | `socialfetch.api.facebook.listCityEvents` | `read` | List Facebook events for a city by explore URL. Cost: 1 credit. |
| `facebook.listCompanyAds` | `socialfetch.api.facebook.listCompanyAds` | `read` | List ads a company or Page is running in the Facebook Ad Library. Cost: 3 credits. |
| `facebook.listGroupPosts` | `socialfetch.api.facebook.listGroupPosts` | `read` | List posts from a Facebook group by group URL. Cost: 1 credit. |
| `facebook.searchAdLibraryAds` | `socialfetch.api.facebook.searchAdLibraryAds` | `read` | Search Facebook Ad Library ads by keyword and filters. Cost: 3 credits. |
| `facebook.searchAdLibraryCompanies` | `socialfetch.api.facebook.searchAdLibraryCompanies` | `read` | Search Facebook Ad Library companies / advertisers by name. Cost: 3 credits. |
| `facebook.searchEvents` | `socialfetch.api.facebook.searchEvents` | `read` | Search Facebook events by name. Cost: 1 credit. |
| `facebook.searchMarketplace` | `socialfetch.api.facebook.searchMarketplace` | `read` | Search Facebook Marketplace listings by keyword near a latitude and longitude. Cost: 1 credit. |
| `facebook.searchMarketplaceLocations` | `socialfetch.api.facebook.searchMarketplaceLocations` | `read` | Search Facebook Marketplace locations to obtain coordinates for listing search. Cost: 1 credit. |
| `facebook.searchPeople` | `socialfetch.api.facebook.searchPeople` | `read` | Search public Facebook profiles by name with locations, work and education snippets, verified status, 240x240 avatars, cursor pagination, native city/employer/school filters, strict name filtering, optional parallel profile enrichment (`enrich=true`), and 90-day hosted avatars (`hostMedia=true`). Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; +1 credit per enriched profile (enrich), max 12 profiles; max 61 credits. |
| `facebook.searchVideos` | `socialfetch.api.facebook.searchVideos` | `read` | Search Facebook videos and Reels by keyword. Cost: 1 credit. |
| `fandom.getDiscussionThread` | `socialfetch.api.fandom.getDiscussionThread` | `read` | Get a Fandom Discussions thread and its replies. Cost: 1 credit. |
| `fandom.getPage` | `socialfetch.api.fandom.getPage` | `read` | Get a Fandom wiki article's text, wikitext, infoboxes and metadata. Cost: 1 credit. |
| `fandom.getWiki` | `socialfetch.api.fandom.getWiki` | `read` | Get a Fandom wiki's metadata, statistics and enabled features. Cost: 1 credit. |
| `fandom.listActivity` | `socialfetch.api.fandom.listActivity` | `read` | List every new post on a Fandom wiki: Discussions, article comments and message walls. Cost: 1 credit. |
| `fandom.listArticleComments` | `socialfetch.api.fandom.listArticleComments` | `read` | List the comments and replies under a Fandom wiki article. Cost: 1 credit. |
| `fandom.listCategoryMembers` | `socialfetch.api.fandom.listCategoryMembers` | `read` | List the pages, subcategories and files in a Fandom wiki category. Cost: 1 credit. |
| `fandom.listDiscussions` | `socialfetch.api.fandom.listDiscussions` | `read` | List Discussions forum threads on a Fandom wiki, newest or trending first. Cost: 1 credit. |
| `fandom.listPages` | `socialfetch.api.fandom.listPages` | `read` | List every page on a Fandom wiki in title order. Cost: 1 credit. |
| `fandom.listRecentChanges` | `socialfetch.api.fandom.listRecentChanges` | `read` | List recent edits, new pages and log events on a Fandom wiki. Cost: 1 credit. |
| `fandom.search` | `socialfetch.api.fandom.search` | `read` | Search the pages of a Fandom wiki by keyword. Cost: 1 credit. |
| `flickr.getAlbum` | `socialfetch.api.flickr.getAlbum` | `read` | Get a Flickr album and a page of its photos. Cost: 1 credit. |
| `flickr.getGallery` | `socialfetch.api.flickr.getGallery` | `read` | Get one Flickr gallery and a page of its photos. Cost: 1 credit. |
| `flickr.getGroup` | `socialfetch.api.flickr.getGroup` | `read` | Get one Flickr group's description, rules, named privacy and activity. Cost: 1 credit. |
| `flickr.getPhoto` | `socialfetch.api.flickr.getPhoto` | `read` | Get a Flickr photo by id. Cost: 1 credit. |
| `flickr.getPhotoContexts` | `socialfetch.api.flickr.getPhotoContexts` | `read` | Get the albums and groups that hold a Flickr photo. Cost: 1 credit. |
| `flickr.getPhotoExif` | `socialfetch.api.flickr.getPhotoExif` | `read` | Get a Flickr photo's camera and EXIF tags with display values, with location, serial and owner tags removed. Cost: 1 credit. |
| `flickr.getUser` | `socialfetch.api.flickr.getUser` | `read` | Get a Flickr public profile by user id. Cost: 1 credit. |
| `flickr.listCommonsInstitutions` | `socialfetch.api.flickr.listCommonsInstitutions` | `read` | List the institutions that publish through Flickr Commons. Cost: 1 credit. |
| `flickr.listExplore` | `socialfetch.api.flickr.listExplore` | `read` | List a day of Flickr Explore photos. Cost: 1 credit. |
| `flickr.listGalleryComments` | `socialfetch.api.flickr.listGalleryComments` | `read` | List the comments on a Flickr gallery. Cost: 1 credit. |
| `flickr.listGroupDiscussionReplies` | `socialfetch.api.flickr.listGroupDiscussionReplies` | `read` | List the replies to a Flickr group discussion topic. Cost: 1 credit. |
| `flickr.listGroupDiscussions` | `socialfetch.api.flickr.listGroupDiscussions` | `read` | List a Flickr group's discussion topics. Cost: 1 credit. |
| `flickr.listGroupPhotos` | `socialfetch.api.flickr.listGroupPhotos` | `read` | List a Flickr group pool, newest first. Cost: 1 credit. |
| `flickr.listLatest` | `socialfetch.api.flickr.listLatest` | `read` | List the newest 20 Flickr public uploads; dateTaken is owner-local with no zone. Cost: 1 credit. |
| `flickr.listPhotoComments` | `socialfetch.api.flickr.listPhotoComments` | `read` | List Flickr photo comments. Cost: 1 credit. |
| `flickr.listPhotoFavorites` | `socialfetch.api.flickr.listPhotoFavorites` | `read` | List the people who favourited a Flickr photo. Cost: 1 credit. |
| `flickr.listRelatedTags` | `socialfetch.api.flickr.listRelatedTags` | `read` | List the Flickr tags related to a tag. Cost: 1 credit. |
| `flickr.listTagPhotos` | `socialfetch.api.flickr.listTagPhotos` | `read` | List Flickr photos for a tag, sorted by interestingness; a walk can repeat a row. Cost: 1 credit. |
| `flickr.listTrendingTags` | `socialfetch.api.flickr.listTrendingTags` | `read` | List Flickr trending tags for the week, the day or all time. Cost: 1 credit. |
| `flickr.listUserAlbums` | `socialfetch.api.flickr.listUserAlbums` | `read` | List a Flickr user's albums with counts and cover photos. Cost: 1 credit. |
| `flickr.listUserFavorites` | `socialfetch.api.flickr.listUserFavorites` | `read` | List the photos a Flickr user has favourited. Cost: 1 credit. |
| `flickr.listUserFollowing` | `socialfetch.api.flickr.listUserFollowing` | `read` | List the people a Flickr user follows. Cost: 1 credit. |
| `flickr.listUserGalleries` | `socialfetch.api.flickr.listUserGalleries` | `read` | List a Flickr user's galleries; list records have no total or cover images. Cost: 1 credit. |
| `flickr.listUserGroups` | `socialfetch.api.flickr.listUserGroups` | `read` | List the groups a Flickr user belongs to. Cost: 1 credit. |
| `flickr.listUserPhotos` | `socialfetch.api.flickr.listUserPhotos` | `read` | List a Flickr user's photostream, newest first, with full photo records. Cost: 1 credit. |
| `flickr.listUserPhotosOf` | `socialfetch.api.flickr.listUserPhotosOf` | `read` | List the photos a Flickr user is tagged in; a walk can repeat a row. Cost: 1 credit. |
| `flickr.listUserTags` | `socialfetch.api.flickr.listUserTags` | `read` | List every tag a Flickr user has used. Cost: 1 credit. |
| `flickr.searchGroups` | `socialfetch.api.flickr.searchGroups` | `read` | Search Flickr groups by name or description. Cost: 1 credit. |
| `flickr.searchPhotos` | `socialfetch.api.flickr.searchPhotos` | `read` | Search Flickr photos by text, tags, dates, licence, media, user or place. Cost: 1 credit. |
| `flickr.searchUserPhotos` | `socialfetch.api.flickr.searchUserPhotos` | `read` | Search within one Flickr user's photos by tag or text. Cost: 1 credit. |
| `flickr.searchUsers` | `socialfetch.api.flickr.searchUsers` | `read` | Search Flickr people by name or username. Cost: 1 credit. |
| `g2.getCategory` | `socialfetch.api.g2.getCategory` | `read` | Get a G2 category and its ranked products or sub-categories. Cost: 1 credit. |
| `g2.getProduct` | `socialfetch.api.g2.getProduct` | `read` | Get a G2 product profile by slug. Cost: 1 credit. |
| `g2.getSeller` | `socialfetch.api.g2.getSeller` | `read` | Get a G2 seller profile by slug. Cost: 1 credit. |
| `g2.listCategories` | `socialfetch.api.g2.listCategories` | `read` | List every category in G2's directory with its slug and the group it belongs to. Cost: 1 credit. |
| `g2.listProductReviews` | `socialfetch.api.g2.listProductReviews` | `read` | List a product's G2 reviews, filtered by stars or text. Cost: 1 credit. |
| `g2.listProducts` | `socialfetch.api.g2.listProducts` | `read` | List every product page on G2 with its slug and listing type, a page at a time. Cost: 1 credit. |
| `g2.listSellerProducts` | `socialfetch.api.g2.listSellerProducts` | `read` | List every product a seller has on G2, with each one's review count and description. Cost: 1 credit. |
| `gab.getPost` | `socialfetch.api.gab.getPost` | `read` | Get a Gab post by URL. Cost: 1 credit. |
| `gab.getProfile` | `socialfetch.api.gab.getProfile` | `read` | Get a Gab profile by handle. Cost: 1 credit. |
| `gab.listPostComments` | `socialfetch.api.gab.listPostComments` | `read` | List the comments on a Gab post, most liked, newest or oldest first. Cost: 1 credit. |
| `gab.listProfilePosts` | `socialfetch.api.gab.listProfilePosts` | `read` | List a Gab profile's recent public posts, newest first, with a cursor. Cost: 1 credit. |
| `gab.searchGroups` | `socialfetch.api.gab.searchGroups` | `read` | Search Gab groups by name or topic, with a cursor. Cost: 1 credit. |
| `gab.searchPosts` | `socialfetch.api.gab.searchPosts` | `read` | Search Gab posts by keyword, newest first, with a cursor. Cost: 1 credit. |
| `gab.searchProfiles` | `socialfetch.api.gab.searchProfiles` | `read` | Search Gab profiles by name or keyword, with a cursor. Cost: 1 credit. |
| `github.getProfile` | `socialfetch.api.github.getProfile` | `read` | Get a GitHub profile for a user or organization. Cost: 1 credit. |
| `github.getProfileContributions` | `socialfetch.api.github.getProfileContributions` | `read` | Get the contribution graph for a GitHub profile for a given year. Cost: 1 credit. |
| `github.getRepository` | `socialfetch.api.github.getRepository` | `read` | Get a single GitHub repository by URL. Cost: 1 credit. |
| `github.listProfileActivity` | `socialfetch.api.github.listProfileActivity` | `read` | List recent public activity for a GitHub profile, one month per request. Cost: 1 credit. |
| `github.listProfileFollowers` | `socialfetch.api.github.listProfileFollowers` | `read` | List followers for a GitHub profile. Cost: 1 credit. |
| `github.listProfileFollowing` | `socialfetch.api.github.listProfileFollowing` | `read` | List accounts a GitHub profile follows. Cost: 1 credit. |
| `github.listProfilePullRequests` | `socialfetch.api.github.listProfilePullRequests` | `read` | List pull requests authored by a GitHub user. Cost: 1 credit. |
| `github.listProfileRepositories` | `socialfetch.api.github.listProfileRepositories` | `read` | List repositories for a GitHub user or organization. Cost: 1 credit. |
| `github.listTrendingDevelopers` | `socialfetch.api.github.listTrendingDevelopers` | `read` | List trending GitHub developers for a language and time window. Cost: 1 credit. |
| `github.listTrendingRepositories` | `socialfetch.api.github.listTrendingRepositories` | `read` | List trending GitHub repositories for a language and time window. Cost: 1 credit. |
| `goodreads.getAuthor` | `socialfetch.api.goodreads.getAuthor` | `read` | Get a Goodreads author by id. Cost: 1 credit. |
| `goodreads.getBook` | `socialfetch.api.goodreads.getBook` | `read` | Get a Goodreads book by id. Cost: 1 credit. |
| `goodreads.getList` | `socialfetch.api.goodreads.getList` | `read` | Get a Goodreads Listopia list by id. Cost: 1 credit. |
| `goodreads.getSeries` | `socialfetch.api.goodreads.getSeries` | `read` | Get a Goodreads series with its books in reading order. Cost: 1 credit. |
| `goodreads.listAuthorBooks` | `socialfetch.api.goodreads.listAuthorBooks` | `read` | List the books of a Goodreads author, most popular first. Cost: 1 credit. |
| `goodreads.listBookEditions` | `socialfetch.api.goodreads.listBookEditions` | `read` | List editions of a Goodreads book. Cost: 1 credit. |
| `goodreads.listBookReviews` | `socialfetch.api.goodreads.listBookReviews` | `read` | List the reader reviews of a Goodreads book across its editions, with ratings and likes. Cost: 1 credit. |
| `goodreads.listLists` | `socialfetch.api.goodreads.listLists` | `read` | List the Goodreads Listopia lists that carry a tag. Cost: 1 credit. |
| `goodreads.listQuotes` | `socialfetch.api.goodreads.listQuotes` | `read` | List Goodreads quotes for a tag or by an author, most liked first. Cost: 1 credit. |
| `goodreads.listReviewComments` | `socialfetch.api.goodreads.listReviewComments` | `read` | List the comments under a Goodreads review, newest or oldest first, up to 100 in each order. Cost: 1 credit. |
| `goodreads.searchBooks` | `socialfetch.api.goodreads.searchBooks` | `read` | Search Goodreads books by title, author or ISBN and get the best matches. Cost: 1 credit. |
| `google.getAdLibraryAd` | `socialfetch.api.google.getAdLibraryAd` | `read` | Get a single Google Ad Transparency creative by public Ad Transparency URL. Cost: 3 credits. |
| `google.listCompanyAds` | `socialfetch.api.google.listCompanyAds` | `read` | List ads a company or advertiser is running in Google Ad Transparency. Cost: 25 credits. |
| `google.searchAdLibraryAdvertisers` | `socialfetch.api.google.searchAdLibraryAdvertisers` | `read` | Search Google Ad Transparency advertisers by name. Cost: 3 credits. |
| `googleMaps.getBusiness` | `socialfetch.api.googleMaps.getBusiness` | `read` | Get a Google Maps business listing with its hours, attributes, and the reviews and photos the listing shows. Cost: 2 credits. |
| `googleMaps.searchBusinesses` | `socialfetch.api.googleMaps.searchBusinesses` | `read` | Search Google Maps for businesses by keyword, optionally near a location. Cost: 1 credit. |
| `googleNews.getHome` | `socialfetch.api.googleNews.getHome` | `read` | Get Google News home briefing articles with the edition's navigation sections. Cost: 1 credit. |
| `googleNews.getStory` | `socialfetch.api.googleNews.getStory` | `read` | Get Google News Full Coverage story and articles from different outlets. Cost: 1 credit. |
| `googleNews.listHeadlines` | `socialfetch.api.googleNews.listHeadlines` | `read` | List Google News headlines grouped by section for an edition, with publisher URLs. Cost: 1 credit. |
| `googleNews.listPublisherArticles` | `socialfetch.api.googleNews.listPublisherArticles` | `read` | List Google News articles for a publisher. Cost: 1 credit. |
| `googleNews.listSections` | `socialfetch.api.googleNews.listSections` | `read` | List Google News sections for an edition, with their topic ids. Cost: 1 credit. |
| `googleNews.listTopicArticles` | `socialfetch.api.googleNews.listTopicArticles` | `read` | List Google News articles for a topic, tab or publisher. Cost: 1 credit. |
| `googleNews.listTopStories` | `socialfetch.api.googleNews.listTopStories` | `read` | List Google News top-story clusters for an edition, each with the other outlets covering it. Cost: 1 credit. |
| `googleNews.resolveArticles` | `socialfetch.api.googleNews.resolveArticles` | `read` | Get publisher URLs for up to ten Google News article ids. Cost: 1 credit. |
| `googleNews.resolveTopic` | `socialfetch.api.googleNews.resolveTopic` | `read` | Get Google News topic or publisher ids matching a place, section, MID or name. Cost: 1 credit. |
| `googleNews.search` | `socialfetch.api.googleNews.search` | `read` | Search Google News by words, operators, edition and time window, and follow the cursor into older windows. Cost: 1 credit. |
| `googleNews.suggest` | `socialfetch.api.googleNews.suggest` | `read` | List Google News topic and publisher suggestions matching a name. Cost: 1 credit. |
| `googlePlay.getApp` | `socialfetch.api.googlePlay.getApp` | `read` | Get a Google Play app by app id. Cost: 1 credit. |
| `googlePlay.getDeveloper` | `socialfetch.api.googlePlay.getDeveloper` | `read` | Get a Google Play developer with their profile and every app they publish. Cost: 1 credit. |
| `googlePlay.listCategories` | `socialfetch.api.googlePlay.listCategories` | `read` | List every Google Play app and game category with its id. Cost: 1 credit. |
| `googlePlay.listCharts` | `socialfetch.api.googlePlay.listCharts` | `read` | List a Google Play app chart by category. Cost: 1 credit. |
| `googlePlay.listLanguages` | `socialfetch.api.googlePlay.listLanguages` | `read` | List every language Google Play shows its store in. Cost: 1 credit. |
| `googlePlay.listReviews` | `socialfetch.api.googlePlay.listReviews` | `read` | List Google Play reviews of an app, newest or most relevant first, with star filters and developer replies. Cost: 1 credit. |
| `googlePlay.listStorefronts` | `socialfetch.api.googlePlay.listStorefronts` | `read` | List every country Google Play has a storefront for. Cost: 1 credit. |
| `googlePlay.listSuggestions` | `socialfetch.api.googlePlay.listSuggestions` | `read` | List the searches Google Play suggests for the start of a query. Cost: 1 credit. |
| `googlePlay.searchApps` | `socialfetch.api.googlePlay.searchApps` | `read` | Search Google Play apps by keyword, with free and paid filters. Cost: 1 credit. |
| `googleShopping.getProduct` | `socialfetch.api.googleShopping.getProduct` | `read` | Get a Google Shopping product by id. Cost: 3 credits. |
| `googleShopping.getProductPriceHistory` | `socialfetch.api.googleShopping.getProductPriceHistory` | `read` | Get a Google Shopping product's daily price over the last months and the price range Google calls typical. Cost: 3 credits. |
| `googleShopping.getProductReviews` | `socialfetch.api.googleShopping.getProductReviews` | `read` | List reviews for a Google Shopping product. Cost: 3 credits. |
| `googleShopping.getProductSellers` | `socialfetch.api.googleShopping.getProductSellers` | `read` | List stores selling a Google Shopping product. Cost: 3 credits. |
| `googleShopping.search` | `socialfetch.api.googleShopping.search` | `read` | Search Google Shopping for products in any country. Cost: 3 credits. |
| `googleTrends.getInterestByRegion` | `socialfetch.api.googleTrends.getInterestByRegion` | `read` | Get Google Trends search interest by place for one to five terms. Cost: 1 credit. |
| `googleTrends.getInterestOverTime` | `socialfetch.api.googleTrends.getInterestOverTime` | `read` | Get Google Trends search interest over time for one to five terms. Cost: 1 credit. |
| `googleTrends.getRelatedQueries` | `socialfetch.api.googleTrends.getRelatedQueries` | `read` | Get the top and rising related queries on Google Trends. Cost: 1 credit. |
| `googleTrends.getReport` | `socialfetch.api.googleTrends.getReport` | `read` | Get Google Trends interest over time, by region and related queries in one request. Cost: 1 credit. |
| `googleTrends.listCategories` | `socialfetch.api.googleTrends.listCategories` | `read` | List the categories Google Trends explore requests accept. Cost: 1 credit. |
| `googleTrends.listGeos` | `socialfetch.api.googleTrends.listGeos` | `read` | List the places Google Trends explore requests accept. Cost: 1 credit. |
| `googleTrends.listSuggestions` | `socialfetch.api.googleTrends.listSuggestions` | `read` | List the topics Google Trends suggests for a text. Cost: 1 credit. |
| `googleTrends.listTrending` | `socialfetch.api.googleTrends.listTrending` | `read` | List the searches trending on Google Trends by place. Cost: 1 credit. |
| `googleTrends.listTrendingHeadlines` | `socialfetch.api.googleTrends.listTrendingHeadlines` | `read` | List the ten searches trending on Google Trends with their news. Cost: 1 credit. |
| `gumroad.getCreator` | `socialfetch.api.gumroad.getCreator` | `read` | Get a Gumroad creator's public profile. Cost: 1 credit. |
| `gumroad.getPost` | `socialfetch.api.gumroad.getPost` | `read` | Get a Gumroad post by URL. Cost: 1 credit. |
| `gumroad.getProduct` | `socialfetch.api.gumroad.getProduct` | `read` | Get a Gumroad product by URL or id. Cost: 1 credit. |
| `gumroad.getProductDetails` | `socialfetch.api.gumroad.getProductDetails` | `read` | Get extended details for a Gumroad product. Cost: 1 credit. |
| `gumroad.getWishlist` | `socialfetch.api.gumroad.getWishlist` | `read` | Get a Gumroad wishlist with its owner and first items. Cost: 1 credit. |
| `gumroad.listCategories` | `socialfetch.api.gumroad.listCategories` | `read` | List Gumroad Discover categories. Cost: 1 credit. |
| `gumroad.listCreatorPosts` | `socialfetch.api.gumroad.listCreatorPosts` | `read` | List every post title, slug and date a Gumroad creator's profile exposes. Cost: 1 credit. |
| `gumroad.listCreatorProducts` | `socialfetch.api.gumroad.listCreatorProducts` | `read` | List Gumroad creator products, one profile section at a time. Cost: 1 credit. |
| `gumroad.listPostComments` | `socialfetch.api.gumroad.listPostComments` | `read` | List Gumroad post comments with their replies, 20 per page. Cost: 1 credit. |
| `gumroad.listProductCallSlots` | `socialfetch.api.gumroad.listProductCallSlots` | `read` | List a Gumroad call product's open availability slots. Cost: 1 credit. |
| `gumroad.listProductRelated` | `socialfetch.api.gumroad.listProductRelated` | `read` | List products bought together with Gumroad products. Cost: 1 credit. |
| `gumroad.listProductReviews` | `socialfetch.api.gumroad.listProductReviews` | `read` | List a Gumroad product's written reviews with the reviewer's display name and the creator's reply. Cost: 1 credit. |
| `gumroad.listSearchSuggestions` | `socialfetch.api.gumroad.listSearchSuggestions` | `read` | Get Gumroad's autocomplete product suggestions, or trending products for an empty query. Cost: 1 credit. |
| `gumroad.listWishlistItems` | `socialfetch.api.gumroad.listWishlistItems` | `read` | List Gumroad wishlist items, 20 per page. Cost: 1 credit. |
| `gumroad.search` | `socialfetch.api.gumroad.search` | `read` | Search Gumroad products by text, category, tags, price, rating and file type. Cost: 1 credit. |
| `gumroad.searchTags` | `socialfetch.api.gumroad.searchTags` | `read` | Search Gumroad tag names with site-wide use counts, up to 10 by use. Cost: 1 credit. |
| `gumtree.getFilters` | `socialfetch.api.gumtree.getFilters` | `read` | Get the search filters, sort orders and radius options of a Gumtree category. Cost: 1 credit. |
| `gumtree.getListing` | `socialfetch.api.gumtree.getListing` | `read` | Get a Gumtree listing by id. Cost: 1 credit. |
| `gumtree.getSeller` | `socialfetch.api.gumtree.getSeller` | `read` | Get a Gumtree seller profile. Cost: 1 credit. |
| `gumtree.listCategories` | `socialfetch.api.gumtree.listCategories` | `read` | List Gumtree categories one level at a time, from the top level down. Cost: 1 credit. |
| `gumtree.listLocationAreas` | `socialfetch.api.gumtree.listLocationAreas` | `read` | List the areas inside a Gumtree location, from the whole UK down to towns. Cost: 1 credit. |
| `gumtree.listSellerListings` | `socialfetch.api.gumtree.listSellerListings` | `read` | List a Gumtree seller's live listings, 25 a page, with paging. Cost: 1 credit. |
| `gumtree.listSimilarListings` | `socialfetch.api.gumtree.listSimilarListings` | `read` | List the listings Gumtree shows as similar to a listing, with prices and photos. Cost: 1 credit. |
| `gumtree.listTrendingSearches` | `socialfetch.api.gumtree.listTrendingSearches` | `read` | List the searches trending on Gumtree across the UK or in one area. Cost: 1 credit. |
| `gumtree.searchListings` | `socialfetch.api.gumtree.searchListings` | `read` | Search Gumtree UK listings by keyword, category, place, radius and price, with paging. Cost: 1 credit. |
| `gumtree.searchLocations` | `socialfetch.api.gumtree.searchLocations` | `read` | Search Gumtree locations by place name, postcode district or postcode. Cost: 1 credit. |
| `gumtree.suggestSearches` | `socialfetch.api.gumtree.suggestSearches` | `read` | List Gumtree search suggestions for partial text, with suggested categories. Cost: 1 credit. |
| `hackerNews.getCommentContext` | `socialfetch.api.hackerNews.getCommentContext` | `read` | Get a Hacker News comment with its ancestor chain to the root story. Cost: 2 credits. |
| `hackerNews.getItem` | `socialfetch.api.hackerNews.getItem` | `read` | Get a Hacker News item by id. Cost: 1 credit. |
| `hackerNews.getMaxItem` | `socialfetch.api.hackerNews.getMaxItem` | `read` | Get the current largest Hacker News item id. Cost: 1 credit. |
| `hackerNews.getStory` | `socialfetch.api.hackerNews.getStory` | `read` | Get a Hacker News story by id. Cost: 1 credit. |
| `hackerNews.getStoryComments` | `socialfetch.api.hackerNews.getStoryComments` | `read` | List comments on a Hacker News story by id. Cost: 3 credits. |
| `hackerNews.getUpdates` | `socialfetch.api.hackerNews.getUpdates` | `read` | Get recently changed Hacker News item ids and usernames. Cost: 1 credit. |
| `hackerNews.getUserComments` | `socialfetch.api.hackerNews.getUserComments` | `read` | List a Hacker News user's comments (newest first). Cost: 1 credit. |
| `hackerNews.getUserFavorites` | `socialfetch.api.hackerNews.getUserFavorites` | `read` | List favorites for a Hacker News user by username. Cost: 1 credit. |
| `hackerNews.getUserProfile` | `socialfetch.api.hackerNews.getUserProfile` | `read` | Get a Hacker News user profile by username. Cost: 1 credit. |
| `hackerNews.getUserSubmissions` | `socialfetch.api.hackerNews.getUserSubmissions` | `read` | List a Hacker News user's stories, polls, and jobs (newest first). Cost: 1 credit. |
| `hackerNews.listFeed` | `socialfetch.api.hackerNews.listFeed` | `read` | List a Hacker News feed by type (top, new, best, ask, show, or jobs). Cost: 1 credit. |
| `hackerNews.listWhoIsHiring` | `socialfetch.api.hackerNews.listWhoIsHiring` | `read` | List top-level jobs from the monthly Hacker News Who is Hiring thread (latest thread, or a YYYY-MM month). Cost: 1 credit. |
| `hackerNews.search` | `socialfetch.api.hackerNews.search` | `read` | Search Hacker News by keyword. Cost: 1 credit. |
| `hm.getProduct` | `socialfetch.api.hm.getProduct` | `read` | Get an H&M product by id. Cost: 3 credits. |
| `hm.getProductSuppliers` | `socialfetch.api.hm.getProductSuppliers` | `read` | Get the suppliers and factories H&M names for a product, with countries and worker counts. Cost: 1 credit. |
| `hm.listCategories` | `socialfetch.api.hm.listCategories` | `read` | List categories in an H&M country's menu. Cost: 1 credit. |
| `hm.listCountries` | `socialfetch.api.hm.listCountries` | `read` | List the countries H&M sells in, with their region and the languages of each site. Cost: 1 credit. |
| `hm.listProductReviews` | `socialfetch.api.hm.listProductReviews` | `read` | List reviews for an H&M product. Cost: 3 credits. |
| `hm.listStores` | `socialfetch.api.hm.listStores` | `read` | List H&M stores in a country. Cost: 1 credit. |
| `hm.searchProducts` | `socialfetch.api.hm.searchProducts` | `read` | Search H&M products in a country. Cost: 1 credit. |
| `hm.suggestSearches` | `socialfetch.api.hm.suggestSearches` | `read` | List H&M search suggestions and suggested pages for the start of a query. Cost: 1 credit. |
| `homeDepot.getProduct` | `socialfetch.api.homeDepot.getProduct` | `read` | Get a Home Depot product by id or URL. Cost: 3 credits. |
| `homeDepot.getProductQuestions` | `socialfetch.api.homeDepot.getProductQuestions` | `read` | List shopper questions about a Home Depot product with their answers. Cost: 1 credit. |
| `homeDepot.getProductReviews` | `socialfetch.api.homeDepot.getProductReviews` | `read` | List reviews for a Home Depot product. Cost: 1 credit. |
| `homeDepot.listStores` | `socialfetch.api.homeDepot.listStores` | `read` | List Home Depot stores near a US ZIP code. Cost: 3 credits. |
| `homeDepot.search` | `socialfetch.api.homeDepot.search` | `read` | Search Home Depot products by keyword. Cost: 3 credits. |
| `huggingFace.getAccount` | `socialfetch.api.huggingFace.getAccount` | `read` | Get a Hugging Face user or organization. Cost: 1 credit. |
| `huggingFace.getCollection` | `socialfetch.api.huggingFace.getCollection` | `read` | Get a Hugging Face collection with every item and the curator's notes. Cost: 1 credit. |
| `huggingFace.getDataset` | `socialfetch.api.huggingFace.getDataset` | `read` | Get a Hugging Face dataset by repository id. Cost: 1 credit. |
| `huggingFace.getDatasetStatistics` | `socialfetch.api.huggingFace.getDatasetStatistics` | `read` | Get per-column statistics of a Hugging Face dataset split. Cost: 1 credit. |
| `huggingFace.getDatasetViewer` | `socialfetch.api.huggingFace.getDatasetViewer` | `read` | Get what a Hugging Face dataset viewer can show. Cost: 1 credit. |
| `huggingFace.getDiscussion` | `socialfetch.api.huggingFace.getDiscussion` | `read` | Get one discussion or pull request of a Hugging Face repository with every comment. Cost: 1 credit. |
| `huggingFace.getKernel` | `socialfetch.api.huggingFace.getKernel` | `read` | Get a Hugging Face compute kernel. Cost: 1 credit. |
| `huggingFace.getModel` | `socialfetch.api.huggingFace.getModel` | `read` | Get a Hugging Face model by repository id. Pass the full repository id as `owner/name`, for example `openai-community/gpt2`. A bare id such as `gpt2` is not accepted. Cost: 1 credit. |
| `huggingFace.getPaper` | `socialfetch.api.huggingFace.getPaper` | `read` | Get a Hugging Face paper by arXiv id. Cost: 1 credit. |
| `huggingFace.getPaperContent` | `socialfetch.api.huggingFace.getPaperContent` | `read` | Get the full text of a Hugging Face paper as Markdown. Cost: 1 credit. |
| `huggingFace.getProfile` | `socialfetch.api.huggingFace.getProfile` | `read` | Get Hugging Face profile details beyond the account record. Cost: 1 credit. |
| `huggingFace.getReadme` | `socialfetch.api.huggingFace.getReadme` | `read` | Get the README of a Hugging Face model, dataset or Space. Cost: 1 credit. |
| `huggingFace.getSpace` | `socialfetch.api.huggingFace.getSpace` | `read` | Get a Hugging Face Space by repository id. Cost: 1 credit. |
| `huggingFace.listAccountRepos` | `socialfetch.api.huggingFace.listAccountRepos` | `read` | List the public models, datasets or Spaces of a Hugging Face account. Cost: 1 credit. |
| `huggingFace.listActivity` | `socialfetch.api.huggingFace.listActivity` | `read` | List the recent public activity of a Hugging Face user or organization. Cost: 1 credit. |
| `huggingFace.listBlogPosts` | `socialfetch.api.huggingFace.listBlogPosts` | `read` | List posts from the official or community Hugging Face blog. Cost: 1 credit. |
| `huggingFace.listBuckets` | `socialfetch.api.huggingFace.listBuckets` | `read` | List the public storage buckets of a Hugging Face account. Cost: 1 credit. |
| `huggingFace.listChanges` | `socialfetch.api.huggingFace.listChanges` | `read` | List the Hugging Face models, datasets, Spaces, papers or blog posts that changed most recently. Cost: 1 credit. |
| `huggingFace.listCommits` | `socialfetch.api.huggingFace.listCommits` | `read` | List the commit history of a Hugging Face repository. Cost: 1 credit. |
| `huggingFace.listDailyPapers` | `socialfetch.api.huggingFace.listDailyPapers` | `read` | List the papers on the Hugging Face daily papers list for a day, week or month. Cost: 1 credit. |
| `huggingFace.listDatasetRows` | `socialfetch.api.huggingFace.listDatasetRows` | `read` | List rows from a Hugging Face dataset a page at a time. Cost: 1 credit. |
| `huggingFace.listDiscussions` | `socialfetch.api.huggingFace.listDiscussions` | `read` | List the discussions and pull requests of a Hugging Face repository. Cost: 1 credit. |
| `huggingFace.listFiles` | `socialfetch.api.huggingFace.listFiles` | `read` | List the files and folders of a Hugging Face repository. Cost: 1 credit. |
| `huggingFace.listFollowers` | `socialfetch.api.huggingFace.listFollowers` | `read` | List the followers of a Hugging Face user or organization. Cost: 1 credit. |
| `huggingFace.listFollowing` | `socialfetch.api.huggingFace.listFollowing` | `read` | List the accounts a Hugging Face user follows. Cost: 1 credit. |
| `huggingFace.listInferenceModels` | `socialfetch.api.huggingFace.listInferenceModels` | `read` | List the Hugging Face models that inference providers host. Cost: 1 credit. |
| `huggingFace.listLikers` | `socialfetch.api.huggingFace.listLikers` | `read` | List the accounts that liked a Hugging Face repository. Cost: 1 credit. |
| `huggingFace.listLikes` | `socialfetch.api.huggingFace.listLikes` | `read` | List the repositories a Hugging Face user liked. Cost: 1 credit. |
| `huggingFace.listOrganizationMembers` | `socialfetch.api.huggingFace.listOrganizationMembers` | `read` | List every member of a Hugging Face organization. Cost: 1 credit. |
| `huggingFace.listPaperRepos` | `socialfetch.api.huggingFace.listPaperRepos` | `read` | List the Hugging Face models, datasets and Spaces that cite a paper. Cost: 1 credit. |
| `huggingFace.listPosts` | `socialfetch.api.huggingFace.listPosts` | `read` | List posts from the Hugging Face social feed, newest first. Cost: 1 credit. |
| `huggingFace.listTags` | `socialfetch.api.huggingFace.listTags` | `read` | List the Hugging Face tags in one group, such as tasks or languages. Cost: 1 credit. |
| `huggingFace.listTrending` | `socialfetch.api.huggingFace.listTrending` | `read` | List the models, datasets and Spaces trending on Hugging Face now. Cost: 1 credit. |
| `huggingFace.searchAll` | `socialfetch.api.huggingFace.searchAll` | `read` | Search Hugging Face models, datasets, Spaces, organizations, users, papers, collections, buckets, kernels and blog posts. Cost: 1 credit. |
| `huggingFace.searchCollections` | `socialfetch.api.huggingFace.searchCollections` | `read` | Search Hugging Face collections, or find the collections that contain a model, dataset, Space or paper. Cost: 1 credit. |
| `huggingFace.searchDatasets` | `socialfetch.api.huggingFace.searchDatasets` | `read` | Search and filter Hugging Face datasets by keyword, language, licence and tags. Cost: 1 credit. |
| `huggingFace.searchKernels` | `socialfetch.api.huggingFace.searchKernels` | `read` | Search Hugging Face compute kernels. Cost: 1 credit. |
| `huggingFace.searchModels` | `socialfetch.api.huggingFace.searchModels` | `read` | Search and filter Hugging Face models by task, library, language, licence, base model and more. Cost: 1 credit. |
| `huggingFace.searchPapers` | `socialfetch.api.huggingFace.searchPapers` | `read` | Search Hugging Face papers by keyword, or list the newest papers. Cost: 1 credit. |
| `huggingFace.searchReadmes` | `socialfetch.api.huggingFace.searchReadmes` | `read` | Search the text of Hugging Face READMEs and code files. Cost: 1 credit. |
| `huggingFace.searchSpaces` | `socialfetch.api.huggingFace.searchSpaces` | `read` | Search Hugging Face Spaces by keyword, SDK and tags. Cost: 1 credit. |
| `huggingFace.searchSpacesByDescription` | `socialfetch.api.huggingFace.searchSpacesByDescription` | `read` | Search Hugging Face Spaces that match a plain-words description. Cost: 1 credit. |
| `instagram.getAudio` | `socialfetch.api.instagram.getAudio` | `read` | Get an Instagram song or original sound by audio id. Cost: 1 credit. |
| `instagram.getHashtag` | `socialfetch.api.instagram.getHashtag` | `read` | Get an Instagram hashtag's id, post count and trending flag by name or tag link. Cost: 1 credit. |
| `instagram.getHighlight` | `socialfetch.api.instagram.getHighlight` | `read` | Get a saved Instagram highlight and the stories inside it by highlight id. Cost: 1 credit. |
| `instagram.getLocation` | `socialfetch.api.instagram.getLocation` | `read` | Get an Instagram location's name, coordinates and category by location id or URL. Cost: 1 credit. |
| `instagram.getMedia` | `socialfetch.api.instagram.getMedia` | `read` | Get an Instagram post or Reel by shortcode, URL or media id, optionally with its files hosted on our media CDN. Cost: 1 credit per lookup, found or not found; +10 credits per 16 MB of files, max 60 (most posts: 10); files that aren't hosted are free. |
| `instagram.getMediaTranscript` | `socialfetch.api.instagram.getMediaTranscript` | `read` | Get the transcript of an Instagram post or Reel video. Cost: 5 credits; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 605 credits. |
| `instagram.getProfile` | `socialfetch.api.instagram.getProfile` | `read` | Get an Instagram profile by handle, profile URL or user id, optionally with its latest posts and About this account details. Cost: 1 credit; +1 credit for recentMedia; +1 credit for about; max 3 credits; you're only charged for what's returned. |
| `instagram.getProfileEngagement` | `socialfetch.api.instagram.getProfileEngagement` | `read` | Get an engagement audit of an Instagram profile's recent posts by handle, profile URL or user id. Cost: 5 credits for an audited profile; 1 credit when the profile is private or not found. |
| `instagram.getProfileHighlights` | `socialfetch.api.instagram.getProfileHighlights` | `read` | List an Instagram profile's story highlights by handle, profile URL or user id. Cost: 1 credit. |
| `instagram.getProfileStories` | `socialfetch.api.instagram.getProfileStories` | `read` | List an Instagram profile's live stories by handle, profile URL or user id. Cost: 3 credits. |
| `instagram.getStory` | `socialfetch.api.instagram.getStory` | `read` | Get an Instagram story by its id or URL, while it is live. Cost: 1 credit. |
| `instagram.getTopic` | `socialfetch.api.instagram.getTopic` | `read` | Get an Instagram Popular topic and its curated posts. Cost: 1 credit. |
| `instagram.listAudioMedia` | `socialfetch.api.instagram.listAudioMedia` | `read` | List the Reels that use an Instagram audio. Cost: 1 credit. |
| `instagram.listCommentLikers` | `socialfetch.api.instagram.listCommentLikers` | `read` | List the accounts that liked a comment on an Instagram post or Reel. Cost: 1 credit. |
| `instagram.listCommentReplies` | `socialfetch.api.instagram.listCommentReplies` | `read` | List the replies to an Instagram comment, oldest first. Cost: 1 credit. |
| `instagram.listHashtagMedia` | `socialfetch.api.instagram.listHashtagMedia` | `read` | List posts and Reels under an Instagram hashtag. Cost: 1 credit per page; deeper `tab=recent` pages, past page 11 on a busy tag: 2 credits per page. |
| `instagram.listLocationMedia` | `socialfetch.api.instagram.listLocationMedia` | `read` | List posts and Reels tagged at an Instagram location. Cost: 1 credit. |
| `instagram.listMediaComments` | `socialfetch.api.instagram.listMediaComments` | `read` | List the comments on an Instagram post or Reel by shortcode, URL or media id, top or newest first. Cost: 3 credits. |
| `instagram.listMediaLikers` | `socialfetch.api.instagram.listMediaLikers` | `read` | List the accounts that liked an Instagram post or Reel. Large posts return a sample. Cost: 1 credit. |
| `instagram.listProfileFollowers` | `socialfetch.api.instagram.listProfileFollowers` | `read` | List the accounts that follow an Instagram profile by handle, profile URL or user id. Large accounts return a sample. Cost: 3 credits. |
| `instagram.listProfileFollowing` | `socialfetch.api.instagram.listProfileFollowing` | `read` | List the accounts an Instagram profile follows by handle, profile URL or user id. Cost: 3 credits. |
| `instagram.listProfileMedia` | `socialfetch.api.instagram.listProfileMedia` | `read` | List an Instagram profile's posts, Reels, tagged posts or reposts by handle, profile URL or user id, paged with a cursor. Cost: 1 credit. |
| `instagram.listSimilarProfiles` | `socialfetch.api.instagram.listSimilarProfiles` | `read` | List the accounts Instagram suggests as similar to a profile. Cost: 1 credit. |
| `instagram.listTrendingReels` | `socialfetch.api.instagram.listTrendingReels` | `read` | List the Reels Instagram is trending right now. Cost: 3 credits. |
| `instagram.searchAudio` | `socialfetch.api.instagram.searchAudio` | `read` | Search Instagram songs and original sounds by keyword to get audio ids. Cost: 1 credit. |
| `instagram.searchHashtags` | `socialfetch.api.instagram.searchHashtags` | `read` | Search Instagram hashtags by keyword to get their names and post counts. Cost: 1 credit. |
| `instagram.searchLocations` | `socialfetch.api.instagram.searchLocations` | `read` | Search Instagram locations by name to get their ids, names and coordinates. Cost: 1 credit. |
| `instagram.searchProfileFollowers` | `socialfetch.api.instagram.searchProfileFollowers` | `read` | Search the accounts that follow an Instagram profile by username or name. Large accounts only search a sample. Cost: 3 credits. |
| `instagram.searchProfileFollowing` | `socialfetch.api.instagram.searchProfileFollowing` | `read` | Search the accounts an Instagram profile follows by username or name. Cost: 3 credits. |
| `instagram.searchProfiles` | `socialfetch.api.instagram.searchProfiles` | `read` | Search Instagram profiles by keyword, optionally with each account's follower counts. Cost: 1 credit per page; with `include=metrics`: +1 credit per account whose counts were filled, max 25. |
| `instagram.searchReels` | `socialfetch.api.instagram.searchReels` | `read` | Search Instagram Reels by keyword, optionally only from creators based in one country. Cost: 1 credit per page; with `country`: +1 credit per creator on the page whose country was checked, max 24. |
| `jobs.create` | `socialfetch.api.jobs.create` | `destructive` | Run one GET endpoint for up to 1,000 inputs in the background. dryRun: true returns the quote for 0 credits; maxCredits approves it. Failed inputs are refunded, and a signed webhook can say when it ends. Spends credits: each input is billed at its endpoint's rate, up to maxCredits. Cost: Each input bills at its endpoint's own credit rate; a dry run (dryRun: true) returns the quote for 0 credits; the quote is held while the job runs; failed inputs are refunded. |
| `jobs.get` | `socialfetch.api.jobs.get` | `read` | Get a batch job's status and progress, and its results page by page. Results are kept for 7 days. Cost: Free. |
| `kick.getCategory` | `socialfetch.api.kick.getCategory` | `read` | Get a Kick category by slug. Cost: 1 credit. |
| `kick.getChannel` | `socialfetch.api.kick.getChannel` | `read` | Get a Kick channel's profile, socials, follower count, chat modes, links, subscriber badges and live stream. Cost: 1 credit. |
| `kick.getChannelLeaderboard` | `socialfetch.api.kick.getChannelLeaderboard` | `read` | Get a Kick channel's top gifters for all time, last week and last month. Cost: 1 credit. |
| `kick.getChannelLivestream` | `socialfetch.api.kick.getChannelLivestream` | `read` | Check whether a Kick channel is live. Cost: 1 credit. |
| `kick.getClip` | `socialfetch.api.kick.getClip` | `read` | Get a Kick clip by id. Cost: 1 credit. |
| `kick.getClipTranscript` | `socialfetch.api.kick.getClipTranscript` | `read` | Get the transcript of a Kick clip's audio by clip id. Cost: 1 credit; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 601 credits. |
| `kick.getUser` | `socialfetch.api.kick.getUser` | `read` | Get a Kick user profile by username. Cost: 1 credit. |
| `kick.getVideo` | `socialfetch.api.kick.getVideo` | `read` | Get a Kick VOD by UUID. Cost: 1 credit. |
| `kick.listCategories` | `socialfetch.api.kick.listCategories` | `read` | List the busiest Kick categories, 32 per page, up to page 20. Cost: 1 credit. |
| `kick.listCategoryGroups` | `socialfetch.api.kick.listCategoryGroups` | `read` | List Kick's top-level category groups. Cost: 1 credit. |
| `kick.listChannelChatters` | `socialfetch.api.kick.listChannelChatters` | `read` | List up to 100 people in a live Kick channel's chat. Cost: 1 credit. |
| `kick.listChannelClips` | `socialfetch.api.kick.listChannelClips` | `read` | List a Kick channel's clips filtered by views or date and by time window, with a cursor. Cost: 1 credit. |
| `kick.listChannelEmotes` | `socialfetch.api.kick.listChannelEmotes` | `read` | List a Kick channel's emotes plus the shared global emotes and emoji. Cost: 1 credit. |
| `kick.listChannelGoals` | `socialfetch.api.kick.listChannelGoals` | `read` | List a Kick channel's follower and subscriber goals with their progress. Cost: 1 credit. |
| `kick.listChannelRewards` | `socialfetch.api.kick.listChannelRewards` | `read` | List a Kick channel's channel-point rewards, including disabled and paused ones. Cost: 1 credit. |
| `kick.listChannelVideos` | `socialfetch.api.kick.listChannelVideos` | `read` | List a Kick channel's latest videos, up to 30, newest first and with no paging. Cost: 1 credit. |
| `kick.listClips` | `socialfetch.api.kick.listClips` | `read` | List Kick clips globally by views or date and time window, by category, or the newest clips across Kick; cursor paging. Newest first holds within a page, and clip times can overlap across pages. A walk ends after 200 pages, which can be less than a full day of sort=date clips. Cost: 1 credit. |
| `kick.listDrops` | `socialfetch.api.kick.listDrops` | `read` | List Kick drop campaigns, including expired ones. Cost: 1 credit. |
| `kick.listEvents` | `socialfetch.api.kick.listEvents` | `read` | List Kick events, the featured events, or one event by id or slug, its live streams or its clips. Cost: 1 credit. |
| `kick.listLanguageCodes` | `socialfetch.api.kick.listLanguageCodes` | `read` | List the language codes the Kick live directory accepts. Cost: 1 credit. |
| `kick.listLivestreams` | `socialfetch.api.kick.listLivestreams` | `read` | List live streams in the Kick directory. Cost: 1 credit. |
| `kick.listTopCategories` | `socialfetch.api.kick.listTopCategories` | `read` | List the busiest Kick categories. Cost: 1 credit. |
| `kick.listTopChannels` | `socialfetch.api.kick.listTopChannels` | `read` | List Kick's top channels by followers and live status, with a limit. Cost: 1 credit. |
| `kick.listTopGiftedLivestreams` | `socialfetch.api.kick.listTopGiftedLivestreams` | `read` | List the live Kick streams receiving the most gifts. Cost: 1 credit. |
| `kick.search` | `socialfetch.api.kick.search` | `read` | Search Kick channels and categories by a word of at least three characters. Cost: 1 credit. |
| `klarna.getCategoryFilters` | `socialfetch.api.klarna.getCategoryFilters` | `read` | Get the filters of a Klarna category, such as brand, price, store and its own specifications, or one filter's options with product counts. Cost: 1 credit. |
| `klarna.getCategoryGuide` | `socialfetch.api.klarna.getCategoryGuide` | `read` | Get a Klarna category's buying guide. Cost: 1 credit. |
| `klarna.getDealFilters` | `socialfetch.api.klarna.getDealFilters` | `read` | Get the categories, brands, stores and discount bands Klarna offers on its deals, with deal counts. Cost: 1 credit. |
| `klarna.getProduct` | `socialfetch.api.klarna.getProduct` | `read` | Get a Klarna product by id in any Klarna country. Cost: 1 credit. |
| `klarna.getProductOffers` | `socialfetch.api.klarna.getProductOffers` | `read` | List store offers for a Klarna product. Cost: 1 credit. |
| `klarna.getProductPriceHistory` | `socialfetch.api.klarna.getProductPriceHistory` | `read` | Get a Klarna product's lowest price for each day of the last three months, with the store that had it. Cost: 1 credit. |
| `klarna.getProductReviews` | `socialfetch.api.klarna.getProductReviews` | `read` | List shopper and professional reviews for a Klarna product. Cost: 1 credit. |
| `klarna.getProductReviewSummary` | `socialfetch.api.klarna.getProductReviewSummary` | `read` | Get a Klarna product's average rating, review counts and score distributions for shoppers and professionals. Cost: 1 credit. |
| `klarna.getSearchSuggestions` | `socialfetch.api.klarna.getSearchSuggestions` | `read` | List the products, categories, stores and brands Klarna suggests for partly typed text. Cost: 1 credit. |
| `klarna.getSimilarProducts` | `socialfetch.api.klarna.getSimilarProducts` | `read` | List the products Klarna shows as similar to a product, with prices and ratings. Cost: 1 credit. |
| `klarna.getStoreProducts` | `socialfetch.api.klarna.getStoreProducts` | `read` | List a store's products on sale on Klarna. Cost: 1 credit. |
| `klarna.listCategoryChildren` | `socialfetch.api.klarna.listCategoryChildren` | `read` | List Klarna's top-level categories, or the categories and sub-categories below one, each with the ones a level further down. Cost: 1 credit. |
| `klarna.listCategoryKeywords` | `socialfetch.api.klarna.listCategoryKeywords` | `read` | List the popular searches Klarna shows for a category, each with the page that search opens. Cost: 1 credit. |
| `klarna.listCategoryProducts` | `socialfetch.api.klarna.listCategoryProducts` | `read` | List products in a Klarna category in any Klarna country. Cost: 1 credit. |
| `klarna.listDeals` | `socialfetch.api.klarna.listDeals` | `read` | List products on sale on Klarna. Cost: 1 credit. |
| `klarna.listStores` | `socialfetch.api.klarna.listStores` | `read` | List stores with products on sale on Klarna in a country. Cost: 1 credit. |
| `klarna.searchProducts` | `socialfetch.api.klarna.searchProducts` | `read` | Search Klarna products by keyword in any Klarna country. Cost: 1 credit. |
| `koFi.getAlbum` | `socialfetch.api.koFi.getAlbum` | `read` | Get one public Ko-fi album with its gallery tiles, 15 a page. Cost: 1 credit. |
| `koFi.getGalleryItem` | `socialfetch.api.koFi.getGalleryItem` | `read` | Get a Ko-fi gallery item by id. Cost: 1 credit. |
| `koFi.getPost` | `socialfetch.api.koFi.getPost` | `read` | Get a Ko-fi post's title, author, date, full body, image and tags. Cost: 1 credit. |
| `koFi.getProfile` | `socialfetch.api.koFi.getProfile` | `read` | Get a Ko-fi creator's public profile by handle. Cost: 1 credit. |
| `koFi.getShopItem` | `socialfetch.api.koFi.getShopItem` | `read` | Get a Ko-fi shop item by alias. Cost: 1 credit. |
| `koFi.listAlbums` | `socialfetch.api.koFi.listAlbums` | `read` | List a Ko-fi creator's public albums. Cost: 1 credit. |
| `koFi.listComments` | `socialfetch.api.koFi.listComments` | `read` | List a Ko-fi post's comments and one level of replies, 25 a page. Cost: 1 credit. |
| `koFi.listCommissions` | `socialfetch.api.koFi.listCommissions` | `read` | List a Ko-fi creator's commissions. Cost: 1 credit. |
| `koFi.listGallery` | `socialfetch.api.koFi.listGallery` | `read` | List items in a Ko-fi creator's gallery. Cost: 1 credit. |
| `koFi.listPosts` | `socialfetch.api.koFi.listPosts` | `read` | List posts from a Ko-fi creator's feed. Cost: 1 credit. |
| `koFi.listShopItems` | `socialfetch.api.koFi.listShopItems` | `read` | List a Ko-fi creator's shop items. Cost: 1 credit. |
| `koFi.listSupporters` | `socialfetch.api.koFi.listSupporters` | `read` | List a Ko-fi creator's ranked supporters, up to ten from the leaderboard or else the top three, with rank and avatar. Cost: 1 credit. |
| `koFi.listTiers` | `socialfetch.api.koFi.listTiers` | `read` | List a Ko-fi creator's membership tiers. Cost: 1 credit. |
| `kohls.getProductQuestions` | `socialfetch.api.kohls.getProductQuestions` | `read` | List shopper questions about a Kohl's product with their answers. Cost: 1 credit. |
| `kohls.getProductReviews` | `socialfetch.api.kohls.getProductReviews` | `read` | List reviews for a Kohl's product. Cost: 1 credit. |
| `kohls.search` | `socialfetch.api.kohls.search` | `read` | Search Kohl's products by keyword. Cost: 4 credits. |
| `komi.getProfile` | `socialfetch.api.komi.getProfile` | `read` | Get a Komi creator page by handle. Cost: 1 credit. |
| `kwai.getProfile` | `socialfetch.api.kwai.getProfile` | `read` | Get a Kwai profile by handle. Cost: 1 credit. |
| `kwai.getVideo` | `socialfetch.api.kwai.getVideo` | `read` | Get a Kwai video by URL. Cost: 1 credit. |
| `kwai.listProfileVideos` | `socialfetch.api.kwai.listProfileVideos` | `read` | List a Kwai creator's videos, newest first, about 20 a page with a cursor. Cost: 1 credit. |
| `lemmy.getComment` | `socialfetch.api.lemmy.getComment` | `read` | Get a Lemmy comment. Cost: 1 credit. |
| `lemmy.getCommunity` | `socialfetch.api.lemmy.getCommunity` | `read` | Get a Lemmy community. Cost: 1 credit. |
| `lemmy.getInstance` | `socialfetch.api.lemmy.getInstance` | `read` | Get Lemmy instance version, counts, registration and federation settings. Cost: 1 credit. |
| `lemmy.getPost` | `socialfetch.api.lemmy.getPost` | `read` | Get a Lemmy post. Cost: 1 credit. |
| `lemmy.getUser` | `socialfetch.api.lemmy.getUser` | `read` | Get a Lemmy user profile. Cost: 1 credit. |
| `lemmy.listComments` | `socialfetch.api.lemmy.listComments` | `read` | List the latest Lemmy comments across an instance or community. Cost: 1 credit. |
| `lemmy.listCommunities` | `socialfetch.api.lemmy.listCommunities` | `read` | List Lemmy communities, local or federated, in the order asked for. Cost: 1 credit. |
| `lemmy.listInstances` | `socialfetch.api.lemmy.listInstances` | `read` | List federated Lemmy instances. Cost: 2 credits. |
| `lemmy.listModlog` | `socialfetch.api.lemmy.listModlog` | `read` | List the Lemmy moderation log by kind, community or moderator. Cost: 1 credit. |
| `lemmy.listPostComments` | `socialfetch.api.lemmy.listPostComments` | `read` | List comments on one Lemmy post, or the replies to one comment. Cost: 1 credit. |
| `lemmy.listPosts` | `socialfetch.api.lemmy.listPosts` | `read` | List Lemmy posts, optionally for one community, in the order asked for. Cost: 1 credit. |
| `lemmy.listUserComments` | `socialfetch.api.lemmy.listUserComments` | `read` | List Lemmy comments by one user, in the order asked for. Cost: 1 credit. |
| `lemmy.listUserPosts` | `socialfetch.api.lemmy.listUserPosts` | `read` | List Lemmy posts by one user, in the order asked for. Cost: 1 credit. |
| `lemmy.search` | `socialfetch.api.lemmy.search` | `read` | Search Lemmy posts, comments, communities, users or exact URLs; All and Comments can take longer. Cost: 1 credit. |
| `letterboxd.getFilm` | `socialfetch.api.letterboxd.getFilm` | `read` | Get a Letterboxd film's identity, synopsis, cast, crew, releases, rating, similar films and popular reviews. Cost: 1 credit. |
| `letterboxd.getList` | `socialfetch.api.letterboxd.getList` | `read` | Get a Letterboxd list and its first 100 films. Cost: 1 credit. |
| `letterboxd.getReview` | `socialfetch.api.letterboxd.getReview` | `read` | Get a Letterboxd review. Cost: 1 credit. |
| `letterboxd.getUser` | `socialfetch.api.letterboxd.getUser` | `read` | Get a Letterboxd member's public header and the number of films they have watched. Cost: 1 credit. |
| `letterboxd.getUserActivity` | `socialfetch.api.letterboxd.getUserActivity` | `read` | List a Letterboxd member's recent activity. Cost: 1 credit. |
| `letterboxd.getUserStats` | `socialfetch.api.letterboxd.getUserStats` | `read` | Get a Letterboxd member's statistics, or the partial header when they are restricted. Cost: 1 credit. |
| `letterboxd.listPersonFilms` | `socialfetch.api.letterboxd.listPersonFilms` | `read` | List the films in a Letterboxd person or studio filmography; a studio returns its first 24. Cost: 1 credit. |
| `letterboxd.listPopularMembers` | `socialfetch.api.letterboxd.listPopularMembers` | `read` | List the first 30 popular Letterboxd members, with their public counts. Cost: 1 credit. |
| `letterboxd.listUserDiary` | `socialfetch.api.letterboxd.listUserDiary` | `read` | List the first 50 diary entries of a Letterboxd member. Cost: 1 credit. |
| `letterboxd.listUserFilms` | `socialfetch.api.letterboxd.listUserFilms` | `read` | List the first 72 films a Letterboxd member has watched, with their rating and like. Cost: 1 credit. |
| `letterboxd.listUserFollowers` | `socialfetch.api.letterboxd.listUserFollowers` | `read` | List the first 25 followers of a Letterboxd member. Cost: 1 credit. |
| `letterboxd.listUserFollowing` | `socialfetch.api.letterboxd.listUserFollowing` | `read` | List the first 25 accounts a Letterboxd member follows. Cost: 1 credit. |
| `letterboxd.listUserLists` | `socialfetch.api.letterboxd.listUserLists` | `read` | List the first 12 public lists of a Letterboxd member. Cost: 1 credit. |
| `letterboxd.listUserReviews` | `socialfetch.api.letterboxd.listUserReviews` | `read` | List the first 12 reviews of a Letterboxd member. Cost: 1 credit. |
| `letterboxd.listUserTags` | `socialfetch.api.letterboxd.listUserTags` | `read` | List up to 120 of a Letterboxd member's tags, with the number of films under each. Cost: 1 credit. |
| `letterboxd.listUserWatchlist` | `socialfetch.api.letterboxd.listUserWatchlist` | `read` | List the first 28 films on a Letterboxd member's public watchlist; a private one answers `restricted`. Cost: 1 credit. |
| `linkedin.findProfileEmail` | `socialfetch.api.linkedin.findProfileEmail` | `read` | Find a person's work email from their LinkedIn profile URL. Cost: 20 credits. |
| `linkedin.findProfilePhones` | `socialfetch.api.linkedin.findProfilePhones` | `read` | Find a person's phone numbers from their LinkedIn profile URL. Cost: 30 credits; 3 credits when nothing is found. |
| `linkedin.getActivity` | `socialfetch.api.linkedin.getActivity` | `read` | Get a LinkedIn activity by id. Cost: 3 credits. |
| `linkedin.getActivityComments` | `socialfetch.api.linkedin.getActivityComments` | `read` | List comments on a LinkedIn activity. Cost: 3 credits. |
| `linkedin.getActivityReactions` | `socialfetch.api.linkedin.getActivityReactions` | `read` | List reactions on a LinkedIn activity. Cost: 8 credits. |
| `linkedin.getAdLibraryAd` | `socialfetch.api.linkedin.getAdLibraryAd` | `read` | Get a LinkedIn Ad Library ad by ad id or Ad Library URL. Cost: 3 credits. |
| `linkedin.getAffiliatedOrganizations` | `socialfetch.api.linkedin.getAffiliatedOrganizations` | `read` | List affiliated organizations for a LinkedIn organization. Cost: 3 credits. |
| `linkedin.getCommentReplies` | `socialfetch.api.linkedin.getCommentReplies` | `read` | List replies to a LinkedIn comment. Cost: 6 credits. |
| `linkedin.getCompany` | `socialfetch.api.linkedin.getCompany` | `read` | Get a LinkedIn company page by company URL — for a /school/ or organization-guest URL, use `linkedin.getOrganization` with the URL as `slug`. Cost: 1 credit. |
| `linkedin.getEmploymentHistory` | `socialfetch.api.linkedin.getEmploymentHistory` | `read` | Get grouped employment history for a LinkedIn person. Cost: 3 credits. |
| `linkedin.getGroup` | `socialfetch.api.linkedin.getGroup` | `read` | Get a LinkedIn group by id. Cost: 3 credits. |
| `linkedin.getGroupPosts` | `socialfetch.api.linkedin.getGroupPosts` | `read` | List posts in a LinkedIn group. Cost: 6 credits. |
| `linkedin.getHiringTeam` | `socialfetch.api.linkedin.getHiringTeam` | `read` | List the hiring team for a LinkedIn job. Cost: 3 credits. |
| `linkedin.getInterests` | `socialfetch.api.linkedin.getInterests` | `read` | Get interests for a LinkedIn person: up to 20 per category, with no further pages. Cost: 3 credits. |
| `linkedin.getJob` | `socialfetch.api.linkedin.getJob` | `read` | Get a LinkedIn job by id. Cost: 3 credits. |
| `linkedin.getJobs` | `socialfetch.api.linkedin.getJobs` | `read` | Get LinkedIn jobs by URL. Cost: Up to 3 credits per URL; up to 50 URLs per request; max 150 credits; you're only charged for what's returned, including verified misses. |
| `linkedin.getOrganization` | `socialfetch.api.linkedin.getOrganization` | `read` | Get a LinkedIn organization by slug or id. Cost: 6 credits; +3 credits for slug; max 9 credits; you're only charged for what's returned. |
| `linkedin.getOrganizationHeadcount` | `socialfetch.api.linkedin.getOrganizationHeadcount` | `read` | Get headcount for a LinkedIn organization. Cost: 3 credits. |
| `linkedin.getOrganizationInsights` | `socialfetch.api.linkedin.getOrganizationInsights` | `read` | Get where a LinkedIn organization's employees live, studied and work, with counts. Cost: 6 credits. |
| `linkedin.getOrganizationJobs` | `socialfetch.api.linkedin.getOrganizationJobs` | `read` | List jobs for LinkedIn organizations. Cost: 3 credits. |
| `linkedin.getOrganizationPosts` | `socialfetch.api.linkedin.getOrganizationPosts` | `read` | List posts from a LinkedIn organization. Cost: 6 credits. |
| `linkedin.getOrganizations` | `socialfetch.api.linkedin.getOrganizations` | `read` | Get LinkedIn organizations by URL. Cost: Up to 9 credits per URL; up to 50 URLs per request; max 450 credits; you're only charged for what's returned, including verified misses. |
| `linkedin.getPost` | `socialfetch.api.linkedin.getPost` | `read` | Get a LinkedIn post or article by URL. Cost: 1 credit. |
| `linkedin.getPostTranscript` | `socialfetch.api.linkedin.getPostTranscript` | `read` | Get the transcript for a LinkedIn post video by URL. Cost: 5 credits when a transcript is found; free when a transcript is unavailable. |
| `linkedin.getProfile` | `socialfetch.api.linkedin.getProfile` | `read` | Get a LinkedIn profile by handle or entity id. Cost: 5 credits. |
| `linkedin.getProfileComments` | `socialfetch.api.linkedin.getProfileComments` | `read` | List comments authored by a LinkedIn person. Cost: 3 credits. |
| `linkedin.getProfileContact` | `socialfetch.api.linkedin.getProfileContact` | `read` | Get the websites and profile links a LinkedIn person lists publicly. Cost: 6 credits. |
| `linkedin.getProfileFeatured` | `socialfetch.api.linkedin.getProfileFeatured` | `read` | Get up to 5 items a LinkedIn person features on their profile. Cost: 6 credits. |
| `linkedin.getProfilePosts` | `socialfetch.api.linkedin.getProfilePosts` | `read` | List posts from a LinkedIn person. Cost: 3 credits. |
| `linkedin.getProfileReactions` | `socialfetch.api.linkedin.getProfileReactions` | `read` | List the posts a LinkedIn person reacted to, with each reaction. Cost: 6 credits. |
| `linkedin.getProfiles` | `socialfetch.api.linkedin.getProfiles` | `read` | Get LinkedIn person profiles by URL. Cost: Up to 5 credits per URL; up to 50 URLs per request; max 250 credits; you're only charged for what's returned, including verified misses. |
| `linkedin.getRecommendations` | `socialfetch.api.linkedin.getRecommendations` | `read` | Get recommendations for a LinkedIn person. Cost: 3 credits. |
| `linkedin.getRelatedJobs` | `socialfetch.api.linkedin.getRelatedJobs` | `read` | List related jobs for a LinkedIn job. Cost: 3 credits. |
| `linkedin.getSimilarJobs` | `socialfetch.api.linkedin.getSimilarJobs` | `read` | List similar LinkedIn jobs. Cost: 3 credits. |
| `linkedin.getSimilarOrganizations` | `socialfetch.api.linkedin.getSimilarOrganizations` | `read` | List similar LinkedIn organizations. Cost: 3 credits. |
| `linkedin.getSimilarPeople` | `socialfetch.api.linkedin.getSimilarPeople` | `read` | List similar LinkedIn people. Cost: 3 credits. |
| `linkedin.listCompanyPosts` | `socialfetch.api.linkedin.listCompanyPosts` | `read` | List posts from one specific LinkedIn company page by URL (not a keyword search — use linkedin.posts.search.list to search across public posts). Cost: 1 credit. |
| `linkedin.resolveOrganization` | `socialfetch.api.linkedin.resolveOrganization` | `read` | Resolve a LinkedIn organization slug to an organization id. Cost: 3 credits. |
| `linkedin.resolvePerson` | `socialfetch.api.linkedin.resolvePerson` | `read` | Resolve a LinkedIn handle to a person entity id. Cost: 3 credits. |
| `linkedin.searchAdLibraryAds` | `socialfetch.api.linkedin.searchAdLibraryAds` | `read` | Search LinkedIn Ad Library ads by company, keyword, or company id. Cost: 3 credits. |
| `linkedin.searchJobs` | `socialfetch.api.linkedin.searchJobs` | `read` | Search LinkedIn jobs by keyword and filters. Cost: 6 credits. |
| `linkedin.searchLocations` | `socialfetch.api.linkedin.searchLocations` | `read` | Search LinkedIn locations by name to get the geo IDs search filters take. Cost: 1 credit. |
| `linkedin.searchOrganizations` | `socialfetch.api.linkedin.searchOrganizations` | `read` | Search LinkedIn organizations by name keyword, filtered by location, size and industry. Cost: 8 credits. |
| `linkedin.searchPeople` | `socialfetch.api.linkedin.searchPeople` | `read` | Search LinkedIn people by keyword and filters. Cost: 8 credits. |
| `linkedin.searchPosts` | `socialfetch.api.linkedin.searchPosts` | `read` | Search public LinkedIn posts site-wide by keyword (not scoped to one profile or company — use linkedin.profiles.posts.list or linkedin.company.posts.list for that). Cost: 5 credits. |
| `linkedin.searchSchools` | `socialfetch.api.linkedin.searchSchools` | `read` | Search LinkedIn schools by name. Cost: 3 credits. |
| `linkedinData.getCompany` | `socialfetch.api.linkedinData.getCompany` | `read` | Get a stored LinkedIn company by slug or permanent company ID (org_…). Cost: 3 credits. |
| `linkedinData.getCompanyEmployees` | `socialfetch.api.linkedinData.getCompanyEmployees` | `read` | List a company's current and former employees, filtered by title, location and start date, with the newest starters or latest leavers first. Cost: 3 credits. |
| `linkedinData.getCompanyHeadcount` | `socialfetch.api.linkedinData.getCompanyHeadcount` | `read` | Get a company's monthly headcount, hires and departures since 2010, in total or split by department, seniority or country. Cost: 3 credits. |
| `linkedinData.getCompanyTalentFlows` | `socialfetch.api.linkedinData.getCompanyTalentFlows` | `read` | List the companies a company's people moved to after leaving, or came from before joining, ranked by the number of people. Cost: 3 credits. |
| `linkedinData.getCompanyWorkforce` | `socialfetch.api.linkedinData.getCompanyWorkforce` | `read` | Get a company's workforce metrics: size, 12-month growth, hires, departures, attrition, a layoff signal, retention, promotions, talent movement, and the education, experience and AI skills of its staff. Cost: 3 credits. |
| `linkedinData.getInstitution` | `socialfetch.api.linkedinData.getInstitution` | `read` | Get a LinkedIn school or university by its normalized name. Cost: 3 credits. |
| `linkedinData.getInstitutionAlumni` | `socialfetch.api.linkedinData.getInstitutionAlumni` | `read` | List a school's alumni and current students, filtered by degree, field of study, years and location. Cost: 3 credits. |
| `linkedinData.getProfile` | `socialfetch.api.linkedinData.getProfile` | `read` | Get a stored LinkedIn profile by handle or permanent person ID (prsn_…), with positions, education and skills. Cost: 3 credits. |
| `linkedinData.getSkill` | `socialfetch.api.linkedinData.getSkill` | `read` | Get a LinkedIn skill by its ID (skl_…). Cost: 1 credit. |
| `linkedinData.getWorkforceIndex` | `socialfetch.api.linkedinData.getWorkforceIndex` | `read` | Get monthly headcount, hires and departures summed over every company in the world, one country or one industry, to benchmark a company against. Cost: 3 credits. |
| `linkedinData.getWorkforceRankings` | `socialfetch.api.linkedinData.getWorkforceRankings` | `read` | Get a workforce leaderboard: the fastest-growing or fastest-shrinking companies, layoff spikes, talent magnets or top hirers, worldwide or in one country. Cost: 3 credits. |
| `linkedinData.listWorkforceCompanies` | `socialfetch.api.linkedinData.listWorkforceCompanies` | `read` | List the companies that have workforce data, page by page, with the ids the workforce endpoints take. Cost: 3 credits. |
| `linkedinData.searchCompanies` | `socialfetch.api.linkedinData.searchCompanies` | `read` | Search stored LinkedIn companies by name or website, filtered by size, followers, industry, headquarters and founding year. Cost: 3 credits. |
| `linkedinData.searchInstitutions` | `socialfetch.api.linkedinData.searchInstitutions` | `read` | Search LinkedIn schools and universities by name, for the IDs and names the institution, alumni and people search routes take. Cost: 3 credits. |
| `linkedinData.searchJobChanges` | `socialfetch.api.linkedinData.searchJobChanges` | `read` | Search people who recently joined, left or changed title at a company, freshest first. Cost: 3 credits. |
| `linkedinData.searchPeople` | `socialfetch.api.linkedinData.searchPeople` | `read` | Search stored LinkedIn profiles with over 40 filters: title, company, skills, education, tenure and recent job changes. Cost: 3 credits. |
| `linkedinData.searchSkills` | `socialfetch.api.linkedinData.searchSkills` | `read` | Search LinkedIn skills by name, for the skill names the people search takes. Cost: 1 credit. |
| `linkme.getProfile` | `socialfetch.api.linkme.getProfile` | `read` | Get a Linkme profile by handle. Cost: 1 credit. |
| `linktree.getProfile` | `socialfetch.api.linktree.getProfile` | `read` | Get a public Linktree profile by handle. Cost: 1 credit. |
| `lnkBio.getProfile` | `socialfetch.api.lnkBio.getProfile` | `read` | Get a Lnk.Bio profile's identity, bio, avatar, social icons, page tabs and main-page links. Cost: 1 credit. |
| `lnkBio.listLinks` | `socialfetch.api.lnkBio.listLinks` | `read` | List a Lnk.Bio profile's links, paged with a cursor. Cost: 1 credit. |
| `lnkBio.listProfiles` | `socialfetch.api.lnkBio.listProfiles` | `read` | List public Lnk.Bio profiles with last-modified time and priority; an empty page can still have more. Cost: 1 credit. |
| `lnkBio.searchLinks` | `socialfetch.api.lnkBio.searchLinks` | `read` | Search inside one Lnk.Bio profile's links, up to 30 matches, with a visible cap flag and no paging. Cost: 1 credit. |
| `mastodon.getHashtag` | `socialfetch.api.mastodon.getHashtag` | `read` | Get daily use and account counts for a Mastodon hashtag. Cost: 1 credit. |
| `mastodon.getPost` | `socialfetch.api.mastodon.getPost` | `read` | Get a public Mastodon post by URL. Cost: 1 credit. |
| `mastodon.getPostContext` | `socialfetch.api.mastodon.getPostContext` | `read` | Get the posts a Mastodon post replies to and the replies under it. Cost: 1 credit. |
| `mastodon.getPostsBatch` | `socialfetch.api.mastodon.getPostsBatch` | `read` | Get up to 20 Mastodon posts by their ids. Cost: 1 credit. |
| `mastodon.getProfile` | `socialfetch.api.mastodon.getProfile` | `read` | Get a Mastodon account's public profile by handle. Cost: 1 credit. |
| `mastodon.getProfilesBatch` | `socialfetch.api.mastodon.getProfilesBatch` | `read` | Get up to 40 Mastodon profiles by their ids. Cost: 1 credit. |
| `mastodon.getServer` | `socialfetch.api.mastodon.getServer` | `read` | Get a Mastodon server's public profile, rules and statistics. Cost: 1 credit. |
| `mastodon.listDirectory` | `socialfetch.api.mastodon.listDirectory` | `read` | List the accounts a Mastodon server shows in its directory. Cost: 1 credit. |
| `mastodon.listHashtagTimeline` | `socialfetch.api.mastodon.listHashtagTimeline` | `read` | List public Mastodon posts with a hashtag. Cost: 1 credit. |
| `mastodon.listPostEdits` | `socialfetch.api.mastodon.listPostEdits` | `read` | List every saved version of a Mastodon post. Cost: 1 credit. |
| `mastodon.listPostReactions` | `socialfetch.api.mastodon.listPostReactions` | `read` | List the accounts that boosted or favourited a Mastodon post. Cost: 1 credit. |
| `mastodon.listProfileCollections` | `socialfetch.api.mastodon.listProfileCollections` | `read` | List an account's curated collections of accounts (Mastodon 4.7 and later), with the member accounts. Cost: 1 credit. |
| `mastodon.listProfileFollowers` | `socialfetch.api.mastodon.listProfileFollowers` | `read` | List the accounts that follow a Mastodon profile. Cost: 1 credit. |
| `mastodon.listProfileFollowing` | `socialfetch.api.mastodon.listProfileFollowing` | `read` | List the accounts a Mastodon profile follows. Cost: 1 credit. |
| `mastodon.listProfilePosts` | `socialfetch.api.mastodon.listProfilePosts` | `read` | List the public posts of a Mastodon profile. Cost: 1 credit. |
| `mastodon.listPublicTimeline` | `socialfetch.api.mastodon.listPublicTimeline` | `read` | List the public timeline of a Mastodon server. Cost: 1 credit. |
| `mastodon.listServerActivity` | `socialfetch.api.mastodon.listServerActivity` | `read` | Get twelve weeks of activity for a Mastodon server. Cost: 1 credit. |
| `mastodon.listServerBlocks` | `socialfetch.api.mastodon.listServerBlocks` | `read` | List the domains a Mastodon server publicly blocks. Cost: 1 credit. |
| `mastodon.listServerEmojis` | `socialfetch.api.mastodon.listServerEmojis` | `read` | List the custom emoji of a Mastodon server. Cost: 2 credits. |
| `mastodon.listServerPeers` | `socialfetch.api.mastodon.listServerPeers` | `read` | List the domains a Mastodon server federates with. Cost: 1 credit. |
| `mastodon.listTrendingHashtags` | `socialfetch.api.mastodon.listTrendingHashtags` | `read` | List the hashtags trending on a Mastodon server. Cost: 1 credit. |
| `mastodon.listTrendingLinks` | `socialfetch.api.mastodon.listTrendingLinks` | `read` | List the links trending on a Mastodon server. Cost: 1 credit. |
| `mastodon.listTrendingPosts` | `socialfetch.api.mastodon.listTrendingPosts` | `read` | List the posts trending on a Mastodon server. Cost: 1 credit. |
| `mastodon.search` | `socialfetch.api.mastodon.search` | `read` | Search a Mastodon server for accounts, hashtags or posts. Cost: 1 credit. |
| `medium.getSitemapIndex` | `socialfetch.api.medium.getSitemapIndex` | `read` | List one page of the available Medium sitemap files of one kind, with the newest real file. Cost: 2 credits. |
| `medium.listAuthorPosts` | `socialfetch.api.medium.listAuthorPosts` | `read` | List an author's ten newest Medium posts, with the full article HTML when the article body is available. Cost: 1 credit. |
| `medium.listPublicationPosts` | `socialfetch.api.medium.listPublicationPosts` | `read` | List a publication's ten newest Medium posts by Medium slug or its own domain, optionally filtered by tag. Cost: 1 credit. |
| `medium.listSitemapEntities` | `socialfetch.api.medium.listSitemapEntities` | `read` | List the user, publication, tag, list, topic, removed-post or removed-user URLs in one day's Medium sitemap. Cost: 1 credit. |
| `medium.listSitemapPosts` | `socialfetch.api.medium.listSitemapPosts` | `read` | List the post URLs and last-modified dates in one UTC day's Medium sitemap, paged with a cursor. Cost: 1 credit. |
| `medium.listTagPosts` | `socialfetch.api.medium.listTagPosts` | `read` | List the ten newest Medium posts carrying a tag, with snippets and first image when available. Cost: 1 credit. |
| `monitors.create` | `socialfetch.api.monitors.create` | `destructive` | Create a monitor that polls a watchable source on a schedule. Starts recurring checks that spend credits until the monitor is paused or deleted. |
| `monitors.delete` | `socialfetch.api.monitors.delete` | `destructive` | Delete a monitor permanently. |
| `monitors.get` | `socialfetch.api.monitors.get` | `read` | Get a monitor by id. |
| `monitors.list` | `socialfetch.api.monitors.list` | `read` | List monitors for the authenticated account. |
| `monitors.listChecks` | `socialfetch.api.monitors.listChecks` | `read` | List recent poll/check history for a monitor. |
| `monitors.listEvents` | `socialfetch.api.monitors.listEvents` | `read` | List detected events for a monitor. |
| `monitors.listSources` | `socialfetch.api.monitors.listSources` | `read` | List Social Fetch operations that can be watched by a monitor. |
| `monitors.trigger` | `socialfetch.api.monitors.trigger` | `destructive` | Manually trigger a monitor poll outside its schedule. Spends the credits of one check. |
| `monitors.update` | `socialfetch.api.monitors.update` | `destructive` | Update a monitor's schedule, destination, or status. A shorter schedule or a resumed monitor spends more credits. |
| `myAnimeList.getAnime` | `socialfetch.api.myAnimeList.getAnime` | `read` | Get a MyAnimeList anime title by id. Cost: 1 credit. |
| `myAnimeList.getAnimeEpisode` | `socialfetch.api.myAnimeList.getAnimeEpisode` | `read` | Get a MyAnimeList anime episode. Cost: 1 credit. |
| `myAnimeList.getAnimeStatistics` | `socialfetch.api.myAnimeList.getAnimeStatistics` | `read` | Get the status counts and score histogram for a MyAnimeList anime. Cost: 1 credit. |
| `myAnimeList.getCharacter` | `socialfetch.api.myAnimeList.getCharacter` | `read` | Get a MyAnimeList character's profile, attributes, biography and voice actors. Cost: 1 credit. |
| `myAnimeList.getClub` | `socialfetch.api.myAnimeList.getClub` | `read` | Get a MyAnimeList club by id. Cost: 1 credit. |
| `myAnimeList.getCompany` | `socialfetch.api.myAnimeList.getCompany` | `read` | Get a MyAnimeList company's profile, links and titles. Cost: 1 credit. |
| `myAnimeList.getFeatured` | `socialfetch.api.myAnimeList.getFeatured` | `read` | Get a MyAnimeList featured article. Cost: 1 credit. |
| `myAnimeList.getForumTopic` | `socialfetch.api.myAnimeList.getForumTopic` | `read` | Get a MyAnimeList forum topic with its posts and paging. Cost: 1 credit. |
| `myAnimeList.getManga` | `socialfetch.api.myAnimeList.getManga` | `read` | Get a MyAnimeList manga title by id. Cost: 1 credit. |
| `myAnimeList.getMangaStatistics` | `socialfetch.api.myAnimeList.getMangaStatistics` | `read` | Get the status counts and score histogram for a MyAnimeList manga. Cost: 1 credit. |
| `myAnimeList.getNews` | `socialfetch.api.myAnimeList.getNews` | `read` | Get a MyAnimeList news article. Cost: 1 credit. |
| `myAnimeList.getPerson` | `socialfetch.api.myAnimeList.getPerson` | `read` | Get a MyAnimeList person's profile, voice roles, staff work and published works. Cost: 1 credit. |
| `myAnimeList.getSeason` | `socialfetch.api.myAnimeList.getSeason` | `read` | Get a whole MyAnimeList anime season with every title card. Cost: 1 credit. |
| `myAnimeList.getStack` | `socialfetch.api.myAnimeList.getStack` | `read` | Get a MyAnimeList interest stack with its entries and restacks. Cost: 1 credit. |
| `myAnimeList.getUser` | `socialfetch.api.myAnimeList.getUser` | `read` | Get a public MyAnimeList user profile. Cost: 1 credit. |
| `myAnimeList.listAnimeCharacters` | `socialfetch.api.myAnimeList.listAnimeCharacters` | `read` | List the characters, voice actors and staff on a MyAnimeList anime. Cost: 1 credit. |
| `myAnimeList.listAnimeEpisodes` | `socialfetch.api.myAnimeList.listAnimeEpisodes` | `read` | List episodes of a MyAnimeList anime title. Cost: 1 credit. |
| `myAnimeList.listAnimePictures` | `socialfetch.api.myAnimeList.listAnimePictures` | `read` | List the pictures for a MyAnimeList anime. Cost: 1 credit. |
| `myAnimeList.listAnimeRecommendations` | `socialfetch.api.myAnimeList.listAnimeRecommendations` | `read` | List the recommended titles and user recommendations for a MyAnimeList anime. Cost: 1 credit. |
| `myAnimeList.listAnimeReviews` | `socialfetch.api.myAnimeList.listAnimeReviews` | `read` | List reviews for a MyAnimeList anime title. Cost: 1 credit. |
| `myAnimeList.listAnimeVideos` | `socialfetch.api.myAnimeList.listAnimeVideos` | `read` | List the promo and episode videos for a MyAnimeList anime. Cost: 1 credit. |
| `myAnimeList.listFeatured` | `socialfetch.api.myAnimeList.listFeatured` | `read` | List MyAnimeList featured articles, 20 per page, with a cursor. Cost: 1 credit. |
| `myAnimeList.listGenreTitles` | `socialfetch.api.myAnimeList.listGenreTitles` | `read` | List MyAnimeList titles in a genre, theme or demographic. Cost: 1 credit. |
| `myAnimeList.listMangaCharacters` | `socialfetch.api.myAnimeList.listMangaCharacters` | `read` | List the characters, voice actors and staff on a MyAnimeList manga. Cost: 1 credit. |
| `myAnimeList.listMangaPictures` | `socialfetch.api.myAnimeList.listMangaPictures` | `read` | List the pictures for a MyAnimeList manga. Cost: 1 credit. |
| `myAnimeList.listMangaRecommendations` | `socialfetch.api.myAnimeList.listMangaRecommendations` | `read` | List the recommended titles and user recommendations for a MyAnimeList manga. Cost: 1 credit. |
| `myAnimeList.listMangaReviews` | `socialfetch.api.myAnimeList.listMangaReviews` | `read` | List reviews for a MyAnimeList manga title. Cost: 1 credit. |
| `myAnimeList.listNews` | `socialfetch.api.myAnimeList.listNews` | `read` | List MyAnimeList news articles, 20 per page, with a cursor. Cost: 1 credit. |
| `myAnimeList.listSeasons` | `socialfetch.api.myAnimeList.listSeasons` | `read` | List every MyAnimeList season in the archive or upcoming titles. Cost: 1 credit. |
| `myAnimeList.listTop` | `socialfetch.api.myAnimeList.listTop` | `read` | List MyAnimeList anime or manga rankings, 50 rows per page. Cost: 1 credit. |
| `myAnimeList.listUserActivity` | `socialfetch.api.myAnimeList.listUserActivity` | `read` | List a public MyAnimeList user's anime, episode or manga activity. Cost: 1 credit. |
| `myAnimeList.listUserAnimeList` | `socialfetch.api.myAnimeList.listUserAnimeList` | `read` | List a MyAnimeList user's public anime list. Cost: 1 credit. |
| `myAnimeList.listUserMangaList` | `socialfetch.api.myAnimeList.listUserMangaList` | `read` | List a MyAnimeList user's public manga list. Cost: 1 credit. |
| `myAnimeList.listUserReviews` | `socialfetch.api.myAnimeList.listUserReviews` | `read` | List the reviews written by a public MyAnimeList user. Cost: 1 credit. |
| `myAnimeList.search` | `socialfetch.api.myAnimeList.search` | `read` | Search MyAnimeList anime, manga, characters and people. Cost: 1 credit. |
| `myAnimeList.suggest` | `socialfetch.api.myAnimeList.suggest` | `read` | Get MyAnimeList autocomplete suggestions across anime, manga, characters, people and more. Cost: 1 credit. |
| `naver.checkAdultTerm` | `socialfetch.api.naver.checkAdultTerm` | `read` | Check whether Naver treats search words as adult-only. Cost: 1 credit. |
| `naver.checkTypo` | `socialfetch.api.naver.checkTypo` | `read` | Get what Naver searches for instead when words are mistyped, such as Korean typed on an English keyboard. Cost: 1 credit. |
| `naver.getBlog` | `socialfetch.api.naver.getBlog` | `read` | Get a Naver blog's card, its visitor counter for the last five days and its newest posts. Cost: 1 credit. |
| `naver.getPlace` | `socialfetch.api.naver.getPlace` | `read` | Get a Naver Place by id. Cost: 1 credit. |
| `naver.getPlaceRank` | `socialfetch.api.naver.getPlaceRank` | `read` | Check where a Naver Place ranks in Naver Map for up to five keywords. Cost: 1 credit. |
| `naver.getSearchBrief` | `socialfetch.api.naver.getSearchBrief` | `read` | Get the top Naver blog posts, news, cafe articles, KnowledgeiN questions and web documents for a keyword. Cost: 1 credit. |
| `naver.getSearchTrend` | `socialfetch.api.naver.getSearchTrend` | `read` | Get how often people searched Naver for up to five keywords over time. Cost: 1 credit. |
| `naver.getShoppingCategoryTrend` | `socialfetch.api.naver.getShoppingCategoryTrend` | `read` | Get how often Naver Shopping users clicked into a category over time. Cost: 1 credit. |
| `naver.getShoppingKeywordTrend` | `socialfetch.api.naver.getShoppingKeywordTrend` | `read` | Get how often Naver Shopping users clicked on up to five keywords inside a category over time. Cost: 1 credit. |
| `naver.listBlogPosts` | `socialfetch.api.naver.listBlogPosts` | `read` | List every post of a Naver blog, newest first, page by page. Cost: 1 credit. |
| `naver.listPlaceReviews` | `socialfetch.api.naver.listPlaceReviews` | `read` | List visitor reviews for a Naver Place, newest first. Cost: 1 credit. |
| `naver.listShoppingCategories` | `socialfetch.api.naver.listShoppingCategories` | `read` | List the Naver Shopping categories and their ids, one level at a time. Cost: 1 credit. |
| `naver.searchBlogs` | `socialfetch.api.naver.searchBlogs` | `read` | Search Naver blog posts by keyword, by relevance or newest first, 30 a page, with any ads listed apart. Cost: 1 credit. |
| `naver.searchCafes` | `socialfetch.api.naver.searchCafes` | `read` | Search Naver cafe (community forum) articles by keyword, 30 a page. Cost: 1 credit. |
| `naver.searchEncyclopedia` | `socialfetch.api.naver.searchEncyclopedia` | `read` | Search Naver's encyclopedia (지식백과) by keyword: the first 30 dictionary entries, articles and explainer videos. Cost: 1 credit. |
| `naver.searchImages` | `socialfetch.api.naver.searchImages` | `read` | Search Naver images by keyword, with the original image and the page it is on. Cost: 1 credit. |
| `naver.searchKin` | `socialfetch.api.naver.searchKin` | `read` | Search Naver KnowledgeiN (지식iN) questions and answers by keyword. Cost: 1 credit. |
| `naver.searchNews` | `socialfetch.api.naver.searchNews` | `read` | Search Naver News by keyword. Cost: 1 credit. |
| `naver.searchPlaces` | `socialfetch.api.naver.searchPlaces` | `read` | Search Naver Map places by keyword, in Naver's own order, up to 300 places deep. Cost: 1 credit. |
| `naver.searchWeb` | `socialfetch.api.naver.searchWeb` | `read` | Get the web documents Naver shows for a keyword on its main results page. Cost: 1 credit. |
| `npm.getDownloads` | `socialfetch.api.npm.getDownloads` | `read` | Get npm downloads for a package over a period or a day range, or the whole registry's total. Cost: 1 credit. |
| `npm.getOrg` | `socialfetch.api.npm.getOrg` | `read` | Get an npm org or scope profile, including the type npm actually stores. Cost: 1 credit. |
| `npm.getPackage` | `socialfetch.api.npm.getPackage` | `read` | Get an npm package's latest version, every dist-tag, publisher, dependencies and last week's downloads. Cost: 1 credit. |
| `npm.getPackageDetails` | `socialfetch.api.npm.getPackageDetails` | `read` | Get an npm package's full registry document. Cost: 1 credit. |
| `npm.getPackagesDownloads` | `socialfetch.api.npm.getPackagesDownloads` | `read` | Get npm downloads for up to 128 package names in one call, one result per requested name. Cost: 1 credit per name; up to 128 names per request; max 128 credits; a name that is not found is still charged. |
| `npm.getProvenance` | `socialfetch.api.npm.getProvenance` | `read` | Get the publish and SLSA provenance attestations attached to an npm version, decoded from their sigstore bundles. Cost: 1 credit. |
| `npm.getUser` | `socialfetch.api.npm.getUser` | `read` | Get an npm user's profile. Cost: 1 credit. |
| `npm.getVersion` | `socialfetch.api.npm.getVersion` | `read` | Get one npm package version by exact version or dist-tag. Cost: 1 credit. |
| `npm.getVersionDownloads` | `socialfetch.api.npm.getVersionDownloads` | `read` | Get last week's npm downloads for every version of a package. Cost: 1 credit. |
| `npm.listAdvisories` | `socialfetch.api.npm.listAdvisories` | `read` | List the security advisories affecting an npm package version, or every version. Cost: 1 credit. |
| `npm.listDependents` | `socialfetch.api.npm.listDependents` | `read` | List packages that depend on an npm package, 36 per page; a page past the served list is empty. Cost: 1 credit. |
| `npm.listOrgPackages` | `socialfetch.api.npm.listOrgPackages` | `read` | List the packages an npm org or scope can publish, 25 per page. Cost: 1 credit. |
| `npm.listRegistryChanges` | `socialfetch.api.npm.listRegistryChanges` | `read` | List npm registry changes from a sequence cursor, with deleted-document markers. Cost: 1 credit. |
| `npm.listRegistryPackages` | `socialfetch.api.npm.listRegistryPackages` | `read` | List npm package names in registry key order, with an opaque cursor. Cost: 1 credit. |
| `npm.listRegistryRecent` | `socialfetch.api.npm.listRegistryRecent` | `read` | List recent npm package updates, newest first, at most 50 items. Cost: 1 credit. |
| `npm.listUserPackages` | `socialfetch.api.npm.listUserPackages` | `read` | List the packages an npm user can publish, 25 per page. Cost: 1 credit. |
| `npm.listVersions` | `socialfetch.api.npm.listVersions` | `read` | List an npm package's versions, newest first. Cost: 1 credit. |
| `npm.search` | `socialfetch.api.npm.search` | `read` | Search the npm registry by words and qualifiers, ranked by npm's search score; a page past the results is empty. Cost: 1 credit. |
| `pillar.getProfile` | `socialfetch.api.pillar.getProfile` | `read` | Get a Pillar creator page by handle. Cost: 1 credit. |
| `pinterest.getPin` | `socialfetch.api.pinterest.getPin` | `read` | Fetch a public Pinterest pin by URL. Cost: 1 credit. |
| `pinterest.getProfile` | `socialfetch.api.pinterest.getProfile` | `read` | Get a public Pinterest profile by username. Cost: 1 credit. |
| `pinterest.getTopic` | `socialfetch.api.pinterest.getTopic` | `read` | Get a Pinterest topic by ideas URL. Cost: 1 credit. |
| `pinterest.listBoardPins` | `socialfetch.api.pinterest.listBoardPins` | `read` | List public pins on a Pinterest board by URL. Cost: 1 credit. |
| `pinterest.listProfileBoards` | `socialfetch.api.pinterest.listProfileBoards` | `read` | List public boards for a Pinterest profile. Cost: 1 credit. |
| `pinterest.listProfilePins` | `socialfetch.api.pinterest.listProfilePins` | `read` | List public pins for a Pinterest profile. Cost: 1 credit. |
| `pinterest.searchPins` | `socialfetch.api.pinterest.searchPins` | `read` | Search public Pinterest pins by keyword. Cost: 1 credit. |
| `polymarket.getBooks` | `socialfetch.api.polymarket.getBooks` | `read` | Get the order books of up to 150 Polymarket outcome tokens in one request. Cost: 1 credit per token id; up to 150 token ids per request; max 150 credits; a token id that isn't found is still charged. |
| `polymarket.getEvent` | `socialfetch.api.polymarket.getEvent` | `read` | Get a Polymarket event and its markets. Cost: 1 credit. |
| `polymarket.getEventInsights` | `socialfetch.api.polymarket.getEventInsights` | `read` | Get the written market context shown on a Polymarket event page. Cost: 1 credit. |
| `polymarket.getMarket` | `socialfetch.api.polymarket.getMarket` | `read` | Get a Polymarket market's prices, volume, rules and resolution state. Cost: 1 credit. |
| `polymarket.getMarketResolution` | `socialfetch.api.polymarket.getMarketResolution` | `read` | Get how a Polymarket market resolved or is resolving, with the oracle's record. Cost: 1 credit. |
| `polymarket.getMarketsBatch` | `socialfetch.api.polymarket.getMarketsBatch` | `read` | Get up to 100 Polymarket markets by condition id or token id. Cost: 1 credit per market id; up to 100 market ids per request; max 100 credits; a market id that isn't found is still charged. |
| `polymarket.getMarketStats` | `socialfetch.api.polymarket.getMarketStats` | `read` | Get a Polymarket market's open interest and taker volume. Cost: 1 credit. |
| `polymarket.getPerpsBook` | `socialfetch.api.polymarket.getPerpsBook` | `read` | Get the Polymarket perps order book for one instrument. Cost: 1 credit. |
| `polymarket.getPrices` | `socialfetch.api.polymarket.getPrices` | `read` | Get Polymarket prices for up to 150 outcome tokens in one request. Cost: 1 credit per token id; up to 150 token ids per request; max 150 credits; a token id that isn't found is still charged. |
| `polymarket.getSeries` | `socialfetch.api.polymarket.getSeries` | `read` | Get one Polymarket series and, on request, its recent events. Cost: 1 credit. |
| `polymarket.getTag` | `socialfetch.api.polymarket.getTag` | `read` | Get one Polymarket topic tag, with the tags most related to it. Cost: 1 credit. |
| `polymarket.getUser` | `socialfetch.api.polymarket.getUser` | `read` | Get a Polymarket user's public profile and headline statistics by wallet or username. Cost: 1 credit. |
| `polymarket.getUserStats` | `socialfetch.api.polymarket.getUserStats` | `read` | Get a Polymarket wallet's profit and loss, volume and biggest win. Cost: 1 credit. |
| `polymarket.getUsEvent` | `socialfetch.api.polymarket.getUsEvent` | `read` | Get one event on the Polymarket US exchange with its markets. Cost: 1 credit. |
| `polymarket.getUsMarket` | `socialfetch.api.polymarket.getUsMarket` | `read` | Get one market on the Polymarket US exchange, with its order book on request. Cost: 1 credit. |
| `polymarket.listBiggestWins` | `socialfetch.api.polymarket.listBiggestWins` | `read` | List the largest winning positions on Polymarket by window and category. Cost: 1 credit. |
| `polymarket.listEventAnnotations` | `socialfetch.api.polymarket.listEventAnnotations` | `read` | List the dated explanations of a Polymarket event's price moves. Cost: 1 credit. |
| `polymarket.listEventComments` | `socialfetch.api.polymarket.listEventComments` | `read` | List the comments and replies on a Polymarket event, newest or oldest first, with no depth limit. Cost: 1 credit. |
| `polymarket.listEvents` | `socialfetch.api.polymarket.listEvents` | `read` | List Polymarket events by volume, date, tag or title, with each event's markets. Cost: 1 credit. |
| `polymarket.listLeaderboard` | `socialfetch.api.polymarket.listLeaderboard` | `read` | List Polymarket's leaderboard by profit or volume, by window and category. Cost: 1 credit. |
| `polymarket.listMarketHolders` | `socialfetch.api.polymarket.listMarketHolders` | `read` | List the largest holders of each outcome of a Polymarket market. Cost: 1 credit. |
| `polymarket.listMarkets` | `socialfetch.api.polymarket.listMarkets` | `read` | List Polymarket markets by volume, liquidity, tag or ids, with prices and rules. Cost: 1 credit. |
| `polymarket.listMarketTrades` | `socialfetch.api.polymarket.listMarketTrades` | `read` | List the public trade tape of one Polymarket market, newest first. Cost: 1 credit. |
| `polymarket.listMovers` | `socialfetch.api.polymarket.listMovers` | `read` | List the Polymarket markets whose price moved most, with short price histories. Cost: 1 credit. |
| `polymarket.listPerpsInstruments` | `socialfetch.api.polymarket.listPerpsInstruments` | `read` | List Polymarket's perpetual futures instruments with leverage limits. Cost: 1 credit. |
| `polymarket.listPerpsKlines` | `socialfetch.api.polymarket.listPerpsKlines` | `read` | List Polymarket perps candles for one instrument. Cost: 1 credit. |
| `polymarket.listPerpsLeaderboard` | `socialfetch.api.polymarket.listPerpsLeaderboard` | `read` | List the Polymarket perps leaderboard by profit. Cost: 1 credit. |
| `polymarket.listPerpsTickers` | `socialfetch.api.polymarket.listPerpsTickers` | `read` | List Polymarket perps prices, open interest and funding. Cost: 1 credit. |
| `polymarket.listPerpsTrades` | `socialfetch.api.polymarket.listPerpsTrades` | `read` | List recent Polymarket perps trades. Cost: 1 credit. |
| `polymarket.listPriceHistory` | `socialfetch.api.polymarket.listPriceHistory` | `read` | List the price history of a Polymarket outcome token. Cost: 1 credit. |
| `polymarket.listSeries` | `socialfetch.api.polymarket.listSeries` | `read` | List Polymarket event series such as league seasons and recurring markets. Cost: 1 credit. |
| `polymarket.listSports` | `socialfetch.api.polymarket.listSports` | `read` | List the sports and leagues Polymarket lists markets for. Cost: 1 credit. |
| `polymarket.listTags` | `socialfetch.api.polymarket.listTags` | `read` | List Polymarket's topic tags. Cost: 1 credit. |
| `polymarket.listTeams` | `socialfetch.api.polymarket.listTeams` | `read` | List the sports teams and fighters Polymarket has markets for. Cost: 1 credit. |
| `polymarket.listTrades` | `socialfetch.api.polymarket.listTrades` | `read` | List Polymarket trades across all markets or one wallet. Cost: 1 credit. |
| `polymarket.listUserActivity` | `socialfetch.api.polymarket.listUserActivity` | `read` | List a Polymarket wallet's trades, splits, merges and redemptions. Cost: 1 credit. |
| `polymarket.listUserPnl` | `socialfetch.api.polymarket.listUserPnl` | `read` | List a Polymarket wallet's profit and loss over time. Cost: 1 credit. |
| `polymarket.listUserPositions` | `socialfetch.api.polymarket.listUserPositions` | `read` | List a wallet's open, closed and redeemable Polymarket positions with profit. Cost: 1 credit. |
| `polymarket.listUsEvents` | `socialfetch.api.polymarket.listUsEvents` | `read` | List events on the separate Polymarket US exchange with their markets. Cost: 1 credit. |
| `polymarket.listUsSeries` | `socialfetch.api.polymarket.listUsSeries` | `read` | List series on the Polymarket US exchange. Cost: 1 credit. |
| `polymarket.search` | `socialfetch.api.polymarket.search` | `read` | Search Polymarket events, tags and profiles by keyword. Cost: 1 credit. |
| `polymarket.searchUsers` | `socialfetch.api.polymarket.searchUsers` | `read` | Search Polymarket users by name and get their wallet addresses. Cost: 1 credit. |
| `productHunt.getCategory` | `socialfetch.api.productHunt.getCategory` | `read` | Get one Product Hunt product category with its subcategories and a cursor-paged product list. Cost: 1 credit. |
| `productHunt.getPost` | `socialfetch.api.productHunt.getPost` | `read` | Get a Product Hunt post by slug. Cost: 1 credit. |
| `productHunt.getProduct` | `socialfetch.api.productHunt.getProduct` | `read` | Get a Product Hunt product by slug. Cost: 1 credit. |
| `productHunt.getTopic` | `socialfetch.api.productHunt.getTopic` | `read` | Get one Product Hunt topic by slug: name, description and follower count. Cost: 1 credit. |
| `productHunt.getUser` | `socialfetch.api.productHunt.getUser` | `read` | Get a Product Hunt user profile by username. Cost: 1 credit. |
| `productHunt.listLaunches` | `socialfetch.api.productHunt.listLaunches` | `read` | List Product Hunt launches for today or a chosen day, week, month or year, with scores and ranks. Cost: 1 credit. |
| `productHunt.listLeaderboard` | `socialfetch.api.productHunt.listLeaderboard` | `read` | List the Product Hunt leaderboard for today or a chosen day, week, month or year. Cost: 1 credit. |
| `productHunt.listPostComments` | `socialfetch.api.productHunt.listPostComments` | `read` | List Product Hunt post comments, cursor-paged, with the first 20 replies on each thread. Cost: 1 credit. |
| `productHunt.listPosts` | `socialfetch.api.productHunt.listPosts` | `read` | List the current most-active public Product Hunt posts, optionally filtered by one topic slug. Cost: 1 credit. |
| `productHunt.listProductReviews` | `socialfetch.api.productHunt.listProductReviews` | `read` | List reviews for a Product Hunt product. Cost: 1 credit. |
| `productHunt.listTopicPosts` | `socialfetch.api.productHunt.listTopicPosts` | `read` | List posts of one Product Hunt topic, ordered and cursor-paged, with the total count. Cost: 1 credit. |
| `productHunt.listTopics` | `socialfetch.api.productHunt.listTopics` | `read` | List Product Hunt topics, cursor-paged, with up to 100 topics per page. Cost: 1 credit. |
| `productHunt.listUserPosts` | `socialfetch.api.productHunt.listUserPosts` | `read` | List a Product Hunt user's made, submitted or voted posts, cursor-paged. Cost: 1 credit. |
| `productHunt.search` | `socialfetch.api.productHunt.search` | `read` | Search Product Hunt products, users, posts, topics and categories, cursor-paged. Cost: 1 credit. |
| `query.ask` | `socialfetch.api.query.ask` | `read` | Route a natural-language social-data question to the right lookup when you do not yet know the typed tool — prefer typed tools once the operation is known. Cost: Routing is free; the nested lookup bills at that endpoint's normal credit rate; see meta.creditsCharged for the total. |
| `query.search` | `socialfetch.api.query.search` | `read` | Search several platforms live with one Boolean query, or ask a question in plain words with plainLanguage and get the posts ranked and grouped into themes. Requires an Idempotency-Key header and a maxCredits cap. Cost: The searches it runs bill at their normal credit rates; the searches and their publisher links never charge more than maxCredits; what isn't used isn't charged; with sentiment, 1 credit per 10 posts given one, on top of maxCredits; with insights, 1 credit per 10 posts given them, on top of maxCredits; with plainLanguage, 10 credits on top of maxCredits when the posts are ranked; with spoken, up to 5 credits per video transcript read, on top of maxCredits; with pages, up to 2 credits per web page read, on top of maxCredits; a page that can't be read is free; with google_news, 1 credit per 10 articles kept for their publishers' links, from what the searches leave of maxCredits; send maxTotalCredits to cap everything the request charges, the options included; see meta.creditsCharged for the total, and data.credits for what each part charged. |
| `query.suggest` | `socialfetch.api.query.suggest` | `read` | Write a Boolean query with AI from a plain-language description. Free. |
| `query.validate` | `socialfetch.api.query.validate` | `read` | Check, explain and plan a Boolean query before searching. Free. |
| `reddit.getPost` | `socialfetch.api.reddit.getPost` | `read` | Get a Reddit post by URL. Cost: 1 credit. |
| `reddit.getPostTranscript` | `socialfetch.api.reddit.getPostTranscript` | `read` | Get captions transcript for a Reddit video post. Cost: 5 credits. |
| `reddit.getSubreddit` | `socialfetch.api.reddit.getSubreddit` | `read` | Get details for a Reddit community (subreddit). Cost: 1 credit. |
| `reddit.listPostComments` | `socialfetch.api.reddit.listPostComments` | `read` | List comments on a Reddit post by URL. Cost: 3 credits. |
| `reddit.listSubredditPosts` | `socialfetch.api.reddit.listSubredditPosts` | `read` | List a subreddit's post feed (hot/new/top, no keyword) — use reddit.subreddit.search.list to search within it by keyword. An age-restricted subreddit answers `lookupStatus: restricted` with no posts. Cost: 1 credit. |
| `reddit.search` | `socialfetch.api.reddit.search` | `read` | Search Reddit posts or comments site-wide by keyword (to search one subreddit, use reddit.subreddit.search.list). Cost: 1 credit. |
| `reddit.searchSubreddit` | `socialfetch.api.reddit.searchSubreddit` | `read` | Search posts within one subreddit (not site-wide — use reddit.search.list for that). Cost: 1 credit. |
| `rumble.getVideo` | `socialfetch.api.rumble.getVideo` | `read` | Get metadata for a Rumble video by URL. Cost: 1 credit. |
| `rumble.getVideoTranscript` | `socialfetch.api.rumble.getVideoTranscript` | `read` | Get captions for a Rumble video when available. Cost: 1 credit when a transcript is found; free when captions are unavailable. |
| `rumble.listChannelVideos` | `socialfetch.api.rumble.listChannelVideos` | `read` | List videos and Shorts from a Rumble channel, a page of each at a time. Keep paging until hasMore is false to read both. Cost: 1 credit. |
| `rumble.listVideoComments` | `socialfetch.api.rumble.listVideoComments` | `read` | List top-level comments on a Rumble video. Cost: 1 credit. |
| `rumble.search` | `socialfetch.api.rumble.search` | `read` | Search Rumble for videos and Shorts by keyword. Cost: 1 credit. |
| `savedQueries.addCompetitors` | `socialfetch.api.savedQueries.addCompetitors` | `destructive` | Make a saved query's competitors from their names, up to 9: each a saved query of its own, linked to it (`competitorOf`), with a query built from its name, other words and accounts, and the brand's platforms, languages, schedule and caps. Sentiment is on and insights off by default, with no summary or alerts, so they cost less than the brand. Send `dryRun` first to see each query and the most it could cost a month. Their share of voice beside the brand is `savedQueries.compareStats`. Free to make; |
| `savedQueries.addMatchNote` | `socialfetch.api.savedQueries.addMatchNote` | `write` | Add an internal note to one match, by mention.key: plain text up to 1,000 characters, seen only in the workspace, at most 100 a match. Free. |
| `savedQueries.compareStats` | `socialfetch.api.savedQueries.compareStats` | `read` | Share of voice: 2 to 10 saved queries' posts over the same UTC days, each as a share of their sum, overall and per day. Free; nothing is searched. |
| `savedQueries.create` | `socialfetch.api.savedQueries.create` | `destructive` | Create a Boolean query that runs on a schedule and stores the posts it matches. Starts recurring runs that spend credits, up to maxCreditsPerRun each. |
| `savedQueries.delete` | `socialfetch.api.savedQueries.delete` | `destructive` | Delete a saved query permanently, along with its matches and runs. |
| `savedQueries.get` | `socialfetch.api.savedQueries.get` | `read` | Get a saved query by id. |
| `savedQueries.getCheck` | `socialfetch.api.savedQueries.getCheck` | `read` | What checking a saved query's kept posts now would judge and cost: the posts lacking the sentiment or insights it has on, about 1 credit per 10 posts per option, and the room left under its monthly cap. Also its latest check, with posts done and credits charged. Free. |
| `savedQueries.getLookBack` | `socialfetch.api.savedQueries.getLookBack` | `read` | Read a saved query's past posts: the look-back waiting for its next run, and how far the last run that loaded one reached on each platform (such as X 30 days, Reddit 12 of 30 days). Free. |
| `savedQueries.getPdfReport` | `socialfetch.api.savedQueries.getPdfReport` | `read` | Get a saved query's scheduled PDF report: whether it's sent weekly or monthly, when next, and how many recipients and channels get it (those that get the summary). Free. |
| `savedQueries.getStats` | `socialfetch.api.savedQueries.getStats` | `read` | A saved query's numbers over its stored matches: posts and stories per UTC day and platform, each platform's posts, and the accounts and sites heard from most. Free; nothing is searched. |
| `savedQueries.list` | `socialfetch.api.savedQueries.list` | `read` | List the workspace's saved queries, newest first. |
| `savedQueries.listChannels` | `socialfetch.api.savedQueries.listChannels` | `read` | List the Slack and Teams channels a saved query's summary and alerts are posted to, up to 5, with what each gets and how its posts are going. Webhook URLs are shown masked. Free. |
| `savedQueries.listExclusions` | `socialfetch.api.savedQueries.listExclusions` | `read` | List a saved query's exclude list: the authors, linked sites, communities and keywords its runs leave out before anything is judged or kept. Free. |
| `savedQueries.listMatches` | `socialfetch.api.savedQueries.listMatches` | `read` | List the posts a saved query matched, newest first. |
| `savedQueries.listMatchNotes` | `socialfetch.api.savedQueries.listMatchNotes` | `read` | Read one match's status, assignee, internal notes (oldest first) and what teammates did to it (newest first, the last 50), by mention.key. Free. |
| `savedQueries.listMembers` | `socialfetch.api.savedQueries.listMembers` | `read` | List the workspace's members a saved query's posts can be assigned to, by user id and name, up to 500: send an id as assignee to `savedQueries.updateMatchWorkflow`, or filter matches by it. No email addresses. Free. |
| `savedQueries.listRecipients` | `socialfetch.api.savedQueries.listRecipients` | `read` | List the email addresses a saved query's summary and alerts go to, up to 10, with what each gets and whether it's confirmed, waiting for confirmation or unsubscribed. Free. |
| `savedQueries.listReviewPages` | `socialfetch.api.savedQueries.listReviewPages` | `read` | List the review pages a saved query follows (Trustpilot, G2, App Store, Google Play, Tripadvisor, Yelp, Steam, Product Hunt): each page's site, the id its reviews are read by, its name, the newest review kept and whether the last read worked. Free. |
| `savedQueries.listRuns` | `socialfetch.api.savedQueries.listRuns` | `read` | List a saved query's latest runs, newest first. |
| `savedQueries.listSources` | `socialfetch.api.savedQueries.listSources` | `read` | Where a saved query's kept matches come from: the accounts (YouTube channels included) and the communities (subreddits, groups) with the most matches, and how many of each were judged not to fit its brief. Free; nothing is searched. |
| `savedQueries.run` | `socialfetch.api.savedQueries.run` | `destructive` | Run a saved query now, outside its schedule. The run is one search and charges up to the query's maxCreditsPerRun, as `query.search` does; its matches appear in the query's matches once it finishes. Spends credits. |
| `savedQueries.setPdfReport` | `socialfetch.api.savedQueries.setPdfReport` | `destructive` | Turn a saved query's scheduled PDF report on (weekly, on Mondays, of the last 7 days; or monthly, on the 1st, of the last 30 days) or off. Each report is a branded PDF of the topic's report, sent as a link that works for 30 days to the confirmed recipients and channels that get the summary. Free. A report goes to every confirmed recipient and channel. |
| `savedQueries.startCheck` | `socialfetch.api.savedQueries.startCheck` | `destructive` | Give a saved query's kept posts the sentiment and insights it has on but they lack, newest first, up to 2,000 posts a check, in batches. Each batch is charged when it's kept, about 1 credit per 10 posts per option for the posts that gained one, as a run's sentiment and insights are, within the monthly cap. Answers at once with the check, still running; follow it with `savedQueries.getCheck`, and stop it with `savedQueries.stopCheck`. Never replaces a judgement a post already has, and never charges for one it has; |
| `savedQueries.startLookBack` | `socialfetch.api.savedQueries.startLookBack` | `destructive` | Load a saved query's past posts: its next run searches 7 or 30 days back, or a background import reads 90 or 365, paging deeper than a usual run, and keeps posts with the dates they were posted. A run starts now when it can. The run is charged as any run is, up to the look-back's own maxCredits and within the monthly cap. Asking is free. Spends credits. |
| `savedQueries.stopCheck` | `socialfetch.api.savedQueries.stopCheck` | `write` | Stop a saved query's running check. The batches it has kept stay, and stay charged; it stops once the batch it's judging ends, and that batch isn't kept or charged. Answers the check, or the latest one when none was running. Free. |
| `savedQueries.stopLookBack` | `socialfetch.api.savedQueries.stopLookBack` | `write` | Stop a saved query's running history import (90 days or 12 months of past posts). A pass already going finishes and is charged for what it read; no more start. Answers its newest import, stopped, or as it was when none was running. Free. |
| `savedQueries.update` | `socialfetch.api.savedQueries.update` | `destructive` | Change any field of a saved query, including its query, schedule and status. Can raise what each run costs or restart paused runs. |
| `savedQueries.updateChannels` | `socialfetch.api.savedQueries.updateChannels` | `destructive` | Add, change or remove the Slack and Teams channels a saved query's summary and alerts are posted to, by incoming-webhook URL, up to 5. Only Slack's and Teams' own webhook URLs are taken. A channel is turned off after 5 failed posts in a row; turn it back on with `enabled: true`. Free. Changes which Slack or Teams channels get posts. |
| `savedQueries.updateExclusions` | `socialfetch.api.savedQueries.updateExclusions` | `write` | Add or remove entries on a saved query's exclude list, up to 5,000 each a call and 50,000 on the list. From its next run, posts it names are left out before they're judged or kept, so they cost nothing beyond the search. Free. |
| `savedQueries.updateMatchWorkflow` | `socialfetch.api.savedQueries.updateMatchWorkflow` | `destructive` | Assign some of a saved query's matches to a workspace member (or no one), give them a status (open, in_progress or done), or both, by mention.key, up to 100 a call. Each change is recorded on the match's activity, and a member assigned posts by someone else gets one email for the change. Free. Assigning a match emails the member. |
| `savedQueries.updateRecipients` | `socialfetch.api.savedQueries.updateRecipients` | `destructive` | Add, change or remove the email addresses a saved query's summary and alerts go to, up to 10. A workspace member's verified address starts at once; any other is sent one confirmation email and gets nothing else until it confirms. At most one alert email a window, never one per post, and every email has a one-click unsubscribe. Free. Sends a confirmation email to each new address outside the workspace. |
| `savedQueries.updateReviewPages` | `socialfetch.api.savedQueries.updateReviewPages` | `destructive` | Follow review pages by URL, or stop following them by id, up to 20 a saved query. Each run then reads each page's new reviews (the first run looks back 30 days, at most 50 reviews a page) and keeps them as matches with their rating, charged at each review endpoint's price on top of the run's maxCredits and within its monthly cap. Managing them is free. Each followed page adds to what every run costs. |
| `sephora.getBrandProducts` | `socialfetch.api.sephora.getBrandProducts` | `read` | List a Sephora brand's products. Cost: 1 credit. |
| `sephora.getCategory` | `socialfetch.api.sephora.getCategory` | `read` | Get a Sephora category. Cost: 1 credit. |
| `sephora.getCategoryProducts` | `socialfetch.api.sephora.getCategoryProducts` | `read` | List products in a Sephora category. Cost: 1 credit. |
| `sephora.getProduct` | `socialfetch.api.sephora.getProduct` | `read` | Get a Sephora product by id or URL. Cost: 1 credit. |
| `sephora.getProductQuestions` | `socialfetch.api.sephora.getProductQuestions` | `read` | List shopper questions about a Sephora product with their answers. Cost: 1 credit. |
| `sephora.getProductReviews` | `socialfetch.api.sephora.getProductReviews` | `read` | List reviews for a Sephora product. Cost: 1 credit. |
| `sephora.getSearchSuggestions` | `socialfetch.api.sephora.getSearchSuggestions` | `read` | List the searches, categories and products Sephora suggests for partly typed text. Cost: 1 credit. |
| `sephora.getStore` | `socialfetch.api.sephora.getStore` | `read` | Get a Sephora store's address, coordinates, opening hours and services. Cost: 1 credit. |
| `sephora.listBrands` | `socialfetch.api.sephora.listBrands` | `read` | List every brand Sephora sells. Cost: 1 credit. |
| `sephora.listCategories` | `socialfetch.api.sephora.listCategories` | `read` | List Sephora's top-level product categories and their subcategories, with product counts. Cost: 1 credit. |
| `sephora.listStores` | `socialfetch.api.sephora.listStores` | `read` | List Sephora stores in the United States and Canada, by country or state. Cost: 1 credit. |
| `sephora.search` | `socialfetch.api.sephora.search` | `read` | Search Sephora products by keyword. Cost: 1 credit. |
| `shopify.getArticle` | `socialfetch.api.shopify.getArticle` | `read` | Get one Shopify article by handle, with its comments. Cost: 1 credit. |
| `shopify.getCollection` | `socialfetch.api.shopify.getCollection` | `read` | Get one Shopify collection with its filter facets and counts. Cost: 1 credit. |
| `shopify.getPage` | `socialfetch.api.shopify.getPage` | `read` | Get one Shopify page by handle. Cost: 1 credit. |
| `shopify.getProduct` | `socialfetch.api.shopify.getProduct` | `read` | Get a Shopify product by handle. Cost: 1 credit. |
| `shopify.getProductMetafields` | `socialfetch.api.shopify.getProductMetafields` | `read` | Get merchant-exposed metafields for one Shopify product. Cost: 1 credit. |
| `shopify.getProductReviewSummary` | `socialfetch.api.shopify.getProductReviewSummary` | `read` | Get a Shopify product's review summary and star distribution. Cost: 1 credit. |
| `shopify.getProductsBatch` | `socialfetch.api.shopify.getProductsBatch` | `read` | Get up to 25 Shopify products by handle in one call. Cost: 1 credit per product handle; up to 25 handles per request; max 25 credits; a handle the store does not know is still charged. |
| `shopify.getStore` | `socialfetch.api.shopify.getStore` | `read` | Get a Shopify store's identity, brand, market, payment settings, policy summary and agent-commerce capabilities. Cost: 1 credit. |
| `shopify.getStoreMenu` | `socialfetch.api.shopify.getStoreMenu` | `read` | Get one of a Shopify store's navigation menus, including nested items. Cost: 1 credit. |
| `shopify.getStorePolicies` | `socialfetch.api.shopify.getStorePolicies` | `read` | Get a Shopify store's privacy, refund, shipping, terms, subscription, contact and legal policies with their full text. Cost: 1 credit. |
| `shopify.listArticles` | `socialfetch.api.shopify.listArticles` | `read` | List articles in a Shopify blog. Cost: 1 credit. |
| `shopify.listBlogs` | `socialfetch.api.shopify.listBlogs` | `read` | List a Shopify store's blogs. Cost: 1 credit. |
| `shopify.listCollectionProducts` | `socialfetch.api.shopify.listCollectionProducts` | `read` | List products in a Shopify collection. Cost: 1 credit. |
| `shopify.listCollections` | `socialfetch.api.shopify.listCollections` | `read` | List a Shopify store's collections. Cost: 1 credit. |
| `shopify.listPages` | `socialfetch.api.shopify.listPages` | `read` | List a Shopify store's pages. Cost: 1 credit. |
| `shopify.listProductAvailability` | `socialfetch.api.shopify.listProductAvailability` | `read` | List per-variant pickup availability and location for one Shopify product. Cost: 1 credit. |
| `shopify.listProductRecommendations` | `socialfetch.api.shopify.listProductRecommendations` | `read` | Get the products a Shopify store recommends beside one product, related or complementary. Cost: 1 credit. |
| `shopify.listProductReviews` | `socialfetch.api.shopify.listProductReviews` | `read` | List a Shopify product's reviews, ratings and review media the store publishes. Cost: 1 credit. |
| `shopify.listProducts` | `socialfetch.api.shopify.listProducts` | `read` | List a Shopify store's products. Cost: 1 credit. |
| `shopify.listStoreLocations` | `socialfetch.api.shopify.listStoreLocations` | `read` | List a Shopify store's physical locations. Cost: 1 credit. |
| `shopify.listStoreRedirects` | `socialfetch.api.shopify.listStoreRedirects` | `read` | List a Shopify store's URL redirect table. Cost: 1 credit. |
| `shopify.listStoreReviews` | `socialfetch.api.shopify.listStoreReviews` | `read` | List a Shopify store's store-wide reviews, ratings and review media the store publishes. Cost: 1 credit. |
| `shopify.listStoreSitemap` | `socialfetch.api.shopify.listStoreSitemap` | `read` | Get a Shopify store's sitemap index or one typed child sitemap, with last-modified dates and image metadata. Cost: 1 credit. |
| `shopify.search` | `socialfetch.api.shopify.search` | `read` | Search a Shopify store's products, articles and pages, with the store's facets and result count. Cost: 1 credit. |
| `shopify.suggestSearch` | `socialfetch.api.shopify.suggestSearch` | `read` | Get a Shopify store's search suggestions across products, collections, pages, articles and queries. Cost: 1 credit. |
| `snapchat.getProfile` | `socialfetch.api.snapchat.getProfile` | `read` | Get a public Snapchat profile by handle. Cost: 1 credit. |
| `snapchat.getSpotlight` | `socialfetch.api.snapchat.getSpotlight` | `read` | Get a Snapchat Spotlight video by URL. Cost: 1 credit. |
| `snapchat.listSpotlightComments` | `socialfetch.api.snapchat.listSpotlightComments` | `read` | List top-level comments on a Snapchat Spotlight video. Cost: 1 credit. |
| `soundCloud.getProfile` | `socialfetch.api.soundCloud.getProfile` | `read` | Get a SoundCloud profile by handle. Cost: 1 credit. |
| `soundCloud.getTrack` | `socialfetch.api.soundCloud.getTrack` | `read` | Get a SoundCloud track by URL. Cost: 1 credit. |
| `soundCloud.listProfileTracks` | `socialfetch.api.soundCloud.listProfileTracks` | `read` | List a SoundCloud profile's tracks, newest first. Cost: 1 credit. |
| `spotify.getAlbum` | `socialfetch.api.spotify.getAlbum` | `read` | Get a Spotify album by id or album URL. Cost: 1 credit. |
| `spotify.getArtist` | `socialfetch.api.spotify.getArtist` | `read` | Get a Spotify artist by id or profile URL. Cost: 1 credit. |
| `spotify.getPlaylist` | `socialfetch.api.spotify.getPlaylist` | `read` | Get a Spotify playlist and its tracks by id or playlist URL. Cost: 1 credit. |
| `spotify.getPodcast` | `socialfetch.api.spotify.getPodcast` | `read` | Get a Spotify podcast by id or podcast URL. Cost: 1 credit. |
| `spotify.getTrack` | `socialfetch.api.spotify.getTrack` | `read` | Get a Spotify track by id or track URL. Cost: 1 credit. |
| `spotify.listPodcastEpisodes` | `socialfetch.api.spotify.listPodcastEpisodes` | `read` | List a Spotify podcast's episodes by id or podcast URL. Cost: 1 credit. |
| `spotify.search` | `socialfetch.api.spotify.search` | `read` | Search Spotify for tracks, artists, albums, playlists, podcasts, episodes and audiobooks. Cost: 1 credit. |
| `stackOverflow.getPostCitation` | `socialfetch.api.stackOverflow.getPostCitation` | `read` | Get a BibTeX, AMS and text citation for a Stack Overflow question or answer. Cost: 1 credit. |
| `stackOverflow.getPostsComments` | `socialfetch.api.stackOverflow.getPostsComments` | `read` | Get the comments on up to 100 Stack Overflow questions and answers in one call. Cost: 1 credit per post id; up to 100 ids per request; max 100 credits; an id that is not a post is still charged. |
| `stackOverflow.getQuestion` | `socialfetch.api.stackOverflow.getQuestion` | `read` | Get a Stack Overflow question by id, optionally with its answers and comments. Cost: 1 credit. |
| `stackOverflow.getQuestionsBatch` | `socialfetch.api.stackOverflow.getQuestionsBatch` | `read` | Get up to 100 Stack Overflow questions in one call, by id. Cost: 1 credit per question id; up to 100 ids per request; max 100 credits; an id that is not a question is still charged. |
| `stackOverflow.getTag` | `socialfetch.api.stackOverflow.getTag` | `read` | Get a Stack Overflow tag by name. Cost: 1 credit. |
| `stackOverflow.getUser` | `socialfetch.api.stackOverflow.getUser` | `read` | Get a Stack Overflow user's profile. Cost: 1 credit. |
| `stackOverflow.getUsersBatch` | `socialfetch.api.stackOverflow.getUsersBatch` | `read` | Get up to 100 Stack Overflow users in one call, by id. Cost: 1 credit per user id; up to 100 ids per request; max 100 credits; an id that is not a user is still charged. |
| `stackOverflow.listPostComments` | `socialfetch.api.stackOverflow.listPostComments` | `read` | List every comment on a Stack Overflow question or answer. Cost: 1 credit. |
| `stackOverflow.listPostRevisions` | `socialfetch.api.stackOverflow.listPostRevisions` | `read` | List the versions of a Stack Overflow post, with the text before and after each edit. Cost: 1 credit. |
| `stackOverflow.listPostTimeline` | `socialfetch.api.stackOverflow.listPostTimeline` | `read` | List the activity timeline of a Stack Overflow post. Cost: 1 credit. |
| `stackOverflow.listQuestionAnswers` | `socialfetch.api.stackOverflow.listQuestionAnswers` | `read` | List the answers to a Stack Overflow question by votes, activity or time. Cost: 1 credit. |
| `stackOverflow.listQuestions` | `socialfetch.api.stackOverflow.listQuestions` | `read` | List Stack Overflow questions by tag, time range, votes or activity, or the questions related to or linking to one. Cost: 1 credit. |
| `stackOverflow.listSites` | `socialfetch.api.stackOverflow.listSites` | `read` | List the sites of the Stack Exchange network and the name each takes in the `site` parameter. Cost: 1 credit. |
| `stackOverflow.listTags` | `socialfetch.api.stackOverflow.listTags` | `read` | List Stack Overflow tags by popularity, activity or name, with question counts. Cost: 1 credit. |
| `stackOverflow.listUserAnswers` | `socialfetch.api.stackOverflow.listUserAnswers` | `read` | List the answers a Stack Overflow user has given, by activity, votes or time. Cost: 1 credit. |
| `stackOverflow.listUserBadges` | `socialfetch.api.stackOverflow.listUserBadges` | `read` | List the badges a Stack Overflow user has earned. Cost: 1 credit. |
| `stackOverflow.listUserComments` | `socialfetch.api.stackOverflow.listUserComments` | `read` | List the comments a Stack Overflow user has written, by time or votes. Cost: 1 credit. |
| `stackOverflow.listUserQuestions` | `socialfetch.api.stackOverflow.listUserQuestions` | `read` | List the questions a Stack Overflow user has asked, by activity, votes or time. Cost: 1 credit. |
| `stackOverflow.listUserReputation` | `socialfetch.api.stackOverflow.listUserReputation` | `read` | List the changes to a Stack Overflow user's reputation, newest first. Cost: 1 credit. |
| `stackOverflow.listUserTags` | `socialfetch.api.stackOverflow.listUserTags` | `read` | List the tags a Stack Overflow user posts under, with question and answer counts and scores. Cost: 1 credit. |
| `stackOverflow.searchQuestions` | `socialfetch.api.stackOverflow.searchQuestions` | `read` | Search Stack Overflow questions and answers by words, title, body, tag, author or answer count, with snippets. Cost: 1 credit. |
| `stackOverflow.searchTitles` | `socialfetch.api.stackOverflow.searchTitles` | `read` | Search Stack Overflow questions whose title is closest to a title. Cost: 1 credit. |
| `stackOverflow.searchUsers` | `socialfetch.api.stackOverflow.searchUsers` | `read` | Search Stack Overflow users by name, reputation or when they joined. Cost: 1 credit. |
| `stanStore.getAvailability` | `socialfetch.api.stanStore.getAvailability` | `read` | Get free meeting slots or upcoming webinar sessions with seats for one Stan Store product. Cost: 1 credit. |
| `stanStore.getCreator` | `socialfetch.api.stanStore.getCreator` | `read` | Get a Stan Store creator's profile, socials, payment methods, sections and every listed product. Cost: 1 credit. |
| `stanStore.getProduct` | `socialfetch.api.stanStore.getProduct` | `read` | Get a Stan Store product by creator handle and slug. Cost: 1 credit. |
| `stanStore.listCreators` | `socialfetch.api.stanStore.listCreators` | `read` | List Stan Store creators with a cursor, filtered by handle prefix or by whether they have products. Cost: 1 credit. |
| `stanStore.listProducts` | `socialfetch.api.stanStore.listProducts` | `read` | List the products a Stan Store creator shows on the store page, in store order, with description links and images. Cost: 1 credit. |
| `steam.browseApps` | `socialfetch.api.steam.browseApps` | `read` | List the whole Steam catalogue page by page, filtered by type, tags, price, review score and release date. Cost: 1 credit. |
| `steam.getApp` | `socialfetch.api.steam.getApp` | `read` | Get a Steam app's store details by app id. Cost: 1 credit. |
| `steam.getAppAchievements` | `socialfetch.api.steam.getAppAchievements` | `read` | List a Steam app's achievements with the share of players who earned each. Cost: 1 credit. |
| `steam.getAppCommunity` | `socialfetch.api.steam.getAppCommunity` | `read` | Get the players in game and in chat on a Steam community hub. Cost: 1 credit. |
| `steam.getAppNews` | `socialfetch.api.steam.getAppNews` | `read` | List a Steam app's news and announcements, newest first. Cost: 1 credit. |
| `steam.getAppPlayers` | `socialfetch.api.steam.getAppPlayers` | `read` | Get how many players a Steam app has right now. Cost: 1 credit. |
| `steam.getAppReviews` | `socialfetch.api.steam.getAppReviews` | `read` | List the user reviews of a Steam app, filtered by language, sentiment, playtime and date. Cost: 1 credit. |
| `steam.getAppReviewsHistogram` | `socialfetch.api.steam.getAppReviewsHistogram` | `read` | Get how many positive and negative reviews a Steam app received each month or week. Cost: 1 credit. |
| `steam.getAppReviewsSummary` | `socialfetch.api.steam.getAppReviewsSummary` | `read` | Get the review totals and Steam's score label for a Steam app. Cost: 1 credit. |
| `steam.getAppsBatch` | `socialfetch.api.steam.getAppsBatch` | `read` | Get up to 100 Steam apps in one call, as short records or full ones. Cost: 1 credit per app id; up to 100 app ids per request; max 100 credits; an id Steam does not know is still charged. |
| `steam.getCharts` | `socialfetch.api.steam.getCharts` | `read` | List Steam's most played, daily peak and weekly top sellers charts. Cost: 1 credit. |
| `steam.getFeatured` | `socialfetch.api.steam.getFeatured` | `read` | Get the specials, upcoming games, top sellers and new releases on the Steam store front page. Cost: 1 credit. |
| `steam.getGroup` | `socialfetch.api.steam.getGroup` | `read` | Get a Steam group's name, description and members online. Cost: 1 credit. |
| `steam.getHardwareSurvey` | `socialfetch.api.steam.getHardwareSurvey` | `read` | Get the monthly Steam Hardware and Software Survey. Cost: 1 credit. |
| `steam.getMarketItemPrice` | `socialfetch.api.steam.getMarketItemPrice` | `read` | Get the lowest price and daily volume of a Steam Community Market item. Cost: 1 credit. |
| `steam.listTags` | `socialfetch.api.steam.listTags` | `read` | List Steam's store tags with their ids, or the most popular ones. Cost: 1 credit. |
| `steam.searchApps` | `socialfetch.api.steam.searchApps` | `read` | Search the Steam store by keyword and filters. Cost: 1 credit. |
| `steam.searchMarketItems` | `socialfetch.api.steam.searchMarketItems` | `read` | Search items on the Steam Community Market with their lowest price. Cost: 1 credit. |
| `steam.suggestApps` | `socialfetch.api.steam.suggestApps` | `read` | Get the best matches the Steam search box shows for a few words. Cost: 1 credit. |
| `substack.getNote` | `socialfetch.api.substack.getNote` | `read` | Get a Substack note by id. Cost: 1 credit. |
| `substack.getPost` | `socialfetch.api.substack.getPost` | `read` | Get a Substack post by id or URL, with the full free body or paid preview. Cost: 1 credit. |
| `substack.getProfile` | `socialfetch.api.substack.getProfile` | `read` | Get a Substack reader's public profile and subscriptions. Cost: 1 credit. |
| `substack.getPublication` | `socialfetch.api.substack.getPublication` | `read` | Get Substack publication metadata, plans, audience bands and sections. Cost: 1 credit. |
| `substack.getPublicationFeed` | `socialfetch.api.substack.getPublicationFeed` | `read` | Get a Substack publication's feed with its newest items. Cost: 1 credit. |
| `substack.listCategories` | `socialfetch.api.substack.listCategories` | `read` | List Substack categories with their subcategories and the recommended view. Cost: 1 credit. |
| `substack.listCategoryPublications` | `socialfetch.api.substack.listCategoryPublications` | `read` | List one page of a Substack category leaderboard. Cost: 1 credit. |
| `substack.listDirectory` | `socialfetch.api.substack.listDirectory` | `read` | List Substack publication subdomains, one directory file at a time, cursor paged. Cost: 1 credit. |
| `substack.listExploreNotes` | `socialfetch.api.substack.listExploreNotes` | `read` | List the public Substack explore feed of notes and posts. Cost: 1 credit. |
| `substack.listNoteReplies` | `socialfetch.api.substack.listNoteReplies` | `read` | List the reply branches and comments of a Substack note. Cost: 1 credit. |
| `substack.listNoteRestacks` | `socialfetch.api.substack.listNoteRestacks` | `read` | List the notes that restacked a Substack note. Cost: 1 credit. |
| `substack.listPostComments` | `socialfetch.api.substack.listPostComments` | `read` | Get the whole nested comment tree of a Substack post. Cost: 1 credit. |
| `substack.listPostReactors` | `socialfetch.api.substack.listPostReactors` | `read` | List the people who reacted to a Substack post. Cost: 1 credit. |
| `substack.listPostRestackers` | `socialfetch.api.substack.listPostRestackers` | `read` | List the people who restacked a Substack post. Cost: 1 credit. |
| `substack.listProfileNotes` | `socialfetch.api.substack.listProfileNotes` | `read` | List a Substack reader's public Notes and replies. Cost: 1 credit. |
| `substack.listProfilePosts` | `socialfetch.api.substack.listProfilePosts` | `read` | List the posts a Substack reader published. Cost: 1 credit. |
| `substack.listProfileSubscriptions` | `socialfetch.api.substack.listProfileSubscriptions` | `read` | List the publications a Substack reader shows publicly. Cost: 1 credit. |
| `substack.listPublicationPostBodies` | `socialfetch.api.substack.listPublicationPostBodies` | `read` | List Substack posts with their full free bodies. Cost: 1 credit. |
| `substack.listPublicationPostIndex` | `socialfetch.api.substack.listPublicationPostIndex` | `read` | List every post URL in a Substack publication sitemap. Cost: 1 credit. |
| `substack.listPublicationPosts` | `socialfetch.api.substack.listPublicationPosts` | `read` | List the posts in a Substack publication archive. Cost: 1 credit. |
| `substack.listPublicationRecommendations` | `socialfetch.api.substack.listPublicationRecommendations` | `read` | List the publications a Substack publication recommends. Cost: 1 credit. |
| `substack.searchPodcasts` | `socialfetch.api.substack.searchPodcasts` | `read` | Search Substack podcast shows. Cost: 1 credit. |
| `substack.searchProfiles` | `socialfetch.api.substack.searchProfiles` | `read` | Search Substack profiles by text. Cost: 1 credit. |
| `substack.searchPublicationPosts` | `socialfetch.api.substack.searchPublicationPosts` | `read` | Search the posts inside a Substack publication. Cost: 1 credit. |
| `substack.searchPublications` | `socialfetch.api.substack.searchPublications` | `read` | Search Substack publications and their metadata. Cost: 1 credit. |
| `substack.searchTop` | `socialfetch.api.substack.searchTop` | `read` | Search Substack posts, notes and profiles, cursor paged. Cost: 1 credit. |
| `telegram.getChannel` | `socialfetch.api.telegram.getChannel` | `read` | Get metadata for a public Telegram channel or group by username. Cost: 1 credit. |
| `telegram.getChannelPost` | `socialfetch.api.telegram.getChannelPost` | `read` | Get a single public post from a Telegram channel by handle and post ID. Groups are not supported. Cost: 1 credit. |
| `telegram.getChannelPosts` | `socialfetch.api.telegram.getChannelPosts` | `read` | List recent posts from a public Telegram channel. Groups are not supported. Cost: 1 credit. |
| `threads.getPost` | `socialfetch.api.threads.getPost` | `read` | Get a single Threads post by URL. Cost: 1 credit. |
| `threads.getProfile` | `socialfetch.api.threads.getProfile` | `read` | Get a Threads profile for a creator or account. Cost: 1 credit. |
| `threads.getProfilePosts` | `socialfetch.api.threads.getProfilePosts` | `read` | List posts from a Threads profile by handle. Cost: 1 credit. |
| `threads.search` | `socialfetch.api.threads.search` | `read` | Search Threads posts by keyword. Cost: 1 credit. |
| `threads.searchUsers` | `socialfetch.api.threads.searchUsers` | `read` | Search Threads users by keyword. Cost: 1 credit. |
| `tiktok.getAdLibraryAd` | `socialfetch.api.tiktok.getAdLibraryAd` | `read` | Get a single TikTok Ad Library or Top Ads creative by ad id or public ad URL. Cost: 3 credits. |
| `tiktok.getLiveInfo` | `socialfetch.api.tiktok.getLiveInfo` | `read` | Get current room details and engagement counts for a TikTok live broadcast. Cost: 1 credit. |
| `tiktok.getProduct` | `socialfetch.api.tiktok.getProduct` | `read` | Get details for a TikTok Shop product by product id. Cost: 1 credit. |
| `tiktok.getProductReviews` | `socialfetch.api.tiktok.getProductReviews` | `read` | List buyer reviews for a TikTok Shop product by product id. Cost: 1 credit. |
| `tiktok.getProfile` | `socialfetch.api.tiktok.getProfile` | `read` | Get a TikTok profile by handle. Cost: 1 credit. |
| `tiktok.getProfileAudience` | `socialfetch.api.tiktok.getProfileAudience` | `read` | Get audience location demographics for a TikTok profile by handle. Cost: 30 credits. |
| `tiktok.getProfileEngagement` | `socialfetch.api.tiktok.getProfileEngagement` | `read` | Get TikTok profile engagement audit. Cost: 5 credits. |
| `tiktok.getProfileFollowers` | `socialfetch.api.tiktok.getProfileFollowers` | `read` | List followers of a TikTok profile by handle. Cost: 1 credit. |
| `tiktok.getProfileFollowing` | `socialfetch.api.tiktok.getProfileFollowing` | `read` | List accounts followed by a TikTok profile by handle. Cost: 1 credit. |
| `tiktok.getProfileLive` | `socialfetch.api.tiktok.getProfileLive` | `read` | Check whether a TikTok creator is currently live by handle. Cost: 1 credit. |
| `tiktok.getProfileRegion` | `socialfetch.api.tiktok.getProfileRegion` | `read` | Get the region code reported for a TikTok profile by handle. Cost: 1 credit. |
| `tiktok.getProfileShowcaseProducts` | `socialfetch.api.tiktok.getProfileShowcaseProducts` | `read` | List products featured on a creator's TikTok showcase by handle. Cost: 1 credit. |
| `tiktok.getProfileVideos` | `socialfetch.api.tiktok.getProfileVideos` | `read` | List videos from a TikTok profile by handle. Cost: 1 credit; +2 credits per hosted file (hostMedia), max 24 files; max 49 credits. |
| `tiktok.getSong` | `socialfetch.api.tiktok.getSong` | `read` | Get details for a TikTok song or sound by id. Cost: 1 credit. |
| `tiktok.getVideo` | `socialfetch.api.tiktok.getVideo` | `read` | Get a single TikTok video by URL. Cost: 1 credit; +10 credits for downloadMedia; max 11 credits. |
| `tiktok.getVideoCommentReplies` | `socialfetch.api.tiktok.getVideoCommentReplies` | `read` | List replies to a TikTok video comment. Cost: 1 credit. |
| `tiktok.getVideoComments` | `socialfetch.api.tiktok.getVideoComments` | `read` | List comments on a TikTok video by URL. Cost: 1 credit. |
| `tiktok.getVideoDownload` | `socialfetch.api.tiktok.getVideoDownload` | `read` | Download TikTok video or photo post media. Cost: 11 credits when media is downloaded; 1 credit when the post is not found or has no downloadable media. |
| `tiktok.getVideoTranscript` | `socialfetch.api.tiktok.getVideoTranscript` | `read` | Get the spoken transcript for a TikTok video by URL. Cost: 5 credits; +10 credits when AI transcribes the audio (useAiFallback); +10 credits per started minute of AI transcript, replacing the flat +10 (allowLongTranscription); max 605 credits; 5 credits for transcript_target_not_video (HTTP 400). |
| `tiktok.listCollectionVideos` | `socialfetch.api.tiktok.listCollectionVideos` | `read` | List videos in a public TikTok collection by URL. Cost: 1 credit. |
| `tiktok.listMusicVideos` | `socialfetch.api.tiktok.listMusicVideos` | `read` | List TikTok videos that use a specific music clip. Cost: 1 credit. |
| `tiktok.listShopProducts` | `socialfetch.api.tiktok.listShopProducts` | `read` | List products in a TikTok Shop store by shop id or URL. Cost: 1 credit. |
| `tiktok.listTrendingFeed` | `socialfetch.api.tiktok.listTrendingFeed` | `read` | List currently trending TikTok posts for a region. Cost: 3 credits. |
| `tiktok.searchAdLibraryAds` | `socialfetch.api.tiktok.searchAdLibraryAds` | `read` | Search the public TikTok Ads Library by keyword or advertiser name. Narrow it by country, last-shown dates, format, status, target age and gender, and unique reach. Pass `sortBy=last-shown` for the most recently shown ads first. Cost: 3 credits. |
| `tiktok.searchHashtags` | `socialfetch.api.tiktok.searchHashtags` | `read` | Search TikTok videos by hashtag (not free-text keyword — use tiktok.search.videos.list for that). Cost: 1 credit. |
| `tiktok.searchLive` | `socialfetch.api.tiktok.searchLive` | `read` | Search TikTok live streams by keyword, with each stream's current viewers and likes so far; optionally only streams under a viewer or like ceiling. Cost: 2 credits. |
| `tiktok.searchShopProducts` | `socialfetch.api.tiktok.searchShopProducts` | `read` | Search products in TikTok Shop by keyword. Cost: 1 credit. |
| `tiktok.searchSuggestions` | `socialfetch.api.tiktok.searchSuggestions` | `read` | Get TikTok search suggestions by query. Cost: 1 credit. |
| `tiktok.searchTop` | `socialfetch.api.tiktok.searchTop` | `read` | Search TikTok Top results by keyword (not videos-only — use tiktok.search.videos.list for that). Cost: 1 credit. |
| `tiktok.searchUsers` | `socialfetch.api.tiktok.searchUsers` | `read` | Search TikTok users by keyword. Cost: 1 credit. |
| `tiktok.searchVideos` | `socialfetch.api.tiktok.searchVideos` | `read` | Search TikTok videos by free-text keyword (not hashtag — use tiktok.search.hashtag.list for that). With a region and a date filter or date sort, results combine the newest matching posts worldwide with posts found from that region. Cost: 1 credit. |
| `tripadvisor.getAttraction` | `socialfetch.api.tripadvisor.getAttraction` | `read` | Get a Tripadvisor attraction by location id. Cost: 1 credit. |
| `tripadvisor.getCruiseShip` | `socialfetch.api.tripadvisor.getCruiseShip` | `read` | Get a Tripadvisor cruise ship by location id. Cost: 1 credit. |
| `tripadvisor.getHotel` | `socialfetch.api.tripadvisor.getHotel` | `read` | Get a Tripadvisor hotel by location id. Cost: 1 credit. |
| `tripadvisor.getPlace` | `socialfetch.api.tripadvisor.getPlace` | `read` | Get a Tripadvisor hotel, restaurant or attraction by URL. Cost: 1 credit. |
| `tripadvisor.getRestaurant` | `socialfetch.api.tripadvisor.getRestaurant` | `read` | Get a Tripadvisor restaurant by location id. Cost: 1 credit. |
| `tripadvisor.listAttractionReviews` | `socialfetch.api.tripadvisor.listAttractionReviews` | `read` | List reviews of a Tripadvisor attraction, newest first. Cost: 1 credit. |
| `tripadvisor.listAttractions` | `socialfetch.api.tripadvisor.listAttractions` | `read` | List attractions and things to do in a Tripadvisor city or region. Cost: 1 credit. |
| `tripadvisor.listAttractionTypes` | `socialfetch.api.tripadvisor.listAttractionTypes` | `read` | List the kinds of attractions and experiences in a Tripadvisor city or region, with how many of each there are. Cost: 1 credit. |
| `tripadvisor.listCruiseShipReviews` | `socialfetch.api.tripadvisor.listCruiseShipReviews` | `read` | List reviews of a Tripadvisor cruise ship, newest first. Past the first page the text is a snippet, as the site shows it. Cost: 1 credit. |
| `tripadvisor.listHotelReviews` | `socialfetch.api.tripadvisor.listHotelReviews` | `read` | List reviews of a Tripadvisor hotel, newest first. Cost: 1 credit. |
| `tripadvisor.listHotels` | `socialfetch.api.tripadvisor.listHotels` | `read` | List hotels in a Tripadvisor city or region. Cost: 1 credit. |
| `tripadvisor.listPlaceReviews` | `socialfetch.api.tripadvisor.listPlaceReviews` | `read` | List reviews of a Tripadvisor hotel, restaurant or attraction, newest first. Cost: 1 credit. |
| `tripadvisor.listRestaurantReviews` | `socialfetch.api.tripadvisor.listRestaurantReviews` | `read` | List reviews of a Tripadvisor restaurant, newest first. Cost: 1 credit. |
| `tripadvisor.listRestaurants` | `socialfetch.api.tripadvisor.listRestaurants` | `read` | List restaurants in a Tripadvisor city or region. Cost: 1 credit. |
| `tripadvisor.search` | `socialfetch.api.tripadvisor.search` | `read` | Search Tripadvisor for cities, hotels, restaurants and attractions by name. Cost: 1 credit. |
| `tripadvisor.searchCruises` | `socialfetch.api.tripadvisor.searchCruises` | `read` | Search Tripadvisor cruises to a destination. Cost: 1 credit. |
| `trustpilot.getBusiness` | `socialfetch.api.trustpilot.getBusiness` | `read` | Get a business's Trustpilot profile by domain. Cost: 1 credit. |
| `trustpilot.listBusinessReviews` | `socialfetch.api.trustpilot.listBusinessReviews` | `read` | List a business's Trustpilot reviews. Cost: 1 credit. |
| `trustpilot.searchBusinesses` | `socialfetch.api.trustpilot.searchBusinesses` | `read` | Search Trustpilot for businesses by name or keyword. Cost: 1 credit. |
| `truthSocial.getPost` | `socialfetch.api.truthSocial.getPost` | `read` | Get a Truth Social post by URL. Cost: 2 credits. |
| `truthSocial.getProfile` | `socialfetch.api.truthSocial.getProfile` | `read` | Get a Truth Social profile by handle or account id. Cost: 2 credits. |
| `truthSocial.getProfilePosts` | `socialfetch.api.truthSocial.getProfilePosts` | `read` | List posts from a Truth Social profile by handle or account id. Cost: 2 credits; +2 credits for includeReplies; max 4 credits. |
| `twitch.getClip` | `socialfetch.api.twitch.getClip` | `read` | Get metadata and playback URLs for a Twitch clip by URL. Cost: 1 credit. |
| `twitch.getClipTranscript` | `socialfetch.api.twitch.getClipTranscript` | `read` | Get the transcript for a Twitch clip by URL. Cost: 1 credit. |
| `twitch.getProfile` | `socialfetch.api.twitch.getProfile` | `read` | Get a Twitch profile for a channel by handle. Cost: 1 credit. |
| `twitch.getProfileSchedule` | `socialfetch.api.twitch.getProfileSchedule` | `read` | Get the stream schedule for a Twitch channel by handle. Cost: 1 credit. |
| `twitch.listProfileVideos` | `socialfetch.api.twitch.listProfileVideos` | `read` | List videos from a Twitch channel by handle. Cost: 1 credit. |
| `twitter.getCommunity` | `socialfetch.api.twitter.getCommunity` | `read` | Get details for an X community by community id or URL. Cost: 1 credit. |
| `twitter.getCommunityTweets` | `socialfetch.api.twitter.getCommunityTweets` | `read` | List tweets from an X community by community id or URL. Cost: 1 credit. |
| `twitter.getFriendship` | `socialfetch.api.twitter.getFriendship` | `read` | Check whether one X account follows another, by handles or numeric user ids. Cost: 1 credit. |
| `twitter.getList` | `socialfetch.api.twitter.getList` | `read` | Get an X list by URL or id. Cost: 1 credit. |
| `twitter.getProfile` | `socialfetch.api.twitter.getProfile` | `read` | Get an X (Twitter) profile by handle or numeric user id. Cost: 1 credit. |
| `twitter.getProfileAbout` | `socialfetch.api.twitter.getProfileAbout` | `read` | Get X account transparency details (location, verification, username history) by handle or numeric user id. Cost: 1 credit. |
| `twitter.getProfilesBatch` | `socialfetch.api.twitter.getProfilesBatch` | `read` | Get up to 50 X profiles in one request by handles and/or numeric user ids. Cost: 1 credit. |
| `twitter.getProfileTweets` | `socialfetch.api.twitter.getProfileTweets` | `read` | List tweets from an X profile by handle or numeric user id. Cost: 1 credit. |
| `twitter.getSpace` | `socialfetch.api.twitter.getSpace` | `read` | Get an X Space (audio room) by URL or id. Cost: 1 credit. |
| `twitter.getSpaceStream` | `socialfetch.api.twitter.getSpaceStream` | `read` | Get the HLS audio stream URL for an X Space by URL or id. Cost: 1 credit. |
| `twitter.getTweet` | `socialfetch.api.twitter.getTweet` | `read` | Get a single tweet by permalink or numeric id. Cost: 1 credit. |
| `twitter.getTweetsBatch` | `socialfetch.api.twitter.getTweetsBatch` | `read` | Get up to 200 tweets in one request by ids or permalinks. Cost: 1 credit. |
| `twitter.getTweetTranscript` | `socialfetch.api.twitter.getTweetTranscript` | `read` | Get the transcript for a video tweet by URL. Cost: 5 credits; +10 credits per started minute of transcribed video, up to 60 minutes (allowLongTranscription); max 605 credits. |
| `twitter.listCommunityMembers` | `socialfetch.api.twitter.listCommunityMembers` | `read` | List members of an X community by community URL or id. Cost: 1 credit. |
| `twitter.listListFollowers` | `socialfetch.api.twitter.listListFollowers` | `read` | List accounts following (subscribed to) an X list, by list URL or id. Cost: 1 credit. |
| `twitter.listListMembers` | `socialfetch.api.twitter.listListMembers` | `read` | List member accounts of an X list, by list URL or id. Cost: 1 credit. |
| `twitter.listListTweets` | `socialfetch.api.twitter.listListTweets` | `read` | List recent tweets from members of an X list, by list URL or id. Cost: 1 credit. |
| `twitter.listProfileFollowerIds` | `socialfetch.api.twitter.listProfileFollowerIds` | `read` | List numeric user ids of accounts following an X profile. Cost: 1 credit. |
| `twitter.listProfileFollowers` | `socialfetch.api.twitter.listProfileFollowers` | `read` | List accounts following an X profile by handle or numeric user id. Cost: 1 credit. |
| `twitter.listProfileFollowing` | `socialfetch.api.twitter.listProfileFollowing` | `read` | List accounts an X profile follows by handle or numeric user id. Cost: 1 credit. |
| `twitter.listProfileFollowingIds` | `socialfetch.api.twitter.listProfileFollowingIds` | `read` | List numeric user ids of accounts an X profile follows. Cost: 1 credit. |
| `twitter.listProfileMedia` | `socialfetch.api.twitter.listProfileMedia` | `read` | List an X profile's photo or video tweets by handle or numeric user id. Cost: 1 credit. |
| `twitter.listProfileSubscriptions` | `socialfetch.api.twitter.listProfileSubscriptions` | `read` | List creator accounts an X profile subscribes to, by handle or numeric user id. Cost: 1 credit. |
| `twitter.listProfileVerifiedFollowers` | `socialfetch.api.twitter.listProfileVerifiedFollowers` | `read` | List verified accounts following an X profile by handle or numeric user id. Cost: 1 credit. |
| `twitter.listTweetQuotes` | `socialfetch.api.twitter.listTweetQuotes` | `read` | List tweets that quote a tweet, by permalink or id. Cost: 1 credit. |
| `twitter.listTweetReplies` | `socialfetch.api.twitter.listTweetReplies` | `read` | List replies to a tweet by URL. Cost: 1 credit. |
| `twitter.listTweetRetweeters` | `socialfetch.api.twitter.listTweetRetweeters` | `read` | List accounts that retweeted a tweet, by permalink or id. Cost: 1 credit. |
| `twitter.search` | `socialfetch.api.twitter.search` | `read` | Search X posts or people by query. Cost: 2 credits. |
| `twitter.searchCommunities` | `socialfetch.api.twitter.searchCommunities` | `read` | Search X communities by keyword. Cost: 1 credit. |
| `twitter.searchHashtags` | `socialfetch.api.twitter.searchHashtags` | `read` | Search X posts by hashtag (not free-text keyword — use twitter.search.list for that). Cost: 2 credits. |
| `vimeo.browseVideos` | `socialfetch.api.vimeo.browseVideos` | `read` | List videos from a Vimeo user or tag with sorting and deep paging. Cost: 1 credit. |
| `vimeo.getChannel` | `socialfetch.api.vimeo.getChannel` | `read` | Get a Vimeo channel. Cost: 1 credit. |
| `vimeo.getGroup` | `socialfetch.api.vimeo.getGroup` | `read` | Get a Vimeo group. Cost: 1 credit. |
| `vimeo.getOnDemand` | `socialfetch.api.vimeo.getOnDemand` | `read` | Get a Vimeo On Demand title by slug. Cost: 1 credit. |
| `vimeo.getShowcase` | `socialfetch.api.vimeo.getShowcase` | `read` | Get a Vimeo showcase. Cost: 1 credit. |
| `vimeo.getUser` | `socialfetch.api.vimeo.getUser` | `read` | Get a Vimeo user profile. Cost: 1 credit. |
| `vimeo.getVideo` | `socialfetch.api.vimeo.getVideo` | `read` | Get a Vimeo video by id. Cost: 1 credit. |
| `vimeo.getVideoCaptions` | `socialfetch.api.vimeo.getVideoCaptions` | `read` | Get a Vimeo video's caption and subtitle tracks, their parsed WebVTT cues and the player's public metadata. Cost: 1 credit. |
| `vimeo.getVideoEmbed` | `socialfetch.api.vimeo.getVideoEmbed` | `read` | Get a Vimeo video's embed markup; restricted when embedding is off. Cost: 1 credit. |
| `vimeo.listCategories` | `socialfetch.api.vimeo.listCategories` | `read` | List Vimeo's categories with their counts and subcategories. Cost: 1 credit. |
| `vimeo.listChannelSubscribers` | `socialfetch.api.vimeo.listChannelSubscribers` | `read` | List the subscribers of a Vimeo channel. Cost: 1 credit. |
| `vimeo.listChannelVideos` | `socialfetch.api.vimeo.listChannelVideos` | `read` | List a Vimeo channel's videos. Cost: 1 credit. |
| `vimeo.listGroupMembers` | `socialfetch.api.vimeo.listGroupMembers` | `read` | List a Vimeo group's members. Cost: 1 credit. |
| `vimeo.listGroupVideos` | `socialfetch.api.vimeo.listGroupVideos` | `read` | List a Vimeo group's videos. Cost: 1 credit. |
| `vimeo.listShowcaseVideos` | `socialfetch.api.vimeo.listShowcaseVideos` | `read` | List a Vimeo showcase's videos, with play counts on every row where available. Cost: 1 credit. |
| `vimeo.listTagVideos` | `socialfetch.api.vimeo.listTagVideos` | `read` | List the videos carrying a Vimeo tag. Cost: 1 credit. |
| `vimeo.listUserAppearances` | `socialfetch.api.vimeo.listUserAppearances` | `read` | List the videos a Vimeo user appears in. Cost: 1 credit. |
| `vimeo.listUserChannels` | `socialfetch.api.vimeo.listUserChannels` | `read` | List the channels a Vimeo user belongs to. Cost: 1 credit. |
| `vimeo.listUserFollowers` | `socialfetch.api.vimeo.listUserFollowers` | `read` | List a Vimeo user's followers. Cost: 1 credit. |
| `vimeo.listUserFollowing` | `socialfetch.api.vimeo.listUserFollowing` | `read` | List the accounts a Vimeo user follows. Cost: 1 credit. |
| `vimeo.listUserGroups` | `socialfetch.api.vimeo.listUserGroups` | `read` | List the groups a Vimeo user belongs to. Cost: 1 credit. |
| `vimeo.listUserLikes` | `socialfetch.api.vimeo.listUserLikes` | `read` | List the videos a Vimeo user liked, with the like time when known. Cost: 1 credit. |
| `vimeo.listUserShowcases` | `socialfetch.api.vimeo.listUserShowcases` | `read` | List a Vimeo user's showcases. Cost: 1 credit. |
| `vimeo.listUserVideos` | `socialfetch.api.vimeo.listUserVideos` | `read` | List a Vimeo user's videos in the requested order. Cost: 1 credit. |
| `vimeo.listVideoComments` | `socialfetch.api.vimeo.listVideoComments` | `read` | List a Vimeo video's comments with their authors and reply counts. Cost: 1 credit. |
| `vimeo.listVideoCredits` | `socialfetch.api.vimeo.listVideoCredits` | `read` | List a Vimeo video's credits. Cost: 1 credit. |
| `vimeo.listVideoLikes` | `socialfetch.api.vimeo.listVideoLikes` | `read` | List the users who liked a Vimeo video. Cost: 1 credit. |
| `vimeo.searchChannels` | `socialfetch.api.vimeo.searchChannels` | `read` | Search Vimeo channels by term. Cost: 1 credit. |
| `vimeo.searchGroups` | `socialfetch.api.vimeo.searchGroups` | `read` | Search Vimeo groups by term. Cost: 1 credit. |
| `vimeo.searchUsers` | `socialfetch.api.vimeo.searchUsers` | `read` | Search Vimeo users by term. Cost: 1 credit. |
| `vimeo.searchVideos` | `socialfetch.api.vimeo.searchVideos` | `read` | Search Vimeo videos by keyword. Cost: 1 credit. |
| `walmart.getCategoryProducts` | `socialfetch.api.walmart.getCategoryProducts` | `read` | List products in a Walmart category. Cost: 1 credit. |
| `walmart.getProduct` | `socialfetch.api.walmart.getProduct` | `read` | Get a Walmart product by id or URL. Cost: 1 credit. |
| `walmart.getProductReviews` | `socialfetch.api.walmart.getProductReviews` | `read` | List reviews for a Walmart product. Cost: 1 credit. |
| `walmart.search` | `socialfetch.api.walmart.search` | `read` | Search Walmart products by keyword. Cost: 1 credit. |
| `web.ask` | `socialfetch.api.web.ask` | `read` | Ask a natural-language question about a specific web page and get an LLM-generated answer. Cost: 1 credit; +24 credits for maxCredits; max 25 credits. |
| `web.auditSeo` | `socialfetch.api.web.auditSeo` | `read` | Check a web page's on-page SEO metadata and structure. Cost: 1 credit; +24 credits for maxCredits; max 25 credits; you're only charged for what's returned. |
| `web.captureNetwork` | `socialfetch.api.web.captureNetwork` | `read` | Load a web page and return the JSON and other responses its own scripts fetch while it loads. Cost: 1 credit; +24 credits for maxCredits; max 25 credits; you're only charged for what's returned. |
| `web.crawl` | `socialfetch.api.web.crawl` | `read` | Crawl a small set of web pages synchronously. Cost: 1 credit per URL; up to 5 URLs per request; up to 25 credits per URL with maxCredits, charged for the data used. |
| `web.extract` | `socialfetch.api.web.extract` | `read` | Extract structured fields from a web page using a CSS selector schema. Cost: 2 credits; +23 credits for maxCredits; max 25 credits. |
| `web.getHtml` | `socialfetch.api.web.getHtml` | `read` | Fetch cleaned HTML for a web page URL. Cost: 1 credit; +24 credits for maxCredits; max 25 credits. |
| `web.getMarkdown` | `socialfetch.api.web.getMarkdown` | `read` | Convert a web page URL into clean markdown. Cost: 1 credit; +24 credits for maxCredits; max 25 credits. |
| `web.getScreenshot` | `socialfetch.api.web.getScreenshot` | `read` | Capture a screenshot of a public web page URL as a hosted image artifact. Cost: 1 credit; +1 credit for region; max 2 credits; free when the page blocks the capture (restricted). |
| `web.map` | `socialfetch.api.web.map` | `read` | List a website's URLs from its sitemaps, or from the page's own links when it has none. Cost: 1 credit; +24 credits for maxCredits; max 25 credits; you're only charged for what's returned. |
| `web.search` | `socialfetch.api.web.search` | `read` | Search the public web and return ranked organic results with snippets. Cost: 1 credit. |
| `webhookDeliveries.redeliver` | `socialfetch.api.webhookDeliveries.redeliver` | `destructive` | Manually redeliver a previous webhook delivery attempt. The receiver gets the event a second time. |
| `webhookEndpoints.create` | `socialfetch.api.webhookEndpoints.create` | `destructive` | Create a webhook endpoint to receive signed monitor deliveries. The signing secret in the answer is shown only this once. |
| `webhookEndpoints.delete` | `socialfetch.api.webhookEndpoints.delete` | `destructive` | Delete a webhook endpoint permanently. |
| `webhookEndpoints.get` | `socialfetch.api.webhookEndpoints.get` | `read` | Get a webhook endpoint by id. |
| `webhookEndpoints.list` | `socialfetch.api.webhookEndpoints.list` | `read` | List webhook endpoints for the authenticated account. |
| `webhookEndpoints.listDeliveries` | `socialfetch.api.webhookEndpoints.listDeliveries` | `read` | List recent deliveries for a webhook endpoint. |
| `webhookEndpoints.rotateSecret` | `socialfetch.api.webhookEndpoints.rotateSecret` | `destructive` | Rotate the signing secret for a webhook endpoint. The new secret is shown only this once; the old one works for 24 more hours. |
| `webhookEndpoints.sendTest` | `socialfetch.api.webhookEndpoints.sendTest` | `write` | Send a signed test event to a webhook endpoint. |
| `webhookEndpoints.update` | `socialfetch.api.webhookEndpoints.update` | `destructive` | Rename a webhook endpoint, or switch it on or off. Its URL can't be changed. |
| `weibo.getPost` | `socialfetch.api.weibo.getPost` | `read` | Get a Weibo post by id, short code or link. Cost: 1 credit. |
| `weibo.getProfile` | `socialfetch.api.weibo.getProfile` | `read` | Get a Weibo account by id, link or screen name. Cost: 1 credit; a not-found answer is still charged, except a screen name no account has, which is free. |
| `weibo.listCommentReplies` | `socialfetch.api.weibo.listCommentReplies` | `read` | List the replies to a Weibo comment, about 20, with the comment they answer. Cost: 1 credit. |
| `weibo.listPostComments` | `socialfetch.api.weibo.listPostComments` | `read` | List top comments on a Weibo post. Cost: 1 credit. |
| `weibo.listProfilePosts` | `socialfetch.api.weibo.listProfilePosts` | `read` | List a Weibo account's newest posts. Cost: 1 credit; a not-found answer is still charged, except a screen name no account has, which is free. |
| `weibo.listTrending` | `socialfetch.api.weibo.listTrending` | `read` | List Weibo's real-time hot-search topics, about 50, with their rank and heat. Cost: 1 credit. |
| `weibo.searchPosts` | `socialfetch.api.weibo.searchPosts` | `read` | Search Weibo posts by keyword, popular or newest first, from the first page of results. Cost: 1 credit. |
| `weibo.searchProfiles` | `socialfetch.api.weibo.searchProfiles` | `read` | Search Weibo accounts by name or keyword, with followers and verification. Cost: 1 credit. |
| `wikipedia.getFeed` | `socialfetch.api.wikipedia.getFeed` | `read` | Get a Wikipedia edition's featured article, most-read articles, picture of the day and on-this-day entries for a day. Cost: 1 credit. |
| `wikipedia.getPage` | `socialfetch.api.wikipedia.getPage` | `read` | Get a Wikipedia page's identity, lead, images, protection and optional assessments and pageviews. Cost: 1 credit. |
| `wikipedia.getPageContent` | `socialfetch.api.wikipedia.getPageContent` | `read` | Get a Wikipedia page's plain-text lead, rendered HTML or wikitext. Cost: 1 credit. |
| `wikipedia.getPageHistoryStats` | `socialfetch.api.wikipedia.getPageHistoryStats` | `read` | Get a Wikipedia page's edit and editor counts plus its first revision. Cost: 1 credit. |
| `wikipedia.getPagePageviews` | `socialfetch.api.wikipedia.getPagePageviews` | `read` | Get a Wikipedia page's daily or monthly views by access method and agent. Cost: 1 credit. |
| `wikipedia.getPages` | `socialfetch.api.wikipedia.getPages` | `read` | Get up to 20 Wikipedia pages in one call, with the lookup status of each requested title. Cost: 1 credit per title; up to 20 titles per request; max 20 credits; a title that isn't found is still charged. |
| `wikipedia.getSitePageviews` | `socialfetch.api.wikipedia.getSitePageviews` | `read` | Get a Wikipedia edition's site-wide pageviews or unique-device totals. Cost: 1 credit. |
| `wikipedia.getUser` | `socialfetch.api.wikipedia.getUser` | `read` | Get a Wikipedia user's block, groups, edit count, registration date, gender and central ids. Cost: 1 credit. |
| `wikipedia.getWikidataEntity` | `socialfetch.api.wikipedia.getWikidataEntity` | `read` | Get a Wikidata item, property, lexeme or media entity, or resolve a wiki title to its entity. Cost: 1 credit. |
| `wikipedia.listCategoryMembers` | `socialfetch.api.wikipedia.listCategoryMembers` | `read` | List a Wikipedia category's members with sort keys and timestamps, plus the category counts. Cost: 1 credit. |
| `wikipedia.listLogs` | `socialfetch.api.wikipedia.listLogs` | `read` | List public Wikipedia log events by type, page, user or time. Cost: 1 credit. |
| `wikipedia.listNearbyPages` | `socialfetch.api.wikipedia.listNearbyPages` | `read` | List Wikipedia pages near a coordinate or a named page, within a radius. Cost: 1 credit. |
| `wikipedia.listOnThisDay` | `socialfetch.api.wikipedia.listOnThisDay` | `read` | Get selected Wikipedia anniversaries, births, deaths, events or holidays for a month and day. Cost: 1 credit. |
| `wikipedia.listPageBacklinks` | `socialfetch.api.wikipedia.listPageBacklinks` | `read` | List the pages that link to or transclude a Wikipedia page. Cost: 1 credit. |
| `wikipedia.listPageLanguages` | `socialfetch.api.wikipedia.listPageLanguages` | `read` | List the Wikipedia editions that have a page for the title. Cost: 1 credit. |
| `wikipedia.listPageLinks` | `socialfetch.api.wikipedia.listPageLinks` | `read` | List a Wikipedia page's internal links, external URLs, templates, categories or interwiki links. Cost: 1 credit. |
| `wikipedia.listPageMedia` | `socialfetch.api.wikipedia.listPageMedia` | `read` | List the images and other media used on a Wikipedia page. Cost: 1 credit. |
| `wikipedia.listPageRevisions` | `socialfetch.api.wikipedia.listPageRevisions` | `read` | List a Wikipedia page's revisions. A reversed date window is swapped for the chosen direction. Cost: 1 credit. |
| `wikipedia.listPageviewsTop` | `socialfetch.api.wikipedia.listPageviewsTop` | `read` | Get the most-viewed Wikipedia pages of a day or month, including non-article pages. Cost: 1 credit. |
| `wikipedia.listRandomPages` | `socialfetch.api.wikipedia.listRandomPages` | `read` | List random pages in a Wikipedia edition and namespace. Cost: 1 credit. |
| `wikipedia.listRecentChanges` | `socialfetch.api.wikipedia.listRecentChanges` | `read` | List recent changes on a Wikipedia edition by type, namespace, page or time. Cost: 1 credit. |
| `wikipedia.listUserContributions` | `socialfetch.api.wikipedia.listUserContributions` | `read` | List a Wikipedia user's contributions. Cost: 1 credit. |
| `wikipedia.runWikidataQuery` | `socialfetch.api.wikipedia.runWikidataQuery` | `read` | Get a read-only Wikidata SPARQL query result as bindings or an ASK answer. Cost: 1 credit. |
| `wikipedia.search` | `socialfetch.api.wikipedia.search` | `read` | Search a Wikipedia edition by keyword. Cost: 1 credit. |
| `wikipedia.searchWikidata` | `socialfetch.api.wikipedia.searchWikidata` | `read` | Search Wikidata entities by label, alias or description. Cost: 1 credit. |
| `wikipedia.suggestTitles` | `socialfetch.api.wikipedia.suggestTitles` | `read` | Get title suggestions for a fragment on a Wikipedia edition. Cost: 1 credit. |
| `xiaohongshu.getNote` | `socialfetch.api.xiaohongshu.getNote` | `read` | Get a Xiaohongshu note by id or link. Cost: 1 credit. |
| `xiaohongshu.getProfile` | `socialfetch.api.xiaohongshu.getProfile` | `read` | Get a Xiaohongshu creator profile by id. Cost: 1 credit. |
| `xiaohongshu.listNoteComments` | `socialfetch.api.xiaohongshu.listNoteComments` | `read` | List the top comments on a Xiaohongshu note with their first replies and the note's comment totals. Cost: 1 credit. |
| `xiaohongshu.listProfileNotes` | `socialfetch.api.xiaohongshu.listProfileNotes` | `read` | List notes on a Xiaohongshu creator's profile. Cost: 1 credit. |
| `xing.getJob` | `socialfetch.api.xing.getJob` | `read` | Get a XING job listing by slug. Cost: 1 credit. |
| `xing.searchJobs` | `socialfetch.api.xing.searchJobs` | `read` | Search XING job listings by keyword and location. Cost: 1 credit. |
| `yahooFinance.getAnalyst` | `socialfetch.api.yahooFinance.getAnalyst` | `read` | Get Yahoo Finance analyst recommendations, price targets and upgrades. Cost: 1 credit. |
| `yahooFinance.getChart` | `socialfetch.api.yahooFinance.getChart` | `read` | Get Yahoo Finance chart bars, dividends, splits and capital gains. Cost: 1 credit. |
| `yahooFinance.getEarnings` | `socialfetch.api.yahooFinance.getEarnings` | `read` | Get Yahoo Finance quarterly and yearly earnings, estimates and history. Cost: 1 credit. |
| `yahooFinance.getFund` | `socialfetch.api.yahooFinance.getFund` | `read` | Get Yahoo Finance fund profile, performance and top holdings. Cost: 1 credit. |
| `yahooFinance.getHolders` | `socialfetch.api.yahooFinance.getHolders` | `read` | Get Yahoo Finance institutional and fund holders and holder breakdown. Cost: 1 credit. |
| `yahooFinance.getIndustry` | `socialfetch.api.yahooFinance.getIndustry` | `read` | Get Yahoo Finance industry performance and top and growing companies. Cost: 1 credit. |
| `yahooFinance.getInsiders` | `socialfetch.api.yahooFinance.getInsiders` | `read` | Get Yahoo Finance insider holders, transactions and share purchases. Cost: 1 credit. |
| `yahooFinance.getInsights` | `socialfetch.api.yahooFinance.getInsights` | `read` | Get Yahoo Finance technical events, technicals and company snapshot. Cost: 1 credit. |
| `yahooFinance.getInstrument` | `socialfetch.api.yahooFinance.getInstrument` | `read` | Get Yahoo Finance instrument quote record and quote type. Cost: 1 credit. |
| `yahooFinance.getMarket` | `socialfetch.api.yahooFinance.getMarket` | `read` | Get Yahoo Finance market summary, clock, ticker lists and currencies. Cost: 1 credit. |
| `yahooFinance.getOptions` | `socialfetch.api.yahooFinance.getOptions` | `read` | Get Yahoo Finance option expiries, strikes, calls and puts. Cost: 1 credit. |
| `yahooFinance.getProfile` | `socialfetch.api.yahooFinance.getProfile` | `read` | Get Yahoo Finance company profile, address, officers, sector and industry. Cost: 1 credit. |
| `yahooFinance.getScreener` | `socialfetch.api.yahooFinance.getScreener` | `read` | Get one page of a Yahoo Finance predefined screener. Cost: 1 credit. |
| `yahooFinance.getSector` | `socialfetch.api.yahooFinance.getSector` | `read` | Get Yahoo Finance sector performance, top companies and industries. Cost: 1 credit. |
| `yahooFinance.getStatistics` | `socialfetch.api.yahooFinance.getStatistics` | `read` | Get Yahoo Finance key statistics, summary detail and valuation ratios. Cost: 1 credit. |
| `yahooFinance.getTranscript` | `socialfetch.api.yahooFinance.getTranscript` | `read` | Get Yahoo Finance earnings-call transcript with speakers and paragraphs. Cost: 1 credit. |
| `yahooFinance.listCalendar` | `socialfetch.api.yahooFinance.listCalendar` | `read` | List Yahoo Finance earnings, economic, split and IPO calendar rows. Cost: 1 credit. |
| `yahooFinance.listFilings` | `socialfetch.api.yahooFinance.listFilings` | `read` | List Yahoo Finance SEC filings and SEC reports with EDGAR links. Cost: 1 credit. |
| `yahooFinance.listFinancials` | `socialfetch.api.yahooFinance.listFinancials` | `read` | List Yahoo Finance income, balance-sheet and cash-flow periods. Cost: 1 credit. |
| `yahooFinance.listFundamentals` | `socialfetch.api.yahooFinance.listFundamentals` | `read` | List Yahoo Finance fundamental metric values for a symbol and period. Cost: 1 credit. |
| `yahooFinance.listNews` | `socialfetch.api.yahooFinance.listNews` | `read` | List Yahoo Finance news headlines for a symbol with publisher links. Cost: 1 credit. |
| `yahooFinance.listQuotes` | `socialfetch.api.yahooFinance.listQuotes` | `read` | Get Yahoo Finance quote records for up to 200 symbols. Cost: 1 credit. |
| `yahooFinance.listRelated` | `socialfetch.api.yahooFinance.listRelated` | `read` | List related Yahoo Finance tickers and recommended symbols. Cost: 1 credit. |
| `yahooFinance.listScreenerFields` | `socialfetch.api.yahooFinance.listScreenerFields` | `read` | List Yahoo Finance screener filter and output fields by instrument type. Cost: 1 credit. |
| `yahooFinance.listScreeners` | `socialfetch.api.yahooFinance.listScreeners` | `read` | List Yahoo Finance predefined screeners and their titles. Cost: 1 credit. |
| `yahooFinance.listTranscripts` | `socialfetch.api.yahooFinance.listTranscripts` | `read` | List Yahoo Finance earnings-call transcript entries for a company. Cost: 1 credit. |
| `yahooFinance.listTrending` | `socialfetch.api.yahooFinance.listTrending` | `read` | List Yahoo Finance trending symbols for a region. Cost: 1 credit. |
| `yahooFinance.lookup` | `socialfetch.api.yahooFinance.lookup` | `read` | Search Yahoo Finance symbols by text and instrument kind. Cost: 1 credit. |
| `yahooFinance.search` | `socialfetch.api.yahooFinance.search` | `read` | Search Yahoo Finance entities, news, lists and research reports. Cost: 1 credit. |
| `yahooFinance.searchScreener` | `socialfetch.api.yahooFinance.searchScreener` | `read` | Search Yahoo Finance with a custom screener query. Cost: 1 credit. |
| `yelp.getBusiness` | `socialfetch.api.yelp.getBusiness` | `read` | Get public details for a Yelp business. Cost: 2 credits. |
| `yelp.getPhotos` | `socialfetch.api.yelp.getPhotos` | `read` | List public photos for a Yelp business. Cost: 2 credits. |
| `yelp.getReviews` | `socialfetch.api.yelp.getReviews` | `read` | List public reviews for a Yelp business. Cost: 2 credits. |
| `yelp.searchBusinesses` | `socialfetch.api.yelp.searchBusinesses` | `read` | Search Yelp businesses by name, category, or location. Cost: 1 credit. |
| `youtube.analyzeVideoComments` | `socialfetch.api.youtube.analyzeVideoComments` | `read` | Analyze YouTube video comments. Cost: 2 credits. |
| `youtube.getChannel` | `socialfetch.api.youtube.getChannel` | `read` | Get YouTube channel details by channel id, handle, or URL. Cost: 1 credit. |
| `youtube.getChannelCommunityPosts` | `socialfetch.api.youtube.getChannelCommunityPosts` | `read` | List the community posts on a YouTube channel's Posts tab, newest first. Cost: 1 credit. |
| `youtube.getChannelLiveStreams` | `socialfetch.api.youtube.getChannelLiveStreams` | `read` | List a YouTube channel's live, scheduled and past streams. Cost: 1 credit. |
| `youtube.getChannelPlaylists` | `socialfetch.api.youtube.getChannelPlaylists` | `read` | List the playlists on a YouTube channel's Playlists tab. Cost: 1 credit. |
| `youtube.getChannelShorts` | `socialfetch.api.youtube.getChannelShorts` | `read` | List Shorts from a YouTube channel (not long-form videos). Cost: 1 credit. |
| `youtube.getChannelVideos` | `socialfetch.api.youtube.getChannelVideos` | `read` | List long-form videos from a YouTube channel (not Shorts — use youtube.channel.shorts.list). Cost: 1 credit. |
| `youtube.getCommunityPost` | `socialfetch.api.youtube.getCommunityPost` | `read` | Get a YouTube community post by URL. Cost: 1 credit. |
| `youtube.getPlaylist` | `socialfetch.api.youtube.getPlaylist` | `read` | Get a YouTube playlist by playlist id. Cost: 1 credit. |
| `youtube.getTrendingShorts` | `socialfetch.api.youtube.getTrendingShorts` | `read` | List currently trending YouTube Shorts. Cost: 3 credits. |
| `youtube.getVideo` | `socialfetch.api.youtube.getVideo` | `read` | Get a single YouTube video by URL. Cost: 1 credit. |
| `youtube.getVideoCommentReplies` | `socialfetch.api.youtube.getVideoCommentReplies` | `read` | List replies to a YouTube comment. Cost: 1 credit. |
| `youtube.getVideoComments` | `socialfetch.api.youtube.getVideoComments` | `read` | List comments on a YouTube video by URL. Cost: 1 credit. |
| `youtube.getVideoSponsors` | `socialfetch.api.youtube.getVideoSponsors` | `read` | Get a YouTube video's paid promotion flag and its likely sponsors by URL. Cost: 1 credit. |
| `youtube.getVideoTranscript` | `socialfetch.api.youtube.getVideoTranscript` | `read` | Get the transcript for a YouTube video by URL. Cost: 5 credits when a transcript is found; free when a transcript is unavailable. |
| `youtube.search` | `socialfetch.api.youtube.search` | `read` | Search YouTube videos, channels, and playlists by free-text keyword (not hashtag — use youtube.search.hashtag.list for that). Cost: 1 credit. |
| `youtube.searchChannel` | `socialfetch.api.youtube.searchChannel` | `read` | Search one YouTube channel's videos, Shorts, live streams and playlists by keyword (for all of YouTube, use youtube.search.list). Cost: 1 credit. |
| `youtube.searchHashtag` | `socialfetch.api.youtube.searchHashtag` | `read` | Search YouTube content by hashtag (not free-text keyword — use youtube.search.list for that). Cost: 1 credit. |
| `youtube.searchSuggestions` | `socialfetch.api.youtube.searchSuggestions` | `read` | Get YouTube search suggestions for a partial query. Cost: 1 credit. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 13 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/socialfetch

## License

Apache-2.0
