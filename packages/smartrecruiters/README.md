# @corsair-dev/smartrecruiters

Work with SmartRecruiters jobs, candidates, applications, interviews, offers and webhooks (268 operations).

## Install

```bash
pnpm add @corsair-dev/smartrecruiters
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessGroups.create` | `smartrecruiters.api.accessGroups.create` | `write` | Create access group. Creates new access group with given properties and criteria. |
| `accessGroups.delete` | `smartrecruiters.api.accessGroups.delete` | `destructive` | Delete access group. Deletes access group by id. |
| `accessGroups.get` | `smartrecruiters.api.accessGroups.get` | `read` | Get access group. Gets access group with given id. |
| `accessGroups.list` | `smartrecruiters.api.accessGroups.list` | `read` | List access groups. Lists access groups using pagination. |
| `accessGroups.update` | `smartrecruiters.api.accessGroups.update` | `destructive` | Update access group. Updates access group by id. The criteria set which jobs and candidates every member of the group can see. |
| `approvals.addComment` | `smartrecruiters.api.approvals.addComment` | `write` | Add comment to given approval request. |
| `approvals.approve` | `smartrecruiters.api.approvals.approve` | `destructive` | Approve the approval request by id. The decision is recorded for the approver and moves the request on. |
| `approvals.create` | `smartrecruiters.api.approvals.create` | `destructive` | Create approval request. The new approval request will be created based on approval request with provided baseId. If base approval request is pending, it will be abandoned. The newly created request will contain new id, type, decision mode and steps, as well as PENDING statuses and decisions. It abandons the pending request it is based on and asks the approvers for a decision. |
| `approvals.get` | `smartrecruiters.api.approvals.get` | `read` | Get approval request by id. |
| `approvals.list` | `smartrecruiters.api.approvals.list` | `read` | Get pending approvals requests where you are an approver. The max number of returned approval requests is 100. |
| `approvals.listComments` | `smartrecruiters.api.approvals.listComments` | `read` | Get comments for given approval request. |
| `approvals.reject` | `smartrecruiters.api.approvals.reject` | `destructive` | Reject the approval request by id. The decision is recorded for the approver and closes the request. |
| `assessmentOrders.list` | `smartrecruiters.api.assessmentOrders.list` | `read` | Retrieves all assessment orders for specified application. |
| `auditEvents.list` | `smartrecruiters.api.auditEvents.list` | `read` | List audit events. The ADMINISTRATOR role is required to access the Audit API. Data collected via the Audit API will be retained at least 26 months. When eventDateAfter and eventDateBefore are not set, by default, the time range is set to the last 7 days. |
| `candidateAttachments.createForJob` | `smartrecruiters.api.candidateAttachments.createForJob` | `write` | Attach file to candidate in context of given job. |
| `candidateAttachments.delete` | `smartrecruiters.api.candidateAttachments.delete` | `destructive` | Delete a candidate attachment by its id. |
| `candidateAttachments.get` | `smartrecruiters.api.candidateAttachments.get` | `read` | Get candidate's attachment. |
| `candidateAttachments.list` | `smartrecruiters.api.candidateAttachments.list` | `read` | Get list candidate's attachments. Get list of candidate's attachments. |
| `candidateAttachments.listForJob` | `smartrecruiters.api.candidateAttachments.listForJob` | `read` | Get list of candidate's attachments in context of given job. |
| `candidateProperties.createValue` | `smartrecruiters.api.candidateProperties.createValue` | `write` | Create candidate property value for selection type property types (SINGLE_SELECT and MULTI_SELECT). [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidateProperties.deleteValue` | `smartrecruiters.api.candidateProperties.deleteValue` | `destructive` | Remove candidate property value label. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidateProperties.get` | `smartrecruiters.api.candidateProperties.get` | `read` | Get candidate property details and its configuration by id. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidateProperties.getValue` | `smartrecruiters.api.candidateProperties.getValue` | `read` | Get Candidate Property value by its id. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidateProperties.list` | `smartrecruiters.api.candidateProperties.list` | `read` | Get a list of available candidate properties. Get all candidate properties and their configuration for a company. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidateProperties.listValues` | `smartrecruiters.api.candidateProperties.listValues` | `read` | Get Candidate Property values. Lists all available values for given candidate property id. This endpoint is available only for selection-type candidate property types (SINGLE_SELECT and MULTI_SELECT). [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidateProperties.updateValue` | `smartrecruiters.api.candidateProperties.updateValue` | `write` | Update candidate property value label. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidates.addTags` | `smartrecruiters.api.candidates.addTags` | `write` | Add tags to a candidate. Add new tags to a given candidate. It doesn't replace existing tags. |
| `candidates.create` | `smartrecruiters.api.candidates.create` | `write` | Create a new candidate and assign to a Talent Pool. Tracking candidate source When adding a new candidate, it's very important you track its source appropriately. |
| `candidates.createForJob` | `smartrecruiters.api.candidates.createForJob` | `write` | Create a new candidate and assign to a job. Tracking candidate source When adding a new candidate, it's very important you track its source appropriately. |
| `candidates.createFromResume` | `smartrecruiters.api.candidates.createFromResume` | `write` | Parse a resume, create a candidate and assign to a Talent Pool. |
| `candidates.createFromResumeForJob` | `smartrecruiters.api.candidates.createFromResumeForJob` | `write` | Parse a resume, create a candidate and assign to a job. |
| `candidates.delete` | `smartrecruiters.api.candidates.delete` | `destructive` | Delete a candidate by their id. |
| `candidates.deleteApplication` | `smartrecruiters.api.candidates.deleteApplication` | `destructive` | Delete candidate's application to a job. |
| `candidates.deleteTags` | `smartrecruiters.api.candidates.deleteTags` | `destructive` | Delete tags for a candidate. Delete tags for a given candidate. All tags associated with a candidate are removed. |
| `candidates.get` | `smartrecruiters.api.candidates.get` | `read` | Get details of a candidate. |
| `candidates.getApplication` | `smartrecruiters.api.candidates.getApplication` | `read` | Get details of a candidate's application to a job. |
| `candidates.getConsentStatus` | `smartrecruiters.api.candidates.getConsentStatus` | `read` | Status of candidate consent. Get candidate consent status. |
| `candidates.getOnboardingStatus` | `smartrecruiters.api.candidates.getOnboardingStatus` | `read` | Get Onboarding Status for a candidate associated with given job. |
| `candidates.getProperties` | `smartrecruiters.api.candidates.getProperties` | `read` | Get candidate property values for a candidate's job. Returns {} when there is no value set for a candidate property. [ALPHA] MULTI_SELECT is available to a limited set of customers under early access. |
| `candidates.getScreeningAnswers` | `smartrecruiters.api.candidates.getScreeningAnswers` | `read` | Get candidate screening answers for a candidate's job. Returns candidate screening question answers for a candidate's job. Returns an empty array when there is no screening answers for given candidate's job. UUID in question category indicates custom question. Other value indicates predefined library question. In order to create human readable format of answers please use label properties. Ignore labels for answers with single field. |
| `candidates.getStatusHistory` | `smartrecruiters.api.candidates.getStatusHistory` | `read` | Get candidate's status history for a candidate's job. |
| `candidates.getTags` | `smartrecruiters.api.candidates.getTags` | `read` | Get tags for a candidate. |
| `candidates.list` | `smartrecruiters.api.candidates.list` | `read` | Search candidates. Only candidates matching all specified criteria and having at least one job application are returned. |
| `candidates.listConsentDecisions` | `smartrecruiters.api.candidates.listConsentDecisions` | `read` | Candidate consent decisions. Depending on the consent approach which a customer chooses, the response will either contain one candidates' consent decision - known as "single consent" - or contain one candidates' consent broken out by the data scopes which the customer has subscribed to - such as SmartRecruit and SmartCRM. This is referred to as "separated consent". Provided there is at least one pending consent request (without a decision) for a candidate, the response contains a date and time of the most recent of such consent requests. |
| `candidates.parseResume` | `smartrecruiters.api.candidates.parseResume` | `read` | Parse a resume file (multipart file) and return the candidate data SmartRecruiters reads from it, without creating a candidate. |
| `candidates.replaceTags` | `smartrecruiters.api.candidates.replaceTags` | `write` | Update tags for a candidate. Update tags for a given candidate. It replaces all existing tags with the new array provided. |
| `candidates.requestConsent` | `smartrecruiters.api.candidates.requestConsent` | `destructive` | Request consent from multiple candidates. Read more about GDPR tools on SmartRecruiters Help Center. SmartRecruiters emails each candidate a consent request. |
| `candidates.update` | `smartrecruiters.api.candidates.update` | `write` | Update candidate personal information. Update candidate details. |
| `candidates.updateOnboardingStatus` | `smartrecruiters.api.candidates.updateOnboardingStatus` | `write` | Sets Onboarding Status for a candidate associated with given job. |
| `candidates.updateProperties` | `smartrecruiters.api.candidates.updateProperties` | `write` | Add/update candidate properties values. Set candidate properties values for the candidate's job Below you can find a list of value examples, dependent on different candidate property types. ### BOOLEAN [{ "id": "propertyId", "value": true }] Value has to be true or false. ### COUNTRY [{ "id": "propertyId", "value": "us" }] Value has to be lowercase string in ISO 3166-1 alpha-2 format. ### CURRENCY [{ "id": "propertyId", "value": { "code": "GBP", "value": 23232 } }] Code of value is a currency code in ISO 4217 format. |
| `candidates.updateSource` | `smartrecruiters.api.candidates.updateSource` | `write` | Update a candidate's source. |
| `candidates.updateStatus` | `smartrecruiters.api.candidates.updateStatus` | `destructive` | Update a candidate's status. A status such as REJECTED ends the application, and the company's hiring process can message the candidate about it. |
| `candidateStatus.get` | `smartrecruiters.api.candidateStatus.get` | `read` | Get candidate status. Get candidates application status from the candidate perspective. Possible statuses are: NEW, IN_REVIEW, INTERVIEW, OFFERED, HIRED, ARCHIVED. For ARCHIVED there is also substatus returned: REJECTED, WITHDRAWN_BY_APPLICANT, TRANSFERRED, DELETED_BY_COMPANY. |
| `careerSites.get` | `smartrecruiters.api.careerSites.get` | `read` | Get details of career site configuration. Get details of a single career site configuration by id. |
| `careerSites.list` | `smartrecruiters.api.careerSites.list` | `read` | List career sites configurations. Lists career sites configurations using pagination. |
| `company.get` | `smartrecruiters.api.company.get` | `read` | Get company information. Get all information about your company. |
| `countryScopes.create` | `smartrecruiters.api.countryScopes.create` | `write` | Create a custom data scope. |
| `countryScopes.delete` | `smartrecruiters.api.countryScopes.delete` | `destructive` | Delete a custom data scope. |
| `countryScopes.list` | `smartrecruiters.api.countryScopes.list` | `read` | List custom data scopes. Returns country-specific overrides of custom data scopes for the given country code. |
| `countryScopes.replace` | `smartrecruiters.api.countryScopes.replace` | `write` | Replace a custom data scope. |
| `departments.create` | `smartrecruiters.api.departments.create` | `write` | Create a department with a label (and optional id and description). |
| `departments.get` | `smartrecruiters.api.departments.get` | `read` | Get one department (label, description, archived flag) by its id. |
| `departments.list` | `smartrecruiters.api.departments.list` | `read` | List the company's departments. |
| `events.addApplicants` | `smartrecruiters.api.events.addApplicants` | `destructive` | Add applicants to event pool. Use this endpoint to add applicants event applicants pool. Applicants added to an event can be sent the event invitation. |
| `events.addSessionApplicants` | `smartrecruiters.api.events.addSessionApplicants` | `destructive` | Add applicants from event pool to session. Use this endpoint to add applicants to session. Applicants added to a session can be sent the session invitation. |
| `events.addSessionInterviewers` | `smartrecruiters.api.events.addSessionInterviewers` | `destructive` | Add interviewers to event's session. Use this endpoint to add interviewers to session. Interviewers added to a session are scheduled for it. |
| `events.create` | `smartrecruiters.api.events.create` | `write` | Create event. Use this endpoint to create event. |
| `events.delete` | `smartrecruiters.api.events.delete` | `destructive` | Delete event. Use this endpoint to delete event. |
| `events.deleteSession` | `smartrecruiters.api.events.deleteSession` | `destructive` | Delete event's session. Use this endpoint to delete session. |
| `events.get` | `smartrecruiters.api.events.get` | `read` | Get event's details. Use this endpoint to fetch event details. |
| `events.getSession` | `smartrecruiters.api.events.getSession` | `read` | Get event's session details. Use this endpoint to get session details. |
| `events.list` | `smartrecruiters.api.events.list` | `read` | Get job's events. Use this endpoint to fetch job events. |
| `events.listApplicants` | `smartrecruiters.api.events.listApplicants` | `read` | Get all applicants (both event-applicants-pool and session-applicants) for specified event. Use this endpoint to fetch all of the event's applicants. |
| `events.listForApplication` | `smartrecruiters.api.events.listForApplication` | `read` | Get application events. Use this endpoint to fetch application events. |
| `events.listForCandidate` | `smartrecruiters.api.events.listForCandidate` | `read` | Get candidate events. Use this endpoint to candidate events. |
| `events.listPoolApplicants` | `smartrecruiters.api.events.listPoolApplicants` | `read` | Get event's applicants. Use this endpoint to fetch event applicants. |
| `events.moveSessionApplicants` | `smartrecruiters.api.events.moveSessionApplicants` | `destructive` | Move applicants from session to session. Use this endpoint to move applicants from one session to another. Moved applicants can be sent the session update. |
| `events.removeSessionInterviewers` | `smartrecruiters.api.events.removeSessionInterviewers` | `destructive` | Remove interviewers from event's session. Use this endpoint to remove interviewers from session. |
| `events.update` | `smartrecruiters.api.events.update` | `destructive` | Update event. Use this endpoint to update event. Applicants and interviewers already in the event can be sent the update. |
| `hiringProcesses.get` | `smartrecruiters.api.hiringProcesses.get` | `read` | Get a hiring process (its name, active flag and the sub-statuses of each stage) by its id. |
| `hiringProcesses.list` | `smartrecruiters.api.hiringProcesses.list` | `read` | Get list of hiring process. |
| `hiringTeam.add` | `smartrecruiters.api.hiringTeam.add` | `destructive` | Add hiring team member of a job with a given id. The user gets access to the job and its candidates. |
| `hiringTeam.list` | `smartrecruiters.api.hiringTeam.list` | `read` | Get hiring team of a job with a given id. |
| `hiringTeam.remove` | `smartrecruiters.api.hiringTeam.remove` | `destructive` | Removes hiring team member of a job with a given id. |
| `interviews.create` | `smartrecruiters.api.interviews.create` | `destructive` | Creates an interview. It schedules the candidate and interviewers, who can be sent the interview invitation. |
| `interviews.delete` | `smartrecruiters.api.interviews.delete` | `destructive` | Deletes an interview. Supported only for interviews created via the Public API. |
| `interviews.get` | `smartrecruiters.api.interviews.get` | `read` | Retrieves an interview. Interview details. |
| `interviews.list` | `smartrecruiters.api.interviews.list` | `read` | Retrieves a list of interviews. List of interviews. |
| `interviews.setCandidateStatus` | `smartrecruiters.api.interviews.setCandidateStatus` | `write` | Changes a candidate's status in given timeslot. Supported only for interviews created via the Public API. |
| `interviews.setInterviewerStatus` | `smartrecruiters.api.interviews.setInterviewerStatus` | `write` | Changes a interviewer's status in given timeslot. Supported only for interviews created via the Public API. |
| `interviews.update` | `smartrecruiters.api.interviews.update` | `destructive` | Modifies an interview. Supported only for interviews created via the Public API. The candidate and interviewers can be sent the change. |
| `interviewTemplates.create` | `smartrecruiters.api.interviewTemplates.create` | `write` | Create a interview template. Creates a new interview template. |
| `interviewTemplates.delete` | `smartrecruiters.api.interviewTemplates.delete` | `destructive` | Removes interview template. Delete interview template. |
| `interviewTemplates.get` | `smartrecruiters.api.interviewTemplates.get` | `read` | Get interview template by id. Returns a interview template by id. |
| `interviewTemplates.list` | `smartrecruiters.api.interviewTemplates.list` | `read` | Get interview templates for the current company. Finds interview templates for the current company. |
| `interviewTemplates.update` | `smartrecruiters.api.interviewTemplates.update` | `write` | Update interview template. |
| `interviewTimeslots.create` | `smartrecruiters.api.interviewTimeslots.create` | `destructive` | Creates a timeslot. Supported only for interviews created via the Public API. It schedules people for the new timeslot. |
| `interviewTimeslots.delete` | `smartrecruiters.api.interviewTimeslots.delete` | `destructive` | Deletes a timeslot. Supported only for interviews created via the Public API. |
| `interviewTimeslots.get` | `smartrecruiters.api.interviewTimeslots.get` | `read` | Retrieves a timeslot. Supported only for interviews created via the Public API. |
| `interviewTimeslots.setNoShow` | `smartrecruiters.api.interviewTimeslots.setNoShow` | `write` | Changes no-show value in a timeslot. |
| `interviewTimeslots.update` | `smartrecruiters.api.interviewTimeslots.update` | `destructive` | Modifies a timeslot. Supported only for interviews created via the Public API. The people in the timeslot can be sent the change. |
| `interviewTypes.delete` | `smartrecruiters.api.interviewTypes.delete` | `destructive` | Removes interview type with given name. |
| `interviewTypes.list` | `smartrecruiters.api.interviewTypes.list` | `read` | Retrieves interview types. |
| `interviewTypes.update` | `smartrecruiters.api.interviewTypes.update` | `write` | Adds interview types to already existing ones. |
| `jobAdFields.get` | `smartrecruiters.api.jobAdFields.get` | `read` | Get job ad fields configuration. Returns job ad fields configuration for the company. |
| `jobAdFields.update` | `smartrecruiters.api.jobAdFields.update` | `write` | Update job ad fields configuration. Updates job ad fields configuration for the company. |
| `jobAds.create` | `smartrecruiters.api.jobAds.create` | `write` | Create a new job ad. |
| `jobAds.get` | `smartrecruiters.api.jobAds.get` | `read` | Get one job ad of a job (title, language, location, job ad sections, apply URL and posting status) by its id. |
| `jobAds.list` | `smartrecruiters.api.jobAds.list` | `read` | Find and list job ads for a given job. |
| `jobAds.listPostings` | `smartrecruiters.api.jobAds.listPostings` | `read` | List publications for a job ad. |
| `jobAds.publish` | `smartrecruiters.api.jobAds.publish` | `destructive` | Publishes a job ad to internal sources (Career Pages, Job Widget, Facebook App, WordPress Plugin, Posting API) and optionally to all free job aggregators. By default it's set to publish to job aggregators and internal sources It reflects a Publish action available in the SmartRecruiters UI. Note: Internal sources depend on a company's payment plan. It publishes the job ad to the career pages and, by default, free job aggregators. |
| `jobAds.unpublish` | `smartrecruiters.api.jobAds.unpublish` | `destructive` | Unpublish a job ad. Unpublishes a job ad from all sources. Unpublishing a default job ad will unpublish all other job ads within that job. |
| `jobAds.update` | `smartrecruiters.api.jobAds.update` | `write` | Update a job ad. Enables you to update an existing job ad. NOTE: In order for a job ad changes to be reflected on internal sources (Career Sites, Job Widgets etc.) and Job Aggregators, you need to Publish the job ad after making an update. |
| `jobApplications.delete` | `smartrecruiters.api.jobApplications.delete` | `destructive` | Delete a job application identified by given job application ID. |
| `jobApplications.get` | `smartrecruiters.api.jobApplications.get` | `read` | Get a job application for given job application ID. |
| `jobApplications.getConsentDecision` | `smartrecruiters.api.jobApplications.getConsentDecision` | `read` | Get consent decisions. Depending on the consent approach which a customer chooses, the response will either contain one application consent decision - known as "single consent" - or contain one application consent broken out by the data scopes which the customer has subscribed to - such as SmartRecruit and SmartCRM. This is referred to as "separated consent". Provided there is at least one pending consent request (without a decision) for a candidate, the response contains a date and time of the most recent of such consent requests. Read more about GDPR tools on SmartRecruiters Help Center. |
| `jobApplications.requestConsent` | `smartrecruiters.api.jobApplications.requestConsent` | `destructive` | Request consent for a job application. Read more about GDPR tools on SmartRecruiters Help Center. SmartRecruiters emails the candidate a consent request. |
| `jobInterviewTemplates.getForApplication` | `smartrecruiters.api.jobInterviewTemplates.getForApplication` | `read` | Finds job level interview templates that suppose to be used for interview / group interview scheduling. Finds by job application UUID. |
| `jobInterviewTemplates.getForStage` | `smartrecruiters.api.jobInterviewTemplates.getForStage` | `read` | Finds job level interview templates that suppose to be used for interview / group interview creation. |
| `jobInterviewTemplates.listForJob` | `smartrecruiters.api.jobInterviewTemplates.listForJob` | `read` | Finds job level interview templates for a job, grouped and ordered by hiring stage and hiring step. |
| `jobInterviewTemplates.searchByApplications` | `smartrecruiters.api.jobInterviewTemplates.searchByApplications` | `read` | Finds job level interview templates that suppose to be used for interview / group interview creation by jobId and application IDs. |
| `jobInterviewTemplates.update` | `smartrecruiters.api.jobInterviewTemplates.update` | `write` | Update job level interview template. Updates job level interview template. |
| `jobInterviewTemplates.updateInterviewers` | `smartrecruiters.api.jobInterviewTemplates.updateInterviewers` | `write` | Patches job level interview template's interviewers pool. |
| `jobInterviewTemplates.upsertForStage` | `smartrecruiters.api.jobInterviewTemplates.upsertForStage` | `write` | Save / replace job level interview templates for job id, hiring step and hiring stage. |
| `jobProperties.activate` | `smartrecruiters.api.jobProperties.activate` | `write` | Activate a job property. Activates a job property with given id. Id parameter is a job property id or key. |
| `jobProperties.addDependents` | `smartrecruiters.api.jobProperties.addDependents` | `write` | Create job property dependents. Create dependencies between job properties. Id parameter is a job property id or key. |
| `jobProperties.addDependentValues` | `smartrecruiters.api.jobProperties.addDependentValues` | `write` | Add job property's dependent value for specific job property's value. Id and dependentId parameters are the job property id or key. |
| `jobProperties.archiveValue` | `smartrecruiters.api.jobProperties.archiveValue` | `write` | Archive a job property value. Id parameter is a job property id or key. |
| `jobProperties.create` | `smartrecruiters.api.jobProperties.create` | `write` | Create a job property. Creates a job property. |
| `jobProperties.createValue` | `smartrecruiters.api.jobProperties.createValue` | `write` | Create a job property value. Creates a job property value. |
| `jobProperties.deactivate` | `smartrecruiters.api.jobProperties.deactivate` | `destructive` | Deactivate a job property. Deactivates a job property. Id parameter is a job property id or key. |
| `jobProperties.get` | `smartrecruiters.api.jobProperties.get` | `read` | Get job property by id. Id parameter is a job property id or key. |
| `jobProperties.getDependentValues` | `smartrecruiters.api.jobProperties.getDependentValues` | `read` | Get job property's dependent values. Get list of job property's dependent values for specific job property's value. Id and dependentId parameters are the job property id or key. |
| `jobProperties.list` | `smartrecruiters.api.jobProperties.list` | `read` | Get a list of available job properties. |
| `jobProperties.listDependents` | `smartrecruiters.api.jobProperties.listDependents` | `read` | Get job property's dependents. Get list of job property's dependents. Id parameter is a job property id or key. |
| `jobProperties.listDependentValues` | `smartrecruiters.api.jobProperties.listDependentValues` | `read` | Get dependent job property's values with correlation to the parent field. Id and dependentId parameters are the job property id or key. |
| `jobProperties.listValues` | `smartrecruiters.api.jobProperties.listValues` | `read` | Get available job property values. Id parameter is a job property id or key. |
| `jobProperties.removeDependent` | `smartrecruiters.api.jobProperties.removeDependent` | `destructive` | Remove job property's dependent. Remove dependency between job properties. Id and dependentId parameters are the job property id or key. |
| `jobProperties.removeDependentValue` | `smartrecruiters.api.jobProperties.removeDependentValue` | `destructive` | Remove job property's dependent values relationship. Remove relationship between dependent job properties values. Id and dependentId parameters are the job property id or key. |
| `jobProperties.unarchiveValue` | `smartrecruiters.api.jobProperties.unarchiveValue` | `destructive` | Unarchive a job property value. Id parameter is a job property id or key. |
| `jobProperties.update` | `smartrecruiters.api.jobProperties.update` | `write` | Update a job property. Updates a job property. Id parameter is a job property id or key. |
| `jobProperties.updateTranslations` | `smartrecruiters.api.jobProperties.updateTranslations` | `write` | Add a job property's translations. Submit a job property's translations to different languages. |
| `jobProperties.updateValue` | `smartrecruiters.api.jobProperties.updateValue` | `write` | Update a job property value. Returns an updated job property value object. Id parameter is a job property id or key. |
| `jobProperties.updateValueTranslations` | `smartrecruiters.api.jobProperties.updateValueTranslations` | `write` | Add a job property value's translations. Submit a job property value's translations to different languages. |
| `jobs.clearUnpublishDate` | `smartrecruiters.api.jobs.clearUnpublishDate` | `destructive` | Cancel scheduled auto-unpublish for a job. |
| `jobs.create` | `smartrecruiters.api.jobs.create` | `write` | Create a new job. Ignores all nonexistent job properties and job properties values. |
| `jobs.get` | `smartrecruiters.api.jobs.get` | `read` | Get content of a job with a given id. |
| `jobs.getLatestApproval` | `smartrecruiters.api.jobs.getLatestApproval` | `read` | Get latest approval request for given job. |
| `jobs.getNote` | `smartrecruiters.api.jobs.getNote` | `read` | Get the note attached to a job. |
| `jobs.getStatusHistory` | `smartrecruiters.api.jobs.getStatusHistory` | `read` | Get the history of a job's status changes. |
| `jobs.getUnpublishDate` | `smartrecruiters.api.jobs.getUnpublishDate` | `read` | Get scheduled auto-unpublish date for a job. |
| `jobs.list` | `smartrecruiters.api.jobs.list` | `read` | Search jobs by params. |
| `jobs.listPublications` | `smartrecruiters.api.jobs.listPublications` | `read` | Find and list publications for a job. |
| `jobs.publish` | `smartrecruiters.api.jobs.publish` | `destructive` | Publishes a default job ad. Publishes default job ad to internal sources and to free job aggregators. It reflects a Publish action available in the SmartRecruiters UI. Note: Internal sources: Career Pages, Job Widget, Facebook App, WordPress Plugin, Posting API depend on a company's payment plan. It publishes the job ad to the career pages and free job aggregators. |
| `jobs.replace` | `smartrecruiters.api.jobs.replace` | `destructive` | Updates job. Enables you to update job and it's jobAd. This operation requires passing a job id within path and job's new state within body of the PUT request. Ignores all nonexistent job properties and job properties values. However jobAd and all it's properties need to be provided. All jobAd's properties will be removed if not provided. Returns an updated job with jobAd. It replaces the whole job with its job ad: job ad fields left out of the body are removed (use jobs.update to change single fields). |
| `jobs.setUnpublishDate` | `smartrecruiters.api.jobs.setUnpublishDate` | `write` | Set scheduled auto-unpublish date for a job. |
| `jobs.unpublish` | `smartrecruiters.api.jobs.unpublish` | `destructive` | Unpublishes a job from all sources. |
| `jobs.update` | `smartrecruiters.api.jobs.update` | `write` | Update a job per JSON Patch (RFC 6902). The endpoint ignores all absent job properties. |
| `jobs.updateHeadcount` | `smartrecruiters.api.jobs.updateHeadcount` | `write` | Update job headcount. |
| `jobs.updateNote` | `smartrecruiters.api.jobs.updateNote` | `write` | Update note of a job. |
| `jobs.updateStatus` | `smartrecruiters.api.jobs.updateStatus` | `write` | Update a job's status: CREATED, SOURCING, INTERVIEW, OFFER, FILLED, ON_HOLD or CANCELLED. |
| `managedSteps.get` | `smartrecruiters.api.managedSteps.get` | `read` | Get managed hiring process steps for the job. Gets managed hiring process steps for the job's hiring process. Managed steps are used to control whether for given hiring stage and step is is required to have an interview template assigned. |
| `managedSteps.update` | `smartrecruiters.api.managedSteps.update` | `write` | Update managed steps for the job. Updates managed steps for the job's hiring process. Allows to decide whether for given hiring stage and step it is required to have an interview template assigned. |
| `messages.deleteShare` | `smartrecruiters.api.messages.deleteShare` | `destructive` | Delete a message with a given id. Deleted message is no longer visible on Hireloop. |
| `messages.list` | `smartrecruiters.api.messages.list` | `read` | Fetch messages. Search for messages of given candidate. Use jobId parameter to filter results to messages only for specific job application. Accessible only for users with ADMINISTRATOR role. |
| `messages.share` | `smartrecruiters.api.messages.share` | `destructive` | Shares new messages on Hireloop with Users, Hiring Teams or Everyone and sends emails. How does it work: * In content field, provide a text to be shared. * @-mention users to send them an email * In content field use @[USER:id] to mention a User, e.g. @[USER:324132421] * Email responses are added as comments to your update * \\#-tag candidates to link updates to their profiles * In content field use #[CANDIDATE:id] to tag a candidate, e.g. It posts the message on Hireloop and emails every @-mentioned user. |
| `messageTemplates.create` | `smartrecruiters.api.messageTemplates.create` | `write` | Create Message Template. Use this endpoint to create new Message Template. |
| `messageTemplates.delete` | `smartrecruiters.api.messageTemplates.delete` | `destructive` | Remove a message template by id. Use this endpoint to remove message template. |
| `messageTemplates.get` | `smartrecruiters.api.messageTemplates.get` | `read` | Get a message template by id. Use this endpoint to fetch a message template. |
| `messageTemplates.list` | `smartrecruiters.api.messageTemplates.list` | `read` | Get Message Templates. Use this endpoint to get Message Templates. |
| `messageTemplates.update` | `smartrecruiters.api.messageTemplates.update` | `write` | Update Message Template. Use this endpoint to update existing Message Template. |
| `notificationPreferences.getEmployee` | `smartrecruiters.api.notificationPreferences.getEmployee` | `read` | Get list of employee notifications preferences for a specific channel. |
| `notificationPreferences.getGlobal` | `smartrecruiters.api.notificationPreferences.getGlobal` | `read` | Find global notification preferences. |
| `notificationPreferences.listEmployees` | `smartrecruiters.api.notificationPreferences.listEmployees` | `read` | Get list of all employee notifications preferences. |
| `notificationPreferences.listTypes` | `smartrecruiters.api.notificationPreferences.listTypes` | `read` | Find all supported notification types along with applicable roles and channels they can be delivered. |
| `notificationPreferences.saveEmployee` | `smartrecruiters.api.notificationPreferences.saveEmployee` | `write` | Save employee notifications preferences. |
| `notificationPreferences.updateEmployee` | `smartrecruiters.api.notificationPreferences.updateEmployee` | `write` | Activate or deactivate employee notification preferences for hiring roles and notification channels in bulk. |
| `notificationPreferences.updateGlobal` | `smartrecruiters.api.notificationPreferences.updateGlobal` | `write` | Activate or deactivate global notification preferences for hiring roles and notification channels in bulk. |
| `notificationPreferences.updatePreference` | `smartrecruiters.api.notificationPreferences.updatePreference` | `write` | Update employee notifications preferences. |
| `offerProperties.list` | `smartrecruiters.api.offerProperties.list` | `read` | Get a list of available offer properties. |
| `offers.get` | `smartrecruiters.api.offers.get` | `read` | Get candidate's offer. |
| `offers.getDocument` | `smartrecruiters.api.offers.getDocument` | `read` | Get a given document in a given sent offer. |
| `offers.getLatestApproval` | `smartrecruiters.api.offers.getLatestApproval` | `read` | Get latest approval request for candidate's offer. |
| `offers.list` | `smartrecruiters.api.offers.list` | `read` | Search offers. This endpoint can only be used with the credentials created for the user with the Extended or Admin system roles. |
| `offers.listDocuments` | `smartrecruiters.api.offers.listDocuments` | `read` | Get a list of documents related to sent offer. |
| `offers.listForApplication` | `smartrecruiters.api.offers.listForApplication` | `read` | Get candidate's offers. |
| `onboarding.getActivityAttachment` | `smartrecruiters.api.onboarding.getActivityAttachment` | `read` | Returns single Attachment for specific Activity Assignment. |
| `onboarding.getAssignment` | `smartrecruiters.api.onboarding.getAssignment` | `read` | Returns specific Assignment associated with a single Onboarding Process. |
| `onboarding.getNewHire` | `smartrecruiters.api.onboarding.getNewHire` | `read` | Returns details for a single New Hire. |
| `onboarding.getPdfFormAnswers` | `smartrecruiters.api.onboarding.getPdfFormAnswers` | `read` | Returns answers submitted for a single Fillable PDF Form Assignment. |
| `onboarding.getProcess` | `smartrecruiters.api.onboarding.getProcess` | `read` | Returns details of a single Onboarding Process. |
| `onboarding.getWebFormAnswers` | `smartrecruiters.api.onboarding.getWebFormAnswers` | `read` | Returns answers submitted for a single Web Form Assignment. |
| `onboarding.getWebFormFields` | `smartrecruiters.api.onboarding.getWebFormFields` | `read` | Returns metadata for the fields that belong to a single Web Form Assignment. |
| `onboarding.listActivityAttachments` | `smartrecruiters.api.onboarding.listActivityAttachments` | `read` | Returns list of Attachments submitted for a single Activity Assignment. |
| `onboarding.listAssignments` | `smartrecruiters.api.onboarding.listAssignments` | `read` | Returns Assignments associated with a single Onboarding Process. |
| `positions.create` | `smartrecruiters.api.positions.create` | `write` | Create a new position for a job. |
| `positions.delete` | `smartrecruiters.api.positions.delete` | `destructive` | Delete a position of a job. |
| `positions.get` | `smartrecruiters.api.positions.get` | `read` | Get a single position. |
| `positions.list` | `smartrecruiters.api.positions.list` | `read` | Positions for a job. |
| `positions.update` | `smartrecruiters.api.positions.update` | `write` | Update a position of a job: its type, open date, target start date, incumbent and hiring manager. |
| `postings.apply` | `smartrecruiters.api.postings.apply` | `destructive` | Create a New Candidate Application. Operation is done on behalf of a candidate – they can access and edit the data, including attachments. It submits an application on the candidate's behalf; SmartRecruiters can send the candidate the company's new-applicant message. |
| `postings.get` | `smartrecruiters.api.postings.get` | `read` | Get posting by posting id or uuid for given company. Note: In order to update content of a job posting available via the Posting API, you need to re-post the job in SmartRecruiters application. The internal_postings_read OAuth scope is only required when the requested posting is internal. |
| `postings.getApplicationStatus` | `smartrecruiters.api.postings.getApplicationStatus` | `read` | Get candidate status. |
| `postings.getApplyConfiguration` | `smartrecruiters.api.postings.getApplyConfiguration` | `read` | Get application configuration for posting. Returns application configuration for posting. Configuration contains screening questions, privacy policies and settings. Optionally, conditional questions can be included in the response. |
| `postings.list` | `smartrecruiters.api.postings.list` | `read` | Lists active postings published by given company. Return PostingList. The internal_postings_read OAuth scope is only required when the destination query parameter is INTERNAL or INTERNAL_OR_PUBLIC. |
| `postings.listDepartments` | `smartrecruiters.api.postings.listDepartments` | `read` | List departments for given company. |
| `predefinedLocations.create` | `smartrecruiters.api.predefinedLocations.create` | `write` | Create predefined location. Creates new predefined location. |
| `predefinedLocations.delete` | `smartrecruiters.api.predefinedLocations.delete` | `destructive` | Remove predefined location. Removes predefined location by id. |
| `predefinedLocations.deleteMany` | `smartrecruiters.api.predefinedLocations.deleteMany` | `destructive` | Remove multiple predefined locations. Removes multiple predefined locations by ids. |
| `predefinedLocations.get` | `smartrecruiters.api.predefinedLocations.get` | `read` | Get predefined location by id. Gets predefined location by id. |
| `predefinedLocations.list` | `smartrecruiters.api.predefinedLocations.list` | `read` | Get list of predefined locations. Gets paginated list of predefined locations. |
| `predefinedLocations.update` | `smartrecruiters.api.predefinedLocations.update` | `write` | Update predefined location. Updates predefined location by id. |
| `rejectionReasons.list` | `smartrecruiters.api.rejectionReasons.list` | `read` | Get rejection reasons. |
| `reports.downloadFile` | `smartrecruiters.api.reports.downloadFile` | `read` | Download report file. Use this endpoint to download a specific report file. The response contains report data in CSV format. ### Note It is not recommended to attempt downloading large report files via Live Docs or Internet Browser. To get a large report file, use command line tools or native HTTP clients. |
| `reports.downloadLatestFile` | `smartrecruiters.api.reports.downloadLatestFile` | `read` | Download most recent report file. Use this endpoint to download the most recent report file for a specific report. The response contains report data in CSV format. In order to get a successful response, there have to be at least 1 successfully generated report file for the report. |
| `reports.generateFile` | `smartrecruiters.api.reports.generateFile` | `write` | Generate ad-hoc report. Use this endpoint to generate ad-hoc report. NOTE: Report files are generated asynchronously. Ensure the report file status is: COMPLETED before fetching the data. To check the report file status use the GET /reports/{reportId}/files/recent endpoint. |
| `reports.get` | `smartrecruiters.api.reports.get` | `read` | Get report. Use this endpoint to get a specific report details. |
| `reports.getFile` | `smartrecruiters.api.reports.getFile` | `read` | Get report file. Use this endpoint to get a specific report file details. |
| `reports.getLatestFile` | `smartrecruiters.api.reports.getLatestFile` | `read` | Get most recent report file. Use this endpoint to get the most recent report file details for a specific report. In order to get a successful response, there have to be at least 1 successfully generated report file for the report. |
| `reports.list` | `smartrecruiters.api.reports.list` | `read` | Get reports. Use this endpoint to fetch a list of reports. Reports are sorted by modification date (newer reports first). ### Paging Whenever there's more data to be returned, the nextPage property will contain an opaque identifier of the next page. The value can be then passed as a page query parameter in a subsequent request. Another option is to use the response's Link HTTP header, which contains a web link to the following page, example: ; rel="link". |
| `reports.listFiles` | `smartrecruiters.api.reports.listFiles` | `read` | Get report files. Use this endpoint to fetch a list of report files of a specific report. Report files are sorted by generation date (newer report files first). ### Paging Whenever there's more data to be returned, the nextPage property will contain an opaque identifier of the next page. The value can be then passed as a page query parameter in a subsequent request. Another option is to use the response's Link HTTP header, which contains a web link to the following page, example: ; rel="link". |
| `reviews.create` | `smartrecruiters.api.reviews.create` | `write` | Create a review of a candidate for a job, with an overall rating and an optional comment. |
| `reviews.delete` | `smartrecruiters.api.reviews.delete` | `destructive` | Delete a review by its id. |
| `reviews.get` | `smartrecruiters.api.reviews.get` | `read` | Get a review (rating, comment, reviewer) by its id. |
| `reviews.list` | `smartrecruiters.api.reviews.list` | `read` | Retrieves all reviews for specified candidate and job. |
| `reviews.update` | `smartrecruiters.api.reviews.update` | `write` | Update a review's overall rating or comment. |
| `schedulePreferences.get` | `smartrecruiters.api.schedulePreferences.get` | `read` | Find schedule preferences. Finds schedule preferences for provided user. |
| `scorecards.listCriteria` | `smartrecruiters.api.scorecards.listCriteria` | `read` | Retrieves all criteria for specified job. |
| `selfSchedules.bookInterview` | `smartrecruiters.api.selfSchedules.bookInterview` | `destructive` | Create a self schedule interview by ID and application UUID. It books the interview for the candidate and the interviewers. |
| `selfSchedules.cancel` | `smartrecruiters.api.selfSchedules.cancel` | `destructive` | Cancels self schedule. |
| `selfSchedules.countSlotsByRole` | `smartrecruiters.api.selfSchedules.countSlotsByRole` | `read` | Returns the automated schedule available slots count based on interviewers availability and specified date params. Returns automated reschedule available slots count based on interviewers availability and specified date params. |
| `selfSchedules.createAutomated` | `smartrecruiters.api.selfSchedules.createAutomated` | `destructive` | Creates automated self schedule. SmartRecruiters sends the candidate a self-scheduling invitation. |
| `selfSchedules.get` | `smartrecruiters.api.selfSchedules.get` | `read` | Gets self schedule by id. Gets self schedule. |
| `selfSchedules.getForApplication` | `smartrecruiters.api.selfSchedules.getForApplication` | `read` | Retrieve application-related details for a self-scheduling instance. |
| `selfSchedules.getInterview` | `smartrecruiters.api.selfSchedules.getInterview` | `read` | Returns self-scheduled interview by self schedule id and application id. |
| `selfSchedules.list` | `smartrecruiters.api.selfSchedules.list` | `read` | Search for a self-schedules. |
| `selfSchedules.listSlots` | `smartrecruiters.api.selfSchedules.listSlots` | `read` | Get self-schedule slots for application. Returns available self-schedule slots for application. |
| `selfSchedules.requestReschedule` | `smartrecruiters.api.selfSchedules.requestReschedule` | `destructive` | Requests self reschedule for candidate for automated self-schedule. Requests automated self-reschedule for application by cancelling existing interview and updating existing self-schedule. Interview must exist. Old link to self-schedule will be valid. It cancels the booked interview and asks the candidate to pick a new slot. |
| `selfSchedules.updateInterview` | `smartrecruiters.api.selfSchedules.updateInterview` | `destructive` | Update a self schedule interview by ID and application UUID. The candidate and interviewers can be sent the change. |
| `selfSchedules.updateInvite` | `smartrecruiters.api.selfSchedules.updateInvite` | `destructive` | Requests invite update for automated self-schedule. Requests automated self-schedule update for candidate. Interview must NOT exist. If interview exists request self-reschedule must be used instead. Old link to self-schedule will be valid. SmartRecruiters sends the candidate the updated self-scheduling invitation. |
| `sources.getByIdentifier` | `smartrecruiters.api.sources.getByIdentifier` | `read` | Get a candidate source by identifier. Get a single candidate source for a given identifier (included deleted source). |
| `sources.getValue` | `smartrecruiters.api.sources.getValue` | `read` | Get a candidate source. Get a single candidate sources for a given type. |
| `sources.listTypes` | `smartrecruiters.api.sources.listTypes` | `read` | List candidate source types with subtypes. Get a list of all available candidate source type with subtypes. |
| `sources.listValues` | `smartrecruiters.api.sources.listValues` | `read` | List candidate sources. Get a list of all available candidate sources by type. |
| `subscriptions.activate` | `smartrecruiters.api.subscriptions.activate` | `destructive` | Activate a webhook subscription. SmartRecruiters POSTs an X-Hook-Secret header to the callback URL and expects a 200 response carrying the same X-Hook-Secret header within 20 seconds; the subscriptions.activation webhook answers it. SmartRecruiters starts sending events to the subscription's callback URL. |
| `subscriptions.create` | `smartrecruiters.api.subscriptions.create` | `destructive` | Subscribe to a webhook. Please be aware that before any event is delivered each subscription needs to be activated. See subscription activation. We do limit number of subscriptions each subscriber can register. It means that: * individual user can register up to 20 subscriptions * OAuth application can register up to 20 subscriptions on behalf of a single user Alerting email address and callback authentication properties are optional. SmartRecruiters starts sending candidate and job events to the callback URL once it is activated; the body can carry the callback's credentials. |
| `subscriptions.delete` | `smartrecruiters.api.subscriptions.delete` | `destructive` | Delete webhook subscription. |
| `subscriptions.generateSecretKey` | `smartrecruiters.api.subscriptions.generateSecretKey` | `destructive` | Generate a secret key for a webhook subscription. We allow you to generate a secret key for the subscription. You can use it to verify the author of callback messages. When you have a secret key already defined - a creation of a new one will make the old one deprecated - it will still be active for 24 hours though. You can have up to 16 non-expired secret keys. A signature will be included in header smartrecruiters-signature of callback request. Additionally, we will send smartrecruiters-timestamp header with timestamp (seconds) of request. It returns a new signing key; the previous one stops working 24 hours later. |
| `subscriptions.get` | `smartrecruiters.api.subscriptions.get` | `read` | Retrieve single webhook subscription. |
| `subscriptions.getSecretKey` | `smartrecruiters.api.subscriptions.getSecretKey` | `destructive` | Retrieve subscription secret key. Retrieves the last secret key for webhook subscription. It returns the subscription's signing keys in clear text. |
| `subscriptions.list` | `smartrecruiters.api.subscriptions.list` | `read` | Retrieve webhook subscriptions. |
| `subscriptions.listCallbackLog` | `smartrecruiters.api.subscriptions.listCallbackLog` | `read` | Retrieve callback request details starting from the newest. |
| `systemRoles.list` | `smartrecruiters.api.systemRoles.list` | `read` | List the system roles that can be given to users. |
| `urls.shorten` | `smartrecruiters.api.urls.shorten` | `write` | Shorten URL. Shorten provided long url and returns new url as json. Allows to shorten only URLs with smartrecruiters.com domain. |
| `userAccessGroups.addUsers` | `smartrecruiters.api.userAccessGroups.addUsers` | `destructive` | Assign users to access group. The users get the access the group grants. |
| `userAccessGroups.list` | `smartrecruiters.api.userAccessGroups.list` | `read` | List access groups configured in your company. |
| `userAccessGroups.removeUser` | `smartrecruiters.api.userAccessGroups.removeUser` | `destructive` | Remove user from access group. |
| `users.activate` | `smartrecruiters.api.users.activate` | `destructive` | Activate a user with given id. Users created via an API are not active. This method allows activating a user so he/she can sign in straight away. The user can sign in to the company's SmartRecruiters account. |
| `users.create` | `smartrecruiters.api.users.create` | `destructive` | Create a new user with an email, name, system role and language. The body can carry the new user's password, and the user can sign in to the company's account. |
| `users.deactivate` | `smartrecruiters.api.users.deactivate` | `destructive` | Deactivate a user so they can no longer sign in. |
| `users.get` | `smartrecruiters.api.users.get` | `read` | Get details of a user with given id. |
| `users.getMe` | `smartrecruiters.api.users.getMe` | `read` | Get details of my user. |
| `users.list` | `smartrecruiters.api.users.list` | `read` | List users of your company. |
| `users.resetPassword` | `smartrecruiters.api.users.resetPassword` | `destructive` | Send a password reset email to a user. Send password recovery instruction to the email address associated with a user with a given id. The password will not be reset until the user with a given id creates a new password. SmartRecruiters emails the user password recovery instructions. |
| `users.sendActivationEmail` | `smartrecruiters.api.users.sendActivationEmail` | `destructive` | Send an activation email to a user with given id. Users created via an API are not active. This method is an alternative to activating a user directly and allows sending an activation email in which a user will have to open a link and follow instructions on a screen to activate his/her account. SmartRecruiters emails the user an activation link. |
| `users.update` | `smartrecruiters.api.users.update` | `destructive` | Update a user with JSON Patch operations (for example their name, email or system role). The patch can change the user's email (their sign-in) and system role, which sets what they can see and do. |
| `users.updateAvatar` | `smartrecruiters.api.users.updateAvatar` | `write` | Update a user's avatar image (multipart file). |
| `withdrawalReasons.list` | `smartrecruiters.api.withdrawalReasons.list` | `read` | Get withdrawal reasons. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 55 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/smartrecruiters

## License

Apache-2.0
