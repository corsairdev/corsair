# @corsair-dev/crelate

Work a recruiting desk in Crelate: contacts, companies, jobs, candidates and their stages, applications, placements, activities, notes and tasks, forms, files and invoices.

## Install

```bash
pnpm add @corsair-dev/crelate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `academicHonors.create` | `crelate.api.academicHonors.create` | `write` | Create an academic honor. |
| `academicHonors.list` | `crelate.api.academicHonors.list` | `read` | List academic honors. |
| `account.get` | `crelate.api.account.get` | `read` | Get the person this API key belongs to. |
| `account.getOrganization` | `crelate.api.account.getOrganization` | `read` | Get the organization of this API key. |
| `accreditations.create` | `crelate.api.accreditations.create` | `write` | Create a degree. |
| `accreditations.list` | `crelate.api.accreditations.list` | `read` | List degrees and other accreditations. |
| `accreditingInstitutions.create` | `crelate.api.accreditingInstitutions.create` | `write` | Create a school. |
| `accreditingInstitutions.list` | `crelate.api.accreditingInstitutions.list` | `read` | List schools and other institutions. |
| `activities.create` | `crelate.api.activities.create` | `write` | Record an activity on a contact, company or job. VerbId is its type, from activityTypes.list. |
| `activities.delete` | `crelate.api.activities.delete` | `destructive` | Delete an activity for good. |
| `activities.get` | `crelate.api.activities.get` | `read` | Get one activity. |
| `activities.getFields` | `crelate.api.activities.getFields` | `read` | Get the fields of activities, such as calls, meetings and emails: which ones are required in this account, custom fields, statuses and picklist values. |
| `activities.list` | `crelate.api.activities.list` | `read` | List activities, such as calls, meetings and emails. |
| `activities.update` | `crelate.api.activities.update` | `write` | Change an activity. Only what you send changes. |
| `activityTypes.list` | `crelate.api.activityTypes.list` | `read` | List activity types. |
| `applications.approve` | `crelate.api.applications.approve` | `destructive` | Approve an application. The applicant becomes a contact in the pipeline of the job. With MatchedContactId the application is merged into that contact. If the stage has an automatic email, such as a rejection, Crelate sends it at once, with no chance to edit it. The account's automations may message people. |
| `applications.block` | `crelate.api.applications.block` | `destructive` | Block an applicant. They are no longer shown. The API reference says that Crelate discards any future application from them; its help pages say that those go to Manage Blocked. With MatchedContactId the application is merged into that contact. |
| `applications.findMatches` | `crelate.api.applications.findMatches` | `read` | Find contacts that may be the same person as an applicant. |
| `applications.get` | `crelate.api.applications.get` | `read` | Get one application. |
| `applications.getFields` | `crelate.api.applications.getFields` | `read` | Get the fields of job applications: which ones are required in this account, custom fields, statuses and picklist values. |
| `applications.list` | `crelate.api.applications.list` | `read` | List job applications. |
| `applications.reject` | `crelate.api.applications.reject` | `destructive` | Reject an application. With MatchedContactId the application is merged into that contact. Some accounts require a reason, from passReasons.list. If the stage has an automatic email, such as a rejection, Crelate sends it at once, with no chance to edit it. The account's automations may message people. |
| `artifacts.delete` | `crelate.api.artifacts.delete` | `destructive` | Delete a file or document for good. |
| `artifacts.download` | `crelate.api.artifacts.download` | `read` | Download a file. |
| `artifacts.get` | `crelate.api.artifacts.get` | `read` | Get one file or document. |
| `artifacts.list` | `crelate.api.artifacts.list` | `read` | List files and documents. |
| `artifacts.upload` | `crelate.api.artifacts.upload` | `write` | Add a file to a record. Give the record with target_entity_name, such as Contacts, and target_record_id. |
| `artifacts.uploadPrimary` | `crelate.api.artifacts.uploadPrimary` | `destructive` | Add a file as the main document of a record, such as the resume of a contact. It takes the place of the one before. Give the record with target_entity_name, such as Contacts, and target_record_id. |
| `artifacts.uploadPrimaryImage` | `crelate.api.artifacts.uploadPrimaryImage` | `destructive` | Set the picture of a record. It takes the place of the one before. Give the record with target_entity_name, such as Contacts, and target_record_id. |
| `artifactTypes.list` | `crelate.api.artifactTypes.list` | `read` | List document types. |
| `billableItems.list` | `crelate.api.billableItems.list` | `read` | List billable items. |
| `companies.create` | `crelate.api.companies.create` | `write` | Create a company. Read companies.getFields first for the fields this account requires. A duplicate can be refused. The account's automations may message people. |
| `companies.createMany` | `crelate.api.companies.createMany` | `write` | Create up to 50 companies. All are created or none. The account's automations may message people. |
| `companies.delete` | `crelate.api.companies.delete` | `destructive` | Delete a company for good. |
| `companies.deleteMany` | `crelate.api.companies.deleteMany` | `destructive` | Delete up to 50 companies for good. All are deleted or none. |
| `companies.get` | `crelate.api.companies.get` | `read` | Get one company. |
| `companies.getFields` | `crelate.api.companies.getFields` | `read` | Get the fields of companies: which ones are required in this account, custom fields, statuses and picklist values. |
| `companies.list` | `crelate.api.companies.list` | `read` | List companies. |
| `companies.listContacts` | `crelate.api.companies.listContacts` | `read` | List the contacts of a company. |
| `companies.listInList` | `crelate.api.companies.listInList` | `read` | List the companies of a static list. Get its id from lists.list. |
| `companies.replaceTags` | `crelate.api.companies.replaceTags` | `destructive` | Set all tags of a company. Every tag you leave out is removed, those in other categories too. Read the company with fields Tags first. |
| `companies.search` | `crelate.api.companies.search` | `read` | Search companies by any text. |
| `companies.setStatus` | `crelate.api.companies.setStatus` | `write` | Set the record status of a company, such as Active or Do Not Use. Give newStatus or newStatusName, from companies.getFields. The account's automations may message people. |
| `companies.setStatusMany` | `crelate.api.companies.setStatusMany` | `destructive` | Set the record status of several companies at once. The account's automations may message people. |
| `companies.update` | `crelate.api.companies.update` | `write` | Change a company. Only what you send changes. Emails, phone numbers and websites you send are merged with what is there. For tags use companies.replaceTags. The account's automations may message people. |
| `companies.updateMany` | `crelate.api.companies.updateMany` | `destructive` | Change up to 50 companies, each by its Id. All are changed or none. The account's automations may message people. |
| `companySources.list` | `crelate.api.companySources.list` | `read` | List company sources. |
| `contacts.create` | `crelate.api.contacts.create` | `write` | Create a contact. Read contacts.getFields first for the fields this account requires. A duplicate can be refused. The account's automations may message people. |
| `contacts.createMany` | `crelate.api.contacts.createMany` | `write` | Create up to 50 contacts. All are created or none. The account's automations may message people. |
| `contacts.delete` | `crelate.api.contacts.delete` | `destructive` | Delete a contact for good. |
| `contacts.deleteMany` | `crelate.api.contacts.deleteMany` | `destructive` | Delete up to 50 contacts for good. All are deleted or none. |
| `contacts.get` | `crelate.api.contacts.get` | `read` | Get one contact. |
| `contacts.getFields` | `crelate.api.contacts.getFields` | `read` | Get the fields of contacts, which are candidates, clients and leads: which ones are required in this account, custom fields, statuses and picklist values. |
| `contacts.list` | `crelate.api.contacts.list` | `read` | List contacts, which are candidates, clients and leads. |
| `contacts.listInList` | `crelate.api.contacts.listInList` | `read` | List the contacts of a static list. Get its id from lists.list. |
| `contacts.listStageHistory` | `crelate.api.contacts.listStageHistory` | `read` | List when contacts moved from stage to stage on jobs. |
| `contacts.replaceTags` | `crelate.api.contacts.replaceTags` | `destructive` | Set all tags of a contact. Every tag you leave out is removed, those in other categories too. Read the contact with fields Tags first. |
| `contacts.search` | `crelate.api.contacts.search` | `read` | Search contacts by any text. |
| `contacts.setStatus` | `crelate.api.contacts.setStatus` | `write` | Set the record status of a contact, such as Active or Do Not Use. Give newStatus or newStatusName, from contacts.getFields. The account's automations may message people. |
| `contacts.setStatusMany` | `crelate.api.contacts.setStatusMany` | `destructive` | Set the record status of several contacts at once. The account's automations may message people. |
| `contacts.update` | `crelate.api.contacts.update` | `write` | Change a contact. Only what you send changes. Emails, phone numbers and websites you send are merged with what is there. For tags use contacts.replaceTags. The account's automations may message people. |
| `contacts.updateMany` | `crelate.api.contacts.updateMany` | `destructive` | Change up to 50 contacts, each by its Id. All are changed or none. The account's automations may message people. |
| `contactSources.create` | `crelate.api.contactSources.create` | `write` | Create a contact source. |
| `contactSources.delete` | `crelate.api.contactSources.delete` | `destructive` | Delete a contact source for good. |
| `contactSources.get` | `crelate.api.contactSources.get` | `read` | Get one contact source. |
| `contactSources.list` | `crelate.api.contactSources.list` | `read` | List contact sources. |
| `contactSources.update` | `crelate.api.contactSources.update` | `write` | Change a contact source. Only what you send changes. |
| `countries.list` | `crelate.api.countries.list` | `read` | List countries. |
| `emails.create` | `crelate.api.emails.create` | `write` | Record an email in the history of a contact. Crelate files it as received or sent, by whether From or To is an address of the contact. Do not use it to write to someone. |
| `emails.get` | `crelate.api.emails.get` | `read` | Get one email. |
| `emails.list` | `crelate.api.emails.list` | `read` | List recorded emails. |
| `expenseTypes.list` | `crelate.api.expenseTypes.list` | `read` | List expense types. |
| `formRequests.get` | `crelate.api.formRequests.get` | `read` | Get a form request with its state. |
| `formRequests.resend` | `crelate.api.formRequests.resend` | `destructive` | Email the contact again, with a new link. |
| `formRequests.revoke` | `crelate.api.formRequests.revoke` | `destructive` | Revoke a form request. The contact can no longer complete it. |
| `formRequests.send` | `crelate.api.formRequests.send` | `destructive` | Email a contact a link to fill in a form or upload a document. Give activityFormId or artifactTypeId, not both. |
| `forms.getTemplateLayout` | `crelate.api.forms.getTemplateLayout` | `read` | Get the questions of a form. |
| `forms.list` | `crelate.api.forms.list` | `read` | List forms. |
| `forms.listResponses` | `crelate.api.forms.listResponses` | `read` | Get the answers of a completed form. |
| `forms.listTemplates` | `crelate.api.forms.listTemplates` | `read` | List the forms and documents that can be requested from a contact. |
| `invoices.get` | `crelate.api.invoices.get` | `read` | Get one invoice. |
| `invoices.list` | `crelate.api.invoices.list` | `read` | List invoices. |
| `jobs.addCandidate` | `crelate.api.jobs.addCandidate` | `destructive` | Add a contact to the pipeline of a job. Give statusId or statusName, from workflowStatuses.list. If the stage has an automatic email, such as a rejection, Crelate sends it at once, with no chance to edit it. The account's automations may message people. |
| `jobs.addCandidates` | `crelate.api.jobs.addCandidates` | `destructive` | Add up to 50 contacts to the pipeline of a job. Give statusId or statusName, from workflowStatuses.list. If the stage has an automatic email, such as a rejection, Crelate sends it at once, with no chance to edit it. Every one of them gets it. The account's automations may message people. |
| `jobs.create` | `crelate.api.jobs.create` | `write` | Create a job. Read jobs.getFields first for the fields this account requires. A duplicate can be refused. The account's automations may message people. |
| `jobs.createApplyLink` | `crelate.api.jobs.createApplyLink` | `destructive` | Create an apply link for one contact. Whoever opens it sees the name, email and phone of the contact filled in. The job has to be on the portal. |
| `jobs.createMany` | `crelate.api.jobs.createMany` | `write` | Create up to 50 jobs. All are created or none. The account's automations may message people. |
| `jobs.delete` | `crelate.api.jobs.delete` | `destructive` | Delete a job for good. |
| `jobs.deleteMany` | `crelate.api.jobs.deleteMany` | `destructive` | Delete up to 50 jobs for good. All are deleted or none. |
| `jobs.get` | `crelate.api.jobs.get` | `read` | Get one job. |
| `jobs.getFields` | `crelate.api.jobs.getFields` | `read` | Get the fields of jobs and sales opportunities: which ones are required in this account, custom fields, statuses and picklist values. |
| `jobs.list` | `crelate.api.jobs.list` | `read` | List jobs and sales opportunities. |
| `jobs.listCandidateHistory` | `crelate.api.jobs.listCandidateHistory` | `read` | List when the candidates of a job moved from stage to stage. |
| `jobs.listInList` | `crelate.api.jobs.listInList` | `read` | List the jobs of a static list. Get its id from lists.list. |
| `jobs.listStageHistory` | `crelate.api.jobs.listStageHistory` | `read` | List when jobs moved from stage to stage. |
| `jobs.moveCandidate` | `crelate.api.jobs.moveCandidate` | `destructive` | Move a contact to another stage of a job. Give statusId or statusName, from workflowStatuses.list. If the stage has an automatic email, such as a rejection, Crelate sends it at once, with no chance to edit it. The rules of a stage are not checked here. The account's automations may message people. |
| `jobs.removeCandidate` | `crelate.api.jobs.removeCandidate` | `destructive` | Take a contact out of the pipeline of a job. |
| `jobs.removePosting` | `crelate.api.jobs.removePosting` | `destructive` | Take a job off the public job portal and the free job boards it is on. The job itself stays. |
| `jobs.replaceTags` | `crelate.api.jobs.replaceTags` | `destructive` | Set all tags of a job. Every tag you leave out is removed, those in other categories too. Read the job with fields Tags first. |
| `jobs.search` | `crelate.api.jobs.search` | `read` | Search jobs by any text. |
| `jobs.searchPostings` | `crelate.api.jobs.searchPostings` | `read` | Search the jobs on the job portal. |
| `jobs.update` | `crelate.api.jobs.update` | `write` | Change a job. Only what you send changes. For tags use jobs.replaceTags. The account's automations may message people. |
| `jobs.updateMany` | `crelate.api.jobs.updateMany` | `destructive` | Change up to 50 jobs, each by its Id. All are changed or none. The account's automations may message people. |
| `jobs.updatePosting` | `crelate.api.jobs.updatePosting` | `destructive` | Change what the public job portal shows for a job. PortalVisibility decides whether the job is public. |
| `jobTitles.list` | `crelate.api.jobTitles.list` | `read` | List job titles. |
| `jobTypes.list` | `crelate.api.jobTypes.list` | `read` | List job types. |
| `ledgers.list` | `crelate.api.ledgers.list` | `read` | List ledger entries. |
| `ledgers.listAccounts` | `crelate.api.ledgers.listAccounts` | `read` | List ledger accounts. |
| `lists.list` | `crelate.api.lists.list` | `read` | List the static lists people made. contacts.listInList, companies.listInList and jobs.listInList read one. |
| `losses.get` | `crelate.api.losses.get` | `read` | Get one loss. |
| `losses.list` | `crelate.api.losses.list` | `read` | List lost jobs with the reason. |
| `lossReasons.list` | `crelate.api.lossReasons.list` | `read` | List reasons for losing a job. |
| `notes.create` | `crelate.api.notes.create` | `write` | Create a note. |
| `notes.delete` | `crelate.api.notes.delete` | `destructive` | Delete a note for good. |
| `notes.get` | `crelate.api.notes.get` | `read` | Get one note. |
| `notes.list` | `crelate.api.notes.list` | `read` | List notes. |
| `notes.update` | `crelate.api.notes.update` | `write` | Change a note. Only what you send changes. |
| `opportunityTypes.list` | `crelate.api.opportunityTypes.list` | `read` | List opportunity types. |
| `passReasons.list` | `crelate.api.passReasons.list` | `read` | List reasons for passing on a candidate. |
| `payments.list` | `crelate.api.payments.list` | `read` | List payments. |
| `payments.recognize` | `crelate.api.payments.recognize` | `destructive` | Record a payment for one or more invoices. It changes their balance and status. |
| `payments.recognizeZeroAmount` | `crelate.api.payments.recognizeZeroAmount` | `destructive` | Balance exactly two invoices whose amounts add up to zero, such as 25 and -25. |
| `picklistItems.create` | `crelate.api.picklistItems.create` | `write` | Create a picklist item. |
| `picklistItems.delete` | `crelate.api.picklistItems.delete` | `destructive` | Delete a picklist item for good. |
| `picklistItems.list` | `crelate.api.picklistItems.list` | `read` | List the items of custom picklists. |
| `picklistItems.update` | `crelate.api.picklistItems.update` | `write` | Change a picklist item. Only what you send changes. |
| `picklists.list` | `crelate.api.picklists.list` | `read` | List custom picklists. |
| `placements.get` | `crelate.api.placements.get` | `read` | Get one placement. |
| `placements.getFields` | `crelate.api.placements.getFields` | `read` | Get the fields of placements, which are candidates who got a job: which ones are required in this account, custom fields, statuses and picklist values. |
| `placements.list` | `crelate.api.placements.list` | `read` | List placements, which are candidates who got a job. |
| `placements.setStatus` | `crelate.api.placements.setStatus` | `write` | Set the record status of a placement, such as Active or Do Not Use. Give newStatus or newStatusName, from placements.getFields. The account's automations may message people. |
| `placements.setStatusMany` | `crelate.api.placements.setStatusMany` | `destructive` | Set the record status of several placements at once. The account's automations may message people. |
| `relationships.list` | `crelate.api.relationships.list` | `read` | List how a record is linked to others, such as an assistant of a contact. |
| `savedSearches.list` | `crelate.api.savedSearches.list` | `read` | List saved searches. |
| `tagCategories.create` | `crelate.api.tagCategories.create` | `write` | Create a tag category. |
| `tagCategories.get` | `crelate.api.tagCategories.get` | `read` | Get one tag category. |
| `tagCategories.list` | `crelate.api.tagCategories.list` | `read` | List tag categories. |
| `tags.create` | `crelate.api.tags.create` | `write` | Create a tag. |
| `tags.get` | `crelate.api.tags.get` | `read` | Get one tag. |
| `tags.list` | `crelate.api.tags.list` | `read` | List tags. |
| `tags.update` | `crelate.api.tags.update` | `write` | Rename a tag, for every record that has it. |
| `tasks.create` | `crelate.api.tasks.create` | `write` | Create a task. |
| `tasks.delete` | `crelate.api.tasks.delete` | `destructive` | Delete a task for good. |
| `tasks.get` | `crelate.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `crelate.api.tasks.list` | `read` | List tasks. |
| `tasks.update` | `crelate.api.tasks.update` | `write` | Change a task. Only what you send changes. |
| `teams.list` | `crelate.api.teams.list` | `read` | List the teams of the account. |
| `timeTypes.list` | `crelate.api.timeTypes.list` | `read` | List time types. |
| `users.get` | `crelate.api.users.get` | `read` | Get one user. |
| `users.list` | `crelate.api.users.list` | `read` | List the users of the account. |
| `webhooks.create` | `crelate.api.webhooks.create` | `destructive` | Send events of the account to an address. Crelate does not sign them. The combinations are in webhooks.listDefinitions. It needs the Business Plus plan. |
| `webhooks.delete` | `crelate.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `crelate.api.webhooks.get` | `read` | Get one webhook. Its address is shown only as far as its host. |
| `webhooks.list` | `crelate.api.webhooks.list` | `read` | List the addresses that get events, each only as far as its host. |
| `webhooks.listDefinitions` | `crelate.api.webhooks.listDefinitions` | `read` | List the kinds of events a webhook can be made for. |
| `workflowStatuses.get` | `crelate.api.workflowStatuses.get` | `read` | Get one workflow stage. |
| `workflowStatuses.getBusinessDevelopmentRules` | `crelate.api.workflowStatuses.getBusinessDevelopmentRules` | `read` | Get what a stage of the business development workflow asks for before someone can enter it. |
| `workflowStatuses.getEmploymentSearchRules` | `crelate.api.workflowStatuses.getEmploymentSearchRules` | `read` | Get what a stage of the employment search workflow asks for before someone can enter it. |
| `workflowStatuses.getRecruitingRules` | `crelate.api.workflowStatuses.getRecruitingRules` | `read` | Get what a stage of the recruiting workflow asks for before someone can enter it. |
| `workflowStatuses.getSalesRules` | `crelate.api.workflowStatuses.getSalesRules` | `read` | Get what a stage of the sales workflow asks for before someone can enter it. |
| `workflowStatuses.list` | `crelate.api.workflowStatuses.list` | `read` | List the stages of workflows. |
| `worksites.create` | `crelate.api.worksites.create` | `write` | Create a work site. |
| `worksites.get` | `crelate.api.worksites.get` | `read` | Get one work site. |
| `worksites.list` | `crelate.api.worksites.list` | `read` | List work sites. |
| `worksites.update` | `crelate.api.worksites.update` | `write` | Change a work site. Only what you send changes. |

## Auth

In Crelate, open Manage Your Profile and Preferences and copy your API key. An administrator has to allow API access for people who are not administrators. The key does what you may do, and changes show under your name. The API comes with the Business plan.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crelate

## License

Apache-2.0
