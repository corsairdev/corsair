import type { Route } from '../client';
export const routes = {
	'candidates.create': {
		method: 'POST',
		path: '/candidates/',
		status: [201],
		description: 'Create a new candidate.',
		riskLevel: 'write',
	},
	'candidates.list': {
		method: 'GET',
		path: '/candidates/',
		status: [200],
		description: 'Retrieve all candidates ordered alphabetically.',
		riskLevel: 'read',
	},
	'candidates.meetingsList': {
		method: 'GET',
		path: '/candidates/{candidate_id}/meetings/',
		status: [200],
		description: 'Meetings list in candidates.',
		riskLevel: 'read',
	},
	'candidates.activitiesCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/activities/',
		status: [201],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'candidates.activitiesList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/activities/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'candidates.activitiesPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'candidates.activitiesRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'candidates.activitiesUpdate': {
		method: 'PUT',
		path: '/candidates/{candidate_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'candidates.attachmentsCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/attachments/',
		status: [201],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'candidates.attachmentsList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/attachments/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'candidates.attachmentsDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/attachments/{id}/',
		status: [204],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'candidates.attachmentsPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'candidates.attachmentsRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'candidates.educationsCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/educations/',
		status: [201],
		description: 'A viewset for viewing and editing educations of a candidate.',
		riskLevel: 'write',
	},
	'candidates.educationsList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/educations/',
		status: [200],
		description: 'A viewset for viewing and editing educations of a candidate.',
		riskLevel: 'read',
	},
	'candidates.educationsDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/educations/{id}/',
		status: [204],
		description: 'A viewset for viewing and editing educations of a candidate.',
		riskLevel: 'destructive',
	},
	'candidates.educationsPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/educations/{id}/',
		status: [200],
		description: 'A viewset for viewing and editing educations of a candidate.',
		riskLevel: 'write',
	},
	'candidates.educationsRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/educations/{id}/',
		status: [200],
		description: 'A viewset for viewing and editing educations of a candidate.',
		riskLevel: 'read',
	},
	'candidates.experiencesCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/experiences/',
		status: [201],
		description:
			'A viewset for viewing and editing experiences of a candidate.',
		riskLevel: 'write',
	},
	'candidates.experiencesList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/experiences/',
		status: [200],
		description:
			'A viewset for viewing and editing experiences of a candidate.',
		riskLevel: 'read',
	},
	'candidates.experiencesDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/experiences/{id}/',
		status: [204],
		description:
			'A viewset for viewing and editing experiences of a candidate.',
		riskLevel: 'destructive',
	},
	'candidates.experiencesPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/experiences/{id}/',
		status: [200],
		description:
			'A viewset for viewing and editing experiences of a candidate.',
		riskLevel: 'write',
	},
	'candidates.experiencesRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/experiences/{id}/',
		status: [200],
		description:
			'A viewset for viewing and editing experiences of a candidate.',
		riskLevel: 'read',
	},
	'candidates.matchesList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/matches/',
		status: [200],
		description: 'Retrieve all matches ordered alphabetically.',
		riskLevel: 'read',
	},
	'candidates.matchesRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/matches/{id}/',
		status: [200],
		description: 'Retrieve a match by id.',
		riskLevel: 'read',
	},
	'candidates.nationalitiesCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/nationalities/',
		status: [201],
		description:
			'A viewset for creating, viewing, edition, deleting candidate nationality.',
		riskLevel: 'write',
	},
	'candidates.nationalitiesList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/nationalities/',
		status: [200],
		description:
			'A viewset for creating, viewing, edition, deleting candidate nationality.',
		riskLevel: 'read',
	},
	'candidates.nationalitiesDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/nationalities/{id}/',
		status: [204],
		description:
			'A viewset for creating, viewing, edition, deleting candidate nationality.',
		riskLevel: 'destructive',
	},
	'candidates.nationalitiesPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/nationalities/{id}/',
		status: [200],
		description:
			'A viewset for creating, viewing, edition, deleting candidate nationality.',
		riskLevel: 'write',
	},
	'candidates.nationalitiesRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/nationalities/{id}/',
		status: [200],
		description:
			'A viewset for creating, viewing, edition, deleting candidate nationality.',
		riskLevel: 'read',
	},
	'candidates.notesCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/notes/',
		status: [201],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'candidates.notesList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/notes/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'candidates.notesDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/notes/{id}/',
		status: [204],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'candidates.notesPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'candidates.notesRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'candidates.resumeCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/resume/',
		status: [201],
		description: 'Resume create in candidates.',
		riskLevel: 'write',
	},
	'candidates.resumeList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/resume/',
		status: [200],
		description: 'Before returning resume, convert to pdf if not pdf.',
		riskLevel: 'read',
	},
	'candidates.resumeDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/resume/{id}/',
		status: [204],
		description: 'Resume delete in candidates.',
		riskLevel: 'destructive',
	},
	'candidates.skillsCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/skills/',
		status: [201],
		description: 'Add a skill to a candidate.',
		riskLevel: 'write',
	},
	'candidates.skillsList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/skills/',
		status: [200],
		description: 'Retrieve all skills associated with a candidate.',
		riskLevel: 'read',
	},
	'candidates.skillsBulkCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/skills/bulk/',
		status: [201],
		description: 'Accepts up to 100 skills.',
		riskLevel: 'destructive',
	},
	'candidates.skillsDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/skills/{id}/',
		status: [204],
		description: 'Delete a candidate skill.',
		riskLevel: 'destructive',
	},
	'candidates.skillsPartialUpdate': {
		method: 'PATCH',
		path: '/candidates/{candidate_pk}/skills/{id}/',
		status: [200],
		description: 'Update partially a candidate skill.',
		riskLevel: 'write',
	},
	'candidates.skillsRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/skills/{id}/',
		status: [200],
		description: 'Retrieve a candidate skill by id.',
		riskLevel: 'read',
	},
	'candidates.skillsUpdate': {
		method: 'PUT',
		path: '/candidates/{candidate_pk}/skills/{id}/',
		status: [200],
		description: 'Update a candidate skill.',
		riskLevel: 'write',
	},
	'candidates.socialMediaCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/social-media/',
		status: [201],
		description: 'Social media create in candidates.',
		riskLevel: 'write',
	},
	'candidates.socialMediaList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/social-media/',
		status: [200],
		description: 'Social media list in candidates.',
		riskLevel: 'read',
	},
	'candidates.socialMediaRead': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/social-media/{id}/',
		status: [200],
		description: 'Social media read in candidates.',
		riskLevel: 'read',
	},
	'candidates.tagsCreate': {
		method: 'POST',
		path: '/candidates/{candidate_pk}/tags/',
		status: [201],
		description: 'Add a tag to a candidate.',
		riskLevel: 'write',
	},
	'candidates.tagsList': {
		method: 'GET',
		path: '/candidates/{candidate_pk}/tags/',
		status: [200],
		description: 'Retrieve all tags associated with a candidate.',
		riskLevel: 'read',
	},
	'candidates.tagsDelete': {
		method: 'DELETE',
		path: '/candidates/{candidate_pk}/tags/{id}/',
		status: [204],
		description: 'Remove a tag from a candidate.',
		riskLevel: 'destructive',
	},
	'candidates.delete': {
		method: 'DELETE',
		path: '/candidates/{id}/',
		status: [204],
		description: 'Delete a candidate.',
		riskLevel: 'destructive',
	},
	'candidates.partialUpdate': {
		method: 'PATCH',
		path: '/candidates/{id}/',
		status: [200],
		description: 'Update partially a candidate details.',
		riskLevel: 'write',
	},
	'candidates.get': {
		method: 'GET',
		path: '/candidates/{id}/',
		status: [200],
		description: 'Retrieve a candidate by id.',
		riskLevel: 'read',
	},
	'clientFields.contact': {
		method: 'GET',
		path: '/client-fields/contact/',
		status: [200],
		description:
			"Return a flat list of the client's contact fields, including native and custom fields.",
		riskLevel: 'read',
	},
	'clientFields.job': {
		method: 'GET',
		path: '/client-fields/job/',
		status: [200],
		description:
			"Return a flat list of the client's job fields, including native and custom fields.",
		riskLevel: 'read',
	},
	'clientFields.organization': {
		method: 'GET',
		path: '/client-fields/organization/',
		status: [200],
		description:
			"Return a flat list of the client's organization fields, including native and custom fields.",
		riskLevel: 'read',
	},
	'contacts.create': {
		method: 'POST',
		path: '/contacts/',
		status: [201],
		description: 'A viewset for viewing contacts of a client.',
		riskLevel: 'write',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts/',
		status: [200],
		description: 'A viewset for viewing contacts of a client.',
		riskLevel: 'read',
	},
	'contacts.meetingsList': {
		method: 'GET',
		path: '/contacts/{contact_id}/meetings/',
		status: [200],
		description:
			"Returns the AI Notetaker record of a contact, with links to each meeting's recording, transcription and AI assessment.",
		riskLevel: 'read',
	},
	'contacts.activitiesCreate': {
		method: 'POST',
		path: '/contacts/{contact_pk}/activities/',
		status: [201],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'contacts.activitiesList': {
		method: 'GET',
		path: '/contacts/{contact_pk}/activities/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'contacts.activitiesPartialUpdate': {
		method: 'PATCH',
		path: '/contacts/{contact_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'contacts.activitiesRead': {
		method: 'GET',
		path: '/contacts/{contact_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'contacts.activitiesUpdate': {
		method: 'PUT',
		path: '/contacts/{contact_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'contacts.attachmentsCreate': {
		method: 'POST',
		path: '/contacts/{contact_pk}/attachments/',
		status: [201],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'contacts.attachmentsList': {
		method: 'GET',
		path: '/contacts/{contact_pk}/attachments/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'contacts.attachmentsDelete': {
		method: 'DELETE',
		path: '/contacts/{contact_pk}/attachments/{id}/',
		status: [204],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'contacts.attachmentsPartialUpdate': {
		method: 'PATCH',
		path: '/contacts/{contact_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'contacts.attachmentsRead': {
		method: 'GET',
		path: '/contacts/{contact_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'contacts.notesCreate': {
		method: 'POST',
		path: '/contacts/{contact_pk}/notes/',
		status: [201],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'contacts.notesList': {
		method: 'GET',
		path: '/contacts/{contact_pk}/notes/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'contacts.notesDelete': {
		method: 'DELETE',
		path: '/contacts/{contact_pk}/notes/{id}/',
		status: [204],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'contacts.notesPartialUpdate': {
		method: 'PATCH',
		path: '/contacts/{contact_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'contacts.notesRead': {
		method: 'GET',
		path: '/contacts/{contact_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/contacts/{id}/',
		status: [204],
		description: 'A viewset for viewing contacts of a client.',
		riskLevel: 'destructive',
	},
	'contacts.partialUpdate': {
		method: 'PATCH',
		path: '/contacts/{id}/',
		status: [200],
		description: 'A viewset for viewing contacts of a client.',
		riskLevel: 'write',
	},
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{id}/',
		status: [200],
		description: 'A viewset for viewing contacts of a client.',
		riskLevel: 'read',
	},
	'currencies.list': {
		method: 'GET',
		path: '/currencies/',
		status: [200],
		description: 'Endpoint that lists the currencies supported by Manatal.',
		riskLevel: 'read',
	},
	'currencies.get': {
		method: 'GET',
		path: '/currencies/{id}/',
		status: [200],
		description: 'Endpoint that lists the currencies supported by Manatal.',
		riskLevel: 'read',
	},
	'industries.list': {
		method: 'GET',
		path: '/industries/',
		status: [200],
		description: 'Endpoint that lists the industries added in Manatal.',
		riskLevel: 'read',
	},
	'industries.get': {
		method: 'GET',
		path: '/industries/{id}/',
		status: [200],
		description: 'Endpoint that lists the industries added in Manatal.',
		riskLevel: 'read',
	},
	'jobPipelines.list': {
		method: 'GET',
		path: '/job-pipelines/',
		status: [200],
		description: 'Retrieve all job pipelines ordered alphabetically.',
		riskLevel: 'read',
	},
	'jobPipelines.get': {
		method: 'GET',
		path: '/job-pipelines/{id}/',
		status: [200],
		description: 'A viewset for viewing and editing job pipelines.',
		riskLevel: 'read',
	},
	'jobs.create': {
		method: 'POST',
		path: '/jobs/',
		status: [201],
		description: 'Create a new job.',
		riskLevel: 'write',
	},
	'jobs.list': {
		method: 'GET',
		path: '/jobs/',
		status: [200],
		description:
			'Retrieve all jobs ordered alphabetically by job position name.',
		riskLevel: 'read',
	},
	'jobs.delete': {
		method: 'DELETE',
		path: '/jobs/{id}/',
		status: [204],
		description: 'Delete a job.',
		riskLevel: 'destructive',
	},
	'jobs.partialUpdate': {
		method: 'PATCH',
		path: '/jobs/{id}/',
		status: [200],
		description: 'Update partially a job details.',
		riskLevel: 'write',
	},
	'jobs.get': {
		method: 'GET',
		path: '/jobs/{id}/',
		status: [200],
		description: 'Retrieve a job by id.',
		riskLevel: 'read',
	},
	'jobs.meetingsList': {
		method: 'GET',
		path: '/jobs/{job_id}/meetings/',
		status: [200],
		description:
			"Returns the AI Interviewer records of a job, with links to each meeting's recording, transcription and AI assessment.",
		riskLevel: 'read',
	},
	'jobs.activitiesCreate': {
		method: 'POST',
		path: '/jobs/{job_pk}/activities/',
		status: [201],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'jobs.activitiesList': {
		method: 'GET',
		path: '/jobs/{job_pk}/activities/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'jobs.activitiesPartialUpdate': {
		method: 'PATCH',
		path: '/jobs/{job_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'jobs.activitiesRead': {
		method: 'GET',
		path: '/jobs/{job_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'jobs.activitiesUpdate': {
		method: 'PUT',
		path: '/jobs/{job_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'jobs.attachmentsCreate': {
		method: 'POST',
		path: '/jobs/{job_pk}/attachments/',
		status: [201],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'jobs.attachmentsList': {
		method: 'GET',
		path: '/jobs/{job_pk}/attachments/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'jobs.attachmentsDelete': {
		method: 'DELETE',
		path: '/jobs/{job_pk}/attachments/{id}/',
		status: [204],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'jobs.attachmentsPartialUpdate': {
		method: 'PATCH',
		path: '/jobs/{job_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'jobs.attachmentsRead': {
		method: 'GET',
		path: '/jobs/{job_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'jobs.matchesList': {
		method: 'GET',
		path: '/jobs/{job_pk}/matches/',
		status: [200],
		description: 'Retrieve all matches ordered alphabetically.',
		riskLevel: 'read',
	},
	'jobs.matchesRead': {
		method: 'GET',
		path: '/jobs/{job_pk}/matches/{id}/',
		status: [200],
		description: 'Retrieve a match by id.',
		riskLevel: 'read',
	},
	'jobs.notesCreate': {
		method: 'POST',
		path: '/jobs/{job_pk}/notes/',
		status: [201],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'jobs.notesList': {
		method: 'GET',
		path: '/jobs/{job_pk}/notes/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'jobs.notesDelete': {
		method: 'DELETE',
		path: '/jobs/{job_pk}/notes/{id}/',
		status: [204],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'jobs.notesPartialUpdate': {
		method: 'PATCH',
		path: '/jobs/{job_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'jobs.notesRead': {
		method: 'GET',
		path: '/jobs/{job_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'languages.list': {
		method: 'GET',
		path: '/languages/',
		status: [200],
		description: 'Endpoint that lists the languages supported by Manatal.',
		riskLevel: 'read',
	},
	'languages.get': {
		method: 'GET',
		path: '/languages/{id}/',
		status: [200],
		description: 'Endpoint that lists the languages supported by Manatal.',
		riskLevel: 'read',
	},
	'matchStages.list': {
		method: 'GET',
		path: '/match-stages/',
		status: [200],
		description: 'A viewset for viewing and editing match stages.',
		riskLevel: 'read',
	},
	'matchStages.get': {
		method: 'GET',
		path: '/match-stages/{id}/',
		status: [200],
		description: 'A viewset for viewing and editing match stages.',
		riskLevel: 'read',
	},
	'matches.create': {
		method: 'POST',
		path: '/matches/',
		status: [201],
		description: 'Create a new match.',
		riskLevel: 'write',
	},
	'matches.list': {
		method: 'GET',
		path: '/matches/',
		status: [200],
		description: 'Retrieve all matches ordered alphabetically.',
		riskLevel: 'read',
	},
	'matches.delete': {
		method: 'DELETE',
		path: '/matches/{id}/',
		status: [204],
		description: 'Delete a match.',
		riskLevel: 'destructive',
	},
	'matches.partialUpdate': {
		method: 'PATCH',
		path: '/matches/{id}/',
		status: [200],
		description: 'Update partially a match details.',
		riskLevel: 'write',
	},
	'matches.get': {
		method: 'GET',
		path: '/matches/{id}/',
		status: [200],
		description: 'Retrieve a match by id.',
		riskLevel: 'read',
	},
	'matches.activitiesCreate': {
		method: 'POST',
		path: '/matches/{match_pk}/activities/',
		status: [201],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'matches.activitiesList': {
		method: 'GET',
		path: '/matches/{match_pk}/activities/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'matches.activitiesPartialUpdate': {
		method: 'PATCH',
		path: '/matches/{match_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'matches.activitiesRead': {
		method: 'GET',
		path: '/matches/{match_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'matches.activitiesUpdate': {
		method: 'PUT',
		path: '/matches/{match_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'matches.attachmentsCreate': {
		method: 'POST',
		path: '/matches/{match_pk}/attachments/',
		status: [201],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'matches.attachmentsList': {
		method: 'GET',
		path: '/matches/{match_pk}/attachments/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'matches.attachmentsDelete': {
		method: 'DELETE',
		path: '/matches/{match_pk}/attachments/{id}/',
		status: [204],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'matches.attachmentsPartialUpdate': {
		method: 'PATCH',
		path: '/matches/{match_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'matches.attachmentsRead': {
		method: 'GET',
		path: '/matches/{match_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'matches.notesCreate': {
		method: 'POST',
		path: '/matches/{match_pk}/notes/',
		status: [201],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'matches.notesList': {
		method: 'GET',
		path: '/matches/{match_pk}/notes/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'matches.notesDelete': {
		method: 'DELETE',
		path: '/matches/{match_pk}/notes/{id}/',
		status: [204],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'matches.notesPartialUpdate': {
		method: 'PATCH',
		path: '/matches/{match_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'matches.notesRead': {
		method: 'GET',
		path: '/matches/{match_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'nationalities.list': {
		method: 'GET',
		path: '/nationalities/',
		status: [200],
		description: 'Endpoint that lists the nationalities supported by Manatal.',
		riskLevel: 'read',
	},
	'nationalities.get': {
		method: 'GET',
		path: '/nationalities/{id}/',
		status: [200],
		description: 'Endpoint that lists the nationalities supported by Manatal.',
		riskLevel: 'read',
	},
	'organizations.create': {
		method: 'POST',
		path: '/organizations/',
		status: [201],
		description: 'Create a new organization.',
		riskLevel: 'write',
	},
	'organizations.list': {
		method: 'GET',
		path: '/organizations/',
		status: [200],
		description: 'Retrieve all organizations ordered alphabetically.',
		riskLevel: 'read',
	},
	'organizations.layout': {
		method: 'GET',
		path: '/organizations/layout/',
		status: [200],
		description:
			"Retrieve the client's organization kanban stages, ordered by rank.",
		riskLevel: 'read',
	},
	'organizations.delete': {
		method: 'DELETE',
		path: '/organizations/{id}/',
		status: [204],
		description: 'Delete an organization.',
		riskLevel: 'destructive',
	},
	'organizations.partialUpdate': {
		method: 'PATCH',
		path: '/organizations/{id}/',
		status: [200],
		description: 'Update partially an organization details.',
		riskLevel: 'write',
	},
	'organizations.get': {
		method: 'GET',
		path: '/organizations/{id}/',
		status: [200],
		description: 'Retrieve an organization by id.',
		riskLevel: 'read',
	},
	'organizations.activitiesCreate': {
		method: 'POST',
		path: '/organizations/{organization_pk}/activities/',
		status: [201],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'organizations.activitiesList': {
		method: 'GET',
		path: '/organizations/{organization_pk}/activities/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'organizations.activitiesPartialUpdate': {
		method: 'PATCH',
		path: '/organizations/{organization_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'organizations.activitiesRead': {
		method: 'GET',
		path: '/organizations/{organization_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'read',
	},
	'organizations.activitiesUpdate': {
		method: 'PUT',
		path: '/organizations/{organization_pk}/activities/{id}/',
		status: [200],
		description:
			'An API endpoint that allows activities to be viewed, created, or updated.',
		riskLevel: 'write',
	},
	'organizations.attachmentsCreate': {
		method: 'POST',
		path: '/organizations/{organization_pk}/attachments/',
		status: [201],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'organizations.attachmentsList': {
		method: 'GET',
		path: '/organizations/{organization_pk}/attachments/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'organizations.attachmentsDelete': {
		method: 'DELETE',
		path: '/organizations/{organization_pk}/attachments/{id}/',
		status: [204],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'organizations.attachmentsPartialUpdate': {
		method: 'PATCH',
		path: '/organizations/{organization_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'organizations.attachmentsRead': {
		method: 'GET',
		path: '/organizations/{organization_pk}/attachments/{id}/',
		status: [200],
		description:
			'An API endpoint that allows attachments to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'organizations.notesCreate': {
		method: 'POST',
		path: '/organizations/{organization_pk}/notes/',
		status: [201],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'organizations.notesList': {
		method: 'GET',
		path: '/organizations/{organization_pk}/notes/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'organizations.notesDelete': {
		method: 'DELETE',
		path: '/organizations/{organization_pk}/notes/{id}/',
		status: [204],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'destructive',
	},
	'organizations.notesPartialUpdate': {
		method: 'PATCH',
		path: '/organizations/{organization_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'write',
	},
	'organizations.notesRead': {
		method: 'GET',
		path: '/organizations/{organization_pk}/notes/{id}/',
		status: [200],
		description:
			'An API endpoint that allows infos/notes to be viewed, deleted or updated.',
		riskLevel: 'read',
	},
	'skills.create': {
		method: 'POST',
		path: '/skills/',
		status: [201],
		description: 'Bulk create client-only skills for the authenticated client.',
		riskLevel: 'write',
	},
	'skills.list': {
		method: 'GET',
		path: '/skills/',
		status: [200],
		description: 'Retrieve all skills available to the authenticated client.',
		riskLevel: 'read',
	},
	'users.list': {
		method: 'GET',
		path: '/users/',
		status: [200],
		description: 'Retrieve all users ordered alphabetically.',
		riskLevel: 'read',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{id}/',
		status: [200],
		description: 'Retrieve a user by id.',
		riskLevel: 'read',
	},
} as const satisfies Record<string, Route>;
