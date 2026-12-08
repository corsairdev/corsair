// Generated from Greenhouse's OpenAPI spec (https://harvestdocs.greenhouse.io/llms.txt,
// fetched 2026-12-08); greenhouse-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type GreenhouseJsonValue =
	| null
	| boolean
	| number
	| string
	| GreenhouseJsonValue[]
	| { [key: string]: GreenhouseJsonValue | undefined };

export const GREENHOUSE_OPERATION_IDS = [
	'aiOptOutStatuses.list',
	'applicationStages.list',
	'applications.convertToCandidate',
	'applications.create',
	'applications.delete',
	'applications.hire',
	'applications.list',
	'applications.move',
	'applications.moveBulk',
	'applications.reject',
	'applications.search',
	'applications.unreject',
	'applications.update',
	'appliedCandidateTags.create',
	'appliedCandidateTags.delete',
	'appliedCandidateTags.list',
	'approvalFlows.create',
	'approvalFlows.list',
	'approvalFlows.replaceApproverGroups',
	'approvalFlows.requestApprovals',
	'approvalFlows.update',
	'approverGroups.list',
	'approverGroups.replaceApprover',
	'approvers.list',
	'attachments.create',
	'attachments.delete',
	'attachments.list',
	'blockedSpamSources.create',
	'blockedSpamSources.createMany',
	'blockedSpamSources.delete',
	'blockedSpamSources.deleteMany',
	'blockedSpamSources.list',
	'blockedSpamSources.update',
	'blockedSpamSources.updateMany',
	'boardApplications.submit',
	'boardDegrees.list',
	'boardDepartments.get',
	'boardDepartments.list',
	'boardDisciplines.list',
	'boardJobs.get',
	'boardJobs.list',
	'boardOffices.get',
	'boardOffices.list',
	'boardSchools.list',
	'boardSections.get',
	'boardSections.list',
	'boards.get',
	'bulkRequests.get',
	'bulkRequests.list',
	'candidateAttributeTypes.list',
	'candidateEducations.create',
	'candidateEducations.delete',
	'candidateEducations.list',
	'candidateEmployments.create',
	'candidateEmployments.delete',
	'candidateEmployments.list',
	'candidateTags.create',
	'candidateTags.delete',
	'candidateTags.list',
	'candidates.anonymize',
	'candidates.create',
	'candidates.createMany',
	'candidates.delete',
	'candidates.list',
	'candidates.merge',
	'candidates.search',
	'candidates.update',
	'closeReasons.list',
	'customFieldDepartments.create',
	'customFieldDepartments.delete',
	'customFieldDepartments.list',
	'customFieldDependencies.list',
	'customFieldOffices.create',
	'customFieldOffices.delete',
	'customFieldOffices.list',
	'customFieldOptions.create',
	'customFieldOptions.createMany',
	'customFieldOptions.delete',
	'customFieldOptions.deleteMany',
	'customFieldOptions.list',
	'customFieldOptions.update',
	'customFieldOptions.updateMany',
	'customFields.create',
	'customFields.delete',
	'customFields.list',
	'customFields.update',
	'defaultInterviewers.list',
	'demographicAnswerOptions.list',
	'demographicAnswers.list',
	'demographicQuestionSets.list',
	'demographicQuestions.list',
	'departments.create',
	'departments.delete',
	'departments.deleteMany',
	'departments.list',
	'departments.update',
	'departments.updateMany',
	'eeoc.list',
	'emailTemplates.list',
	'focusCandidateAttributes.list',
	'futureJobPermissions.create',
	'futureJobPermissions.delete',
	'futureJobPermissions.list',
	'interviewKits.list',
	'interviewKits.update',
	'interviewMedia.list',
	'interviewerTags.list',
	'interviewers.list',
	'interviews.create',
	'interviews.delete',
	'interviews.list',
	'interviews.update',
	'jobBoardCustomLocations.list',
	'jobBoards.list',
	'jobCandidateAttributes.list',
	'jobHiringManagers.create',
	'jobHiringManagers.delete',
	'jobHiringManagers.list',
	'jobInterviewStages.list',
	'jobInterviews.list',
	'jobNotes.create',
	'jobNotes.delete',
	'jobNotes.list',
	'jobNotes.update',
	'jobOwners.create',
	'jobOwners.delete',
	'jobOwners.list',
	'jobPostLocations.create',
	'jobPostLocations.delete',
	'jobPostLocations.list',
	'jobPostSearchableLocations.list',
	'jobPosts.create',
	'jobPosts.list',
	'jobPosts.update',
	'jobs.create',
	'jobs.createMany',
	'jobs.list',
	'jobs.search',
	'jobs.update',
	'notes.create',
	'notes.delete',
	'notes.list',
	'notes.update',
	'notes.updateMany',
	'offers.create',
	'offers.list',
	'offers.update',
	'offices.create',
	'offices.list',
	'offices.update',
	'offices.updateMany',
	'openings.create',
	'openings.createMany',
	'openings.delete',
	'openings.deleteMany',
	'openings.list',
	'openings.update',
	'openings.updateMany',
	'payInputRanges.list',
	'payInputs.list',
	'prospectDetails.list',
	'prospectPoolStages.list',
	'prospectPools.list',
	'referrers.create',
	'referrers.list',
	'rejectionDetails.list',
	'rejectionDetails.update',
	'rejectionReasons.get',
	'rejectionReasons.list',
	'scorecardCandidateAttributes.list',
	'scorecardQuestionAnswerOptions.list',
	'scorecardQuestionAnswers.list',
	'scorecardQuestionCandidateAttributes.create',
	'scorecardQuestionCandidateAttributes.list',
	'scorecardQuestionCandidateAttributes.update',
	'scorecardQuestionOptions.create',
	'scorecardQuestionOptions.list',
	'scorecardQuestionOptions.update',
	'scorecardQuestions.create',
	'scorecardQuestions.list',
	'scorecardQuestions.update',
	'scorecards.create',
	'scorecards.list',
	'scorecards.update',
	'sources.list',
	'trackingLinks.list',
	'userEmails.create',
	'userEmails.list',
	'userJobPermissions.create',
	'userJobPermissions.createMany',
	'userJobPermissions.delete',
	'userJobPermissions.list',
	'userRoles.list',
	'users.activate',
	'users.activateBulk',
	'users.create',
	'users.createMany',
	'users.deactivate',
	'users.deactivateBulk',
	'users.list',
	'users.revokePermissions',
	'users.revokePermissionsBulk',
	'users.update',
	'users.updateMany',
] as const;

export type GreenhouseOperationId = (typeof GREENHOUSE_OPERATION_IDS)[number];

export type GreenhouseOperationInputs = {
	'aiOptOutStatuses.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		job_ids?: Array<number>;
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'candidate_ids'
			| 'confirmed_at'
			| 'created_at'
			| 'feature'
			| 'id'
			| 'job_id'
			| 'opted_out'
			| 'updated_at'
		>;
		/** Filter to candidates currently opted out (`true`) or to those who have confirmed opting back in (`false`). Omit to return both. */
		opted_out?: boolean;
	};
	'applicationStages.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Return only rows for these interview stages, from `GET /v3/job_interview_stages`, whether or not the application reached them. */
		job_interview_stage_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'created_at'
			| 'current'
			| 'days_in_stage'
			| 'entered_at'
			| 'exited_at'
			| 'id'
			| 'job_interview_stage_id'
			| 'updated_at'
		>;
		/** When `true`, return each application's current stage. Hired applications have no current stage. When `false`, return every other stage, whether or not the application reached it. */
		current?: boolean;
	};
	'applications.convertToCandidate': {
		id: number;
		/** Id of the job to apply the converted candidate to. From `GET /v3/jobs`. */
		job_id: number;
		/** Job interview stage to start on, from `GET /v3/job_interview_stages`; defaults to the job's first stage. */
		to_job_interview_stage_id?: number;
	};
	'applications.create': {
		/** Id of the source to credit the application to. From `GET /v3/sources`. */
		source_id?: number;
		/** Id of the user to set as recruiter. From `GET /v3/users`. */
		recruiter_id?: number;
		/** Id of the user to set as coordinator. From `GET /v3/users`. */
		coordinator_id?: number;
		/** Id of the referrer credited with the application, not a user id. Leave it out or pass `null` for no referrer. From `GET /v3/referrers`. */
		referrer_id?: number | null;
		created_at?: string;
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
				  )
				| null;
		}>;
		/** Id of the candidate the application is for. From `GET /v3/candidates`. */
		candidate_id: number;
		/** Id of the job the candidate applies to. From `GET /v3/jobs`. */
		job_id?: number;
		/** Job interview stage to start on, from `GET /v3/job_interview_stages`; defaults to the job's first stage. */
		initial_stage_id?: number;
		prospect?: boolean;
		/** Jobs the prospect is being considered for, from `GET /v3/jobs`. */
		job_ids?: Array<number>;
		/** Prospect pool to place the prospect in, from `GET /v3/prospect_pools`; defaults to the organization's default prospect pool. */
		prospect_pool_id?: number;
		/** Stage to place the prospect on, from `GET /v3/prospect_pool_stages`. It must belong to `prospect_pool_id`. */
		prospect_pool_stage_id?: number;
		/** User who owns the prospect, from `GET /v3/users`. */
		prospect_owner_id?: number;
		/** Department the prospect is being considered for, from `GET /v3/departments`. */
		prospective_department_id?: number;
		/** Office the prospect is being considered for, from `GET /v3/offices`. You must also send `prospective_department_id`. */
		prospective_office_id?: number;
	};
	'applications.delete': {
		id: string;
	};
	'applications.hire': {
		id: number;
		/** Start date to record on the offer. */
		start_date?: string;
		/** Opening to fill, from `GET /v3/openings`; defaults to the job's first available opening. */
		opening_id?: number;
		/** Close reason recorded on the filled opening, from `GET /v3/close_reasons`. */
		close_reason_id?: number | null;
	};
	'applications.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Return only applications attached to these job (hiring plan) ids. This is the application's current job, not any prospective placement — use `prospective_job_ids` for that. */
		job_ids?: Array<number>;
		/** Return only applications that have a prospective placement on one of these job (hiring plan) ids. Prospective jobs are jobs a candidate is being considered for before being moved onto them; use `job_ids` to filter by the application's current job. */
		prospective_job_ids?: Array<number>;
		/** Comma separated list */
		job_post_ids?: Array<number>;
		/** Comma separated list */
		source_ids?: Array<number>;
		/** Return only applications attributed to these referrer ids. A referrer is the Greenhouse `Referrer` record (see `GET /v3/referrers`) — not a user id. Look up the referrer id for a user via that endpoint first. */
		referrer_ids?: Array<number>;
		/** Return only applications whose current stage matches one of these stage IDs. These are application-stage IDs — the same value returned as `stage_id` on each application — not job interview stage definition IDs (IDs from `GET /v3/job_interview_stages` will not match). */
		stage_ids?: Array<number>;
		/** Return only applications whose current job interview stage matches one of these stage IDs. These are job interview stage definition IDs (IDs from `GET /v3/job_interview_stages`). */
		job_interview_stage_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'agency_note_id'
			| 'answers'
			| 'candidate_id'
			| 'coordinator_id'
			| 'created_at'
			| 'custom_fields'
			| 'id'
			| 'job_id'
			| 'job_interview_stage_id'
			| 'job_post_id'
			| 'last_activity_at'
			| 'location_address'
			| 'needs_decision'
			| 'prospect'
			| 'prospective_job_ids'
			| 'recruiter_id'
			| 'referrer_id'
			| 'rejected_at'
			| 'rejection_reason_id'
			| 'source_id'
			| 'stage_id'
			| 'stage_name'
			| 'status'
			| 'updated_at'
		>;
		/** Filter by the application's lifecycle status, using the same values as the `status` field on each application. `in_process` returns applications still in process; `rejected`, `hired`, and `converted` filter by terminal state. `active` is a deprecated alias for `in_process`. */
		status?: 'rejected' | 'hired' | 'converted' | 'in_process' | 'active';
		/** Filter applications by current stage name (exact match, case sensitive). Useful when you want to slice by stage without first looking up its id. */
		stage_name?: string;
		/** Return only applications whose application custom field value matches this single-select or multi-select option id. */
		custom_field_option_id?: number;
		/** Filter by the application's `last_activity_at`, which usually reflects activity across all of the candidate's applications. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `last_activity_at[gte]=2026-01-01T00:00:00Z&last_activity_at[lte]=2026-04-01T00:00:00Z`). */
		last_activity_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** When `true`, return only prospect applications; when `false`, only non-prospect (candidate) applications. Omit to include both. */
		prospect?: boolean;
	};
	'applications.move': {
		id: number;
		/** Job interview stage the application is currently on, from `GET /v3/job_interview_stages`. The move fails if the application is on a different stage. */
		from_stage_id: number;
		/** Job interview stage to move to, from `GET /v3/job_interview_stages`. It must be on the application's job or on `to_job_id`. */
		to_stage_id?: number;
		/** Job to transfer the application to, from `GET /v3/jobs`. Without `to_stage_id`, the application starts on that job's first stage. */
		to_job_id?: number;
		/** User who sends the target stage's automated emails when the application moves within the same job. From `GET /v3/users`. Only integration service users can set this field. */
		email_from_user_id?: number;
	};
	'applications.moveBulk': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource member action payloads to process. Each item must include the integer `id` of the record to act on and otherwise match the schema of the matching non-bulk member action endpoint; rows are validated and executed independently. */
		data: Array<{
			/** Job interview stage the application is currently on, from `GET /v3/job_interview_stages`. The move fails if the application is on a different stage. */
			from_stage_id: number;
			/** Job interview stage to move to, from `GET /v3/job_interview_stages`. It must be on the application's job or on `to_job_id`. */
			to_stage_id?: number;
			/** Job to transfer the application to, from `GET /v3/jobs`. Without `to_stage_id`, the application starts on that job's first stage. */
			to_job_id?: number;
			/** User who sends the target stage's automated emails when the application moves within the same job. From `GET /v3/users`. Only integration service users can set this field. */
			email_from_user_id?: number;
			id: number;
		}>;
	};
	'applications.reject': {
		id: number;
		/** From `GET /v3/rejection_reasons`. */
		rejection_reason_id: number;
		notes?: string;
		/** Send this object to email the candidate a rejection. No email is sent when the candidate's `can_email` is false. */
		rejection_email?: {
			/** When to send the email; omit to send it right away. */
			send_email_at?: string;
			/** Candidate rejection email template to send, from `GET /v3/email_templates`. */
			email_template_id?: number;
			/** User who sends the email, from `GET /v3/users`. Defaults to the caller. Only integration service users can set this field. */
			email_from_user_id?: number;
		};
		/** Answers to the organization's rejection question custom fields. */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'applications.search': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Return only applications belonging to these candidate (person) ids. */
		candidate_ids?: Array<number>;
		/** Return only applications on these job ids. */
		job_ids?: Array<number>;
		/** Return only applications attributed to these source ids. */
		source_ids?: Array<number>;
		/** Return only applications attributed to these referrer (user) ids. */
		referrer_ids?: Array<number>;
		/** Return only applications currently in these interview stage ids. */
		stage_ids?: Array<number>;
		/** Return only applications submitted through these job post ids. */
		job_post_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'agency_note_id'
			| 'answers'
			| 'candidate_id'
			| 'coordinator_id'
			| 'created_at'
			| 'custom_fields'
			| 'id'
			| 'job_id'
			| 'job_interview_stage_id'
			| 'job_post_id'
			| 'last_activity_at'
			| 'location_address'
			| 'needs_decision'
			| 'prospect'
			| 'prospective_job_ids'
			| 'recruiter_id'
			| 'referrer_id'
			| 'rejected_at'
			| 'rejection_reason_id'
			| 'source_id'
			| 'stage_id'
			| 'stage_name'
			| 'status'
			| 'updated_at'
		>;
		/** Free-text search term. */
		search?: string;
		/** When `true`, return only prospect applications; when `false`, only non-prospect applications. Omit to include both. */
		prospect?: boolean;
		/** Filter by the lifecycle status of the application's job. Defaults to `open` when omitted, so applications on closed or draft jobs are excluded unless you pass `all` (or that status). */
		job_status?: 'all' | 'open' | 'closed' | 'draft';
		/** Return only applications on jobs in this department. */
		department_id?: number;
		/** Return only applications on jobs in this office. */
		office_id?: number;
		/** Return only applications that have this user assigned as their recruiter. This is the per-application assignment, not the job's hiring team: use `user_id` with `user_role` to filter by the job's recruiter. */
		recruiter_id?: number;
		/** Return only applications that have this user assigned as their coordinator. This is the per-application assignment, not the job's hiring team: use `user_id` with `user_role` to filter by the job's coordinator. */
		coordinator_id?: number;
		/** Return only applications whose job has this hiring manager. */
		hiring_manager_id?: number;
		/** Return only applications on jobs where this user is on the hiring team. Combine with `user_role` to scope by role; without `user_role`, any role matches. */
		user_id?: number;
		/** Restrict the `user_id` filter to a specific role on the job's hiring team. Has no effect without `user_id`. */
		user_role?:
			| 'any_role'
			| 'hiring_manager'
			| 'recruiter'
			| 'coordinator'
			| 'sourcer'
			| 'following';
		/** Filter by the application's current stage outcome (e.g. still in process, hired, rejected). */
		stage_status?: 'rejected' | 'paused' | 'completed' | 'hired' | 'in_process';
		/** Return only applications whose candidate has this tag id. */
		candidate_tag_id?: number;
		/** Return only prospect applications in this prospect pool. */
		prospect_pool_id?: number;
		/** Return only applications currently in one of these interview stage names (exact match, case sensitive). Use alongside `stage_ids` when you want name-based filtering without an extra id lookup. */
		stage_name?: Array<string>;
	};
	'applications.unreject': {
		id: number;
	};
	'applications.update': {
		id: number;
		/** Id of the source to credit the application to. From `GET /v3/sources`. */
		source_id?: number;
		/** Id of the referrer credited with the application, not a user id. Pass `null` to clear the referrer. From `GET /v3/referrers`. */
		referrer_id?: number | null;
		/** Id of the user to set as recruiter. From `GET /v3/users`. */
		recruiter_id?: number;
		/** Id of the user to set as coordinator. From `GET /v3/users`. */
		coordinator_id?: number;
		/** Id of the prospect pool to move the prospect to, ignored for candidate applications. From `GET /v3/prospect_pools`. */
		prospect_pool_id?: number;
		/** Id of the stage to move the prospect to, within the given or current prospect pool. From `GET /v3/prospect_pool_stages`. */
		prospect_stage_id?: number;
		rejected_at?: string;
		created_at?: string;
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
				  )
				| null;
		}>;
	};
	'appliedCandidateTags.create': {
		/** Id of the candidate to tag. From `GET /v3/candidates`. */
		candidate_id: number;
		/** Id of the tag to apply. From `GET /v3/candidate_tags`. */
		candidate_tag_id: number;
	};
	'appliedCandidateTags.delete': {
		id: string;
	};
	'appliedCandidateTags.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		candidate_tag_ids?: Array<number>;
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			'candidate_id' | 'candidate_tag_id' | 'created_at' | 'id' | 'updated_at'
		>;
	};
	'approvalFlows.create': {
		/** Id of the job (hiring plan) this approval flow will gate, from `GET /v3/jobs`. */
		job_id: number;
		/** Id of the specific offer this approval flow will gate. Only valid (and required) when `approval_type` is `offer_candidate`; omit for `open_job` and `offer_job` flows. From `GET /v3/offers`. */
		offer_id?: number;
		/** What this flow approves. `open_job` gates opening the job for recruiting, `offer_job` gates allowing offers to be created on the job, and `offer_candidate` gates extending an individual offer to a candidate. Each job allows at most one `open_job` and one `offer_job` flow; `offer_candidate` flows… */
		approval_type: 'open_job' | 'offer_job' | 'offer_candidate';
		/** When `true`, approver groups resolve one at a time in submitted order — only after the current group resolves as approved are the next group's approvers asked. When `false`, all groups are activated in parallel once the flow is started. */
		sequential: boolean;
		/** Ordered tiers of approvers to seed into the new flow. The array's index becomes each group's `sort_order` (zero-based), so earlier entries are asked first in sequential flows. */
		approver_groups: Array<{
			/** Number of approvers in this group whose approvals are needed to resolve the group as approved (the M in "M of N"). Must be at least 1 and no greater than the number of `approvers` in the group. */
			approvals_required: number;
			/** Users to add as approvers in this group. Each entry must identify exactly one user via `user_id`, `email`, or `employee_id`; the service resolves the identifier to a user in the caller's organization and returns 422 if any entry cannot be matched or is duplicated across groups in the same flow. */
			approvers: Array<{
				/** Email of an existing, non-disabled user in the caller's organization. */
				email?: string;
				/** External employee id (from employee data sync) of an existing, non-disabled user in the caller's organization. Useful when an HRIS holds employee ids but not Greenhouse user ids. */
				employee_id?: string;
				/** Id of an existing, non-disabled user in the caller's organization. From `GET /v3/users`. */
				user_id?: number;
			}>;
		}>;
	};
	'approvalFlows.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only approval flows on these job ids, including flows on these jobs' offers. Flows of every `approval_type` are returned. From `GET /v3/jobs`. */
		job_ids?: Array<number>;
		/** Return only the `offer_candidate` approval flows on these offer ids. From `GET /v3/offers`. */
		offer_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'approval_status'
			| 'approval_type'
			| 'created_at'
			| 'id'
			| 'job_id'
			| 'offer_id'
			| 'requested_by_id'
			| 'sequential'
			| 'updated_at'
			| 'version'
		>;
		/** Filter by the kind of approval the flow gates: `open_job` (opening the job), `offer_job` (allowing offers on the job), or `offer_candidate` (extending an individual offer). */
		approval_type?: 'open_job' | 'offer_job' | 'offer_candidate';
	};
	'approvalFlows.replaceApproverGroups': {
		id: number;
		/** New ordered tiers that will fully replace the flow's existing approver groups. The array's index becomes each group's `sort_order` (zero-based). The flow must be `pending`; resolved (approved or rejected) flows cannot be modified. `open_job` flows can only be modified while the job is in draft… */
		approver_groups: Array<{
			/** Number of approvers in this group whose approvals are needed to resolve the group as approved (the M in "M of N"). Must be at least 1 and no greater than the number of `approvers` in the group. */
			approvals_required: number;
			/** Users to add as approvers in this group. Each entry must identify exactly one user via `user_id`, `email`, or `employee_id`; the service resolves the identifier to a user in the caller's organization and returns 422 if any entry cannot be matched or is duplicated across groups in the same flow. */
			approvers: Array<{
				/** Email of an existing, non-disabled user in the caller's organization. */
				email?: string;
				/** External employee id (from employee data sync) of an existing, non-disabled user in the caller's organization. Useful when an HRIS holds employee ids but not Greenhouse user ids. */
				employee_id?: string;
				/** Id of an existing, non-disabled user in the caller's organization. From `GET /v3/users`. */
				user_id?: number;
			}>;
		}>;
	};
	'approvalFlows.requestApprovals': {
		id: number;
		/** Id of the user to record as the requester of the approval flow. Approval request emails are sent on this user's behalf. The flow echoes the value back as `requested_by_id`. Defaults to the calling user when omitted. From `GET /v3/users`. */
		requested_by_user_id?: number;
	};
	'approvalFlows.update': {
		id: number;
		/** When `true`, Greenhouse asks approver groups one at a time in `sort_order`. Otherwise, it asks all groups at once. */
		sequential?: boolean;
	};
	'approverGroups.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only the approver groups belonging to these approval flow IDs. Each approver group is a single step in its parent flow's approver chain. Use `sort_order` to order the steps within a flow. */
		approval_flow_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'approval_flow_id'
			| 'approvals_required'
			| 'created_at'
			| 'id'
			| 'required_for_exception'
			| 'resolved_at'
			| 'sort_order'
			| 'updated_at'
		>;
	};
	'approverGroups.replaceApprover': {
		id: number;
		/** Id of the user to replace in this approver group. Any approval or rejection they already gave is discarded. The call returns 422 when the user is in this group only through a job custom field. From `GET /v3/users`. */
		remove_user_id: number;
		/** Id of the user who should take the removed approver's place in this group, from `GET /v3/users`. The user must differ from `remove_user_id` and must not already be an approver in the same flow. The user must also be able to read the underlying job or offer. */
		add_user_id: number;
	};
	'approvers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		approver_group_ids?: Array<number>;
		/** Return only approver records assigned to these Greenhouse user ids (the users acting as approvers on the parent approver group). */
		user_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'added_by_custom_field_id'
			| 'approver_group_id'
			| 'auto_reminders_sent'
			| 'created_at'
			| 'id'
			| 'reminder_sent_at'
			| 'reminder_sent_by_id'
			| 'reminders_sent'
			| 'request_sent_at'
			| 'resolved_at'
			| 'resolved_by_id'
			| 'send_auto_reminder_at'
			| 'sort_order'
			| 'status'
			| 'updated_at'
			| 'user_id'
			| 'version_sent'
		>;
		/** Filter by the approver's current state. `waiting` and `due` return pending approvers (commonly used to find approvals still owed); `approved` and `rejected` return resolved approvers. */
		status?: 'waiting' | 'due' | 'approved' | 'rejected';
	};
	'attachments.create': {
		/** Id of the application the attachment will be associated with, from `GET /v3/applications`. */
		application_id: number;
		/** Filename to store the attachment under, including extension. Extensions present in the organization's blocklisted-extensions list are rejected. */
		filename: string;
		/** Classification of the attachment. `resume`, `cover_letter`, and `take_home_test` are candidate-supplied documents; `offer_packet`, `offer_letter`, and `signed_offer_letter` are offer documents; `form_attachment` is generated by Greenhouse forms; `other` is the free-form bucket. `take_home_test`… */
		type:
			| 'resume'
			| 'cover_letter'
			| 'take_home_test'
			| 'offer_packet'
			| 'offer_letter'
			| 'signed_offer_letter'
			| 'other'
			| 'form_attachment';
		/** Base64-encoded file contents. Provide either `content` or `url`, not both. */
		content?: string;
		/** Publicly fetchable URL Greenhouse should download the file from. Provide either `url` or `content`, not both. */
		url?: string;
		/** Who can see the attachment within Greenhouse. `public` is visible to site admins, job admins, and assigned interviewers. `admin_only` is restricted to site admins and assigned job admins. `private` is restricted to admins with explicit private-candidate access. This setting applies only to the… */
		visibility?: 'admin_only' | 'private' | 'public';
	};
	'attachments.delete': {
		id: string;
	};
	'attachments.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Return only attachments whose application belongs to one of these candidates (people). */
		candidate_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'candidate_id'
			| 'created_at'
			| 'filename'
			| 'id'
			| 'type'
			| 'updated_at'
			| 'url'
		>;
		/** Filter by attachment type. `resume`, `cover_letter`, `take_home_test` are candidate-supplied documents; `offer_packet`, `offer_letter`, `signed_offer_letter` are offer documents; `midfunnel_agreement` and `automated_agreement` are e-signed documents; `form_attachment` is generated by Greenhouse… */
		type?:
			| 'resume'
			| 'cover_letter'
			| 'take_home_test'
			| 'offer_packet'
			| 'offer_letter'
			| 'signed_offer_letter'
			| 'other'
			| 'form_attachment'
			| 'midfunnel_agreement'
			| 'automated_agreement';
	};
	'blockedSpamSources.create': {
		/** Kind of identifier `value` represents. `ip_address` accepts a single IPv4 or IPv6 address; `cidr_block` accepts an IPv4 or IPv6 CIDR range (very large subnets — IPv4 prefix `<= 8` or IPv6 prefix `<= 32` — are rejected); `email_address` accepts a full address; `email_domain` accepts a domain (the… */
		source_type: 'ip_address' | 'cidr_block' | 'email_address' | 'email_domain';
		/** The IP, CIDR range, email address, or domain to block, matching the chosen `source_type`. The value is normalized (stripped and lowercased) before being stored, and must be unique per `source_type` within the organization. Common consumer email domains (`gmail.com`, `outlook.com`, `hotmail.com`,… */
		value: string;
		/** Optional free-text annotation, typically used to record why the source was added (e.g. ticket id, internal incident reference). Limited to 255 characters. */
		note?: string;
	};
	'blockedSpamSources.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			/** Kind of identifier `value` represents. `ip_address` accepts a single IPv4 or IPv6 address; `cidr_block` accepts an IPv4 or IPv6 CIDR range (very large subnets — IPv4 prefix `<= 8` or IPv6 prefix `<= 32` — are rejected); `email_address` accepts a full address; `email_domain` accepts a domain (the… */
			source_type:
				| 'ip_address'
				| 'cidr_block'
				| 'email_address'
				| 'email_domain';
			/** The IP, CIDR range, email address, or domain to block, matching the chosen `source_type`. The value is normalized (stripped and lowercased) before being stored, and must be unique per `source_type` within the organization. Common consumer email domains (`gmail.com`, `outlook.com`, `hotmail.com`,… */
			value: string;
			/** Optional free-text annotation, typically used to record why the source was added (e.g. ticket id, internal incident reference). Limited to 255 characters. */
			note?: string;
		}>;
	};
	'blockedSpamSources.delete': {
		id: string;
	};
	'blockedSpamSources.deleteMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records to delete. Each id is dispatched to the matching non-bulk DELETE endpoint in its own Sidekiq job. */
		data: Array<number>;
	};
	'blockedSpamSources.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			'created_at' | 'id' | 'note' | 'source_type' | 'updated_at' | 'value'
		>;
		/** Return only blocked spam sources of this kind. `ip_address` and `cidr_block` cover network-level blocks; `email_address` and `email_domain` cover sender-level blocks. */
		source_type?:
			| 'ip_address'
			| 'cidr_block'
			| 'email_address'
			| 'email_domain';
		/** Return only the blocked spam source whose `value` matches exactly. Matching is case-insensitive and ignores surrounding whitespace (values are stored normalized). For an exact match across all kinds, omit `source_type`; combine with `source_type` to disambiguate when the same string could appear… */
		value?: string;
	};
	'blockedSpamSources.update': {
		id: number;
		/** Replacement annotation for the blocked spam source, typically used to record why the source was added or last touched (e.g. ticket id, internal incident reference). Limited to 255 characters. `source_type` and `value` are immutable — to change either, delete the entry and create a new one. */
		note?: string;
	};
	'blockedSpamSources.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			/** Replacement annotation for the blocked spam source, typically used to record why the source was added or last touched (e.g. ticket id, internal incident reference). Limited to 255 characters. `source_type` and `value` are immutable — to change either, delete the entry and create a new one. */
			note?: string;
			id: number;
		}>;
	};
	'boardApplications.submit': {
		board_token: string;
		id: number;
		first_name: string;
		last_name: string;
		phone?: string;
		location?: string;
		country_short_name?: string;
		applicant_ip?: string;
		mapped_url_token?: string;
		email: string;
		latitude?: number;
		longitude?: number;
		educations?: Array<{
			school_name_id: number;
			degree_id: number;
			discipline_id: number;
			start_date: {
				month: number;
				year: number;
			};
			end_date: {
				month: number;
				year: number;
			};
		}>;
		employments?: Array<{
			company_name: string;
			title: string;
			start_date: {
				month: number;
				year: number;
			};
			end_date?: {
				month: number;
				year: number;
			};
			current: boolean;
		}>;
		demographic_answers?: Array<{
			question_id: number;
			answer_options?: Array<{
				answer_option_id: number;
				text?: string;
			}> | null;
		}>;
		data_compliance?: {
			gdpr_consent_given?: boolean;
			gdpr_processing_consent_given?: boolean;
			gdpr_retention_consent_given?: boolean;
			gdpr_demographic_data_consent_given?: boolean;
		};
		/** Answers keyed by the question_N name from the job board. */
		questions?: Record<string, string | number | Array<string | number>>;
		resume_content?: string;
		resume_content_filename?: string;
		resume_url?: string;
		resume_url_filename?: string;
		resume_text?: string;
		cover_letter_content?: string;
		cover_letter_content_filename?: string;
		cover_letter_url?: string;
		cover_letter_url_filename?: string;
		cover_letter_text?: string;
	};
	'boardDegrees.list': {
		board_token: string;
		term?: string;
		page?: number;
	};
	'boardDepartments.get': {
		board_token: string;
		department_id: number;
		render_as?: 'list' | 'tree';
	};
	'boardDepartments.list': {
		board_token: string;
		render_as?: 'list' | 'tree';
	};
	'boardDisciplines.list': {
		board_token: string;
		term?: string;
		page?: number;
	};
	'boardJobs.get': {
		board_token: string;
		job_id: number;
		questions?: boolean;
		pay_transparency?: boolean;
	};
	'boardJobs.list': {
		board_token: string;
		content?: boolean;
	};
	'boardOffices.get': {
		board_token: string;
		office_id: number;
		render_as?: 'list' | 'tree';
	};
	'boardOffices.list': {
		board_token: string;
		render_as?: 'list' | 'tree';
	};
	'boardSchools.list': {
		board_token: string;
		term?: string;
		page?: number;
	};
	'boardSections.get': {
		board_token: string;
		section_id: number;
	};
	'boardSections.list': {
		board_token: string;
	};
	'boards.get': {
		board_token: string;
	};
	'bulkRequests.get': {
		/** The `bulk_action_uuid` returned by a bulk endpoint such as `POST /v3/openings/bulk`, not an integer id. */
		bulk_action_uuid: string;
	};
	'bulkRequests.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'api_endpoint'
			| 'bulk_action_uuid'
			| 'callback_response'
			| 'callback_url'
			| 'completed_at'
			| 'created_at'
			| 'expires_at'
			| 'failure_count'
			| 'id'
			| 'record_count'
			| 'requested_at'
			| 'requested_by_user_id'
			| 'status'
			| 'success_count'
			| 'updated_at'
		>;
		/** Return only the bulk request with this UUID. Equivalent to hitting `GET /v3/bulk_requests/{bulk_action_uuid}` but useful when you want the list-endpoint response shape. */
		bulk_action_uuid?: string;
		/** When `true`, return only bulk requests that are still running (`building`, `pending`, or `in_progress`). When `false`, return only finished requests (`completed` or `failed`). Omit to include every status. */
		active?: boolean;
	};
	'candidateAttributeTypes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'id'
			| 'is_draft'
			| 'job_id'
			| 'name'
			| 'sort_order'
			| 'updated_at'
		>;
		/** When `true`, return only active attribute types; when `false`, only archived ones. Omit to include both. */
		active?: boolean;
		/** When `true`, return only attribute types on draft jobs (not yet published); when `false`, only published attribute types. Omit to include both. */
		is_draft?: boolean;
	};
	'candidateEducations.create': {
		/** Id of the candidate the education entry belongs to. From `GET /v3/candidates`. */
		candidate_id: number;
		/** Id of the school option. From `GET /v3/custom_field_options` for the `school_name` custom field. */
		school_name_custom_field_option_id?: number;
		/** Id of the degree option. From `GET /v3/custom_field_options` for the `degree` custom field. */
		degree_custom_field_option_id?: number;
		/** Id of the discipline option. From `GET /v3/custom_field_options` for the `discipline` custom field. */
		discipline_custom_field_option_id?: number;
		/** Exact start date. Send it instead of `start_date_month` and `start_date_year`, not with them. */
		start_date?: string;
		/** Exact end date. Send it instead of `end_date_month` and `end_date_year`, not with them. */
		end_date?: string;
		/** Start month when the exact date is unknown. Requires `start_date_year`. */
		start_date_month?: number;
		/** Start year when the exact date is unknown. */
		start_date_year?: number;
		/** End month when the exact date is unknown. Requires `end_date_year`. */
		end_date_month?: number;
		/** End year when the exact date is unknown. */
		end_date_year?: number;
	};
	'candidateEducations.delete': {
		id: string;
	};
	'candidateEducations.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'candidate_id'
			| 'created_at'
			| 'degree_custom_field_option_id'
			| 'discipline_custom_field_option_id'
			| 'end_at'
			| 'end_date_month'
			| 'end_date_year'
			| 'id'
			| 'latest'
			| 'school_name_custom_field_option_id'
			| 'start_at'
			| 'start_date_month'
			| 'start_date_year'
			| 'updated_at'
		>;
		/** Filter by education start date. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `start_at[gte]=2014-01-01T00:00:00Z`). */
		start_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by education end date. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `end_at[lte]=2018-12-31T00:00:00Z`). */
		end_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** When `true`, return only each candidate's most recent education entry; when `false`, exclude the most recent. Omit to include the full education history. */
		latest?: boolean;
	};
	'candidateEmployments.create': {
		/** Id of the candidate (person) the employment entry belongs to. From `GET /v3/candidates`. */
		candidate_id: number;
		/** Free-text name of the employer. */
		company_name: string;
		/** Free-text job title held at this employer. */
		title: string;
		/** Start date of this employment, as an ISO 8601 date (`YYYY-MM-DD`). Only the month and year are surfaced on the candidate profile. */
		start_date: string;
		/** End date of this employment, as an ISO 8601 date (`YYYY-MM-DD`). Omit when the candidate currently holds this job — Greenhouse treats an entry with no `end_date` as the candidate's current employment. */
		end_date?: string;
	};
	'candidateEmployments.delete': {
		id: string;
	};
	'candidateEmployments.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'candidate_id'
			| 'company_name'
			| 'created_at'
			| 'end_date'
			| 'id'
			| 'latest'
			| 'start_date'
			| 'title'
			| 'updated_at'
		>;
		/** When `true`, return only each candidate's most recent employment entry; when `false`, exclude the most recent. Omit to include the full work history. */
		latest?: boolean;
	};
	'candidateTags.create': {
		/** Tag name, unique in the organization regardless of case. */
		name: string;
	};
	'candidateTags.delete': {
		id: string;
	};
	'candidateTags.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'updated_at'>;
		/** Return tags whose `name` exactly matches this value (case-insensitive). Use this to find the existing tag when creating a tag returns 422 because the name is already taken. */
		name?: string;
	};
	'candidates.anonymize': {
		id: number;
		fields: Array<
			| 'attachments'
			| 'fraud_report'
			| 'full_name'
			| 'pronouns'
			| 'current_company'
			| 'current_title'
			| 'tags'
			| 'phone_numbers'
			| 'emails'
			| 'social_media_links'
			| 'websites'
			| 'addresses'
			| 'demographic_question_responses'
			| 'eeoc_responses'
			| 'location'
			| 'custom_candidate_fields'
			| 'source'
			| 'recruiter'
			| 'coordinator'
			| 'application_questions'
			| 'referral_questions'
			| 'notes'
			| 'rejection_notes'
			| 'email_addresses'
			| 'activity_items'
			| 'innotes'
			| 'inmails'
			| 'rejection_reason'
			| 'scorecards_and_interviews'
			| 'offers'
			| 'credited_to'
			| 'headline'
			| 'all_offer_versions'
			| 'follow_up_reminders'
			| 'custom_application_fields'
			| 'education'
			| 'employment'
			| 'candidate_stage_data'
			| 'prospect_owner'
			| 'custom_rejection_question_fields'
			| 'touchpoints'
			| 'sourcing_automation'
			| 'prospect_pool_and_stage'
			| 'prospect_jobs'
			| 'prospect_offices'
			| 'prospect_offices_and_departments'
			| 'form_submissions'
			| 'third_party_integrations'
			| 'agency_questions'
			| 'match_score_reasoning'
			| 'identity_verification'
			| 'device_info'
			| 'ai_opt_out'
			| 'notetaking_opt_out'
			| 'notetaking_recording'
			| 'notetaking_transcript'
			| 'notetaking_ai_notes'
			| 'candidate_agent_chats'
		>;
	};
	'candidates.create': {
		first_name: string;
		last_name: string;
		preferred_name?: string;
		time_zone?:
			| 'international date line west'
			| 'midway island'
			| 'american samoa'
			| 'hawaii'
			| 'alaska'
			| 'pacific time (us & canada)'
			| 'pacific time (canada)'
			| 'tijuana'
			| 'mountain time (us & canada)'
			| 'alberta'
			| 'arizona'
			| 'chihuahua'
			| 'mazatlan'
			| 'central time (us & canada)'
			| 'manitoba'
			| 'saskatchewan'
			| 'guadalajara'
			| 'mexico city'
			| 'monterrey'
			| 'central america'
			| 'eastern time (us & canada)'
			| 'indiana (east)'
			| 'bogota'
			| 'lima'
			| 'quito'
			| 'atlantic time (canada)'
			| 'caracas'
			| 'la paz'
			| 'santiago'
			| 'asuncion'
			| 'newfoundland'
			| 'brasilia'
			| 'buenos aires'
			| 'montevideo'
			| 'georgetown'
			| 'puerto rico'
			| 'greenland'
			| 'mid-atlantic'
			| 'azores'
			| 'cape verde is.'
			| 'dublin'
			| 'edinburgh'
			| 'lisbon'
			| 'london'
			| 'casablanca'
			| 'monrovia'
			| 'utc'
			| 'belgrade'
			| 'bratislava'
			| 'budapest'
			| 'ljubljana'
			| 'prague'
			| 'sarajevo'
			| 'skopje'
			| 'warsaw'
			| 'zagreb'
			| 'brussels'
			| 'copenhagen'
			| 'madrid'
			| 'paris'
			| 'amsterdam'
			| 'berlin'
			| 'bern'
			| 'zurich'
			| 'rome'
			| 'stockholm'
			| 'vienna'
			| 'west central africa'
			| 'bucharest'
			| 'cairo'
			| 'helsinki'
			| 'kyiv'
			| 'riga'
			| 'sofia'
			| 'tallinn'
			| 'vilnius'
			| 'athens'
			| 'istanbul'
			| 'minsk'
			| 'jerusalem'
			| 'harare'
			| 'pretoria'
			| 'kaliningrad'
			| 'moscow'
			| 'st. petersburg'
			| 'volgograd'
			| 'samara'
			| 'kuwait'
			| 'riyadh'
			| 'nairobi'
			| 'baghdad'
			| 'tehran'
			| 'abu dhabi'
			| 'muscat'
			| 'baku'
			| 'tbilisi'
			| 'yerevan'
			| 'kabul'
			| 'ekaterinburg'
			| 'islamabad'
			| 'karachi'
			| 'tashkent'
			| 'chennai'
			| 'kolkata'
			| 'mumbai'
			| 'new delhi'
			| 'kathmandu'
			| 'dhaka'
			| 'sri jayawardenepura'
			| 'almaty'
			| 'astana'
			| 'novosibirsk'
			| 'rangoon'
			| 'bangkok'
			| 'hanoi'
			| 'jakarta'
			| 'krasnoyarsk'
			| 'beijing'
			| 'chongqing'
			| 'hong kong'
			| 'urumqi'
			| 'kuala lumpur'
			| 'singapore'
			| 'taipei'
			| 'perth'
			| 'irkutsk'
			| 'ulaanbaatar'
			| 'seoul'
			| 'osaka'
			| 'sapporo'
			| 'tokyo'
			| 'yakutsk'
			| 'darwin'
			| 'adelaide'
			| 'canberra'
			| 'melbourne'
			| 'sydney'
			| 'brisbane'
			| 'hobart'
			| 'vladivostok'
			| 'guam'
			| 'port moresby'
			| 'magadan'
			| 'srednekolymsk'
			| 'solomon is.'
			| 'new caledonia'
			| 'fiji'
			| 'kamchatka'
			| 'marshall is.'
			| 'auckland'
			| 'wellington'
			| "nuku'alofa"
			| 'tokelau is.'
			| 'chatham is.'
			| 'samoa';
		company?: string;
		title?: string;
		can_email?: boolean;
		phone_numbers?: Array<{
			value: string;
			type: 'home' | 'work' | 'mobile' | 'skype' | 'other';
		}>;
		addresses?: Array<{
			value: string;
			type: 'home' | 'work' | 'other';
		}>;
		email_addresses?: Array<{
			value: string;
			type: 'personal' | 'work' | 'other';
		}>;
		website_addresses?: Array<{
			value: string;
			type: 'personal' | 'company' | 'portfolio' | 'blog' | 'other';
		}>;
		social_media_addresses?: Array<{
			value: string;
		}>;
		/** Candidate tag names, from `GET /v3/candidate_tags`. A new name creates a tag, which needs Site Admin access or the Manage company metadata permission. */
		tags?: Array<string>;
		/** Ids of the users this candidate is linked to, from `GET /v3/users`. */
		linked_user_ids?: Array<number>;
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
		application?:
			| {
					/** Id of the source to credit the application to. From `GET /v3/sources`. */
					source_id?: number;
					/** Id of the user to set as recruiter. From `GET /v3/users`. */
					recruiter_id?: number;
					/** Id of the user to set as coordinator. From `GET /v3/users`. */
					coordinator_id?: number;
					/** Id of the referrer credited with the application, not a user id. Leave it out or pass `null` for no referrer. From `GET /v3/referrers`. */
					referrer_id?: number | null;
					created_at?: string;
					custom_fields?: Array<{
						/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
						name_key?: string;
						/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
						custom_field_id?: number;
						value?:
							| (
									| string
									| boolean
									| number
									| (number | string)
									| GreenhouseJsonValue
									| {
											amount: number;
											currency_code: string;
									  }
							  )
							| null;
					}>;
					/** Id of the job the candidate applies to. From `GET /v3/jobs`. */
					job_id: number;
					/** Job interview stage to start on, from `GET /v3/job_interview_stages`; defaults to the job's first stage. */
					initial_stage_id?: number;
			  }
			| {
					/** Id of the source to credit the application to. From `GET /v3/sources`. */
					source_id?: number;
					/** Id of the user to set as recruiter. From `GET /v3/users`. */
					recruiter_id?: number;
					/** Id of the user to set as coordinator. From `GET /v3/users`. */
					coordinator_id?: number;
					/** Id of the referrer credited with the application, not a user id. Leave it out or pass `null` for no referrer. From `GET /v3/referrers`. */
					referrer_id?: number | null;
					created_at?: string;
					custom_fields?: Array<{
						/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
						name_key?: string;
						/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
						custom_field_id?: number;
						value?:
							| (
									| string
									| boolean
									| number
									| (number | string)
									| GreenhouseJsonValue
									| {
											amount: number;
											currency_code: string;
									  }
							  )
							| null;
					}>;
					prospect: boolean;
					/** Jobs the prospect is being considered for, from `GET /v3/jobs`. */
					job_ids?: Array<number>;
					/** Prospect pool to place the prospect in, from `GET /v3/prospect_pools`; defaults to the organization's default prospect pool. */
					prospect_pool_id?: number;
					/** Stage to place the prospect on, from `GET /v3/prospect_pool_stages`. It must belong to `prospect_pool_id`. */
					prospect_pool_stage_id?: number;
					/** User who owns the prospect, from `GET /v3/users`. */
					prospect_owner_id?: number;
					/** Department the prospect is being considered for, from `GET /v3/departments`. */
					prospective_department_id?: number;
					/** Office the prospect is being considered for, from `GET /v3/offices`. You must also send `prospective_department_id`. */
					prospective_office_id?: number;
			  };
	};
	'candidates.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			first_name: string;
			last_name: string;
			preferred_name?: string;
			time_zone?:
				| 'international date line west'
				| 'midway island'
				| 'american samoa'
				| 'hawaii'
				| 'alaska'
				| 'pacific time (us & canada)'
				| 'pacific time (canada)'
				| 'tijuana'
				| 'mountain time (us & canada)'
				| 'alberta'
				| 'arizona'
				| 'chihuahua'
				| 'mazatlan'
				| 'central time (us & canada)'
				| 'manitoba'
				| 'saskatchewan'
				| 'guadalajara'
				| 'mexico city'
				| 'monterrey'
				| 'central america'
				| 'eastern time (us & canada)'
				| 'indiana (east)'
				| 'bogota'
				| 'lima'
				| 'quito'
				| 'atlantic time (canada)'
				| 'caracas'
				| 'la paz'
				| 'santiago'
				| 'asuncion'
				| 'newfoundland'
				| 'brasilia'
				| 'buenos aires'
				| 'montevideo'
				| 'georgetown'
				| 'puerto rico'
				| 'greenland'
				| 'mid-atlantic'
				| 'azores'
				| 'cape verde is.'
				| 'dublin'
				| 'edinburgh'
				| 'lisbon'
				| 'london'
				| 'casablanca'
				| 'monrovia'
				| 'utc'
				| 'belgrade'
				| 'bratislava'
				| 'budapest'
				| 'ljubljana'
				| 'prague'
				| 'sarajevo'
				| 'skopje'
				| 'warsaw'
				| 'zagreb'
				| 'brussels'
				| 'copenhagen'
				| 'madrid'
				| 'paris'
				| 'amsterdam'
				| 'berlin'
				| 'bern'
				| 'zurich'
				| 'rome'
				| 'stockholm'
				| 'vienna'
				| 'west central africa'
				| 'bucharest'
				| 'cairo'
				| 'helsinki'
				| 'kyiv'
				| 'riga'
				| 'sofia'
				| 'tallinn'
				| 'vilnius'
				| 'athens'
				| 'istanbul'
				| 'minsk'
				| 'jerusalem'
				| 'harare'
				| 'pretoria'
				| 'kaliningrad'
				| 'moscow'
				| 'st. petersburg'
				| 'volgograd'
				| 'samara'
				| 'kuwait'
				| 'riyadh'
				| 'nairobi'
				| 'baghdad'
				| 'tehran'
				| 'abu dhabi'
				| 'muscat'
				| 'baku'
				| 'tbilisi'
				| 'yerevan'
				| 'kabul'
				| 'ekaterinburg'
				| 'islamabad'
				| 'karachi'
				| 'tashkent'
				| 'chennai'
				| 'kolkata'
				| 'mumbai'
				| 'new delhi'
				| 'kathmandu'
				| 'dhaka'
				| 'sri jayawardenepura'
				| 'almaty'
				| 'astana'
				| 'novosibirsk'
				| 'rangoon'
				| 'bangkok'
				| 'hanoi'
				| 'jakarta'
				| 'krasnoyarsk'
				| 'beijing'
				| 'chongqing'
				| 'hong kong'
				| 'urumqi'
				| 'kuala lumpur'
				| 'singapore'
				| 'taipei'
				| 'perth'
				| 'irkutsk'
				| 'ulaanbaatar'
				| 'seoul'
				| 'osaka'
				| 'sapporo'
				| 'tokyo'
				| 'yakutsk'
				| 'darwin'
				| 'adelaide'
				| 'canberra'
				| 'melbourne'
				| 'sydney'
				| 'brisbane'
				| 'hobart'
				| 'vladivostok'
				| 'guam'
				| 'port moresby'
				| 'magadan'
				| 'srednekolymsk'
				| 'solomon is.'
				| 'new caledonia'
				| 'fiji'
				| 'kamchatka'
				| 'marshall is.'
				| 'auckland'
				| 'wellington'
				| "nuku'alofa"
				| 'tokelau is.'
				| 'chatham is.'
				| 'samoa';
			company?: string;
			title?: string;
			can_email?: boolean;
			phone_numbers?: Array<{
				value: string;
				type: 'home' | 'work' | 'mobile' | 'skype' | 'other';
			}>;
			addresses?: Array<{
				value: string;
				type: 'home' | 'work' | 'other';
			}>;
			email_addresses?: Array<{
				value: string;
				type: 'personal' | 'work' | 'other';
			}>;
			website_addresses?: Array<{
				value: string;
				type: 'personal' | 'company' | 'portfolio' | 'blog' | 'other';
			}>;
			social_media_addresses?: Array<{
				value: string;
			}>;
			/** Candidate tag names, from `GET /v3/candidate_tags`. A new name creates a tag, which needs Site Admin access or the Manage company metadata permission. */
			tags?: Array<string>;
			/** Ids of the users this candidate is linked to, from `GET /v3/users`. */
			linked_user_ids?: Array<number>;
			custom_fields?: Array<{
				/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
				name_key?: string;
				/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
				custom_field_id?: number;
				value?:
					| (
							| string
							| boolean
							| number
							| (number | string)
							| GreenhouseJsonValue
							| {
									amount: number;
									currency_code: string;
							  }
							| {
									min_amount: number;
									max_amount: number;
									currency_code: string;
							  }
							| {
									min_value: number;
									max_value: number;
							  }
					  )
					| null;
			}>;
			application?:
				| {
						/** Id of the source to credit the application to. From `GET /v3/sources`. */
						source_id?: number;
						/** Id of the user to set as recruiter. From `GET /v3/users`. */
						recruiter_id?: number;
						/** Id of the user to set as coordinator. From `GET /v3/users`. */
						coordinator_id?: number;
						/** Id of the referrer credited with the application, not a user id. Leave it out or pass `null` for no referrer. From `GET /v3/referrers`. */
						referrer_id?: number | null;
						created_at?: string;
						custom_fields?: Array<{
							/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
							name_key?: string;
							/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
							custom_field_id?: number;
							value?:
								| (
										| string
										| boolean
										| number
										| (number | string)
										| GreenhouseJsonValue
										| {
												amount: number;
												currency_code: string;
										  }
								  )
								| null;
						}>;
						/** Id of the job the candidate applies to. From `GET /v3/jobs`. */
						job_id: number;
						/** Job interview stage to start on, from `GET /v3/job_interview_stages`; defaults to the job's first stage. */
						initial_stage_id?: number;
				  }
				| {
						/** Id of the source to credit the application to. From `GET /v3/sources`. */
						source_id?: number;
						/** Id of the user to set as recruiter. From `GET /v3/users`. */
						recruiter_id?: number;
						/** Id of the user to set as coordinator. From `GET /v3/users`. */
						coordinator_id?: number;
						/** Id of the referrer credited with the application, not a user id. Leave it out or pass `null` for no referrer. From `GET /v3/referrers`. */
						referrer_id?: number | null;
						created_at?: string;
						custom_fields?: Array<{
							/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
							name_key?: string;
							/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
							custom_field_id?: number;
							value?:
								| (
										| string
										| boolean
										| number
										| (number | string)
										| GreenhouseJsonValue
										| {
												amount: number;
												currency_code: string;
										  }
								  )
								| null;
						}>;
						prospect: boolean;
						/** Jobs the prospect is being considered for, from `GET /v3/jobs`. */
						job_ids?: Array<number>;
						/** Prospect pool to place the prospect in, from `GET /v3/prospect_pools`; defaults to the organization's default prospect pool. */
						prospect_pool_id?: number;
						/** Stage to place the prospect on, from `GET /v3/prospect_pool_stages`. It must belong to `prospect_pool_id`. */
						prospect_pool_stage_id?: number;
						/** User who owns the prospect, from `GET /v3/users`. */
						prospect_owner_id?: number;
						/** Department the prospect is being considered for, from `GET /v3/departments`. */
						prospective_department_id?: number;
						/** Office the prospect is being considered for, from `GET /v3/offices`. You must also send `prospective_department_id`. */
						prospective_office_id?: number;
				  };
		}>;
	};
	'candidates.delete': {
		id: string;
	};
	'candidates.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'addresses'
			| 'can_email'
			| 'company'
			| 'created_at'
			| 'custom_fields'
			| 'email_addresses'
			| 'first_name'
			| 'id'
			| 'last_activity_at'
			| 'last_name'
			| 'linked_user_ids'
			| 'phone_numbers'
			| 'preferred_name'
			| 'private'
			| 'social_media_addresses'
			| 'tags'
			| 'time_zone'
			| 'title'
			| 'updated_at'
			| 'website_addresses'
		>;
		/** Filter by last-activity timestamp on the candidate's applications. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `last_activity_at[gte]=2026-01-01T00:00:00Z&last_activity_at[lte]=2026-04-01T00:00:00Z`). */
		last_activity_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only candidates whose custom field value matches this single-select or multi-select option id. */
		custom_field_option_id?: number;
		/** Include private candidates the caller has access to. Defaults to `true`; set `false` to exclude private candidates. */
		private?: boolean;
		/** Return only candidates with this email address on their profile. Matches against any of the candidate's email addresses, case-insensitively. */
		email?: string;
		/** Filter by candidate tag name (exact match), from `GET /v3/candidate_tags`. */
		tag?: string;
	};
	'candidates.merge': {
		id: number;
		/** Id of the duplicate candidate to merge into the candidate in the path. From `GET /v3/candidates`. */
		secondary_candidate_id: number;
	};
	'candidates.search': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Return only candidates with these person ids. */
		ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'addresses'
			| 'can_email'
			| 'company'
			| 'created_at'
			| 'custom_fields'
			| 'email_addresses'
			| 'first_name'
			| 'id'
			| 'last_activity_at'
			| 'last_name'
			| 'linked_user_ids'
			| 'phone_numbers'
			| 'preferred_name'
			| 'private'
			| 'social_media_addresses'
			| 'tags'
			| 'time_zone'
			| 'title'
			| 'updated_at'
			| 'website_addresses'
		>;
		/** Free-text search term. */
		search?: string;
		/** Filter by candidate tag name, from `GET /v3/candidate_tags`. Resolved to tag ids in the caller's organization; unknown tag returns no results. Use `candidate_tag_id` if you already have the id. */
		tag?: string;
		/** Return only candidates with an application on this job. */
		job_id?: number;
		/** Restrict to candidates, prospects, or both. `all` returns both. Defaults to `all`. */
		status?: 'candidates' | 'prospects' | 'all';
		/** Filter by the lifecycle status of the candidate's job(s). Defaults to `open` when omitted, so candidates only on closed or draft jobs are excluded unless you pass `all` (or that status). */
		job_status?: 'all' | 'open' | 'closed' | 'draft';
		/** Return only candidates whose job is in this department. */
		department_id?: number;
		/** Return only candidates whose job is in this office. */
		office_id?: number;
		/** Return only candidates attributed to this source. */
		source_id?: number;
		/** Return only candidates with an application that has this user assigned as its recruiter. This is the per-application assignment, not the job's hiring team: use `user_id` with `user_role` to filter by the job's recruiter. */
		recruiter_id?: number;
		/** Return only candidates with an application that has this user assigned as its coordinator. This is the per-application assignment, not the job's hiring team: use `user_id` with `user_role` to filter by the job's coordinator. */
		coordinator_id?: number;
		/** Return only candidates whose job has this hiring manager. */
		hiring_manager_id?: number;
		/** Return only candidates on jobs where this user is on the hiring team. Combine with `user_role` to scope by role; without `user_role`, any role matches. */
		user_id?: number;
		/** Restrict the `user_id` filter to a specific role on the job's hiring team. Has no effect without `user_id`. */
		user_role?:
			| 'any_role'
			| 'hiring_manager'
			| 'recruiter'
			| 'coordinator'
			| 'sourcer'
			| 'following';
		/** Return only candidates currently in this interview stage (matches the stage on their active application). */
		stage_id?: number;
		/** Return only candidates currently in one of these interview stage names (exact match, case sensitive). Use alongside `stage_id` when you want name-based filtering without an extra id lookup. */
		stage_name?: Array<string>;
		/** Filter by the candidate's current stage outcome (e.g. still in process, hired, rejected). */
		stage_status?: 'rejected' | 'paused' | 'completed' | 'hired' | 'in_process';
		/** Filter by a specific candidate tag id. Prefer this over `tag` when the id is known to skip the name lookup. */
		candidate_tag_id?: number;
		/** Return only candidates who applied via this job post. */
		job_post_id?: number;
		/** Return only prospects in this prospect pool. */
		prospect_pool_id?: number;
		/** Include private candidates the caller has access to. Defaults to `true`; set `false` to exclude private candidates. */
		private?: boolean;
		/** Filter by last-activity timestamp. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `last_activity_at[gte]=2026-01-01T00:00:00Z&last_activity_at[lte]=2026-04-01T00:00:00Z`). Bounds are applied at day-level granularity in UTC; sub-day precision in the supplied… */
		last_activity_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
	};
	'candidates.update': {
		id: number;
		first_name?: string;
		last_name?: string;
		preferred_name?: string;
		time_zone?:
			| 'international date line west'
			| 'midway island'
			| 'american samoa'
			| 'hawaii'
			| 'alaska'
			| 'pacific time (us & canada)'
			| 'pacific time (canada)'
			| 'tijuana'
			| 'mountain time (us & canada)'
			| 'alberta'
			| 'arizona'
			| 'chihuahua'
			| 'mazatlan'
			| 'central time (us & canada)'
			| 'manitoba'
			| 'saskatchewan'
			| 'guadalajara'
			| 'mexico city'
			| 'monterrey'
			| 'central america'
			| 'eastern time (us & canada)'
			| 'indiana (east)'
			| 'bogota'
			| 'lima'
			| 'quito'
			| 'atlantic time (canada)'
			| 'caracas'
			| 'la paz'
			| 'santiago'
			| 'asuncion'
			| 'newfoundland'
			| 'brasilia'
			| 'buenos aires'
			| 'montevideo'
			| 'georgetown'
			| 'puerto rico'
			| 'greenland'
			| 'mid-atlantic'
			| 'azores'
			| 'cape verde is.'
			| 'dublin'
			| 'edinburgh'
			| 'lisbon'
			| 'london'
			| 'casablanca'
			| 'monrovia'
			| 'utc'
			| 'belgrade'
			| 'bratislava'
			| 'budapest'
			| 'ljubljana'
			| 'prague'
			| 'sarajevo'
			| 'skopje'
			| 'warsaw'
			| 'zagreb'
			| 'brussels'
			| 'copenhagen'
			| 'madrid'
			| 'paris'
			| 'amsterdam'
			| 'berlin'
			| 'bern'
			| 'zurich'
			| 'rome'
			| 'stockholm'
			| 'vienna'
			| 'west central africa'
			| 'bucharest'
			| 'cairo'
			| 'helsinki'
			| 'kyiv'
			| 'riga'
			| 'sofia'
			| 'tallinn'
			| 'vilnius'
			| 'athens'
			| 'istanbul'
			| 'minsk'
			| 'jerusalem'
			| 'harare'
			| 'pretoria'
			| 'kaliningrad'
			| 'moscow'
			| 'st. petersburg'
			| 'volgograd'
			| 'samara'
			| 'kuwait'
			| 'riyadh'
			| 'nairobi'
			| 'baghdad'
			| 'tehran'
			| 'abu dhabi'
			| 'muscat'
			| 'baku'
			| 'tbilisi'
			| 'yerevan'
			| 'kabul'
			| 'ekaterinburg'
			| 'islamabad'
			| 'karachi'
			| 'tashkent'
			| 'chennai'
			| 'kolkata'
			| 'mumbai'
			| 'new delhi'
			| 'kathmandu'
			| 'dhaka'
			| 'sri jayawardenepura'
			| 'almaty'
			| 'astana'
			| 'novosibirsk'
			| 'rangoon'
			| 'bangkok'
			| 'hanoi'
			| 'jakarta'
			| 'krasnoyarsk'
			| 'beijing'
			| 'chongqing'
			| 'hong kong'
			| 'urumqi'
			| 'kuala lumpur'
			| 'singapore'
			| 'taipei'
			| 'perth'
			| 'irkutsk'
			| 'ulaanbaatar'
			| 'seoul'
			| 'osaka'
			| 'sapporo'
			| 'tokyo'
			| 'yakutsk'
			| 'darwin'
			| 'adelaide'
			| 'canberra'
			| 'melbourne'
			| 'sydney'
			| 'brisbane'
			| 'hobart'
			| 'vladivostok'
			| 'guam'
			| 'port moresby'
			| 'magadan'
			| 'srednekolymsk'
			| 'solomon is.'
			| 'new caledonia'
			| 'fiji'
			| 'kamchatka'
			| 'marshall is.'
			| 'auckland'
			| 'wellington'
			| "nuku'alofa"
			| 'tokelau is.'
			| 'chatham is.'
			| 'samoa';
		company?: string;
		title?: string;
		/** Makes the candidate private, so only users with access to private candidates can see them. */
		is_private?: boolean;
		can_email?: boolean;
		phone_numbers?: Array<{
			value: string;
			type: 'home' | 'work' | 'mobile' | 'skype' | 'other';
		}>;
		addresses?: Array<{
			value: string;
			type: 'home' | 'work' | 'other';
		}>;
		email_addresses?: Array<{
			value: string;
			type: 'personal' | 'work' | 'other';
		}>;
		website_addresses?: Array<{
			value: string;
			type: 'personal' | 'company' | 'portfolio' | 'blog' | 'other';
		}>;
		social_media_addresses?: Array<{
			value: string;
		}>;
		/** Candidate tag names, from `GET /v3/candidate_tags`. A new name creates a tag, which needs Site Admin access or the Manage company metadata permission. */
		tags?: Array<string>;
		/** Ids of the users this candidate is linked to, from `GET /v3/users`. */
		linked_user_ids?: Array<number>;
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'closeReasons.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'updated_at'>;
	};
	'customFieldDepartments.create': {
		/** Id of the custom field to scope, from `GET /v3/custom_fields`. Once the field is linked to any department, it shows only on records in its linked departments. */
		custom_field_id: number;
		/** Id of the department to grant visibility to. Must belong to the same organization as the custom field. From `GET /v3/departments`. */
		department_id: number;
	};
	'customFieldDepartments.delete': {
		id: string;
	};
	'customFieldDepartments.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		custom_field_ids?: Array<number>;
		/** Comma separated list */
		department_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			'created_at' | 'custom_field_id' | 'department_id' | 'id' | 'updated_at'
		>;
	};
	'customFieldDependencies.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only dependencies whose parent (controlling) field is one of these custom field ids. Use this to find every field a given field shows or hides. */
		parent_custom_field_ids?: Array<number>;
		/** Return only dependencies whose child (dependent) field is one of these custom field ids. A field has at most one parent, so this answers "what controls this field?" before you write to it. */
		child_custom_field_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'child_custom_field_id'
			| 'created_at'
			| 'id'
			| 'option_mappings'
			| 'parent_boolean_values'
			| 'parent_custom_field_id'
			| 'parent_custom_field_option_ids'
			| 'updated_at'
		>;
	};
	'customFieldOffices.create': {
		/** Id of the custom field to scope. The field becomes visible only on jobs, openings, or offers whose office matches one of the field's `custom_field_offices` rows. Any `custom_field_departments` rows on the same field still apply, so both scopings restrict it. From `GET /v3/custom_fields`. */
		custom_field_id: number;
		/** Id of the office to grant visibility to. Must belong to the same organization as the custom field. From `GET /v3/offices`. */
		office_id: number;
	};
	'customFieldOffices.delete': {
		id: string;
	};
	'customFieldOffices.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		custom_field_ids?: Array<number>;
		/** Comma separated list */
		office_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			'created_at' | 'custom_field_id' | 'id' | 'office_id' | 'updated_at'
		>;
	};
	'customFieldOptions.create': {
		/** Display label for the option. Must be unique among active options on the same custom field. If an archived option on the field already has this name, the create reactivates that option under its original id instead of adding a duplicate. */
		name: string;
		/** Display position within the dropdown. Lower values render first. Greenhouse does not normalize gaps, so partners managing reorderings typically space values (e.g. 10, 20, 30) to leave room for inserts. */
		sort_order: number;
		/** Id of the parent custom field. Must be a `single_select` or `multi_select` field in the caller's organization. From `GET /v3/custom_fields`. */
		custom_field_id: number;
		/** Optional caller-supplied identifier from the partner's source system (e.g. an HRIS row id). Stored verbatim and returned on subsequent reads as `external_id`. */
		external_id?: string;
	};
	'customFieldOptions.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			/** Display label for the option. Must be unique among active options on the same custom field. If an archived option on the field already has this name, the create reactivates that option under its original id instead of adding a duplicate. */
			name: string;
			/** Display position within the dropdown. Lower values render first. Greenhouse does not normalize gaps, so partners managing reorderings typically space values (e.g. 10, 20, 30) to leave room for inserts. */
			sort_order: number;
			/** Id of the parent custom field. Must be a `single_select` or `multi_select` field in the caller's organization. From `GET /v3/custom_fields`. */
			custom_field_id: number;
			/** Optional caller-supplied identifier from the partner's source system (e.g. an HRIS row id). Stored verbatim and returned on subsequent reads as `external_id`. */
			external_id?: string;
		}>;
	};
	'customFieldOptions.delete': {
		id: string;
	};
	'customFieldOptions.deleteMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records to delete. Each id is dispatched to the matching non-bulk DELETE endpoint in its own Sidekiq job. */
		data: Array<number>;
	};
	'customFieldOptions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		custom_field_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'custom_field_id'
			| 'external_id'
			| 'id'
			| 'name'
			| 'sort_order'
			| 'updated_at'
		>;
		/** Filter by selectability. `true` returns options currently usable in the UI; `false` returns archived (soft-deleted) options. Omit to return both. */
		active?: boolean;
		/** Filter options to a single custom field by its `name_key` (e.g. `school_name`, `degree`, `discipline`, `cost_center`). Use this when you know the field's stable key but not its id — these are the V3 replacement for V1's `/schools`, `/degrees`, and `/disciplines` endpoints. */
		custom_field_key?: string;
	};
	'customFieldOptions.update': {
		id: number;
		/** New display label for the option. Must be unique among active options on the same custom field. */
		name?: string;
		/** New display position within the dropdown. Lower values render first. Partners reorganizing dropdowns typically PATCH `sort_order` on every affected option in a single bulk update. */
		sort_order?: number;
		/** New caller-supplied identifier from the partner's source system. Send an empty string to clear a previously stored value. */
		external_id?: string;
	};
	'customFieldOptions.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			/** New display label for the option. Must be unique among active options on the same custom field. */
			name?: string;
			/** New display position within the dropdown. Lower values render first. Partners reorganizing dropdowns typically PATCH `sort_order` on every affected option in a single bulk update. */
			sort_order?: number;
			/** New caller-supplied identifier from the partner's source system. Send an empty string to clear a previously stored value. */
			external_id?: string;
			id: number;
		}>;
	};
	'customFields.create': {
		/** Human-readable label for the new field. Must be unique among active fields of the same `field_type`. */
		name: string;
		/** Data type and editor for the field. Determines which payload shape parent resources must use when supplying a value (e.g. `currency` expects `{value, unit}`, `user` expects a Greenhouse user id, `single_select`/`multi_select` expect option ids or names). Set at creation only — `value_type`… */
		value_type:
			| 'short_text'
			| 'long_text'
			| 'yes_no'
			| 'single_select'
			| 'multi_select'
			| 'currency'
			| 'currency_range'
			| 'number'
			| 'number_range'
			| 'date'
			| 'url'
			| 'user';
		/** Resource the field attaches to. Determines which sibling create endpoint shape applies — see the field-type-specific variants of this request. `user_attribute` requires the User Attributes feature; organizations without it receive a 422. */
		field_type:
			| 'application'
			| 'candidate'
			| 'job'
			| 'offer'
			| 'opening'
			| 'user_attribute';
		/** If `true`, only users granted the matching `View Private` permission can see this field's values. */
		private?: boolean;
		/** If `true`, mints an email merge token that can be used to inject this field's value into candidate emails. */
		generate_email_token?: boolean;
		/** Initial option list for `single_select` / `multi_select` fields. Ignored for other value types. After creation, manage options via `/v3/custom_field_options`. */
		custom_field_options?: Array<{
			/** Display label of the option. */
			name?: string;
			/** Display priority within the option list. Lower values render first. */
			sort_order?: number;
			/** Identifier from your source system (e.g. HRIS cost-center code). Useful for keeping a custom-options sync aligned. */
			external_id?: string;
		}>;
		/** Helper text shown beneath the field label in the UI. Plain text only. */
		description?: string;
	};
	'customFields.delete': {
		id: string;
	};
	'customFields.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'api_only'
			| 'application_type'
			| 'created_at'
			| 'default_value'
			| 'description'
			| 'expose_in_job_board_api'
			| 'field_type'
			| 'id'
			| 'internal_type'
			| 'name'
			| 'name_key'
			| 'placeholder'
			| 'private'
			| 'require_approval'
			| 'required'
			| 'sort_order'
			| 'template_token_string'
			| 'trigger_new_version'
			| 'updated_at'
			| 'updated_by_id'
			| 'use_for_job_approvals'
			| 'use_for_offer_approvals'
			| 'value_type'
		>;
		/** Filter by the resource the field attaches to (e.g. `job`, `offer`, `candidate`, `application`, `opening`, `user_attribute`). Replaces the V1 path segment `/v1/custom_fields/{field_type}`. */
		field_type?:
			| 'job'
			| 'opening'
			| 'standard'
			| 'offer'
			| 'compensation_frequency'
			| 'candidate'
			| 'referral_question'
			| 'application'
			| 'rejection_question'
			| 'form'
			| 'agency_question'
			| 'user_attribute';
		/** Filter by archival status. Defaults to returning both active and archived; set `true` for live fields only, `false` for archived only. */
		active?: boolean;
		/** Filter to fields whose human-readable `name` exactly matches this value (case-insensitive). */
		name?: string;
		/** Filter to the field with this `name_key` (the stable lowercase identifier used when setting values on parent resources). Prefer this over `name` for integrations — `name_key` is stable across rename. */
		name_key?: string;
	};
	'customFields.update': {
		id: number;
		/** New display label for the field. Renaming does not change `name_key` — integrations keyed off `name_key` continue working. */
		name?: string;
		/** New helper text shown beneath the field label in the UI. */
		description?: string;
		/** If `true`, only users granted the matching `View Private` permission can see this field's values. */
		private?: boolean;
		/** Updated merge token usable in offer letter templates. */
		template_token_string?: string;
	};
	'defaultInterviewers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		user_ids?: Array<number>;
		/** Return only default-interviewer rows for these interview kit ids. Use this to look up the default interview panel for a specific stage on a job (fetch the kits for the job via `GET /v3/interview_kits?job_ids=...` first). */
		interview_kit_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			'created_at' | 'id' | 'interview_kit_id' | 'updated_at' | 'user_id'
		>;
	};
	'demographicAnswerOptions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		/** Comma separated list */
		demographic_question_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'decline_to_answer'
			| 'demographic_question_id'
			| 'free_form'
			| 'id'
			| 'name'
			| 'sort_order'
			| 'updated_at'
		>;
		/** Filter by whether the option is still selectable by applicants. Defaults to returning both active and removed options; set `true` for live options only, `false` for removed only. */
		active?: boolean;
	};
	'demographicAnswers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Comma separated list */
		demographic_question_ids?: Array<number>;
		/** Return only demographic answers that reference one of these demographic answer option ids (the option chosen on the question this answer responds to). */
		demographic_answer_option_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'created_at'
			| 'demographic_answer_option_id'
			| 'demographic_question_id'
			| 'free_form_text'
			| 'id'
			| 'updated_at'
		>;
	};
	'demographicQuestionSets.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'description'
			| 'enabled'
			| 'id'
			| 'title'
			| 'updated_at'
		>;
		/** Filter by lifecycle state. `true` returns only live sets; `false` returns only soft-removed sets. Omit to return both. */
		active?: boolean;
		/** Filter by whether the set is available for selection on new job posts and candidate surveys. `true` returns sets that are explicitly enabled or have a `null` `enabled` value (legacy rows predate the column and are treated as enabled); `false` returns sets the organization has explicitly disabled. */
		enabled?: boolean;
	};
	'demographicQuestions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		/** Comma separated list */
		demographic_question_set_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'answer_type'
			| 'created_at'
			| 'demographic_question_set_id'
			| 'id'
			| 'name'
			| 'required'
			| 'sort_order'
			| 'updated_at'
		>;
		/** Filter by whether the question is still in use on its set. Defaults to returning both active and removed questions; set `true` for live questions only, `false` for removed only. */
		active?: boolean;
		/** Filter by whether applicants are obligated to answer the question before submitting. Set `true` for required questions, `false` for optional ones; defaults to returning both. Standard Greenhouse-supplied questions where `required` is `null` are not matched by either value. */
		required?: boolean;
	};
	'departments.create': {
		/** Display name of the department. Required. */
		name: string;
		/** Id of an existing department to nest the new department under. Omit to create a top-level department. Use `parent_id` when you already have the Greenhouse id; use `external_parent_id` to reference the parent by its external id instead. From `GET /v3/departments`. */
		parent_id?: number;
		/** Partner-supplied identifier for the new department, typically the matching id from an HRIS or other external system. Use this to keep Greenhouse departments mapped to your source of truth without maintaining a separate id table. */
		external_id?: string;
		/** `external_id` of an existing department to nest the new department under. Send either this or `parent_id`, not both. */
		external_parent_id?: string;
	};
	'departments.delete': {
		id: number;
		/** Id of the department to move this department's jobs and users onto. Omit to leave them without this department. */
		replacement_department_id?: number;
		/** `external_id` of the department to move this department's jobs and users onto. Use instead of `replacement_department_id`; sending both returns 422. */
		external_replacement_department_id?: string;
	};
	'departments.deleteMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records to delete. Each id is dispatched to the matching non-bulk DELETE endpoint in its own Sidekiq job. */
		data: Array<number>;
	};
	'departments.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'external_id'
			| 'external_parent_id'
			| 'id'
			| 'name'
			| 'parent_id'
			| 'updated_at'
		>;
		/** Return only departments whose immediate parent is this department id. Omit to list every department regardless of position in the tree. */
		parent_id?: number;
		/** Return only the department whose `external_id` matches this value exactly. Useful for reconciling departments against an HRIS or other external system without an extra name lookup. */
		external_id?: string;
	};
	'departments.update': {
		id: number;
		/** New display name for the department. Omit to keep the current name. */
		name?: string;
		/** Id of an existing department to set as the new parent. Set to `null` to remove the parent. Use `parent_id` when you already have the Greenhouse id; use `external_parent_id` to reference the parent by its external id instead. From `GET /v3/departments`. */
		parent_id?: number | null;
		/** Partner-supplied identifier for the department, typically the matching id from an HRIS or other external system. Set to `null` to clear the existing `external_id`. */
		external_id?: string | null;
		/** `external_id` of an existing department to set as the new parent. Send `null` to remove the parent. Send either this or `parent_id`, not both. */
		external_parent_id?: string | null;
	};
	'departments.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			/** New display name for the department. Omit to keep the current name. */
			name?: string;
			/** Id of an existing department to set as the new parent. Set to `null` to remove the parent. Use `parent_id` when you already have the Greenhouse id; use `external_parent_id` to reference the parent by its external id instead. From `GET /v3/departments`. */
			parent_id?: number | null;
			/** Partner-supplied identifier for the department, typically the matching id from an HRIS or other external system. Set to `null` to clear the existing `external_id`. */
			external_id?: string | null;
			/** `external_id` of an existing department to set as the new parent. Send `null` to remove the parent. Send either this or `parent_id`, not both. */
			external_parent_id?: string | null;
			id: number;
		}>;
	};
	'eeoc.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'candidate_id'
			| 'created_at'
			| 'disability_status'
			| 'gender'
			| 'id'
			| 'race'
			| 'submitted_at'
			| 'updated_at'
			| 'veteran_status'
		>;
		/** Filter by the timestamp the candidate submitted the EEOC questionnaire. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO 8601 date-times. Responses where the candidate has not yet submitted are excluded by this filter. */
		submitted_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
	};
	'emailTemplates.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'body'
			| 'cc_coordinator'
			| 'cc_recruiter'
			| 'created_at'
			| 'default'
			| 'description'
			| 'email_type'
			| 'from_type'
			| 'html_body'
			| 'id'
			| 'name'
			| 'office_anywhere'
			| 'recipients'
			| 'subject'
			| 'updated_at'
			| 'user_id'
		>;
		/** Filter by notification category (e.g. `candidate_email`, `candidate_rejection`, `interviewer_invite`). Matches the `email_type` field on the response. Pass `none` to retrieve uncategorized custom templates. */
		email_type?:
			| 'candidate_auto_reply'
			| 'new_candidate'
			| 'new_internal_candidate'
			| 'new_referral'
			| 'new_agency_submission'
			| 'candidate_hired'
			| 'approved_to_start_recruiting'
			| 'offer_fully_approved'
			| 'job_closed'
			| 'candidate_rejection'
			| 'weekly_status'
			| 'scorecard_reminder'
			| 'scorecard_repeat_reminder'
			| 'interviewer_invite'
			| 'take_home_test_email'
			| 'daily_recruiting'
			| 'stage_transition'
			| 'scorecard_progress'
			| 'agency_candidate_status'
			| 'agency_candidate_stage'
			| 'candidate_email'
			| 'team_email'
			| 'none'
			| 'extending_offer'
			| 'non_admin_welcome'
			| 'job_admin_welcome'
			| 'site_admin_welcome'
			| 'prospect_referral_receipt'
			| 'candidate_referral_receipt'
			| 'candidate_availability_request'
			| 'candidate_availability_confirmation'
			| 'approval_request'
			| 'eeoc_data_request'
			| 'event_prospect_auto_reply'
			| 'job_post_request'
			| 'gdpr_notification'
			| 'stage_change_for_followers'
			| 'rejection_for_followers'
			| 'calendly_request'
			| 'gdpr_consent_extension'
			| 'agency_recruiter_assigned'
			| 'slack_mentions'
			| 'candidate_self_schedule_request'
			| 'sourcing_automation_step'
			| 'candidate_survey'
			| 'esignature_request'
			| 'scheduling_link_confirmation'
			| 'talent_matching_summary'
			| 'identity_verification_request'
			| 'identity_verification_daily_digest'
			| 'candidate_interview_reminder'
			| 'identity_verification_persona_request'
			| 'notetaker_consent_request'
			| 'new_dream_job_applicant'
			| 'talent_discovery_sourcing_message';
		/** Filter by how the sender's address is resolved at send time. See the `from_type` field on the response for the meaning of each value. */
		from_type?:
			| 'user_email'
			| 'organization_email'
			| 'my_email_address'
			| 'inviter'
			| 'organizer'
			| 'not_applicable';
	};
	'focusCandidateAttributes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only focus candidate attributes attached to these interview kit ids. An interview kit is a stage's interview definition on a job; look up kits for a job via `GET /v3/interview_kits?job_ids=...`. */
		interview_kit_ids?: Array<number>;
		/** Return only focus candidate attributes for these job candidate attribute ids. Job candidate attributes are the scoring rubric items registered on a job (the set of attributes scorecards can score against). */
		job_candidate_attribute_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'id'
			| 'interview_kit_id'
			| 'job_candidate_attribute_id'
			| 'updated_at'
		>;
	};
	'futureJobPermissions.create': {
		/** Id of the department to scope this permission to. Future jobs created in this department (optionally combined with `office_id`) will grant the user the specified role. Mutually exclusive with `external_department_id`. Omit both department fields and both office fields to grant the role on every… */
		department_id?: number;
		/** Partner-supplied `external_id` of the department to scope this permission to. Resolved to a Greenhouse `department_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `department_id`. */
		external_department_id?: string;
		/** Id of the user who should receive the role on matching future jobs. Must reference a user in the caller's organization. From `GET /v3/users`. */
		user_id: number;
		/** Id of the office to scope this permission to. Future jobs created in this office (optionally combined with `department_id`) will grant the user the specified role. Mutually exclusive with `external_office_id`. Omit both office fields and both department fields to grant the role on every future… */
		office_id?: number;
		/** Partner-supplied `external_id` of the office to scope this permission to. Resolved to a Greenhouse `office_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `office_id`. */
		external_office_id?: string;
		/** Id of the `job_admin` role to grant on matching future jobs, from `GET /v3/user_roles`. The API refuses other role types. */
		role_id: number;
	};
	'futureJobPermissions.delete': {
		id: string;
	};
	'futureJobPermissions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only future job permissions scoped to these department ids. Rows with a null `department_id` are not returned. */
		department_ids?: Array<number>;
		/** Return only future job permissions scoped to these office ids. Rows with a null `office_id` are not returned. */
		office_ids?: Array<number>;
		/** Return only future job permissions granted to these Greenhouse user ids. */
		user_ids?: Array<number>;
		/** Return only future job permissions assigning these permission role ids (maps to `organization_role_id`). */
		role_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'department_id'
			| 'id'
			| 'office_id'
			| 'role_id'
			| 'updated_at'
			| 'user_id'
		>;
		/** Return only future job permissions scoped to the department with this partner-supplied `external_id`. Resolved against departments in the caller's organization; unknown values match no records. */
		external_department_id?: string;
		/** Return only future job permissions scoped to the office with this partner-supplied `external_id`. Resolved against offices in the caller's organization; unknown values match no records. */
		external_office_id?: string;
	};
	'interviewKits.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only interview kits belonging to these job (hiring plan) ids. Each interview kit is configured on a single job's interview plan. */
		job_ids?: Array<number>;
		/** Return only interview kits attached to these `job_interview` (interview slot) ids. Each kit defines the instructions and scorecard for a specific interview slot on the job's interview plan. */
		job_interview_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'anonymize_candidate'
			| 'anonymize_resumes'
			| 'created_at'
			| 'exercises'
			| 'id'
			| 'job_id'
			| 'job_interview_id'
			| 'updated_at'
		>;
	};
	'interviewKits.update': {
		id: number;
		/** New Interview Prep content for the kit. It replaces the current content and may contain HTML. Send an empty string to clear it, not `null`, which returns a 422. */
		exercises?: string;
	};
	'interviewMedia.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only interview media for these interview ids. */
		interview_ids?: Array<number>;
		/** Return only interview media associated with these application ids. Includes media whose interview was deleted. */
		application_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'created_at'
			| 'id'
			| 'interview_id'
			| 'transcript_url'
			| 'updated_at'
			| 'video_url'
		>;
	};
	'interviewerTags.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'updated_at'>;
	};
	'interviewers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		interview_ids?: Array<number>;
		/** Return only interviewer rows for these Greenhouse user ids (the users serving on the panel). */
		user_ids?: Array<number>;
		/** Comma separated list */
		scorecard_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'email'
			| 'id'
			| 'interview_id'
			| 'response_status'
			| 'scorecard_id'
			| 'updated_at'
			| 'user_id'
		>;
		/** Filter by the panel member's calendar RSVP. `needs_action` is the default until the invitee responds; `accepted`, `tentative`, and `declined` mirror the calendar response. */
		response_status?: 'needs_action' | 'declined' | 'tentative' | 'accepted';
	};
	'interviews.create': {
		/** Id of the application being interviewed. From `GET /v3/applications`. */
		application_id: number;
		/** Id of the interview-plan slot this interview fills. From `GET /v3/job_interviews`. */
		job_interview_id: number;
		interviewers: Array<
			GreenhouseJsonValue & {
				/** Id of the interviewer's Greenhouse user, from `GET /v3/users`. */
				user_id?: number | null;
				email?: string | null;
				/** The interviewer's employee id, the `employee_id` field from `GET /v3/users`. It is not a Greenhouse user id. */
				employee_id?: string | null;
				response_status: 'accepted' | 'declined' | 'tentative' | 'needs_action';
			}
		>;
		/** Id of the Greenhouse user to record as the interview's organizer. Must be an active user who can manage the application. Defaults to the authenticated user when omitted. From `GET /v3/users`. */
		organizer_id?: number;
		starts_at: string;
		ends_at: string;
		/** Id of the event on your external calendar that this interview records. Greenhouse does not create this event or send invites for it. */
		external_event_id: string;
		location?: string | null;
		video_conferencing_url?: string | null;
	};
	'interviews.delete': {
		id: string;
	};
	'interviews.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only interviews scheduled for applications on these job (hiring plan) ids. */
		job_ids?: Array<number>;
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Return only interviews scheduled against these `job_interview` ids. A `job_interview` is the stage's interview configuration (template) on an interview kit, not the scheduled interview itself — fetch ids via `GET /v3/job_interviews`. */
		job_interview_ids?: Array<number>;
		/** Return only interviews organized by these Greenhouse user ids. The organizer is the calendar role responsible for scheduling the interview, not an interviewer on the panel. */
		organizer_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'all_day_end_on'
			| 'all_day_start_on'
			| 'application_id'
			| 'availability_received_at'
			| 'created_at'
			| 'ends_at'
			| 'external_event_id'
			| 'id'
			| 'job_id'
			| 'job_interview_id'
			| 'location'
			| 'organizer_id'
			| 'scheduled_at'
			| 'starts_at'
			| 'status'
			| 'updated_at'
			| 'video_conferencing_url'
		>;
		/** Filter by interview start time. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `starts_at[gte]=2026-01-01T00:00:00Z&starts_at[lte]=2026-02-01T00:00:00Z`). Interviews with a `null` `starts_at` are excluded by this filter. */
		starts_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by interview end time. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times. Interviews with a `null` `ends_at` are excluded by this filter. */
		ends_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter all-day interviews by start date (`YYYY-MM-DD`). Accepts `gte`, `lte`, `gt`, `lt`. Only matches interviews whose underlying calendar event is all-day; use `starts_at` for time-bounded interviews. */
		all_day_start_on?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter all-day interviews by end date (`YYYY-MM-DD`). Accepts `gte`, `lte`, `gt`, `lt`. Only matches interviews whose underlying calendar event is all-day. */
		all_day_end_on?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return the interview tied to this external calendar event id (e.g. a Google Calendar or Outlook event id). Useful for round-tripping from a calendar webhook back to the Greenhouse interview. */
		external_event_id?: string;
		/** Filter by interview lifecycle status. `scheduled` is on the calendar; `awaiting_feedback` is past with scorecards outstanding; `complete` is past with all scorecards in; `to_be_scheduled` is the pre-schedule placeholder. Take-home test interviews use `to_be_sent`, `sent`, and `received`. */
		status?:
			| 'to_be_scheduled'
			| 'scheduled'
			| 'awaiting_feedback'
			| 'complete'
			| 'skipped'
			| 'collect_feedback'
			| 'to_be_sent'
			| 'sent'
			| 'received';
	};
	'interviews.update': {
		id: number;
		external_event_id?: string;
		starts_at?: string;
		ends_at?: string;
		location?: string;
		video_conferencing_url?: string | null;
		/** Replaces the interview's panel, keeping interviewers who already have a scorecard. Omit or send an empty array to leave the panel unchanged. */
		interviewers?: Array<
			GreenhouseJsonValue & {
				/** Id of the interviewer's Greenhouse user, from `GET /v3/users`. */
				user_id?: number | null;
				email?: string | null;
				/** The interviewer's employee id, the `employee_id` field from `GET /v3/users`. It is not a Greenhouse user id. */
				employee_id?: string | null;
				response_status: 'accepted' | 'declined' | 'tentative' | 'needs_action';
			}
		>;
		/** Id of the Greenhouse user to record as the interview's organizer. Must be an active user who can manage the application. The existing organizer is kept when omitted. From `GET /v3/users`. */
		organizer_id?: number;
	};
	'jobBoardCustomLocations.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only custom locations scoped to one of these Greenhouse job board ids. A `GreenhouseJobBoard` is the organization's internally configured job board (see `GET /v3/job_boards`), distinct from generic external job boards; custom locations are reusable, admin-defined location labels… */
		greenhouse_job_board_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'greenhouse_job_board_id'
			| 'id'
			| 'updated_at'
			| 'value'
		>;
		/** Filter by whether the location is currently selectable on job posts. Pass `true` to return only locations admins have left enabled on their boards; pass `false` to return only locations that have been removed but are still referenced by historical job posts. */
		active?: boolean;
	};
	'jobBoards.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'about'
			| 'company_name'
			| 'conclusion'
			| 'created_at'
			| 'id'
			| 'internal'
			| 'introduction'
			| 'status'
			| 'updated_at'
			| 'url_token'
		>;
		/** Restrict results by audience. Pass `true` to return only the organization's internal job board, or `false` to return external (public-facing) boards. Omit to return both. */
		internal?: boolean;
		/** Restrict results by publication state. Pass `true` to return only boards currently published at `https://job-boards.greenhouse.io/{url_token}`, or `false` to return draft (unpublished) boards. Omit to return both. */
		live?: boolean;
	};
	'jobCandidateAttributes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only scorecard attributes on these jobs. */
		job_ids?: Array<number>;
		/** Comma separated list */
		candidate_attribute_type_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'candidate_attribute_type_id'
			| 'created_at'
			| 'id'
			| 'job_id'
			| 'name'
			| 'sort_order'
			| 'updated_at'
		>;
		/** When `true`, return only attributes still in use on the job; when `false`, only archived ones. Omit to include both. */
		active?: boolean;
	};
	'jobHiringManagers.create': {
		/** Id of the job to assign the hiring manager to, from `GET /v3/jobs`. Must belong to your organization. */
		job_id: number;
		/** Id of the user to assign as a hiring manager, from `GET /v3/users`. The user must be able to edit the job. */
		user_id: number;
	};
	'jobHiringManagers.delete': {
		id: string;
	};
	'jobHiringManagers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only job hiring manager rows for these Greenhouse user ids (the users serving in the hiring-manager role on a job). */
		user_ids?: Array<number>;
		/** Return only job hiring manager rows for these job (hiring plan) ids. */
		job_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'job_id' | 'updated_at' | 'user_id'>;
	};
	'jobInterviewStages.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only interview stages belonging to these job (hiring plan) ids. Each interview stage is scoped to a single job. */
		job_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'dwell_time_days'
			| 'id'
			| 'job_id'
			| 'name'
			| 'sort_order'
			| 'updated_at'
		>;
		/** Filter by whether the stage is on the job's current interview plan. Omit to return both active and inactive stages; pass `true` to restrict to the current plan or `false` to return only retired stages. */
		active?: boolean;
	};
	'jobInterviews.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		job_interview_stage_ids?: Array<number>;
		/** Return only interview slots belonging to these job (hiring plan) ids. Each slot is configured on a single job's interview plan. */
		job_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'duration'
			| 'id'
			| 'instructions'
			| 'job_id'
			| 'job_interview_stage_id'
			| 'name'
			| 'require_scorecard'
			| 'scheduling_type'
			| 'sort_order'
			| 'summary'
			| 'updated_at'
		>;
		/** Filter by whether the slot is on the job's current interview plan. Omit to return both active and inactive slots; pass `true` to restrict to the current plan or `false` to return only retired slots. */
		active?: boolean;
		/** Filter by how the slot is fulfilled. `needs_scheduling` for calendared interviews, `take_home_test` for asynchronous tests, `offer` for the offer step, `none` for feedback-only slots. */
		scheduling_type?: 'none' | 'needs_scheduling' | 'take_home_test' | 'offer';
	};
	'jobNotes.create': {
		/** Id of the job the note is attached to. From `GET /v3/jobs`. */
		job_id: number;
		/** Id of the user recorded as the note's author. From `GET /v3/users`. */
		user_id: number;
		body: string;
		/** Who can read the note. Only users who can view and create private job notes can read a `privately_visible` note. */
		visibility: 'admin_only_visible' | 'privately_visible';
	};
	'jobNotes.delete': {
		id: string;
	};
	'jobNotes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only notes attached to these job (hiring plan) ids. */
		job_ids?: Array<number>;
		/** Return only notes authored by these Greenhouse user ids. */
		user_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'body'
			| 'created_at'
			| 'id'
			| 'job_id'
			| 'updated_at'
			| 'user_id'
			| 'visibility'
		>;
		/** Filter by note visibility. `admin_only_visible` returns notes visible to Job Admins on the job; `privately_visible` returns notes restricted to users with the "view and create private job notes" permission. */
		visibility?: 'admin_only_visible' | 'privately_visible';
	};
	'jobNotes.update': {
		id: number;
		body?: string;
		visibility?: 'admin_only_visible' | 'privately_visible';
	};
	'jobOwners.create': {
		/** Id of the job to assign the user to, from `GET /v3/jobs`. Must belong to your organization. */
		job_id: number;
		/** Id of the user to add to the hiring team, from `GET /v3/users`. The user must already exist in your organization and have permission to edit the job. */
		user_id: number;
		/** Hiring-team role to assign. One of `sourcer`, `recruiter`, or `coordinator`. To assign a hiring manager instead, use `POST /v3/job_hiring_managers`. */
		type: 'sourcer' | 'recruiter' | 'coordinator';
		/** For `recruiter` and `coordinator` only, which existing and future candidates on the job this user becomes the responsible owner for: `active` (in-process), `inactive` (rejected and hired), `future` (new applications only), or `all`. Ignored for `sourcer`. If omitted for a recruiter or… */
		candidate_responsibility?: 'active' | 'inactive' | 'future' | 'all';
	};
	'jobOwners.delete': {
		id: string;
	};
	'jobOwners.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only job owner rows for these Greenhouse user ids (the users assigned as sourcer, recruiter, or coordinator on a job). */
		user_ids?: Array<number>;
		/** Return only job owner rows for these job (hiring plan) ids. */
		job_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'id'
			| 'job_id'
			| 'responsible'
			| 'type'
			| 'updated_at'
			| 'user_id'
		>;
		/** Restrict to hiring-team assignments of this role. One of `sourcer`, `recruiter`, or `coordinator`. Hiring managers are not returned here — list them via `GET /v3/job_hiring_managers`. */
		type?: 'sourcer' | 'recruiter' | 'coordinator';
	};
	'jobPostLocations.create': {
		/** Id of the `job_post` to attach this location to, from `GET /v3/job_posts`. The post's job board must also allow the supplied `type`. A board set up for `office` or `custom_list` locations rejects `free_text` values, and vice versa. */
		job_post_id: number;
		/** How the location is sourced. Drives how `value` is interpreted: `free_text` treats `value` as a literal location string, `office` resolves it to an organization office id, and `custom_list` resolves it to a `job_board_custom_locations` id. Must match the parent job board's configured location… */
		type: 'free_text' | 'office' | 'custom_list';
		/** Location value, interpreted per `type`. For `free_text`, the candidate-facing string (e.g. `Remote (US)`). For `office`, the integer office id as a string. For `custom_list`, the integer `job_board_custom_locations` id as a string — and the custom location must belong to the same job board as… */
		value: string;
	};
	'jobPostLocations.delete': {
		id: string;
	};
	'jobPostLocations.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		office_ids?: Array<number>;
		/** Comma separated list */
		job_post_ids?: Array<number>;
		/** Return only job post locations linked to one of these job-board-scoped custom location ids. Custom locations are reusable, admin-defined location labels configured per job board (see `GET /v3/job_boards`), distinct from free-text strings and Greenhouse offices. */
		custom_location_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'custom_location_id'
			| 'id'
			| 'job_post_id'
			| 'office_id'
			| 'plain_text_location'
			| 'type'
			| 'updated_at'
		>;
		/** Filter by how the location is sourced. `free_text` returns admin-typed strings, `office` returns rows linked to an organization office, and `custom_list` returns rows linked to a board-scoped custom location. */
		type?: 'free_text' | 'office' | 'custom_list';
		/** Filter by exact match on the free-text location string (e.g. `New York, NY`). Only matches rows whose `type` is `free_text`; rows backed by an office or custom location are excluded. */
		plain_text_location?: string;
	};
	'jobPostSearchableLocations.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only the searchable locations attached to these job posts. Accepts a comma-separated list of job post ids (the `job_post_id` on each location); look them up via `GET /v3/job_posts`. */
		job_post_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'city'
			| 'country_long_name'
			| 'country_short_name'
			| 'county'
			| 'created_at'
			| 'id'
			| 'job_post_id'
			| 'latitude'
			| 'location'
			| 'longitude'
			| 'postal_code'
			| 'region_long_name'
			| 'region_short_name'
			| 'updated_at'
		>;
	};
	'jobPosts.create': {
		/** Id of an existing job post to duplicate, from `GET /v3/job_posts`. The new post is created on the same parent job as the template and copies its content, questions, and configuration. The template post itself is unchanged. */
		template_job_post_id: number;
		/** Public-facing title for the new post. When omitted, it is `Copy of ` followed by the template post's title, cut to 255 characters. */
		title?: string;
		/** HTML body of the post shown to candidates. Sanitized server-side — only a limited element/attribute allowlist (including `iframe`, `video`, `source`) survives. Pass `null` or omit to inherit the template's content. */
		content?: string | null;
		/** If `true`, create the post on the organization's internal job board (employees only). If `false` or `null`, the post is external. Must be consistent with `job_board_id` — internal job boards only accept internal posts. */
		internal?: boolean | null;
		/** Initial publication status. Use `live` to publish immediately or `draft` to save as an unpublished working copy. Defaults to `draft`. */
		status?: 'draft' | 'live';
		/** Id of the demographic question set for the new post. From `GET /v3/demographic_question_sets`. When omitted or `null`, the post keeps the template's set. */
		demographic_question_set_id?: number | null;
		/** Id of the `job_board` to publish the post to. A single post belongs to one board at a time; resolve available boards via `GET /v3/job_boards`. */
		job_board_id: number;
	};
	'jobPosts.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only posts belonging to these job (hiring plan) ids. Each job post is published against a single job. */
		job_ids?: Array<number>;
		/** Comma separated list */
		job_board_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'content'
			| 'created_at'
			| 'demographic_question_set_id'
			| 'featured'
			| 'first_published_at'
			| 'id'
			| 'internal'
			| 'internal_content'
			| 'job_board_id'
			| 'job_id'
			| 'language'
			| 'live'
			| 'public_url'
			| 'questions'
			| 'title'
			| 'updated_at'
		>;
		/** Filter by whether the post is active (not deleted). Defaults to `true`; pass `false` to retrieve soft-deleted posts. */
		active?: boolean;
		/** Filter by featured status on the organization's internal job board. Only internal posts can be featured. */
		featured?: boolean;
		/** When `true`, return only posts that are published and whose job board is also live — equivalent to posts whose `public_url` is reachable. When `false`, return posts that are not published or whose board is not live. */
		live?: boolean;
		/** Filter by post visibility. `true` returns posts on internal job boards (visible to employees); `false` returns external posts on public job boards. Omit to return both. */
		internal?: boolean;
	};
	'jobPosts.update': {
		id: number;
		/** New public-facing title for the post. Limited to 255 characters. */
		title?: string;
		/** Replacement HTML body for the post. For internal posts this updates `internal_content`; for external posts it updates `content`. Sanitized server-side — only a limited element/attribute allowlist (including `iframe`, `video`, `source`) survives. */
		content?: string | null;
		/** Deprecated. This field is no longer in use. A post's internal/external visibility is fixed by the job board it belongs to. */
		internal?: boolean | null;
		/** Transition the post's publication status. `live` publishes the post (subject to its job board also being live); `draft` returns it to an unpublished working state. */
		job_application_status?: 'draft' | 'live';
	};
	'jobs.create': {
		/** Id of the job to copy, usually a template from `GET /v3/jobs/search` with `templates=only`. The new job takes its hiring team, interview plan and job posts, but not its approvals. */
		template_job_id: number;
		/** Number of openings to create on the new job. Each opening can be filled by a single hire. The total open openings across the job cannot exceed Greenhouse's internal limit of 200; requests that would exceed it are rejected. */
		number_of_openings: number;
		/** Title for every job post copied from the template job. When omitted, the copied posts keep the template's titles. */
		job_post_name?: string;
		/** Internal HTML notes about the job, surfaced to the hiring team in the Greenhouse UI. */
		notes?: string;
		/** Internal job title shown to the hiring team. When omitted, the job is named `Copy of` followed by the template job's name. */
		job_name?: string;
		/** Id of the department to assign the job to, from `GET /v3/departments`. Mutually exclusive with `external_department_id`. */
		department_id?: number | null;
		/** Partner-supplied `external_id` of the department to assign the job to. Resolved to a Greenhouse `department_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `department_id`. */
		external_department_id?: string | null;
		/** Ids of the offices to assign the job to, from `GET /v3/offices`. A job can span multiple offices. Mutually exclusive with `external_office_ids`. */
		office_ids?: Array<number> | null;
		/** Partner-supplied `external_id` values of the offices to assign the job to. Each entry is resolved to a Greenhouse `office_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `office_ids`. */
		external_office_ids?: Array<string> | null;
		/** Partner-supplied external identifier for the requisition (e.g. an HRIS or ATS code). Free-form string and not required to be unique across the organization. */
		requisition_id?: string | null;
		/** Optional partner-supplied identifiers for the openings being created — one entry per new opening, paired positionally with `number_of_openings`. Each value is stored on the resulting opening as its `opening_id` (a free-form string, not the Greenhouse opening id) and may be `null`. Greenhouse… */
		opening_ids?: Array<string> | null;
		/** Values to set on this job's job custom fields. Each entry identifies the field by `custom_field_id` or `name_key` and supplies a `value` whose shape matches the field's `value_type` (see `GET /v3/custom_fields?field_type=job`). Every field marked `required` that the template job leaves blank… */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
		/** If `true`, skips validation that required job custom fields have a value. Useful for integrations that only intend to sync a subset of fields and rely on the template job or a later request to supply the rest. Restricted to integration service-account credentials; other callers are rejected with… */
		ignore_custom_field_requirements?: boolean;
		/** If `true`, skips the check that a user set as a job or offer approver via `custom_fields` has permission to view/edit this job. Lets an integration assign an approver without first broadening that user's Greenhouse permissions. Restricted to integration service-account credentials; other callers… */
		ignore_approver_permission_check?: boolean;
	};
	'jobs.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			/** Id of the job to copy, usually a template from `GET /v3/jobs/search` with `templates=only`. The new job takes its hiring team, interview plan and job posts, but not its approvals. */
			template_job_id: number;
			/** Number of openings to create on the new job. Each opening can be filled by a single hire. The total open openings across the job cannot exceed Greenhouse's internal limit of 200; requests that would exceed it are rejected. */
			number_of_openings: number;
			/** Title for every job post copied from the template job. When omitted, the copied posts keep the template's titles. */
			job_post_name?: string;
			/** Internal HTML notes about the job, surfaced to the hiring team in the Greenhouse UI. */
			notes?: string;
			/** Internal job title shown to the hiring team. When omitted, the job is named `Copy of` followed by the template job's name. */
			job_name?: string;
			/** Id of the department to assign the job to, from `GET /v3/departments`. Mutually exclusive with `external_department_id`. */
			department_id?: number | null;
			/** Partner-supplied `external_id` of the department to assign the job to. Resolved to a Greenhouse `department_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `department_id`. */
			external_department_id?: string | null;
			/** Ids of the offices to assign the job to, from `GET /v3/offices`. A job can span multiple offices. Mutually exclusive with `external_office_ids`. */
			office_ids?: Array<number> | null;
			/** Partner-supplied `external_id` values of the offices to assign the job to. Each entry is resolved to a Greenhouse `office_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `office_ids`. */
			external_office_ids?: Array<string> | null;
			/** Partner-supplied external identifier for the requisition (e.g. an HRIS or ATS code). Free-form string and not required to be unique across the organization. */
			requisition_id?: string | null;
			/** Optional partner-supplied identifiers for the openings being created — one entry per new opening, paired positionally with `number_of_openings`. Each value is stored on the resulting opening as its `opening_id` (a free-form string, not the Greenhouse opening id) and may be `null`. Greenhouse… */
			opening_ids?: Array<string> | null;
			/** Values to set on this job's job custom fields. Each entry identifies the field by `custom_field_id` or `name_key` and supplies a `value` whose shape matches the field's `value_type` (see `GET /v3/custom_fields?field_type=job`). Every field marked `required` that the template job leaves blank… */
			custom_fields?: Array<{
				/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
				name_key?: string;
				/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
				custom_field_id?: number;
				value?:
					| (
							| string
							| boolean
							| number
							| (number | string)
							| GreenhouseJsonValue
							| {
									amount: number;
									currency_code: string;
							  }
							| {
									min_amount: number;
									max_amount: number;
									currency_code: string;
							  }
							| {
									min_value: number;
									max_value: number;
							  }
					  )
					| null;
			}>;
			/** If `true`, skips validation that required job custom fields have a value. Useful for integrations that only intend to sync a subset of fields and rely on the template job or a later request to supply the rest. Restricted to integration service-account credentials; other callers are rejected with… */
			ignore_custom_field_requirements?: boolean;
			/** If `true`, skips the check that a user set as a job or offer approver via `custom_fields` has permission to view/edit this job. Lets an integration assign an approver without first broadening that user's Greenhouse permissions. Restricted to integration service-account credentials; other callers… */
			ignore_approver_permission_check?: boolean;
		}>;
	};
	'jobs.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'closed_at'
			| 'confidential'
			| 'copied_from_id'
			| 'created_at'
			| 'custom_fields'
			| 'department_id'
			| 'external_department_id'
			| 'external_office_ids'
			| 'id'
			| 'is_template'
			| 'name'
			| 'notes'
			| 'office_ids'
			| 'opened_at'
			| 'requisition_id'
			| 'status'
			| 'updated_at'
		>;
		/** Filter by the timestamp the job first transitioned to `open`. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `opened_at[gte]=2026-01-01T00:00:00Z`). */
		opened_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by the timestamp the job most recently transitioned to `closed`. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times. */
		closed_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only jobs whose partner-supplied `requisition_id` matches exactly. Not unique across the organization — multiple jobs may share a `requisition_id`. */
		requisition_id?: string;
		/** Return only jobs assigned to this department. */
		department_id?: number;
		/** Return only jobs assigned to this office. A job that spans multiple offices matches when any one of them is the supplied id. */
		office_id?: number;
		/** Return only jobs that have this `custom_field_option` id selected on any of their single- or multi-select job custom fields. */
		custom_field_option_id?: number;
		/** Filter by the `confidential` flag. Set `false` to exclude legacy confidential jobs; omit to return both. */
		confidential?: boolean;
		/** Filter by job lifecycle status. */
		status?: 'open' | 'draft' | 'closed';
	};
	'jobs.search': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'closed_at'
			| 'confidential'
			| 'copied_from_id'
			| 'created_at'
			| 'custom_fields'
			| 'department_id'
			| 'external_department_id'
			| 'external_office_ids'
			| 'id'
			| 'is_template'
			| 'name'
			| 'notes'
			| 'office_ids'
			| 'opened_at'
			| 'requisition_id'
			| 'status'
			| 'updated_at'
		>;
		/** Free-text search term. */
		search?: string;
		/** Filter by job lifecycle status. `all` returns every status. */
		status?: 'all' | 'open' | 'closed' | 'draft';
		/** Return only jobs assigned to this department. */
		department_id?: number;
		/** Return only jobs assigned to this office. */
		office_id?: number;
		/** When `true`, return only jobs that have at least one external (public-facing) job post. */
		external?: boolean;
		/** Return only jobs that the given user is assigned to. Combine with `user_role` to scope by role; without `user_role`, any role matches. */
		user_id?: number;
		/** Restrict the `user_id` filter to a specific role on the job. Has no effect without `user_id`. */
		user_role?:
			| 'any_role'
			| 'hiring_manager'
			| 'recruiter'
			| 'coordinator'
			| 'sourcer'
			| 'following';
		/** Custom field to filter jobs by. Only applies together with `job_custom_field_answer_id`; on its own it is ignored and does not narrow the results. */
		job_custom_field_id?: string;
		/** Answer to match for `job_custom_field_id`: a custom field option id for single- and multi-select fields, a user id for user fields, or `1`/`0` for yes/no fields. Required for the custom field filter to apply. */
		job_custom_field_answer_id?: string;
		/** How to filter template jobs (jobs used as scaffolding when creating new jobs). `exclude` (default) returns only non-template jobs, `include` returns both, `only` returns just template jobs. */
		templates?: 'exclude' | 'include' | 'only';
	};
	'jobs.update': {
		id: number;
		/** Internal job title shown to the hiring team in Greenhouse. */
		name?: string;
		/** Internal HTML notes about the job. Replaces the existing value when supplied. */
		notes?: string;
		/** If `true`, the job is marked as remote-anywhere and `office_ids` is cleared. Mutually exclusive with supplying `office_ids` or `external_office_ids`. */
		anywhere?: boolean | null;
		/** Partner-supplied external identifier for the requisition. Send an empty string to clear it. `null` leaves it unchanged. */
		requisition_id?: string | null;
		/** Internal description of the team and the role's responsibilities, shown to the hiring team in the Greenhouse UI. */
		team_and_responsibilities?: string;
		/** Internal selling-points note used by recruiters when pitching the role, shown to the hiring team in the Greenhouse UI. */
		how_to_sell_this_job?: string;
		/** Replace the job's office assignments with these office ids, from `GET /v3/offices`. Send the full desired list, not a delta. Mutually exclusive with `external_office_ids` and with `anywhere: true`. */
		office_ids?: Array<number> | null;
		/** Replace the job's office assignments by partner-supplied office `external_id` values. Each entry is resolved to a Greenhouse `office_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `office_ids`. */
		external_office_ids?: Array<string> | null;
		/** Greenhouse id of the job's new department, from `GET /v3/departments`. `null` leaves the department unchanged. Send either this or `external_department_id`, not both. */
		department_id?: number | null;
		/** Set the job's department by partner-supplied department `external_id`. Resolved to a Greenhouse `department_id` in the caller's organization; unknown values are rejected. Mutually exclusive with `department_id`. */
		external_department_id?: string | null;
		/** Values to set on the job's custom fields. Fields you leave out keep their values. Each entry names the field by `custom_field_id` or `name_key` and supplies a `value` matching its `value_type`. A non-null value for a field that is hidden fails with a 422 naming the field: either the field… */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
		/** If `true`, a `null` value sent via `custom_fields` for a required field clears it instead of failing the request. Restricted to integration service-account credentials; other callers are rejected with a 422. */
		ignore_custom_field_requirements?: boolean;
		/** If `true`, skips the check that a user set as a job or offer approver via `custom_fields` has permission to view/edit this job. Lets an integration assign an approver without first broadening that user's Greenhouse permissions. Restricted to integration service-account credentials; other callers… */
		ignore_approver_permission_check?: boolean;
	};
	'notes.create': {
		/** Id of the candidate the note is attached to, from `GET /v3/candidates`. Required for every note. When `application_id` is also supplied, the application must belong to this candidate. */
		candidate_id?: number;
		/** Free-text body of the note. Newline characters (`\n`) are stored verbatim and rendered as line breaks in the Greenhouse UI. */
		body: GreenhouseJsonValue;
		/** Subject line on the note. Required when `note_type` is `EMAIL`; optional for `NOTE` and `ACTIVITY`. */
		subject?: GreenhouseJsonValue;
		/** Classification of the note being created. `NOTE` posts a candidate note in the Notes tab; `EMAIL` logs an email into the activity feed and requires the `email_*` fields; `ACTIVITY` logs a free-form entry into the activity feed. Other note types (interview, feedback, touchpoint, etc.) are… */
		note_type: 'EMAIL' | 'ACTIVITY' | 'NOTE';
		/** Id of the Greenhouse user to record as the note's author, from `GET /v3/users`. Defaults to the authenticated user when omitted. */
		user_id?: number;
		/** `From` addresses on the email being logged. Required when `note_type` is `EMAIL` and forbidden for other types. */
		email_from?: Array<string>;
		/** `To` addresses on the email being logged. Required when `note_type` is `EMAIL` and forbidden for other types. */
		email_to?: Array<string>;
		/** `Cc` addresses on the email being logged. Required (may be an empty array) when `note_type` is `EMAIL` and forbidden for other types. */
		email_cc?: Array<string>;
		/** Who will be able to see this note. `public` is visible to anyone with access to the candidate, `private` requires the "see private notes" permission, and `admin_only` is restricted to Job Admins and Site Admins. */
		visibility: 'admin_only' | 'private' | 'public';
		/** Id of the application to anchor this note to, from `GET /v3/applications`. The application must belong to `candidate_id`. Omit for candidate-level notes that are not tied to any single application. */
		application_id?: number;
	};
	'notes.delete': {
		id: string;
	};
	'notes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Return only notes authored by these Greenhouse user ids. */
		user_ids?: Array<number>;
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'body'
			| 'body_with_tags'
			| 'candidate_id'
			| 'created_at'
			| 'email_attachment_file_names'
			| 'email_cc'
			| 'email_from'
			| 'email_to'
			| 'id'
			| 'import_hash'
			| 'subject'
			| 'type'
			| 'updated_at'
			| 'user_id'
			| 'visibility'
		>;
		/** Filter by note type, as a comma separated list. Matches the `type` field on the response (for example `NOTE`, `EMAIL`, `ACTIVITY`, `INTERVIEW`, `FEEDBACK`). Notes of any listed type are returned, so a single request can replace one per type. */
		type?: Array<
			| 'NOTE'
			| 'ACTIVITY'
			| 'INTERVIEW'
			| 'EMAIL'
			| 'FOLLOW_UP'
			| 'TAKE_HOME_TEST'
			| 'LINKEDIN_NOTE'
			| 'LINKEDIN_INMAIL'
			| 'AVAILABILITY_REQUEST'
			| 'MIGRATION_ERROR'
			| 'TOUCHPOINT'
			| 'FORM'
			| 'FEEDBACK'
		>;
		/** Filter by note visibility. `publicly_visible` is visible to anyone with access to the candidate, `privately_visible` requires the "see private notes" permission, and `admin_only_visible` is restricted to Job Admins and Site Admins. */
		visibility?:
			| 'admin_only_visible'
			| 'privately_visible'
			| 'publicly_visible';
	};
	'notes.update': {
		id: number;
		/** New free-text body of the note. Replaces the stored body. The API takes plain text, so a changed body also drops the `@`-mentions in `body_with_tags`, and users who could only see the note because they were mentioned lose access to it. Sending the current body changes nothing. */
		body?: string;
		/** New visibility. Matches the Greenhouse UI: only a `NOTE` that is not private can change visibility, and only between `public` and `admin_only`. Greenhouse internal integrations can set any value, where `private` requires the "see private notes" permission on the candidate. */
		visibility?: 'admin_only' | 'private' | 'public';
		/** New subject line. Greenhouse internal integrations only; other callers receive `422`. */
		subject?: string;
		/** Id of the Greenhouse user to record as the note's author, from `GET /v3/users`. Must belong to the organization; deactivated users are accepted. Greenhouse internal integrations only; other callers receive `422`. */
		user_id?: number;
		/** `From` addresses of the logged email. Only allowed on an `EMAIL` note, and only for Greenhouse internal integrations. */
		email_from?: Array<string>;
		/** `To` addresses of the logged email. Only allowed on an `EMAIL` note, and only for Greenhouse internal integrations. */
		email_to?: Array<string>;
		/** `Cc` addresses of the logged email. Only allowed on an `EMAIL` note, and only for Greenhouse internal integrations. */
		email_cc?: Array<string>;
	};
	'notes.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			/** New free-text body of the note. Replaces the stored body. The API takes plain text, so a changed body also drops the `@`-mentions in `body_with_tags`, and users who could only see the note because they were mentioned lose access to it. Sending the current body changes nothing. */
			body?: string;
			/** New visibility. Matches the Greenhouse UI: only a `NOTE` that is not private can change visibility, and only between `public` and `admin_only`. Greenhouse internal integrations can set any value, where `private` requires the "see private notes" permission on the candidate. */
			visibility?: 'admin_only' | 'private' | 'public';
			/** New subject line. Greenhouse internal integrations only; other callers receive `422`. */
			subject?: string;
			/** Id of the Greenhouse user to record as the note's author, from `GET /v3/users`. Must belong to the organization; deactivated users are accepted. Greenhouse internal integrations only; other callers receive `422`. */
			user_id?: number;
			/** `From` addresses of the logged email. Only allowed on an `EMAIL` note, and only for Greenhouse internal integrations. */
			email_from?: Array<string>;
			/** `To` addresses of the logged email. Only allowed on an `EMAIL` note, and only for Greenhouse internal integrations. */
			email_to?: Array<string>;
			/** `Cc` addresses of the logged email. Only allowed on an `EMAIL` note, and only for Greenhouse internal integrations. */
			email_cc?: Array<string>;
			id: number;
		}>;
	};
	'offers.create': {
		/** Id of the application this offer is being extended on, from `GET /v3/applications`. Required. */
		application_id: number;
		/** Candidate's proposed start date, in ISO 8601 (YYYY-MM-DD). Required when the organization marks the Start Date offer field as required. */
		starts_on?: string;
		/** Id of the opening this offer is for. Must be an open opening on the application's job that no other unresolved offer holds; otherwise the request fails with a 422. Required when the organization requires an opening on offers. List the job's openings via `GET /v3/openings?job_ids={id}&open=true`. */
		opening_id?: number;
		/** Values for the offer's custom fields, including compensation components (base pay, equity, bonus, etc.). Each entry sets one custom field by name or id; only fields configured on the application's hiring plan apply. Offer custom fields the organization marks as required must be included,… */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
								rationale?: string;
								frequency?: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'offers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Return only offers extended on applications attached to these job (hiring plan) ids. Matches the application's current job at the time the offer was generated. */
		job_ids?: Array<number>;
		/** Comma separated list */
		candidate_ids?: Array<number>;
		/** Return only offers tied to these opening (headcount slot) ids. An offer is made against a specific opening on the job — use `GET /v3/openings?job_ids=...` to look ids up. */
		opening_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'candidate_id'
			| 'created_at'
			| 'custom_fields'
			| 'id'
			| 'job_id'
			| 'opening_id'
			| 'resolved_at'
			| 'sent_on'
			| 'starts_on'
			| 'status'
			| 'updated_at'
			| 'version'
		>;
		/** When `true`, returns only the latest `version` of each offer per application — superseded prior versions are excluded. Combine with `application_ids` or `candidate_ids` to retrieve the current offer for a specific application or candidate. */
		current_only?: boolean;
		/** Return only offers whose offer custom field value selects this single-select or multi-select option id. */
		custom_field_option_id?: number;
		/** Filter by offer status. Case-insensitive match against one of `Created`, `Accepted`, `Rejected`, or `Deprecated` (the `status` enum on the response). */
		status?: 'Created' | 'Accepted' | 'Rejected' | 'Deprecated';
		/** Filter by the timestamp the offer was resolved (`Accepted` or `Rejected`). Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `resolved_at[gte]=2026-01-01T00:00:00Z&resolved_at[lte]=2026-04-01T00:00:00Z`). Useful as a hire-date filter alongside `status=Accepted`. */
		resolved_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by the date the offer was sent to the candidate. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 dates (e.g. `sent_on[gte]=2026-01-01&sent_on[lte]=2026-04-01`). */
		sent_on?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by the candidate's proposed start date on the offer. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 dates (e.g. `starts_on[gte]=2026-01-01&starts_on[lte]=2026-04-01`). */
		starts_on?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
	};
	'offers.update': {
		id: number;
		/** Candidate's proposed start date, in ISO 8601 (YYYY-MM-DD). Changing this on an existing offer typically creates a new offer `version`. */
		starts_on?: string;
		/** Id of the opening this offer is for. Must be an open opening on the application's job that no other unresolved offer holds; otherwise the request fails with a 422. Send `null` to remove the opening, unless the organization requires an opening on offers. Changing the opening creates a new offer… */
		opening_id?: number | null;
		/** Date the offer was sent to the candidate, in ISO 8601 (YYYY-MM-DD). Use to backfill the sent date for offers handled outside of Greenhouse. */
		sent_on?: string;
		/** Date the offer was created, in ISO 8601 (YYYY-MM-DD). Use to backfill the original creation date for offers migrated from another system. */
		created_at?: string;
		/** Timestamp the offer was resolved (`Accepted` or `Rejected`), in ISO 8601. Updates are normalized to noon UTC on the date provided. */
		resolved_at?: string;
		/** Values for the offer's custom fields, including compensation components (base pay, equity, bonus, etc.). Each entry sets one custom field by name or id; only fields configured on the application's hiring plan apply. Replaces the listed fields wholesale — omit entries you do not want to modify.… */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
								rationale?: string;
								frequency?: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'offices.create': {
		/** Display name of the new office. Must be unique among active offices in the organization. */
		name: string;
		/** Id of the office to use as the parent in the office hierarchy. Omit (or set with `external_parent_id` instead) when creating a top-level office. Mutually exclusive with `external_parent_id`. From `GET /v3/offices`. */
		parent_id?: number;
		/** Customer- or HRIS-supplied identifier for cross-system reconciliation. Requires the `org_structure_external_id` product flag. */
		external_id?: string;
		/** Free-form physical location string for the office (e.g. `New York, NY, USA`). Optional; omit for remote-only offices. */
		location?: string;
		/** Id of the Greenhouse user to set as the office's primary internal contact. From `GET /v3/users`. */
		primary_in_house_contact_user_id?: number;
		/** `external_id` of the office to use as the parent, for partners that key the hierarchy by external id rather than Greenhouse id. Mutually exclusive with `parent_id`. */
		external_parent_id?: string;
	};
	'offices.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'external_id'
			| 'external_parent_id'
			| 'id'
			| 'location'
			| 'name'
			| 'parent_id'
			| 'primary_in_house_contact_user_id'
			| 'updated_at'
		>;
		/** Return only offices whose parent is this office id. Use to traverse the office tree one level at a time. */
		parent_id?: number;
		/** Return only the office whose `external_id` matches this value. Useful for HRIS-driven reconciliation where partners track offices by their external identifier rather than by Greenhouse id. */
		external_id?: string;
	};
	'offices.update': {
		id: number;
		/** New display name for the office. Must remain unique among active offices in the organization. */
		name?: string;
		/** Id of the office to set as the new parent in the office hierarchy. Pass to re-parent the office; set to `null` to remove the parent. Mutually exclusive with `external_parent_id`. From `GET /v3/offices`. */
		parent_id?: number | null;
		/** Customer- or HRIS-supplied identifier for cross-system reconciliation. Set to `null` to clear. Requires the `org_structure_external_id` product flag. */
		external_id?: string | null;
		/** Free-form physical location string for the office (e.g. `New York, NY, USA`). Set to `null` to clear. */
		location?: string | null;
		/** Id of the Greenhouse user to set as the office's primary internal contact. Set to `null` to clear. From `GET /v3/users`. */
		primary_in_house_contact_user_id?: number | null;
		/** `external_id` of the office to set as the new parent, for partners that key the hierarchy by external id rather than Greenhouse id. Set to `null` to remove the parent. Mutually exclusive with `parent_id`. */
		external_parent_id?: string | null;
	};
	'offices.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			/** New display name for the office. Must remain unique among active offices in the organization. */
			name?: string;
			/** Id of the office to set as the new parent in the office hierarchy. Pass to re-parent the office; set to `null` to remove the parent. Mutually exclusive with `external_parent_id`. From `GET /v3/offices`. */
			parent_id?: number | null;
			/** Customer- or HRIS-supplied identifier for cross-system reconciliation. Set to `null` to clear. Requires the `org_structure_external_id` product flag. */
			external_id?: string | null;
			/** Free-form physical location string for the office (e.g. `New York, NY, USA`). Set to `null` to clear. */
			location?: string | null;
			/** Id of the Greenhouse user to set as the office's primary internal contact. Set to `null` to clear. From `GET /v3/users`. */
			primary_in_house_contact_user_id?: number | null;
			/** `external_id` of the office to set as the new parent, for partners that key the hierarchy by external id rather than Greenhouse id. Set to `null` to remove the parent. Mutually exclusive with `parent_id`. */
			external_parent_id?: string | null;
			id: number;
		}>;
	};
	'openings.create': {
		/** Id of the parent job (requisition) to add this opening to, from `GET /v3/jobs`. Required. Greenhouse enforces an internal limit of 200 open openings per job; requests that would exceed it are rejected. */
		job_id: number;
		/** Partner-supplied external identifier for the new opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization. Distinct from the Greenhouse `id`. */
		opening_id?: string;
		/** Values to set on this opening's opening custom fields. Each entry identifies the field by `custom_field_id` or `name_key` and supplies a `value` whose shape matches the field's `value_type` (see `GET /v3/custom_fields?field_type=opening`). A non-null value for a field that is hidden fails with a… */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'openings.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			/** Id of the parent job (requisition) to add this opening to, from `GET /v3/jobs`. Required. Greenhouse enforces an internal limit of 200 open openings per job; requests that would exceed it are rejected. */
			job_id: number;
			/** Partner-supplied external identifier for the new opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization. Distinct from the Greenhouse `id`. */
			opening_id?: string;
			/** Values to set on this opening's opening custom fields. Each entry identifies the field by `custom_field_id` or `name_key` and supplies a `value` whose shape matches the field's `value_type` (see `GET /v3/custom_fields?field_type=opening`). A non-null value for a field that is hidden fails with a… */
			custom_fields?: Array<{
				/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
				name_key?: string;
				/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
				custom_field_id?: number;
				value?:
					| (
							| string
							| boolean
							| number
							| (number | string)
							| GreenhouseJsonValue
							| {
									amount: number;
									currency_code: string;
							  }
							| {
									min_amount: number;
									max_amount: number;
									currency_code: string;
							  }
							| {
									min_value: number;
									max_value: number;
							  }
					  )
					| null;
			}>;
		}>;
	};
	'openings.delete': {
		id: string;
	};
	'openings.deleteMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records to delete. Each id is dispatched to the matching non-bulk DELETE endpoint in its own Sidekiq job. */
		data: Array<number>;
	};
	'openings.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only openings on these job (hiring plan) ids. Openings represent headcount on a job, so this filters to the openings belonging to those jobs. */
		job_ids?: Array<number>;
		/** Return only openings currently filled by these application ids. An opening's `application_id` is set when a candidate's application is moved onto the opening; `null` while the opening is still unfilled. */
		application_ids?: Array<number>;
		/** Return only openings closed with one of these `close_reason` ids (e.g. `Hire - New Headcount`, `On Hold`, `Requisition Cancelled`). Resolve ids via `GET /v3/close_reasons`. Open openings have no `close_reason_id` and will not match. */
		close_reason_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'close_reason_id'
			| 'closed_at'
			| 'created_at'
			| 'custom_fields'
			| 'id'
			| 'job_id'
			| 'open'
			| 'opened_at'
			| 'opening_id'
			| 'sort_order'
			| 'target_start_on'
			| 'updated_at'
		>;
		/** Filter by the timestamp the opening transitioned to `open`. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `opened_at[gte]=2026-01-01T00:00:00Z`). */
		opened_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by the timestamp the opening was closed. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times. Useful for incrementally syncing recently filled or cancelled headcount. */
		closed_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only openings that have this `custom_field_option` id selected on any of their single- or multi-select opening custom fields. */
		custom_field_option_id?: number;
		/** When `true`, return only openings that are still available to be filled; when `false`, only openings that have been closed. Omit to return both. */
		open?: boolean;
		/** Return only openings whose partner-supplied `opening_id` matches exactly. Not unique across the organization — multiple openings may share an `opening_id`. */
		opening_id?: string;
	};
	'openings.update': {
		id: number;
		/** Id of the job (requisition) this opening belongs to. Provided to disambiguate the opening; reassigning an opening to a different job is not supported. */
		job_id?: number;
		/** Partner-supplied external identifier for the opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization. */
		opening_id?: string;
		/** ID of the `close_reason` to record when closing the opening, for example Hire - New Headcount, On Hold, or Requisition Cancelled. Resolve via `GET /v3/close_reasons`. On an open opening, supplying `close_reason_id` without also setting status to closed returns 422; on an already-closed opening,… */
		close_reason_id?: number;
		/** Transition the opening's lifecycle. Pass `closed` to close an open opening (optionally with `close_reason_id`); pass `open` to reopen a closed opening that has not been filled. */
		status?: 'open' | 'closed';
		/** Target start date for the hire that will fill this opening, in ISO 8601 (`YYYY-MM-DD`). */
		target_start_on?: string;
		/** Values to set on the opening's custom fields. Fields you leave out keep their values. Each entry names the field by `custom_field_id` or `name_key` with a `value` matching its `value_type`. `GET /v3/custom_fields?field_type=opening` lists the opening fields and their types. A non-null value for… */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'openings.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			/** Id of the job (requisition) this opening belongs to. Provided to disambiguate the opening; reassigning an opening to a different job is not supported. */
			job_id?: number;
			/** Partner-supplied external identifier for the opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization. */
			opening_id?: string;
			/** ID of the `close_reason` to record when closing the opening, for example Hire - New Headcount, On Hold, or Requisition Cancelled. Resolve via `GET /v3/close_reasons`. On an open opening, supplying `close_reason_id` without also setting status to closed returns 422; on an already-closed opening,… */
			close_reason_id?: number;
			/** Transition the opening's lifecycle. Pass `closed` to close an open opening (optionally with `close_reason_id`); pass `open` to reopen a closed opening that has not been filled. */
			status?: 'open' | 'closed';
			/** Target start date for the hire that will fill this opening, in ISO 8601 (`YYYY-MM-DD`). */
			target_start_on?: string;
			/** Values to set on the opening's custom fields. Fields you leave out keep their values. Each entry names the field by `custom_field_id` or `name_key` with a `value` matching its `value_type`. `GET /v3/custom_fields?field_type=opening` lists the opening fields and their types. A non-null value for… */
			custom_fields?: Array<{
				/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
				name_key?: string;
				/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
				custom_field_id?: number;
				value?:
					| (
							| string
							| boolean
							| number
							| (number | string)
							| GreenhouseJsonValue
							| {
									amount: number;
									currency_code: string;
							  }
							| {
									min_amount: number;
									max_amount: number;
									currency_code: string;
							  }
							| {
									min_value: number;
									max_value: number;
							  }
					  )
					| null;
			}>;
			id: number;
		}>;
	};
	'payInputRanges.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only pay input ranges belonging to these pay input ids, from `GET /v3/pay_inputs`. */
		pay_input_ids?: Array<number>;
		/** Return only pay input ranges on these job post ids. A job post has one range per pay input. */
		job_post_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'currency_type'
			| 'id'
			| 'job_post_id'
			| 'max_cents'
			| 'min_cents'
			| 'pay_input_id'
			| 'updated_at'
		>;
	};
	'payInputs.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only pay inputs whose source custom field id matches one of these values. A pay input's `linked_custom_field` is the custom field configured to feed this pay-input row (exposed as `linked_custom_field_id` on the response). */
		linked_custom_field_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'blurb'
			| 'created_at'
			| 'id'
			| 'linked_custom_field_id'
			| 'locked'
			| 'priority'
			| 'title'
			| 'updated_at'
		>;
	};
	'prospectDetails.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Comma separated list */
		pool_ids?: Array<number>;
		/** Return only prospect details whose current prospect pool stage matches one of these stage ids. Stage ids are unique across pools, so this can be used without also passing `pool_ids`. */
		pool_stage_ids?: Array<number>;
		/** Return only prospect details owned by these Greenhouse user ids. */
		prospect_owner_ids?: Array<number>;
		/** Return only prospect details whose underlying application is being considered for one of these department ids (matches the prospective department, not the application's hiring plan department). */
		department_ids?: Array<number>;
		/** Return only prospect details whose underlying application is being considered for one of these office ids (matches the prospective department's office, not the application's hiring plan office). */
		office_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'created_at'
			| 'department_id'
			| 'id'
			| 'office_id'
			| 'pool_id'
			| 'pool_stage_id'
			| 'prospect_owner_id'
			| 'updated_at'
		>;
	};
	'prospectPoolStages.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		prospect_pool_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'id'
			| 'name'
			| 'prospect_pool_id'
			| 'sort_order'
			| 'updated_at'
		>;
	};
	'prospectPools.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		department_ids?: Array<number>;
		/** Comma separated list */
		office_ids?: Array<number>;
		/** Return only prospect pools restricted to these job (hiring plan) ids. */
		job_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'department_ids'
			| 'description'
			| 'id'
			| 'job_ids'
			| 'name'
			| 'office_ids'
			| 'updated_at'
		>;
		/** Filter by pool status. `true` returns active pools, `false` returns inactive (retained) pools. */
		active?: boolean;
	};
	'referrers.create': {
		/** Display name of the referrer, e.g. an outside referrer who has no Greenhouse account. Matched case-insensitively against the organization's existing outside referrers (those not linked to a user, agency recruiter, or LinkedIn recruiter); when a match exists, that referrer is returned instead of… */
		name: string;
	};
	'referrers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only referrer records made by these Greenhouse user ids. The `user` here is the Greenhouse user who made the referral; the resulting `Referrer` record is a separate entity (with its own id) attributed to that user. */
		user_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'updated_at' | 'user_id'>;
	};
	'rejectionDetails.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Comma separated list */
		rejection_reason_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'created_at'
			| 'id'
			| 'question_custom_fields'
			| 'rejected_at'
			| 'rejected_by_id'
			| 'rejection_note_id'
			| 'rejection_reason_id'
			| 'updated_at'
		>;
		/** Return only rejection details whose `question_custom_fields` include the given custom field option. Use with single-select or multi-select rejection question custom fields to find every rejection tagged with a particular option. */
		custom_field_option_id?: number;
	};
	'rejectionDetails.update': {
		id: number;
		/** Id of the rejection reason to associate with the application, from `GET /v3/rejection_reasons`. Updating this value does not change the application's existing `rejected_at` timestamp. */
		rejection_reason_id?: number;
		/** Answers to rejection questions. Each field you send gets the new value, and fields you leave out keep their values. The API drops an unsaved answer when its field does not apply to the reason's type or the application's stage. A reason of type `NONE_SPECIFIED` clears every answer. */
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (
						| string
						| boolean
						| number
						| (number | string)
						| GreenhouseJsonValue
						| {
								amount: number;
								currency_code: string;
						  }
						| {
								min_amount: number;
								max_amount: number;
								currency_code: string;
						  }
						| {
								min_value: number;
								max_value: number;
						  }
				  )
				| null;
		}>;
	};
	'rejectionReasons.get': {
		id: number;
		fields?: string;
	};
	'rejectionReasons.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'type' | 'updated_at'>;
		/** Include Greenhouse's built-in default rejection reasons alongside the organization's customized list. Defaults to false, in which case only reasons created by the organization are returned. Set to true to also surface the standard set (e.g. `Not a cultural fit`, `Lacking… */
		include_defaults?: boolean;
	};
	'scorecardCandidateAttributes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		scorecard_ids?: Array<number>;
		/** Return only scorecard candidate attributes that rated these job candidate attribute ids. Job candidate attributes are the scoring rubric items registered on a job (the set of attributes scorecards can score against). */
		job_candidate_attribute_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'candidate_attribute_rating'
			| 'created_at'
			| 'id'
			| 'job_candidate_attribute_id'
			| 'note'
			| 'scorecard_id'
			| 'updated_at'
			| 'value'
		>;
	};
	'scorecardQuestionAnswerOptions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only the answer-option join rows that reference these scorecard question option ids (the selectable choices defined on a multi-select question). Use this to find which scorecards picked a given option. */
		scorecard_question_option_ids?: Array<number>;
		/** Return only the answer-option join rows that belong to these scorecard question answer ids (a single interviewer's response to a multi-select question). Each parent answer can map to multiple selected options through this resource. */
		scorecard_question_answer_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'id'
			| 'scorecard_question_answer_id'
			| 'scorecard_question_option_id'
			| 'updated_at'
		>;
	};
	'scorecardQuestionAnswers.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		scorecard_ids?: Array<number>;
		/** Comma separated list */
		scorecard_question_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'answer'
			| 'answer_with_tags'
			| 'boolean_value'
			| 'created_at'
			| 'id'
			| 'scorecard_id'
			| 'scorecard_question_id'
			| 'updated_at'
			| 'value'
		>;
	};
	'scorecardQuestionCandidateAttributes.create': {
		/** Id of the `scorecard_question` to link, from `GET /v3/scorecard_questions`. Instruction lines (`answer_type` is `instruction`) can't be linked. */
		scorecard_question_id: number;
		/** Id of the `job_candidate_attribute` to link the question to, from `GET /v3/job_candidate_attributes`. It must be active and on the scorecard of the question's job. Linking also makes it a focus attribute for the question's interview kit, if it isn't one already. */
		job_candidate_attribute_id: number;
	};
	'scorecardQuestionCandidateAttributes.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		scorecard_question_ids?: Array<number>;
		/** Return only scorecard question candidate attributes that link to these focus candidate attribute ids. Focus candidate attributes are the rubric items selected on an interview kit; this join records which scorecard questions score which focus candidate attributes. */
		focus_candidate_attribute_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'focus_candidate_attribute_id'
			| 'id'
			| 'scorecard_question_id'
			| 'updated_at'
		>;
	};
	'scorecardQuestionCandidateAttributes.update': {
		id: number;
		/** Id of the `job_candidate_attribute` to move the link to, from `GET /v3/job_candidate_attributes`. It must be an active attribute on the scorecard of the question's job. Moving the link makes this attribute a focus attribute for the question's interview kit. */
		job_candidate_attribute_id: number;
	};
	'scorecardQuestionOptions.create': {
		/** Id of the question to add the option to. Its `answer_type` must be `single_select` or `multi_select`. The question can have at most 500 active options. Look up a kit's questions with `GET /v3/scorecard_questions`. */
		scorecard_question_id: number;
		/** Label interviewers see for this option, for example `Strong yes`. Up to 255 characters. Spaces and line breaks at the start and end are removed. It can't be empty, have a line break inside it, or exactly match the name of an active option on the question. The match is case-sensitive, so `Yes`… */
		name: string;
		/** Position of the option among the question's active options, starting at 0. Leave it out to add the option last. Options at or after this position move one place later. A value past the end puts the option last. Each new option renumbers the question's active options 0, 1, 2, and so on. After… */
		sort_order?: number;
	};
	'scorecardQuestionOptions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		scorecard_question_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'created_at'
			| 'id'
			| 'name'
			| 'scorecard_question_id'
			| 'sort_order'
			| 'updated_at'
		>;
		/** Filter by whether the option is still selectable on its parent question. Defaults to returning both active and removed options; set `true` for live options only, `false` for removed only. */
		active?: boolean;
	};
	'scorecardQuestionOptions.update': {
		id: number;
		/** New label interviewers see for this option. Up to 255 characters. Spaces and line breaks at the start and end are removed. It can't be empty, have a line break inside it, or exactly match the name of another active option on the question. The match is case-sensitive, so `Yes` and `yes` can both… */
		name?: string;
		/** Position of the option among the question's active options, starting at 0. Leave it out to keep the option where it is. When set, the option moves to that position, and the options in between shift one place. A value past the end puts the option last. Every change renumbers the question's active… */
		sort_order?: number;
	};
	'scorecardQuestions.create': {
		/** Id of the interview kit to add the item to. Look up a job's kits with `GET /v3/interview_kits`. */
		interview_kit_id: number;
		/** Text of the question, or the body of an instruction line. Basic HTML formatting is allowed. The text is stored exactly as sent. Markup with no visible text, such as `<p></p>`, returns a 422. */
		question: string;
		/** How the interviewer answers. `text` is free-form text. `yes_no` is a yes or no choice. `single_select` and `multi_select` pick from the question's options. Add more options later with `POST /v3/scorecard_question_options`. `instruction` is an instruction line: display-only text with no answer.… */
		answer_type:
			| 'text'
			| 'yes_no'
			| 'single_select'
			| 'multi_select'
			| 'instruction';
		/** Whether interviewers must answer the question before they submit the scorecard. Defaults to `false`. An instruction line can't be required: `true` with `answer_type` `instruction` returns a 422. */
		required?: boolean;
		/** Position of the item among the kit's active items, starting at 0. Questions and instruction lines share one order within a kit. Leave it out to put the item last. When set, the item takes that position, and items at or after it move one place later. A value past the end puts the item last. Every… */
		sort_order?: number;
		/** Answer options for a `single_select` or `multi_select` question, in display order. Required for those answer types. Not allowed for other answer types. */
		scorecard_question_options?: Array<{
			/** Label of the answer option. Leading and trailing whitespace is removed. After that, the name can't be empty, contain a line break, or exactly match another option's name. */
			name: string;
		}>;
	};
	'scorecardQuestions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only scorecard questions attached to these interview kit ids. An interview kit is a stage's interview definition on a job, and its scorecard questions make up the rubric interviewers score against; look up kits for a job via `GET /v3/interview_kits?job_ids=...`. */
		interview_kit_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'active'
			| 'answer_type'
			| 'created_at'
			| 'id'
			| 'interview_kit_id'
			| 'question'
			| 'required'
			| 'sort_order'
			| 'updated_at'
		>;
		/** Filter by whether the question is still in use on its interview kit. Defaults to returning both active and removed questions; set `true` for live questions only, `false` for removed only. */
		active?: boolean;
	};
	'scorecardQuestions.update': {
		id: number;
		/** Text of the question, or the body of an instruction line. Basic HTML formatting is allowed. The text is stored exactly as sent. Markup with no visible text, such as `<p></p>`, returns a 422. */
		question?: string;
		/** How the interviewer answers. This value can't change after creation. A different value returns a 422. The current value is accepted and changes nothing. */
		answer_type?:
			| 'text'
			| 'yes_no'
			| 'single_select'
			| 'multi_select'
			| 'instruction';
		/** Whether interviewers must answer the question before they submit the scorecard. An instruction line can't be required. On an instruction line, `true` returns a 422 and `false` changes nothing. A `single_select` or `multi_select` question needs at least one answer option before it can be required. */
		required?: boolean;
		/** Position of the item among the kit's active items, starting at 0. Questions and instruction lines share one order within a kit. Leave it out to keep the item where it is. When set, the item moves to that position, and the items in between shift one place. A value past the end puts the item last.… */
		sort_order?: number;
	};
	'scorecards.create': {
		/** Id of the interview kit this scorecard is filled out against, from `GET /v3/interview_kits`. Must belong to the same job as the `application_id`. */
		interview_kit_id: number;
		/** Id of the Greenhouse user this scorecard is assigned to (the interviewer being scored against), from `GET /v3/users`. */
		interviewer_id: number;
		/** Timestamp the interview took place, in ISO 8601. Used to compute time-to-submit and to align the scorecard with the interview slot. */
		interviewed_at: string;
		/** Free-text "key takeaways" the interviewer is recording (pros, cons, follow-ups). Plain text; `@`-mentions are accepted and stored alongside the rendered names. */
		notes?: string;
		/** Overall recommendation for the candidate. One of `strong_no` ("Definitely Not"), `no`, `yes`, `strong_yes`, or `no_decision`. Pass `no_decision` to submit the scorecard without picking a recommendation. */
		candidate_rating?:
			| 'strong_no'
			| 'no'
			| 'yes'
			| 'strong_yes'
			| 'no_decision';
		/** Free-text private notes; only users with the "see private notes" permission can read these back. */
		private_notes?: string;
		/** Send `draft` to save an in-progress scorecard. Send `complete`, or leave out `status`, to submit the scorecard and set `submitted_at`. */
		status?: 'draft' | 'complete';
		/** Free-text "note to other interviewers" shared with the rest of the hiring team. */
		public_notes?: string;
		/** Id of the application the scorecard belongs to, from `GET /v3/applications`. The application's job must own the supplied `interview_kit_id`. */
		application_id: number;
		/** Id of the user submitting the scorecard, from `GET /v3/users`. Usually matches `interviewer_id`; set differently when an admin is filing the scorecard on the interviewer's behalf. */
		submitter_id: number;
		/** Answers to the interview kit's scorecard questions, written atomically with the scorecard. Each entry identifies the question by `scorecard_question_id` and supplies a `value` shaped by the question's `answer_type`. Questions omitted here are left unanswered. */
		question_answers?: Array<{
			/** Id of the scorecard question being answered. Must belong to the scorecard's interview kit (`GET /v3/scorecard_questions?interview_kit_ids=...`). Questions with `answer_type: "instruction"` are display-only and rejected. */
			scorecard_question_id: number;
			/** The answer, shaped by the question's `answer_type`: string for `text`, boolean for `yes_no`, option id for `single_select`, array of option ids for `multi_select` (treated as a set — the current selection is replaced; only active options are selectable). Select values are option ids only; option… */
			value: (string | boolean | number | Array<number>) | null;
		}>;
		/** Ratings for the job's candidate attributes, written atomically with the scorecard. Each entry identifies the attribute by `job_candidate_attribute_id`. Attributes omitted here are left unrated. */
		candidate_attributes?: Array<{
			/** Id of the job candidate attribute being rated. Must belong to the application's job (`GET /v3/job_candidate_attributes?job_ids=...`). */
			job_candidate_attribute_id: number;
			/** Rating for this attribute. One of `definitely_not`, `no`, `yes`, `strong_yes`, `mixed`, or `no_decision`. Send `null` to clear; a cleared rating reads back as `no_decision`. Omitting the key leaves the current rating untouched (a note-only update); each entry must include `value` or `note`. */
			value?:
				| 'definitely_not'
				| 'no'
				| 'yes'
				| 'strong_yes'
				| 'mixed'
				| 'no_decision'
				| null;
			/** Free-text note explaining the rating. Send `null` to clear. */
			note?: string | null;
		}>;
	};
	'scorecards.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		interview_kit_ids?: Array<number>;
		/** Comma separated list */
		submitter_ids?: Array<number>;
		/** Comma separated list */
		application_ids?: Array<number>;
		/** Return only scorecards assigned to these interviewer user ids. */
		interviewer_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'application_id'
			| 'candidate_rating'
			| 'created_at'
			| 'id'
			| 'interview_kit_id'
			| 'interviewed_at'
			| 'interviewer_id'
			| 'notes'
			| 'notes_with_tags'
			| 'private_notes'
			| 'private_notes_with_tags'
			| 'public_notes'
			| 'public_notes_with_tags'
			| 'status'
			| 'submitted_at'
			| 'submitter_id'
			| 'updated_at'
		>;
		/** Filter by interview timestamp on the scorecard. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `interviewed_at[gte]=2026-01-01T00:00:00Z&interviewed_at[lte]=2026-02-01T00:00:00Z`). */
		interviewed_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by submission timestamp. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times. Only `complete` scorecards have a `submitted_at`; draft scorecards are excluded by this filter. */
		submitted_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Filter by scorecard lifecycle status. `complete` returns submitted scorecards. `draft` returns autosaved working copies, not scorecards still owed. For outstanding feedback, use `/v3/interviewers` rows with no `scorecard_id` on interviews in `awaiting_feedback` or `received` status. */
		status?: 'draft' | 'complete';
	};
	'scorecards.update': {
		id: number;
		/** Id of the Greenhouse user this scorecard is assigned to (the interviewer being scored against), from `GET /v3/users`. */
		interviewer_id: number;
		/** Timestamp the interview took place, in ISO 8601. */
		interviewed_at: string;
		/** Free-text "key takeaways" (pros, cons, follow-ups). Replaces the existing value wholesale. */
		notes?: string;
		/** Overall recommendation. One of `strong_no` ("Definitely Not"), `no`, `yes`, `strong_yes`, or `no_decision`. */
		candidate_rating?:
			| 'strong_no'
			| 'no'
			| 'yes'
			| 'strong_yes'
			| 'no_decision';
		/** Free-text private notes; only readers with the "see private notes" permission see these. Replaces the existing value wholesale. */
		private_notes?: string;
		/** Send `draft` to keep the scorecard a draft. Send `complete` to submit the scorecard and set `submitted_at`. Leave out `status` to keep the current status of `{id}`. */
		status?: 'draft' | 'complete';
		/** Free-text "note to other interviewers". Replaces the existing value wholesale. */
		public_notes?: string;
		/** Id of the user submitting (or last editing) the scorecard, from `GET /v3/users`. Usually matches `interviewer_id`. It is recorded on this scorecard and must be an active user you can read who has no other draft for this interview kit and application, or the request returns 422. */
		submitter_id: number;
		/** Answers to merge into the draft, matched to existing answer rows by `scorecard_question_id`. Entries present are updated; entries omitted are untouched; `value: null` clears an answer. Matching is against the kit's active questions — an answer whose question has since been deactivated can only… */
		question_answers?: Array<{
			/** Id of the scorecard question being answered. Must belong to the scorecard's interview kit (`GET /v3/scorecard_questions?interview_kit_ids=...`). Questions with `answer_type: "instruction"` are display-only and rejected. */
			scorecard_question_id: number;
			/** The answer, shaped by the question's `answer_type`: string for `text`, boolean for `yes_no`, option id for `single_select`, array of option ids for `multi_select` (treated as a set — the current selection is replaced; only active options are selectable). Select values are option ids only; option… */
			value: (string | boolean | number | Array<number>) | null;
		}>;
		/** Attribute ratings to merge into the draft, matched to existing rows by `job_candidate_attribute_id`. Entries present are updated; entries omitted are untouched; `value: null` clears a rating. */
		candidate_attributes?: Array<{
			/** Id of the job candidate attribute being rated. Must belong to the application's job (`GET /v3/job_candidate_attributes?job_ids=...`). */
			job_candidate_attribute_id: number;
			/** Rating for this attribute. One of `definitely_not`, `no`, `yes`, `strong_yes`, `mixed`, or `no_decision`. Send `null` to clear; a cleared rating reads back as `no_decision`. Omitting the key leaves the current rating untouched (a note-only update); each entry must include `value` or `note`. */
			value?:
				| 'definitely_not'
				| 'no'
				| 'yes'
				| 'strong_yes'
				| 'mixed'
				| 'no_decision'
				| null;
			/** Free-text note explaining the rating. Send `null` to clear. */
			note?: string | null;
		}>;
	};
	'sources.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'type' | 'updated_at'>;
	};
	'trackingLinks.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only tracking links attached to these job (hiring plan) ids. A tracking link points at the careers page or a specific job post for these jobs. */
		job_ids?: Array<number>;
		/** Comma separated list */
		source_ids?: Array<number>;
		/** Return only tracking links attributed to these referrer ids. A referrer is the Greenhouse `Referrer` record (see `GET /v3/referrers`) — not a user id. Look up the referrer id for a user via that endpoint first. */
		referrer_ids?: Array<number>;
		/** Comma separated list */
		job_board_ids?: Array<number>;
		/** Comma separated list */
		job_post_ids?: Array<number>;
		/** Return only tracking links generated for these `related_post` ids — the external post the link was distributed on (e.g. a tweet, LinkedIn post, or `ProgrammaticSourcing::AppcastJobAd`). Pair with `related_post_type` to disambiguate, since `related_post` is polymorphic. */
		related_post_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'id'
			| 'job_board_id'
			| 'job_id'
			| 'job_post_id'
			| 'referrer_id'
			| 'related_post_id'
			| 'related_post_type'
			| 'source_id'
			| 'token'
			| 'updated_at'
		>;
		/** Return the tracking link with this exact short-URL token (the `gh_src` value). Useful for resolving an incoming application's `gh_src` back to the link that generated it. */
		token?: string;
		/** Filter by the polymorphic `related_post` class name (e.g. `Application`, `ProgrammaticSourcing::AppcastJobAd`). Combine with `related_post_ids` to narrow to a specific record of that type. */
		related_post_type?: string;
	};
	'userEmails.create': {
		/** Id of the user to attach this email to, from `GET /v3/users`. */
		user_id: number;
		/** Email address to add to the user. No other Greenhouse user can have the same address, even with different capitalization. */
		email: string;
		/** When `true`, sends a verification email for the address. If the user already has this address unverified, `true` resends the verification email and `false` returns a conflict. If the user has already verified this address, `true` returns a conflict. */
		send_verification?: boolean;
	};
	'userEmails.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list */
		user_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'created_at'
			| 'email'
			| 'id'
			| 'updated_at'
			| 'user_id'
			| 'verification_token_sent_at'
			| 'verified'
		>;
		/** Return only user emails matching one of these addresses. Comma separated, case-insensitive exact match; useful for resolving a list of candidate-attributed emails back to Greenhouse users. */
		email?: Array<string>;
		/** Return only verified (`true`) or unverified (`false`) user emails. Omit to include both. */
		verified?: boolean;
		/** Filter by when the verification email was last sent. Pass any combination of `gte`, `lte`, `gt`, `lt` as ISO-8601 date-times (e.g. `verification_token_sent_at[gte]=2026-01-01T00:00:00Z`). Only matches rows that have an outstanding verification. */
		verification_token_sent_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
	};
	'userJobPermissions.create': {
		/** Id of the job to grant access to, from `GET /v3/jobs`. Must reference a job in the caller's organization. */
		job_id: number;
		/** Id of the user who should receive the role on this job, from `GET /v3/users`. Must reference a user in the caller's organization. If the user is a site admin, the request returns `204 No Content` and creates no permission. Site admins already have access to every non-confidential job. */
		user_id: number;
		/** Id of the `job_admin` role to grant on this job, from `GET /v3/user_roles`. The API refuses `site_admin` roles. */
		role_id: number;
	};
	'userJobPermissions.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			/** Id of the job to grant access to, from `GET /v3/jobs`. Must reference a job in the caller's organization. */
			job_id: number;
			/** Id of the user who should receive the role on this job, from `GET /v3/users`. Must reference a user in the caller's organization. If the user is a site admin, the request returns `204 No Content` and creates no permission. Site admins already have access to every non-confidential job. */
			user_id: number;
			/** Id of the `job_admin` role to grant on this job, from `GET /v3/user_roles`. The API refuses `site_admin` roles. */
			role_id: number;
		}>;
	};
	'userJobPermissions.delete': {
		id: string;
	};
	'userJobPermissions.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only user job permission rows for these job (hiring plan) ids. */
		job_ids?: Array<number>;
		/** Return only user job permission rows for these Greenhouse user ids (the users being granted job-specific permissions). */
		user_ids?: Array<number>;
		/** Return only user job permission rows for these permission role ids (e.g., admin, recruiter, hiring manager). */
		role_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'automated'
			| 'created_at'
			| 'id'
			| 'job_id'
			| 'role_id'
			| 'updated_at'
			| 'user_id'
		>;
	};
	'userRoles.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Comma separated list of fields to return */
		fields?: Array<'created_at' | 'id' | 'name' | 'role_type' | 'updated_at'>;
	};
	'users.activate': {
		id: number;
	};
	'users.activateBulk': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records the bulk member action should run against (for example user ids for bulk `activate`, `deactivate`, or `revoke_permissions`). */
		data: Array<GreenhouseJsonValue>;
	};
	'users.create': {
		/** If `true`, Greenhouse sends the new user an invitation email so they can set a password and sign in. Defaults to `false` — useful when an HRIS sync provisions accounts ahead of the user's actual hire date. */
		send_email_invite?: boolean;
		first_name: string;
		last_name: string;
		/** Primary email address for the new user. Sign-in identifier and the address Greenhouse uses for invitation and notification mail. Must be unique within the organization. */
		primary_email: string;
		/** Free-form job title to set on the user's Greenhouse profile (e.g. `Senior Recruiter`). */
		job_title?: string;
		/** Partner-supplied external employee identifier — typically the user's HRIS or payroll id. Recommended for HRIS-driven user sync so the user can be looked up later via `employee_ids`. */
		employee_id?: string;
		/** Greenhouse office ids to pin the user to. Used for future job permission scoping. Mutually exclusive with `external_office_ids`. From `GET /v3/offices`. */
		office_ids?: Array<number>;
		/** External office identifiers (the offices' `external_id`) to pin the user to. Use this when the partner only has external office identifiers. Mutually exclusive with `office_ids`. */
		external_office_ids?: Array<string>;
		/** Greenhouse department ids to pin the user to. Used for future job permission scoping. Mutually exclusive with `external_department_ids`. From `GET /v3/departments`. */
		department_ids?: Array<number>;
		/** External department identifiers (the departments' `external_id`) to pin the user to. Use this when the partner only has external department identifiers. Mutually exclusive with `department_ids`. */
		external_department_ids?: Array<string>;
		/** Ids of interviewer tags to apply to the user, marking them as qualified for those skill or panel groupings. From `GET /v3/interviewer_tags`. */
		interviewer_tag_ids?: Array<number>;
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (boolean | number | (number | string) | GreenhouseJsonValue)
				| null;
		}>;
	};
	'users.createMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource create payloads to process. Each item must match the schema of the matching non-bulk POST endpoint. */
		data: Array<{
			/** If `true`, Greenhouse sends the new user an invitation email so they can set a password and sign in. Defaults to `false` — useful when an HRIS sync provisions accounts ahead of the user's actual hire date. */
			send_email_invite?: boolean;
			first_name: string;
			last_name: string;
			/** Primary email address for the new user. Sign-in identifier and the address Greenhouse uses for invitation and notification mail. Must be unique within the organization. */
			primary_email: string;
			/** Free-form job title to set on the user's Greenhouse profile (e.g. `Senior Recruiter`). */
			job_title?: string;
			/** Partner-supplied external employee identifier — typically the user's HRIS or payroll id. Recommended for HRIS-driven user sync so the user can be looked up later via `employee_ids`. */
			employee_id?: string;
			/** Greenhouse office ids to pin the user to. Used for future job permission scoping. Mutually exclusive with `external_office_ids`. From `GET /v3/offices`. */
			office_ids?: Array<number>;
			/** External office identifiers (the offices' `external_id`) to pin the user to. Use this when the partner only has external office identifiers. Mutually exclusive with `office_ids`. */
			external_office_ids?: Array<string>;
			/** Greenhouse department ids to pin the user to. Used for future job permission scoping. Mutually exclusive with `external_department_ids`. From `GET /v3/departments`. */
			department_ids?: Array<number>;
			/** External department identifiers (the departments' `external_id`) to pin the user to. Use this when the partner only has external department identifiers. Mutually exclusive with `department_ids`. */
			external_department_ids?: Array<string>;
			/** Ids of interviewer tags to apply to the user, marking them as qualified for those skill or panel groupings. From `GET /v3/interviewer_tags`. */
			interviewer_tag_ids?: Array<number>;
			custom_fields?: Array<{
				/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
				name_key?: string;
				/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
				custom_field_id?: number;
				value?:
					| (boolean | number | (number | string) | GreenhouseJsonValue)
					| null;
			}>;
		}>;
	};
	'users.deactivate': {
		id: number;
	};
	'users.deactivateBulk': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records the bulk member action should run against (for example user ids for bulk `activate`, `deactivate`, or `revoke_permissions`). */
		data: Array<GreenhouseJsonValue>;
	};
	'users.list': {
		/** Cursor link for pagination from previous page response header. Do not use any other parameters when using this. */
		cursor?: string;
		/** Number of results per page */
		per_page?: number;
		/** Comma separated list */
		ids?: Array<number>;
		created_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		updated_at?: {
			gte?: string;
			lte?: string;
			gt?: string;
			lt?: string;
		};
		/** Return only users belonging to one of these recruiting `Agency` ids. Greenhouse stores agencies as separate records from users — fetch ids via `GET /v3/agencies`. Users without an agency association will not match. */
		agency_ids?: Array<number>;
		/** Comma separated list */
		office_ids?: Array<number>;
		/** Comma separated list */
		department_ids?: Array<number>;
		/** Return only users who are linked to one of these candidate ids via a person link (used when a candidate also exists as a Greenhouse user, e.g. an ex-employee re-entering the funnel). Look up the candidate id via `GET /v3/candidates`. */
		linked_candidate_ids?: Array<number>;
		/** Return only users who have one of these interviewer `Tag` ids assigned. Interviewer tags are used to group users into interview panels — resolve ids via the tags endpoint. */
		interviewer_tag_ids?: Array<number>;
		/** Comma separated list of fields to return */
		fields?: Array<
			| 'agency_id'
			| 'created_at'
			| 'custom_fields'
			| 'deactivated'
			| 'department_ids'
			| 'emails'
			| 'employee_id'
			| 'external_department_ids'
			| 'external_office_ids'
			| 'first_name'
			| 'id'
			| 'interviewer_tags'
			| 'job_title'
			| 'last_name'
			| 'linked_candidate_ids'
			| 'name'
			| 'office_ids'
			| 'primary_email'
			| 'site_admin'
			| 'updated_at'
		>;
		/** Return only users whose `employee_id` is in this list. Useful for HRIS-driven sync where the partner only has external employee identifiers. */
		employee_ids?: Array<string>;
		/** Return only users whose user-attribute custom field value selects this `custom_field_option` id. */
		custom_field_option_id?: number;
		/** Filter by activation state. `true` returns only deactivated users; `false` returns only active users; omit to return both. */
		deactivated?: boolean;
		/** Return only the user whose `primary_email` matches this address (exact match). */
		primary_email?: string;
		/** Return only users assigned to the office whose `external_id` matches this value. Use this when the partner only has external office identifiers; prefer `office_id` (via the parent filter) when the Greenhouse id is already known. */
		external_office_id?: string;
		/** Return only users assigned to the department whose `external_id` matches this value. Use this when the partner only has external department identifiers; prefer `department_id` (via the parent filter) when the Greenhouse id is already known. */
		external_department_id?: string;
		/** If `true`, include integration/service-account users (used by Harvest integrations and ISUs) in the result set. Defaults to `false`, which omits them. */
		show_service_accounts?: boolean;
	};
	'users.revokePermissions': {
		id: number;
	};
	'users.revokePermissionsBulk': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of integer ids identifying the records the bulk member action should run against (for example user ids for bulk `activate`, `deactivate`, or `revoke_permissions`). */
		data: Array<GreenhouseJsonValue>;
	};
	'users.update': {
		id: number;
		first_name?: string;
		last_name?: string;
		/** New primary email. It must already be a verified address on the user. Add an address with `POST /v3/user_emails`. */
		primary_email?: string;
		/** New job title for the user's Greenhouse profile. */
		job_title?: string;
		/** Partner-supplied external employee identifier (typically the user's HRIS or payroll id) to set on the user. */
		employee_id?: string;
		/** Greenhouse office ids to pin the user to. Replaces the user's current office assignments. Mutually exclusive with `external_office_ids`. From `GET /v3/offices`. */
		office_ids?: Array<number>;
		/** External office identifiers (the offices' `external_id`) to pin the user to. Replaces the user's current office assignments. Mutually exclusive with `office_ids`. */
		external_office_ids?: Array<string>;
		/** Greenhouse department ids to pin the user to. Replaces the user's current department assignments. Mutually exclusive with `external_department_ids`. From `GET /v3/departments`. */
		department_ids?: Array<number>;
		/** External department identifiers (the departments' `external_id`) to pin the user to. Replaces the user's current department assignments. Mutually exclusive with `department_ids`. */
		external_department_ids?: Array<string>;
		/** Ids of interviewer tags to apply to the user, from `GET /v3/interviewer_tags`. Replaces the user's current set of interviewer tags. */
		interviewer_tag_ids?: Array<number>;
		custom_fields?: Array<{
			/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
			name_key?: string;
			/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
			custom_field_id?: number;
			value?:
				| (boolean | number | (number | string) | GreenhouseJsonValue)
				| null;
		}>;
	};
	'users.updateMany': {
		/** Optional HTTPS URL Greenhouse will POST to when every row in `data` has finished. Omit to poll `GET /v3/bulk_requests/{bulk_action_uuid}` instead. */
		callback_url?: string;
		/** Array of single-resource update payloads to process. Each item must include the integer `id` of the record to update and otherwise match the schema of the matching non-bulk PATCH endpoint; rows are validated and executed independently. */
		data: Array<{
			first_name?: string;
			last_name?: string;
			/** New primary email. It must already be a verified address on the user. Add an address with `POST /v3/user_emails`. */
			primary_email?: string;
			/** New job title for the user's Greenhouse profile. */
			job_title?: string;
			/** Partner-supplied external employee identifier (typically the user's HRIS or payroll id) to set on the user. */
			employee_id?: string;
			/** Greenhouse office ids to pin the user to. Replaces the user's current office assignments. Mutually exclusive with `external_office_ids`. From `GET /v3/offices`. */
			office_ids?: Array<number>;
			/** External office identifiers (the offices' `external_id`) to pin the user to. Replaces the user's current office assignments. Mutually exclusive with `office_ids`. */
			external_office_ids?: Array<string>;
			/** Greenhouse department ids to pin the user to. Replaces the user's current department assignments. Mutually exclusive with `external_department_ids`. From `GET /v3/departments`. */
			department_ids?: Array<number>;
			/** External department identifiers (the departments' `external_id`) to pin the user to. Replaces the user's current department assignments. Mutually exclusive with `department_ids`. */
			external_department_ids?: Array<string>;
			/** Ids of interviewer tags to apply to the user, from `GET /v3/interviewer_tags`. Replaces the user's current set of interviewer tags. */
			interviewer_tag_ids?: Array<number>;
			custom_fields?: Array<{
				/** Required if custom_field_id is not provided. Exactly one of name_key or custom_field_id must be specified. */
				name_key?: string;
				/** Required if name_key is not provided. Exactly one of name_key or custom_field_id must be specified. From `GET /v3/custom_fields`. */
				custom_field_id?: number;
				value?:
					| (boolean | number | (number | string) | GreenhouseJsonValue)
					| null;
			}>;
			id: number;
		}>;
	};
};

export type GreenhouseOperationOutputs = {
	'aiOptOutStatuses.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this decision applies to. Opt-out is recorded per job, not per candidate — a candidate who opts out of one job is unaffected on every other job. */
			job_id?: number | null;
			/** Ids of the candidates this decision currently applies to. Almost always exactly one. A decision is recorded against an email address rather than a candidate, so it lists more than one id when several candidate records share that email address and each has an application on this job. */
			candidate_ids?: Array<number> | null;
			/** `true` when the candidate has opted out of AI-assisted review for this job; `false` when they previously opted out and have since confirmed opting back in. Candidates who have never made a decision have no record here at all — absence is not the same as `false`. */
			opted_out?: boolean | null;
			/** The AI feature this decision covers. Currently always `talent_matching`. New values may be added, so filter on this field rather than assuming every record refers to Talent Matching. */
			feature?: string | null;
			/** Timestamp the candidate confirmed this decision by email, in ISO 8601. Only confirmed decisions appear in this list — an unverified submission is not yet in effect. Where a candidate has confirmed more than once for a job, only the most recent decision is returned. */
			confirmed_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applicationStages.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the application this stage entry belongs to. */
			application_id?: number | null;
			/** Id of the interview stage on the application's job that this row tracks, from `/v3/job_interview_stages`. */
			job_interview_stage_id?: number | null;
			/** When the application last entered this stage. `null` if the application never entered it. A job transfer copies these dates to stages with the same name on the new job. */
			entered_at?: string | null;
			/** When the application last left this stage or was rejected in it. `null` while the application is still in the stage, or if it never entered it. */
			exited_at?: string | null;
			/** Calendar days from `entered_at` to `exited_at`. If the application has not left the stage, the count runs to today. The value is `0` if the application never entered the stage. */
			days_in_stage?: number | null;
			/** `true` for the application's current interview stage. `false` for every other stage, whether or not the application reached it. */
			current?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applications.convertToCandidate': {
		id?: number | null;
		created_at?: string | null;
		/** Timestamp the application was last updated, in ISO 8601. Changes to candidate-level data (name, title, company, or last activity) also update it, so activity on one application usually moves this on all of the candidate's applications. */
		updated_at?: string | null;
		/** Id of the note created when the candidate was submitted by an agency, or `null` if the application did not come through an agency. */
		agency_note_id?: number | null;
		/** Id of the candidate (person) this application belongs to. */
		candidate_id?: number | null;
		/** Id of the user assigned as coordinator on the application's job, or `null` when unassigned. */
		coordinator_id?: number | null;
		/** Id of the job this application is on. `null` for jobless prospect applications. */
		job_id?: number | null;
		/** Id of the job post the candidate applied through, or `null` if the application was created internally rather than from a posted role. */
		job_post_id?: number | null;
		/** Id of the user assigned as recruiter on the application's job, or `null` when unassigned. */
		recruiter_id?: number | null;
		/** Id of the referrer who credited this application, or `null` if there was no referral. References a referrer, not a Greenhouse user. */
		referrer_id?: number | null;
		/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason, or has not been rejected. */
		rejection_reason_id?: number | null;
		/** Id of the source the application is attributed to (e.g. a job board, an event, an employee referral source). `null` if no source is set. */
		source_id?: number | null;
		/** Id of the interview stage the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
		stage_id?: number | null;
		/** Id of the job interview stage definition (see `GET /v3/job_interview_stages`) the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
		job_interview_stage_id?: number | null;
		/** Display name of the candidate's current interview stage on this application. */
		stage_name?: string | null;
		/** Lifecycle status of the application. `in_process` for active candidates, `rejected` for rejected applications, `hired` once an offer is closed and the hire endpoint has fired, and `converted` for prospect applications that have been promoted to a candidate application via `convert_to_candidate`. */
		status?: string | null;
		/** `true` when the application is waiting on a hiring-team decision (scorecard completion, advance/reject, etc.) in its current stage. */
		needs_decision?: boolean | null;
		/** `true` for prospect applications (sourced candidates not yet attached to a single job), `false` for candidate applications on a specific job. */
		prospect?: boolean | null;
		/** Timestamp the application was rejected, in ISO 8601. `null` for applications that have not been rejected. */
		rejected_at?: string | null;
		/** Timestamp of recent activity for this application's candidate, in ISO 8601. Most activity (notes, emails, stage changes, etc.) on any of the candidate's applications updates this value on all of them, so it usually matches the candidate's `last_activity_at` rather than reflecting this… */
		last_activity_at?: string | null;
		/** Free-form location string captured on the application (typically from the job post's location question). */
		location_address?: string | null;
		/** Free-text answers the candidate provided on the job post application form. Each entry pairs the question text with the candidate's answer. */
		answers?: Array<{
			/** Application-form question the candidate answered. */
			question?: string | null;
			/** Candidate's free-text answer to the question. */
			answer?: string | null;
		}> | null;
		/** For prospect applications, the ids of jobs the prospect is being considered for. Empty for non-prospect applications and for jobless prospects. */
		prospective_job_ids?: Array<number> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'applications.create': {
		id?: number | null;
		created_at?: string | null;
		/** Timestamp the application was last updated, in ISO 8601. Changes to candidate-level data (name, title, company, or last activity) also update it, so activity on one application usually moves this on all of the candidate's applications. */
		updated_at?: string | null;
		/** Id of the note created when the candidate was submitted by an agency, or `null` if the application did not come through an agency. */
		agency_note_id?: number | null;
		/** Id of the candidate (person) this application belongs to. */
		candidate_id?: number | null;
		/** Id of the user assigned as coordinator on the application's job, or `null` when unassigned. */
		coordinator_id?: number | null;
		/** Id of the job this application is on. `null` for jobless prospect applications. */
		job_id?: number | null;
		/** Id of the job post the candidate applied through, or `null` if the application was created internally rather than from a posted role. */
		job_post_id?: number | null;
		/** Id of the user assigned as recruiter on the application's job, or `null` when unassigned. */
		recruiter_id?: number | null;
		/** Id of the referrer who credited this application, or `null` if there was no referral. References a referrer, not a Greenhouse user. */
		referrer_id?: number | null;
		/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason, or has not been rejected. */
		rejection_reason_id?: number | null;
		/** Id of the source the application is attributed to (e.g. a job board, an event, an employee referral source). `null` if no source is set. */
		source_id?: number | null;
		/** Id of the interview stage the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
		stage_id?: number | null;
		/** Id of the job interview stage definition (see `GET /v3/job_interview_stages`) the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
		job_interview_stage_id?: number | null;
		/** Display name of the candidate's current interview stage on this application. */
		stage_name?: string | null;
		/** Lifecycle status of the application. `in_process` for active candidates, `rejected` for rejected applications, `hired` once an offer is closed and the hire endpoint has fired, and `converted` for prospect applications that have been promoted to a candidate application via `convert_to_candidate`. */
		status?: string | null;
		/** `true` when the application is waiting on a hiring-team decision (scorecard completion, advance/reject, etc.) in its current stage. */
		needs_decision?: boolean | null;
		/** `true` for prospect applications (sourced candidates not yet attached to a single job), `false` for candidate applications on a specific job. */
		prospect?: boolean | null;
		/** Timestamp the application was rejected, in ISO 8601. `null` for applications that have not been rejected. */
		rejected_at?: string | null;
		/** Timestamp of recent activity for this application's candidate, in ISO 8601. Most activity (notes, emails, stage changes, etc.) on any of the candidate's applications updates this value on all of them, so it usually matches the candidate's `last_activity_at` rather than reflecting this… */
		last_activity_at?: string | null;
		/** Free-form location string captured on the application (typically from the job post's location question). */
		location_address?: string | null;
		/** Free-text answers the candidate provided on the job post application form. Each entry pairs the question text with the candidate's answer. */
		answers?: Array<{
			/** Application-form question the candidate answered. */
			question?: string | null;
			/** Candidate's free-text answer to the question. */
			answer?: string | null;
		}> | null;
		/** For prospect applications, the ids of jobs the prospect is being considered for. Empty for non-prospect applications and for jobless prospects. */
		prospective_job_ids?: Array<number> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'applications.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'applications.hire': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'applications.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			/** Timestamp the application was last updated, in ISO 8601. Changes to candidate-level data (name, title, company, or last activity) also update it, so activity on one application usually moves this on all of the candidate's applications. */
			updated_at?: string | null;
			/** Id of the note created when the candidate was submitted by an agency, or `null` if the application did not come through an agency. */
			agency_note_id?: number | null;
			/** Id of the candidate (person) this application belongs to. */
			candidate_id?: number | null;
			/** Id of the user assigned as coordinator on the application's job, or `null` when unassigned. */
			coordinator_id?: number | null;
			/** Id of the job this application is on. `null` for jobless prospect applications. */
			job_id?: number | null;
			/** Id of the job post the candidate applied through, or `null` if the application was created internally rather than from a posted role. */
			job_post_id?: number | null;
			/** Id of the user assigned as recruiter on the application's job, or `null` when unassigned. */
			recruiter_id?: number | null;
			/** Id of the referrer who credited this application, or `null` if there was no referral. References a referrer, not a Greenhouse user. */
			referrer_id?: number | null;
			/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason, or has not been rejected. */
			rejection_reason_id?: number | null;
			/** Id of the source the application is attributed to (e.g. a job board, an event, an employee referral source). `null` if no source is set. */
			source_id?: number | null;
			/** Id of the interview stage the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
			stage_id?: number | null;
			/** Id of the job interview stage definition (see `GET /v3/job_interview_stages`) the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
			job_interview_stage_id?: number | null;
			/** Display name of the candidate's current interview stage on this application. */
			stage_name?: string | null;
			/** Lifecycle status of the application. `in_process` for active candidates, `rejected` for rejected applications, `hired` once an offer is closed and the hire endpoint has fired, and `converted` for prospect applications that have been promoted to a candidate application via `convert_to_candidate`. */
			status?: string | null;
			/** `true` when the application is waiting on a hiring-team decision (scorecard completion, advance/reject, etc.) in its current stage. */
			needs_decision?: boolean | null;
			/** `true` for prospect applications (sourced candidates not yet attached to a single job), `false` for candidate applications on a specific job. */
			prospect?: boolean | null;
			/** Timestamp the application was rejected, in ISO 8601. `null` for applications that have not been rejected. */
			rejected_at?: string | null;
			/** Timestamp of recent activity for this application's candidate, in ISO 8601. Most activity (notes, emails, stage changes, etc.) on any of the candidate's applications updates this value on all of them, so it usually matches the candidate's `last_activity_at` rather than reflecting this… */
			last_activity_at?: string | null;
			/** Free-form location string captured on the application (typically from the job post's location question). */
			location_address?: string | null;
			/** Free-text answers the candidate provided on the job post application form. Each entry pairs the question text with the candidate's answer. */
			answers?: Array<{
				/** Application-form question the candidate answered. */
				question?: string | null;
				/** Candidate's free-text answer to the question. */
				answer?: string | null;
			}> | null;
			/** For prospect applications, the ids of jobs the prospect is being considered for. Empty for non-prospect applications and for jobless prospects. */
			prospective_job_ids?: Array<number> | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applications.move': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'applications.moveBulk': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'applications.reject': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'applications.search': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			/** Timestamp the application was last updated, in ISO 8601. Changes to candidate-level data (name, title, company, or last activity) also update it, so activity on one application usually moves this on all of the candidate's applications. */
			updated_at?: string | null;
			/** Id of the note created when the candidate was submitted by an agency, or `null` if the application did not come through an agency. */
			agency_note_id?: number | null;
			/** Id of the candidate (person) this application belongs to. */
			candidate_id?: number | null;
			/** Id of the user assigned as coordinator on the application's job, or `null` when unassigned. */
			coordinator_id?: number | null;
			/** Id of the job this application is on. `null` for jobless prospect applications. */
			job_id?: number | null;
			/** Id of the job post the candidate applied through, or `null` if the application was created internally rather than from a posted role. */
			job_post_id?: number | null;
			/** Id of the user assigned as recruiter on the application's job, or `null` when unassigned. */
			recruiter_id?: number | null;
			/** Id of the referrer who credited this application, or `null` if there was no referral. References a referrer, not a Greenhouse user. */
			referrer_id?: number | null;
			/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason, or has not been rejected. */
			rejection_reason_id?: number | null;
			/** Id of the source the application is attributed to (e.g. a job board, an event, an employee referral source). `null` if no source is set. */
			source_id?: number | null;
			/** Id of the interview stage the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
			stage_id?: number | null;
			/** Id of the job interview stage definition (see `GET /v3/job_interview_stages`) the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
			job_interview_stage_id?: number | null;
			/** Display name of the candidate's current interview stage on this application. */
			stage_name?: string | null;
			/** Lifecycle status of the application. `in_process` for active candidates, `rejected` for rejected applications, `hired` once an offer is closed and the hire endpoint has fired, and `converted` for prospect applications that have been promoted to a candidate application via `convert_to_candidate`. */
			status?: string | null;
			/** `true` when the application is waiting on a hiring-team decision (scorecard completion, advance/reject, etc.) in its current stage. */
			needs_decision?: boolean | null;
			/** `true` for prospect applications (sourced candidates not yet attached to a single job), `false` for candidate applications on a specific job. */
			prospect?: boolean | null;
			/** Timestamp the application was rejected, in ISO 8601. `null` for applications that have not been rejected. */
			rejected_at?: string | null;
			/** Timestamp of recent activity for this application's candidate, in ISO 8601. Most activity (notes, emails, stage changes, etc.) on any of the candidate's applications updates this value on all of them, so it usually matches the candidate's `last_activity_at` rather than reflecting this… */
			last_activity_at?: string | null;
			/** Free-form location string captured on the application (typically from the job post's location question). */
			location_address?: string | null;
			/** Free-text answers the candidate provided on the job post application form. Each entry pairs the question text with the candidate's answer. */
			answers?: Array<{
				/** Application-form question the candidate answered. */
				question?: string | null;
				/** Candidate's free-text answer to the question. */
				answer?: string | null;
			}> | null;
			/** For prospect applications, the ids of jobs the prospect is being considered for. Empty for non-prospect applications and for jobless prospects. */
			prospective_job_ids?: Array<number> | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applications.unreject': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'applications.update': {
		id?: number | null;
		created_at?: string | null;
		/** Timestamp the application was last updated, in ISO 8601. Changes to candidate-level data (name, title, company, or last activity) also update it, so activity on one application usually moves this on all of the candidate's applications. */
		updated_at?: string | null;
		/** Id of the note created when the candidate was submitted by an agency, or `null` if the application did not come through an agency. */
		agency_note_id?: number | null;
		/** Id of the candidate (person) this application belongs to. */
		candidate_id?: number | null;
		/** Id of the user assigned as coordinator on the application's job, or `null` when unassigned. */
		coordinator_id?: number | null;
		/** Id of the job this application is on. `null` for jobless prospect applications. */
		job_id?: number | null;
		/** Id of the job post the candidate applied through, or `null` if the application was created internally rather than from a posted role. */
		job_post_id?: number | null;
		/** Id of the user assigned as recruiter on the application's job, or `null` when unassigned. */
		recruiter_id?: number | null;
		/** Id of the referrer who credited this application, or `null` if there was no referral. References a referrer, not a Greenhouse user. */
		referrer_id?: number | null;
		/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason, or has not been rejected. */
		rejection_reason_id?: number | null;
		/** Id of the source the application is attributed to (e.g. a job board, an event, an employee referral source). `null` if no source is set. */
		source_id?: number | null;
		/** Id of the interview stage the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
		stage_id?: number | null;
		/** Id of the job interview stage definition (see `GET /v3/job_interview_stages`) the candidate is currently in for this application. `null` for prospect applications and applications in a terminal state. */
		job_interview_stage_id?: number | null;
		/** Display name of the candidate's current interview stage on this application. */
		stage_name?: string | null;
		/** Lifecycle status of the application. `in_process` for active candidates, `rejected` for rejected applications, `hired` once an offer is closed and the hire endpoint has fired, and `converted` for prospect applications that have been promoted to a candidate application via `convert_to_candidate`. */
		status?: string | null;
		/** `true` when the application is waiting on a hiring-team decision (scorecard completion, advance/reject, etc.) in its current stage. */
		needs_decision?: boolean | null;
		/** `true` for prospect applications (sourced candidates not yet attached to a single job), `false` for candidate applications on a specific job. */
		prospect?: boolean | null;
		/** Timestamp the application was rejected, in ISO 8601. `null` for applications that have not been rejected. */
		rejected_at?: string | null;
		/** Timestamp of recent activity for this application's candidate, in ISO 8601. Most activity (notes, emails, stage changes, etc.) on any of the candidate's applications updates this value on all of them, so it usually matches the candidate's `last_activity_at` rather than reflecting this… */
		last_activity_at?: string | null;
		/** Free-form location string captured on the application (typically from the job post's location question). */
		location_address?: string | null;
		/** Free-text answers the candidate provided on the job post application form. Each entry pairs the question text with the candidate's answer. */
		answers?: Array<{
			/** Application-form question the candidate answered. */
			question?: string | null;
			/** Candidate's free-text answer to the question. */
			answer?: string | null;
		}> | null;
		/** For prospect applications, the ids of jobs the prospect is being considered for. Empty for non-prospect applications and for jobless prospects. */
		prospective_job_ids?: Array<number> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'appliedCandidateTags.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the tag in your organization's candidate-tag dictionary. References a `/v3/candidate_tags` row. */
		candidate_tag_id?: number | null;
		/** Id of the candidate (person) the tag is applied to. */
		candidate_id?: number | null;
	};
	'appliedCandidateTags.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'appliedCandidateTags.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the tag in your organization's candidate-tag dictionary. References a `/v3/candidate_tags` row. */
			candidate_tag_id?: number | null;
			/** Id of the candidate (person) the tag is applied to. */
			candidate_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'approvalFlows.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job (hiring plan) this approval flow belongs to. References a `/v3/jobs` row. */
		job_id?: number | null;
		/** Id of the specific offer this approval flow gates. Set only for `offer_candidate` flows attached to a real offer; null on the `open_job` and `offer_job` flows (which gate the job itself), and null on the `offer_candidate` prototype flow that lives on the job before any offer is created. */
		offer_id?: number | null;
		/** What this flow approves. `open_job` gates opening the job for recruiting, `offer_job` gates allowing offers to be created on the job, and `offer_candidate` gates extending an individual offer to a candidate (one flow per offer, plus a prototype on the job). */
		approval_type?: string | null;
		/** When `true`, approver groups resolve one at a time in `sort_order` — only after the current group resolves as approved are the next group's approvers asked. When `false`, all groups are activated in parallel as soon as the flow is started. */
		sequential?: boolean | null;
		/** Monotonically increasing revision counter for this approval flow. Job approval flows increment when system fields (e.g., department, requisition id, openings) or custom fields marked as triggering re-approval change after the flow has started. Use this together with an approver's `version_sent`… */
		version?: number | null;
		/** Id of the user who started the flow by requesting approvals (the V3 `request_approvals` endpoint, or the in-app "Request Approval" button). References a `/v3/users` row. Null until the flow has been started — approver groups exist but no emails have been sent. */
		requested_by_id?: number | null;
		/** Denormalized terminal state of the flow, computed from the underlying approvers. `pending` while any group is still unresolved, `approved` once every group has reached its `approvals_required` threshold, `rejected` once any group has accumulated enough rejections to be unrecoverable. Updates to… */
		approval_status?: string | null;
		/** Approver groups created on this flow, ordered by `sort_order`. Returned only on create/replace responses as a convenience; the canonical way to read groups for an existing flow is `/v3/approver_groups?approval_flow_ids=` and the people in each group via `/v3/approvers?approver_group_ids=`. */
		approver_groups?: Array<{
			/** Id of the created approver group. References a `/v3/approver_groups` row. */
			id?: number | null;
			/** Number of approvers in this group whose `approve` actions are needed to resolve the group as approved (i.e., the M in "M of N"). */
			approvals_required?: number | null;
			/** Zero-based position of this group within the flow. When the flow is `sequential`, lower `sort_order` groups must resolve as approved before later groups become actionable. */
			sort_order?: number | null;
			/** Users seeded into this group, in the order they were submitted in the request. */
			approvers?: Array<{
				/** Id of the created approver row. References a `/v3/approvers` row. */
				id?: number | null;
				/** Id of the user designated as an approver. References a `/v3/users` row. */
				user_id?: number | null;
				/** Email address of the designated user, echoed back for client-side display so partners do not have to round-trip to `/v3/users` after a create. */
				email?: string | null;
			}> | null;
		}> | null;
	};
	'approvalFlows.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job (hiring plan) this approval flow belongs to. References a `/v3/jobs` row. */
			job_id?: number | null;
			/** Id of the specific offer this approval flow gates. Set only for `offer_candidate` flows attached to a real offer; null on the `open_job` and `offer_job` flows (which gate the job itself), and null on the `offer_candidate` prototype flow that lives on the job before any offer is created. */
			offer_id?: number | null;
			/** What this flow approves. `open_job` gates opening the job for recruiting, `offer_job` gates allowing offers to be created on the job, and `offer_candidate` gates extending an individual offer to a candidate (one flow per offer, plus a prototype on the job). */
			approval_type?: string | null;
			/** When `true`, approver groups resolve one at a time in `sort_order` — only after the current group resolves as approved are the next group's approvers asked. When `false`, all groups are activated in parallel as soon as the flow is started. */
			sequential?: boolean | null;
			/** Monotonically increasing revision counter for this approval flow. Job approval flows increment when system fields (e.g., department, requisition id, openings) or custom fields marked as triggering re-approval change after the flow has started. Use this together with an approver's `version_sent`… */
			version?: number | null;
			/** Id of the user who started the flow by requesting approvals (the V3 `request_approvals` endpoint, or the in-app "Request Approval" button). References a `/v3/users` row. Null until the flow has been started — approver groups exist but no emails have been sent. */
			requested_by_id?: number | null;
			/** Denormalized terminal state of the flow, computed from the underlying approvers. `pending` while any group is still unresolved, `approved` once every group has reached its `approvals_required` threshold, `rejected` once any group has accumulated enough rejections to be unrecoverable. Updates to… */
			approval_status?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'approvalFlows.replaceApproverGroups': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job (hiring plan) this approval flow belongs to. References a `/v3/jobs` row. */
		job_id?: number | null;
		/** Id of the specific offer this approval flow gates. Set only for `offer_candidate` flows attached to a real offer; null on the `open_job` and `offer_job` flows (which gate the job itself), and null on the `offer_candidate` prototype flow that lives on the job before any offer is created. */
		offer_id?: number | null;
		/** What this flow approves. `open_job` gates opening the job for recruiting, `offer_job` gates allowing offers to be created on the job, and `offer_candidate` gates extending an individual offer to a candidate (one flow per offer, plus a prototype on the job). */
		approval_type?: string | null;
		/** When `true`, approver groups resolve one at a time in `sort_order` — only after the current group resolves as approved are the next group's approvers asked. When `false`, all groups are activated in parallel as soon as the flow is started. */
		sequential?: boolean | null;
		/** Monotonically increasing revision counter for this approval flow. Job approval flows increment when system fields (e.g., department, requisition id, openings) or custom fields marked as triggering re-approval change after the flow has started. Use this together with an approver's `version_sent`… */
		version?: number | null;
		/** Id of the user who started the flow by requesting approvals (the V3 `request_approvals` endpoint, or the in-app "Request Approval" button). References a `/v3/users` row. Null until the flow has been started — approver groups exist but no emails have been sent. */
		requested_by_id?: number | null;
		/** Denormalized terminal state of the flow, computed from the underlying approvers. `pending` while any group is still unresolved, `approved` once every group has reached its `approvals_required` threshold, `rejected` once any group has accumulated enough rejections to be unrecoverable. Updates to… */
		approval_status?: string | null;
		/** Approver groups created on this flow, ordered by `sort_order`. Returned only on create/replace responses as a convenience; the canonical way to read groups for an existing flow is `/v3/approver_groups?approval_flow_ids=` and the people in each group via `/v3/approvers?approver_group_ids=`. */
		approver_groups?: Array<{
			/** Id of the created approver group. References a `/v3/approver_groups` row. */
			id?: number | null;
			/** Number of approvers in this group whose `approve` actions are needed to resolve the group as approved (i.e., the M in "M of N"). */
			approvals_required?: number | null;
			/** Zero-based position of this group within the flow. When the flow is `sequential`, lower `sort_order` groups must resolve as approved before later groups become actionable. */
			sort_order?: number | null;
			/** Users seeded into this group, in the order they were submitted in the request. */
			approvers?: Array<{
				/** Id of the created approver row. References a `/v3/approvers` row. */
				id?: number | null;
				/** Id of the user designated as an approver. References a `/v3/users` row. */
				user_id?: number | null;
				/** Email address of the designated user, echoed back for client-side display so partners do not have to round-trip to `/v3/users` after a create. */
				email?: string | null;
			}> | null;
		}> | null;
	};
	'approvalFlows.requestApprovals': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'approvalFlows.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job (hiring plan) this approval flow belongs to. References a `/v3/jobs` row. */
		job_id?: number | null;
		/** Id of the specific offer this approval flow gates. Set only for `offer_candidate` flows attached to a real offer; null on the `open_job` and `offer_job` flows (which gate the job itself), and null on the `offer_candidate` prototype flow that lives on the job before any offer is created. */
		offer_id?: number | null;
		/** What this flow approves. `open_job` gates opening the job for recruiting, `offer_job` gates allowing offers to be created on the job, and `offer_candidate` gates extending an individual offer to a candidate (one flow per offer, plus a prototype on the job). */
		approval_type?: string | null;
		/** When `true`, approver groups resolve one at a time in `sort_order` — only after the current group resolves as approved are the next group's approvers asked. When `false`, all groups are activated in parallel as soon as the flow is started. */
		sequential?: boolean | null;
		/** Monotonically increasing revision counter for this approval flow. Job approval flows increment when system fields (e.g., department, requisition id, openings) or custom fields marked as triggering re-approval change after the flow has started. Use this together with an approver's `version_sent`… */
		version?: number | null;
		/** Id of the user who started the flow by requesting approvals (the V3 `request_approvals` endpoint, or the in-app "Request Approval" button). References a `/v3/users` row. Null until the flow has been started — approver groups exist but no emails have been sent. */
		requested_by_id?: number | null;
		/** Denormalized terminal state of the flow, computed from the underlying approvers. `pending` while any group is still unresolved, `approved` once every group has reached its `approvals_required` threshold, `rejected` once any group has accumulated enough rejections to be unrecoverable. Updates to… */
		approval_status?: string | null;
	};
	'approverGroups.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the approval flow this group belongs to. */
			approval_flow_id?: number | null;
			/** Number of approvers in this group whose `approve` actions are needed to resolve the group as approved (i.e., the M in "M of N"). Defaults to 1. The group resolves as rejected once enough approvers reject that the remaining members can no longer reach this threshold. */
			approvals_required?: number | null;
			/** Zero-based position of this group within its approval flow. Groups with the same `sort_order` resolve in parallel; groups with a higher `sort_order` only become actionable once all earlier groups have resolved as approved. */
			sort_order?: number | null;
			/** When `true`, this group must still approve even when the approval flow is being processed as an exception (where other groups can be skipped). Defaults to `false`. */
			required_for_exception?: boolean | null;
			/** ISO 8601 timestamp at which the group reached a terminal state (all `approvals_required` approvals received, or enough rejections to make that impossible). Null while the group is still pending. */
			resolved_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'approverGroups.replaceApprover': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'approvers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Position of this approver within its approver group. Lower values are asked to approve first when the parent approval flow is sequential. */
			sort_order?: number | null;
			/** Id of the user designated as an approver. References a `/v3/users` row. */
			user_id?: number | null;
			/** Current state of this approver's response. `waiting` means earlier approvers (or the parent flow) have not yet activated this approver, `due` means a request has been sent and is pending action, `approved` and `rejected` are the resolved outcomes. */
			status?: string | null;
			/** Id of the user who approved or rejected on this approver's behalf. References a `/v3/users` row. Null until `status` is `approved` or `rejected`; usually equal to `user_id` unless an admin resolved the request for them. */
			resolved_by_id?: number | null;
			/** ISO 8601 timestamp when this approver was resolved (approved or rejected). Null while the approver is `waiting` or `due`. */
			resolved_at?: string | null;
			/** ISO 8601 timestamp when the approval request email was first sent to this approver. Null until the parent approval flow reaches this approver. */
			request_sent_at?: string | null;
			/** Version of the parent approval flow at the time the request was sent to this approver. If the flow is later edited and its version increments, this value lets you tell whether the approver is responding to the current version or a stale request. */
			version_sent?: number | null;
			/** ISO 8601 timestamp of the most recent manual reminder sent to this approver. Null if no manual reminder has been sent. */
			reminder_sent_at?: string | null;
			/** Id of the user who sent the most recent manual reminder. References a `/v3/users` row. Null if no manual reminder has been sent. */
			reminder_sent_by_id?: number | null;
			/** Count of manual reminders sent to this approver. Distinct from `auto_reminders_sent`. */
			reminders_sent?: number | null;
			/** Id of the approver group this approver belongs to. References a `/v3/approver_groups` row. The parent approval flow is reachable via the group. */
			approver_group_id?: number | null;
			/** Id of the custom field that resolved to this approver, when the approver was added dynamically via a user-typed custom field (for example, a `Hiring Manager` field). Null when the approver was set explicitly rather than via a custom field. */
			added_by_custom_field_id?: number | null;
			/** Date (`YYYY-MM-DD`) when the next automatic reminder is scheduled to send. Null when no auto-reminder is queued — either because the approver is not `due`, automatic reminders are disabled for the organization, or the configured reminder limit has been reached. */
			send_auto_reminder_at?: string | null;
			/** Count of automatic reminders sent to this approver since the request was last issued. Resets when the parent approval flow is restarted. */
			auto_reminders_sent?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'attachments.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the application this attachment is associated with. */
		application_id?: number | null;
		/** Id of the candidate (person) the attachment ultimately belongs to, resolved through the application. `null` if the application's candidate cannot be resolved. */
		candidate_id?: number | null;
		/** Classification of the attachment. `resume`, `cover_letter`, and `take_home_test` are candidate-supplied documents; `offer_packet`, `offer_letter`, and `signed_offer_letter` are offer documents; `midfunnel_agreement` and `automated_agreement` are e-signed documents; `form_attachment` is generated… */
		type?: string | null;
		/** Original filename of the uploaded document, including extension. */
		filename?: string | null;
		/** Time-limited download URL for the underlying file. The link may be served via a Greenhouse redirect endpoint that issues a fresh short-lived file URL on each request — HTTP clients should follow redirects when downloading. Links expire after seven days; refetch the attachment to obtain a fresh URL. */
		url?: string | null;
	};
	'attachments.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'attachments.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the application this attachment is associated with. */
			application_id?: number | null;
			/** Id of the candidate (person) the attachment ultimately belongs to, resolved through the application. `null` if the application's candidate cannot be resolved. */
			candidate_id?: number | null;
			/** Classification of the attachment. `resume`, `cover_letter`, and `take_home_test` are candidate-supplied documents; `offer_packet`, `offer_letter`, and `signed_offer_letter` are offer documents; `midfunnel_agreement` and `automated_agreement` are e-signed documents; `form_attachment` is generated… */
			type?: string | null;
			/** Original filename of the uploaded document, including extension. */
			filename?: string | null;
			/** Time-limited download URL for the underlying file. The link may be served via a Greenhouse redirect endpoint that issues a fresh short-lived file URL on each request — HTTP clients should follow redirects when downloading. Links expire after seven days; refetch the attachment to obtain a fresh URL. */
			url?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'blockedSpamSources.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Kind of identifier stored in `value`. `ip_address` is a single IPv4 or IPv6 address, `cidr_block` is an IPv4 or IPv6 CIDR range, `email_address` is a full address, and `email_domain` is the part after the `@`. Applications arriving from a matching source are rejected at intake with the reason… */
		source_type?: string | null;
		/** The IP address, CIDR range, email address, or email domain to block, interpreted according to `source_type`. Stored lowercased and stripped of surrounding whitespace, so filtering by `value` is case-insensitive. Common consumer email domains (e.g. `gmail.com`, `outlook.com`, `yahoo.com`) cannot… */
		value?: string | null;
		/** Free-text annotation set by the user who added or last updated the entry, typically used to record why the source was blocked. Limited to 255 characters; `null` when no note was provided. */
		note?: string | null;
	};
	'blockedSpamSources.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'blockedSpamSources.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'blockedSpamSources.deleteMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'blockedSpamSources.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Kind of identifier stored in `value`. `ip_address` is a single IPv4 or IPv6 address, `cidr_block` is an IPv4 or IPv6 CIDR range, `email_address` is a full address, and `email_domain` is the part after the `@`. Applications arriving from a matching source are rejected at intake with the reason… */
			source_type?: string | null;
			/** The IP address, CIDR range, email address, or email domain to block, interpreted according to `source_type`. Stored lowercased and stripped of surrounding whitespace, so filtering by `value` is case-insensitive. Common consumer email domains (e.g. `gmail.com`, `outlook.com`, `yahoo.com`) cannot… */
			value?: string | null;
			/** Free-text annotation set by the user who added or last updated the entry, typically used to record why the source was blocked. Limited to 255 characters; `null` when no note was provided. */
			note?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'blockedSpamSources.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Kind of identifier stored in `value`. `ip_address` is a single IPv4 or IPv6 address, `cidr_block` is an IPv4 or IPv6 CIDR range, `email_address` is a full address, and `email_domain` is the part after the `@`. Applications arriving from a matching source are rejected at intake with the reason… */
		source_type?: string | null;
		/** The IP address, CIDR range, email address, or email domain to block, interpreted according to `source_type`. Stored lowercased and stripped of surrounding whitespace, so filtering by `value` is case-insensitive. Common consumer email domains (e.g. `gmail.com`, `outlook.com`, `yahoo.com`) cannot… */
		value?: string | null;
		/** Free-text annotation set by the user who added or last updated the entry, typically used to record why the source was blocked. Limited to 255 characters; `null` when no note was provided. */
		note?: string | null;
	};
	'blockedSpamSources.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'boardApplications.submit': GreenhouseJsonValue;
	'boardDegrees.list': {
		items?: Array<{
			id?: number | null;
			text?: string | null;
		}> | null;
		meta?: {
			total_count?: number | null;
			per_page?: number | null;
		} | null;
	};
	'boardDepartments.get': {
		id?: number | null;
		name?: string | null;
		jobs?: Array<{
			id?: number | null;
			title?: string | null;
			location?: {
				name?: string | null;
			} | null;
			updated_at?: string | null;
			absolute_url?: string | null;
			language?: string | null;
		}> | null;
		parent_id?: null;
		child_ids?: Array<number> | null;
		children?: Array<{
			id?: number | null;
			name?: string | null;
			jobs?: Array<GreenhouseJsonValue> | null;
			children?: Array<GreenhouseJsonValue> | null;
		}> | null;
	};
	'boardDepartments.list': {
		departments?: Array<{
			id?: number | null;
			name?: string | null;
			jobs?: Array<{
				id?: number | null;
				title?: string | null;
				location?: {
					name?: string | null;
				} | null;
				updated_at?: string | null;
				absolute_url?: string | null;
				language?: string | null;
			}> | null;
			parent_id?: number | null;
			child_ids?: Array<number> | null;
			children?: Array<{
				id?: number | null;
				name?: string | null;
				jobs?: Array<{
					id?: number | null;
					title?: string | null;
					location?: {
						name?: string | null;
					} | null;
					updated_at?: string | null;
					absolute_url?: string | null;
					language?: string | null;
				}> | null;
				children?: Array<GreenhouseJsonValue> | null;
			}> | null;
		}> | null;
	};
	'boardDisciplines.list': {
		items?: Array<{
			id?: number | null;
			text?: string | null;
		}> | null;
		meta?: {
			total_count?: number | null;
			per_page?: number | null;
		} | null;
	};
	'boardJobs.get': {
		id?: number | null;
		title?: string | null;
		company_name?: string | null;
		first_published?: string | null;
		updated_at?: string | null;
		application_deadline?: string | null;
		requisition_id?: string | null;
		location?: {
			name?: string | null;
		} | null;
		content?: string | null;
		absolute_url?: string | null;
		language?: string | null;
		internal_job_id?: number | null;
		include_ai_disclaimer?: boolean | null;
		ai_disclaimer?: string | null;
		ai_opt_out_request_url?: string | null;
		location_questions?: Array<{
			label?: string | null;
			fields?: Array<{
				name?: string | null;
				type?: string | null;
				values?: Array<GreenhouseJsonValue> | null;
			}> | null;
			required?: boolean | null;
		}> | null;
		questions?: Array<{
			required?: boolean | null;
			label?: string | null;
			fields?: Array<{
				name?: string | null;
				type?: string | null;
				values?: Array<{
					value?: number | null;
					label?: string | null;
				}> | null;
			}> | null;
		}> | null;
		metadata?: Array<{
			id?: number | null;
			name?: string | null;
			value_type?: string | null;
			value?: string | null;
		}> | null;
		data_compliance?: Array<{
			type?: string | null;
			requires_consent?: boolean | null;
			requires_processing_consent?: boolean | null;
			requires_retention_consent?: boolean | null;
			retention_period?: number | null;
		}> | null;
		pay_input_ranges?: Array<{
			min_cents?: number | null;
			max_cents?: number | null;
			currency_type?: string | null;
			title?: string | null;
			blurb?: string | null;
		}> | null;
		demographic_questions?: {
			header?: string | null;
			description?: string | null;
			questions?: Array<{
				id?: number | null;
				label?: string | null;
				required?: boolean | null;
				type?: string | null;
				answer_options?: Array<{
					id?: number | null;
					label?: string | null;
					free_form?: boolean | null;
				}> | null;
			}> | null;
		} | null;
	};
	'boardJobs.list': {
		jobs?: Array<{
			id?: number | null;
			internal_job_id?: number | null;
			title?: string | null;
			updated_at?: string | null;
			requisition_id?: string | null;
			location?: {
				name?: string | null;
			} | null;
			absolute_url?: string | null;
			language?: string | null;
			metadata?: Array<{
				id?: number | null;
				name?: string | null;
				value_type?: string | null;
				value?: string | null;
			}> | null;
			content?: string | null;
			departments?: Array<{
				id?: number | null;
				name?: string | null;
				parent_id?: null;
				child_ids?: Array<number> | null;
			}> | null;
			offices?: Array<{
				id?: number | null;
				name?: string | null;
				location?: string | null;
				parent_id?: number | null;
				child_ids?: Array<number> | null;
			}> | null;
		}> | null;
		meta?: {
			total?: number | null;
		} | null;
	};
	'boardOffices.get': {
		id?: number | null;
		name?: string | null;
		departments?: Array<{
			id?: number | null;
			name?: string | null;
			jobs?: Array<{
				id?: number | null;
				title?: string | null;
				location?: {
					name?: string | null;
				} | null;
				updated_at?: string | null;
				absolute_url?: string | null;
				language?: string | null;
			}> | null;
		}> | null;
		parent_id?: number | null;
		child_ids?: Array<GreenhouseJsonValue> | null;
		children?: Array<GreenhouseJsonValue> | null;
	};
	'boardOffices.list': {
		offices?: Array<{
			id?: number | null;
			name?: string | null;
			departments?: Array<{
				id?: number | null;
				name?: string | null;
				jobs?: Array<{
					id?: number | null;
					title?: string | null;
					location?: {
						name?: string | null;
					} | null;
					updated_at?: string | null;
					absolute_url?: string | null;
					language?: string | null;
				}> | null;
				parent_id?: null;
				child_ids?: Array<GreenhouseJsonValue> | null;
			}> | null;
			child_ids?: Array<number> | null;
			parent_id?: number | null;
			children?: Array<{
				id?: number | null;
				name?: string | null;
				departments?: Array<{
					id?: number | null;
					name?: string | null;
					jobs?: Array<{
						id?: number | null;
						title?: string | null;
						location?: {
							name?: string | null;
						} | null;
						updated_at?: string | null;
						absolute_url?: string | null;
						language?: string | null;
					}> | null;
					children?: Array<GreenhouseJsonValue> | null;
				}> | null;
				children?: Array<GreenhouseJsonValue> | null;
			}> | null;
		}> | null;
	};
	'boardSchools.list': {
		items?: Array<{
			id?: number | null;
			text?: string | null;
		}> | null;
		meta?: {
			total_count?: number | null;
			per_page?: number | null;
		} | null;
	};
	'boardSections.get': {
		id?: number | null;
		name?: string | null;
		jobs?: Array<{
			id?: number | null;
			title?: string | null;
			location?: {
				name?: string | null;
			} | null;
			updated_at?: string | null;
			absolute_url?: string | null;
			language?: string | null;
		}> | null;
	};
	'boardSections.list': {
		sections?: Array<{
			id?: number | null;
			name?: string | null;
			jobs?: Array<{
				id?: number | null;
				title?: string | null;
				location?: {
					name?: string | null;
				} | null;
				updated_at?: string | null;
				absolute_url?: string | null;
				language?: string | null;
			}> | null;
		}> | null;
	};
	'boards.get': {
		name?: string | null;
		content?: string | null;
	};
	'bulkRequests.get': Array<{
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Unique identifier for the bulk request, returned when the bulk endpoint was first called. Use this to look up the request via `GET /v3/bulk_requests/{bulk_action_uuid}`. */
		bulk_action_uuid?: string | null;
		/** Id of the Greenhouse user the bulk request was executed on behalf of (the ISU or the access-token user). */
		requested_by_user_id?: number | null;
		/** Current lifecycle state of the bulk request. One of `building` (the request is being assembled), `pending` (queued and waiting to start), `in_progress` (jobs are running), `completed` (every job finished, regardless of per-row success), or `failed` (the bulk request itself failed before its rows… */
		status?: string | null;
		/** Total number of rows submitted in the bulk request's `data` array. */
		record_count?: number | null;
		/** Number of rows that completed successfully so far. Updates incrementally while `status` is `in_progress`. */
		success_count?: number | null;
		/** Number of rows that returned an error so far. Updates incrementally while `status` is `in_progress`; the per-row error bodies are written to `failure_results_url` on the single-bulk-request response. */
		failure_count?: number | null;
		/** Webhook URL Greenhouse will POST to when the bulk request completes, as supplied at creation time. Null if no callback was requested. */
		callback_url?: string | null;
		/** Status-line summary of Greenhouse's POST to `callback_url` (for example `200 OK`). Null until the callback fires, or when no callback was requested. */
		callback_response?: string | null;
		/** Timestamp when the bulk request reached `completed` or `failed` state, in ISO 8601. Null while the request is still active. */
		completed_at?: string | null;
		/** Timestamp after which Greenhouse deletes this bulk request record and its result files, in ISO 8601. Null until the request finishes. */
		expires_at?: string | null;
		/** Identifier of the underlying single-resource endpoint each row in `data` is dispatched to (for example `post_v3_openings`, `delete_v3_openings`). */
		api_endpoint?: string | null;
		/** Timestamp when the bulk request was created, in ISO 8601. */
		requested_at?: string | null;
		/** Short-lived S3 URL to a JSON file listing the per-row success responses. Only present on the single-bulk-request endpoint, and null when no rows succeeded or the request has not finished. */
		success_results_url?: string | null;
		/** Short-lived S3 URL to a JSON file listing the per-row error responses. Only present on the single-bulk-request endpoint, and null when no rows failed or the request has not finished. */
		failure_results_url?: string | null;
		/** Human-readable lifetime of `success_results_url` and `failure_results_url` (for example `5 minutes`). Re-fetch the bulk request to mint fresh URLs after they expire. */
		results_urls_expire_in?: string | null;
		/** Timestamp after which `success_results_url` and `failure_results_url` stop working, in ISO 8601. Re-request the bulk request to generate new URLs. */
		results_urls_expire_at?: string | null;
	}>;
	'bulkRequests.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Unique identifier for the bulk request, returned when the bulk endpoint was first called. Use this to look up the request via `GET /v3/bulk_requests/{bulk_action_uuid}`. */
			bulk_action_uuid?: string | null;
			/** Id of the Greenhouse user the bulk request was executed on behalf of (the ISU or the access-token user). */
			requested_by_user_id?: number | null;
			/** Current lifecycle state of the bulk request. One of `building` (the request is being assembled), `pending` (queued and waiting to start), `in_progress` (jobs are running), `completed` (every job finished, regardless of per-row success), or `failed` (the bulk request itself failed before its rows… */
			status?: string | null;
			/** Total number of rows submitted in the bulk request's `data` array. */
			record_count?: number | null;
			/** Number of rows that completed successfully so far. Updates incrementally while `status` is `in_progress`. */
			success_count?: number | null;
			/** Number of rows that returned an error so far. Updates incrementally while `status` is `in_progress`; the per-row error bodies are written to `failure_results_url` on the single-bulk-request response. */
			failure_count?: number | null;
			/** Webhook URL Greenhouse will POST to when the bulk request completes, as supplied at creation time. Null if no callback was requested. */
			callback_url?: string | null;
			/** Status-line summary of Greenhouse's POST to `callback_url` (for example `200 OK`). Null until the callback fires, or when no callback was requested. */
			callback_response?: string | null;
			/** Timestamp when the bulk request reached `completed` or `failed` state, in ISO 8601. Null while the request is still active. */
			completed_at?: string | null;
			/** Timestamp after which Greenhouse deletes this bulk request record and its result files, in ISO 8601. Null until the request finishes. */
			expires_at?: string | null;
			/** Identifier of the underlying single-resource endpoint each row in `data` is dispatched to (for example `post_v3_openings`, `delete_v3_openings`). */
			api_endpoint?: string | null;
			/** Timestamp when the bulk request was created, in ISO 8601. */
			requested_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidateAttributeTypes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Category name, such as `Skills` or `Qualifications`. Names are unique among the job's active categories that share the same `is_draft` value. */
			name?: string | null;
			/** Id of the job this attribute type belongs to. Each job carries its own set of attribute types — there is no org-wide attribute dictionary. */
			job_id?: number | null;
			/** Display priority within the job's attribute list. Lower values sort first. */
			sort_order?: number | null;
			/** `true` when the attribute type is in use; `false` after it has been archived from the job's attribute list. Defaults to `true`. */
			active?: boolean | null;
			/** `true` while the attribute is being authored on a draft job and has not yet been published; `false` or `null` once the attribute is part of the live job. */
			is_draft?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidateEducations.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the candidate (person) this education entry belongs to. */
		candidate_id?: number | null;
		/** Id of the custom-field option representing the school. Resolve the display name via `GET /v3/custom_field_options?ids=<id>`; the school dictionary lives under the org's `school_name` custom field. */
		school_name_custom_field_option_id?: number | null;
		/** Id of the custom-field option representing the degree (e.g. `Bachelor's`, `Master's`). Resolve the display name via `GET /v3/custom_field_options?ids=<id>`; the degree dictionary lives under the org's `degree` custom field. */
		degree_custom_field_option_id?: number | null;
		/** Id of the custom-field option representing the field of study (e.g. `Computer Science`). Resolve the display name via `GET /v3/custom_field_options?ids=<id>`; the discipline dictionary lives under the org's `discipline` custom field. */
		discipline_custom_field_option_id?: number | null;
		/** Start date the education entry covers, in ISO 8601. Only the month and year are surfaced on the candidate profile; any day/time component is stored but ignored by the Greenhouse UI. */
		start_at?: string | null;
		/** End date the education entry covers, in ISO 8601. `null` for in-progress education. Only the month and year are surfaced on the candidate profile. */
		end_at?: string | null;
		/** `true` when this is the candidate's most recent education (by `end_at`). Greenhouse maintains this flag automatically — at most one education per candidate has `latest: true`. */
		latest?: boolean | null;
		/** Month component (1-12) of the education's start, when only month/year granularity is known. */
		start_date_month?: number | null;
		/** Year component (e.g. `2014`) of the education's start, when only month/year granularity is known. */
		start_date_year?: number | null;
		/** Month component (1-12) of the education's end, when only month/year granularity is known. */
		end_date_month?: number | null;
		/** Year component (e.g. `2018`) of the education's end, when only month/year granularity is known. */
		end_date_year?: number | null;
	};
	'candidateEducations.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'candidateEducations.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the candidate (person) this education entry belongs to. */
			candidate_id?: number | null;
			/** Id of the custom-field option representing the school. Resolve the display name via `GET /v3/custom_field_options?ids=<id>`; the school dictionary lives under the org's `school_name` custom field. */
			school_name_custom_field_option_id?: number | null;
			/** Id of the custom-field option representing the degree (e.g. `Bachelor's`, `Master's`). Resolve the display name via `GET /v3/custom_field_options?ids=<id>`; the degree dictionary lives under the org's `degree` custom field. */
			degree_custom_field_option_id?: number | null;
			/** Id of the custom-field option representing the field of study (e.g. `Computer Science`). Resolve the display name via `GET /v3/custom_field_options?ids=<id>`; the discipline dictionary lives under the org's `discipline` custom field. */
			discipline_custom_field_option_id?: number | null;
			/** Start date the education entry covers, in ISO 8601. Only the month and year are surfaced on the candidate profile; any day/time component is stored but ignored by the Greenhouse UI. */
			start_at?: string | null;
			/** End date the education entry covers, in ISO 8601. `null` for in-progress education. Only the month and year are surfaced on the candidate profile. */
			end_at?: string | null;
			/** `true` when this is the candidate's most recent education (by `end_at`). Greenhouse maintains this flag automatically — at most one education per candidate has `latest: true`. */
			latest?: boolean | null;
			/** Month component (1-12) of the education's start, when only month/year granularity is known. */
			start_date_month?: number | null;
			/** Year component (e.g. `2014`) of the education's start, when only month/year granularity is known. */
			start_date_year?: number | null;
			/** Month component (1-12) of the education's end, when only month/year granularity is known. */
			end_date_month?: number | null;
			/** Year component (e.g. `2018`) of the education's end, when only month/year granularity is known. */
			end_date_year?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidateEmployments.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the candidate (person) this employment entry belongs to. */
		candidate_id?: number | null;
		/** Free-text name of the employer, as entered on the candidate's profile. */
		company_name?: string | null;
		/** Free-text job title held at this employer. */
		title?: string | null;
		/** Start date of this employment, as an ISO 8601 date. The Greenhouse UI displays only the month and year. */
		start_date?: string | null;
		/** End date of this employment, as an ISO 8601 date. `null` indicates the employment is current (ongoing). The Greenhouse UI displays only the month and year. */
		end_date?: string | null;
		/** `true` when this is the candidate's most recent employment. Greenhouse maintains this flag automatically — the current job (`end_date: null`) wins, otherwise the entry with the latest `end_date` — and at most one employment per candidate has `latest: true`. Mirrors the `company` and `title`… */
		latest?: boolean | null;
	};
	'candidateEmployments.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'candidateEmployments.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the candidate (person) this employment entry belongs to. */
			candidate_id?: number | null;
			/** Free-text name of the employer, as entered on the candidate's profile. */
			company_name?: string | null;
			/** Free-text job title held at this employer. */
			title?: string | null;
			/** Start date of this employment, as an ISO 8601 date. The Greenhouse UI displays only the month and year. */
			start_date?: string | null;
			/** End date of this employment, as an ISO 8601 date. `null` indicates the employment is current (ongoing). The Greenhouse UI displays only the month and year. */
			end_date?: string | null;
			/** `true` when this is the candidate's most recent employment. Greenhouse maintains this flag automatically — the current job (`end_date: null`) wins, otherwise the entry with the latest `end_date` — and at most one employment per candidate has `latest: true`. Mirrors the `company` and `title`… */
			latest?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidateTags.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Tag label shown on candidate profiles. New tags must be unique per organization (case-insensitive); older data may contain case-only duplicates. */
		name?: string | null;
	};
	'candidateTags.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'candidateTags.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Tag label shown on candidate profiles. New tags must be unique per organization (case-insensitive); older data may contain case-only duplicates. */
			name?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidates.anonymize':
		| {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				/** Preferred or chosen name the candidate goes by, when different from their legal first name. */
				preferred_name?: string | null;
				/** Candidate's current company, as entered on their profile. */
				company?: string | null;
				/** Candidate's current job title, as entered on their profile. */
				title?: string | null;
				/** Timestamp of the most recent activity on any of the candidate's applications (notes, emails, stage changes, etc.), in ISO 8601. */
				last_activity_at?: string | null;
				/** If true, the candidate is restricted to users with `View Private Candidates` access. Defaults to `false`. */
				private?: boolean | null;
				/** Whether this candidate has consented to receive email communication from your organization. */
				can_email?: boolean | null;
				/** Candidate's time zone as a Rails-style identifier (for example `Eastern Time (US & Canada)`). */
				time_zone?: string | null;
				/** Candidate tag names applied to this candidate within your organization. */
				tags?: Array<string> | null;
				/** Ids of Greenhouse users linked to this candidate (employees represented by both a user record and a candidate record). */
				linked_user_ids?: Array<number> | null;
				/** Phone numbers on the candidate's profile. Each entry pairs the `value` with a `type` such as `mobile`, `home`, `work`, `skype`, or `other`. Ordered by type — `home`, `work`, `mobile`, `skype`, then `other` — and oldest first within a type. */
				phone_numbers?: Array<{
					value?: string | null;
					type?: string | null;
				}> | null;
				/** Postal addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `home`, `work`, or `other`. Ordered oldest first. */
				addresses?: Array<{
					value?: string | null;
					type?: string | null;
				}> | null;
				/** Email addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `work`, or `other`. Ordered by most recently updated, and oldest first among entries last updated at the same time. */
				email_addresses?: Array<{
					value?: string | null;
					type?: string | null;
				}> | null;
				/** Personal websites or portfolio URLs on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `company`, `portfolio`, `blog`, or `other`. Ordered oldest first. */
				website_addresses?: Array<{
					value?: string | null;
					type?: string | null;
				}> | null;
				/** Social media handles or URLs on the candidate's profile. Social entries are untyped — only the `value` is returned. Ordered oldest first. */
				social_media_addresses?: Array<{
					value?: string | null;
				}> | null;
				custom_fields?: Record<
					string,
					{
						name?: string | null;
						type?: string | null;
						value?:
							| (
									| Record<string, GreenhouseJsonValue>
									| null
									| string
									| null
									| number
									| null
									| Array<GreenhouseJsonValue>
									| null
									| boolean
									| null
							  )
							| null;
					}
				> | null;
		  }
		| {
				message?: string | null;
		  };
	'candidates.create': {
		candidate?: GreenhouseJsonValue | null;
		application?: GreenhouseJsonValue | null;
	};
	'candidates.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'candidates.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'candidates.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			/** Preferred or chosen name the candidate goes by, when different from their legal first name. */
			preferred_name?: string | null;
			/** Candidate's current company, as entered on their profile. */
			company?: string | null;
			/** Candidate's current job title, as entered on their profile. */
			title?: string | null;
			/** Timestamp of the most recent activity on any of the candidate's applications (notes, emails, stage changes, etc.), in ISO 8601. */
			last_activity_at?: string | null;
			/** If true, the candidate is restricted to users with `View Private Candidates` access. Defaults to `false`. */
			private?: boolean | null;
			/** Whether this candidate has consented to receive email communication from your organization. */
			can_email?: boolean | null;
			/** Candidate's time zone as a Rails-style identifier (for example `Eastern Time (US & Canada)`). */
			time_zone?: string | null;
			/** Candidate tag names applied to this candidate within your organization. */
			tags?: Array<string> | null;
			/** Ids of Greenhouse users linked to this candidate (employees represented by both a user record and a candidate record). */
			linked_user_ids?: Array<number> | null;
			/** Phone numbers on the candidate's profile. Each entry pairs the `value` with a `type` such as `mobile`, `home`, `work`, `skype`, or `other`. Ordered by type — `home`, `work`, `mobile`, `skype`, then `other` — and oldest first within a type. */
			phone_numbers?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Postal addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `home`, `work`, or `other`. Ordered oldest first. */
			addresses?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Email addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `work`, or `other`. Ordered by most recently updated, and oldest first among entries last updated at the same time. */
			email_addresses?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Personal websites or portfolio URLs on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `company`, `portfolio`, `blog`, or `other`. Ordered oldest first. */
			website_addresses?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Social media handles or URLs on the candidate's profile. Social entries are untyped — only the `value` is returned. Ordered oldest first. */
			social_media_addresses?: Array<{
				value?: string | null;
			}> | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidates.merge': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		/** Preferred or chosen name the candidate goes by, when different from their legal first name. */
		preferred_name?: string | null;
		/** Candidate's current company, as entered on their profile. */
		company?: string | null;
		/** Candidate's current job title, as entered on their profile. */
		title?: string | null;
		/** Timestamp of the most recent activity on any of the candidate's applications (notes, emails, stage changes, etc.), in ISO 8601. */
		last_activity_at?: string | null;
		/** If true, the candidate is restricted to users with `View Private Candidates` access. Defaults to `false`. */
		private?: boolean | null;
		/** Whether this candidate has consented to receive email communication from your organization. */
		can_email?: boolean | null;
		/** Candidate's time zone as a Rails-style identifier (for example `Eastern Time (US & Canada)`). */
		time_zone?: string | null;
		/** Candidate tag names applied to this candidate within your organization. */
		tags?: Array<string> | null;
		/** Ids of Greenhouse users linked to this candidate (employees represented by both a user record and a candidate record). */
		linked_user_ids?: Array<number> | null;
		/** Phone numbers on the candidate's profile. Each entry pairs the `value` with a `type` such as `mobile`, `home`, `work`, `skype`, or `other`. Ordered by type — `home`, `work`, `mobile`, `skype`, then `other` — and oldest first within a type. */
		phone_numbers?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Postal addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `home`, `work`, or `other`. Ordered oldest first. */
		addresses?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Email addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `work`, or `other`. Ordered by most recently updated, and oldest first among entries last updated at the same time. */
		email_addresses?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Personal websites or portfolio URLs on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `company`, `portfolio`, `blog`, or `other`. Ordered oldest first. */
		website_addresses?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Social media handles or URLs on the candidate's profile. Social entries are untyped — only the `value` is returned. Ordered oldest first. */
		social_media_addresses?: Array<{
			value?: string | null;
		}> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'candidates.search': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			/** Preferred or chosen name the candidate goes by, when different from their legal first name. */
			preferred_name?: string | null;
			/** Candidate's current company, as entered on their profile. */
			company?: string | null;
			/** Candidate's current job title, as entered on their profile. */
			title?: string | null;
			/** Timestamp of the most recent activity on any of the candidate's applications (notes, emails, stage changes, etc.), in ISO 8601. */
			last_activity_at?: string | null;
			/** If true, the candidate is restricted to users with `View Private Candidates` access. Defaults to `false`. */
			private?: boolean | null;
			/** Whether this candidate has consented to receive email communication from your organization. */
			can_email?: boolean | null;
			/** Candidate's time zone as a Rails-style identifier (for example `Eastern Time (US & Canada)`). */
			time_zone?: string | null;
			/** Candidate tag names applied to this candidate within your organization. */
			tags?: Array<string> | null;
			/** Ids of Greenhouse users linked to this candidate (employees represented by both a user record and a candidate record). */
			linked_user_ids?: Array<number> | null;
			/** Phone numbers on the candidate's profile. Each entry pairs the `value` with a `type` such as `mobile`, `home`, `work`, `skype`, or `other`. Ordered by type — `home`, `work`, `mobile`, `skype`, then `other` — and oldest first within a type. */
			phone_numbers?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Postal addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `home`, `work`, or `other`. Ordered oldest first. */
			addresses?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Email addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `work`, or `other`. Ordered by most recently updated, and oldest first among entries last updated at the same time. */
			email_addresses?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Personal websites or portfolio URLs on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `company`, `portfolio`, `blog`, or `other`. Ordered oldest first. */
			website_addresses?: Array<{
				value?: string | null;
				type?: string | null;
			}> | null;
			/** Social media handles or URLs on the candidate's profile. Social entries are untyped — only the `value` is returned. Ordered oldest first. */
			social_media_addresses?: Array<{
				value?: string | null;
			}> | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'candidates.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		/** Preferred or chosen name the candidate goes by, when different from their legal first name. */
		preferred_name?: string | null;
		/** Candidate's current company, as entered on their profile. */
		company?: string | null;
		/** Candidate's current job title, as entered on their profile. */
		title?: string | null;
		/** Timestamp of the most recent activity on any of the candidate's applications (notes, emails, stage changes, etc.), in ISO 8601. */
		last_activity_at?: string | null;
		/** If true, the candidate is restricted to users with `View Private Candidates` access. Defaults to `false`. */
		private?: boolean | null;
		/** Whether this candidate has consented to receive email communication from your organization. */
		can_email?: boolean | null;
		/** Candidate's time zone as a Rails-style identifier (for example `Eastern Time (US & Canada)`). */
		time_zone?: string | null;
		/** Candidate tag names applied to this candidate within your organization. */
		tags?: Array<string> | null;
		/** Ids of Greenhouse users linked to this candidate (employees represented by both a user record and a candidate record). */
		linked_user_ids?: Array<number> | null;
		/** Phone numbers on the candidate's profile. Each entry pairs the `value` with a `type` such as `mobile`, `home`, `work`, `skype`, or `other`. Ordered by type — `home`, `work`, `mobile`, `skype`, then `other` — and oldest first within a type. */
		phone_numbers?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Postal addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `home`, `work`, or `other`. Ordered oldest first. */
		addresses?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Email addresses on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `work`, or `other`. Ordered by most recently updated, and oldest first among entries last updated at the same time. */
		email_addresses?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Personal websites or portfolio URLs on the candidate's profile. Each entry pairs the `value` with a `type` such as `personal`, `company`, `portfolio`, `blog`, or `other`. Ordered oldest first. */
		website_addresses?: Array<{
			value?: string | null;
			type?: string | null;
		}> | null;
		/** Social media handles or URLs on the candidate's profile. Social entries are untyped — only the `value` is returned. Ordered oldest first. */
		social_media_addresses?: Array<{
			value?: string | null;
		}> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'closeReasons.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Display label shown to recruiters and hiring managers when closing an opening (e.g. `Hire - New Headcount`, `Hire - Backfill`, `On Hold`, `Not Filling`). Unique within the organization. Names that start with `Hire -` are treated as hire outcomes in Greenhouse reporting; other names are non-hire… */
			name?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customFieldDepartments.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the custom field whose visibility is being scoped. References a `/v3/custom_fields` row. */
		custom_field_id?: number | null;
		/** Id of the department the custom field is restricted to. References a `/v3/departments` row. */
		department_id?: number | null;
	};
	'customFieldDepartments.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'customFieldDepartments.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the custom field whose visibility is being scoped. References a `/v3/custom_fields` row. */
			custom_field_id?: number | null;
			/** Id of the department the custom field is restricted to. References a `/v3/departments` row. */
			department_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customFieldDependencies.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the parent (controlling) custom field. Always a `single_select` or `yes_no` field of the same `field_type` as the child. References a `/v3/custom_fields` row. */
			parent_custom_field_id?: number | null;
			/** Id of the child (dependent) job, opening or offer custom field whose visibility, and for select fields whose allowed options, depend on the parent's value. References a `/v3/custom_fields` row. */
			child_custom_field_id?: number | null;
			/** For a `single_select` parent: the parent options that show the child field. When the parent's value is any other option, or the parent is unanswered, the child is hidden and a value written to it is not kept. Empty for a `yes_no` parent, and for a dependency that only restricts the child's… */
			parent_custom_field_option_ids?: Array<number> | null;
			/** For a `yes_no` parent: the parent values that show the child field. When the parent is unanswered or holds the other value, the child is hidden and a value written to it is not kept. Empty for a `single_select` parent. */
			parent_boolean_values?: Array<boolean> | null;
			/** Option-level dependencies between a `single_select` parent and a select child. Each entry lists the child options allowed while the parent holds `parent_custom_field_option_id`: child options outside that list are removed from the child's value, and a value with none of the allowed options is… */
			option_mappings?: Array<{
				/** The parent option this mapping applies to. References a `/v3/custom_field_options` row on the parent field. */
				parent_custom_field_option_id?: number | null;
				/** The child options allowed while the parent holds `parent_custom_field_option_id`. References `/v3/custom_field_options` rows on the child field. */
				child_custom_field_option_ids?: Array<number> | null;
			}> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customFieldOffices.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the custom field whose visibility is being scoped. References a `/v3/custom_fields` row. */
		custom_field_id?: number | null;
		/** Id of the office the custom field is restricted to. References a `/v3/offices` row. */
		office_id?: number | null;
	};
	'customFieldOffices.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'customFieldOffices.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the custom field whose visibility is being scoped. References a `/v3/custom_fields` row. */
			custom_field_id?: number | null;
			/** Id of the office the custom field is restricted to. References a `/v3/offices` row. */
			office_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customFieldOptions.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the parent custom field this option belongs to. Only fields with `value_type` of `single_select` or `multi_select` carry options. */
		custom_field_id?: number | null;
		/** Display label shown to recruiters and hiring managers in dropdowns (e.g. `Engineering`, `Bachelor's`, `Stanford University`). Unique among active options on the same parent custom field. */
		name?: string | null;
		/** Caller-supplied identifier from the partner's source system (typically an HRIS row id or legacy ATS id). Persisted verbatim as the column `offsite_hris_id` and not interpreted by Greenhouse. */
		external_id?: string | null;
		/** Display position within the parent custom field's dropdown. Lower values render first; ties fall back to insertion order. Alias of `priority` in V1/V2. */
		sort_order?: number | null;
		/** `true` while the option is selectable. Set to `false` after deletion — historical selections on candidates, jobs, and offers are preserved so the value still resolves on existing records. */
		active?: boolean | null;
	};
	'customFieldOptions.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'customFieldOptions.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'customFieldOptions.deleteMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'customFieldOptions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the parent custom field this option belongs to. Only fields with `value_type` of `single_select` or `multi_select` carry options. */
			custom_field_id?: number | null;
			/** Display label shown to recruiters and hiring managers in dropdowns (e.g. `Engineering`, `Bachelor's`, `Stanford University`). Unique among active options on the same parent custom field. */
			name?: string | null;
			/** Caller-supplied identifier from the partner's source system (typically an HRIS row id or legacy ATS id). Persisted verbatim as the column `offsite_hris_id` and not interpreted by Greenhouse. */
			external_id?: string | null;
			/** Display position within the parent custom field's dropdown. Lower values render first; ties fall back to insertion order. Alias of `priority` in V1/V2. */
			sort_order?: number | null;
			/** `true` while the option is selectable. Set to `false` after deletion — historical selections on candidates, jobs, and offers are preserved so the value still resolves on existing records. */
			active?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customFieldOptions.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the parent custom field this option belongs to. Only fields with `value_type` of `single_select` or `multi_select` carry options. */
		custom_field_id?: number | null;
		/** Display label shown to recruiters and hiring managers in dropdowns (e.g. `Engineering`, `Bachelor's`, `Stanford University`). Unique among active options on the same parent custom field. */
		name?: string | null;
		/** Caller-supplied identifier from the partner's source system (typically an HRIS row id or legacy ATS id). Persisted verbatim as the column `offsite_hris_id` and not interpreted by Greenhouse. */
		external_id?: string | null;
		/** Display position within the parent custom field's dropdown. Lower values render first; ties fall back to insertion order. Alias of `priority` in V1/V2. */
		sort_order?: number | null;
		/** `true` while the option is selectable. Set to `false` after deletion — historical selections on candidates, jobs, and offers are preserved so the value still resolves on existing records. */
		active?: boolean | null;
	};
	'customFieldOptions.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'customFields.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Resource this field attaches to. Drives which create/update request shape applies and which endpoints accept the field as a `custom_fields` value (e.g. `job` fields appear on `/v3/jobs`, `candidate` fields on `/v3/candidates`). */
		field_type?: string | null;
		/** Display priority within the field group on this `field_type`. Lower values render first; alias of `priority` in V1/V2. */
		sort_order?: number | null;
		/** Human-readable label shown to recruiters and hiring managers (e.g. `Cost Center`, `Start Date`). Unique among active fields of the same `field_type`. */
		name?: string | null;
		/** Data type and editor. `short_text`, `long_text`, `yes_no`, `single_select`, `multi_select`, `currency`, `currency_range`, `number`, `number_range`, `date`, `url`, `user`, `attachment`, `rich_text`, and the `*_hris` masked-PII variants. Only `single_select` and `multi_select` carry options —… */
		value_type?: string | null;
		/** If `true`, only users granted the matching `View Private` permission can see or edit this field's values. */
		private?: boolean | null;
		/** If `true`, a value must be supplied before the parent resource (job, offer, application, etc.) can be saved through the UI. The API still accepts blank values; enforcement happens at the form layer. */
		required?: boolean | null;
		/** Job and opening fields only. If `true`, edits to this field's value route through the job's approval workflow before taking effect. */
		require_approval?: boolean | null;
		/** Offer fields only. If `true`, changing this field's value on an existing offer creates a new offer version rather than mutating the current one in place. */
		trigger_new_version?: boolean | null;
		/** `true` when the field is in use; `false` after archival. Archived fields are still returned by default — pass `active=true` on `/v3/custom_fields` to filter to live fields only. */
		active?: boolean | null;
		/** Id of the Greenhouse user who last edited the field definition, or `null` if no edit has been recorded. */
		updated_by_id?: number | null;
		/** Greenhouse-managed semantic role for system-supplied fields (`employment_type`, `offer_documents`, `start_date`, `school_name`, `degree`, `discipline`, `offer_opening`). `null` for org-defined custom fields. */
		internal_type?: string | null;
		/** Job fields only. If `true`, the field's value is exposed on the public Job Board API alongside the job listing. */
		expose_in_job_board_api?: boolean | null;
		/** Greyed-out hint text shown inside an empty field input in the UI. */
		placeholder?: string | null;
		/** Stable lowercase identifier derived from `name` (e.g. `Cost Center` → `cost_center`). Use this — not `id` — as the canonical key when setting values via `custom_fields` on `/v3/jobs`, `/v3/offers`, `/v3/candidates`, and similar write endpoints. */
		name_key?: string | null;
		/** Helper text shown beneath the field label in the UI. Plain text, no markup. */
		description?: string | null;
		/** Application fields only. Restricts which applications the field appears on: `all_applications`, `candidate_applications` (applicants), or `prospect_applications`. `null` for non-application fields. */
		application_type?: string | null;
		/** Job fields only. If `true`, the field can only be edited through Harvest API calls — the UI renders it read-only. Mutually exclusive with `required`. */
		api_only?: boolean | null;
		/** Job fields only. If `true`, the field is included on the job-approval form so approvers see its value when reviewing the job. */
		use_for_job_approvals?: boolean | null;
		/** Job fields only. If `true`, the field's value flows onto the offer-approval form for jobs that route offers through approvals. */
		use_for_offer_approvals?: boolean | null;
		/** Merge token usable in offer letter templates (e.g. `{{CUSTOM_FIELD_NAME}}`). Returned for offer fields configured with a token; `null` otherwise. */
		template_token_string?: string | null;
		/** Default value applied when a new parent record is created without an explicit value for this field. Shape varies by `value_type` (string for text/url, number for currency/number, option id for single_select, ISO 8601 for date). */
		default_value?: Record<string, GreenhouseJsonValue> | null;
	};
	'customFields.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'customFields.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Resource this field attaches to. Drives which create/update request shape applies and which endpoints accept the field as a `custom_fields` value (e.g. `job` fields appear on `/v3/jobs`, `candidate` fields on `/v3/candidates`). */
			field_type?: string | null;
			/** Display priority within the field group on this `field_type`. Lower values render first; alias of `priority` in V1/V2. */
			sort_order?: number | null;
			/** Human-readable label shown to recruiters and hiring managers (e.g. `Cost Center`, `Start Date`). Unique among active fields of the same `field_type`. */
			name?: string | null;
			/** Data type and editor. `short_text`, `long_text`, `yes_no`, `single_select`, `multi_select`, `currency`, `currency_range`, `number`, `number_range`, `date`, `url`, `user`, `attachment`, `rich_text`, and the `*_hris` masked-PII variants. Only `single_select` and `multi_select` carry options —… */
			value_type?: string | null;
			/** If `true`, only users granted the matching `View Private` permission can see or edit this field's values. */
			private?: boolean | null;
			/** If `true`, a value must be supplied before the parent resource (job, offer, application, etc.) can be saved through the UI. The API still accepts blank values; enforcement happens at the form layer. */
			required?: boolean | null;
			/** Job and opening fields only. If `true`, edits to this field's value route through the job's approval workflow before taking effect. */
			require_approval?: boolean | null;
			/** Offer fields only. If `true`, changing this field's value on an existing offer creates a new offer version rather than mutating the current one in place. */
			trigger_new_version?: boolean | null;
			/** `true` when the field is in use; `false` after archival. Archived fields are still returned by default — pass `active=true` on `/v3/custom_fields` to filter to live fields only. */
			active?: boolean | null;
			/** Id of the Greenhouse user who last edited the field definition, or `null` if no edit has been recorded. */
			updated_by_id?: number | null;
			/** Greenhouse-managed semantic role for system-supplied fields (`employment_type`, `offer_documents`, `start_date`, `school_name`, `degree`, `discipline`, `offer_opening`). `null` for org-defined custom fields. */
			internal_type?: string | null;
			/** Job fields only. If `true`, the field's value is exposed on the public Job Board API alongside the job listing. */
			expose_in_job_board_api?: boolean | null;
			/** Greyed-out hint text shown inside an empty field input in the UI. */
			placeholder?: string | null;
			/** Stable lowercase identifier derived from `name` (e.g. `Cost Center` → `cost_center`). Use this — not `id` — as the canonical key when setting values via `custom_fields` on `/v3/jobs`, `/v3/offers`, `/v3/candidates`, and similar write endpoints. */
			name_key?: string | null;
			/** Helper text shown beneath the field label in the UI. Plain text, no markup. */
			description?: string | null;
			/** Application fields only. Restricts which applications the field appears on: `all_applications`, `candidate_applications` (applicants), or `prospect_applications`. `null` for non-application fields. */
			application_type?: string | null;
			/** Job fields only. If `true`, the field can only be edited through Harvest API calls — the UI renders it read-only. Mutually exclusive with `required`. */
			api_only?: boolean | null;
			/** Job fields only. If `true`, the field is included on the job-approval form so approvers see its value when reviewing the job. */
			use_for_job_approvals?: boolean | null;
			/** Job fields only. If `true`, the field's value flows onto the offer-approval form for jobs that route offers through approvals. */
			use_for_offer_approvals?: boolean | null;
			/** Merge token usable in offer letter templates (e.g. `{{CUSTOM_FIELD_NAME}}`). Returned for offer fields configured with a token; `null` otherwise. */
			template_token_string?: string | null;
			/** Default value applied when a new parent record is created without an explicit value for this field. Shape varies by `value_type` (string for text/url, number for currency/number, option id for single_select, ISO 8601 for date). */
			default_value?: Record<string, GreenhouseJsonValue> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customFields.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Resource this field attaches to. Drives which create/update request shape applies and which endpoints accept the field as a `custom_fields` value (e.g. `job` fields appear on `/v3/jobs`, `candidate` fields on `/v3/candidates`). */
		field_type?: string | null;
		/** Display priority within the field group on this `field_type`. Lower values render first; alias of `priority` in V1/V2. */
		sort_order?: number | null;
		/** Human-readable label shown to recruiters and hiring managers (e.g. `Cost Center`, `Start Date`). Unique among active fields of the same `field_type`. */
		name?: string | null;
		/** Data type and editor. `short_text`, `long_text`, `yes_no`, `single_select`, `multi_select`, `currency`, `currency_range`, `number`, `number_range`, `date`, `url`, `user`, `attachment`, `rich_text`, and the `*_hris` masked-PII variants. Only `single_select` and `multi_select` carry options —… */
		value_type?: string | null;
		/** If `true`, only users granted the matching `View Private` permission can see or edit this field's values. */
		private?: boolean | null;
		/** If `true`, a value must be supplied before the parent resource (job, offer, application, etc.) can be saved through the UI. The API still accepts blank values; enforcement happens at the form layer. */
		required?: boolean | null;
		/** Job and opening fields only. If `true`, edits to this field's value route through the job's approval workflow before taking effect. */
		require_approval?: boolean | null;
		/** Offer fields only. If `true`, changing this field's value on an existing offer creates a new offer version rather than mutating the current one in place. */
		trigger_new_version?: boolean | null;
		/** `true` when the field is in use; `false` after archival. Archived fields are still returned by default — pass `active=true` on `/v3/custom_fields` to filter to live fields only. */
		active?: boolean | null;
		/** Id of the Greenhouse user who last edited the field definition, or `null` if no edit has been recorded. */
		updated_by_id?: number | null;
		/** Greenhouse-managed semantic role for system-supplied fields (`employment_type`, `offer_documents`, `start_date`, `school_name`, `degree`, `discipline`, `offer_opening`). `null` for org-defined custom fields. */
		internal_type?: string | null;
		/** Job fields only. If `true`, the field's value is exposed on the public Job Board API alongside the job listing. */
		expose_in_job_board_api?: boolean | null;
		/** Greyed-out hint text shown inside an empty field input in the UI. */
		placeholder?: string | null;
		/** Stable lowercase identifier derived from `name` (e.g. `Cost Center` → `cost_center`). Use this — not `id` — as the canonical key when setting values via `custom_fields` on `/v3/jobs`, `/v3/offers`, `/v3/candidates`, and similar write endpoints. */
		name_key?: string | null;
		/** Helper text shown beneath the field label in the UI. Plain text, no markup. */
		description?: string | null;
		/** Application fields only. Restricts which applications the field appears on: `all_applications`, `candidate_applications` (applicants), or `prospect_applications`. `null` for non-application fields. */
		application_type?: string | null;
		/** Job fields only. If `true`, the field can only be edited through Harvest API calls — the UI renders it read-only. Mutually exclusive with `required`. */
		api_only?: boolean | null;
		/** Job fields only. If `true`, the field is included on the job-approval form so approvers see its value when reviewing the job. */
		use_for_job_approvals?: boolean | null;
		/** Job fields only. If `true`, the field's value flows onto the offer-approval form for jobs that route offers through approvals. */
		use_for_offer_approvals?: boolean | null;
		/** Merge token usable in offer letter templates (e.g. `{{CUSTOM_FIELD_NAME}}`). Returned for offer fields configured with a token; `null` otherwise. */
		template_token_string?: string | null;
		/** Default value applied when a new parent record is created without an explicit value for this field. Shape varies by `value_type` (string for text/url, number for currency/number, option id for single_select, ISO 8601 for date). */
		default_value?: Record<string, GreenhouseJsonValue> | null;
	};
	'defaultInterviewers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the user pre-selected as a default interviewer for this interview kit. References a `/v3/users` row. Only individual-user defaults appear here — defaults configured in the Greenhouse UI as interviewer groups or hiring-team roles are not returned by this endpoint. */
			user_id?: number | null;
			/** Id of the interview kit this default-interviewer assignment belongs to. References a `/v3/interview_kits` row; the kit is tied to one stage on one job's interview plan, so this id transitively scopes the assignment to a specific job and stage. */
			interview_kit_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'demographicAnswerOptions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the parent `demographic_question` this option belongs to. Options are scoped to a single question and never shared across questions. */
			demographic_question_id?: number | null;
			/** Display position within the parent question's choice list, ascending. Lower values render first; aliased from the underlying `priority` column. */
			sort_order?: number | null;
			/** `true` while the option is still selectable by applicants; `false` after it has been soft-removed. Inactive options are returned by default — pass `active=true` to filter to live options only. Past `demographic_answers` continue to reference inactive rows so historical applicant submissions stay… */
			active?: boolean | null;
			/** If `true`, selecting this option prompts the applicant for a free-text response (e.g. an `I prefer to self-describe` choice). The free-text content itself is not exposed via Harvest. */
			free_form?: boolean | null;
			/** Display label shown to applicants in the answer list (e.g. `Non-binary`, `I prefer to self-describe`). `null` on standard Greenhouse-supplied options whose label is rendered from a localized template rather than this column. */
			name?: string | null;
			/** `true` when this option represents a structured `I don't wish to answer` choice; prefer this flag over matching on `name` when classifying declines. `null` on custom-organization options where the flag was never set; treat `null` as not a decline. */
			decline_to_answer?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'demographicAnswers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the application this answer was submitted on. Demographic answers are scoped to a single application; if the same candidate applies to another job they re-answer the questionnaire and a new set of answers is created. */
			application_id?: number | null;
			/** Id of the `demographic_question` this answer responds to. One application produces at most one row per question per `demographic_answer_option`. */
			demographic_question_id?: number | null;
			/** Id of the `demographic_answer_option` the applicant selected. `null` when the applicant skipped the question, when the question is multi-select and this row carries only the free-form text, or when the option has since been hard-deleted. For multi-select questions one row is returned per chosen… */
			demographic_answer_option_id?: number | null;
			/** Applicant-supplied text for `free_form` answer options (e.g. an `Other — please describe` choice). `null` when the selected option is not marked free-form or when no text was entered. Highly sensitive self-identification data — handle with the same care as EEOC responses. */
			free_form_text?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'demographicQuestionSets.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Name of the demographic question set, unique within the organization among active sets. Used as the section header for the grouping when the set is attached to a job post or candidate survey. */
			title?: string | null;
			/** External-facing copy shown to applicants above the questions on a job post or candidate survey, explaining why the organization is collecting this data. Required once any question in the set is marked `required`; otherwise optional. */
			description?: string | null;
			/** `true` for sets currently in use; `false` after the set has been soft-removed (which also marks its `demographic_questions` inactive). Inactive sets are returned by default — pass `active=true` to filter to live sets only. Past applications continue to reference inactive sets so historical… */
			active?: boolean | null;
			/** Whether the set is available for selection on new job posts and candidate surveys. `true` and `null` both mean enabled (legacy rows predate the column and are treated as enabled); pass `enabled=false` to filter to sets the organization has explicitly disabled. */
			enabled?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'demographicQuestions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Position of this question within its `demographic_question_set`, ascending. Lower values render first; aliased from the underlying `priority` column. */
			sort_order?: number | null;
			/** `true` when the question is in use on its set; `false` after it has been soft-removed. Inactive questions are returned by default — pass `active=true` to filter to live questions only. Past `demographic_answers` continue to reference inactive rows so historical applicant submissions stay readable. */
			active?: boolean | null;
			/** Prompt text shown to applicants (e.g. `How would you describe your gender identity?`). `null` on standard Greenhouse-supplied questions where the displayed prompt is rendered by the candidate-facing application from a localized template rather than this column. */
			name?: string | null;
			/** Id of the `demographic_question_set` this question belongs to. A set is what gets attached to a job post or candidate survey; questions are scoped to one set and never shared across sets. `null` for legacy questions not yet associated with a set. */
			demographic_question_set_id?: number | null;
			/** If `true`, applicants must select an answer (or the auto-added `I don't wish to answer` option) before submitting the application. Standard Greenhouse-supplied questions return `null` since their requiredness is controlled at the question-set level. */
			required?: boolean | null;
			/** Shape of the answer the applicant can submit. `multi_value_single_select` is a single-choice question; `multi_value_multi_select` lets the applicant pick more than one option. Both types draw their choices from `/v3/demographic_answer_options?demographic_question_id={id}`. Free-text demographic… */
			answer_type?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'departments.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Display name of the department (e.g. `Engineering`, `Marketing`). */
		name?: string | null;
		/** Id of the parent department in the organization's department tree. `null` for top-level departments. References another `/v3/departments` row. */
		parent_id?: number | null;
		/** Partner-supplied identifier for the department, typically the matching id from an HRIS or other external system. Free-form string and `null` when no external id has been set. */
		external_id?: string | null;
		/** `external_id` of the parent department, for partners that key the department hierarchy by external id rather than Greenhouse id. Mirrors the `external_parent_id` accepted on create and update. `null` for top-level departments and when the parent has no external id set. */
		external_parent_id?: string | null;
	};
	'departments.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'departments.deleteMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'departments.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Display name of the department (e.g. `Engineering`, `Marketing`). */
			name?: string | null;
			/** Id of the parent department in the organization's department tree. `null` for top-level departments. References another `/v3/departments` row. */
			parent_id?: number | null;
			/** Partner-supplied identifier for the department, typically the matching id from an HRIS or other external system. Free-form string and `null` when no external id has been set. */
			external_id?: string | null;
			/** `external_id` of the parent department, for partners that key the department hierarchy by external id rather than Greenhouse id. Mirrors the `external_parent_id` accepted on create and update. `null` for top-level departments and when the parent has no external id set. */
			external_parent_id?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'departments.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Display name of the department (e.g. `Engineering`, `Marketing`). */
		name?: string | null;
		/** Id of the parent department in the organization's department tree. `null` for top-level departments. References another `/v3/departments` row. */
		parent_id?: number | null;
		/** Partner-supplied identifier for the department, typically the matching id from an HRIS or other external system. Free-form string and `null` when no external id has been set. */
		external_id?: string | null;
		/** `external_id` of the parent department, for partners that key the department hierarchy by external id rather than Greenhouse id. Mirrors the `external_parent_id` accepted on create and update. `null` for top-level departments and when the parent has no external id set. */
		external_parent_id?: string | null;
	};
	'departments.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'eeoc.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the application this EEOC response is attached to. Each application has at most one EEOC response. */
			application_id?: number | null;
			/** Id of the candidate (person) who submitted this response — the application's owner. */
			candidate_id?: number | null;
			/** Self-identified gender. `id` and `description` are `null` when the candidate skipped the question. The fixed enum values for `description` are `Male`, `Female`, and `Decline To Self Identify`. */
			gender?: {
				id?: number | null;
				description?: string | null;
			} | null;
			/** Self-identified race or ethnicity. `id` and `description` are `null` when the candidate skipped the question. The fixed enum values for `description` are `American Indian or Alaskan Native`, `Asian`, `Black or African American`, `Hispanic or Latino`, `White`, `Native Hawaiian or Other Pacific… */
			race?: {
				id?: number | null;
				description?: string | null;
			} | null;
			/** Self-identified protected-veteran status under VEVRAA. `id` and `description` are `null` when the candidate skipped the question. The fixed enum values for `description` are `I am not a protected veteran`, `I identify as one or more of the classifications of a protected veteran`, and `I don't… */
			veteran_status?: {
				id?: number | null;
				description?: string | null;
			} | null;
			/** Self-identified disability status under Section 503. `id` and `description` are `null` when the candidate skipped the question. The fixed enum values for `description` are `Yes, I have a disability, or have had one in the past`, `No, I do not have a disability and have not had one in the past`,… */
			disability_status?: {
				id?: number | null;
				description?: string | null;
			} | null;
			/** Timestamp the candidate submitted the EEOC questionnaire, in ISO 8601. `null` while the questionnaire has been requested but not yet responded to. */
			submitted_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'emailTemplates.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Notification category that determines where the template is offered in the UI and which merge tokens are valid. Values include `candidate_email`, `candidate_rejection`, `interviewer_invite`, `scorecard_reminder`, `extending_offer`, `candidate_auto_reply`, and the other entries of this enum.… */
			email_type?: string | null;
			/** Subject line sent on the email. May contain merge tokens (e.g. `{{CANDIDATE_FIRST_NAME}}`) that are substituted with live values at send time. */
			subject?: string | null;
			/** Plain-text body of the template, returned for templates whose notification type is plain text (e.g. `interviewer_invite`, `esignature_request`). `null` for HTML templates — see `html_body` instead. May contain merge tokens that are substituted at send time. */
			body?: string | null;
			/** Id of the Greenhouse user who owns this personal template. `null` for organization-wide templates, which are owned by the organization and available to every user who can send the template's `email_type`. */
			user_id?: number | null;
			/** Recruiter-facing label identifying the template in `Send email` dropdowns (e.g. `Reject - Phone Screen`, `Offer - Engineering`). Unique among active templates of the same `email_type` within the same owner scope. */
			name?: string | null;
			/** Internal note explaining when to use the template, shown to recruiters underneath the template name in the configuration UI. Plain text, not sent to candidates. */
			description?: string | null;
			/** Comma-separated list of additional email addresses that are CC'd on every send. `null` when no extra recipients are configured. Used in addition to — not instead of — `cc_recruiter` and `cc_coordinator`. */
			recipients?: string | null;
			/** If `true`, this template is the organization's default for its `email_type` and is preselected in any workflow that auto-attaches a template (e.g. candidate auto-replies, scorecard reminders). At most one template per `email_type` can be the default. */
			default?: boolean | null;
			/** HTML body of the template, returned for templates whose notification type is HTML (most candidate-facing types — see `NotificationType`). `null` for plain-text templates — see `body` instead. Sanitized server-side; may contain merge tokens substituted at send time. */
			html_body?: string | null;
			/** If `true`, the template is available to hiring plans for any office. If `false`, the template is scoped to a specific subset of offices configured on the template. `null` for legacy templates predating office scoping. */
			office_anywhere?: boolean | null;
			/** How the sender's address is resolved at send time. `user_email` uses a shared communal email address configured on the template, `organization_email` uses one of the org's verified global addresses, `my_email_address` substitutes the sending user's address, `inviter` is used for welcome emails… */
			from_type?: string | null;
			/** If `true`, the candidate's job recruiter is added to the `cc` list every time the template is sent, in addition to `recipients`. */
			cc_recruiter?: boolean | null;
			/** If `true`, the candidate's job coordinator is added to the `cc` list every time the template is sent, in addition to `recipients`. */
			cc_coordinator?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'focusCandidateAttributes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the interview kit this focus attribute belongs to. Focus attributes are configured per interview kit, so the same `job_candidate_attribute` may appear as a focus attribute on several kits within the same job. */
			interview_kit_id?: number | null;
			/** Id of the job's `job_candidate_attribute` (the per-job attribute catalogue entry on `/v3/job_candidate_attributes`) being marked as a focus attribute. The underlying attribute name and `candidate_attribute_type` live on that record. */
			job_candidate_attribute_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'futureJobPermissions.create':
		| {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				/** Id of the department this permission is scoped to. References a `/v3/departments` row. When both `department_id` and `office_id` are `null`, the permission applies to every future job in the organization; when set, only future jobs in this department (optionally combined with `office_id`) grant… */
				department_id?: number | null;
				/** Id of the user who will receive the role on matching future jobs. References a `/v3/users` row. */
				user_id?: number | null;
				/** Id of the office this permission is scoped to. References a `/v3/offices` row. When both `office_id` and `department_id` are `null`, the permission applies to every future job in the organization; when set, only future jobs in this office (optionally combined with `department_id`) grant the role. */
				office_id?: number | null;
				/** Id of the role the user gets on matching future jobs. From `GET /v3/user_roles`. */
				role_id?: number | null;
		  }
		| {
				/** Greenhouse accepted the call; it answered with no body. */ success: true;
		  };
	'futureJobPermissions.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'futureJobPermissions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the department this permission is scoped to. References a `/v3/departments` row. When both `department_id` and `office_id` are `null`, the permission applies to every future job in the organization; when set, only future jobs in this department (optionally combined with `office_id`) grant… */
			department_id?: number | null;
			/** Id of the user who will receive the role on matching future jobs. References a `/v3/users` row. */
			user_id?: number | null;
			/** Id of the office this permission is scoped to. References a `/v3/offices` row. When both `office_id` and `department_id` are `null`, the permission applies to every future job in the organization; when set, only future jobs in this office (optionally combined with `department_id`) grant the role. */
			office_id?: number | null;
			/** Id of the role the user gets on matching future jobs. From `GET /v3/user_roles`. */
			role_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'interviewKits.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this kit is configured on. */
			job_id?: number | null;
			/** Id of the `job_interview` slot this kit belongs to. Each slot on a job's interview plan has exactly one kit. */
			job_interview_id?: number | null;
			/** Current Interview Prep content surfaced to interviewers — instructions, exercises, and rubric notes for this slot on this job. Reflects edits made in the job's Interview Kit. If the kit has no override, falls back to the slot's default instructions; the `summary` and `instructions` fields on the… */
			exercises?: string | null;
			/** Whether the candidate's name and identifying details are hidden from graders on the scorecard for this slot. Only meaningful for take-home test slots; defaults to `false`. */
			anonymize_candidate?: boolean | null;
			/** Whether resumes are anonymized for reviewers at this slot. Only meaningful for Application Review and Hiring Manager Review slots and requires the organization to have resume anonymization enabled; defaults to `false`. */
			anonymize_resumes?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'interviewKits.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job this kit is configured on. */
		job_id?: number | null;
		/** Id of the `job_interview` slot this kit belongs to. Each slot on a job's interview plan has exactly one kit. */
		job_interview_id?: number | null;
		/** Current Interview Prep content surfaced to interviewers — instructions, exercises, and rubric notes for this slot on this job. Reflects edits made in the job's Interview Kit. If the kit has no override, falls back to the slot's default instructions; the `summary` and `instructions` fields on the… */
		exercises?: string | null;
		/** Whether the candidate's name and identifying details are hidden from graders on the scorecard for this slot. Only meaningful for take-home test slots; defaults to `false`. */
		anonymize_candidate?: boolean | null;
		/** Whether resumes are anonymized for reviewers at this slot. Only meaningful for Application Review and Hiring Manager Review slots and requires the organization to have resume anonymization enabled; defaults to `false`. */
		anonymize_resumes?: boolean | null;
	};
	'interviewMedia.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** ID of the interview that produced this media. `null` when the interview was deleted; these media are returned only when filtering by `application_ids`. */
			interview_id?: number | null;
			/** ID of the application associated with the interview when the media was created. */
			application_id?: number | null;
			/** Temporary download URL for the original interview video. The URL expires after 7 days, measured from when it is generated. `null` when no video is available. */
			video_url?: string | null;
			/** Temporary download URL for a JSON transcript. The URL expires after 7 days, measured from when it is generated. The downloaded object contains only an `entries` array; each entry contains only `speaker`, `text`, `starts`, and `ends`. The `starts` and `ends` values are seconds relative to the… */
			transcript_url?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'interviewerTags.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Label of the interviewer tag (surfaced as an Interviewer Group in the Greenhouse UI). Unique per organization and case sensitive; a user can be assigned to multiple tags, and scheduling flows filter the interviewer picker by these labels. */
			name?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'interviewers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the scheduled interview this row belongs to. References a `/v3/interviews` row; the same interview appears once per panel member. */
			interview_id?: number | null;
			/** Id of the Greenhouse user on the panel. References a `/v3/users` row. `null` when the panel member is an external attendee on the underlying calendar event whose email does not match a Greenhouse user — in that case the address surfaces in `email`. */
			user_id?: number | null;
			/** Id of the submitted scorecard recorded for this panel member on this interview. Greenhouse sets it when the scorecard is submitted, including when an admin submits on the interviewer's behalf (`submitter_id` then identifies the admin); draft scorecards never populate it. `null` means no… */
			scorecard_id?: number | null;
			/** Email address used to identify this panel member. When `user_id` is set, this returns the user's primary Greenhouse email; for external attendees without a Greenhouse user, this is the raw calendar invitee address. `null` only when neither is available. */
			email?: string | null;
			/** Panel member's RSVP on the calendar invite. `needs_action` is the default until the invitee responds; `accepted`, `tentative`, and `declined` mirror the calendar response. For Outlook 365 customers, accept/decline only syncs back after the interview is updated in Greenhouse or the external event… */
			response_status?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'interviews.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job this interview is on. */
		job_id?: number | null;
		/** Id of the application this interview is scheduled against. Use it to look up the candidate. */
		application_id?: number | null;
		/** Id of the job interview slot on the job's interview plan that this interview fulfills. Distinct from this interview's own `id`. */
		job_interview_id?: number | null;
		/** Interview start time, in ISO 8601. `null` for interviews that have not yet been scheduled (for example, assigned take-home tests or interviews awaiting candidate availability) and for all-day events — see `all_day_start_on`. */
		starts_at?: string | null;
		/** Interview end time, in ISO 8601. `null` when `starts_at` is also `null`, and for all-day events — see `all_day_end_on`. */
		ends_at?: string | null;
		/** Free-form location string copied from the calendar event (a room name, an address, or a meeting URL when the customer puts it in the location field). Use `video_conferencing_url` for the link generated by Greenhouse's video integrations. */
		location?: string | null;
		/** Lifecycle status of the interview. `to_be_scheduled` is the pre-schedule placeholder; `scheduled` is on the calendar; `awaiting_feedback` is past with scorecards outstanding; `complete` is past with all scorecards in; `collect_feedback` and `skipped` are alternative terminal states;… */
		status?: string | null;
		/** Id of the Greenhouse user who scheduled the interview (the organizer on the underlying calendar event). `null` for interviews not yet scheduled through a calendar integration. */
		organizer_id?: number | null;
		/** Timestamp the interview was first placed on a calendar through a Greenhouse calendaring integration (Google, Outlook, or Greenhouse Schedule), in ISO 8601. `null` for interviews that have never been scheduled via the calendar pipeline. */
		scheduled_at?: string | null;
		/** Start date of an all-day interview, in `YYYY-MM-DD`. Set instead of `starts_at`/`ends_at` when the underlying calendar event is an all-day event. `null` for time-bounded interviews. */
		all_day_start_on?: string | null;
		/** End date of an all-day interview, in `YYYY-MM-DD`. Set instead of `starts_at`/`ends_at` when the underlying calendar event is an all-day event. `null` for time-bounded interviews. */
		all_day_end_on?: string | null;
		/** Id of the calendar event on the organizer's calendar (Google Calendar event id, Outlook event id, etc.). Use this to correlate an interview with the event on the external calendar. `null` for interviews not yet pushed to an external calendar. */
		external_event_id?: string | null;
		/** Join URL for the interview's video conference, auto-populated by Greenhouse's Zoom, Google Meet, or Microsoft Teams integrations when one is attached during scheduling. `null` when no video conferencing was added. */
		video_conferencing_url?: string | null;
		/** Timestamp Greenhouse first recorded availability for this interview's stage on this application (used to compute time-to-schedule), in ISO 8601. `null` if availability has not been collected for the stage. */
		availability_received_at?: string | null;
		interviewers?: Array<{
			id?: number | null;
			user_id?: number | null;
			response_status?: string | null;
		}> | null;
		job_interview?: {
			id?: number | null;
			name?: string | null;
		} | null;
		organizer?: {
			id?: number | null;
			full_name?: string | null;
			email?: string | null;
			employee_id?: string | null;
		} | null;
	};
	'interviews.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'interviews.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this interview is on. */
			job_id?: number | null;
			/** Id of the application this interview is scheduled against. Use it to look up the candidate. */
			application_id?: number | null;
			/** Id of the job interview slot on the job's interview plan that this interview fulfills. Distinct from this interview's own `id`. */
			job_interview_id?: number | null;
			/** Interview start time, in ISO 8601. `null` for interviews that have not yet been scheduled (for example, assigned take-home tests or interviews awaiting candidate availability) and for all-day events — see `all_day_start_on`. */
			starts_at?: string | null;
			/** Interview end time, in ISO 8601. `null` when `starts_at` is also `null`, and for all-day events — see `all_day_end_on`. */
			ends_at?: string | null;
			/** Free-form location string copied from the calendar event (a room name, an address, or a meeting URL when the customer puts it in the location field). Use `video_conferencing_url` for the link generated by Greenhouse's video integrations. */
			location?: string | null;
			/** Lifecycle status of the interview. `to_be_scheduled` is the pre-schedule placeholder; `scheduled` is on the calendar; `awaiting_feedback` is past with scorecards outstanding; `complete` is past with all scorecards in; `collect_feedback` and `skipped` are alternative terminal states;… */
			status?: string | null;
			/** Id of the Greenhouse user who scheduled the interview (the organizer on the underlying calendar event). `null` for interviews not yet scheduled through a calendar integration. */
			organizer_id?: number | null;
			/** Timestamp the interview was first placed on a calendar through a Greenhouse calendaring integration (Google, Outlook, or Greenhouse Schedule), in ISO 8601. `null` for interviews that have never been scheduled via the calendar pipeline. */
			scheduled_at?: string | null;
			/** Start date of an all-day interview, in `YYYY-MM-DD`. Set instead of `starts_at`/`ends_at` when the underlying calendar event is an all-day event. `null` for time-bounded interviews. */
			all_day_start_on?: string | null;
			/** End date of an all-day interview, in `YYYY-MM-DD`. Set instead of `starts_at`/`ends_at` when the underlying calendar event is an all-day event. `null` for time-bounded interviews. */
			all_day_end_on?: string | null;
			/** Id of the calendar event on the organizer's calendar (Google Calendar event id, Outlook event id, etc.). Use this to correlate an interview with the event on the external calendar. `null` for interviews not yet pushed to an external calendar. */
			external_event_id?: string | null;
			/** Join URL for the interview's video conference, auto-populated by Greenhouse's Zoom, Google Meet, or Microsoft Teams integrations when one is attached during scheduling. `null` when no video conferencing was added. */
			video_conferencing_url?: string | null;
			/** Timestamp Greenhouse first recorded availability for this interview's stage on this application (used to compute time-to-schedule), in ISO 8601. `null` if availability has not been collected for the stage. */
			availability_received_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'interviews.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job this interview is on. */
		job_id?: number | null;
		/** Id of the application this interview is scheduled against. Use it to look up the candidate. */
		application_id?: number | null;
		/** Id of the job interview slot on the job's interview plan that this interview fulfills. Distinct from this interview's own `id`. */
		job_interview_id?: number | null;
		/** Interview start time, in ISO 8601. `null` for interviews that have not yet been scheduled (for example, assigned take-home tests or interviews awaiting candidate availability) and for all-day events — see `all_day_start_on`. */
		starts_at?: string | null;
		/** Interview end time, in ISO 8601. `null` when `starts_at` is also `null`, and for all-day events — see `all_day_end_on`. */
		ends_at?: string | null;
		/** Free-form location string copied from the calendar event (a room name, an address, or a meeting URL when the customer puts it in the location field). Use `video_conferencing_url` for the link generated by Greenhouse's video integrations. */
		location?: string | null;
		/** Lifecycle status of the interview. `to_be_scheduled` is the pre-schedule placeholder; `scheduled` is on the calendar; `awaiting_feedback` is past with scorecards outstanding; `complete` is past with all scorecards in; `collect_feedback` and `skipped` are alternative terminal states;… */
		status?: string | null;
		/** Id of the Greenhouse user who scheduled the interview (the organizer on the underlying calendar event). `null` for interviews not yet scheduled through a calendar integration. */
		organizer_id?: number | null;
		/** Timestamp the interview was first placed on a calendar through a Greenhouse calendaring integration (Google, Outlook, or Greenhouse Schedule), in ISO 8601. `null` for interviews that have never been scheduled via the calendar pipeline. */
		scheduled_at?: string | null;
		/** Start date of an all-day interview, in `YYYY-MM-DD`. Set instead of `starts_at`/`ends_at` when the underlying calendar event is an all-day event. `null` for time-bounded interviews. */
		all_day_start_on?: string | null;
		/** End date of an all-day interview, in `YYYY-MM-DD`. Set instead of `starts_at`/`ends_at` when the underlying calendar event is an all-day event. `null` for time-bounded interviews. */
		all_day_end_on?: string | null;
		/** Id of the calendar event on the organizer's calendar (Google Calendar event id, Outlook event id, etc.). Use this to correlate an interview with the event on the external calendar. `null` for interviews not yet pushed to an external calendar. */
		external_event_id?: string | null;
		/** Join URL for the interview's video conference, auto-populated by Greenhouse's Zoom, Google Meet, or Microsoft Teams integrations when one is attached during scheduling. `null` when no video conferencing was added. */
		video_conferencing_url?: string | null;
		/** Timestamp Greenhouse first recorded availability for this interview's stage on this application (used to compute time-to-schedule), in ISO 8601. `null` if availability has not been collected for the stage. */
		availability_received_at?: string | null;
		interviewers?: Array<{
			id?: number | null;
			user_id?: number | null;
			response_status?: string | null;
		}> | null;
	};
	'jobBoardCustomLocations.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Location string shown to job post creators in the per-board dropdown (e.g. `New York, NY`, `Remote (US)`). Site admins curate one row per line in the job board's location settings; the same `value` is used verbatim on `job_post_locations` rows whose `type` is `custom_list`. */
			value?: string | null;
			/** `true` while the location is selectable on new and edited job posts. Set to `false` after removal — historical `job_post_locations` rows that already reference this id are preserved so existing posts still resolve their displayable location. */
			active?: boolean | null;
			/** Id of the job board this location is scoped to. Custom locations are board-scoped — a given location belongs to exactly one board, and a post may only reference a custom location whose `greenhouse_job_board_id` matches its own. */
			greenhouse_job_board_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobBoards.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Display name shown to candidates at the top of this board's careers page (e.g. `Acme, Inc.`). Edited per board, so an organization with multiple boards can present a different brand on each. */
			company_name?: string | null;
			/** Globally unique slug that identifies this board in public URLs (e.g. `acme` in `https://job-boards.greenhouse.io/acme`). Tokens are reserved across all Greenhouse customers — a token freed by a deactivated organization is not automatically reusable. Always `internal` for the organization's… */
			url_token?: string | null;
			/** If `true`, this is the organization's internal job board — accessible only to signed-in employees and rendered through the internal-board iFrame. If `false`, the board is external (public careers site or syndicated integration). Every organization has exactly one internal board and may have many… */
			internal?: boolean | null;
			/** Publication state of the board. `draft` covers newly created and unpublished boards; their posts are not publicly viewable. `live` boards are published — only live boards serve traffic at `https://job-boards.greenhouse.io/{url_token}`, and a post on a non-live board returns 404 regardless of the… */
			status?: string | null;
			/** Sanitized HTML company description shown on the board's landing page above the list of open posts. Rendered with a limited element/attribute allowlist. `null` when unset. */
			about?: string | null;
			/** Sanitized HTML prepended to every job and prospect post on this board (the board's standardized post introduction). Use this to surface a board-wide company overview without editing each post. `null` when unset. Not included in `job_post.content`. To render a complete post, fetch this board via… */
			introduction?: string | null;
			/** Sanitized HTML appended to every job and prospect post on this board (the board's standardized post conclusion). Typically used for benefits, EEO statements, or apply-process notes. `null` when unset. Not included in `job_post.content`. To render a complete post, fetch this board via `GET… */
			conclusion?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobCandidateAttributes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this attribute belongs to. Each job has its own set of `job_candidate_attributes`; there is no org-wide attribute list. */
			job_id?: number | null;
			/** Id of the scorecard category that holds this attribute, from `GET /v3/candidate_attribute_types`. */
			candidate_attribute_type_id?: number | null;
			/** `true` when the attribute is in use on the job; `false` after it has been archived from the job's attribute list. Defaults to `true`. */
			active?: boolean | null;
			/** Display priority within the job's attribute list. Lower values sort first. `null` until a user manually reorders the attributes in the Greenhouse UI — newly added attributes have no explicit sort_order. */
			sort_order?: number | null;
			/** Display name of the attribute, such as `JavaScript` or `Leadership`. */
			name?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobHiringManagers.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the user designated as a hiring manager on the job. References a `/v3/users` row. The same user can be a hiring manager on multiple jobs. */
		user_id?: number | null;
		/** Id of the job this hiring-manager assignment belongs to. References a `/v3/jobs` row. */
		job_id?: number | null;
	};
	'jobHiringManagers.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'jobHiringManagers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the user designated as a hiring manager on the job. References a `/v3/users` row. The same user can be a hiring manager on multiple jobs. */
			user_id?: number | null;
			/** Id of the job this hiring-manager assignment belongs to. References a `/v3/jobs` row. */
			job_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobInterviewStages.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job whose interview plan this stage belongs to. */
			job_id?: number | null;
			/** Position of this stage within the job's interview plan, ascending. The first stage (typically `Application Review`) is `0`; `Offer` is always last. */
			sort_order?: number | null;
			/** Name of the stage as it appears on the job's interview plan (e.g. `Application Review`, `Phone Screen`, `Onsite`, `Offer`). `Application Review` and `Offer` are added to every plan; intermediate stages can be picked from the Greenhouse library or created custom per job. */
			name?: string | null;
			/** Whether the stage is on the job's current interview plan. Inactive stages are retained so that historical `application_stages` rows continue to resolve, but no new applications enter them. */
			active?: boolean | null;
			/** Number of days an application can stay in this stage before Greenhouse flags it with a dwell time alert for staying too long. `0` and `null` both mean the stage has no dwell time, so applications in it are never flagged. */
			dwell_time_days?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobInterviews.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the `job_interview_stage` this slot belongs to (the section of the job's interview plan, e.g. "Onsite"). */
			job_interview_stage_id?: number | null;
			/** Id of the job whose interview plan this slot is defined on. */
			job_id?: number | null;
			/** Position of this slot within its `job_interview_stage`, ascending. The first interview in the stage is `1`. */
			sort_order?: number | null;
			/** How the slot is fulfilled when a candidate hits the stage. `needs_scheduling` is a calendared interview that coordinators book against candidate availability; `take_home_test` is an asynchronous test sent through Greenhouse; `offer` is the offer step; `none` is a feedback-only slot (no… */
			scheduling_type?: string | null;
			/** Default length of the interview in minutes, used to seed the scheduler. `null` if not set on the slot. */
			duration?: number | null;
			/** Candidate-facing summary copied from the interview's default Interview Prep when the slot was added to the job. Snapshot only — edits made later in the job's Interview Kit are not reflected here; use the Interview Kits endpoint for the live value. */
			summary?: string | null;
			/** Interviewer-facing instructions copied from the interview's default Interview Prep when the slot was added to the job. Snapshot only — edits made later in the job's Interview Kit are not reflected here; use the Interview Kits endpoint for the live value. */
			instructions?: string | null;
			/** Name of the interview slot as it appears on the job's interview plan (e.g. "Recruiter Phone Screen", "Hiring Manager Interview"). */
			name?: string | null;
			/** Whether the slot is on the job's current interview plan. Inactive slots are retained for historical interviews that were scheduled against them but are not used for new applications. */
			active?: boolean | null;
			/** Whether interviewers must submit a scorecard for interviews scheduled against this slot. Only meaningful for `needs_scheduling` and `take_home_test` slots; `null` for `none` and `offer` slots, which never collect scorecards. */
			require_scorecard?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobNotes.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job this note is attached to. Job notes are always anchored to a single job and are not shared across jobs. */
		job_id?: number | null;
		/** Id of the Greenhouse user who authored the note. */
		user_id?: number | null;
		/** Free-text body of the note. Newline characters are stored verbatim and rendered as line breaks in the Greenhouse UI. */
		body?: string | null;
		/** Who can see this note. `admin_only_visible` is restricted to users with Job Admin or higher access on the job; `privately_visible` is further restricted to users with the "view and create private job notes" permission on the job. */
		visibility?: string | null;
	};
	'jobNotes.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'jobNotes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this note is attached to. Job notes are always anchored to a single job and are not shared across jobs. */
			job_id?: number | null;
			/** Id of the Greenhouse user who authored the note. */
			user_id?: number | null;
			/** Free-text body of the note. Newline characters are stored verbatim and rendered as line breaks in the Greenhouse UI. */
			body?: string | null;
			/** Who can see this note. `admin_only_visible` is restricted to users with Job Admin or higher access on the job; `privately_visible` is further restricted to users with the "view and create private job notes" permission on the job. */
			visibility?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobNotes.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job this note is attached to. Job notes are always anchored to a single job and are not shared across jobs. */
		job_id?: number | null;
		/** Id of the Greenhouse user who authored the note. */
		user_id?: number | null;
		/** Free-text body of the note. Newline characters are stored verbatim and rendered as line breaks in the Greenhouse UI. */
		body?: string | null;
		/** Who can see this note. `admin_only_visible` is restricted to users with Job Admin or higher access on the job; `privately_visible` is further restricted to users with the "view and create private job notes" permission on the job. */
		visibility?: string | null;
	};
	'jobOwners.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the job this hiring-team assignment belongs to. References a `/v3/jobs` row. */
		job_id?: number | null;
		/** Id of the user assigned to the job in this role. References a `/v3/users` row. The same user can hold multiple roles on the same job; each role is a separate row. */
		user_id?: number | null;
		/** Hiring-team role this user holds on the job. One of `sourcer`, `recruiter`, or `coordinator`. Hiring managers are exposed on the separate `/v3/job_hiring_managers` endpoint. */
		type?: string | null;
		/** If `true`, this user is the responsible recruiter or coordinator for the job — the default assignee for new applications created against this job. Always `false` for `sourcer` rows, which do not carry candidate responsibility. */
		responsible?: boolean | null;
	};
	'jobOwners.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'jobOwners.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this hiring-team assignment belongs to. References a `/v3/jobs` row. */
			job_id?: number | null;
			/** Id of the user assigned to the job in this role. References a `/v3/users` row. The same user can hold multiple roles on the same job; each role is a separate row. */
			user_id?: number | null;
			/** Hiring-team role this user holds on the job. One of `sourcer`, `recruiter`, or `coordinator`. Hiring managers are exposed on the separate `/v3/job_hiring_managers` endpoint. */
			type?: string | null;
			/** If `true`, this user is the responsible recruiter or coordinator for the job — the default assignee for new applications created against this job. Always `false` for `sourcer` rows, which do not carry candidate responsibility. */
			responsible?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobPostLocations.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Free-text location string shown on the job post (e.g. `New York, NY`, `Remote (US)`). Populated when `type` is `free_text`; `null` for `office` and `custom_list` rows, where the displayable text is resolved from the linked `office` or `job_board_custom_location` instead. */
		plain_text_location?: string | null;
		/** Id of the organization office this location resolves to. Populated when `type` is `office`; `null` otherwise. Cross-reference with `/v3/offices` to fetch the office name and address. */
		office_id?: number | null;
		/** How this location is sourced. `free_text` is an admin-typed string in `plain_text_location`; `office` references an organization office via `office_id`; `custom_list` references a board-scoped custom location via `custom_location_id`. Drives which of the three id/text fields is populated and is… */
		type?: string | null;
		/** Id of the `job_post` this location is attached to. A single post can have multiple `job_post_locations` rows — one per location it's published in (e.g. `San Francisco`, `Remote (US)`, `New York` on one multi-location post). */
		job_post_id?: number | null;
		/** Id of the `job_board_custom_locations` row this location resolves to. Populated when `type` is `custom_list`; `null` otherwise. Custom locations are board-scoped — confirm the parent post lives on the same `job_board_id` before reusing an id. */
		custom_location_id?: number | null;
	};
	'jobPostLocations.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'jobPostLocations.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Free-text location string shown on the job post (e.g. `New York, NY`, `Remote (US)`). Populated when `type` is `free_text`; `null` for `office` and `custom_list` rows, where the displayable text is resolved from the linked `office` or `job_board_custom_location` instead. */
			plain_text_location?: string | null;
			/** Id of the organization office this location resolves to. Populated when `type` is `office`; `null` otherwise. Cross-reference with `/v3/offices` to fetch the office name and address. */
			office_id?: number | null;
			/** How this location is sourced. `free_text` is an admin-typed string in `plain_text_location`; `office` references an organization office via `office_id`; `custom_list` references a board-scoped custom location via `custom_location_id`. Drives which of the three id/text fields is populated and is… */
			type?: string | null;
			/** Id of the `job_post` this location is attached to. A single post can have multiple `job_post_locations` rows — one per location it's published in (e.g. `San Francisco`, `Remote (US)`, `New York` on one multi-location post). */
			job_post_id?: number | null;
			/** Id of the `job_board_custom_locations` row this location resolves to. Populated when `type` is `custom_list`; `null` otherwise. Custom locations are board-scoped — confirm the parent post lives on the same `job_board_id` before reusing an id. */
			custom_location_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobPostSearchableLocations.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job post this location belongs to. Use it with `GET /v3/job_posts` to look up the post, or as `job_post_ids` to filter this endpoint. */
			job_post_id?: number | null;
			/** Human-readable display string for the full location, typically `"City, Region, Country"` (for example, `"Chicago, IL, United States"`). */
			location?: string | null;
			/** City of the location. */
			city?: string | null;
			/** Abbreviated region (state or province) code, for example `"IL"`. */
			region_short_name?: string | null;
			/** Full region (state or province) name, for example `"Illinois"`. */
			region_long_name?: string | null;
			/** Postal or ZIP code of the location. */
			postal_code?: string | null;
			/** County (or equivalent administrative subdivision) of the location. */
			county?: string | null;
			/** Two-letter ISO 3166-1 alpha-2 country code, for example `"US"`. */
			country_short_name?: string | null;
			/** Full country name, for example `"United States"`. */
			country_long_name?: string | null;
			/** Latitude of the location in decimal degrees. */
			latitude?: number | null;
			/** Longitude of the location in decimal degrees. */
			longitude?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobPosts.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Public-facing title shown to candidates on the job board (e.g. `Senior Backend Engineer, Remote`). Distinct from the internal `job.name` — a single job can have several posts with different titles, one per board, language, or geography. */
		title?: string | null;
		/** If `true`, the post lives on an internal job board and is visible only to existing employees signed in to the internal board. If `false`, the post is external and lives on a public-facing `job_board`. Set by the board the post is associated with at create time. */
		internal?: boolean | null;
		/** If `true`, the post has not been deleted. Deleted posts are excluded by default; pass `active=false` on the list endpoint to retrieve them. */
		active?: boolean | null;
		/** If `true`, the post is published (`job_application_status` is `live`) and its job board is also live. A post on an unpublished board is **not** `live` — its `public_url` returns a 404 until the board is enabled. */
		live?: boolean | null;
		/** If `true`, the post is currently featured on the organization's internal job board and surfaces in the weekly internal-jobs email. Only internal posts can be featured, and at most three can be featured at a time. */
		featured?: boolean | null;
		/** Timestamp the post first transitioned to `live`, in ISO 8601. `null` for posts that have never been published. */
		first_published_at?: string | null;
		/** HTML body of the post. For posts on an internal job board, this is the internal-only body; for external posts, this is the body shown to candidates. Sanitized server-side — only a limited element/attribute allowlist (including `iframe`, `video`, `source`) survives. `null` while the post is still… */
		content?: string | null;
		/** ISO 639-1 locale of the post, used to render the candidate-facing application form in the matching language (e.g. `en`, `fr`, `ja`). `null` when no locale has been chosen. */
		language?: string | null;
		/** Canonical public URL of the post on its job board, including the `gh_jid` tracking parameter. `null` when the post has no associated job board or the board has no public URL configured. */
		public_url?: string | null;
		/** Id of the demographic question set surfaced to candidates on this post for diversity, equity, and inclusion (DE&I) reporting. `null` when the post does not collect demographic data. */
		demographic_question_set_id?: number | null;
		/** Id of the parent job (requisition) this post belongs to. A single job can have multiple posts; the job is the source of truth for the hiring team, openings, and interview plan. */
		job_id?: number | null;
		/** Id of the `job_board` this post is published to. Resolves to either an external (careers site, syndicated board) or internal job board depending on `internal`. Each post belongs to exactly one board at a time. */
		job_board_id?: number | null;
		/** Application form questions presented to candidates on this post, including default questions (resume, cover letter, basic info) and any custom questions configured by the hiring team. Ordered as they appear on the form. */
		questions?: Array<{
			/** Id of the question. `null` for default questions that are rendered from configuration rather than persisted per post (e.g. the built-in `first_name` field). */
			id?: number | null;
			/** Help text shown below the question label to give candidates additional context. `null` when no help text is set. */
			description?: string | null;
			/** Input type the candidate uses to answer. `short_text` and `long_text` are free-text inputs, `single_select` and `multi_select` use the `options` array, `boolean` is a yes/no, `attachment` accepts a file upload, and `hidden` is set programmatically without rendering a field. */
			answer_type?: string | null;
			/** If `true`, the candidate must answer this question to submit the application. `null` for default questions whose required-ness is driven by board-level configuration. */
			required?: boolean | null;
			/** If `true`, answers to this question are visible only to users with explicit access (e.g. private notes, API-only questions). Defaults to `false`. */
			private?: boolean | null;
			/** Human-readable label rendered above the input on the application form. */
			label?: string | null;
			/** Stable form-field name used when submitting an application (e.g. `question_42` for a custom question, `first_name` for a default field). Use this when mapping responses back to a question. */
			name?: string | null;
			/** Selectable answer options for `single_select` and `multi_select` questions. Empty for other answer types. */
			options?: Array<{
				/** Id of the option, stable across edits to the option label. */
				id?: number | null;
				/** Human-readable text shown to the candidate for this option. */
				label?: string | null;
			}> | null;
		}> | null;
	};
	'jobPosts.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Public-facing title shown to candidates on the job board (e.g. `Senior Backend Engineer, Remote`). Distinct from the internal `job.name` — a single job can have several posts with different titles, one per board, language, or geography. */
			title?: string | null;
			/** If `true`, the post lives on an internal job board and is visible only to existing employees signed in to the internal board. If `false`, the post is external and lives on a public-facing `job_board`. Set by the board the post is associated with at create time. */
			internal?: boolean | null;
			/** If `true`, the post has not been deleted. Deleted posts are excluded by default; pass `active=false` on the list endpoint to retrieve them. */
			active?: boolean | null;
			/** If `true`, the post is published (`job_application_status` is `live`) and its job board is also live. A post on an unpublished board is **not** `live` — its `public_url` returns a 404 until the board is enabled. */
			live?: boolean | null;
			/** If `true`, the post is currently featured on the organization's internal job board and surfaces in the weekly internal-jobs email. Only internal posts can be featured, and at most three can be featured at a time. */
			featured?: boolean | null;
			/** Timestamp the post first transitioned to `live`, in ISO 8601. `null` for posts that have never been published. */
			first_published_at?: string | null;
			/** HTML body of the post. For posts on an internal job board, this is the internal-only body; for external posts, this is the body shown to candidates. Sanitized server-side — only a limited element/attribute allowlist (including `iframe`, `video`, `source`) survives. `null` while the post is still… */
			content?: string | null;
			/** ISO 639-1 locale of the post, used to render the candidate-facing application form in the matching language (e.g. `en`, `fr`, `ja`). `null` when no locale has been chosen. */
			language?: string | null;
			/** Canonical public URL of the post on its job board, including the `gh_jid` tracking parameter. `null` when the post has no associated job board or the board has no public URL configured. */
			public_url?: string | null;
			/** Id of the demographic question set surfaced to candidates on this post for diversity, equity, and inclusion (DE&I) reporting. `null` when the post does not collect demographic data. */
			demographic_question_set_id?: number | null;
			/** Id of the parent job (requisition) this post belongs to. A single job can have multiple posts; the job is the source of truth for the hiring team, openings, and interview plan. */
			job_id?: number | null;
			/** Id of the `job_board` this post is published to. Resolves to either an external (careers site, syndicated board) or internal job board depending on `internal`. Each post belongs to exactly one board at a time. */
			job_board_id?: number | null;
			/** Application form questions presented to candidates on this post, including default questions (resume, cover letter, basic info) and any custom questions configured by the hiring team. Ordered as they appear on the form. */
			questions?: Array<{
				/** Id of the question. `null` for default questions that are rendered from configuration rather than persisted per post (e.g. the built-in `first_name` field). */
				id?: number | null;
				/** Help text shown below the question label to give candidates additional context. `null` when no help text is set. */
				description?: string | null;
				/** Input type the candidate uses to answer. `short_text` and `long_text` are free-text inputs, `single_select` and `multi_select` use the `options` array, `boolean` is a yes/no, `attachment` accepts a file upload, and `hidden` is set programmatically without rendering a field. */
				answer_type?: string | null;
				/** If `true`, the candidate must answer this question to submit the application. `null` for default questions whose required-ness is driven by board-level configuration. */
				required?: boolean | null;
				/** If `true`, answers to this question are visible only to users with explicit access (e.g. private notes, API-only questions). Defaults to `false`. */
				private?: boolean | null;
				/** Human-readable label rendered above the input on the application form. */
				label?: string | null;
				/** Stable form-field name used when submitting an application (e.g. `question_42` for a custom question, `first_name` for a default field). Use this when mapping responses back to a question. */
				name?: string | null;
				/** Selectable answer options for `single_select` and `multi_select` questions. Empty for other answer types. */
				options?: Array<{
					/** Id of the option, stable across edits to the option label. */
					id?: number | null;
					/** Human-readable text shown to the candidate for this option. */
					label?: string | null;
				}> | null;
			}> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobPosts.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Public-facing title shown to candidates on the job board (e.g. `Senior Backend Engineer, Remote`). Distinct from the internal `job.name` — a single job can have several posts with different titles, one per board, language, or geography. */
		title?: string | null;
		/** If `true`, the post lives on an internal job board and is visible only to existing employees signed in to the internal board. If `false`, the post is external and lives on a public-facing `job_board`. Set by the board the post is associated with at create time. */
		internal?: boolean | null;
		/** If `true`, the post has not been deleted. Deleted posts are excluded by default; pass `active=false` on the list endpoint to retrieve them. */
		active?: boolean | null;
		/** If `true`, the post is published (`job_application_status` is `live`) and its job board is also live. A post on an unpublished board is **not** `live` — its `public_url` returns a 404 until the board is enabled. */
		live?: boolean | null;
		/** If `true`, the post is currently featured on the organization's internal job board and surfaces in the weekly internal-jobs email. Only internal posts can be featured, and at most three can be featured at a time. */
		featured?: boolean | null;
		/** Timestamp the post first transitioned to `live`, in ISO 8601. `null` for posts that have never been published. */
		first_published_at?: string | null;
		/** HTML body of the post. For posts on an internal job board, this is the internal-only body; for external posts, this is the body shown to candidates. Sanitized server-side — only a limited element/attribute allowlist (including `iframe`, `video`, `source`) survives. `null` while the post is still… */
		content?: string | null;
		/** ISO 639-1 locale of the post, used to render the candidate-facing application form in the matching language (e.g. `en`, `fr`, `ja`). `null` when no locale has been chosen. */
		language?: string | null;
		/** Canonical public URL of the post on its job board, including the `gh_jid` tracking parameter. `null` when the post has no associated job board or the board has no public URL configured. */
		public_url?: string | null;
		/** Id of the demographic question set surfaced to candidates on this post for diversity, equity, and inclusion (DE&I) reporting. `null` when the post does not collect demographic data. */
		demographic_question_set_id?: number | null;
		/** Id of the parent job (requisition) this post belongs to. A single job can have multiple posts; the job is the source of truth for the hiring team, openings, and interview plan. */
		job_id?: number | null;
		/** Id of the `job_board` this post is published to. Resolves to either an external (careers site, syndicated board) or internal job board depending on `internal`. Each post belongs to exactly one board at a time. */
		job_board_id?: number | null;
		/** Application form questions presented to candidates on this post, including default questions (resume, cover letter, basic info) and any custom questions configured by the hiring team. Ordered as they appear on the form. */
		questions?: Array<{
			/** Id of the question. `null` for default questions that are rendered from configuration rather than persisted per post (e.g. the built-in `first_name` field). */
			id?: number | null;
			/** Help text shown below the question label to give candidates additional context. `null` when no help text is set. */
			description?: string | null;
			/** Input type the candidate uses to answer. `short_text` and `long_text` are free-text inputs, `single_select` and `multi_select` use the `options` array, `boolean` is a yes/no, `attachment` accepts a file upload, and `hidden` is set programmatically without rendering a field. */
			answer_type?: string | null;
			/** If `true`, the candidate must answer this question to submit the application. `null` for default questions whose required-ness is driven by board-level configuration. */
			required?: boolean | null;
			/** If `true`, answers to this question are visible only to users with explicit access (e.g. private notes, API-only questions). Defaults to `false`. */
			private?: boolean | null;
			/** Human-readable label rendered above the input on the application form. */
			label?: string | null;
			/** Stable form-field name used when submitting an application (e.g. `question_42` for a custom question, `first_name` for a default field). Use this when mapping responses back to a question. */
			name?: string | null;
			/** Selectable answer options for `single_select` and `multi_select` questions. Empty for other answer types. */
			options?: Array<{
				/** Id of the option, stable across edits to the option label. */
				id?: number | null;
				/** Human-readable text shown to the candidate for this option. */
				label?: string | null;
			}> | null;
		}> | null;
	};
	'jobs.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Internal job title shown to the hiring team in Greenhouse (e.g. `Senior Backend Engineer`). Distinct from the external-facing title on each `job_post`. */
		name?: string | null;
		/** Partner-supplied external identifier for the requisition (e.g. an HRIS or ATS code). Free-form string, not unique across the organization, and `null` when no external id has been set. */
		requisition_id?: string | null;
		/** Internal HTML notes about the job, surfaced to the hiring team in the Greenhouse UI. Not exposed on public job posts. */
		notes?: string | null;
		/** If `true`, the job is restricted to users explicitly granted access on the Hiring Team. The legacy Confidential Jobs feature has been sunset — this flag cannot be set on new jobs and is preserved for jobs that already had it enabled. */
		confidential?: boolean | null;
		/** Lifecycle status of the job. `draft` while it is being scaffolded, `open` once it has at least one open opening, and `closed` after every opening is closed. A job moves to `closed` automatically when its last open opening is closed via `PATCH /v3/openings/{id}`. */
		status?: string | null;
		/** Timestamp the job first transitioned to `open`, in ISO 8601. `null` while the job is still in `draft`. */
		opened_at?: string | null;
		/** Timestamp the job most recently transitioned to `closed`, in ISO 8601. `null` for jobs that are still `open` or `draft`. */
		closed_at?: string | null;
		/** If `true`, this job is a template used as the source for new jobs rather than a real requisition. Templates do not accept applications; reference them via `template_job_id` on `POST /v3/jobs`. */
		is_template?: boolean | null;
		/** Id of the job (typically a template) this job was copied from on creation. `null` when the job was not created from another job. */
		copied_from_id?: number | null;
		/** Id of the department this job is assigned to. `null` when no department is set. */
		department_id?: number | null;
		/** `external_id` of the department this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_department_id` accepted on create and update. `null` when no department is set or the department has no external id. */
		external_department_id?: string | null;
		/** Ids of the offices this job is assigned to. A job can span multiple offices; empty array or `null` when no offices are set. */
		office_ids?: Array<number> | null;
		/** `external_id`s of the offices this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
		external_office_ids?: Array<string> | null;
		/** Job custom field values keyed by each field's `name_key`. Only includes fields that apply to this job's offices and departments, by the same rules the Job Info page uses. A field restricted to offices or departments (see `GET /v3/custom_field_offices` and `GET /v3/custom_field_departments`) is… */
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'jobs.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'jobs.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Internal job title shown to the hiring team in Greenhouse (e.g. `Senior Backend Engineer`). Distinct from the external-facing title on each `job_post`. */
			name?: string | null;
			/** Partner-supplied external identifier for the requisition (e.g. an HRIS or ATS code). Free-form string, not unique across the organization, and `null` when no external id has been set. */
			requisition_id?: string | null;
			/** Internal HTML notes about the job, surfaced to the hiring team in the Greenhouse UI. Not exposed on public job posts. */
			notes?: string | null;
			/** If `true`, the job is restricted to users explicitly granted access on the Hiring Team. The legacy Confidential Jobs feature has been sunset — this flag cannot be set on new jobs and is preserved for jobs that already had it enabled. */
			confidential?: boolean | null;
			/** Lifecycle status of the job. `draft` while it is being scaffolded, `open` once it has at least one open opening, and `closed` after every opening is closed. A job moves to `closed` automatically when its last open opening is closed via `PATCH /v3/openings/{id}`. */
			status?: string | null;
			/** Timestamp the job first transitioned to `open`, in ISO 8601. `null` while the job is still in `draft`. */
			opened_at?: string | null;
			/** Timestamp the job most recently transitioned to `closed`, in ISO 8601. `null` for jobs that are still `open` or `draft`. */
			closed_at?: string | null;
			/** If `true`, this job is a template used as the source for new jobs rather than a real requisition. Templates do not accept applications; reference them via `template_job_id` on `POST /v3/jobs`. */
			is_template?: boolean | null;
			/** Id of the job (typically a template) this job was copied from on creation. `null` when the job was not created from another job. */
			copied_from_id?: number | null;
			/** Id of the department this job is assigned to. `null` when no department is set. */
			department_id?: number | null;
			/** `external_id` of the department this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_department_id` accepted on create and update. `null` when no department is set or the department has no external id. */
			external_department_id?: string | null;
			/** Ids of the offices this job is assigned to. A job can span multiple offices; empty array or `null` when no offices are set. */
			office_ids?: Array<number> | null;
			/** `external_id`s of the offices this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
			external_office_ids?: Array<string> | null;
			/** Job custom field values keyed by each field's `name_key`. Only includes fields that apply to this job's offices and departments, by the same rules the Job Info page uses. A field restricted to offices or departments (see `GET /v3/custom_field_offices` and `GET /v3/custom_field_departments`) is… */
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobs.search': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Internal job title shown to the hiring team in Greenhouse (e.g. `Senior Backend Engineer`). Distinct from the external-facing title on each `job_post`. */
			name?: string | null;
			/** Partner-supplied external identifier for the requisition (e.g. an HRIS or ATS code). Free-form string, not unique across the organization, and `null` when no external id has been set. */
			requisition_id?: string | null;
			/** Internal HTML notes about the job, surfaced to the hiring team in the Greenhouse UI. Not exposed on public job posts. */
			notes?: string | null;
			/** If `true`, the job is restricted to users explicitly granted access on the Hiring Team. The legacy Confidential Jobs feature has been sunset — this flag cannot be set on new jobs and is preserved for jobs that already had it enabled. */
			confidential?: boolean | null;
			/** Lifecycle status of the job. `draft` while it is being scaffolded, `open` once it has at least one open opening, and `closed` after every opening is closed. A job moves to `closed` automatically when its last open opening is closed via `PATCH /v3/openings/{id}`. */
			status?: string | null;
			/** Timestamp the job first transitioned to `open`, in ISO 8601. `null` while the job is still in `draft`. */
			opened_at?: string | null;
			/** Timestamp the job most recently transitioned to `closed`, in ISO 8601. `null` for jobs that are still `open` or `draft`. */
			closed_at?: string | null;
			/** If `true`, this job is a template used as the source for new jobs rather than a real requisition. Templates do not accept applications; reference them via `template_job_id` on `POST /v3/jobs`. */
			is_template?: boolean | null;
			/** Id of the job (typically a template) this job was copied from on creation. `null` when the job was not created from another job. */
			copied_from_id?: number | null;
			/** Id of the department this job is assigned to. `null` when no department is set. */
			department_id?: number | null;
			/** `external_id` of the department this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_department_id` accepted on create and update. `null` when no department is set or the department has no external id. */
			external_department_id?: string | null;
			/** Ids of the offices this job is assigned to. A job can span multiple offices; empty array or `null` when no offices are set. */
			office_ids?: Array<number> | null;
			/** `external_id`s of the offices this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
			external_office_ids?: Array<string> | null;
			/** Job custom field values keyed by each field's `name_key`. Only includes fields that apply to this job's offices and departments, by the same rules the Job Info page uses. A field restricted to offices or departments (see `GET /v3/custom_field_offices` and `GET /v3/custom_field_departments`) is… */
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'jobs.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Internal job title shown to the hiring team in Greenhouse (e.g. `Senior Backend Engineer`). Distinct from the external-facing title on each `job_post`. */
		name?: string | null;
		/** Partner-supplied external identifier for the requisition (e.g. an HRIS or ATS code). Free-form string, not unique across the organization, and `null` when no external id has been set. */
		requisition_id?: string | null;
		/** Internal HTML notes about the job, surfaced to the hiring team in the Greenhouse UI. Not exposed on public job posts. */
		notes?: string | null;
		/** If `true`, the job is restricted to users explicitly granted access on the Hiring Team. The legacy Confidential Jobs feature has been sunset — this flag cannot be set on new jobs and is preserved for jobs that already had it enabled. */
		confidential?: boolean | null;
		/** Lifecycle status of the job. `draft` while it is being scaffolded, `open` once it has at least one open opening, and `closed` after every opening is closed. A job moves to `closed` automatically when its last open opening is closed via `PATCH /v3/openings/{id}`. */
		status?: string | null;
		/** Timestamp the job first transitioned to `open`, in ISO 8601. `null` while the job is still in `draft`. */
		opened_at?: string | null;
		/** Timestamp the job most recently transitioned to `closed`, in ISO 8601. `null` for jobs that are still `open` or `draft`. */
		closed_at?: string | null;
		/** If `true`, this job is a template used as the source for new jobs rather than a real requisition. Templates do not accept applications; reference them via `template_job_id` on `POST /v3/jobs`. */
		is_template?: boolean | null;
		/** Id of the job (typically a template) this job was copied from on creation. `null` when the job was not created from another job. */
		copied_from_id?: number | null;
		/** Id of the department this job is assigned to. `null` when no department is set. */
		department_id?: number | null;
		/** `external_id` of the department this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_department_id` accepted on create and update. `null` when no department is set or the department has no external id. */
		external_department_id?: string | null;
		/** Ids of the offices this job is assigned to. A job can span multiple offices; empty array or `null` when no offices are set. */
		office_ids?: Array<number> | null;
		/** `external_id`s of the offices this job is assigned to, for partners that reconcile jobs against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
		external_office_ids?: Array<string> | null;
		/** Job custom field values keyed by each field's `name_key`. Only includes fields that apply to this job's offices and departments, by the same rules the Job Info page uses. A field restricted to offices or departments (see `GET /v3/custom_field_offices` and `GET /v3/custom_field_departments`) is… */
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'notes.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the candidate this note is attached to. Notes are always anchored to a candidate; `application_id` is an optional second anchor for application-scoped notes. */
		candidate_id?: number | null;
		/** Id of the application this note is attached to, when the note was authored against a specific application (for example a stage transition or a feedback note). `null` for candidate-level notes that are not tied to any single application. */
		application_id?: number | null;
		/** Free-text body of the note. `@`-mentions are rendered as plain user names; use `body_with_tags` for the version that preserves mention markup. Newline characters are stored verbatim and rendered as line breaks in the Greenhouse UI. */
		body?: string | null;
		/** Subject line on the note. Always populated for `EMAIL` notes; usually `null` for other types. */
		subject?: string | null;
		/** Note classification. `NOTE` and `EMAIL` are user-authored candidate notes and logged emails; `ACTIVITY` covers system-generated activity feed entries plus partner-logged activities. Other values (`INTERVIEW`, `FEEDBACK`, `TOUCHPOINT`, `FOLLOW_UP`, `TAKE_HOME_TEST`, `LINKEDIN_NOTE`,… */
		type?: string | null;
		/** Id of the Greenhouse user who authored the note. `null` for notes generated by the system rather than a specific user. */
		user_id?: number | null;
		/** Comma-separated list of `From` addresses on the logged email. Only populated when `type` is `EMAIL`. */
		email_from?: string | null;
		/** Comma-separated list of `To` addresses on the logged email. Only populated when `type` is `EMAIL`. */
		email_to?: string | null;
		/** `Cc` addresses on the logged email, one entry per recipient. Only populated when `type` is `EMAIL`. */
		email_cc?: Array<string> | null;
		/** Stable de-duplication key set when the note was created by a bulk import or migration. `null` for notes authored through the UI or Harvest. Use it to detect re-runs of the same import. */
		import_hash?: string | null;
		/** `body` with `@`-mentions rendered as embedded user tags (e.g. `@[User Name](user:123)`) instead of plain user names, for partners that need to resolve mentioned users. */
		body_with_tags?: string | null;
		/** Who can see this note. `publicly_visible` is visible to anyone with access to the candidate, `privately_visible` is restricted to users with the "see private notes" permission, and `admin_only_visible` is restricted to Job Admins and Site Admins. Defaults to `admin_only_visible` on create. */
		visibility?: string | null;
		/** File names of attachments on the logged email, one entry per attachment, when the source captured them. Only populated when `type` is `EMAIL`. */
		email_attachment_file_names?: Array<string> | null;
	};
	'notes.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'notes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the candidate this note is attached to. Notes are always anchored to a candidate; `application_id` is an optional second anchor for application-scoped notes. */
			candidate_id?: number | null;
			/** Id of the application this note is attached to, when the note was authored against a specific application (for example a stage transition or a feedback note). `null` for candidate-level notes that are not tied to any single application. */
			application_id?: number | null;
			/** Free-text body of the note. `@`-mentions are rendered as plain user names; use `body_with_tags` for the version that preserves mention markup. Newline characters are stored verbatim and rendered as line breaks in the Greenhouse UI. */
			body?: string | null;
			/** Subject line on the note. Always populated for `EMAIL` notes; usually `null` for other types. */
			subject?: string | null;
			/** Note classification. `NOTE` and `EMAIL` are user-authored candidate notes and logged emails; `ACTIVITY` covers system-generated activity feed entries plus partner-logged activities. Other values (`INTERVIEW`, `FEEDBACK`, `TOUCHPOINT`, `FOLLOW_UP`, `TAKE_HOME_TEST`, `LINKEDIN_NOTE`,… */
			type?: string | null;
			/** Id of the Greenhouse user who authored the note. `null` for notes generated by the system rather than a specific user. */
			user_id?: number | null;
			/** Comma-separated list of `From` addresses on the logged email. Only populated when `type` is `EMAIL`. */
			email_from?: string | null;
			/** Comma-separated list of `To` addresses on the logged email. Only populated when `type` is `EMAIL`. */
			email_to?: string | null;
			/** `Cc` addresses on the logged email, one entry per recipient. Only populated when `type` is `EMAIL`. */
			email_cc?: Array<string> | null;
			/** Stable de-duplication key set when the note was created by a bulk import or migration. `null` for notes authored through the UI or Harvest. Use it to detect re-runs of the same import. */
			import_hash?: string | null;
			/** `body` with `@`-mentions rendered as embedded user tags (e.g. `@[User Name](user:123)`) instead of plain user names, for partners that need to resolve mentioned users. */
			body_with_tags?: string | null;
			/** Who can see this note. `publicly_visible` is visible to anyone with access to the candidate, `privately_visible` is restricted to users with the "see private notes" permission, and `admin_only_visible` is restricted to Job Admins and Site Admins. Defaults to `admin_only_visible` on create. */
			visibility?: string | null;
			/** File names of attachments on the logged email, one entry per attachment, when the source captured them. Only populated when `type` is `EMAIL`. */
			email_attachment_file_names?: Array<string> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'notes.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the candidate this note is attached to. Notes are always anchored to a candidate; `application_id` is an optional second anchor for application-scoped notes. */
		candidate_id?: number | null;
		/** Id of the application this note is attached to, when the note was authored against a specific application (for example a stage transition or a feedback note). `null` for candidate-level notes that are not tied to any single application. */
		application_id?: number | null;
		/** Free-text body of the note. `@`-mentions are rendered as plain user names; use `body_with_tags` for the version that preserves mention markup. Newline characters are stored verbatim and rendered as line breaks in the Greenhouse UI. */
		body?: string | null;
		/** Subject line on the note. Always populated for `EMAIL` notes; usually `null` for other types. */
		subject?: string | null;
		/** Note classification. `NOTE` and `EMAIL` are user-authored candidate notes and logged emails; `ACTIVITY` covers system-generated activity feed entries plus partner-logged activities. Other values (`INTERVIEW`, `FEEDBACK`, `TOUCHPOINT`, `FOLLOW_UP`, `TAKE_HOME_TEST`, `LINKEDIN_NOTE`,… */
		type?: string | null;
		/** Id of the Greenhouse user who authored the note. `null` for notes generated by the system rather than a specific user. */
		user_id?: number | null;
		/** Comma-separated list of `From` addresses on the logged email. Only populated when `type` is `EMAIL`. */
		email_from?: string | null;
		/** Comma-separated list of `To` addresses on the logged email. Only populated when `type` is `EMAIL`. */
		email_to?: string | null;
		/** `Cc` addresses on the logged email, one entry per recipient. Only populated when `type` is `EMAIL`. */
		email_cc?: Array<string> | null;
		/** Stable de-duplication key set when the note was created by a bulk import or migration. `null` for notes authored through the UI or Harvest. Use it to detect re-runs of the same import. */
		import_hash?: string | null;
		/** `body` with `@`-mentions rendered as embedded user tags (e.g. `@[User Name](user:123)`) instead of plain user names, for partners that need to resolve mentioned users. */
		body_with_tags?: string | null;
		/** Who can see this note. `publicly_visible` is visible to anyone with access to the candidate, `privately_visible` is restricted to users with the "see private notes" permission, and `admin_only_visible` is restricted to Job Admins and Site Admins. Defaults to `admin_only_visible` on create. */
		visibility?: string | null;
		/** File names of attachments on the logged email, one entry per attachment, when the source captured them. Only populated when `type` is `EMAIL`. */
		email_attachment_file_names?: Array<string> | null;
	};
	'notes.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'offers.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Revision number of this offer within its application. Greenhouse creates a new offer row (incrementing `version`) whenever a tracked field on an existing offer changes — typically `starts_on`, `opening_id`, or a custom field configured to trigger a new version. Pair with `current_only=true` to… */
		version?: number | null;
		/** Id of the application this offer is extended on. Every offer belongs to exactly one application; the offer is voided if the application is rejected or deleted. */
		application_id?: number | null;
		/** Id of the job this offer's application is on. */
		job_id?: number | null;
		/** Id of the candidate (person) receiving this offer. Resolved through the offer's application. */
		candidate_id?: number | null;
		/** Id of the specific opening this offer is being extended for. `null` when the offer has not yet been linked to an opening. */
		opening_id?: number | null;
		/** Lifecycle status of the offer. `Created` for offers still being drafted or pending approval, `Accepted` once the candidate accepts, `Rejected` if declined or withdrawn, and `Deprecated` for superseded prior versions (a new offer version replaces an earlier one with this status). */
		status?: string | null;
		/** Candidate's proposed start date, in ISO 8601 (YYYY-MM-DD). `null` when no start date has been set on the offer. */
		starts_on?: string | null;
		/** Date the offer was sent to the candidate, in ISO 8601 (YYYY-MM-DD). `null` until the offer has been sent. */
		sent_on?: string | null;
		/** Timestamp the offer was resolved (`Accepted` or `Rejected`), in ISO 8601. Date updates submitted through `PATCH /v3/offers/{id}` are normalized to noon UTC on the supplied date. `null` while the offer is still `Created` or has been superseded as `Deprecated` without a resolution. */
		resolved_at?: string | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'offers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Revision number of this offer within its application. Greenhouse creates a new offer row (incrementing `version`) whenever a tracked field on an existing offer changes — typically `starts_on`, `opening_id`, or a custom field configured to trigger a new version. Pair with `current_only=true` to… */
			version?: number | null;
			/** Id of the application this offer is extended on. Every offer belongs to exactly one application; the offer is voided if the application is rejected or deleted. */
			application_id?: number | null;
			/** Id of the job this offer's application is on. */
			job_id?: number | null;
			/** Id of the candidate (person) receiving this offer. Resolved through the offer's application. */
			candidate_id?: number | null;
			/** Id of the specific opening this offer is being extended for. `null` when the offer has not yet been linked to an opening. */
			opening_id?: number | null;
			/** Lifecycle status of the offer. `Created` for offers still being drafted or pending approval, `Accepted` once the candidate accepts, `Rejected` if declined or withdrawn, and `Deprecated` for superseded prior versions (a new offer version replaces an earlier one with this status). */
			status?: string | null;
			/** Candidate's proposed start date, in ISO 8601 (YYYY-MM-DD). `null` when no start date has been set on the offer. */
			starts_on?: string | null;
			/** Date the offer was sent to the candidate, in ISO 8601 (YYYY-MM-DD). `null` until the offer has been sent. */
			sent_on?: string | null;
			/** Timestamp the offer was resolved (`Accepted` or `Rejected`), in ISO 8601. Date updates submitted through `PATCH /v3/offers/{id}` are normalized to noon UTC on the supplied date. `null` while the offer is still `Created` or has been superseded as `Deprecated` without a resolution. */
			resolved_at?: string | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'offers.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Revision number of this offer within its application. Greenhouse creates a new offer row (incrementing `version`) whenever a tracked field on an existing offer changes — typically `starts_on`, `opening_id`, or a custom field configured to trigger a new version. Pair with `current_only=true` to… */
		version?: number | null;
		/** Id of the application this offer is extended on. Every offer belongs to exactly one application; the offer is voided if the application is rejected or deleted. */
		application_id?: number | null;
		/** Id of the job this offer's application is on. */
		job_id?: number | null;
		/** Id of the candidate (person) receiving this offer. Resolved through the offer's application. */
		candidate_id?: number | null;
		/** Id of the specific opening this offer is being extended for. `null` when the offer has not yet been linked to an opening. */
		opening_id?: number | null;
		/** Lifecycle status of the offer. `Created` for offers still being drafted or pending approval, `Accepted` once the candidate accepts, `Rejected` if declined or withdrawn, and `Deprecated` for superseded prior versions (a new offer version replaces an earlier one with this status). */
		status?: string | null;
		/** Candidate's proposed start date, in ISO 8601 (YYYY-MM-DD). `null` when no start date has been set on the offer. */
		starts_on?: string | null;
		/** Date the offer was sent to the candidate, in ISO 8601 (YYYY-MM-DD). `null` until the offer has been sent. */
		sent_on?: string | null;
		/** Timestamp the offer was resolved (`Accepted` or `Rejected`), in ISO 8601. Date updates submitted through `PATCH /v3/offers/{id}` are normalized to noon UTC on the supplied date. `null` while the offer is still `Created` or has been superseded as `Deprecated` without a resolution. */
		resolved_at?: string | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'offices.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Display name of the office (e.g. `San Francisco`, `Remote (US)`). Unique among active offices in the same organization. */
		name?: string | null;
		/** Id of the parent office when offices are organized hierarchically. `null` for top-level offices. References another `/v3/offices` row in the same organization. */
		parent_id?: number | null;
		/** Stable identifier supplied by the customer or HRIS for cross-system reconciliation. `null` when no external id has been set. Available when the `org_structure_external_id` product flag is enabled. */
		external_id?: string | null;
		/** `external_id` of the parent office, for partners that key the office hierarchy by external id rather than Greenhouse id. Mirrors the `external_parent_id` accepted on create and update. `null` for top-level offices and when the parent has no external id set. */
		external_parent_id?: string | null;
		/** Free-form physical location string for the office (e.g. `New York, NY, USA`). `null` for offices that have no location set, including most remote offices. */
		location?: string | null;
		/** Id of the Greenhouse user designated as the office's primary internal contact, typically the local recruiting lead. References a `/v3/users` row. `null` when no contact has been assigned. */
		primary_in_house_contact_user_id?: number | null;
	};
	'offices.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Display name of the office (e.g. `San Francisco`, `Remote (US)`). Unique among active offices in the same organization. */
			name?: string | null;
			/** Id of the parent office when offices are organized hierarchically. `null` for top-level offices. References another `/v3/offices` row in the same organization. */
			parent_id?: number | null;
			/** Stable identifier supplied by the customer or HRIS for cross-system reconciliation. `null` when no external id has been set. Available when the `org_structure_external_id` product flag is enabled. */
			external_id?: string | null;
			/** `external_id` of the parent office, for partners that key the office hierarchy by external id rather than Greenhouse id. Mirrors the `external_parent_id` accepted on create and update. `null` for top-level offices and when the parent has no external id set. */
			external_parent_id?: string | null;
			/** Free-form physical location string for the office (e.g. `New York, NY, USA`). `null` for offices that have no location set, including most remote offices. */
			location?: string | null;
			/** Id of the Greenhouse user designated as the office's primary internal contact, typically the local recruiting lead. References a `/v3/users` row. `null` when no contact has been assigned. */
			primary_in_house_contact_user_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'offices.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Display name of the office (e.g. `San Francisco`, `Remote (US)`). Unique among active offices in the same organization. */
		name?: string | null;
		/** Id of the parent office when offices are organized hierarchically. `null` for top-level offices. References another `/v3/offices` row in the same organization. */
		parent_id?: number | null;
		/** Stable identifier supplied by the customer or HRIS for cross-system reconciliation. `null` when no external id has been set. Available when the `org_structure_external_id` product flag is enabled. */
		external_id?: string | null;
		/** `external_id` of the parent office, for partners that key the office hierarchy by external id rather than Greenhouse id. Mirrors the `external_parent_id` accepted on create and update. `null` for top-level offices and when the parent has no external id set. */
		external_parent_id?: string | null;
		/** Free-form physical location string for the office (e.g. `New York, NY, USA`). `null` for offices that have no location set, including most remote offices. */
		location?: string | null;
		/** Id of the Greenhouse user designated as the office's primary internal contact, typically the local recruiting lead. References a `/v3/users` row. `null` when no contact has been assigned. */
		primary_in_house_contact_user_id?: number | null;
	};
	'offices.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'openings.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the parent job (requisition) this opening belongs to. Each opening is a single headcount slot under the job; the job carries the role's configuration and is the source of truth for things like the interview plan and hiring team. */
		job_id?: number | null;
		/** Timestamp the opening first transitioned to `open` (i.e. became available to be filled), in ISO 8601. `null` while the opening's job is still in `draft`. */
		opened_at?: string | null;
		/** Timestamp the opening was closed, in ISO 8601. `null` while the opening is still `open`. Closing the last open opening on a job automatically closes the job itself. */
		closed_at?: string | null;
		/** Position of the opening within the job's openings list, used to preserve the order in which openings were created or arranged in Greenhouse. */
		sort_order?: number | null;
		/** Partner-supplied external identifier for the opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization, and `null` when no external id has been set. Distinct from the Greenhouse `id`. */
		opening_id?: string | null;
		/** Id of the application that filled this opening when it was closed as a hire. `null` for openings that are still `open` or that were closed without a hire. */
		application_id?: number | null;
		/** Id of the `close_reason` recorded when the opening was closed (e.g. `Hire - New Headcount`, `On Hold`, `Requisition Cancelled`). `null` when the opening is still `open` or when it was closed without a close reason. Resolve via `GET /v3/close_reasons`. */
		close_reason_id?: number | null;
		/** Target start date for the hire that will fill this opening, in ISO 8601 (`YYYY-MM-DD`). `null` when no target start date has been set. */
		target_start_on?: string | null;
		/** Convenience flag — `true` while the opening is still available to be filled, `false` once it has been closed (filled or otherwise). Equivalent to `closed_at` being `null`. */
		open?: boolean | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'openings.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'openings.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'openings.deleteMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'openings.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the parent job (requisition) this opening belongs to. Each opening is a single headcount slot under the job; the job carries the role's configuration and is the source of truth for things like the interview plan and hiring team. */
			job_id?: number | null;
			/** Timestamp the opening first transitioned to `open` (i.e. became available to be filled), in ISO 8601. `null` while the opening's job is still in `draft`. */
			opened_at?: string | null;
			/** Timestamp the opening was closed, in ISO 8601. `null` while the opening is still `open`. Closing the last open opening on a job automatically closes the job itself. */
			closed_at?: string | null;
			/** Position of the opening within the job's openings list, used to preserve the order in which openings were created or arranged in Greenhouse. */
			sort_order?: number | null;
			/** Partner-supplied external identifier for the opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization, and `null` when no external id has been set. Distinct from the Greenhouse `id`. */
			opening_id?: string | null;
			/** Id of the application that filled this opening when it was closed as a hire. `null` for openings that are still `open` or that were closed without a hire. */
			application_id?: number | null;
			/** Id of the `close_reason` recorded when the opening was closed (e.g. `Hire - New Headcount`, `On Hold`, `Requisition Cancelled`). `null` when the opening is still `open` or when it was closed without a close reason. Resolve via `GET /v3/close_reasons`. */
			close_reason_id?: number | null;
			/** Target start date for the hire that will fill this opening, in ISO 8601 (`YYYY-MM-DD`). `null` when no target start date has been set. */
			target_start_on?: string | null;
			/** Convenience flag — `true` while the opening is still available to be filled, `false` once it has been closed (filled or otherwise). Equivalent to `closed_at` being `null`. */
			open?: boolean | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'openings.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the parent job (requisition) this opening belongs to. Each opening is a single headcount slot under the job; the job carries the role's configuration and is the source of truth for things like the interview plan and hiring team. */
		job_id?: number | null;
		/** Timestamp the opening first transitioned to `open` (i.e. became available to be filled), in ISO 8601. `null` while the opening's job is still in `draft`. */
		opened_at?: string | null;
		/** Timestamp the opening was closed, in ISO 8601. `null` while the opening is still `open`. Closing the last open opening on a job automatically closes the job itself. */
		closed_at?: string | null;
		/** Position of the opening within the job's openings list, used to preserve the order in which openings were created or arranged in Greenhouse. */
		sort_order?: number | null;
		/** Partner-supplied external identifier for the opening (e.g. an HRIS or ATS position id). Free-form string, not required to be unique across the organization, and `null` when no external id has been set. Distinct from the Greenhouse `id`. */
		opening_id?: string | null;
		/** Id of the application that filled this opening when it was closed as a hire. `null` for openings that are still `open` or that were closed without a hire. */
		application_id?: number | null;
		/** Id of the `close_reason` recorded when the opening was closed (e.g. `Hire - New Headcount`, `On Hold`, `Requisition Cancelled`). `null` when the opening is still `open` or when it was closed without a close reason. Resolve via `GET /v3/close_reasons`. */
		close_reason_id?: number | null;
		/** Target start date for the hire that will fill this opening, in ISO 8601 (`YYYY-MM-DD`). `null` when no target start date has been set. */
		target_start_on?: string | null;
		/** Convenience flag — `true` while the opening is still available to be filled, `false` once it has been closed (filled or otherwise). Equivalent to `closed_at` being `null`. */
		open?: boolean | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'openings.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'payInputRanges.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the pay input this range fills in, from `GET /v3/pay_inputs`. Several ranges share a pay input when several job posts use it. */
			pay_input_id?: number | null;
			/** ISO 4217 currency code for `min_cents` and `max_cents` (e.g. `USD`, `EUR`, `GBP`). Defaults to `USD`. */
			currency_type?: string | null;
			/** Lower bound of the pay range, expressed in the smallest unit of `currency_type` (e.g. cents for `USD`). `0` when the range has not been filled in on the job post. */
			min_cents?: number | null;
			/** Upper bound of the pay range, expressed in the smallest unit of `currency_type` (e.g. cents for `USD`). `0` when the range has not been filled in on the job post. */
			max_cents?: number | null;
			/** Id of the `job_post` this range is attached to. Pay transparency ranges are stored per job post so the same job can publish different ranges on different posts. */
			job_post_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'payInputs.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Label shown to candidates above this pay component on the job post, such as `Base Salary` or `Equity`. Not editable from the job post. */
			title?: string | null;
			/** Optional descriptive copy shown alongside `title` on the job post — typically context or caveats about the component (e.g. `Annual base salary, exclusive of variable compensation`). May contain sanitized HTML. `null` when no description was supplied. */
			blurb?: string | null;
			/** Display order within the parent pay transparency rule. Lower values render first on the job post; pay inputs share this ordering with their associated `pay_input_ranges`. */
			priority?: number | null;
			/** Id of the currency-range custom job field this pay input syncs from, or `null` when the range is entered directly on each job post. When set, the pay range on the job post is sourced from the linked custom field rather than from manual entry. */
			linked_custom_field_id?: number | null;
			/** `true` when the linked custom field is the single source of truth and the pay range is not editable on the job post. Always `false` when `linked_custom_field_id` is `null`. */
			locked?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'prospectDetails.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the prospect application this record belongs to. Each prospect detail is attached to exactly one application; prospects are applications that have not yet been moved onto a job. */
			application_id?: number | null;
			/** Id of the prospect pool the prospect currently sits in (`prospect_pools.id`). `null` when the prospect has been added to the CRM without being placed in a pool yet. */
			pool_id?: number | null;
			/** Id of the prospect pool stage the prospect currently sits in (`prospect_pool_stages.id`). `null` when the prospect has no current stage; when set, it is always a stage that belongs to `pool_id`. */
			pool_stage_id?: number | null;
			/** Id of the Greenhouse user designated as the owner of this prospect. `null` when the prospect is unowned. */
			prospect_owner_id?: number | null;
			/** Id of the department recorded on the prospect's prospective department (the department the prospect is being considered for), derived from the underlying application. `null` when the prospect has no prospective department. */
			department_id?: number | null;
			/** Id of the office recorded on the prospect's prospective department (the office the prospect is being considered for), derived from the underlying application. `null` when the prospect has no prospective department or it has no office. */
			office_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'prospectPoolStages.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the prospect pool this stage belongs to. Stage names are unique (case-insensitive) within a pool but can repeat across pools. */
			prospect_pool_id?: number | null;
			/** Name of the stage as it appears inside the prospect pool (e.g. `Not Reviewed`, `In Discussion`, `Keep Warm - Senior`). Stage names are entirely customer-defined per pool; there is no Greenhouse-managed default set, though new pools are typically seeded with starter stages such as `Not Reviewed`. */
			name?: string | null;
			/** Position of this stage within its prospect pool, ascending. Used by the Greenhouse UI to render stages in a fixed order; lower values appear first. */
			sort_order?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'prospectPools.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Name of the prospect pool, unique within the organization (case-insensitive). */
			name?: string | null;
			/** Whether the pool is currently in use. Inactive pools are hidden from CRM workflows but are retained so existing prospects remain queryable. */
			active?: boolean | null;
			/** Free-text purpose statement set by the organization (max 500 characters). `null` when no description has been set. */
			description?: string | null;
			/** Ids of departments this pool is restricted to. Empty when the pool is not restricted by department; combined with `office_ids` and `job_ids`, an empty array on all three means the pool is unrestricted (available org-wide). */
			department_ids?: Array<number> | null;
			/** Ids of offices this pool is restricted to. Empty when the pool is not restricted by office. */
			office_ids?: Array<number> | null;
			/** Ids of jobs this pool is restricted to. Empty when the pool is not restricted by job. */
			job_ids?: Array<number> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'referrers.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the Greenhouse user this referrer maps to, when the referrer is an internal employee. `null` for referrers that are not Greenhouse users (e.g. external agency recruiters, social-share visitors, LinkedIn referrers) and for referrers whose underlying user has since been removed. This is not… */
		user_id?: number | null;
		/** Display name of the referrer as it appears on the candidate's application under "Source & referrer" (the "Who Gets Credit" label). For employee referrals this is typically the referring user's name; for non-user referrers it is the name captured at referral time. */
		name?: string | null;
	};
	'referrers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the Greenhouse user this referrer maps to, when the referrer is an internal employee. `null` for referrers that are not Greenhouse users (e.g. external agency recruiters, social-share visitors, LinkedIn referrers) and for referrers whose underlying user has since been removed. This is not… */
			user_id?: number | null;
			/** Display name of the referrer as it appears on the candidate's application under "Source & referrer" (the "Who Gets Credit" label). For employee referrals this is typically the referring user's name; for non-user referrers it is the name captured at referral time. */
			name?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'rejectionDetails.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the application this rejection record belongs to. Rejection details exist only for rejected applications; there is one record per rejected application. */
			application_id?: number | null;
			/** Id of the user who rejected the application. `null` for system-initiated rejections such as auto-rejection workflows. */
			rejected_by_id?: number | null;
			/** Id of the note created on the application capturing the free-text rejection message, or `null` when no note was entered. The note body itself is not returned here — fetch it through `/v3/notes/{id}`. */
			rejection_note_id?: number | null;
			/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason. */
			rejection_reason_id?: number | null;
			/** Timestamp the application was rejected, in ISO 8601. `null` only for legacy or partially backfilled rejection records. */
			rejected_at?: string | null;
			question_custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'rejectionDetails.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the application this rejection record belongs to. Rejection details exist only for rejected applications; there is one record per rejected application. */
		application_id?: number | null;
		/** Id of the user who rejected the application. `null` for system-initiated rejections such as auto-rejection workflows. */
		rejected_by_id?: number | null;
		/** Id of the note created on the application capturing the free-text rejection message, or `null` when no note was entered. The note body itself is not returned here — fetch it through `/v3/notes/{id}`. */
		rejection_note_id?: number | null;
		/** Id of the rejection reason selected for the application. References a `/v3/rejection_reasons` row scoped to the organization. `null` when the application was rejected without a reason. */
		rejection_reason_id?: number | null;
		/** Timestamp the application was rejected, in ISO 8601. `null` only for legacy or partially backfilled rejection records. */
		rejected_at?: string | null;
		question_custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'rejectionReasons.get': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Label shown when rejecting a candidate, such as `Spam`. Each organization sets its own list. */
		name?: string | null;
		/** Category the reason rolls up to, such as organization declines or candidate withdrawals. The list returns `Security concern` reasons only when that type is enabled for the organization; fetching one by id returns it either way. */
		type?: {
			/** Id of the rejection reason type. Stable across all rejection reasons in the organization that share the same categorization. */
			id?: number | null;
			/** Stable machine-readable identifier for the reason type. One of `WE_REJECTED_THEM`, `THEY_REJECTED_US`, `NONE_SPECIFIED`, or `SECURITY_CONCERN`. Prefer matching on `key` over `name` since it is not subject to localization. */
			key?: string | null;
			/** Display name of the rejection reason type used in Greenhouse reporting. One of `We rejected them`, `They rejected us`, `None specified`, or `Security concern`. */
			name?: string | null;
		} | null;
	};
	'rejectionReasons.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Label shown when rejecting a candidate, such as `Spam`. Each organization sets its own list. */
			name?: string | null;
			/** Category the reason rolls up to, such as organization declines or candidate withdrawals. The list returns `Security concern` reasons only when that type is enabled for the organization; fetching one by id returns it either way. */
			type?: {
				/** Id of the rejection reason type. Stable across all rejection reasons in the organization that share the same categorization. */
				id?: number | null;
				/** Stable machine-readable identifier for the reason type. One of `WE_REJECTED_THEM`, `THEY_REJECTED_US`, `NONE_SPECIFIED`, or `SECURITY_CONCERN`. Prefer matching on `key` over `name` since it is not subject to localization. */
				key?: string | null;
				/** Display name of the rejection reason type used in Greenhouse reporting. One of `We rejected them`, `They rejected us`, `None specified`, or `Security concern`. */
				name?: string | null;
			} | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardCandidateAttributes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the scorecard this attribute rating belongs to. One row per (scorecard, attribute) pair — the interviewer rated this candidate on this attribute on this scorecard. */
			scorecard_id?: number | null;
			/** Interviewer's rating for the attribute on this scorecard. One of `definitely_not`, `no`, `yes`, `strong_yes`, `mixed`, or `no_decision`. `no_decision` is recorded when the row exists (e.g. a `note` was left) but no rating was selected. */
			candidate_attribute_rating?: string | null;
			/** Id of the job's `job_candidate_attribute` being rated (the per-job attribute catalogue entry on `/v3/job_candidate_attributes`). The attribute's display name and `candidate_attribute_type` live on that record. */
			job_candidate_attribute_id?: number | null;
			/** Free-text note the interviewer left for this attribute (e.g. a brief justification for the rating). `null` when no note was provided. */
			note?: string | null;
			/** Read-only alias of `candidate_attribute_rating`, in the same vocabulary the nested write path accepts (`candidate_attributes[].value` on `POST`/`PATCH /v3/scorecards`). A rating cleared with `value: null` reads back as `no_decision`. */
			value?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardQuestionAnswerOptions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the selected option in the question's option list. References a `/v3/scorecard_question_options` row. */
			scorecard_question_option_id?: number | null;
			/** Id of the answer this selection belongs to. References a `/v3/scorecard_question_answers` row. */
			scorecard_question_answer_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardQuestionAnswers.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the scorecard this answer belongs to. Every answer is tied to exactly one scorecard, which in turn belongs to a single interviewer's submission on one application. */
			scorecard_id?: number | null;
			/** Id of the `scorecard_question` this answer responds to. The question's `answer_type` (`text`, `yes_no`, `single_select`, `multi_select`) determines which field on the answer is populated: `text` uses `answer`, `yes_no` uses `boolean_value`, and `single_select`/`multi_select` use the… */
			scorecard_question_id?: number | null;
			/** Free-text response for `text`-type scorecard questions. Plain text — HTML formatting and `@`-mention markup are stripped. `null` (or empty string) when the question is `yes_no`, `single_select`, or `multi_select`, or when the interviewer declined to answer. */
			answer?: string | null;
			/** HTML-formatted version of `answer`, preserving rich-text formatting (bold, italic, etc.) and `@`-mentions as embedded user tags (e.g. `@[User Name](user:123)`). `null` when there is no formatting or markup to preserve (i.e. when the stored value would be identical to `answer`), and under the… */
			answer_with_tags?: string | null;
			/** Response for a `yes_no` question: `true` for yes, `false` for no, `null` when blank. Usually `null` for other answer types. `POST /v3/scorecard_question_answers` can still store a value on any type. */
			boolean_value?: boolean | null;
			/** Read-only. The answer in the same vocabulary the nested write path accepts (`question_answers[].value` on `POST`/`PATCH /v3/scorecards`), dispatched on the question's `answer_type`: string for `text`, boolean for `yes_no`, the selected option id for `single_select`, an array of selected option… */
			value?: (string | boolean | number | Array<number>) | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardQuestionCandidateAttributes.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the `scorecard_question` that evaluates this candidate attribute. Each row links one scorecard question to one focus attribute; the same question can be linked to multiple focus attributes (and vice versa) through additional rows. */
		scorecard_question_id?: number | null;
		/** Id of the `focus_candidate_attribute` this scorecard question is asking interviewers to assess. Despite the resource name, the foreign key points to a focus attribute (per interview kit) — not directly to a `job_candidate_attribute` or `candidate_attribute_type`. To get the attribute's display… */
		focus_candidate_attribute_id?: number | null;
	};
	'scorecardQuestionCandidateAttributes.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the `scorecard_question` that evaluates this candidate attribute. Each row links one scorecard question to one focus attribute; the same question can be linked to multiple focus attributes (and vice versa) through additional rows. */
			scorecard_question_id?: number | null;
			/** Id of the `focus_candidate_attribute` this scorecard question is asking interviewers to assess. Despite the resource name, the foreign key points to a focus attribute (per interview kit) — not directly to a `job_candidate_attribute` or `candidate_attribute_type`. To get the attribute's display… */
			focus_candidate_attribute_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardQuestionCandidateAttributes.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the `scorecard_question` that evaluates this candidate attribute. Each row links one scorecard question to one focus attribute; the same question can be linked to multiple focus attributes (and vice versa) through additional rows. */
		scorecard_question_id?: number | null;
		/** Id of the `focus_candidate_attribute` this scorecard question is asking interviewers to assess. Despite the resource name, the foreign key points to a focus attribute (per interview kit) — not directly to a `job_candidate_attribute` or `candidate_attribute_type`. To get the attribute's display… */
		focus_candidate_attribute_id?: number | null;
	};
	'scorecardQuestionOptions.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the parent `scorecard_question` this option belongs to. Only questions with `answer_type` of `single_select` or `multi_select` carry options. */
		scorecard_question_id?: number | null;
		/** Display label shown to interviewers in the scorecard dropdown (e.g. `Strong Hire`, `No Hire`). Persisted verbatim as the choice text on `scorecard_question_answers` that select this option via the `scorecard_question_answer_options` join. */
		name?: string | null;
		/** Display position within the parent question's choice list. Lower values render first; ties fall back to insertion order. Alias of the underlying `priority` column. */
		sort_order?: number | null;
		/** `true` while the option is selectable on new scorecards. Set to `false` after removal — historical `scorecard_question_answers` that already selected the option are preserved, so past scorecards still resolve to the original label. */
		active?: boolean | null;
	};
	'scorecardQuestionOptions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the parent `scorecard_question` this option belongs to. Only questions with `answer_type` of `single_select` or `multi_select` carry options. */
			scorecard_question_id?: number | null;
			/** Display label shown to interviewers in the scorecard dropdown (e.g. `Strong Hire`, `No Hire`). Persisted verbatim as the choice text on `scorecard_question_answers` that select this option via the `scorecard_question_answer_options` join. */
			name?: string | null;
			/** Display position within the parent question's choice list. Lower values render first; ties fall back to insertion order. Alias of the underlying `priority` column. */
			sort_order?: number | null;
			/** `true` while the option is selectable on new scorecards. Set to `false` after removal — historical `scorecard_question_answers` that already selected the option are preserved, so past scorecards still resolve to the original label. */
			active?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardQuestionOptions.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the parent `scorecard_question` this option belongs to. Only questions with `answer_type` of `single_select` or `multi_select` carry options. */
		scorecard_question_id?: number | null;
		/** Display label shown to interviewers in the scorecard dropdown (e.g. `Strong Hire`, `No Hire`). Persisted verbatim as the choice text on `scorecard_question_answers` that select this option via the `scorecard_question_answer_options` join. */
		name?: string | null;
		/** Display position within the parent question's choice list. Lower values render first; ties fall back to insertion order. Alias of the underlying `priority` column. */
		sort_order?: number | null;
		/** `true` while the option is selectable on new scorecards. Set to `false` after removal — historical `scorecard_question_answers` that already selected the option are preserved, so past scorecards still resolve to the original label. */
		active?: boolean | null;
	};
	'scorecardQuestions.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the interview kit this question belongs to. Each `interview_kit` carries its own ordered set of scorecard questions, so the same prompt configured on two kits has two distinct `scorecard_question` rows. */
		interview_kit_id?: number | null;
		/** Text of the scorecard question — or, when `answer_type` is `instruction`, the body of the display-only instruction shown to interviewers. Supports basic HTML formatting (`<p>`, `<ul>`, `<li>`, `<b>`, `<i>`, `<a>`). Render or sanitize as needed. */
		question?: string | null;
		/** Position of this question within its interview kit, ascending. Lower values render first; aliased from the underlying `priority` column. Questions and `instruction` rows share a single ordering. */
		sort_order?: number | null;
		/** `true` when the question is in use; `false` after it has been removed from the kit. Inactive questions are returned by default — pass `active=true` to filter to live questions only. Past `scorecard_question_answers` still reference inactive rows so historical scorecards stay readable. */
		active?: boolean | null;
		/** Shape of the answer the interviewer fills in. `text` is free-form rich text; `yes_no` is a binary choice; `single_select` and `multi_select` pick from the question's `scorecard_question_options`; `instruction` is a display-only guidance row with no answer field and no `required` semantics —… */
		answer_type?: string | null;
		/** If `true`, an interviewer must answer this question before submitting the scorecard. Ignored when `answer_type` is `instruction`. */
		required?: boolean | null;
	};
	'scorecardQuestions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the interview kit this question belongs to. Each `interview_kit` carries its own ordered set of scorecard questions, so the same prompt configured on two kits has two distinct `scorecard_question` rows. */
			interview_kit_id?: number | null;
			/** Text of the scorecard question — or, when `answer_type` is `instruction`, the body of the display-only instruction shown to interviewers. Supports basic HTML formatting (`<p>`, `<ul>`, `<li>`, `<b>`, `<i>`, `<a>`). Render or sanitize as needed. */
			question?: string | null;
			/** Position of this question within its interview kit, ascending. Lower values render first; aliased from the underlying `priority` column. Questions and `instruction` rows share a single ordering. */
			sort_order?: number | null;
			/** `true` when the question is in use; `false` after it has been removed from the kit. Inactive questions are returned by default — pass `active=true` to filter to live questions only. Past `scorecard_question_answers` still reference inactive rows so historical scorecards stay readable. */
			active?: boolean | null;
			/** Shape of the answer the interviewer fills in. `text` is free-form rich text; `yes_no` is a binary choice; `single_select` and `multi_select` pick from the question's `scorecard_question_options`; `instruction` is a display-only guidance row with no answer field and no `required` semantics —… */
			answer_type?: string | null;
			/** If `true`, an interviewer must answer this question before submitting the scorecard. Ignored when `answer_type` is `instruction`. */
			required?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecardQuestions.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the interview kit this question belongs to. Each `interview_kit` carries its own ordered set of scorecard questions, so the same prompt configured on two kits has two distinct `scorecard_question` rows. */
		interview_kit_id?: number | null;
		/** Text of the scorecard question — or, when `answer_type` is `instruction`, the body of the display-only instruction shown to interviewers. Supports basic HTML formatting (`<p>`, `<ul>`, `<li>`, `<b>`, `<i>`, `<a>`). Render or sanitize as needed. */
		question?: string | null;
		/** Position of this question within its interview kit, ascending. Lower values render first; aliased from the underlying `priority` column. Questions and `instruction` rows share a single ordering. */
		sort_order?: number | null;
		/** `true` when the question is in use; `false` after it has been removed from the kit. Inactive questions are returned by default — pass `active=true` to filter to live questions only. Past `scorecard_question_answers` still reference inactive rows so historical scorecards stay readable. */
		active?: boolean | null;
		/** Shape of the answer the interviewer fills in. `text` is free-form rich text; `yes_no` is a binary choice; `single_select` and `multi_select` pick from the question's `scorecard_question_options`; `instruction` is a display-only guidance row with no answer field and no `required` semantics —… */
		answer_type?: string | null;
		/** If `true`, an interviewer must answer this question before submitting the scorecard. Ignored when `answer_type` is `instruction`. */
		required?: boolean | null;
	};
	'scorecards.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the interview kit this scorecard was filled out against. The kit determines the questions, focus attributes, and rating scale on the scorecard. The kit also identifies which interview slot on the job's interview plan produced this scorecard. */
		interview_kit_id?: number | null;
		/** Id of the Greenhouse user who participated in the interview and to whom this scorecard is assigned. Each interviewer on a multi-interviewer interview gets their own scorecard. */
		interviewer_id?: number | null;
		/** Timestamp the interview took place, in ISO 8601. Mirrors the underlying interview's scheduled time and is set when the scorecard is created (manual scorecards may set this independently). */
		interviewed_at?: string | null;
		/** Free-text "key takeaways" the interviewer recorded on the scorecard (pros, cons, follow-ups). Plain text with `@`-mentions rendered as user names; use `notes_with_tags` for the version where mentions are tagged for downstream parsing. */
		notes?: string | null;
		/** `notes` with `@`-mentions rendered as embedded user tags (e.g. `@[User Name](user:123)`) instead of plain user names, for partners that need to resolve mentioned users. */
		notes_with_tags?: string | null;
		/** Id of the Greenhouse user who actually submitted the scorecard. Usually the same as `interviewer_id`, but differs when an admin submits a scorecard on another interviewer's behalf. */
		submitter_id?: number | null;
		/** Interviewer's overall recommendation on whether the candidate passed the interview. One of `strong_no` ("Definitely Not" in the UI), `no`, `yes`, `strong_yes`, or `no_decision`. `no_decision` is recorded when the interviewer submitted the scorecard without choosing a recommendation. */
		candidate_rating?: string | null;
		/** Free-text private notes visible only to users with the "see private notes" permission. Plain text with `@`-mentions rendered as user names; use `private_notes_with_tags` for the tagged version. */
		private_notes?: string | null;
		/** `private_notes` with `@`-mentions rendered as embedded user tags instead of plain user names. */
		private_notes_with_tags?: string | null;
		/** Lifecycle status of the scorecard. `complete` is submitted feedback (and `submitted_at` is set). `draft` is an autosaved working copy owned by the user who opened the form; it is not shown as feedback and does not mean feedback is owed. Only complete scorecards count toward interview completion… */
		status?: string | null;
		/** Free-text "note to other interviewers" the interviewer leaves for the rest of the hiring team. Plain text with `@`-mentions rendered as user names; use `public_notes_with_tags` for the tagged version. */
		public_notes?: string | null;
		/** `public_notes` with `@`-mentions rendered as embedded user tags instead of plain user names. */
		public_notes_with_tags?: string | null;
		/** Id of the application this scorecard belongs to. Use it to look up the candidate via the applications endpoint. */
		application_id?: number | null;
		/** Timestamp the scorecard was submitted (moved from `draft` to `complete`), in ISO 8601. `null` while `status` is `draft`. The delta between `interviewed_at` and `submitted_at` is a common "time to submit scorecard" measure. */
		submitted_at?: string | null;
	};
	'scorecards.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the interview kit this scorecard was filled out against. The kit determines the questions, focus attributes, and rating scale on the scorecard. The kit also identifies which interview slot on the job's interview plan produced this scorecard. */
			interview_kit_id?: number | null;
			/** Id of the Greenhouse user who participated in the interview and to whom this scorecard is assigned. Each interviewer on a multi-interviewer interview gets their own scorecard. */
			interviewer_id?: number | null;
			/** Timestamp the interview took place, in ISO 8601. Mirrors the underlying interview's scheduled time and is set when the scorecard is created (manual scorecards may set this independently). */
			interviewed_at?: string | null;
			/** Free-text "key takeaways" the interviewer recorded on the scorecard (pros, cons, follow-ups). Plain text with `@`-mentions rendered as user names; use `notes_with_tags` for the version where mentions are tagged for downstream parsing. */
			notes?: string | null;
			/** `notes` with `@`-mentions rendered as embedded user tags (e.g. `@[User Name](user:123)`) instead of plain user names, for partners that need to resolve mentioned users. */
			notes_with_tags?: string | null;
			/** Id of the Greenhouse user who actually submitted the scorecard. Usually the same as `interviewer_id`, but differs when an admin submits a scorecard on another interviewer's behalf. */
			submitter_id?: number | null;
			/** Interviewer's overall recommendation on whether the candidate passed the interview. One of `strong_no` ("Definitely Not" in the UI), `no`, `yes`, `strong_yes`, or `no_decision`. `no_decision` is recorded when the interviewer submitted the scorecard without choosing a recommendation. */
			candidate_rating?: string | null;
			/** Free-text private notes visible only to users with the "see private notes" permission. Plain text with `@`-mentions rendered as user names; use `private_notes_with_tags` for the tagged version. */
			private_notes?: string | null;
			/** `private_notes` with `@`-mentions rendered as embedded user tags instead of plain user names. */
			private_notes_with_tags?: string | null;
			/** Lifecycle status of the scorecard. `complete` is submitted feedback (and `submitted_at` is set). `draft` is an autosaved working copy owned by the user who opened the form; it is not shown as feedback and does not mean feedback is owed. Only complete scorecards count toward interview completion… */
			status?: string | null;
			/** Free-text "note to other interviewers" the interviewer leaves for the rest of the hiring team. Plain text with `@`-mentions rendered as user names; use `public_notes_with_tags` for the tagged version. */
			public_notes?: string | null;
			/** `public_notes` with `@`-mentions rendered as embedded user tags instead of plain user names. */
			public_notes_with_tags?: string | null;
			/** Id of the application this scorecard belongs to. Use it to look up the candidate via the applications endpoint. */
			application_id?: number | null;
			/** Timestamp the scorecard was submitted (moved from `draft` to `complete`), in ISO 8601. `null` while `status` is `draft`. The delta between `interviewed_at` and `submitted_at` is a common "time to submit scorecard" measure. */
			submitted_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scorecards.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the interview kit this scorecard was filled out against. The kit determines the questions, focus attributes, and rating scale on the scorecard. The kit also identifies which interview slot on the job's interview plan produced this scorecard. */
		interview_kit_id?: number | null;
		/** Id of the Greenhouse user who participated in the interview and to whom this scorecard is assigned. Each interviewer on a multi-interviewer interview gets their own scorecard. */
		interviewer_id?: number | null;
		/** Timestamp the interview took place, in ISO 8601. Mirrors the underlying interview's scheduled time and is set when the scorecard is created (manual scorecards may set this independently). */
		interviewed_at?: string | null;
		/** Free-text "key takeaways" the interviewer recorded on the scorecard (pros, cons, follow-ups). Plain text with `@`-mentions rendered as user names; use `notes_with_tags` for the version where mentions are tagged for downstream parsing. */
		notes?: string | null;
		/** `notes` with `@`-mentions rendered as embedded user tags (e.g. `@[User Name](user:123)`) instead of plain user names, for partners that need to resolve mentioned users. */
		notes_with_tags?: string | null;
		/** Id of the Greenhouse user who actually submitted the scorecard. Usually the same as `interviewer_id`, but differs when an admin submits a scorecard on another interviewer's behalf. */
		submitter_id?: number | null;
		/** Interviewer's overall recommendation on whether the candidate passed the interview. One of `strong_no` ("Definitely Not" in the UI), `no`, `yes`, `strong_yes`, or `no_decision`. `no_decision` is recorded when the interviewer submitted the scorecard without choosing a recommendation. */
		candidate_rating?: string | null;
		/** Free-text private notes visible only to users with the "see private notes" permission. Plain text with `@`-mentions rendered as user names; use `private_notes_with_tags` for the tagged version. */
		private_notes?: string | null;
		/** `private_notes` with `@`-mentions rendered as embedded user tags instead of plain user names. */
		private_notes_with_tags?: string | null;
		/** Lifecycle status of the scorecard. `complete` is submitted feedback (and `submitted_at` is set). `draft` is an autosaved working copy owned by the user who opened the form; it is not shown as feedback and does not mean feedback is owed. Only complete scorecards count toward interview completion… */
		status?: string | null;
		/** Free-text "note to other interviewers" the interviewer leaves for the rest of the hiring team. Plain text with `@`-mentions rendered as user names; use `public_notes_with_tags` for the tagged version. */
		public_notes?: string | null;
		/** `public_notes` with `@`-mentions rendered as embedded user tags instead of plain user names. */
		public_notes_with_tags?: string | null;
		/** Id of the application this scorecard belongs to. Use it to look up the candidate via the applications endpoint. */
		application_id?: number | null;
		/** Timestamp the scorecard was submitted (moved from `draft` to `complete`), in ISO 8601. `null` while `status` is `draft`. The delta between `interviewed_at` and `submitted_at` is a common "time to submit scorecard" measure. */
		submitted_at?: string | null;
	};
	'sources.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Display name of the source as recruiters see it in Greenhouse (e.g. `LinkedIn (Prospecting)`, `Indeed`, `Referral`, `Internal Applicant`, or a custom agency name). For organization-specific sources this is the label the org configured; for global Greenhouse sources it is the standard public name. */
			name?: string | null;
			/** The sourcing strategy this source rolls up to — the broader category used for reporting. Sources are grouped under sourcing strategies such as `Agencies`, `Referral`, `Third-party boards`, `Prospecting`, `Social media`, `Company marketing`, `In person event`, `MyGreenhouse`, and `Other`. Use the… */
			type?: {
				/** Id of the sourcing strategy. References the same strategy across all sources in the organization that roll up to it. */
				id?: number | null;
				/** Display name of the sourcing strategy used in Greenhouse reporting (e.g. `Agencies`, `Referral`, `Third-party boards`, `Prospecting`, `Social media`). */
				name?: string | null;
			} | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'trackingLinks.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this tracking link is scoped to. `null` when the link targets a job board or a job post rather than a specific job. */
			job_id?: number | null;
			/** Unique short-URL token appended to the link as `gh_src=<token>`. Resolves to the full URL `https://grnh.se/<token>` and is the value Greenhouse uses to attribute incoming applications back to this link. */
			token?: string | null;
			/** Id of the `source` credited when a candidate applies through this link. Applications submitted via the link inherit this `source_id`. `null` for links created before a source was selected. */
			source_id?: number | null;
			/** Id of the polymorphic record the link is associated with (e.g. a programmatic job ad, a social media post). Use together with `related_post_type` to resolve the referenced record. `null` for links not tied to a related post. */
			related_post_id?: number | null;
			/** Class name of the polymorphic `related_post` record (e.g. `Application`, `ProgrammaticSourcing::AppcastJobAd`). `null` for links not tied to a related post. */
			related_post_type?: string | null;
			/** Id of the referring user credited with surfacing the candidate. Populated for employee-referral links so the referring user is attributed when the candidate applies. `null` when the link is not a referral link. */
			referrer_id?: number | null;
			/** Id of the `job_board` this link targets. Set when the link points at an entire board rather than a specific job or post. `null` when the link is scoped to a job or job post. */
			job_board_id?: number | null;
			/** Id of the `job_post` this link targets. Set when the link points at a specific public-facing post. `null` when the link is scoped to a job or job board. */
			job_post_id?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userEmails.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Id of the user this email belongs to. References a `/v3/users` row. */
		user_id?: number | null;
		/** The email address. Stored case-insensitively and unique across all users in Greenhouse; an email can be attached to only one user at a time. */
		email?: string | null;
		/** Whether the user has confirmed ownership of this address. Only verified emails can be used to send mail on behalf of the user or to match interviewer calendars. */
		verified?: boolean | null;
		/** When the most recent verification email was sent, as an ISO 8601 timestamp. Null if no verification email is outstanding (the address is already verified, or verification was never requested). */
		verification_token_sent_at?: string | null;
	};
	'userEmails.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the user this email belongs to. References a `/v3/users` row. */
			user_id?: number | null;
			/** The email address. Stored case-insensitively and unique across all users in Greenhouse; an email can be attached to only one user at a time. */
			email?: string | null;
			/** Whether the user has confirmed ownership of this address. Only verified emails can be used to send mail on behalf of the user or to match interviewer calendars. */
			verified?: boolean | null;
			/** When the most recent verification email was sent, as an ISO 8601 timestamp. Null if no verification email is outstanding (the address is already verified, or verification was never requested). */
			verification_token_sent_at?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userJobPermissions.create':
		| {
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				/** Id of the job this permission grants the user access to. References a `/v3/jobs` row. */
				job_id?: number | null;
				/** Id of the user receiving access to the job. References a `/v3/users` row. Site admins are never represented here — they have implicit access to every non-confidential job — so a user with a site admin role will not appear in this list. */
				user_id?: number | null;
				/** Id of the Job Admin role the user holds on this job. References a `/v3/user_roles` row; only roles with `role_type: job_admin` can be granted through this resource. */
				role_id?: number | null;
				/** When `true`, the permission was created by an automated permission rule (e.g. a `future_job_permission` that matched the job when it was opened, or an automated permission policy) rather than assigned by hand. */
				automated?: boolean | null;
		  }
		| {
				/** Greenhouse accepted the call; it answered with no body. */ success: true;
		  };
	'userJobPermissions.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'userJobPermissions.delete': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		message?: string | null;
	};
	'userJobPermissions.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Id of the job this permission grants the user access to. References a `/v3/jobs` row. */
			job_id?: number | null;
			/** Id of the user receiving access to the job. References a `/v3/users` row. Site admins are never represented here — they have implicit access to every non-confidential job — so a user with a site admin role will not appear in this list. */
			user_id?: number | null;
			/** Id of the Job Admin role the user holds on this job. References a `/v3/user_roles` row; only roles with `role_type: job_admin` can be granted through this resource. */
			role_id?: number | null;
			/** When `true`, the permission was created by an automated permission rule (e.g. a `future_job_permission` that matched the job when it was opened, or an automated permission policy) rather than assigned by hand. */
			automated?: boolean | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userRoles.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Category of access this role grants. `job_admin` roles are assigned per job through `user_job_permissions` and `future_job_permissions`; `site_admin` is org-wide and bypasses per-job assignment. `deprecated_interviewer` is retained for historical records and is no longer assignable. */
			role_type?: string | null;
			/** Display label for the role, unique within the organization. Built-in `job_admin` roles ship as `Standard` and `Private`; the built-in `site_admin` role is `Site Admin`. Customers may configure additional `job_admin` roles (e.g. `Recruiter`, `Coordinator`) in the Greenhouse admin UI — those… */
			name?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'users.activate': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'users.activateBulk': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'users.create': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		/** Primary email address on the user's account. Sign-in identifier and the address Greenhouse uses for outbound mail; additional verified addresses are not surfaced here. Service accounts (integration/ISU users) have no email and are excluded from this endpoint by default; when included via… */
		primary_email?: string | null;
		/** Free-form job title set on the user's Greenhouse profile (e.g. `Senior Recruiter`). Not synchronized with any HRIS title. */
		job_title?: string | null;
		/** Id of the staffing agency this user belongs to, when the user is an external agency recruiter rather than an employee of your organization. `null` for in-house users. */
		agency_id?: number | null;
		/** Concatenation of `first_name` and `last_name` rendered as a single display string. Provided for convenience; partners that need either component should read `first_name`/`last_name` directly. */
		name?: string | null;
		/** Whether the user has been deactivated. Deactivated users cannot sign in or be assigned to new jobs, but their historical activity (notes, scorecards, emails) is preserved. Toggle via `POST /v3/users/{id}/deactivate` and `POST /v3/users/{id}/activate`. */
		deactivated?: boolean | null;
		/** Whether the user holds the Site Admin role. Site admins have unrestricted access to every non-confidential job and to organization-level settings. Demote a site admin to a Basic user with `POST /v3/users/{id}/revoke_permissions`. */
		site_admin?: boolean | null;
		/** Partner-supplied external employee identifier, typically the user's HRIS or payroll id. Free-form string; not unique across organizations and `null` when no employee id has been set. */
		employee_id?: string | null;
		/** Ids of candidate records linked to this user. Populated when an employee is represented by both a user record (for Greenhouse access) and a candidate record (for past or internal applications). */
		linked_candidate_ids?: Array<number> | null;
		/** Ids of the offices this user is assigned to. Used to scope future job permissions and to filter the user list by office. Empty when the user is not pinned to any office. */
		office_ids?: Array<number> | null;
		/** Ids of the departments this user is assigned to. Used to scope future job permissions and to filter the user list by department. Empty when the user is not pinned to any department. */
		department_ids?: Array<number> | null;
		/** `external_id`s of the offices this user is assigned to, for partners that reconcile office assignments against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
		external_office_ids?: Array<string> | null;
		/** `external_id`s of the departments this user is assigned to, for partners that reconcile department assignments against an HRIS by external id. Mirrors the `external_department_ids` accepted on create and update. Departments with no external id set are omitted, so this can be shorter than… */
		external_department_ids?: Array<string> | null;
		/** Interviewer tags applied to this user — the labeled skill or panel groupings (e.g. `Senior Engineer`, `Bar Raiser`) used to suggest qualified interviewers when building an interview plan. Each entry pairs the tag's `id` with its `name`. */
		interviewer_tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		/** All email addresses on the user's account, including the primary address and any additional verified addresses. */
		emails?: Array<string> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'users.createMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'users.deactivate': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'users.deactivateBulk': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'users.list': {
		/** This page of results. */
		items: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			/** Primary email address on the user's account. Sign-in identifier and the address Greenhouse uses for outbound mail; additional verified addresses are not surfaced here. Service accounts (integration/ISU users) have no email and are excluded from this endpoint by default; when included via… */
			primary_email?: string | null;
			/** Free-form job title set on the user's Greenhouse profile (e.g. `Senior Recruiter`). Not synchronized with any HRIS title. */
			job_title?: string | null;
			/** Id of the staffing agency this user belongs to, when the user is an external agency recruiter rather than an employee of your organization. `null` for in-house users. */
			agency_id?: number | null;
			/** Concatenation of `first_name` and `last_name` rendered as a single display string. Provided for convenience; partners that need either component should read `first_name`/`last_name` directly. */
			name?: string | null;
			/** Whether the user has been deactivated. Deactivated users cannot sign in or be assigned to new jobs, but their historical activity (notes, scorecards, emails) is preserved. Toggle via `POST /v3/users/{id}/deactivate` and `POST /v3/users/{id}/activate`. */
			deactivated?: boolean | null;
			/** Whether the user holds the Site Admin role. Site admins have unrestricted access to every non-confidential job and to organization-level settings. Demote a site admin to a Basic user with `POST /v3/users/{id}/revoke_permissions`. */
			site_admin?: boolean | null;
			/** Partner-supplied external employee identifier, typically the user's HRIS or payroll id. Free-form string; not unique across organizations and `null` when no employee id has been set. */
			employee_id?: string | null;
			/** Ids of candidate records linked to this user. Populated when an employee is represented by both a user record (for Greenhouse access) and a candidate record (for past or internal applications). */
			linked_candidate_ids?: Array<number> | null;
			/** Ids of the offices this user is assigned to. Used to scope future job permissions and to filter the user list by office. Empty when the user is not pinned to any office. */
			office_ids?: Array<number> | null;
			/** Ids of the departments this user is assigned to. Used to scope future job permissions and to filter the user list by department. Empty when the user is not pinned to any department. */
			department_ids?: Array<number> | null;
			/** `external_id`s of the offices this user is assigned to, for partners that reconcile office assignments against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
			external_office_ids?: Array<string> | null;
			/** `external_id`s of the departments this user is assigned to, for partners that reconcile department assignments against an HRIS by external id. Mirrors the `external_department_ids` accepted on create and update. Departments with no external id set are omitted, so this can be shorter than… */
			external_department_ids?: Array<string> | null;
			/** Interviewer tags applied to this user — the labeled skill or panel groupings (e.g. `Senior Engineer`, `Bar Raiser`) used to suggest qualified interviewers when building an interview plan. Each entry pairs the tag's `id` with its `name`. */
			interviewer_tags?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			/** All email addresses on the user's account, including the primary address and any additional verified addresses. */
			emails?: Array<string> | null;
			custom_fields?: Record<
				string,
				{
					name?: string | null;
					type?: string | null;
					value?:
						| (
								| Record<string, GreenhouseJsonValue>
								| null
								| string
								| null
								| number
								| null
								| Array<GreenhouseJsonValue>
								| null
								| boolean
								| null
						  )
						| null;
				}
			> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'users.revokePermissions': {
		/** Greenhouse accepted the call; it answered with no body. */
		success: true;
	};
	'users.revokePermissionsBulk': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
	'users.update': {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		/** Primary email address on the user's account. Sign-in identifier and the address Greenhouse uses for outbound mail; additional verified addresses are not surfaced here. Service accounts (integration/ISU users) have no email and are excluded from this endpoint by default; when included via… */
		primary_email?: string | null;
		/** Free-form job title set on the user's Greenhouse profile (e.g. `Senior Recruiter`). Not synchronized with any HRIS title. */
		job_title?: string | null;
		/** Id of the staffing agency this user belongs to, when the user is an external agency recruiter rather than an employee of your organization. `null` for in-house users. */
		agency_id?: number | null;
		/** Concatenation of `first_name` and `last_name` rendered as a single display string. Provided for convenience; partners that need either component should read `first_name`/`last_name` directly. */
		name?: string | null;
		/** Whether the user has been deactivated. Deactivated users cannot sign in or be assigned to new jobs, but their historical activity (notes, scorecards, emails) is preserved. Toggle via `POST /v3/users/{id}/deactivate` and `POST /v3/users/{id}/activate`. */
		deactivated?: boolean | null;
		/** Whether the user holds the Site Admin role. Site admins have unrestricted access to every non-confidential job and to organization-level settings. Demote a site admin to a Basic user with `POST /v3/users/{id}/revoke_permissions`. */
		site_admin?: boolean | null;
		/** Partner-supplied external employee identifier, typically the user's HRIS or payroll id. Free-form string; not unique across organizations and `null` when no employee id has been set. */
		employee_id?: string | null;
		/** Ids of candidate records linked to this user. Populated when an employee is represented by both a user record (for Greenhouse access) and a candidate record (for past or internal applications). */
		linked_candidate_ids?: Array<number> | null;
		/** Ids of the offices this user is assigned to. Used to scope future job permissions and to filter the user list by office. Empty when the user is not pinned to any office. */
		office_ids?: Array<number> | null;
		/** Ids of the departments this user is assigned to. Used to scope future job permissions and to filter the user list by department. Empty when the user is not pinned to any department. */
		department_ids?: Array<number> | null;
		/** `external_id`s of the offices this user is assigned to, for partners that reconcile office assignments against an HRIS by external id. Mirrors the `external_office_ids` accepted on create and update. Offices with no external id set are omitted, so this can be shorter than `office_ids`. */
		external_office_ids?: Array<string> | null;
		/** `external_id`s of the departments this user is assigned to, for partners that reconcile department assignments against an HRIS by external id. Mirrors the `external_department_ids` accepted on create and update. Departments with no external id set are omitted, so this can be shorter than… */
		external_department_ids?: Array<string> | null;
		/** Interviewer tags applied to this user — the labeled skill or panel groupings (e.g. `Senior Engineer`, `Bar Raiser`) used to suggest qualified interviewers when building an interview plan. Each entry pairs the tag's `id` with its `name`. */
		interviewer_tags?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		/** All email addresses on the user's account, including the primary address and any additional verified addresses. */
		emails?: Array<string> | null;
		custom_fields?: Record<
			string,
			{
				name?: string | null;
				type?: string | null;
				value?:
					| (
							| Record<string, GreenhouseJsonValue>
							| null
							| string
							| null
							| number
							| null
							| Array<GreenhouseJsonValue>
							| null
							| boolean
							| null
					  )
					| null;
			}
		> | null;
	};
	'users.updateMany': {
		/** UUID assigned to the new bulk request. Use this with `GET /v3/bulk_requests/{bulk_action_uuid}` to monitor progress and retrieve per-row results. */
		bulk_action_uuid?: string | null;
		/** Initial lifecycle state of the new bulk request, typically `building` immediately after creation. See the bulk request response schema for the full set of values. */
		status?: string | null;
		/** Relative path that returns the current status of the bulk request. Append this to your Harvest base URL to fetch the latest state. */
		status_url?: string | null;
	};
};
