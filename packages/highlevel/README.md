# @corsair-dev/highlevel

Manage HighLevel CRM contacts, opportunities, conversations, calendars, and business operations.

## Install

```bash
pnpm add @corsair-dev/highlevel
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adManager.adPublishingFacebookAdAccounts.delete` | `highlevel.api.adManager.adPublishingFacebookAdAccounts.delete` | `destructive` | Delete ad account (DELETE /ad-publishing/facebook/ad-accounts/{adAccountId}). |
| `adManager.adPublishingFacebookAdAccounts.get` | `highlevel.api.adManager.adPublishingFacebookAdAccounts.get` | `read` | Get ad accounts (GET /ad-publishing/facebook/ad-accounts). |
| `adManager.adPublishingFacebookAdAccounts.getByAdAccountId` | `highlevel.api.adManager.adPublishingFacebookAdAccounts.getByAdAccountId` | `read` | Get ad account details. |
| `adManager.adPublishingFacebookAds.delete` | `highlevel.api.adManager.adPublishingFacebookAds.delete` | `destructive` | Delete ad (DELETE /ad-publishing/facebook/ads/{adId}). |
| `adManager.adPublishingFacebookAds.duplicate` | `highlevel.api.adManager.adPublishingFacebookAds.duplicate` | `write` | Duplicate ad (POST /ad-publishing/facebook/ads/{adId}/duplicate). |
| `adManager.adPublishingFacebookAds.update` | `highlevel.api.adManager.adPublishingFacebookAds.update` | `write` | Upsert ad (PUT /ad-publishing/facebook/ads-v2). |
| `adManager.adPublishingFacebookAdsets.duplicate` | `highlevel.api.adManager.adPublishingFacebookAdsets.duplicate` | `write` | Duplicate ad set (POST /ad-publishing/facebook/adsets/{adsetId}/duplicate). |
| `adManager.adPublishingFacebookAdsets.update` | `highlevel.api.adManager.adPublishingFacebookAdsets.update` | `write` | Upsert adset (PUT /ad-publishing/facebook/adsets). |
| `adManager.adPublishingFacebookAdsetsPause.create` | `highlevel.api.adManager.adPublishingFacebookAdsetsPause.create` | `write` | Pause ad set (POST /ad-publishing/facebook/adsets/{adsetId}/pause). |
| `adManager.adPublishingFacebookAdsetsResume.create` | `highlevel.api.adManager.adPublishingFacebookAdsetsResume.create` | `destructive` | Resume ad set (POST /ad-publishing/facebook/adsets/{adsetId}/resume). |
| `adManager.adPublishingFacebookAdsPause.create` | `highlevel.api.adManager.adPublishingFacebookAdsPause.create` | `write` | Pause ad (POST /ad-publishing/facebook/ads/{adId}/pause). |
| `adManager.adPublishingFacebookAdsResume.create` | `highlevel.api.adManager.adPublishingFacebookAdsResume.create` | `destructive` | Resume ad (POST /ad-publishing/facebook/ads/{adId}/resume). |
| `adManager.adPublishingFacebookCampaign.get` | `highlevel.api.adManager.adPublishingFacebookCampaign.get` | `read` | Get campaign with linked entities. |
| `adManager.adPublishingFacebookCampaigns.delete` | `highlevel.api.adManager.adPublishingFacebookCampaigns.delete` | `destructive` | Delete campaign (DELETE /ad-publishing/facebook/campaigns/{campaignId}). |
| `adManager.adPublishingFacebookCampaigns.duplicate` | `highlevel.api.adManager.adPublishingFacebookCampaigns.duplicate` | `write` | Duplicate campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/duplicate). |
| `adManager.adPublishingFacebookCampaigns.publish` | `highlevel.api.adManager.adPublishingFacebookCampaigns.publish` | `destructive` | Publish campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/publish). |
| `adManager.adPublishingFacebookCampaigns.update` | `highlevel.api.adManager.adPublishingFacebookCampaigns.update` | `write` | Upsert campaign (PUT /ad-publishing/facebook/campaigns). |
| `adManager.adPublishingFacebookCampaignsPause.create` | `highlevel.api.adManager.adPublishingFacebookCampaignsPause.create` | `write` | Pause campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/pause). |
| `adManager.adPublishingFacebookCampaignsResume.create` | `highlevel.api.adManager.adPublishingFacebookCampaignsResume.create` | `destructive` | Resume campaign (POST /ad-publishing/facebook/campaigns/{campaignId}/resume). |
| `adManager.adPublishingFacebookConversationForms.create` | `highlevel.api.adManager.adPublishingFacebookConversationForms.create` | `write` | Create conversation form. |
| `adManager.adPublishingFacebookConversationForms.get` | `highlevel.api.adManager.adPublishingFacebookConversationForms.get` | `read` | Get conversation forms. |
| `adManager.adPublishingFacebookCustomAudience.get` | `highlevel.api.adManager.adPublishingFacebookCustomAudience.get` | `read` | Get custom audiences. |
| `adManager.adPublishingFacebookCustomAudience.update` | `highlevel.api.adManager.adPublishingFacebookCustomAudience.update` | `write` | Update custom audience. |
| `adManager.adPublishingFacebookCustomAudienceMember.update` | `highlevel.api.adManager.adPublishingFacebookCustomAudienceMember.update` | `write` | Add custom audience member. |
| `adManager.adPublishingFacebookCustomAudienceMemberBatch.update` | `highlevel.api.adManager.adPublishingFacebookCustomAudienceMemberBatch.update` | `write` | Batch update audience members. |
| `adManager.adPublishingFacebookEntity.get` | `highlevel.api.adManager.adPublishingFacebookEntity.get` | `read` | Get entities (GET /ad-publishing/facebook/entity). |
| `adManager.adPublishingFacebookIntegration.create` | `highlevel.api.adManager.adPublishingFacebookIntegration.create` | `write` | Create Facebook integration. |
| `adManager.adPublishingFacebookIntegration.deleteMany` | `highlevel.api.adManager.adPublishingFacebookIntegration.deleteMany` | `destructive` | Delete Facebook integration. |
| `adManager.adPublishingFacebookIntegration.get` | `highlevel.api.adManager.adPublishingFacebookIntegration.get` | `read` | Get Facebook integration. |
| `adManager.adPublishingFacebookLeadForm.get` | `highlevel.api.adManager.adPublishingFacebookLeadForm.get` | `read` | Get lead form by ID. |
| `adManager.adPublishingFacebookMe.get` | `highlevel.api.adManager.adPublishingFacebookMe.get` | `read` | Get current Facebook user. |
| `adManager.adPublishingFacebookPage.delete` | `highlevel.api.adManager.adPublishingFacebookPage.delete` | `destructive` | Delete page connection. |
| `adManager.adPublishingFacebookPageDefault.update` | `highlevel.api.adManager.adPublishingFacebookPageDefault.update` | `write` | Set default page (PUT /ad-publishing/facebook/page/default). |
| `adManager.adPublishingFacebookPageForms.create` | `highlevel.api.adManager.adPublishingFacebookPageForms.create` | `write` | Create page lead form. |
| `adManager.adPublishingFacebookPageForms.get` | `highlevel.api.adManager.adPublishingFacebookPageForms.get` | `read` | Get page lead forms. |
| `adManager.adPublishingFacebookPageInstagram.get` | `highlevel.api.adManager.adPublishingFacebookPageInstagram.get` | `read` | Get Instagram accounts for page. |
| `adManager.adPublishingFacebookPages.get` | `highlevel.api.adManager.adPublishingFacebookPages.get` | `read` | Get Facebook pages (GET /ad-publishing/facebook/pages). |
| `adManager.adPublishingFacebookPixels.get` | `highlevel.api.adManager.adPublishingFacebookPixels.get` | `read` | Get conversion pixels. |
| `adManager.adPublishingFacebookPixels.update` | `highlevel.api.adManager.adPublishingFacebookPixels.update` | `write` | Upsert conversion pixel. |
| `adManager.adPublishingFacebookReporting.get` | `highlevel.api.adManager.adPublishingFacebookReporting.get` | `read` | Get reporting data (GET /ad-publishing/facebook/reporting). |
| `adManager.adPublishingFacebookReportingCampaign.get` | `highlevel.api.adManager.adPublishingFacebookReportingCampaign.get` | `read` | Get campaign reporting. |
| `adManager.adPublishingFacebookReportingList.list` | `highlevel.api.adManager.adPublishingFacebookReportingList.list` | `read` | Get reporting list (GET /ad-publishing/facebook/reporting/list). |
| `adManager.adPublishingFacebookTargeting.search` | `highlevel.api.adManager.adPublishingFacebookTargeting.search` | `read` | Search targeting options. |
| `adManager.adPublishingGoogleAdAccounts.delete` | `highlevel.api.adManager.adPublishingGoogleAdAccounts.delete` | `destructive` | Delete ad account (DELETE /ad-publishing/google/ad-accounts/{adAccountId}). |
| `adManager.adPublishingGoogleAdAccounts.get` | `highlevel.api.adManager.adPublishingGoogleAdAccounts.get` | `read` | Get Google ad accounts. |
| `adManager.adPublishingGoogleAdAccounts.getByAdAccountId` | `highlevel.api.adManager.adPublishingGoogleAdAccounts.getByAdAccountId` | `read` | Get ad account details. |
| `adManager.adPublishingGoogleAds.get` | `highlevel.api.adManager.adPublishingGoogleAds.get` | `read` | Get Google campaign by ID. |
| `adManager.adPublishingGoogleAds.publish` | `highlevel.api.adManager.adPublishingGoogleAds.publish` | `destructive` | Publish ad (POST /ad-publishing/google/ads/{adId}/publish). |
| `adManager.adPublishingGoogleAds.update` | `highlevel.api.adManager.adPublishingGoogleAds.update` | `write` | Upsert Google campaign. |
| `adManager.adPublishingGoogleAssets.create` | `highlevel.api.adManager.adPublishingGoogleAssets.create` | `write` | Upsert assets (POST /ad-publishing/google/assets). |
| `adManager.adPublishingGoogleAssets.get` | `highlevel.api.adManager.adPublishingGoogleAssets.get` | `read` | Get assets (GET /ad-publishing/google/assets). |
| `adManager.adPublishingGoogleAudiences.get` | `highlevel.api.adManager.adPublishingGoogleAudiences.get` | `read` | Get audiences (GET /ad-publishing/google/audiences). |
| `adManager.adPublishingGoogleAudiences.getByAudienceId` | `highlevel.api.adManager.adPublishingGoogleAudiences.getByAudienceId` | `read` | Get audience by ID (GET /ad-publishing/google/audiences/{audienceId}). |
| `adManager.adPublishingGoogleAudiences.update` | `highlevel.api.adManager.adPublishingGoogleAudiences.update` | `write` | Upsert audience (PUT /ad-publishing/google/audiences). |
| `adManager.adPublishingGoogleConversionGoals.get` | `highlevel.api.adManager.adPublishingGoogleConversionGoals.get` | `read` | Get conversion goals. |
| `adManager.adPublishingGoogleConversions.delete` | `highlevel.api.adManager.adPublishingGoogleConversions.delete` | `destructive` | Delete conversion (DELETE /ad-publishing/google/conversions/{conversionId}). |
| `adManager.adPublishingGoogleConversions.get` | `highlevel.api.adManager.adPublishingGoogleConversions.get` | `read` | Get conversions (GET /ad-publishing/google/conversions). |
| `adManager.adPublishingGoogleConversions.getByConversionId` | `highlevel.api.adManager.adPublishingGoogleConversions.getByConversionId` | `read` | Get conversion by ID. |
| `adManager.adPublishingGoogleConversions.update` | `highlevel.api.adManager.adPublishingGoogleConversions.update` | `write` | Upsert conversion (PUT /ad-publishing/google/conversions). |
| `adManager.adPublishingGoogleEntity.get` | `highlevel.api.adManager.adPublishingGoogleEntity.get` | `read` | Get entities (GET /ad-publishing/google/entity). |
| `adManager.adPublishingGoogleIntegration.create` | `highlevel.api.adManager.adPublishingGoogleIntegration.create` | `write` | Create Google integration. |
| `adManager.adPublishingGoogleIntegration.get` | `highlevel.api.adManager.adPublishingGoogleIntegration.get` | `read` | Get Google integration. |
| `adManager.adPublishingGoogleKeywordIdeas.create` | `highlevel.api.adManager.adPublishingGoogleKeywordIdeas.create` | `read` | Get keyword ideas (POST /ad-publishing/google/keyword-ideas). |
| `adManager.adPublishingGoogleMe.get` | `highlevel.api.adManager.adPublishingGoogleMe.get` | `read` | Get current Google user. |
| `adManager.adPublishingGoogleReporting.get` | `highlevel.api.adManager.adPublishingGoogleReporting.get` | `read` | Get reporting data (GET /ad-publishing/google/reporting). |
| `adManager.adPublishingGoogleReportingCampaign.get` | `highlevel.api.adManager.adPublishingGoogleReportingCampaign.get` | `read` | Get campaign reporting. |
| `adManager.adPublishingGoogleReportingList.list` | `highlevel.api.adManager.adPublishingGoogleReportingList.list` | `read` | Get reporting list (GET /ad-publishing/google/reporting/list). |
| `adManager.adPublishingGoogleSegments.delete` | `highlevel.api.adManager.adPublishingGoogleSegments.delete` | `destructive` | Delete segment (DELETE /ad-publishing/google/segments/{segmentId}). |
| `adManager.adPublishingGoogleSegments.get` | `highlevel.api.adManager.adPublishingGoogleSegments.get` | `read` | Get segments (GET /ad-publishing/google/segments). |
| `adManager.adPublishingGoogleSegments.getBySegmentId` | `highlevel.api.adManager.adPublishingGoogleSegments.getBySegmentId` | `read` | Get segment by ID (GET /ad-publishing/google/segments/{segmentId}). |
| `adManager.adPublishingGoogleSegments.update` | `highlevel.api.adManager.adPublishingGoogleSegments.update` | `write` | Upsert segment (PUT /ad-publishing/google/segments). |
| `adManager.adPublishingGoogleSegmentsOfflineUserListJob.create` | `highlevel.api.adManager.adPublishingGoogleSegmentsOfflineUserListJob.create` | `write` | Create offline user list job. |
| `adManager.adPublishingGoogleTargeting.search` | `highlevel.api.adManager.adPublishingGoogleTargeting.search` | `read` | Search targeting options. |
| `adManager.adPublishingGoogleTargetInterests.get` | `highlevel.api.adManager.adPublishingGoogleTargetInterests.get` | `read` | Get target interests. |
| `adManager.adPublishingLinkedinAdAccount.delete` | `highlevel.api.adManager.adPublishingLinkedinAdAccount.delete` | `destructive` | Delete ad account (DELETE /ad-publishing/linkedin/ad-account). |
| `adManager.adPublishingLinkedinAdAccount.get` | `highlevel.api.adManager.adPublishingLinkedinAdAccount.get` | `read` | Get ad account details. |
| `adManager.adPublishingLinkedinAdAccounts.get` | `highlevel.api.adManager.adPublishingLinkedinAdAccounts.get` | `read` | Get LinkedIn ad accounts. |
| `adManager.adPublishingLinkedinAds.get` | `highlevel.api.adManager.adPublishingLinkedinAds.get` | `read` | Get ad campaign group. |
| `adManager.adPublishingLinkedinAds.publish` | `highlevel.api.adManager.adPublishingLinkedinAds.publish` | `destructive` | Publish ad campaign group. |
| `adManager.adPublishingLinkedinAds.update` | `highlevel.api.adManager.adPublishingLinkedinAds.update` | `write` | Upsert ad campaign group. |
| `adManager.adPublishingLinkedinForm.create` | `highlevel.api.adManager.adPublishingLinkedinForm.create` | `write` | Create lead form (POST /ad-publishing/linkedin/{accountId}/form). |
| `adManager.adPublishingLinkedinForms.get` | `highlevel.api.adManager.adPublishingLinkedinForms.get` | `read` | Get lead forms (GET /ad-publishing/linkedin/{accountId}/forms). |
| `adManager.adPublishingLinkedinIntegration.create` | `highlevel.api.adManager.adPublishingLinkedinIntegration.create` | `write` | Create LinkedIn integration. |
| `adManager.adPublishingLinkedinIntegration.get` | `highlevel.api.adManager.adPublishingLinkedinIntegration.get` | `read` | Get LinkedIn integration. |
| `adManager.adPublishingLinkedinMe.get` | `highlevel.api.adManager.adPublishingLinkedinMe.get` | `read` | Get current LinkedIn user. |
| `adManager.adPublishingLinkedinReporting.get` | `highlevel.api.adManager.adPublishingLinkedinReporting.get` | `read` | Get ad analytics (GET /ad-publishing/linkedin/reporting). |
| `adManager.adPublishingLinkedinReportingCampaignGroup.get` | `highlevel.api.adManager.adPublishingLinkedinReportingCampaignGroup.get` | `read` | Get campaign group reporting. |
| `adManager.adPublishingLinkedinReportingList.list` | `highlevel.api.adManager.adPublishingLinkedinReportingList.list` | `read` | Get reporting list (GET /ad-publishing/linkedin/reporting/list). |
| `adManager.adPublishingLinkedinStatus.update` | `highlevel.api.adManager.adPublishingLinkedinStatus.update` | `write` | Update ad status (PATCH /ad-publishing/linkedin/{adId}/status). |
| `adManager.adPublishingLinkedinTargeting.search` | `highlevel.api.adManager.adPublishingLinkedinTargeting.search` | `read` | Search targeting options. |
| `affiliateManager.affiliates.get` | `highlevel.api.affiliateManager.affiliates.get` | `read` | Get Affiliate (GET /affiliate-manager/{locationId}/affiliates/{affiliateId}). |
| `affiliateManager.affiliates.list` | `highlevel.api.affiliateManager.affiliates.list` | `read` | List Affiliates (GET /affiliate-manager/{locationId}/affiliates). |
| `affiliateManager.commissions.list` | `highlevel.api.affiliateManager.commissions.list` | `read` | List Commissions (GET /affiliate-manager/{locationId}/commissions). |
| `affiliateManager.payouts.list` | `highlevel.api.affiliateManager.payouts.list` | `read` | List Payouts (GET /affiliate-manager/{locationId}/payouts). |
| `agentStudio.agent.create` | `highlevel.api.agentStudio.agent.create` | `write` | Create Agent (POST /agent-studio/agent). |
| `agentStudio.agent.delete` | `highlevel.api.agentStudio.agent.delete` | `destructive` | Delete Agent (DELETE /agent-studio/agent/{agentId}). |
| `agentStudio.agent.get` | `highlevel.api.agentStudio.agent.get` | `read` | Get Agent (GET /agent-studio/agent/{agentId}). |
| `agentStudio.agent.list` | `highlevel.api.agentStudio.agent.list` | `read` | List Agents (GET /agent-studio/agent). |
| `agentStudio.agent.update` | `highlevel.api.agentStudio.agent.update` | `write` | Update Agent Metadata. |
| `agentStudio.agentExecute.create` | `highlevel.api.agentStudio.agentExecute.create` | `write` | Execute Agent (POST /agent-studio/agent/{agentId}/execute). |
| `agentStudio.agentVersions.publish` | `highlevel.api.agentStudio.agentVersions.publish` | `write` | Promote to Production. |
| `agentStudio.agentVersions.update` | `highlevel.api.agentStudio.agentVersions.update` | `write` | Update Agent (PATCH /agent-studio/agent/versions/{versionId}). |
| `associations.create` | `highlevel.api.associations.create` | `write` | Create Association (POST /associations/). |
| `associations.delete` | `highlevel.api.associations.delete` | `destructive` | Delete Association (DELETE /associations/{associationId}). |
| `associations.get` | `highlevel.api.associations.get` | `read` | Get association by ID. |
| `associations.key.get` | `highlevel.api.associations.key.get` | `read` | Get association key by key name. |
| `associations.list` | `highlevel.api.associations.list` | `read` | Get all associations for a sub-account / location. |
| `associations.objectKey.get` | `highlevel.api.associations.objectKey.get` | `read` | Get association by object keys. |
| `associations.relations.create` | `highlevel.api.associations.relations.create` | `write` | Create Relation for you associated entities. |
| `associations.relations.delete` | `highlevel.api.associations.relations.delete` | `destructive` | Delete Relation (DELETE /associations/relations/{relationId}). |
| `associations.relations.get` | `highlevel.api.associations.relations.get` | `read` | Get all relations By record Id. |
| `associations.update` | `highlevel.api.associations.update` | `write` | Update Association By Id. |
| `blogs.authors.list` | `highlevel.api.blogs.authors.list` | `read` | Get all blog authors. |
| `blogs.categories.list` | `highlevel.api.blogs.categories.list` | `read` | Get all blog categories. |
| `blogs.posts.create` | `highlevel.api.blogs.posts.create` | `write` | Create Blog Post (POST /blogs/posts). |
| `blogs.posts.update` | `highlevel.api.blogs.posts.update` | `write` | Update Blog Post (PUT /blogs/posts/{postId}). |
| `blogs.postsAll.get` | `highlevel.api.blogs.postsAll.get` | `read` | Get Blog posts by Blog ID. |
| `blogs.postsUrlSlugExists.get` | `highlevel.api.blogs.postsUrlSlugExists.get` | `read` | Check url slug (GET /blogs/posts/url-slug-exists). |
| `blogs.siteAll.get` | `highlevel.api.blogs.siteAll.get` | `read` | Get Blogs by Location ID. |
| `brandBoards.create` | `highlevel.api.brandBoards.create` | `write` | Create a new brand board. |
| `brandBoards.delete` | `highlevel.api.brandBoards.delete` | `destructive` | Delete a Brand Board. |
| `brandBoards.getById` | `highlevel.api.brandBoards.getById` | `read` | Get Brand Board (GET /brand-boards/{locationId}/{id}). |
| `brandBoards.getByLocationId` | `highlevel.api.brandBoards.getByLocationId` | `read` | Get Brand Boards (GET /brand-boards/{locationId}). |
| `brandBoards.update` | `highlevel.api.brandBoards.update` | `write` | Update a Brand Board. |
| `businesses.create` | `highlevel.api.businesses.create` | `write` | Create Business (POST /businesses/). |
| `businesses.delete` | `highlevel.api.businesses.delete` | `destructive` | Delete Business (DELETE /businesses/{businessId}). |
| `businesses.get` | `highlevel.api.businesses.get` | `read` | Get Business (GET /businesses/{businessId}). |
| `businesses.list` | `highlevel.api.businesses.list` | `read` | Get Businesses by Location. |
| `businesses.update` | `highlevel.api.businesses.update` | `write` | Update Business (PUT /businesses/{businessId}). |
| `calendars.appointmentsNotes.create` | `highlevel.api.calendars.appointmentsNotes.create` | `write` | Create Note (POST /calendars/appointments/{appointmentId}/notes). |
| `calendars.appointmentsNotes.delete` | `highlevel.api.calendars.appointmentsNotes.delete` | `destructive` | Delete Note (DELETE /calendars/appointments/{appointmentId}/notes/{noteId}). |
| `calendars.appointmentsNotes.get` | `highlevel.api.calendars.appointmentsNotes.get` | `read` | Get Notes (GET /calendars/appointments/{appointmentId}/notes). |
| `calendars.appointmentsNotes.update` | `highlevel.api.calendars.appointmentsNotes.update` | `write` | Update Note (PUT /calendars/appointments/{appointmentId}/notes/{noteId}). |
| `calendars.blockedSlots.get` | `highlevel.api.calendars.blockedSlots.get` | `read` | Get Blocked Slots (GET /calendars/blocked-slots). |
| `calendars.create` | `highlevel.api.calendars.create` | `write` | Create Calendar (POST /calendars/). |
| `calendars.delete` | `highlevel.api.calendars.delete` | `destructive` | Delete Calendar (DELETE /calendars/{calendarId}). |
| `calendars.events.delete` | `highlevel.api.calendars.events.delete` | `destructive` | Delete Event (DELETE /calendars/events/{eventId}). |
| `calendars.events.get` | `highlevel.api.calendars.events.get` | `read` | Get Calendar Events. |
| `calendars.eventsAppointments.create` | `highlevel.api.calendars.eventsAppointments.create` | `write` | Create appointment (POST /calendars/events/appointments). |
| `calendars.eventsAppointments.get` | `highlevel.api.calendars.eventsAppointments.get` | `read` | Get Appointment (GET /calendars/events/appointments/{eventId}). |
| `calendars.eventsAppointments.update` | `highlevel.api.calendars.eventsAppointments.update` | `write` | Update Appointment (PUT /calendars/events/appointments/{eventId}). |
| `calendars.eventsBlockSlots.create` | `highlevel.api.calendars.eventsBlockSlots.create` | `write` | Create Block Slot (POST /calendars/events/block-slots). |
| `calendars.eventsBlockSlots.update` | `highlevel.api.calendars.eventsBlockSlots.update` | `write` | Update Block Slot (PUT /calendars/events/block-slots/{eventId}). |
| `calendars.freeSlots.get` | `highlevel.api.calendars.freeSlots.get` | `read` | Get Free Slots (GET /calendars/{calendarId}/free-slots). |
| `calendars.get` | `highlevel.api.calendars.get` | `read` | Get Calendar (GET /calendars/{calendarId}). |
| `calendars.groups.create` | `highlevel.api.calendars.groups.create` | `write` | Create Calendar Group. |
| `calendars.groups.delete` | `highlevel.api.calendars.groups.delete` | `destructive` | Delete Group (DELETE /calendars/groups/{groupId}). |
| `calendars.groups.get` | `highlevel.api.calendars.groups.get` | `read` | Get Groups (GET /calendars/groups). |
| `calendars.groups.update` | `highlevel.api.calendars.groups.update` | `write` | Update Group (PUT /calendars/groups/{groupId}). |
| `calendars.groupsStatus.update` | `highlevel.api.calendars.groupsStatus.update` | `write` | Disable Group (PUT /calendars/groups/{groupId}/status). |
| `calendars.groupsValidateSlug.create` | `highlevel.api.calendars.groupsValidateSlug.create` | `write` | Validate group slug. |
| `calendars.list` | `highlevel.api.calendars.list` | `read` | Get Calendars (GET /calendars/). |
| `calendars.notifications.create` | `highlevel.api.calendars.notifications.create` | `write` | Create notification. |
| `calendars.notifications.delete` | `highlevel.api.calendars.notifications.delete` | `destructive` | Delete Notification. |
| `calendars.notifications.getByCalendarId` | `highlevel.api.calendars.notifications.getByCalendarId` | `read` | Get notifications (GET /calendars/{calendarId}/notifications). |
| `calendars.notifications.getByNotificationId` | `highlevel.api.calendars.notifications.getByNotificationId` | `read` | Get notification (GET /calendars/{calendarId}/notifications/{notificationId}). |
| `calendars.notifications.update` | `highlevel.api.calendars.notifications.update` | `write` | Update notification. |
| `calendars.resources.create` | `highlevel.api.calendars.resources.create` | `write` | Create Calendar Resource. |
| `calendars.resources.delete` | `highlevel.api.calendars.resources.delete` | `destructive` | Delete Calendar Resource. |
| `calendars.resources.getById` | `highlevel.api.calendars.resources.getById` | `read` | Get Calendar Resource. |
| `calendars.resources.getByResourceType` | `highlevel.api.calendars.resources.getByResourceType` | `read` | List Calendar Resources. |
| `calendars.resources.update` | `highlevel.api.calendars.resources.update` | `write` | Update Calendar Resource. |
| `calendars.schedules.create` | `highlevel.api.calendars.schedules.create` | `write` | Create user availability schedule. |
| `calendars.schedules.delete` | `highlevel.api.calendars.schedules.delete` | `destructive` | Delete user availability schedule. |
| `calendars.schedules.get` | `highlevel.api.calendars.schedules.get` | `read` | Get user availability schedule. |
| `calendars.schedules.search` | `highlevel.api.calendars.schedules.search` | `read` | List user availability schedule. |
| `calendars.schedules.update` | `highlevel.api.calendars.schedules.update` | `write` | Update user availability schedule. |
| `calendars.schedulesAssociations.delete` | `highlevel.api.calendars.schedulesAssociations.delete` | `destructive` | Remove user availability schedule from a calendar. |
| `calendars.schedulesAssociations.update` | `highlevel.api.calendars.schedulesAssociations.update` | `write` | Apply user availability schedule to a calendar. |
| `calendars.update` | `highlevel.api.calendars.update` | `write` | Update Calendar (PUT /calendars/{calendarId}). |
| `campaigns.list` | `highlevel.api.campaigns.list` | `read` | Get Campaigns (GET /campaigns/). |
| `companies.get` | `highlevel.api.companies.get` | `read` | Get Company (GET /companies/{companyId}). |
| `contacts.appointments.list` | `highlevel.api.contacts.appointments.list` | `read` | Get Appointments for Contact. |
| `contacts.bulkBusiness.create` | `highlevel.api.contacts.bulkBusiness.create` | `write` | Add/Remove Contacts From Business. |
| `contacts.bulkTagsUpdate.create` | `highlevel.api.contacts.bulkTagsUpdate.create` | `write` | Update Contacts Tags. |
| `contacts.campaigns.create` | `highlevel.api.contacts.campaigns.create` | `destructive` | Add Contact to Campaign. |
| `contacts.campaigns.delete` | `highlevel.api.contacts.campaigns.delete` | `destructive` | Remove Contact From Campaign. |
| `contacts.campaigns.deleteAll` | `highlevel.api.contacts.campaigns.deleteAll` | `destructive` | Remove Contact From Every Campaign. |
| `contacts.create` | `highlevel.api.contacts.create` | `write` | Create Contact (POST /contacts/). |
| `contacts.delete` | `highlevel.api.contacts.delete` | `destructive` | Delete Contact (DELETE /contacts/{contactId}). |
| `contacts.findDuplicate` | `highlevel.api.contacts.findDuplicate` | `read` | Get Duplicate Contact. |
| `contacts.followers.create` | `highlevel.api.contacts.followers.create` | `write` | Add Followers (POST /contacts/{contactId}/followers). |
| `contacts.followers.deleteMany` | `highlevel.api.contacts.followers.deleteMany` | `destructive` | Remove Followers (DELETE /contacts/{contactId}/followers). |
| `contacts.get` | `highlevel.api.contacts.get` | `read` | Get Contact (GET /contacts/{contactId}). |
| `contacts.listByBusiness` | `highlevel.api.contacts.listByBusiness` | `read` | Get Contacts By BusinessId. |
| `contacts.notes.create` | `highlevel.api.contacts.notes.create` | `write` | Create Note (POST /contacts/{contactId}/notes). |
| `contacts.notes.delete` | `highlevel.api.contacts.notes.delete` | `destructive` | Delete Note (DELETE /contacts/{contactId}/notes/{id}). |
| `contacts.notes.get` | `highlevel.api.contacts.notes.get` | `read` | Get Note (GET /contacts/{contactId}/notes/{id}). |
| `contacts.notes.list` | `highlevel.api.contacts.notes.list` | `read` | Get All Notes (GET /contacts/{contactId}/notes). |
| `contacts.notes.update` | `highlevel.api.contacts.notes.update` | `write` | Update Note (PUT /contacts/{contactId}/notes/{id}). |
| `contacts.search` | `highlevel.api.contacts.search` | `read` | Search Contacts (POST /contacts/search). |
| `contacts.tags.create` | `highlevel.api.contacts.tags.create` | `write` | Add Tags (POST /contacts/{contactId}/tags). |
| `contacts.tags.deleteMany` | `highlevel.api.contacts.tags.deleteMany` | `destructive` | Remove Tags (DELETE /contacts/{contactId}/tags). |
| `contacts.tasks.create` | `highlevel.api.contacts.tasks.create` | `write` | Create Task (POST /contacts/{contactId}/tasks). |
| `contacts.tasks.delete` | `highlevel.api.contacts.tasks.delete` | `destructive` | Delete Task (DELETE /contacts/{contactId}/tasks/{taskId}). |
| `contacts.tasks.get` | `highlevel.api.contacts.tasks.get` | `read` | Get Task (GET /contacts/{contactId}/tasks/{taskId}). |
| `contacts.tasks.list` | `highlevel.api.contacts.tasks.list` | `read` | Get all Tasks (GET /contacts/{contactId}/tasks). |
| `contacts.tasks.update` | `highlevel.api.contacts.tasks.update` | `write` | Update Task (PUT /contacts/{contactId}/tasks/{taskId}). |
| `contacts.tasksCompleted.update` | `highlevel.api.contacts.tasksCompleted.update` | `write` | Update Task Completed. |
| `contacts.update` | `highlevel.api.contacts.update` | `write` | Update Contact (PUT /contacts/{contactId}). |
| `contacts.upsert` | `highlevel.api.contacts.upsert` | `write` | Upsert Contact (POST /contacts/upsert). |
| `contacts.workflow.create` | `highlevel.api.contacts.workflow.create` | `destructive` | Add Contact to Workflow. |
| `contacts.workflow.delete` | `highlevel.api.contacts.workflow.delete` | `destructive` | Delete Contact from Workflow. |
| `conversationAi.agents.create` | `highlevel.api.conversationAi.agents.create` | `write` | Create an Agent (POST /conversation-ai/agents). |
| `conversationAi.agents.get` | `highlevel.api.conversationAi.agents.get` | `read` | Get Agent (GET /conversation-ai/agents/{agentId}). |
| `conversationAi.agents.search` | `highlevel.api.conversationAi.agents.search` | `read` | Search Agents (GET /conversation-ai/agents/search). |
| `conversationAi.agents.update` | `highlevel.api.conversationAi.agents.update` | `write` | Update Agent (PUT /conversation-ai/agents/{agentId}). |
| `conversationAi.agentsActions.create` | `highlevel.api.conversationAi.agentsActions.create` | `write` | Attach Action to Agent. |
| `conversationAi.agentsActions.delete` | `highlevel.api.conversationAi.agentsActions.delete` | `destructive` | Remove Action from Agent. |
| `conversationAi.agentsActions.get` | `highlevel.api.conversationAi.agentsActions.get` | `read` | Get Action by ID (GET /conversation-ai/agents/{agentId}/actions/{actionId}). |
| `conversationAi.agentsActions.update` | `highlevel.api.conversationAi.agentsActions.update` | `write` | Update Action (PUT /conversation-ai/agents/{agentId}/actions/{actionId}). |
| `conversationAi.agentsActionsList.list` | `highlevel.api.conversationAi.agentsActionsList.list` | `read` | List Actions for an Agent. |
| `conversationAi.agentsFollowupSettings.update` | `highlevel.api.conversationAi.agentsFollowupSettings.update` | `write` | Update Followup Settings. |
| `conversationAi.generations.get` | `highlevel.api.conversationAi.generations.get` | `read` | Get the generation details. |
| `conversations.create` | `highlevel.api.conversations.create` | `write` | Create Conversation. |
| `conversations.delete` | `highlevel.api.conversations.delete` | `destructive` | Delete Conversation. |
| `conversations.get` | `highlevel.api.conversations.get` | `read` | Get Conversation (GET /conversations/{conversationId}). |
| `conversations.locationsMessagesTranscription.get` | `highlevel.api.conversations.locationsMessagesTranscription.get` | `read` | Get transcription by Message ID. |
| `conversations.locationsMessagesTranscriptionDownload.get` | `highlevel.api.conversations.locationsMessagesTranscriptionDownload.get` | `read` | Download transcription by Message ID. |
| `conversations.messages.create` | `highlevel.api.conversations.messages.create` | `destructive` | Send a new message (POST /conversations/messages). |
| `conversations.messages.getByConversationId` | `highlevel.api.conversations.messages.getByConversationId` | `read` | Get messages by conversation id. |
| `conversations.messages.getById` | `highlevel.api.conversations.messages.getById` | `read` | Get message by message id. |
| `conversations.messagesAttachments.update` | `highlevel.api.conversations.messagesAttachments.update` | `write` | Add message attachments. |
| `conversations.messagesEmail.get` | `highlevel.api.conversations.messagesEmail.get` | `read` | Get email by Id (GET /conversations/messages/email/{id}). |
| `conversations.messagesEmailSchedule.delete` | `highlevel.api.conversations.messagesEmailSchedule.delete` | `destructive` | Cancel a scheduled email message. |
| `conversations.messagesExport.get` | `highlevel.api.conversations.messagesExport.get` | `read` | Export messages by location ID. |
| `conversations.messagesInbound.create` | `highlevel.api.conversations.messagesInbound.create` | `write` | Add an inbound message. |
| `conversations.messagesLocationsRecording.get` | `highlevel.api.conversations.messagesLocationsRecording.get` | `read` | Get Recording by Message ID. |
| `conversations.messagesOutbound.create` | `highlevel.api.conversations.messagesOutbound.create` | `write` | Add an external outbound call. |
| `conversations.messagesReviewReply.create` | `highlevel.api.conversations.messagesReviewReply.create` | `destructive` | Send a review reply to Google My Business. |
| `conversations.messagesSchedule.delete` | `highlevel.api.conversations.messagesSchedule.delete` | `destructive` | Cancel a scheduled message. |
| `conversations.messagesStatus.update` | `highlevel.api.conversations.messagesStatus.update` | `write` | Update message status. |
| `conversations.messagesUpload.create` | `highlevel.api.conversations.messagesUpload.create` | `write` | Upload file attachments. |
| `conversations.messagesUploadComplete.create` | `highlevel.api.conversations.messagesUploadComplete.create` | `write` | Complete file upload. |
| `conversations.messagesUploadInitiate.create` | `highlevel.api.conversations.messagesUploadInitiate.create` | `write` | Initiate file upload to GCS. |
| `conversations.preferencesCustomSubtypes.create` | `highlevel.api.conversations.preferencesCustomSubtypes.create` | `write` | Create Custom Subtype. |
| `conversations.preferencesCustomSubtypes.update` | `highlevel.api.conversations.preferencesCustomSubtypes.update` | `write` | Update Custom Subtype. |
| `conversations.preferencesUnsubscriptionsUserChange.create` | `highlevel.api.conversations.preferencesUnsubscriptionsUserChange.create` | `write` | User Subscription Change. |
| `conversations.providersLiveChatTyping.create` | `highlevel.api.conversations.providersLiveChatTyping.create` | `destructive` | Agent/Ai-Bot is typing a message indicator for live chat. |
| `conversations.search` | `highlevel.api.conversations.search` | `read` | Search Conversations. |
| `conversations.update` | `highlevel.api.conversations.update` | `write` | Update Conversation. |
| `courses.coursesExporterPublicImport.create` | `highlevel.api.courses.coursesExporterPublicImport.create` | `write` | Import Courses (POST /courses/courses-exporter/public/import). |
| `customFields.create` | `highlevel.api.customFields.create` | `write` | Create Custom Field. |
| `customFields.delete` | `highlevel.api.customFields.delete` | `destructive` | Delete Custom Field By Id. |
| `customFields.folder.create` | `highlevel.api.customFields.folder.create` | `write` | Create Custom Field Folder. |
| `customFields.folder.delete` | `highlevel.api.customFields.folder.delete` | `destructive` | Delete Custom Field Folder. |
| `customFields.folder.update` | `highlevel.api.customFields.folder.update` | `write` | Update Custom Field Folder Name. |
| `customFields.get` | `highlevel.api.customFields.get` | `read` | Get Custom Field / Folder By Id. |
| `customFields.objectKey.get` | `highlevel.api.customFields.objectKey.get` | `read` | Get Custom Fields By Object Key. |
| `customFields.update` | `highlevel.api.customFields.update` | `write` | Update Custom Field By Id. |
| `customMenus.create` | `highlevel.api.customMenus.create` | `write` | Create Custom Menu Link. |
| `customMenus.delete` | `highlevel.api.customMenus.delete` | `destructive` | Delete Custom Menu Link. |
| `customMenus.get` | `highlevel.api.customMenus.get` | `read` | Get Custom Menu Link. |
| `customMenus.list` | `highlevel.api.customMenus.list` | `read` | Get Custom Menu Links. |
| `customMenus.update` | `highlevel.api.customMenus.update` | `write` | Update Custom Menu Link. |
| `emails.builder.create` | `highlevel.api.emails.builder.create` | `write` | Create a new template. |
| `emails.builder.delete` | `highlevel.api.emails.builder.delete` | `destructive` | Delete a template (DELETE /emails/builder/{locationId}/{templateId}). |
| `emails.builder.get` | `highlevel.api.emails.builder.get` | `read` | Fetch email templates. |
| `emails.builderData.create` | `highlevel.api.emails.builderData.create` | `write` | Update a template (POST /emails/builder/data). |
| `emails.schedule.get` | `highlevel.api.emails.schedule.get` | `read` | Get Campaigns (GET /emails/schedule). |
| `forms.list` | `highlevel.api.forms.list` | `read` | Get Forms (GET /forms/). |
| `forms.submissions.list` | `highlevel.api.forms.submissions.list` | `read` | Get Forms Submissions. |
| `forms.uploadCustomFiles.create` | `highlevel.api.forms.uploadCustomFiles.create` | `write` | Upload files to custom fields. |
| `funnels.funnelList.list` | `highlevel.api.funnels.funnelList.list` | `read` | Fetch List of Funnels. |
| `funnels.lookupRedirect.create` | `highlevel.api.funnels.lookupRedirect.create` | `write` | Create Redirect (POST /funnels/lookup/redirect). |
| `funnels.lookupRedirect.delete` | `highlevel.api.funnels.lookupRedirect.delete` | `destructive` | Delete Redirect By Id. |
| `funnels.lookupRedirect.update` | `highlevel.api.funnels.lookupRedirect.update` | `write` | Update Redirect By Id. |
| `funnels.lookupRedirectList.list` | `highlevel.api.funnels.lookupRedirectList.list` | `read` | Fetch List of Redirects. |
| `funnels.page.list` | `highlevel.api.funnels.page.list` | `read` | Fetch list of funnel pages. |
| `funnels.pageCount.get` | `highlevel.api.funnels.pageCount.get` | `read` | Fetch count of funnel pages. |
| `invoices.create` | `highlevel.api.invoices.create` | `destructive` | Create Invoice (POST /invoices/). |
| `invoices.delete` | `highlevel.api.invoices.delete` | `destructive` | Delete invoice (DELETE /invoices/{invoiceId}). |
| `invoices.estimate.create` | `highlevel.api.invoices.estimate.create` | `destructive` | Create New Estimate. |
| `invoices.estimate.delete` | `highlevel.api.invoices.estimate.delete` | `destructive` | Delete Estimate (DELETE /invoices/estimate/{estimateId}). |
| `invoices.estimate.send` | `highlevel.api.invoices.estimate.send` | `destructive` | Send Estimate (POST /invoices/estimate/{estimateId}/send). |
| `invoices.estimate.update` | `highlevel.api.invoices.estimate.update` | `destructive` | Update Estimate (PUT /invoices/estimate/{estimateId}). |
| `invoices.estimateInvoice.create` | `highlevel.api.invoices.estimateInvoice.create` | `write` | Create Invoice from Estimate. |
| `invoices.estimateList.list` | `highlevel.api.invoices.estimateList.list` | `read` | List Estimates (GET /invoices/estimate/list). |
| `invoices.estimateNumberGenerate.get` | `highlevel.api.invoices.estimateNumberGenerate.get` | `read` | Generate Estimate Number. |
| `invoices.estimateStatsLastVisitedAt.update` | `highlevel.api.invoices.estimateStatsLastVisitedAt.update` | `write` | Update estimate last visited at. |
| `invoices.estimateTemplate.create` | `highlevel.api.invoices.estimateTemplate.create` | `destructive` | Create Estimate Template. |
| `invoices.estimateTemplate.delete` | `highlevel.api.invoices.estimateTemplate.delete` | `destructive` | Delete Estimate Template. |
| `invoices.estimateTemplate.list` | `highlevel.api.invoices.estimateTemplate.list` | `read` | List Estimate Templates. |
| `invoices.estimateTemplate.update` | `highlevel.api.invoices.estimateTemplate.update` | `destructive` | Update Estimate Template. |
| `invoices.estimateTemplatePreview.get` | `highlevel.api.invoices.estimateTemplatePreview.get` | `read` | Preview Estimate Template. |
| `invoices.generateInvoiceNumber.get` | `highlevel.api.invoices.generateInvoiceNumber.get` | `read` | Generate Invoice Number. |
| `invoices.get` | `highlevel.api.invoices.get` | `read` | Get invoice (GET /invoices/{invoiceId}). |
| `invoices.lateFeesConfiguration.update` | `highlevel.api.invoices.lateFeesConfiguration.update` | `write` | Update invoice late fees configuration. |
| `invoices.list` | `highlevel.api.invoices.list` | `read` | List invoices (GET /invoices/). |
| `invoices.recordPayment.create` | `highlevel.api.invoices.recordPayment.create` | `write` | Record a manual payment for an invoice. |
| `invoices.schedule.cancel` | `highlevel.api.invoices.schedule.cancel` | `destructive` | Cancel an scheduled invoice. |
| `invoices.schedule.create` | `highlevel.api.invoices.schedule.create` | `destructive` | Create Invoice Schedule. |
| `invoices.schedule.delete` | `highlevel.api.invoices.schedule.delete` | `destructive` | Delete schedule (DELETE /invoices/schedule/{scheduleId}). |
| `invoices.schedule.get` | `highlevel.api.invoices.schedule.get` | `read` | Get an schedule (GET /invoices/schedule/{scheduleId}). |
| `invoices.schedule.list` | `highlevel.api.invoices.schedule.list` | `read` | List schedules (GET /invoices/schedule). |
| `invoices.schedule.update` | `highlevel.api.invoices.schedule.update` | `destructive` | Update schedule (PUT /invoices/schedule/{scheduleId}). |
| `invoices.scheduleAutoPayment.create` | `highlevel.api.invoices.scheduleAutoPayment.create` | `destructive` | Manage Auto payment for an schedule invoice. |
| `invoices.scheduleSchedule.create` | `highlevel.api.invoices.scheduleSchedule.create` | `destructive` | Schedule an schedule invoice. |
| `invoices.scheduleUpdateAndSchedule.create` | `highlevel.api.invoices.scheduleUpdateAndSchedule.create` | `destructive` | Update scheduled recurring invoice. |
| `invoices.send` | `highlevel.api.invoices.send` | `destructive` | Send invoice (POST /invoices/{invoiceId}/send). |
| `invoices.settings.get` | `highlevel.api.invoices.settings.get` | `read` | Get Invoice Settings. |
| `invoices.statsLastVisitedAt.update` | `highlevel.api.invoices.statsLastVisitedAt.update` | `write` | Update invoice last visited at. |
| `invoices.template.create` | `highlevel.api.invoices.template.create` | `destructive` | Create template (POST /invoices/template). |
| `invoices.template.delete` | `highlevel.api.invoices.template.delete` | `destructive` | Delete template (DELETE /invoices/template/{templateId}). |
| `invoices.template.get` | `highlevel.api.invoices.template.get` | `read` | Get an template (GET /invoices/template/{templateId}). |
| `invoices.template.list` | `highlevel.api.invoices.template.list` | `read` | List templates (GET /invoices/template). |
| `invoices.template.update` | `highlevel.api.invoices.template.update` | `destructive` | Update template (PUT /invoices/template/{templateId}). |
| `invoices.templateLateFeesConfiguration.update` | `highlevel.api.invoices.templateLateFeesConfiguration.update` | `write` | Update template late fees configuration. |
| `invoices.templatePaymentMethodsConfiguration.update` | `highlevel.api.invoices.templatePaymentMethodsConfiguration.update` | `write` | Update template late fees configuration. |
| `invoices.text2pay.create` | `highlevel.api.invoices.text2pay.create` | `destructive` | Create & Send (POST /invoices/text2pay). |
| `invoices.update` | `highlevel.api.invoices.update` | `destructive` | Update invoice (PUT /invoices/{invoiceId}). |
| `invoices.void` | `highlevel.api.invoices.void` | `write` | Void invoice (POST /invoices/{invoiceId}/void). |
| `knowledgeBase.knowledgeBases.create` | `highlevel.api.knowledgeBase.knowledgeBases.create` | `write` | Create a new knowledge base (max 15 knowledge bases per location). |
| `knowledgeBase.knowledgeBases.delete` | `highlevel.api.knowledgeBase.knowledgeBases.delete` | `destructive` | Delete a knowledge base. |
| `knowledgeBase.knowledgeBases.get` | `highlevel.api.knowledgeBase.knowledgeBases.get` | `read` | Get knowledge base by ID. |
| `knowledgeBase.knowledgeBases.list` | `highlevel.api.knowledgeBase.knowledgeBases.list` | `read` | Get all knowledge bases for a location by location Id (paginated). |
| `knowledgeBase.knowledgeBases.update` | `highlevel.api.knowledgeBase.knowledgeBases.update` | `write` | Update a knowledge base. |
| `knowledgeBase.knowledgeBasesCrawler.create` | `highlevel.api.knowledgeBase.knowledgeBasesCrawler.create` | `write` | Start crawling and discover pages for training. |
| `knowledgeBase.knowledgeBasesCrawler.deleteMany` | `highlevel.api.knowledgeBase.knowledgeBasesCrawler.deleteMany` | `destructive` | Delete trained pages. |
| `knowledgeBase.knowledgeBasesCrawler.list` | `highlevel.api.knowledgeBase.knowledgeBasesCrawler.list` | `read` | Get all trained page links by knowledge base. |
| `knowledgeBase.knowledgeBasesCrawlerStatus.get` | `highlevel.api.knowledgeBase.knowledgeBasesCrawlerStatus.get` | `read` | Get crawling status for the latest operation. |
| `knowledgeBase.knowledgeBasesCrawlerTrain.create` | `highlevel.api.knowledgeBase.knowledgeBasesCrawlerTrain.create` | `write` | Train discovered website pages and ingest into the knowledge base. |
| `knowledgeBase.knowledgeBasesFaqs.create` | `highlevel.api.knowledgeBase.knowledgeBasesFaqs.create` | `write` | Create a new FAQ inside knowledge base. |
| `knowledgeBase.knowledgeBasesFaqs.delete` | `highlevel.api.knowledgeBase.knowledgeBasesFaqs.delete` | `destructive` | Delete an existing knowledge base FAQ. |
| `knowledgeBase.knowledgeBasesFaqs.list` | `highlevel.api.knowledgeBase.knowledgeBasesFaqs.list` | `read` | Get all FAQs by knowledge base with pagination support. |
| `knowledgeBase.knowledgeBasesFaqs.update` | `highlevel.api.knowledgeBase.knowledgeBasesFaqs.update` | `write` | Update an existing knowledge base FAQ. |
| `links.create` | `highlevel.api.links.create` | `write` | Create Link (POST /links/). |
| `links.delete` | `highlevel.api.links.delete` | `destructive` | Delete Link (DELETE /links/{linkId}). |
| `links.id.get` | `highlevel.api.links.id.get` | `read` | Get Link by ID (GET /links/id/{linkId}). |
| `links.list` | `highlevel.api.links.list` | `read` | Get Links (GET /links/). |
| `links.search` | `highlevel.api.links.search` | `read` | Search Trigger Links. |
| `links.update` | `highlevel.api.links.update` | `write` | Update Link (PUT /links/{linkId}). |
| `locations.create` | `highlevel.api.locations.create` | `write` | Create Sub-Account (Formerly Location). |
| `locations.customFields.create` | `highlevel.api.locations.customFields.create` | `write` | Create Custom Field. |
| `locations.customFields.getById` | `highlevel.api.locations.customFields.getById` | `read` | Get Custom Field (GET /locations/{locationId}/customFields/{id}). |
| `locations.customFields.getByLocationId` | `highlevel.api.locations.customFields.getByLocationId` | `read` | Get Custom Fields (GET /locations/{locationId}/customFields). |
| `locations.customFields.update` | `highlevel.api.locations.customFields.update` | `write` | Update Custom Field. |
| `locations.customFieldsUpload.create` | `highlevel.api.locations.customFieldsUpload.create` | `write` | Uploads File to customFields. |
| `locations.customValues.create` | `highlevel.api.locations.customValues.create` | `write` | Create Custom Value. |
| `locations.customValues.delete` | `highlevel.api.locations.customValues.delete` | `destructive` | Delete Custom Value. |
| `locations.customValues.getById` | `highlevel.api.locations.customValues.getById` | `read` | Get Custom Value (GET /locations/{locationId}/customValues/{id}). |
| `locations.customValues.getByLocationId` | `highlevel.api.locations.customValues.getByLocationId` | `read` | Get Custom Values (GET /locations/{locationId}/customValues). |
| `locations.customValues.update` | `highlevel.api.locations.customValues.update` | `write` | Update Custom Value. |
| `locations.delete` | `highlevel.api.locations.delete` | `destructive` | Delete Sub-Account (Formerly Location). |
| `locations.get` | `highlevel.api.locations.get` | `read` | Get Sub-Account (Formerly Location). |
| `locations.recurringTasks.create` | `highlevel.api.locations.recurringTasks.create` | `write` | Create Recurring Task. |
| `locations.recurringTasks.delete` | `highlevel.api.locations.recurringTasks.delete` | `destructive` | Delete Recurring Task. |
| `locations.recurringTasks.get` | `highlevel.api.locations.recurringTasks.get` | `read` | Get Recurring Task By Id. |
| `locations.recurringTasks.update` | `highlevel.api.locations.recurringTasks.update` | `write` | Update Recurring Task. |
| `locations.search` | `highlevel.api.locations.search` | `read` | Search (GET /locations/search). |
| `locations.tags.create` | `highlevel.api.locations.tags.create` | `write` | Create Tag (POST /locations/{locationId}/tags). |
| `locations.tags.delete` | `highlevel.api.locations.tags.delete` | `destructive` | Delete tag (DELETE /locations/{locationId}/tags/{tagId}). |
| `locations.tags.getByLocationId` | `highlevel.api.locations.tags.getByLocationId` | `read` | Get Tags (GET /locations/{locationId}/tags). |
| `locations.tags.getByTagId` | `highlevel.api.locations.tags.getByTagId` | `read` | Get tag by id (GET /locations/{locationId}/tags/{tagId}). |
| `locations.tags.update` | `highlevel.api.locations.tags.update` | `write` | Update tag (PUT /locations/{locationId}/tags/{tagId}). |
| `locations.tasks.search` | `highlevel.api.locations.tasks.search` | `write` | Task Search Filter (POST /locations/{locationId}/tasks/search). |
| `locations.templates.delete` | `highlevel.api.locations.templates.delete` | `destructive` | DELETE an email/sms template. |
| `locations.templates.list` | `highlevel.api.locations.templates.list` | `read` | GET all or email/sms templates. |
| `locations.timezones.get` | `highlevel.api.locations.timezones.get` | `read` | Fetch Timezones (GET /locations/{locationId}/timezones). |
| `locations.update` | `highlevel.api.locations.update` | `write` | Put Sub-Account (Formerly Location). |
| `media.create` | `highlevel.api.media.create` | `write` | Update File/Folder (POST /medias/{id}). |
| `media.delete` | `highlevel.api.media.delete` | `destructive` | Delete File or Folder. |
| `media.deleteFiles.update` | `highlevel.api.media.deleteFiles.update` | `write` | Bulk Delete / Trash Files/Folders. |
| `media.files.list` | `highlevel.api.media.files.list` | `read` | Get List of Files/Folders. |
| `media.folder.create` | `highlevel.api.media.folder.create` | `write` | Create Folder (POST /medias/folder). |
| `media.updateFiles.update` | `highlevel.api.media.updateFiles.update` | `write` | Bulk Update Files/Folders. |
| `media.uploadFile.create` | `highlevel.api.media.uploadFile.create` | `write` | Upload File into Media Storage. |
| `objects.create` | `highlevel.api.objects.create` | `write` | Create Custom Object. |
| `objects.get` | `highlevel.api.objects.get` | `read` | Get Object Schema by key / id. |
| `objects.list` | `highlevel.api.objects.list` | `read` | Get all objects for a location. |
| `objects.records.create` | `highlevel.api.objects.records.create` | `write` | Create Record (POST /objects/{schemaKey}/records). |
| `objects.records.delete` | `highlevel.api.objects.records.delete` | `destructive` | Delete Record (DELETE /objects/{schemaKey}/records/{id}). |
| `objects.records.get` | `highlevel.api.objects.records.get` | `read` | Get Record By Id (GET /objects/{schemaKey}/records/{id}). |
| `objects.records.search` | `highlevel.api.objects.records.search` | `read` | Search Object Records. |
| `objects.records.update` | `highlevel.api.objects.records.update` | `write` | Update Record (PUT /objects/{schemaKey}/records/{id}). |
| `objects.update` | `highlevel.api.objects.update` | `write` | Update Object Schema By Key / Id. |
| `opportunities.create` | `highlevel.api.opportunities.create` | `write` | Create Opportunity (POST /opportunities/). |
| `opportunities.delete` | `highlevel.api.opportunities.delete` | `destructive` | Delete Opportunity (DELETE /opportunities/{id}). |
| `opportunities.followers.create` | `highlevel.api.opportunities.followers.create` | `write` | Add Followers (POST /opportunities/{id}/followers). |
| `opportunities.followers.deleteMany` | `highlevel.api.opportunities.followers.deleteMany` | `destructive` | Remove Followers (DELETE /opportunities/{id}/followers). |
| `opportunities.get` | `highlevel.api.opportunities.get` | `read` | Get Opportunity (GET /opportunities/{id}). |
| `opportunities.list` | `highlevel.api.opportunities.list` | `read` | Search Opportunity (GET /opportunities/search). |
| `opportunities.lostReason.get` | `highlevel.api.opportunities.lostReason.get` | `read` | Get lost reason (GET /opportunities/lost-reason). |
| `opportunities.pipelines.list` | `highlevel.api.opportunities.pipelines.list` | `read` | Get Pipelines (GET /opportunities/pipelines). |
| `opportunities.search` | `highlevel.api.opportunities.search` | `read` | Search Opportunities. |
| `opportunities.status.update` | `highlevel.api.opportunities.status.update` | `write` | Update Opportunity Status. |
| `opportunities.update` | `highlevel.api.opportunities.update` | `write` | Update Opportunity (PUT /opportunities/{id}). |
| `opportunities.upsert` | `highlevel.api.opportunities.upsert` | `write` | Upsert Opportunity (POST /opportunities/upsert). |
| `payments.coupon.create` | `highlevel.api.payments.coupon.create` | `write` | Create Coupon (POST /payments/coupon). |
| `payments.coupon.deleteMany` | `highlevel.api.payments.coupon.deleteMany` | `destructive` | Delete Coupon (DELETE /payments/coupon). |
| `payments.coupon.get` | `highlevel.api.payments.coupon.get` | `read` | Fetch Coupon (GET /payments/coupon). |
| `payments.coupon.update` | `highlevel.api.payments.coupon.update` | `write` | Update Coupon (PUT /payments/coupon). |
| `payments.couponList.list` | `highlevel.api.payments.couponList.list` | `read` | List Coupons (GET /payments/coupon/list). |
| `payments.customProviderCapabilities.update` | `highlevel.api.payments.customProviderCapabilities.update` | `write` | Custom-provider marketplace app update capabilities. |
| `payments.customProviderConnect.create` | `highlevel.api.payments.customProviderConnect.create` | `write` | Create new provider config. |
| `payments.customProviderConnect.get` | `highlevel.api.payments.customProviderConnect.get` | `read` | Fetch given provider config. |
| `payments.customProviderDisconnect.create` | `highlevel.api.payments.customProviderDisconnect.create` | `write` | Disconnect existing provider config. |
| `payments.customProviderProvider.create` | `highlevel.api.payments.customProviderProvider.create` | `write` | Create new integration. |
| `payments.customProviderProvider.delete` | `highlevel.api.payments.customProviderProvider.delete` | `destructive` | Deleting an existing integration. |
| `payments.integrationsProviderWhitelabel.create` | `highlevel.api.payments.integrationsProviderWhitelabel.create` | `write` | Create White-label Integration Provider. |
| `payments.integrationsProviderWhitelabel.list` | `highlevel.api.payments.integrationsProviderWhitelabel.list` | `read` | List White-label Integration Providers. |
| `payments.orders.get` | `highlevel.api.payments.orders.get` | `read` | Get Order by ID (GET /payments/orders/{orderId}). |
| `payments.orders.list` | `highlevel.api.payments.orders.list` | `read` | List Orders (GET /payments/orders). |
| `payments.ordersFulfillments.create` | `highlevel.api.payments.ordersFulfillments.create` | `destructive` | Create order fulfillment. |
| `payments.ordersFulfillments.list` | `highlevel.api.payments.ordersFulfillments.list` | `read` | List fulfillment (GET /payments/orders/{orderId}/fulfillments). |
| `payments.ordersNotes.list` | `highlevel.api.payments.ordersNotes.list` | `read` | List Order Notes (GET /payments/orders/{orderId}/notes). |
| `payments.ordersRecordPayment.create` | `highlevel.api.payments.ordersRecordPayment.create` | `write` | Record Order Payment. |
| `payments.subscriptions.get` | `highlevel.api.payments.subscriptions.get` | `read` | Get Subscription by ID. |
| `payments.subscriptions.list` | `highlevel.api.payments.subscriptions.list` | `read` | List Subscriptions (GET /payments/subscriptions). |
| `payments.transactions.get` | `highlevel.api.payments.transactions.get` | `read` | Get Transaction by ID. |
| `payments.transactions.list` | `highlevel.api.payments.transactions.list` | `read` | List Transactions (GET /payments/transactions). |
| `phone.numberPools.list` | `highlevel.api.phone.numberPools.list` | `read` | List number pools (GET /phone-system/number-pools). |
| `phone.numbersLocation.get` | `highlevel.api.phone.numbersLocation.get` | `read` | List active numbers. |
| `phone.numbersLocationPurchase.create` | `highlevel.api.phone.numbersLocationPurchase.create` | `destructive` | Purchase a phone number. |
| `products.bulkUpdate.create` | `highlevel.api.products.bulkUpdate.create` | `write` | Bulk Update Products. |
| `products.bulkUpdateEdit.create` | `highlevel.api.products.bulkUpdateEdit.create` | `write` | Bulk Edit Products and Prices. |
| `products.collections.create` | `highlevel.api.products.collections.create` | `write` | Create Product Collection. |
| `products.collections.delete` | `highlevel.api.products.collections.delete` | `destructive` | Delete Product Collection. |
| `products.collections.get` | `highlevel.api.products.collections.get` | `read` | Fetch Product Collections. |
| `products.collections.getByCollectionId` | `highlevel.api.products.collections.getByCollectionId` | `read` | Get Details about individual product collection. |
| `products.collections.update` | `highlevel.api.products.collections.update` | `write` | Update Product Collection. |
| `products.create` | `highlevel.api.products.create` | `write` | Create Product (POST /products/). |
| `products.delete` | `highlevel.api.products.delete` | `destructive` | Delete Product by ID. |
| `products.get` | `highlevel.api.products.get` | `read` | Get Product by ID (GET /products/{productId}). |
| `products.inventory.create` | `highlevel.api.products.inventory.create` | `write` | Update Inventory (POST /products/inventory). |
| `products.inventory.list` | `highlevel.api.products.inventory.list` | `read` | List Inventory (GET /products/inventory). |
| `products.price.create` | `highlevel.api.products.price.create` | `write` | Create Price for a Product. |
| `products.price.delete` | `highlevel.api.products.price.delete` | `destructive` | Delete Price by ID for a Product. |
| `products.price.get` | `highlevel.api.products.price.get` | `read` | Get Price by ID for a Product. |
| `products.price.list` | `highlevel.api.products.price.list` | `read` | List Prices for a Product. |
| `products.price.update` | `highlevel.api.products.price.update` | `write` | Update Price by ID for a Product. |
| `products.reviews.delete` | `highlevel.api.products.reviews.delete` | `destructive` | Delete Product Review. |
| `products.reviews.get` | `highlevel.api.products.reviews.get` | `read` | Fetch Product Reviews. |
| `products.reviews.update` | `highlevel.api.products.reviews.update` | `write` | Update Product Reviews. |
| `products.reviewsBulkUpdate.create` | `highlevel.api.products.reviewsBulkUpdate.create` | `write` | Update Product Reviews. |
| `products.reviewsCount.get` | `highlevel.api.products.reviewsCount.get` | `read` | Fetch Review Count as per status. |
| `products.store.create` | `highlevel.api.products.store.create` | `write` | Action to include/exclude the product in store. |
| `products.storePriority.create` | `highlevel.api.products.storePriority.create` | `write` | Update product display priorities in store. |
| `products.storeStats.get` | `highlevel.api.products.storeStats.get` | `read` | Fetch Product Store Stats. |
| `products.update` | `highlevel.api.products.update` | `write` | Update Product by ID. |
| `proposals.document.list` | `highlevel.api.proposals.document.list` | `read` | List documents (GET /proposals/document). |
| `proposals.document.send` | `highlevel.api.proposals.document.send` | `destructive` | Send document (POST /proposals/document/send). |
| `proposals.templates.list` | `highlevel.api.proposals.templates.list` | `read` | List templates (GET /proposals/templates). |
| `proposals.templates.send` | `highlevel.api.proposals.templates.send` | `destructive` | Send template (POST /proposals/templates/send). |
| `snapshots.list` | `highlevel.api.snapshots.list` | `read` | Get Snapshots (GET /snapshots/). |
| `snapshots.shareLink.create` | `highlevel.api.snapshots.shareLink.create` | `write` | Create Snapshot Share Link. |
| `snapshots.snapshotStatus.get` | `highlevel.api.snapshots.snapshotStatus.get` | `read` | Get Snapshot Push between Dates. |
| `snapshots.snapshotStatusLocation.get` | `highlevel.api.snapshots.snapshotStatusLocation.get` | `read` | Get Last Snapshot Push. |
| `socialPlanner.accounts.delete` | `highlevel.api.socialPlanner.accounts.delete` | `destructive` | Delete Account (DELETE /social-media-posting/{locationId}/accounts/{id}). |
| `socialPlanner.accounts.get` | `highlevel.api.socialPlanner.accounts.get` | `read` | Get Accounts (GET /social-media-posting/{locationId}/accounts). |
| `socialPlanner.categories.getById` | `highlevel.api.socialPlanner.categories.getById` | `read` | Get category by ID (GET /social-media-posting/{locationId}/categories/{id}). |
| `socialPlanner.categories.getByLocationId` | `highlevel.api.socialPlanner.categories.getByLocationId` | `read` | Get categories by location ID. |
| `socialPlanner.csv.create` | `highlevel.api.socialPlanner.csv.create` | `write` | Upload CSV (POST /social-media-posting/{locationId}/csv). |
| `socialPlanner.csv.delete` | `highlevel.api.socialPlanner.csv.delete` | `destructive` | Delete CSV (DELETE /social-media-posting/{locationId}/csv/{id}). |
| `socialPlanner.csv.getById` | `highlevel.api.socialPlanner.csv.getById` | `read` | Get CSV Post (GET /social-media-posting/{locationId}/csv/{id}). |
| `socialPlanner.csv.getByLocationId` | `highlevel.api.socialPlanner.csv.getByLocationId` | `read` | Get Upload Status (GET /social-media-posting/{locationId}/csv). |
| `socialPlanner.csv.update` | `highlevel.api.socialPlanner.csv.update` | `write` | Start CSV Finalize (PATCH /social-media-posting/{locationId}/csv/{id}). |
| `socialPlanner.csvPost.delete` | `highlevel.api.socialPlanner.csvPost.delete` | `destructive` | Delete CSV Post (DELETE /social-media-posting/{locationId}/csv/{csvId}/post/{postId}). |
| `socialPlanner.oauthFacebookAccounts.create` | `highlevel.api.socialPlanner.oauthFacebookAccounts.create` | `write` | Attach facebook pages. |
| `socialPlanner.oauthGoogleLocations.create` | `highlevel.api.socialPlanner.oauthGoogleLocations.create` | `write` | Set google business locations. |
| `socialPlanner.oauthInstagramAccounts.create` | `highlevel.api.socialPlanner.oauthInstagramAccounts.create` | `write` | Attach Instagram Professional Accounts. |
| `socialPlanner.oauthLinkedinAccounts.create` | `highlevel.api.socialPlanner.oauthLinkedinAccounts.create` | `write` | Attach linkedin pages and profile. |
| `socialPlanner.oauthTiktokAccounts.create` | `highlevel.api.socialPlanner.oauthTiktokAccounts.create` | `write` | Attach Tiktok profile. |
| `socialPlanner.posts.create` | `highlevel.api.socialPlanner.posts.create` | `destructive` | Create post (POST /social-media-posting/{locationId}/posts). |
| `socialPlanner.posts.delete` | `highlevel.api.socialPlanner.posts.delete` | `destructive` | Delete Post (DELETE /social-media-posting/{locationId}/posts/{id}). |
| `socialPlanner.posts.get` | `highlevel.api.socialPlanner.posts.get` | `read` | Get post (GET /social-media-posting/{locationId}/posts/{id}). |
| `socialPlanner.posts.update` | `highlevel.api.socialPlanner.posts.update` | `destructive` | Edit post (PUT /social-media-posting/{locationId}/posts/{id}). |
| `socialPlanner.postsBulkDelete.create` | `highlevel.api.socialPlanner.postsBulkDelete.create` | `write` | Bulk Delete Social Planner Posts. |
| `socialPlanner.postsList.create` | `highlevel.api.socialPlanner.postsList.create` | `read` | Get posts (POST /social-media-posting/{locationId}/posts/list). |
| `socialPlanner.setAccounts.create` | `highlevel.api.socialPlanner.setAccounts.create` | `write` | Set Accounts (POST /social-media-posting/{locationId}/set-accounts). |
| `socialPlanner.statistics.create` | `highlevel.api.socialPlanner.statistics.create` | `read` | Get Social Media Statistics. |
| `socialPlanner.tags.get` | `highlevel.api.socialPlanner.tags.get` | `read` | Get tags by location ID. |
| `socialPlanner.tagsDetails.create` | `highlevel.api.socialPlanner.tagsDetails.create` | `read` | Get tags by IDs (POST /social-media-posting/{locationId}/tags/details). |
| `store.shippingCarrier.create` | `highlevel.api.store.shippingCarrier.create` | `write` | Create Shipping Carrier. |
| `store.shippingCarrier.delete` | `highlevel.api.store.shippingCarrier.delete` | `destructive` | Delete shipping carrier. |
| `store.shippingCarrier.get` | `highlevel.api.store.shippingCarrier.get` | `read` | Get Shipping Carrier. |
| `store.shippingCarrier.list` | `highlevel.api.store.shippingCarrier.list` | `read` | List Shipping Carriers. |
| `store.shippingCarrier.update` | `highlevel.api.store.shippingCarrier.update` | `write` | Update Shipping Carrier. |
| `store.shippingZone.create` | `highlevel.api.store.shippingZone.create` | `write` | Create Shipping Zone. |
| `store.shippingZone.delete` | `highlevel.api.store.shippingZone.delete` | `destructive` | Delete shipping zone. |
| `store.shippingZone.get` | `highlevel.api.store.shippingZone.get` | `read` | Get Shipping Zone (GET /store/shipping-zone/{shippingZoneId}). |
| `store.shippingZone.list` | `highlevel.api.store.shippingZone.list` | `read` | List Shipping Zones. |
| `store.shippingZone.update` | `highlevel.api.store.shippingZone.update` | `write` | Update Shipping Zone. |
| `store.shippingZoneShippingRate.create` | `highlevel.api.store.shippingZoneShippingRate.create` | `write` | Create Shipping Rate. |
| `store.shippingZoneShippingRate.delete` | `highlevel.api.store.shippingZoneShippingRate.delete` | `destructive` | Delete shipping rate. |
| `store.shippingZoneShippingRate.get` | `highlevel.api.store.shippingZoneShippingRate.get` | `read` | Get Shipping Rate (GET /store/shipping-zone/{shippingZoneId}/shipping-rate/{shippingRateId}). |
| `store.shippingZoneShippingRate.list` | `highlevel.api.store.shippingZoneShippingRate.list` | `read` | List Shipping Rates. |
| `store.shippingZoneShippingRate.update` | `highlevel.api.store.shippingZoneShippingRate.update` | `write` | Update Shipping Rate. |
| `store.shippingZoneShippingRates.create` | `highlevel.api.store.shippingZoneShippingRates.create` | `read` | Get available shipping rates. |
| `store.storeSetting.create` | `highlevel.api.store.storeSetting.create` | `write` | Create/Update Store Settings. |
| `store.storeSetting.get` | `highlevel.api.store.storeSetting.get` | `read` | Get Store Settings (GET /store/store-setting). |
| `surveys.list` | `highlevel.api.surveys.list` | `read` | Get Surveys (GET /surveys/). |
| `surveys.submissions.list` | `highlevel.api.surveys.submissions.list` | `read` | Get Surveys Submissions. |
| `users.create` | `highlevel.api.users.create` | `write` | Create User (POST /users/). |
| `users.delete` | `highlevel.api.users.delete` | `destructive` | Delete User (DELETE /users/{userId}). |
| `users.get` | `highlevel.api.users.get` | `read` | Get User (GET /users/{userId}). |
| `users.search` | `highlevel.api.users.search` | `read` | Search Users (GET /users/search). |
| `users.searchFilterByEmail.create` | `highlevel.api.users.searchFilterByEmail.create` | `destructive` | Filter Users by Email. |
| `users.update` | `highlevel.api.users.update` | `write` | Update User (PUT /users/{userId}). |
| `voiceAi.actions.create` | `highlevel.api.voiceAi.actions.create` | `write` | Create Agent Action. |
| `voiceAi.actions.get` | `highlevel.api.voiceAi.actions.get` | `read` | Get Agent Action (GET /voice-ai/actions/{actionId}). |
| `voiceAi.actions.update` | `highlevel.api.voiceAi.actions.update` | `write` | Update Agent Action. |
| `voiceAi.agents.create` | `highlevel.api.voiceAi.agents.create` | `destructive` | Create Agent (POST /voice-ai/agents). |
| `voiceAi.agents.update` | `highlevel.api.voiceAi.agents.update` | `destructive` | Patch Agent (PATCH /voice-ai/agents/{agentId}). |
| `voiceAi.dashboardCallLogs.get` | `highlevel.api.voiceAi.dashboardCallLogs.get` | `read` | Get Call Log (GET /voice-ai/dashboard/call-logs/{callId}). |
| `voiceAi.dashboardCallLogs.list` | `highlevel.api.voiceAi.dashboardCallLogs.list` | `read` | List Call Logs (GET /voice-ai/dashboard/call-logs). |
| `workflows.list` | `highlevel.api.workflows.list` | `read` | Get Workflow (GET /workflows/). |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 32 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/highlevel

## License

Apache-2.0
