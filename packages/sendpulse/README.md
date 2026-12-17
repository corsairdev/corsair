# @corsair-dev/sendpulse

Manage SendPulse audiences, campaigns, transactional email, messaging channels, courses, CRM records and automations.

## Install

```bash
pnpm add @corsair-dev/sendpulse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `a360.autorespondersConversions` | `sendpulse.api.a360.autorespondersConversions` | `read` | Get automation conversion stats |
| `a360.autorespondersConversionsAll` | `sendpulse.api.a360.autorespondersConversionsAll` | `read` | List all conversions |
| `a360.autorespondersConversionsGoal` | `sendpulse.api.a360.autorespondersConversionsGoal` | `read` | List conversions for a specific goal |
| `a360.autorespondersConversionsGoals` | `sendpulse.api.a360.autorespondersConversionsGoals` | `read` | List all goal conversions |
| `a360.autorespondersConversionsGroupStatFiltered` | `sendpulse.api.a360.autorespondersConversionsGroupStatFiltered` | `read` | Get conversion stats filtered by date range |
| `a360.autorespondersConversionsMainTrigger` | `sendpulse.api.a360.autorespondersConversionsMainTrigger` | `read` | List main trigger conversions |
| `a360.autorespondersGroupStatFiltered` | `sendpulse.api.a360.autorespondersGroupStatFiltered` | `read` | Get automation stats filtered by date range |
| `a360.autorespondersIndex` | `sendpulse.api.a360.autorespondersIndex` | `read` | Get statistics about an automation flow |
| `a360.autorespondersList` | `sendpulse.api.a360.autorespondersList` | `read` | List all automations |
| `a360.autorespondersTotalStats` | `sendpulse.api.a360.autorespondersTotalStats` | `read` | Get total automation stats |
| `a360.conversionsAllGroupStatFiltered` | `sendpulse.api.a360.conversionsAllGroupStatFiltered` | `read` | Get all conversions filtered by date range |
| `a360.conversionsGoalGroupStatFiltered` | `sendpulse.api.a360.conversionsGoalGroupStatFiltered` | `read` | Get specific goal conversions filtered by date range |
| `a360.conversionsGoalsGroupStatFiltered` | `sendpulse.api.a360.conversionsGoalsGroupStatFiltered` | `read` | Get all goals conversions filtered by date range |
| `a360.conversionsMainTriggerGroupStatFiltered` | `sendpulse.api.a360.conversionsMainTriggerGroupStatFiltered` | `read` | Get main trigger conversions filtered by date range |
| `a360.eventsDeleteLog` | `sendpulse.api.a360.eventsDeleteLog` | `destructive` | Delete event log entries |
| `a360.statsActionGroupStat` | `sendpulse.api.a360.statsActionGroupStat` | `read` | Get action operator summary stats |
| `a360.statsActionGroupStatFiltered` | `sendpulse.api.a360.statsActionGroupStatFiltered` | `read` | Get action stats filtered by date range |
| `a360.statsEmailAddresses` | `sendpulse.api.a360.statsEmailAddresses` | `read` | Get per-email stat records |
| `a360.statsEmailGroupStat` | `sendpulse.api.a360.statsEmailGroupStat` | `read` | Get email summary stats |
| `a360.statsEmailGroupStatFiltered` | `sendpulse.api.a360.statsEmailGroupStatFiltered` | `read` | Get email stats filtered by date range |
| `a360.statsFilterGroupStat` | `sendpulse.api.a360.statsFilterGroupStat` | `read` | Get filter operator summary stats |
| `a360.statsFilterGroupStatFiltered` | `sendpulse.api.a360.statsFilterGroupStatFiltered` | `read` | Get filter stats filtered by date range |
| `a360.statsFlowOperatorAddresses` | `sendpulse.api.a360.statsFlowOperatorAddresses` | `read` | Get per-contact flow operator stat records |
| `a360.statsGoalGroupStat` | `sendpulse.api.a360.statsGoalGroupStat` | `read` | Get goal operator summary stats |
| `a360.statsGoalGroupStatFiltered` | `sendpulse.api.a360.statsGoalGroupStatFiltered` | `read` | Get goal stats filtered by date range |
| `a360.statsMainTriggerAddresses` | `sendpulse.api.a360.statsMainTriggerAddresses` | `read` | Get subscriber list (paginated) |
| `a360.statsMainTriggerGroupStat` | `sendpulse.api.a360.statsMainTriggerGroupStat` | `read` | Get main trigger group stats |
| `a360.statsMainTriggerGroupStatFiltered` | `sendpulse.api.a360.statsMainTriggerGroupStatFiltered` | `read` | Get main trigger group stats (date filtered) |
| `a360.statsMessengerAddresses` | `sendpulse.api.a360.statsMessengerAddresses` | `read` | Get per-contact messenger stat records |
| `a360.statsMessengerGroupStat` | `sendpulse.api.a360.statsMessengerGroupStat` | `read` | Get messenger summary stats |
| `a360.statsMessengerGroupStatFiltered` | `sendpulse.api.a360.statsMessengerGroupStatFiltered` | `read` | Get messenger stats filtered by date range |
| `a360.statsPauseAddresses` | `sendpulse.api.a360.statsPauseAddresses` | `read` | Get contacts that passed the pause |
| `a360.statsPauseGroupStat` | `sendpulse.api.a360.statsPauseGroupStat` | `read` | Get pause operator summary stats |
| `a360.statsPauseGroupStatFiltered` | `sendpulse.api.a360.statsPauseGroupStatFiltered` | `read` | Get pause stats filtered by date range |
| `a360.statsPushAddresses` | `sendpulse.api.a360.statsPushAddresses` | `read` | Get per-contact push stat records |
| `a360.statsPushGroupStat` | `sendpulse.api.a360.statsPushGroupStat` | `read` | Get push summary stats |
| `a360.statsPushGroupStatFiltered` | `sendpulse.api.a360.statsPushGroupStatFiltered` | `read` | Get push stats filtered by date range |
| `a360.statsSmsAddresses` | `sendpulse.api.a360.statsSmsAddresses` | `read` | Get per-contact SMS stat records |
| `a360.statsSmsGroupStat` | `sendpulse.api.a360.statsSmsGroupStat` | `read` | Get SMS summary stats |
| `a360.statsSmsGroupStatFiltered` | `sendpulse.api.a360.statsSmsGroupStatFiltered` | `read` | Get SMS stats filtered by date range |
| `a360.statsTriggerGroupStat` | `sendpulse.api.a360.statsTriggerGroupStat` | `read` | Get condition element summary stats |
| `a360.statsTriggerGroupStatFiltered` | `sendpulse.api.a360.statsTriggerGroupStatFiltered` | `read` | Get condition element stats filtered by date range |
| `a360.statsViberAddresses` | `sendpulse.api.a360.statsViberAddresses` | `read` | Get per-contact Viber stat records |
| `a360.statsViberGroupStat` | `sendpulse.api.a360.statsViberGroupStat` | `read` | Get Viber summary stats |
| `a360.statsViberGroupStatFiltered` | `sendpulse.api.a360.statsViberGroupStatFiltered` | `read` | Get Viber stats filtered by date range |
| `bridge.assignContactOperator` | `sendpulse.api.bridge.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `bridge.assignContactOperatorGroup` | `sendpulse.api.bridge.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `bridge.closeContactChat` | `sendpulse.api.bridge.closeContactChat` | `write` | Close chat for a contact |
| `bridge.createBot` | `sendpulse.api.bridge.createBot` | `write` | Create the bot |
| `bridge.createContactNote` | `sendpulse.api.bridge.createContactNote` | `write` | Send an operator note |
| `bridge.createTestBot` | `sendpulse.api.bridge.createTestBot` | `destructive` | Create test bot |
| `bridge.deleteContact` | `sendpulse.api.bridge.deleteContact` | `destructive` | Delete contact |
| `bridge.deleteContactNote` | `sendpulse.api.bridge.deleteContactNote` | `destructive` | Delete operator note |
| `bridge.deleteContactPauseAutomation` | `sendpulse.api.bridge.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `bridge.deleteContactTag` | `sendpulse.api.bridge.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `bridge.deleteContactVariable` | `sendpulse.api.bridge.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `bridge.disableContact` | `sendpulse.api.bridge.disableContact` | `write` | Disable contact |
| `bridge.enableContact` | `sendpulse.api.bridge.enableContact` | `write` | Enable contact |
| `bridge.getAccount` | `sendpulse.api.bridge.getAccount` | `read` | Get account info |
| `bridge.getBots` | `sendpulse.api.bridge.getBots` | `read` | Get a list of connected bots |
| `bridge.getCampaignRecipients` | `sendpulse.api.bridge.getCampaignRecipients` | `read` | Get campaign recipients |
| `bridge.getCampaignReport` | `sendpulse.api.bridge.getCampaignReport` | `read` | Get campaign report |
| `bridge.getChatMessages` | `sendpulse.api.bridge.getChatMessages` | `read` | Get a list of messages |
| `bridge.getChats` | `sendpulse.api.bridge.getChats` | `read` | Get a list of chats |
| `bridge.getContact` | `sendpulse.api.bridge.getContact` | `read` | Get contact info via a contact ID |
| `bridge.getContactNotes` | `sendpulse.api.bridge.getContactNotes` | `read` | Get a list of contact's operator notes |
| `bridge.getContactPauseAutomation` | `sendpulse.api.bridge.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `bridge.getContacts` | `sendpulse.api.bridge.getContacts` | `read` | Get a list of contacts |
| `bridge.getFlows` | `sendpulse.api.bridge.getFlows` | `read` | Get a list of flows |
| `bridge.getOpenedChatsCount` | `sendpulse.api.bridge.getOpenedChatsCount` | `read` | Get the number of opened chats |
| `bridge.getTags` | `sendpulse.api.bridge.getTags` | `read` | Get a list of tags |
| `bridge.getTriggers` | `sendpulse.api.bridge.getTriggers` | `read` | Get a list of triggers |
| `bridge.getVariables` | `sendpulse.api.bridge.getVariables` | `read` | Get a list of variables |
| `bridge.markContactMessagesRead` | `sendpulse.api.bridge.markContactMessagesRead` | `write` | Mark messages as read |
| `bridge.openContactChat` | `sendpulse.api.bridge.openContactChat` | `write` | Open chat for a contact |
| `bridge.runFlow` | `sendpulse.api.bridge.runFlow` | `destructive` | Run a flow by its ID |
| `bridge.runFlowByTrigger` | `sendpulse.api.bridge.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `bridge.sendCampaign` | `sendpulse.api.bridge.sendCampaign` | `destructive` | Send campaign |
| `bridge.sendMessage` | `sendpulse.api.bridge.sendMessage` | `destructive` | Send a message to a contact |
| `bridge.sendMessageByPhone` | `sendpulse.api.bridge.sendMessageByPhone` | `destructive` | Send a message to a contact by phone number |
| `bridge.sendMessageByUsername` | `sendpulse.api.bridge.sendMessageByUsername` | `destructive` | Send a message to a contact by username |
| `bridge.setContactPauseAutomation` | `sendpulse.api.bridge.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `bridge.setContactTags` | `sendpulse.api.bridge.setContactTags` | `write` | Assign a tag to contact |
| `bridge.setContactVariable` | `sendpulse.api.bridge.setContactVariable` | `write` | Assign a variable to contact |
| `bridge.unassignContactOperator` | `sendpulse.api.bridge.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `bridge.updateContactNote` | `sendpulse.api.bridge.updateContactNote` | `write` | Update operator note |
| `bridge.updateTestBot` | `sendpulse.api.bridge.updateTestBot` | `destructive` | Update test bot |
| `bulkEmail.activateSender` | `sendpulse.api.bulkEmail.activateSender` | `destructive` | Activate a sender |
| `bulkEmail.addEmailsToMailingList` | `sendpulse.api.bulkEmail.addEmailsToMailingList` | `destructive` | Add emails to a mailing list |
| `bulkEmail.addSender` | `sendpulse.api.bulkEmail.addSender` | `destructive` | Add a sender |
| `bulkEmail.addToBlacklist` | `sendpulse.api.bulkEmail.addToBlacklist` | `destructive` | Add to blacklist |
| `bulkEmail.cancelCampaign` | `sendpulse.api.bulkEmail.cancelCampaign` | `destructive` | Cancel a campaign |
| `bulkEmail.createCampaign` | `sendpulse.api.bulkEmail.createCampaign` | `destructive` | Create a campaign |
| `bulkEmail.createMailingList` | `sendpulse.api.bulkEmail.createMailingList` | `write` | Create a mailing list |
| `bulkEmail.createTag` | `sendpulse.api.bulkEmail.createTag` | `write` | Create a tag |
| `bulkEmail.createTemplate` | `sendpulse.api.bulkEmail.createTemplate` | `write` | Create a template |
| `bulkEmail.deleteEmailGlobally` | `sendpulse.api.bulkEmail.deleteEmailGlobally` | `destructive` | Delete email globally |
| `bulkEmail.deleteEmailsFromMailingList` | `sendpulse.api.bulkEmail.deleteEmailsFromMailingList` | `destructive` | Delete emails from a mailing list |
| `bulkEmail.deleteMailingList` | `sendpulse.api.bulkEmail.deleteMailingList` | `destructive` | Delete a mailing list |
| `bulkEmail.deleteSender` | `sendpulse.api.bulkEmail.deleteSender` | `destructive` | Delete a sender |
| `bulkEmail.deleteTag` | `sendpulse.api.bulkEmail.deleteTag` | `destructive` | Delete a tag |
| `bulkEmail.getBalance` | `sendpulse.api.bulkEmail.getBalance` | `read` | Get balance |
| `bulkEmail.getBalanceByCurrency` | `sendpulse.api.bulkEmail.getBalanceByCurrency` | `read` | Get balance by currency |
| `bulkEmail.getBlacklist` | `sendpulse.api.bulkEmail.getBlacklist` | `read` | Get blacklist |
| `bulkEmail.getCampaignById` | `sendpulse.api.bulkEmail.getCampaignById` | `read` | Get campaign information |
| `bulkEmail.getCampaignCostByList` | `sendpulse.api.bulkEmail.getCampaignCostByList` | `read` | Get campaign cost |
| `bulkEmail.getCampaignCountryStats` | `sendpulse.api.bulkEmail.getCampaignCountryStats` | `read` | Get country statistics |
| `bulkEmail.getCampaignReferralStats` | `sendpulse.api.bulkEmail.getCampaignReferralStats` | `read` | Get referrals statistics |
| `bulkEmail.getCampaigns` | `sendpulse.api.bulkEmail.getCampaigns` | `read` | Get a list of campaigns |
| `bulkEmail.getCampaignsByList` | `sendpulse.api.bulkEmail.getCampaignsByList` | `read` | Get campaigns by mailing list |
| `bulkEmail.getContactsByVariable` | `sendpulse.api.bulkEmail.getContactsByVariable` | `read` | Get contacts by variable |
| `bulkEmail.getDetailedBalance` | `sendpulse.api.bulkEmail.getDetailedBalance` | `read` | Get detailed balance |
| `bulkEmail.getEmailCampaignInfo` | `sendpulse.api.bulkEmail.getEmailCampaignInfo` | `read` | Get info for an email from a campaign |
| `bulkEmail.getEmailCampaignStats` | `sendpulse.api.bulkEmail.getEmailCampaignStats` | `read` | Get email stats |
| `bulkEmail.getEmailDetails` | `sendpulse.api.bulkEmail.getEmailDetails` | `read` | Get detailed info for an email |
| `bulkEmail.getEmailFromList` | `sendpulse.api.bulkEmail.getEmailFromList` | `read` | Get info for an email from a mailing list |
| `bulkEmail.getEmailInfo` | `sendpulse.api.bulkEmail.getEmailInfo` | `read` | Get general info for an email |
| `bulkEmail.getEmailsFromMailingList` | `sendpulse.api.bulkEmail.getEmailsFromMailingList` | `read` | Get a list of emails from a mailing list |
| `bulkEmail.getEmailsTotalCount` | `sendpulse.api.bulkEmail.getEmailsTotalCount` | `read` | Get the total number of contacts |
| `bulkEmail.getMailingListById` | `sendpulse.api.bulkEmail.getMailingListById` | `read` | Get mailing list information |
| `bulkEmail.getMailingLists` | `sendpulse.api.bulkEmail.getMailingLists` | `read` | Get a list of mailing lists |
| `bulkEmail.getMailingListVariables` | `sendpulse.api.bulkEmail.getMailingListVariables` | `read` | Get a list of variables for a mailing list |
| `bulkEmail.getMultipleEmailsCampaignStats` | `sendpulse.api.bulkEmail.getMultipleEmailsCampaignStats` | `read` | Get stats for multiple emails |
| `bulkEmail.getMultipleEmailsInfo` | `sendpulse.api.bulkEmail.getMultipleEmailsInfo` | `read` | Get info for multiple emails |
| `bulkEmail.getSenders` | `sendpulse.api.bulkEmail.getSenders` | `read` | Get a list of all senders |
| `bulkEmail.getTags` | `sendpulse.api.bulkEmail.getTags` | `read` | Get a list of tags |
| `bulkEmail.getTemplateById` | `sendpulse.api.bulkEmail.getTemplateById` | `read` | Get information about a template |
| `bulkEmail.getTemplateBySlug` | `sendpulse.api.bulkEmail.getTemplateBySlug` | `read` | Get a template by name slug |
| `bulkEmail.getTemplates` | `sendpulse.api.bulkEmail.getTemplates` | `read` | Get a list of templates |
| `bulkEmail.pinTagToEmail` | `sendpulse.api.bulkEmail.pinTagToEmail` | `write` | Assign tag to email |
| `bulkEmail.pinTagToPhone` | `sendpulse.api.bulkEmail.pinTagToPhone` | `write` | Assign tag to phone |
| `bulkEmail.removeFromBlacklist` | `sendpulse.api.bulkEmail.removeFromBlacklist` | `destructive` | Remove from blacklist |
| `bulkEmail.requestSenderActivationCode` | `sendpulse.api.bulkEmail.requestSenderActivationCode` | `read` | Request activation code |
| `bulkEmail.unpinTagFromEmail` | `sendpulse.api.bulkEmail.unpinTagFromEmail` | `write` | Unassign tag from email |
| `bulkEmail.unpinTagFromPhone` | `sendpulse.api.bulkEmail.unpinTagFromPhone` | `write` | Unassign tag from phone |
| `bulkEmail.unsubscribeEmailsFromMailingList` | `sendpulse.api.bulkEmail.unsubscribeEmailsFromMailingList` | `destructive` | Unsubscribe contacts from a mailing list |
| `bulkEmail.updateCampaign` | `sendpulse.api.bulkEmail.updateCampaign` | `destructive` | Edit scheduled campaign |
| `bulkEmail.updateContactPhone` | `sendpulse.api.bulkEmail.updateContactPhone` | `write` | Change a phone number for a contact |
| `bulkEmail.updateContactVariables` | `sendpulse.api.bulkEmail.updateContactVariables` | `write` | Update variables for a contact in a mailing list |
| `bulkEmail.updateMailingList` | `sendpulse.api.bulkEmail.updateMailingList` | `write` | Edit a mailing list |
| `bulkEmail.updateTag` | `sendpulse.api.bulkEmail.updateTag` | `write` | Update a tag |
| `bulkEmail.updateTemplate` | `sendpulse.api.bulkEmail.updateTemplate` | `write` | Edit a template |
| `chatbots.addOperatorGroupMembers` | `sendpulse.api.chatbots.addOperatorGroupMembers` | `write` | Add members to an operator group |
| `chatbots.assignDialogLabels` | `sendpulse.api.chatbots.assignDialogLabels` | `write` | Assign labels to dialog |
| `chatbots.createDialogLabel` | `sendpulse.api.chatbots.createDialogLabel` | `write` | Create a dialog label |
| `chatbots.createOperatorGroup` | `sendpulse.api.chatbots.createOperatorGroup` | `write` | Create an operator group |
| `chatbots.deleteDialogLabel` | `sendpulse.api.chatbots.deleteDialogLabel` | `destructive` | Delete a dialog label |
| `chatbots.deleteOperatorGroup` | `sendpulse.api.chatbots.deleteOperatorGroup` | `destructive` | Delete an operator group |
| `chatbots.deleteOperatorGroupMember` | `sendpulse.api.chatbots.deleteOperatorGroupMember` | `destructive` | Remove a member from an operator group |
| `chatbots.filterDialogs` | `sendpulse.api.chatbots.filterDialogs` | `read` | Search dialogs with filter |
| `chatbots.getAccount` | `sendpulse.api.chatbots.getAccount` | `read` | Get account info |
| `chatbots.getBots` | `sendpulse.api.chatbots.getBots` | `read` | Get a list of connected bots |
| `chatbots.getDialogLabels` | `sendpulse.api.chatbots.getDialogLabels` | `read` | Get all dialog labels for account |
| `chatbots.getDialogs` | `sendpulse.api.chatbots.getDialogs` | `read` | Get dialogs list info |
| `chatbots.getOperatorCurrentStatistics` | `sendpulse.api.chatbots.getOperatorCurrentStatistics` | `read` | Get current statistics for an operator |
| `chatbots.getOperatorGroupMembers` | `sendpulse.api.chatbots.getOperatorGroupMembers` | `read` | Get a list of operator group members |
| `chatbots.getOperatorGroups` | `sendpulse.api.chatbots.getOperatorGroups` | `read` | Get a list of operator groups |
| `chatbots.getOperatorPeriodStatistics` | `sendpulse.api.chatbots.getOperatorPeriodStatistics` | `read` | Get period statistics for an operator |
| `chatbots.getOperators` | `sendpulse.api.chatbots.getOperators` | `read` | Get a list of operators |
| `chatbots.updateDialogLabel` | `sendpulse.api.chatbots.updateDialogLabel` | `write` | Update a dialog label |
| `chatbots.updateOperatorGroup` | `sendpulse.api.chatbots.updateOperatorGroup` | `write` | Update an operator group |
| `crm.addCompanyEmail` | `sendpulse.api.crm.addCompanyEmail` | `write` | Add a company email |
| `crm.addCompanyMessenger` | `sendpulse.api.crm.addCompanyMessenger` | `write` | Add a company messenger |
| `crm.addCompanyPhone` | `sendpulse.api.crm.addCompanyPhone` | `write` | Add a company phone |
| `crm.addContactEmails` | `sendpulse.api.crm.addContactEmails` | `write` | Add contact emails |
| `crm.addContactMessenger` | `sendpulse.api.crm.addContactMessenger` | `write` | Add a contact messenger |
| `crm.addContactPhone` | `sendpulse.api.crm.addContactPhone` | `write` | Add a contact phone |
| `crm.addCustomTabAttributes` | `sendpulse.api.crm.addCustomTabAttributes` | `write` | Add attributes to a custom tab |
| `crm.addProductSections` | `sendpulse.api.crm.addProductSections` | `write` | Add product sections |
| `crm.addProductToDeal` | `sendpulse.api.crm.addProductToDeal` | `write` | Add a product to a deal |
| `crm.approvePayment` | `sendpulse.api.crm.approvePayment` | `destructive` | Approve a payment |
| `crm.attachCallToDeal` | `sendpulse.api.crm.attachCallToDeal` | `write` | Link a call to a deal |
| `crm.attachContactToCompany` | `sendpulse.api.crm.attachContactToCompany` | `write` | Link a contact to a company |
| `crm.attachContactToDeal` | `sendpulse.api.crm.attachContactToDeal` | `write` | Link a contact to a deal |
| `crm.attachEntitiesToTask` | `sendpulse.api.crm.attachEntitiesToTask` | `write` | Link deals, contacts and tasks to a task |
| `crm.attachTagToContact` | `sendpulse.api.crm.attachTagToContact` | `write` | Add a tag to a contact |
| `crm.batchAddCompanyEmails` | `sendpulse.api.crm.batchAddCompanyEmails` | `destructive` | Add several company emails |
| `crm.batchAddCompanyMessengers` | `sendpulse.api.crm.batchAddCompanyMessengers` | `destructive` | Add several company messengers |
| `crm.batchAddCompanyPhones` | `sendpulse.api.crm.batchAddCompanyPhones` | `destructive` | Add several company phones |
| `crm.batchCreateAttachments` | `sendpulse.api.crm.batchCreateAttachments` | `destructive` | Create several attachments |
| `crm.batchDeleteCompanies` | `sendpulse.api.crm.batchDeleteCompanies` | `destructive` | Delete several companies |
| `crm.batchSetCompanyAttributeValues` | `sendpulse.api.crm.batchSetCompanyAttributeValues` | `destructive` | Set several company attribute values |
| `crm.batchSetContactAttributeValues` | `sendpulse.api.crm.batchSetContactAttributeValues` | `destructive` | Set several contact attribute values |
| `crm.cancelPayment` | `sendpulse.api.crm.cancelPayment` | `destructive` | Cancel a payment |
| `crm.changeChecklistItemOrder` | `sendpulse.api.crm.changeChecklistItemOrder` | `destructive` | Move a checklist item |
| `crm.changeDealPipeline` | `sendpulse.api.crm.changeDealPipeline` | `write` | Move a deal to another pipeline |
| `crm.changeTaskOrder` | `sendpulse.api.crm.changeTaskOrder` | `destructive` | Move a task within or between steps |
| `crm.createAttachment` | `sendpulse.api.crm.createAttachment` | `write` | Create an attachment |
| `crm.createBoard` | `sendpulse.api.crm.createBoard` | `write` | Create a board |
| `crm.createBoardAttribute` | `sendpulse.api.crm.createBoardAttribute` | `write` | Create a task attribute |
| `crm.createBoardStep` | `sendpulse.api.crm.createBoardStep` | `write` | Create a board step |
| `crm.createChecklistItem` | `sendpulse.api.crm.createChecklistItem` | `write` | Add a checklist item |
| `crm.createCompany` | `sendpulse.api.crm.createCompany` | `write` | Create a company |
| `crm.createCompanyAttribute` | `sendpulse.api.crm.createCompanyAttribute` | `write` | Create a company attribute |
| `crm.createCompanyComment` | `sendpulse.api.crm.createCompanyComment` | `write` | Create a company comment |
| `crm.createContact` | `sendpulse.api.crm.createContact` | `write` | Create a contact |
| `crm.createContactAttribute` | `sendpulse.api.crm.createContactAttribute` | `write` | Create a contact attribute |
| `crm.createContactComment` | `sendpulse.api.crm.createContactComment` | `write` | Create a contact comment |
| `crm.createContactLegacy` | `sendpulse.api.crm.createContactLegacy` | `write` | Create a contact with details (deprecated) |
| `crm.createContactTag` | `sendpulse.api.crm.createContactTag` | `write` | Create a contact tag |
| `crm.createCustomTab` | `sendpulse.api.crm.createCustomTab` | `write` | Create a custom tab |
| `crm.createDeal` | `sendpulse.api.crm.createDeal` | `write` | Create a deal |
| `crm.createDealAttribute` | `sendpulse.api.crm.createDealAttribute` | `write` | Create a deal attribute |
| `crm.createDealComment` | `sendpulse.api.crm.createDealComment` | `write` | Create a deal comment |
| `crm.createDealExpense` | `sendpulse.api.crm.createDealExpense` | `write` | Create a deal expense |
| `crm.createFailReason` | `sendpulse.api.crm.createFailReason` | `write` | Create a fail reason |
| `crm.createManagerSettings` | `sendpulse.api.crm.createManagerSettings` | `write` | Create manager settings for a section |
| `crm.createPayment` | `sendpulse.api.crm.createPayment` | `destructive` | Create a manual payment |
| `crm.createPipeline` | `sendpulse.api.crm.createPipeline` | `write` | Create a pipeline |
| `crm.createPipelineStep` | `sendpulse.api.crm.createPipelineStep` | `write` | Create a pipeline step |
| `crm.createProduct` | `sendpulse.api.crm.createProduct` | `write` | Create a product |
| `crm.createProductCategory` | `sendpulse.api.crm.createProductCategory` | `write` | Create a product category |
| `crm.createTask` | `sendpulse.api.crm.createTask` | `write` | Create a task |
| `crm.createTaskChecklist` | `sendpulse.api.crm.createTaskChecklist` | `write` | Create a checklist |
| `crm.createTaskChecklists` | `sendpulse.api.crm.createTaskChecklists` | `write` | Create checklists with items |
| `crm.createTaskComment` | `sendpulse.api.crm.createTaskComment` | `write` | Create a task comment |
| `crm.createTaskTag` | `sendpulse.api.crm.createTaskTag` | `write` | Create a task tag |
| `crm.deleteAttachment` | `sendpulse.api.crm.deleteAttachment` | `destructive` | Delete an attachment |
| `crm.deleteChecklistItem` | `sendpulse.api.crm.deleteChecklistItem` | `destructive` | Delete a checklist item |
| `crm.deleteCompany` | `sendpulse.api.crm.deleteCompany` | `destructive` | Delete a company |
| `crm.deleteCompanyAttribute` | `sendpulse.api.crm.deleteCompanyAttribute` | `destructive` | Delete a company attribute |
| `crm.deleteCompanyAttributeValue` | `sendpulse.api.crm.deleteCompanyAttributeValue` | `destructive` | Delete a company attribute value |
| `crm.deleteCompanyComment` | `sendpulse.api.crm.deleteCompanyComment` | `destructive` | Delete a company comment |
| `crm.deleteCompanyEmail` | `sendpulse.api.crm.deleteCompanyEmail` | `destructive` | Delete a company email |
| `crm.deleteCompanyMessenger` | `sendpulse.api.crm.deleteCompanyMessenger` | `destructive` | Delete a company messenger |
| `crm.deleteCompanyPhone` | `sendpulse.api.crm.deleteCompanyPhone` | `destructive` | Delete a company phone |
| `crm.deleteContact` | `sendpulse.api.crm.deleteContact` | `destructive` | Delete a contact |
| `crm.deleteContactAttribute` | `sendpulse.api.crm.deleteContactAttribute` | `destructive` | Delete a contact attribute |
| `crm.deleteContactAttributeValue` | `sendpulse.api.crm.deleteContactAttributeValue` | `destructive` | Delete a contact attribute value |
| `crm.deleteContactComment` | `sendpulse.api.crm.deleteContactComment` | `destructive` | Delete a contact comment |
| `crm.deleteContactEmail` | `sendpulse.api.crm.deleteContactEmail` | `destructive` | Delete a contact email |
| `crm.deleteContactMessenger` | `sendpulse.api.crm.deleteContactMessenger` | `destructive` | Delete a contact messenger |
| `crm.deleteContactPhone` | `sendpulse.api.crm.deleteContactPhone` | `destructive` | Delete a contact phone |
| `crm.deleteContactTag` | `sendpulse.api.crm.deleteContactTag` | `destructive` | Delete a contact tag |
| `crm.deleteCustomTab` | `sendpulse.api.crm.deleteCustomTab` | `destructive` | Delete a custom tab |
| `crm.deleteDeal` | `sendpulse.api.crm.deleteDeal` | `destructive` | Delete a deal |
| `crm.deleteDealAttribute` | `sendpulse.api.crm.deleteDealAttribute` | `destructive` | Delete a deal attribute |
| `crm.deleteDealAttributeValue` | `sendpulse.api.crm.deleteDealAttributeValue` | `destructive` | Delete a deal attribute value |
| `crm.deleteDealComment` | `sendpulse.api.crm.deleteDealComment` | `destructive` | Delete a deal comment |
| `crm.deleteDealExpense` | `sendpulse.api.crm.deleteDealExpense` | `destructive` | Delete a deal expense |
| `crm.deleteDealExpiration` | `sendpulse.api.crm.deleteDealExpiration` | `destructive` | Delete a deal expiration date |
| `crm.deleteFailReason` | `sendpulse.api.crm.deleteFailReason` | `destructive` | Delete a fail reason |
| `crm.deleteManagerSettings` | `sendpulse.api.crm.deleteManagerSettings` | `destructive` | Delete manager settings |
| `crm.deletePipelineStep` | `sendpulse.api.crm.deletePipelineStep` | `destructive` | Delete a pipeline step |
| `crm.deleteProduct` | `sendpulse.api.crm.deleteProduct` | `destructive` | Delete a product |
| `crm.deleteProductCategory` | `sendpulse.api.crm.deleteProductCategory` | `destructive` | Delete a product category |
| `crm.deleteProductSection` | `sendpulse.api.crm.deleteProductSection` | `destructive` | Delete a product section |
| `crm.deleteTask` | `sendpulse.api.crm.deleteTask` | `destructive` | Delete a task |
| `crm.deleteTaskAttributeValue` | `sendpulse.api.crm.deleteTaskAttributeValue` | `destructive` | Delete a task attribute value |
| `crm.deleteTaskChecklist` | `sendpulse.api.crm.deleteTaskChecklist` | `destructive` | Delete a checklist |
| `crm.deleteTaskComment` | `sendpulse.api.crm.deleteTaskComment` | `destructive` | Delete a task comment |
| `crm.deleteTaskTag` | `sendpulse.api.crm.deleteTaskTag` | `destructive` | Delete a task tag |
| `crm.detachContactFromCompany` | `sendpulse.api.crm.detachContactFromCompany` | `destructive` | Unlink a contact from a company |
| `crm.detachContactFromDeal` | `sendpulse.api.crm.detachContactFromDeal` | `destructive` | Unlink a contact from a deal |
| `crm.detachContactFromTask` | `sendpulse.api.crm.detachContactFromTask` | `destructive` | Unlink a contact from a task |
| `crm.detachDealFromTask` | `sendpulse.api.crm.detachDealFromTask` | `destructive` | Unlink a deal from a task |
| `crm.detachTagFromContact` | `sendpulse.api.crm.detachTagFromContact` | `destructive` | Remove a tag from a contact |
| `crm.detachTagFromTask` | `sendpulse.api.crm.detachTagFromTask` | `destructive` | Remove a tag from a task |
| `crm.detachTaskFromTask` | `sendpulse.api.crm.detachTaskFromTask` | `destructive` | Unlink two tasks |
| `crm.generateContactPaymentLink` | `sendpulse.api.crm.generateContactPaymentLink` | `destructive` | Generate a payment link for a contact |
| `crm.generateDealPaymentLink` | `sendpulse.api.crm.generateDealPaymentLink` | `destructive` | Generate a payment link for a deal |
| `crm.getBoard` | `sendpulse.api.crm.getBoard` | `read` | Get a board by ID |
| `crm.getCategoryProduct` | `sendpulse.api.crm.getCategoryProduct` | `read` | Get a product by ID (deprecated) |
| `crm.getCompany` | `sendpulse.api.crm.getCompany` | `read` | Get a company by ID |
| `crm.getCompanyHistory` | `sendpulse.api.crm.getCompanyHistory` | `read` | Get company history |
| `crm.getContact` | `sendpulse.api.crm.getContact` | `read` | Get a contact by ID |
| `crm.getContactByExternalId` | `sendpulse.api.crm.getContactByExternalId` | `read` | Get a contact by external ID |
| `crm.getContactByMessengerContactId` | `sendpulse.api.crm.getContactByMessengerContactId` | `read` | Get a contact by messenger contact ID |
| `crm.getContactEduStatistics` | `sendpulse.api.crm.getContactEduStatistics` | `read` | Get contact statistics in Education |
| `crm.getContactHistory` | `sendpulse.api.crm.getContactHistory` | `read` | Get contact history |
| `crm.getDeal` | `sendpulse.api.crm.getDeal` | `read` | Get a deal by ID |
| `crm.getDealExpense` | `sendpulse.api.crm.getDealExpense` | `read` | Get a deal expense |
| `crm.getDealHistory` | `sendpulse.api.crm.getDealHistory` | `read` | Get deal history |
| `crm.getManagerSettingsBySection` | `sendpulse.api.crm.getManagerSettingsBySection` | `read` | Get manager settings of a section |
| `crm.getPipeline` | `sendpulse.api.crm.getPipeline` | `read` | Get a pipeline by ID |
| `crm.getProduct` | `sendpulse.api.crm.getProduct` | `read` | Get a product by ID |
| `crm.getTask` | `sendpulse.api.crm.getTask` | `read` | Get a task by ID |
| `crm.getTaskHistory` | `sendpulse.api.crm.getTaskHistory` | `read` | Get task history |
| `crm.listBoardAttributes` | `sendpulse.api.crm.listBoardAttributes` | `read` | Get task attributes of a board |
| `crm.listBoards` | `sendpulse.api.crm.listBoards` | `read` | Get a list of boards |
| `crm.listCalls` | `sendpulse.api.crm.listCalls` | `read` | Search calls |
| `crm.listCompanyAttributes` | `sendpulse.api.crm.listCompanyAttributes` | `read` | Get company attributes |
| `crm.listCompanyAttributeValues` | `sendpulse.api.crm.listCompanyAttributeValues` | `read` | Get company attribute values |
| `crm.listCompanyComments` | `sendpulse.api.crm.listCompanyComments` | `read` | Get company comments |
| `crm.listCompanyEmails` | `sendpulse.api.crm.listCompanyEmails` | `read` | Get company emails |
| `crm.listCompanyMessengers` | `sendpulse.api.crm.listCompanyMessengers` | `read` | Get company messengers |
| `crm.listCompanyPhones` | `sendpulse.api.crm.listCompanyPhones` | `read` | Get company phones |
| `crm.listContactAttributes` | `sendpulse.api.crm.listContactAttributes` | `read` | Get contact attributes |
| `crm.listContactAttributeValues` | `sendpulse.api.crm.listContactAttributeValues` | `read` | Get contact attribute values |
| `crm.listContactCalls` | `sendpulse.api.crm.listContactCalls` | `read` | Get contact calls |
| `crm.listContactComments` | `sendpulse.api.crm.listContactComments` | `read` | Get contact comments |
| `crm.listContactDealProducts` | `sendpulse.api.crm.listContactDealProducts` | `read` | Get products of contact deals |
| `crm.listContactDeals` | `sendpulse.api.crm.listContactDeals` | `read` | Get contact deals |
| `crm.listContactEduPayments` | `sendpulse.api.crm.listContactEduPayments` | `read` | Get contact payments in Education |
| `crm.listContactPayments` | `sendpulse.api.crm.listContactPayments` | `read` | Get contact payments |
| `crm.listContactTags` | `sendpulse.api.crm.listContactTags` | `read` | Get contact tags |
| `crm.listCustomTabs` | `sendpulse.api.crm.listCustomTabs` | `read` | Get custom tabs |
| `crm.listDealAttributes` | `sendpulse.api.crm.listDealAttributes` | `read` | Get deal attributes of a pipeline |
| `crm.listDealAttributesByPipeline` | `sendpulse.api.crm.listDealAttributesByPipeline` | `read` | Get deal attributes of a pipeline (alternative) |
| `crm.listDealAttributeValues` | `sendpulse.api.crm.listDealAttributeValues` | `read` | Get deal attribute values |
| `crm.listDealCalls` | `sendpulse.api.crm.listDealCalls` | `read` | Get deal calls |
| `crm.listDealComments` | `sendpulse.api.crm.listDealComments` | `read` | Get deal comments |
| `crm.listDealContacts` | `sendpulse.api.crm.listDealContacts` | `read` | Get deal contacts |
| `crm.listDealExpenses` | `sendpulse.api.crm.listDealExpenses` | `read` | Get deal expenses |
| `crm.listDealFailReasonEntries` | `sendpulse.api.crm.listDealFailReasonEntries` | `read` | Get fail reason entries of a deal |
| `crm.listDealPayments` | `sendpulse.api.crm.listDealPayments` | `read` | Get deal payments |
| `crm.listDealProducts` | `sendpulse.api.crm.listDealProducts` | `read` | Get deal products |
| `crm.listFailReasons` | `sendpulse.api.crm.listFailReasons` | `read` | Get fail reasons of a pipeline |
| `crm.listManagerSettings` | `sendpulse.api.crm.listManagerSettings` | `read` | Get all manager settings |
| `crm.listManagerSettingSections` | `sendpulse.api.crm.listManagerSettingSections` | `read` | Get manager setting sections |
| `crm.listMessengerTypes` | `sendpulse.api.crm.listMessengerTypes` | `read` | Get a list of messenger types |
| `crm.listPaymentMethods` | `sendpulse.api.crm.listPaymentMethods` | `read` | Get payment methods |
| `crm.listPayments` | `sendpulse.api.crm.listPayments` | `read` | Get all payments |
| `crm.listPipelines` | `sendpulse.api.crm.listPipelines` | `read` | Get a list of pipelines |
| `crm.listPipelineSteps` | `sendpulse.api.crm.listPipelineSteps` | `read` | Get pipeline steps |
| `crm.listProductCategories` | `sendpulse.api.crm.listProductCategories` | `read` | Get product categories |
| `crm.listTaskChecklists` | `sendpulse.api.crm.listTaskChecklists` | `read` | Get task checklists |
| `crm.listTaskComments` | `sendpulse.api.crm.listTaskComments` | `read` | Get task comments |
| `crm.listTaskTags` | `sendpulse.api.crm.listTaskTags` | `read` | Get task tags |
| `crm.listUsers` | `sendpulse.api.crm.listUsers` | `read` | Get a list of team members |
| `crm.removeCustomTabAttributes` | `sendpulse.api.crm.removeCustomTabAttributes` | `destructive` | Remove attributes from a custom tab |
| `crm.removeProductFromDeal` | `sendpulse.api.crm.removeProductFromDeal` | `destructive` | Remove a product from a deal |
| `crm.searchCompanies` | `sendpulse.api.crm.searchCompanies` | `read` | Search companies |
| `crm.searchCompaniesShort` | `sendpulse.api.crm.searchCompaniesShort` | `read` | Search companies (short data) |
| `crm.searchContacts` | `sendpulse.api.crm.searchContacts` | `read` | Search contacts |
| `crm.searchContactsByEmail` | `sendpulse.api.crm.searchContactsByEmail` | `read` | Search contacts by email |
| `crm.searchDeals` | `sendpulse.api.crm.searchDeals` | `read` | Search deals |
| `crm.searchProducts` | `sendpulse.api.crm.searchProducts` | `read` | Search products |
| `crm.searchTasks` | `sendpulse.api.crm.searchTasks` | `read` | Search tasks |
| `crm.setCompanyAttributeValue` | `sendpulse.api.crm.setCompanyAttributeValue` | `write` | Set a company attribute value |
| `crm.setContactAttributeValue` | `sendpulse.api.crm.setContactAttributeValue` | `write` | Set a contact attribute value |
| `crm.setDealAttributeValue` | `sendpulse.api.crm.setDealAttributeValue` | `write` | Set a deal attribute value |
| `crm.setDealExpiration` | `sendpulse.api.crm.setDealExpiration` | `write` | Set a deal expiration date |
| `crm.setTaskAttributeValue` | `sendpulse.api.crm.setTaskAttributeValue` | `write` | Set a task attribute value |
| `crm.setTaskParent` | `sendpulse.api.crm.setTaskParent` | `write` | Set a parent task |
| `crm.updateAttachment` | `sendpulse.api.crm.updateAttachment` | `write` | Update an attachment |
| `crm.updateBoard` | `sendpulse.api.crm.updateBoard` | `write` | Update a board |
| `crm.updateBoardAttribute` | `sendpulse.api.crm.updateBoardAttribute` | `write` | Update a task attribute |
| `crm.updateBoardStep` | `sendpulse.api.crm.updateBoardStep` | `write` | Update a board step |
| `crm.updateChecklistItem` | `sendpulse.api.crm.updateChecklistItem` | `write` | Update a checklist item |
| `crm.updateCompany` | `sendpulse.api.crm.updateCompany` | `write` | Update a company |
| `crm.updateCompanyAttribute` | `sendpulse.api.crm.updateCompanyAttribute` | `write` | Update a company attribute |
| `crm.updateCompanyAttributeValue` | `sendpulse.api.crm.updateCompanyAttributeValue` | `write` | Update a company attribute value |
| `crm.updateCompanyComment` | `sendpulse.api.crm.updateCompanyComment` | `write` | Update a company comment |
| `crm.updateCompanyEmail` | `sendpulse.api.crm.updateCompanyEmail` | `write` | Update a company email |
| `crm.updateCompanyMessenger` | `sendpulse.api.crm.updateCompanyMessenger` | `write` | Update a company messenger |
| `crm.updateCompanyPhone` | `sendpulse.api.crm.updateCompanyPhone` | `write` | Update a company phone |
| `crm.updateContact` | `sendpulse.api.crm.updateContact` | `write` | Update a contact |
| `crm.updateContactAttribute` | `sendpulse.api.crm.updateContactAttribute` | `write` | Update a contact attribute |
| `crm.updateContactAttributeValue` | `sendpulse.api.crm.updateContactAttributeValue` | `write` | Update a contact attribute value |
| `crm.updateContactComment` | `sendpulse.api.crm.updateContactComment` | `write` | Update a contact comment |
| `crm.updateContactEmail` | `sendpulse.api.crm.updateContactEmail` | `write` | Update a contact email |
| `crm.updateContactMessenger` | `sendpulse.api.crm.updateContactMessenger` | `write` | Update a contact messenger |
| `crm.updateContactPhone` | `sendpulse.api.crm.updateContactPhone` | `write` | Update a contact phone |
| `crm.updateContactTag` | `sendpulse.api.crm.updateContactTag` | `write` | Update a contact tag |
| `crm.updateCustomTab` | `sendpulse.api.crm.updateCustomTab` | `write` | Update a custom tab |
| `crm.updateDeal` | `sendpulse.api.crm.updateDeal` | `write` | Update a deal |
| `crm.updateDealAttribute` | `sendpulse.api.crm.updateDealAttribute` | `write` | Update a deal attribute |
| `crm.updateDealAttributeValue` | `sendpulse.api.crm.updateDealAttributeValue` | `write` | Update a deal attribute value |
| `crm.updateDealComment` | `sendpulse.api.crm.updateDealComment` | `write` | Update a deal comment |
| `crm.updateDealExpense` | `sendpulse.api.crm.updateDealExpense` | `write` | Update a deal expense |
| `crm.updateDealProduct` | `sendpulse.api.crm.updateDealProduct` | `write` | Update a product in a deal |
| `crm.updateFailReason` | `sendpulse.api.crm.updateFailReason` | `write` | Update a fail reason |
| `crm.updateManagerSettings` | `sendpulse.api.crm.updateManagerSettings` | `write` | Update manager settings |
| `crm.updatePipeline` | `sendpulse.api.crm.updatePipeline` | `write` | Update a pipeline |
| `crm.updatePipelineStep` | `sendpulse.api.crm.updatePipelineStep` | `write` | Update a pipeline step |
| `crm.updateProduct` | `sendpulse.api.crm.updateProduct` | `write` | Update a product |
| `crm.updateProductCategory` | `sendpulse.api.crm.updateProductCategory` | `write` | Update a product category |
| `crm.updateProductPrices` | `sendpulse.api.crm.updateProductPrices` | `write` | Update product prices |
| `crm.updateProductSections` | `sendpulse.api.crm.updateProductSections` | `write` | Update product sections |
| `crm.updateTask` | `sendpulse.api.crm.updateTask` | `write` | Update a task |
| `crm.updateTaskAttributeValue` | `sendpulse.api.crm.updateTaskAttributeValue` | `write` | Update a task attribute value |
| `crm.updateTaskChecklist` | `sendpulse.api.crm.updateTaskChecklist` | `write` | Rename a checklist |
| `crm.updateTaskChecklists` | `sendpulse.api.crm.updateTaskChecklists` | `write` | Update checklists with items |
| `crm.updateTaskComment` | `sendpulse.api.crm.updateTaskComment` | `write` | Update a task comment |
| `crm.updateTaskTag` | `sendpulse.api.crm.updateTaskTag` | `write` | Update a task tag |
| `edu.batchCopyCourseContent` | `sendpulse.api.edu.batchCopyCourseContent` | `destructive` | Copy course content to another course |
| `edu.batchDeleteCourseContent` | `sendpulse.api.edu.batchDeleteCourseContent` | `destructive` | Delete course content in bulk |
| `edu.batchUpdateCourseContentAccess` | `sendpulse.api.edu.batchUpdateCourseContentAccess` | `destructive` | Change status of course content in bulk |
| `edu.changeStudentCourseProgress` | `sendpulse.api.edu.changeStudentCourseProgress` | `write` | Change student progress on lessons and tests |
| `edu.changeStudentCourseStatus` | `sendpulse.api.edu.changeStudentCourseStatus` | `write` | Change student course completion status |
| `edu.checkSubdomainName` | `sendpulse.api.edu.checkSubdomainName` | `read` | Check that a subdomain is free |
| `edu.createCertificateSection` | `sendpulse.api.edu.createCertificateSection` | `write` | Create certificate section |
| `edu.createCourse` | `sendpulse.api.edu.createCourse` | `write` | Create course |
| `edu.createCourseTariff` | `sendpulse.api.edu.createCourseTariff` | `write` | Create course tariff |
| `edu.createForm` | `sendpulse.api.edu.createForm` | `write` | Create form |
| `edu.createHomework` | `sendpulse.api.edu.createHomework` | `write` | Create homework task |
| `edu.createLesson` | `sendpulse.api.edu.createLesson` | `write` | Create lesson |
| `edu.createPaymentMethod` | `sendpulse.api.edu.createPaymentMethod` | `destructive` | Add payment method to a tariff |
| `edu.createSchool` | `sendpulse.api.edu.createSchool` | `write` | Create school |
| `edu.createSection` | `sendpulse.api.edu.createSection` | `write` | Create section |
| `edu.createStudent` | `sendpulse.api.edu.createStudent` | `destructive` | Create student |
| `edu.createTariffRenewal` | `sendpulse.api.edu.createTariffRenewal` | `write` | Create tariff renewal |
| `edu.createTest` | `sendpulse.api.edu.createTest` | `destructive` | Create test |
| `edu.deleteCertificateSection` | `sendpulse.api.edu.deleteCertificateSection` | `destructive` | Delete certificate section |
| `edu.deleteCourse` | `sendpulse.api.edu.deleteCourse` | `destructive` | Delete course |
| `edu.deleteCourseTariff` | `sendpulse.api.edu.deleteCourseTariff` | `destructive` | Delete course tariff |
| `edu.deleteForm` | `sendpulse.api.edu.deleteForm` | `destructive` | Delete form |
| `edu.deleteHomework` | `sendpulse.api.edu.deleteHomework` | `destructive` | Delete homework task |
| `edu.deleteLesson` | `sendpulse.api.edu.deleteLesson` | `destructive` | Delete lesson |
| `edu.deletePaymentMethod` | `sendpulse.api.edu.deletePaymentMethod` | `destructive` | Delete payment method |
| `edu.deleteSchool` | `sendpulse.api.edu.deleteSchool` | `destructive` | Delete school |
| `edu.deleteSection` | `sendpulse.api.edu.deleteSection` | `destructive` | Delete section |
| `edu.deleteStudent` | `sendpulse.api.edu.deleteStudent` | `destructive` | Delete student from school |
| `edu.deleteTariffAdvertisingText` | `sendpulse.api.edu.deleteTariffAdvertisingText` | `destructive` | Delete tariff advertising text |
| `edu.deleteTariffRenewal` | `sendpulse.api.edu.deleteTariffRenewal` | `destructive` | Delete tariff renewal |
| `edu.deleteTest` | `sendpulse.api.edu.deleteTest` | `destructive` | Delete test |
| `edu.duplicateCourse` | `sendpulse.api.edu.duplicateCourse` | `write` | Duplicate course |
| `edu.duplicateCourseTariff` | `sendpulse.api.edu.duplicateCourseTariff` | `write` | Duplicate course tariff |
| `edu.getStudentCourseStatistics` | `sendpulse.api.edu.getStudentCourseStatistics` | `read` | Get student course statistics |
| `edu.getStudentHomework` | `sendpulse.api.edu.getStudentHomework` | `read` | Get student homework |
| `edu.listCourseGroups` | `sendpulse.api.edu.listCourseGroups` | `read` | List students groups by course |
| `edu.listCourseLessonsContent` | `sendpulse.api.edu.listCourseLessonsContent` | `read` | Get content of all course lessons |
| `edu.listCourses` | `sendpulse.api.edu.listCourses` | `read` | Get all courses for user |
| `edu.listCourseSectionsWithLessons` | `sendpulse.api.edu.listCourseSectionsWithLessons` | `read` | Get course structure |
| `edu.listCourseTariffs` | `sendpulse.api.edu.listCourseTariffs` | `read` | Get course tariffs |
| `edu.listDomains` | `sendpulse.api.edu.listDomains` | `read` | Get domains of the user |
| `edu.listHomeworksForChecking` | `sendpulse.api.edu.listHomeworksForChecking` | `read` | List student homeworks by review status |
| `edu.listSchools` | `sendpulse.api.edu.listSchools` | `read` | Get list of schools |
| `edu.listSections` | `sendpulse.api.edu.listSections` | `read` | List sections |
| `edu.listSystemDomains` | `sendpulse.api.edu.listSystemDomains` | `read` | Get system domains |
| `edu.listTags` | `sendpulse.api.edu.listTags` | `read` | Get list of tags |
| `edu.markStudentsAsPaid` | `sendpulse.api.edu.markStudentsAsPaid` | `write` | Mark students as paid |
| `edu.rateStudentHomework` | `sendpulse.api.edu.rateStudentHomework` | `destructive` | Accept a student homework or send it for rework |
| `edu.removeStudentFromCourse` | `sendpulse.api.edu.removeStudentFromCourse` | `destructive` | Delete student from course |
| `edu.reorderCourseTariffs` | `sendpulse.api.edu.reorderCourseTariffs` | `destructive` | Set order of course tariffs |
| `edu.reorderSchools` | `sendpulse.api.edu.reorderSchools` | `destructive` | Set order of schools |
| `edu.saveFormQuestions` | `sendpulse.api.edu.saveFormQuestions` | `write` | Save form questions |
| `edu.saveTestQuestions` | `sendpulse.api.edu.saveTestQuestions` | `destructive` | Save test questions |
| `edu.searchAuditory` | `sendpulse.api.edu.searchAuditory` | `read` | Search students across all courses |
| `edu.searchCourseStudents` | `sendpulse.api.edu.searchCourseStudents` | `read` | Search students of a course |
| `edu.updateCertificateSection` | `sendpulse.api.edu.updateCertificateSection` | `write` | Update certificate section |
| `edu.updateCourse` | `sendpulse.api.edu.updateCourse` | `write` | Update course |
| `edu.updateCourseTariff` | `sendpulse.api.edu.updateCourseTariff` | `write` | Update course tariff |
| `edu.updateCourseTariffSettings` | `sendpulse.api.edu.updateCourseTariffSettings` | `write` | Update tariff availability settings |
| `edu.updateForm` | `sendpulse.api.edu.updateForm` | `write` | Update form |
| `edu.updateHomework` | `sendpulse.api.edu.updateHomework` | `write` | Update homework task |
| `edu.updateLesson` | `sendpulse.api.edu.updateLesson` | `write` | Update lesson |
| `edu.updatePaymentMethod` | `sendpulse.api.edu.updatePaymentMethod` | `destructive` | Update payment method |
| `edu.updateSchool` | `sendpulse.api.edu.updateSchool` | `write` | Update school |
| `edu.updateSection` | `sendpulse.api.edu.updateSection` | `write` | Update section |
| `edu.updateStudentsAvailabilityDate` | `sendpulse.api.edu.updateStudentsAvailabilityDate` | `destructive` | Set or extend students' course access date |
| `edu.updateTariffAccessRestriction` | `sendpulse.api.edu.updateTariffAccessRestriction` | `write` | Set course access duration for a tariff |
| `edu.updateTariffContentAccess` | `sendpulse.api.edu.updateTariffContentAccess` | `write` | Set course content available on a tariff |
| `edu.updateTariffFunctionalityAccess` | `sendpulse.api.edu.updateTariffFunctionalityAccess` | `write` | Set functionality available on a tariff |
| `edu.updateTariffRenewal` | `sendpulse.api.edu.updateTariffRenewal` | `write` | Update tariff renewal |
| `edu.updateTariffsEntityAccess` | `sendpulse.api.edu.updateTariffsEntityAccess` | `write` | Set course content available on several tariffs |
| `edu.updateTest` | `sendpulse.api.edu.updateTest` | `destructive` | Update test |
| `edu.upsertTariffAdvertisingText` | `sendpulse.api.edu.upsertTariffAdvertisingText` | `write` | Set tariff advertising text |
| `facebook.assignContactOperator` | `sendpulse.api.facebook.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `facebook.assignContactOperatorGroup` | `sendpulse.api.facebook.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `facebook.closeContactChat` | `sendpulse.api.facebook.closeContactChat` | `write` | Close chat for a contact |
| `facebook.createContactNote` | `sendpulse.api.facebook.createContactNote` | `write` | Send an operator note |
| `facebook.createTemplate` | `sendpulse.api.facebook.createTemplate` | `write` | Create a template |
| `facebook.deleteContact` | `sendpulse.api.facebook.deleteContact` | `destructive` | Delete contact |
| `facebook.deleteContactNote` | `sendpulse.api.facebook.deleteContactNote` | `destructive` | Delete operator note |
| `facebook.deleteContactPauseAutomation` | `sendpulse.api.facebook.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `facebook.deleteContactTag` | `sendpulse.api.facebook.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `facebook.deleteContactVariable` | `sendpulse.api.facebook.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `facebook.deleteTemplate` | `sendpulse.api.facebook.deleteTemplate` | `destructive` | Delete a template |
| `facebook.disableContact` | `sendpulse.api.facebook.disableContact` | `write` | Disable contact |
| `facebook.enableContact` | `sendpulse.api.facebook.enableContact` | `write` | Enable contact |
| `facebook.getAccount` | `sendpulse.api.facebook.getAccount` | `read` | Get account info |
| `facebook.getBots` | `sendpulse.api.facebook.getBots` | `read` | Get a list of connected bots |
| `facebook.getBotStatistics` | `sendpulse.api.facebook.getBotStatistics` | `read` | Get general statistics info by bot |
| `facebook.getCampaignRecipients` | `sendpulse.api.facebook.getCampaignRecipients` | `read` | Get campaign recipients |
| `facebook.getCampaignReport` | `sendpulse.api.facebook.getCampaignReport` | `read` | Get campaign report |
| `facebook.getChatMessages` | `sendpulse.api.facebook.getChatMessages` | `read` | Get a list of messages |
| `facebook.getChats` | `sendpulse.api.facebook.getChats` | `read` | Get a list of chats |
| `facebook.getContact` | `sendpulse.api.facebook.getContact` | `read` | Get contact info via a contact ID |
| `facebook.getContactNotes` | `sendpulse.api.facebook.getContactNotes` | `read` | Get a list of contact's operator notes |
| `facebook.getContactPauseAutomation` | `sendpulse.api.facebook.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `facebook.getContactsByTag` | `sendpulse.api.facebook.getContactsByTag` | `read` | Get a list of contacts by tag |
| `facebook.getContactsByVariable` | `sendpulse.api.facebook.getContactsByVariable` | `read` | Get contacts by variable |
| `facebook.getFlows` | `sendpulse.api.facebook.getFlows` | `read` | Get a list of flows |
| `facebook.getTags` | `sendpulse.api.facebook.getTags` | `read` | Get a list of tags |
| `facebook.getTemplates` | `sendpulse.api.facebook.getTemplates` | `read` | Get a template list |
| `facebook.getTriggers` | `sendpulse.api.facebook.getTriggers` | `read` | Get a list of triggers |
| `facebook.getVariables` | `sendpulse.api.facebook.getVariables` | `read` | Get a list of variables |
| `facebook.markContactMessagesRead` | `sendpulse.api.facebook.markContactMessagesRead` | `write` | Mark messages as read |
| `facebook.markContactMessagesUnread` | `sendpulse.api.facebook.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `facebook.openContactChat` | `sendpulse.api.facebook.openContactChat` | `write` | Open chat for a contact |
| `facebook.reactToMessage` | `sendpulse.api.facebook.reactToMessage` | `destructive` | React to a message |
| `facebook.runFlow` | `sendpulse.api.facebook.runFlow` | `destructive` | Run a flow by its ID |
| `facebook.runFlowByTrigger` | `sendpulse.api.facebook.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `facebook.sendCampaign` | `sendpulse.api.facebook.sendCampaign` | `destructive` | Send campaign |
| `facebook.sendMessage` | `sendpulse.api.facebook.sendMessage` | `destructive` | Send a message to a contact |
| `facebook.sendTextMessage` | `sendpulse.api.facebook.sendTextMessage` | `destructive` | Sends a text message to the specified contact |
| `facebook.sendTyping` | `sendpulse.api.facebook.sendTyping` | `destructive` | Show the typing indicator |
| `facebook.setContactPauseAutomation` | `sendpulse.api.facebook.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `facebook.setContactTags` | `sendpulse.api.facebook.setContactTags` | `write` | Assign a tag to contact |
| `facebook.setContactVariable` | `sendpulse.api.facebook.setContactVariable` | `write` | Assign a variable to contact |
| `facebook.unassignContactOperator` | `sendpulse.api.facebook.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `facebook.updateContactNote` | `sendpulse.api.facebook.updateContactNote` | `write` | Update operator note |
| `fileManager.checkFileExists` | `sendpulse.api.fileManager.checkFileExists` | `write` | Check if file exists |
| `fileManager.createDirectory` | `sendpulse.api.fileManager.createDirectory` | `write` | Create directory |
| `fileManager.deleteFile` | `sendpulse.api.fileManager.deleteFile` | `destructive` | Delete file from storage |
| `fileManager.filterFiles` | `sendpulse.api.fileManager.filterFiles` | `read` | Filter files |
| `fileManager.getDirectoryContents` | `sendpulse.api.fileManager.getDirectoryContents` | `read` | Get directory contents |
| `fileManager.getDirectoryTree` | `sendpulse.api.fileManager.getDirectoryTree` | `read` | Get directory tree |
| `fileManager.getStorageStats` | `sendpulse.api.fileManager.getStorageStats` | `read` | Get storage statistics |
| `fileManager.searchFiles` | `sendpulse.api.fileManager.searchFiles` | `read` | Search files and directories |
| `instagram.assignContactOperator` | `sendpulse.api.instagram.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `instagram.assignContactOperatorGroup` | `sendpulse.api.instagram.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `instagram.closeContactChat` | `sendpulse.api.instagram.closeContactChat` | `write` | Close chat for a contact |
| `instagram.createContactNote` | `sendpulse.api.instagram.createContactNote` | `write` | Send an operator note |
| `instagram.deleteContact` | `sendpulse.api.instagram.deleteContact` | `destructive` | Delete contact |
| `instagram.deleteContactNote` | `sendpulse.api.instagram.deleteContactNote` | `destructive` | Delete operator note |
| `instagram.deleteContactPauseAutomation` | `sendpulse.api.instagram.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `instagram.deleteContactTag` | `sendpulse.api.instagram.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `instagram.deleteContactVariable` | `sendpulse.api.instagram.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `instagram.disableContact` | `sendpulse.api.instagram.disableContact` | `write` | Disable contact |
| `instagram.enableContact` | `sendpulse.api.instagram.enableContact` | `write` | Enable contact |
| `instagram.getAccount` | `sendpulse.api.instagram.getAccount` | `read` | Get account info |
| `instagram.getBots` | `sendpulse.api.instagram.getBots` | `read` | Get a list of connected bots |
| `instagram.getBotStatistics` | `sendpulse.api.instagram.getBotStatistics` | `read` | Get general statistics info by bot |
| `instagram.getCampaignRecipients` | `sendpulse.api.instagram.getCampaignRecipients` | `read` | Get campaign recipients |
| `instagram.getCampaignReport` | `sendpulse.api.instagram.getCampaignReport` | `read` | Get campaign report |
| `instagram.getChatMessages` | `sendpulse.api.instagram.getChatMessages` | `read` | Get a list of messages |
| `instagram.getChats` | `sendpulse.api.instagram.getChats` | `read` | Get a list of chats |
| `instagram.getContact` | `sendpulse.api.instagram.getContact` | `read` | Get contact info via a contact ID |
| `instagram.getContactNotes` | `sendpulse.api.instagram.getContactNotes` | `read` | Get a list of contact's operator notes |
| `instagram.getContactPauseAutomation` | `sendpulse.api.instagram.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `instagram.getContactsByTag` | `sendpulse.api.instagram.getContactsByTag` | `read` | Get a list of contacts by tag |
| `instagram.getContactsByVariable` | `sendpulse.api.instagram.getContactsByVariable` | `read` | Get contacts by variable |
| `instagram.getFlows` | `sendpulse.api.instagram.getFlows` | `read` | Get a list of flows |
| `instagram.getTags` | `sendpulse.api.instagram.getTags` | `read` | Get a list of tags |
| `instagram.getTriggers` | `sendpulse.api.instagram.getTriggers` | `read` | Get a list of triggers |
| `instagram.getVariables` | `sendpulse.api.instagram.getVariables` | `read` | Get a list of variables |
| `instagram.markContactMessagesRead` | `sendpulse.api.instagram.markContactMessagesRead` | `write` | Mark messages as read |
| `instagram.markContactMessagesUnread` | `sendpulse.api.instagram.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `instagram.openContactChat` | `sendpulse.api.instagram.openContactChat` | `write` | Open chat for a contact |
| `instagram.reactToMessage` | `sendpulse.api.instagram.reactToMessage` | `destructive` | React to a message |
| `instagram.runFlow` | `sendpulse.api.instagram.runFlow` | `destructive` | Run a flow by its ID |
| `instagram.runFlowByTrigger` | `sendpulse.api.instagram.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `instagram.sendCampaign` | `sendpulse.api.instagram.sendCampaign` | `destructive` | Send campaign |
| `instagram.sendMessages` | `sendpulse.api.instagram.sendMessages` | `destructive` | Send a message to a contact |
| `instagram.setContactPauseAutomation` | `sendpulse.api.instagram.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `instagram.setContactTags` | `sendpulse.api.instagram.setContactTags` | `write` | Assign a tag to contact |
| `instagram.setContactVariable` | `sendpulse.api.instagram.setContactVariable` | `write` | Assign a variable to contact |
| `instagram.unassignContactOperator` | `sendpulse.api.instagram.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `instagram.updateContactNote` | `sendpulse.api.instagram.updateContactNote` | `write` | Update operator note |
| `liveChat.assignContactOperator` | `sendpulse.api.liveChat.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `liveChat.assignContactOperatorGroup` | `sendpulse.api.liveChat.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `liveChat.closeContactChat` | `sendpulse.api.liveChat.closeContactChat` | `write` | Close chat for a contact |
| `liveChat.createContactNote` | `sendpulse.api.liveChat.createContactNote` | `write` | Send an operator note |
| `liveChat.deleteContact` | `sendpulse.api.liveChat.deleteContact` | `destructive` | Delete contact |
| `liveChat.deleteContactNote` | `sendpulse.api.liveChat.deleteContactNote` | `destructive` | Delete operator note |
| `liveChat.deleteContactPauseAutomation` | `sendpulse.api.liveChat.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `liveChat.deleteContactTag` | `sendpulse.api.liveChat.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `liveChat.deleteContactVariable` | `sendpulse.api.liveChat.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `liveChat.disableContact` | `sendpulse.api.liveChat.disableContact` | `write` | Disable contact |
| `liveChat.enableContact` | `sendpulse.api.liveChat.enableContact` | `write` | Enable contact |
| `liveChat.getAccount` | `sendpulse.api.liveChat.getAccount` | `read` | Get account info |
| `liveChat.getBots` | `sendpulse.api.liveChat.getBots` | `read` | Get a list of connected bots |
| `liveChat.getBotStatistics` | `sendpulse.api.liveChat.getBotStatistics` | `read` | Get general statistics info by bot |
| `liveChat.getChatMessages` | `sendpulse.api.liveChat.getChatMessages` | `read` | Get a list of messages |
| `liveChat.getChats` | `sendpulse.api.liveChat.getChats` | `read` | Get a list of chats |
| `liveChat.getContact` | `sendpulse.api.liveChat.getContact` | `read` | Get contact info via a contact ID |
| `liveChat.getContactNotes` | `sendpulse.api.liveChat.getContactNotes` | `read` | Get a list of contact's operator notes |
| `liveChat.getContactPauseAutomation` | `sendpulse.api.liveChat.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `liveChat.getContactsByTag` | `sendpulse.api.liveChat.getContactsByTag` | `read` | Get a list of contacts by tag |
| `liveChat.getContactsByVariable` | `sendpulse.api.liveChat.getContactsByVariable` | `read` | Get contacts by variable |
| `liveChat.getFlows` | `sendpulse.api.liveChat.getFlows` | `read` | Get a list of flows |
| `liveChat.getTags` | `sendpulse.api.liveChat.getTags` | `read` | Get a list of tags |
| `liveChat.getTriggers` | `sendpulse.api.liveChat.getTriggers` | `read` | Get a list of triggers |
| `liveChat.getVariables` | `sendpulse.api.liveChat.getVariables` | `read` | Get a list of variables |
| `liveChat.markContactMessagesRead` | `sendpulse.api.liveChat.markContactMessagesRead` | `write` | Mark messages as read |
| `liveChat.markContactMessagesUnread` | `sendpulse.api.liveChat.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `liveChat.openContactChat` | `sendpulse.api.liveChat.openContactChat` | `write` | Open chat for a contact |
| `liveChat.runFlow` | `sendpulse.api.liveChat.runFlow` | `destructive` | Run a flow by its ID |
| `liveChat.runFlowByTrigger` | `sendpulse.api.liveChat.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `liveChat.sendMessages` | `sendpulse.api.liveChat.sendMessages` | `destructive` | Send a message to a contact |
| `liveChat.setContactName` | `sendpulse.api.liveChat.setContactName` | `write` | Set a contact name |
| `liveChat.setContactPauseAutomation` | `sendpulse.api.liveChat.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `liveChat.setContactTags` | `sendpulse.api.liveChat.setContactTags` | `write` | Assign a tag to contact |
| `liveChat.setContactVariable` | `sendpulse.api.liveChat.setContactVariable` | `write` | Assign a variable to contact |
| `liveChat.unassignContactOperator` | `sendpulse.api.liveChat.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `liveChat.updateContactNote` | `sendpulse.api.liveChat.updateContactNote` | `write` | Update operator note |
| `popups.createProject` | `sendpulse.api.popups.createProject` | `write` | Create a project |
| `popups.deletePopup` | `sendpulse.api.popups.deletePopup` | `destructive` | Delete a pop-up |
| `popups.getAggregatedNpsStatistics` | `sendpulse.api.popups.getAggregatedNpsStatistics` | `read` | Get aggregated NPS statistics |
| `popups.getNpsStatistics` | `sendpulse.api.popups.getNpsStatistics` | `read` | Get NPS statistics by variants |
| `popups.getPopupStatistics` | `sendpulse.api.popups.getPopupStatistics` | `read` | Get pop-up statistics |
| `popups.getProjectStatistics` | `sendpulse.api.popups.getProjectStatistics` | `read` | Get project statistics |
| `popups.getSubscriber` | `sendpulse.api.popups.getSubscriber` | `read` | Get a subscriber |
| `popups.getTariffLimits` | `sendpulse.api.popups.getTariffLimits` | `read` | Get tariff plan limits |
| `popups.listPopupConditions` | `sendpulse.api.popups.listPopupConditions` | `read` | Get a list of available display conditions for pop-ups |
| `popups.listPopups` | `sendpulse.api.popups.listPopups` | `read` | Get a list of pop-ups by project ID |
| `popups.listProjects` | `sendpulse.api.popups.listProjects` | `read` | Get a list of projects |
| `popups.listQuizPopups` | `sendpulse.api.popups.listQuizPopups` | `read` | Get a list of quiz pop-ups by project ID |
| `popups.listSubscribersByPopup` | `sendpulse.api.popups.listSubscribersByPopup` | `read` | Get subscribers by pop-up |
| `popups.listSubscribersByProject` | `sendpulse.api.popups.listSubscribersByProject` | `read` | Get subscribers by project |
| `popups.setPopupState` | `sendpulse.api.popups.setPopupState` | `write` | Set a pop-up state |
| `sms.addSmsBlacklist` | `sendpulse.api.sms.addSmsBlacklist` | `destructive` | Add phone numbers to the blacklist |
| `sms.addSmsNumbers` | `sendpulse.api.sms.addSmsNumbers` | `destructive` | Add phone numbers to a mailing list |
| `sms.addSmsNumbersWithVariables` | `sendpulse.api.sms.addSmsNumbersWithVariables` | `destructive` | Add phone numbers with complex variables |
| `sms.cancelSmsCampaign` | `sendpulse.api.sms.cancelSmsCampaign` | `destructive` | Cancel a campaign before sending has started |
| `sms.createSmsCampaign` | `sendpulse.api.sms.createSmsCampaign` | `destructive` | Create a campaign for a mailing list |
| `sms.deleteSmsCampaign` | `sendpulse.api.sms.deleteSmsCampaign` | `destructive` | Delete a campaign |
| `sms.getSmsBlacklist` | `sendpulse.api.sms.getSmsBlacklist` | `read` | Get a list of contacts in the blacklist |
| `sms.getSmsCampaignInfo` | `sendpulse.api.sms.getSmsCampaignInfo` | `read` | Get campaign information |
| `sms.getSmsCampaigns` | `sendpulse.api.sms.getSmsCampaigns` | `read` | Get a list of campaigns by date |
| `sms.getSmsNumberInfo` | `sendpulse.api.sms.getSmsNumberInfo` | `read` | Get information for a specific phone number |
| `sms.getSmsSenders` | `sendpulse.api.sms.getSmsSenders` | `read` | Get list of sender IDs |
| `sms.removeSmsBlacklist` | `sendpulse.api.sms.removeSmsBlacklist` | `destructive` | Remove a phone number from the blacklist |
| `sms.removeSmsNumbers` | `sendpulse.api.sms.removeSmsNumbers` | `destructive` | Remove phone numbers from a mailing list |
| `sms.sendSmsToNumbers` | `sendpulse.api.sms.sendSmsToNumbers` | `destructive` | Create a campaign for a list of phone numbers |
| `sms.updateContactPhone` | `sendpulse.api.sms.updateContactPhone` | `write` | Change a phone number for a contact |
| `sms.updateSmsVariablesBatch` | `sendpulse.api.sms.updateSmsVariablesBatch` | `destructive` | Update variables for multiple phone numbers |
| `sms.updateSmsVariablesSingle` | `sendpulse.api.sms.updateSmsVariablesSingle` | `write` | Change variables for a single phone contact |
| `smtp.addSmtpDomain` | `sendpulse.api.smtp.addSmtpDomain` | `write` | Add a domain |
| `smtp.addSmtpSender` | `sendpulse.api.smtp.addSmtpSender` | `destructive` | Add a sender email |
| `smtp.getSmtpAllowedDomains` | `sendpulse.api.smtp.getSmtpAllowedDomains` | `read` | Get a list of allowed domains |
| `smtp.getSmtpBouncesDay` | `sendpulse.api.smtp.getSmtpBouncesDay` | `read` | Get information about bounces for a 24-hour period |
| `smtp.getSmtpBouncesTotal` | `sendpulse.api.smtp.getSmtpBouncesTotal` | `read` | Get total number of bounces |
| `smtp.getSmtpEmailInfo` | `sendpulse.api.smtp.getSmtpEmailInfo` | `read` | Get information about a specific email |
| `smtp.getSmtpEmails` | `sendpulse.api.smtp.getSmtpEmails` | `read` | Get a list of emails |
| `smtp.getSmtpEmailsBatchInfo` | `sendpulse.api.smtp.getSmtpEmailsBatchInfo` | `read` | Get information for a list of emails |
| `smtp.getSmtpEmailsTotal` | `sendpulse.api.smtp.getSmtpEmailsTotal` | `read` | Get total amount of sent emails |
| `smtp.getSmtpIps` | `sendpulse.api.smtp.getSmtpIps` | `read` | Get a list of sender’s IP addresses |
| `smtp.getSmtpSenders` | `sendpulse.api.smtp.getSmtpSenders` | `read` | Get a list of sender’s email addresses |
| `smtp.getSmtpUnsubscribed` | `sendpulse.api.smtp.getSmtpUnsubscribed` | `read` | Get a list of unsubscribed users |
| `smtp.removeSmtpUnsubscribe` | `sendpulse.api.smtp.removeSmtpUnsubscribe` | `destructive` | Remove an email from the unsubscribed list |
| `smtp.resubscribeSmtpRecipient` | `sendpulse.api.smtp.resubscribeSmtpRecipient` | `write` | Resubscribe a recipient |
| `smtp.searchSmtpUnsubscribe` | `sendpulse.api.smtp.searchSmtpUnsubscribe` | `read` | Get information about a contact's subscription status |
| `smtp.sendSmtpEmail` | `sendpulse.api.smtp.sendSmtpEmail` | `destructive` | Send an email |
| `smtp.unsubscribeSmtpRecipients` | `sendpulse.api.smtp.unsubscribeSmtpRecipients` | `destructive` | Unsubscribe a recipient |
| `telegram.assignContactOperator` | `sendpulse.api.telegram.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `telegram.assignContactOperatorGroup` | `sendpulse.api.telegram.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `telegram.closeContactChat` | `sendpulse.api.telegram.closeContactChat` | `write` | Close chat for a contact |
| `telegram.createContact` | `sendpulse.api.telegram.createContact` | `write` | Create a contact |
| `telegram.createContactNote` | `sendpulse.api.telegram.createContactNote` | `write` | Send an operator note |
| `telegram.deleteContact` | `sendpulse.api.telegram.deleteContact` | `destructive` | Delete contact |
| `telegram.deleteContactNote` | `sendpulse.api.telegram.deleteContactNote` | `destructive` | Delete operator note |
| `telegram.deleteContactPauseAutomation` | `sendpulse.api.telegram.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `telegram.deleteContactTag` | `sendpulse.api.telegram.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `telegram.deleteContactVariable` | `sendpulse.api.telegram.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `telegram.disableContact` | `sendpulse.api.telegram.disableContact` | `write` | Disable contact |
| `telegram.enableContact` | `sendpulse.api.telegram.enableContact` | `write` | Enable contact |
| `telegram.getAccount` | `sendpulse.api.telegram.getAccount` | `read` | Get account info |
| `telegram.getBots` | `sendpulse.api.telegram.getBots` | `read` | Get a list of connected bots |
| `telegram.getBotStatistics` | `sendpulse.api.telegram.getBotStatistics` | `read` | Get general statistics info by bot |
| `telegram.getCampaignRecipients` | `sendpulse.api.telegram.getCampaignRecipients` | `read` | Get campaign recipients |
| `telegram.getCampaignReport` | `sendpulse.api.telegram.getCampaignReport` | `read` | Get campaign report |
| `telegram.getChatMessages` | `sendpulse.api.telegram.getChatMessages` | `read` | Get a list of messages |
| `telegram.getChats` | `sendpulse.api.telegram.getChats` | `read` | Get a list of chats |
| `telegram.getContact` | `sendpulse.api.telegram.getContact` | `read` | Get contact info via a contact ID |
| `telegram.getContactByTelegramId` | `sendpulse.api.telegram.getContactByTelegramId` | `read` | Get contact by Telegram ID |
| `telegram.getContactNotes` | `sendpulse.api.telegram.getContactNotes` | `read` | Get a list of contact's operator notes |
| `telegram.getContactPauseAutomation` | `sendpulse.api.telegram.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `telegram.getContactsByTag` | `sendpulse.api.telegram.getContactsByTag` | `read` | Get a list of contacts by tag |
| `telegram.getContactsByVariable` | `sendpulse.api.telegram.getContactsByVariable` | `read` | Get contacts by variable |
| `telegram.getFlows` | `sendpulse.api.telegram.getFlows` | `read` | Get a list of flows |
| `telegram.getTags` | `sendpulse.api.telegram.getTags` | `read` | Get a list of tags |
| `telegram.getTriggers` | `sendpulse.api.telegram.getTriggers` | `read` | Get a list of triggers |
| `telegram.getVariables` | `sendpulse.api.telegram.getVariables` | `read` | Get a list of variables |
| `telegram.markContactMessagesRead` | `sendpulse.api.telegram.markContactMessagesRead` | `write` | Mark messages as read |
| `telegram.markContactMessagesUnread` | `sendpulse.api.telegram.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `telegram.openContactChat` | `sendpulse.api.telegram.openContactChat` | `write` | Open chat for a contact |
| `telegram.reactToMessage` | `sendpulse.api.telegram.reactToMessage` | `destructive` | React to a message |
| `telegram.runFlow` | `sendpulse.api.telegram.runFlow` | `destructive` | Run a flow by its ID |
| `telegram.runFlowByTrigger` | `sendpulse.api.telegram.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `telegram.sendCampaign` | `sendpulse.api.telegram.sendCampaign` | `destructive` | Send campaign |
| `telegram.sendMessage` | `sendpulse.api.telegram.sendMessage` | `destructive` | Send a message to a contact |
| `telegram.sendTextMessage` | `sendpulse.api.telegram.sendTextMessage` | `destructive` | Sends a text message to the specified contact |
| `telegram.setContactPauseAutomation` | `sendpulse.api.telegram.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `telegram.setContactTags` | `sendpulse.api.telegram.setContactTags` | `write` | Assign a tag to contact |
| `telegram.setContactVariable` | `sendpulse.api.telegram.setContactVariable` | `write` | Assign a variable to contact |
| `telegram.unassignContactOperator` | `sendpulse.api.telegram.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `telegram.updateContactNote` | `sendpulse.api.telegram.updateContactNote` | `write` | Update operator note |
| `tiktok.assignContactOperator` | `sendpulse.api.tiktok.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `tiktok.assignContactOperatorGroup` | `sendpulse.api.tiktok.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `tiktok.closeContactChat` | `sendpulse.api.tiktok.closeContactChat` | `write` | Close chat for a contact |
| `tiktok.createContactNote` | `sendpulse.api.tiktok.createContactNote` | `write` | Send an operator note |
| `tiktok.deleteContact` | `sendpulse.api.tiktok.deleteContact` | `destructive` | Delete contact |
| `tiktok.deleteContactNote` | `sendpulse.api.tiktok.deleteContactNote` | `destructive` | Delete operator note |
| `tiktok.deleteContactPauseAutomation` | `sendpulse.api.tiktok.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `tiktok.deleteContactTag` | `sendpulse.api.tiktok.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `tiktok.deleteContactVariable` | `sendpulse.api.tiktok.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `tiktok.disableContact` | `sendpulse.api.tiktok.disableContact` | `write` | Disable contact |
| `tiktok.enableContact` | `sendpulse.api.tiktok.enableContact` | `write` | Enable contact |
| `tiktok.getAccount` | `sendpulse.api.tiktok.getAccount` | `read` | Get account info |
| `tiktok.getBots` | `sendpulse.api.tiktok.getBots` | `read` | Get a list of connected bots |
| `tiktok.getBotStatistics` | `sendpulse.api.tiktok.getBotStatistics` | `read` | Get general statistics info by bot |
| `tiktok.getCampaignRecipients` | `sendpulse.api.tiktok.getCampaignRecipients` | `read` | Get campaign recipients |
| `tiktok.getCampaignReport` | `sendpulse.api.tiktok.getCampaignReport` | `read` | Get campaign report |
| `tiktok.getChatMessages` | `sendpulse.api.tiktok.getChatMessages` | `read` | Get a list of messages |
| `tiktok.getChats` | `sendpulse.api.tiktok.getChats` | `read` | Get a list of chats |
| `tiktok.getContact` | `sendpulse.api.tiktok.getContact` | `read` | Get contact info via a contact ID |
| `tiktok.getContactNotes` | `sendpulse.api.tiktok.getContactNotes` | `read` | Get a list of contact's operator notes |
| `tiktok.getContactPauseAutomation` | `sendpulse.api.tiktok.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `tiktok.getContactsByTag` | `sendpulse.api.tiktok.getContactsByTag` | `read` | Get a list of contacts by tag |
| `tiktok.getContactsByVariable` | `sendpulse.api.tiktok.getContactsByVariable` | `read` | Get contacts by variable |
| `tiktok.getFlows` | `sendpulse.api.tiktok.getFlows` | `read` | Get a list of flows |
| `tiktok.getTags` | `sendpulse.api.tiktok.getTags` | `read` | Get a list of tags |
| `tiktok.getTriggers` | `sendpulse.api.tiktok.getTriggers` | `read` | Get a list of triggers |
| `tiktok.getVariables` | `sendpulse.api.tiktok.getVariables` | `read` | Get a list of variables |
| `tiktok.markContactMessagesRead` | `sendpulse.api.tiktok.markContactMessagesRead` | `write` | Mark messages as read |
| `tiktok.markContactMessagesUnread` | `sendpulse.api.tiktok.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `tiktok.openContactChat` | `sendpulse.api.tiktok.openContactChat` | `write` | Open chat for a contact |
| `tiktok.runFlow` | `sendpulse.api.tiktok.runFlow` | `destructive` | Run a flow by its ID |
| `tiktok.runFlowByTrigger` | `sendpulse.api.tiktok.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `tiktok.sendCampaign` | `sendpulse.api.tiktok.sendCampaign` | `destructive` | Send campaign |
| `tiktok.sendMessages` | `sendpulse.api.tiktok.sendMessages` | `destructive` | Send a message to a contact |
| `tiktok.setContactPauseAutomation` | `sendpulse.api.tiktok.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `tiktok.setContactTags` | `sendpulse.api.tiktok.setContactTags` | `write` | Assign a tag to contact |
| `tiktok.setContactVariable` | `sendpulse.api.tiktok.setContactVariable` | `write` | Assign a variable to contact |
| `tiktok.unassignContactOperator` | `sendpulse.api.tiktok.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `tiktok.updateContactNote` | `sendpulse.api.tiktok.updateContactNote` | `write` | Update operator note |
| `verifier.createVerificationReport` | `sendpulse.api.verifier.createVerificationReport` | `write` | Create a mailing list verification report |
| `verifier.downloadVerificationReport` | `sendpulse.api.verifier.downloadVerificationReport` | `read` | Download mailing list verification report |
| `verifier.getSingleVerificationResult` | `sendpulse.api.verifier.getSingleVerificationResult` | `read` | Get email address verification results |
| `verifier.getVerificationProgress` | `sendpulse.api.verifier.getVerificationProgress` | `read` | Get mailing list verification progress |
| `verifier.getVerificationResults` | `sendpulse.api.verifier.getVerificationResults` | `read` | Get mailing list verification results |
| `verifier.getVerifiedLists` | `sendpulse.api.verifier.getVerifiedLists` | `read` | Get a list of verified mailing lists |
| `verifier.verifyMailingList` | `sendpulse.api.verifier.verifyMailingList` | `destructive` | Verify mailing list |
| `verifier.verifySingleEmail` | `sendpulse.api.verifier.verifySingleEmail` | `destructive` | Verify a single email address |
| `verifier.viewVerificationReport` | `sendpulse.api.verifier.viewVerificationReport` | `read` | View a mailing list verification report |
| `viber.addViberBlacklist` | `sendpulse.api.viber.addViberBlacklist` | `destructive` | Add phone number to the blacklist |
| `viber.createViberCampaign` | `sendpulse.api.viber.createViberCampaign` | `destructive` | Create a Viber campaign |
| `viber.getViberBlacklist` | `sendpulse.api.viber.getViberBlacklist` | `read` | Get a list of contacts in the blacklist |
| `viber.getViberCampaigns` | `sendpulse.api.viber.getViberCampaigns` | `read` | Get a list of campaigns |
| `viber.getViberCampaignStats` | `sendpulse.api.viber.getViberCampaignStats` | `read` | Get statistics on a campaign |
| `viber.getViberRecipients` | `sendpulse.api.viber.getViberRecipients` | `read` | Get a list of Viber campaign recipients |
| `viber.getViberSenderProfile` | `sendpulse.api.viber.getViberSenderProfile` | `read` | Get a sender name profile |
| `viber.getViberSenders` | `sendpulse.api.viber.getViberSenders` | `read` | Get a list of sender names |
| `viber.removeViberBlacklist` | `sendpulse.api.viber.removeViberBlacklist` | `destructive` | Remove a phone number from the blacklist |
| `viberChatbot.assignContactOperator` | `sendpulse.api.viberChatbot.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `viberChatbot.assignContactOperatorGroup` | `sendpulse.api.viberChatbot.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `viberChatbot.closeContactChat` | `sendpulse.api.viberChatbot.closeContactChat` | `write` | Close chat for a contact |
| `viberChatbot.createContactNote` | `sendpulse.api.viberChatbot.createContactNote` | `write` | Send an operator note |
| `viberChatbot.deleteContact` | `sendpulse.api.viberChatbot.deleteContact` | `destructive` | Delete contact |
| `viberChatbot.deleteContactNote` | `sendpulse.api.viberChatbot.deleteContactNote` | `destructive` | Delete operator note |
| `viberChatbot.deleteContactPauseAutomation` | `sendpulse.api.viberChatbot.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `viberChatbot.deleteContactTag` | `sendpulse.api.viberChatbot.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `viberChatbot.deleteContactVariable` | `sendpulse.api.viberChatbot.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `viberChatbot.disableContact` | `sendpulse.api.viberChatbot.disableContact` | `write` | Disable contact |
| `viberChatbot.enableContact` | `sendpulse.api.viberChatbot.enableContact` | `write` | Enable contact |
| `viberChatbot.getAccount` | `sendpulse.api.viberChatbot.getAccount` | `read` | Get account info |
| `viberChatbot.getBots` | `sendpulse.api.viberChatbot.getBots` | `read` | Get a list of connected bots |
| `viberChatbot.getBotStatistics` | `sendpulse.api.viberChatbot.getBotStatistics` | `read` | Get general statistics info by bot |
| `viberChatbot.getCampaignRecipients` | `sendpulse.api.viberChatbot.getCampaignRecipients` | `read` | Get campaign recipients |
| `viberChatbot.getCampaignReport` | `sendpulse.api.viberChatbot.getCampaignReport` | `read` | Get campaign report |
| `viberChatbot.getChatMessages` | `sendpulse.api.viberChatbot.getChatMessages` | `read` | Get a list of messages |
| `viberChatbot.getChats` | `sendpulse.api.viberChatbot.getChats` | `read` | Get a list of chats |
| `viberChatbot.getContact` | `sendpulse.api.viberChatbot.getContact` | `read` | Get contact info via a contact ID |
| `viberChatbot.getContactNotes` | `sendpulse.api.viberChatbot.getContactNotes` | `read` | Get a list of contact's operator notes |
| `viberChatbot.getContactPauseAutomation` | `sendpulse.api.viberChatbot.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `viberChatbot.getContactsByTag` | `sendpulse.api.viberChatbot.getContactsByTag` | `read` | Get a list of contacts by tag |
| `viberChatbot.getContactsByVariable` | `sendpulse.api.viberChatbot.getContactsByVariable` | `read` | Get contacts by variable |
| `viberChatbot.getFlows` | `sendpulse.api.viberChatbot.getFlows` | `read` | Get a list of flows |
| `viberChatbot.getTags` | `sendpulse.api.viberChatbot.getTags` | `read` | Get a list of tags |
| `viberChatbot.getTriggers` | `sendpulse.api.viberChatbot.getTriggers` | `read` | Get a list of triggers |
| `viberChatbot.getVariables` | `sendpulse.api.viberChatbot.getVariables` | `read` | Get a list of variables |
| `viberChatbot.markContactMessagesRead` | `sendpulse.api.viberChatbot.markContactMessagesRead` | `write` | Mark messages as read |
| `viberChatbot.markContactMessagesUnread` | `sendpulse.api.viberChatbot.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `viberChatbot.openContactChat` | `sendpulse.api.viberChatbot.openContactChat` | `write` | Open chat for a contact |
| `viberChatbot.runFlow` | `sendpulse.api.viberChatbot.runFlow` | `destructive` | Run a flow by its ID |
| `viberChatbot.runFlowByTrigger` | `sendpulse.api.viberChatbot.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `viberChatbot.sendCampaign` | `sendpulse.api.viberChatbot.sendCampaign` | `destructive` | Send campaign |
| `viberChatbot.sendMessages` | `sendpulse.api.viberChatbot.sendMessages` | `destructive` | Send a message to a contact |
| `viberChatbot.setContactPauseAutomation` | `sendpulse.api.viberChatbot.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `viberChatbot.setContactTags` | `sendpulse.api.viberChatbot.setContactTags` | `write` | Assign a tag to contact |
| `viberChatbot.setContactVariable` | `sendpulse.api.viberChatbot.setContactVariable` | `write` | Assign a variable to contact |
| `viberChatbot.unassignContactOperator` | `sendpulse.api.viberChatbot.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `viberChatbot.updateContactNote` | `sendpulse.api.viberChatbot.updateContactNote` | `write` | Update operator note |
| `webPush.createWebPushCampaign` | `sendpulse.api.webPush.createWebPushCampaign` | `destructive` | Create a new web push campaign |
| `webPush.getWebPushCampaigns` | `sendpulse.api.webPush.getWebPushCampaigns` | `read` | Get a list of sent web push campaigns |
| `webPush.getWebPushCampaignStats` | `sendpulse.api.webPush.getWebPushCampaignStats` | `read` | Get statistics on sent campaigns |
| `webPush.getWebPushCode` | `sendpulse.api.webPush.getWebPushCode` | `read` | Get JS code for a website |
| `webPush.getWebPushSubscribersTotal` | `sendpulse.api.webPush.getWebPushSubscribersTotal` | `read` | Get a total number of website subscribers |
| `webPush.getWebPushSubscriptions` | `sendpulse.api.webPush.getWebPushSubscriptions` | `read` | Get a list of website subscribers |
| `webPush.getWebPushVariables` | `sendpulse.api.webPush.getWebPushVariables` | `read` | Get a list of variables for a website |
| `webPush.getWebPushWebsiteInfo` | `sendpulse.api.webPush.getWebPushWebsiteInfo` | `read` | Get information about a website |
| `webPush.getWebPushWebsites` | `sendpulse.api.webPush.getWebPushWebsites` | `read` | Get a list of websites |
| `webPush.getWebPushWebsitesTotal` | `sendpulse.api.webPush.getWebPushWebsitesTotal` | `read` | Get total number of websites |
| `webPush.setWebPushSubscriberState` | `sendpulse.api.webPush.setWebPushSubscriberState` | `write` | Activate/deactivate a subscriber |
| `whatsapp.assignContactOperator` | `sendpulse.api.whatsapp.assignContactOperator` | `write` | Assign a responsible operator to the chat. |
| `whatsapp.assignContactOperatorGroup` | `sendpulse.api.whatsapp.assignContactOperatorGroup` | `write` | Assign an operator group to the chat. |
| `whatsapp.closeContactChat` | `sendpulse.api.whatsapp.closeContactChat` | `write` | Close chat for a contact |
| `whatsapp.createContact` | `sendpulse.api.whatsapp.createContact` | `write` | Create a contact |
| `whatsapp.createContactNote` | `sendpulse.api.whatsapp.createContactNote` | `write` | Send an operator note |
| `whatsapp.createTemplate` | `sendpulse.api.whatsapp.createTemplate` | `write` | Create a template |
| `whatsapp.deleteContact` | `sendpulse.api.whatsapp.deleteContact` | `destructive` | Delete contact |
| `whatsapp.deleteContactNote` | `sendpulse.api.whatsapp.deleteContactNote` | `destructive` | Delete operator note |
| `whatsapp.deleteContactPauseAutomation` | `sendpulse.api.whatsapp.deleteContactPauseAutomation` | `destructive` | Resume autoflows for a contact |
| `whatsapp.deleteContactTag` | `sendpulse.api.whatsapp.deleteContactTag` | `destructive` | Remove a tag from a contact |
| `whatsapp.deleteContactVariable` | `sendpulse.api.whatsapp.deleteContactVariable` | `destructive` | Delete a variable from the selected contact |
| `whatsapp.deleteTemplate` | `sendpulse.api.whatsapp.deleteTemplate` | `destructive` | Delete a template |
| `whatsapp.disableContact` | `sendpulse.api.whatsapp.disableContact` | `write` | Disable contact |
| `whatsapp.enableContact` | `sendpulse.api.whatsapp.enableContact` | `write` | Enable contact |
| `whatsapp.getAccount` | `sendpulse.api.whatsapp.getAccount` | `read` | Get account info |
| `whatsapp.getBots` | `sendpulse.api.whatsapp.getBots` | `read` | Get a list of connected bots |
| `whatsapp.getBotStatistics` | `sendpulse.api.whatsapp.getBotStatistics` | `read` | Get general statistics info by bot |
| `whatsapp.getCampaignRecipients` | `sendpulse.api.whatsapp.getCampaignRecipients` | `read` | Get campaign recipients |
| `whatsapp.getCampaignReport` | `sendpulse.api.whatsapp.getCampaignReport` | `read` | Get campaign report |
| `whatsapp.getChatMessages` | `sendpulse.api.whatsapp.getChatMessages` | `read` | Get a list of messages |
| `whatsapp.getChats` | `sendpulse.api.whatsapp.getChats` | `read` | Get a list of chats |
| `whatsapp.getContact` | `sendpulse.api.whatsapp.getContact` | `read` | Get contact info via a contact ID |
| `whatsapp.getContactByPhone` | `sendpulse.api.whatsapp.getContactByPhone` | `read` | Get contact info by phone number |
| `whatsapp.getContactNotes` | `sendpulse.api.whatsapp.getContactNotes` | `read` | Get a list of contact's operator notes |
| `whatsapp.getContactPauseAutomation` | `sendpulse.api.whatsapp.getContactPauseAutomation` | `read` | Get remaining time for automation pause |
| `whatsapp.getContactsByTag` | `sendpulse.api.whatsapp.getContactsByTag` | `read` | Get a list of contacts by tag |
| `whatsapp.getContactsByVariable` | `sendpulse.api.whatsapp.getContactsByVariable` | `read` | Get contacts by variable |
| `whatsapp.getFlows` | `sendpulse.api.whatsapp.getFlows` | `read` | Get a list of flows |
| `whatsapp.getTags` | `sendpulse.api.whatsapp.getTags` | `read` | Get a list of tags |
| `whatsapp.getTemplates` | `sendpulse.api.whatsapp.getTemplates` | `read` | Get a template list |
| `whatsapp.getTriggers` | `sendpulse.api.whatsapp.getTriggers` | `read` | Get a list of triggers |
| `whatsapp.getVariables` | `sendpulse.api.whatsapp.getVariables` | `read` | Get a list of variables |
| `whatsapp.markContactMessagesRead` | `sendpulse.api.whatsapp.markContactMessagesRead` | `write` | Mark messages as read |
| `whatsapp.markContactMessagesUnread` | `sendpulse.api.whatsapp.markContactMessagesUnread` | `write` | Mark a chat with the contact as unread |
| `whatsapp.openContactChat` | `sendpulse.api.whatsapp.openContactChat` | `write` | Open chat for a contact |
| `whatsapp.reactToMessage` | `sendpulse.api.whatsapp.reactToMessage` | `destructive` | React to a message |
| `whatsapp.runFlow` | `sendpulse.api.whatsapp.runFlow` | `destructive` | Run a flow by its ID |
| `whatsapp.runFlowByTrigger` | `sendpulse.api.whatsapp.runFlowByTrigger` | `destructive` | Run a flow by trigger keywords |
| `whatsapp.sendCampaign` | `sendpulse.api.whatsapp.sendCampaign` | `destructive` | Send campaign |
| `whatsapp.sendMessage` | `sendpulse.api.whatsapp.sendMessage` | `destructive` | Send a message to a contact |
| `whatsapp.sendMessageByPhone` | `sendpulse.api.whatsapp.sendMessageByPhone` | `destructive` | Send a free message to a contact by phone number |
| `whatsapp.sendTemplateCampaign` | `sendpulse.api.whatsapp.sendTemplateCampaign` | `destructive` | Send a campaign by template |
| `whatsapp.sendTemplateMessage` | `sendpulse.api.whatsapp.sendTemplateMessage` | `destructive` | Send a template message to the specified contact |
| `whatsapp.sendTemplateMessageByPhone` | `sendpulse.api.whatsapp.sendTemplateMessageByPhone` | `destructive` | Send a template message to a contact by phone number |
| `whatsapp.sendTyping` | `sendpulse.api.whatsapp.sendTyping` | `destructive` | Show the typing indicator |
| `whatsapp.setContactName` | `sendpulse.api.whatsapp.setContactName` | `write` | Set a contact name |
| `whatsapp.setContactPauseAutomation` | `sendpulse.api.whatsapp.setContactPauseAutomation` | `write` | Pause autoflows for a contact |
| `whatsapp.setContactTags` | `sendpulse.api.whatsapp.setContactTags` | `write` | Assign a tag to contact |
| `whatsapp.setContactVariable` | `sendpulse.api.whatsapp.setContactVariable` | `write` | Assign a variable to contact |
| `whatsapp.unassignContactOperator` | `sendpulse.api.whatsapp.unassignContactOperator` | `write` | Unassign responsible operators for the chat. |
| `whatsapp.updateContactNote` | `sendpulse.api.whatsapp.updateContactNote` | `write` | Update operator note |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sendpulse

## License

Apache-2.0
