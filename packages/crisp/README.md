# @corsair-dev/crisp

Manage Crisp inboxes, conversations, messages, contacts, and helpdesk articles.

## Install

```bash
pnpm add @corsair-dev/crisp
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.generate.create` | `crisp.api.analytics.generate.create` | `read` | Generate Analytics (POST /v1/website/{website_id}/analytics/generate). |
| `audit.log.create` | `crisp.api.audit.log.create` | `write` | Create Audit Log (POST /v1/website/{website_id}/audit/log). |
| `availability.operators.list` | `crisp.api.availability.operators.list` | `read` | List Website Operator Availabilities. |
| `availability.status.get` | `crisp.api.availability.status.get` | `read` | Get Website Availability Status. |
| `bucket.urlGenerate.create` | `crisp.api.bucket.urlGenerate.create` | `destructive` | Generate Bucket URL. |
| `campaigns.template.check` | `crisp.api.campaigns.template.check` | `read` | Check If Campaign Template Exists. |
| `campaigns.template.create` | `crisp.api.campaigns.template.create` | `write` | Create A New Campaign Template. |
| `campaigns.template.delete` | `crisp.api.campaigns.template.delete` | `destructive` | Remove A Campaign Template. |
| `campaigns.template.get` | `crisp.api.campaigns.template.get` | `read` | Get A Campaign Template. |
| `campaigns.template.replace` | `crisp.api.campaigns.template.replace` | `write` | Save A Campaign Template. |
| `campaigns.template.update` | `crisp.api.campaigns.template.update` | `write` | Update A Campaign Template. |
| `campaigns.templates.list` | `crisp.api.campaigns.templates.list` | `read` | List Campaign Templates. |
| `connect.endpoints.get` | `crisp.api.connect.endpoints.get` | `read` | Get Website Connect Endpoints. |
| `conversations.block.get` | `crisp.api.conversations.block.get` | `read` | Get Block Status For Conversation. |
| `conversations.block.update` | `crisp.api.conversations.block.update` | `write` | Block Incoming Messages For Conversation. |
| `conversations.browsing.create` | `crisp.api.conversations.browsing.create` | `destructive` | Initiate Browsing Session For Conversation. |
| `conversations.browsing.list` | `crisp.api.conversations.browsing.list` | `read` | List Browsing Sessions For Conversation. |
| `conversations.browsing.update` | `crisp.api.conversations.browsing.update` | `destructive` | Send Action To An Existing Browsing Session. |
| `conversations.browsingAssist.update` | `crisp.api.conversations.browsingAssist.update` | `destructive` | Assist An Existing Browsing Session. |
| `conversations.call.create` | `crisp.api.conversations.call.create` | `destructive` | Initiate New Call Session For Conversation. |
| `conversations.call.delete` | `crisp.api.conversations.call.delete` | `destructive` | Abort Ongoing Call Session For Conversation. |
| `conversations.call.get` | `crisp.api.conversations.call.get` | `read` | Get Ongoing Call Session For Conversation. |
| `conversations.callSignaling.update` | `crisp.api.conversations.callSignaling.update` | `destructive` | Transmit Signaling On Ongoing Call Session. |
| `conversations.check` | `crisp.api.conversations.check` | `read` | Check If Conversation Exists. |
| `conversations.compose.update` | `crisp.api.conversations.compose.update` | `destructive` | Compose A Message In Conversation. |
| `conversations.create` | `crisp.api.conversations.create` | `write` | Create A New Conversation. |
| `conversations.delete` | `crisp.api.conversations.delete` | `destructive` | Remove A Conversation. |
| `conversations.delivered.update` | `crisp.api.conversations.delivered.update` | `destructive` | Mark Messages As Delivered In Conversation. |
| `conversations.events.list` | `crisp.api.conversations.events.list` | `read` | List Conversation Events. |
| `conversations.feedback.create` | `crisp.api.conversations.feedback.create` | `destructive` | Request User Feedback For Conversation. |
| `conversations.files.list` | `crisp.api.conversations.files.list` | `read` | List Conversation Files. |
| `conversations.get` | `crisp.api.conversations.get` | `read` | Get A Conversation (GET /v1/website/{website_id}/conversation/{session_id}). |
| `conversations.inbox.update` | `crisp.api.conversations.inbox.update` | `write` | Update Conversation Inbox. |
| `conversations.initiate.create` | `crisp.api.conversations.initiate.create` | `write` | Initiate A Conversation With Existing Session. |
| `conversations.list` | `crisp.api.conversations.list` | `read` | List Conversations (GET /v1/website/{website_id}/conversations/{page_number}). |
| `conversations.lock.get` | `crisp.api.conversations.lock.get` | `read` | Get Lock Status For Conversation. |
| `conversations.lock.update` | `crisp.api.conversations.lock.update` | `write` | Lock Or Unlock Conversation. |
| `conversations.messages.delete` | `crisp.api.conversations.messages.delete` | `destructive` | Remove A Message In Conversation. |
| `conversations.messages.get` | `crisp.api.conversations.messages.get` | `read` | Get A Message In Conversation. |
| `conversations.messages.list` | `crisp.api.conversations.messages.list` | `read` | Get Messages In Conversation. |
| `conversations.messages.send` | `crisp.api.conversations.messages.send` | `destructive` | Send A Message In Conversation. |
| `conversations.messages.update` | `crisp.api.conversations.messages.update` | `destructive` | Update A Message In Conversation. |
| `conversations.meta.get` | `crisp.api.conversations.meta.get` | `read` | Get Conversation Metas. |
| `conversations.meta.update` | `crisp.api.conversations.meta.update` | `write` | Update Conversation Metas. |
| `conversations.open.update` | `crisp.api.conversations.open.update` | `write` | Update Conversation Open State. |
| `conversations.original.get` | `crisp.api.conversations.original.get` | `read` | Get An Original Message In Conversation. |
| `conversations.pages.list` | `crisp.api.conversations.pages.list` | `read` | List Conversation Pages. |
| `conversations.participants.get` | `crisp.api.conversations.participants.get` | `read` | Get Conversation Participants. |
| `conversations.participants.replace` | `crisp.api.conversations.participants.replace` | `write` | Save Conversation Participants. |
| `conversations.purge.create` | `crisp.api.conversations.purge.create` | `destructive` | Request Chatbox Binding Purge For Conversation. |
| `conversations.read.update` | `crisp.api.conversations.read.update` | `destructive` | Mark Messages As Read In Conversation. |
| `conversations.relations.get` | `crisp.api.conversations.relations.get` | `read` | Get Conversation Relations. |
| `conversations.reminder.create` | `crisp.api.conversations.reminder.create` | `destructive` | Schedule A Reminder For Conversation. |
| `conversations.report.create` | `crisp.api.conversations.report.create` | `destructive` | Report Conversation. |
| `conversations.routing.get` | `crisp.api.conversations.routing.get` | `read` | Get Conversation Routing Assign. |
| `conversations.routing.update` | `crisp.api.conversations.routing.update` | `write` | Assign Conversation Routing. |
| `conversations.state.get` | `crisp.api.conversations.state.get` | `read` | Get Conversation State. |
| `conversations.state.update` | `crisp.api.conversations.state.update` | `write` | Change Conversation State. |
| `conversations.suggestData.delete` | `crisp.api.conversations.suggestData.delete` | `destructive` | Delete Suggested Conversation Data Key. |
| `conversations.suggestData.list` | `crisp.api.conversations.suggestData.list` | `read` | List Suggested Conversation Data Keys. |
| `conversations.suggestSegment.delete` | `crisp.api.conversations.suggestSegment.delete` | `destructive` | Delete Suggested Conversation Segment. |
| `conversations.suggestSegments.list` | `crisp.api.conversations.suggestSegments.list` | `read` | List Suggested Conversation Segments. |
| `conversations.tool.create` | `crisp.api.conversations.tool.create` | `destructive` | Request Tool Call For Conversation. |
| `conversations.transcript.create` | `crisp.api.conversations.transcript.create` | `destructive` | Request Email Transcript For Conversation. |
| `conversations.unread.update` | `crisp.api.conversations.unread.update` | `write` | Mark Conversation As Unread. |
| `conversations.verify.get` | `crisp.api.conversations.verify.get` | `read` | Get Verify Status For Conversation. |
| `conversations.verify.update` | `crisp.api.conversations.verify.update` | `write` | Update Verify Status For Conversation. |
| `conversations.verifyIdentity.create` | `crisp.api.conversations.verifyIdentity.create` | `destructive` | Request Identity Verification For Conversation. |
| `helpdesk.check` | `crisp.api.helpdesk.check` | `read` | Check If Helpdesk Exists. |
| `helpdesk.feedbackList.list` | `crisp.api.helpdesk.feedbackList.list` | `read` | List Helpdesk Locale Feedbacks. |
| `helpdesk.feedbackRatings.get` | `crisp.api.helpdesk.feedbackRatings.get` | `read` | Map Helpdesk Locale Feedback Ratings. |
| `helpdesk.get` | `crisp.api.helpdesk.get` | `read` | Resolve Helpdesk (GET /v1/website/{website_id}/helpdesk). |
| `helpdesk.locale.check` | `crisp.api.helpdesk.locale.check` | `read` | Check If Helpdesk Locale Exists. |
| `helpdesk.locale.create` | `crisp.api.helpdesk.locale.create` | `write` | Add Helpdesk Locale. |
| `helpdesk.locale.delete` | `crisp.api.helpdesk.locale.delete` | `destructive` | Delete Helpdesk Locale. |
| `helpdesk.locale.get` | `crisp.api.helpdesk.locale.get` | `read` | Resolve Helpdesk Locale. |
| `helpdesk.locales.list` | `crisp.api.helpdesk.locales.list` | `read` | List Helpdesk Locales. |
| `helpdesk.pageEntity.get` | `crisp.api.helpdesk.pageEntity.get` | `read` | Resolve Helpdesk Page Entity. |
| `helpdesk.pageList.list` | `crisp.api.helpdesk.pageList.list` | `read` | List Helpdesk Pages. |
| `helpdesk.redirection.check` | `crisp.api.helpdesk.redirection.check` | `read` | Check If Helpdesk Redirection Exists. |
| `helpdesk.redirection.create` | `crisp.api.helpdesk.redirection.create` | `write` | Add Helpdesk Redirection. |
| `helpdesk.redirection.delete` | `crisp.api.helpdesk.redirection.delete` | `destructive` | Delete Helpdesk Redirection. |
| `helpdesk.redirection.get` | `crisp.api.helpdesk.redirection.get` | `read` | Resolve Helpdesk Redirection. |
| `helpdesk.redirections.list` | `crisp.api.helpdesk.redirections.list` | `read` | List Helpdesk Redirections. |
| `helpdesk.settings.get` | `crisp.api.helpdesk.settings.get` | `read` | Resolve Helpdesk Settings. |
| `helpdesk.settings.update` | `crisp.api.helpdesk.settings.update` | `write` | Save Helpdesk Settings. |
| `helpdesk.treeAlternates.list` | `crisp.api.helpdesk.treeAlternates.list` | `read` | List Helpdesk Tree Alternates. |
| `helpdesk.treeAlternates.update` | `crisp.api.helpdesk.treeAlternates.update` | `write` | Update Helpdesk Tree Alternates. |
| `helpdesk.treeContent.get` | `crisp.api.helpdesk.treeContent.get` | `read` | Resolve Helpdesk Tree Content. |
| `helpdesk.treeContent.replace` | `crisp.api.helpdesk.treeContent.replace` | `write` | Save Helpdesk Tree Content. |
| `helpdesk.treeList.list` | `crisp.api.helpdesk.treeList.list` | `read` | List Helpdesk Tree (GET /v1/website/{website_id}/helpdesk/tree/list/{locale}/{type}/{page_number}). |
| `helpdesk.treeMetadata.get` | `crisp.api.helpdesk.treeMetadata.get` | `read` | Resolve Helpdesk Tree Metadata. |
| `helpdesk.treeMetadata.update` | `crisp.api.helpdesk.treeMetadata.update` | `write` | Update Helpdesk Tree Metadata. |
| `helpdesk.treePage.get` | `crisp.api.helpdesk.treePage.get` | `read` | Resolve Helpdesk Tree Page. |
| `helpdesk.treePath.create` | `crisp.api.helpdesk.treePath.create` | `write` | Create Helpdesk Tree Path. |
| `helpdesk.treePath.delete` | `crisp.api.helpdesk.treePath.delete` | `destructive` | Delete Helpdesk Tree Path. |
| `helpdesk.treePath.get` | `crisp.api.helpdesk.treePath.get` | `read` | Resolve Helpdesk Tree Path. |
| `helpdesk.treePath.update` | `crisp.api.helpdesk.treePath.update` | `write` | Update Helpdesk Tree Path. |
| `inbox.check` | `crisp.api.inbox.check` | `read` | Check If Website Inbox Exists. |
| `inbox.get` | `crisp.api.inbox.get` | `read` | Get Website Inbox (GET /v1/website/{website_id}/inbox/{inbox_id}). |
| `inboxes.list.list` | `crisp.api.inboxes.list.list` | `read` | List Website Inboxes. |
| `operator.get` | `crisp.api.operator.get` | `read` | Get A Website Operator. |
| `operators.active.list` | `crisp.api.operators.active.list` | `read` | List Last Active Website Operators. |
| `operators.email.create` | `crisp.api.operators.email.create` | `destructive` | Send Email To Website Operators. |
| `operators.list.list` | `crisp.api.operators.list.list` | `read` | List Website Operators. |
| `people.check` | `crisp.api.people.check` | `read` | Check If People Profile Exists. |
| `people.conversationsList.list` | `crisp.api.people.conversationsList.list` | `read` | List People Conversations. |
| `people.create` | `crisp.api.people.create` | `write` | Add New People Profile. |
| `people.data.get` | `crisp.api.people.data.get` | `read` | Get People Data (GET /v1/website/{website_id}/people/data/{people_id}). |
| `people.data.replace` | `crisp.api.people.data.replace` | `write` | Save People Data (PUT /v1/website/{website_id}/people/data/{people_id}). |
| `people.data.update` | `crisp.api.people.data.update` | `write` | Update People Data (PATCH /v1/website/{website_id}/people/data/{people_id}). |
| `people.delete` | `crisp.api.people.delete` | `destructive` | Remove People Profile. |
| `people.events.create` | `crisp.api.people.events.create` | `write` | Add A People Event (POST /v1/website/{website_id}/people/events/{people_id}). |
| `people.eventsList.list` | `crisp.api.people.eventsList.list` | `read` | List People Events (GET /v1/website/{website_id}/people/events/{people_id}/list/{page_number}). |
| `people.get` | `crisp.api.people.get` | `read` | Get People Profile (GET /v1/website/{website_id}/people/profile/{people_id}). |
| `people.list` | `crisp.api.people.list` | `read` | List People Profiles. |
| `people.replace` | `crisp.api.people.replace` | `write` | Save People Profile. |
| `people.stats.get` | `crisp.api.people.stats.get` | `read` | Get People Statistics. |
| `people.subscription.get` | `crisp.api.people.subscription.get` | `read` | Get People Subscription Status. |
| `people.subscription.update` | `crisp.api.people.subscription.update` | `write` | Update People Subscription Status. |
| `people.suggestData.delete` | `crisp.api.people.suggestData.delete` | `destructive` | Delete Suggested People Data Key. |
| `people.suggestData.list` | `crisp.api.people.suggestData.list` | `read` | List Suggested People Data Keys. |
| `people.suggestEvent.delete` | `crisp.api.people.suggestEvent.delete` | `destructive` | Delete Suggested People Event. |
| `people.suggestEvents.list` | `crisp.api.people.suggestEvents.list` | `read` | List Suggested People Events. |
| `people.suggestSegment.delete` | `crisp.api.people.suggestSegment.delete` | `destructive` | Delete Suggested People Segment. |
| `people.suggestSegments.list` | `crisp.api.people.suggestSegments.list` | `read` | List Suggested People Segments. |
| `people.update` | `crisp.api.people.update` | `write` | Update People Profile. |
| `plans.subscription.get` | `crisp.api.plans.subscription.get` | `read` | Get Plan Subscription For A Website. |
| `plugin.connectAccount.get` | `crisp.api.plugin.connectAccount.get` | `read` | Get Connect Account. |
| `plugin.connectEndpoints.get` | `crisp.api.plugin.connectEndpoints.get` | `read` | Get Connect Endpoints. |
| `plugin.connectSession.check` | `crisp.api.plugin.connectSession.check` | `read` | Check Connect Session Validity. |
| `plugin.connectWebsitesAll.list` | `crisp.api.plugin.connectWebsitesAll.list` | `read` | List All Connect Websites. |
| `plugin.connectWebsitesSince.list` | `crisp.api.plugin.connectWebsitesSince.list` | `read` | List Connect Websites Since. |
| `plugins.subscription.get` | `crisp.api.plugins.subscription.get` | `read` | Get Subscription Details. |
| `plugins.subscriptionSettings.get` | `crisp.api.plugins.subscriptionSettings.get` | `read` | Get Subscription Settings. |
| `plugins.subscriptionSettings.replace` | `crisp.api.plugins.subscriptionSettings.replace` | `write` | Save Subscription Settings. |
| `plugins.subscriptionSettings.update` | `crisp.api.plugins.subscriptionSettings.update` | `write` | Update Subscription Settings. |
| `settings.get` | `crisp.api.settings.get` | `read` | Get Website Settings. |
| `settings.update` | `crisp.api.settings.update` | `write` | Update Website Settings. |
| `team.check` | `crisp.api.team.check` | `read` | Check If Team Exists. |
| `team.get` | `crisp.api.team.get` | `read` | Get A Team (GET /v1/website/{website_id}/team/{team_id}). |
| `teams.list.list` | `crisp.api.teams.list.list` | `read` | List Teams (GET /v1/website/{website_id}/teams/list/{page_number}). |
| `verify.key.create` | `crisp.api.verify.key.create` | `write` | Roll Verify Key (POST /v1/website/{website_id}/verify/key). |
| `verify.key.get` | `crisp.api.verify.key.get` | `read` | Get Verify Key (GET /v1/website/{website_id}/verify/key). |
| `verify.settings.get` | `crisp.api.verify.settings.get` | `read` | Get Verify Settings. |
| `verify.settings.update` | `crisp.api.verify.settings.update` | `write` | Update Verify Settings. |
| `visitors.count.get` | `crisp.api.visitors.count.get` | `read` | Count Visitors (GET /v1/website/{website_id}/visitors/count). |
| `visitors.list.list` | `crisp.api.visitors.list.list` | `read` | List Visitors (GET /v1/website/{website_id}/visitors/list/{page_number}). |
| `visitors.map.get` | `crisp.api.visitors.map.get` | `read` | Pinpoint Visitors On A Map. |
| `visitors.token.get` | `crisp.api.visitors.token.get` | `read` | Get Session Identifier From Token. |
| `website.check` | `crisp.api.website.check` | `read` | Check If Website Exists. |
| `website.get` | `crisp.api.website.get` | `read` | Get A Website (GET /v1/website/{website_id}). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 73 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crisp

## License

Apache-2.0
