# @corsair-dev/beehiiv

Manage beehiiv publications, newsletter subscriptions, posts, automations, and audience analytics.

## Install

```bash
pnpm add @corsair-dev/beehiiv
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adNetworkOffers.accept` | `beehiiv.api.adNetworkOffers.accept` | `destructive` | Accept ad offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `adNetworkOffers.list` | `beehiiv.api.adNetworkOffers.list` | `read` | Get ad offers <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `adNetworkOffers.listAdvertisements` | `beehiiv.api.adNetworkOffers.listAdvertisements` | `read` | Get ad offer advertisements <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `adNetworkReports.getAccountSummary` | `beehiiv.api.adNetworkReports.getAccountSummary` | `read` | Get account ad network report summary <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `adNetworkReports.getSummary` | `beehiiv.api.adNetworkReports.getSummary` | `read` | Get ad network report summary <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `adNetworkReports.list` | `beehiiv.api.adNetworkReports.list` | `read` | Get ad network reports <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `advertisementOpportunities.list` | `beehiiv.api.advertisementOpportunities.list` | `read` | Get advertisement opportunities <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `authors.get` | `beehiiv.api.authors.get` | `read` | Retrieve a single author from a publication. |
| `authors.list` | `beehiiv.api.authors.list` | `read` | Retrieve a list of authors available for the publication. |
| `automationJourneys.enroll` | `beehiiv.api.automationJourneys.enroll` | `destructive` | Add subscription to an automation <Badge intent="info" minimal outlined>OAuth Scope: automations:write</Badge>. |
| `automationJourneys.get` | `beehiiv.api.automationJourneys.get` | `read` | Get automation journey <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>. |
| `automationJourneys.list` | `beehiiv.api.automationJourneys.list` | `read` | List automation journeys <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>. |
| `automations.get` | `beehiiv.api.automations.get` | `read` | Get automation <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>. |
| `automations.list` | `beehiiv.api.automations.list` | `read` | List automations <Badge intent="info" minimal outlined>OAuth Scope: automations:read</Badge>. |
| `automations.listEmails` | `beehiiv.api.automations.listEmails` | `read` | List automation emails. |
| `bulkSubscriptions.create` | `beehiiv.api.bulkSubscriptions.create` | `destructive` | Bulk create subscription <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `bulkSubscriptionUpdates.get` | `beehiiv.api.bulkSubscriptionUpdates.get` | `read` | Get subscription update <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `bulkSubscriptionUpdates.list` | `beehiiv.api.bulkSubscriptionUpdates.list` | `read` | List subscription updates <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `bulkSubscriptionUpdates.updateMany` | `beehiiv.api.bulkSubscriptionUpdates.updateMany` | `destructive` | Update subscriptions <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `bulkSubscriptionUpdates.updateStatus` | `beehiiv.api.bulkSubscriptionUpdates.updateStatus` | `destructive` | Update subscriptions' status <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `complimentaryAccess.get` | `beehiiv.api.complimentaryAccess.get` | `read` | Get complimentary access <Badge intent="info" minimal outlined>OAuth Scope: complimentary_access:read</Badge>. |
| `complimentaryAccess.list` | `beehiiv.api.complimentaryAccess.list` | `read` | List complimentary access <Badge intent="info" minimal outlined>OAuth Scope: complimentary_access:read</Badge>. |
| `conditionSets.get` | `beehiiv.api.conditionSets.get` | `read` | Get condition set <Badge intent="info" minimal outlined>OAuth Scope: condition_sets:read</Badge>. |
| `conditionSets.list` | `beehiiv.api.conditionSets.list` | `read` | List condition sets <Badge intent="info" minimal outlined>OAuth Scope: condition_sets:read</Badge>. |
| `contentTags.create` | `beehiiv.api.contentTags.create` | `write` | Create content tag <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `contentTags.delete` | `beehiiv.api.contentTags.delete` | `destructive` | Delete content tag <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `contentTags.list` | `beehiiv.api.contentTags.list` | `read` | List content tags <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `contentTags.update` | `beehiiv.api.contentTags.update` | `write` | Update content tag <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `customFields.create` | `beehiiv.api.customFields.create` | `write` | Create custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:write</Badge>. |
| `customFields.delete` | `beehiiv.api.customFields.delete` | `destructive` | Delete custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:write</Badge>. |
| `customFields.get` | `beehiiv.api.customFields.get` | `read` | Get custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:read</Badge>. |
| `customFields.list` | `beehiiv.api.customFields.list` | `read` | List custom fields <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:read</Badge>. |
| `customFields.update` | `beehiiv.api.customFields.update` | `write` | Update custom field <Badge intent="info" minimal outlined>OAuth Scope: custom_fields:write</Badge>. |
| `dataDeletion.create` | `beehiiv.api.dataDeletion.create` | `destructive` | Create data deletion request <Badge intent="info" minimal outlined>OAuth Scope: data_deletion:write</Badge>. |
| `dataDeletion.get` | `beehiiv.api.dataDeletion.get` | `read` | Get data deletion request <Badge intent="info" minimal outlined>OAuth Scope: data_deletion:read</Badge>. |
| `dataDeletion.list` | `beehiiv.api.dataDeletion.list` | `read` | List data deletion requests <Badge intent="info" minimal outlined>OAuth Scope: data_deletion:read</Badge>. |
| `engagements.list` | `beehiiv.api.engagements.list` | `read` | Get publication engagements <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>. |
| `exports.createSubscriptionExport` | `beehiiv.api.exports.createSubscriptionExport` | `write` | Create subscription export <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `exports.getSubscriptionExport` | `beehiiv.api.exports.getSubscriptionExport` | `read` | Get subscription export <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `exports.listSubscriptionExports` | `beehiiv.api.exports.listSubscriptionExports` | `read` | List subscription exports <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `newsletterLists.create` | `beehiiv.api.newsletterLists.create` | `write` | Create newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `newsletterLists.delete` | `beehiiv.api.newsletterLists.delete` | `destructive` | Delete newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `newsletterLists.get` | `beehiiv.api.newsletterLists.get` | `read` | Get newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>. |
| `newsletterLists.list` | `beehiiv.api.newsletterLists.list` | `read` | List newsletter lists <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>. |
| `newsletterLists.update` | `beehiiv.api.newsletterLists.update` | `write` | Update newsletter list <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `newsletterListSubscriptions.create` | `beehiiv.api.newsletterListSubscriptions.create` | `destructive` | Create newsletter list subscription <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `newsletterListSubscriptions.get` | `beehiiv.api.newsletterListSubscriptions.get` | `read` | Get newsletter list subscription <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>. |
| `newsletterListSubscriptions.getImport` | `beehiiv.api.newsletterListSubscriptions.getImport` | `read` | Get newsletter list subscriber import <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>. |
| `newsletterListSubscriptions.importMany` | `beehiiv.api.newsletterListSubscriptions.importMany` | `destructive` | Create newsletter list subscriber import <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `newsletterListSubscriptions.list` | `beehiiv.api.newsletterListSubscriptions.list` | `read` | List newsletter list subscriptions <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:read</Badge>. |
| `newsletterListSubscriptions.update` | `beehiiv.api.newsletterListSubscriptions.update` | `destructive` | Update newsletter list subscription <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `newsletterListSubscriptions.updateBySubscriptionId` | `beehiiv.api.newsletterListSubscriptions.updateBySubscriptionId` | `destructive` | Update newsletter list subscription by subscription ID <Badge intent="info" minimal outlined>OAuth Scope: newsletter_lists:write</Badge>. |
| `oauthUsers.identify` | `beehiiv.api.oauthUsers.identify` | `read` | Identify user <Badge intent="info" minimal outlined>OAuth Scope: identify:read</Badge>. |
| `paidRecommendationsApplications.accept` | `beehiiv.api.paidRecommendationsApplications.accept` | `destructive` | Accept paid recommendation application <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsApplications.get` | `beehiiv.api.paidRecommendationsApplications.get` | `read` | Get paid recommendation application <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsApplications.list` | `beehiiv.api.paidRecommendationsApplications.list` | `read` | List paid recommendation applications <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsApplications.reject` | `beehiiv.api.paidRecommendationsApplications.reject` | `destructive` | Reject paid recommendation application <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsAutoAcceptSettings.get` | `beehiiv.api.paidRecommendationsAutoAcceptSettings.get` | `read` | Get paid recommendations auto-accept settings <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsAutoAcceptSettings.update` | `beehiiv.api.paidRecommendationsAutoAcceptSettings.update` | `destructive` | Update paid recommendations auto-accept settings <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsInvites.create` | `beehiiv.api.paidRecommendationsInvites.create` | `destructive` | Send a paid recommendations invite <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsInvites.delete` | `beehiiv.api.paidRecommendationsInvites.delete` | `destructive` | Withdraw a paid recommendations invite <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsInvites.list` | `beehiiv.api.paidRecommendationsInvites.list` | `read` | List paid recommendations invites <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsOffers.archive` | `beehiiv.api.paidRecommendationsOffers.archive` | `destructive` | Archive a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsOffers.create` | `beehiiv.api.paidRecommendationsOffers.create` | `destructive` | Create a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsOffers.get` | `beehiiv.api.paidRecommendationsOffers.get` | `read` | Get a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsOffers.list` | `beehiiv.api.paidRecommendationsOffers.list` | `read` | List paid recommendations offers <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsOffers.pause` | `beehiiv.api.paidRecommendationsOffers.pause` | `destructive` | Pause a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsOffers.resume` | `beehiiv.api.paidRecommendationsOffers.resume` | `destructive` | Resume a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsOffers.update` | `beehiiv.api.paidRecommendationsOffers.update` | `destructive` | Update a paid recommendations offer <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsPartnerships.end` | `beehiiv.api.paidRecommendationsPartnerships.end` | `destructive` | End paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsPartnerships.get` | `beehiiv.api.paidRecommendationsPartnerships.get` | `read` | Get paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsPartnerships.list` | `beehiiv.api.paidRecommendationsPartnerships.list` | `read` | List paid recommendation partnerships <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsPartnerships.pause` | `beehiiv.api.paidRecommendationsPartnerships.pause` | `destructive` | Pause paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsPartnerships.resume` | `beehiiv.api.paidRecommendationsPartnerships.resume` | `destructive` | Resume paid recommendation partnership <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `paidRecommendationsReports.get` | `beehiiv.api.paidRecommendationsReports.get` | `read` | Get paid recommendation partner report <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsReports.list` | `beehiiv.api.paidRecommendationsReports.list` | `read` | List paid recommendation partner reports <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `paidRecommendationsWallet.get` | `beehiiv.api.paidRecommendationsWallet.get` | `read` | Get paid recommendations wallet <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `podcasts.get` | `beehiiv.api.podcasts.get` | `read` | Get podcast <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>. |
| `podcasts.getEpisode` | `beehiiv.api.podcasts.getEpisode` | `read` | Get podcast episode <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>. |
| `podcasts.getPrivateFeed` | `beehiiv.api.podcasts.getPrivateFeed` | `destructive` | Get private feed <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>. |
| `podcasts.getPrivateFeedByEmail` | `beehiiv.api.podcasts.getPrivateFeedByEmail` | `destructive` | Get private feed by email <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>. |
| `podcasts.list` | `beehiiv.api.podcasts.list` | `read` | List podcasts <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>. |
| `podcasts.listEpisodes` | `beehiiv.api.podcasts.listEpisodes` | `read` | List podcast episodes <Badge intent="info" minimal outlined>OAuth Scope: podcasts:read</Badge>. |
| `podcasts.sendPrivateFeedEmail` | `beehiiv.api.podcasts.sendPrivateFeedEmail` | `destructive` | Send private feed email <Badge intent="info" minimal outlined>OAuth Scope: podcasts:write</Badge>. |
| `podcasts.sendPrivateFeedEmailByEmail` | `beehiiv.api.podcasts.sendPrivateFeedEmailByEmail` | `destructive` | Send private feed email by email <Badge intent="info" minimal outlined>OAuth Scope: podcasts:write</Badge>. |
| `polls.get` | `beehiiv.api.polls.get` | `read` | Get poll <Badge intent="info" minimal outlined>OAuth Scope: polls:read</Badge>. |
| `polls.list` | `beehiiv.api.polls.list` | `read` | List polls <Badge intent="info" minimal outlined>OAuth Scope: polls:read</Badge>. |
| `polls.listResponses` | `beehiiv.api.polls.listResponses` | `read` | List poll responses <Badge intent="info" minimal outlined>OAuth Scope: polls:read</Badge>. |
| `postContentTags.add` | `beehiiv.api.postContentTags.add` | `write` | Add post content tags <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `postContentTags.remove` | `beehiiv.api.postContentTags.remove` | `destructive` | Remove post content tags <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `posts.create` | `beehiiv.api.posts.create` | `destructive` | Create post <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `posts.delete` | `beehiiv.api.posts.delete` | `destructive` | Delete post <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `posts.get` | `beehiiv.api.posts.get` | `read` | Get post <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `posts.getAggregateStats` | `beehiiv.api.posts.getAggregateStats` | `read` | Get aggregate stats <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `posts.list` | `beehiiv.api.posts.list` | `read` | List posts <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `posts.preview` | `beehiiv.api.posts.preview` | `read` | Generate post preview URL <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `posts.sendTest` | `beehiiv.api.posts.sendTest` | `destructive` | Send test email <Badge intent="info" minimal outlined>OAuth Scope: posts</Badge>. |
| `posts.update` | `beehiiv.api.posts.update` | `destructive` | Update post <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `postTemplates.create` | `beehiiv.api.postTemplates.create` | `write` | Create post template <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `postTemplates.createWorkspace` | `beehiiv.api.postTemplates.createWorkspace` | `write` | Create workspace post template <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `postTemplates.get` | `beehiiv.api.postTemplates.get` | `read` | Get post template <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `postTemplates.getWorkspace` | `beehiiv.api.postTemplates.getWorkspace` | `read` | Get workspace post template <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `postTemplates.list` | `beehiiv.api.postTemplates.list` | `read` | Get post templates <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `postTemplates.listWorkspace` | `beehiiv.api.postTemplates.listWorkspace` | `read` | List workspace post templates <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `postTemplates.update` | `beehiiv.api.postTemplates.update` | `write` | Update post template <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `publicationDuplicates.create` | `beehiiv.api.publicationDuplicates.create` | `destructive` | Create publication duplicate <Badge intent="info" minimal outlined>OAuth Scope: publications:write</Badge>. |
| `publicationDuplicates.get` | `beehiiv.api.publicationDuplicates.get` | `destructive` | Get publication duplicate <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>. |
| `publicationFields.create` | `beehiiv.api.publicationFields.create` | `write` | Create publication field <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:write</Badge>. |
| `publicationFields.get` | `beehiiv.api.publicationFields.get` | `read` | Get publication field <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:read</Badge>. |
| `publicationFields.list` | `beehiiv.api.publicationFields.list` | `read` | List publication fields <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:read</Badge>. |
| `publicationFields.listValues` | `beehiiv.api.publicationFields.listValues` | `read` | List publication field values <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:read</Badge>. |
| `publicationFields.update` | `beehiiv.api.publicationFields.update` | `write` | Update publication field <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:write</Badge>. |
| `publicationFields.updateValues` | `beehiiv.api.publicationFields.updateValues` | `write` | Assign publication field values <Badge intent="info" minimal outlined>OAuth Scope: publication_fields:write</Badge>. |
| `publications.delete` | `beehiiv.api.publications.delete` | `destructive` | Delete publication <Badge intent="info" minimal outlined>OAuth Scope: publications:write</Badge>. |
| `publications.get` | `beehiiv.api.publications.get` | `read` | Get publication <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>. |
| `publications.list` | `beehiiv.api.publications.list` | `read` | List publications <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>. |
| `publications.listTags` | `beehiiv.api.publications.listTags` | `read` | List publication tags <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>. |
| `publications.update` | `beehiiv.api.publications.update` | `destructive` | Update publication <Badge intent="info" minimal outlined>OAuth Scope: publications:write</Badge>. |
| `referralProgram.get` | `beehiiv.api.referralProgram.get` | `read` | Get referral program <Badge intent="info" minimal outlined>OAuth Scope: referral_program:read</Badge>. |
| `reusableBlocks.create` | `beehiiv.api.reusableBlocks.create` | `write` | Create reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `reusableBlocks.delete` | `beehiiv.api.reusableBlocks.delete` | `destructive` | Delete reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `reusableBlocks.get` | `beehiiv.api.reusableBlocks.get` | `read` | Get reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `reusableBlocks.list` | `beehiiv.api.reusableBlocks.list` | `read` | List reusable blocks <Badge intent="info" minimal outlined>OAuth Scope: posts:read</Badge>. |
| `reusableBlocks.publish` | `beehiiv.api.reusableBlocks.publish` | `destructive` | Publish reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `reusableBlocks.update` | `beehiiv.api.reusableBlocks.update` | `write` | Update reusable block <Badge intent="info" minimal outlined>OAuth Scope: posts:write</Badge>. |
| `segments.create` | `beehiiv.api.segments.create` | `write` | Create a new segment.<br><br> **Manual segments** — Use `subscriptions` or `emails` input to create a segment from an explicit list of subscription IDs or email addresses. |
| `segments.delete` | `beehiiv.api.segments.delete` | `destructive` | Delete segment <Badge intent="info" minimal outlined>OAuth Scope: segments:write</Badge>. |
| `segments.get` | `beehiiv.api.segments.get` | `read` | Get segment <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>. |
| `segments.getExpandedResults` | `beehiiv.api.segments.getExpandedResults` | `read` | List segment subscriber IDs <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>. |
| `segments.list` | `beehiiv.api.segments.list` | `read` | List segments <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>. |
| `segments.listMembers` | `beehiiv.api.segments.listMembers` | `read` | List segment subscribers <Badge intent="info" minimal outlined>OAuth Scope: segments:read</Badge>. |
| `segments.recalculate` | `beehiiv.api.segments.recalculate` | `write` | Recalculate segment <Badge intent="info" minimal outlined>OAuth Scope: segments:write</Badge>. |
| `subscriptions.create` | `beehiiv.api.subscriptions.create` | `destructive` | Create subscription <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `subscriptions.delete` | `beehiiv.api.subscriptions.delete` | `destructive` | Delete subscription <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `subscriptions.getByEmail` | `beehiiv.api.subscriptions.getByEmail` | `read` | Get subscription by email <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `subscriptions.getById` | `beehiiv.api.subscriptions.getById` | `read` | Get subscription by ID <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `subscriptions.list` | `beehiiv.api.subscriptions.list` | `read` | List subscriptions <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:read</Badge>. |
| `subscriptions.update` | `beehiiv.api.subscriptions.update` | `write` | Update subscription by ID <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `subscriptions.updateByEmail` | `beehiiv.api.subscriptions.updateByEmail` | `write` | Update subscription by email <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `subscriptionTags.add` | `beehiiv.api.subscriptionTags.add` | `write` | Add subscription tag <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `subscriptionTags.remove` | `beehiiv.api.subscriptionTags.remove` | `destructive` | Remove subscription tag <Badge intent="info" minimal outlined>OAuth Scope: subscriptions:write</Badge>. |
| `tiers.create` | `beehiiv.api.tiers.create` | `write` | Create a tier <Badge intent="info" minimal outlined>OAuth Scope: tiers:write</Badge>. |
| `tiers.get` | `beehiiv.api.tiers.get` | `read` | Get tier <Badge intent="info" minimal outlined>OAuth Scope: tiers:read</Badge>. |
| `tiers.list` | `beehiiv.api.tiers.list` | `read` | List tiers <Badge intent="info" minimal outlined>OAuth Scope: tiers:read</Badge>. |
| `tiers.update` | `beehiiv.api.tiers.update` | `destructive` | Update a tier <Badge intent="info" minimal outlined>OAuth Scope: tiers:write</Badge>. |
| `webhooks.create` | `beehiiv.api.webhooks.create` | `write` | Create a webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:write</Badge>. |
| `webhooks.delete` | `beehiiv.api.webhooks.delete` | `destructive` | Delete a webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:write</Badge>. |
| `webhooks.get` | `beehiiv.api.webhooks.get` | `read` | Get webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:read</Badge>. |
| `webhooks.list` | `beehiiv.api.webhooks.list` | `read` | List webhooks <Badge intent="info" minimal outlined>OAuth Scope: webhooks:read</Badge>. |
| `webhooks.update` | `beehiiv.api.webhooks.update` | `write` | Update webhook <Badge intent="info" minimal outlined>OAuth Scope: webhooks:write</Badge>. |
| `workspaces.getPermissions` | `beehiiv.api.workspaces.getPermissions` | `read` | Get workspace permissions <Badge intent="info" minimal outlined>OAuth Scope: identify:read</Badge>. |
| `workspaces.identify` | `beehiiv.api.workspaces.identify` | `read` | Identify workspace <Badge intent="info" minimal outlined>OAuth Scope: identify:read</Badge>. |
| `workspaces.listPublicationsBySubscriptionEmail` | `beehiiv.api.workspaces.listPublicationsBySubscriptionEmail` | `read` | Get publications by subscription email <Badge intent="info" minimal outlined>OAuth Scope: publications:read</Badge>. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 26 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/beehiiv

## License

Apache-2.0
