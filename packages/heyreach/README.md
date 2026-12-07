# @corsair-dev/heyreach

Manage HeyReach campaigns, lists, conversations, voice, and workspaces (101 operations).

## Install

```bash
pnpm add @corsair-dev/heyreach
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.checkKey` | `heyreach.api.account.checkKey` | `read` | Check If your API key is working. |
| `analytics.getByCampaign` | `heyreach.api.analytics.getByCampaign` | `read` | Gets the overall stats broken down per campaign for the specified filters. |
| `analytics.getOverall` | `heyreach.api.analytics.getOverall` | `read` | Gets the overall stats for the specified filters. |
| `blockedCompanies.addMany` | `heyreach.api.blockedCompanies.addMany` | `write` | Add up to **100** companies to your workspace's blacklist in one call. Leads working at a blacklisted company are excluded from your campaigns. |
| `blockedCompanies.list` | `heyreach.api.blockedCompanies.list` | `read` | Get a paginated collection of the blacklisted companies in your workspace, newest first. The blacklist is workspace-scoped - each workspace keeps its own, and an API key only ever sees its own workspace's entries. |
| `blockedCompanies.removeMany` | `heyreach.api.blockedCompanies.removeMany` | `destructive` | Remove up to **100** companies from your workspace's blacklist. |
| `blockedLeads.addMany` | `heyreach.api.blockedLeads.addMany` | `write` | Add up to **100** leads to your workspace's blacklist in one call. A blacklisted lead is excluded from your campaigns. |
| `blockedLeads.list` | `heyreach.api.blockedLeads.list` | `read` | Get a paginated collection of the blacklisted leads in your workspace, newest first. The blacklist is workspace-scoped - each workspace keeps its own, and an API key only ever sees its own workspace's entries. |
| `blockedLeads.removeMany` | `heyreach.api.blockedLeads.removeMany` | `destructive` | Remove up to **100** leads from your workspace's blacklist. |
| `campaignLeads.addMany` | `heyreach.api.campaignLeads.addMany` | `destructive` | Add leads to a campaign. Add up to 100 leads per request. If a LinkedIn account Idis specified in the AccountLeadPairs, that lead will be mapped to the accountin the campaign. Same as the **AddLeadsToCampaign** request, however this request returns counts for how many of the leads were added, how many were update and how many failed to be added. |
| `campaignLeads.addProfiles` | `heyreach.api.campaignLeads.addProfiles` | `destructive` | Add leads to a campaign. Add up to 100 leads per request. If a LinkedIn account Idis specified in the AccountLeadPairs, that lead will be mapped to the accountin the campaign. |
| `campaignLeads.list` | `heyreach.api.campaignLeads.list` | `read` | Gets the leads that are in a campaign. |
| `campaignLeads.stop` | `heyreach.api.campaignLeads.stop` | `destructive` | _Stops a lead in a campaign_. |
| `campaignLeads.updateCustomFields` | `heyreach.api.campaignLeads.updateCustomFields` | `write` | Update (upsert) custom fields on a lead in a campaign. Keys are field names, values are field values. |
| `campaigns.addSenders` | `heyreach.api.campaigns.addSenders` | `destructive` | Add LinkedIn accounts as senders to an existing campaign. Previously added senders remain unchanged. |
| `campaigns.create` | `heyreach.api.campaigns.create` | `write` | Creates a campaign in DRAFT status, with an optional sequence that may include voice notes. |
| `campaigns.createFromTemplate` | `heyreach.api.campaigns.createFromTemplate` | `write` | Creates a new campaign by cloning the sequence and schedule of an existing campaign (the template). |
| `campaigns.get` | `heyreach.api.campaigns.get` | `read` | Get a Campaign by id. |
| `campaigns.getSequence` | `heyreach.api.campaigns.getSequence` | `read` | Retrieves the current sequence (workflow) of a campaign with every message version in full - text and voice alike. |
| `campaigns.list` | `heyreach.api.campaigns.list` | `read` | Get a paginated collection of all campaigns. Get up to 100 campaigns per request. |
| `campaigns.listForLead` | `heyreach.api.campaigns.listForLead` | `read` | Gets Campaigns for a Lead. |
| `campaigns.pause` | `heyreach.api.campaigns.pause` | `write` | Pauses the specified campaign. |
| `campaigns.removeSenders` | `heyreach.api.campaigns.removeSenders` | `write` | Remove LinkedIn accounts from a campaign. |
| `campaigns.resume` | `heyreach.api.campaigns.resume` | `destructive` | Resumes the specified campaign. |
| `campaigns.start` | `heyreach.api.campaigns.start` | `destructive` | Activates a campaign that was created via **Create**. |
| `campaigns.updateAccounts` | `heyreach.api.campaigns.updateAccounts` | `destructive` | Replaces the entire list of LinkedIn sender accounts assigned to a campaign. |
| `campaigns.updateSchedule` | `heyreach.api.campaigns.updateSchedule` | `destructive` | Replaces the schedule of a campaign. |
| `campaigns.updateSequence` | `heyreach.api.campaigns.updateSequence` | `destructive` | Creates or fully replaces the sequence (workflow) of a campaign, voice steps included. |
| `campaigns.updateSettings` | `heyreach.api.campaigns.updateSettings` | `write` | Updates the general settings of a campaign: name, lead list, and exclusion options. |
| `connections.check` | `heyreach.api.connections.check` | `read` | Get my network data using HeyReach. |
| `connections.listForSender` | `heyreach.api.connections.listForSender` | `read` | GetMyNetworkForSender. |
| `conversations.get` | `heyreach.api.conversations.get` | `read` | Get a LinkedIn conversation with its messages by Id. |
| `conversations.list` | `heyreach.api.conversations.list` | `read` | Get a cursor-paginated collection of LinkedIn conversations. Up to 100 items per request. |
| `conversations.setSeen` | `heyreach.api.conversations.setSeen` | `write` | Mark a given conversation as seen or unseen based on the seen parameter. |
| `elevenLabsVoices.list` | `heyreach.api.elevenLabsVoices.list` | `read` | The workspace's imported ElevenLabs library, ordered by name. Reads what the last import, the daily library sync or **RefreshElevenLabsLibrary** stored; ElevenLabs is not called. The daily sync runs while a sender in the workspace uses an ElevenLabs voice. Assign a voice with **SetSenderVoice** by its `voiceId` (as `customVoiceId`) or its `elevenLabsVoiceId`. |
| `elevenLabsVoices.refresh` | `heyreach.api.elevenLabsVoices.refresh` | `write` | Re-sync the imported library with the workspace's ElevenLabs account: voices new in ElevenLabs are added, changed ones updated (including a new `availableUntil` date), removed ones dropped (an assigned one is kept and marked unavailable) and returned ones restored. No body. Answers the connection, in the shape **GetElevenLabsConnection** returns, and what the sync did. |
| `enrichment.getEmailJob` | `heyreach.api.enrichment.getEmailJob` | `read` | Polls the status of an email-enrichment job created via `enrich-email`. |
| `enrichment.startEmailJob` | `heyreach.api.enrichment.startEmailJob` | `destructive` | Creates an email-enrichment job for a single lead. |
| `leads.addTags` | `heyreach.api.leads.addTags` | `write` | Update leads data using HeyReach. |
| `leads.get` | `heyreach.api.leads.get` | `read` | Get leads data using HeyReach. |
| `leads.replaceTags` | `heyreach.api.leads.replaceTags` | `write` | Replaces Tags to Lead. |
| `leadTags.createMany` | `heyreach.api.leadTags.createMany` | `write` | Create one or multiple tags for your workspace. You can assign these tags to leads. Available colors: Blue, Green, Purple, Pink, Red, Cyan, Yellow, Orange. |
| `leadTags.listForLead` | `heyreach.api.leadTags.listForLead` | `read` | Get leads data using HeyReach. |
| `listCompanies.list` | `heyreach.api.listCompanies.list` | `read` | Get a paginated collection of companies from a company list. Get up to 1000 companies per request. |
| `listLeadProfiles.deleteMany` | `heyreach.api.listLeadProfiles.deleteMany` | `destructive` | Deletes the specified leads from a lead list by LinkedIn profile url. |
| `listLeads.addMany` | `heyreach.api.listLeads.addMany` | `write` | Add leads to a lead list. Add up to 100 leads per request. Same as the **AddLeadsToList** request, however this request returns counts for how many of the leads were added, how many were update and how many failed to be added. |
| `listLeads.addProfiles` | `heyreach.api.listLeads.addProfiles` | `write` | Add leads to a lead list. Add up to 100 leads per request. |
| `listLeads.deleteMany` | `heyreach.api.listLeads.deleteMany` | `destructive` | Deletes the specified leads from a lead list. |
| `listLeads.list` | `heyreach.api.listLeads.list` | `read` | Get a paginated collection of leads from a lead list. Get up to 1000 leads per request. |
| `listLeads.updateCustomFields` | `heyreach.api.listLeads.updateCustomFields` | `write` | Update (upsert) custom fields on a lead in a list. Keys are field names, values are field values. |
| `lists.create` | `heyreach.api.lists.create` | `write` | Create an empty lead or company list. You pass the list name and the list type (**USER_LIST** or **COMPANY_LIST**). If the type value is left empty, a Lead list will be created by default. |
| `lists.get` | `heyreach.api.lists.get` | `read` | Get a lead or company list by Id. |
| `lists.list` | `heyreach.api.lists.list` | `read` | Get a paginated collection of all company and lead lists. Get up to 100 lists per request. |
| `lists.listForLead` | `heyreach.api.lists.listForLead` | `read` | Gets Lists for a Lead. |
| `messages.send` | `heyreach.api.messages.send` | `destructive` | Send a message to a LinkedIn conversation. |
| `organizationSenders.delete` | `heyreach.api.organizationSenders.delete` | `destructive` | Delete a LinkedIn account by its ID. This soft-deletes the LinkedIn account. |
| `organizationSenders.list` | `heyreach.api.organizationSenders.list` | `read` | Retrieve LinkedIn accounts across your organization. Supports pagination, optional `keyword` search and filtering by `workspaceIds` (empty/omitted returns all workspaces). Requires the Master (Organization) API Key. |
| `organizationSenders.moveToWorkspace` | `heyreach.api.organizationSenders.moveToWorkspace` | `write` | Move a LinkedIn account from its current workspace to another workspace. Requires the Master (Organization) API Key. |
| `organizationUsers.get` | `heyreach.api.organizationUsers.get` | `read` | Get information about a given user. |
| `organizationUsers.inviteAdmins` | `heyreach.api.organizationUsers.inviteAdmins` | `destructive` | Invite one or multiple users as admins in your organization. The invitation emails will not be sent, only an invitation URL is generated. You can send this URL to the relevant user in order to register them to HeyReach. |
| `organizationUsers.inviteManagers` | `heyreach.api.organizationUsers.inviteManagers` | `destructive` | Invite one or multiple users as managers in your organization. Manager users are special kind of users that exist outside your organization and are invited to specific workspaces. These users will not be part of you organization and only have access to the specified workspaces. These users are automatically added to your workspace and don't need to register. |
| `organizationUsers.inviteMembers` | `heyreach.api.organizationUsers.inviteMembers` | `destructive` | Invite one or multiple users in your organization. Specify the relevant permissions for each invited user. The invitation emails will not be sent, only an invitation URL is generated. You can send this URL to the relevant user in order to register them to HeyReach. |
| `organizationUsers.list` | `heyreach.api.organizationUsers.list` | `read` | Get all existing and invited users in your organization. Filter by role and invitation status. |
| `senders.connect` | `heyreach.api.senders.connect` | `write` | Connect a LinkedIn account using username and password. Returns immediately; poll GetAccountStatus to track progress. Provide either proxyCountryCode or customProxy, not both. Requires the Account Login API feature. |
| `senders.delete` | `heyreach.api.senders.delete` | `destructive` | Remove a LinkedIn account. With force=true the account is first removed from all active campaigns before deletion. |
| `senders.get` | `heyreach.api.senders.get` | `read` | Get a LinkedIn account by id. |
| `senders.getProxy` | `heyreach.api.senders.getProxy` | `read` | Get the proxy assigned to a LinkedIn account. Returns only the country code for platform-managed proxies, or full connection details for custom proxies. |
| `senders.getProxyCountries` | `heyreach.api.senders.getProxyCountries` | `read` | Get all supported proxy country codes usable when connecting an account. |
| `senders.getStatus` | `heyreach.api.senders.getStatus` | `read` | Get the current connection status of a LinkedIn account. Cached for 10 seconds. Poll after Connect, ConnectWithCookies, Reconnect, or Resync. |
| `senders.list` | `heyreach.api.senders.list` | `read` | Get a paginated collection of all LinkedIn accounts. Get up to 100 accounts per request. |
| `senders.reconnect` | `heyreach.api.senders.reconnect` | `write` | Reconnect an existing LinkedIn account using its stored credentials. Returns immediately; poll GetAccountStatus. |
| `senders.reloginRecruiter` | `heyreach.api.senders.reloginRecruiter` | `write` | Re-authenticate the Recruiter session. Account must be connected and have an active LinkedIn Recruiter subscription. |
| `senders.reloginSalesNavigator` | `heyreach.api.senders.reloginSalesNavigator` | `write` | Re-authenticate the Sales Navigator session. Account must be connected and have an active Sales Navigator subscription. |
| `senders.resync` | `heyreach.api.senders.resync` | `write` | Resync the profile of a LinkedIn account. Returns immediately; poll GetAccountStatus. |
| `senders.submitPin` | `heyreach.api.senders.submitPin` | `write` | Submit a PIN for an account awaiting PIN verification. 409 if the account is not awaiting a PIN. |
| `senders.updateInboxConfiguration` | `heyreach.api.senders.updateInboxConfiguration` | `write` | Update the inbox scrape configuration. Controls how far back inbox messages are synced when the account connects. inboxScrapeMode: 0 = AllTime, 1 = HeyReachOnly. |
| `senders.updateProxy` | `heyreach.api.senders.updateProxy` | `write` | Update the proxy assigned to a LinkedIn account. Provide either proxyCountryCode (platform-managed) or customProxy (your own). Providing both or neither returns 400. |
| `senderVoices.get` | `heyreach.api.senderVoices.get` | `read` | Get the voice assigned to a sender (LinkedIn account). |
| `senderVoices.remove` | `heyreach.api.senderVoices.remove` | `write` | Unassign the sender's voice. Succeeds when the sender has no voice. |
| `senderVoices.set` | `heyreach.api.senderVoices.set` | `write` | Assign a voice to a sender (LinkedIn account). Provide exactly one of `predefinedVoiceId`, `customVoiceId` or `elevenLabsVoiceId`. An ElevenLabs voice is assigned by its `voiceId` from **GetElevenLabsVoices** as `customVoiceId`, or by its ElevenLabs id as `elevenLabsVoiceId`, which is looked up in the workspace's imported library; ElevenLabs itself is not called. A voice with an `availableUntil` date can still be assigned until that date. |
| `voice.bulkCommit` | `heyreach.api.voice.bulkCommit` | `destructive` | Assign voices to many senders in one call. All or nothing: one invalid entry rejects the whole batch. Each entry takes exactly one of `predefinedVoiceId`, `customVoiceId` or `elevenLabsVoiceId`, under the same rules as **SetSenderVoice**. |
| `voice.getElevenLabsConnection` | `heyreach.api.voice.getElevenLabsConnection` | `read` | The workspace's ElevenLabs connection: its status, the last four characters of the key, when the library was last synced and how many imported voices it offers. Read-only: a key is connected in the app, and the key itself is never returned. Answers `200` with `isConnected` false when no key is connected, and also works while ElevenLabs voices are not enabled for the workspace. |
| `voiceClips.get` | `heyreach.api.voiceClips.get` | `read` | Read back a static voice clip by the `clipId` **UploadStaticClip** returned: its duration, its transcript and why a transcript is absent. Metadata only; the audio is not available through the API. |
| `voiceClips.list` | `heyreach.api.voiceClips.list` | `read` | List the workspace's uploaded static voice clips, newest first, so you can pick a `clipId` for a `STATIC` voice step without uploading one. Each item has the shape **GetStaticClip** returns; metadata only, never audio. |
| `voiceClips.upload` | `heyreach.api.voiceClips.upload` | `write` | Upload a static voice clip (your own recording, sent as is) for a `STATIC` voice step, as a multipart `file` part whose own `Content-Type` is the audio's MIME type. The clip may be at most **50 seconds** long and 25 MiB large. Returns the `clipId` to use in the sequence step, the measured duration and a best-effort transcript. Never clones a voice. The optional `name` part is not stored yet; identify a clip by its `clipId`. |
| `voiceMessages.download` | `heyreach.api.voiceMessages.download` | `read` | Download the audio of a voice message. Take the ids from **GetChatroom**: the conversation's `linkedInAccountId` as `accountId`, its `id` as `conversationId`, and the `messageId` of a message whose `type` is `voice_note`. |
| `voices.create` | `heyreach.api.voices.create` | `destructive` | Clone a custom voice from a recorded or uploaded audio sample of **15–30 seconds**, sent as a multipart `file` part whose own `Content-Type` is the audio's MIME type (`audio/mpeg`, `audio/mp3`, `audio/wav`, `audio/x-wav`, `audio/mp4`, `audio/m4a`, `audio/x-m4a`, `audio/ogg`, `audio/webm`, `audio/aac` or `audio/flac`). The file may be at most 25 MiB; a request body over 26 MiB is refused with a bare `413`. |
| `voices.delete` | `heyreach.api.voices.delete` | `destructive` | Delete one of the workspace's cloned voices and unassign it from every sender using it. |
| `voices.getUsage` | `heyreach.api.voices.getUsage` | `read` | Where a voice is in use: the LinkedIn accounts it is assigned to and whether any of them is in a running campaign. |
| `voices.list` | `heyreach.api.voices.list` | `read` | Get the workspace's voice library: every active predefined voice plus the workspace's own cloned voices, each with the LinkedIn accounts it is assigned to. An ElevenLabs voice is listed here only while a sender uses it; the whole imported ElevenLabs library is **GetElevenLabsVoices**. |
| `webhooks.create` | `heyreach.api.webhooks.create` | `write` | Update webhooks data using HeyReach. |
| `webhooks.delete` | `heyreach.api.webhooks.delete` | `destructive` | Update webhooks data using HeyReach. |
| `webhooks.get` | `heyreach.api.webhooks.get` | `read` | Get webhooks data using HeyReach. |
| `webhooks.list` | `heyreach.api.webhooks.list` | `read` | Get webhooks data using HeyReach. |
| `webhooks.update` | `heyreach.api.webhooks.update` | `write` | Update webhooks data using HeyReach. |
| `workspaceKeys.createMany` | `heyreach.api.workspaceKeys.createMany` | `destructive` | Generate new API/Integration (Make, Zapier, N8N etc...) keys in a given workspace. Available API key types: **PUBLIC, N8N, MAKE, ZAPIER, MCP**. |
| `workspaceKeys.list` | `heyreach.api.workspaceKeys.list` | `read` | Get Public API, Make, Zapier, N8N and other relevant integration keys for a given workspace. |
| `workspaces.create` | `heyreach.api.workspaces.create` | `write` | Create new workspace in your organization. |
| `workspaces.list` | `heyreach.api.workspaces.list` | `read` | List all workspaces in your organization. |
| `workspaces.update` | `heyreach.api.workspaces.update` | `write` | Update a given workspace in your organization. |
| `workspaceUsers.list` | `heyreach.api.workspaceUsers.list` | `read` | Get all users in a given workspace along with their role and permissions. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heyreach

## License

Apache-2.0
