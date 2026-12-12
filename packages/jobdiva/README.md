# @corsair-dev/jobdiva

Manage jobs, candidates, companies, contacts, and placements in JobDiva.

## Install

```bash
pnpm add @corsair-dev/jobdiva
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.createOrUpdateCandidateScreener` | `jobdiva.api.activities.createOrUpdateCandidateScreener` | `write` | Create or Update Candidate Screener. |
| `activities.deleteActivity` | `jobdiva.api.activities.deleteActivity` | `destructive` | Delete Candidate Activity by Activity ID. |
| `activities.screenerQuestions` | `jobdiva.api.activities.screenerQuestions` | `read` | Screener questions for the connected JobDiva account. |
| `activities.updateActivityStartStatus` | `jobdiva.api.activities.updateActivityStartStatus` | `write` | Update Activity Start Status. |
| `applications.createWithResume` | `jobdiva.api.applications.createWithResume` | `write` | Create Job Application With Resume. |
| `candidates.addCandidateNoteAction` | `jobdiva.api.candidates.addCandidateNoteAction` | `write` | Add Candidate Note Action. |
| `candidates.addCandidatePreferredLocations` | `jobdiva.api.candidates.addCandidatePreferredLocations` | `write` | Add Candidate Preferred Locations. |
| `candidates.addCandidateReferences` | `jobdiva.api.candidates.addCandidateReferences` | `write` | Add Candidate References. |
| `candidates.addCandidatesToHotlist` | `jobdiva.api.candidates.addCandidatesToHotlist` | `write` | Add Candidates To Hotlist. |
| `candidates.addCertificationToCandidate` | `jobdiva.api.candidates.addCertificationToCandidate` | `write` | Add Certifications to Candidate. |
| `candidates.candidateApplicationsList` | `jobdiva.api.candidates.candidateApplicationsList` | `read` | Get Candidate Application List. |
| `candidates.candidateDynamicHotlist` | `jobdiva.api.candidates.candidateDynamicHotlist` | `write` | Get Candidate Dynamic Hotlist by Hotlist ID. |
| `candidates.candidatesApplicationsList` | `jobdiva.api.candidates.candidatesApplicationsList` | `read` | Get List of Candidates Applications. |
| `candidates.create` | `jobdiva.api.candidates.create` | `write` | Create candidate for the connected JobDiva account. |
| `candidates.createCandidateHotlist` | `jobdiva.api.candidates.createCandidateHotlist` | `write` | Create Candidate Hotlist. |
| `candidates.createCandidateNote` | `jobdiva.api.candidates.createCandidateNote` | `write` | Create candidate note for the connected JobDiva account. |
| `candidates.deleteCandidateNotes` | `jobdiva.api.candidates.deleteCandidateNotes` | `destructive` | Delete Candidate Notes. |
| `candidates.deleteCandidateResume` | `jobdiva.api.candidates.deleteCandidateResume` | `destructive` | Delete Candidate Resume. |
| `candidates.deletedCandidatesFromHotlist` | `jobdiva.api.candidates.deletedCandidatesFromHotlist` | `destructive` | Deleted Candidates From Hotlists. |
| `candidates.insertCandidateEmailMerge` | `jobdiva.api.candidates.insertCandidateEmailMerge` | `destructive` | Insert Candidate Email Merge. |
| `candidates.markCandidateAsInterested` | `jobdiva.api.candidates.markCandidateAsInterested` | `destructive` | Mark Candidate as Interested. |
| `candidates.pinUnPinCandidateNotes` | `jobdiva.api.candidates.pinUnPinCandidateNotes` | `destructive` | Pin/UnPin Candidate Notes. |
| `candidates.quickCandidateProfileSearch` | `jobdiva.api.candidates.quickCandidateProfileSearch` | `read` | Quick Candidate Profile Search. |
| `candidates.rejectApplicant` | `jobdiva.api.candidates.rejectApplicant` | `destructive` | Reject Candidate Application. |
| `candidates.rejectInterestedCandidate` | `jobdiva.api.candidates.rejectInterestedCandidate` | `destructive` | Reject Interested Candidate by Job ID and Candidate ID. |
| `candidates.removeCandidatesFromHotlist` | `jobdiva.api.candidates.removeCandidatesFromHotlist` | `destructive` | Remove Candidates From Hotlist. |
| `candidates.search` | `jobdiva.api.candidates.search` | `read` | Search Candidate Profile. |
| `candidates.talentSearch` | `jobdiva.api.candidates.talentSearch` | `read` | Talent search for the connected JobDiva account. |
| `candidates.unassignCandidateQualifications` | `jobdiva.api.candidates.unassignCandidateQualifications` | `destructive` | Unassign Candidate Qualifications. |
| `candidates.undoCandidateApplicationRejection` | `jobdiva.api.candidates.undoCandidateApplicationRejection` | `destructive` | Undo Candidate Application Rejection. |
| `candidates.undoRequirementAcceptance` | `jobdiva.api.candidates.undoRequirementAcceptance` | `destructive` | Undo Requirement Acceptance. |
| `candidates.update` | `jobdiva.api.candidates.update` | `write` | Update Candidate Profile. |
| `candidates.updateCandidateAttachment` | `jobdiva.api.candidates.updateCandidateAttachment` | `write` | Update Candidate Attachment Information. |
| `candidates.updateCandidateAttribute` | `jobdiva.api.candidates.updateCandidateAttribute` | `write` | Update Candidate Attribute. |
| `candidates.updateCandidateEmailCampaign` | `jobdiva.api.candidates.updateCandidateEmailCampaign` | `destructive` | Update Candidate Email Campaign Preferences. |
| `candidates.updateCandidateEmailMerge` | `jobdiva.api.candidates.updateCandidateEmailMerge` | `destructive` | Update Candidate Email Merge Preferences. |
| `candidates.updateCandidateLicenses` | `jobdiva.api.candidates.updateCandidateLicenses` | `write` | Update candidate Licenses. |
| `candidates.updateCandidateQualifications` | `jobdiva.api.candidates.updateCandidateQualifications` | `write` | Update Candidate Qualifications. |
| `candidates.updateCandidateReferences` | `jobdiva.api.candidates.updateCandidateReferences` | `write` | Update Candidate References. |
| `candidates.updateCandidateSNLinks` | `jobdiva.api.candidates.updateCandidateSNLinks` | `write` | Update Candidate Social Network Links. |
| `candidates.updateCandidateUserfields` | `jobdiva.api.candidates.updateCandidateUserfields` | `write` | Update Candidate UDFs (User-Defined Fields). |
| `candidates.updateCertificationExpiry` | `jobdiva.api.candidates.updateCertificationExpiry` | `write` | Update Certification Expiry Date. |
| `candidates.updateTextingOptInOut` | `jobdiva.api.candidates.updateTextingOptInOut` | `destructive` | Update Texting Opt In Out. |
| `candidates.uploadCandidateAttachment` | `jobdiva.api.candidates.uploadCandidateAttachment` | `destructive` | Upload Candidate Attachment. |
| `candidates.uploadCertificationAttachments` | `jobdiva.api.candidates.uploadCertificationAttachments` | `destructive` | Upload Candidate Certification Attachments. |
| `candidates.uploadLicenseAttachments` | `jobdiva.api.candidates.uploadLicenseAttachments` | `destructive` | Update Candidate License Attachments. |
| `candidates.uploadResume` | `jobdiva.api.candidates.uploadResume` | `destructive` | Upload resume for the connected JobDiva account. |
| `companies.addCompanyNote` | `jobdiva.api.companies.addCompanyNote` | `write` | Add company note for the connected JobDiva account. |
| `companies.create` | `jobdiva.api.companies.create` | `write` | Create company for the connected JobDiva account. |
| `companies.deleteCompanyNote` | `jobdiva.api.companies.deleteCompanyNote` | `destructive` | Delete company note for the connected JobDiva account. |
| `companies.getCompanyCurrentEmployeeList` | `jobdiva.api.companies.getCompanyCurrentEmployeeList` | `read` | Get Company Current Employee List. |
| `companies.mergeCompany` | `jobdiva.api.companies.mergeCompany` | `destructive` | Merge company for the connected JobDiva account. |
| `companies.search` | `jobdiva.api.companies.search` | `read` | Search company for the connected JobDiva account. |
| `companies.update` | `jobdiva.api.companies.update` | `write` | Update Company Profile. |
| `contacts.addContactNoteAction` | `jobdiva.api.contacts.addContactNoteAction` | `write` | Add Contact Note Action. |
| `contacts.addContactsToHotlist` | `jobdiva.api.contacts.addContactsToHotlist` | `write` | Add Contacts to Hotlist. |
| `contacts.addContactToHotlist` | `jobdiva.api.contacts.addContactToHotlist` | `write` | Add Contact to Hotlist. |
| `contacts.addListValuesToContactUDF` | `jobdiva.api.contacts.addListValuesToContactUDF` | `write` | Add values to List (Multiple Selection) Contact UDFs. |
| `contacts.create` | `jobdiva.api.contacts.create` | `write` | Create contact for the connected JobDiva account. |
| `contacts.createContactHotlist` | `jobdiva.api.contacts.createContactHotlist` | `write` | Create Contact Hotlist. |
| `contacts.createContactNote` | `jobdiva.api.contacts.createContactNote` | `write` | Create contact note for the connected JobDiva account. |
| `contacts.createContacts` | `jobdiva.api.contacts.createContacts` | `write` | Create contacts for the connected JobDiva account. |
| `contacts.deleteContact` | `jobdiva.api.contacts.deleteContact` | `destructive` | Delete contact for the connected JobDiva account. |
| `contacts.deleteContactNotes` | `jobdiva.api.contacts.deleteContactNotes` | `destructive` | Delete Contact Notes by Note IDs. |
| `contacts.deleteContactsEmail` | `jobdiva.api.contacts.deleteContactsEmail` | `destructive` | Delete Contact Primary/Alternate Emails by Contact ID(s). |
| `contacts.deletedContactsFromHotlists` | `jobdiva.api.contacts.deletedContactsFromHotlists` | `destructive` | Get Contacts Removed from Hotlist. |
| `contacts.deleteListValueFromContactUDF` | `jobdiva.api.contacts.deleteListValueFromContactUDF` | `destructive` | Delete value from List (Multiple Selection) Contact UDF. |
| `contacts.get` | `jobdiva.api.contacts.get` | `read` | Get Contact Data by ID. |
| `contacts.getSocialNetworkTypes` | `jobdiva.api.contacts.getSocialNetworkTypes` | `read` | Get Social Network Types. |
| `contacts.mergeContact` | `jobdiva.api.contacts.mergeContact` | `destructive` | Merge contact for the connected JobDiva account. |
| `contacts.quickContactProfileSearch` | `jobdiva.api.contacts.quickContactProfileSearch` | `read` | Quick Contact Profile Search. |
| `contacts.removeContactsFromHotlist` | `jobdiva.api.contacts.removeContactsFromHotlist` | `destructive` | Remove Contacts From Hotlist. |
| `contacts.search` | `jobdiva.api.contacts.search` | `read` | Search contacts for the connected JobDiva account. |
| `contacts.update` | `jobdiva.api.contacts.update` | `write` | Update Contact Profile. |
| `contacts.updateContacts` | `jobdiva.api.contacts.updateContacts` | `write` | Update Contacts Profile. |
| `contacts.updateContactSNLinks` | `jobdiva.api.contacts.updateContactSNLinks` | `write` | Update Contact Social Network Links. |
| `divisions.getDivisionGroups` | `jobdiva.api.divisions.getDivisionGroups` | `read` | Get List of Division Groups. |
| `divisions.getDivisions` | `jobdiva.api.divisions.getDivisions` | `read` | Get List of all Divisions. |
| `divisions.getJobSectors` | `jobdiva.api.divisions.getJobSectors` | `read` | Get job sectors for the connected JobDiva account. |
| `divisions.getPortals` | `jobdiva.api.divisions.getPortals` | `read` | Get List of Candidate Portals. |
| `divisions.updateDivision` | `jobdiva.api.divisions.updateDivision` | `write` | Update division for the connected JobDiva account. |
| `divisions.updateDivisionGroup` | `jobdiva.api.divisions.updateDivisionGroup` | `write` | Update Division Group. |
| `jobs.cloneJob` | `jobdiva.api.jobs.cloneJob` | `write` | Clone job for the connected JobDiva account. |
| `jobs.create` | `jobdiva.api.jobs.create` | `write` | Create job for the connected JobDiva account. |
| `jobs.createJobNote` | `jobdiva.api.jobs.createJobNote` | `write` | Create job note for the connected JobDiva account. |
| `jobs.deleteJobCatalog` | `jobdiva.api.jobs.deleteJobCatalog` | `destructive` | Delete job catalog for the connected JobDiva account. |
| `jobs.getJobCatalogs` | `jobdiva.api.jobs.getJobCatalogs` | `read` | Get job catalogs for the connected JobDiva account. |
| `jobs.jobAgentSearch` | `jobdiva.api.jobs.jobAgentSearch` | `read` | Job agent search for the connected JobDiva account. |
| `jobs.postUnpostJob` | `jobdiva.api.jobs.postUnpostJob` | `destructive` | Post or Unpost Job to Candidate Portal. |
| `jobs.quickJobSearch` | `jobdiva.api.jobs.quickJobSearch` | `read` | Quick job search for the connected JobDiva account. |
| `jobs.search` | `jobdiva.api.jobs.search` | `read` | Search job for the connected JobDiva account. |
| `jobs.update` | `jobdiva.api.jobs.update` | `write` | Update job for the connected JobDiva account. |
| `jobs.updateJobCatalog` | `jobdiva.api.jobs.updateJobCatalog` | `write` | Update job catalog for the connected JobDiva account. |
| `jobs.uploadJobAttachment` | `jobdiva.api.jobs.uploadJobAttachment` | `destructive` | Upload Job Attachment. |
| `leads.approveLead` | `jobdiva.api.leads.approveLead` | `destructive` | Approve lead for the connected JobDiva account. |
| `leads.create` | `jobdiva.api.leads.create` | `write` | Create lead for the connected JobDiva account. |
| `leads.deleteLead` | `jobdiva.api.leads.deleteLead` | `destructive` | Delete lead for the connected JobDiva account. |
| `leads.get` | `jobdiva.api.leads.get` | `read` | Get Lead Information. |
| `leads.rejectLead` | `jobdiva.api.leads.rejectLead` | `destructive` | Reject lead for the connected JobDiva account. |
| `leads.undoRejectLead` | `jobdiva.api.leads.undoRejectLead` | `destructive` | Undo reject lead for the connected JobDiva account. |
| `leads.update` | `jobdiva.api.leads.update` | `write` | Update lead for the connected JobDiva account. |
| `opportunities.create` | `jobdiva.api.opportunities.create` | `write` | Create New Opportunity. |
| `reference.addListValuesToUDF` | `jobdiva.api.reference.addListValuesToUDF` | `write` | Add values to List (Multiple Selection) UDFs. |
| `reference.addResumeSource` | `jobdiva.api.reference.addResumeSource` | `write` | Add resume source for the connected JobDiva account. |
| `reference.apiLimits` | `jobdiva.api.reference.apiLimits` | `read` | Get API Limits for Team. |
| `reference.createJobApplication` | `jobdiva.api.reference.createJobApplication` | `write` | Create Job Application. |
| `reference.deleteListValueFromUDF` | `jobdiva.api.reference.deleteListValueFromUDF` | `destructive` | Delete value from List (Multiple Selection) UDF. |
| `reference.getCountries` | `jobdiva.api.reference.getCountries` | `read` | Get countries for the connected JobDiva account. |
| `reference.getCountriesWithStates` | `jobdiva.api.reference.getCountriesWithStates` | `read` | Get Countries and their States. |
| `reference.getTimezones` | `jobdiva.api.reference.getTimezones` | `read` | Get timezones for the connected JobDiva account. |
| `reference.saveEmail` | `jobdiva.api.reference.saveEmail` | `destructive` | Save email for the connected JobDiva account. |
| `reference.updateCoddlerStatus` | `jobdiva.api.reference.updateCoddlerStatus` | `write` | Update Coddler Status. |
| `reference.updateUDFNames` | `jobdiva.api.reference.updateUDFNames` | `write` | Update udfnames for the connected JobDiva account. |
| `reference.userfieldsList` | `jobdiva.api.reference.userfieldsList` | `read` | Get List of UDFs (User-Defined Fields). |
| `starts.cancelStart` | `jobdiva.api.starts.cancelStart` | `destructive` | Cancel Candidate Start. |
| `starts.create` | `jobdiva.api.starts.create` | `destructive` | Create start for the connected JobDiva account. |
| `starts.createSubmittal` | `jobdiva.api.starts.createSubmittal` | `write` | Create submittal for the connected JobDiva account. |
| `starts.search` | `jobdiva.api.starts.search` | `read` | Search start for the connected JobDiva account. |
| `starts.searchSubmittal` | `jobdiva.api.starts.searchSubmittal` | `read` | Search submittal for the connected JobDiva account. |
| `starts.setStart` | `jobdiva.api.starts.setStart` | `destructive` | Set start for the connected JobDiva account. |
| `starts.terminateStart` | `jobdiva.api.starts.terminateStart` | `destructive` | Terminate start for the connected JobDiva account. |
| `starts.update` | `jobdiva.api.starts.update` | `write` | Update start for the connected JobDiva account. |
| `starts.updateSubmittal` | `jobdiva.api.starts.updateSubmittal` | `write` | Update submittal for the connected JobDiva account. |
| `users.updateEmailSignature` | `jobdiva.api.users.updateEmailSignature` | `destructive` | Update Recruiter Email Signature. |
| `users.updateUserProfile` | `jobdiva.api.users.updateUserProfile` | `write` | Update Existing User Profile Data. |
| `users.updateUserUDFs` | `jobdiva.api.users.updateUserUDFs` | `write` | Update user udfs for the connected JobDiva account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jobdiva

## License

Apache-2.0
