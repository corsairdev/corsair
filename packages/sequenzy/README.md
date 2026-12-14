# @corsair-dev/sequenzy

Manage Sequenzy subscribers, lists, tags, campaigns, sequences and transactional email.

## Install

```bash
pnpm add @corsair-dev/sequenzy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.cancel` | `sequenzy.api.campaigns.cancel` | `destructive` | Cancel campaign. |
| `campaigns.check` | `sequenzy.api.campaigns.check` | `destructive` | Check campaign before sending. |
| `campaigns.create` | `sequenzy.api.campaigns.create` | `destructive` | Create campaign. |
| `campaigns.createCampaignForAudience` | `sequenzy.api.campaigns.createCampaignForAudience` | `destructive` | Create a campaign for a selected group. |
| `campaigns.delete` | `sequenzy.api.campaigns.delete` | `destructive` | Delete campaign. |
| `campaigns.duplicate` | `sequenzy.api.campaigns.duplicate` | `destructive` | Duplicate campaign. |
| `campaigns.get` | `sequenzy.api.campaigns.get` | `read` | Get campaign. |
| `campaigns.getCampaignAudience` | `sequenzy.api.campaigns.getCampaignAudience` | `read` | Get campaign audience. |
| `campaigns.list` | `sequenzy.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.pause` | `sequenzy.api.campaigns.pause` | `destructive` | Pause campaign. |
| `campaigns.render` | `sequenzy.api.campaigns.render` | `read` | Render campaign HTML. |
| `campaigns.resendCampaignToNonOpeners` | `sequenzy.api.campaigns.resendCampaignToNonOpeners` | `destructive` | Resend campaign to non-openers. |
| `campaigns.resume` | `sequenzy.api.campaigns.resume` | `destructive` | Resume campaign. |
| `campaigns.saveCampaignAudienceAsSegment` | `sequenzy.api.campaigns.saveCampaignAudienceAsSegment` | `destructive` | Save campaign audience as segment. |
| `campaigns.schedule` | `sequenzy.api.campaigns.schedule` | `destructive` | Schedule campaign. |
| `campaigns.send` | `sequenzy.api.campaigns.send` | `destructive` | Send campaign immediately. |
| `campaigns.sendCampaignTest` | `sequenzy.api.campaigns.sendCampaignTest` | `destructive` | Send campaign test. |
| `campaigns.unschedule` | `sequenzy.api.campaigns.unschedule` | `destructive` | Unschedule campaign. |
| `campaigns.update` | `sequenzy.api.campaigns.update` | `destructive` | Update a draft campaign or a paused campaign's content. |
| `emails.create` | `sequenzy.api.emails.create` | `write` | Create email. |
| `emails.update` | `sequenzy.api.emails.update` | `write` | Update email. |
| `emails.updateEmailBlocks` | `sequenzy.api.emails.updateEmailBlocks` | `destructive` | Update email blocks. |
| `emailSends.get` | `sequenzy.api.emailSends.get` | `read` | Get email send. |
| `emailSends.list` | `sequenzy.api.emailSends.list` | `read` | List sent emails. |
| `events.getEventSample` | `sequenzy.api.events.getEventSample` | `read` | Get latest received event sample. |
| `events.getEventSchemas` | `sequenzy.api.events.getEventSchemas` | `read` | Get event schemas. |
| `lists.addSubscribersToList` | `sequenzy.api.lists.addSubscribersToList` | `destructive` | Add subscribers to list. |
| `lists.create` | `sequenzy.api.lists.create` | `destructive` | Create subscriber list. |
| `lists.delete` | `sequenzy.api.lists.delete` | `destructive` | Delete subscriber list. |
| `lists.list` | `sequenzy.api.lists.list` | `read` | List subscriber lists. |
| `lists.removeSubscribersFromList` | `sequenzy.api.lists.removeSubscribersFromList` | `destructive` | Remove subscribers from list. |
| `lists.update` | `sequenzy.api.lists.update` | `destructive` | Update subscriber list. |
| `segments.create` | `sequenzy.api.segments.create` | `write` | Create segment. |
| `segments.delete` | `sequenzy.api.segments.delete` | `destructive` | Delete segment. |
| `segments.getSegmentCount` | `sequenzy.api.segments.getSegmentCount` | `read` | Get segment count. |
| `segments.list` | `sequenzy.api.segments.list` | `read` | List segments. |
| `segments.update` | `sequenzy.api.segments.update` | `write` | Update segment. |
| `senderProfiles.delete` | `sequenzy.api.senderProfiles.delete` | `destructive` | Delete a sender profile. |
| `senderProfiles.list` | `sequenzy.api.senderProfiles.list` | `read` | List sender and reply-to profiles. |
| `senderProfiles.update` | `sequenzy.api.senderProfiles.update` | `destructive` | Rename a sender profile. |
| `sequences.archive` | `sequenzy.api.sequences.archive` | `destructive` | Archive sequence. |
| `sequences.cancelSequenceAudienceEnrollment` | `sequenzy.api.sequences.cancelSequenceAudienceEnrollment` | `destructive` | Cancel an audience enrollment run. |
| `sequences.cancelSequenceEnrollments` | `sequenzy.api.sequences.cancelSequenceEnrollments` | `destructive` | Cancel sequence enrollments. |
| `sequences.create` | `sequenzy.api.sequences.create` | `write` | Create sequence. |
| `sequences.createSequenceFromTemplate` | `sequenzy.api.sequences.createSequenceFromTemplate` | `write` | Create sequence from template. |
| `sequences.delete` | `sequenzy.api.sequences.delete` | `destructive` | Delete sequence. |
| `sequences.disable` | `sequenzy.api.sequences.disable` | `destructive` | Disable sequence. |
| `sequences.duplicate` | `sequenzy.api.sequences.duplicate` | `write` | Duplicate sequence. |
| `sequences.editSequenceEmails` | `sequenzy.api.sequences.editSequenceEmails` | `destructive` | Edit sequence emails with AI. |
| `sequences.enable` | `sequenzy.api.sequences.enable` | `destructive` | Enable sequence. |
| `sequences.enrollSequenceAudience` | `sequenzy.api.sequences.enrollSequenceAudience` | `destructive` | Enroll an audience in a sequence. |
| `sequences.enrollSubscribersInSequence` | `sequenzy.api.sequences.enrollSubscribersInSequence` | `destructive` | Enroll subscribers in sequence. |
| `sequences.estimateSequenceAudienceEnrollment` | `sequenzy.api.sequences.estimateSequenceAudienceEnrollment` | `read` | Estimate a sequence audience enrollment. |
| `sequences.get` | `sequenzy.api.sequences.get` | `read` | Get sequence. |
| `sequences.getSequenceAudienceEnrollment` | `sequenzy.api.sequences.getSequenceAudienceEnrollment` | `read` | Get an audience enrollment run. |
| `sequences.getSequenceEnrollment` | `sequenzy.api.sequences.getSequenceEnrollment` | `read` | Get sequence enrollment. |
| `sequences.getSequenceStats` | `sequenzy.api.sequences.getSequenceStats` | `read` | Get sequence stats. |
| `sequences.list` | `sequenzy.api.sequences.list` | `read` | List sequences. |
| `sequences.listSequenceAudienceEnrollments` | `sequenzy.api.sequences.listSequenceAudienceEnrollments` | `read` | List audience enrollment runs. |
| `sequences.listSequenceEnrollments` | `sequenzy.api.sequences.listSequenceEnrollments` | `read` | List sequence enrollments. |
| `sequences.listSequenceTemplates` | `sequenzy.api.sequences.listSequenceTemplates` | `read` | List sequence templates. |
| `sequences.moveSequenceEnrollments` | `sequenzy.api.sequences.moveSequenceEnrollments` | `destructive` | Move sequence enrollments. |
| `sequences.pauseSequenceEnrollments` | `sequenzy.api.sequences.pauseSequenceEnrollments` | `destructive` | Pause sequence enrollments. |
| `sequences.pauseSequenceSubscribers` | `sequenzy.api.sequences.pauseSequenceSubscribers` | `destructive` | Pause subscribers in a sequence. |
| `sequences.resumeSequenceEnrollments` | `sequenzy.api.sequences.resumeSequenceEnrollments` | `destructive` | Resume sequence enrollments. |
| `sequences.resumeSequenceSubscribers` | `sequenzy.api.sequences.resumeSequenceSubscribers` | `destructive` | Resume paused subscribers in a sequence. |
| `sequences.sendSequenceTestEmail` | `sequenzy.api.sequences.sendSequenceTestEmail` | `destructive` | Send a sequence step test. |
| `sequences.simulate` | `sequenzy.api.sequences.simulate` | `read` | Simulate sequence. |
| `sequences.unarchive` | `sequenzy.api.sequences.unarchive` | `destructive` | Restore archived sequence. |
| `sequences.update` | `sequenzy.api.sequences.update` | `write` | Update sequence. |
| `sms.getSmsSettings` | `sequenzy.api.sms.getSmsSettings` | `read` | Get SMS settings. |
| `sms.getSmsUsage` | `sequenzy.api.sms.getSmsUsage` | `read` | Get SMS usage. |
| `sms.releaseSmsNumber` | `sequenzy.api.sms.releaseSmsNumber` | `destructive` | Remove SMS number. |
| `sms.sendTest` | `sequenzy.api.sms.sendTest` | `destructive` | Send a test SMS. |
| `sms.updateSmsNumberLabel` | `sequenzy.api.sms.updateSmsNumberLabel` | `write` | Update an SMS number. |
| `subscribers.addTag` | `sequenzy.api.subscribers.addTag` | `destructive` | Add tag to subscriber. |
| `subscribers.addTagsBulk` | `sequenzy.api.subscribers.addTagsBulk` | `destructive` | Add several tags to one subscriber. |
| `subscribers.bulkAddSubscriberTags` | `sequenzy.api.subscribers.bulkAddSubscriberTags` | `destructive` | Add tags to many subscribers. |
| `subscribers.bulkRemoveSubscriberTags` | `sequenzy.api.subscribers.bulkRemoveSubscriberTags` | `destructive` | Remove tags from many subscribers. |
| `subscribers.bulkUpdate` | `sequenzy.api.subscribers.bulkUpdate` | `destructive` | Bulk update existing subscribers. |
| `subscribers.create` | `sequenzy.api.subscribers.create` | `destructive` | Create or update subscriber. |
| `subscribers.createSubscriberNote` | `sequenzy.api.subscribers.createSubscriberNote` | `destructive` | Create subscriber note. |
| `subscribers.createSubscriberNoteByExternalId` | `sequenzy.api.subscribers.createSubscriberNoteByExternalId` | `destructive` | Create subscriber note by external ID. |
| `subscribers.delete` | `sequenzy.api.subscribers.delete` | `destructive` | Delete subscriber. |
| `subscribers.deleteSubscriberByExternalId` | `sequenzy.api.subscribers.deleteSubscriberByExternalId` | `destructive` | Delete subscriber by external ID. |
| `subscribers.deleteSubscriberByExternalIdPath` | `sequenzy.api.subscribers.deleteSubscriberByExternalIdPath` | `destructive` | Delete subscriber by external ID path. |
| `subscribers.deleteSubscriberNote` | `sequenzy.api.subscribers.deleteSubscriberNote` | `destructive` | Delete subscriber note. |
| `subscribers.get` | `sequenzy.api.subscribers.get` | `read` | Get subscriber by email. |
| `subscribers.getAccountInfo` | `sequenzy.api.subscribers.getAccountInfo` | `read` | Get account info. |
| `subscribers.getSubscriberByExternalId` | `sequenzy.api.subscribers.getSubscriberByExternalId` | `read` | Get subscriber by external ID. |
| `subscribers.getSubscriberByExternalIdPath` | `sequenzy.api.subscribers.getSubscriberByExternalIdPath` | `read` | Get subscriber by external ID path. |
| `subscribers.importSubscriberEvents` | `sequenzy.api.subscribers.importSubscriberEvents` | `destructive` | Import events for many subscribers. |
| `subscribers.list` | `sequenzy.api.subscribers.list` | `read` | List subscribers. |
| `subscribers.listSubscriberAttributes` | `sequenzy.api.subscribers.listSubscriberAttributes` | `read` | List subscriber attributes. |
| `subscribers.listSubscriberNotes` | `sequenzy.api.subscribers.listSubscriberNotes` | `read` | List subscriber notes. |
| `subscribers.listSubscriberNotesByExternalId` | `sequenzy.api.subscribers.listSubscriberNotesByExternalId` | `read` | List subscriber notes by external ID. |
| `subscribers.previewSubscriberSequences` | `sequenzy.api.subscribers.previewSubscriberSequences` | `read` | Preview sequences for adding a subscriber. |
| `subscribers.removeTag` | `sequenzy.api.subscribers.removeTag` | `destructive` | Remove tag from one subscriber. |
| `subscribers.triggerEvent` | `sequenzy.api.subscribers.triggerEvent` | `destructive` | Trigger event for subscriber. |
| `subscribers.triggerEventsBulk` | `sequenzy.api.subscribers.triggerEventsBulk` | `destructive` | Trigger multiple events for subscriber. |
| `subscribers.update` | `sequenzy.api.subscribers.update` | `destructive` | Update subscriber. |
| `subscribers.updateSubscriberByExternalId` | `sequenzy.api.subscribers.updateSubscriberByExternalId` | `destructive` | Update subscriber by external ID. |
| `subscribers.updateSubscriberByExternalIdPath` | `sequenzy.api.subscribers.updateSubscriberByExternalIdPath` | `destructive` | Update subscriber by external ID path. |
| `suppressions.getRecipientSuppression` | `sequenzy.api.suppressions.getRecipientSuppression` | `read` | Get recipient suppression. |
| `suppressions.listRecipientSuppressions` | `sequenzy.api.suppressions.listRecipientSuppressions` | `read` | List suppressed recipients. |
| `suppressions.removeRecipientSuppression` | `sequenzy.api.suppressions.removeRecipientSuppression` | `destructive` | Remove a workspace soft-bounce escalation. |
| `tags.create` | `sequenzy.api.tags.create` | `write` | Create tag. |
| `tags.delete` | `sequenzy.api.tags.delete` | `destructive` | Delete tag. |
| `tags.list` | `sequenzy.api.tags.list` | `read` | List tags. |
| `tags.merge` | `sequenzy.api.tags.merge` | `destructive` | Merge tags. |
| `tags.update` | `sequenzy.api.tags.update` | `write` | Update tag. |
| `templates.check` | `sequenzy.api.templates.check` | `destructive` | Check template. |
| `templates.create` | `sequenzy.api.templates.create` | `write` | Create template. |
| `templates.delete` | `sequenzy.api.templates.delete` | `destructive` | Delete template. |
| `templates.get` | `sequenzy.api.templates.get` | `read` | Get template. |
| `templates.list` | `sequenzy.api.templates.list` | `read` | List templates. |
| `templates.render` | `sequenzy.api.templates.render` | `read` | Render template HTML. |
| `templates.update` | `sequenzy.api.templates.update` | `write` | Update template. |
| `transactional.createEmail` | `sequenzy.api.transactional.createEmail` | `destructive` | Create transactional email. |
| `transactional.deleteEmail` | `sequenzy.api.transactional.deleteEmail` | `destructive` | Delete transactional email. |
| `transactional.getEmail` | `sequenzy.api.transactional.getEmail` | `read` | Get transactional email. |
| `transactional.listEmails` | `sequenzy.api.transactional.listEmails` | `read` | List transactional emails. |
| `transactional.sendEmail` | `sequenzy.api.transactional.sendEmail` | `destructive` | Send transactional or marketing email. |
| `transactional.updateEmail` | `sequenzy.api.transactional.updateEmail` | `destructive` | Update transactional email. |
| `webhooks.create` | `sequenzy.api.webhooks.create` | `destructive` | Create outbound webhook. |
| `webhooks.delete` | `sequenzy.api.webhooks.delete` | `destructive` | Delete outbound webhook. |
| `webhooks.list` | `sequenzy.api.webhooks.list` | `read` | List outbound webhooks. |
| `webhooks.listWebhookDeliveries` | `sequenzy.api.webhooks.listWebhookDeliveries` | `read` | List outbound webhook deliveries. |
| `webhooks.listWebhookDeliveryAttempts` | `sequenzy.api.webhooks.listWebhookDeliveryAttempts` | `read` | List outbound webhook delivery attempts. |
| `webhooks.replayWebhookDelivery` | `sequenzy.api.webhooks.replayWebhookDelivery` | `destructive` | Replay outbound webhook delivery. |
| `webhooks.test` | `sequenzy.api.webhooks.test` | `destructive` | Send test outbound webhook. |
| `webhooks.update` | `sequenzy.api.webhooks.update` | `destructive` | Update outbound webhook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 27 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sequenzy

## License

Apache-2.0
