# @corsair-dev/marketo

Manage Adobe Marketo Engage leads, campaigns, marketing assets and user access.

## Install

```bash
pnpm add @corsair-dev/marketo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.addCustomActivities` | `marketo.api.activities.addCustomActivities` | `destructive` | Add Custom Activities |
| `activities.approveCustomActivityType` | `marketo.api.activities.approveCustomActivityType` | `write` | Approve Custom Activity Type |
| `activities.createCustomActivityType` | `marketo.api.activities.createCustomActivityType` | `write` | Create Custom Activity Type |
| `activities.createCustomActivityTypeAttributes` | `marketo.api.activities.createCustomActivityTypeAttributes` | `write` | Create Custom Activity Type Attributes |
| `activities.deleteCustomActivityType` | `marketo.api.activities.deleteCustomActivityType` | `destructive` | Delete Custom Activity Type |
| `activities.deleteCustomActivityTypeAttributes` | `marketo.api.activities.deleteCustomActivityTypeAttributes` | `destructive` | Delete Custom Activity Type Attributes |
| `activities.describeCustomActivityType` | `marketo.api.activities.describeCustomActivityType` | `read` | Describe Custom Activity Type |
| `activities.discardCustomActivityTypeDraft` | `marketo.api.activities.discardCustomActivityTypeDraft` | `destructive` | Discard Custom Activity Type Draft |
| `activities.getActivityTypes` | `marketo.api.activities.getActivityTypes` | `read` | Get Activity Types |
| `activities.getCustomActivityTypes` | `marketo.api.activities.getCustomActivityTypes` | `read` | Get Custom Activity Types |
| `activities.getDeletedLeads` | `marketo.api.activities.getDeletedLeads` | `read` | Get Deleted Leads |
| `activities.getLeadActivities` | `marketo.api.activities.getLeadActivities` | `read` | Get Lead Activities |
| `activities.getLeadChanges` | `marketo.api.activities.getLeadChanges` | `read` | Get Lead Changes |
| `activities.getPagingToken` | `marketo.api.activities.getPagingToken` | `read` | Get Paging Token |
| `activities.updateCustomActivityType` | `marketo.api.activities.updateCustomActivityType` | `write` | Update Custom Activity Type |
| `activities.updateCustomActivityTypeAttributes` | `marketo.api.activities.updateCustomActivityTypeAttributes` | `write` | Update Custom Activity Type Attributes |
| `bulkExportActivities.cancelExportActivityJob` | `marketo.api.bulkExportActivities.cancelExportActivityJob` | `write` | Cancel Export Activity Job |
| `bulkExportActivities.createExportActivityJob` | `marketo.api.bulkExportActivities.createExportActivityJob` | `write` | Create Export Activity Job |
| `bulkExportActivities.enqueueExportActivityJob` | `marketo.api.bulkExportActivities.enqueueExportActivityJob` | `destructive` | Enqueue Export Activity Job |
| `bulkExportActivities.getExportActivityFile` | `marketo.api.bulkExportActivities.getExportActivityFile` | `read` | Get Export Activity File |
| `bulkExportActivities.getExportActivityJobs` | `marketo.api.bulkExportActivities.getExportActivityJobs` | `read` | Get Export Activity Jobs |
| `bulkExportActivities.getExportActivityJobStatus` | `marketo.api.bulkExportActivities.getExportActivityJobStatus` | `read` | Get Export Activity Job Status |
| `bulkExportCustomObjects.cancelExportCustomObjectJob` | `marketo.api.bulkExportCustomObjects.cancelExportCustomObjectJob` | `write` | Cancel Export Custom Object Job |
| `bulkExportCustomObjects.createExportCustomObjectJob` | `marketo.api.bulkExportCustomObjects.createExportCustomObjectJob` | `write` | Create Export Custom Object Job |
| `bulkExportCustomObjects.enqueueExportCustomObjectJob` | `marketo.api.bulkExportCustomObjects.enqueueExportCustomObjectJob` | `destructive` | Enqueue Export Custom Object Job |
| `bulkExportCustomObjects.getExportCustomObjectFile` | `marketo.api.bulkExportCustomObjects.getExportCustomObjectFile` | `read` | Get Export Custom Object File |
| `bulkExportCustomObjects.getExportCustomObjectJobs` | `marketo.api.bulkExportCustomObjects.getExportCustomObjectJobs` | `read` | Get Export Custom Object Jobs |
| `bulkExportCustomObjects.getExportCustomObjectJobStatus` | `marketo.api.bulkExportCustomObjects.getExportCustomObjectJobStatus` | `read` | Get Export Custom Object Job Status |
| `bulkExportLeads.cancelExportLeadJob` | `marketo.api.bulkExportLeads.cancelExportLeadJob` | `write` | Cancel Export Lead Job |
| `bulkExportLeads.createExportLeadJob` | `marketo.api.bulkExportLeads.createExportLeadJob` | `write` | Create Export Lead Job |
| `bulkExportLeads.enqueueExportLeadJob` | `marketo.api.bulkExportLeads.enqueueExportLeadJob` | `destructive` | Enqueue Export Lead Job |
| `bulkExportLeads.getExportLeadFile` | `marketo.api.bulkExportLeads.getExportLeadFile` | `read` | Get Export Lead File |
| `bulkExportLeads.getExportLeadJobs` | `marketo.api.bulkExportLeads.getExportLeadJobs` | `read` | Get Export Lead Jobs |
| `bulkExportLeads.getExportLeadJobStatus` | `marketo.api.bulkExportLeads.getExportLeadJobStatus` | `read` | Get Export Lead Job Status |
| `bulkExportProgramMembers.cancelExportProgramMemberJob` | `marketo.api.bulkExportProgramMembers.cancelExportProgramMemberJob` | `write` | Cancel Export Program Member Job |
| `bulkExportProgramMembers.createExportProgramMemberJob` | `marketo.api.bulkExportProgramMembers.createExportProgramMemberJob` | `write` | Create Export Program Member Job |
| `bulkExportProgramMembers.enqueueExportProgramMemberJob` | `marketo.api.bulkExportProgramMembers.enqueueExportProgramMemberJob` | `destructive` | Enqueue Export Program Member Job |
| `bulkExportProgramMembers.getExportProgramMemberFile` | `marketo.api.bulkExportProgramMembers.getExportProgramMemberFile` | `read` | Get Export Program Member File |
| `bulkExportProgramMembers.getExportProgramMemberJobs` | `marketo.api.bulkExportProgramMembers.getExportProgramMemberJobs` | `read` | Get Export Program Member Jobs |
| `bulkExportProgramMembers.getExportProgramMemberJobStatus` | `marketo.api.bulkExportProgramMembers.getExportProgramMemberJobStatus` | `read` | Get Export Program Member Job Status |
| `bulkImportCustomObjects.getImportCustomObjectFailures` | `marketo.api.bulkImportCustomObjects.getImportCustomObjectFailures` | `read` | Get Import Custom Object Failures |
| `bulkImportCustomObjects.getImportCustomObjectStatus` | `marketo.api.bulkImportCustomObjects.getImportCustomObjectStatus` | `read` | Get Import Custom Object Status |
| `bulkImportCustomObjects.getImportCustomObjectWarnings` | `marketo.api.bulkImportCustomObjects.getImportCustomObjectWarnings` | `read` | Get Import Custom Object Warnings |
| `bulkImportCustomObjects.importCustomObjects` | `marketo.api.bulkImportCustomObjects.importCustomObjects` | `destructive` | Import Custom Objects |
| `bulkImportLeads.getImportLeadFailures` | `marketo.api.bulkImportLeads.getImportLeadFailures` | `read` | Get Import Lead Failures |
| `bulkImportLeads.getImportLeadStatus` | `marketo.api.bulkImportLeads.getImportLeadStatus` | `read` | Get Import Lead Status |
| `bulkImportLeads.getImportLeadWarnings` | `marketo.api.bulkImportLeads.getImportLeadWarnings` | `read` | Get Import Lead Warnings |
| `bulkImportLeads.importLeads` | `marketo.api.bulkImportLeads.importLeads` | `destructive` | Import Leads |
| `bulkImportProgramMembers.getImportProgramMemberFailures` | `marketo.api.bulkImportProgramMembers.getImportProgramMemberFailures` | `read` | Get Import Program Member Failures |
| `bulkImportProgramMembers.getImportProgramMemberStatus` | `marketo.api.bulkImportProgramMembers.getImportProgramMemberStatus` | `read` | Get Import Program Member Status |
| `bulkImportProgramMembers.getImportProgramMemberWarnings` | `marketo.api.bulkImportProgramMembers.getImportProgramMemberWarnings` | `read` | Get Import Program Member Warnings |
| `bulkImportProgramMembers.importProgramMembers` | `marketo.api.bulkImportProgramMembers.importProgramMembers` | `destructive` | Import Program Members |
| `campaigns.getCampaignById` | `marketo.api.campaigns.getCampaignById` | `read` | Get Campaign By Id |
| `campaigns.getCampaigns` | `marketo.api.campaigns.getCampaigns` | `read` | Get Campaigns |
| `campaigns.requestCampaign` | `marketo.api.campaigns.requestCampaign` | `destructive` | Request Campaign |
| `campaigns.scheduleCampaign` | `marketo.api.campaigns.scheduleCampaign` | `destructive` | Schedule Campaign |
| `channels.getChannelByName` | `marketo.api.channels.getChannelByName` | `read` | Get Channel by Name |
| `channels.getChannels` | `marketo.api.channels.getChannels` | `read` | Get Channels |
| `companies.deleteCompanies` | `marketo.api.companies.deleteCompanies` | `destructive` | Delete Companies |
| `companies.describeCompanies` | `marketo.api.companies.describeCompanies` | `read` | Describe Companies |
| `companies.getCompanies` | `marketo.api.companies.getCompanies` | `read` | Get Companies |
| `companies.getCompanyFieldByName` | `marketo.api.companies.getCompanyFieldByName` | `read` | Get Company Field by Name |
| `companies.getCompanyFields` | `marketo.api.companies.getCompanyFields` | `read` | Get Company Fields |
| `companies.syncCompanies` | `marketo.api.companies.syncCompanies` | `write` | Sync Companies |
| `customObjects.addCustomObjectTypeFields` | `marketo.api.customObjects.addCustomObjectTypeFields` | `write` | Add Custom Object Type Fields |
| `customObjects.approveCustomObjectType` | `marketo.api.customObjects.approveCustomObjectType` | `write` | Approve Custom Object Type |
| `customObjects.deleteCustomObjects` | `marketo.api.customObjects.deleteCustomObjects` | `destructive` | Delete Custom Objects |
| `customObjects.deleteCustomObjectType` | `marketo.api.customObjects.deleteCustomObjectType` | `destructive` | Delete Custom Object Type |
| `customObjects.deleteCustomObjectTypeFields` | `marketo.api.customObjects.deleteCustomObjectTypeFields` | `destructive` | Delete Custom Object Type Fields |
| `customObjects.describeCustomObjects` | `marketo.api.customObjects.describeCustomObjects` | `read` | Describe Custom Objects |
| `customObjects.describeCustomObjectType` | `marketo.api.customObjects.describeCustomObjectType` | `read` | Describe Custom Object Type |
| `customObjects.discardCustomObjectTypeDraft` | `marketo.api.customObjects.discardCustomObjectTypeDraft` | `destructive` | Discard Custom Object Type Draft |
| `customObjects.getCustomObjectDependentAssets` | `marketo.api.customObjects.getCustomObjectDependentAssets` | `read` | Get Custom Object Dependent Assets |
| `customObjects.getCustomObjectLinkableObjects` | `marketo.api.customObjects.getCustomObjectLinkableObjects` | `read` | Get Custom Object Linkable Objects |
| `customObjects.getCustomObjects` | `marketo.api.customObjects.getCustomObjects` | `read` | Get Custom Objects |
| `customObjects.getCustomObjectTypeFieldDataTypes` | `marketo.api.customObjects.getCustomObjectTypeFieldDataTypes` | `read` | Get Custom Object Type Field Data Types |
| `customObjects.listCustomObjects` | `marketo.api.customObjects.listCustomObjects` | `read` | List Custom Objects |
| `customObjects.listCustomObjectTypes` | `marketo.api.customObjects.listCustomObjectTypes` | `read` | List Custom Object Types |
| `customObjects.syncCustomObjects` | `marketo.api.customObjects.syncCustomObjects` | `write` | Sync Custom Objects |
| `customObjects.syncCustomObjectType` | `marketo.api.customObjects.syncCustomObjectType` | `write` | Sync Custom Object Type |
| `customObjects.updateCustomObjectTypeField` | `marketo.api.customObjects.updateCustomObjectTypeField` | `write` | Update Custom Object Type Field |
| `emails.addEmailModule` | `marketo.api.emails.addEmailModule` | `write` | Add Email Module |
| `emails.approveEmailDraft` | `marketo.api.emails.approveEmailDraft` | `destructive` | Approve Email Draft |
| `emails.cloneEmail` | `marketo.api.emails.cloneEmail` | `write` | Clone Email |
| `emails.createEmail` | `marketo.api.emails.createEmail` | `write` | Create Email |
| `emails.deleteEmail` | `marketo.api.emails.deleteEmail` | `destructive` | Delete Email |
| `emails.deleteModule` | `marketo.api.emails.deleteModule` | `destructive` | Delete Module |
| `emails.discardEmailDraft` | `marketo.api.emails.discardEmailDraft` | `destructive` | Discard Email Draft |
| `emails.duplicateEmailModule` | `marketo.api.emails.duplicateEmailModule` | `write` | Duplicate Email Module |
| `emails.getEmailById` | `marketo.api.emails.getEmailById` | `read` | Get Email By Id |
| `emails.getEmailByName` | `marketo.api.emails.getEmailByName` | `read` | Get Email by Name |
| `emails.getEmailCCFields` | `marketo.api.emails.getEmailCCFields` | `read` | Get Email CC Fields |
| `emails.getEmailContent` | `marketo.api.emails.getEmailContent` | `read` | Get Email Content |
| `emails.getEmailDynamicContent` | `marketo.api.emails.getEmailDynamicContent` | `read` | Get Email Dynamic Content |
| `emails.getEmailFullContent` | `marketo.api.emails.getEmailFullContent` | `read` | Get Email Full Content |
| `emails.getEmails` | `marketo.api.emails.getEmails` | `read` | Get Emails |
| `emails.getEmailVariables` | `marketo.api.emails.getEmailVariables` | `read` | Get Email Variables |
| `emails.rearrangeEmailModules` | `marketo.api.emails.rearrangeEmailModules` | `write` | Rearrange Email Modules |
| `emails.renameEmailModule` | `marketo.api.emails.renameEmailModule` | `write` | Rename Email Module |
| `emails.sendSampleEmail` | `marketo.api.emails.sendSampleEmail` | `destructive` | Send Sample Email |
| `emails.unapproveEmail` | `marketo.api.emails.unapproveEmail` | `destructive` | Unapprove Email |
| `emails.updateEmailContent` | `marketo.api.emails.updateEmailContent` | `write` | Update Email Content |
| `emails.updateEmailContentSection` | `marketo.api.emails.updateEmailContentSection` | `write` | Update Email Content Section |
| `emails.updateEmailDynamicContentSection` | `marketo.api.emails.updateEmailDynamicContentSection` | `write` | Update Email Dynamic Content Section |
| `emails.updateEmailFullContent` | `marketo.api.emails.updateEmailFullContent` | `write` | Update Email Full Content |
| `emails.updateEmailMetadata` | `marketo.api.emails.updateEmailMetadata` | `write` | Update Email Metadata |
| `emails.updateEmailVariable` | `marketo.api.emails.updateEmailVariable` | `write` | Update Email Variable |
| `emailsNew.bulkDeleteEmails` | `marketo.api.emailsNew.bulkDeleteEmails` | `destructive` | Bulk Delete Emails |
| `emailsNew.bulkGetEmails` | `marketo.api.emailsNew.bulkGetEmails` | `read` | Bulk Get Emails |
| `emailsNew.bulkGetEmailsUsedBy` | `marketo.api.emailsNew.bulkGetEmailsUsedBy` | `read` | Bulk Get Emails Used By |
| `emailsNew.cloneEmail` | `marketo.api.emailsNew.cloneEmail` | `write` | Clone Email |
| `emailsNew.createEmail` | `marketo.api.emailsNew.createEmail` | `write` | Create Email |
| `emailsNew.deleteEmail` | `marketo.api.emailsNew.deleteEmail` | `destructive` | Delete Email |
| `emailsNew.getEmailById` | `marketo.api.emailsNew.getEmailById` | `read` | Get Email by Id |
| `emailsNew.getEmailUsedBy` | `marketo.api.emailsNew.getEmailUsedBy` | `read` | Get Email Used By |
| `emailsNew.listEmails` | `marketo.api.emailsNew.listEmails` | `read` | List Emails |
| `emailsNew.updateEmail` | `marketo.api.emailsNew.updateEmail` | `write` | Update Email |
| `emailsNew.updateEmailStatus` | `marketo.api.emailsNew.updateEmailStatus` | `destructive` | Update Email Status |
| `emailTemplates.approveEmailTemplateDraft` | `marketo.api.emailTemplates.approveEmailTemplateDraft` | `destructive` | Approve Email Template Draft |
| `emailTemplates.cloneEmailTemplate` | `marketo.api.emailTemplates.cloneEmailTemplate` | `write` | Clone Email Template |
| `emailTemplates.createEmailTemplate` | `marketo.api.emailTemplates.createEmailTemplate` | `write` | Create Email Template |
| `emailTemplates.deleteEmailTemplate` | `marketo.api.emailTemplates.deleteEmailTemplate` | `destructive` | Delete Email Template |
| `emailTemplates.discardEmailTemplateDraft` | `marketo.api.emailTemplates.discardEmailTemplateDraft` | `destructive` | Discard Email Template Draft |
| `emailTemplates.getEmailTemplateById` | `marketo.api.emailTemplates.getEmailTemplateById` | `read` | Get Email Template by Id |
| `emailTemplates.getEmailTemplateByName` | `marketo.api.emailTemplates.getEmailTemplateByName` | `read` | Get Email Template by Name |
| `emailTemplates.getEmailTemplateContentById` | `marketo.api.emailTemplates.getEmailTemplateContentById` | `read` | Get Email Template Content by Id |
| `emailTemplates.getEmailTemplates` | `marketo.api.emailTemplates.getEmailTemplates` | `read` | Get Email Templates |
| `emailTemplates.getEmailTemplateUsedBy` | `marketo.api.emailTemplates.getEmailTemplateUsedBy` | `read` | Get Email Template Used By |
| `emailTemplates.unapproveEmailTemplateDraft` | `marketo.api.emailTemplates.unapproveEmailTemplateDraft` | `destructive` | Unapprove Email Template Draft |
| `emailTemplates.updateEmailTemplateContent` | `marketo.api.emailTemplates.updateEmailTemplateContent` | `write` | Update Email Template Content |
| `emailTemplates.updateEmailTemplateMetadata` | `marketo.api.emailTemplates.updateEmailTemplateMetadata` | `write` | Update Email Template Metadata |
| `emailTemplatesNew.bulkDeleteEmailTemplates` | `marketo.api.emailTemplatesNew.bulkDeleteEmailTemplates` | `destructive` | Bulk Delete Email Templates |
| `emailTemplatesNew.bulkGetEmailTemplates` | `marketo.api.emailTemplatesNew.bulkGetEmailTemplates` | `read` | Bulk Get Email Templates |
| `emailTemplatesNew.bulkGetEmailTemplatesUsedBy` | `marketo.api.emailTemplatesNew.bulkGetEmailTemplatesUsedBy` | `read` | Bulk Get Email Templates Used By |
| `emailTemplatesNew.cloneEmailTemplate` | `marketo.api.emailTemplatesNew.cloneEmailTemplate` | `write` | Clone Email Template |
| `emailTemplatesNew.createEmailTemplate` | `marketo.api.emailTemplatesNew.createEmailTemplate` | `write` | Create Email Template |
| `emailTemplatesNew.deleteEmailTemplate` | `marketo.api.emailTemplatesNew.deleteEmailTemplate` | `destructive` | Delete Email Template |
| `emailTemplatesNew.getEmailTemplateById` | `marketo.api.emailTemplatesNew.getEmailTemplateById` | `read` | Get Email Template by Id |
| `emailTemplatesNew.getEmailTemplateUsedBy` | `marketo.api.emailTemplatesNew.getEmailTemplateUsedBy` | `read` | Get Email Template Used By |
| `emailTemplatesNew.listEmailTemplates` | `marketo.api.emailTemplatesNew.listEmailTemplates` | `read` | List Email Templates |
| `emailTemplatesNew.updateEmailTemplate` | `marketo.api.emailTemplatesNew.updateEmailTemplate` | `write` | Update Email Template |
| `emailTemplatesNew.updateEmailTemplateStatus` | `marketo.api.emailTemplatesNew.updateEmailTemplateStatus` | `write` | Update Email Template Status |
| `fileContents.updateFileContent` | `marketo.api.fileContents.updateFileContent` | `write` | Update File Content |
| `files.createFile` | `marketo.api.files.createFile` | `write` | Create File |
| `files.getFileById` | `marketo.api.files.getFileById` | `read` | Get File by Id |
| `files.getFileByName` | `marketo.api.files.getFileByName` | `read` | Get File by Name |
| `files.getFiles` | `marketo.api.files.getFiles` | `read` | Get Files |
| `folders.createFolder` | `marketo.api.folders.createFolder` | `write` | Create Folder |
| `folders.deleteFolder` | `marketo.api.folders.deleteFolder` | `destructive` | Delete Folder |
| `folders.getFolderById` | `marketo.api.folders.getFolderById` | `read` | Get Folder by Id |
| `folders.getFolderByName` | `marketo.api.folders.getFolderByName` | `read` | Get Folder by Name |
| `folders.getFolderContents` | `marketo.api.folders.getFolderContents` | `read` | Get Folder Contents |
| `folders.getFolders` | `marketo.api.folders.getFolders` | `read` | Get Folders |
| `folders.updateFolderMetadata` | `marketo.api.folders.updateFolderMetadata` | `write` | Update Folder Metadata |
| `formFields.addFieldsetToForm` | `marketo.api.formFields.addFieldsetToForm` | `write` | Add Fieldset to Form |
| `formFields.addFieldToForm` | `marketo.api.formFields.addFieldToForm` | `write` | Add Field to Form |
| `formFields.addFormFieldVisibilityRules` | `marketo.api.formFields.addFormFieldVisibilityRules` | `write` | Add Form Field Visibility Rules |
| `formFields.addRichTextField` | `marketo.api.formFields.addRichTextField` | `write` | Add Rich Text Field |
| `formFields.deleteFieldFromFieldset` | `marketo.api.formFields.deleteFieldFromFieldset` | `destructive` | Delete Field from Fieldset |
| `formFields.deleteFormField` | `marketo.api.formFields.deleteFormField` | `destructive` | Delete Form Field |
| `formFields.getAvailableFormFields` | `marketo.api.formFields.getAvailableFormFields` | `read` | Get Available Form Fields |
| `formFields.getAvailableFormProgramMemberFields` | `marketo.api.formFields.getAvailableFormProgramMemberFields` | `read` | Get Available Form Program Member Fields |
| `formFields.getFieldsForForm` | `marketo.api.formFields.getFieldsForForm` | `read` | Get Fields for Form |
| `formFields.updateFieldPositions` | `marketo.api.formFields.updateFieldPositions` | `write` | Update Field Positions |
| `formFields.updateFormField` | `marketo.api.formFields.updateFormField` | `write` | Update Form Field |
| `forms.approveFormDraft` | `marketo.api.forms.approveFormDraft` | `destructive` | Approve Form Draft |
| `forms.cloneForm` | `marketo.api.forms.cloneForm` | `write` | Clone Form |
| `forms.createForm` | `marketo.api.forms.createForm` | `write` | Create Form |
| `forms.deleteForm` | `marketo.api.forms.deleteForm` | `destructive` | Delete Form |
| `forms.discardFormDraft` | `marketo.api.forms.discardFormDraft` | `destructive` | Discard Form Draft |
| `forms.getFormById` | `marketo.api.forms.getFormById` | `read` | Get Form By Id |
| `forms.getFormByName` | `marketo.api.forms.getFormByName` | `read` | Get Form by Name |
| `forms.getForms` | `marketo.api.forms.getForms` | `read` | Get Forms |
| `forms.getFormUsedBy` | `marketo.api.forms.getFormUsedBy` | `read` | Get Form Used By |
| `forms.getThankYouPageByFormId` | `marketo.api.forms.getThankYouPageByFormId` | `read` | Get Thank You Page by Form Id |
| `forms.updateFormMetadata` | `marketo.api.forms.updateFormMetadata` | `write` | Update Form Metadata |
| `forms.updateSubmitButton` | `marketo.api.forms.updateSubmitButton` | `destructive` | Update Submit Button |
| `forms.updateThankYouPage` | `marketo.api.forms.updateThankYouPage` | `write` | Update Thank You Page |
| `fragmentsNew.bulkDeleteFragments` | `marketo.api.fragmentsNew.bulkDeleteFragments` | `destructive` | Bulk Delete Fragments |
| `fragmentsNew.bulkGetFragments` | `marketo.api.fragmentsNew.bulkGetFragments` | `read` | Bulk Get Fragments |
| `fragmentsNew.bulkGetFragmentsUsedBy` | `marketo.api.fragmentsNew.bulkGetFragmentsUsedBy` | `read` | Bulk Get Fragments Used By |
| `fragmentsNew.cloneFragment` | `marketo.api.fragmentsNew.cloneFragment` | `write` | Clone Fragment |
| `fragmentsNew.createFragment` | `marketo.api.fragmentsNew.createFragment` | `write` | Create Fragment |
| `fragmentsNew.deleteFragment` | `marketo.api.fragmentsNew.deleteFragment` | `destructive` | Delete Fragment |
| `fragmentsNew.getFragmentById` | `marketo.api.fragmentsNew.getFragmentById` | `read` | Get Fragment by Id |
| `fragmentsNew.getFragmentUsedBy` | `marketo.api.fragmentsNew.getFragmentUsedBy` | `read` | Get Fragment Used By |
| `fragmentsNew.listFragments` | `marketo.api.fragmentsNew.listFragments` | `read` | List Fragments |
| `fragmentsNew.updateFragment` | `marketo.api.fragmentsNew.updateFragment` | `write` | Update Fragment |
| `fragmentsNew.updateFragmentStatus` | `marketo.api.fragmentsNew.updateFragmentStatus` | `write` | Update Fragment Status |
| `landingPageContent.addLandingPageContentSection` | `marketo.api.landingPageContent.addLandingPageContentSection` | `write` | Add Landing Page Content Section |
| `landingPageContent.deleteLandingPageContentSection` | `marketo.api.landingPageContent.deleteLandingPageContentSection` | `destructive` | Delete Landing Page Content Section |
| `landingPageContent.getLandingPageContent` | `marketo.api.landingPageContent.getLandingPageContent` | `read` | Get Landing Page Content |
| `landingPageContent.getLandingPageDynamicContent` | `marketo.api.landingPageContent.getLandingPageDynamicContent` | `read` | Get Landing Page Dynamic Content |
| `landingPageContent.updateLandingPageContentSection` | `marketo.api.landingPageContent.updateLandingPageContentSection` | `write` | Update Landing Page Content Section |
| `landingPageContent.updateLandingPageDynamicContentSection` | `marketo.api.landingPageContent.updateLandingPageDynamicContentSection` | `write` | Update Landing Page Dynamic Content Section |
| `landingPageRedirectRules.createLandingPageRedirectRule` | `marketo.api.landingPageRedirectRules.createLandingPageRedirectRule` | `write` | Create Landing Page Redirect Rule |
| `landingPageRedirectRules.deleteLandingPageRedirectRule` | `marketo.api.landingPageRedirectRules.deleteLandingPageRedirectRule` | `destructive` | Delete Landing Page Redirect Rule |
| `landingPageRedirectRules.getLandingPageDomains` | `marketo.api.landingPageRedirectRules.getLandingPageDomains` | `read` | Get Landing Page Domains |
| `landingPageRedirectRules.getLandingPageRedirectRuleById` | `marketo.api.landingPageRedirectRules.getLandingPageRedirectRuleById` | `read` | Get Landing Page Redirect Rule by Id |
| `landingPageRedirectRules.getLandingPageRedirectRules` | `marketo.api.landingPageRedirectRules.getLandingPageRedirectRules` | `read` | Get Landing Page Redirect Rules |
| `landingPageRedirectRules.updateLandingPageRedirectRule` | `marketo.api.landingPageRedirectRules.updateLandingPageRedirectRule` | `write` | Update Landing Page Redirect Rule |
| `landingPages.approveLandingPageDraft` | `marketo.api.landingPages.approveLandingPageDraft` | `destructive` | Approve Landing Page Draft |
| `landingPages.cloneLandingPage` | `marketo.api.landingPages.cloneLandingPage` | `write` | Clone Landing Page |
| `landingPages.createLandingPage` | `marketo.api.landingPages.createLandingPage` | `write` | Create Landing Page |
| `landingPages.deleteLandingPage` | `marketo.api.landingPages.deleteLandingPage` | `destructive` | Delete Landing Page |
| `landingPages.discardLandingPageDraft` | `marketo.api.landingPages.discardLandingPageDraft` | `destructive` | Discard Landing Page Draft |
| `landingPages.getLandingPageById` | `marketo.api.landingPages.getLandingPageById` | `read` | Get Landing Page by Id |
| `landingPages.getLandingPageByName` | `marketo.api.landingPages.getLandingPageByName` | `read` | Get Landing Page by Name |
| `landingPages.getLandingPageFullContent` | `marketo.api.landingPages.getLandingPageFullContent` | `read` | Get Landing Page Full Content |
| `landingPages.getLandingPages` | `marketo.api.landingPages.getLandingPages` | `read` | Get Landing Pages |
| `landingPages.getLandingPageVariables` | `marketo.api.landingPages.getLandingPageVariables` | `read` | Get Landing Page Variables |
| `landingPages.unapproveLandingPage` | `marketo.api.landingPages.unapproveLandingPage` | `destructive` | Unapprove Landing Page |
| `landingPages.updateLandingPageMetadata` | `marketo.api.landingPages.updateLandingPageMetadata` | `write` | Update Landing Page Metadata |
| `landingPages.updateLandingPageVariable` | `marketo.api.landingPages.updateLandingPageVariable` | `write` | Update Landing Page Variable |
| `landingPageTemplates.approveLandingPageTemplateDraft` | `marketo.api.landingPageTemplates.approveLandingPageTemplateDraft` | `destructive` | Approve Landing Page Template Draft |
| `landingPageTemplates.cloneLandingPageTemplate` | `marketo.api.landingPageTemplates.cloneLandingPageTemplate` | `write` | Clone Landing Page Template |
| `landingPageTemplates.createLandingPageTemplate` | `marketo.api.landingPageTemplates.createLandingPageTemplate` | `write` | Create Landing Page Template |
| `landingPageTemplates.deleteLandingPageTemplate` | `marketo.api.landingPageTemplates.deleteLandingPageTemplate` | `destructive` | Delete Landing Page Template |
| `landingPageTemplates.discardLandingPageTemplateDraft` | `marketo.api.landingPageTemplates.discardLandingPageTemplateDraft` | `destructive` | Discard Landing Page Template Draft |
| `landingPageTemplates.getLandingPageTemplateById` | `marketo.api.landingPageTemplates.getLandingPageTemplateById` | `read` | Get Landing Page Template by Id |
| `landingPageTemplates.getLandingPageTemplateByName` | `marketo.api.landingPageTemplates.getLandingPageTemplateByName` | `read` | Get Landing Page Template by Name |
| `landingPageTemplates.getLandingPageTemplateContent` | `marketo.api.landingPageTemplates.getLandingPageTemplateContent` | `read` | Get Landing Page Template Content |
| `landingPageTemplates.getLandingPageTemplates` | `marketo.api.landingPageTemplates.getLandingPageTemplates` | `read` | Get Landing Page Templates |
| `landingPageTemplates.unapproveLandingPageTemplate` | `marketo.api.landingPageTemplates.unapproveLandingPageTemplate` | `destructive` | Unapprove Landing Page Template |
| `landingPageTemplates.updateLandingPageTemplateContent` | `marketo.api.landingPageTemplates.updateLandingPageTemplateContent` | `write` | Update Landing Page Template Content |
| `landingPageTemplates.updateLandingPageTemplateMetadata` | `marketo.api.landingPageTemplates.updateLandingPageTemplateMetadata` | `write` | Update Landing Page Template Metadata |
| `leads.associateLead` | `marketo.api.leads.associateLead` | `destructive` | Associate Lead |
| `leads.changeLeadProgramStatus` | `marketo.api.leads.changeLeadProgramStatus` | `destructive` | Change Lead Program Status |
| `leads.createLeadFields` | `marketo.api.leads.createLeadFields` | `write` | Create Lead Fields |
| `leads.deleteLeads` | `marketo.api.leads.deleteLeads` | `destructive` | Delete Leads |
| `leads.describeLead` | `marketo.api.leads.describeLead` | `read` | Describe Lead |
| `leads.describeLead2` | `marketo.api.leads.describeLead2` | `read` | Describe Lead2 |
| `leads.describeProgramMember` | `marketo.api.leads.describeProgramMember` | `read` | Describe Program Member |
| `leads.getLeadById` | `marketo.api.leads.getLeadById` | `read` | Get Lead by Id |
| `leads.getLeadFieldByName` | `marketo.api.leads.getLeadFieldByName` | `read` | Get Lead Field by Name |
| `leads.getLeadFields` | `marketo.api.leads.getLeadFields` | `read` | Get Lead Fields |
| `leads.getLeadPartitions` | `marketo.api.leads.getLeadPartitions` | `read` | Get Lead Partitions |
| `leads.getLeadsByFilterType` | `marketo.api.leads.getLeadsByFilterType` | `read` | Get Leads by Filter Type |
| `leads.getLeadsByProgramId` | `marketo.api.leads.getLeadsByProgramId` | `read` | Get Leads by Program Id |
| `leads.getListsByLeadId` | `marketo.api.leads.getListsByLeadId` | `read` | Get Lists by Lead Id |
| `leads.getProgramsByLeadId` | `marketo.api.leads.getProgramsByLeadId` | `read` | Get Programs by Lead Id |
| `leads.getSmartCampaignsByLeadId` | `marketo.api.leads.getSmartCampaignsByLeadId` | `read` | Get Smart Campaigns by Lead Id |
| `leads.mergeLeads` | `marketo.api.leads.mergeLeads` | `destructive` | Merge Leads |
| `leads.pushLeadToMarketo` | `marketo.api.leads.pushLeadToMarketo` | `destructive` | Push Lead to Marketo |
| `leads.submitForm` | `marketo.api.leads.submitForm` | `destructive` | Submit Form |
| `leads.syncLeads` | `marketo.api.leads.syncLeads` | `write` | Sync Leads |
| `leads.updateLeadField` | `marketo.api.leads.updateLeadField` | `write` | Update Lead Field |
| `leads.updateLeadPartition` | `marketo.api.leads.updateLeadPartition` | `write` | Update Lead Partition |
| `namedAccountLists.addNamedAccountListMembers` | `marketo.api.namedAccountLists.addNamedAccountListMembers` | `write` | Add Named Account List Members |
| `namedAccountLists.deleteNamedAccountLists` | `marketo.api.namedAccountLists.deleteNamedAccountLists` | `destructive` | Delete Named Account Lists |
| `namedAccountLists.getNamedAccountListMembers` | `marketo.api.namedAccountLists.getNamedAccountListMembers` | `read` | Get Named Account List Members |
| `namedAccountLists.getNamedAccountLists` | `marketo.api.namedAccountLists.getNamedAccountLists` | `read` | Get Named Account Lists |
| `namedAccountLists.removeNamedAccountListMembers` | `marketo.api.namedAccountLists.removeNamedAccountListMembers` | `destructive` | Remove Named Account List Members |
| `namedAccountLists.syncNamedAccountLists` | `marketo.api.namedAccountLists.syncNamedAccountLists` | `write` | Sync Named Account Lists |
| `namedAccounts.deleteNamedAccounts` | `marketo.api.namedAccounts.deleteNamedAccounts` | `destructive` | Delete NamedAccounts |
| `namedAccounts.describeNamedAccounts` | `marketo.api.namedAccounts.describeNamedAccounts` | `read` | Describe NamedAccounts |
| `namedAccounts.getNamedAccountFieldByName` | `marketo.api.namedAccounts.getNamedAccountFieldByName` | `read` | Get Named Account Field by Name |
| `namedAccounts.getNamedAccountFields` | `marketo.api.namedAccounts.getNamedAccountFields` | `read` | Get Named Account Fields |
| `namedAccounts.getNamedAccounts` | `marketo.api.namedAccounts.getNamedAccounts` | `read` | Get NamedAccounts |
| `namedAccounts.syncNamedAccounts` | `marketo.api.namedAccounts.syncNamedAccounts` | `write` | Sync NamedAccounts |
| `opportunities.deleteOpportunities` | `marketo.api.opportunities.deleteOpportunities` | `destructive` | Delete Opportunities |
| `opportunities.deleteOpportunityRoles` | `marketo.api.opportunities.deleteOpportunityRoles` | `destructive` | Delete Opportunity Roles |
| `opportunities.describeOpportunity` | `marketo.api.opportunities.describeOpportunity` | `read` | Describe Opportunity |
| `opportunities.describeOpportunityRole` | `marketo.api.opportunities.describeOpportunityRole` | `read` | Describe Opportunity Role |
| `opportunities.getOpportunities` | `marketo.api.opportunities.getOpportunities` | `read` | Get Opportunities |
| `opportunities.getOpportunityFieldByName` | `marketo.api.opportunities.getOpportunityFieldByName` | `read` | Get Opportunity Field by Name |
| `opportunities.getOpportunityFields` | `marketo.api.opportunities.getOpportunityFields` | `read` | Get Opportunity Fields |
| `opportunities.getOpportunityRoles` | `marketo.api.opportunities.getOpportunityRoles` | `read` | Get Opportunity Roles |
| `opportunities.syncOpportunities` | `marketo.api.opportunities.syncOpportunities` | `write` | Sync Opportunities |
| `opportunities.syncOpportunityRoles` | `marketo.api.opportunities.syncOpportunityRoles` | `write` | Sync Opportunity Roles |
| `programMembers.createProgramMemberFields` | `marketo.api.programMembers.createProgramMemberFields` | `write` | Create Program Member Fields |
| `programMembers.deleteProgramMembers` | `marketo.api.programMembers.deleteProgramMembers` | `destructive` | Delete Program Members |
| `programMembers.describeProgramMember` | `marketo.api.programMembers.describeProgramMember` | `read` | Describe Program Member |
| `programMembers.getProgramMemberFieldByName` | `marketo.api.programMembers.getProgramMemberFieldByName` | `read` | Get Program Member Field by Name |
| `programMembers.getProgramMemberFields` | `marketo.api.programMembers.getProgramMemberFields` | `read` | Get Program Member Fields |
| `programMembers.getProgramMembers` | `marketo.api.programMembers.getProgramMembers` | `read` | Get Program Members |
| `programMembers.syncProgramMemberData` | `marketo.api.programMembers.syncProgramMemberData` | `write` | Sync Program Member Data |
| `programMembers.syncProgramMemberStatus` | `marketo.api.programMembers.syncProgramMemberStatus` | `destructive` | Sync Program Member Status |
| `programMembers.updateProgramMemberField` | `marketo.api.programMembers.updateProgramMemberField` | `write` | Update Program Member Field |
| `programs.approveProgram` | `marketo.api.programs.approveProgram` | `destructive` | Approve Program |
| `programs.cloneProgram` | `marketo.api.programs.cloneProgram` | `write` | Clone Program |
| `programs.createProgram` | `marketo.api.programs.createProgram` | `write` | Create Program |
| `programs.deleteProgram` | `marketo.api.programs.deleteProgram` | `destructive` | Delete Program |
| `programs.getProgramById` | `marketo.api.programs.getProgramById` | `read` | Get Program by Id |
| `programs.getProgramByName` | `marketo.api.programs.getProgramByName` | `read` | Get Program by Name |
| `programs.getPrograms` | `marketo.api.programs.getPrograms` | `read` | Get Programs |
| `programs.getProgramsByTag` | `marketo.api.programs.getProgramsByTag` | `read` | Get Programs by Tag |
| `programs.getSmartListByProgramId` | `marketo.api.programs.getSmartListByProgramId` | `read` | Get Smart List by Program Id |
| `programs.unapproveProgram` | `marketo.api.programs.unapproveProgram` | `destructive` | Unapprove Program |
| `programs.updateProgramMetadata` | `marketo.api.programs.updateProgramMetadata` | `write` | Update Program Metadata |
| `salesPersons.deleteSalesPersons` | `marketo.api.salesPersons.deleteSalesPersons` | `destructive` | Delete SalesPersons |
| `salesPersons.describeSalesPersons` | `marketo.api.salesPersons.describeSalesPersons` | `read` | Describe SalesPersons |
| `salesPersons.getSalesPersons` | `marketo.api.salesPersons.getSalesPersons` | `read` | Get SalesPersons |
| `salesPersons.syncSalesPersons` | `marketo.api.salesPersons.syncSalesPersons` | `write` | Sync SalesPersons |
| `segments.getSegmentations` | `marketo.api.segments.getSegmentations` | `read` | Get Segmentations |
| `segments.getSegmentsForSegmentation` | `marketo.api.segments.getSegmentsForSegmentation` | `read` | Get Segments For Segmentation |
| `smartCampaigns.activateSmartCampaign` | `marketo.api.smartCampaigns.activateSmartCampaign` | `destructive` | Activate Smart Campaign |
| `smartCampaigns.addFlowStep` | `marketo.api.smartCampaigns.addFlowStep` | `write` | Add Flow Step |
| `smartCampaigns.addStepChoice` | `marketo.api.smartCampaigns.addStepChoice` | `write` | Add Step Choice |
| `smartCampaigns.cloneSmartCampaign` | `marketo.api.smartCampaigns.cloneSmartCampaign` | `destructive` | Clone Smart Campaign |
| `smartCampaigns.createSmartCampaign` | `marketo.api.smartCampaigns.createSmartCampaign` | `destructive` | Create Smart Campaign |
| `smartCampaigns.deactivateSmartCampaign` | `marketo.api.smartCampaigns.deactivateSmartCampaign` | `destructive` | Deactivate Smart Campaign |
| `smartCampaigns.deleteSmartCampaign` | `marketo.api.smartCampaigns.deleteSmartCampaign` | `destructive` | Delete Smart Campaign |
| `smartCampaigns.getAutoSuggestForSmartCampaign` | `marketo.api.smartCampaigns.getAutoSuggestForSmartCampaign` | `read` | Get Auto Suggest for Smart Campaign |
| `smartCampaigns.getSmartCampaignById` | `marketo.api.smartCampaigns.getSmartCampaignById` | `read` | Get Smart Campaign by Id |
| `smartCampaigns.getSmartCampaignByName` | `marketo.api.smartCampaigns.getSmartCampaignByName` | `read` | Get Smart Campaign by Name |
| `smartCampaigns.getSmartCampaignFlowSteps` | `marketo.api.smartCampaigns.getSmartCampaignFlowSteps` | `read` | Get Smart Campaign Flow Steps |
| `smartCampaigns.getSmartCampaignFlowStepTypes` | `marketo.api.smartCampaigns.getSmartCampaignFlowStepTypes` | `read` | Get Smart Campaign Flow Step Types |
| `smartCampaigns.getSmartCampaignRules` | `marketo.api.smartCampaigns.getSmartCampaignRules` | `read` | Get Smart Campaign Rules |
| `smartCampaigns.getSmartCampaigns` | `marketo.api.smartCampaigns.getSmartCampaigns` | `read` | Get Smart Campaigns |
| `smartCampaigns.getSmartCampaignUsedBy` | `marketo.api.smartCampaigns.getSmartCampaignUsedBy` | `read` | Get Smart Campaign Used By |
| `smartCampaigns.getSmartListBySmartCampaignId` | `marketo.api.smartCampaigns.getSmartListBySmartCampaignId` | `read` | Get Smart List by Smart Campaign Id |
| `smartCampaigns.removeFlowStep` | `marketo.api.smartCampaigns.removeFlowStep` | `destructive` | Remove Flow Step |
| `smartCampaigns.removeFlowStepChoice` | `marketo.api.smartCampaigns.removeFlowStepChoice` | `destructive` | Remove Flow Step Choice |
| `smartCampaigns.reorderFlowStepChoice` | `marketo.api.smartCampaigns.reorderFlowStepChoice` | `write` | Reorder Flow Step Choice |
| `smartCampaigns.updateFlowStepChoice` | `marketo.api.smartCampaigns.updateFlowStepChoice` | `write` | Update Flow Step Choice |
| `smartCampaigns.updateSmartCampaign` | `marketo.api.smartCampaigns.updateSmartCampaign` | `destructive` | Update Smart Campaign |
| `smartLists.addRule` | `marketo.api.smartLists.addRule` | `write` | Add Rule |
| `smartLists.cloneSmartList` | `marketo.api.smartLists.cloneSmartList` | `write` | Clone Smart List |
| `smartLists.createSmartList` | `marketo.api.smartLists.createSmartList` | `write` | Create Smart List |
| `smartLists.deleteAllRules` | `marketo.api.smartLists.deleteAllRules` | `destructive` | Delete All Rules |
| `smartLists.deleteRule` | `marketo.api.smartLists.deleteRule` | `destructive` | Delete Rule |
| `smartLists.deleteSmartList` | `marketo.api.smartLists.deleteSmartList` | `destructive` | Delete Smart List |
| `smartLists.getAutoSuggestForSmartList` | `marketo.api.smartLists.getAutoSuggestForSmartList` | `read` | Get Auto Suggest for Smart List |
| `smartLists.getSmartListById` | `marketo.api.smartLists.getSmartListById` | `read` | Get Smart List by Id |
| `smartLists.getSmartListByName` | `marketo.api.smartLists.getSmartListByName` | `read` | Get Smart List by Name |
| `smartLists.getSmartListRules` | `marketo.api.smartLists.getSmartListRules` | `read` | Get Smart List Rules |
| `smartLists.getSmartLists` | `marketo.api.smartLists.getSmartLists` | `read` | Get Smart Lists |
| `smartLists.removeRuleConstraint` | `marketo.api.smartLists.removeRuleConstraint` | `destructive` | Remove Rule Constraint |
| `smartLists.reorderRules` | `marketo.api.smartLists.reorderRules` | `write` | Reorder Rules |
| `smartLists.updateFilterLogic` | `marketo.api.smartLists.updateFilterLogic` | `write` | Update Filter Logic |
| `smartLists.updateRule` | `marketo.api.smartLists.updateRule` | `write` | Update Rule |
| `snippets.approveSnippetDraft` | `marketo.api.snippets.approveSnippetDraft` | `destructive` | Approve Snippet Draft |
| `snippets.cloneSnippet` | `marketo.api.snippets.cloneSnippet` | `write` | Clone Snippet |
| `snippets.createSnippet` | `marketo.api.snippets.createSnippet` | `write` | Create Snippet |
| `snippets.deleteSnippet` | `marketo.api.snippets.deleteSnippet` | `destructive` | Delete Snippet |
| `snippets.discardSnippetDraft` | `marketo.api.snippets.discardSnippetDraft` | `destructive` | Discard Snippet Draft |
| `snippets.getDynamicContent` | `marketo.api.snippets.getDynamicContent` | `read` | Get Dynamic Content |
| `snippets.getSnippetById` | `marketo.api.snippets.getSnippetById` | `read` | Get Snippet by Id |
| `snippets.getSnippetContent` | `marketo.api.snippets.getSnippetContent` | `read` | Get Snippet Content |
| `snippets.getSnippets` | `marketo.api.snippets.getSnippets` | `read` | Get Snippets |
| `snippets.unapproveSnippet` | `marketo.api.snippets.unapproveSnippet` | `destructive` | Unapprove Snippet |
| `snippets.updateSnippetContent` | `marketo.api.snippets.updateSnippetContent` | `write` | Update Snippet Content |
| `snippets.updateSnippetDynamicContent` | `marketo.api.snippets.updateSnippetDynamicContent` | `write` | Update Snippet Dynamic Content |
| `snippets.updateSnippetMetadata` | `marketo.api.snippets.updateSnippetMetadata` | `write` | Update Snippet Metadata |
| `staticLists.addToList` | `marketo.api.staticLists.addToList` | `destructive` | Add to List |
| `staticLists.createStaticList` | `marketo.api.staticLists.createStaticList` | `write` | Create Static List |
| `staticLists.deleteStaticList` | `marketo.api.staticLists.deleteStaticList` | `destructive` | Delete Static List |
| `staticLists.getLeadsByListId` | `marketo.api.staticLists.getLeadsByListId` | `read` | Get Leads By List Id |
| `staticLists.getLeadsByListIdGet` | `marketo.api.staticLists.getLeadsByListIdGet` | `read` | Get Leads By List Id |
| `staticLists.getListById` | `marketo.api.staticLists.getListById` | `read` | Get List by Id |
| `staticLists.getLists` | `marketo.api.staticLists.getLists` | `read` | Get Lists |
| `staticLists.getStaticListById` | `marketo.api.staticLists.getStaticListById` | `read` | Get Static List by Id |
| `staticLists.getStaticListByName` | `marketo.api.staticLists.getStaticListByName` | `read` | Get Static List by Name |
| `staticLists.getStaticLists` | `marketo.api.staticLists.getStaticLists` | `read` | Get Static Lists |
| `staticLists.memberOfList` | `marketo.api.staticLists.memberOfList` | `read` | Member of List |
| `staticLists.removeFromList` | `marketo.api.staticLists.removeFromList` | `destructive` | Remove from List |
| `staticLists.updateStaticListMetadata` | `marketo.api.staticLists.updateStaticListMetadata` | `write` | Update Static List Metadata |
| `tags.getTagByName` | `marketo.api.tags.getTagByName` | `read` | Get Tag By Name |
| `tags.getTagTypes` | `marketo.api.tags.getTagTypes` | `read` | Get Tag Types |
| `tokens.createToken` | `marketo.api.tokens.createToken` | `write` | Create Token |
| `tokens.deleteTokenByName` | `marketo.api.tokens.deleteTokenByName` | `destructive` | Delete Token by Name |
| `tokens.getTokensByFolderId` | `marketo.api.tokens.getTokensByFolderId` | `read` | Get Tokens by Folder Id |
| `usage.getDailyErrors` | `marketo.api.usage.getDailyErrors` | `read` | Get Daily Errors |
| `usage.getDailyUsage` | `marketo.api.usage.getDailyUsage` | `read` | Get Daily Usage |
| `usage.getWeeklyErrors` | `marketo.api.usage.getWeeklyErrors` | `read` | Get Weekly Errors |
| `usage.getWeeklyUsage` | `marketo.api.usage.getWeeklyUsage` | `read` | Get Weekly Usage |
| `userManagement.addRoles` | `marketo.api.userManagement.addRoles` | `destructive` | Add Roles |
| `userManagement.deleteInvitedUser` | `marketo.api.userManagement.deleteInvitedUser` | `destructive` | Delete Invited User |
| `userManagement.deleteRoles` | `marketo.api.userManagement.deleteRoles` | `destructive` | Delete Roles |
| `userManagement.deleteUser` | `marketo.api.userManagement.deleteUser` | `destructive` | Delete User |
| `userManagement.getInvitedUserById` | `marketo.api.userManagement.getInvitedUserById` | `read` | Get Invited User by Id |
| `userManagement.getRoles` | `marketo.api.userManagement.getRoles` | `read` | Get Roles |
| `userManagement.getRolesAndWorkspacesById` | `marketo.api.userManagement.getRolesAndWorkspacesById` | `read` | Get Roles and Workspaces by Id |
| `userManagement.getUserById` | `marketo.api.userManagement.getUserById` | `read` | Get User by Id |
| `userManagement.getUsers` | `marketo.api.userManagement.getUsers` | `read` | Get Users |
| `userManagement.getWorkspaces` | `marketo.api.userManagement.getWorkspaces` | `read` | Get Workspaces |
| `userManagement.inviteUser` | `marketo.api.userManagement.inviteUser` | `destructive` | Invite User |
| `userManagement.updateUserAttributes` | `marketo.api.userManagement.updateUserAttributes` | `write` | Update User Attributes |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/marketo

## License

Apache-2.0
