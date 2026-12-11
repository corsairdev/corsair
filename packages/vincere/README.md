# @corsair-dev/vincere

Manage candidates, contacts, companies, jobs, applications, and recruiting workflows in Vincere.

## Install

```bash
pnpm add @corsair-dev/vincere
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.activities.create` | `vincere.api.activities.activities.create` | `destructive` | Search all activities. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `activities.activities.createStatistics` | `vincere.api.activities.activities.createStatistics` | `write` | Get activity statistics for the connected Vincere tenant. |
| `activities.activities.get` | `vincere.api.activities.activities.get` | `read` | Get details of activity. |
| `activities.comment.create` | `vincere.api.activities.comment.create` | `destructive` | NOTE: Depends on the value of field "main_entity_type": If "CANDIDATE", it is required that "candidate_ids" is set with ONLY 1 ID. If "COMPANY", it is required that "company_ids" is set with ONLY 1 ID. If "CONTACT", it is required that "contact_ids" is set with ONLY 1 ID. If "JOB", it is required that "position_ids" is set with ONLY 1 ID. If "DEAL", it is required that "deal_ids" is set with ONLY 1 ID. |
| `activities.comment.createFiles` | `vincere.api.activities.comment.createFiles` | `destructive` | Upload a comment document. |
| `activities.comment.get` | `vincere.api.activities.comment.get` | `read` | Return information of the Comment. |
| `activities.comment.listCandidates` | `vincere.api.activities.comment.listCandidates` | `read` | Return candidates linked the Comment. |
| `activities.comment.listCategories` | `vincere.api.activities.comment.listCategories` | `read` | Return categories of the Comment. |
| `activities.comment.listCompanies` | `vincere.api.activities.comment.listCompanies` | `read` | Return companies linked the Comment. The billing details of the primary Billing Address will be returned by default. |
| `activities.comment.listContacts` | `vincere.api.activities.comment.listContacts` | `read` | Return contacts linked the Comment. |
| `activities.comment.listFiles` | `vincere.api.activities.comment.listFiles` | `read` | Return attachments of the Comment. |
| `activities.comment.listNotifyees` | `vincere.api.activities.comment.listNotifyees` | `read` | Return a list of user notification recipients for the Comment. |
| `activities.comment.listPositions` | `vincere.api.activities.comment.listPositions` | `read` | Return jobs linked the Comment. |
| `activities.comment.patch` | `vincere.api.activities.comment.patch` | `write` | Update a specific comment. Currently, only the "content" field can be updated. |
| `activities.meeting.create` | `vincere.api.activities.meeting.create` | `destructive` | NOTE: Depends on the value of field "main_entity_type": If "CANDIDATE", it is required that "candidate_ids" is set with ONLY 1 ID. If "CONTACT", it is required that "contact_ids" is set with ONLY 1 ID. If "OTHER_MEETING", it is required that "custom_name" is set. |
| `activities.meeting.createFiles` | `vincere.api.activities.meeting.createFiles` | `destructive` | Upload a document and link to a meeting. |
| `activities.meeting.delete` | `vincere.api.activities.meeting.delete` | `destructive` | Delete a specific meeting. |
| `activities.meeting.get` | `vincere.api.activities.meeting.get` | `read` | Return information of the Meeting. |
| `activities.meeting.listAttendees` | `vincere.api.activities.meeting.listAttendees` | `read` | Return attendees of the Meeting. |
| `activities.meeting.listCandidates` | `vincere.api.activities.meeting.listCandidates` | `read` | Return candidates linked the Meeting. |
| `activities.meeting.listCategories` | `vincere.api.activities.meeting.listCategories` | `read` | Return categories of the Meeting. |
| `activities.meeting.listCompanies` | `vincere.api.activities.meeting.listCompanies` | `read` | Return companies linked the Meeting. The billing details of the primary Billing Address will be returned by default. |
| `activities.meeting.listContacts` | `vincere.api.activities.meeting.listContacts` | `read` | Return contacts linked the Meeting. |
| `activities.meeting.listFiles` | `vincere.api.activities.meeting.listFiles` | `read` | Return attachments of the meeting. |
| `activities.meeting.listListRange` | `vincere.api.activities.meeting.listListRange` | `read` | Return list information of the Meeting. |
| `activities.meeting.listNotifyees` | `vincere.api.activities.meeting.listNotifyees` | `read` | Return a list of user notification recipients for the Meeting. |
| `activities.meeting.listPositions` | `vincere.api.activities.meeting.listPositions` | `read` | Return jobs linked the Meeting. |
| `activities.meeting.update` | `vincere.api.activities.meeting.update` | `write` | Update a specific meeting. |
| `activities.meeting.updateStatus` | `vincere.api.activities.meeting.updateStatus` | `write` | Complete the Meeting if not yet completed. |
| `activities.search.search` | `vincere.api.activities.search.search` | `read` | Search all combined candidate, contact, job, and company activity records between two given dates. Each call returns a slice of a maximum of 25 activites. Each slice's index is in the response parameter <code>slice_index</code> and the parameter <code>last</code> indicates if it is the last slice. Repeat the call with the next slice index number to get the next slice of activities. |
| `activities.task.create` | `vincere.api.activities.task.create` | `destructive` | NOTE: Depends on the value of field "main_entity_type": If "CANDIDATE", it is required that "candidate_ids" is set with ONLY 1 ID. If "CONTACT", it is required that "contact_ids" is set with ONLY 1 ID. If "JOB", it is required that "position_ids" is set with ONLY 1 ID. If "DEAL", it is required that "deal_ids" is set with ONLY 1 ID. If "PERSONAL", it is required that "custom_name" is set. If "PROJECT", it is required that "custom_name" is set. |
| `activities.task.createFiles` | `vincere.api.activities.task.createFiles` | `destructive` | New document for the task for the connected Vincere tenant. |
| `activities.task.delete` | `vincere.api.activities.task.delete` | `destructive` | Delete task for the connected Vincere tenant. |
| `activities.task.get` | `vincere.api.activities.task.get` | `read` | Return information of the Task. |
| `activities.task.listCandidates` | `vincere.api.activities.task.listCandidates` | `read` | Return candidates linked the Task. |
| `activities.task.listCategories` | `vincere.api.activities.task.listCategories` | `read` | Return categories of the Task. |
| `activities.task.listCompanies` | `vincere.api.activities.task.listCompanies` | `read` | Return companies linked the Task. The billing details of the primary Billing Address will be returned by default. |
| `activities.task.listContacts` | `vincere.api.activities.task.listContacts` | `read` | Return contacts linked the Task. |
| `activities.task.listFiles` | `vincere.api.activities.task.listFiles` | `read` | Return attachments of the Task. |
| `activities.task.listFollowers` | `vincere.api.activities.task.listFollowers` | `read` | Return followers of the Task. |
| `activities.task.listListRange` | `vincere.api.activities.task.listListRange` | `read` | Return list information of the Task. |
| `activities.task.listNotifyees` | `vincere.api.activities.task.listNotifyees` | `read` | Return a list of user notification recipients for the Task. |
| `activities.task.listPositions` | `vincere.api.activities.task.listPositions` | `read` | Return jobs linked the Task. |
| `activities.task.patch` | `vincere.api.activities.task.patch` | `write` | Update partially task for the connected Vincere tenant. |
| `activities.task.update` | `vincere.api.activities.task.update` | `write` | Update Task for the connected Vincere tenant. |
| `activities.task.updateStatus` | `vincere.api.activities.task.updateStatus` | `write` | Complete the Task if not yet completed. |
| `applications.actions.create` | `vincere.api.applications.actions.create` | `write` | Get application actions for the connected Vincere tenant. |
| `applications.bulk.create` | `vincere.api.applications.bulk.create` | `write` | Create new job applications by combining the given candidate Ids and job Ids. The maximum number of applications to be created is 10. You must choose either the shortlisted or sent stage for the application stage. To move the candidate along in the application stage, you will need to call another API object as shown below. Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up). |
| `applications.create` | `vincere.api.applications.create` | `write` | Create a new job application. When creating a new job application in Vincere through our API v2 you must choose either the shortlisted or sent stage for the application stage. To move the candidate along in the application stage, you will need to call another API object as shown below. Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up). |
| `applications.delete` | `vincere.api.applications.delete` | `destructive` | Delete a specific application. The applications must be in stage SHORTLISTED or SENT. |
| `applications.file.createOnboarding` | `vincere.api.applications.file.createOnboarding` | `destructive` | Upload an onboarding document (Resume, offer letter, ...) for an application. |
| `applications.filter.countCount` | `vincere.api.applications.filter.countCount` | `read` | Get the number of applications which are in the given filter. |
| `applications.filter.search` | `vincere.api.applications.filter.search` | `read` | Get applications which are in the given filter. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `applications.get` | `vincere.api.applications.get` | `read` | Get a specific application. |
| `applications.log.listList` | `vincere.api.applications.log.listList` | `read` | Get application stage logs for the connected Vincere tenant. |
| `applications.log.listListRange` | `vincere.api.applications.log.listListRange` | `read` | Get application logs on range for the connected Vincere tenant. |
| `applications.rating.createSave` | `vincere.api.applications.rating.createSave` | `write` | Save the ratings for the candidate for the connected Vincere tenant. |
| `applications.rating.listList` | `vincere.api.applications.rating.listList` | `read` | Get application rating list. |
| `applications.rejectionReasons.list` | `vincere.api.applications.rejectionReasons.list` | `read` | Get list of rejection reasons for the connected Vincere tenant. |
| `applications.renewals.list` | `vincere.api.applications.renewals.list` | `read` | Get list of related renewal placements by application. |
| `applications.stage.createNextInterview` | `vincere.api.applications.stage.createNextInterview` | `write` | Move the application forward to stage interview Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up). |
| `applications.stage.createNextOffered` | `vincere.api.applications.stage.createNextOffered` | `write` | Move the application forward to stage offered. For stage OFFER, currently only support to create offer of job type PERMANENT and employment type FULL_TIME. Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up). |
| `applications.stage.createNextSent` | `vincere.api.applications.stage.createNextSent` | `write` | Move the application forward to stage sent Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up). |
| `applications.stage.createNextShortlisted` | `vincere.api.applications.stage.createNextShortlisted` | `write` | Move the application forward to stage shortlisted Note: Please note that any updates to Stages via API may also trigger auto-creation of invoices (i.e. if you have Retained Invoice Schedule set up). |
| `applications.stage.createReject` | `vincere.api.applications.stage.createReject` | `destructive` | Reject the application. An application can only be rejected once. Currently, only possible to reject application in stage shortlisted or sent or in stage interviewing but does not have an on-going interview. |
| `applications.substatus.list` | `vincere.api.applications.substatus.list` | `read` | Get defined substatus of application. |
| `applications.substatus.update` | `vincere.api.applications.substatus.update` | `write` | Update substatus of an existing application. |
| `candidates.activities.create` | `vincere.api.candidates.activities.create` | `write` | Search activities linked to a Candidate. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `candidates.application.countStageCount` | `vincere.api.candidates.application.countStageCount` | `read` | Get the number of candidate's applications which are in the given stages. |
| `candidates.application.createStageList` | `vincere.api.candidates.application.createStageList` | `write` | Get candidate's applications which are in the given stages. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `candidates.application.listActive` | `vincere.api.candidates.application.listActive` | `read` | Get the list of active applications Each call returns a slice of maximum 200 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `candidates.applications.list` | `vincere.api.candidates.applications.list` | `read` | Get candidate's applications. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. To filter out Floated Jobs use the parameter exclude_floated_job To filter out applications in "Application" stage use the parameter exclude_application_stage. |
| `candidates.applications.listStatus` | `vincere.api.candidates.applications.listStatus` | `read` | Return the summary status of each application of this candidate To filter out Floated Jobs use the parameter exclude_floated_job. |
| `candidates.archive` | `vincere.api.candidates.archive` | `destructive` | Archive (soft delete) a specific candidate. It is only possible to archive a candidate who does not have any job applications. |
| `candidates.branches.list` | `vincere.api.candidates.branches.list` | `read` | Get candidate's branches. |
| `candidates.branches.update` | `vincere.api.candidates.branches.update` | `write` | Set branches for a candidate. |
| `candidates.brands.list` | `vincere.api.candidates.brands.list` | `read` | Brands for the connected Vincere tenant. |
| `candidates.brands.update` | `vincere.api.candidates.brands.update` | `write` | Set brands for a candidate. |
| `candidates.candidatesourcecontact.list` | `vincere.api.candidates.candidatesourcecontact.list` | `read` | Get candidate source contact. |
| `candidates.candidatesourcecontact.update` | `vincere.api.candidates.candidatesourcecontact.update` | `write` | Update source contact of a candidate. |
| `candidates.candidatestatus.list` | `vincere.api.candidates.candidatestatus.list` | `read` | Candidate status for the connected Vincere tenant. |
| `candidates.candidatestatus.update` | `vincere.api.candidates.candidatestatus.update` | `write` | Update status of a candidate. |
| `candidates.candidateworkingstate.list` | `vincere.api.candidates.candidateworkingstate.list` | `read` | Get candidate working state. |
| `candidates.candidateworkingstate.update` | `vincere.api.candidates.candidateworkingstate.update` | `write` | Update working state of a candidate. |
| `candidates.companylocation.list` | `vincere.api.candidates.companylocation.list` | `read` | Get candidate's company location. |
| `candidates.companylocation.update` | `vincere.api.candidates.companylocation.update` | `write` | Create or update company location of the candidate. |
| `candidates.compliance.list` | `vincere.api.candidates.compliance.list` | `read` | Get layout setting for compliance by country. |
| `candidates.compliancedata.list` | `vincere.api.candidates.compliancedata.list` | `read` | Get layout setting and data of candidate. |
| `candidates.corefields.list` | `vincere.api.candidates.corefields.list` | `read` | Get candidate's core fields. |
| `candidates.corefields.update` | `vincere.api.candidates.corefields.update` | `write` | Create or update core fields of the candidate. All the existing core fields of candidate will be replaced by the data given in the request body. |
| `candidates.create` | `vincere.api.candidates.create` | `write` | Create candidate for the connected Vincere tenant. |
| `candidates.currentlocation.list` | `vincere.api.candidates.currentlocation.list` | `read` | Get candidate's current location. |
| `candidates.currentlocation.update` | `vincere.api.candidates.currentlocation.update` | `write` | Create or update current location of the candidate. |
| `candidates.customfields.list` | `vincere.api.candidates.customfields.list` | `read` | Get candidate's custom fields. |
| `candidates.customfields.patch` | `vincere.api.candidates.customfields.patch` | `write` | Update custom fields of the candidates. |
| `candidates.customfields.update` | `vincere.api.candidates.customfields.update` | `write` | Create or update custom fields of the candidate. All the existing custom fields of candidate will be replaced by the data given in the request body. |
| `candidates.desiredfunctionalexpertises.list` | `vincere.api.candidates.desiredfunctionalexpertises.list` | `read` | Get candidate's desired functional expertise(s) and sub-functional expertise(s). |
| `candidates.desiredfunctionalexpertises.update` | `vincere.api.candidates.desiredfunctionalexpertises.update` | `write` | Update a candidate's desired functional expertise(s) and sub-functional expertise(s). This method will replace all of the candidate's desired functional expertise(s) and sub-functional expertise(s). |
| `candidates.desiredindustries.list` | `vincere.api.candidates.desiredindustries.list` | `read` | Get candidate's desired industries. |
| `candidates.desiredindustries.update` | `vincere.api.candidates.desiredindustries.update` | `write` | Update a candidate's desired industries. This method will replace all of the candidate's desired industries. |
| `candidates.desiredJobTypes.create` | `vincere.api.candidates.desiredJobTypes.create` | `write` | Add to the candidate's desired job types. |
| `candidates.desiredJobTypes.list` | `vincere.api.candidates.desiredJobTypes.list` | `read` | Get desired job types of the candidate. |
| `candidates.desiredJobTypes.update` | `vincere.api.candidates.desiredJobTypes.update` | `write` | Create or re-create the desired job types of candidate for the connected Vincere tenant. |
| `candidates.desiredsubindustries.update` | `vincere.api.candidates.desiredsubindustries.update` | `write` | Update a candidate's desired sub-industries. This method will replace all of the candidate's desired industries and sub-industries. |
| `candidates.document.searchFilter` | `vincere.api.candidates.document.searchFilter` | `read` | Get candidate document which are in the given filter. Each call returns a slice of maximum 25 candidate documents. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `candidates.educationdetails.create` | `vincere.api.candidates.educationdetails.create` | `write` | Add to the Candidate's education details. |
| `candidates.educationdetails.list` | `vincere.api.candidates.educationdetails.list` | `read` | Get education details of the candidate. |
| `candidates.educationdetails.update` | `vincere.api.candidates.educationdetails.update` | `write` | Create or re-create the education details of candidate for the connected Vincere tenant. |
| `candidates.emailActivity.list` | `vincere.api.candidates.emailActivity.list` | `read` | Get email activity information for a specific candidate including last received and sent email dates. |
| `candidates.file.create` | `vincere.api.candidates.file.create` | `destructive` | Upload a Candidate document (Resume, offer letter, ...). |
| `candidates.file.createUrl` | `vincere.api.candidates.file.createUrl` | `destructive` | Upload a Candidate Reference Web Link. |
| `candidates.file.delete` | `vincere.api.candidates.file.delete` | `destructive` | Candidate's document for the connected Vincere tenant. |
| `candidates.file.deleteUrl` | `vincere.api.candidates.file.deleteUrl` | `destructive` | Delete all documents of candidate. |
| `candidates.file.get` | `vincere.api.candidates.file.get` | `read` | Get candidate's document detail. The url will be hidden if the user does not have permission to view the document. |
| `candidates.file.update` | `vincere.api.candidates.file.update` | `destructive` | Update a candidate document. |
| `candidates.files.list` | `vincere.api.candidates.files.list` | `read` | Get detail of all documents. The url will be hidden if the user does not have permission to view the document. |
| `candidates.files.listCustomerPortal` | `vincere.api.candidates.files.listCustomerPortal` | `read` | Get detail of all candidate's documents which have Customer Portal attribute turned on. |
| `candidates.functionalexpertise.listSubfunctionalexpertises` | `vincere.api.candidates.functionalexpertise.listSubfunctionalexpertises` | `read` | Get a list of a candidate's Subfunctional Expertise. |
| `candidates.functionalexpertise.updateSubfunctionalexpertises` | `vincere.api.candidates.functionalexpertise.updateSubfunctionalexpertises` | `write` | Link the Subfunctional Expertise Ids (in the request body) with a candidate. |
| `candidates.functionalexpertises.list` | `vincere.api.candidates.functionalexpertises.list` | `read` | Get a list of a candidate's functional expertise. |
| `candidates.functionalexpertises.update` | `vincere.api.candidates.functionalexpertises.update` | `write` | Link the Functional Expertise Ids (in the request body) with a candidate. |
| `candidates.functionalexpertises.updateSubfunctionalexpertises` | `vincere.api.candidates.functionalexpertises.updateSubfunctionalexpertises` | `write` | Link the functional expertise (in the request body) as well as its sub-functional expertise with a candidate. |
| `candidates.gdpr.listDetails` | `vincere.api.candidates.gdpr.listDetails` | `read` | Get candidate's GDPR compliance details. |
| `candidates.gdpr.listDetailsGetBulkCandidateGdprDetails` | `vincere.api.candidates.gdpr.listDetailsGetBulkCandidateGdprDetails` | `read` | Get bulk candidate's GDPR compliance details. |
| `candidates.gdpr.updateDetails` | `vincere.api.candidates.gdpr.updateDetails` | `destructive` | Update an existing candidate's GDPR compliance details. |
| `candidates.get` | `vincere.api.candidates.get` | `read` | Get a specific candidate. |
| `candidates.getEncodeDecodeId.list` | `vincere.api.candidates.getEncodeDecodeId.list` | `read` | Encode or decode <code>candidate_id</code>. If input is number, it will be encoded to string, if it is string will be decoded back to id. |
| `candidates.hotperiod.update` | `vincere.api.candidates.hotperiod.update` | `write` | Set a candidate as hot candidate in a number of days. |
| `candidates.industries.list` | `vincere.api.candidates.industries.list` | `read` | Get candidate's industries. |
| `candidates.industries.update` | `vincere.api.candidates.industries.update` | `write` | Link the industries whose Ids are in the request body with the candidate. |
| `candidates.languageskills.list` | `vincere.api.candidates.languageskills.list` | `read` | Get candidate's language skill(s). |
| `candidates.languageskills.update` | `vincere.api.candidates.languageskills.update` | `write` | Update a candidate's language skill(s). This method will replace all of the candidate's language skill(s). |
| `candidates.notes.create` | `vincere.api.candidates.notes.create` | `write` | Add a new note into candidate. |
| `candidates.notes.delete` | `vincere.api.candidates.notes.delete` | `destructive` | Delete an existing candidate note. |
| `candidates.notes.list` | `vincere.api.candidates.notes.list` | `read` | Candidate notes for the connected Vincere tenant. |
| `candidates.notes.update` | `vincere.api.candidates.notes.update` | `write` | Update an existing candidate note. |
| `candidates.owners.create` | `vincere.api.candidates.owners.create` | `write` | User can have multiple candidate's owners n Vincere. |
| `candidates.owners.list` | `vincere.api.candidates.owners.list` | `read` | Get owners of the candidate. |
| `candidates.owners.update` | `vincere.api.candidates.owners.update` | `write` | Create or re-create the owners of candidate for the connected Vincere tenant. |
| `candidates.personallocation.list` | `vincere.api.candidates.personallocation.list` | `read` | Get candidate's personal location. |
| `candidates.personallocation.update` | `vincere.api.candidates.personallocation.update` | `write` | Create or update personal location of the candidate. |
| `candidates.photo.create` | `vincere.api.candidates.photo.create` | `write` | Upload a Candidate photo. |
| `candidates.placementstatus.list` | `vincere.api.candidates.placementstatus.list` | `read` | Get candidate's placement status. |
| `candidates.replace` | `vincere.api.candidates.replace` | `write` | Updates an existing candidate. |
| `candidates.search.search` | `vincere.api.candidates.search.search` | `read` | Return a list of candidate records matched with the search criterias. |
| `candidates.subindustries.list` | `vincere.api.candidates.subindustries.list` | `read` | Get candidate's sub-industries. |
| `candidates.subindustries.update` | `vincere.api.candidates.subindustries.update` | `write` | Set all industry and child sub-industry values for a candidate. |
| `candidates.update` | `vincere.api.candidates.update` | `write` | Updates partial candidate information on an existing candidate. |
| `candidates.visaRestriction.update` | `vincere.api.candidates.visaRestriction.update` | `destructive` | Sets the visa restriction type for an existing candidate. |
| `candidates.webapp.listUrl` | `vincere.api.candidates.webapp.listUrl` | `read` | Get the url of the candidate detail page. |
| `candidates.workexperiences.create` | `vincere.api.candidates.workexperiences.create` | `write` | Add to the candidate's work experiences. |
| `candidates.workexperiences.list` | `vincere.api.candidates.workexperiences.list` | `read` | Get work experiences of the candidate. |
| `candidates.workexperiences.update` | `vincere.api.candidates.workexperiences.update` | `write` | Create or update the work history of a candidate. |
| `companies.activities.create` | `vincere.api.companies.activities.create` | `write` | Search activities linked to a Company. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `companies.branches.list` | `vincere.api.companies.branches.list` | `read` | Branches for the connected Vincere tenant. |
| `companies.branches.update` | `vincere.api.companies.branches.update` | `write` | Set branches for a company. |
| `companies.brands.list` | `vincere.api.companies.brands.list` | `read` | Brands for the connected Vincere tenant. |
| `companies.brands.update` | `vincere.api.companies.brands.update` | `write` | Set brands for a company. |
| `companies.companystatus.list` | `vincere.api.companies.companystatus.list` | `read` | Company status for the connected Vincere tenant. |
| `companies.companystatus.update` | `vincere.api.companies.companystatus.update` | `write` | Update status of a company. |
| `companies.create` | `vincere.api.companies.create` | `write` | Posting companys to the Company endpoint creates the companys. Company_name is required. A new Billing Address location will be created automatically if billing details are included. |
| `companies.customfields.list` | `vincere.api.companies.customfields.list` | `read` | Custom fields for the connected Vincere tenant. |
| `companies.customfields.update` | `vincere.api.companies.customfields.update` | `write` | Create or update custom fields of the company. All the existing custom fields of company will be replaced by the data given in the request body. |
| `companies.deals.list` | `vincere.api.companies.deals.list` | `read` | Filter deal list by company ID for the connected Vincere tenant. |
| `companies.delete` | `vincere.api.companies.delete` | `destructive` | Delete a specific company. The company must not linked to any contact. |
| `companies.file.create` | `vincere.api.companies.file.create` | `destructive` | Upload a Company document (Resume, offer letter, ...). |
| `companies.file.delete` | `vincere.api.companies.file.delete` | `destructive` | Company's document for the connected Vincere tenant. |
| `companies.file.get` | `vincere.api.companies.file.get` | `read` | Get company's document detail. The url will be hidden if the user does not have permission to view the document. |
| `companies.files.list` | `vincere.api.companies.files.list` | `read` | Get detail of all documents. The url will be hidden if the user does not have permission to view the document. |
| `companies.firstlocation.list` | `vincere.api.companies.firstlocation.list` | `read` | Get first company location. |
| `companies.get` | `vincere.api.companies.get` | `read` | Company details for the connected Vincere tenant. |
| `companies.industries.list` | `vincere.api.companies.industries.list` | `read` | Get company's industries. |
| `companies.industries.update` | `vincere.api.companies.industries.update` | `write` | Link the industries whose Ids are in the request body with the company. |
| `companies.location.create` | `vincere.api.companies.location.create` | `write` | Create company location for the connected Vincere tenant. |
| `companies.location.delete` | `vincere.api.companies.location.delete` | `destructive` | Delete a specific location. |
| `companies.location.get` | `vincere.api.companies.location.get` | `read` | The location of the company. |
| `companies.location.update` | `vincere.api.companies.location.update` | `write` | Update the details of the given location of the company. |
| `companies.locations.create` | `vincere.api.companies.locations.create` | `write` | The company locations whose ids are in the request body. An id that does not exist, and a location whose company has been deleted, are omitted from the response, so the response can hold fewer locations than the number of ids requested. |
| `companies.locations.list` | `vincere.api.companies.locations.list` | `read` | The locations of the company. |
| `companies.logo.list` | `vincere.api.companies.logo.list` | `read` | Company's logo for the connected Vincere tenant. |
| `companies.logo.update` | `vincere.api.companies.logo.update` | `write` | Upload new logo for the company for the connected Vincere tenant. |
| `companies.search.search` | `vincere.api.companies.search.search` | `read` | Return a list of company records matched with the search criterias. |
| `companies.subindustries.list` | `vincere.api.companies.subindustries.list` | `read` | Get company's sub-industries. |
| `companies.subindustries.update` | `vincere.api.companies.subindustries.update` | `write` | Set all industry and child sub-industry values for a company. |
| `companies.update` | `vincere.api.companies.update` | `write` | Updates an existing company. The provide billing details will be set in the first of primary Billing Address location, first Billing Address location, or a new Billing Address location. |
| `contacts.activities.create` | `vincere.api.contacts.activities.create` | `write` | Search activities linked to a Contact. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `contacts.branches.list` | `vincere.api.contacts.branches.list` | `read` | Branches for the connected Vincere tenant. |
| `contacts.branches.update` | `vincere.api.contacts.branches.update` | `write` | Set branches for a contact. |
| `contacts.brands.list` | `vincere.api.contacts.brands.list` | `read` | Brands for the connected Vincere tenant. |
| `contacts.brands.update` | `vincere.api.contacts.brands.update` | `write` | Set brands for a contact. |
| `contacts.contactstatus.list` | `vincere.api.contacts.contactstatus.list` | `read` | Contact status for the connected Vincere tenant. |
| `contacts.contactstatus.update` | `vincere.api.contacts.contactstatus.update` | `write` | Update status of a contact. |
| `contacts.create` | `vincere.api.contacts.create` | `write` | Create contact for the connected Vincere tenant. |
| `contacts.customfields.list` | `vincere.api.contacts.customfields.list` | `read` | Get contact's custom fields. |
| `contacts.customfields.update` | `vincere.api.contacts.customfields.update` | `write` | Create or update custom fields of the contact. All the existing custom fields of contact will be replaced by the data given in the request body. |
| `contacts.deals.list` | `vincere.api.contacts.deals.list` | `read` | Return deals list deals. |
| `contacts.delete` | `vincere.api.contacts.delete` | `destructive` | Delete a specific contact. Only possible if the contact is not associated with any jobs. |
| `contacts.emailActivity.list` | `vincere.api.contacts.emailActivity.list` | `read` | Get email activity information for a specific contact including last received and sent email dates. |
| `contacts.externalmap.update` | `vincere.api.contacts.externalmap.update` | `write` | Set a contact as hot contact in a number of days. |
| `contacts.file.create` | `vincere.api.contacts.file.create` | `destructive` | Upload a Contact document (Resume, offer letter, ...). |
| `contacts.file.delete` | `vincere.api.contacts.file.delete` | `destructive` | Contact's document for the connected Vincere tenant. |
| `contacts.file.get` | `vincere.api.contacts.file.get` | `read` | Get contact's document detail. The url will be hidden if the user does not have permission to view the document. |
| `contacts.files.list` | `vincere.api.contacts.files.list` | `read` | Get detail of all documents. The url will be hidden if the user does not have permission to view the document. |
| `contacts.firstlocation.update` | `vincere.api.contacts.firstlocation.update` | `write` | Get first contact work location. |
| `contacts.functionalexpertise.listSubfunctionalexpertises` | `vincere.api.contacts.functionalexpertise.listSubfunctionalexpertises` | `read` | Get a list of contact's sub-functional expertise. |
| `contacts.functionalexpertise.updateSubfunctionalexpertises` | `vincere.api.contacts.functionalexpertise.updateSubfunctionalexpertises` | `write` | Link the Subfunctional Expertise Ids (in the request body) with a contact. |
| `contacts.functionalexpertises.list` | `vincere.api.contacts.functionalexpertises.list` | `read` | Get a list of contact's Functional Expertise. |
| `contacts.functionalexpertises.update` | `vincere.api.contacts.functionalexpertises.update` | `write` | Link the Functional Expertise Ids (in the request body) with a contact. |
| `contacts.functionalexpertises.updateSubfunctionalexpertises` | `vincere.api.contacts.functionalexpertises.updateSubfunctionalexpertises` | `write` | Link the Functional Expertise (in the request body) as well as its Subfunctional Expertise with a contact. |
| `contacts.get` | `vincere.api.contacts.get` | `read` | Contact details for the connected Vincere tenant. |
| `contacts.hotperiod.update` | `vincere.api.contacts.hotperiod.update` | `write` | Set a contact as hot contact in a number of days. |
| `contacts.industries.list` | `vincere.api.contacts.industries.list` | `read` | Get contact's industries. |
| `contacts.industries.update` | `vincere.api.contacts.industries.update` | `write` | Link the industries whose Ids are in the request body with the contact. |
| `contacts.jobs.list` | `vincere.api.contacts.jobs.list` | `read` | Get the jobs that linked to the given contact. |
| `contacts.patch` | `vincere.api.contacts.patch` | `write` | Update Partially a specific contact. |
| `contacts.personallocation.list` | `vincere.api.contacts.personallocation.list` | `read` | Get contact's personal location. |
| `contacts.personallocation.update` | `vincere.api.contacts.personallocation.update` | `write` | Create or update personal location of the contact. |
| `contacts.photo.list` | `vincere.api.contacts.photo.list` | `read` | Contact's photo for the connected Vincere tenant. |
| `contacts.photo.update` | `vincere.api.contacts.photo.update` | `write` | Upload new photo for the contact for the connected Vincere tenant. |
| `contacts.search.search` | `vincere.api.contacts.search.search` | `read` | Return a list of contact records matched with the search criterias. |
| `contacts.subindustries.list` | `vincere.api.contacts.subindustries.list` | `read` | Get contact's sub-industries. |
| `contacts.subindustries.update` | `vincere.api.contacts.subindustries.update` | `write` | Set all industry and child sub-industry values for a contact. |
| `contacts.update` | `vincere.api.contacts.update` | `write` | Updates an existing contact. |
| `contacts.webapp.listUrl` | `vincere.api.contacts.webapp.listUrl` | `read` | Get the url of the contact detail page. |
| `contacts.worklocations.create` | `vincere.api.contacts.worklocations.create` | `write` | Create new work locations for the Contact as well as its Company. |
| `contacts.worklocations.list` | `vincere.api.contacts.worklocations.list` | `read` | Get contact's personal location. |
| `contacts.worklocations.update` | `vincere.api.contacts.worklocations.update` | `write` | Replace all work locations of the Contact by the given list of company locations. |
| `distributionLists.contact.getUser` | `vincere.api.distributionLists.contact.getUser` | `read` | Get distribution lists of a contact based on user's permission. |
| `distributionLists.contact.updateUser` | `vincere.api.distributionLists.contact.updateUser` | `write` | Update list of distribution list of a contact based on user's permission. |
| `distributionLists.getContacts.create` | `vincere.api.distributionLists.getContacts.create` | `write` | Get list of contacts by a distribution list. |
| `distributionLists.user.get` | `vincere.api.distributionLists.user.get` | `read` | Get distribution lists a user can use to add contacts to. |
| `distributionLists.user.listContacts` | `vincere.api.distributionLists.user.listContacts` | `read` | Get list of contact details by a distribution list and user. |
| `emailSubscriptions.subscription.update` | `vincere.api.emailSubscriptions.subscription.update` | `destructive` | Update email subscription status for the connected Vincere tenant. |
| `files.converter.createHtml` | `vincere.api.files.converter.createHtml` | `destructive` | Convert a document to HTML content for the connected Vincere tenant. |
| `files.parse.create` | `vincere.api.files.parse.create` | `destructive` | Parse a resume using Daxtra parsing and we will return a candidate json object. Warning: this API will consume your Auto Parsed credits. |
| `invoices.documents.list` | `vincere.api.invoices.documents.list` | `read` | Get invoice documents for the connected Vincere tenant. |
| `invoices.filter.countCount` | `vincere.api.invoices.filter.countCount` | `read` | Count total number of invoices by the given filter. |
| `invoices.filter.search` | `vincere.api.invoices.filter.search` | `read` | Search invoices by the given filter. |
| `invoices.get` | `vincere.api.invoices.get` | `read` | Get invoice details for the connected Vincere tenant. |
| `invoices.info.list` | `vincere.api.invoices.info.list` | `read` | The endpoint will provide the invoice's detail, items and documents. |
| `invoices.items.list` | `vincere.api.invoices.items.list` | `read` | Get invoice items for the connected Vincere tenant. |
| `jobs.activities.create` | `vincere.api.jobs.activities.create` | `write` | Search activities linked to a Position. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `jobs.application.countStageCount` | `vincere.api.jobs.application.countStageCount` | `read` | Get the number of job's applications which are in the given stages. |
| `jobs.application.createStageList` | `vincere.api.jobs.application.createStageList` | `write` | Get job's applications which are in the given stages. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `jobs.applications.list` | `vincere.api.jobs.applications.list` | `read` | Get job's applications. Each call returns a slice of maximum 25 applications. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `jobs.branches.list` | `vincere.api.jobs.branches.list` | `read` | Branches for the connected Vincere tenant. |
| `jobs.branches.update` | `vincere.api.jobs.branches.update` | `write` | Branches for the connected Vincere tenant. |
| `jobs.brands.list` | `vincere.api.jobs.brands.list` | `read` | Brands for the connected Vincere tenant. |
| `jobs.brands.update` | `vincere.api.jobs.brands.update` | `write` | Brands for the connected Vincere tenant. |
| `jobs.compensation.list` | `vincere.api.jobs.compensation.list` | `read` | Get a specific job compensation. |
| `jobs.compensation.update` | `vincere.api.jobs.compensation.update` | `destructive` | Create or update position Compensation. |
| `jobs.create` | `vincere.api.jobs.create` | `destructive` | Posting to Job endpoint creates the job. job_title is required. Either contact_id or contact_external_id need to be specified. |
| `jobs.customfields.list` | `vincere.api.jobs.customfields.list` | `read` | Custom fields for the connected Vincere tenant. |
| `jobs.customfields.update` | `vincere.api.jobs.customfields.update` | `write` | Create or update custom fields of the job. All the existing custom fields of job will be replaced by the data given in the request body. |
| `jobs.file.create` | `vincere.api.jobs.file.create` | `destructive` | Upload a Job document (Resume, offer letter, ...). |
| `jobs.file.delete` | `vincere.api.jobs.file.delete` | `destructive` | Job's document for the connected Vincere tenant. |
| `jobs.file.get` | `vincere.api.jobs.file.get` | `read` | Get job's document detail. The url will be hidden if the user does not have permission to view the document. |
| `jobs.files.list` | `vincere.api.jobs.files.list` | `read` | get detail of all documents. The url will be hidden if the user does not have permission to view the document. |
| `jobs.functionalexpertise.listSubfunctionalexpertises` | `vincere.api.jobs.functionalexpertise.listSubfunctionalexpertises` | `read` | Get contact's subfunctional expertises. |
| `jobs.functionalexpertise.updateSubfunctionalexpertises` | `vincere.api.jobs.functionalexpertise.updateSubfunctionalexpertises` | `write` | Link the subfunctional expertises whose Ids are in the request body with the job. |
| `jobs.functionalexpertises.list` | `vincere.api.jobs.functionalexpertises.list` | `read` | Get job's functional expertises. |
| `jobs.functionalexpertises.update` | `vincere.api.jobs.functionalexpertises.update` | `write` | Link the functional expertises whose Ids are in the request body with the job. |
| `jobs.functionalexpertises.updateSubfunctionalexpertises` | `vincere.api.jobs.functionalexpertises.updateSubfunctionalexpertises` | `write` | Link the Functional Expertise (in the request body) as well as its Subfunctional Expertise with a job. |
| `jobs.get` | `vincere.api.jobs.get` | `read` | View A Job for the connected Vincere tenant. |
| `jobs.logo.list` | `vincere.api.jobs.logo.list` | `read` | Job's company logo for the connected Vincere tenant. |
| `jobs.onboarding.listRequireddocuments` | `vincere.api.jobs.onboarding.listRequireddocuments` | `read` | Get job's required documents for onboarding. |
| `jobs.owners.list` | `vincere.api.jobs.owners.list` | `read` | Job's owners for the connected Vincere tenant. |
| `jobs.owners.update` | `vincere.api.jobs.owners.update` | `write` | Link the owners whose Ids are in the request body with the job. |
| `jobs.placements.list` | `vincere.api.jobs.placements.list` | `read` | Get a specific job placements. Each call returns a slice of maximum 25 placements. |
| `jobs.positionstatus.list` | `vincere.api.jobs.positionstatus.list` | `read` | Position status for the connected Vincere tenant. |
| `jobs.positionstatus.update` | `vincere.api.jobs.positionstatus.update` | `write` | Update status of a position. |
| `jobs.ratingskill.update` | `vincere.api.jobs.ratingskill.update` | `write` | Edit the rating skill of the job. |
| `jobs.ratingskills.list` | `vincere.api.jobs.ratingskills.list` | `read` | Get rating skills of the job. |
| `jobs.ratingskills.update` | `vincere.api.jobs.ratingskills.update` | `write` | Set the given rating skills to the job. |
| `jobs.screeningquestion.update` | `vincere.api.jobs.screeningquestion.update` | `write` | Edit the screening question of the job. |
| `jobs.screeningquestions.list` | `vincere.api.jobs.screeningquestions.list` | `read` | Get screening questions of the job. |
| `jobs.screeningquestions.update` | `vincere.api.jobs.screeningquestions.update` | `write` | Set the given screening questions to the job. |
| `jobs.search.search` | `vincere.api.jobs.search.search` | `read` | Return a list of job records matched with the search criterias. |
| `jobs.subindustries.list` | `vincere.api.jobs.subindustries.list` | `read` | Get position's sub-industries. |
| `jobs.subindustries.update` | `vincere.api.jobs.subindustries.update` | `write` | Set all industry and child sub-industry values for a job. Cannot set more than 1 industry per job. |
| `jobs.unlinkDeal.update` | `vincere.api.jobs.unlinkDeal.update` | `write` | Remove relation from job to deal. |
| `jobs.update` | `vincere.api.jobs.update` | `destructive` | Update job for the connected Vincere tenant. |
| `placements.acceptoffer.create` | `vincere.api.placements.acceptoffer.create` | `destructive` | Accept an offer for the connected Vincere tenant. |
| `placements.branches.list` | `vincere.api.placements.branches.list` | `read` | Get placement's branches. |
| `placements.branches.update` | `vincere.api.placements.branches.update` | `destructive` | Update placement's branches for the connected Vincere tenant. |
| `placements.candidatedetail.list` | `vincere.api.placements.candidatedetail.list` | `read` | Get a specific placement's candidate. |
| `placements.candidatedetail.update` | `vincere.api.placements.candidatedetail.update` | `destructive` | Updates an existing placement. |
| `placements.companydetail.list` | `vincere.api.placements.companydetail.list` | `read` | Get a specific placement - company client detail. The billing details of the primary Billing Address will be returned by default. |
| `placements.companydetail.update` | `vincere.api.placements.companydetail.update` | `destructive` | Updates an existing placement The provide billing details will be set in the first of primary Billing Address location, first Billing Address location, or a new Billing Address location associated with the company. |
| `placements.costofsales.list` | `vincere.api.placements.costofsales.list` | `read` | Get a specific placement's cost of sales. |
| `placements.costofsales.update` | `vincere.api.placements.costofsales.update` | `destructive` | Update a specific placement's cost of sales. |
| `placements.customfields.list` | `vincere.api.placements.customfields.list` | `read` | Get placement's custom fields. |
| `placements.customfields.update` | `vincere.api.placements.customfields.update` | `destructive` | Create or update custom fields of the placement. All the existing custom fields of placement will be replaced by the data given in the request body. |
| `placements.get` | `vincere.api.placements.get` | `read` | Get a specific placement. |
| `placements.invoices.list` | `vincere.api.placements.invoices.list` | `read` | Get placement's invoices. |
| `placements.jobsite.list` | `vincere.api.placements.jobsite.list` | `read` | GEt placement's job sites. |
| `placements.myob.list` | `vincere.api.placements.myob.list` | `read` | Get a specific placement's myobs. |
| `placements.myob.update` | `vincere.api.placements.myob.update` | `destructive` | Update a specific placement's myobs. |
| `placements.otherinvoiceitems.list` | `vincere.api.placements.otherinvoiceitems.list` | `read` | Get a specific placement's other invoice items. |
| `placements.otherinvoiceitems.update` | `vincere.api.placements.otherinvoiceitems.update` | `destructive` | Update a specific placement's other invoice items. |
| `placements.placementinvoicedetail.list` | `vincere.api.placements.placementinvoicedetail.list` | `read` | Get a specific placement's details. |
| `placements.placementinvoicedetail.update` | `vincere.api.placements.placementinvoicedetail.update` | `destructive` | Update a specific placement's details. |
| `placements.profitsplits.list` | `vincere.api.placements.profitsplits.list` | `read` | Get a specific placement's revenue shares. |
| `placements.profitsplits.update` | `vincere.api.placements.profitsplits.update` | `destructive` | Update a specific placement's revenue shares. |
| `placements.rejectoffer.create` | `vincere.api.placements.rejectoffer.create` | `destructive` | Reject an offer for the connected Vincere tenant. |
| `placements.renewaldate.update` | `vincere.api.placements.renewaldate.update` | `destructive` | Update placement's renewal dates for the connected Vincere tenant. |
| `placements.timesheet.list` | `vincere.api.placements.timesheet.list` | `read` | Get placement's timesheets. |
| `placements.yourcompanydetail.list` | `vincere.api.placements.yourcompanydetail.list` | `read` | Get a specific placement's your company detail. |
| `placements.yourcompanydetail.update` | `vincere.api.placements.yourcompanydetail.update` | `destructive` | Updates an existing placement's your company. |
| `reference.list` | `vincere.api.reference.list` | `read` | Get a reference list for all candidate sources. |
| `reference.listActivityCategories` | `vincere.api.reference.listActivityCategories` | `read` | Reference list for activity's categories which can be set to Comment, Task, Meeting. |
| `reference.listActivityKpis` | `vincere.api.reference.listActivityKpis` | `read` | Reference list for all KPI actions which can be used for the given main_entity_type. |
| `reference.listActivityMeetingRemindertimetypes` | `vincere.api.reference.listActivityMeetingRemindertimetypes` | `read` | Reference list for meeting reminder types for the connected Vincere tenant. |
| `reference.listActivityNames` | `vincere.api.reference.listActivityNames` | `read` | Get a reference list for all Activity names. |
| `reference.listActivityTaskRemindertimetypes` | `vincere.api.reference.listActivityTaskRemindertimetypes` | `read` | Reference list for task reminder types for the connected Vincere tenant. |
| `reference.listAmendmentReason` | `vincere.api.reference.listAmendmentReason` | `read` | Get a reference list for all amendment reasons. |
| `reference.listAstutepayperiods` | `vincere.api.reference.listAstutepayperiods` | `read` | Reference list for Astute pay cycle using on pay_cyle when Time management set is Astute Payroll. |
| `reference.listAstuterates` | `vincere.api.reference.listAstuterates` | `read` | Reference list for Astute Rate types using on compensation astute_rate_card. |
| `reference.listAstuterules` | `vincere.api.reference.listAstuterules` | `read` | Reference list for Astute rule types using on compensation astute_rule_group. |
| `reference.listBranches` | `vincere.api.reference.listBranches` | `read` | Reference list for all Branch in Vincere for the connected Vincere tenant. |
| `reference.listBrands` | `vincere.api.reference.listBrands` | `read` | Reference list for all Brand in Vincere for the connected Vincere tenant. |
| `reference.listCalculatecharges` | `vincere.api.reference.listCalculatecharges` | `read` | Reference list for Calculate charge types using on compensation calculate_charge_using. |
| `reference.listCandidateDocumenttypes` | `vincere.api.reference.listCandidateDocumenttypes` | `read` | Reference list for document types which can be used to upload document for candidate. |
| `reference.listCandidatefield` | `vincere.api.reference.listCandidatefield` | `read` | Get candidate's custom fields. |
| `reference.listCompanyfield` | `vincere.api.reference.listCompanyfield` | `read` | Get company's custom fields. |
| `reference.listCompanystages` | `vincere.api.reference.listCompanystages` | `read` | Ordered reference list of all company stages. |
| `reference.listComplianceConditions` | `vincere.api.reference.listComplianceConditions` | `read` | Get a reference list for all document compliance condition values. |
| `reference.listComplianceStatuses` | `vincere.api.reference.listComplianceStatuses` | `read` | Get a reference list for all document compliance status values. |
| `reference.listConsentToKeep` | `vincere.api.reference.listConsentToKeep` | `read` | Get a reference list for all consent to keep values. |
| `reference.listContactfield` | `vincere.api.reference.listContactfield` | `read` | Get contact's custom fields. |
| `reference.listContactstages` | `vincere.api.reference.listContactstages` | `read` | Reference list for all Contact Stage. The list is returned in the order from the first stage to the last stage. |
| `reference.listContractlengthtypes` | `vincere.api.reference.listContractlengthtypes` | `read` | Reference list for Contract length type using on compensation. |
| `reference.listCountries` | `vincere.api.reference.listCountries` | `read` | Get a reference list for all countries. |
| `reference.listCurrencies` | `vincere.api.reference.listCurrencies` | `read` | Get a reference list for all currencies. |
| `reference.listCustomStatusJob` | `vincere.api.reference.listCustomStatusJob` | `read` | Get a reference list for all job status values. |
| `reference.listDealAutoUpdateStatusTypes` | `vincere.api.reference.listDealAutoUpdateStatusTypes` | `read` | Get a reference list for all Deal auto update status types. |
| `reference.listDealfield` | `vincere.api.reference.listDealfield` | `read` | Get deal's custom fields. |
| `reference.listDealForecastFeeTypes` | `vincere.api.reference.listDealForecastFeeTypes` | `read` | Get a reference list for all Deal forecast fee types. |
| `reference.listDealStatuses` | `vincere.api.reference.listDealStatuses` | `read` | Get a reference list for all Deal statuses. |
| `reference.listDivisions` | `vincere.api.reference.listDivisions` | `read` | Reference list for all Division in Vincere for the connected Vincere tenant. |
| `reference.listEducationlevels` | `vincere.api.reference.listEducationlevels` | `read` | Get a reference list for all education levels. |
| `reference.listEmploymenttypes` | `vincere.api.reference.listEmploymenttypes` | `read` | Get a reference list for all employment types. |
| `reference.listExpires` | `vincere.api.reference.listExpires` | `read` | Get a reference list for all expires values. |
| `reference.listExplicitConsent` | `vincere.api.reference.listExplicitConsent` | `read` | Get a reference list for all explicit consent values. |
| `reference.listFeemodeltypes` | `vincere.api.reference.listFeemodeltypes` | `read` | Reference list for Fee Model types using on compensation Fee Model. |
| `reference.listGenders` | `vincere.api.reference.listGenders` | `read` | Get a reference list for all genders. |
| `reference.listGetContactsources` | `vincere.api.reference.listGetContactsources` | `read` | Get a reference list for all contact sources. |
| `reference.listGetFunctionalexpertises` | `vincere.api.reference.listGetFunctionalexpertises` | `read` | Get a reference list for all functional expertise. |
| `reference.listGetIndustries` | `vincere.api.reference.listGetIndustries` | `read` | Get a reference list for all industries. |
| `reference.listGetSubfunctionalexpertises` | `vincere.api.reference.listGetSubfunctionalexpertises` | `read` | Get a reference list for all sub-functional expertise. |
| `reference.listGetSubindustries` | `vincere.api.reference.listGetSubindustries` | `read` | Get a reference list for all Sub-Industries. |
| `reference.listInvoicePaymentstatuses` | `vincere.api.reference.listInvoicePaymentstatuses` | `read` | Get a reference list for all Invoice payment statuses. |
| `reference.listInvoiceStatuses` | `vincere.api.reference.listInvoiceStatuses` | `read` | Get a reference list for all Invoice statuses. |
| `reference.listInvoiceTypes` | `vincere.api.reference.listInvoiceTypes` | `read` | Get a reference list for all Invoice types. |
| `reference.listJobstatus` | `vincere.api.reference.listJobstatus` | `read` | Get a reference list for all job statuses. |
| `reference.listJobsubtypes` | `vincere.api.reference.listJobsubtypes` | `read` | Get a reference list for all job subtypes. |
| `reference.listJobtypes` | `vincere.api.reference.listJobtypes` | `read` | Get a reference list for all job types. |
| `reference.listKpiMainentitytypes` | `vincere.api.reference.listKpiMainentitytypes` | `read` | Reference list for main entity type which can be use to get corresponding reference list of KPI action. |
| `reference.listLanguagelevels` | `vincere.api.reference.listLanguagelevels` | `read` | Get a reference list for all language skill levels. |
| `reference.listLanguages` | `vincere.api.reference.listLanguages` | `read` | Get a reference list for all languages. |
| `reference.listLocations` | `vincere.api.reference.listLocations` | `read` | Reference list for all user Location in Vincere for the connected Vincere tenant. |
| `reference.listMaritalstatuses` | `vincere.api.reference.listMaritalstatuses` | `read` | Get a reference list for all marital status. |
| `reference.listMeetingstatuses` | `vincere.api.reference.listMeetingstatuses` | `read` | Get a reference list for all meeting status. |
| `reference.listNationalities` | `vincere.api.reference.listNationalities` | `read` | Get a reference list for all nationalities. |
| `reference.listObtainedThrough` | `vincere.api.reference.listObtainedThrough` | `read` | Get a reference list for all obtained through values. |
| `reference.listPaycalculations` | `vincere.api.reference.listPaycalculations` | `read` | Reference list for total pay calculation using on Compensation Contract at Total Pay Calculation. |
| `reference.listPayintervals` | `vincere.api.reference.listPayintervals` | `read` | Get a reference list for all job pay interval by specific language. |
| `reference.listPaymethods` | `vincere.api.reference.listPaymethods` | `read` | Reference list for Pay Method. |
| `reference.listPersonInformedHowToExerciseTheirRights` | `vincere.api.reference.listPersonInformedHowToExerciseTheirRights` | `read` | Get a reference list for all exercise rights values. |
| `reference.listPlacementfield` | `vincere.api.reference.listPlacementfield` | `read` | Get placement's custom fields. |
| `reference.listPositionfield` | `vincere.api.reference.listPositionfield` | `read` | Job's custom fields for the connected Vincere tenant. |
| `reference.listProfitSplitModes` | `vincere.api.reference.listProfitSplitModes` | `read` | Get a reference list for all profit split modes. |
| `reference.listRelocations` | `vincere.api.reference.listRelocations` | `read` | Get a reference list for all relocation potentials. |
| `reference.listRequestThrough` | `vincere.api.reference.listRequestThrough` | `read` | Get a reference list for all request through values. |
| `reference.listRightToRepresent` | `vincere.api.reference.listRightToRepresent` | `read` | Get a reference list for all right to represent values. |
| `reference.listSalarytypes` | `vincere.api.reference.listSalarytypes` | `read` | Get a reference list for all job salary types by specific language. |
| `reference.listStages` | `vincere.api.reference.listStages` | `read` | Get a reference list for all stages. |
| `reference.listStatusCandidate` | `vincere.api.reference.listStatusCandidate` | `read` | Get a reference list for all candidate status values. |
| `reference.listStatusCompany` | `vincere.api.reference.listStatusCompany` | `read` | Reference list for company statuses. |
| `reference.listStatusContact` | `vincere.api.reference.listStatusContact` | `read` | Get a reference list for all contact status values. |
| `reference.listSubfunctionalexpertises` | `vincere.api.reference.listSubfunctionalexpertises` | `read` | Get a reference list for all sub-functional expertise. |
| `reference.listSubindustries` | `vincere.api.reference.listSubindustries` | `read` | Get a reference list for all Sub-Industries given Industry ID. |
| `reference.listTeams` | `vincere.api.reference.listTeams` | `read` | Reference list for all Team in Vincere for the connected Vincere tenant. |
| `reference.listTimetypes` | `vincere.api.reference.listTimetypes` | `read` | Reference list for Time Management using on compensation Time Management. |
| `reference.listUserDocumenttypes` | `vincere.api.reference.listUserDocumenttypes` | `read` | Reference list of document types that can be used to upload documents for a candidate, based on the user's permissions. |
| `reports.statistics.list` | `vincere.api.reports.statistics.list` | `read` | Get statistics of a user in given period. If the request parameter consultant_id is not specified, it means all consultants are selected. Note: for the list of allowable users to filter by, please call to this api. |
| `reports.statistics.listFilters` | `vincere.api.reports.statistics.listFilters` | `read` | Get values that can be used as filter values for this api. |
| `settings.offerapproval.list` | `vincere.api.settings.offerapproval.list` | `read` | return the offer approval system option value. |
| `talentPools.candidate.getUser` | `vincere.api.talentPools.candidate.getUser` | `read` | Get talent pools of a candidate based on user's permission. |
| `talentPools.candidate.updateUser` | `vincere.api.talentPools.candidate.updateUser` | `write` | Update list of talent pools of a candidate based on user's permission. |
| `talentPools.getCandidates.create` | `vincere.api.talentPools.getCandidates.create` | `write` | Get list of candidates by a talent pool. |
| `talentPools.user.get` | `vincere.api.talentPools.user.get` | `read` | Get talent pools a user can use to add candidates to. |
| `talentPools.user.listCandidates` | `vincere.api.talentPools.user.listCandidates` | `read` | Get list of candidate details by a talent pool and user. |
| `timesheets.filter.search` | `vincere.api.timesheets.filter.search` | `read` | Search timesheets by the given filter. Each call returns a slice of maximum 25 timesheets. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, repeat the call with the index of the next slice. |
| `umbrellaCompanies.get` | `vincere.api.umbrellaCompanies.get` | `read` | Get a specific umbrella company. |
| `umbrellaCompanies.umbrellacompanies.list` | `vincere.api.umbrellaCompanies.umbrellacompanies.list` | `read` | Get Umbrella companies. Each call returns a slice of maximum 25 umbrella companies. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `users.activities.create` | `vincere.api.users.activities.create` | `write` | Search activities linked to a User. Each call returns a slice of maximum 25 activities. Each slice has its index and a field to indicate if it is the last slice. To get the next slice, need to repeat the call with the index of the next slice. |
| `users.approvers.list` | `vincere.api.users.approvers.list` | `read` | All approvers for the connected Vincere tenant. |
| `users.exists.list` | `vincere.api.users.exists.list` | `read` | Check if a user exists for the connected Vincere tenant. |
| `users.list` | `vincere.api.users.list` | `read` | A user by email for the connected Vincere tenant. |
| `users.me.list` | `vincere.api.users.me.list` | `read` | Current user for the connected Vincere tenant. |
| `users.photo.create` | `vincere.api.users.photo.create` | `write` | Upload new user photo for the connected Vincere tenant. |
| `users.search.search` | `vincere.api.users.search.search` | `read` | Return a list of user records matched with the search criterias. |
| `users.summaries.list` | `vincere.api.users.summaries.list` | `read` | Get users whose name contains a word start with the given value. |
| `users.summaries.listActive` | `vincere.api.users.summaries.listActive` | `read` | Get all active users with their summary information. |
| `users.summaries.listAdministrator` | `vincere.api.users.summaries.listAdministrator` | `read` | Get all administrator users with their summary information. |
| `users.summaries.listAll` | `vincere.api.users.summaries.listAll` | `read` | Get all users with their summary information. |
| `visaSettings.filter.list` | `vincere.api.visaSettings.filter.list` | `read` | Returns the visa restriction templates configured for the environment, filtered by name and ordered by name (A-Z) then code. Requires the `CANDIDATE_VISA_RESTRICTION` feature to be enabled for the environment; when it is disabled the endpoint responds with `400` and error code `FEATURE_NOT_ENABLED`. |
| `webhooks.consumeFailedDeliveries` | `vincere.api.webhooks.consumeFailedDeliveries` | `destructive` | This action will consume failed deliveries from their DLQ (dead-letter queue). Once you call it the messages that are returned to you cannot be fetched again. |
| `webhooks.create` | `vincere.api.webhooks.create` | `destructive` | Create a webhook subscription that will power delivery of all subscribed webhook events to a supplied webhook URL. |
| `webhooks.delete` | `vincere.api.webhooks.delete` | `destructive` | Delete a specific webhook. |
| `webhooks.list` | `vincere.api.webhooks.list` | `read` | Return the list of registered webhooks matched with the filter. |
| `webhooks.update` | `vincere.api.webhooks.update` | `destructive` | Update a event of a specific webhook for the connected Vincere tenant. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vincere

## License

Apache-2.0
