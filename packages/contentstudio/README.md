# @corsair-dev/contentstudio

Plan, schedule, approve and measure social media posts in ContentStudio.

## Install

```bash
pnpm add @corsair-dev/contentstudio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `contentstudio.api.account.get` | `read` | Read the ContentStudio user behind this API key. |
| `accounts.createConnectLink` | `contentstudio.api.accounts.createConnectLink` | `destructive` | Get a one-time link that connects a social account to the workspace, or reconnects one. Whoever opens it adds their own account, so give it only to the owner of the account. reconnect and analytics need account_id. |
| `accounts.disconnect` | `contentstudio.api.accounts.disconnect` | `destructive` | Disconnect a social account from the workspace. |
| `accounts.list` | `contentstudio.api.accounts.list` | `read` | List the connected social accounts. The id of each is what posts, queues and analytics take. |
| `ads.getPerformanceOverTime` | `contentstudio.api.ads.getPerformanceOverTime` | `read` | Read the results of an ad account per day. account_id comes from ads.listAccounts. |
| `ads.getSummary` | `contentstudio.api.ads.getSummary` | `read` | Read spend, clicks and results of an ad account. Amounts are in the currency of the ad account. account_id comes from ads.listAccounts. |
| `ads.listAccounts` | `contentstudio.api.ads.listAccounts` | `read` | List the connected ad accounts of Google Ads or Meta, with their currency. |
| `ads.listAds` | `contentstudio.api.ads.listAds` | `read` | List ads with their results. account_id comes from ads.listAccounts. |
| `ads.listCampaigns` | `contentstudio.api.ads.listCampaigns` | `read` | List ad campaigns with their results. account_id comes from ads.listAccounts. |
| `ads.listKeywords` | `contentstudio.api.ads.listKeywords` | `read` | List the keywords of Google Ads with their results. account_id comes from ads.listAccounts. |
| `ai.cancelJob` | `contentstudio.api.ai.cancelJob` | `destructive` | Cancel an AI job that still runs. What was made until then can be charged. |
| `ai.estimateCarousel` | `contentstudio.api.ai.estimateCarousel` | `read` | Calculate how many credits a carousel would use. Nothing is made or charged. |
| `ai.estimateVideo` | `contentstudio.api.ai.estimateVideo` | `read` | Calculate how many credits a video would use. |
| `ai.generateCarousel` | `contentstudio.api.ai.generateCarousel` | `destructive` | Make a carousel with AI and save its slides in the content library. It can take 3 minutes, and ContentStudio charges the slides it made even when nobody waits for the answer. If your side stops waiting earlier, the caption and carousel_id are lost and a second call makes and charges a second carousel: look in media.list for the slides first. ai.estimateCarousel gives the price. It uses AI credits. |
| `ai.generateImage` | `contentstudio.api.ai.generateImage` | `destructive` | Make or change an image with AI and save it in the content library. It uses AI credits. |
| `ai.generateVideo` | `contentstudio.api.ai.generateVideo` | `destructive` | Start making a video with AI. The reply has a job_id for ai.getJob. The model, length and resolution decide the price: ask ai.estimateVideo with the same values first. It uses AI credits. |
| `ai.getJob` | `contentstudio.api.ai.getJob` | `read` | Read how far an AI job is, and its result. |
| `ai.listCarouselTemplates` | `contentstudio.api.ai.listCarouselTemplates` | `read` | List the templates for carousels. |
| `ai.listImageModels` | `contentstudio.api.ai.listImageModels` | `read` | List the models for images with their options and cost in credits. |
| `ai.listJobs` | `contentstudio.api.ai.listJobs` | `read` | List the AI jobs of the workspace. |
| `ai.listVideoModels` | `contentstudio.api.ai.listVideoModels` | `read` | List the models for videos with their options and cost in credits. |
| `analytics.getAudienceGrowth` | `contentstudio.api.analytics.getAudienceGrowth` | `read` | Read how the followers of an account changed over a period. platform_id is the id from accounts.list. |
| `analytics.getAudienceLocation` | `contentstudio.api.analytics.getAudienceLocation` | `read` | Read the countries and cities of the audience. platform_id is the id from accounts.list. |
| `analytics.getBusinessReviews` | `contentstudio.api.analytics.getBusinessReviews` | `read` | Read the reviews and the rating on Google Business Profile. |
| `analytics.getCampaignSummary` | `contentstudio.api.analytics.getCampaignSummary` | `read` | Read the results of all posts with the given campaigns or labels, over several networks. |
| `analytics.getDemographics` | `contentstudio.api.analytics.getDemographics` | `read` | Read the age, gender, job or place of the audience, as far as the network gives it. platform_id is the id from accounts.list. |
| `analytics.getEngagement` | `contentstudio.api.analytics.getEngagement` | `read` | Read likes, comments, shares and other engagement per day. platform_id is the id from accounts.list. |
| `analytics.getHashtags` | `contentstudio.api.analytics.getHashtags` | `read` | Read how the hashtags of an account did. platform_id is the id from accounts.list. |
| `analytics.getImpressions` | `contentstudio.api.analytics.getImpressions` | `read` | Read how often the content of an account was shown, per day. platform_id is the id from accounts.list. |
| `analytics.getInstagramStories` | `contentstudio.api.analytics.getInstagramStories` | `read` | Read how the stories of an Instagram account did. |
| `analytics.getPin` | `contentstudio.api.analytics.getPin` | `read` | Read the numbers of one pin. |
| `analytics.getPost` | `contentstudio.api.analytics.getPost` | `read` | Read the numbers of one published post. post_id is the ID on the network. platform_id is the id from accounts.list. |
| `analytics.getPublishingBehaviour` | `contentstudio.api.analytics.getPublishingBehaviour` | `read` | Read how often an account posted, and how that did. platform_id is the id from accounts.list. |
| `analytics.getReels` | `contentstudio.api.analytics.getReels` | `read` | Read how the reels of an account did. platform_id is the id from accounts.list. |
| `analytics.getSummary` | `contentstudio.api.analytics.getSummary` | `read` | Read the main numbers of an account for a period: followers, posts, reach, engagement and more. gmb is Google Business Profile and twitter is X. platform_id is the id from accounts.list. |
| `analytics.getTweet` | `contentstudio.api.analytics.getTweet` | `read` | Read the numbers of one post on X. |
| `analytics.getYouTubeVideo` | `contentstudio.api.analytics.getYouTubeVideo` | `read` | Read the numbers of one YouTube video. |
| `analytics.getYouTubeWatchTime` | `contentstudio.api.analytics.getYouTubeWatchTime` | `read` | Read the watch time of a YouTube channel. |
| `analytics.listCampaignPosts` | `contentstudio.api.analytics.listCampaignPosts` | `read` | List the posts with the given campaigns or labels and their results. |
| `analytics.listTopPins` | `contentstudio.api.analytics.listTopPins` | `read` | List the best pins of an account in a period. |
| `analytics.listTopPosts` | `contentstudio.api.analytics.listTopPosts` | `read` | List the best posts of an account in a period. platform_id is the id from accounts.list. |
| `analytics.listTopTweets` | `contentstudio.api.analytics.listTopTweets` | `read` | List the best posts of an X account in a period. |
| `analyticsLinks.create` | `contentstudio.api.analyticsLinks.create` | `destructive` | Make a public link to the analytics of an account. Anyone who has it can read them without an account, unless you set a password. With expires_at null it never ends. |
| `analyticsLinks.delete` | `contentstudio.api.analyticsLinks.delete` | `destructive` | Delete a public link to analytics. It stops working at once. |
| `analyticsLinks.list` | `contentstudio.api.analyticsLinks.list` | `read` | List the public links to analytics. The addresses are left out, because anyone who has one can open it. |
| `approvalWorkflows.create` | `contentstudio.api.approvalWorkflows.create` | `write` | Create an approval workflow with up to 5 levels. It is used when a post names it or when it becomes the default. A draft with levels nobody is in yet can be saved with is_draft true. |
| `approvalWorkflows.delete` | `contentstudio.api.approvalWorkflows.delete` | `destructive` | Delete an approval workflow. If posts are in review with it, ContentStudio refuses unless force is true. |
| `approvalWorkflows.get` | `contentstudio.api.approvalWorkflows.get` | `read` | Read one approval workflow. |
| `approvalWorkflows.getJob` | `contentstudio.api.approvalWorkflows.getJob` | `read` | Read how far a change to posts in review is, after approvalWorkflows.update or delete gave a cascade_job_id. |
| `approvalWorkflows.list` | `contentstudio.api.approvalWorkflows.list` | `read` | List the approval workflows: who has to approve a post, level by level. |
| `approvalWorkflows.removeDefault` | `contentstudio.api.approvalWorkflows.removeDefault` | `destructive` | Stop using this workflow by default. The workspace then has no default, so new posts can go out without a review. |
| `approvalWorkflows.setDefault` | `contentstudio.api.approvalWorkflows.setDefault` | `destructive` | Use this workflow for the workspace by default. The present default stops being it. |
| `approvalWorkflows.update` | `contentstudio.api.approvalWorkflows.update` | `destructive` | Change an approval workflow, so other people may decide what is published. levels replaces all levels. With confirmed, posts that are in review move to the new levels too. As a draft it reviews nothing. |
| `brand.get` | `contentstudio.api.brand.get` | `read` | Read the brand of the workspace: its style, profile and voice. |
| `brand.update` | `contentstudio.api.brand.update` | `write` | Change the brand that AI uses to write and draw. Fields you leave out stay, but a list you send replaces the old one. |
| `campaigns.create` | `contentstudio.api.campaigns.create` | `write` | Create a campaign, the folder that groups posts. |
| `campaigns.delete` | `contentstudio.api.campaigns.delete` | `destructive` | Delete a campaign for good. Its posts stay, without a campaign. |
| `campaigns.list` | `contentstudio.api.campaigns.list` | `read` | List the campaigns of a workspace. |
| `campaigns.update` | `contentstudio.api.campaigns.update` | `write` | Change the name or color of a campaign. |
| `categories.addSlot` | `contentstudio.api.categories.addSlot` | `write` | Add a weekly time to a category. It is used after the last post that is already scheduled there. Hour 12 AM is midnight, 12 PM is noon. |
| `categories.create` | `contentstudio.api.categories.create` | `write` | Create a content category. Without allowed_member_ids everyone in the workspace sees it. |
| `categories.delete` | `contentstudio.api.categories.delete` | `destructive` | Delete a content category with its weekly times. Posts that are scheduled in it stay scheduled. |
| `categories.deleteSlot` | `contentstudio.api.categories.deleteSlot` | `destructive` | Remove a weekly time from a category. |
| `categories.get` | `contentstudio.api.categories.get` | `read` | Read one content category. |
| `categories.list` | `contentstudio.api.categories.list` | `read` | List the content categories. A category has its own accounts and weekly times. |
| `categories.listSlots` | `contentstudio.api.categories.listSlots` | `read` | List the weekly times of a category. |
| `categories.update` | `contentstudio.api.categories.update` | `destructive` | Change a content category. Fields you leave out stay, but accounts replaces the whole list of accounts that its posts go to. |
| `categories.updateSlot` | `contentstudio.api.categories.updateSlot` | `destructive` | Move a weekly time of a category to another day or hour. New posts of the category go out at the new time. |
| `competitors.compare` | `contentstudio.api.competitors.compare` | `read` | Compare the numbers of the competitors in a report. competitor_report_id comes from competitors.listReports. |
| `competitors.createReport` | `contentstudio.api.competitors.createReport` | `write` | Save a report with up to 5 competitors. Take them from competitors.search. |
| `competitors.deleteReport` | `contentstudio.api.competitors.deleteReport` | `destructive` | Delete a competitor report. |
| `competitors.getFollowerGrowth` | `contentstudio.api.competitors.getFollowerGrowth` | `read` | Compare how the followers of the competitors changed. competitor_report_id comes from competitors.listReports. |
| `competitors.getReport` | `contentstudio.api.competitors.getReport` | `read` | Read which competitors are in a report. |
| `competitors.listReports` | `contentstudio.api.competitors.listReports` | `read` | List the saved competitor reports. |
| `competitors.listTopPosts` | `contentstudio.api.competitors.listTopPosts` | `read` | List the best and the weakest posts of the competitors. competitor_report_id comes from competitors.listReports. |
| `competitors.search` | `contentstudio.api.competitors.search` | `read` | Find a competitor on a network, to add it to a report. |
| `competitors.updateReport` | `contentstudio.api.competitors.updateReport` | `destructive` | Replace a competitor report. A competitor you leave out is removed. |
| `evergreenAutomations.addPosts` | `contentstudio.api.evergreenAutomations.addPosts` | `destructive` | Add posts to an evergreen automation. It publishes them again and again. |
| `evergreenAutomations.create` | `contentstudio.api.evergreenAutomations.create` | `destructive` | Create an automation that publishes a set of posts again and again on a schedule, by itself. With the schedule_type fix it stops at end_time. Otherwise it goes on until evergreenAutomations.setActive or delete stops it. ContentStudio does not say who sees a video that an automation publishes on YouTube or TikTok. |
| `evergreenAutomations.delete` | `contentstudio.api.evergreenAutomations.delete` | `destructive` | Delete an evergreen automation and the posts it has scheduled, for good. evergreenAutomations.setActive only pauses it. |
| `evergreenAutomations.get` | `contentstudio.api.evergreenAutomations.get` | `read` | Read one evergreen automation with its posts. |
| `evergreenAutomations.list` | `contentstudio.api.evergreenAutomations.list` | `read` | List the automations that publish a set of posts again and again. |
| `evergreenAutomations.setActive` | `contentstudio.api.evergreenAutomations.setActive` | `destructive` | Turn an evergreen automation on or off. When it is on, it publishes by itself. |
| `inbox.addComment` | `contentstudio.api.inbox.addComment` | `destructive` | Comment on a published post as the account, or answer a comment with comment_id. A 409 can mean that nobody knows whether it arrived: read the comments before you try again. Everyone who sees the post can see it. |
| `inbox.addNote` | `contentstudio.api.inbox.addNote` | `write` | Add an internal note to a conversation. Only the team sees it. |
| `inbox.addTags` | `contentstudio.api.inbox.addTags` | `write` | Put tags on an inbox item. |
| `inbox.createTag` | `contentstudio.api.inbox.createTag` | `write` | Create a tag for inbox items. |
| `inbox.deleteComment` | `contentstudio.api.inbox.deleteComment` | `destructive` | Delete a comment from the social network. |
| `inbox.deleteReviewReply` | `contentstudio.api.inbox.deleteReviewReply` | `destructive` | Delete the public answer to a review. |
| `inbox.getContact` | `contentstudio.api.inbox.getContact` | `read` | Read the contact details saved for the person behind an inbox item. |
| `inbox.getSummary` | `contentstudio.api.inbox.getSummary` | `read` | Count the items in the inbox, by state. |
| `inbox.hideComment` | `contentstudio.api.inbox.hideComment` | `destructive` | Hide a comment on Facebook or Instagram from other people. |
| `inbox.listComments` | `contentstudio.api.inbox.listComments` | `read` | List the comments people left on a published post. |
| `inbox.listMessages` | `contentstudio.api.inbox.listMessages` | `read` | List the messages of a conversation. conversation_id is the element_id of inbox.search. |
| `inbox.listNotes` | `contentstudio.api.inbox.listNotes` | `read` | List the internal notes on a conversation. |
| `inbox.listTags` | `contentstudio.api.inbox.listTags` | `read` | List the tags for inbox items. |
| `inbox.markRead` | `contentstudio.api.inbox.markRead` | `write` | Mark an inbox item as read. |
| `inbox.removeTag` | `contentstudio.api.inbox.removeTag` | `write` | Take a tag off an inbox item. |
| `inbox.search` | `contentstudio.api.inbox.search` | `read` | Search the social inbox: conversations, posts with comments, and reviews. |
| `inbox.sendMessage` | `contentstudio.api.inbox.sendMessage` | `destructive` | Send a direct message to a person on Facebook or Instagram. A 409 can mean that nobody knows whether it arrived: read the conversation with inbox.listMessages before you try again. |
| `inbox.sendPrivateReply` | `contentstudio.api.inbox.sendPrivateReply` | `destructive` | Answer a Facebook comment with a private message to the person who wrote it. A 409 can mean that nobody knows whether it arrived: look before you try again. |
| `inbox.setReviewReply` | `contentstudio.api.inbox.setReviewReply` | `destructive` | Answer a review in public, or replace the answer that is there. |
| `inbox.showComment` | `contentstudio.api.inbox.showComment` | `destructive` | Show a hidden comment again. |
| `inbox.updateItems` | `contentstudio.api.inbox.updateItems` | `write` | Mark up to 100 inbox items as done or pending, or archive them or bring them back: one of the two in a call. The reply can name items that were not found. |
| `labels.create` | `contentstudio.api.labels.create` | `write` | Create a label. |
| `labels.delete` | `contentstudio.api.labels.delete` | `destructive` | Delete a label for good. |
| `labels.list` | `contentstudio.api.labels.list` | `read` | List the labels of a workspace. |
| `labels.update` | `contentstudio.api.labels.update` | `write` | Change the name or color of a label. |
| `media.addFromUrl` | `contentstudio.api.media.addFromUrl` | `write` | Add an image or video to the content library from a public link. The reply has the media ID for posts. |
| `media.createFolder` | `contentstudio.api.media.createFolder` | `write` | Create a folder in the content library. |
| `media.delete` | `contentstudio.api.media.delete` | `destructive` | Delete an image or video for good. If a post that is not published yet uses it, ContentStudio refuses unless confirmed is true, and then those posts lose it. |
| `media.deleteFolder` | `contentstudio.api.media.deleteFolder` | `destructive` | Delete a folder with every folder and file in it, for good. If it is not empty, ContentStudio refuses and says how much is in it, unless confirmed is true. |
| `media.list` | `contentstudio.api.media.list` | `read` | List the images and videos in the content library. |
| `media.listFolders` | `contentstudio.api.media.listFolders` | `read` | List the folders of the content library. |
| `media.move` | `contentstudio.api.media.move` | `write` | Move media to a folder. null is the top level. Media in the archive comes out of it. |
| `media.renameFolder` | `contentstudio.api.media.renameFolder` | `write` | Rename a folder of the content library. |
| `media.setArchived` | `contentstudio.api.media.setArchived` | `write` | Archive media, or bring it back. Posts that use it keep working. |
| `posts.addComment` | `contentstudio.api.posts.addComment` | `destructive` | Leave a comment or an internal note on a post in ContentStudio, not on the social network. Clients and people with a share link may see a comment, and the people you mention may be told. |
| `posts.create` | `contentstudio.api.posts.create` | `destructive` | Publish a post, or schedule or queue one, on the social accounts you name. With content_category_id it goes to every account of that category too. now publishes at once, for everyone to see, and is refused together with a review. repeat creates more posts by itself. approval or approval_workflow sends it to reviewers first. posts.createDraft saves one without publishing. ContentStudio attaches a workflow after it saves the post, and only warns when that fails. So this reads the workflow first and refuses one that is missing, a draft or without members, and it reports the post with an error when a warning comes back. ContentStudio does not name the defaults for who can see a YouTube or TikTok video, so a post to one of those has to say it in youtube_options.privacy_status or tiktok_options.privacy_level. The plugin looks up the accounts first when it is missing. |
| `posts.createDraft` | `contentstudio.api.posts.createDraft` | `write` | Save a post as a draft. Nothing is published until someone schedules it. |
| `posts.delete` | `contentstudio.api.posts.delete` | `destructive` | Delete a post from ContentStudio. With delete_from_social it also tries to delete it from the social networks, on all accounts where it was published unless you name account_ids. Posts on Instagram and TikTok, Facebook stories, posts in Facebook groups and videos on Google Business Profile can only be deleted on the network itself. The reply has a result for each account, and some can fail while others are gone. |
| `posts.get` | `contentstudio.api.posts.get` | `read` | Read one post with its content, accounts, schedule and status. |
| `posts.list` | `contentstudio.api.posts.list` | `read` | List posts, filtered by status, date, network, account, label or campaign. |
| `posts.listComments` | `contentstudio.api.posts.listComments` | `read` | List the comments and internal notes that the team left on a post in ContentStudio. |
| `posts.listFacebookBackgrounds` | `contentstudio.api.posts.listFacebookBackgrounds` | `read` | List the colored backgrounds for text posts on Facebook. |
| `posts.review` | `contentstudio.api.posts.review` | `destructive` | Approve or reject a post that waits for review. An approved post can go out on its accounts. |
| `posts.update` | `contentstudio.api.posts.update` | `destructive` | Replace a post that is not published yet: its text, accounts, schedule and options. Send the whole post, because what you leave out is removed. posts.get names some of it differently (common.content for content, campaign for campaign_id) and does not show the TikTok and Instagram overrides, collaborators on Facebook, trial reels, or the TikTok cover, organic and commercial settings: ask the person before you replace a post that may have them. now publishes it at once. A repeat that is enabled adds more posts, also if the post repeats already. approval_workflow can also restart or remove a review. ContentStudio attaches a workflow after it saves the post, and only warns when that fails. So this reads the workflow first and refuses one that is missing, a draft or without members, and it reports the post with an error when a warning comes back. ContentStudio does not say that an approved post is reviewed again after a change: send approval or approval_workflow if it has to be. ContentStudio does not name the defaults for who can see a YouTube or TikTok video, so a post to one of those has to say it in youtube_options.privacy_status or tiktok_options.privacy_level. The plugin looks up the accounts first when it is missing. |
| `queue.addSlot` | `contentstudio.api.queue.addSlot` | `destructive` | Add a time to a day of the queue and turn the day on. Posts that wait in the queue of the account get new times, so what goes out when can change. |
| `queue.get` | `contentstudio.api.queue.get` | `read` | Read the weekly queue of an account: the times at which queued posts go out, in the time zone of the workspace. |
| `queue.getOptimalTimes` | `contentstudio.api.queue.getOptimalTimes` | `read` | Find the best times to post from the past results of the accounts. The times are in the time zone of the workspace. |
| `queue.removeSlot` | `contentstudio.api.queue.removeSlot` | `destructive` | Remove a time from a day of the queue. A day without a time is turned off. Posts that wait in the queue of the account get new times, so what goes out when can change. |
| `queue.replace` | `contentstudio.api.queue.replace` | `destructive` | Replace the whole weekly queue of an account. A day you leave out has no times any more. Posts that wait in the queue of the account get new times, so what goes out when can change. |
| `reports.create` | `contentstudio.api.reports.create` | `write` | Make a report as a file. It is not ready at once: read it with reports.get until its status is completed. |
| `reports.delete` | `contentstudio.api.reports.delete` | `destructive` | Delete a report. |
| `reports.get` | `contentstudio.api.reports.get` | `read` | Read one report. export_url is there when its status is completed. |
| `reports.list` | `contentstudio.api.reports.list` | `read` | List the reports that were made. |
| `reports.listOptions` | `contentstudio.api.reports.listOptions` | `read` | List the kinds of report and the sections each can have. ContentStudio leaves out a section it does not know, without an error. |
| `reportSchedules.create` | `contentstudio.api.reportSchedules.create` | `destructive` | Make and email a report every day, week or month, from now on. For a week send day_of_week, 0 is Sunday. For a month send day_of_month. |
| `reportSchedules.delete` | `contentstudio.api.reportSchedules.delete` | `destructive` | Stop a report schedule for good. Reports it made stay. |
| `reportSchedules.get` | `contentstudio.api.reportSchedules.get` | `read` | Read one report schedule. |
| `reportSchedules.list` | `contentstudio.api.reportSchedules.list` | `read` | List the reports that are made and emailed on a schedule. |
| `reportSchedules.runNow` | `contentstudio.api.reportSchedules.runNow` | `destructive` | Make the report of a schedule now and email it to its recipients. The next planned run stays. |
| `reportSchedules.setActive` | `contentstudio.api.reportSchedules.setActive` | `destructive` | Pause a report schedule, or let it email reports again. |
| `rssAutomations.checkFeed` | `contentstudio.api.rssAutomations.checkFeed` | `read` | Check whether an RSS feed can be read, before you use it. |
| `rssAutomations.create` | `contentstudio.api.rssAutomations.create` | `destructive` | Create an automation that posts new items of an RSS feed to the accounts by itself, from now on. With review_content the posts wait for a review first. ContentStudio does not say who sees a video that an automation publishes on YouTube or TikTok. |
| `rssAutomations.delete` | `contentstudio.api.rssAutomations.delete` | `destructive` | Delete an RSS automation and the posts it has scheduled, for good. rssAutomations.setActive only pauses it. |
| `rssAutomations.get` | `contentstudio.api.rssAutomations.get` | `read` | Read one RSS automation. |
| `rssAutomations.list` | `contentstudio.api.rssAutomations.list` | `read` | List the automations that turn new items of an RSS feed into posts. |
| `rssAutomations.listHistory` | `contentstudio.api.rssAutomations.listHistory` | `read` | List what each reading of the feed found. |
| `rssAutomations.listPosts` | `contentstudio.api.rssAutomations.listPosts` | `read` | List the posts an RSS automation made, or the ones it publishes next. |
| `rssAutomations.pullNow` | `contentstudio.api.rssAutomations.pullNow` | `destructive` | Read the feed of an automation now. It can publish new posts at once. Items that were published before are skipped. |
| `rssAutomations.setActive` | `contentstudio.api.rssAutomations.setActive` | `destructive` | Turn an RSS automation on or off. When it is on, it publishes by itself. |
| `rssAutomations.update` | `contentstudio.api.rssAutomations.update` | `destructive` | Change an RSS automation. account_selection is always needed and replaces the accounts. Other fields you leave out stay. |
| `shareLinks.create` | `contentstudio.api.shareLinks.create` | `destructive` | Make a public link to posts or to a calendar. Anyone who has it can see them without an account, unless you set a password. Say whether visitors may comment and approve: with allow_external_approval_actions they can. |
| `shareLinks.delete` | `contentstudio.api.shareLinks.delete` | `destructive` | Delete a public link. It stops working at once, also for people who still have to approve something. |
| `shareLinks.get` | `contentstudio.api.shareLinks.get` | `read` | Read the settings of a public link, without its address. |
| `shareLinks.list` | `contentstudio.api.shareLinks.list` | `read` | List the public links to posts and calendars. The addresses are left out, because anyone who has one can open it: shareLinks.reveal reads one. |
| `shareLinks.reveal` | `contentstudio.api.shareLinks.reveal` | `destructive` | Read a public link with its address. Anyone who has the address can see the posts behind it, unless the link has a password. |
| `shareLinks.sendInvitations` | `contentstudio.api.shareLinks.sendInvitations` | `destructive` | Email people a link with which they can approve the posts, without an account. If you send it to someone again, their earlier link stops working. |
| `shareLinks.update` | `contentstudio.api.shareLinks.update` | `destructive` | Change a public link, or turn it off with is_disabled. Fields you leave out stay. Turning the password off opens the link to anyone who has it. Turning approval_flow off ends the invitations that are out. The posts of a link cannot change. |
| `team.getAccounts` | `contentstudio.api.team.getAccounts` | `read` | List the social accounts a member may use. |
| `team.invite` | `contentstudio.api.team.invite` | `destructive` | Invite a person to the workspace by email. They get the role and rights you send. |
| `team.list` | `contentstudio.api.team.list` | `read` | List the members of a workspace with their role and rights. |
| `team.remove` | `contentstudio.api.team.remove` | `destructive` | Remove a member from the workspace. If they are part of approvals or posts in progress, ContentStudio refuses unless confirmed is true. |
| `team.setAccounts` | `contentstudio.api.team.setAccounts` | `destructive` | Set which social accounts a member may use. Each network you name is replaced by your list, an empty list removes all of it, and networks you leave out stay. Posts the member scheduled still go out. |
| `team.update` | `contentstudio.api.team.update` | `destructive` | Change the role and rights of a member. member_id is the member_id of team.list, not the user ID. |
| `webhookEndpoints.create` | `contentstudio.api.webhookEndpoints.create` | `destructive` | Send events to an address of yours. Content of posts and messages goes to it from then on. ContentStudio sends a test first and refuses the address if it does not answer. The reply shows the signing secret once. Webhooks belong to the owner of the API key. The workspace only pays for the request. |
| `webhookEndpoints.delete` | `contentstudio.api.webhookEndpoints.delete` | `destructive` | Delete a webhook. Events stop at once. |
| `webhookEndpoints.list` | `contentstudio.api.webhookEndpoints.list` | `read` | List the webhooks. Only the host of each address shows, and custom headers are left out, because both can hold a key. Webhooks belong to the owner of the API key. The workspace only pays for the request. |
| `webhookEndpoints.listEventTypes` | `contentstudio.api.webhookEndpoints.listEventTypes` | `read` | List the events a webhook can get. |
| `webhookEndpoints.update` | `contentstudio.api.webhookEndpoints.update` | `destructive` | Change the address or events of a webhook, or turn it off or on. Fields you leave out stay. |
| `workspaces.create` | `contentstudio.api.workspaces.create` | `write` | Create a workspace. It counts against the workspace limit of the plan. |
| `workspaces.delete` | `contentstudio.api.workspaces.delete` | `destructive` | Delete a workspace with its content. ContentStudio schedules the permanent removal. |
| `workspaces.getLimits` | `contentstudio.api.workspaces.getLimits` | `read` | Read the plan limits of a workspace and how much of each is used, API requests and AI credits included. |
| `workspaces.getSettings` | `contentstudio.api.workspaces.getSettings` | `read` | Read the settings of a workspace. |
| `workspaces.list` | `contentstudio.api.workspaces.list` | `read` | List the workspaces of the account. Almost every other operation needs a workspace_id from here. |
| `workspaces.pausePosting` | `contentstudio.api.workspaces.pausePosting` | `destructive` | Stop all publishing in a workspace. Scheduled posts, posts in review with a future time and drafts that wait for approval become drafts on hold. RSS and evergreen automations are locked too, and resuming does not unlock them. |
| `workspaces.resumePosting` | `contentstudio.api.workspaces.resumePosting` | `destructive` | Start publishing again. With resume, posts whose time is still ahead go out as planned, and posts whose time passed stay drafts. With recurring, every held post gets a new time, starting now. With custom, all of them stay drafts. Automations stay locked. |
| `workspaces.setPublishing` | `contentstudio.api.workspaces.setPublishing` | `destructive` | Change the time zone of a workspace, or how all its Instagram posts go out. Posts that are scheduled keep their moment after a new time zone, but the times of queues and categories are read in it, so posts that are queued from then on go out at another moment. |
| `workspaces.update` | `contentstudio.api.workspaces.update` | `write` | Change the name, logo, note, first day of the week or report branding of a workspace. Fields you leave out stay. workspaces.setPublishing changes the time zone and how Instagram posts go out. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 17 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/contentstudio

## License

Apache-2.0
