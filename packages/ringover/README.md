# @corsair-dev/ringover

Manage Ringover calls, SMS, WhatsApp, campaigns, contacts, teams and workflows, and receive signed notifications.

## Install

```bash
pnpm add @corsair-dev/ringover
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blacklist.deleteBlacklistsNumbersPhonenumber` | `ringover.api.blacklist.deleteBlacklistsNumbersPhonenumber` | `destructive` | Remove a number from the team blacklist |
| `blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber` | `ringover.api.blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber` | `destructive` | Remove a number from a user's blacklist |
| `blacklist.getBlacklistsNumbers` | `ringover.api.blacklist.getBlacklistsNumbers` | `read` | List team-wide blacklisted numbers |
| `blacklist.getBlacklistsNumbersPhonenumber` | `ringover.api.blacklist.getBlacklistsNumbersPhonenumber` | `read` | Check if a number is in the team blacklist |
| `blacklist.getUsersUseridBlacklistsNumbers` | `ringover.api.blacklist.getUsersUseridBlacklistsNumbers` | `read` | Get a user's personal blacklist |
| `blacklist.getUsersUseridBlacklistsNumbersPhonenumber` | `ringover.api.blacklist.getUsersUseridBlacklistsNumbersPhonenumber` | `read` | Check if a number is in a user's blacklist |
| `blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment` | `ringover.api.blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment` | `write` | Update the comment on a team blacklisted number |
| `blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment` | `ringover.api.blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment` | `write` | Update the comment on a user's blacklisted number |
| `blacklist.postBlacklistsNumbers` | `ringover.api.blacklist.postBlacklistsNumbers` | `write` | Add a number to the team blacklist |
| `blacklist.postUsersUseridBlacklistsNumbers` | `ringover.api.blacklist.postUsersUseridBlacklistsNumbers` | `write` | Add a number to a user's blacklist |
| `callbacks.postCallback` | `ringover.api.callbacks.postCallback` | `destructive` | Initiate a callback between two numbers |
| `callbacks.postIvrsIvridCallback` | `ringover.api.callbacks.postIvrsIvridCallback` | `destructive` | Initiate a callback through an IVR |
| `calls.archiveCallLogs` | `ringover.api.calls.archiveCallLogs` | `destructive` | Archive call logs |
| `calls.deleteCallsCallid` | `ringover.api.calls.deleteCallsCallid` | `destructive` | Archive a call by call ID |
| `calls.deleteCallsCallidChannelsChannelid` | `ringover.api.calls.deleteCallsCallidChannelsChannelid` | `destructive` | Archive a specific call channel |
| `calls.getCalls` | `ringover.api.calls.getCalls` | `read` | List terminated calls |
| `calls.getCallsCallid` | `ringover.api.calls.getCallsCallid` | `read` | Get a specific call by ID |
| `calls.getCallsCallidSurveys` | `ringover.api.calls.getCallsCallidSurveys` | `read` | Get survey answers for a call |
| `calls.postCalls` | `ringover.api.calls.postCalls` | `read` | List terminated calls with advanced filters |
| `calls.postCallsCurrent` | `ringover.api.calls.postCallsCurrent` | `read` | List current (live) calls |
| `campaigns.deleteCampaignsCallCampaignscalllistuuidGroups` | `ringover.api.campaigns.deleteCampaignsCallCampaignscalllistuuidGroups` | `destructive` | Remove groups from a campaign |
| `campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers` | `ringover.api.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers` | `destructive` | Remove contacts from a campaign's call queue |
| `campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns` | `ringover.api.campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns` | `destructive` | Delete a custom data column from campaign contacts |
| `campaigns.deleteCampaignsCallCampaignscalllistuuidTags` | `ringover.api.campaigns.deleteCampaignsCallCampaignscalllistuuidTags` | `destructive` | Remove all tags from a campaign |
| `campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid` | `ringover.api.campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid` | `destructive` | Remove a specific tag from a campaign |
| `campaigns.deleteCampaignsCallCampaignscalllistuuidUsers` | `ringover.api.campaigns.deleteCampaignsCallCampaignscalllistuuidUsers` | `destructive` | Remove users from a campaign |
| `campaigns.getCampaignsCall` | `ringover.api.campaigns.getCampaignsCall` | `read` | List all outbound call campaigns |
| `campaigns.getCampaignsCallCampaignscalllistuuid` | `ringover.api.campaigns.getCampaignsCallCampaignscalllistuuid` | `read` | Get a specific campaign by UUID |
| `campaigns.getCampaignsCallCampaignscalllistuuidGroups` | `ringover.api.campaigns.getCampaignsCallCampaignscalllistuuidGroups` | `read` | List groups assigned to a campaign |
| `campaigns.getCampaignsCallCampaignscalllistuuidLogs` | `ringover.api.campaigns.getCampaignsCallCampaignscalllistuuidLogs` | `read` | Get campaign audit logs |
| `campaigns.getCampaignsCallCampaignscalllistuuidNumbers` | `ringover.api.campaigns.getCampaignsCallCampaignscalllistuuidNumbers` | `read` | List contacts in a campaign's call queue |
| `campaigns.getCampaignsCallCampaignscalllistuuidUsers` | `ringover.api.campaigns.getCampaignsCallCampaignscalllistuuidUsers` | `read` | List users assigned to a campaign |
| `campaigns.getCampaignsCallUser` | `ringover.api.campaigns.getCampaignsCallUser` | `read` | List active campaigns assigned to the current user |
| `campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry` | `destructive` | Update maximum retry attempts |
| `campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname` | `destructive` | Rename a campaign |
| `campaigns.patchCampaignsCallCampaignscalllistuuidNumbers` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbers` | `destructive` | Update metadata for campaign contacts |
| `campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename` | `destructive` | Rename a custom data column in campaign contacts |
| `campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch` | `destructive` | Swap the position of two custom columns |
| `campaigns.patchCampaignsCallCampaignscalllistuuidStart` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidStart` | `destructive` | Start a campaign |
| `campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit` | `destructive` | Edit a campaign's scheduled start date |
| `campaigns.patchCampaignsCallCampaignscalllistuuidStop` | `ringover.api.campaigns.patchCampaignsCallCampaignscalllistuuidStop` | `destructive` | Stop a running campaign |
| `campaigns.postCampaignsCallCampaignscalllistuuidGroups` | `ringover.api.campaigns.postCampaignsCallCampaignscalllistuuidGroups` | `destructive` | Assign groups to a campaign |
| `campaigns.postCampaignsCallCampaignscalllistuuidNumbers` | `ringover.api.campaigns.postCampaignsCallCampaignscalllistuuidNumbers` | `destructive` | Add contacts to a campaign's call queue |
| `campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns` | `ringover.api.campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns` | `destructive` | Add a custom data column to campaign contacts |
| `campaigns.postCampaignsCallCampaignscalllistuuidReset` | `ringover.api.campaigns.postCampaignsCallCampaignscalllistuuidReset` | `destructive` | Reset a campaign to its initial state |
| `campaigns.postCampaignsCallCampaignscalllistuuidUsers` | `ringover.api.campaigns.postCampaignsCallCampaignscalllistuuidUsers` | `destructive` | Assign individual users to a campaign |
| `campaigns.putCampaignsCallCampaignscalllistuuidScript` | `ringover.api.campaigns.putCampaignsCallCampaignscalllistuuidScript` | `destructive` | Assign or remove a call script |
| `campaigns.putCampaignsCallCampaignscalllistuuidTags` | `ringover.api.campaigns.putCampaignsCallCampaignscalllistuuidTags` | `destructive` | Replace all tags on a campaign |
| `channels.postChannelsChannelidEventsDtmf` | `ringover.api.channels.postChannelsChannelidEventsDtmf` | `destructive` | Send DTMF tones during a live call |
| `channels.postChannelsChannelidEventsHangup` | `ringover.api.channels.postChannelsChannelidEventsHangup` | `destructive` | Hang up a live call channel |
| `channels.postChannelsChannelidEventsHoldToggle` | `ringover.api.channels.postChannelsChannelidEventsHoldToggle` | `write` | Toggle hold on a live call channel |
| `channels.postChannelsChannelidEventsMuteToggle` | `ringover.api.channels.postChannelsChannelidEventsMuteToggle` | `write` | Toggle mute on a live call channel |
| `channels.postChannelsChannelidEventsRecordToggle` | `ringover.api.channels.postChannelsChannelidEventsRecordToggle` | `destructive` | Toggle recording on a live call channel |
| `channels.postChannelsChannelidEventsTransfer` | `ringover.api.channels.postChannelsChannelidEventsTransfer` | `destructive` | Transfer a live call to another number or user |
| `conferences.getConferences` | `ringover.api.conferences.getConferences` | `read` | List all conference rooms |
| `conferences.getConferencesConferenceid` | `ringover.api.conferences.getConferencesConferenceid` | `read` | Get a conference room by ID |
| `conferences.patchConferencesConferenceidPincodePincodeid` | `ringover.api.conferences.patchConferencesConferenceidPincodePincodeid` | `destructive` | Update a conference participant PIN code |
| `contacts.deleteContactsContactid` | `ringover.api.contacts.deleteContactsContactid` | `destructive` | Delete a contact |
| `contacts.deleteContactsContactidNumbers` | `ringover.api.contacts.deleteContactsContactidNumbers` | `destructive` | Delete all phone numbers of a contact |
| `contacts.deleteContactsContactidNumbersNumber` | `ringover.api.contacts.deleteContactsContactidNumbersNumber` | `destructive` | Delete a specific phone number from a contact |
| `contacts.getContacts` | `ringover.api.contacts.getContacts` | `read` | List your contacts |
| `contacts.getContactsContactid` | `ringover.api.contacts.getContactsContactid` | `read` | Get a specific contact |
| `contacts.patchContactsContactidCompanyCompany` | `ringover.api.contacts.patchContactsContactidCompanyCompany` | `write` | Update a contact's company |
| `contacts.patchContactsContactidFirstnameFirstname` | `ringover.api.contacts.patchContactsContactidFirstnameFirstname` | `write` | Update a contact's first name |
| `contacts.patchContactsContactidLastnameLastname` | `ringover.api.contacts.patchContactsContactidLastnameLastname` | `write` | Update a contact's last name |
| `contacts.patchContactsContactidSharedToggle` | `ringover.api.contacts.patchContactsContactidSharedToggle` | `write` | Toggle shared status of a contact |
| `contacts.postContacts` | `ringover.api.contacts.postContacts` | `write` | Retrieve or create contacts |
| `contacts.postContactsContactidNumbers` | `ringover.api.contacts.postContactsContactidNumbers` | `write` | Add phone number(s) to a contact |
| `contacts.putContactsContactid` | `ringover.api.contacts.putContactsContactid` | `write` | Update a contact |
| `contacts.putContactsContactidNumbersNumber` | `ringover.api.contacts.putContactsContactidNumbersNumber` | `write` | Update a contact's phone number |
| `conversations.conversationDeleteArchive` | `ringover.api.conversations.conversationDeleteArchive` | `destructive` | Permanently archive a conversation (level 2) |
| `conversations.conversationPostArchive` | `ringover.api.conversations.conversationPostArchive` | `destructive` | Archive a conversation (level 1 — soft) |
| `conversations.conversationSetPurpose` | `ringover.api.conversations.conversationSetPurpose` | `destructive` | Set the purpose of a conversation |
| `conversations.getConversations` | `ringover.api.conversations.getConversations` | `read` | List conversations |
| `conversations.getConversationsConvid` | `ringover.api.conversations.getConversationsConvid` | `read` | Get a specific conversation |
| `conversations.getConversationsConvidMembers` | `ringover.api.conversations.getConversationsConvidMembers` | `read` | List members of a conversation |
| `conversations.postConversationsConvidRenameNewname` | `ringover.api.conversations.postConversationsConvidRenameNewname` | `destructive` | Rename a conversation |
| `conversations.postConversationsConvidUnarchive` | `ringover.api.conversations.postConversationsConvidUnarchive` | `destructive` | Unarchive a conversation |
| `empower.deleteEmpowerCalls` | `ringover.api.empower.deleteEmpowerCalls` | `destructive` | Delete analyzed calls or their media |
| `empower.deleteEmpowerFlagFlagidCallCalluuid` | `ringover.api.empower.deleteEmpowerFlagFlagidCallCalluuid` | `destructive` | Disassociate a flag from a call |
| `empower.getEmpowerCallCalluuid` | `ringover.api.empower.getEmpowerCallCalluuid` | `read` | Get call details by UUID |
| `empower.getEmpowerCallCalluuidMoments` | `ringover.api.empower.getEmpowerCallCalluuidMoments` | `read` | Get key moments detected in a call |
| `empower.getEmpowerCallCalluuidSummary` | `ringover.api.empower.getEmpowerCallCalluuidSummary` | `read` | Get AI-generated call summary |
| `empower.getEmpowerCalls` | `ringover.api.empower.getEmpowerCalls` | `read` | List analyzed calls |
| `empower.getEmpowerFlags` | `ringover.api.empower.getEmpowerFlags` | `read` | List team flags |
| `empower.getEmpowerPlatformPlatformnameChannelChannelid` | `ringover.api.empower.getEmpowerPlatformPlatformnameChannelChannelid` | `read` | Get call UUID from platform and channel |
| `empower.getSummaryByDateOrUserID` | `ringover.api.empower.getSummaryByDateOrUserID` | `read` | Retrieve call summaries by date range or user |
| `empower.postEmpowerAnalytics` | `ringover.api.empower.postEmpowerAnalytics` | `read` | Download Empower analytics and statistics |
| `empower.postEmpowerChat` | `ringover.api.empower.postEmpowerChat` | `destructive` | Send a message to Empower AI chat |
| `empower.postEmpowerFlagFlagidCallCalluuid` | `ringover.api.empower.postEmpowerFlagFlagidCallCalluuid` | `write` | Associate a flag with a call |
| `empower.postEmpowerLogsCalls` | `ringover.api.empower.postEmpowerLogsCalls` | `read` | Get Empower call logs |
| `groups.deleteGroupsGroupidUsers` | `ringover.api.groups.deleteGroupsGroupidUsers` | `destructive` | Remove users from a group |
| `groups.getGroups` | `ringover.api.groups.getGroups` | `read` | List groups |
| `groups.getGroupsGroupid` | `ringover.api.groups.getGroupsGroupid` | `read` | Get a group by ID |
| `groups.patchGroupsGroupidIsjumperToggle` | `ringover.api.groups.patchGroupsGroupidIsjumperToggle` | `write` | Toggle free access on a group |
| `groups.patchGroupsGroupidUsersUseridRingDurationRingduration` | `ringover.api.groups.patchGroupsGroupidUsersUseridRingDurationRingduration` | `write` | Update ring duration for a user in a group |
| `groups.postGroupsGroupidUsers` | `ringover.api.groups.postGroupsGroupidUsers` | `write` | Add a user to a group |
| `ivrs.getIvrs` | `ringover.api.ivrs.getIvrs` | `read` | List IVRs (Interactive Voice Response) |
| `ivrs.getIvrsIvrid` | `ringover.api.ivrs.getIvrsIvrid` | `read` | Get an IVR by ID |
| `ivrs.getIvrsIvridScenarios` | `ringover.api.ivrs.getIvrsIvridScenarios` | `read` | List scenarios for a specific IVR |
| `ivrs.getIvrsIvridScenariosScenarioid` | `ringover.api.ivrs.getIvrsIvridScenariosScenarioid` | `read` | Get a specific scenario for an IVR |
| `ivrs.getScenarios` | `ringover.api.ivrs.getScenarios` | `read` | List all scenarios across all IVRs |
| `ivrs.getScenariosScenarioid` | `ringover.api.ivrs.getScenariosScenarioid` | `read` | Get a specific scenario by ID |
| `meets.createMeet` | `ringover.api.meets.createMeet` | `destructive` | Create an instant or scheduled meet |
| `meets.getMeetSession` | `ringover.api.meets.getMeetSession` | `read` | Get one live session of a meet |
| `meets.listMeetCalendar` | `ringover.api.meets.listMeetCalendar` | `read` | List the host's calendar meetings |
| `meets.listMeetEvents` | `ringover.api.meets.listMeetEvents` | `read` | List the host's meetings for one day |
| `meets.listMeetParticipants` | `ringover.api.meets.listMeetParticipants` | `read` | List participants of one meeting |
| `meets.listMeetSessions` | `ringover.api.meets.listMeetSessions` | `read` | List live sessions of one meet |
| `meets.listMeetsToday` | `ringover.api.meets.listMeetsToday` | `read` | List the host's meetings for today |
| `messages.conversationDeleteMessageArchive` | `ringover.api.messages.conversationDeleteMessageArchive` | `destructive` | Permanently archive a message (level 2) |
| `messages.conversationMessageUnarchive` | `ringover.api.messages.conversationMessageUnarchive` | `destructive` | Unarchive a message |
| `messages.conversationPostMessageArchive` | `ringover.api.messages.conversationPostMessageArchive` | `destructive` | Archive a message (level 1 — soft) |
| `messages.getConversationsConvidMessages` | `ringover.api.messages.getConversationsConvidMessages` | `read` | List messages from a conversation |
| `numbers.getNumbers` | `ringover.api.numbers.getNumbers` | `read` | List team phone numbers |
| `numbers.getNumbersNumber` | `ringover.api.numbers.getNumbersNumber` | `read` | Get a specific phone number's details |
| `numbers.patchNumbersNumber` | `ringover.api.numbers.patchNumbersNumber` | `destructive` | Assign a phone number to a user, IVR, or conference |
| `presences.getPresences` | `ringover.api.presences.getPresences` | `read` | List all team presences |
| `presences.getUsersUseridPresences` | `ringover.api.presences.getUsersUseridPresences` | `read` | Get a user's presence status |
| `profiles.getProfiles` | `ringover.api.profiles.getProfiles` | `read` | List all team profiles |
| `profiles.getProfilesProfileid` | `ringover.api.profiles.getProfilesProfileid` | `read` | Get a profile by ID |
| `sms.postPushSms` | `ringover.api.sms.postPushSms` | `destructive` | Send an SMS |
| `sms.postPushSmsV1` | `ringover.api.sms.postPushSmsV1` | `destructive` | Send a one-way SMS (admin only) |
| `sms.postSmsOptIn` | `ringover.api.sms.postSmsOptIn` | `destructive` | Opt a number back in to SMS |
| `sms.postSmsOptOut` | `ringover.api.sms.postSmsOptOut` | `destructive` | Opt a number out of SMS |
| `snoozes.getSnoozes` | `ringover.api.snoozes.getSnoozes` | `read` | List available snooze labels |
| `tags.getTags` | `ringover.api.tags.getTags` | `read` | List all call tags |
| `tags.getTagsTagid` | `ringover.api.tags.getTagsTagid` | `read` | Get a tag by ID |
| `tags.postTags` | `ringover.api.tags.postTags` | `write` | Create a new call tag |
| `task.postPublicTasksTeam` | `ringover.api.task.postPublicTasksTeam` | `read` | Get team tasks |
| `task.postPublicTasksTeamCreateBatch` | `ringover.api.task.postPublicTasksTeamCreateBatch` | `destructive` | Create a batch of tasks from a list of numbers |
| `teams.getTeamPlansData` | `ringover.api.teams.getTeamPlansData` | `read` | Get team subscription plans |
| `teams.getTeams` | `ringover.api.teams.getTeams` | `read` | Get team information |
| `transcriptions.getTranscriptions` | `ringover.api.transcriptions.getTranscriptions` | `read` | List call transcriptions |
| `transcriptions.getTranscriptionsCallid` | `ringover.api.transcriptions.getTranscriptionsCallid` | `read` | Get a single transcription by call ID |
| `users.deleteUsersUserid` | `ringover.api.users.deleteUsersUserid` | `destructive` | Delete or archive a user |
| `users.getUsers` | `ringover.api.users.getUsers` | `read` | List all team users |
| `users.getUsersUserid` | `ringover.api.users.getUsersUserid` | `read` | Get a user by ID |
| `users.getUsersUseridPlannings` | `ringover.api.users.getUsersUseridPlannings` | `read` | Get a user's weekly planning |
| `users.getUsersUseridSnoozeLog` | `ringover.api.users.getUsersUseridSnoozeLog` | `read` | Get a user's snooze history |
| `users.inviteUser` | `ringover.api.users.inviteUser` | `destructive` | Invite multiple users to the team |
| `users.postUsersUseridProfilesProfileid` | `ringover.api.users.postUsersUseridProfilesProfileid` | `write` | Assign a profile to a user |
| `users.putUsersUseridPlannings` | `ringover.api.users.putUsersUseridPlannings` | `write` | Replace a user's entire weekly planning |
| `users.putUsersUseridPlanningsDay` | `ringover.api.users.putUsersUseridPlanningsDay` | `write` | Replace a user's planning for a specific day |
| `users.putUsersUseridSnooze` | `ringover.api.users.putUsersUseridSnooze` | `write` | Set or clear a user's snooze status |
| `whatsapp.createWhatsappTemplate` | `ringover.api.whatsapp.createWhatsappTemplate` | `destructive` | Create a WhatsApp template |
| `whatsapp.deleteWhatsappTemplate` | `ringover.api.whatsapp.deleteWhatsappTemplate` | `destructive` | Delete a WhatsApp template |
| `whatsapp.getWhatsappAccounts` | `ringover.api.whatsapp.getWhatsappAccounts` | `read` | List WhatsApp accounts |
| `whatsapp.getWhatsappConversations` | `ringover.api.whatsapp.getWhatsappConversations` | `read` | List WhatsApp conversations |
| `whatsapp.getWhatsappMessages` | `ringover.api.whatsapp.getWhatsappMessages` | `read` | Get WhatsApp conversation messages |
| `whatsapp.getWhatsappTemplates` | `ringover.api.whatsapp.getWhatsappTemplates` | `read` | List templates for a WhatsApp account |
| `whatsapp.putWhatsappTemplate` | `ringover.api.whatsapp.putWhatsappTemplate` | `destructive` | Update a WhatsApp template |
| `whatsapp.sendWhatsappMessage` | `ringover.api.whatsapp.sendWhatsappMessage` | `destructive` | Send a WhatsApp message |
| `whatsapp.sendWhatsappTemplate` | `ringover.api.whatsapp.sendWhatsappTemplate` | `destructive` | Send a WhatsApp template message |
| `workflow.createWorkflowCampaign` | `ringover.api.workflow.createWorkflowCampaign` | `destructive` | Create a workflow campaign |
| `workflow.createWorkflowTemplate` | `ringover.api.workflow.createWorkflowTemplate` | `destructive` | Create a workflow template |
| `workflow.deleteWorkflowCampaign` | `ringover.api.workflow.deleteWorkflowCampaign` | `destructive` | Delete a workflow campaign that never ran |
| `workflow.editWorkflowTemplateDraft` | `ringover.api.workflow.editWorkflowTemplateDraft` | `destructive` | Replace the draft graph of a workflow template |
| `workflow.getWorkflowCampaign` | `ringover.api.workflow.getWorkflowCampaign` | `read` | Get a workflow campaign with its agents and counters |
| `workflow.getWorkflowLead` | `ringover.api.workflow.getWorkflowLead` | `read` | Get a workflow lead |
| `workflow.getWorkflowTemplate` | `ringover.api.workflow.getWorkflowTemplate` | `read` | Get a workflow template with its draft graph |
| `workflow.importWorkflowLeads` | `ringover.api.workflow.importWorkflowLeads` | `destructive` | Import leads into a workflow campaign (JSON) |
| `workflow.listWorkflowCampaigns` | `ringover.api.workflow.listWorkflowCampaigns` | `read` | List workflow campaigns |
| `workflow.listWorkflowCampaignSettingChanges` | `ringover.api.workflow.listWorkflowCampaignSettingChanges` | `read` | List recorded setting changes of a workflow campaign |
| `workflow.listWorkflowLeads` | `ringover.api.workflow.listWorkflowLeads` | `read` | List the leads of a workflow campaign |
| `workflow.listWorkflowTemplates` | `ringover.api.workflow.listWorkflowTemplates` | `read` | List workflow templates |
| `workflow.patchWorkflowCampaign` | `ringover.api.workflow.patchWorkflowCampaign` | `destructive` | Update a workflow campaign |
| `workflow.patchWorkflowTemplate` | `ringover.api.workflow.patchWorkflowTemplate` | `destructive` | Rename or archive a workflow template |
| `workflow.publishWorkflowTemplate` | `ringover.api.workflow.publishWorkflowTemplate` | `destructive` | Publish the draft of a workflow template |
| `workflow.setWorkflowCampaignStatus` | `ringover.api.workflow.setWorkflowCampaignStatus` | `destructive` | Start, pause or archive a workflow campaign |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ringover

## License

Apache-2.0
