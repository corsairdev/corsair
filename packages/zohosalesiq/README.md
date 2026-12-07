# @corsair-dev/zohosalesiq

Zoho SalesIQ portals, departments, conversations, operators, and workflow events.

## Install

```bash
pnpm add @corsair-dev/zohosalesiq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aiBots.getAnswerbot` | `zohosalesiq.api.aiBots.getAnswerbot` | `read` | Get Answerbot. |
| `aiBots.previewAnswerbotMessagehandler` | `zohosalesiq.api.aiBots.previewAnswerbotMessagehandler` | `write` | Preview Answerbot message handler. |
| `articleCategories.createArticleCategory` | `zohosalesiq.api.articleCategories.createArticleCategory` | `write` | Create an article category. |
| `articleCategories.getArticleCategory` | `zohosalesiq.api.articleCategories.getArticleCategory` | `read` | Get an article category. |
| `articleCategories.updateArticleCategory` | `zohosalesiq.api.articleCategories.updateArticleCategory` | `write` | Update an article category. |
| `articleLanguages.updateArticleLanguage` | `zohosalesiq.api.articleLanguages.updateArticleLanguage` | `write` | Update an article language. |
| `articles.create` | `zohosalesiq.api.articles.create` | `write` | Create an article. |
| `articles.createTranslation` | `zohosalesiq.api.articles.createTranslation` | `write` | Create an article translation. |
| `articles.createTranslationTitles` | `zohosalesiq.api.articles.createTranslationTitles` | `write` | Create article translation titles. |
| `articles.delete` | `zohosalesiq.api.articles.delete` | `destructive` | Delete an article. |
| `articles.deleteMany` | `zohosalesiq.api.articles.deleteMany` | `destructive` | Delete multiple articles. |
| `articles.get` | `zohosalesiq.api.articles.get` | `read` | Get an article translation. |
| `articles.list` | `zohosalesiq.api.articles.list` | `read` | List articles. |
| `articles.updateTranslation` | `zohosalesiq.api.articles.updateTranslation` | `write` | Update an article translation. |
| `articles.updateTranslations` | `zohosalesiq.api.articles.updateTranslations` | `write` | Update article translations. |
| `blockedIps.addBlockedIpComment` | `zohosalesiq.api.blockedIps.addBlockedIpComment` | `write` | Add comment to a blocked IP. |
| `blockedIps.blockIp` | `zohosalesiq.api.blockedIps.blockIp` | `write` | Block an IP address. |
| `blockedIps.getBlockedIp` | `zohosalesiq.api.blockedIps.getBlockedIp` | `read` | Get blocked IP details. |
| `blockedIps.getBlockedIpActivities` | `zohosalesiq.api.blockedIps.getBlockedIpActivities` | `read` | Get blocked IP activity log. |
| `blockedIps.getBlockedIpComment` | `zohosalesiq.api.blockedIps.getBlockedIpComment` | `read` | Get a specific blocked IP comment. |
| `blockedIps.updateBlockedIpComment` | `zohosalesiq.api.blockedIps.updateBlockedIpComment` | `write` | Update a blocked IP comment. |
| `blockedIps.updateBlockedIpStatus` | `zohosalesiq.api.blockedIps.updateBlockedIpStatus` | `write` | Update blocked IP status. |
| `bots.create` | `zohosalesiq.api.bots.create` | `write` | Create Bot (Scripts or Webhook). |
| `bots.generateWebhookKey` | `zohosalesiq.api.bots.generateWebhookKey` | `write` | Generate Webhook Bot Key. |
| `bots.get` | `zohosalesiq.api.bots.get` | `read` | Get Bot. |
| `bots.getContextHandler` | `zohosalesiq.api.bots.getContextHandler` | `read` | Get Context Handler. |
| `bots.getExecutionLogConversation` | `zohosalesiq.api.bots.getExecutionLogConversation` | `read` | Get Logged Conversation Details. |
| `bots.getExecutionLogData` | `zohosalesiq.api.bots.getExecutionLogData` | `read` | Get Execution Log Details. |
| `bots.getFailureHandler` | `zohosalesiq.api.bots.getFailureHandler` | `read` | Get Failure Handler. |
| `bots.getMessageHandler` | `zohosalesiq.api.bots.getMessageHandler` | `read` | Get Message Handler. |
| `bots.getPreviewExecutionLogData` | `zohosalesiq.api.bots.getPreviewExecutionLogData` | `read` | Get Preview Execution Log Details. |
| `bots.getTriggerHandler` | `zohosalesiq.api.bots.getTriggerHandler` | `read` | Get Trigger Handler. |
| `bots.invokeMessageHandler` | `zohosalesiq.api.bots.invokeMessageHandler` | `write` | Invoke Message Handler. |
| `bots.invokeTriggerHandler` | `zohosalesiq.api.bots.invokeTriggerHandler` | `write` | Invoke Trigger Handler. |
| `bots.list` | `zohosalesiq.api.bots.list` | `read` | List Bots. |
| `bots.update` | `zohosalesiq.api.bots.update` | `write` | Update Bot. |
| `bots.updateHandlers` | `zohosalesiq.api.bots.updateHandlers` | `write` | Update Handlers (Scripts or Webhook). |
| `bots.uploadPreviewFile` | `zohosalesiq.api.bots.uploadPreviewFile` | `write` | Upload Preview Conversation File. |
| `calls.get` | `zohosalesiq.api.calls.get` | `read` | Retrieve a specific call by its ID. |
| `calls.list` | `zohosalesiq.api.calls.list` | `read` | Retrieve a list of all calls. |
| `chatMonitors.create` | `zohosalesiq.api.chatMonitors.create` | `write` | Create a new chat monitor rule to observe conversations. |
| `chatMonitors.delete` | `zohosalesiq.api.chatMonitors.delete` | `destructive` | Remove a chat monitor rule by its unique identifier. |
| `chatMonitors.get` | `zohosalesiq.api.chatMonitors.get` | `read` | Retrieve a specific chat monitor rule by its unique identifier. |
| `chatMonitors.list` | `zohosalesiq.api.chatMonitors.list` | `read` | Retrieve a paginated list of all chat monitor rules. |
| `chatMonitors.update` | `zohosalesiq.api.chatMonitors.update` | `write` | Update the configuration of an existing chat monitor rule. |
| `companies.createCompany` | `zohosalesiq.api.companies.createCompany` | `write` | Create a new company record with firmographic details. |
| `companies.get` | `zohosalesiq.api.companies.get` | `read` | Fetch the complete firmographic profile of a company by its ID. |
| `companies.updateCompany` | `zohosalesiq.api.companies.updateCompany` | `write` | Update one or more firmographic fields of an existing company. |
| `contacts.createNew` | `zohosalesiq.api.contacts.createNew` | `write` | Create a new contact record in the People module. |
| `contacts.createView` | `zohosalesiq.api.contacts.createView` | `write` | Create a new custom contact view with filter and sort criteria. |
| `contacts.get` | `zohosalesiq.api.contacts.get` | `read` | Fetch the complete profile of a contact by its ID. |
| `contacts.update` | `zohosalesiq.api.contacts.update` | `write` | Update one or more profile fields of an existing contact. |
| `contacts.updateView` | `zohosalesiq.api.contacts.updateView` | `write` | Update the name, filters, or sort order of a custom contact view. |
| `conversations.assignMissed` | `zohosalesiq.api.conversations.assignMissed` | `write` | Bulk Assign Missed Conversations. |
| `conversations.blockIpFrom` | `zohosalesiq.api.conversations.blockIpFrom` | `write` | Block the visitor IP address associated with a conversation. |
| `conversations.bulkTagAssociate` | `zohosalesiq.api.conversations.bulkTagAssociate` | `write` | Perform bulk tag association for multiple conversations at once. |
| `conversations.close` | `zohosalesiq.api.conversations.close` | `write` | Close an active conversation and end the chat session. |
| `conversations.closeMissed` | `zohosalesiq.api.conversations.closeMissed` | `write` | Bulk Close Missed Conversations. |
| `conversations.convertCallToChat` | `zohosalesiq.api.conversations.convertCallToChat` | `write` | Convert call to chat. |
| `conversations.deleteMany` | `zohosalesiq.api.conversations.deleteMany` | `destructive` | Bulk Delete Conversations. |
| `conversations.emailTranscript` | `zohosalesiq.api.conversations.emailTranscript` | `destructive` | Email conversation transcript. |
| `conversations.export` | `zohosalesiq.api.conversations.export` | `write` | export the conversation data. |
| `conversations.exportList` | `zohosalesiq.api.conversations.exportList` | `read` | Export conversations list. |
| `conversations.getTranslatedMessages` | `zohosalesiq.api.conversations.getTranslatedMessages` | `read` | to get translated message. |
| `conversations.initiateProactive` | `zohosalesiq.api.conversations.initiateProactive` | `write` | Initiate a proactive conversation. |
| `conversations.inviteOperatorTo` | `zohosalesiq.api.conversations.inviteOperatorTo` | `destructive` | Invite another operator to join and collaborate on an active conversation. |
| `conversations.reassign` | `zohosalesiq.api.conversations.reassign` | `write` | Reassign an active conversation to a different operator or department with an optional note. |
| `conversations.reopen` | `zohosalesiq.api.conversations.reopen` | `write` | Reopen a previously closed conversation with an optional message or file attachment. |
| `conversations.scheduleClose` | `zohosalesiq.api.conversations.scheduleClose` | `write` | Schedule an automatic close timer for a conversation after a specified duration. |
| `conversations.shareFile` | `zohosalesiq.api.conversations.shareFile` | `write` | Share a file in a conversation. |
| `conversations.translateMessages` | `zohosalesiq.api.conversations.translateMessages` | `write` | Translate conversation messages. |
| `conversations.updateCustomInfo` | `zohosalesiq.api.conversations.updateCustomInfo` | `write` | Update basic detail in conversation. |
| `conversations.updateVisitorIn` | `zohosalesiq.api.conversations.updateVisitorIn` | `write` | Update visitor details in a conversation. |
| `conversationTags.associateConversationTags` | `zohosalesiq.api.conversationTags.associateConversationTags` | `write` | Associate tags with conversation. |
| `conversationTags.conversationTags.delete` | `zohosalesiq.api.conversationTags.conversationTags.delete` | `destructive` | Disassociate tags from conversation. |
| `conversationTags.getConversationTags` | `zohosalesiq.api.conversationTags.getConversationTags` | `read` | Get conversation tags. |
| `conversationTags.updateConversationTags` | `zohosalesiq.api.conversationTags.updateConversationTags` | `write` | Update conversation tags. |
| `departments.addOperatorsTo` | `zohosalesiq.api.departments.addOperatorsTo` | `write` | Add Operators to Department. |
| `departments.create` | `zohosalesiq.api.departments.create` | `write` | Create Department. |
| `departments.delete` | `zohosalesiq.api.departments.delete` | `destructive` | Delete Department. |
| `departments.disable` | `zohosalesiq.api.departments.disable` | `write` | Disable Department. |
| `departments.enable` | `zohosalesiq.api.departments.enable` | `write` | Enable Department. |
| `departments.get` | `zohosalesiq.api.departments.get` | `read` | Get Department Details. |
| `departments.getPresence` | `zohosalesiq.api.departments.getPresence` | `read` | Get Department Presence Status. |
| `departments.list` | `zohosalesiq.api.departments.list` | `read` | List Departments. |
| `departments.operators.remove` | `zohosalesiq.api.departments.operators.remove` | `destructive` | Remove Operators from Department. |
| `departments.update` | `zohosalesiq.api.departments.update` | `write` | Update Department. |
| `emailTemplates.createEmailTemplate` | `zohosalesiq.api.emailTemplates.createEmailTemplate` | `write` | Create Email Template. |
| `emailTemplates.getEmailTemplate` | `zohosalesiq.api.emailTemplates.getEmailTemplate` | `read` | Get Email Template. |
| `emailTemplates.updateEmailTemplate` | `zohosalesiq.api.emailTemplates.updateEmailTemplate` | `write` | Update Email Template. |
| `faq.addTranslationFollowup` | `zohosalesiq.api.faq.addTranslationFollowup` | `write` | Add FAQ translation follow-up. |
| `faq.create` | `zohosalesiq.api.faq.create` | `write` | Create an FAQ. |
| `faq.createTranslationQuestion` | `zohosalesiq.api.faq.createTranslationQuestion` | `write` | Create FAQ translation question. |
| `faq.deleteMany` | `zohosalesiq.api.faq.deleteMany` | `destructive` | Delete multiple FAQs. |
| `faq.downloadTranslationAttachment` | `zohosalesiq.api.faq.downloadTranslationAttachment` | `read` | Download FAQ translation attachment. |
| `faq.getFaqdetails` | `zohosalesiq.api.faq.getFaqdetails` | `read` | Get an FAQ translation. |
| `faq.updateTranslation` | `zohosalesiq.api.faq.updateTranslation` | `write` | Update an FAQ translation. |
| `faq.uploadTranslationAttachment` | `zohosalesiq.api.faq.uploadTranslationAttachment` | `write` | Upload FAQ translation attachment. |
| `faqCategories.createFaqCategory` | `zohosalesiq.api.faqCategories.createFaqCategory` | `write` | Create an FAQ category. |
| `faqCategories.getFaqCategory` | `zohosalesiq.api.faqCategories.getFaqCategory` | `read` | Get an FAQ category. |
| `faqCategories.updateFaqCategory` | `zohosalesiq.api.faqCategories.updateFaqCategory` | `write` | Update an FAQ category. |
| `faqLanguages.getFaqLanguages` | `zohosalesiq.api.faqLanguages.getFaqLanguages` | `read` | List FAQ languages. |
| `faqLanguages.updateFaqLanguage` | `zohosalesiq.api.faqLanguages.updateFaqLanguage` | `write` | Update an FAQ language. |
| `feedback.exportsFeedbacks` | `zohosalesiq.api.feedback.exportsFeedbacks` | `read` | Export feedback data as CSV or XLSX. |
| `feedback.get` | `zohosalesiq.api.feedback.get` | `read` | Retrieve a specific feedback entry by its unique feedback ID. |
| `feedback.getFeedBackChat` | `zohosalesiq.api.feedback.getFeedBackChat` | `read` | Retrieve feedback for a specific conversation. |
| `feedback.listFeedbacks` | `zohosalesiq.api.feedback.listFeedbacks` | `read` | Retrieve a paginated list of feedback entries. |
| `integrations.addTicket` | `zohosalesiq.api.integrations.addTicket` | `write` | Add Integration Ticket. |
| `integrations.associateTicket` | `zohosalesiq.api.integrations.associateTicket` | `write` | Associate Ticket. |
| `integrations.authenticate` | `zohosalesiq.api.integrations.authenticate` | `write` | Authenticate Integration. |
| `integrations.get` | `zohosalesiq.api.integrations.get` | `read` | Get Integration Details. |
| `integrations.getAccounts` | `zohosalesiq.api.integrations.getAccounts` | `read` | Get Integration Accounts. |
| `integrations.getAppFields` | `zohosalesiq.api.integrations.getAppFields` | `read` | Get Integration App Fields. |
| `integrations.getAppointment` | `zohosalesiq.api.integrations.getAppointment` | `read` | Get Integration Appointment. |
| `integrations.getAppUsers` | `zohosalesiq.api.integrations.getAppUsers` | `read` | Get Integration App Users. |
| `integrations.getConversation` | `zohosalesiq.api.integrations.getConversation` | `read` | Get Conversation Integration. |
| `integrations.getConversationData` | `zohosalesiq.api.integrations.getConversationData` | `read` | Get Conversation Integration Data. |
| `integrations.getDepartments` | `zohosalesiq.api.integrations.getDepartments` | `read` | Get Integration Departments. |
| `integrations.getTicket` | `zohosalesiq.api.integrations.getTicket` | `read` | Get Integration Ticket. |
| `integrations.getWorkspaces` | `zohosalesiq.api.integrations.getWorkspaces` | `read` | Get Integration Workspaces. |
| `integrations.updateApp` | `zohosalesiq.api.integrations.updateApp` | `write` | Update Integration App Status. |
| `integrations.updateBrandOrgMapping` | `zohosalesiq.api.integrations.updateBrandOrgMapping` | `write` | Update Brand Org Mapping. |
| `integrations.updateConfig` | `zohosalesiq.api.integrations.updateConfig` | `write` | Update Integration Configuration. |
| `integrations.updateConversationAction` | `zohosalesiq.api.integrations.updateConversationAction` | `write` | Update Conversation Integration Action. |
| `integrations.updateConversationSubAction` | `zohosalesiq.api.integrations.updateConversationSubAction` | `write` | Update Conversation Integration Sub-Action. |
| `integrations.updateDepartment` | `zohosalesiq.api.integrations.updateDepartment` | `write` | Update Integration Department Status. |
| `integrations.updateMailingList` | `zohosalesiq.api.integrations.updateMailingList` | `write` | Update Integration Mailing List. |
| `integrations.updateOperator` | `zohosalesiq.api.integrations.updateOperator` | `write` | Update Integration Operator Status. |
| `integrations.updateTicket` | `zohosalesiq.api.integrations.updateTicket` | `write` | Update Integration Ticket. |
| `leads.createCustomView` | `zohosalesiq.api.leads.createCustomView` | `write` | Create a new custom lead view with filter and sort criteria. |
| `leads.createNew` | `zohosalesiq.api.leads.createNew` | `write` | Create a new lead record in the People module. |
| `leads.get` | `zohosalesiq.api.leads.get` | `read` | Fetch the complete profile of a lead by its ID. |
| `leads.update` | `zohosalesiq.api.leads.update` | `write` | Update one or more profile fields of an existing lead. |
| `leads.updateViews` | `zohosalesiq.api.leads.updateViews` | `write` | Update the name, filters, or sort order of a custom lead view. |
| `line.connectAccountToApp` | `zohosalesiq.api.line.connectAccountToApp` | `write` | Connect a Line Official Account to an app. |
| `line.createChannelConfiguration` | `zohosalesiq.api.line.createChannelConfiguration` | `write` | Create Line channel configuration for an app. |
| `line.getChannelConfiguration` | `zohosalesiq.api.line.getChannelConfiguration` | `read` | Get Line channel configuration of an app. |
| `line.updateChannelConfiguration` | `zohosalesiq.api.line.updateChannelConfiguration` | `write` | Update Line channel configuration for an app. |
| `messages.downloadConversationAttachment` | `zohosalesiq.api.messages.downloadConversationAttachment` | `read` | Download a file attachment from a conversation message. |
| `messages.editInConversation` | `zohosalesiq.api.messages.editInConversation` | `write` | Edit an existing message in a conversation. |
| `messages.getConversation` | `zohosalesiq.api.messages.getConversation` | `read` | Retrieve all messages in a conversation with pagination and filtering options. |
| `messages.getSpecific` | `zohosalesiq.api.messages.getSpecific` | `read` | Retrieve a specific message from a conversation by its message ID. |
| `messages.inConversation.delete` | `zohosalesiq.api.messages.inConversation.delete` | `destructive` | Delete a specific message from a conversation. |
| `messages.markAsRead` | `zohosalesiq.api.messages.markAsRead` | `write` | Mark a specific message as read by the operator. |
| `messages.markAsReadBulk` | `zohosalesiq.api.messages.markAsReadBulk` | `write` | Mark multiple messages as read using message IDs or a range. |
| `messages.replyTo` | `zohosalesiq.api.messages.replyTo` | `destructive` | Reply to a specific message in a conversation with text, files, or templates. |
| `messages.resend` | `zohosalesiq.api.messages.resend` | `destructive` | Resend a previously failed channel message. |
| `messages.sendInConversation` | `zohosalesiq.api.messages.sendInConversation` | `destructive` | Send a new message in a conversation with optional file attachments and templates. |
| `notes.addConversations` | `zohosalesiq.api.notes.addConversations` | `write` | Add a note to a conversation. |
| `notes.conversations.delete` | `zohosalesiq.api.notes.conversations.delete` | `destructive` | Delete a note. |
| `notes.getConversations` | `zohosalesiq.api.notes.getConversations` | `read` | Get a specific note. |
| `notes.listConversations` | `zohosalesiq.api.notes.listConversations` | `read` | List all notes in a conversation. |
| `notes.updateConversations` | `zohosalesiq.api.notes.updateConversations` | `write` | Update a note. |
| `operators.addDepartmentsTo` | `zohosalesiq.api.operators.addDepartmentsTo` | `write` | Add Departments to Operator. |
| `operators.create` | `zohosalesiq.api.operators.create` | `destructive` | Create Operator. |
| `operators.delete` | `zohosalesiq.api.operators.delete` | `destructive` | Delete Operator. |
| `operators.departments.remove` | `zohosalesiq.api.operators.departments.remove` | `destructive` | Remove Departments from Operator. |
| `operators.disable` | `zohosalesiq.api.operators.disable` | `write` | Disable Operator. |
| `operators.enable` | `zohosalesiq.api.operators.enable` | `write` | Enable Operator. |
| `operators.get` | `zohosalesiq.api.operators.get` | `read` | Get Operator Details. |
| `operators.getStatus` | `zohosalesiq.api.operators.getStatus` | `read` | Get Operator Status. |
| `operators.list` | `zohosalesiq.api.operators.list` | `read` | List Operators. |
| `operators.me` | `zohosalesiq.api.operators.me` | `read` | Get Current Operator. |
| `operators.update` | `zohosalesiq.api.operators.update` | `write` | Update Operator. |
| `operators.updateStatus` | `zohosalesiq.api.operators.updateStatus` | `write` | Update Operator Status. |
| `participants.acceptTransferRequestInconversation` | `zohosalesiq.api.participants.acceptTransferRequestInconversation` | `destructive` | Accept an incoming transfer request and take ownership of the conversation. |
| `participants.activeWhishperModeInConversation` | `zohosalesiq.api.participants.activeWhishperModeInConversation` | `write` | Activate whisper mode (assist) in a conversation to privately guide the attending operator in real time. |
| `participants.addOperatorInConversation` | `zohosalesiq.api.participants.addOperatorInConversation` | `write` | Add a new operator as a participant to an ongoing conversation for collaborative support. |
| `participants.joinInConversation` | `zohosalesiq.api.participants.joinInConversation` | `write` | Join an active conversation as a participant to monitor or collaborate alongside the current operator. |
| `participants.operatorInConversation.delete` | `zohosalesiq.api.participants.operatorInConversation.delete` | `destructive` | Remove a specific operator from the conversation's participant list by their operator ID. |
| `participants.pickupConversation` | `zohosalesiq.api.participants.pickupConversation` | `write` | Pickup a waiting or queued conversation and assign it to an operator for handling. |
| `participants.rejectTrasferRequestInConversation` | `zohosalesiq.api.participants.rejectTrasferRequestInConversation` | `destructive` | Reject an incoming transfer request and return the conversation to the original operator. |
| `participants.takeoverBotConversation` | `zohosalesiq.api.participants.takeoverBotConversation` | `destructive` | Take over an active bot conversation and transfer control to a human operator. |
| `participants.transferConversation` | `zohosalesiq.api.participants.transferConversation` | `destructive` | Transfer the current conversation to another operator or department, with optional note and queue support. |
| `plugs.create` | `zohosalesiq.api.plugs.create` | `write` | Create Plug (Scripts or Webhook). |
| `plugs.generateExecutionKey` | `zohosalesiq.api.plugs.generateExecutionKey` | `write` | Generate Execution Key. |
| `plugs.generateWebhookKey` | `zohosalesiq.api.plugs.generateWebhookKey` | `write` | Generate Webhook Signing Key. |
| `plugs.get` | `zohosalesiq.api.plugs.get` | `read` | Get Plug. |
| `plugs.getExecutors` | `zohosalesiq.api.plugs.getExecutors` | `read` | Get Plug Executors. |
| `plugs.update` | `zohosalesiq.api.plugs.update` | `write` | Update Plug. |
| `plugs.updateExecutors` | `zohosalesiq.api.plugs.updateExecutors` | `write` | Update Plug Executors. |
| `portals.create` | `zohosalesiq.api.portals.create` | `write` | Create Portal. |
| `portals.get` | `zohosalesiq.api.portals.get` | `read` | Get Portal Details. |
| `portals.getProfile` | `zohosalesiq.api.portals.getProfile` | `read` | Get Portal Profile. |
| `portals.join` | `zohosalesiq.api.portals.join` | `write` | Join Portal. |
| `portals.list` | `zohosalesiq.api.portals.list` | `read` | List Portals. |
| `portals.toggle` | `zohosalesiq.api.portals.toggle` | `write` | Toggle Portal. |
| `portals.update` | `zohosalesiq.api.portals.update` | `destructive` | Update Portal. |
| `portals.updateOwner` | `zohosalesiq.api.portals.updateOwner` | `destructive` | Update Portal Owner. |
| `portals.updateProfile` | `zohosalesiq.api.portals.updateProfile` | `destructive` | Update Portal Profile. |
| `resourceCategories.createResourceCategory` | `zohosalesiq.api.resourceCategories.createResourceCategory` | `write` | Create a resource category. |
| `resourceCategories.getResourceCategory` | `zohosalesiq.api.resourceCategories.getResourceCategory` | `read` | Get a resource category. |
| `resourceCategories.updateResourceCategory` | `zohosalesiq.api.resourceCategories.updateResourceCategory` | `write` | Update a resource category. |
| `resourceImports.toExportResourcesImportRow` | `zohosalesiq.api.resourceImports.toExportResourcesImportRow` | `read` | To export resources import rows. |
| `resourceImports.toGetImportHistory` | `zohosalesiq.api.resourceImports.toGetImportHistory` | `read` | To get import history. |
| `resourceImports.toGetOngoingStatusResou` | `zohosalesiq.api.resourceImports.toGetOngoingStatusResou` | `read` | To get ongoing status of resources import. |
| `resourceImports.toGetRowImportResources` | `zohosalesiq.api.resourceImports.toGetRowImportResources` | `read` | To get row of import resources. |
| `resourceImports.toGetSheetMetaInformations` | `zohosalesiq.api.resourceImports.toGetSheetMetaInformations` | `read` | To get sheet meta informations. |
| `resourceImports.toValidateAgainOrImportRe` | `zohosalesiq.api.resourceImports.toValidateAgainOrImportRe` | `write` | To validate again or import resources. |
| `resourceImports.toValidateResources` | `zohosalesiq.api.resourceImports.toValidateResources` | `write` | To validate resources. |
| `resourceImports.toValidateRowResources` | `zohosalesiq.api.resourceImports.toValidateRowResources` | `write` | To validate row of resources. |
| `resourceLanguages.updateResourceLanguage` | `zohosalesiq.api.resourceLanguages.updateResourceLanguage` | `write` | Update a resource language. |
| `routingRules.createVisitorRoutingRule` | `zohosalesiq.api.routingRules.createVisitorRoutingRule` | `write` | Create Visitor Routing Rule. |
| `routingRules.getVisitorRoutingCommonRule` | `zohosalesiq.api.routingRules.getVisitorRoutingCommonRule` | `read` | Get Common Visitor Routing Rule. |
| `routingRules.getVisitorRoutingRule` | `zohosalesiq.api.routingRules.getVisitorRoutingRule` | `read` | Get Visitor Routing Rule. |
| `routingRules.getVisitorRoutingRules` | `zohosalesiq.api.routingRules.getVisitorRoutingRules` | `read` | List Visitor Routing Rules. |
| `routingRules.updateVisitorRoutingCommonRule` | `zohosalesiq.api.routingRules.updateVisitorRoutingCommonRule` | `write` | Update Common Visitor Routing Rule. |
| `routingRules.updateVisitorRoutingRule` | `zohosalesiq.api.routingRules.updateVisitorRoutingRule` | `write` | Update Visitor Routing Rule. |
| `routingRules.visitorRoutingRule.delete` | `zohosalesiq.api.routingRules.visitorRoutingRule.delete` | `destructive` | Delete Visitor Routing Rule. |
| `settings.getPortal` | `zohosalesiq.api.settings.getPortal` | `read` | Get portal settings. |
| `settings.resendEmailConfirmation` | `zohosalesiq.api.settings.resendEmailConfirmation` | `destructive` | Resend email confirmation. |
| `settings.updatePortal` | `zohosalesiq.api.settings.updatePortal` | `write` | Update portal settings. |
| `spammers.addComment` | `zohosalesiq.api.spammers.addComment` | `write` | Add comment to a spammer. |
| `spammers.block` | `zohosalesiq.api.spammers.block` | `write` | Block a visitor as spammer. |
| `spammers.blockFromChat` | `zohosalesiq.api.spammers.blockFromChat` | `write` | Block a spammer from chat. |
| `spammers.get` | `zohosalesiq.api.spammers.get` | `read` | Get spammer details. |
| `spammers.getActivities` | `zohosalesiq.api.spammers.getActivities` | `read` | Get spammer activity log. |
| `spammers.getComment` | `zohosalesiq.api.spammers.getComment` | `read` | Get a specific spammer comment. |
| `spammers.getHistory` | `zohosalesiq.api.spammers.getHistory` | `read` | Get spammer history. |
| `spammers.updateComment` | `zohosalesiq.api.spammers.updateComment` | `write` | Update a spammer comment. |
| `spammers.updateStatus` | `zohosalesiq.api.spammers.updateStatus` | `write` | Update spammer status. |
| `tags.delete.delete` | `zohosalesiq.api.tags.delete.delete` | `destructive` | To delete the tags. |
| `tags.deleteSpecific.delete` | `zohosalesiq.api.tags.deleteSpecific.delete` | `destructive` | To delete the specific tag. |
| `tags.disassociateWithC.delete` | `zohosalesiq.api.tags.disassociateWithC.delete` | `destructive` | To disassociate the tag with conversation. |
| `tags.toArchiveSpecific` | `zohosalesiq.api.tags.toArchiveSpecific` | `write` | To archive the specific tag. |
| `tags.toAssociateWithComp` | `zohosalesiq.api.tags.toAssociateWithComp` | `write` | To associate the tag with company. |
| `tags.toAssociateWithCont` | `zohosalesiq.api.tags.toAssociateWithCont` | `write` | To associate the tag with contact. |
| `tags.toAssociateWithConv` | `zohosalesiq.api.tags.toAssociateWithConv` | `write` | To associate the tag with conversation. |
| `tags.toAssociateWithVisi` | `zohosalesiq.api.tags.toAssociateWithVisi` | `write` | To associate the tag with visitor. |
| `tags.toCreate` | `zohosalesiq.api.tags.toCreate` | `write` | To create the tag. |
| `tags.toGet` | `zohosalesiq.api.tags.toGet` | `read` | To get all the Tag details. |
| `tags.toGetForSpecif` | `zohosalesiq.api.tags.toGetForSpecif` | `read` | To get tags details for specific conversation. |
| `tags.toGetForSpecif1` | `zohosalesiq.api.tags.toGetForSpecif1` | `read` | To get tags details for specific visitor. |
| `tags.toGetForSpecif2` | `zohosalesiq.api.tags.toGetForSpecif2` | `read` | To get tags details for specific company. |
| `tags.toGetForSpecif3` | `zohosalesiq.api.tags.toGetForSpecif3` | `read` | To get tags details for specific contact. |
| `tags.toGetNamesFromOpen` | `zohosalesiq.api.tags.toGetNamesFromOpen` | `read` | To get the tag names from OpenAI. |
| `tags.toPerformBulkAssociati` | `zohosalesiq.api.tags.toPerformBulkAssociati` | `write` | To perform bulk tags association for multiple conversations. |
| `tags.toPerformBulkAssociati1` | `zohosalesiq.api.tags.toPerformBulkAssociati1` | `write` | To perform bulk tags association for multiple visitors. |
| `tags.toUpdate` | `zohosalesiq.api.tags.toUpdate` | `write` | To update the tag. |
| `tags.toUpdateAssociateDisasso` | `zohosalesiq.api.tags.toUpdateAssociateDisasso` | `write` | To update by associate/disassociate the tag with conversation. |
| `tags.toUpdateAssociateDisasso1` | `zohosalesiq.api.tags.toUpdateAssociateDisasso1` | `write` | To update by associate/disassociate the tag with visitor. |
| `tags.toUpdateAssociateDisasso2` | `zohosalesiq.api.tags.toUpdateAssociateDisasso2` | `write` | To update by associate/disassociate the tag with company. |
| `tags.toUpdateAssociateDisasso3` | `zohosalesiq.api.tags.toUpdateAssociateDisasso3` | `write` | To update by associate/disassociate the tag with contact. |
| `telegram.connectBotToApp` | `zohosalesiq.api.telegram.connectBotToApp` | `write` | Connect a Telegram bot to an app. |
| `telegram.createChannelConfiguration` | `zohosalesiq.api.telegram.createChannelConfiguration` | `write` | Create Telegram bot channel configuration for an app. |
| `telegram.getChannelConfiguration` | `zohosalesiq.api.telegram.getChannelConfiguration` | `read` | Get Telegram bot channel configuration of an app. |
| `telegram.updateChannelConfiguration` | `zohosalesiq.api.telegram.updateChannelConfiguration` | `write` | Update Telegram bot channel configuration for an app. |
| `tracking.addDoNotTrackComment` | `zohosalesiq.api.tracking.addDoNotTrackComment` | `write` | Add comment to a Do Not Track entry. |
| `tracking.addDoNotTrackIp` | `zohosalesiq.api.tracking.addDoNotTrackIp` | `write` | Add IP to Do Not Track list. |
| `tracking.getDoNotTrackActivities` | `zohosalesiq.api.tracking.getDoNotTrackActivities` | `read` | Get Do Not Track activity log. |
| `tracking.getDoNotTrackComment` | `zohosalesiq.api.tracking.getDoNotTrackComment` | `read` | Get a specific Do Not Track comment. |
| `tracking.getDoNotTrackIp` | `zohosalesiq.api.tracking.getDoNotTrackIp` | `read` | Get Do Not Track IP details. |
| `tracking.updateDoNotTrackComment` | `zohosalesiq.api.tracking.updateDoNotTrackComment` | `write` | Update a Do Not Track comment. |
| `tracking.updateDoNotTrackStatus` | `zohosalesiq.api.tracking.updateDoNotTrackStatus` | `write` | Update Do Not Track status. |
| `trackingPresets.createTrackingPreset` | `zohosalesiq.api.trackingPresets.createTrackingPreset` | `write` | CreateTrackingPreset. |
| `trackingPresets.getTrackingPreset` | `zohosalesiq.api.trackingPresets.getTrackingPreset` | `read` | GetTrackingPreset. |
| `trackingPresets.trackingPreset.delete` | `zohosalesiq.api.trackingPresets.trackingPreset.delete` | `destructive` | DeleteTrackingPresetById. |
| `trackingPresets.updateTrackingPreset` | `zohosalesiq.api.trackingPresets.updateTrackingPreset` | `write` | UpdateTrackingPresetById. |
| `triggers.createRules` | `zohosalesiq.api.triggers.createRules` | `write` | CreateTriggerRules. |
| `triggers.getRule` | `zohosalesiq.api.triggers.getRule` | `read` | /api/v2/{screenname}/triggerrules/{resource_id}. |
| `triggers.getRules` | `zohosalesiq.api.triggers.getRules` | `read` | GetTriggerRules. |
| `triggers.rule.delete` | `zohosalesiq.api.triggers.rule.delete` | `destructive` | /api/v2/{screenname}/triggerrules/{resource_id}. |
| `triggers.updateRule` | `zohosalesiq.api.triggers.updateRule` | `write` | /api/v2/{screenname}/triggerrules/{resource_id}. |
| `users.createView` | `zohosalesiq.api.users.createView` | `write` | Create a new custom user view with filter and sort criteria. |
| `users.get` | `zohosalesiq.api.users.get` | `read` | Fetch the core profile of an authenticated user by its ID. |
| `users.update` | `zohosalesiq.api.users.update` | `write` | Update one or more profile fields of an existing user. |
| `users.updateViews` | `zohosalesiq.api.users.updateViews` | `write` | Update the name, filters, or sort order of a custom user view. |
| `webpages.create` | `zohosalesiq.api.webpages.create` | `write` | Create webpages. |
| `webpages.generateTitle` | `zohosalesiq.api.webpages.generateTitle` | `write` | Generate webpage titles. |
| `webpages.get` | `zohosalesiq.api.webpages.get` | `read` | Get a webpage. |
| `webpages.getSyncStatus` | `zohosalesiq.api.webpages.getSyncStatus` | `read` | Get webpage sync status. |
| `webpages.sync` | `zohosalesiq.api.webpages.sync` | `write` | Sync all webpages. |
| `webpages.syncSelected` | `zohosalesiq.api.webpages.syncSelected` | `write` | Sync selected webpages. |
| `webpages.update` | `zohosalesiq.api.webpages.update` | `write` | Update a webpage. |
| `weChat.connectAccountToApp` | `zohosalesiq.api.weChat.connectAccountToApp` | `write` | Connect a WeChat Official Account to an app. |
| `weChat.createChannelConfiguration` | `zohosalesiq.api.weChat.createChannelConfiguration` | `write` | Create WeChat Official Account channel configuration for an app. |
| `weChat.getChannelConfiguration` | `zohosalesiq.api.weChat.getChannelConfiguration` | `read` | Get WeChat Official Account channel configuration of an app. |
| `weChat.getServerIpAddresses` | `zohosalesiq.api.weChat.getServerIpAddresses` | `read` | Get SalesIQ server IP addresses for WeChat whitelist configuration. |
| `weChat.updateChannelConfiguration` | `zohosalesiq.api.weChat.updateChannelConfiguration` | `write` | Update WeChat Official Account channel configuration for an app. |
| `whatsApp.connectPhoneNumberToApp` | `zohosalesiq.api.whatsApp.connectPhoneNumberToApp` | `write` | Connect a WhatsApp phone number to an app. |
| `whatsApp.createChannelConfiguration` | `zohosalesiq.api.whatsApp.createChannelConfiguration` | `write` | Create WhatsApp Business channel configuration for an app. |
| `whatsApp.createMessageTemplate` | `zohosalesiq.api.whatsApp.createMessageTemplate` | `write` | Create a new WhatsApp message template. |
| `whatsApp.createTemplateTranslation` | `zohosalesiq.api.whatsApp.createTemplateTranslation` | `write` | Create a language translation for a WhatsApp message template. |
| `whatsApp.getChannelConfiguration` | `zohosalesiq.api.whatsApp.getChannelConfiguration` | `read` | Get WhatsApp Business channel configuration of an app. |
| `whatsApp.getFacebookManagerStatus` | `zohosalesiq.api.whatsApp.getFacebookManagerStatus` | `read` | Get Facebook Business Manager connection status for WhatsApp channel. |
| `whatsApp.getMessageTemplate` | `zohosalesiq.api.whatsApp.getMessageTemplate` | `read` | Get details of a specific WhatsApp message template. |
| `whatsApp.getTemplateTranslation` | `zohosalesiq.api.whatsApp.getTemplateTranslation` | `read` | Get a specific language translation of a WhatsApp message template. |
| `whatsApp.getWalletCredits` | `zohosalesiq.api.whatsApp.getWalletCredits` | `read` | Get available WhatsApp wallet credit balance. |
| `whatsApp.initiatePhoneOtp` | `zohosalesiq.api.whatsApp.initiatePhoneOtp` | `write` | Initiate OTP verification for a WhatsApp phone number. |
| `whatsApp.purchaseWalletCredits` | `zohosalesiq.api.whatsApp.purchaseWalletCredits` | `destructive` | Purchase additional WhatsApp wallet credits. |
| `whatsApp.updateChannelConfiguration` | `zohosalesiq.api.whatsApp.updateChannelConfiguration` | `write` | Update WhatsApp Business channel configuration for an app. |
| `whatsApp.updateMessageTemplate` | `zohosalesiq.api.whatsApp.updateMessageTemplate` | `write` | Update a specific WhatsApp message template. |
| `whatsApp.updateTemplateTranslation` | `zohosalesiq.api.whatsApp.updateTemplateTranslation` | `write` | Update a specific language translation of a WhatsApp message template. |
| `whatsApp.verifyPhoneNumberOtp` | `zohosalesiq.api.whatsApp.verifyPhoneNumberOtp` | `write` | Verify OTP for WhatsApp phone number registration. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohosalesiq

## License

Apache-2.0
