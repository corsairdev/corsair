# @corsair-dev/kustomer

Manage Kustomer conversations, customers, messages, knowledge articles, routing and workflows.

## Install

```bash
pnpm add @corsair-dev/kustomer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `apps.getAvailableApp` | `kustomer.api.apps.getAvailableApp` | `read` | Get Available App |
| `apps.getAvailableApps` | `kustomer.api.apps.getAvailableApps` | `read` | Get Available Apps |
| `apps.getInstalledApps` | `kustomer.api.apps.getInstalledApps` | `read` | Get Installed Apps |
| `apps.getInstalledAppsBySpecificVersion` | `kustomer.api.apps.getInstalledAppsBySpecificVersion` | `read` | Get Installed Apps (By Specific Version) |
| `articles.createAnArticle` | `kustomer.api.articles.createAnArticle` | `write` | Create an Article |
| `articles.getArticleByID` | `kustomer.api.articles.getArticleByID` | `read` | Get Article by ID |
| `articles.getArticles` | `kustomer.api.articles.getArticles` | `read` | Get Articles |
| `articles.searchArticles` | `kustomer.api.articles.searchArticles` | `read` | Search Articles |
| `articles.updateArticle` | `kustomer.api.articles.updateArticle` | `write` | Update Article |
| `articlesSchedules.createArticleSchedule` | `kustomer.api.articlesSchedules.createArticleSchedule` | `write` | Create article schedule |
| `articlesSchedules.deleteArticleSchedule` | `kustomer.api.articlesSchedules.deleteArticleSchedule` | `destructive` | Delete Article Schedule |
| `articlesSchedules.updateArticleSchedule` | `kustomer.api.articlesSchedules.updateArticleSchedule` | `write` | Update Article Schedule |
| `articlesVersioningAndLanguages.createAVersion` | `kustomer.api.articlesVersioningAndLanguages.createAVersion` | `write` | Create a Version |
| `articlesVersioningAndLanguages.deleteADraftVersion` | `kustomer.api.articlesVersioningAndLanguages.deleteADraftVersion` | `destructive` | Delete a Draft Version |
| `articlesVersioningAndLanguages.deleteVersionsOfALanguage` | `kustomer.api.articlesVersioningAndLanguages.deleteVersionsOfALanguage` | `destructive` | Delete Versions of a Language |
| `articlesVersioningAndLanguages.getArticleVersionByID` | `kustomer.api.articlesVersioningAndLanguages.getArticleVersionByID` | `read` | Get Article Version by ID |
| `articlesVersioningAndLanguages.getArticleVersionsByLanguage` | `kustomer.api.articlesVersioningAndLanguages.getArticleVersionsByLanguage` | `read` | Get Article Versions by Language |
| `articlesVersioningAndLanguages.updateADraftVersion` | `kustomer.api.articlesVersioningAndLanguages.updateADraftVersion` | `write` | Update a Draft Version |
| `articlesVersioningAndLanguages.updateLatestPublishedArticleVersion` | `kustomer.api.articlesVersioningAndLanguages.updateLatestPublishedArticleVersion` | `destructive` | Update Latest Published Article Version |
| `attachments.createAttachment` | `kustomer.api.attachments.createAttachment` | `write` | Create attachment |
| `attachments.getAttachmentByMessageIDAndAttachmentIDInboundOrOutbound` | `kustomer.api.attachments.getAttachmentByMessageIDAndAttachmentIDInboundOrOutbound` | `read` | Get attachment by message ID and attachment ID (inbound or outbound) |
| `attachments.getAttachmentsByIDOutboundOnly` | `kustomer.api.attachments.getAttachmentsByIDOutboundOnly` | `read` | Get attachments by ID [Outbound Only] |
| `attachments.updateOrUpsertAttachment` | `kustomer.api.attachments.updateOrUpsertAttachment` | `write` | Update or upsert attachment |
| `auditLogs.queryEventsAssociatedWithYourOrganization` | `kustomer.api.auditLogs.queryEventsAssociatedWithYourOrganization` | `read` | Query events associated with your organization |
| `automations.getAIAutomationByID` | `kustomer.api.automations.getAIAutomationByID` | `read` | Get AI automation by ID |
| `automations.listAIAutomations` | `kustomer.api.automations.listAIAutomations` | `read` | List AI automations |
| `brands.createBrand` | `kustomer.api.brands.createBrand` | `write` | Create brand |
| `brands.deleteBrand` | `kustomer.api.brands.deleteBrand` | `destructive` | Delete brand |
| `brands.deleteBrandAddressMappingById` | `kustomer.api.brands.deleteBrandAddressMappingById` | `destructive` | Delete brand address mapping by id |
| `brands.getBrandByID` | `kustomer.api.brands.getBrandByID` | `read` | Get brand by ID |
| `brands.getBrandDependents` | `kustomer.api.brands.getBrandDependents` | `read` | Get brand dependents |
| `brands.getBrands` | `kustomer.api.brands.getBrands` | `read` | Get brands |
| `brands.getDefaultBrand` | `kustomer.api.brands.getDefaultBrand` | `read` | Get default brand |
| `brands.updateBrand` | `kustomer.api.brands.updateBrand` | `write` | Update brand |
| `bulkOperations.getBulkOperationBatches` | `kustomer.api.bulkOperations.getBulkOperationBatches` | `read` | Get bulk operation batches |
| `bulkOperations.getBulkOperationByID` | `kustomer.api.bulkOperations.getBulkOperationByID` | `read` | Get bulk operation by ID |
| `businessSchedules.createABusinessSchedule` | `kustomer.api.businessSchedules.createABusinessSchedule` | `write` | Create a business schedule |
| `businessSchedules.deleteABusinessScheduleByID` | `kustomer.api.businessSchedules.deleteABusinessScheduleByID` | `destructive` | Delete a business schedule by ID |
| `businessSchedules.getAllBusinessSchedules` | `kustomer.api.businessSchedules.getAllBusinessSchedules` | `read` | Get all business schedules |
| `businessSchedules.getBusinessScheduleByID` | `kustomer.api.businessSchedules.getBusinessScheduleByID` | `read` | Get business schedule by ID |
| `businessSchedules.getDefaultBusinessSchedule` | `kustomer.api.businessSchedules.getDefaultBusinessSchedule` | `read` | Get default business schedule |
| `businessSchedules.updateBusinessScheduleByID` | `kustomer.api.businessSchedules.updateBusinessScheduleByID` | `write` | Update business schedule by ID |
| `cards.createACard` | `kustomer.api.cards.createACard` | `write` | Create a Card |
| `cards.deleteACard` | `kustomer.api.cards.deleteACard` | `destructive` | Delete a Card |
| `cards.getCard` | `kustomer.api.cards.getCard` | `read` | Get Card |
| `cards.getCards` | `kustomer.api.cards.getCards` | `read` | Get Cards |
| `cards.installACard` | `kustomer.api.cards.installACard` | `destructive` | Install a Card |
| `cards.updateACard` | `kustomer.api.cards.updateACard` | `write` | Update a Card |
| `categories.createACategory` | `kustomer.api.categories.createACategory` | `write` | Create a Category |
| `categories.getCategories` | `kustomer.api.categories.getCategories` | `read` | Get Categories |
| `categories.getCategoryByID` | `kustomer.api.categories.getCategoryByID` | `read` | Get Category by ID |
| `categories.updateCategory` | `kustomer.api.categories.updateCategory` | `write` | Update Category |
| `categoriesInternal.createAnInternalCategory` | `kustomer.api.categoriesInternal.createAnInternalCategory` | `write` | Create an Internal Category |
| `categoriesInternal.getInternalCategories` | `kustomer.api.categoriesInternal.getInternalCategories` | `read` | Get Internal Categories |
| `categoriesInternal.getInternalCategoryByID` | `kustomer.api.categoriesInternal.getInternalCategoryByID` | `read` | Get Internal Category by ID |
| `chatConversations.createAChatSession` | `kustomer.api.chatConversations.createAChatSession` | `destructive` | Create a chat session |
| `chatConversations.createAChatSessionViaHandoff` | `kustomer.api.chatConversations.createAChatSessionViaHandoff` | `destructive` | Create a chat session via handoff |
| `chatConversations.createAnInboundAssistantChatMessage` | `kustomer.api.chatConversations.createAnInboundAssistantChatMessage` | `destructive` | Create an inbound assistant chat message |
| `chatConversations.createAnInboundChatMessage` | `kustomer.api.chatConversations.createAnInboundChatMessage` | `destructive` | Create an inbound chat message |
| `chatConversations.createAnOutboundAgentChatMessage` | `kustomer.api.chatConversations.createAnOutboundAgentChatMessage` | `destructive` | Create an outbound agent chat message |
| `chatConversations.createAnOutboundAssistantChatMessage` | `kustomer.api.chatConversations.createAnOutboundAssistantChatMessage` | `destructive` | Create an outbound assistant chat message |
| `chatConversations.listChatSessions` | `kustomer.api.chatConversations.listChatSessions` | `read` | List chat sessions |
| `chatConversations.listMessagesForAChatSession` | `kustomer.api.chatConversations.listMessagesForAChatSession` | `read` | List messages for a chat session |
| `chatConversations.showOrHideAgentAITypingIndicator` | `kustomer.api.chatConversations.showOrHideAgentAITypingIndicator` | `destructive` | Show or hide agent/AI typing indicator |
| `chatConversations.updateAChatSatisfactionResponse` | `kustomer.api.chatConversations.updateAChatSatisfactionResponse` | `destructive` | Update a chat satisfaction response |
| `chatSettings.getChatSettings` | `kustomer.api.chatSettings.getChatSettings` | `read` | Get chat settings |
| `chatSettings.setChatSettings` | `kustomer.api.chatSettings.setChatSettings` | `destructive` | Set chat settings |
| `comments.createCommentOnKObject` | `kustomer.api.comments.createCommentOnKObject` | `destructive` | Create comment on KObject |
| `comments.deleteCommentByID` | `kustomer.api.comments.deleteCommentByID` | `destructive` | Delete comment by ID |
| `comments.getCommentByID` | `kustomer.api.comments.getCommentByID` | `read` | Get comment by ID |
| `comments.getCommentsByKObjectID` | `kustomer.api.comments.getCommentsByKObjectID` | `read` | Get comments by KObject ID |
| `comments.updateCommentByID` | `kustomer.api.comments.updateCommentByID` | `destructive` | Update comment by ID |
| `commentsAttachments.deleteCommentAttachment` | `kustomer.api.commentsAttachments.deleteCommentAttachment` | `destructive` | Delete comment attachment |
| `commentsAttachments.deleteCommentAttachments` | `kustomer.api.commentsAttachments.deleteCommentAttachments` | `destructive` | Delete comment attachments |
| `commentsAttachments.getCommentAttachment` | `kustomer.api.commentsAttachments.getCommentAttachment` | `read` | Get comment attachment |
| `commentsAttachments.getCommentAttachments` | `kustomer.api.commentsAttachments.getCommentAttachments` | `read` | Get comment attachments |
| `companies.createCompany` | `kustomer.api.companies.createCompany` | `write` | Create company |
| `companies.findCompanyKObjectsCustomObjects` | `kustomer.api.companies.findCompanyKObjectsCustomObjects` | `read` | Find company KObjects (custom Objects) |
| `companies.getCompanies` | `kustomer.api.companies.getCompanies` | `read` | Get companies |
| `companies.getCompanyByID` | `kustomer.api.companies.getCompanyByID` | `read` | Get company by ID |
| `companies.updateCompanyAttributes` | `kustomer.api.companies.updateCompanyAttributes` | `write` | Update company attributes |
| `companiesBulk.bulkBatchUpdateCompanies` | `kustomer.api.companiesBulk.bulkBatchUpdateCompanies` | `destructive` | Bulk batch update companies |
| `companiesBulk.bulkCreateCompanies` | `kustomer.api.companiesBulk.bulkCreateCompanies` | `destructive` | Bulk create companies |
| `companiesHierarchy.createACompanyHierarchyEdge` | `kustomer.api.companiesHierarchy.createACompanyHierarchyEdge` | `write` | Create a company hierarchy edge |
| `companiesHierarchy.deleteACompanyHierarchyEdge` | `kustomer.api.companiesHierarchy.deleteACompanyHierarchyEdge` | `destructive` | Delete a company hierarchy edge |
| `companiesHierarchy.getACompanyHierarchyNode` | `kustomer.api.companiesHierarchy.getACompanyHierarchyNode` | `read` | Get a company hierarchy node |
| `companiesHierarchy.getACompanySDirectParentEdge` | `kustomer.api.companiesHierarchy.getACompanySDirectParentEdge` | `read` | Get a company's direct parent edge |
| `companiesHierarchy.removeACompanySParent` | `kustomer.api.companiesHierarchy.removeACompanySParent` | `destructive` | Remove a company's parent |
| `companiesHierarchy.setACompanySParent` | `kustomer.api.companiesHierarchy.setACompanySParent` | `write` | Set a company's parent |
| `conversations.createConversation` | `kustomer.api.conversations.createConversation` | `destructive` | Create conversation |
| `conversations.deleteConversation` | `kustomer.api.conversations.deleteConversation` | `destructive` | Delete conversation |
| `conversations.getConversationAttachments` | `kustomer.api.conversations.getConversationAttachments` | `read` | Get conversation attachments |
| `conversations.getConversationByExternalID` | `kustomer.api.conversations.getConversationByExternalID` | `read` | Get conversation by external ID |
| `conversations.getConversationByID` | `kustomer.api.conversations.getConversationByID` | `read` | Get conversation by ID |
| `conversations.getConversationEvents` | `kustomer.api.conversations.getConversationEvents` | `read` | Get conversation events |
| `conversations.getConversations` | `kustomer.api.conversations.getConversations` | `read` | Get conversations |
| `conversations.updateConversation` | `kustomer.api.conversations.updateConversation` | `destructive` | Update conversation |
| `conversations.updateConversationAttributes` | `kustomer.api.conversations.updateConversationAttributes` | `destructive` | Update conversation attributes |
| `conversationsBulk.bulkBatchUpdateConversations` | `kustomer.api.conversationsBulk.bulkBatchUpdateConversations` | `destructive` | Bulk batch update conversations |
| `conversationsBulk.bulkCreateConversations` | `kustomer.api.conversationsBulk.bulkCreateConversations` | `destructive` | Bulk create conversations |
| `conversationsBulk.bulkDeleteConversations` | `kustomer.api.conversationsBulk.bulkDeleteConversations` | `destructive` | Bulk delete conversations |
| `conversationsForwards.createForwardByConversation` | `kustomer.api.conversationsForwards.createForwardByConversation` | `destructive` | Create forward by conversation |
| `conversationsForwards.getAllForwardsByConversation` | `kustomer.api.conversationsForwards.getAllForwardsByConversation` | `read` | Get all forwards by conversation |
| `conversationsMessages.createMessageFromConversation` | `kustomer.api.conversationsMessages.createMessageFromConversation` | `destructive` | Create message from conversation |
| `conversationsMessages.getMessagesByConversation` | `kustomer.api.conversationsMessages.getMessagesByConversation` | `read` | Get messages by conversation |
| `conversationsNotes.getNotesByConversation` | `kustomer.api.conversationsNotes.getNotesByConversation` | `read` | Get notes by conversation |
| `conversationsTags.appendTagsToConversation` | `kustomer.api.conversationsTags.appendTagsToConversation` | `destructive` | Append tags to conversation |
| `conversationsTags.removeTagsFromConversation` | `kustomer.api.conversationsTags.removeTagsFromConversation` | `destructive` | Remove tags from conversation |
| `conversationsTime.getConversationTimeByIds` | `kustomer.api.conversationsTime.getConversationTimeByIds` | `read` | Get conversation time by ids |
| `conversationsTime.getConversationTimesByConversation` | `kustomer.api.conversationsTime.getConversationTimesByConversation` | `read` | Get conversation times by conversation |
| `conversationsTime.getConversationTimesByConversationV2` | `kustomer.api.conversationsTime.getConversationTimesByConversationV2` | `read` | Get conversation times by conversation (v2) |
| `customAttributes.getCustomAttributeMetadata` | `kustomer.api.customAttributes.getCustomAttributeMetadata` | `read` | Get custom attribute metadata |
| `customAttributes.updateCustomAttributeMetadata` | `kustomer.api.customAttributes.updateCustomAttributeMetadata` | `write` | Update custom attribute metadata |
| `customers.createCustomer` | `kustomer.api.customers.createCustomer` | `write` | Create customer |
| `customers.deleteCustomer` | `kustomer.api.customers.deleteCustomer` | `destructive` | Delete customer |
| `customers.getCustomerByEmail` | `kustomer.api.customers.getCustomerByEmail` | `read` | Get customer by email |
| `customers.getCustomerByExternalID` | `kustomer.api.customers.getCustomerByExternalID` | `read` | Get customer by external ID |
| `customers.getCustomerByID` | `kustomer.api.customers.getCustomerByID` | `read` | Get customer by ID |
| `customers.getCustomerByPhoneNumber` | `kustomer.api.customers.getCustomerByPhoneNumber` | `read` | Get customer by phone number |
| `customers.getCustomers` | `kustomer.api.customers.getCustomers` | `read` | Get customers |
| `customers.updateCustomer` | `kustomer.api.customers.updateCustomer` | `write` | Update customer |
| `customers.updateCustomerAttributes` | `kustomer.api.customers.updateCustomerAttributes` | `write` | Update customer attributes |
| `customersBulk.bulkBatchUpdateCustomers` | `kustomer.api.customersBulk.bulkBatchUpdateCustomers` | `destructive` | Bulk batch update customers |
| `customersBulk.bulkCreateCustomers` | `kustomer.api.customersBulk.bulkCreateCustomers` | `destructive` | Bulk create customers |
| `customersBulk.bulkDeleteCustomers` | `kustomer.api.customersBulk.bulkDeleteCustomers` | `destructive` | Bulk delete customers |
| `customersConversations.createConversationForCustomer` | `kustomer.api.customersConversations.createConversationForCustomer` | `destructive` | Create conversation for customer |
| `customersConversations.getConversationsByCustomer` | `kustomer.api.customersConversations.getConversationsByCustomer` | `read` | Get conversations by customer |
| `customersDrafts.createDraftForCustomer` | `kustomer.api.customersDrafts.createDraftForCustomer` | `destructive` | Create draft for customer |
| `customersDrafts.getAllDraftsForCustomer` | `kustomer.api.customersDrafts.getAllDraftsForCustomer` | `read` | Get all drafts for customer |
| `customersEvents.getAllCustomerSessions` | `kustomer.api.customersEvents.getAllCustomerSessions` | `read` | Get all customer sessions |
| `customersEvents.getAllEventsByCustomerForSession` | `kustomer.api.customersEvents.getAllEventsByCustomerForSession` | `read` | Get all events by customer for session |
| `customersEvents.getCustomerEvent` | `kustomer.api.customersEvents.getCustomerEvent` | `read` | Get customer event |
| `customersKObjects.createCustomerKObjectCustomObject` | `kustomer.api.customersKObjects.createCustomerKObjectCustomObject` | `write` | Create customer KObject (custom Object) |
| `customersKObjects.findCustomerKObjectsCustomObjects` | `kustomer.api.customersKObjects.findCustomerKObjectsCustomObjects` | `read` | Find customer KObjects (custom Objects) |
| `customersMerges.createCustomerMerge` | `kustomer.api.customersMerges.createCustomerMerge` | `destructive` | Create customer merge |
| `customersMerges.getCustomerMerge` | `kustomer.api.customersMerges.getCustomerMerge` | `read` | Get customer merge |
| `customersMerges.getCustomerMergesByCustomerID` | `kustomer.api.customersMerges.getCustomerMergesByCustomerID` | `read` | Get customer merges by customer ID |
| `customersMessages.createMessageByCustomerID` | `kustomer.api.customersMessages.createMessageByCustomerID` | `destructive` | Create message by customer ID |
| `customersMessages.getMessagesByCustomerID` | `kustomer.api.customersMessages.getMessagesByCustomerID` | `read` | Get messages by customer ID |
| `customersNotes.getNotesByCustomerID` | `kustomer.api.customersNotes.getNotesByCustomerID` | `read` | Get notes by customer ID |
| `drafts.deleteDraft` | `kustomer.api.drafts.deleteDraft` | `destructive` | Delete draft |
| `drafts.getDraftForwardByID` | `kustomer.api.drafts.getDraftForwardByID` | `read` | Get draft forward by ID |
| `drafts.getOutboundAccounts` | `kustomer.api.drafts.getOutboundAccounts` | `read` | Get outbound accounts |
| `drafts.updateDraft` | `kustomer.api.drafts.updateDraft` | `destructive` | Update draft |
| `drafts.updateDraftForward` | `kustomer.api.drafts.updateDraftForward` | `destructive` | Update draft forward |
| `draftsAttachments.createDraftAttachment` | `kustomer.api.draftsAttachments.createDraftAttachment` | `write` | Create draft attachment |
| `draftsAttachments.deleteDraftAttachment` | `kustomer.api.draftsAttachments.deleteDraftAttachment` | `destructive` | Delete draft attachment |
| `draftsAttachments.getDraftAttachment` | `kustomer.api.draftsAttachments.getDraftAttachment` | `read` | Get draft attachment |
| `draftsAttachments.getDraftAttachments` | `kustomer.api.draftsAttachments.getDraftAttachments` | `read` | Get draft attachments |
| `evaluationRuns.getEvaluationRunByID` | `kustomer.api.evaluationRuns.getEvaluationRunByID` | `read` | Get evaluation run by ID |
| `evaluationRuns.listEvaluationRuns` | `kustomer.api.evaluationRuns.listEvaluationRuns` | `read` | List evaluation runs |
| `evaluations.createAnEvaluation` | `kustomer.api.evaluations.createAnEvaluation` | `write` | Create an evaluation |
| `evaluations.deleteAnEvaluation` | `kustomer.api.evaluations.deleteAnEvaluation` | `destructive` | Delete an evaluation |
| `evaluations.getEvaluationByID` | `kustomer.api.evaluations.getEvaluationByID` | `read` | Get evaluation by ID |
| `evaluations.listEvaluationsForAnAutomation` | `kustomer.api.evaluations.listEvaluationsForAnAutomation` | `read` | List evaluations for an automation |
| `evaluations.runAnEvaluation` | `kustomer.api.evaluations.runAnEvaluation` | `destructive` | Run an evaluation |
| `evaluations.updateAnEvaluation` | `kustomer.api.evaluations.updateAnEvaluation` | `write` | Update an evaluation |
| `evaluationTestCaseResults.getTestCaseResultByID` | `kustomer.api.evaluationTestCaseResults.getTestCaseResultByID` | `read` | Get test case result by ID |
| `evaluationTestCaseResults.listEvaluationTestCaseResults` | `kustomer.api.evaluationTestCaseResults.listEvaluationTestCaseResults` | `read` | List evaluation test case results |
| `evaluationTestCases.createAnEvaluationTestCase` | `kustomer.api.evaluationTestCases.createAnEvaluationTestCase` | `write` | Create an evaluation test case |
| `evaluationTestCases.deleteAnEvaluationTestCase` | `kustomer.api.evaluationTestCases.deleteAnEvaluationTestCase` | `destructive` | Delete an evaluation test case |
| `evaluationTestCases.getEvaluationTestCaseByID` | `kustomer.api.evaluationTestCases.getEvaluationTestCaseByID` | `read` | Get evaluation test case by ID |
| `evaluationTestCases.listEvaluationTestCases` | `kustomer.api.evaluationTestCases.listEvaluationTestCases` | `read` | List evaluation test cases |
| `evaluationTestCases.updateAnEvaluationTestCase` | `kustomer.api.evaluationTestCases.updateAnEvaluationTestCase` | `write` | Update an evaluation test case |
| `forms.createAForm` | `kustomer.api.forms.createAForm` | `write` | Create a Form |
| `forms.deleteForm` | `kustomer.api.forms.deleteForm` | `destructive` | Delete Form |
| `forms.getFormByID` | `kustomer.api.forms.getFormByID` | `read` | Get Form by ID |
| `forms.getForms` | `kustomer.api.forms.getForms` | `read` | Get Forms |
| `forms.updateForm` | `kustomer.api.forms.updateForm` | `write` | Update Form |
| `forwardsAttachments.createForwardAttachment` | `kustomer.api.forwardsAttachments.createForwardAttachment` | `destructive` | Create forward attachment |
| `forwardsAttachments.deleteForwardAttachment` | `kustomer.api.forwardsAttachments.deleteForwardAttachment` | `destructive` | Delete Forward Attachment |
| `forwardsAttachments.getForwardAttachment` | `kustomer.api.forwardsAttachments.getForwardAttachment` | `read` | Get forward attachment |
| `forwardsAttachments.getForwardAttachments` | `kustomer.api.forwardsAttachments.getForwardAttachments` | `read` | Get forward attachments |
| `hooksEmailHooks.createEmailHook` | `kustomer.api.hooksEmailHooks.createEmailHook` | `destructive` | Create Email Hook |
| `hooksEmailHooks.getAnEmailHookByID` | `kustomer.api.hooksEmailHooks.getAnEmailHookByID` | `read` | Get an Email Hook by ID |
| `hooksEmailHooks.getEmailHooks` | `kustomer.api.hooksEmailHooks.getEmailHooks` | `read` | Get Email Hooks |
| `hooksEmailHooks.getEmailHookTransactions` | `kustomer.api.hooksEmailHooks.getEmailHookTransactions` | `read` | Get Email Hook Transactions |
| `hooksEmailHooks.updateEmailHook` | `kustomer.api.hooksEmailHooks.updateEmailHook` | `destructive` | Update Email Hook |
| `hooksFormHooks.createFormHook` | `kustomer.api.hooksFormHooks.createFormHook` | `write` | Create Form Hook |
| `hooksFormHooks.createFormHookOrgTransaction` | `kustomer.api.hooksFormHooks.createFormHookOrgTransaction` | `destructive` | Create Form Hook Org Transaction |
| `hooksFormHooks.createFormHookTransaction` | `kustomer.api.hooksFormHooks.createFormHookTransaction` | `destructive` | Create Form Hook Transaction |
| `hooksFormHooks.getAFormHookByID` | `kustomer.api.hooksFormHooks.getAFormHookByID` | `read` | Get a Form Hook by ID |
| `hooksFormHooks.getFormHooks` | `kustomer.api.hooksFormHooks.getFormHooks` | `read` | Get Form Hooks |
| `hooksFormHooks.gETFormHookTransactions` | `kustomer.api.hooksFormHooks.gETFormHookTransactions` | `read` | GET Form Hook Transactions |
| `hooksFormHooks.updateFormHook` | `kustomer.api.hooksFormHooks.updateFormHook` | `write` | Update Form Hook |
| `hooksWebHooks.createWebHook` | `kustomer.api.hooksWebHooks.createWebHook` | `write` | Create Web Hook |
| `hooksWebHooks.createWebHookTransaction` | `kustomer.api.hooksWebHooks.createWebHookTransaction` | `destructive` | Create Web Hook Transaction |
| `hooksWebHooks.getAWebHookByID` | `kustomer.api.hooksWebHooks.getAWebHookByID` | `read` | Get a Web Hook by ID |
| `hooksWebHooks.getWebHooks` | `kustomer.api.hooksWebHooks.getWebHooks` | `read` | Get Web Hooks |
| `hooksWebHooks.getWebHookTransactions` | `kustomer.api.hooksWebHooks.getWebHookTransactions` | `read` | Get Web Hook Transactions |
| `hooksWebHooks.updateWebHook` | `kustomer.api.hooksWebHooks.updateWebHook` | `write` | Update Web Hook |
| `klasses.createKlass` | `kustomer.api.klasses.createKlass` | `write` | Create Klass |
| `klasses.deleteKlass` | `kustomer.api.klasses.deleteKlass` | `destructive` | Delete Klass |
| `klasses.getKlassByID` | `kustomer.api.klasses.getKlassByID` | `read` | Get Klass by ID |
| `klasses.getKlasses` | `kustomer.api.klasses.getKlasses` | `read` | Get Klasses |
| `klasses.updateKlassByID` | `kustomer.api.klasses.updateKlassByID` | `write` | Update Klass by ID |
| `knowledgeBases.createKnowledgeBase` | `kustomer.api.knowledgeBases.createKnowledgeBase` | `write` | Create Knowledge Base |
| `knowledgeBases.getKnowledgeBaseByID` | `kustomer.api.knowledgeBases.getKnowledgeBaseByID` | `read` | Get Knowledge Base by ID |
| `knowledgeBases.updateKnowledgeBase` | `kustomer.api.knowledgeBases.updateKnowledgeBase` | `write` | Update Knowledge Base |
| `knowledgeBasesCustomDomains.deleteCustomDomain` | `kustomer.api.knowledgeBasesCustomDomains.deleteCustomDomain` | `destructive` | Delete Custom Domain |
| `kObjectsCustomObjects.createKObject` | `kustomer.api.kObjectsCustomObjects.createKObject` | `write` | Create KObject |
| `kObjectsCustomObjects.deleteKObjectCustomObjectByID` | `kustomer.api.kObjectsCustomObjects.deleteKObjectCustomObjectByID` | `destructive` | Delete KObject (custom object) by ID |
| `kObjectsCustomObjects.getKObjectByExternalID` | `kustomer.api.kObjectsCustomObjects.getKObjectByExternalID` | `read` | Get KObject by external ID |
| `kObjectsCustomObjects.getKObjectCustomObjectByID` | `kustomer.api.kObjectsCustomObjects.getKObjectCustomObjectByID` | `read` | Get KObject (custom object) by ID |
| `kObjectsCustomObjects.getKObjectsCustomObjects` | `kustomer.api.kObjectsCustomObjects.getKObjectsCustomObjects` | `read` | Get KObjects (custom objects) |
| `kObjectsCustomObjects.updateKObjectCustomObjectByID` | `kustomer.api.kObjectsCustomObjects.updateKObjectCustomObjectByID` | `write` | Update KObject (custom object) by ID |
| `kObjectsCustomObjectsBulk.bulkBatchUpdateKObjectsCustomObjects` | `kustomer.api.kObjectsCustomObjectsBulk.bulkBatchUpdateKObjectsCustomObjects` | `destructive` | Bulk batch update KObjects (custom objects) |
| `kObjectsCustomObjectsBulk.bulkCreateKObjectsCustomObjects` | `kustomer.api.kObjectsCustomObjectsBulk.bulkCreateKObjectsCustomObjects` | `destructive` | Bulk create KObjects (custom objects) |
| `kObjectsCustomObjectsBulk.bulkDeleteKObjectsCustomObjects` | `kustomer.api.kObjectsCustomObjectsBulk.bulkDeleteKObjectsCustomObjects` | `destructive` | Bulk delete KObjects (custom objects) |
| `kViewsKlassViews.getKViews` | `kustomer.api.kViewsKlassViews.getKViews` | `read` | Get KViews |
| `kViewsKlassViews.getKViewsByResource` | `kustomer.api.kViewsKlassViews.getKViewsByResource` | `read` | Get KViews by Resource |
| `kViewsKlassViews.updateKView` | `kustomer.api.kViewsKlassViews.updateKView` | `write` | Update KView |
| `kViewsKlassViews.updateKViewsOrder` | `kustomer.api.kViewsKlassViews.updateKViewsOrder` | `write` | Update KViews Order |
| `media.createMedia` | `kustomer.api.media.createMedia` | `write` | Create media |
| `media.getMediaByID` | `kustomer.api.media.getMediaByID` | `read` | Get media by ID |
| `media.updateMediaByID` | `kustomer.api.media.updateMediaByID` | `write` | Update media by ID |
| `messages.createMessage` | `kustomer.api.messages.createMessage` | `destructive` | Create message |
| `messages.getAMessageByExternalID` | `kustomer.api.messages.getAMessageByExternalID` | `read` | Get a Message by External ID |
| `messages.getMessageByID` | `kustomer.api.messages.getMessageByID` | `read` | Get message by ID |
| `messages.getMessages` | `kustomer.api.messages.getMessages` | `read` | Get messages |
| `messages.redactAMessage` | `kustomer.api.messages.redactAMessage` | `destructive` | Redact a message |
| `messages.updateMessageAttributesByID` | `kustomer.api.messages.updateMessageAttributesByID` | `destructive` | Update message attributes by ID |
| `messages.updateMessageByID` | `kustomer.api.messages.updateMessageByID` | `destructive` | Update message by ID |
| `messagesBulk.bulkBatchUpdateMessages` | `kustomer.api.messagesBulk.bulkBatchUpdateMessages` | `destructive` | Bulk batch update messages |
| `messagesBulk.bulkCreateMessages` | `kustomer.api.messagesBulk.bulkCreateMessages` | `destructive` | Bulk create messages |
| `metrics.queueMetrics` | `kustomer.api.metrics.queueMetrics` | `read` | Queue metrics |
| `notes.createNote` | `kustomer.api.notes.createNote` | `destructive` | Create note |
| `notes.deleteNoteByID` | `kustomer.api.notes.deleteNoteByID` | `destructive` | Delete note by ID |
| `notes.getNoteByID` | `kustomer.api.notes.getNoteByID` | `read` | Get note by ID |
| `notes.getNotes` | `kustomer.api.notes.getNotes` | `read` | Get notes |
| `notes.updateNoteAttributesByID` | `kustomer.api.notes.updateNoteAttributesByID` | `destructive` | Update note attributes by ID |
| `notes.updateNoteByID` | `kustomer.api.notes.updateNoteByID` | `destructive` | Update note by ID |
| `notesBulk.bulkBatchUpdateNotes` | `kustomer.api.notesBulk.bulkBatchUpdateNotes` | `destructive` | Bulk batch update notes |
| `notesBulk.bulkCreateNotes` | `kustomer.api.notesBulk.bulkCreateNotes` | `destructive` | Bulk create notes |
| `notesConversations.createNoteWithinConversation` | `kustomer.api.notesConversations.createNoteWithinConversation` | `destructive` | Create note within conversation |
| `notifications.deleteNotifications` | `kustomer.api.notifications.deleteNotifications` | `destructive` | Delete notifications |
| `notifications.getNotifications` | `kustomer.api.notifications.getNotifications` | `read` | Get notifications |
| `notifications.updateNotifications` | `kustomer.api.notifications.updateNotifications` | `write` | Update notifications |
| `notificationsLogs.getNotificationsLogsSettings` | `kustomer.api.notificationsLogs.getNotificationsLogsSettings` | `read` | Get notifications logs settings |
| `notificationsLogs.updateNotificationsLogsSettings` | `kustomer.api.notificationsLogs.updateNotificationsLogsSettings` | `write` | Update notifications logs settings |
| `notificationsSettings.getNotificationSettingsForCurrentUser` | `kustomer.api.notificationsSettings.getNotificationSettingsForCurrentUser` | `read` | Get notification settings for current user |
| `notificationsSettings.updateNotificationSettingsForCurrentUser` | `kustomer.api.notificationsSettings.updateNotificationSettingsForCurrentUser` | `destructive` | Update notification settings for current user |
| `outboundWebHooks.createOutboundWebhook` | `kustomer.api.outboundWebHooks.createOutboundWebhook` | `write` | Create Outbound Webhook |
| `outboundWebHooks.deleteOutboundWebhook` | `kustomer.api.outboundWebHooks.deleteOutboundWebhook` | `destructive` | Delete Outbound Webhook |
| `outboundWebHooks.getOutboundWebhook` | `kustomer.api.outboundWebHooks.getOutboundWebhook` | `read` | Get Outbound Webhook |
| `outboundWebHooks.listOutboundWebhooks` | `kustomer.api.outboundWebHooks.listOutboundWebhooks` | `read` | List Outbound Webhooks |
| `outboundWebHooks.listSubscribableEvents` | `kustomer.api.outboundWebHooks.listSubscribableEvents` | `read` | List Subscribable Events |
| `outboundWebHooks.updateOutboundWebhook` | `kustomer.api.outboundWebHooks.updateOutboundWebhook` | `write` | Update Outbound Webhook |
| `outboundWebHooksTransactions.listTransactions` | `kustomer.api.outboundWebHooksTransactions.listTransactions` | `read` | List Transactions |
| `outboundWebHooksTransactions.listTransactionsForWebhook` | `kustomer.api.outboundWebHooksTransactions.listTransactionsForWebhook` | `read` | List Transactions For Webhook |
| `queueRules.createQueueRule` | `kustomer.api.queueRules.createQueueRule` | `write` | Create queue rule |
| `queueRules.deleteQueueRule` | `kustomer.api.queueRules.deleteQueueRule` | `destructive` | Delete queue rule |
| `queueRules.getQueueCriteria` | `kustomer.api.queueRules.getQueueCriteria` | `read` | Get queue criteria |
| `queueRules.getQueueRule` | `kustomer.api.queueRules.getQueueRule` | `read` | Get queue rule |
| `queueRules.getQueueRules` | `kustomer.api.queueRules.getQueueRules` | `read` | Get queue rules |
| `queueRules.updateQueueRule` | `kustomer.api.queueRules.updateQueueRule` | `write` | Update queue rule |
| `queueRules.updateQueueRuleOrder` | `kustomer.api.queueRules.updateQueueRuleOrder` | `write` | Update queue rule order |
| `queues.createQueue` | `kustomer.api.queues.createQueue` | `write` | Create queue |
| `queues.getQueue` | `kustomer.api.queues.getQueue` | `read` | Get queue |
| `queues.getQueues` | `kustomer.api.queues.getQueues` | `read` | Get queues |
| `queues.updateQueueByID` | `kustomer.api.queues.updateQueueByID` | `write` | Update queue by ID |
| `resources.getAllCustomerEventsDeprecated` | `kustomer.api.resources.getAllCustomerEventsDeprecated` | `read` | Get all customer events (deprecated) |
| `roleGroups.createARoleGroup` | `kustomer.api.roleGroups.createARoleGroup` | `destructive` | Create a Role Group |
| `roleGroups.deleteARoleGroup` | `kustomer.api.roleGroups.deleteARoleGroup` | `destructive` | Delete a Role Group |
| `roleGroups.getAllRoleGroups` | `kustomer.api.roleGroups.getAllRoleGroups` | `read` | Get All Role Groups |
| `roleGroups.getARoleGroupByID` | `kustomer.api.roleGroups.getARoleGroupByID` | `read` | Get A Role Group By ID |
| `roleGroups.updateARoleGroup` | `kustomer.api.roleGroups.updateARoleGroup` | `destructive` | Update a Role Group |
| `routes.createACategoryRoute` | `kustomer.api.routes.createACategoryRoute` | `write` | Create a Category Route |
| `routes.createARoute` | `kustomer.api.routes.createARoute` | `write` | Create a Route |
| `routes.deleteRouteByID` | `kustomer.api.routes.deleteRouteByID` | `destructive` | Delete Route by ID |
| `routes.getRouteByID` | `kustomer.api.routes.getRouteByID` | `read` | Get Route by ID |
| `routes.getRouteByURLPublic` | `kustomer.api.routes.getRouteByURLPublic` | `read` | Get Route by URL (Public) |
| `routes.getRoutes` | `kustomer.api.routes.getRoutes` | `read` | Get Routes |
| `routes.getRoutesByArticleID` | `kustomer.api.routes.getRoutesByArticleID` | `read` | Get Routes by Article ID |
| `routes.getRoutesByCategoryID` | `kustomer.api.routes.getRoutesByCategoryID` | `read` | Get Routes by Category ID |
| `routes.updateRoute` | `kustomer.api.routes.updateRoute` | `write` | Update Route |
| `routingUserStatuses.createRoutingUserStatus` | `kustomer.api.routingUserStatuses.createRoutingUserStatus` | `destructive` | Create routing user status |
| `routingUserStatuses.getRoutingUserStatus` | `kustomer.api.routingUserStatuses.getRoutingUserStatus` | `read` | Get routing user status |
| `routingUserStatuses.getRoutingUserStatuses` | `kustomer.api.routingUserStatuses.getRoutingUserStatuses` | `read` | Get routing user statuses |
| `routingUserStatuses.updateRoutingUserStatus` | `kustomer.api.routingUserStatuses.updateRoutingUserStatus` | `destructive` | Update routing user status |
| `satisfaction.getSatisfactionResponse` | `kustomer.api.satisfaction.getSatisfactionResponse` | `read` | Get satisfaction response |
| `satisfaction.getSatisfactions` | `kustomer.api.satisfaction.getSatisfactions` | `read` | Get Satisfactions |
| `satisfactionSurveys.createASatisfactionSurvey` | `kustomer.api.satisfactionSurveys.createASatisfactionSurvey` | `write` | Create a satisfaction survey |
| `satisfactionSurveys.updateASatisfactionSurvey` | `kustomer.api.satisfactionSurveys.updateASatisfactionSurvey` | `write` | Update a satisfaction survey |
| `satisfactionSurveys.updateSatisfactionSurveyOrder` | `kustomer.api.satisfactionSurveys.updateSatisfactionSurveyOrder` | `write` | Update satisfaction survey order |
| `search.createCustomerArchiveSearch` | `kustomer.api.search.createCustomerArchiveSearch` | `write` | Create customer archive search |
| `search.createCustomerSearch` | `kustomer.api.search.createCustomerSearch` | `write` | Create customer search |
| `searchFilters.createSavedSearch` | `kustomer.api.searchFilters.createSavedSearch` | `write` | Create Saved Search |
| `searchFilters.deleteSearchByID` | `kustomer.api.searchFilters.deleteSearchByID` | `destructive` | Delete search by ID |
| `searchFilters.getAllSearches` | `kustomer.api.searchFilters.getAllSearches` | `read` | Get all searches |
| `searchFilters.getSavedSearchByID` | `kustomer.api.searchFilters.getSavedSearchByID` | `read` | Get saved search by ID |
| `searchFilters.getSchemaForSearches` | `kustomer.api.searchFilters.getSchemaForSearches` | `read` | Get schema for searches |
| `searchFilters.getSearchPositions` | `kustomer.api.searchFilters.getSearchPositions` | `read` | Get search positions |
| `searchFilters.updateSearchByID` | `kustomer.api.searchFilters.updateSearchByID` | `write` | Update search by ID |
| `searchFilters.updateSearchPositions` | `kustomer.api.searchFilters.updateSearchPositions` | `write` | Update search positions |
| `searchFiltersFolders.createSearchFolder` | `kustomer.api.searchFiltersFolders.createSearchFolder` | `write` | Create search folder |
| `searchFiltersFolders.deleteSearchFolderByID` | `kustomer.api.searchFiltersFolders.deleteSearchFolderByID` | `destructive` | Delete search folder by ID |
| `searchFiltersFolders.updateSearchFolderByID` | `kustomer.api.searchFiltersFolders.updateSearchFolderByID` | `write` | Update search folder by ID |
| `searchFiltersPinned.deletePinnedSearchByID` | `kustomer.api.searchFiltersPinned.deletePinnedSearchByID` | `destructive` | Delete pinned search by ID |
| `searchFiltersPinned.getAllPinnedSearches` | `kustomer.api.searchFiltersPinned.getAllPinnedSearches` | `read` | Get all pinned searches |
| `searchFiltersPinned.pinSearch` | `kustomer.api.searchFiltersPinned.pinSearch` | `write` | Pin search |
| `settings.getASetting` | `kustomer.api.settings.getASetting` | `read` | Get a setting |
| `settings.getSettings` | `kustomer.api.settings.getSettings` | `read` | Get settings |
| `settings.getTheChannelAvailabilityModeSetting` | `kustomer.api.settings.getTheChannelAvailabilityModeSetting` | `read` | Get the channel availability mode setting |
| `settings.getUserSettings` | `kustomer.api.settings.getUserSettings` | `read` | Get user settings |
| `settings.getUserSettingsForCurrentUser` | `kustomer.api.settings.getUserSettingsForCurrentUser` | `read` | Get user settings for current user |
| `settings.updateASetting` | `kustomer.api.settings.updateASetting` | `write` | Update a setting |
| `settings.updateTheChannelAvailabilityModeSetting` | `kustomer.api.settings.updateTheChannelAvailabilityModeSetting` | `write` | Update the channel availability mode setting |
| `settingsSpecificUser.getSpecificUserSetting` | `kustomer.api.settingsSpecificUser.getSpecificUserSetting` | `read` | Get specific user setting |
| `settingsSpecificUser.getSpecificUserSettingForCurrentUser` | `kustomer.api.settingsSpecificUser.getSpecificUserSettingForCurrentUser` | `read` | Get specific user setting for current user |
| `settingsSpecificUser.updateSpecificUserSetting` | `kustomer.api.settingsSpecificUser.updateSpecificUserSetting` | `destructive` | Update specific user setting |
| `settingsSpecificUser.updateSpecificUserSettingForCurrentUser` | `kustomer.api.settingsSpecificUser.updateSpecificUserSettingForCurrentUser` | `destructive` | Update specific user setting for current user |
| `shortcuts.createAShortcut` | `kustomer.api.shortcuts.createAShortcut` | `write` | Create a shortcut |
| `shortcuts.deleteAShortcut` | `kustomer.api.shortcuts.deleteAShortcut` | `destructive` | Delete a shortcut |
| `shortcuts.getAllShortcuts` | `kustomer.api.shortcuts.getAllShortcuts` | `read` | Get all shortcuts |
| `shortcuts.getAShortcut` | `kustomer.api.shortcuts.getAShortcut` | `read` | Get a shortcut |
| `shortcuts.updateAShortcut` | `kustomer.api.shortcuts.updateAShortcut` | `write` | Update a shortcut |
| `shortcutsCategories.createAShortcutCategory` | `kustomer.api.shortcutsCategories.createAShortcutCategory` | `write` | Create a shortcut category |
| `shortcutsCategories.deleteAShortcutCategory` | `kustomer.api.shortcutsCategories.deleteAShortcutCategory` | `destructive` | Delete a shortcut category |
| `shortcutsCategories.getAShortcutCategory` | `kustomer.api.shortcutsCategories.getAShortcutCategory` | `read` | Get a shortcut category |
| `shortcutsCategories.getShortcutCategories` | `kustomer.api.shortcutsCategories.getShortcutCategories` | `read` | Get shortcut categories |
| `shortcutsCategories.updateAShortcutCategory` | `kustomer.api.shortcutsCategories.updateAShortcutCategory` | `write` | Update a shortcut category |
| `sLAs.getSLAByID` | `kustomer.api.sLAs.getSLAByID` | `read` | Get SLA by ID |
| `snippets.createSnippet` | `kustomer.api.snippets.createSnippet` | `write` | Create snippet |
| `snippets.getSnippetByIDOrKey` | `kustomer.api.snippets.getSnippetByIDOrKey` | `read` | Get snippet by ID or key |
| `snippets.getSnippets` | `kustomer.api.snippets.getSnippets` | `read` | Get snippets |
| `snippets.patchSnippet` | `kustomer.api.snippets.patchSnippet` | `write` | Patch snippet |
| `snippets.updateSnippet` | `kustomer.api.snippets.updateSnippet` | `write` | Update snippet |
| `snoozes.createASnooze` | `kustomer.api.snoozes.createASnooze` | `write` | Create a snooze |
| `snoozes.createSnooze` | `kustomer.api.snoozes.createSnooze` | `write` | Create snooze |
| `snoozes.deleteSnooze` | `kustomer.api.snoozes.deleteSnooze` | `destructive` | Delete snooze |
| `snoozes.getAllSnoozes` | `kustomer.api.snoozes.getAllSnoozes` | `read` | Get all snoozes |
| `snoozes.getSnoozeByID` | `kustomer.api.snoozes.getSnoozeByID` | `read` | Get snooze by ID |
| `snoozes.getSnoozes` | `kustomer.api.snoozes.getSnoozes` | `read` | Get snoozes |
| `snoozes.getSnoozesByKlassID` | `kustomer.api.snoozes.getSnoozesByKlassID` | `read` | Get snoozes by klass ID |
| `snoozes.settingsAndConfigurationsDeleteSnooze` | `kustomer.api.snoozes.settingsAndConfigurationsDeleteSnooze` | `destructive` | Delete snooze |
| `snoozes.settingsAndConfigurationsGetSnoozeById` | `kustomer.api.snoozes.settingsAndConfigurationsGetSnoozeById` | `read` | Get snooze by ID |
| `snoozes.updateSnooze` | `kustomer.api.snoozes.updateSnooze` | `write` | Update snooze |
| `snoozes.updateSnoozeByID` | `kustomer.api.snoozes.updateSnoozeByID` | `write` | Update snooze by ID |
| `spam.deleteASpamSender` | `kustomer.api.spam.deleteASpamSender` | `destructive` | Delete a spam sender |
| `spam.getASpamSenderByID` | `kustomer.api.spam.getASpamSenderByID` | `read` | Get a spam sender by ID |
| `spam.getSpamSenders` | `kustomer.api.spam.getSpamSenders` | `read` | Get spam senders |
| `spam.updateASpamSenderByID` | `kustomer.api.spam.updateASpamSenderByID` | `destructive` | Update a spam sender by ID |
| `spam.upsertSpamSender` | `kustomer.api.spam.upsertSpamSender` | `destructive` | Upsert spam sender |
| `subStatuses.createSubStatus` | `kustomer.api.subStatuses.createSubStatus` | `write` | Create sub-status |
| `subStatuses.deleteSubStatus` | `kustomer.api.subStatuses.deleteSubStatus` | `destructive` | Delete sub-status |
| `subStatuses.getSubStatusByID` | `kustomer.api.subStatuses.getSubStatusByID` | `read` | Get sub-status by ID |
| `subStatuses.getSubStatuses` | `kustomer.api.subStatuses.getSubStatuses` | `read` | Get sub-statuses |
| `subStatuses.updateSubStatus` | `kustomer.api.subStatuses.updateSubStatus` | `write` | Update sub-status |
| `summaries.batchGetAISummariesByResourceIDs` | `kustomer.api.summaries.batchGetAISummariesByResourceIDs` | `read` | Batch get AI summaries by resource IDs |
| `summaries.getAISummaryByResourceID` | `kustomer.api.summaries.getAISummaryByResourceID` | `read` | Get AI summary by resource ID |
| `tagsKnowledgeBase.createTag` | `kustomer.api.tagsKnowledgeBase.createTag` | `write` | Create tag |
| `tagsKnowledgeBase.getTags` | `kustomer.api.tagsKnowledgeBase.getTags` | `read` | Get tags |
| `tagsKnowledgeBase.getTagsByID` | `kustomer.api.tagsKnowledgeBase.getTagsByID` | `read` | Get Tags by ID |
| `tagsKnowledgeBase.updateTagByID` | `kustomer.api.tagsKnowledgeBase.updateTagByID` | `write` | Update Tag by ID. |
| `teamRoutingSettings.getAllTeamRoutingSettings` | `kustomer.api.teamRoutingSettings.getAllTeamRoutingSettings` | `read` | Get all team routing settings |
| `teamRoutingSettings.getCurrentUserSTeamRoutingSettings` | `kustomer.api.teamRoutingSettings.getCurrentUserSTeamRoutingSettings` | `read` | Get current user's team routing settings |
| `teamRoutingSettings.getTeamRoutingSettings` | `kustomer.api.teamRoutingSettings.getTeamRoutingSettings` | `read` | Get team routing settings |
| `teamRoutingSettings.updateTeamRoutingSettings` | `kustomer.api.teamRoutingSettings.updateTeamRoutingSettings` | `write` | Update team routing settings |
| `teams.addTeamMember` | `kustomer.api.teams.addTeamMember` | `write` | Add Team Member |
| `teams.createTeam` | `kustomer.api.teams.createTeam` | `write` | Create Team |
| `teams.getAUserSTeams` | `kustomer.api.teams.getAUserSTeams` | `read` | Get a User's Teams |
| `teams.getTeams` | `kustomer.api.teams.getTeams` | `read` | Get Teams |
| `teams.removeTeamMember` | `kustomer.api.teams.removeTeamMember` | `destructive` | Remove Team Member |
| `teamsByID.deleteTeam` | `kustomer.api.teamsByID.deleteTeam` | `destructive` | Delete Team |
| `teamsByID.getTeamByID` | `kustomer.api.teamsByID.getTeamByID` | `read` | Get Team by ID |
| `teamsByID.updateTeamAttributes` | `kustomer.api.teamsByID.updateTeamAttributes` | `write` | Update Team Attributes |
| `teamsByID.updateTeamByID` | `kustomer.api.teamsByID.updateTeamByID` | `write` | Update Team by ID |
| `templates.getTemplates` | `kustomer.api.templates.getTemplates` | `read` | Get Templates |
| `templates.getTemplatesByID` | `kustomer.api.templates.getTemplatesByID` | `read` | Get Templates by ID |
| `themes.createATheme` | `kustomer.api.themes.createATheme` | `write` | Create a Theme |
| `themes.getThemes` | `kustomer.api.themes.getThemes` | `read` | Get Themes |
| `themes.getThemesByID` | `kustomer.api.themes.getThemesByID` | `read` | Get Themes by ID |
| `themesDraftsAndRevisions.createThemeDraftRevision` | `kustomer.api.themesDraftsAndRevisions.createThemeDraftRevision` | `write` | Create Theme Draft Revision |
| `themesDraftsAndRevisions.deleteThemeDraftRevision` | `kustomer.api.themesDraftsAndRevisions.deleteThemeDraftRevision` | `destructive` | Delete Theme Draft Revision |
| `themesDraftsAndRevisions.getThemeRevisionByID` | `kustomer.api.themesDraftsAndRevisions.getThemeRevisionByID` | `read` | Get Theme Revision by ID |
| `themesDraftsAndRevisions.getThemeRevisions` | `kustomer.api.themesDraftsAndRevisions.getThemeRevisions` | `read` | Get Theme Revisions |
| `themesDraftsAndRevisions.updateThemeDraftRevision` | `kustomer.api.themesDraftsAndRevisions.updateThemeDraftRevision` | `write` | Update Theme Draft Revision |
| `themesThemeFiles.createRevisionThemeFile` | `kustomer.api.themesThemeFiles.createRevisionThemeFile` | `write` | Create Revision Theme File |
| `themesThemeFiles.deleteRevisionThemeFile` | `kustomer.api.themesThemeFiles.deleteRevisionThemeFile` | `destructive` | Delete Revision Theme File |
| `themesThemeFiles.getThemeFileByRevision` | `kustomer.api.themesThemeFiles.getThemeFileByRevision` | `read` | Get Theme File by Revision |
| `themesThemeFiles.getThemeFilesByRevision` | `kustomer.api.themesThemeFiles.getThemeFilesByRevision` | `read` | Get Theme Files by Revision |
| `themesThemeFiles.updateRevisionThemeFile` | `kustomer.api.themesThemeFiles.updateRevisionThemeFile` | `write` | Update Revision Theme File |
| `trackingEvents.createTrackingEvent` | `kustomer.api.trackingEvents.createTrackingEvent` | `destructive` | Create tracking event |
| `trackingEvents.createTrackingIdentity` | `kustomer.api.trackingEvents.createTrackingIdentity` | `write` | Create tracking identity |
| `trackingEvents.createTrackingIdentityAndTrackEvent` | `kustomer.api.trackingEvents.createTrackingIdentityAndTrackEvent` | `destructive` | Create tracking identity and track event |
| `users.createInviteNewUser` | `kustomer.api.users.createInviteNewUser` | `destructive` | Create / Invite New User |
| `users.getCurrentUser` | `kustomer.api.users.getCurrentUser` | `read` | Get Current User |
| `users.getUsers` | `kustomer.api.users.getUsers` | `read` | Get Users |
| `users.updateCurrentUser` | `kustomer.api.users.updateCurrentUser` | `destructive` | Update Current User |
| `usersByID.getMultipleUsersByIDs` | `kustomer.api.usersByID.getMultipleUsersByIDs` | `read` | Get Multiple Users by IDs |
| `usersByID.getUserByID` | `kustomer.api.usersByID.getUserByID` | `read` | Get User by ID |
| `usersByID.updateUserByID` | `kustomer.api.usersByID.updateUserByID` | `destructive` | Update User by ID |
| `voiceRecordings.updateAVoiceRecording` | `kustomer.api.voiceRecordings.updateAVoiceRecording` | `destructive` | Update a voice recording |
| `workflowProcessesErrors.getProcessesErrorsByWorkflow` | `kustomer.api.workflowProcessesErrors.getProcessesErrorsByWorkflow` | `read` | Get processes (errors) by workflow |
| `workflows.createAWorkflow` | `kustomer.api.workflows.createAWorkflow` | `destructive` | Create a workflow |
| `workflows.getAWorkflowBasedOnTheID` | `kustomer.api.workflows.getAWorkflowBasedOnTheID` | `read` | Get a workflow based on the ID |
| `workflows.getWorkflows` | `kustomer.api.workflows.getWorkflows` | `read` | Get workflows |
| `workflows.updateAWorkflowBasedOnTheID` | `kustomer.api.workflows.updateAWorkflowBasedOnTheID` | `destructive` | Update a workflow based on the ID |
| `workflowVariables.createAWorkflowVariableForAWorkflow` | `kustomer.api.workflowVariables.createAWorkflowVariableForAWorkflow` | `destructive` | Create a workflow variable for a workflow |
| `workflowVariables.deleteAWorkflowVariable` | `kustomer.api.workflowVariables.deleteAWorkflowVariable` | `destructive` | Delete a workflow variable |
| `workflowVariables.getAllVariablesForAWorkflow` | `kustomer.api.workflowVariables.getAllVariablesForAWorkflow` | `read` | Get all variables for a workflow |
| `workflowVariables.getAWorkflowVariable` | `kustomer.api.workflowVariables.getAWorkflowVariable` | `read` | Get a workflow variable |
| `workflowVariables.updateAWorkflowVariable` | `kustomer.api.workflowVariables.updateAWorkflowVariable` | `destructive` | Update a workflow variable |
| `workItems.createWorkItem` | `kustomer.api.workItems.createWorkItem` | `write` | Create work item |
| `workItems.getNextWorkItemInAQueue` | `kustomer.api.workItems.getNextWorkItemInAQueue` | `read` | Get next work item in a queue |
| `workItems.getWorkItem` | `kustomer.api.workItems.getWorkItem` | `read` | Get work item |
| `workItems.getWorkItems` | `kustomer.api.workItems.getWorkItems` | `read` | Get work items |
| `workItems.getWorkItemsByConversation` | `kustomer.api.workItems.getWorkItemsByConversation` | `read` | Get work items by conversation |
| `workItems.getWorkItemsInAQueue` | `kustomer.api.workItems.getWorkItemsInAQueue` | `read` | Get work items in a queue |
| `workItems.updateWorkItem` | `kustomer.api.workItems.updateWorkItem` | `write` | Update work item |
| `workSessions.getWorkSessions` | `kustomer.api.workSessions.getWorkSessions` | `read` | Get work sessions |
| `workSessions.getWorkSessionsByQueueID` | `kustomer.api.workSessions.getWorkSessionsByQueueID` | `read` | Get work sessions by queue ID |
| `workSessions.getWorkSessionsByUserID` | `kustomer.api.workSessions.getWorkSessionsByUserID` | `read` | Get work sessions by user ID |
| `workSessionsBySessionID.getWorkItemsByWorkSession` | `kustomer.api.workSessionsBySessionID.getWorkItemsByWorkSession` | `read` | Get work items By work session |
| `workSessionsBySessionID.getWorkSessionByID` | `kustomer.api.workSessionsBySessionID.getWorkSessionByID` | `read` | Get work session by ID |
| `workSessionsBySessionID.updateWorkSessionByID` | `kustomer.api.workSessionsBySessionID.updateWorkSessionByID` | `write` | Update work session by ID |
| `workSessionsCurrent.getCurrentWorkSession` | `kustomer.api.workSessionsCurrent.getCurrentWorkSession` | `read` | Get current work session |
| `workSessionsCurrent.getCurrentWorkSessionByUserID` | `kustomer.api.workSessionsCurrent.getCurrentWorkSessionByUserID` | `read` | Get current work session by user ID |
| `workSessionsCurrent.getWorkItemsInCurrentWorkSession` | `kustomer.api.workSessionsCurrent.getWorkItemsInCurrentWorkSession` | `read` | Get work items in current work session |
| `workSessionsCurrent.updateCurrentWorkSession` | `kustomer.api.workSessionsCurrent.updateCurrentWorkSession` | `write` | Update current work session |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 12 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kustomer

## License

Apache-2.0
