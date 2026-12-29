# @corsair-dev/manatal

Manage recruiting jobs, organizations, candidates, hiring matches, contacts and team activity.

## Install

```bash
pnpm add @corsair-dev/manatal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `candidates.activitiesCreate` | `manatal.api.candidates.activitiesCreate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `candidates.activitiesList` | `manatal.api.candidates.activitiesList` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `candidates.activitiesPartialUpdate` | `manatal.api.candidates.activitiesPartialUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `candidates.activitiesRead` | `manatal.api.candidates.activitiesRead` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `candidates.activitiesUpdate` | `manatal.api.candidates.activitiesUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `candidates.attachmentsCreate` | `manatal.api.candidates.attachmentsCreate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `candidates.attachmentsDelete` | `manatal.api.candidates.attachmentsDelete` | `destructive` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `candidates.attachmentsList` | `manatal.api.candidates.attachmentsList` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `candidates.attachmentsPartialUpdate` | `manatal.api.candidates.attachmentsPartialUpdate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `candidates.attachmentsRead` | `manatal.api.candidates.attachmentsRead` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `candidates.create` | `manatal.api.candidates.create` | `write` | Create a new candidate. |
| `candidates.delete` | `manatal.api.candidates.delete` | `destructive` | Delete a candidate. |
| `candidates.educationsCreate` | `manatal.api.candidates.educationsCreate` | `write` | A viewset for viewing and editing educations of a candidate. |
| `candidates.educationsDelete` | `manatal.api.candidates.educationsDelete` | `destructive` | A viewset for viewing and editing educations of a candidate. |
| `candidates.educationsList` | `manatal.api.candidates.educationsList` | `read` | A viewset for viewing and editing educations of a candidate. |
| `candidates.educationsPartialUpdate` | `manatal.api.candidates.educationsPartialUpdate` | `write` | A viewset for viewing and editing educations of a candidate. |
| `candidates.educationsRead` | `manatal.api.candidates.educationsRead` | `read` | A viewset for viewing and editing educations of a candidate. |
| `candidates.experiencesCreate` | `manatal.api.candidates.experiencesCreate` | `write` | A viewset for viewing and editing experiences of a candidate. |
| `candidates.experiencesDelete` | `manatal.api.candidates.experiencesDelete` | `destructive` | A viewset for viewing and editing experiences of a candidate. |
| `candidates.experiencesList` | `manatal.api.candidates.experiencesList` | `read` | A viewset for viewing and editing experiences of a candidate. |
| `candidates.experiencesPartialUpdate` | `manatal.api.candidates.experiencesPartialUpdate` | `write` | A viewset for viewing and editing experiences of a candidate. |
| `candidates.experiencesRead` | `manatal.api.candidates.experiencesRead` | `read` | A viewset for viewing and editing experiences of a candidate. |
| `candidates.get` | `manatal.api.candidates.get` | `read` | Retrieve a candidate by id. |
| `candidates.list` | `manatal.api.candidates.list` | `read` | Retrieve all candidates ordered alphabetically. |
| `candidates.matchesList` | `manatal.api.candidates.matchesList` | `read` | Retrieve all matches ordered alphabetically. |
| `candidates.matchesRead` | `manatal.api.candidates.matchesRead` | `read` | Retrieve a match by id. |
| `candidates.meetingsList` | `manatal.api.candidates.meetingsList` | `read` | Meetings list in candidates. |
| `candidates.nationalitiesCreate` | `manatal.api.candidates.nationalitiesCreate` | `write` | A viewset for creating, viewing, edition, deleting candidate nationality. |
| `candidates.nationalitiesDelete` | `manatal.api.candidates.nationalitiesDelete` | `destructive` | A viewset for creating, viewing, edition, deleting candidate nationality. |
| `candidates.nationalitiesList` | `manatal.api.candidates.nationalitiesList` | `read` | A viewset for creating, viewing, edition, deleting candidate nationality. |
| `candidates.nationalitiesPartialUpdate` | `manatal.api.candidates.nationalitiesPartialUpdate` | `write` | A viewset for creating, viewing, edition, deleting candidate nationality. |
| `candidates.nationalitiesRead` | `manatal.api.candidates.nationalitiesRead` | `read` | A viewset for creating, viewing, edition, deleting candidate nationality. |
| `candidates.notesCreate` | `manatal.api.candidates.notesCreate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `candidates.notesDelete` | `manatal.api.candidates.notesDelete` | `destructive` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `candidates.notesList` | `manatal.api.candidates.notesList` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `candidates.notesPartialUpdate` | `manatal.api.candidates.notesPartialUpdate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `candidates.notesRead` | `manatal.api.candidates.notesRead` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `candidates.partialUpdate` | `manatal.api.candidates.partialUpdate` | `write` | Update partially a candidate details. |
| `candidates.resumeCreate` | `manatal.api.candidates.resumeCreate` | `write` | Resume create in candidates. |
| `candidates.resumeDelete` | `manatal.api.candidates.resumeDelete` | `destructive` | Resume delete in candidates. |
| `candidates.resumeList` | `manatal.api.candidates.resumeList` | `read` | Before returning resume, convert to pdf if not pdf. |
| `candidates.skillsBulkCreate` | `manatal.api.candidates.skillsBulkCreate` | `destructive` | Accepts up to 100 skills. |
| `candidates.skillsCreate` | `manatal.api.candidates.skillsCreate` | `write` | Add a skill to a candidate. |
| `candidates.skillsDelete` | `manatal.api.candidates.skillsDelete` | `destructive` | Delete a candidate skill. |
| `candidates.skillsList` | `manatal.api.candidates.skillsList` | `read` | Retrieve all skills associated with a candidate. |
| `candidates.skillsPartialUpdate` | `manatal.api.candidates.skillsPartialUpdate` | `write` | Update partially a candidate skill. |
| `candidates.skillsRead` | `manatal.api.candidates.skillsRead` | `read` | Retrieve a candidate skill by id. |
| `candidates.skillsUpdate` | `manatal.api.candidates.skillsUpdate` | `write` | Update a candidate skill. |
| `candidates.socialMediaCreate` | `manatal.api.candidates.socialMediaCreate` | `write` | Social media create in candidates. |
| `candidates.socialMediaList` | `manatal.api.candidates.socialMediaList` | `read` | Social media list in candidates. |
| `candidates.socialMediaRead` | `manatal.api.candidates.socialMediaRead` | `read` | Social media read in candidates. |
| `candidates.tagsCreate` | `manatal.api.candidates.tagsCreate` | `write` | Add a tag to a candidate. |
| `candidates.tagsDelete` | `manatal.api.candidates.tagsDelete` | `destructive` | Remove a tag from a candidate. |
| `candidates.tagsList` | `manatal.api.candidates.tagsList` | `read` | Retrieve all tags associated with a candidate. |
| `clientFields.contact` | `manatal.api.clientFields.contact` | `read` | Return a flat list of the client's contact fields, including native and custom fields. |
| `clientFields.job` | `manatal.api.clientFields.job` | `read` | Return a flat list of the client's job fields, including native and custom fields. |
| `clientFields.organization` | `manatal.api.clientFields.organization` | `read` | Return a flat list of the client's organization fields, including native and custom fields. |
| `contacts.activitiesCreate` | `manatal.api.contacts.activitiesCreate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `contacts.activitiesList` | `manatal.api.contacts.activitiesList` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `contacts.activitiesPartialUpdate` | `manatal.api.contacts.activitiesPartialUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `contacts.activitiesRead` | `manatal.api.contacts.activitiesRead` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `contacts.activitiesUpdate` | `manatal.api.contacts.activitiesUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `contacts.attachmentsCreate` | `manatal.api.contacts.attachmentsCreate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `contacts.attachmentsDelete` | `manatal.api.contacts.attachmentsDelete` | `destructive` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `contacts.attachmentsList` | `manatal.api.contacts.attachmentsList` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `contacts.attachmentsPartialUpdate` | `manatal.api.contacts.attachmentsPartialUpdate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `contacts.attachmentsRead` | `manatal.api.contacts.attachmentsRead` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `contacts.create` | `manatal.api.contacts.create` | `write` | A viewset for viewing contacts of a client. |
| `contacts.delete` | `manatal.api.contacts.delete` | `destructive` | A viewset for viewing contacts of a client. |
| `contacts.get` | `manatal.api.contacts.get` | `read` | A viewset for viewing contacts of a client. |
| `contacts.list` | `manatal.api.contacts.list` | `read` | A viewset for viewing contacts of a client. |
| `contacts.meetingsList` | `manatal.api.contacts.meetingsList` | `read` | Returns the AI Notetaker record of a contact, with links to each meeting's recording, transcription and AI assessment. |
| `contacts.notesCreate` | `manatal.api.contacts.notesCreate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `contacts.notesDelete` | `manatal.api.contacts.notesDelete` | `destructive` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `contacts.notesList` | `manatal.api.contacts.notesList` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `contacts.notesPartialUpdate` | `manatal.api.contacts.notesPartialUpdate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `contacts.notesRead` | `manatal.api.contacts.notesRead` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `contacts.partialUpdate` | `manatal.api.contacts.partialUpdate` | `write` | A viewset for viewing contacts of a client. |
| `currencies.get` | `manatal.api.currencies.get` | `read` | Endpoint that lists the currencies supported by Manatal. |
| `currencies.list` | `manatal.api.currencies.list` | `read` | Endpoint that lists the currencies supported by Manatal. |
| `industries.get` | `manatal.api.industries.get` | `read` | Endpoint that lists the industries added in Manatal. |
| `industries.list` | `manatal.api.industries.list` | `read` | Endpoint that lists the industries added in Manatal. |
| `jobPipelines.get` | `manatal.api.jobPipelines.get` | `read` | A viewset for viewing and editing job pipelines. |
| `jobPipelines.list` | `manatal.api.jobPipelines.list` | `read` | Retrieve all job pipelines ordered alphabetically. |
| `jobs.activitiesCreate` | `manatal.api.jobs.activitiesCreate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `jobs.activitiesList` | `manatal.api.jobs.activitiesList` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `jobs.activitiesPartialUpdate` | `manatal.api.jobs.activitiesPartialUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `jobs.activitiesRead` | `manatal.api.jobs.activitiesRead` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `jobs.activitiesUpdate` | `manatal.api.jobs.activitiesUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `jobs.attachmentsCreate` | `manatal.api.jobs.attachmentsCreate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `jobs.attachmentsDelete` | `manatal.api.jobs.attachmentsDelete` | `destructive` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `jobs.attachmentsList` | `manatal.api.jobs.attachmentsList` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `jobs.attachmentsPartialUpdate` | `manatal.api.jobs.attachmentsPartialUpdate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `jobs.attachmentsRead` | `manatal.api.jobs.attachmentsRead` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `jobs.create` | `manatal.api.jobs.create` | `write` | Create a new job. |
| `jobs.delete` | `manatal.api.jobs.delete` | `destructive` | Delete a job. |
| `jobs.get` | `manatal.api.jobs.get` | `read` | Retrieve a job by id. |
| `jobs.list` | `manatal.api.jobs.list` | `read` | Retrieve all jobs ordered alphabetically by job position name. |
| `jobs.matchesList` | `manatal.api.jobs.matchesList` | `read` | Retrieve all matches ordered alphabetically. |
| `jobs.matchesRead` | `manatal.api.jobs.matchesRead` | `read` | Retrieve a match by id. |
| `jobs.meetingsList` | `manatal.api.jobs.meetingsList` | `read` | Returns the AI Interviewer records of a job, with links to each meeting's recording, transcription and AI assessment. |
| `jobs.notesCreate` | `manatal.api.jobs.notesCreate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `jobs.notesDelete` | `manatal.api.jobs.notesDelete` | `destructive` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `jobs.notesList` | `manatal.api.jobs.notesList` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `jobs.notesPartialUpdate` | `manatal.api.jobs.notesPartialUpdate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `jobs.notesRead` | `manatal.api.jobs.notesRead` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `jobs.partialUpdate` | `manatal.api.jobs.partialUpdate` | `write` | Update partially a job details. |
| `languages.get` | `manatal.api.languages.get` | `read` | Endpoint that lists the languages supported by Manatal. |
| `languages.list` | `manatal.api.languages.list` | `read` | Endpoint that lists the languages supported by Manatal. |
| `matches.activitiesCreate` | `manatal.api.matches.activitiesCreate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `matches.activitiesList` | `manatal.api.matches.activitiesList` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `matches.activitiesPartialUpdate` | `manatal.api.matches.activitiesPartialUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `matches.activitiesRead` | `manatal.api.matches.activitiesRead` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `matches.activitiesUpdate` | `manatal.api.matches.activitiesUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `matches.attachmentsCreate` | `manatal.api.matches.attachmentsCreate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `matches.attachmentsDelete` | `manatal.api.matches.attachmentsDelete` | `destructive` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `matches.attachmentsList` | `manatal.api.matches.attachmentsList` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `matches.attachmentsPartialUpdate` | `manatal.api.matches.attachmentsPartialUpdate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `matches.attachmentsRead` | `manatal.api.matches.attachmentsRead` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `matches.create` | `manatal.api.matches.create` | `write` | Create a new match. |
| `matches.delete` | `manatal.api.matches.delete` | `destructive` | Delete a match. |
| `matches.get` | `manatal.api.matches.get` | `read` | Retrieve a match by id. |
| `matches.list` | `manatal.api.matches.list` | `read` | Retrieve all matches ordered alphabetically. |
| `matches.notesCreate` | `manatal.api.matches.notesCreate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `matches.notesDelete` | `manatal.api.matches.notesDelete` | `destructive` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `matches.notesList` | `manatal.api.matches.notesList` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `matches.notesPartialUpdate` | `manatal.api.matches.notesPartialUpdate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `matches.notesRead` | `manatal.api.matches.notesRead` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `matches.partialUpdate` | `manatal.api.matches.partialUpdate` | `write` | Update partially a match details. |
| `matchStages.get` | `manatal.api.matchStages.get` | `read` | A viewset for viewing and editing match stages. |
| `matchStages.list` | `manatal.api.matchStages.list` | `read` | A viewset for viewing and editing match stages. |
| `nationalities.get` | `manatal.api.nationalities.get` | `read` | Endpoint that lists the nationalities supported by Manatal. |
| `nationalities.list` | `manatal.api.nationalities.list` | `read` | Endpoint that lists the nationalities supported by Manatal. |
| `organizations.activitiesCreate` | `manatal.api.organizations.activitiesCreate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `organizations.activitiesList` | `manatal.api.organizations.activitiesList` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `organizations.activitiesPartialUpdate` | `manatal.api.organizations.activitiesPartialUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `organizations.activitiesRead` | `manatal.api.organizations.activitiesRead` | `read` | An API endpoint that allows activities to be viewed, created, or updated. |
| `organizations.activitiesUpdate` | `manatal.api.organizations.activitiesUpdate` | `write` | An API endpoint that allows activities to be viewed, created, or updated. |
| `organizations.attachmentsCreate` | `manatal.api.organizations.attachmentsCreate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `organizations.attachmentsDelete` | `manatal.api.organizations.attachmentsDelete` | `destructive` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `organizations.attachmentsList` | `manatal.api.organizations.attachmentsList` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `organizations.attachmentsPartialUpdate` | `manatal.api.organizations.attachmentsPartialUpdate` | `write` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `organizations.attachmentsRead` | `manatal.api.organizations.attachmentsRead` | `read` | An API endpoint that allows attachments to be viewed, deleted or updated. |
| `organizations.create` | `manatal.api.organizations.create` | `write` | Create a new organization. |
| `organizations.delete` | `manatal.api.organizations.delete` | `destructive` | Delete an organization. |
| `organizations.get` | `manatal.api.organizations.get` | `read` | Retrieve an organization by id. |
| `organizations.layout` | `manatal.api.organizations.layout` | `read` | Retrieve the client's organization kanban stages, ordered by rank. |
| `organizations.list` | `manatal.api.organizations.list` | `read` | Retrieve all organizations ordered alphabetically. |
| `organizations.notesCreate` | `manatal.api.organizations.notesCreate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `organizations.notesDelete` | `manatal.api.organizations.notesDelete` | `destructive` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `organizations.notesList` | `manatal.api.organizations.notesList` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `organizations.notesPartialUpdate` | `manatal.api.organizations.notesPartialUpdate` | `write` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `organizations.notesRead` | `manatal.api.organizations.notesRead` | `read` | An API endpoint that allows infos/notes to be viewed, deleted or updated. |
| `organizations.partialUpdate` | `manatal.api.organizations.partialUpdate` | `write` | Update partially an organization details. |
| `skills.create` | `manatal.api.skills.create` | `write` | Bulk create client-only skills for the authenticated client. |
| `skills.list` | `manatal.api.skills.list` | `read` | Retrieve all skills available to the authenticated client. |
| `users.get` | `manatal.api.users.get` | `read` | Retrieve a user by id. |
| `users.list` | `manatal.api.users.list` | `read` | Retrieve all users ordered alphabetically. |

## Auth

Store the Manatal API token for each connected account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/manatal

## License

Apache-2.0
