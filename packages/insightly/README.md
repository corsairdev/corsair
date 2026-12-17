# @corsair-dev/insightly

Manage Insightly CRM and service records, contacts, opportunities, custom objects, files and projects.

## Install

```bash
pnpm add @corsair-dev/insightly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activitySets.getActivitySet` | `insightly.api.activitySets.getActivitySet` | `read` | Gets a single Activity Set |
| `activitySets.getActivitySets` | `insightly.api.activitySets.getActivitySets` | `read` | Gets a list of Activity Sets |
| `comments.addFileAttachment` | `insightly.api.comments.addFileAttachment` | `destructive` | Adds a File Attachment to a Comment |
| `comments.deleteEntity` | `insightly.api.comments.deleteEntity` | `destructive` | Deletes a Comment |
| `comments.getFileAttachments` | `insightly.api.comments.getFileAttachments` | `read` | Gets a Comment's File Attachments |
| `comments.updateEntity` | `insightly.api.comments.updateEntity` | `destructive` | Updates a Comment |
| `contacts.addActivitySetAssignment` | `insightly.api.contacts.addActivitySetAssignment` | `destructive` | Adds an Activity Set to a Contact |
| `contacts.addEntity` | `insightly.api.contacts.addEntity` | `write` | Adds a Contact |
| `contacts.addFileAttachment` | `insightly.api.contacts.addFileAttachment` | `write` | Adds a File Attachment to a Contact |
| `contacts.addFollow` | `insightly.api.contacts.addFollow` | `write` | Start following a Contact |
| `contacts.addLink` | `insightly.api.contacts.addLink` | `write` | Adds a Link |
| `contacts.addNotes` | `insightly.api.contacts.addNotes` | `write` | Adds a Note to a Contact |
| `contacts.addTag` | `insightly.api.contacts.addTag` | `write` | Adds a Tag to a Contact |
| `contacts.deleteEntity` | `insightly.api.contacts.deleteEntity` | `destructive` | Deletes a Contact |
| `contacts.deleteFollow` | `insightly.api.contacts.deleteFollow` | `destructive` | Stop following a Contact |
| `contacts.deleteImage` | `insightly.api.contacts.deleteImage` | `destructive` | Deletes a Contact's Image |
| `contacts.deleteImageField` | `insightly.api.contacts.deleteImageField` | `destructive` | Deletes a Contact's Custom Image Field |
| `contacts.deleteLink` | `insightly.api.contacts.deleteLink` | `destructive` | Deletes a Link |
| `contacts.deleteTag` | `insightly.api.contacts.deleteTag` | `destructive` | Deletes a Tag from a Contact |
| `contacts.generateMergeDocument` | `insightly.api.contacts.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `contacts.getDates` | `insightly.api.contacts.getDates` | `read` | Gets a Contact's Dates |
| `contacts.getEmails` | `insightly.api.contacts.getEmails` | `read` | Gets a list of a Contact's Emails |
| `contacts.getEntities` | `insightly.api.contacts.getEntities` | `read` | Gets a list of Contacts |
| `contacts.getEntitiesBySearch` | `insightly.api.contacts.getEntitiesBySearch` | `read` | Gets a filtered list of Contacts |
| `contacts.getEntitiesByTag` | `insightly.api.contacts.getEntitiesByTag` | `read` | Gets a list of Contacts filtered by tags |
| `contacts.getEntity` | `insightly.api.contacts.getEntity` | `read` | Gets a Contact |
| `contacts.getEvents` | `insightly.api.contacts.getEvents` | `read` | Gets a Contact's Events |
| `contacts.getFileAttachments` | `insightly.api.contacts.getFileAttachments` | `read` | Gets a Contact's File Attachments |
| `contacts.getFollow` | `insightly.api.contacts.getFollow` | `read` | Gets a Follow state for a Contact |
| `contacts.getImage` | `insightly.api.contacts.getImage` | `read` | Gets a Contact's Image |
| `contacts.getImageField` | `insightly.api.contacts.getImageField` | `read` | Gets a Contact's Custom Image Field |
| `contacts.getLinks` | `insightly.api.contacts.getLinks` | `read` | Gets a Contact's Links |
| `contacts.getNotes` | `insightly.api.contacts.getNotes` | `read` | Gets a Contact's Notes |
| `contacts.getTags` | `insightly.api.contacts.getTags` | `read` | Gets a Contact's Tags |
| `contacts.getTasks` | `insightly.api.contacts.getTasks` | `read` | Gets a list of a Contact's Tasks |
| `contacts.updateDates` | `insightly.api.contacts.updateDates` | `write` | Updates a Contact's Dates |
| `contacts.updateEntity` | `insightly.api.contacts.updateEntity` | `write` | Updates a Contact |
| `contacts.updateImage` | `insightly.api.contacts.updateImage` | `destructive` | Updates a Contact's Image |
| `contacts.updateImageField` | `insightly.api.contacts.updateImageField` | `destructive` | Updates a Contact's Custom Image Field |
| `contacts.updateLink` | `insightly.api.contacts.updateLink` | `write` | Updates a Link |
| `contacts.updateNotes` | `insightly.api.contacts.updateNotes` | `write` | Updates a note of a Contact |
| `contacts.updateTags` | `insightly.api.contacts.updateTags` | `destructive` | Updates a Contact's Tags |
| `countries.getCountries` | `insightly.api.countries.getCountries` | `read` | Gets a list of Countries used by Insightly |
| `currencies.getCurrencies` | `insightly.api.currencies.getCurrencies` | `read` | Gets a list of Currencies used by Insightly |
| `customFields.getCustomfieldBySearch` | `insightly.api.customFields.getCustomfieldBySearch` | `read` | Gets a Custom Field by name |
| `customFields.getCustomFields` | `insightly.api.customFields.getCustomFields` | `read` | Gets a list of Custom Fields |
| `customObjects.getCustomObjects` | `insightly.api.customObjects.getCustomObjects` | `read` | Gets a list of custom objects |
| `customObjects.getCustomObjectsGet` | `insightly.api.customObjects.getCustomObjectsGet` | `read` | Gets a custom object by object name |
| `customObjectsRecords.addEntity` | `insightly.api.customObjectsRecords.addEntity` | `write` | Adds a record |
| `customObjectsRecords.addFileAttachment` | `insightly.api.customObjectsRecords.addFileAttachment` | `write` | Adds a File Attachment to a Record |
| `customObjectsRecords.addTranslation` | `insightly.api.customObjectsRecords.addTranslation` | `write` | Adds a Translation for a record in a specific language |
| `customObjectsRecords.deleteEntity` | `insightly.api.customObjectsRecords.deleteEntity` | `destructive` | Deletes a Record |
| `customObjectsRecords.generateMergeDocument` | `insightly.api.customObjectsRecords.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `customObjectsRecords.getEntities` | `insightly.api.customObjectsRecords.getEntities` | `read` | Gets a list of records |
| `customObjectsRecords.getEntitiesBySearch` | `insightly.api.customObjectsRecords.getEntitiesBySearch` | `read` | Gets a filtered list of records |
| `customObjectsRecords.getEntity` | `insightly.api.customObjectsRecords.getEntity` | `read` | Gets a record |
| `customObjectsRecords.getFileAttachments` | `insightly.api.customObjectsRecords.getFileAttachments` | `read` | Gets a Record's File Attachments |
| `customObjectsRecords.getTranslation` | `insightly.api.customObjectsRecords.getTranslation` | `read` | Gets a record's translation in a specific language |
| `customObjectsRecords.updateEntity` | `insightly.api.customObjectsRecords.updateEntity` | `write` | Updates a record |
| `customObjectsRecords.updateTranslation` | `insightly.api.customObjectsRecords.updateTranslation` | `write` | Updates a record's translation in a specific language |
| `documentTemplates.getEntities` | `insightly.api.documentTemplates.getEntities` | `read` | Gets a list of Document Templates |
| `documentTemplates.getEntitiesBySearch` | `insightly.api.documentTemplates.getEntitiesBySearch` | `read` | Gets a filtered list of Document Templates |
| `documentTemplates.getEntity` | `insightly.api.documentTemplates.getEntity` | `read` | Gets a Document Template |
| `emails.addComment` | `insightly.api.emails.addComment` | `destructive` | Adds a Comment to an Email |
| `emails.addFollow` | `insightly.api.emails.addFollow` | `write` | Start following an Email |
| `emails.addLink` | `insightly.api.emails.addLink` | `write` | Adds a Link |
| `emails.addTag` | `insightly.api.emails.addTag` | `write` | Adds a Tag to an Email |
| `emails.deleteEntity` | `insightly.api.emails.deleteEntity` | `destructive` | Deletes an Email |
| `emails.deleteFollow` | `insightly.api.emails.deleteFollow` | `destructive` | Stop following an Email |
| `emails.deleteLink` | `insightly.api.emails.deleteLink` | `destructive` | Deletes a Link |
| `emails.deleteTag` | `insightly.api.emails.deleteTag` | `destructive` | Deletes a Tag from an Email |
| `emails.getComments` | `insightly.api.emails.getComments` | `read` | Gets an Email's Comments |
| `emails.getEntities` | `insightly.api.emails.getEntities` | `read` | Gets a list of Emails |
| `emails.getEntitiesBySearch` | `insightly.api.emails.getEntitiesBySearch` | `read` | Gets a filtered list of Emails |
| `emails.getEntitiesByTag` | `insightly.api.emails.getEntitiesByTag` | `read` | Gets a list of Emails filtered by tags |
| `emails.getEntity` | `insightly.api.emails.getEntity` | `read` | Gets an Email |
| `emails.getFileAttachments` | `insightly.api.emails.getFileAttachments` | `read` | Gets an Email's File Attachments |
| `emails.getFollow` | `insightly.api.emails.getFollow` | `read` | Gets a Follow state for an Email |
| `emails.getLinks` | `insightly.api.emails.getLinks` | `read` | Gets an Email's Links |
| `emails.getTags` | `insightly.api.emails.getTags` | `read` | Gets an Email's Tags |
| `emails.updateTags` | `insightly.api.emails.updateTags` | `destructive` | Updates an Email's Tags |
| `events.addEntity` | `insightly.api.events.addEntity` | `write` | Adds an Event |
| `events.addLink` | `insightly.api.events.addLink` | `write` | Adds a Link |
| `events.deleteEntity` | `insightly.api.events.deleteEntity` | `destructive` | Deletes an Event |
| `events.deleteImageField` | `insightly.api.events.deleteImageField` | `destructive` | Deletes an Event's Custom Image Field |
| `events.deleteLink` | `insightly.api.events.deleteLink` | `destructive` | Deletes a Link |
| `events.getEntities` | `insightly.api.events.getEntities` | `read` | Gets a list of Events |
| `events.getEntitiesBySearch` | `insightly.api.events.getEntitiesBySearch` | `read` | Gets a filtered list of Events |
| `events.getEntity` | `insightly.api.events.getEntity` | `read` | Gets an Event |
| `events.getImageField` | `insightly.api.events.getImageField` | `read` | Gets an Event's Custom Image Field |
| `events.getLinks` | `insightly.api.events.getLinks` | `read` | Gets an Event's Links |
| `events.updateEntity` | `insightly.api.events.updateEntity` | `write` | Updates an Event |
| `events.updateImageField` | `insightly.api.events.updateImageField` | `destructive` | Updates an Event's Custom Image Field |
| `fileAttachments.deleteFileAttachment` | `insightly.api.fileAttachments.deleteFileAttachment` | `destructive` | Deletes a File Attachment |
| `fileAttachments.getFileAttachment` | `insightly.api.fileAttachments.getFileAttachment` | `read` | Gets a File Attachment |
| `fileCategories.addFileCategory` | `insightly.api.fileCategories.addFileCategory` | `write` | Adds a File Category |
| `fileCategories.deleteFileCategory` | `insightly.api.fileCategories.deleteFileCategory` | `destructive` | Deactivates a File Category |
| `fileCategories.getFileCategories` | `insightly.api.fileCategories.getFileCategories` | `read` | Gets a list of File Categories |
| `fileCategories.getFileCategory` | `insightly.api.fileCategories.getFileCategory` | `read` | Gets a File Category |
| `fileCategories.updateFileCategory` | `insightly.api.fileCategories.updateFileCategory` | `write` | Updates a File Category |
| `follows.getFollows` | `insightly.api.follows.getFollows` | `read` | Gets a list of followed records for the user |
| `forumCategories.addFollow` | `insightly.api.forumCategories.addFollow` | `write` | Start following a Forum Category |
| `forumCategories.deleteFollow` | `insightly.api.forumCategories.deleteFollow` | `destructive` | Stop following a Forum Category |
| `forumCategories.getEntities` | `insightly.api.forumCategories.getEntities` | `read` | Gets a list of Forum Categories |
| `forumCategories.getEntitiesBySearch` | `insightly.api.forumCategories.getEntitiesBySearch` | `read` | Gets a filtered list of Forum Categories |
| `forumCategories.getEntity` | `insightly.api.forumCategories.getEntity` | `read` | Gets a Forum Category |
| `forumCategories.getFollow` | `insightly.api.forumCategories.getFollow` | `read` | Gets a Follow state for a Forum Category |
| `forumComments.addEntity` | `insightly.api.forumComments.addEntity` | `destructive` | Adds a Forum Comment |
| `forumComments.addFollow` | `insightly.api.forumComments.addFollow` | `destructive` | Start following a Forum Comment |
| `forumComments.deleteFollow` | `insightly.api.forumComments.deleteFollow` | `destructive` | Stop following a Forum Comment |
| `forumComments.getEntities` | `insightly.api.forumComments.getEntities` | `read` | Gets a list of Forum Comments |
| `forumComments.getEntitiesBySearch` | `insightly.api.forumComments.getEntitiesBySearch` | `read` | Gets a filtered list of Forum Comments |
| `forumComments.getEntity` | `insightly.api.forumComments.getEntity` | `read` | Gets a Forum Comment |
| `forumComments.getFollow` | `insightly.api.forumComments.getFollow` | `read` | Gets a Follow state for a Forum Comment |
| `forumComments.updateEntity` | `insightly.api.forumComments.updateEntity` | `destructive` | Updates a Forum Comment |
| `forumPosts.addChildEntity` | `insightly.api.forumPosts.addChildEntity` | `destructive` | Adds a Forum Comment to a Forum Post |
| `forumPosts.addEntity` | `insightly.api.forumPosts.addEntity` | `destructive` | Adds a Forum Post |
| `forumPosts.addFollow` | `insightly.api.forumPosts.addFollow` | `destructive` | Start following a Forum Post |
| `forumPosts.deleteChildEntity` | `insightly.api.forumPosts.deleteChildEntity` | `destructive` | Deletes a Forum Comment of a Forum Post |
| `forumPosts.deleteFollow` | `insightly.api.forumPosts.deleteFollow` | `destructive` | Stop following a Forum Post |
| `forumPosts.getChildEntities` | `insightly.api.forumPosts.getChildEntities` | `read` | Gets a list of Forum Comments of a Forum Post |
| `forumPosts.getEntities` | `insightly.api.forumPosts.getEntities` | `read` | Gets a list of Forum Posts |
| `forumPosts.getEntitiesBySearch` | `insightly.api.forumPosts.getEntitiesBySearch` | `read` | Gets a filtered list of Forum Posts |
| `forumPosts.getEntity` | `insightly.api.forumPosts.getEntity` | `read` | Gets a Forum Post |
| `forumPosts.getFollow` | `insightly.api.forumPosts.getFollow` | `read` | Gets a Follow state for a Forum Post |
| `forumPosts.updateChildEntity` | `insightly.api.forumPosts.updateChildEntity` | `destructive` | Updates a Forum Comment of a Forum Post |
| `forumPosts.updateEntity` | `insightly.api.forumPosts.updateEntity` | `destructive` | Updates a Forum Post |
| `forums.addChildEntity` | `insightly.api.forums.addChildEntity` | `destructive` | Adds a Forum Post to a Forum |
| `forums.addEntity` | `insightly.api.forums.addEntity` | `write` | Adds a Forum |
| `forums.addFollow` | `insightly.api.forums.addFollow` | `write` | Start following a Forum |
| `forums.deleteChildEntity` | `insightly.api.forums.deleteChildEntity` | `destructive` | Deletes a Forum Post of a Forum |
| `forums.deleteFollow` | `insightly.api.forums.deleteFollow` | `destructive` | Stop following a Forum |
| `forums.getChildEntities` | `insightly.api.forums.getChildEntities` | `read` | Gets a list of Forum Posts of a Forum |
| `forums.getEntities` | `insightly.api.forums.getEntities` | `read` | Gets a list of Forums |
| `forums.getEntitiesBySearch` | `insightly.api.forums.getEntitiesBySearch` | `read` | Gets a filtered list of Forums |
| `forums.getEntity` | `insightly.api.forums.getEntity` | `read` | Gets a Forum |
| `forums.getFollow` | `insightly.api.forums.getFollow` | `read` | Gets a Follow state for a Forum |
| `forums.updateChildEntity` | `insightly.api.forums.updateChildEntity` | `write` | Updates a Forum Post of a Forum |
| `forums.updateEntity` | `insightly.api.forums.updateEntity` | `write` | Updates a Forum |
| `instance.getInstance` | `insightly.api.instance.getInstance` | `read` | Gets the Instance |
| `knowledgeArticleCategories.addEntity` | `insightly.api.knowledgeArticleCategories.addEntity` | `write` | Adds a Knowledge Article Category |
| `knowledgeArticleCategories.getEntities` | `insightly.api.knowledgeArticleCategories.getEntities` | `read` | Gets a list of Knowledge Article Categories |
| `knowledgeArticleCategories.getEntitiesBySearch` | `insightly.api.knowledgeArticleCategories.getEntitiesBySearch` | `read` | Gets a filtered list of Knowledge Article Categories |
| `knowledgeArticleCategories.getEntity` | `insightly.api.knowledgeArticleCategories.getEntity` | `read` | Gets a Knowledge Article Category |
| `knowledgeArticleCategories.updateEntity` | `insightly.api.knowledgeArticleCategories.updateEntity` | `write` | Updates a Knowledge Article Category |
| `knowledgeArticleFolders.addEntity` | `insightly.api.knowledgeArticleFolders.addEntity` | `write` | Adds a Knowledge Article Folder |
| `knowledgeArticleFolders.getEntities` | `insightly.api.knowledgeArticleFolders.getEntities` | `read` | Gets a list of Knowledge Article Folders |
| `knowledgeArticleFolders.getEntitiesBySearch` | `insightly.api.knowledgeArticleFolders.getEntitiesBySearch` | `read` | Gets a filtered list of Knowledge Article Folders |
| `knowledgeArticleFolders.getEntity` | `insightly.api.knowledgeArticleFolders.getEntity` | `read` | Gets a Knowledge Article Folder |
| `knowledgeArticleFolders.updateEntity` | `insightly.api.knowledgeArticleFolders.updateEntity` | `write` | Updates a Knowledge Article Folder |
| `knowledgeArticles.addEntity` | `insightly.api.knowledgeArticles.addEntity` | `write` | Adds a Knowledge Article |
| `knowledgeArticles.addFollow` | `insightly.api.knowledgeArticles.addFollow` | `write` | Start following a Knowledge Article |
| `knowledgeArticles.addTag` | `insightly.api.knowledgeArticles.addTag` | `write` | Adds a Tag to a Knowledge Article |
| `knowledgeArticles.addTranslation` | `insightly.api.knowledgeArticles.addTranslation` | `write` | Adds a Translation for a Knowledge Article in a specific language |
| `knowledgeArticles.deleteEntity` | `insightly.api.knowledgeArticles.deleteEntity` | `destructive` | Deletes a Knowledge Article |
| `knowledgeArticles.deleteFollow` | `insightly.api.knowledgeArticles.deleteFollow` | `destructive` | Stop following a Knowledge Article |
| `knowledgeArticles.deleteImageField` | `insightly.api.knowledgeArticles.deleteImageField` | `destructive` | Deletes a Knowledge Article's Custom Image Field |
| `knowledgeArticles.deleteTag` | `insightly.api.knowledgeArticles.deleteTag` | `destructive` | Deletes a Tag from a Knowledge Article |
| `knowledgeArticles.getEntities` | `insightly.api.knowledgeArticles.getEntities` | `read` | Gets a list of Knowledge Articles |
| `knowledgeArticles.getEntitiesBySearch` | `insightly.api.knowledgeArticles.getEntitiesBySearch` | `read` | Gets a filtered list of Knowledge Articles |
| `knowledgeArticles.getEntitiesByTag` | `insightly.api.knowledgeArticles.getEntitiesByTag` | `read` | Gets a list of Knowledge Articles filtered by tags |
| `knowledgeArticles.getEntity` | `insightly.api.knowledgeArticles.getEntity` | `read` | Gets a Knowledge Article |
| `knowledgeArticles.getFollow` | `insightly.api.knowledgeArticles.getFollow` | `read` | Gets a Follow state for a Knowledge Article |
| `knowledgeArticles.getImageField` | `insightly.api.knowledgeArticles.getImageField` | `read` | Gets a Knowledge Article's Custom Image Field |
| `knowledgeArticles.getTags` | `insightly.api.knowledgeArticles.getTags` | `read` | Gets a Knowledge Article's Tags |
| `knowledgeArticles.getTranslation` | `insightly.api.knowledgeArticles.getTranslation` | `read` | Gets a Knowledge Article's translation in a specific language |
| `knowledgeArticles.updateEntity` | `insightly.api.knowledgeArticles.updateEntity` | `write` | Updates a Knowledge Article |
| `knowledgeArticles.updateImageField` | `insightly.api.knowledgeArticles.updateImageField` | `destructive` | Updates a Knowledge Article's Custom Image Field |
| `knowledgeArticles.updateTags` | `insightly.api.knowledgeArticles.updateTags` | `destructive` | Updates a Knowledge Article's Tags |
| `knowledgeArticles.updateTranslation` | `insightly.api.knowledgeArticles.updateTranslation` | `write` | Updates a Knowledge Article's translation in a specific language |
| `leads.addActivitySetAssignment` | `insightly.api.leads.addActivitySetAssignment` | `destructive` | Adds an Activity Set to a Lead |
| `leads.addEntity` | `insightly.api.leads.addEntity` | `write` | Adds a Lead |
| `leads.addFileAttachment` | `insightly.api.leads.addFileAttachment` | `write` | Adds a File Attachment to a Lead |
| `leads.addFollow` | `insightly.api.leads.addFollow` | `write` | Start following a Lead |
| `leads.addNotes` | `insightly.api.leads.addNotes` | `write` | Adds a Note to a Lead |
| `leads.addTag` | `insightly.api.leads.addTag` | `write` | Adds a Tag to a Lead |
| `leads.deleteEntity` | `insightly.api.leads.deleteEntity` | `destructive` | Deletes a Lead |
| `leads.deleteFollow` | `insightly.api.leads.deleteFollow` | `destructive` | Stop following a Lead |
| `leads.deleteImage` | `insightly.api.leads.deleteImage` | `destructive` | Deletes a Lead's Image |
| `leads.deleteImageField` | `insightly.api.leads.deleteImageField` | `destructive` | Deletes a Lead's Custom Image Field |
| `leads.deleteTag` | `insightly.api.leads.deleteTag` | `destructive` | Deletes a Tag from a Lead |
| `leads.generateMergeDocument` | `insightly.api.leads.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `leads.getEmails` | `insightly.api.leads.getEmails` | `read` | Gets a list of a Lead's Emails |
| `leads.getEntities` | `insightly.api.leads.getEntities` | `read` | Gets a list of Leads |
| `leads.getEntitiesBySearch` | `insightly.api.leads.getEntitiesBySearch` | `read` | Gets a filtered list of Leads |
| `leads.getEntitiesByTag` | `insightly.api.leads.getEntitiesByTag` | `read` | Gets a list of Leads filtered by tags |
| `leads.getEntity` | `insightly.api.leads.getEntity` | `read` | Gets a Lead |
| `leads.getEvents` | `insightly.api.leads.getEvents` | `read` | Gets a Lead's Events |
| `leads.getFileAttachments` | `insightly.api.leads.getFileAttachments` | `read` | Gets a Lead's File Attachments |
| `leads.getFollow` | `insightly.api.leads.getFollow` | `read` | Gets a Follow state for a Lead |
| `leads.getImage` | `insightly.api.leads.getImage` | `read` | Gets a Lead's Image |
| `leads.getImageField` | `insightly.api.leads.getImageField` | `read` | Gets a Lead's Custom Image Field |
| `leads.getLinkEmailAddress` | `insightly.api.leads.getLinkEmailAddress` | `read` | Gets the email address to use for linking with the Lead |
| `leads.getNotes` | `insightly.api.leads.getNotes` | `read` | Gets a Lead's Notes |
| `leads.getTags` | `insightly.api.leads.getTags` | `read` | Gets a Lead's Tags |
| `leads.getTasks` | `insightly.api.leads.getTasks` | `read` | Gets a list of a Lead's Tasks |
| `leads.updateEntity` | `insightly.api.leads.updateEntity` | `write` | Updates a Lead |
| `leads.updateImage` | `insightly.api.leads.updateImage` | `destructive` | Updates a Lead's Image |
| `leads.updateImageField` | `insightly.api.leads.updateImageField` | `destructive` | Updates a Lead's Custom Image Field |
| `leads.updateNotes` | `insightly.api.leads.updateNotes` | `write` | Updates a note of a Lead |
| `leads.updateTags` | `insightly.api.leads.updateTags` | `destructive` | Updates a Lead's Tags |
| `leadSources.addLeadSource` | `insightly.api.leadSources.addLeadSource` | `write` | Adds a Lead Source |
| `leadSources.deleteLeadSource` | `insightly.api.leadSources.deleteLeadSource` | `destructive` | Deletes a Lead Source |
| `leadSources.getLeadSources` | `insightly.api.leadSources.getLeadSources` | `read` | Gets a list of Lead Sources |
| `leadSources.updateLeadSource` | `insightly.api.leadSources.updateLeadSource` | `write` | Updates a Lead Source |
| `leadStatuses.addLeadStatus` | `insightly.api.leadStatuses.addLeadStatus` | `write` | Adds a Lead Status |
| `leadStatuses.deleteLeadStatus` | `insightly.api.leadStatuses.deleteLeadStatus` | `destructive` | Deletes a Lead Status |
| `leadStatuses.getLeadStatuses` | `insightly.api.leadStatuses.getLeadStatuses` | `read` | Gets a list of Lead Statuses |
| `leadStatuses.updateLeadStatus` | `insightly.api.leadStatuses.updateLeadStatus` | `write` | Updates a Lead Status |
| `marketingCustomEvents.addEvent` | `insightly.api.marketingCustomEvents.addEvent` | `write` | Adds a Structured Custom Event |
| `marketingVisits.getMarketingVisits` | `insightly.api.marketingVisits.getMarketingVisits` | `read` | Gets a list of Marketing Visits |
| `marketingVisits.getMarketingVisitsByProspect` | `insightly.api.marketingVisits.getMarketingVisitsByProspect` | `read` | Gets a list of Marketing Visits by prospect |
| `milestones.getEntities` | `insightly.api.milestones.getEntities` | `read` | Gets a list of Milestones |
| `milestones.getEntitiesBySearch` | `insightly.api.milestones.getEntitiesBySearch` | `read` | Gets a filtered list of Milestones |
| `milestones.getEntity` | `insightly.api.milestones.getEntity` | `read` | Gets a Milestone |
| `notes.addChildEntity` | `insightly.api.notes.addChildEntity` | `write` | Adds a Comment to a Note |
| `notes.addComment` | `insightly.api.notes.addComment` | `destructive` | Adds a Comment to a Note |
| `notes.addFileAttachment` | `insightly.api.notes.addFileAttachment` | `write` | Adds a File Attachment to a Note |
| `notes.addFollow` | `insightly.api.notes.addFollow` | `write` | Start following a Note |
| `notes.addLink` | `insightly.api.notes.addLink` | `write` | Adds a Link |
| `notes.deleteChildEntity` | `insightly.api.notes.deleteChildEntity` | `destructive` | Deletes a Comment of a Note |
| `notes.deleteEntity` | `insightly.api.notes.deleteEntity` | `destructive` | Deletes a Note |
| `notes.deleteFollow` | `insightly.api.notes.deleteFollow` | `destructive` | Stop following a Note |
| `notes.deleteLink` | `insightly.api.notes.deleteLink` | `destructive` | Deletes a Link |
| `notes.getChildEntities` | `insightly.api.notes.getChildEntities` | `read` | Gets a list of Comments of a Note |
| `notes.getComments` | `insightly.api.notes.getComments` | `read` | Gets a Note's Comments |
| `notes.getEntities` | `insightly.api.notes.getEntities` | `read` | Gets a list of Notes |
| `notes.getEntitiesBySearch` | `insightly.api.notes.getEntitiesBySearch` | `read` | Gets a filtered list of Notes |
| `notes.getEntity` | `insightly.api.notes.getEntity` | `read` | Gets a Note |
| `notes.getFileAttachments` | `insightly.api.notes.getFileAttachments` | `read` | Gets a Note's File Attachments |
| `notes.getFollow` | `insightly.api.notes.getFollow` | `read` | Gets a Follow state for a Note |
| `notes.getLinks` | `insightly.api.notes.getLinks` | `read` | Gets a Note's Links |
| `notes.updateChildEntity` | `insightly.api.notes.updateChildEntity` | `write` | Updates a Comment of a Note |
| `notes.updateEntity` | `insightly.api.notes.updateEntity` | `write` | Updates a Note |
| `opportunities.addActivitySetAssignment` | `insightly.api.opportunities.addActivitySetAssignment` | `destructive` | Adds an Activity Set to an Opportunity |
| `opportunities.addChildEntity` | `insightly.api.opportunities.addChildEntity` | `write` | Adds an Opportunity Product to an Opportunity |
| `opportunities.addEntity` | `insightly.api.opportunities.addEntity` | `write` | Adds an Opportunity |
| `opportunities.addFileAttachment` | `insightly.api.opportunities.addFileAttachment` | `write` | Adds a File Attachment to an Opportunity |
| `opportunities.addFollow` | `insightly.api.opportunities.addFollow` | `write` | Start following an Opportunity |
| `opportunities.addLink` | `insightly.api.opportunities.addLink` | `write` | Adds a Link |
| `opportunities.addNotes` | `insightly.api.opportunities.addNotes` | `write` | Adds a Note to an Opportunity |
| `opportunities.addTag` | `insightly.api.opportunities.addTag` | `write` | Adds a Tag to an Opportunity |
| `opportunities.deleteChildEntity` | `insightly.api.opportunities.deleteChildEntity` | `destructive` | Deletes an Opportunity Product of an Opportunity |
| `opportunities.deleteEntity` | `insightly.api.opportunities.deleteEntity` | `destructive` | Deletes an Opportunity |
| `opportunities.deleteFollow` | `insightly.api.opportunities.deleteFollow` | `destructive` | Stop following an Opportunity |
| `opportunities.deleteImage` | `insightly.api.opportunities.deleteImage` | `destructive` | Deletes an Opportunity's Image |
| `opportunities.deleteImageField` | `insightly.api.opportunities.deleteImageField` | `destructive` | Deletes an Opportunity's Custom Image Field |
| `opportunities.deleteLink` | `insightly.api.opportunities.deleteLink` | `destructive` | Deletes a Link |
| `opportunities.deletePipeline` | `insightly.api.opportunities.deletePipeline` | `destructive` | Clears pipeline for the Opportunity |
| `opportunities.deleteTag` | `insightly.api.opportunities.deleteTag` | `destructive` | Deletes a Tag from an Opportunity |
| `opportunities.generateMergeDocument` | `insightly.api.opportunities.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `opportunities.getChildEntities` | `insightly.api.opportunities.getChildEntities` | `read` | Gets a list of Opportunity Products of an Opportunity |
| `opportunities.getEmails` | `insightly.api.opportunities.getEmails` | `read` | Gets a list of an Opportunity's Emails |
| `opportunities.getEntities` | `insightly.api.opportunities.getEntities` | `read` | Gets a list of Opportunities |
| `opportunities.getEntitiesBySearch` | `insightly.api.opportunities.getEntitiesBySearch` | `read` | Gets a filtered list of Opportunities |
| `opportunities.getEntitiesByTag` | `insightly.api.opportunities.getEntitiesByTag` | `read` | Gets a list of Opportunities filtered by tags |
| `opportunities.getEntity` | `insightly.api.opportunities.getEntity` | `read` | Gets an Opportunity |
| `opportunities.getEvents` | `insightly.api.opportunities.getEvents` | `read` | Gets an Opportunity's Events |
| `opportunities.getFileAttachments` | `insightly.api.opportunities.getFileAttachments` | `read` | Gets an Opportunity's File Attachments |
| `opportunities.getFollow` | `insightly.api.opportunities.getFollow` | `read` | Gets a Follow state for an Opportunity |
| `opportunities.getImage` | `insightly.api.opportunities.getImage` | `read` | Gets an Opportunity's Image |
| `opportunities.getImageField` | `insightly.api.opportunities.getImageField` | `read` | Gets an Opportunity's Custom Image Field |
| `opportunities.getLinkEmailAddress` | `insightly.api.opportunities.getLinkEmailAddress` | `read` | Gets the email address to use for linking with the Opportunity |
| `opportunities.getLinks` | `insightly.api.opportunities.getLinks` | `read` | Gets an Opportunity's Links |
| `opportunities.getNotes` | `insightly.api.opportunities.getNotes` | `read` | Gets an Opportunity's Notes |
| `opportunities.getStateHistory` | `insightly.api.opportunities.getStateHistory` | `read` | Gets the history of States and Reasons for an Opportunity. |
| `opportunities.getTags` | `insightly.api.opportunities.getTags` | `read` | Gets an Opportunity's Tags |
| `opportunities.getTasks` | `insightly.api.opportunities.getTasks` | `read` | Gets a list of an Opportunity's Tasks |
| `opportunities.updateChildEntity` | `insightly.api.opportunities.updateChildEntity` | `write` | Updates an Opportunity Product of an Opportunity |
| `opportunities.updateEntity` | `insightly.api.opportunities.updateEntity` | `write` | Updates an Opportunity |
| `opportunities.updateImage` | `insightly.api.opportunities.updateImage` | `destructive` | Updates an Opportunity's Image |
| `opportunities.updateImageField` | `insightly.api.opportunities.updateImageField` | `destructive` | Updates an Opportunity's Custom Image Field |
| `opportunities.updateLink` | `insightly.api.opportunities.updateLink` | `write` | Updates a Link |
| `opportunities.updateNotes` | `insightly.api.opportunities.updateNotes` | `write` | Updates a note of an Opportunity |
| `opportunities.updateOpportunityState` | `insightly.api.opportunities.updateOpportunityState` | `write` | Updates an Opportunity State |
| `opportunities.updatePipeline` | `insightly.api.opportunities.updatePipeline` | `write` | Changes current pipeline for the Opportunity |
| `opportunities.updatePipelineStage` | `insightly.api.opportunities.updatePipelineStage` | `write` | Changes current pipeline stage for the Opportunity |
| `opportunities.updatePricebook` | `insightly.api.opportunities.updatePricebook` | `write` | Changes current Price Book for the Opportunity |
| `opportunities.updateTags` | `insightly.api.opportunities.updateTags` | `destructive` | Updates an Opportunity's Tags |
| `opportunityCategories.addOpportunityCategory` | `insightly.api.opportunityCategories.addOpportunityCategory` | `write` | Adds an Opportunity Category |
| `opportunityCategories.deleteOpportunityCategory` | `insightly.api.opportunityCategories.deleteOpportunityCategory` | `destructive` | Deactivates an Opportunity Category |
| `opportunityCategories.getOpportunityCategories` | `insightly.api.opportunityCategories.getOpportunityCategories` | `read` | Gets a list of Opportunity Categories |
| `opportunityCategories.getOpportunityCategory` | `insightly.api.opportunityCategories.getOpportunityCategory` | `read` | Gets an Opportunity Category |
| `opportunityCategories.updateOpportunityCategory` | `insightly.api.opportunityCategories.updateOpportunityCategory` | `write` | Updates an Opportunity Category |
| `opportunityProducts.deleteImageField` | `insightly.api.opportunityProducts.deleteImageField` | `destructive` | Deletes an Opportunity Product's Custom Image Field |
| `opportunityProducts.getEntities` | `insightly.api.opportunityProducts.getEntities` | `read` | Gets a list of Opportunity Products |
| `opportunityProducts.getEntitiesBySearch` | `insightly.api.opportunityProducts.getEntitiesBySearch` | `read` | Gets a filtered list of Opportunity Products |
| `opportunityProducts.getEntity` | `insightly.api.opportunityProducts.getEntity` | `read` | Gets an Opportunity Product |
| `opportunityProducts.getImageField` | `insightly.api.opportunityProducts.getImageField` | `read` | Gets an Opportunity Product's Custom Image Field |
| `opportunityProducts.updateImageField` | `insightly.api.opportunityProducts.updateImageField` | `destructive` | Updates an Opportunity Product's Custom Image Field |
| `opportunityStateReasons.getOpportunityStateReasons` | `insightly.api.opportunityStateReasons.getOpportunityStateReasons` | `read` | Gets a list of Opportunity State Reasons |
| `organisations.addActivitySetAssignment` | `insightly.api.organisations.addActivitySetAssignment` | `destructive` | Adds an Activity Set to an Organisation |
| `organisations.addEntity` | `insightly.api.organisations.addEntity` | `write` | Adds an Organisation |
| `organisations.addFileAttachment` | `insightly.api.organisations.addFileAttachment` | `write` | Adds a File Attachment to an Organisation |
| `organisations.addFollow` | `insightly.api.organisations.addFollow` | `write` | Start following an Organisation |
| `organisations.addLink` | `insightly.api.organisations.addLink` | `write` | Adds a Link |
| `organisations.addNotes` | `insightly.api.organisations.addNotes` | `write` | Adds a Note to an Organisation |
| `organisations.addTag` | `insightly.api.organisations.addTag` | `write` | Adds a Tag to an Organisation |
| `organisations.deleteEntity` | `insightly.api.organisations.deleteEntity` | `destructive` | Deletes an Organisation |
| `organisations.deleteFollow` | `insightly.api.organisations.deleteFollow` | `destructive` | Stop following an Organisation |
| `organisations.deleteImage` | `insightly.api.organisations.deleteImage` | `destructive` | Deletes an Organisation's Image |
| `organisations.deleteImageField` | `insightly.api.organisations.deleteImageField` | `destructive` | Deletes an Organisation's Custom Image Field |
| `organisations.deleteLink` | `insightly.api.organisations.deleteLink` | `destructive` | Deletes a Link |
| `organisations.deleteTag` | `insightly.api.organisations.deleteTag` | `destructive` | Deletes a Tag from an Organisation |
| `organisations.generateMergeDocument` | `insightly.api.organisations.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `organisations.getDates` | `insightly.api.organisations.getDates` | `read` | Gets an Organisation's Dates |
| `organisations.getEmailDomains` | `insightly.api.organisations.getEmailDomains` | `read` | Gets an Organisation's Email Domains |
| `organisations.getEmails` | `insightly.api.organisations.getEmails` | `read` | Gets a list of an Organisation's Emails |
| `organisations.getEntities` | `insightly.api.organisations.getEntities` | `read` | Gets a list of Organisations |
| `organisations.getEntitiesBySearch` | `insightly.api.organisations.getEntitiesBySearch` | `read` | Gets a filtered list of Organisations |
| `organisations.getEntitiesByTag` | `insightly.api.organisations.getEntitiesByTag` | `read` | Gets a list of Organisations filtered by tags |
| `organisations.getEntity` | `insightly.api.organisations.getEntity` | `read` | Gets an Organisation |
| `organisations.getEvents` | `insightly.api.organisations.getEvents` | `read` | Gets an Organisation's Events |
| `organisations.getFileAttachments` | `insightly.api.organisations.getFileAttachments` | `read` | Gets an Organisation's File Attachments |
| `organisations.getFollow` | `insightly.api.organisations.getFollow` | `read` | Gets a Follow state for an Organisation |
| `organisations.getImage` | `insightly.api.organisations.getImage` | `read` | Gets an Organisation's Image |
| `organisations.getImageField` | `insightly.api.organisations.getImageField` | `read` | Gets an Organisation's Custom Image Field |
| `organisations.getLinks` | `insightly.api.organisations.getLinks` | `read` | Gets an Organisation's Links |
| `organisations.getNotes` | `insightly.api.organisations.getNotes` | `read` | Gets an Organisation's Notes |
| `organisations.getTags` | `insightly.api.organisations.getTags` | `read` | Gets an Organisation's Tags |
| `organisations.getTasks` | `insightly.api.organisations.getTasks` | `read` | Gets a list of an Organisation's Tasks |
| `organisations.updateDates` | `insightly.api.organisations.updateDates` | `write` | Updates an Organisation's Dates |
| `organisations.updateEmailDomains` | `insightly.api.organisations.updateEmailDomains` | `destructive` | Updates an Organisation's Email Domains |
| `organisations.updateEntity` | `insightly.api.organisations.updateEntity` | `write` | Updates an Organisation |
| `organisations.updateImage` | `insightly.api.organisations.updateImage` | `destructive` | Updates an Organisation's Image |
| `organisations.updateImageField` | `insightly.api.organisations.updateImageField` | `destructive` | Updates an Organisation's Custom Image Field |
| `organisations.updateLink` | `insightly.api.organisations.updateLink` | `write` | Updates a Link |
| `organisations.updateNotes` | `insightly.api.organisations.updateNotes` | `write` | Updates a note of an Organisation |
| `organisations.updateTags` | `insightly.api.organisations.updateTags` | `destructive` | Updates an Organisation's Tags |
| `permissions.getPermissions` | `insightly.api.permissions.getPermissions` | `read` | Gets the Permissions for a User |
| `pipelines.getPipelines` | `insightly.api.pipelines.getPipelines` | `read` | Gets a list of Pipelines |
| `pipelineStages.getPipelineStage` | `insightly.api.pipelineStages.getPipelineStage` | `read` | Gets a Pipeline Stage |
| `pipelineStages.getPipelineStages` | `insightly.api.pipelineStages.getPipelineStages` | `read` | Gets a list of Pipeline Stages |
| `priceBookEntries.deleteImageField` | `insightly.api.priceBookEntries.deleteImageField` | `destructive` | Deletes a Price Book Entry's Custom Image Field |
| `priceBookEntries.getEntities` | `insightly.api.priceBookEntries.getEntities` | `read` | Gets a list of Price Book Entries |
| `priceBookEntries.getEntitiesBySearch` | `insightly.api.priceBookEntries.getEntitiesBySearch` | `read` | Gets a filtered list of Price Book Entries |
| `priceBookEntries.getEntity` | `insightly.api.priceBookEntries.getEntity` | `read` | Gets a Price Book Entry |
| `priceBookEntries.getImageField` | `insightly.api.priceBookEntries.getImageField` | `read` | Gets a Price Book Entry's Custom Image Field |
| `priceBookEntries.updateImageField` | `insightly.api.priceBookEntries.updateImageField` | `destructive` | Updates a Price Book Entry's Custom Image Field |
| `priceBooks.addChildEntity` | `insightly.api.priceBooks.addChildEntity` | `write` | Adds a Price Book Entry to a Price Book |
| `priceBooks.addEntity` | `insightly.api.priceBooks.addEntity` | `write` | Adds a Price Book |
| `priceBooks.addFollow` | `insightly.api.priceBooks.addFollow` | `write` | Start following a Price Book |
| `priceBooks.deleteChildEntity` | `insightly.api.priceBooks.deleteChildEntity` | `destructive` | Deletes a Price Book Entry of a Price Book |
| `priceBooks.deleteFollow` | `insightly.api.priceBooks.deleteFollow` | `destructive` | Stop following a Price Book |
| `priceBooks.getChildEntities` | `insightly.api.priceBooks.getChildEntities` | `read` | Gets a list of Price Book Entries of a Price Book |
| `priceBooks.getEntities` | `insightly.api.priceBooks.getEntities` | `read` | Gets a list of Price Books |
| `priceBooks.getEntitiesBySearch` | `insightly.api.priceBooks.getEntitiesBySearch` | `read` | Gets a filtered list of Price Books |
| `priceBooks.getEntity` | `insightly.api.priceBooks.getEntity` | `read` | Gets a Price Book |
| `priceBooks.getFollow` | `insightly.api.priceBooks.getFollow` | `read` | Gets a Follow state for a Price Book |
| `priceBooks.updateChildEntity` | `insightly.api.priceBooks.updateChildEntity` | `write` | Updates a Price Book Entry of a Price Book |
| `priceBooks.updateEntity` | `insightly.api.priceBooks.updateEntity` | `write` | Updates a Price Book |
| `products.addChildEntity` | `insightly.api.products.addChildEntity` | `write` | Adds a Price Book Entry to a Product |
| `products.addEntity` | `insightly.api.products.addEntity` | `write` | Adds a Product |
| `products.addFollow` | `insightly.api.products.addFollow` | `write` | Start following a Product |
| `products.deleteChildEntity` | `insightly.api.products.deleteChildEntity` | `destructive` | Deletes a Price Book Entry of a Product |
| `products.deleteEntity` | `insightly.api.products.deleteEntity` | `destructive` | Deletes a Product |
| `products.deleteFollow` | `insightly.api.products.deleteFollow` | `destructive` | Stop following a Product |
| `products.deleteImage` | `insightly.api.products.deleteImage` | `destructive` | Deletes a Product's Image |
| `products.deleteImageField` | `insightly.api.products.deleteImageField` | `destructive` | Deletes a Product's Custom Image Field |
| `products.generateMergeDocument` | `insightly.api.products.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `products.getChildEntities` | `insightly.api.products.getChildEntities` | `read` | Gets a list of Price Book Entries of a Product |
| `products.getEntities` | `insightly.api.products.getEntities` | `read` | Gets a list of Products |
| `products.getEntitiesBySearch` | `insightly.api.products.getEntitiesBySearch` | `read` | Gets a filtered list of Products |
| `products.getEntity` | `insightly.api.products.getEntity` | `read` | Gets a Product |
| `products.getFollow` | `insightly.api.products.getFollow` | `read` | Gets a Follow state for a Product |
| `products.getImage` | `insightly.api.products.getImage` | `read` | Gets a Product's Image |
| `products.getImageField` | `insightly.api.products.getImageField` | `read` | Gets a Product's Custom Image Field |
| `products.updateChildEntity` | `insightly.api.products.updateChildEntity` | `write` | Updates a Price Book Entry of a Product |
| `products.updateEntity` | `insightly.api.products.updateEntity` | `write` | Updates a Product |
| `products.updateImage` | `insightly.api.products.updateImage` | `destructive` | Updates a Product's Image |
| `products.updateImageField` | `insightly.api.products.updateImageField` | `destructive` | Updates a Product's Custom Image Field |
| `projectCategories.addProjectCategory` | `insightly.api.projectCategories.addProjectCategory` | `write` | Adds a Project Category |
| `projectCategories.deleteProjectCategory` | `insightly.api.projectCategories.deleteProjectCategory` | `destructive` | Deactivates a Project Category |
| `projectCategories.getProjectCategories` | `insightly.api.projectCategories.getProjectCategories` | `read` | Gets a list of Project Categories |
| `projectCategories.getProjectCategory` | `insightly.api.projectCategories.getProjectCategory` | `read` | Gets a Project Category |
| `projectCategories.updateProjectCategory` | `insightly.api.projectCategories.updateProjectCategory` | `write` | Updates a Project Category |
| `projects.addActivitySetAssignment` | `insightly.api.projects.addActivitySetAssignment` | `destructive` | Adds an Activity Set to a Project |
| `projects.addEntity` | `insightly.api.projects.addEntity` | `write` | Adds a Project |
| `projects.addFileAttachment` | `insightly.api.projects.addFileAttachment` | `write` | Adds a File Attachment to a Project |
| `projects.addFollow` | `insightly.api.projects.addFollow` | `write` | Start following a Project |
| `projects.addLink` | `insightly.api.projects.addLink` | `write` | Adds a Link |
| `projects.addMilestone` | `insightly.api.projects.addMilestone` | `write` | Adds a Milestone |
| `projects.addNotes` | `insightly.api.projects.addNotes` | `write` | Adds a Note to a Project |
| `projects.addTag` | `insightly.api.projects.addTag` | `write` | Adds a Tag to a Project |
| `projects.deleteEntity` | `insightly.api.projects.deleteEntity` | `destructive` | Deletes a Project |
| `projects.deleteFollow` | `insightly.api.projects.deleteFollow` | `destructive` | Stop following a Project |
| `projects.deleteImage` | `insightly.api.projects.deleteImage` | `destructive` | Deletes a Project's Image |
| `projects.deleteImageField` | `insightly.api.projects.deleteImageField` | `destructive` | Deletes a Project's Custom Image Field |
| `projects.deleteLink` | `insightly.api.projects.deleteLink` | `destructive` | Deletes a Link |
| `projects.deleteMilestone` | `insightly.api.projects.deleteMilestone` | `destructive` | Deletes a Milestone |
| `projects.deletePipeline` | `insightly.api.projects.deletePipeline` | `destructive` | Clears pipeline for the Project |
| `projects.deleteTag` | `insightly.api.projects.deleteTag` | `destructive` | Deletes a Tag from a Project |
| `projects.generateMergeDocument` | `insightly.api.projects.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `projects.getEmails` | `insightly.api.projects.getEmails` | `read` | Gets a list of a Project's Emails |
| `projects.getEntities` | `insightly.api.projects.getEntities` | `read` | Gets a list of Projects |
| `projects.getEntitiesBySearch` | `insightly.api.projects.getEntitiesBySearch` | `read` | Gets a filtered list of Projects |
| `projects.getEntitiesByTag` | `insightly.api.projects.getEntitiesByTag` | `read` | Gets a list of Projects filtered by tags |
| `projects.getEntity` | `insightly.api.projects.getEntity` | `read` | Gets a Project |
| `projects.getEvents` | `insightly.api.projects.getEvents` | `read` | Gets a Project's Events |
| `projects.getFileAttachments` | `insightly.api.projects.getFileAttachments` | `read` | Gets a Project's File Attachments |
| `projects.getFollow` | `insightly.api.projects.getFollow` | `read` | Gets a Follow state for a Project |
| `projects.getImage` | `insightly.api.projects.getImage` | `read` | Gets a Project's Image |
| `projects.getImageField` | `insightly.api.projects.getImageField` | `read` | Gets a Project's Custom Image Field |
| `projects.getLinkEmailAddress` | `insightly.api.projects.getLinkEmailAddress` | `read` | Gets the email address to use for linking with the Project |
| `projects.getLinks` | `insightly.api.projects.getLinks` | `read` | Gets a Project's Links |
| `projects.getMilestones` | `insightly.api.projects.getMilestones` | `read` | Gets a list of a Project's Milestones |
| `projects.getNotes` | `insightly.api.projects.getNotes` | `read` | Gets a Project's Notes |
| `projects.getTags` | `insightly.api.projects.getTags` | `read` | Gets a Project's Tags |
| `projects.getTasks` | `insightly.api.projects.getTasks` | `read` | Gets a list of a Project's Tasks |
| `projects.updateEntity` | `insightly.api.projects.updateEntity` | `write` | Updates a Project |
| `projects.updateImage` | `insightly.api.projects.updateImage` | `destructive` | Updates a Project's Image |
| `projects.updateImageField` | `insightly.api.projects.updateImageField` | `destructive` | Updates a Project's Custom Image Field |
| `projects.updateLink` | `insightly.api.projects.updateLink` | `write` | Updates a Link |
| `projects.updateMilestone` | `insightly.api.projects.updateMilestone` | `write` | Updates a Milestone |
| `projects.updateNotes` | `insightly.api.projects.updateNotes` | `write` | Updates a note of a Project |
| `projects.updatePipeline` | `insightly.api.projects.updatePipeline` | `write` | Changes current pipeline for the Project |
| `projects.updatePipelineStage` | `insightly.api.projects.updatePipelineStage` | `write` | Changes current pipeline stage for the Project |
| `projects.updateTags` | `insightly.api.projects.updateTags` | `destructive` | Updates a Project's Tags |
| `prospects.addEntity` | `insightly.api.prospects.addEntity` | `write` | Adds a Prospect |
| `prospects.addFollow` | `insightly.api.prospects.addFollow` | `write` | Start following a Prospect |
| `prospects.addStaticListMembership` | `insightly.api.prospects.addStaticListMembership` | `write` | Adds a Prospect to a static list |
| `prospects.addTag` | `insightly.api.prospects.addTag` | `write` | Adds a Tag to a Prospect |
| `prospects.deleteEntity` | `insightly.api.prospects.deleteEntity` | `destructive` | Deletes a Prospect |
| `prospects.deleteFollow` | `insightly.api.prospects.deleteFollow` | `destructive` | Stop following a Prospect |
| `prospects.deleteImageField` | `insightly.api.prospects.deleteImageField` | `destructive` | Deletes a Prospect's Custom Image Field |
| `prospects.deleteStaticListMembership` | `insightly.api.prospects.deleteStaticListMembership` | `destructive` | Removes a Prospect from a static list |
| `prospects.deleteTag` | `insightly.api.prospects.deleteTag` | `destructive` | Deletes a Tag from a Prospect |
| `prospects.getEntities` | `insightly.api.prospects.getEntities` | `read` | Gets a list of Prospects |
| `prospects.getEntitiesBySearch` | `insightly.api.prospects.getEntitiesBySearch` | `read` | Gets a filtered list of Prospects |
| `prospects.getEntitiesByTag` | `insightly.api.prospects.getEntitiesByTag` | `read` | Gets a list of Prospects filtered by tags |
| `prospects.getEntity` | `insightly.api.prospects.getEntity` | `read` | Gets a Prospect |
| `prospects.getFollow` | `insightly.api.prospects.getFollow` | `read` | Gets a Follow state for a Prospect |
| `prospects.getImageField` | `insightly.api.prospects.getImageField` | `read` | Gets a Prospect's Custom Image Field |
| `prospects.getStaticListMembership` | `insightly.api.prospects.getStaticListMembership` | `read` | Gets a Prospect's static list memberships |
| `prospects.getTags` | `insightly.api.prospects.getTags` | `read` | Gets a Prospect's Tags |
| `prospects.updateEntity` | `insightly.api.prospects.updateEntity` | `write` | Updates a Prospect |
| `prospects.updateImageField` | `insightly.api.prospects.updateImageField` | `destructive` | Updates a Prospect's Custom Image Field |
| `prospects.updateStaticListMembership` | `insightly.api.prospects.updateStaticListMembership` | `write` | Updates a Prospect's static list memberships |
| `prospects.updateTags` | `insightly.api.prospects.updateTags` | `destructive` | Updates a Prospect's Tags |
| `quoteProducts.deleteImageField` | `insightly.api.quoteProducts.deleteImageField` | `destructive` | Deletes a Quote Product's Custom Image Field |
| `quoteProducts.getEntities` | `insightly.api.quoteProducts.getEntities` | `read` | Gets a list of Quote Products |
| `quoteProducts.getEntitiesBySearch` | `insightly.api.quoteProducts.getEntitiesBySearch` | `read` | Gets a filtered list of Quote Products |
| `quoteProducts.getEntity` | `insightly.api.quoteProducts.getEntity` | `read` | Gets a Quote Product |
| `quoteProducts.getImageField` | `insightly.api.quoteProducts.getImageField` | `read` | Gets a Quote Product's Custom Image Field |
| `quoteProducts.updateImageField` | `insightly.api.quoteProducts.updateImageField` | `destructive` | Updates a Quote Product's Custom Image Field |
| `quotes.addChildEntity` | `insightly.api.quotes.addChildEntity` | `write` | Adds a Quote Product to a Quote |
| `quotes.addEntity` | `insightly.api.quotes.addEntity` | `write` | Adds a Quote |
| `quotes.addFollow` | `insightly.api.quotes.addFollow` | `write` | Start following a Quote |
| `quotes.deleteChildEntity` | `insightly.api.quotes.deleteChildEntity` | `destructive` | Deletes a Quote Document of a Quote |
| `quotes.deleteChildEntityDelete` | `insightly.api.quotes.deleteChildEntityDelete` | `destructive` | Deletes a Quote Product of a Quote |
| `quotes.deleteEntity` | `insightly.api.quotes.deleteEntity` | `destructive` | Deletes a Quote |
| `quotes.deleteFollow` | `insightly.api.quotes.deleteFollow` | `destructive` | Stop following a Quote |
| `quotes.deleteImageField` | `insightly.api.quotes.deleteImageField` | `destructive` | Deletes a Quote's Custom Image Field |
| `quotes.generateMergeDocument` | `insightly.api.quotes.generateMergeDocument` | `destructive` | Generates a new Merge Document |
| `quotes.getChildEntities` | `insightly.api.quotes.getChildEntities` | `read` | Gets a list of Quote Documents of a Quote |
| `quotes.getChildEntitiesGet` | `insightly.api.quotes.getChildEntitiesGet` | `read` | Gets a list of Quote Products of a Quote |
| `quotes.getEntities` | `insightly.api.quotes.getEntities` | `read` | Gets a list of Quotes |
| `quotes.getEntitiesBySearch` | `insightly.api.quotes.getEntitiesBySearch` | `read` | Gets a filtered list of Quotes |
| `quotes.getEntity` | `insightly.api.quotes.getEntity` | `read` | Gets a Quote |
| `quotes.getFollow` | `insightly.api.quotes.getFollow` | `read` | Gets a Follow state for a Quote |
| `quotes.getImageField` | `insightly.api.quotes.getImageField` | `read` | Gets a Quote's Custom Image Field |
| `quotes.syncQuotationToOpportunity` | `insightly.api.quotes.syncQuotationToOpportunity` | `destructive` | Sync Quote to an Opportunity |
| `quotes.updateChildEntity` | `insightly.api.quotes.updateChildEntity` | `write` | Updates a Quote Product of a Quote |
| `quotes.updateEntity` | `insightly.api.quotes.updateEntity` | `write` | Updates a Quote |
| `quotes.updateImageField` | `insightly.api.quotes.updateImageField` | `destructive` | Updates a Quote's Custom Image Field |
| `relationships.getRelationships` | `insightly.api.relationships.getRelationships` | `read` | Gets a list of Relationships |
| `tags.getTags` | `insightly.api.tags.getTags` | `read` | Gets a list of Tags used for a record type |
| `taskCategories.addTaskCategory` | `insightly.api.taskCategories.addTaskCategory` | `write` | Adds a Task Category |
| `taskCategories.deleteTaskCategory` | `insightly.api.taskCategories.deleteTaskCategory` | `destructive` | Deactivates a Task Category |
| `taskCategories.getTaskCategories` | `insightly.api.taskCategories.getTaskCategories` | `read` | Gets a list of Task Categories |
| `taskCategories.getTaskCategory` | `insightly.api.taskCategories.getTaskCategory` | `read` | Gets a Task Category |
| `taskCategories.updateTaskCategory` | `insightly.api.taskCategories.updateTaskCategory` | `write` | Updates a Task Category |
| `tasks.addComment` | `insightly.api.tasks.addComment` | `destructive` | Adds a Comment to a Task |
| `tasks.addEntity` | `insightly.api.tasks.addEntity` | `write` | Adds a Task |
| `tasks.addFollow` | `insightly.api.tasks.addFollow` | `write` | Start following a Task |
| `tasks.addLink` | `insightly.api.tasks.addLink` | `write` | Adds a Link |
| `tasks.deleteEntity` | `insightly.api.tasks.deleteEntity` | `destructive` | Deletes a Task |
| `tasks.deleteFollow` | `insightly.api.tasks.deleteFollow` | `destructive` | Stop following a Task |
| `tasks.deleteImageField` | `insightly.api.tasks.deleteImageField` | `destructive` | Deletes a Task's Custom Image Field |
| `tasks.deleteLink` | `insightly.api.tasks.deleteLink` | `destructive` | Deletes a Link |
| `tasks.getComments` | `insightly.api.tasks.getComments` | `read` | Gets a Task's Comments |
| `tasks.getEntities` | `insightly.api.tasks.getEntities` | `read` | Gets a list of Tasks |
| `tasks.getEntitiesBySearch` | `insightly.api.tasks.getEntitiesBySearch` | `read` | Gets a filtered list of Tasks |
| `tasks.getEntity` | `insightly.api.tasks.getEntity` | `read` | Gets a Task |
| `tasks.getFollow` | `insightly.api.tasks.getFollow` | `read` | Gets a Follow state for a Task |
| `tasks.getImageField` | `insightly.api.tasks.getImageField` | `read` | Gets a Task's Custom Image Field |
| `tasks.getLinks` | `insightly.api.tasks.getLinks` | `read` | Gets a Task's Links |
| `tasks.updateEntity` | `insightly.api.tasks.updateEntity` | `write` | Updates a Task |
| `tasks.updateImageField` | `insightly.api.tasks.updateImageField` | `destructive` | Updates a Task's Custom Image Field |
| `teamMembers.addTeamMember` | `insightly.api.teamMembers.addTeamMember` | `write` | Adds a new Team Member |
| `teamMembers.deleteTeamMember` | `insightly.api.teamMembers.deleteTeamMember` | `destructive` | Deletes a Team Member |
| `teamMembers.getTeamMember` | `insightly.api.teamMembers.getTeamMember` | `read` | Gets a Team Member |
| `teamMembers.getTeamMembers` | `insightly.api.teamMembers.getTeamMembers` | `read` | Gets a list of Team Members |
| `teams.addTeam` | `insightly.api.teams.addTeam` | `write` | Adds a Team |
| `teams.addTeamMember` | `insightly.api.teams.addTeamMember` | `write` | Adds a Team Member |
| `teams.deleteTeam` | `insightly.api.teams.deleteTeam` | `destructive` | Deletes a Team |
| `teams.deleteTeamMember` | `insightly.api.teams.deleteTeamMember` | `destructive` | Deletes a Team Member |
| `teams.getTeam` | `insightly.api.teams.getTeam` | `read` | Gets a Team |
| `teams.getTeams` | `insightly.api.teams.getTeams` | `read` | Gets a list of Teams. |
| `teams.updateTeam` | `insightly.api.teams.updateTeam` | `write` | Updates a Team |
| `tickets.addComment` | `insightly.api.tickets.addComment` | `destructive` | Adds a Comment to a Ticket |
| `tickets.addEntity` | `insightly.api.tickets.addEntity` | `destructive` | Adds a Ticket |
| `tickets.addFollow` | `insightly.api.tickets.addFollow` | `destructive` | Start following a Ticket |
| `tickets.addMerge` | `insightly.api.tickets.addMerge` | `destructive` | Merges the Ticket into another Ticket |
| `tickets.addTag` | `insightly.api.tickets.addTag` | `destructive` | Adds a Tag to a Ticket |
| `tickets.deleteEntity` | `insightly.api.tickets.deleteEntity` | `destructive` | Deletes a Ticket |
| `tickets.deleteFollow` | `insightly.api.tickets.deleteFollow` | `destructive` | Stop following a Ticket |
| `tickets.deleteImageField` | `insightly.api.tickets.deleteImageField` | `destructive` | Deletes a Ticket's Custom Image Field |
| `tickets.deleteTag` | `insightly.api.tickets.deleteTag` | `destructive` | Deletes a Tag from a Ticket |
| `tickets.getComments` | `insightly.api.tickets.getComments` | `read` | Gets a Ticket's Comments |
| `tickets.getEntities` | `insightly.api.tickets.getEntities` | `read` | Gets a list of Tickets |
| `tickets.getEntitiesBySearch` | `insightly.api.tickets.getEntitiesBySearch` | `read` | Gets a filtered list of Tickets |
| `tickets.getEntitiesByTag` | `insightly.api.tickets.getEntitiesByTag` | `read` | Gets a list of Tickets filtered by tags |
| `tickets.getEntity` | `insightly.api.tickets.getEntity` | `read` | Gets a Ticket |
| `tickets.getFollow` | `insightly.api.tickets.getFollow` | `read` | Gets a Follow state for a Ticket |
| `tickets.getImageField` | `insightly.api.tickets.getImageField` | `read` | Gets a Ticket's Custom Image Field |
| `tickets.getTags` | `insightly.api.tickets.getTags` | `read` | Gets a Ticket's Tags |
| `tickets.updateEntity` | `insightly.api.tickets.updateEntity` | `destructive` | Updates a Ticket |
| `tickets.updateImageField` | `insightly.api.tickets.updateImageField` | `destructive` | Updates a Ticket's Custom Image Field |
| `tickets.updateTags` | `insightly.api.tickets.updateTags` | `destructive` | Updates a Ticket's Tags |
| `users.getUser` | `insightly.api.users.getUser` | `read` | Gets a User |
| `users.getUserMe` | `insightly.api.users.getUserMe` | `read` | Gets the User object for the calling user. |
| `users.getUsers` | `insightly.api.users.getUsers` | `read` | Gets a list of Users |
| `users.getUsersBySearch` | `insightly.api.users.getUsersBySearch` | `read` | Gets a filtered list of Users |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/insightly

## License

Apache-2.0
