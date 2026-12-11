# @corsair-dev/jobadder

Manage recruiting jobs, candidates, applications, placements, companies and contacts in JobAdder.

## Install

```bash
pnpm add @corsair-dev/jobadder
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.activities.create` | `jobadder.api.applications.activities.create` | `write` | Add a job application activity for the supplied applicationId. |
| `applications.activities.get` | `jobadder.api.applications.activities.get` | `read` | Get job application activities. List of job application activities. |
| `applications.activities.list` | `jobadder.api.applications.activities.list` | `read` | Get a job application activity. Requested job application activity. |
| `applications.activities.listJobApplicationActivity` | `jobadder.api.applications.activities.listJobApplicationActivity` | `read` | Find job application activities. List of job application activities matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `applications.activitysettings.get` | `jobadder.api.applications.activitysettings.get` | `read` | Get job application activity settings with details. Job application activity settings. |
| `applications.activitysettings.list` | `jobadder.api.applications.activitysettings.list` | `read` | Get all job application activity settings definitions. List of job application activity settings definitions. |
| `applications.attachments.create` | `jobadder.api.applications.attachments.create` | `write` | Add a single attachment for the supplied attach. |
| `applications.attachments.download` | `jobadder.api.applications.attachments.download` | `read` | Get a job application attachment.<br />Setting the Accept header will attempt a file conversion. |
| `applications.attachments.list` | `jobadder.api.applications.attachments.list` | `read` | Find attachments. List of job application attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `applications.attachments.update` | `jobadder.api.applications.attachments.update` | `write` | Update attachment details for the supplied attach. |
| `applications.deleted.get` | `jobadder.api.applications.deleted.get` | `read` | Provides a list of job applications recently (last 14 days) deleted from JobAdder, allowing the management of referenced data for local privacy law compliance (e.g. GDPR). |
| `applications.fields.getCustom` | `jobadder.api.applications.fields.getCustom` | `read` | Get a custom field. Requested job application custom field definition. |
| `applications.fields.listCustom` | `jobadder.api.applications.fields.listCustom` | `read` | Get all custom fields. List of job application custom field definitions. |
| `applications.fields.update` | `jobadder.api.applications.fields.update` | `write` | Modify custom field list values. Updated job application custom field definition. |
| `applications.get` | `jobadder.api.applications.get` | `read` | Get a job application. Requested job application details. |
| `applications.interviews.createExternal` | `jobadder.api.applications.interviews.createExternal` | `destructive` | Create an external interview for the supplied applicationId. |
| `applications.interviews.createInternal` | `jobadder.api.applications.interviews.createInternal` | `destructive` | Create an internal interview for the supplied applicationId. |
| `applications.interviews.list` | `jobadder.api.applications.interviews.list` | `read` | Get all Interviews. List of Interviews for the specified job application. Set Offset and Limit to request subsequent pages. |
| `applications.interviews.updateExternal` | `jobadder.api.applications.interviews.updateExternal` | `destructive` | Update an external interview for the supplied interviewId. |
| `applications.interviews.updateInternal` | `jobadder.api.applications.interviews.updateInternal` | `destructive` | Update an internal interview for the supplied interviewId. |
| `applications.list` | `jobadder.api.applications.list` | `read` | Find job applications. List of job applications matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `applications.notes.create` | `jobadder.api.applications.notes.create` | `write` | Add a note for the supplied applicationId. |
| `applications.notes.list` | `jobadder.api.applications.notes.list` | `read` | Get job application notes. List of notes for the specified job application. Set Offset and Limit to request subsequent pages. |
| `applications.review.create` | `jobadder.api.applications.review.create` | `destructive` | Submit a job application for review for the supplied applicationId. |
| `applications.review.update` | `jobadder.api.applications.review.update` | `write` | Mark a job application as viewed by the hiring manager for the supplied applicationId. |
| `applications.review.updateAccept` | `jobadder.api.applications.review.updateAccept` | `write` | Accept a job application for the supplied applicationId. |
| `applications.review.updateReject` | `jobadder.api.applications.review.updateReject` | `write` | Reject a job application for the supplied applicationId. |
| `applications.status.get` | `jobadder.api.applications.status.get` | `read` | Get a status definition. Requested job application status definition. |
| `applications.status.list` | `jobadder.api.applications.status.list` | `read` | Get all status definitions. List of job application status definitions. |
| `applications.status.update` | `jobadder.api.applications.status.update` | `destructive` | Change the job application status and add an optional note. |
| `applications.update` | `jobadder.api.applications.update` | `write` | Update job application status and custom fields. |
| `applications.userTasks.create` | `jobadder.api.applications.userTasks.create` | `write` | Add an application user task for the supplied applicationId. |
| `applications.userTasks.get` | `jobadder.api.applications.userTasks.get` | `read` | Get an application user task. Requested application user task. |
| `applications.userTasks.update` | `jobadder.api.applications.userTasks.update` | `write` | Update an application user task. Application user task was successfully updated. |
| `applications.videos.create` | `jobadder.api.applications.videos.create` | `write` | Add a video for the supplied videoType. |
| `applications.videos.get` | `jobadder.api.applications.videos.get` | `read` | Get a recent video. Requested job application video. |
| `applications.videos.list` | `jobadder.api.applications.videos.list` | `read` | Get all videos. List of job application videos. |
| `applications.workflow.list` | `jobadder.api.applications.workflow.list` | `read` | Get the job application workflow. Job application workflow. |
| `applications.workflows.get` | `jobadder.api.applications.workflows.get` | `read` | Get the job application workflows. Job application workflows. Set Offset and Limit to request subsequent pages. |
| `candidates.activities.create` | `jobadder.api.candidates.activities.create` | `write` | Add a candidate activity for the supplied candidateId. |
| `candidates.activities.get` | `jobadder.api.candidates.activities.get` | `read` | Get candidate activities. List of candidate activities. |
| `candidates.activities.list` | `jobadder.api.candidates.activities.list` | `read` | Get a candidate activity. Requested candidate activity. |
| `candidates.activities.listCandidateActivities` | `jobadder.api.candidates.activities.listCandidateActivities` | `read` | Find candidate activities. List of candidate activities matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `candidates.activitysettings.get` | `jobadder.api.candidates.activitysettings.get` | `read` | Get candidate activity settings with details. Candidate activity settings. |
| `candidates.activitysettings.list` | `jobadder.api.candidates.activitysettings.list` | `read` | Get all candidate activity settings definitions. List of candidate activity settings definitions. |
| `candidates.applications.createMany` | `jobadder.api.candidates.applications.createMany` | `write` | Add jobs to a candidate for the supplied candidateId. |
| `candidates.applications.list` | `jobadder.api.candidates.applications.list` | `read` | This will include both active and complete/closed job applications. Set Offset and Limit to request subsequent pages. |
| `candidates.applications.listActive` | `jobadder.api.candidates.applications.listActive` | `read` | Get active job applications. List of active job applications for the specified candidate. Set Offset and Limit to request subsequent pages. |
| `candidates.attachmentcategory.list` | `jobadder.api.candidates.attachmentcategory.list` | `read` | Get all attachment categories. List of candidate attachment categories. |
| `candidates.attachments.create` | `jobadder.api.candidates.attachments.create` | `write` | Add a single attachment for the supplied attach. |
| `candidates.attachments.download` | `jobadder.api.candidates.attachments.download` | `read` | Get a candidate attachment.<br />Setting the Accept header will attempt a file conversion. |
| `candidates.attachments.list` | `jobadder.api.candidates.attachments.list` | `read` | Find candidate attachments. List of candidate attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `candidates.attachments.listAllCandidateAttachments` | `jobadder.api.candidates.attachments.listAllCandidateAttachments` | `read` | Find attachments. List of candidate attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `candidates.attachments.update` | `jobadder.api.candidates.attachments.update` | `write` | Update attachment details for the supplied attach. |
| `candidates.availability.deleteWeekly` | `jobadder.api.candidates.availability.deleteWeekly` | `destructive` | Remove the candidates availability schedule for a single week. |
| `candidates.availability.list` | `jobadder.api.candidates.availability.list` | `read` | Get availability. Availability for the specified candidate. |
| `candidates.availability.updateWeekly` | `jobadder.api.candidates.availability.updateWeekly` | `write` | Set the candidates availability schedule for a single week. |
| `candidates.create` | `jobadder.api.candidates.create` | `destructive` | Add a candidate in the connected JobAdder account. |
| `candidates.deleted.get` | `jobadder.api.candidates.deleted.get` | `read` | Provides a list of candidates recently (last 14 days) deleted from JobAdder, allowing the management of referenced data for local privacy law compliance (e.g. GDPR). |
| `candidates.deleteForPrivacy` | `jobadder.api.candidates.deleteForPrivacy` | `destructive` | Remove a candidate at their request for the supplied candidateId. |
| `candidates.events.list` | `jobadder.api.candidates.events.list` | `read` | Get all events. List of events for the specified candidate. Set Offset and Limit to request subsequent pages. |
| `candidates.fields.getCustom` | `jobadder.api.candidates.fields.getCustom` | `read` | Get a custom field definition. Requested candidate custom field definition. |
| `candidates.fields.listCustom` | `jobadder.api.candidates.fields.listCustom` | `read` | Get all candidate custom field definitions. List of candidate custom field definitions. |
| `candidates.fields.updateCustom` | `jobadder.api.candidates.fields.updateCustom` | `write` | Modify custom field list values. Updated candidate custom field definition. |
| `candidates.floats.list` | `jobadder.api.candidates.floats.list` | `read` | Get all floats. List of floats for the specified candidate. |
| `candidates.get` | `jobadder.api.candidates.get` | `read` | Get a candidate. Requested candidate details. |
| `candidates.interviews.list` | `jobadder.api.candidates.interviews.list` | `read` | Get all Interviews. List of Interviews for the specified candidate. Set Offset and Limit to request subsequent pages. |
| `candidates.list` | `jobadder.api.candidates.list` | `read` | Find candidates. List of candidates matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `candidates.notes.create` | `jobadder.api.candidates.notes.create` | `write` | Add a note for the supplied candidateId. |
| `candidates.notes.list` | `jobadder.api.candidates.notes.list` | `read` | Get candidate notes. List of notes for the specified candidate. Set Offset and Limit to request subsequent pages. |
| `candidates.notetype.list` | `jobadder.api.candidates.notetype.list` | `read` | Get all note types. List of candidate note type definitions. |
| `candidates.payrollbilling.get` | `jobadder.api.candidates.payrollbilling.get` | `read` | Applicable to FT360 enabled accounts only. |
| `candidates.payrollbilling.list` | `jobadder.api.candidates.payrollbilling.list` | `read` | Applicable to FT360 enabled accounts only. |
| `candidates.photo.delete` | `jobadder.api.candidates.photo.delete` | `destructive` | Remove a photo for the supplied candidateId. |
| `candidates.photo.download` | `jobadder.api.candidates.photo.download` | `read` | Get a photo. Requested candidate photo. |
| `candidates.photo.update` | `jobadder.api.candidates.photo.update` | `write` | Update a photo for the supplied candidateId. |
| `candidates.placements.list` | `jobadder.api.candidates.placements.list` | `read` | Get all placements. List of placements for the specified candidate. |
| `candidates.placements.listApproved` | `jobadder.api.candidates.placements.listApproved` | `read` | Get all approved placements. List of approved placements for the specified candidate. |
| `candidates.rating.get` | `jobadder.api.candidates.rating.get` | `read` | Get internal ratings. List of candidate internal ratings. |
| `candidates.salutation.get` | `jobadder.api.candidates.salutation.get` | `read` | Get salutations (honorifics/titles). List of candidate salutations. |
| `candidates.skills.delete` | `jobadder.api.candidates.skills.delete` | `destructive` | Remove a single category and all associated sub-categories and skills. |
| `candidates.skills.deleteMany` | `jobadder.api.candidates.skills.deleteMany` | `destructive` | Remove skills. List of skills for the specified candidate. |
| `candidates.skills.list` | `jobadder.api.candidates.skills.list` | `read` | Get skills. List of skills for the specified candidate. |
| `candidates.skills.update` | `jobadder.api.candidates.skills.update` | `write` | Update skills. List of skills for the specified candidate. |
| `candidates.source.get` | `jobadder.api.candidates.source.get` | `read` | Get all candidate sources. List of candidate sources. |
| `candidates.status.get` | `jobadder.api.candidates.status.get` | `read` | Get a status definition. Requested candidate status definition. |
| `candidates.status.list` | `jobadder.api.candidates.status.list` | `read` | Get all status definitions. List of candidate status definitions. |
| `candidates.status.update` | `jobadder.api.candidates.status.update` | `destructive` | Change the candidate status and add an optional note. |
| `candidates.submissions.list` | `jobadder.api.candidates.submissions.list` | `read` | Get all submissions. List of submissions for the specified candidate. |
| `candidates.update` | `jobadder.api.candidates.update` | `destructive` | Update a candidate. Candidate was successfully updated. |
| `candidates.userTasks.create` | `jobadder.api.candidates.userTasks.create` | `write` | Add a candidate user task for the supplied candidateId. |
| `candidates.userTasks.get` | `jobadder.api.candidates.userTasks.get` | `read` | Get a candidate user task. Requested candidate user task. |
| `candidates.userTasks.update` | `jobadder.api.candidates.userTasks.update` | `write` | Update a candidate user task. Candidate user task was successfully updated. |
| `candidates.videos.create` | `jobadder.api.candidates.videos.create` | `write` | Add a video for the supplied videoType. |
| `candidates.videos.get` | `jobadder.api.candidates.videos.get` | `read` | Get a recent video. Requested candidate video. |
| `candidates.videos.list` | `jobadder.api.candidates.videos.list` | `read` | Get all videos. List of candidate videos. |
| `categories.list` | `jobadder.api.categories.list` | `read` | Find categories. List of categories. Set Offset and Limit to request subsequent pages. |
| `companies.activities.create` | `jobadder.api.companies.activities.create` | `write` | Add a company activity for the supplied companyId. |
| `companies.activities.get` | `jobadder.api.companies.activities.get` | `read` | Get company activities. List of company activities. |
| `companies.activities.list` | `jobadder.api.companies.activities.list` | `read` | Get a company activity. Requested company activity. |
| `companies.activities.listCompanyActivity` | `jobadder.api.companies.activities.listCompanyActivity` | `read` | Find company activities. List of company activities matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `companies.activitysettings.get` | `jobadder.api.companies.activitysettings.get` | `read` | Get Company activity settings with details. Company activity settings. |
| `companies.activitysettings.list` | `jobadder.api.companies.activitysettings.list` | `read` | Get all company activity settings definitions. List of company activity settings definitions. |
| `companies.addresses.create` | `jobadder.api.companies.addresses.create` | `write` | Add an address for the supplied companyId. |
| `companies.addresses.delete` | `jobadder.api.companies.addresses.delete` | `destructive` | Remove an address for the supplied addressId. |
| `companies.addresses.get` | `jobadder.api.companies.addresses.get` | `read` | Get an address. Requested company address. |
| `companies.addresses.list` | `jobadder.api.companies.addresses.list` | `read` | Get all addresses. List of addresses for the specified company. |
| `companies.addresses.update` | `jobadder.api.companies.addresses.update` | `write` | Update an address for the supplied addressId. |
| `companies.attachmentcategory.list` | `jobadder.api.companies.attachmentcategory.list` | `read` | Get all attachment categories. List of company attachment categories. |
| `companies.attachments.create` | `jobadder.api.companies.attachments.create` | `write` | Add a single attachment for the supplied attach. |
| `companies.attachments.download` | `jobadder.api.companies.attachments.download` | `read` | Get an attachment. Requested company attachment. |
| `companies.attachments.list` | `jobadder.api.companies.attachments.list` | `read` | Find attachments. List of company attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `companies.attachments.update` | `jobadder.api.companies.attachments.update` | `write` | Update attachment details for the supplied attach. |
| `companies.contacts.list` | `jobadder.api.companies.contacts.list` | `read` | Get company contacts. List of contacts for the specified company. |
| `companies.create` | `jobadder.api.companies.create` | `write` | Add a new company in the connected JobAdder account. |
| `companies.deleted.get` | `jobadder.api.companies.deleted.get` | `read` | Provides a list of companies recently (last 14 days) deleted from JobAdder. |
| `companies.fields.getCustom` | `jobadder.api.companies.fields.getCustom` | `read` | Get a company custom field. Requested company custom field definition. |
| `companies.fields.listCustom` | `jobadder.api.companies.fields.listCustom` | `read` | Get the list of company custom fields. List of company custom field definitions. |
| `companies.fields.updateCustom` | `jobadder.api.companies.fields.updateCustom` | `write` | Modify custom field list values. Updated company custom field definition. |
| `companies.floats.list` | `jobadder.api.companies.floats.list` | `read` | Get all floats for a company. List of candidates floats for a company. |
| `companies.get` | `jobadder.api.companies.get` | `read` | Get a company. Requested company details. |
| `companies.jobs.list` | `jobadder.api.companies.jobs.list` | `read` | Get all jobs for a company. List of jobs for a company. Set Offset and Limit to request subsequent pages. |
| `companies.jobs.listActive` | `jobadder.api.companies.jobs.listActive` | `read` | Get all active/open jobs for a company. List of active jobs for a company. Set Offset and Limit to request subsequent pages. |
| `companies.list` | `jobadder.api.companies.list` | `read` | Find companies. List of companies matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `companies.logo.delete` | `jobadder.api.companies.logo.delete` | `destructive` | Remove a company logo for the supplied companyId. |
| `companies.logo.download` | `jobadder.api.companies.logo.download` | `read` | Get a company logo. Requested company logo. |
| `companies.logo.update` | `jobadder.api.companies.logo.update` | `write` | Add or update a company logo for the supplied companyId. |
| `companies.notes.create` | `jobadder.api.companies.notes.create` | `write` | Add a company note for the supplied companyId. |
| `companies.notes.list` | `jobadder.api.companies.notes.list` | `read` | Get company notes. List of notes for the specified company. Set Offset and Limit to request subsequent pages. |
| `companies.notetype.list` | `jobadder.api.companies.notetype.list` | `read` | Get a list of company note types. List of company note types. |
| `companies.placements.list` | `jobadder.api.companies.placements.list` | `read` | Get all approved and unapproved placements for a company. List of placements for the specified company. |
| `companies.placements.listApproved` | `jobadder.api.companies.placements.listApproved` | `read` | Get all approved placements for a company. List of approved placements for the specified company. |
| `companies.requisitions.list` | `jobadder.api.companies.requisitions.list` | `read` | Get all requisitions for a company. List of requisitions for the specified company. |
| `companies.skills.list` | `jobadder.api.companies.skills.list` | `read` | Get company skills. List of skills for the specified company. |
| `companies.status.get` | `jobadder.api.companies.status.get` | `read` | Get a company status. Requested company status definition. |
| `companies.status.list` | `jobadder.api.companies.status.list` | `read` | Get a list of company status definitions. List of company status definitions. |
| `companies.status.update` | `jobadder.api.companies.status.update` | `destructive` | Change the company status and add an optional note. |
| `companies.submissions.list` | `jobadder.api.companies.submissions.list` | `read` | Get all candidate submissions for a company. List of candidate submissions for the requested company. |
| `companies.subsidiaries.list` | `jobadder.api.companies.subsidiaries.list` | `read` | Get all subsidiaries for a company. List of subsidiaries for the specified company. |
| `companies.update` | `jobadder.api.companies.update` | `write` | Update an existing company. Company was successfully updated. |
| `companies.userTasks.create` | `jobadder.api.companies.userTasks.create` | `write` | Add a company user task for the supplied companyId. |
| `companies.userTasks.get` | `jobadder.api.companies.userTasks.get` | `read` | Get a company user task. Requested company user task. |
| `companies.userTasks.update` | `jobadder.api.companies.userTasks.update` | `write` | Update a company user task. Company user task was successfully updated. |
| `companies.workflows.create` | `jobadder.api.companies.workflows.create` | `destructive` | Add a company workflow. Add a company workflow. |
| `companies.workflows.get` | `jobadder.api.companies.workflows.get` | `read` | Get a company workflow and approvers. Get a company workflow. |
| `companies.workflows.list` | `jobadder.api.companies.workflows.list` | `read` | Get all company workflows. List of company workflows. |
| `companies.workflows.update` | `jobadder.api.companies.workflows.update` | `destructive` | Update a company workflow. Updated a company workflow. |
| `contacts.activities.create` | `jobadder.api.contacts.activities.create` | `write` | Add a contact activity for the supplied contactId. |
| `contacts.activities.get` | `jobadder.api.contacts.activities.get` | `read` | Get contact activities. List of contact activities. |
| `contacts.activities.list` | `jobadder.api.contacts.activities.list` | `read` | Get a contact activity. Requested contact activity. |
| `contacts.activities.listContactActivity` | `jobadder.api.contacts.activities.listContactActivity` | `read` | Find contact activities. List of contact activities matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `contacts.activitysettings.get` | `jobadder.api.contacts.activitysettings.get` | `read` | Get contact activity settings with details. Contact activity settings. |
| `contacts.activitysettings.list` | `jobadder.api.contacts.activitysettings.list` | `read` | Get all contact activity settings definitions. List of contact activity settings definitions. |
| `contacts.attachmentcategory.list` | `jobadder.api.contacts.attachmentcategory.list` | `read` | Get all attachment categories. List of contact attachment categories. |
| `contacts.attachments.create` | `jobadder.api.contacts.attachments.create` | `write` | Add a single attachment for the supplied attach. |
| `contacts.attachments.download` | `jobadder.api.contacts.attachments.download` | `read` | Get an attachment. Requested contact attachment. |
| `contacts.attachments.list` | `jobadder.api.contacts.attachments.list` | `read` | Find attachments. List of contact attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `contacts.attachments.update` | `jobadder.api.contacts.attachments.update` | `write` | Update attachment details for the supplied attach. |
| `contacts.create` | `jobadder.api.contacts.create` | `destructive` | Add a new contact in the connected JobAdder account. |
| `contacts.deleted.get` | `jobadder.api.contacts.deleted.get` | `read` | Provides a list of contacts recently (last 14 days) deleted from JobAdder, allowing the management of referenced data for local privacy law compliance (e.g. GDPR). |
| `contacts.events.list` | `jobadder.api.contacts.events.list` | `read` | Get all events. List of Events for the specified contact. Set Offset and Limit to request subsequent pages. |
| `contacts.fields.getCustom` | `jobadder.api.contacts.fields.getCustom` | `read` | Get a Contact custom field. Requested contact custom field definition. |
| `contacts.fields.listCustom` | `jobadder.api.contacts.fields.listCustom` | `read` | Get the list of Contact custom fields. List of contact custom field definitions. |
| `contacts.fields.update` | `jobadder.api.contacts.fields.update` | `write` | Modify custom field list values. Updated contact custom field definition. |
| `contacts.get` | `jobadder.api.contacts.get` | `read` | Get a contact. Requested contact details. |
| `contacts.interviews.list` | `jobadder.api.contacts.interviews.list` | `read` | Get all Interviews. List of Interviews for the specified contact. Set Offset and Limit to request subsequent pages. |
| `contacts.jobs.list` | `jobadder.api.contacts.jobs.list` | `read` | Get all jobs for a contact. List of jobs for the specified contact. |
| `contacts.jobs.listActive` | `jobadder.api.contacts.jobs.listActive` | `read` | Get all active/open jobs for a contact. List of active/open jobs for the specified contact. |
| `contacts.list` | `jobadder.api.contacts.list` | `read` | Find contacts. List of contacts matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `contacts.notes.create` | `jobadder.api.contacts.notes.create` | `write` | Add a contact note for the supplied contactId. |
| `contacts.notes.list` | `jobadder.api.contacts.notes.list` | `read` | Get contact notes. List of notes for the specified contact. Set Offset and Limit to request subsequent pages. |
| `contacts.notetype.list` | `jobadder.api.contacts.notetype.list` | `read` | Get a list of contact note types. List of contact note type definitions. |
| `contacts.photo.delete` | `jobadder.api.contacts.photo.delete` | `destructive` | Remove photo for the supplied contactId. |
| `contacts.photo.download` | `jobadder.api.contacts.photo.download` | `read` | Get a contact photo. Requested contact photo. |
| `contacts.photo.update` | `jobadder.api.contacts.photo.update` | `write` | Update a contact photo for the supplied contactId. |
| `contacts.salutation.get` | `jobadder.api.contacts.salutation.get` | `read` | Get salutations (honorifics/titles). List of contact salutations. |
| `contacts.skills.delete` | `jobadder.api.contacts.skills.delete` | `destructive` | Remove a single category and all associated sub-categories and skills. |
| `contacts.skills.deleteMany` | `jobadder.api.contacts.skills.deleteMany` | `destructive` | Remove skills. List of skills for the specified contact. |
| `contacts.skills.list` | `jobadder.api.contacts.skills.list` | `read` | Get contact skills. List of skills for the specified contact. |
| `contacts.skills.update` | `jobadder.api.contacts.skills.update` | `write` | Update skills. List of skills for the specified contact. |
| `contacts.status.get` | `jobadder.api.contacts.status.get` | `read` | Get a contact status definition. Requested contact status definition. |
| `contacts.status.list` | `jobadder.api.contacts.status.list` | `read` | Get a list of contact status definitions. List of contact status definitions. |
| `contacts.status.update` | `jobadder.api.contacts.status.update` | `destructive` | Change the contact status and add an optional note. |
| `contacts.update` | `jobadder.api.contacts.update` | `destructive` | Update an existing contact. Contact was successfully updated. |
| `contacts.userTasks.create` | `jobadder.api.contacts.userTasks.create` | `write` | Add a contact user task for the supplied contactId. |
| `contacts.userTasks.get` | `jobadder.api.contacts.userTasks.get` | `read` | Get a contact user task. Requested contact user task. |
| `contacts.userTasks.update` | `jobadder.api.contacts.userTasks.update` | `write` | Update a contact user task. Contact user task was successfully updated. |
| `countries.list` | `jobadder.api.countries.list` | `read` | Find countries. List of countries. |
| `events.create` | `jobadder.api.events.create` | `destructive` | Create an event in the connected JobAdder account. |
| `events.delete` | `jobadder.api.events.delete` | `destructive` | Delete an Event for the supplied eventId. |
| `events.evaluations.getContact` | `jobadder.api.events.evaluations.getContact` | `read` | Get a contact interview evaluation for event. Contact interview evaluation for event. |
| `events.evaluations.getUser` | `jobadder.api.events.evaluations.getUser` | `read` | Get an user interview evaluation for event. User interview evaluation for event. |
| `events.evaluations.list` | `jobadder.api.events.evaluations.list` | `read` | Get interview evaluations for event. List of interview evaluations for event. |
| `events.evaluations.updateContact` | `jobadder.api.events.evaluations.updateContact` | `destructive` | Submit an contact interview evaluation for event. Contact interview evaluation for events. |
| `events.evaluations.updateUser` | `jobadder.api.events.evaluations.updateUser` | `destructive` | Submit an user interview evaluation for event. User interview evaluation for event. |
| `events.get` | `jobadder.api.events.get` | `read` | Get an Event. Requested event. |
| `events.list` | `jobadder.api.events.list` | `read` | Find events. List of events matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `events.subtypes.get` | `jobadder.api.events.subtypes.get` | `read` | Get Event Subtypes. Event Sub Types. |
| `events.update` | `jobadder.api.events.update` | `destructive` | Update an event. Event was successfully updated. |
| `floats.get` | `jobadder.api.floats.get` | `read` | Get a float. Requested candidate float details. |
| `floats.list` | `jobadder.api.floats.list` | `read` | Find floats. List of candidate floats matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `folders.create` | `jobadder.api.folders.create` | `write` | Add a folder. Folder was successfully created. |
| `folders.get` | `jobadder.api.folders.get` | `read` | Get a folder. Requested folder details. |
| `folders.list` | `jobadder.api.folders.list` | `read` | Find folders. List of folders matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `folders.updateMembers` | `jobadder.api.folders.updateMembers` | `destructive` | Allows bulk adding or removing of entities (jobs, candidates, applications, placements, companies and contacts) for a specific folder. |
| `interviews.delete` | `jobadder.api.interviews.delete` | `destructive` | Delete an interview for the supplied interviewId. |
| `interviews.evaluations.getExternal` | `jobadder.api.interviews.evaluations.getExternal` | `read` | Get an external/contact interview evaluation. External/contact interview evaluation. |
| `interviews.evaluations.getInternal` | `jobadder.api.interviews.evaluations.getInternal` | `read` | Get an internal/user interview evaluation. Internal/user interview evaluation. |
| `interviews.evaluations.list` | `jobadder.api.interviews.evaluations.list` | `read` | Get interview evaluations. List of interview evaluations. |
| `interviews.evaluations.updateExternal` | `jobadder.api.interviews.evaluations.updateExternal` | `destructive` | Submit an external/contact interview evaluation. External/contact interview evaluation. |
| `interviews.evaluations.updateInternal` | `jobadder.api.interviews.evaluations.updateInternal` | `destructive` | Submit an internal/user interview evaluation. Internal/user interview evaluation. |
| `interviews.get` | `jobadder.api.interviews.get` | `read` | Get an interview. Requested interview details. |
| `interviews.list` | `jobadder.api.interviews.list` | `read` | Find interviews. List of interviews matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `jobAds.applications.list` | `jobadder.api.jobAds.applications.list` | `read` | Get job applications. List of applications for the specified job ad. Set Offset and Limit to request subsequent pages. |
| `jobAds.applications.listActive` | `jobadder.api.jobAds.applications.listActive` | `read` | Get active job applications. List of active applications for the specified job ad. Set Offset and Limit to request subsequent pages. |
| `jobAds.create` | `jobadder.api.jobAds.create` | `destructive` | Add a draft job ad in the connected JobAdder account. |
| `jobAds.get` | `jobadder.api.jobAds.get` | `read` | Get a job ad. Requested job ad details. |
| `jobAds.list` | `jobadder.api.jobAds.list` | `read` | Find job ads. List of job ads matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `jobAds.update` | `jobadder.api.jobAds.update` | `destructive` | Update a draft job ad for the supplied adId. |
| `jobs.activities.create` | `jobadder.api.jobs.activities.create` | `write` | Add a job activity for the supplied jobId. |
| `jobs.activities.get` | `jobadder.api.jobs.activities.get` | `read` | Get job activities. List of job activities. |
| `jobs.activities.list` | `jobadder.api.jobs.activities.list` | `read` | Get a job activity. Requested job activity. |
| `jobs.activities.listJobOrderActivity` | `jobadder.api.jobs.activities.listJobOrderActivity` | `read` | Find job activities. List of job activities matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `jobs.activitysettings.get` | `jobadder.api.jobs.activitysettings.get` | `read` | Get job activity setting with details. Job activity settings. |
| `jobs.activitysettings.list` | `jobadder.api.jobs.activitysettings.list` | `read` | Get all job activity settings definitions. List of job activity settings definitions. |
| `jobs.applications.createMany` | `jobadder.api.jobs.applications.createMany` | `write` | Add candidates to a job for the supplied jobId. |
| `jobs.applications.createSubmit` | `jobadder.api.jobs.applications.createSubmit` | `destructive` | Submit a candidate to an evergreen job. Job application. |
| `jobs.applications.list` | `jobadder.api.jobs.applications.list` | `read` | Get job applications. List of applications for the specified job. Set Offset and Limit to request subsequent pages. |
| `jobs.applications.listActive` | `jobadder.api.jobs.applications.listActive` | `read` | Get active job applications. List of active applications for the specified job. Set Offset and Limit to request subsequent pages. |
| `jobs.attachmentcategory.list` | `jobadder.api.jobs.attachmentcategory.list` | `read` | Get all attachment categories. List of job attachment categories. |
| `jobs.attachments.create` | `jobadder.api.jobs.attachments.create` | `write` | Add a single attachment for the supplied attach. |
| `jobs.attachments.download` | `jobadder.api.jobs.attachments.download` | `read` | Get a job attachment.<br />Setting the Accept header will attempt a file conversion. |
| `jobs.attachments.list` | `jobadder.api.jobs.attachments.list` | `read` | Find attachments. List of job attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `jobs.attachments.update` | `jobadder.api.jobs.attachments.update` | `write` | Update attachment details for the supplied attach. |
| `jobs.create` | `jobadder.api.jobs.create` | `write` | Add a job in the connected JobAdder account. |
| `jobs.deleted.get` | `jobadder.api.jobs.deleted.get` | `read` | Provides a list of jobs recently (last 14 days) deleted from JobAdder. |
| `jobs.fields.getCustom` | `jobadder.api.jobs.fields.getCustom` | `read` | Get a custom field. Requested job custom field definition. |
| `jobs.fields.listCustom` | `jobadder.api.jobs.fields.listCustom` | `read` | Get all custom fields. List of job custom field definitions. |
| `jobs.fields.update` | `jobadder.api.jobs.fields.update` | `write` | Modify custom field list values. Updated job custom field definition. |
| `jobs.get` | `jobadder.api.jobs.get` | `read` | Get a job. Requested job details. |
| `jobs.invoices.get` | `jobadder.api.jobs.invoices.get` | `read` | Get job invoices. List of job invoices. |
| `jobs.invoices.list` | `jobadder.api.jobs.invoices.list` | `read` | Get a job invoice. Requested job invoice. |
| `jobs.list` | `jobadder.api.jobs.list` | `read` | Find jobs. List of jobs matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `jobs.notes.create` | `jobadder.api.jobs.notes.create` | `write` | Add a note for the supplied jobId. |
| `jobs.notes.list` | `jobadder.api.jobs.notes.list` | `read` | Get job notes. List of notes for the specified job. Set Offset and Limit to request subsequent pages. |
| `jobs.notetype.list` | `jobadder.api.jobs.notetype.list` | `read` | Get all note types. List of note type definitions. |
| `jobs.placements.list` | `jobadder.api.jobs.placements.list` | `read` | Get all placements. List of placements for the specified job. |
| `jobs.placements.listApproved` | `jobadder.api.jobs.placements.listApproved` | `read` | Get approved placements. List of approved placements for the specified job. |
| `jobs.rateCard.create` | `jobadder.api.jobs.rateCard.create` | `destructive` | Applicable to RateCalc generated RateCardID for Astute Payroll. |
| `jobs.rateCard.delete` | `jobadder.api.jobs.rateCard.delete` | `destructive` | Applicable to RateCalc generated RateCardID for Astute Payroll. |
| `jobs.rateCard.get` | `jobadder.api.jobs.rateCard.get` | `read` | Applicable to RateCalc generated RateCardID for Astute Payroll. |
| `jobs.rateCard.update` | `jobadder.api.jobs.rateCard.update` | `destructive` | Applicable to RateCalc generated RateCardID for Astute Payroll. |
| `jobs.source.get` | `jobadder.api.jobs.source.get` | `read` | Get all job sources. List of job sources. |
| `jobs.status.get` | `jobadder.api.jobs.status.get` | `read` | Get a status definition. Requested job status definition. |
| `jobs.status.list` | `jobadder.api.jobs.status.list` | `read` | Get all status definitions. List of job status definitions. |
| `jobs.status.update` | `jobadder.api.jobs.status.update` | `destructive` | Change the job status and add an optional note. |
| `jobs.submissions.list` | `jobadder.api.jobs.submissions.list` | `read` | Get all submissions. List of candidate submissions for the requested job. |
| `jobs.update` | `jobadder.api.jobs.update` | `write` | Update a job. Job was successfully updated. |
| `jobs.userTasks.create` | `jobadder.api.jobs.userTasks.create` | `write` | Add a job user task for the supplied jobId. |
| `jobs.userTasks.get` | `jobadder.api.jobs.userTasks.get` | `read` | Get a job user task. Requested job user task. |
| `jobs.userTasks.update` | `jobadder.api.jobs.userTasks.update` | `write` | Update a job user task. Job user task was successfully updated. |
| `locations.list` | `jobadder.api.locations.list` | `read` | Find locations. List of locations. |
| `notes.attachments.create` | `jobadder.api.notes.attachments.create` | `write` | The file can be submitted either as multipart/form-data with a single part containing only the file, or as binary data. |
| `notes.attachments.download` | `jobadder.api.notes.attachments.download` | `read` | Get a note attachment. Requested note attachment. |
| `notes.create` | `jobadder.api.notes.create` | `write` | Add a note in the connected JobAdder account. |
| `notes.get` | `jobadder.api.notes.get` | `read` | Get a note. Requested note details. |
| `notes.list` | `jobadder.api.notes.list` | `read` | Find notes. List of notes matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `notes.update` | `jobadder.api.notes.update` | `write` | Update a note for the supplied noteId. |
| `opportunities.create` | `jobadder.api.opportunities.create` | `write` | Add an opportunity. Requested opportunity details. |
| `opportunities.get` | `jobadder.api.opportunities.get` | `read` | Get an opportunity. Requested opportunity details. |
| `opportunities.list` | `jobadder.api.opportunities.list` | `read` | Find opportunities. List of opportunity matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `opportunities.notes.create` | `jobadder.api.opportunities.notes.create` | `write` | Add an opportunity note. Requested opportunity note. |
| `opportunities.notes.list` | `jobadder.api.opportunities.notes.list` | `read` | Get opportunity notes. List of opportunity note. Set Offset and Limit to request subsequent pages. |
| `opportunities.stages.get` | `jobadder.api.opportunities.stages.get` | `read` | Get all stages. List of stages. |
| `opportunities.update` | `jobadder.api.opportunities.update` | `write` | Update an opportunity. Requested opportunity details. |
| `placements.activities.create` | `jobadder.api.placements.activities.create` | `destructive` | Add a placement activity for the supplied placementId. |
| `placements.activities.get` | `jobadder.api.placements.activities.get` | `read` | Get placement activities. List of placement activities. |
| `placements.activities.list` | `jobadder.api.placements.activities.list` | `read` | Get a placement activity. Requested placement activity. |
| `placements.activities.listPlacementActivity` | `jobadder.api.placements.activities.listPlacementActivity` | `read` | Find placement activities. List of placement activities matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `placements.activitysettings.get` | `jobadder.api.placements.activitysettings.get` | `read` | Get placement activity settings with details. Placement activity settings. |
| `placements.activitysettings.list` | `jobadder.api.placements.activitysettings.list` | `read` | Get all placement activity settings definitions. List of Placement activity settings definitions. |
| `placements.attachmentcategory.list` | `jobadder.api.placements.attachmentcategory.list` | `read` | Get all attachment categories. List of placement attachment categories. |
| `placements.attachments.create` | `jobadder.api.placements.attachments.create` | `destructive` | Add a single attachment for the supplied attach. |
| `placements.attachments.download` | `jobadder.api.placements.attachments.download` | `read` | Get a placement attachment.<br />Setting the Accept header will attempt a file conversion. |
| `placements.attachments.list` | `jobadder.api.placements.attachments.list` | `read` | Find attachments. List of placement attachments matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `placements.attachments.update` | `jobadder.api.placements.attachments.update` | `destructive` | Update attachment details for the supplied attach. |
| `placements.awards.get` | `jobadder.api.placements.awards.get` | `read` | Get all awards. List of placement award definitions. |
| `placements.billingterms.get` | `jobadder.api.placements.billingterms.get` | `read` | Get all billing terms. List of placement billing terms definitions. |
| `placements.deleted.get` | `jobadder.api.placements.deleted.get` | `read` | Provides a list of placements recently (last 14 days) deleted from JobAdder. |
| `placements.fields.getCustom` | `jobadder.api.placements.fields.getCustom` | `read` | Get a custom field. Requested placement custom field definition. |
| `placements.fields.listCustom` | `jobadder.api.placements.fields.listCustom` | `read` | Get all custom fields. List of placement custom field definitions. |
| `placements.fields.update` | `jobadder.api.placements.fields.update` | `destructive` | Modify custom field list values. Updated placement custom field definition. |
| `placements.get` | `jobadder.api.placements.get` | `read` | Get a placement. Requested placement details. |
| `placements.industrycodes.get` | `jobadder.api.placements.industrycodes.get` | `read` | Get all industry codes. List of placement industry code definitions. |
| `placements.list` | `jobadder.api.placements.list` | `read` | Find placements. List of placements matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `placements.notes.create` | `jobadder.api.placements.notes.create` | `destructive` | Add a note for the supplied placementId. |
| `placements.notes.list` | `jobadder.api.placements.notes.list` | `read` | Get placement notes. List of notes for the specified placement. Set Offset and Limit to request subsequent pages. |
| `placements.notetype.list` | `jobadder.api.placements.notetype.list` | `read` | Get all note types. List of placement note type definitions. |
| `placements.paymenttypes.get` | `jobadder.api.placements.paymenttypes.get` | `read` | Get all payment types. List of placement payment type definitions. |
| `placements.status.get` | `jobadder.api.placements.status.get` | `read` | Get a status definition. Requested placement status definition. |
| `placements.status.list` | `jobadder.api.placements.status.list` | `read` | Get all status definitions. List of placement status definitions. |
| `placements.status.update` | `jobadder.api.placements.status.update` | `destructive` | Change the placement status and add an optional note. |
| `placements.timesheets.list` | `jobadder.api.placements.timesheets.list` | `read` | Get timesheets. List of timesheets for the specified placement. |
| `placements.update` | `jobadder.api.placements.update` | `destructive` | Update a placement. Placement was successfully updated. |
| `placements.userTasks.create` | `jobadder.api.placements.userTasks.create` | `destructive` | Add a placement user task for the supplied placementId. |
| `placements.userTasks.get` | `jobadder.api.placements.userTasks.get` | `read` | Get a placement user task. Requested placement user task. |
| `placements.userTasks.update` | `jobadder.api.placements.userTasks.update` | `destructive` | Update a placement user task. Placement user task was successfully updated. |
| `requisitions.approve.update` | `jobadder.api.requisitions.approve.update` | `destructive` | Approve a requisition for the supplied requisitionId. |
| `requisitions.attachments.create` | `jobadder.api.requisitions.attachments.create` | `destructive` | Add an attachment for the supplied attachmentType. |
| `requisitions.attachments.delete` | `jobadder.api.requisitions.attachments.delete` | `destructive` | Remove an attachment for the supplied attachmentId. |
| `requisitions.attachments.download` | `jobadder.api.requisitions.attachments.download` | `read` | Get an attachment. Requested requisition attachment. |
| `requisitions.attachments.list` | `jobadder.api.requisitions.attachments.list` | `read` | Get all attachments. List of requisition attachments. |
| `requisitions.create` | `jobadder.api.requisitions.create` | `destructive` | Add a requisition in the connected JobAdder account. |
| `requisitions.delete` | `jobadder.api.requisitions.delete` | `destructive` | Remove a requisition for the supplied requisitionId. |
| `requisitions.fields.getCustom` | `jobadder.api.requisitions.fields.getCustom` | `read` | Get a custom field. Requested requisition custom field definition. |
| `requisitions.fields.listCustom` | `jobadder.api.requisitions.fields.listCustom` | `read` | Get all custom fields. List of requisition custom field definitions. |
| `requisitions.forms.list` | `jobadder.api.requisitions.forms.list` | `read` | Get all requisition forms and fields. List of requisition forms and fields. |
| `requisitions.get` | `jobadder.api.requisitions.get` | `read` | Get a requisition. Requested requisition details. |
| `requisitions.history.get` | `jobadder.api.requisitions.history.get` | `read` | Get approval history. Requested requisition approval history. Set Offset and Limit to request subsequent pages. |
| `requisitions.list` | `jobadder.api.requisitions.list` | `read` | Find requisitions. List of requisitions matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `requisitions.notes.create` | `jobadder.api.requisitions.notes.create` | `destructive` | Add a requisition note for the supplied requisitionId. |
| `requisitions.notes.list` | `jobadder.api.requisitions.notes.list` | `read` | Get requisition notes. List of notes for the specified requisition. Set Offset and Limit to request subsequent pages. |
| `requisitions.reject.update` | `jobadder.api.requisitions.reject.update` | `destructive` | Reject a requisition for the supplied requisitionId. |
| `requisitions.submit.update` | `jobadder.api.requisitions.submit.update` | `destructive` | Submit a requisition for approval for the supplied requisitionId. |
| `requisitions.update` | `jobadder.api.requisitions.update` | `destructive` | Update a requisition for the supplied requisitionId. |
| `search.emailaddress.list` | `jobadder.api.search.emailaddress.list` | `read` | Find candidates, contacts or users by email address. |
| `search.phonenumber.list` | `jobadder.api.search.phonenumber.list` | `read` | Find candidates, contacts, companies or users by phone number. Use `exact=true` to only perform exact E.164 matching. |
| `submissions.get` | `jobadder.api.submissions.get` | `read` | Get a submission. Requested candidate submission details. |
| `submissions.list` | `jobadder.api.submissions.list` | `read` | Find submissions. List of candidate submissions matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `userGroups.get` | `jobadder.api.userGroups.get` | `read` | Get a group. Requested user group details. |
| `userGroups.list` | `jobadder.api.userGroups.list` | `read` | Find groups. List of user groups matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `userGroups.users.list` | `jobadder.api.userGroups.users.list` | `read` | Get users. List of users belonging to the specified user group. |
| `userOffices.get` | `jobadder.api.userOffices.get` | `read` | Get a user office. Requested user office details. |
| `userOffices.list` | `jobadder.api.userOffices.list` | `read` | Find user offices. List of user offices matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `userOffices.users.list` | `jobadder.api.userOffices.users.list` | `read` | Get users. List of users belonging to the specified office. |
| `users.current.get` | `jobadder.api.users.current.get` | `read` | Get the current user. Current user details. |
| `users.events.list` | `jobadder.api.users.events.list` | `read` | Get all Events. List of events for the specified user. Set Offset and Limit to request subsequent pages. |
| `users.get` | `jobadder.api.users.get` | `read` | Get a user. Requested user details. |
| `users.interviews.list` | `jobadder.api.users.interviews.list` | `read` | Get all Interviews. List of interviews for the specified user. Set Offset and Limit to request subsequent pages. |
| `users.list` | `jobadder.api.users.list` | `read` | Find users. List of users matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `users.photo.download` | `jobadder.api.users.photo.download` | `read` | Get a user photo. Requested user photo. |
| `users.userGroups.list` | `jobadder.api.users.userGroups.list` | `read` | Get user groups. List of user groups that the specified user belongs to. |
| `users.userTasks.list` | `jobadder.api.users.userTasks.list` | `read` | Find user tasks. List of user tasks matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `userTasks.complete.update` | `jobadder.api.userTasks.complete.update` | `write` | Mark user task as complete for the supplied taskId. |
| `userTasks.create` | `jobadder.api.userTasks.create` | `write` | Create a user task in the connected JobAdder account. |
| `userTasks.delete` | `jobadder.api.userTasks.delete` | `destructive` | Delete a user task for the supplied taskId. |
| `userTasks.get` | `jobadder.api.userTasks.get` | `read` | Get a user task. Requested user task. |
| `userTasks.incomplete.update` | `jobadder.api.userTasks.incomplete.update` | `write` | Mark user task as incomplete for the supplied taskId. |
| `userTasks.list` | `jobadder.api.userTasks.list` | `read` | Find user tasks. List of user tasks matching the specified criteria. Set Offset and Limit to request subsequent pages. |
| `userTasks.update` | `jobadder.api.userTasks.update` | `write` | Update a user task. User task was successfully updated. |
| `webhooks.create` | `jobadder.api.webhooks.create` | `destructive` | Add a new webhook in the connected JobAdder account. |
| `webhooks.delete` | `jobadder.api.webhooks.delete` | `destructive` | Delete a webhook for the supplied webhookId. |
| `webhooks.get` | `jobadder.api.webhooks.get` | `read` | Get a webhook. Requested webhook details. |
| `webhooks.list` | `jobadder.api.webhooks.list` | `read` | Find webhooks. List of webhooks. |
| `webhooks.update` | `jobadder.api.webhooks.update` | `destructive` | Update an existing webhook. Webhook was successfully updated. |
| `worktypes.list` | `jobadder.api.worktypes.list` | `read` | Find work types. List of work types. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 35 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jobadder

## License

Apache-2.0
