# @corsair-dev/nylas

Manage Nylas v3 mail, drafts, calendars, events, contacts, scheduling and notetakers across connected grants.

## Install

```bash
pnpm add @corsair-dev/nylas
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.getMessageSendEvents` | `nylas.api.activity.getMessageSendEvents` | `read` | Return a message's delivery status |
| `activity.getMessageTrackingEvents` | `nylas.api.activity.getMessageTrackingEvents` | `read` | Return a message's opens and clicks |
| `activity.getSendEvent` | `nylas.api.activity.getSendEvent` | `read` | Return a send event |
| `activity.getTrackingEvent` | `nylas.api.activity.getTrackingEvent` | `read` | Return a tracking event |
| `activity.listSendEvents` | `nylas.api.activity.listSendEvents` | `read` | List send events |
| `activity.listTrackingEvents` | `nylas.api.activity.listTrackingEvents` | `read` | List tracking events |
| `alerts.createSendAlertRule` | `nylas.api.alerts.createSendAlertRule` | `destructive` | Create an alert rule |
| `alerts.deleteSendAlertRule` | `nylas.api.alerts.deleteSendAlertRule` | `destructive` | Delete an alert rule |
| `alerts.getSendAlertRule` | `nylas.api.alerts.getSendAlertRule` | `read` | Return an alert rule |
| `alerts.listSendAlertRules` | `nylas.api.alerts.listSendAlertRules` | `read` | List alert rules |
| `alerts.updateSendAlertRule` | `nylas.api.alerts.updateSendAlertRule` | `destructive` | Update an alert rule |
| `appNotetakers.cancelStandaloneNotetaker` | `nylas.api.appNotetakers.cancelStandaloneNotetaker` | `destructive` | Cancel standalone Notetaker before it joins |
| `appNotetakers.createNotetakerConfig` | `nylas.api.appNotetakers.createNotetakerConfig` | `destructive` | Create a Notetaker Configuration |
| `appNotetakers.deleteNotetakerConfig` | `nylas.api.appNotetakers.deleteNotetakerConfig` | `destructive` | Delete a Notetaker Configuration |
| `appNotetakers.deleteStandaloneNotetaker` | `nylas.api.appNotetakers.deleteStandaloneNotetaker` | `destructive` | Delete a standalone Notetaker |
| `appNotetakers.getAllNotetakerConfigs` | `nylas.api.appNotetakers.getAllNotetakerConfigs` | `read` | Return all Notetaker Configurations |
| `appNotetakers.getAllStandaloneNotetakers` | `nylas.api.appNotetakers.getAllStandaloneNotetakers` | `read` | Return all standalone Notetakers |
| `appNotetakers.getNotetakerConfig` | `nylas.api.appNotetakers.getNotetakerConfig` | `read` | Return a Notetaker Configuration |
| `appNotetakers.getStandaloneNotetaker` | `nylas.api.appNotetakers.getStandaloneNotetaker` | `read` | Return a standalone Notetaker |
| `appNotetakers.getStandaloneNotetakerHistory` | `nylas.api.appNotetakers.getStandaloneNotetakerHistory` | `read` | Return standalone Notetaker history |
| `appNotetakers.getStandaloneNotetakerMedia` | `nylas.api.appNotetakers.getStandaloneNotetakerMedia` | `read` | Return standalone Notetaker media links |
| `appNotetakers.inviteStandaloneNotetaker` | `nylas.api.appNotetakers.inviteStandaloneNotetaker` | `destructive` | Invite standalone Notetaker to meeting |
| `appNotetakers.postStandaloneNotetakerLeave` | `nylas.api.appNotetakers.postStandaloneNotetakerLeave` | `destructive` | Remove standalone Notetaker from meeting |
| `appNotetakers.updateNotetakerConfig` | `nylas.api.appNotetakers.updateNotetakerConfig` | `destructive` | Update a Notetaker Configuration |
| `appNotetakers.updateStandaloneNotetaker` | `nylas.api.appNotetakers.updateStandaloneNotetaker` | `destructive` | Update standalone Notetaker |
| `appTemplates.createAppLevelTemplate` | `nylas.api.appTemplates.createAppLevelTemplate` | `write` | Create a template |
| `appTemplates.deleteAppLevelTemplate` | `nylas.api.appTemplates.deleteAppLevelTemplate` | `destructive` | Delete a template |
| `appTemplates.getAppLevelTemplate` | `nylas.api.appTemplates.getAppLevelTemplate` | `read` | Return a template |
| `appTemplates.listAppLevelTemplates` | `nylas.api.appTemplates.listAppLevelTemplates` | `read` | Return all templates |
| `appTemplates.renderAppLevelTemplate` | `nylas.api.appTemplates.renderAppLevelTemplate` | `read` | Render a template |
| `appTemplates.renderTemplateHtml` | `nylas.api.appTemplates.renderTemplateHtml` | `read` | Render template as HTML |
| `appTemplates.updateAppLevelTemplate` | `nylas.api.appTemplates.updateAppLevelTemplate` | `write` | Update a template |
| `appWorkflows.createWorkflow` | `nylas.api.appWorkflows.createWorkflow` | `destructive` | Create a workflow |
| `appWorkflows.deleteWorkflow` | `nylas.api.appWorkflows.deleteWorkflow` | `destructive` | Delete a workflow |
| `appWorkflows.getWorkflow` | `nylas.api.appWorkflows.getWorkflow` | `read` | Return a workflow |
| `appWorkflows.listWorkflows` | `nylas.api.appWorkflows.listWorkflows` | `read` | Return all workflows |
| `appWorkflows.updateWorkflow` | `nylas.api.appWorkflows.updateWorkflow` | `destructive` | Update a workflow |
| `attachments.getAttachmentsId` | `nylas.api.attachments.getAttachmentsId` | `read` | Return Attachment metadata |
| `calendars.create` | `nylas.api.calendars.create` | `write` | Create a calendar |
| `calendars.deleteCalendarsId` | `nylas.api.calendars.deleteCalendarsId` | `destructive` | Delete a calendar |
| `calendars.getCalendarsId` | `nylas.api.calendars.getCalendarsId` | `read` | Return a calendar |
| `calendars.list` | `nylas.api.calendars.list` | `read` | Return all calendars |
| `calendars.postAvailability` | `nylas.api.calendars.postAvailability` | `read` | Get availability |
| `calendars.postCalendarsFreeBusy` | `nylas.api.calendars.postCalendarsFreeBusy` | `read` | Get free/busy schedule |
| `calendars.putCalendarsId` | `nylas.api.calendars.putCalendarsId` | `write` | Update a calendar |
| `contacts.create` | `nylas.api.contacts.create` | `write` | Create contact |
| `contacts.deleteContact` | `nylas.api.contacts.deleteContact` | `destructive` | Delete a contact |
| `contacts.getContact` | `nylas.api.contacts.getContact` | `read` | Return a contact |
| `contacts.list` | `nylas.api.contacts.list` | `read` | Return all contacts |
| `contacts.listContactGroups` | `nylas.api.contacts.listContactGroups` | `read` | Return all Contact Groups |
| `contacts.putContact` | `nylas.api.contacts.putContact` | `write` | Update a contact |
| `domains.createDomain` | `nylas.api.domains.createDomain` | `destructive` | Create domain |
| `domains.deleteDomain` | `nylas.api.domains.deleteDomain` | `destructive` | Delete domain |
| `domains.getDomain` | `nylas.api.domains.getDomain` | `read` | Get domain |
| `domains.getDomainInfo` | `nylas.api.domains.getDomainInfo` | `destructive` | Get domain info |
| `domains.listDomains` | `nylas.api.domains.listDomains` | `read` | List domains |
| `domains.sendTransactionalEmail` | `nylas.api.domains.sendTransactionalEmail` | `destructive` | Send a transactional email |
| `domains.updateDomain` | `nylas.api.domains.updateDomain` | `destructive` | Update domain |
| `domains.verifyDomain` | `nylas.api.domains.verifyDomain` | `destructive` | Verify domain |
| `drafts.create` | `nylas.api.drafts.create` | `write` | Create a Draft |
| `drafts.deleteDraftsId` | `nylas.api.drafts.deleteDraftsId` | `destructive` | Delete a Draft |
| `drafts.getDraftId` | `nylas.api.drafts.getDraftId` | `read` | Return a Draft |
| `drafts.list` | `nylas.api.drafts.list` | `read` | Return all Drafts |
| `drafts.putDraftsId` | `nylas.api.drafts.putDraftsId` | `write` | Update a draft |
| `drafts.send` | `nylas.api.drafts.send` | `destructive` | Send a Draft |
| `events.batchEvents` | `nylas.api.events.batchEvents` | `destructive` | Create, update, and delete events in a batch |
| `events.create` | `nylas.api.events.create` | `destructive` | Create an event |
| `events.deleteEventsId` | `nylas.api.events.deleteEventsId` | `destructive` | Delete an event |
| `events.getEventsId` | `nylas.api.events.getEventsId` | `read` | Return an event |
| `events.importEvents` | `nylas.api.events.importEvents` | `read` | Import events |
| `events.list` | `nylas.api.events.list` | `read` | Return all events |
| `events.putEventsId` | `nylas.api.events.putEventsId` | `destructive` | Update an event |
| `events.sendRsvp` | `nylas.api.events.sendRsvp` | `destructive` | Send RSVP |
| `folders.create` | `nylas.api.folders.create` | `write` | Create a Folder |
| `folders.deleteFoldersId` | `nylas.api.folders.deleteFoldersId` | `destructive` | Delete a Folder |
| `folders.getFoldersId` | `nylas.api.folders.getFoldersId` | `read` | Return a Folder |
| `folders.list` | `nylas.api.folders.list` | `read` | Return all folders |
| `folders.putFoldersId` | `nylas.api.folders.putFoldersId` | `write` | Update a folder |
| `grants.deleteGrantById` | `nylas.api.grants.deleteGrantById` | `destructive` | Delete a grant |
| `grants.getGrantById` | `nylas.api.grants.getGrantById` | `read` | Get a grant |
| `grants.list` | `nylas.api.grants.list` | `read` | Return all grants |
| `grants.patchGrantById` | `nylas.api.grants.patchGrantById` | `destructive` | Update a grant |
| `lists.addListItems` | `nylas.api.lists.addListItems` | `write` | Add items to a list |
| `lists.createList` | `nylas.api.lists.createList` | `write` | Create a list |
| `lists.deleteList` | `nylas.api.lists.deleteList` | `destructive` | Delete a list |
| `lists.getList` | `nylas.api.lists.getList` | `read` | Get a list |
| `lists.listListItems` | `nylas.api.lists.listListItems` | `read` | List items in a list |
| `lists.listLists` | `nylas.api.lists.listLists` | `read` | List lists |
| `lists.removeListItems` | `nylas.api.lists.removeListItems` | `destructive` | Remove items from a list |
| `lists.updateList` | `nylas.api.lists.updateList` | `write` | Update a list |
| `messages.cleanMessages` | `nylas.api.messages.cleanMessages` | `read` | Clean messages |
| `messages.deleteAScheduledMessage` | `nylas.api.messages.deleteAScheduledMessage` | `destructive` | Cancel a scheduled message |
| `messages.deleteMessage` | `nylas.api.messages.deleteMessage` | `destructive` | Delete a message |
| `messages.getMessagesId` | `nylas.api.messages.getMessagesId` | `read` | Return a Message |
| `messages.getScheduleById` | `nylas.api.messages.getScheduleById` | `read` | Return a scheduled message |
| `messages.getSchedules` | `nylas.api.messages.getSchedules` | `read` | Return scheduled messages |
| `messages.list` | `nylas.api.messages.list` | `read` | Return all Messages |
| `messages.postSmartCompose` | `nylas.api.messages.postSmartCompose` | `destructive` | Compose a message |
| `messages.postSmartComposeReply` | `nylas.api.messages.postSmartComposeReply` | `destructive` | Compose a reply |
| `messages.putMessagesId` | `nylas.api.messages.putMessagesId` | `write` | Update message attributes |
| `messages.send` | `nylas.api.messages.send` | `destructive` | Send a Message |
| `metrics.getSendBreakdown` | `nylas.api.metrics.getSendBreakdown` | `read` | Return send metrics by domain or sender |
| `metrics.getSendSummary` | `nylas.api.metrics.getSendSummary` | `read` | Return a sending health summary |
| `metrics.getSendTimeseries` | `nylas.api.metrics.getSendTimeseries` | `read` | Return send metrics over time |
| `metrics.getTrackingBreakdown` | `nylas.api.metrics.getTrackingBreakdown` | `read` | Return engagement by domain or sender |
| `metrics.getTrackingSummary` | `nylas.api.metrics.getTrackingSummary` | `read` | Return an engagement summary |
| `metrics.getTrackingTimeseries` | `nylas.api.metrics.getTrackingTimeseries` | `read` | Return engagement over time |
| `notetakers.cancelNotetaker` | `nylas.api.notetakers.cancelNotetaker` | `destructive` | Cancel Notetaker before it joins |
| `notetakers.deleteNotetaker` | `nylas.api.notetakers.deleteNotetaker` | `destructive` | Delete a Notetaker |
| `notetakers.getAllNotetakers` | `nylas.api.notetakers.getAllNotetakers` | `read` | Return all Notetakers |
| `notetakers.getNotetaker` | `nylas.api.notetakers.getNotetaker` | `read` | Return a Notetaker |
| `notetakers.getNotetakerHistory` | `nylas.api.notetakers.getNotetakerHistory` | `read` | Return Notetaker history |
| `notetakers.getNotetakerMedia` | `nylas.api.notetakers.getNotetakerMedia` | `read` | Return Notetaker media links |
| `notetakers.inviteNotetaker` | `nylas.api.notetakers.inviteNotetaker` | `destructive` | Invite Notetaker to meeting |
| `notetakers.postNotetakerLeave` | `nylas.api.notetakers.postNotetakerLeave` | `destructive` | Remove Notetaker from meeting |
| `notetakers.updateNotetaker` | `nylas.api.notetakers.updateNotetaker` | `destructive` | Update scheduled Notetaker |
| `policies.createPolicy` | `nylas.api.policies.createPolicy` | `destructive` | Create a policy |
| `policies.deletePolicy` | `nylas.api.policies.deletePolicy` | `destructive` | Delete a policy |
| `policies.getPolicy` | `nylas.api.policies.getPolicy` | `read` | Get a policy |
| `policies.listPolicies` | `nylas.api.policies.listPolicies` | `read` | List policies |
| `policies.updatePolicy` | `nylas.api.policies.updatePolicy` | `destructive` | Update a policy |
| `providers.detectProviderByEmail` | `nylas.api.providers.detectProviderByEmail` | `write` | Detect provider |
| `resources.listRoomResources` | `nylas.api.resources.listRoomResources` | `read` | Return room resource information |
| `ruleEvaluations.listRuleEvaluations` | `nylas.api.ruleEvaluations.listRuleEvaluations` | `read` | List rule evaluations |
| `rules.createRule` | `nylas.api.rules.createRule` | `destructive` | Create a rule |
| `rules.deleteRule` | `nylas.api.rules.deleteRule` | `destructive` | Delete a rule |
| `rules.getRule` | `nylas.api.rules.getRule` | `read` | Get a rule |
| `rules.listRules` | `nylas.api.rules.listRules` | `read` | List rules |
| `rules.updateRule` | `nylas.api.rules.updateRule` | `destructive` | Update a rule |
| `scheduling.createGroupEvent` | `nylas.api.scheduling.createGroupEvent` | `destructive` | Create group event |
| `scheduling.deleteBookingsId` | `nylas.api.scheduling.deleteBookingsId` | `destructive` | Delete a booking |
| `scheduling.deleteConfigurationsId` | `nylas.api.scheduling.deleteConfigurationsId` | `destructive` | Delete a Configuration |
| `scheduling.deleteGroupEvent` | `nylas.api.scheduling.deleteGroupEvent` | `destructive` | Delete a group event |
| `scheduling.getAvailability` | `nylas.api.scheduling.getAvailability` | `read` | Get availability |
| `scheduling.getBookingsId` | `nylas.api.scheduling.getBookingsId` | `read` | Return a booking |
| `scheduling.getConfigurations` | `nylas.api.scheduling.getConfigurations` | `read` | Return all Configuration objects |
| `scheduling.getConfigurationsId` | `nylas.api.scheduling.getConfigurationsId` | `read` | Return a Configuration |
| `scheduling.getGroupEvents` | `nylas.api.scheduling.getGroupEvents` | `read` | Get all group events |
| `scheduling.importGroupEvents` | `nylas.api.scheduling.importGroupEvents` | `destructive` | Import group events |
| `scheduling.patchBookingsId` | `nylas.api.scheduling.patchBookingsId` | `destructive` | Reschedule a booking |
| `scheduling.postBookings` | `nylas.api.scheduling.postBookings` | `destructive` | Book an event |
| `scheduling.postConfigurations` | `nylas.api.scheduling.postConfigurations` | `write` | Create Configuration |
| `scheduling.putBookingsId` | `nylas.api.scheduling.putBookingsId` | `destructive` | Confirm a booking |
| `scheduling.putConfigurationsId` | `nylas.api.scheduling.putConfigurationsId` | `write` | Update Configuration |
| `scheduling.putGroupEvent` | `nylas.api.scheduling.putGroupEvent` | `destructive` | Update a group event |
| `scheduling.validateTimeSlot` | `nylas.api.scheduling.validateTimeSlot` | `read` | Validate time slot |
| `settings.deleteGrantSetting` | `nylas.api.settings.deleteGrantSetting` | `destructive` | Delete a grant setting |
| `settings.getGrantSetting` | `nylas.api.settings.getGrantSetting` | `read` | Get a grant setting |
| `settings.getGrantSettings` | `nylas.api.settings.getGrantSettings` | `read` | Get grant settings |
| `settings.putGrantSetting` | `nylas.api.settings.putGrantSetting` | `destructive` | Create or replace a grant setting |
| `signatures.deleteSignature` | `nylas.api.signatures.deleteSignature` | `destructive` | Delete a signature |
| `signatures.getSignature` | `nylas.api.signatures.getSignature` | `read` | Return a signature |
| `signatures.listSignatures` | `nylas.api.signatures.listSignatures` | `read` | Return all signatures |
| `signatures.postSignature` | `nylas.api.signatures.postSignature` | `write` | Create a signature |
| `signatures.putSignature` | `nylas.api.signatures.putSignature` | `write` | Update a signature |
| `templates.createGrantLevelTemplate` | `nylas.api.templates.createGrantLevelTemplate` | `destructive` | Create a template |
| `templates.deleteGrantLevelTemplate` | `nylas.api.templates.deleteGrantLevelTemplate` | `destructive` | Delete a template |
| `templates.getGrantLevelTemplate` | `nylas.api.templates.getGrantLevelTemplate` | `read` | Return a template |
| `templates.getGrantLevelTemplates` | `nylas.api.templates.getGrantLevelTemplates` | `read` | Return all templates |
| `templates.renderGrantLevelTemplate` | `nylas.api.templates.renderGrantLevelTemplate` | `read` | Render a template |
| `templates.renderGrantLevelTemplateHtml` | `nylas.api.templates.renderGrantLevelTemplateHtml` | `read` | Render template as HTML |
| `templates.updateGrantLevelTemplate` | `nylas.api.templates.updateGrantLevelTemplate` | `destructive` | Update a template |
| `threads.deleteThreadsId` | `nylas.api.threads.deleteThreadsId` | `destructive` | Delete a thread |
| `threads.getThreadsId` | `nylas.api.threads.getThreadsId` | `read` | Return a thread |
| `threads.list` | `nylas.api.threads.list` | `read` | Return all threads |
| `threads.putThreadsId` | `nylas.api.threads.putThreadsId` | `write` | Update a thread |
| `workflows.createGrantWorkflow` | `nylas.api.workflows.createGrantWorkflow` | `destructive` | Create a workflow |
| `workflows.deleteGrantWorkflow` | `nylas.api.workflows.deleteGrantWorkflow` | `destructive` | Delete a workflow |
| `workflows.getGrantWorkflow` | `nylas.api.workflows.getGrantWorkflow` | `read` | Get a workflow |
| `workflows.listGrantWorkflows` | `nylas.api.workflows.listGrantWorkflows` | `read` | Return all workflows |
| `workflows.updateGrantWorkflow` | `nylas.api.workflows.updateGrantWorkflow` | `destructive` | Update a workflow |
| `workspaces.autogroupWorkspace` | `nylas.api.workspaces.autogroupWorkspace` | `destructive` | Auto-group grants |
| `workspaces.createWorkspace` | `nylas.api.workspaces.createWorkspace` | `write` | Create a workspace |
| `workspaces.deleteWorkspace` | `nylas.api.workspaces.deleteWorkspace` | `destructive` | Delete a workspace |
| `workspaces.getAllWorkspaces` | `nylas.api.workspaces.getAllWorkspaces` | `read` | Return all workspaces |
| `workspaces.getWorkspace` | `nylas.api.workspaces.getWorkspace` | `read` | Return a workspace |
| `workspaces.manuallyAssignWorkspace` | `nylas.api.workspaces.manuallyAssignWorkspace` | `destructive` | Update workspace assignments |
| `workspaces.updateWorkspace` | `nylas.api.workspaces.updateWorkspace` | `write` | Update a workspace |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nylas

## License

Apache-2.0
